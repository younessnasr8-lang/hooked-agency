/**
 * Phase 2 : relie les pages secteurs aux services de l'architecture 77 qui répondent à leurs enjeux (liens
 * « Services recommandés »). Ajout seul : les services déjà recommandés sont conservés, dans leur ordre.
 * Seuls les services publiés sont ajoutés. Idempotent.
 *   npx tsx scripts/apply-phase2-sectors.ts            → contrôle, aucune écriture
 *   npx tsx scripts/apply-phase2-sectors.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/apply-phase2-sectors.ts --apply → écrit en production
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

/** slug FR du secteur → services (slug FR) à ajouter, par ordre de pertinence pour les enjeux du secteur. */
const SECTOR_SERVICES: Record<string, string[]> = {
  'marketing-digital-hotellerie-tourisme': ['photographie-professionnelle', 'film-institutionnel', 'creation-site-vitrine', 'remarketing-retargeting', 'ai-community-manager'],
  'marketing-digital-automobile': ['production-video', 'creation-landing-page', 'remarketing-retargeting', 'automatisation-commerciale'],
  'marketing-digital-sante-beaute': ['creation-site-vitrine', 'creation-de-contenu', 'ai-community-manager', 'photographie-professionnelle'],
  'marketing-digital-immobilier-btp': ['film-institutionnel', 'creation-landing-page', 'automatisation-commerciale', 'motion-design'],
  'marketing-digital-retail-ecommerce': ['creation-site-e-commerce', 'seo-e-commerce', 'photographie-produit-packshot', 'remarketing-retargeting', 'tracking-server-side'],
  'marketing-digital-services-b2b': ['audit-marketing-digital', 'automatisation-commerciale', 'redaction-web-copywriting', 'integration-api', 'business-intelligence'],
  'marketing-digital-restauration': ['photographie-professionnelle', 'creation-de-contenu', 'ai-community-manager', 'creation-logo'],
  'marketing-digital-education-formation': ['creation-landing-page', 'automatisation-commerciale', 'production-video', 'redaction-web-copywriting'],
  'marketing-digital-tourisme-agences-voyages': ['referencement-international', 'film-institutionnel', 'creation-site-vitrine', 'remarketing-retargeting'],
  'marketing-digital-cosmetique': ['photographie-produit-packshot', 'creation-de-contenu', 'creation-site-e-commerce', 'spot-publicitaire'],
  'marketing-digital-parapharmacie': ['seo-e-commerce', 'creation-site-e-commerce', 'photographie-produit-packshot', 'remarketing-retargeting'],
  'marketing-digital-btp': ['film-institutionnel', 'creation-site-vitrine', 'redaction-web-copywriting', 'automatisation-commerciale'],
  'marketing-digital-industrie': ['transformation-digitale', 'film-institutionnel', 'integration-api', 'business-intelligence', 'referencement-international'],
  'marketing-digital-banque-assurance': ['business-intelligence', 'tracking-server-side', 'conseil-intelligence-artificielle', 'social-listening-veille-digitale', 'ux-ui-design'],
  'marketing-digital-finance-fintech': ['ux-ui-design', 'tracking-server-side', 'creation-landing-page', 'social-listening-veille-digitale'],
  'marketing-digital-logistique': ['transformation-digitale', 'integration-api', 'automatisation-n8n', 'business-intelligence'],
  'marketing-digital-agroalimentaire': ['photographie-produit-packshot', 'creation-charte-graphique', 'referencement-international', 'spot-publicitaire'],
}

const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0 } as const
const services = await payload.find({ collection: 'services', locale: 'fr', limit: 500, pagination: false, ...o, where: { _status: { equals: 'published' } }, select: { slug: true } })
const svc = new Map(services.docs.map((s) => [s.slug as string, s.id as number]))
const rel = (x: unknown) => (x && typeof x === 'object' ? (x as { id: number }).id : (x as number))

let writes = 0
const missing = new Set<string>()
for (const [slug, add] of Object.entries(SECTOR_SERVICES)) {
  const found = await payload.find({ collection: 'sectors', where: { slug: { equals: slug } }, locale: 'fr', limit: 1, ...o })
  const sector = found.docs[0] as unknown as { id: number; recommendedServices?: unknown[]; _status?: string } | undefined
  if (!sector) {
    console.log(`– secteur absent : ${slug}`)
    continue
  }
  const cur = (sector.recommendedServices ?? []).map(rel)
  const ids = add.map((s) => {
    const id = svc.get(s)
    if (!id) missing.add(s)
    return id
  }).filter((x): x is number => typeof x === 'number' && !cur.includes(x))
  if (!ids.length) continue
  writes++
  console.log(`${APPLY ? '✔' : '[contrôle]'} ${slug} : +${ids.length} service(s) recommandé(s) (${cur.length} → ${cur.length + ids.length})`)
  if (APPLY)
    await payload.update({ collection: 'sectors', id: sector.id, ...o, draft: false, data: { recommendedServices: [...cur, ...ids], _status: sector._status ?? 'published' } as never })
}
if (missing.size) console.log(`  services non publiés, ajoutés au prochain passage : ${[...missing].join(', ')}`)
console.log(`écritures${APPLY ? '' : ' prévues'} : ${writes} · site ${site}`)
process.exit(0)
