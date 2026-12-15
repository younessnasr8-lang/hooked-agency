/**
 * Documente chaque combinaison service × ville sans page (et chaque service national non publié) dans le registre
 * « Décisions de couverture », à partir des données réelles du registre de mots-clés. Aucune exclusion silencieuse.
 *
 * Règles (plan de couverture, reports/PHASE2-COUVERTURE-SERVICE-VILLE.md) :
 * - demande locale mesurée (au moins un mot-clé de la ville avec volume)  → « en préparation » (prochain lot) ;
 * - service rendu entièrement à distance, sans demande locale mesurée    → « consolidée » dans la page nationale ;
 * - service rendu sur place, sans demande locale mesurée                 → « différée », réexamen à 90 jours.
 * Le motif cite les chiffres mesurés. Idempotent : une décision existante (saisie humaine comprise) n'est jamais
 * modifiée ; une combinaison qui a une page (publiée ou brouillon) n'en reçoit pas.
 *   npx tsx scripts/seed-coverage-decisions.ts            → contrôle, aucune écriture
 *   npx tsx scripts/seed-coverage-decisions.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/seed-coverage-decisions.ts --apply → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { coverageMatrix } from '../src/lib/coverage'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}

/** Services dont la prestation est identique quelle que soit la ville (pilotage et livraison à distance). */
const REMOTE = new Set([
  'agence-google-ads', 'agence-meta-ads', 'agence-tiktok-ads', 'agence-linkedin-ads', 'generation-leads-b2b',
  'agence-inbound-marketing', 'data-analytics-tracking', 'agence-intelligence-artificielle', 'agence-agents-ia',
  'creation-chatbot-ia', 'automatisation-marketing', 'agence-email-marketing', 'agence-whatsapp-marketing',
  'integration-crm', 'agence-geo', 'agence-shopify', 'agence-e-commerce', 'developpement-application-mobile',
  'optimisation-conversions-cro', 'accompagnement-marketing-360', 'agence-growth-marketing',
  // architecture 77 (15/12/2026) : prestations livrées à distance ; tournages, photo, contenus et ateliers restent
  // hors de cette liste (rendus en partie sur place)
  'agence-digitale', 'audit-marketing-digital', 'agence-youtube-ads', 'remarketing-retargeting', 'audit-seo', 'seo-technique',
  'seo-e-commerce', 'referencement-international', 'netlinking-backlinks', 'redaction-web-copywriting',
  'social-listening-veille-digitale', 'agence-web', 'agence-wordpress', 'creation-site-e-commerce', 'creation-site-vitrine',
  'refonte-site-web', 'maintenance-site-web', 'creation-landing-page', 'ux-ui-design', 'creation-logo',
  'creation-charte-graphique', 'design-graphique', 'motion-design', 'sms-marketing', 'automatisation-commerciale',
  'automatisation-n8n', 'integration-api', 'ai-community-manager', 'automatisation-ia', 'business-intelligence',
  'tracking-server-side',
])
const REVIEW = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10)

const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0 } as const
const cov = await coverageMatrix(payload)
const counts = { 'in-progress': 0, consolidated: 0, deferred: 0, national: 0 }

for (const r of cov.rows) {
  const s = r.service
  if (r.national.undocumented) {
    // service non publié : en préparation tant que sa page nationale n'est pas validée
    const data = { service: s.id, decision: 'in-progress', reason: `Service national non publié (${r.national.keywords} mots-clés nationaux) : page en préparation, publication après relecture FR, EN, AR.` }
    if (APPLY) await payload.create({ collection: 'coverage-decisions', ...o, data: data as never })
    counts.national++
  }
  for (const city of cov.cities) {
    const c = r.cells[city.id]
    if (!c.undocumented) continue
    const facts = `${c.keywords} mot(s)-clé(s) « ${s.title} × ${city.name} » dans le registre, ${c.measured} avec un volume mesuré ; demande nationale du service : ${r.national.keywords} mots-clés.`
    let data: Record<string, unknown>
    if (c.measured > 0)
      data = { decision: 'in-progress', reason: `Demande locale mesurée. ${facts} Page à rédiger avec un contenu local réel (lot suivant).` }
    else if (REMOTE.has(s.slug))
      data = {
        decision: 'consolidated',
        reason: `Aucune demande locale mesurée et prestation identique à distance dans tout le Maroc : une page par ville serait un doublon. ${facts}`,
        consolidatedInto: { relationTo: 'services', value: s.id },
      }
    else
      data = {
        decision: 'deferred',
        reason: `Aucune demande locale mesurée à ce jour ; prestation rendue en partie sur place, page possible si la demande ou un contenu local réel (projet, secteur) le justifie. ${facts}`,
        reviewAt: REVIEW,
      }
    counts[data.decision as 'in-progress' | 'consolidated' | 'deferred']++
    if (APPLY) await payload.create({ collection: 'coverage-decisions', ...o, data: { ...data, service: s.id, city: city.id } as never })
  }
}
const after = APPLY ? (await coverageMatrix(payload)).totals : null
console.log(`${APPLY ? 'créées' : 'à créer'} : en préparation ${counts['in-progress']} · consolidées ${counts.consolidated} · différées ${counts.deferred} · nationales ${counts.national}`)
if (after) console.log(`matrice : ${after.combinations} combinaisons locales, non documentées ${after.undocumented}`)
console.log(`site ${site || '(inconnu)'}`)
process.exit(0)
