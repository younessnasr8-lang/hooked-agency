/**
 * Rédaction des guides Hooked Insights en FR / EN / AR (brouillons « à relire »).
 * - Fusionne les opportunités Keyword Planner qui portent sur le même sujet dans des langues différentes
 *   (un seul article, trois langues) pour éviter la cannibalisation ; supprime les plans en double
 *   (brouillons jamais publiés créés par seed-blog).
 * - Contrôle qualité bloquant : longueurs SEO, longueur du contenu, FAQ, allégations interdites,
 *   langue du texte, unicité des slugs.
 * - Ajoute une section « outils » avec de vrais liens vers les outils gratuits.
 * Usage : npx tsx scripts/seed-guides.ts [--check] [--only=key1,key2]
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { md } from './lib/lexical'
import { TOOLS, toolPath } from '../src/lib/tools/registry'
import { CATEGORIES } from './content-blog'
import type { Guide, Loc } from './guides/types'
import { BATCH1 } from './guides/batch1'
import { BATCH2 } from './guides/batch2'
import { BATCH3 } from './guides/batch3'
import { BATCH4 } from './guides/batch4'
import { BATCH5 } from './guides/batch5'
import { BATCH6 } from './guides/batch6'

export const GUIDES: Guide[] = [...BATCH1, ...BATCH2, ...BATCH3, ...BATCH4, ...BATCH5, ...BATCH6]

const LOCS: Loc[] = ['fr', 'en', 'ar']
const words = (s: string) => s.trim().split(/\s+/).length
const FORBIDDEN =
  /\b(leader|numéro 1|n°\s?1|#1|number one|garanti(e|s)? (de|des) (résultats|positions)|guaranteed (results|rankings)|la meilleure agence du maroc)\b/i
const TOOLS_TITLE: Record<Loc, string> = {
  fr: 'Outils gratuits pour passer à l’action',
  en: 'Free tools to put this into practice',
  ar: 'أدوات مجانية للتطبيق',
}

export function check(guides: Guide[]) {
  const errors: string[] = []
  const slugs = new Map<string, string>()
  for (const g of guides)
    for (const l of LOCS) {
      const L = g.loc[l]
      const id = `${g.key}/${l}`
      if (L.seoTitle.length > 65) errors.push(`${id} : title ${L.seoTitle.length} car.`)
      if (L.seoDescription.length < 110 || L.seoDescription.length > 165)
        errors.push(`${id} : meta ${L.seoDescription.length} car.`)
      const w = words(L.body)
      if (w < { fr: 520, en: 430, ar: 380 }[l]) errors.push(`${id} : contenu ${w} mots`)
      if (L.faqs.length < 3) errors.push(`${id} : ${L.faqs.length} FAQ`)
      if (FORBIDDEN.test(L.body + L.title + L.faqs.map((f) => f.answer).join(' ')))
        errors.push(`${id} : allégation interdite`)
      if (l === 'ar' && (L.body.match(/[؀-ۿ]/g)?.length ?? 0) < L.body.length * 0.4)
        errors.push(`${id} : texte arabe insuffisant`)
      if (l !== 'ar' && /[؀-ۿ]{3,}/.test(L.body)) errors.push(`${id} : arabe dans ${l}`)
      if ((L.body.match(/^## /gm)?.length ?? 0) < 4) errors.push(`${id} : moins de 4 sections H2`)
      if (/^# /m.test(L.body)) errors.push(`${id} : H1 dans le corps`)
      const k = `${l}:${L.slug}`
      if (slugs.has(k)) errors.push(`${id} : slug déjà utilisé par ${slugs.get(k)}`)
      slugs.set(k, g.key)
    }
  for (const g of guides) {
    if (!CATEGORIES.some((c) => c.key === g.category))
      errors.push(`${g.key} : catégorie ${g.category}`)
    for (const t of g.tools)
      if (!TOOLS.some((x) => x.key === t)) errors.push(`${g.key} : outil ${t}`)
    for (const s of g.sources)
      if (!/^https:\/\//.test(s.url)) errors.push(`${g.key} : source ${s.url}`)
  }
  return errors
}

function bodyWithTools(g: Guide, l: Loc) {
  const links = g.tools
    .map((k) => TOOLS.find((t) => t.key === k)!)
    .map((t) => `- [${t.loc[l].title}](${toolPath(l, t)}) — ${t.loc[l].description}`)
  return `${g.loc[l].body.trim()}\n\n## ${TOOLS_TITLE[l]}\n\n${links.join('\n')}\n`
}

async function main() {
  const only = process.argv
    .find((a) => a.startsWith('--only='))
    ?.slice(7)
    .split(',')
  const list = only ? GUIDES.filter((g) => only.includes(g.key)) : GUIDES
  const errors = check(GUIDES)
  if (errors.length) {
    console.error(errors.join('\n'))
    process.exit(1)
  }
  console.log(`✔ QA : ${GUIDES.length} guides × 3 langues conformes`)
  if (process.argv.includes('--check')) process.exit(0)

  const payload = await getPayload({ config })
  const cats = await payload.find({
    collection: 'post-categories',
    locale: 'fr',
    limit: 100,
    depth: 0,
    overrideAccess: true,
  })
  const catBySlug = new Map(
    (cats.docs as { id: number; slug: string }[]).map((c) => [c.slug, c.id]),
  )
  const catId = (key: string) => catBySlug.get(CATEGORIES.find((c) => c.key === key)!.slug.fr)

  for (const g of list) {
    const found = async (opp: number) =>
      (
        await payload.find({
          collection: 'posts',
          where: { opportunity: { equals: opp } },
          limit: 1,
          depth: 0,
          draft: true,
          overrideAccess: true,
        })
      ).docs[0] as { id: number; _status?: string } | undefined
    const main = await found(g.opps[0])
    // Doublons de sujet : plans jamais publiés → supprimés (le contenu est repris dans l'article fusionné)
    for (const opp of g.opps.slice(1)) {
      const dup = await found(opp)
      if (dup && dup.id !== main?.id) {
        if (dup._status === 'published')
          throw new Error(`${g.key} : doublon ${dup.id} publié, fusion manuelle requise`)
        await payload.delete({ collection: 'posts', id: dup.id, overrideAccess: true })
        console.log(`  – plan en double supprimé (#${dup.id}, opportunité ${opp})`)
      }
    }
    let id = main?.id
    for (const l of LOCS) {
      const L = g.loc[l]
      const data = {
        title: L.title,
        slug: L.slug,
        excerpt: L.excerpt,
        body: md(bodyWithTools(g, l)),
        faqs: L.faqs,
        sources: g.sources,
        kind: 'guide',
        review: 'to-review',
        opportunity: g.opps[0],
        categories: [catId(g.category)].filter(Boolean),
        relatedServices: g.services,
        seo: { title: L.seoTitle, description: L.seoDescription, primaryKeyword: L.keyword },
        cta: {},
        _status: 'draft',
      }
      if (!id)
        id = (
          await payload.create({
            collection: 'posts',
            locale: l,
            data: data as never,
            draft: true,
            overrideAccess: true,
          })
        ).id as number
      else
        await payload.update({
          collection: 'posts',
          id,
          locale: l,
          data: data as never,
          draft: true,
          overrideAccess: true,
        })
    }
    for (const opp of g.opps)
      await payload
        .update({
          collection: 'seo-opportunities',
          id: opp,
          data: { status: 'draft-created' } as never,
          overrideAccess: true,
        })
        .catch(() => undefined)
    console.log(`✔ ${g.key} (#${id}) FR/EN/AR — brouillon à relire`)
  }
  process.exit(0)
}

if (process.argv[1]?.includes('seed-guides'))
  main().catch((e) => {
    console.error(e?.data?.errors ? JSON.stringify(e.data.errors) : e)
    process.exit(1)
  })
