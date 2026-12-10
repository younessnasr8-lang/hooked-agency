/** Reconstruit le maillage interne (Internal Linking Engine) et affiche l'analyse. Usage : npx tsx scripts/rebuild-links.ts */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { analyseLinks, rebuildLinks } from '../src/lib/linking'

async function main() {
  const payload = await getPayload({ config })
  console.log('Reconstruction :', await rebuildLinks(payload))
  const a = await analyseLinks(payload)
  console.log(
    JSON.stringify(
      {
        nodes: a.nodes,
        links: a.links,
        byLanguage: Object.fromEntries(
          Object.entries(a.byLanguage).map(([l, v]) => [
            l,
            {
              links: v.links,
              orphans: v.orphans.length,
              excessive: v.excessive,
              broken: v.broken.length,
              orphanList: v.orphans.slice(0, 15),
            },
          ]),
        ),
      },
      null,
      1,
    ),
  )
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
