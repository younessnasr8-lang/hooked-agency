/**
 * Importe le plan d'enrichissement local (P1 / P2 / P3 / protégées) dans l'inventaire d'indexation de Hooked OS.
 *   npx tsx scripts/seo/import-enrich-plan.ts <plan-pages.json> [--apply]
 * Sans --apply : simulation (aucune écriture). Le fichier reste privé (/srv/hooked-private/seo/plan-pages.json) :
 * il contient des données Keyword Planner et Search Console. Seuls les champs « enrich* » sont écrits ; l'avancement
 * (enrichStatus) déjà saisi n'est jamais écrasé. Aucune page n'est créée, modifiée ou réécrite.
 */
import 'dotenv/config'
import { readFileSync } from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'

type Row = {
  path: string
  lang: string
  service: string
  city: string
  demand: number
  keywords: number
  cpc: number
  localChars: number
  faqs: number
  problems: number
  solutions: number
  state: string
  serviceDemand: number
  impr: number
  pos: number | null
  protect: boolean
  thin: boolean
  score: number
  tier: string
}
const SITE = 'https://hookeddigitalagency.com'
const TIER: Record<string, string> = { P1: 'p1', P2: 'p2', P3: 'p3', protéger: 'protect' }

function reasons(r: Row): string {
  const out: string[] = []
  if (r.protect) out.push(`Page performante (${r.impr} impressions, position moyenne ${r.pos ?? '—'}) : protégée, aucune réécriture.`)
  out.push(`État Google relevé : ${r.state}.`)
  out.push(r.demand > 0 ? `Demande locale mesurée (Keyword Planner) : ${r.demand} recherches/mois sur ${r.keywords} mot(s)-clé(s), CPC ${r.cpc}.` : `Aucune demande locale mesurée ; demande du service au niveau national : ${r.serviceDemand}.`)
  out.push(`Contenu propre : ${r.localChars} caractères, ${r.problems} problèmes, ${r.solutions} solutions, ${r.faqs} FAQ.`)
  if (r.thin && !r.protect) out.push('Recommandation : ajouter des problèmes, solutions et FAQ propres à la ville (faits vérifiés uniquement), puis renforcer les liens depuis la page ville et le service national.')
  return out.join('\n')
}

async function main() {
  const file = process.argv[2]
  const apply = process.argv.includes('--apply')
  if (!file) throw new Error('Usage : import-enrich-plan.ts <plan-pages.json> [--apply]')
  const rows = JSON.parse(readFileSync(file, 'utf8')) as Row[]
  const payload = await getPayload({ config })
  const counts: Record<string, number> = { updated: 0, unchanged: 0, missing: 0 }
  for (const r of rows) {
    const prio = TIER[r.tier]
    if (!prio) {
      console.log(`? palier inconnu ${r.tier} : ${r.path}`)
      continue
    }
    const res = await payload.find({ collection: 'index-urls', where: { url: { equals: SITE + encodeURI(r.path) } }, limit: 1, depth: 0, overrideAccess: true })
    const doc = res.docs[0] as { id: number; enrichPriority?: string | null; enrichScore?: number | null; enrichStatus?: string | null } | undefined
    if (!doc) {
      counts.missing++
      console.log(`✘ absente de l'inventaire : ${r.path}`)
      continue
    }
    if (doc.enrichPriority === prio && doc.enrichScore === r.score) {
      counts.unchanged++
      continue
    }
    counts.updated++
    if (apply)
      await payload.update({
        collection: 'index-urls',
        id: doc.id,
        overrideAccess: true,
        data: {
          enrichPriority: prio,
          enrichScore: r.score,
          enrichReasons: reasons(r),
          enrichFacts: { source: 'plan-enrichissement-2026-12-21', service: r.service, city: r.city, demand: r.demand, keywords: r.keywords, cpc: r.cpc, localChars: r.localChars, faqs: r.faqs, problems: r.problems, solutions: r.solutions, state: r.state, impressions: r.impr, position: r.pos, thin: r.thin },
          ...(doc.enrichStatus ? {} : { enrichStatus: 'todo' }),
        } as never,
        context: { skipIndexation: true },
      })
  }
  console.log(`${apply ? 'APPLIQUÉ' : 'SIMULATION'} — ${JSON.stringify(counts)} sur ${rows.length} lignes`)
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
