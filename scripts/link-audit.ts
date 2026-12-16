/**
 * Audit du maillage interne à partir du HTML RENDU (crawl de scripts/crawl-audit.mjs) croisé avec la base :
 * les relations prévues en base ne comptent que si le lien existe vraiment dans la page, par langue.
 * Lecture seule (aucune écriture en base).
 *   node scripts/crawl-audit.mjs > crawl.json   puis   npx tsx scripts/link-audit.ts [--json] < crawl.json
 * Couvre : 77 services (au menu / hors menu), villes, secteurs (page active / désactivée), pages service × ville,
 * pages tarifs, études de cas, blog, outils, pages institutionnelles ; relations bidirectionnelles et chaînes
 * commerciales ; profondeur de clic, orphelines, liens faibles, cassés, redirigés, inter-langues.
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { locales, type Locale } from '../src/i18n/config'
import { PRICING_SECTION } from '../src/content/pricing'
import { TOOLS, toolPath } from '../src/lib/tools/registry'

type Out = { to: string; kind: 'contextual' | 'template'; anchor: string }
type CPage = { status: number; robots?: string; out?: Out[]; contextual?: { to: string }[]; inText?: { to: string; anchor: string }[] }
type G = { path: string; depth: number | null; inboundAll: number; inboundContextual: number; section: string; indexable: boolean }
type Crawl = { summary: Record<string, unknown> & { date: string; base: string }; graph: G[]; pages: Record<string, CPage> }

const JSON_OUT = process.argv.includes('--json')
const L = locales as readonly Locale[]
type Slugs = Partial<Record<Locale, string>>
const sl = (v: unknown): Slugs => (v && typeof v === 'object' ? (v as Slugs) : {})
const id = (v: unknown): number | undefined => (typeof v === 'number' ? v : (v as { id?: number } | null)?.id)
const ids = (v: unknown): number[] => (Array.isArray(v) ? v.map(id).filter((x): x is number => !!x) : [])

const CHAINS: [string, string[]][] = [
  ['Acquisition payante', ['agence-google-ads', 'creation-landing-page', 'optimisation-conversions-cro', 'data-analytics-tracking', 'integration-crm']],
  ['SEO et GEO', ['agence-seo', 'agence-geo', 'audit-seo', 'seo-technique', 'netlinking-backlinks']],
  ['Social', ['gestion-reseaux-sociaux', 'community-management', 'agence-meta-ads', 'production-video-ugc', 'marketing-influence']],
  ['Web', ['agence-web', 'creation-site-web', 'agence-wordpress', 'agence-seo', 'maintenance-site-web']],
  ['IA conversationnelle', ['creation-chatbot-ia', 'agence-whatsapp-marketing', 'integration-crm', 'automatisation-n8n', 'agence-agents-ia']],
  ['Marque', ['branding-identite-visuelle', 'creation-logo', 'creation-charte-graphique', 'design-graphique']],
]

async function readStdin() {
  const chunks: Buffer[] = []
  for await (const c of process.stdin) chunks.push(c as Buffer)
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Crawl
}

async function main() {
  const crawl = await readStdin()
  const payload = await getPayload({ config })
  const all = { locale: 'all' as const, depth: 0, limit: 0, pagination: false, overrideAccess: true }
  const [svc, cities, locals, sectors, cases, posts] = await Promise.all([
    payload.find({ collection: 'services', ...all, where: { _status: { equals: 'published' } } }),
    payload.find({ collection: 'cities', ...all, where: { _status: { equals: 'published' } } }),
    payload.find({ collection: 'local-services', ...all, where: { _status: { equals: 'published' } } }),
    payload.find({ collection: 'sectors', ...all }),
    payload.find({ collection: 'case-studies', ...all, where: { and: [{ _status: { equals: 'published' } }, { verified: { equals: true } }] } }),
    payload.find({ collection: 'posts', ...all, where: { _status: { equals: 'published' } } }),
  ])
  type D = Record<string, unknown> & { id: number }
  const S = svc.docs as unknown as D[]
  const C = cities.docs as unknown as D[]
  const LS = locals.docs as unknown as D[]
  const SE = sectors.docs as unknown as D[]
  const CS = (cases.docs as unknown as D[])
  const P = posts.docs as unknown as D[]

  const pg = crawl.pages
  const gIdx = new Map(crawl.graph.map((g) => [g.path, g]))
  const path = (l: Locale, s?: string) => (s ? `/${l}/${s}` : undefined)
  const linked = (from?: string, to?: string, ctxOnly = true) =>
    !!from && !!to && !!pg[from]?.out?.some((o) => o.to === to && (!ctxOnly || o.kind === 'contextual'))
  const live = (p?: string) => !!p && pg[p]?.status === 200

  const svcById = new Map(S.map((s) => [s.id, s]))
  const svcPath = (sid: number, l: Locale) => path(l, sl(svcById.get(sid)?.slug)[l])
  const frSlugToId = new Map(S.map((s) => [sl(s.slug).fr, s.id]))

  // ---------- 1. Couverture par type de page ----------
  type Row = { type: string; lang: Locale; path: string; menu?: boolean }
  const rows: Row[] = []
  for (const s of S) for (const l of L) { const p = path(l, sl(s.slug)[l]); if (p) rows.push({ type: s.showInMenu ? 'service (menu)' : 'service (hors menu)', lang: l, path: p, menu: !!s.showInMenu }) }
  for (const c of C) for (const l of L) { const p = path(l, sl(c.slug)[l]); if (p) rows.push({ type: 'ville (hub)', lang: l, path: p }) }
  for (const x of LS) for (const l of L) { const p = path(l, sl(x.slug)[l]); if (p) rows.push({ type: 'service × ville', lang: l, path: p }) }
  for (const x of SE.filter((x) => x.pageEnabled)) for (const l of L) { const p = path(l, sl(x.slug)[l]); if (p) rows.push({ type: 'secteur', lang: l, path: p }) }
  for (const [p, d] of Object.entries(pg)) {
    if (d.status !== 200) continue
    const g = gIdx.get(p)
    const sec = g?.section
    const l = p.split('/')[1] as Locale
    if (!L.includes(l)) continue
    if (sec === 'pricing' && p.split('/').length === 4) rows.push({ type: 'tarifs (service)', lang: l, path: p })
    else if (sec === 'tools' && p.split('/').length === 4) rows.push({ type: 'outil gratuit', lang: l, path: p })
    else if (sec === 'blog' && p.split('/').length === 4) rows.push({ type: 'article', lang: l, path: p })
    else if (sec === 'pages' && p.split('/').length === 3) rows.push({ type: 'page institutionnelle ou système', lang: l, path: p })
  }
  for (const cs of CS) for (const l of L) { const p = sl(cs.slug)[l] ? `/${l}/${({ fr: 'etudes-de-cas', en: 'case-studies', ar: 'دراسات-الحالة' } as const)[l]}/${sl(cs.slug)[l]}` : undefined; if (p) rows.push({ type: 'étude de cas', lang: l, path: p }) }

  const stat = (r: Row) => {
    const d = pg[r.path]
    const g = gIdx.get(r.path)
    return { status: d?.status ?? 'non crawlée', depth: g?.depth ?? null, inCtx: g?.inboundContextual ?? 0, inAll: g?.inboundAll ?? 0, indexable: g?.indexable ?? false }
  }
  const types = [...new Set(rows.map((r) => r.type))]
  const coverage = types.map((t) => {
    const rs = rows.filter((r) => r.type === t)
    const st = rs.map((r) => ({ r, s: stat(r) }))
    const ok = st.filter((x) => x.s.status === 200)
    return {
      type: t,
      urls: rs.length,
      ok: ok.length,
      notOk: st.filter((x) => x.s.status !== 200).map((x) => `${x.r.path} (${x.s.status})`),
      noContextualInbound: ok.filter((x) => x.s.inCtx === 0).map((x) => x.r.path),
      weak: ok.filter((x) => x.s.inCtx > 0 && x.s.inCtx < 3).length,
      deeperThan3: ok.filter((x) => (x.s.depth ?? 99) > 3).map((x) => `${x.r.path} (${x.s.depth ?? 'inatteignable'})`),
      avgInCtx: ok.length ? Math.round((ok.reduce((n, x) => n + x.s.inCtx, 0) / ok.length) * 10) / 10 : 0,
      byLang: Object.fromEntries(L.map((l) => [l, { ok: ok.filter((x) => x.r.lang === l).length, noCtx: ok.filter((x) => x.r.lang === l && x.s.inCtx === 0).length }])),
    }
  })

  // ---------- 2. Relations bidirectionnelles (rendues) ----------
  type Pair = { rel: string; lang: Locale; a: string; b: string; ab: boolean; ba: boolean; expectBack: boolean }
  const pairs: Pair[] = []
  const add = (rel: string, l: Locale, a?: string, b?: string, expectBack = true) => {
    if (!live(a) || !live(b) || a === b) return
    pairs.push({ rel, lang: l, a: a!, b: b!, ab: linked(a, b), ba: linked(b, a), expectBack })
  }
  for (const l of L) {
    for (const s of S) for (const r of ids(s.relatedServices)) add('service ↔ service complémentaire', l, svcPath(s.id, l), svcPath(r, l))
    for (const s of S) for (const se of ids(s.sectors)) { const x = SE.find((y) => y.id === se); if (x?.pageEnabled) add('service ↔ secteur', l, svcPath(s.id, l), path(l, sl(x.slug)[l])) }
    for (const x of SE.filter((y) => y.pageEnabled)) for (const r of ids(x.recommendedServices)) add('secteur → service recommandé', l, path(l, sl(x.slug)[l]), svcPath(r, l))
    for (const c of C) for (const se of ids(c.sectors)) { const x = SE.find((y) => y.id === se); if (x?.pageEnabled) add('ville ↔ secteur', l, path(l, sl(c.slug)[l]), path(l, sl(x.slug)[l])) }
    for (const x of LS) {
      const lp = path(l, sl(x.slug)[l])
      const sid = id(x.service)!
      const cid = id(x.city)!
      const cp = path(l, sl(C.find((c) => c.id === cid)?.slug)[l])
      add('service ↔ page locale', l, svcPath(sid, l), lp)
      add('ville ↔ page locale', l, cp, lp)
      for (const y of LS) if (y.id !== x.id && id(y.city) === cid) add('page locale ↔ page locale de la même ville', l, lp, path(l, sl(y.slug)[l]), false)
    }
    for (const s of S) { const sp = svcPath(s.id, l); const fr = sl(s.slug)[l]; const tp = fr ? `/${l}/${PRICING_SECTION[l]}/${fr}` : undefined; add('service ↔ tarifs', l, sp, tp) }
    for (const cs of CS) for (const sid of ids(cs.services)) { const p = sl(cs.slug)[l] ? `/${l}/${({ fr: 'etudes-de-cas', en: 'case-studies', ar: 'دراسات-الحالة' } as const)[l]}/${sl(cs.slug)[l]}` : undefined; add('service ↔ étude de cas', l, svcPath(sid, l), p) }
    for (const cs of CS) { const se = id(cs.sector); const x = SE.find((y) => y.id === se); const p = sl(cs.slug)[l] ? `/${l}/${({ fr: 'etudes-de-cas', en: 'case-studies', ar: 'دراسات-الحالة' } as const)[l]}/${sl(cs.slug)[l]}` : undefined; if (x?.pageEnabled) add('secteur ↔ étude de cas', l, path(l, sl(x.slug)[l]), p) }
    for (const po of P) for (const sid of ids(po.relatedServices)) add('service ↔ article', l, svcPath(sid, l), sl(po.slug)[l] ? `/${l}/blog/${sl(po.slug)[l]}` : undefined)
    for (const t of TOOLS) { const sid = t.service ? frSlugToId.get(t.service) : undefined; if (sid) add('service ↔ outil gratuit', l, svcPath(sid, l), toolPath(l, t)) }
  }
  const relSummary = [...new Set(pairs.map((p) => p.rel))].map((rel) => {
    const ps = pairs.filter((p) => p.rel === rel)
    return {
      rel,
      pairs: ps.length,
      both: ps.filter((p) => p.ab && p.ba).length,
      abOnly: ps.filter((p) => p.ab && !p.ba).length,
      baOnly: ps.filter((p) => !p.ab && p.ba).length,
      none: ps.filter((p) => !p.ab && !p.ba).length,
      byLang: Object.fromEntries(L.map((l) => { const x = ps.filter((p) => p.lang === l); return [l, `${x.filter((p) => p.ab && p.ba).length}/${x.length}`] })),
      missingSample: ps.filter((p) => !p.ab || (p.expectBack && !p.ba)).slice(0, 6).map((p) => `${p.a} ${p.ab ? '→' : '✗→'} ${p.b} ${p.ba ? '←' : '✗←'}`),
    }
  })

  // ---------- 3. Chaînes commerciales ----------
  const chains = CHAINS.map(([name, slugs]) => ({
    name,
    steps: slugs.slice(1).map((b, i) => {
      const a = slugs[i]
      const ia = frSlugToId.get(a)
      const ib = frSlugToId.get(b)
      const per = Object.fromEntries(L.map((l) => {
        const pa = ia ? svcPath(ia, l) : undefined
        const pb = ib ? svcPath(ib, l) : undefined
        if (!live(pa) || !live(pb)) return [l, 'page absente']
        return [l, `${linked(pa, pb) ? '→' : '✗'}${linked(pb, pa) ? '←' : '✗'}`]
      }))
      return { a, b, ...per }
    }),
  }))

  // ---------- 4. Services hors menu ----------
  const offMenu = S.filter((s) => !s.showInMenu).map((s) => {
    const per = L.map((l) => { const p = svcPath(s.id, l); const g = p ? gIdx.get(p) : undefined; return { l, p, ok: live(p), inCtx: g?.inboundContextual ?? 0, depth: g?.depth ?? null, indexable: g?.indexable ?? false } })
    return { slug: sl(s.slug).fr, per }
  })

  // ---------- 5. Villes ----------
  const cityRows = C.map((c) => {
    const per = L.map((l) => {
      const p = path(l, sl(c.slug)[l])
      const out = pg[p ?? '']?.out ?? []
      const svcTargets = new Set(S.map((s) => svcPath(s.id, l)).filter(Boolean))
      const lsTargets = new Set(LS.filter((x) => id(x.city) === c.id).map((x) => path(l, sl(x.slug)[l])).filter(Boolean))
      const seTargets = new Set(SE.filter((x) => x.pageEnabled).map((x) => path(l, sl(x.slug)[l])).filter(Boolean))
      const ctx = out.filter((o) => o.kind === 'contextual')
      return {
        l,
        ok: live(p),
        services: new Set(ctx.filter((o) => svcTargets.has(o.to)).map((o) => o.to)).size,
        locals: `${new Set(ctx.filter((o) => lsTargets.has(o.to)).map((o) => o.to)).size}/${lsTargets.size}`,
        sectors: new Set(ctx.filter((o) => seTargets.has(o.to)).map((o) => o.to)).size,
        broken: out.filter((o) => pg[o.to] && pg[o.to].status !== 200).length,
      }
    })
    return { city: sl(c.slug).fr, per }
  })

  // ---------- 6. Secteurs désactivés : aucune page, aucun lien ----------
  const disabled = SE.filter((x) => !x.pageEnabled).map((x) => ({
    slug: sl(x.slug).fr,
    pages: L.map((l) => path(l, sl(x.slug)[l])).filter((p) => p && pg[p]).map((p) => `${p} (${pg[p!].status})`),
    linkedFrom: Object.entries(pg).filter(([, d]) => d.out?.some((o) => L.some((l) => o.to === path(l, sl(x.slug)[l])))).length,
  }))

  const s = crawl.summary as Record<string, unknown> & { graph?: Record<string, unknown[]> }
  const totals = {
    crawlDate: crawl.summary.date,
    base: crawl.summary.base,
    pages200: crawl.graph.length,
    links: Object.values(pg).reduce((n, d) => n + (d.out?.length ?? 0), 0),
    contextualLinks: s.contextualLinks,
    inTextLinks: s.inTextLinks,
    templateLinks: s.templateLinks,
    perLang: s.perLang,
    orphansAll: (s.graph?.trueOrphans as unknown[] | undefined)?.length,
    orphansContextual: (s.orphansContextual as unknown[]).length,
    weakInbound: (s.weakInbound as unknown[]).length,
    brokenContextual: (s.brokenContextual as unknown[]).length,
    linksToErrors: s.graph?.linksToErrors?.length,
    linksToRedirects: s.graph?.linksToRedirects?.length,
    linksToNoindex: s.graph?.linksToNoindex?.length,
    crossLanguage: s.graph?.crossLanguageContextual?.length,
    hreflangIssues: (s.hreflangIssues as unknown[]).length,
    deeperThan3: s.graph?.deeperThan3?.length,
    unreachable: s.graph?.unreachableFromHome?.length,
    arWithoutRtl: (s.arWithoutRtl as unknown[]).length,
    canonicalMismatch: (s.canonicalMismatch as unknown[]).length,
  }
  const report = { totals, coverage, relSummary, chains, offMenu, cityRows, disabled }
  if (JSON_OUT) {
    await new Promise<void>((r) => process.stdout.write(JSON.stringify(report), () => r()))
    process.exit(0)
  }

  const o: string[] = []
  o.push(`# Maillage interne — audit du HTML rendu`, '', `Crawl : ${totals.base}, ${totals.crawlDate} · ${totals.pages200} pages en 200`, '')
  o.push('## Totaux', '', '| Mesure | Valeur |', '|---|---|')
  for (const [k, v] of Object.entries(totals)) if (k !== 'perLang' && k !== 'crawlDate' && k !== 'base') o.push(`| ${k} | ${v ?? '—'} |`)
  o.push('', '| Langue | Pages | Liens contextuels | Liens dans le texte |', '|---|---|---|---|')
  for (const [l, v] of Object.entries((totals.perLang ?? {}) as Record<string, { pages: number; contextualLinks: number; inTextLinks: number }>)) o.push(`| ${l} | ${v.pages} | ${v.contextualLinks} | ${v.inTextLinks} |`)
  o.push('', '## Couverture par type de page', '', '| Type | URL | 200 | Sans lien contextuel entrant | < 3 sources | Moy. entrants contextuels | > 3 clics | FR / EN / AR (200 · sans lien) |', '|---|---|---|---|---|---|---|---|')
  for (const c of coverage) o.push(`| ${c.type} | ${c.urls} | ${c.ok} | ${c.noContextualInbound.length} | ${c.weak} | ${c.avgInCtx} | ${c.deeperThan3.length} | ${L.map((l) => `${c.byLang[l].ok}·${c.byLang[l].noCtx}`).join(' / ')} |`)
  for (const c of coverage) {
    if (c.notOk.length) o.push('', `- ${c.type}, non 200 : ${c.notOk.slice(0, 12).join(', ')}${c.notOk.length > 12 ? '…' : ''}`)
    if (c.noContextualInbound.length) o.push(`- ${c.type}, sans lien contextuel entrant : ${c.noContextualInbound.slice(0, 15).join(', ')}${c.noContextualInbound.length > 15 ? ` … (+${c.noContextualInbound.length - 15})` : ''}`)
    if (c.deeperThan3.length) o.push(`- ${c.type}, à plus de 3 clics : ${c.deeperThan3.slice(0, 10).join(', ')}`)
  }
  o.push('', '## Relations (lien réellement rendu, contextuel)', '', '| Relation | Paires | Dans les deux sens | A→B seul | B→A seul | Aucun | FR / EN / AR (deux sens) |', '|---|---|---|---|---|---|---|')
  for (const r of relSummary) o.push(`| ${r.rel} | ${r.pairs} | ${r.both} | ${r.abOnly} | ${r.baOnly} | ${r.none} | ${L.map((l) => r.byLang[l]).join(' / ')} |`)
  for (const r of relSummary) if (r.missingSample.length) o.push('', `- ${r.rel}, exemples manquants : ${r.missingSample.join(' · ')}`)
  o.push('', '## Chaînes commerciales (→ lien de A vers B, ← retour, ✗ absent)', '')
  for (const c of chains) { o.push(`**${c.name}**`, '', '| De | Vers | FR | EN | AR |', '|---|---|---|---|---|'); for (const st of c.steps) o.push(`| ${st.a} | ${st.b} | ${(st as Record<string, string>).fr} | ${(st as Record<string, string>).en} | ${(st as Record<string, string>).ar} |`); o.push('') }
  o.push('## Services hors menu', '', '| Service | FR (entrants ctx · clics) | EN | AR |', '|---|---|---|---|')
  for (const s2 of offMenu) o.push(`| ${s2.slug} | ${s2.per.map((x) => (x.ok ? `${x.inCtx} · ${x.depth ?? '∞'}${x.indexable ? '' : ' noindex'}` : 'absente')).join(' | ')} |`)
  o.push('', '## Villes (liens contextuels depuis le hub)', '', '| Ville | Langue | Services nationaux | Pages locales liées / publiées | Secteurs | Liens vers une erreur |', '|---|---|---|---|---|---|')
  for (const c of cityRows) for (const x of c.per) o.push(`| ${c.city} | ${x.l} | ${x.ok ? x.services : 'absente'} | ${x.locals} | ${x.sectors} | ${x.broken} |`)
  o.push('', '## Secteurs à page désactivée', '')
  for (const d of disabled) o.push(`- ${d.slug} : pages crawlées ${d.pages.length ? d.pages.join(', ') : 'aucune'} · pages qui y renvoient : ${d.linkedFrom}`)
  await new Promise<void>((r) => process.stdout.write(o.join('\n') + '\n', () => r()))
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
