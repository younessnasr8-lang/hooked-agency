import { getPayload } from 'payload'
import config from '@payload-config'
import fs from 'node:fs'
// Comparatif #41 (publié) : ajoute deux liens vers les nouveaux guides, en VERSION BROUILLON uniquement.
// La version publiée n'est pas modifiée. Simulation par défaut ; --apply pour écrire.
type Loc = 'fr' | 'en' | 'ar'
const APPLY = process.argv.includes('--apply')
const ID = 41
const ADD: Record<Loc, { text: string; links: [string, string][] }> = {
  fr: { text: 'À lire aussi : ', links: [['Comment générer des leads qualifiés au Maroc', '/fr/blog/generer-leads-qualifies-maroc'], ['Budget marketing digital pour une PME au Maroc', '/fr/blog/budget-marketing-digital-pme-maroc']] },
  en: { text: 'Also read: ', links: [['How to generate qualified leads in Morocco', '/en/blog/how-to-generate-qualified-leads-morocco'], ['Digital marketing budget for small businesses in Morocco', '/en/blog/digital-marketing-budget-small-business-morocco']] },
  ar: { text: 'اقرأ أيضاً: ', links: [['كيف تحصل على عملاء محتملين مؤهلين في المغرب', '/ar/blog/__AR1__'], ['ميزانية التسويق الرقمي للمقاولات الصغرى والمتوسطة', '/ar/blog/__AR2__']] },
}
const txt = (n: any): string => (n.text ?? '') + (n.children ?? []).map(txt).join('')
const link = (t: string, url: string) => ({ type: 'link', version: 3, direction: 'ltr', format: '', indent: 0, fields: { linkType: 'custom', url, newTab: false }, children: [{ type: 'text', version: 1, text: t, format: 0, mode: 'normal', style: '', detail: 0 }] })
const T = (t: string) => ({ type: 'text', version: 1, text: t, format: 0, mode: 'normal', style: '', detail: 0 })
async function main() {
  const payload = await getPayload({ config })
  const slugs: Record<string, any> = {}
  for (const id of [59, 51]) for (const l of ['en', 'ar'] as Loc[]) slugs[id + l] = ((await payload.findByID({ collection: 'posts', id, locale: l, draft: true, depth: 0, overrideAccess: true })) as any).slug
  ADD.en.links[0][1] = '/en/blog/' + slugs['59en']; ADD.en.links[1][1] = '/en/blog/' + slugs['51en']
  ADD.ar.links[0][1] = '/ar/blog/' + slugs['59ar']; ADD.ar.links[1][1] = '/ar/blog/' + slugs['51ar']
  const snap: any = {}
  for (const l of ['fr', 'en', 'ar'] as Loc[]) {
    const pub: any = await payload.findByID({ collection: 'posts', id: ID, locale: l, draft: false, depth: 0, overrideAccess: true })
    const lat: any = await payload.findByID({ collection: 'posts', id: ID, locale: l, draft: true, depth: 0, overrideAccess: true })
    snap[l] = lat
    if (pub._status !== 'published') throw new Error('#41 non publié ?')
    if (JSON.stringify(pub.body) !== JSON.stringify(lat.body)) throw new Error(l + ' : un brouillon non publié existe déjà, arrêt')
    const ch = lat.body.root.children
    console.log(l, 'slug', lat.slug, 'blocs', ch.length, '| fin :', ch.slice(-4).map((n: any) => (n.tag || n.type) + ':' + txt(n).slice(0, 70)).join(' || '))
    if (JSON.stringify(ch).includes(ADD[l].links[0][1])) { console.log(l, 'lien déjà présent'); continue }
    const last = ch[ch.length - 1]
    if (last.type !== 'list') throw new Error(l + ' : dernier bloc non liste')
    const clone = (t: string, url: string) => { const li = JSON.parse(JSON.stringify(last.children[0])); const lk = li.children.find((c: any) => c.type === 'link' || c.type === 'autolink'); if (!lk) throw new Error('pas de lien modèle'); lk.fields = { ...lk.fields, linkType: 'custom', url }; lk.children = [{ ...lk.children[0], text: t }]; li.children = [lk]; return li }
    const items = ADD[l].links.map(([t, u]) => clone(t, u))
    items.forEach((it: any, i: number) => (it.value = last.children.length + i + 1))
    console.log(l, 'modèle :', JSON.stringify(last.children[0]).slice(0, 220)); console.log(l, 'ajout :', ADD[l].links.map((x) => x[1]).join(' , '))
    if (APPLY) {
      await payload.update({ collection: 'posts', id: ID, locale: l, draft: true, overrideAccess: true, data: { body: { root: { ...lat.body.root, children: [...ch.slice(0, -1), { ...last, children: [...last.children, ...items] }] } } } as any })
    }
  }
  fs.writeFileSync('/out/post41-avant-' + Date.now() + '.json', JSON.stringify(snap))
  if (APPLY) for (const l of ['fr', 'en', 'ar'] as Loc[]) {
    const pub: any = await payload.findByID({ collection: 'posts', id: ID, locale: l, draft: false, depth: 0, overrideAccess: true })
    const lat: any = await payload.findByID({ collection: 'posts', id: ID, locale: l, draft: true, depth: 0, overrideAccess: true })
    console.log(l, 'publié inchangé :', JSON.stringify(pub.body) === JSON.stringify(snap[l].body) && pub._status === 'published', '| brouillon contient le lien :', JSON.stringify(lat.body).includes(ADD[l].links[0][1]), '| statut brouillon :', lat._status)
  }
  console.log(APPLY ? 'FIN OK' : 'MODE CONTRÔLE : rien écrit')
  process.exit(0)
}
main().catch((e) => { console.error('ERREUR', e.message); process.exit(1) })
