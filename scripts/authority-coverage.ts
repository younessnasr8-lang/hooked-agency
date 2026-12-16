/**
 * Matrice de couverture de l'autorité (lecture seule) : preuves publiables et en attente de droits par service,
 * secteur et ville. Comptes uniquement (aucun nom de client).   npx tsx scripts/authority-coverage.ts [--json]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { authorityCoverage, type Row } from '../src/lib/authority-coverage'

const payload = await getPayload({ config })
const m = await authorityCoverage(payload)
if (process.argv.includes('--json')) {
  console.log(JSON.stringify(m, null, 2))
  process.exit(0)
}
const s = m.summary
const table = (title: string, rows: Row[]) => [
  `## ${title}`,
  '',
  '| Page | Projets | Vidéos | Études de cas | Références | En attente de droits |',
  '|---|---|---|---|---|---|',
  ...rows.map((r) => `| ${r.slug}${r.gap ? ' ⚠️' : ''} | ${r.public.project} | ${r.public.video} | ${r.public.caseStudy} | ${r.public.client} | ${r.pending} |`),
  '',
]
console.log(
  [
    `# Matrice de couverture de l'autorité — ${m.generatedAt.slice(0, 10)}`,
    '',
    'Preuves publiables : projets et vidéos approuvés (travail confirmé, publication autorisée, consentements si sensible),',
    'études de cas publiées et vérifiées, références clients vérifiées et autorisées. ⚠️ = aucune preuve publiable.',
    '',
    `- Services couverts : ${s.services.covered}/${s.services.total}`,
    `- Secteurs couverts : ${s.sectors.covered}/${s.sectors.total}`,
    `- Villes couvertes : ${s.cities.covered}/${s.cities.total}`,
    `- Preuves publiables : ${s.publicProofs} ; en attente de droits : ${s.pendingProofs} ; témoignages vérifiés : ${m.verifiedTestimonials}`,
    '',
    ...table('Services', m.services),
    ...table('Secteurs', m.sectors),
    ...table('Villes', m.cities),
  ].join('\n'),
)
process.exit(0)
