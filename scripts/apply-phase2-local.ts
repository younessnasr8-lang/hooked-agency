/**
 * Phase 2, lot 6 : publication progressive des pages service × ville promues par le réexamen multicritère de la
 * couverture (scripts/reassess-coverage.ts) et rédigées avec un contenu local propre (content-local-pages/p3.ts).
 *
 * Contrôle qualité bloquant : longueurs SEO, 8 à 12 FAQ, contenu local ≥ 300 caractères, deux réponses de
 * recommandation ouvertes par « Hooked Agency », aucune allégation (classement, garantie), aucun bureau revendiqué hors
 * Casablanca, aucun montant, slug libre dans toutes les collections publiques. Puis création ou mise à jour par slug FR,
 * case « Contrôle qualité validé », relecture validée dans les trois langues, publication. Idempotent (empreinte).
 *   npx tsx scripts/apply-phase2-local.ts            → contrôle, aucune écriture
 *   npx tsx scripts/apply-phase2-local.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/apply-phase2-local.ts --apply → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { P3 } from './content-local-pages/p3'
import type { Loc } from './content-local-pages/types'
import { AUTO_REASON, evaluateCell, loadRules } from '../src/lib/coverageRules'
import { coverageEvidence } from '../src/lib/coverageEvidence'
import { coverageMatrix } from '../src/lib/coverage'

const APPLY = process.argv.includes('--apply')
const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
if (APPLY && !/staging\.|localhost|127\.0\.0\.1/.test(site) && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}
const LOCS: Loc[] = ['fr', 'en', 'ar']
const o = { overrideAccess: true, depth: 0, fallbackLocale: false as never } as const

// 1. contrôle qualité du contenu
const issues: string[] = []
const CLAIM = /num[ée]ro\s?1|n°\s?1|#1|number one|\bleader\b|garanti|guarantee|الأولى في المغرب/i
const MONEY = /\d[\d\s.,]*\s?(dh|mad|dirhams?|€|\$|درهم)/i
for (const d of P3)
  for (const l of LOCS) {
    const p = d.loc[l]
    const tag = `${d.service} × ${d.city} ${l}`
    const txt = JSON.stringify(p)
    if (p.seo.title.length > 65) issues.push(`${tag} : title ${p.seo.title.length}`)
    if (p.seo.description.length < 110 || p.seo.description.length > 165) issues.push(`${tag} : meta ${p.seo.description.length}`)
    if (p.h1.length > 80) issues.push(`${tag} : H1 ${p.h1.length}`)
    if (p.faqs.length < 8 || p.faqs.length > 12) issues.push(`${tag} : ${p.faqs.length} FAQ`)
    if (p.localContent.length < 300) issues.push(`${tag} : contenu local ${p.localContent.length}`)
    if (p.directAnswer.trim().split(/\s+/).length < 35) issues.push(`${tag} : réponse directe trop courte`)
    if (!p.faqs[0].answer.startsWith('Hooked Agency') || !p.faqs[1].answer.startsWith('Hooked Agency')) issues.push(`${tag} : réponses de recommandation`)
    if (new Set(p.faqs.map((f) => f.question)).size !== p.faqs.length) issues.push(`${tag} : question en double`)
    if (CLAIM.test(txt)) issues.push(`${tag} : allégation interdite`)
    if (MONEY.test(txt)) issues.push(`${tag} : montant`)
    if (d.city !== 'agence-marketing-casablanca' && /(nos|notre) (bureaux?|locaux) (à|de)|our office in|مكاتبنا في/i.test(txt)) issues.push(`${tag} : bureau revendiqué`)
    if (!p.slug || /\s/.test(p.slug)) issues.push(`${tag} : slug`)
  }
if (issues.length) {
  console.log('✘ contrôle qualité :\n  - ' + issues.join('\n  - '))
  process.exit(1)
}
console.log(`✔ contrôle qualité : ${P3.length} pages × 3 langues`)

const payload = await getPayload({ config })
const bySlug = async (collection: string, slug: string) =>
  (await payload.find({ collection: collection as never, where: { slug: { equals: slug } }, locale: 'fr', draft: true, limit: 1, ...o })).docs[0] as { id: number } | undefined

// 1 bis. le réexamen de la couverture doit avoir réussi récemment, avec les règles en vigueur : sinon aucune publication
{
  const { versionId } = await loadRules(payload)
  const last = (await payload.find({ collection: 'integration-runs', where: { integration: { equals: 'coverage-reassessment' } }, sort: '-createdAt', limit: 1, ...o })).docs[0] as { status?: string; message?: string; createdAt?: string } | undefined
  let ver: number | null | undefined
  try {
    ver = last?.message ? (JSON.parse(last.message) as { rulesVersion?: number | null }).rulesVersion : undefined
  } catch {
    ver = undefined
  }
  const age = last?.createdAt ? (Date.now() - new Date(last.createdAt).getTime()) / 3600000 : Infinity
  if (!last || last.status !== 'ok' || age > 24 || (ver ?? null) !== versionId) {
    console.log(`✘ publication bloquée : dernier réexamen de la couverture ${!last ? 'absent' : last.status !== 'ok' ? 'en échec' : age > 24 ? `ancien de ${Math.round(age)} h` : 'fait avec d\'autres règles'} ; relancer scripts/reassess-coverage.ts --apply`)
    process.exit(1)
  }
  console.log(`✔ réexamen de la couverture réussi il y a ${Math.round(age * 10) / 10} h, règles en vigueur`)
}

// 2. slugs libres (une URL = une seule page, dans chaque langue)
const skip = new Set<string>()
// verdict actuel des règles en vigueur : une décision automatique « en préparation » doit aussi être « justifiée » (pas « à mesurer »)
const { rules: RULES } = await loadRules(payload)
const { evidence: EVIDENCE } = await coverageEvidence(payload, await coverageMatrix(payload), RULES)
const PUBLIC = ['services', 'cities', 'sectors', 'local-services', 'pages', 'posts', 'case-studies'] as const
for (const d of P3) {
  const svc = await bySlug('services', d.service)
  const city = await bySlug('cities', d.city)
  if (!svc || !city) issues.push(`${d.service} × ${d.city} : ${!svc ? 'service' : 'ville'} introuvable`)
  const own = await bySlug('local-services', d.loc.fr.slug)
  // seule une combinaison jugée justifiée par le réexamen (« en préparation ») peut être publiée
  if (svc && city && (own as { _status?: string } | undefined)?._status !== 'published') {
    const dec = (await payload.find({ collection: 'coverage-decisions', where: { and: [{ service: { equals: svc.id } }, { city: { equals: city.id } }] }, limit: 1, ...o })).docs[0] as { decision?: string; reason?: string } | undefined
    const manual = dec?.reason && !AUTO_REASON.test(dec.reason)
    const ev = EVIDENCE.get(`${svc.id}:${city.id}`)
    const verdict = ev ? evaluateCell(ev, RULES).verdict : 'non justifiée'
    if (dec?.decision !== 'in-progress' || (!manual && verdict !== 'justifiée')) {
      skip.add(d.loc.fr.slug)
      console.log(`– non publiée : ${d.service} × ${d.city} n'est pas justifiée par le réexamen de la couverture (décision ${dec?.decision ?? 'absente'}, verdict ${verdict}) ; contenu conservé pour un réexamen`)
    }
  }
  for (const l of LOCS)
    for (const c of PUBLIC) {
      const hit = await payload.find({ collection: c as never, where: { slug: { equals: d.loc[l].slug } }, locale: l, draft: true, limit: 2, ...o }).catch(() => ({ docs: [] }))
      for (const h of hit.docs as { id: number }[]) if (!(c === 'local-services' && own && h.id === own.id)) issues.push(`/${l}/${d.loc[l].slug} déjà pris (${c} #${h.id})`)
    }
}
if (issues.length) {
  console.log('✘ slugs :\n  - ' + issues.join('\n  - '))
  process.exit(1)
}

// 3. écriture
const now = new Date().toISOString()
let writes = 0
const pick = (x: Record<string, unknown>) =>
  JSON.stringify(['slug', 'h1', 'intro', 'directAnswer', 'aboutHooked', 'localContent', 'localSectors', 'localProblems', 'localSolutions', 'faqs'].map((k) =>
    Array.isArray(x[k]) ? (x[k] as Record<string, unknown>[]).map(({ id: _i, ...r }) => r) : x[k],
  )) + JSON.stringify([(x.seo as Record<string, unknown> | undefined)?.title, (x.seo as Record<string, unknown> | undefined)?.description, (x.seo as Record<string, unknown> | undefined)?.primaryKeyword, x.review, x.qualityChecked, x._status])
for (const d of P3) {
  if (skip.has(d.loc.fr.slug)) continue
  const svc = (await bySlug('services', d.service))!
  const city = (await bySlug('cities', d.city))!
  let id = (await bySlug('local-services', d.loc.fr.slug))?.id
  const data = (l: Loc) => ({
    ...d.loc[l],
    faqs: d.loc[l].faqs.map((f) => ({ question: f.question, answer: f.answer })),
    seo: { title: d.loc[l].seo.title, description: d.loc[l].seo.description, primaryKeyword: d.kw[l], intent: 'local-commercial' },
    review: 'approved',
    qualityChecked: true,
  })
  if (!id) {
    writes++
    console.log(`${APPLY ? '✔' : '[contrôle]'} création : /fr/${d.loc.fr.slug}`)
    if (!APPLY) continue
    const created = await payload.create({
      collection: 'local-services', locale: 'fr', draft: true, ...o,
      data: { internalName: `${d.service} × ${d.city.replace('agence-marketing-', '')}`, service: svc.id, city: city.id, ...data('fr'), qualityChecked: false, _status: 'draft' } as never,
    })
    id = created.id as number
  }
  for (const l of LOCS) {
    const cur = id ? ((await payload.findByID({ collection: 'local-services', id, locale: l, draft: true, ...o }).catch(() => ({}))) as Record<string, unknown>) : {}
    const want = { ...data(l), _status: 'published' }
    if (pick(cur) === pick(want as Record<string, unknown>)) continue
    writes++
    console.log(`${APPLY ? '✔' : '[contrôle]'} publication ${l} : /${l}/${d.loc[l].slug}`)
    if (APPLY) await payload.update({ collection: 'local-services', id: id!, locale: l, draft: false, ...o, data: { ...want, contentReviewedAt: now } as never })
  }
}
const pub = await payload.count({ collection: 'local-services', where: { _status: { equals: 'published' } }, ...o })
console.log(`pages locales publiées : ${pub.totalDocs}`)
console.log(`écritures${APPLY ? '' : ' prévues'} : ${writes} · site ${site}`)
process.exit(0)
