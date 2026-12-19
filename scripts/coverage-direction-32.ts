/**
 * Décision écrite de la direction (19/12/2026) : les 32 familles commerciales doivent exister au Maroc et dans chacune
 * des huit villes couvertes, en FR, EN et AR. Ce script consigne cette décision dans le registre de couverture de
 * Hooked OS (collection coverage-decisions) : décision « en préparation », propriété manuelle, verrouillée — les
 * scripts de réexamen ne la modifient plus. Aucune page n'est créée ici ; une page publiée n'est jamais touchée.
 *
 * Famille 1 (agence de marketing digital) : les pages ville existantes la couvrent (aucune page locale à créer).
 * Famille 12 (agence SEA) : service national créé au préalable par scripts/apply-sea-service.ts.
 *
 *   npx tsx scripts/coverage-direction-32.ts            → simulation
 *   npx tsx scripts/coverage-direction-32.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/coverage-direction-32.ts --apply → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { AUTO_REASON } from '../src/lib/coverageRules'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}

/** Slug FR du service national de chaque famille (2 à 32 ; la 1 est portée par les pages ville). */
export const FAMILIES: Record<number, string> = {
  2: 'agence-digitale', 3: 'agence-de-communication', 4: 'publicite-digitale',
  5: 'agence-google-ads', 6: 'agence-meta-ads', 7: 'agence-tiktok-ads', 8: 'agence-linkedin-ads',
  9: 'agence-generation-leads', 10: 'agence-performance-marketing', 11: 'agence-media-buying',
  12: 'agence-sea',
  13: 'agence-seo', 14: 'agence-geo', 15: 'agence-referencement-local',
  16: 'creation-site-web', 17: 'creation-site-e-commerce', 18: 'agence-wordpress', 19: 'agence-shopify', 20: 'developpement-web-sur-mesure',
  21: 'gestion-reseaux-sociaux', 22: 'community-management', 23: 'branding-identite-visuelle', 24: 'design-graphique',
  25: 'production-audiovisuelle', 26: 'creation-de-contenu', 27: 'marketing-influence', 28: 'production-video-ugc',
  29: 'agence-intelligence-artificielle', 30: 'automatisation-marketing', 31: 'creation-chatbot-ia', 32: 'integration-crm',
}
const REASON =
  'Décision écrite de la direction du 19/12/2026 : les 32 familles commerciales sont couvertes au Maroc et dans les huit villes, en FR, EN et AR. ' +
  'Page à rédiger avec un contenu local propre (pas de simple changement de nom de ville), publiée par lots après contrôle qualité et validation sur le staging. ' +
  'Intentions proches différenciées ; conflits réels signalés dans reports/PROGRAMME-32-FAMILLES.md.'
if (AUTO_REASON.test(REASON)) throw new Error('motif au format automatique')

const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0 } as const
const one = async (collection: string, slug: string) =>
  (await payload.find({ collection: collection as never, where: { slug: { equals: slug } }, locale: 'fr', draft: true, limit: 1, ...o })).docs[0] as { id: number; _status?: string } | undefined
const cities = (await payload.find({ collection: 'cities', limit: 50, sort: 'id', locale: 'fr', ...o })).docs as { id: number; name: string }[]
let created = 0, updated = 0, unchanged = 0, published = 0
for (const [n, slug] of Object.entries(FAMILIES)) {
  const svc = await one('services', slug)
  if (!svc) throw new Error(`famille ${n} : service ${slug} introuvable`)
  for (const c of cities) {
    const page = (await payload.find({ collection: 'local-services', where: { and: [{ service: { equals: svc.id } }, { city: { equals: c.id } }] }, draft: true, limit: 1, ...o })).docs[0] as { _status?: string } | undefined
    if (page?._status === 'published') {
      published++
      continue
    }
    const dec = (await payload.find({ collection: 'coverage-decisions', where: { and: [{ service: { equals: svc.id } }, { city: { equals: c.id } }] }, limit: 1, ...o })).docs[0] as
      | { id: number; decision?: string; reason?: string; ownership?: string; locked?: boolean }
      | undefined
    const want = { decision: 'in-progress', reason: REASON, ownership: 'manual', locked: true }
    if (dec && dec.decision === want.decision && dec.reason === REASON && dec.ownership === 'manual' && dec.locked) {
      unchanged++
      continue
    }
    if (dec) updated++
    else created++
    console.log(`${APPLY ? '✔' : '[simulation]'} ${slug} × ${c.name} : ${dec?.decision ?? 'aucune'} → en préparation (manuelle)`)
    if (!APPLY) continue
    const data = { ...want, decidedAt: new Date().toISOString() }
    if (dec) await payload.update({ collection: 'coverage-decisions', id: dec.id, data: data as never, ...o })
    else await payload.create({ collection: 'coverage-decisions', data: { ...data, service: svc.id, city: c.id } as never, ...o })
  }
}
console.log(`familles ${Object.keys(FAMILIES).length} × villes ${cities.length} : déjà publiées ${published} · créées ${created} · mises à jour ${updated} · inchangées ${unchanged}${APPLY ? '' : ' (simulation)'} · site ${site}`)
process.exit(0)
