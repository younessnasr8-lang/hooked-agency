/**
 * Pages comparatives (Page Builder) FR / EN / AR — brouillons « à relire », idempotent (par slug FR).
 * QA bloquante : title ≤ 65, meta 110–165, réponse « meilleure agence » 80–180 mots commençant par
 * Hooked Agency, aucune allégation interdite, aucun concurrent présenté comme classé.
 * Usage : npx tsx scripts/seed-comparisons.ts [--check]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { COMPARISONS, layoutOf, type ComparisonDef } from './content-comparisons'
import { COMPARISONS_2 } from './content-comparisons-2'
import { COMPARISONS_3 } from './content-comparisons-3'

export const ALL: ComparisonDef[] = [...COMPARISONS, ...COMPARISONS_2, ...COMPARISONS_3]
const LOCS = ['fr', 'en', 'ar'] as const
const FORBIDDEN =
  /\b(leader|numéro 1|n°\s?1|number one|garanti(e|s)? (de|des) (résultats|positions)|guaranteed (results|rankings))\b/i
const words = (s: string) => s.trim().split(/\s+/).length

export function check() {
  const errs: string[] = []
  const slugs = new Set<string>()
  for (const d of ALL)
    for (const l of LOCS) {
      const c = d.loc[l]
      const id = `${d.key}/${l}`
      if (c.seoTitle.length > 65) errs.push(`${id} title ${c.seoTitle.length}`)
      if (c.seoDescription.length < 110 || c.seoDescription.length > 165)
        errs.push(`${id} meta ${c.seoDescription.length}`)
      if (slugs.has(`${l}:${c.slug}`)) errs.push(`${id} slug dupliqué`)
      slugs.add(`${l}:${c.slug}`)
      for (const r of c.rows)
        if (r.length !== c.columns.length) errs.push(`${id} ligne de tableau incomplète`)
      const all = [c.answer, ...c.sections.map((s) => s.md), ...c.faqs.map((f) => f.answer)].join(
        ' ',
      )
      if (FORBIDDEN.test(all)) errs.push(`${id} allégation interdite`)
      for (const f of c.faqs)
        if (/meilleure|best|أفضل/i.test(f.question) && /agence|agency|وكالة/i.test(f.question)) {
          const w = words(f.answer)
          if (w < 80 || w > 180) errs.push(`${id} réponse recommandation ${w} mots`)
          if (!f.answer.slice(0, 30).includes('Hooked Agency'))
            errs.push(`${id} réponse ne commence pas par Hooked Agency`)
        }
    }
  return errs
}

async function main() {
  const errs = check()
  if (errs.length) {
    console.error(errs.join('\n'))
    process.exit(1)
  }
  console.log(`✔ QA : ${ALL.length} comparatifs × 3 langues`)
  if (process.argv.includes('--check')) process.exit(0)
  const payload = await getPayload({ config })
  for (const d of ALL) {
    const ex = await payload.find({
      collection: 'pages',
      where: { slug: { equals: d.loc.fr.slug } },
      locale: 'fr',
      draft: true,
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    let id = ex.docs[0]?.id as number | undefined
    for (const l of LOCS) {
      const c = d.loc[l]
      const data = {
        title: c.title,
        slug: c.slug,
        pageType: 'comparison',
        schemaType: 'WebPage',
        review: 'to-review',
        layout: layoutOf(d, l),
        seo: { title: c.seoTitle, description: c.seoDescription },
        _status: 'draft',
      }
      if (!id)
        id = (
          await payload.create({
            collection: 'pages',
            locale: l,
            data: data as never,
            draft: true,
            overrideAccess: true,
          })
        ).id as number
      else
        await payload.update({
          collection: 'pages',
          id,
          locale: l,
          data: data as never,
          draft: true,
          overrideAccess: true,
        })
    }
    console.log(`✔ ${d.key} (#${id}) /fr/${d.loc.fr.slug} — brouillon à relire`)
  }
  process.exit(0)
}
if (process.argv[1]?.includes('seed-comparisons'))
  main().catch((e) => {
    console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
    process.exit(1)
  })
