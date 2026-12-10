/**
 * Contrôle de couverture FR / EN / AR (lecture seule, dernières versions y compris brouillons) :
 * champs obligatoires renseignés, même nombre d'éléments par langue (sous-services, livrables, FAQ…),
 * texte arabe réellement en arabe, absence de copie non traduite, longueurs SEO, illustrations.
 * Usage : npx tsx scripts/check-multilingual.ts → reports/multilingual-coverage.json + .md
 */
import 'dotenv/config'
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'

type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
type Doc = Record<string, any>
const payload = await getPayload({ config })
const get = (o: Doc, p: string): any => p.split('.').reduce<any>((a, k) => (a == null ? a : a[k]), o)
const arabicShare = (s: string) => {
  const letters = s.replace(/[^\p{L}]/gu, '')
  return letters.length ? (letters.match(/\p{Script=Arabic}/gu)?.length ?? 0) / letters.length : 1
}
const words = (s: unknown) => (typeof s === 'string' ? s.trim().split(/\s+/).filter(Boolean).length : 0)

type Spec = { collection: 'services' | 'cities' | 'local-services' | 'sectors' | 'pages' | 'posts'; label: string; fields: string[]; arrays: string[]; strategic?: (d: Doc) => boolean }
const SPECS: Spec[] = [
  { collection: 'services', label: 'Service', fields: ['title', 'slug', 'h1', 'cardDescription', 'intro', 'directAnswer', 'seo.title', 'seo.description', 'seo.primaryKeyword'], arrays: ['subServices', 'problems', 'deliverables', 'methodology', 'faqs'] },
  { collection: 'cities', label: 'Ville', fields: ['name', 'slug', 'intro', 'seo.title', 'seo.description'], arrays: [] },
  { collection: 'local-services', label: 'Page locale', fields: ['slug', 'h1', 'intro', 'directAnswer', 'seo.title', 'seo.description'], arrays: [] },
  { collection: 'sectors', label: 'Secteur', fields: ['name', 'slug', 'h1', 'intro', 'seo.title', 'seo.description'], arrays: [] },
  { collection: 'pages', label: 'Page', fields: ['title', 'slug', 'seo.title', 'seo.description'], arrays: [] },
  { collection: 'posts', label: 'Article', fields: ['title', 'slug', 'excerpt', 'seo.title', 'seo.description'], arrays: [] },
]

const rows: Doc[] = []
for (const spec of SPECS) {
  const ids = (await payload.find({ collection: spec.collection, limit: 500, depth: 0, draft: true, overrideAccess: true, pagination: false })).docs.map((d) => d.id as number)
  for (const id of ids) {
    const d = {} as Record<Loc, Doc>
    for (const l of LOCS) d[l] = (await payload.findByID({ collection: spec.collection, id, locale: l, draft: true, depth: 0, overrideAccess: true, fallbackLocale: false as never })) as Doc
    const issues: string[] = []
    for (const f of spec.fields) for (const l of LOCS) if (!get(d[l], f)) issues.push(`${l} : ${f} vide`)
    for (const a of spec.arrays) {
      const n = LOCS.map((l) => (get(d[l], a) ?? []).length)
      if (new Set(n).size > 1) issues.push(`${a} : ${n.join('/')} (FR/EN/AR)`)
      if (n[0] === 0 && a === 'subServices') issues.push('aucun sous-service')
    }
    for (const f of spec.fields.filter((f) => !/slug|primaryKeyword/.test(f))) {
      const fr = get(d.fr, f)
      for (const l of ['en', 'ar'] as const) {
        const v = get(d[l], f)
        if (typeof v === 'string' && typeof fr === 'string' && v.length > 25 && v === fr) issues.push(`${l} : ${f} identique au FR (non traduit)`)
      }
      const ar = get(d.ar, f)
      if (typeof ar === 'string' && ar.length > 20 && arabicShare(ar) < 0.4) issues.push(`ar : ${f} peu arabe (${Math.round(arabicShare(ar) * 100)} %)`)
    }
    for (const l of LOCS) {
      const t = get(d[l], 'seo.title')
      const m = get(d[l], 'seo.description')
      if (t && t.length > 65) issues.push(`${l} : title ${t.length} car.`)
      if (m && (m.length < 70 || m.length > 170)) issues.push(`${l} : meta ${m.length} car.`)
    }
    if (spec.collection === 'services') {
      if (!d.fr.heroImage) issues.push('illustration absente')
      const sub = (d.fr.subServices ?? []).filter((x: Doc) => !x.image).length
      if (sub) issues.push(`${sub} sous-service(s) sans illustration`)
    }
    if (spec.collection === 'cities' && !d.fr.heroImage) issues.push('illustration absente')
    if (spec.collection === 'sectors' && !d.fr.image) issues.push('illustration absente')
    rows.push({
      type: spec.label, id, slugFr: d.fr.slug, titre: d.fr.title ?? d.fr.name ?? d.fr.h1,
      statut: ((await payload.findByID({ collection: spec.collection, id, depth: 0, overrideAccess: true, draft: false })) as Doc)._status === 'published' ? 'publiée' : 'brouillon',
      motsIntroFr: words(d.fr.intro), motsIntroEn: words(d.en.intro), motsIntroAr: words(d.ar.intro),
      faqFr: (d.fr.faqs ?? []).length, faqEn: (d.en.faqs ?? []).length, faqAr: (d.ar.faqs ?? []).length,
      sousServices: (d.fr.subServices ?? []).length,
      issues,
    })
  }
}
const ok = rows.filter((r) => !r.issues.length).length
fs.writeFileSync('reports/multilingual-coverage.json', JSON.stringify({ generatedAt: new Date().toISOString(), total: rows.length, ok, rows }, null, 1))
const md = [
  `# Couverture FR / EN / AR — ${new Date().toISOString().slice(0, 16).replace('T', ' ')}`,
  '',
  `${rows.length} contenus contrôlés (dernières versions, brouillons inclus) · ${ok} sans anomalie · ${rows.length - ok} à corriger.`,
  '',
  '| Type | Contenu | Statut | Anomalies |',
  '| --- | --- | --- | --- |',
  ...rows.filter((r) => r.issues.length).map((r) => `| ${r.type} | ${r.slugFr} | ${r.statut} | ${r.issues.join(' ; ')} |`),
]
fs.writeFileSync('reports/multilingual-coverage.md', md.join('\n') + '\n')
console.log(`✔ ${rows.length} contenus · ${ok} OK · ${rows.length - ok} avec anomalies`)
process.exit(0)
