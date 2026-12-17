/**
 * Captures de sites → médiathèque, en deux étapes (le navigateur tourne dans un conteneur isolé, sans accès à la base).
 *
 * Étape 1 : npx tsx scripts/site-screenshots-import.ts --list [--all]
 *   Projets dont les captures sont demandées dans Hooked OS (Captures du site → « Demander des captures »).
 *   --all : aussi les projets avec une URL et sans aucune capture. Sortie JSON pour scripts/site-screenshots.mjs.
 * Étape 2 : npx tsx scripts/site-screenshots-import.ts <dossier>   (dossier contenant manifest.json)
 *   Chaque capture devient un média WebP « en attente de vérification » (origine, URL, format, date, version),
 *   AJOUTÉ au projet : une capture existante ou déjà validée n'est jamais remplacée ni supprimée. L'image principale
 *   n'est posée que si le projet n'en a pas. Analyse du site (langues, technologies visibles) enregistrée en lecture
 *   seule : ce qui est visible sur le site n'est pas forcément ce que Hooked Digital a réalisé.
 */
import 'dotenv/config'
import { existsSync, readFileSync } from 'node:fs'
import { getPayload } from 'payload'
import sharp from 'sharp'
import config from '../src/payload.config'

type Manifest = { id: number; url: string; capturedAt: string; files: { name: string; file: string; url: string; viewport: string; full: boolean }[]; rejected: { name: string; reason: string }[]; detected: Record<string, unknown> | null; error: string | null }[]

const payload = await getPayload({ config })
const arg = process.argv[2]
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (arg && arg !== '--list' && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') throw new Error(`refusé : ${site} est la production ; PHASE2_PRODUCTION=confirme requis`)

if (arg === '--list') {
  const all = process.argv.includes('--all')
  const r = await payload.find({ collection: 'portfolio-projects', where: { websiteUrl: { like: 'https://' } }, limit: 500, depth: 0, overrideAccess: true })
  const todo = r.docs
    .filter((p) => (p as { capture?: { requested?: boolean } }).capture?.requested || (all && !(p.screenshots as unknown[] | undefined)?.length))
    .map((p) => ({ id: p.id, url: p.websiteUrl, pages: ((p as { capture?: { pages?: string[] } }).capture?.pages ?? []).slice(0, 5) }))
  console.log(JSON.stringify(todo))
  process.exit(0)
}
if (!arg || !existsSync(`${arg}/manifest.json`)) throw new Error('usage : --list [--all] | <dossier contenant manifest.json>')

const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50)
const deviceOf = (name: string) => (name.startsWith('page-') ? 'page' : name)
// --only=<format> : complète la version courante avec un format manquant (pas de nouvelle version, statut inchangé).
const only = (process.argv.find((a) => a.startsWith('--only=')) ?? '').slice(7)
// Les tailles recadrées (1600×900) agrandissent d'abord l'image à 1600 px de large : une page mobile de 390 px de large
// au-delà de ~3 900 px dépasse alors la limite WebP (16 383 px). On garde le haut de la page (≈ 4,5 écrans).
const MOBILE_MAX = 3800
const manifest = JSON.parse(readFileSync(`${arg}/manifest.json`, 'utf8')) as Manifest
for (const m of manifest) {
  // Rattachement par adresse du site (identique en staging et en production) ; l'id ne sert que s'il désigne le même site.
  const byUrl = await payload.find({ collection: 'portfolio-projects', where: { websiteUrl: { equals: m.url } }, limit: 2, depth: 0, locale: 'fr', overrideAccess: true })
  const byId = (await payload.findByID({ collection: 'portfolio-projects', id: m.id, depth: 0, locale: 'fr', overrideAccess: true }).catch(() => null)) as Record<string, any> | null
  const p = (byUrl.docs.length === 1 ? byUrl.docs[0] : byId && byId.websiteUrl === m.url ? byId : null) as Record<string, any> | null
  if (!p) { console.log(`✘ aucun projet unique pour ${m.url} (${byUrl.docs.length} trouvé(s))`); continue }
  m.id = p.id as number
  const version = only ? Number(p.capture?.version ?? 1) : Number(p.capture?.version ?? 0) + 1
  const added: number[] = []
  for (const f of m.files.filter((x) => !only || x.name === only)) {
    let data: Buffer = readFileSync(`${arg}/${f.file}`)
    if (f.name === 'fullpage-mobile') {
      const meta = await sharp(data).metadata()
      if ((meta.height ?? 0) > MOBILE_MAX) data = await sharp(data).extract({ left: 0, top: 0, width: meta.width ?? 390, height: MOBILE_MAX }).png().toBuffer()
    }
    try {
      const doc = await payload.create({
        collection: 'media',
        data: {
          category: 'work',
          publication: 'pending',
          services: p.services ?? [],
          sectors: p.sectors ?? [],
          cities: p.cities ?? [],
          sensitive: Boolean(p.sensitive),
          source: { origin: 'screenshot', originalName: f.file, sourceUrl: f.url, device: deviceOf(f.name), capturedAt: m.capturedAt, version },
        } as never,
        file: { data, name: `capture-${slug(String(p.title ?? m.id))}-${f.name}-v${version}-hooked-agency.png`, mimetype: 'image/png', size: data.length },
        overrideAccess: true,
      })
      added.push(doc.id as number)
    } catch (e) {
      const dup = /n° (\d+)/.exec((e as Error).message)
      if (dup) console.log(`  = ${f.name} identique au média n° ${dup[1]} (non dupliqué)`)
      else console.log(`  ✘ ${f.name} : ${(e as Error).message.slice(0, 120)}`)
    }
  }
  const existing = ((p.screenshots ?? []) as unknown[]).map((x) => (typeof x === 'object' && x ? (x as { id: number }).id : Number(x)))
  const status = m.error ? `refusé : ${m.error}` : `v${version} : ${added.length} capture(s) ajoutée(s), ${m.rejected.length} rejetée(s)${m.rejected.length ? ` (${m.rejected.map((r) => `${r.name} : ${r.reason}`).join(' ; ').slice(0, 300)})` : ''}`
  await payload.update({
    collection: 'portfolio-projects',
    id: m.id,
    locale: 'fr',
    data: {
      screenshots: [...existing, ...added],
      ...(p.cover || !added.length ? {} : { cover: added[0] }),
      capture: only ? (p.capture ?? {}) : { ...(p.capture ?? {}), requested: false, status, lastRunAt: m.capturedAt, version: added.length ? version : p.capture?.version ?? null, detected: m.detected ?? p.capture?.detected ?? null },
    } as never,
    overrideAccess: true,
  })
  console.log(`${added.length ? '✔' : '✘'} ${p.title} — ${status}`)
}
process.exit(0)
