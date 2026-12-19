/** Contrôle hors base des contenus du programme « 32 familles ». npx tsx scripts/check-32-families.ts [--sample] */
import { allDefs, check, hasOwnAngle, MAX_SIMILARITY, similarities } from './content-local-pages/gen/check'

const all = allDefs()
const defs = all.filter(hasOwnAngle)
console.log(`sans paragraphe propre (pages déjà publiées ou rédigées à la main) : ${all.length - defs.length}`)
const issues = check(defs)
console.log(`${defs.length} combinaisons × 3 langues ; anomalies : ${issues.length}`)
for (const i of issues.slice(0, 60)) console.log('  -', i)
const sims = similarities(defs)
for (const kind of ['ville', 'service'] as const)
  for (const l of ['fr', 'en', 'ar'] as const) {
    const s = sims.filter((x) => x.kind === kind && x.l === l).map((x) => x.v)
    console.log(`similarité ${kind === 'ville' ? 'même service, autre ville' : 'même ville, autre service'} ${l} : max ${s[0].toFixed(2)} · médiane ${s[s.length >> 1].toFixed(2)} · au-delà du seuil ${s.filter((v) => v > MAX_SIMILARITY).length}/${s.length}`)
  }
for (const x of sims.slice(0, 8)) console.log(`  ${x.v.toFixed(2)} ${x.l} ${x.a} ~ ${x.b}`)
if (process.argv.includes('--sample')) console.log(JSON.stringify(defs.find((d) => d.service === 'agence-google-ads' && d.city === 'agence-marketing-agadir')!.loc, null, 1))
process.exit(issues.length || sims[0].v > MAX_SIMILARITY ? 1 : 0)
