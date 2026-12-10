/**
 * Contrôle « aucune page publiée perdue ».
 *   npm run check:published -- --save   enregistre la liste des documents publiés (reports/published-baseline.json)
 *   npm run check:published             échoue si un document de la référence n'est plus publié
 * À lancer avant et après tout script de contenu, et dans le workflow de déploiement.
 * Une dépublication volontaire se déclare dans reports/published-allowlist.json (["services:114", …]).
 */
import 'dotenv/config'
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const COLLECTIONS = ['services', 'cities', 'local-services', 'pages', 'sectors'] as const
const BASE = 'reports/published-baseline.json'
const ALLOW = 'reports/published-allowlist.json'

async function main() {
  const payload = await getPayload({ config })
  const now: Record<string, string> = {}
  for (const collection of COLLECTIONS) {
    const r = await payload.find({
      collection,
      where: { _status: { equals: 'published' } },
      limit: 5000,
      depth: 0,
      overrideAccess: true,
      locale: 'fr',
      select: { slug: true } as never,
    })
    for (const d of r.docs as unknown as { id: number; slug?: string }[])
      now[`${collection}:${d.id}`] = d.slug ?? ''
  }
  if (process.argv.includes('--save')) {
    fs.writeFileSync(BASE, JSON.stringify(now, null, 1))
    console.log(`Référence enregistrée : ${Object.keys(now).length} documents publiés`)
    process.exit(0)
  }
  const base = JSON.parse(fs.readFileSync(BASE, 'utf8')) as Record<string, string>
  const allow = new Set<string>(
    fs.existsSync(ALLOW) ? JSON.parse(fs.readFileSync(ALLOW, 'utf8')) : [],
  )
  const lost = Object.keys(base).filter((k) => !(k in now) && !allow.has(k))
  const added = Object.keys(now).filter((k) => !(k in base))
  console.log(
    `${Object.keys(now).length} publiés (référence ${Object.keys(base).length}) · nouveaux : ${added.length}`,
  )
  if (lost.length) {
    console.error(
      `✘ ${lost.length} document(s) dépublié(s) : ${lost.map((k) => `${k} (${base[k]})`).join(', ')}`,
    )
    process.exit(1)
  }
  console.log('✔ aucune page publiée perdue')
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
