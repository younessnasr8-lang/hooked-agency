/**
 * Phase 2 — lot 3 (maillage) : rattache le secteur BTP, publié au lot 1, aux services qui le concernent réellement
 * (site de références, SEO, LinkedIn Ads, vidéo de chantier), pour qu'il reçoive des liens contextuels depuis ces
 * pages de services (bloc « Secteurs »). Ajout seulement, aucune relation retirée. Idempotent, par slug.
 *   npx tsx scripts/apply-phase2-lot3.ts            → contrôle
 *   npx tsx scripts/apply-phase2-lot3.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/apply-phase2-lot3.ts --apply → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0 } as const
const id = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number))

const btp = (await payload.find({ collection: 'sectors', where: { slug: { equals: 'marketing-digital-btp' } }, locale: 'fr', limit: 1, ...o })).docs[0]
if (!btp) { console.error('✘ secteur BTP introuvable'); process.exit(1) }
let writes = 0
for (const slug of ['creation-site-web', 'agence-seo', 'agence-linkedin-ads', 'production-video-ugc']) {
  const s = (await payload.find({ collection: 'services', where: { slug: { equals: slug } }, locale: 'fr', limit: 1, ...o })).docs[0] as { id: number; sectors?: unknown[]; _status?: string } | undefined
  if (!s) { console.error(`✘ service ${slug} introuvable`); process.exit(1) }
  const cur = (s.sectors ?? []).map(id)
  if (cur.includes(btp.id)) { console.log(`= ${slug} : déjà rattaché`); continue }
  if (APPLY) await payload.update({ collection: 'services', id: s.id, ...o, draft: false, data: { sectors: [...cur, btp.id], _status: 'published' } as never })
  writes++
  console.log(`${APPLY ? '✔' : '[contrôle]'} ${slug} → secteur BTP (${cur.length} → ${cur.length + 1} secteurs)`)
}
console.log(`${APPLY ? 'écritures' : 'écritures prévues'} : ${writes} · site ${site || '(inconnu)'}`)
process.exit(0)
