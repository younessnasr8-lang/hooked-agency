/**
 * Audit on-page des opportunités : page cible (publiée, ou brouillon via l'aperçu) comparée à son brief.
 * - Constats : mot-clé principal dans title / H1 / meta / début de page, couverture des secondaires,
 *   longueur, FAQ, données structurées.
 * - Opportunités P1 validées « Optimiser » : title et meta proposés enregistrés en VERSION BROUILLON
 *   de la page (la version en ligne ne change pas avant validation).
 *
 * BASE_URL=http://localhost:3000 QA_COOKIE="__prerender_bypass=…" npx tsx scripts/audit-opportunities.ts
 */
import 'dotenv/config'
import { parse } from 'node-html-parser'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '')
const COOKIE = process.env.QA_COOKIE || ''
type Loc = 'fr' | 'en' | 'ar'

const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ًͯ-ٟ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()
    .replace(/[’'`\-–|:,.;!?()«»"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
const STOP = new Set([
  'de',
  'des',
  'du',
  'la',
  'le',
  'les',
  'a',
  'au',
  'en',
  'et',
  'd',
  'l',
  'the',
  'of',
  'in',
  'for',
  'and',
  'في',
  'و',
  'من',
])
const covered = (kw: string, text: string) => {
  const toks = norm(kw)
    .split(' ')
    .filter((t) => t.length > 1 && !STOP.has(t))
  return toks.length > 0 && toks.every((t) => text.includes(t))
}
const enc = (p: string) =>
  p
    .split('/')
    .map((x) => encodeURIComponent(decodeURIComponent(x)))
    .join('/')

async function page(url: string, draft: boolean) {
  const res = await fetch(BASE + enc(url), { headers: draft && COOKIE ? { cookie: COOKIE } : {} })
  if (res.status !== 200) return null
  const root = parse(await res.text())
  const title = root.querySelector('title')?.text.trim() ?? ''
  const meta = root.querySelector('meta[name=description]')?.getAttribute('content') ?? ''
  const h1 = root.querySelector('h1')?.text.trim() ?? ''
  // Données structurées comptées AVANT de retirer les scripts du texte
  const jsonld = root.querySelectorAll('script[type="application/ld+json"]').length
  const faq = /FAQPage/.test(root.toString())
  const main = root.querySelector('main') ?? root
  main.querySelectorAll('script,style,nav,footer,header').forEach((n) => n.remove())
  const text = main.text.replace(/\s+/g, ' ').trim()
  return { title, meta, h1, text, words: text.split(' ').length, jsonld, faq }
}

async function main() {
  const payload = await getPayload({ config })
  const opps = await payload.find({
    collection: 'seo-opportunities',
    depth: 0,
    limit: 1000,
    pagination: false,
    overrideAccess: true,
  })
  let audited = 0
  let drafts = 0
  for (const d of opps.docs) {
    const o = d as unknown as {
      id: number
      kind: string
      status: string
      priority: string
      language: Loc
      recommendedUrl?: string
      pageExists?: boolean
      primaryKeywordText: string
      secondaryText?: string
      seoTitle?: string
      metaDescription?: string
      h1?: string
    }
    const notes: string[] = []
    let coverage: number | null = null
    let optimizationDraft = false
    const secondaries = (o.secondaryText ?? '')
      .split('\n')
      .map((l) => l.replace(/\s*\([^)]*\)\s*$/, '').trim())
      .filter(Boolean)

    if (o.kind === 'content-guide' || !o.recommendedUrl) {
      notes.push(
        'Aucune page : article / guide à rédiger selon le plan du brief, puis à relier aux pages service.',
      )
    } else {
      const draftPage =
        o.kind === 'new-local-page' || o.kind === 'complete-service-page' || !o.pageExists
      const p = await page(o.recommendedUrl, draftPage)
      if (!p) {
        notes.push(
          `Page ${o.recommendedUrl} introuvable${draftPage ? ' (brouillon non créé ou aperçu indisponible)' : ''}.`,
        )
      } else {
        const text = norm(`${p.h1} ${p.text}`)
        const inTitle = covered(o.primaryKeywordText, norm(p.title))
        const inH1 = covered(o.primaryKeywordText, norm(p.h1))
        const inMeta = covered(o.primaryKeywordText, norm(p.meta))
        const inIntro = covered(
          o.primaryKeywordText,
          norm(p.text.split(' ').slice(0, 120).join(' ')),
        )
        const kws = [o.primaryKeywordText, ...secondaries]
        const hit = kws.filter((k) => covered(k, text))
        coverage = Math.round((hit.length / kws.length) * 100)
        notes.push(
          `${draftPage ? 'Brouillon' : 'Page en ligne'} ${o.recommendedUrl} · ${p.words} mots · couverture ${hit.length}/${kws.length} mots-clés (${coverage} %).`,
        )
        notes.push(
          `Mot-clé principal « ${o.primaryKeywordText} » : title ${inTitle ? '✓' : '✗'} · H1 ${inH1 ? '✓' : '✗'} · meta ${inMeta ? '✓' : '✗'} · début de page ${inIntro ? '✓' : '✗'}.`,
        )
        if (p.title.length > 65)
          notes.push(`Title trop long (${p.title.length} car.) : « ${p.title} ».`)
        if (!p.meta) notes.push('Meta description absente.')
        else if (p.meta.length > 165 || p.meta.length < 70)
          notes.push(`Meta description de ${p.meta.length} caractères (cible 120–160).`)
        if (!p.faq)
          notes.push(
            'Pas de FAQ balisée (FAQPage) : ajouter 8 à 12 questions, dont les questions de recommandation.',
          )
        if (!p.jsonld) notes.push('Aucune donnée structurée.')
        const missing = kws.filter((k) => !covered(k, text)).slice(0, 8)
        if (missing.length)
          notes.push(`À intégrer naturellement (sections, FAQ, H2) : ${missing.join(' · ')}.`)
        if (o.kind === 'sector-section')
          notes.push(
            'Action : ajouter une section dédiée à ce secteur sur la page (H2 + cas d’usage + FAQ), sans créer de page séparée.',
          )
        if (o.kind === 'strategic')
          notes.push(
            'Action : enrichir la page ville avec des informations locales réelles ; pas de nouvelle page tant qu’aucune demande n’est mesurée.',
          )

        // Brouillon d'optimisation title / meta (P1 validées, pages en ligne, hors accueil)
        const needs =
          !inTitle || p.title.length > 65 || !p.meta || p.meta.length > 165 || p.meta.length < 70
        const [, lang, slug] = o.recommendedUrl.split('/')
        if (
          o.status === 'validated' &&
          o.priority === '1' &&
          o.kind === 'optimize-existing' &&
          needs &&
          slug &&
          o.seoTitle
        ) {
          for (const collection of ['services', 'cities', 'local-services'] as const) {
            const found = await payload.find({
              collection,
              locale: lang as Loc,
              where: { slug: { equals: decodeURIComponent(slug) } },
              depth: 0,
              limit: 1,
              draft: true,
              overrideAccess: true,
            })
            const doc = found.docs[0] as unknown as
              { id: number; seo?: Record<string, unknown> } | undefined
            if (!doc) continue
            await payload.update({
              collection,
              id: doc.id,
              locale: lang as Loc,
              draft: true,
              overrideAccess: true,
              data: {
                seo: { ...(doc.seo ?? {}), title: o.seoTitle, description: o.metaDescription },
              } as never,
            })
            optimizationDraft = true
            drafts++
            notes.push(
              `Brouillon préparé : title « ${o.seoTitle} » et meta proposée (version en ligne inchangée, à publier après validation).`,
            )
            break
          }
        }
      }
    }
    await payload.update({
      collection: 'seo-opportunities',
      id: o.id,
      overrideAccess: true,
      data: {
        onPageAudit: notes.join('\n'),
        coverageScore: coverage,
        auditedAt: new Date().toISOString(),
        optimizationDraft,
      } as never,
    })
    audited++
  }
  console.log(`audités ${audited}, brouillons d'optimisation ${drafts}`)
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
