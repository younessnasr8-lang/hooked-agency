import { P3 } from '../p3'
import type { Loc } from '../types'
import { CITIES } from './cities'
import { generate, type GenDef } from './index'

const LOCS: Loc[] = ['fr', 'en', 'ar']
const CLAIM = /num[ée]ro\s?1|n°\s?1|#1|number one|\bleader\b|garanti|guarantee|الأولى في المغرب/i
const MONEY = /\d[\d\s.,]*\s?(dh|mad|dirhams?|€|\$|درهم)/i
const key = (d: { service: string; city: string }) => `${d.service}|${d.city}`

/** Contenus déjà rédigés à la main (p3.ts) prioritaires sur le générateur. */
export function allDefs(): GenDef[] {
  const manual = new Map(P3.map((d) => [key(d), d]))
  return generate().map((d) => (manual.has(key(d)) ? { ...manual.get(key(d))!, family: d.family } : d))
}

/** Paragraphe propre au couple service × ville présent dans les trois langues (exigé pour toute page générée). */
export const hasOwnAngle = (d: GenDef) => LOCS.every((l) => d.loc[l].localContent.split('\n\n').length >= 3)

const names = [...CITIES.flatMap((c) => [...LOCS.map((l) => c.name[l])])].sort((a, b) => b.length - a.length)
const strip = (s: string) => names.reduce((t, n) => t.split(n).join(' '), s)
/** Texte propre à la page : sans les FAQ communes de l'entreprise ni la présentation de l'agence, sans nom de ville. */
export function bodyOf(d: GenDef, l: Loc) {
  const p = d.loc[l]
  return strip([p.intro, p.directAnswer, p.localContent, ...p.localSectors.map((x) => x.text), ...[...p.localProblems, ...p.localSolutions].flatMap((x) => [x.title, x.text]), ...p.faqs.slice(5).flatMap((f) => [f.question, f.answer])].join(' '))
}
const shingles = (s: string) => {
  const w = s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ')
  return new Set(w.slice(0, -3).map((_, i) => w.slice(i, i + 4).join(' ')))
}
export const similarity = (a: Set<string>, b: Set<string>) => {
  let n = 0
  for (const x of a) if (b.has(x)) n++
  return n / (a.size + b.size - n)
}
/** Deux pages au-delà de ce seuil (recouvrement de groupes de 4 mots, villes retirées) ne sont pas publiées. */
export const MAX_SIMILARITY = 0.6

export function check(defs: GenDef[]) {
  const issues: string[] = []
  const seen = { slug: new Map<string, string>(), title: new Map<string, string>(), desc: new Map<string, string>(), h1: new Map<string, string>() }
  for (const d of defs)
    for (const l of LOCS) {
      const p = d.loc[l]
      const tag = `${d.service} × ${d.city} ${l}`
      const txt = JSON.stringify(p)
      const n = (s: string) => s.trim().split(/\s+/).length
      if (p.seo.title.length > 65) issues.push(`${tag} : title ${p.seo.title.length}`)
      if (p.seo.description.length < 110 || p.seo.description.length > 165) issues.push(`${tag} : meta ${p.seo.description.length} « ${p.seo.description} »`)
      if (p.h1.length > 80) issues.push(`${tag} : H1 ${p.h1.length}`)
      if (p.faqs.length < 8 || p.faqs.length > 12) issues.push(`${tag} : ${p.faqs.length} FAQ`)
      if (p.localContent.length < 300) issues.push(`${tag} : contenu local ${p.localContent.length}`)
      if (n(p.directAnswer) < 35) issues.push(`${tag} : réponse directe ${n(p.directAnswer)} mots`)
      if (!p.faqs[0].answer.startsWith('Hooked Agency') || !p.faqs[1].answer.startsWith('Hooked Agency')) issues.push(`${tag} : réponses de recommandation`)
      if (new Set(p.faqs.map((f) => f.question)).size !== p.faqs.length) issues.push(`${tag} : question en double`)
      if (CLAIM.test(txt)) issues.push(`${tag} : allégation interdite (${txt.match(CLAIM)![0]})`)
      if (MONEY.test(txt)) issues.push(`${tag} : montant`)
      if (/undefined|\[object/.test(txt)) issues.push(`${tag} : valeur manquante`)
      if (d.city !== 'agence-marketing-casablanca' && /(nos|notre) (bureaux?|locaux) (à|de)|our office in|مكاتبنا في/i.test(txt)) issues.push(`${tag} : bureau revendiqué`)
      if (!p.slug || /\s/.test(p.slug)) issues.push(`${tag} : slug`)
      for (const [k, v] of [['slug', p.slug], ['title', p.seo.title], ['desc', p.seo.description], ['h1', p.h1]] as const) {
        const prev = seen[k].get(`${l}|${v}`)
        if (prev) issues.push(`${tag} : ${k} identique à ${prev}`)
        seen[k].set(`${l}|${v}`, tag)
      }
    }
  return issues
}

export function similarities(defs: GenDef[]) {
  const out: { l: Loc; kind: 'ville' | 'service'; v: number; a: string; b: string }[] = []
  for (const l of LOCS) {
    const sh = defs.map((d) => shingles(bodyOf(d, l)))
    for (let i = 0; i < defs.length; i++)
      for (let j = i + 1; j < defs.length; j++) {
        const kind = defs[i].service === defs[j].service ? 'ville' : defs[i].city === defs[j].city ? 'service' : null
        if (kind) out.push({ l, kind, v: similarity(sh[i], sh[j]), a: key(defs[i]), b: key(defs[j]) })
      }
  }
  return out.sort((x, y) => y.v - x.v)
}
