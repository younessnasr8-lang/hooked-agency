/**
 * Guide « Choisir une agence SEO » (page 21) : remplace le lien vers l'article non publié par le service
 * publié « Accompagnement marketing digital 360° » (id 116) et déclare les services liés Agence SEO (103)
 * et Agence GEO (109), pour que le moteur de maillage lie ces services au guide. Simulation sauf APPLY=1.
 */
import { getPayload, type Where } from 'payload'
import config from '../../src/payload.config'
import { rebuildLinks } from '../../src/lib/linking'

const APPLY = process.env.APPLY === '1'
const PAGE = 21
const TARGET = 116
const RELATED = [103, 109]
const VERB: Record<string, [string, string]> = {
  fr: ['lisez aussi ', 'voyez aussi '],
  en: ['also read ', 'see also '],
  ar: ['اقرأ أيضا ', 'اطلع أيضا على '],
}
const LABEL: Record<string, string> = {
  fr: 'notre accompagnement marketing digital 360°',
  en: 'our full-service digital marketing support',
  ar: 'مرافقتنا التسويقية الشاملة',
}
type N = { type?: string; text?: string; fields?: { url?: string; linkType?: string }; children?: N[] }

const payload = await getPayload({ config })
let changes = 0
for (const locale of ['fr', 'en', 'ar'] as const) {
  const svc = await payload.findByID({ collection: 'services', id: TARGET, locale, depth: 0, overrideAccess: true, select: { slug: true, _status: true } as never })
  const slug = (svc as { slug?: string; _status?: string }).slug
  if (!slug || (svc as { _status?: string })._status !== 'published') throw new Error(`service ${TARGET} non publié en ${locale}`)
  const url = `/${locale}/${slug}`
  const doc = (await payload.findByID({ collection: 'pages', id: PAGE, locale, depth: 0, draft: false, overrideAccess: true })) as unknown as { _status: string; layout: { blockType: string; content?: { root: N } }[] }
  if (doc._status !== 'published') throw new Error('page 21 non publiée')
  let n = 0
  const walk = (node: N) => {
    const kids = node.children ?? []
    kids.forEach((k, i) => {
      if (k.type === 'link' && k.fields?.url?.includes('/blog/')) {
        console.log(`${locale} avant : ${k.fields.url} « ${(k.children ?? []).map((c) => c.text).join('')} »`)
        k.fields = { ...k.fields, url, linkType: 'custom' }
        k.children = [{ ...(k.children?.[0] ?? { type: 'text' }), text: LABEL[locale] }]
        const prev = kids[i - 1]
        if (prev?.text?.endsWith(VERB[locale][0])) prev.text = prev.text.slice(0, -VERB[locale][0].length) + VERB[locale][1]
        console.log(`${locale} après : ${url} « ${LABEL[locale]} » — texte précédent : « …${prev?.text?.slice(-40)} »`)
        n++
      } else walk(k)
    })
  }
  for (const b of doc.layout) if (b.blockType === 'richText' && b.content?.root) walk(b.content.root)
  if (n !== 1) throw new Error(`${locale} : ${n} lien(s) trouvé(s) au lieu de 1`)
  changes += n
  if (APPLY)
    await payload.update({
      collection: 'pages', id: PAGE, locale, overrideAccess: true, draft: false,
      data: { layout: doc.layout, _status: 'published', ...(locale === 'fr' ? { relatedServices: RELATED } : {}) } as never,
      context: { skipLinkRebuild: true },
    })
}
if (APPLY && process.env.FULL_REBUILD === "1") {
  const r = await rebuildLinks(payload)
  console.log("maillage reconstruit", JSON.stringify(r))
} else if (APPLY) {
  // Mode ciblé : seulement les liens « service lié » vers le guide, identiques à ceux du moteur (sans reconstruire le graphe)
  let created = 0
  for (const sid of RELATED)
    for (const locale of ["fr", "en", "ar"] as const) {
      const where: Where = { and: [{ sourceKey: { equals: `services:${sid}` } }, { targetKey: { equals: `pages:${PAGE}` } }, { language: { equals: locale } }] }
      if ((await payload.count({ collection: "internal-links", where, overrideAccess: true })).totalDocs) continue
      const s = (await payload.findByID({ collection: "services", id: sid, locale, depth: 0, overrideAccess: true, select: { title: true } as never })) as { title?: string }
      const p = (await payload.findByID({ collection: "pages", id: PAGE, locale, depth: 0, overrideAccess: true, select: { title: true } as never })) as { title?: string }
      await payload.create({ collection: "internal-links", overrideAccess: true, data: { sourceKey: `services:${sid}`, targetKey: `pages:${PAGE}`, language: locale, anchor: p.title, sourceLabel: s.title, targetLabel: p.title, rule: "related-service", status: "auto", score: 45 } as never })
      created++
    }
  console.log("liens ciblés créés :", created)
}
const links = await payload.find({ collection: 'internal-links', depth: 0, limit: 50, overrideAccess: true, where: { targetKey: { equals: `pages:${PAGE}` } } })
console.log(`${APPLY ? 'APPLIQUÉ' : 'SIMULATION'} : ${changes} lien(s) remplacé(s) ; liens du moteur vers le guide :`, links.docs.map((l) => `${(l as { sourceKey: string }).sourceKey} ${(l as { language: string }).language} ${(l as { status: string }).status}`).join(', ') || 'aucun')
process.exit(0)
