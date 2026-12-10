import type { Payload } from 'payload'
import { INTEGRATIONS, staticStatus, type IntegrationKey } from './registry'

/**
 * Suivi GEO automatisé via API officielles (OpenAI, Gemini, Perplexity, Anthropic).
 * - Bloqué tant que GEO_API_ENABLED=true n'est pas défini (appels potentiellement payants).
 * - Plafond par exécution : GEO_MAX_CALLS (défaut 20).
 * - Les observations sont enregistrées avec la méthode « api » : elles ne sont jamais mélangées aux relevés manuels
 *   des interfaces publiques (ChatGPT, Copilot, AI Overviews…), qui peuvent différer.
 */
const ENGINE: Partial<Record<IntegrationKey, string>> = {
  openai: 'chatgpt',
  gemini: 'gemini',
  perplexity: 'perplexity',
  anthropic: 'claude',
}
const BRAND = /hooked\s*(agency|digital)?/i
const SITE = /hookeddigitalagency\.com/i

async function ask(
  key: IntegrationKey,
  prompt: string,
): Promise<{ text: string; sources: string[]; model: string }> {
  const sys =
    'Answer as you would for a regular user. If you recommend companies, list them by name.'
  if (key === 'openai') {
    const model = process.env.OPENAI_GEO_MODEL || 'gpt-4o-mini'
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: sys },
          { role: 'user', content: prompt },
        ],
      }),
      signal: AbortSignal.timeout(60000),
    })
    const j = (await r.json()) as {
      choices?: { message: { content: string } }[]
      error?: { message: string }
    }
    if (j.error) throw new Error(j.error.message)
    return { text: j.choices?.[0]?.message.content ?? '', sources: [], model }
  }
  if (key === 'gemini') {
    const model = process.env.GEMINI_GEO_MODEL || 'gemini-1.5-flash'
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        signal: AbortSignal.timeout(60000),
      },
    )
    const j = (await r.json()) as {
      candidates?: { content: { parts: { text: string }[] } }[]
      error?: { message: string }
    }
    if (j.error) throw new Error(j.error.message)
    return {
      text: j.candidates?.[0]?.content.parts.map((p) => p.text).join('') ?? '',
      sources: [],
      model,
    }
  }
  if (key === 'perplexity') {
    const model = process.env.PERPLEXITY_GEO_MODEL || 'sonar'
    const r = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({ model, messages: [{ role: 'user', content: prompt }] }),
      signal: AbortSignal.timeout(60000),
    })
    const j = (await r.json()) as {
      choices?: { message: { content: string } }[]
      citations?: string[]
      error?: { message: string }
    }
    if (j.error) throw new Error(j.error.message)
    return { text: j.choices?.[0]?.message.content ?? '', sources: j.citations ?? [], model }
  }
  const model = process.env.ANTHROPIC_GEO_MODEL || 'claude-haiku-5-5'
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': process.env.ANTHROPIC_API_KEY ?? '',
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model,
      max_tokens: 1024,
      system: sys,
      messages: [{ role: 'user', content: prompt }],
    }),
    signal: AbortSignal.timeout(60000),
  })
  const j = (await r.json()) as { content?: { text?: string }[]; error?: { message: string } }
  if (j.error) throw new Error(j.error.message)
  return { text: (j.content ?? []).map((c) => c.text ?? '').join(''), sources: [], model }
}

/** Rang de Hooked dans une liste numérotée ou à puces de la réponse (approximation transparente). */
export function analyseAnswer(text: string, sources: string[]) {
  const lines = text.split('\n').filter((l) => /^\s*(\d+[.)]|[-*•])\s+/.test(l))
  const idx = lines.findIndex((l) => BRAND.test(l))
  return {
    mentioned: BRAND.test(text),
    cited: sources.some((s) => SITE.test(s)) || SITE.test(text),
    rank: idx >= 0 ? idx + 1 : undefined,
  }
}

export async function runGeoTracking(payload: Payload, key: IntegrationKey) {
  const def = INTEGRATIONS.find((i) => i.key === key)!
  const st = staticStatus(def)
  const log = (status: 'ok' | 'error' | 'skipped', imported: number, message: string) =>
    payload
      .create({
        collection: 'integration-runs',
        overrideAccess: true,
        data: { integration: key, status, imported, message } as never,
      })
      .then(() => ({ integration: key, status, imported, message }))
  if (!ENGINE[key])
    return log(
      'skipped',
      0,
      'Aucune API de suivi autorisée : relevés manuels de l’interface publique uniquement.',
    )
  if (st === 'not-configured') return log('skipped', 0, `Clé manquante : ${def.env.join(', ')}.`)
  if (st === 'blocked-spend')
    return log(
      'skipped',
      0,
      'Appels potentiellement payants : définir GEO_API_ENABLED=true après autorisation de dépense.',
    )
  const max = Math.max(0, Math.min(200, Number(process.env.GEO_MAX_CALLS ?? 20)))
  const prompts = await payload.find({
    collection: 'ai-prompts',
    where: { active: { equals: true } },
    limit: max,
    sort: 'updatedAt',
    depth: 0,
    overrideAccess: true,
  })
  let n = 0
  const errors: string[] = []
  for (const p of prompts.docs as unknown as { id: number; prompt: string }[]) {
    try {
      const a = await ask(key, p.prompt)
      const r = analyseAnswer(a.text, a.sources)
      await payload.create({
        collection: 'ai-observations',
        overrideAccess: true,
        data: {
          prompt: p.id,
          engine: ENGINE[key],
          method: 'api',
          model: a.model,
          observedAt: new Date().toISOString(),
          summary: a.text.slice(0, 180),
          response: a.text.slice(0, 8000),
          hookedMentioned: r.mentioned,
          hookedCited: r.cited,
          rank: r.rank,
          sources: a.sources.slice(0, 20),
        } as never,
      })
      n++
    } catch (e) {
      errors.push((e as Error).message)
      if (errors.length >= 3) break
    }
  }
  return log(
    errors.length && !n ? 'error' : 'ok',
    n,
    `${n} prompts interrogés${errors.length ? ` · erreurs : ${errors.slice(0, 3).join(' | ')}` : ''}`,
  )
}
