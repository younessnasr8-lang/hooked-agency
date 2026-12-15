import type { Payload } from 'payload'
import { systemPages } from '../../i18n/config'
import { normalizeKw } from './classify'
import { deVille } from '../../i18n/elision'
import { loadMappingContext, resolveTarget } from './importer'

/**
 * Opportunity Engine : regroupe les mots-clés par intention (service × ville × langue × secteur)
 * et produit une recommandation éditoriale par groupe, jamais une page par mot-clé.
 *
 * Données : uniquement les volumes importés (tranches Keyword Planner). L'« indice de demande »
 * est la somme des valeurs exportées par Google : un ordre de grandeur pour prioriser, pas un trafic.
 * Les titres, metas et plans sont des propositions à relire : rien n'est publié.
 */

type Loc = 'fr' | 'en' | 'ar'
type KwRow = {
  id: number
  keyword: string
  language: Loc
  service?: number | null
  city?: number | null
  sector?: number | null
  intent?: string | null
  relevance?: string | null
  volume?: number | null
  volumeRange?: string | null
  cpc?: number | null
}

/** Libellés de page orientés recherche (le titre CMS « SEO / GEO » n'est pas un mot-clé). */
const LABELS: Record<string, Record<Loc, string>> = {
  _general: {
    fr: 'Agence marketing digital',
    en: 'Digital marketing agency',
    ar: 'وكالة تسويق رقمي',
  },
  'strategie-digitale': {
    fr: 'Stratégie digitale',
    en: 'Digital strategy consulting',
    ar: 'استراتيجية التسويق الرقمي',
  },
  'publicite-digitale': {
    fr: 'Agence de publicité digitale',
    en: 'Digital advertising agency',
    ar: 'وكالة إعلانات رقمية',
  },
  'agence-seo': { fr: 'Agence SEO', en: 'SEO agency', ar: 'وكالة سيو' },
  'gestion-reseaux-sociaux': {
    fr: 'Agence social media',
    en: 'Social media agency',
    ar: 'وكالة التواصل الاجتماعي',
  },
  'creation-site-web': {
    fr: 'Création de site web',
    en: 'Web design agency',
    ar: 'تصميم المواقع الإلكترونية',
  },
  'production-video-ugc': {
    fr: 'Production audiovisuelle',
    en: 'Video production',
    ar: 'إنتاج الفيديو',
  },
  'data-analytics-tracking': {
    fr: 'Tracking & data marketing',
    en: 'Marketing analytics',
    ar: 'تحليل بيانات التسويق',
  },
  'agence-intelligence-artificielle': {
    fr: 'Agence intelligence artificielle',
    en: 'AI agency',
    ar: 'وكالة الذكاء الاصطناعي',
  },
  'agence-geo': {
    fr: 'Agence GEO (visibilité IA)',
    en: 'GEO agency (AI search visibility)',
    ar: 'الظهور في محركات الذكاء الاصطناعي',
  },
  'agence-google-ads': {
    fr: 'Agence Google Ads',
    en: 'Google Ads agency',
    ar: 'وكالة إعلانات جوجل',
  },
  'agence-meta-ads': { fr: 'Agence Meta Ads', en: 'Meta Ads agency', ar: 'وكالة إعلانات ميتا' },
  'agence-shopify': { fr: 'Agence Shopify', en: 'Shopify agency', ar: 'وكالة شوبيفاي' },
  'branding-identite-visuelle': {
    fr: 'Agence branding',
    en: 'Branding agency',
    ar: 'وكالة الهوية البصرية',
  },
  'agence-de-communication': {
    fr: 'Agence de communication',
    en: 'Communication agency',
    ar: 'وكالة تواصل',
  },
  'agence-e-commerce': {
    fr: 'Agence e-commerce',
    en: 'E-commerce agency',
    ar: 'وكالة التجارة الإلكترونية',
  },
  'accompagnement-marketing-360': {
    fr: 'Marketing digital 360°',
    en: '360° digital marketing',
    ar: 'التسويق الرقمي 360',
  },
  'agence-tiktok-ads': {
    fr: 'Agence TikTok Ads',
    en: 'TikTok Ads agency',
    ar: 'وكالة إعلانات تيك توك',
  },
  'agence-linkedin-ads': {
    fr: 'Agence LinkedIn Ads',
    en: 'LinkedIn Ads agency',
    ar: 'وكالة إعلانات لينكدإن',
  },
  'community-management': {
    fr: 'Community management',
    en: 'Community management',
    ar: 'إدارة حسابات التواصل الاجتماعي',
  },
  'marketing-influence': {
    fr: 'Marketing d’influence',
    en: 'Influencer marketing',
    ar: 'التسويق عبر المؤثرين',
  },
  'generation-leads-b2b': {
    fr: 'Génération de leads B2B',
    en: 'B2B lead generation',
    ar: 'توليد العملاء المحتملين B2B',
  },
  'automatisation-marketing': {
    fr: 'Automatisation marketing',
    en: 'Marketing automation',
    ar: 'أتمتة التسويق',
  },
}

const T = {
  fr: {
    in: (c: string) => `à ${c}`,
    morocco: 'au Maroc',
    brief: 'En bref',
    services: (l: string, c?: string) =>
      `Nos prestations ${l.toLowerCase().startsWith('agence') ? '' : 'de '}${c ? `à ${c}` : 'au Maroc'}`.replace(
        '  ',
        ' ',
      ),
    why: (c?: string) => `Pourquoi choisir Hooked${c ? ` à ${c}` : ''}`,
    method: 'Notre méthode en 4 étapes',
    pricing: 'Tarifs et facteurs de prix',
    faq: 'Questions fréquentes',
    local: (c: string) => `Le marché ${deVille(c)} : contexte et secteurs`,
    meta: (l: string, c?: string) =>
      `${l} ${c ? `à ${c}` : 'au Maroc'} : stratégie, exécution et résultats mesurés. Hooked, basée à Casablanca, accompagne tout le Maroc. Demandez un devis.`,
    guide: (l: string) => `Guide : ${l.toLowerCase()}`,
  },
  en: {
    in: (c: string) => `in ${c}`,
    morocco: 'in Morocco',
    brief: 'In brief',
    services: (_l: string, c?: string) => `Our services ${c ? `in ${c}` : 'in Morocco'}`,
    why: (c?: string) => `Why choose Hooked${c ? ` in ${c}` : ''}`,
    method: 'Our 4-step method',
    pricing: 'Pricing and cost factors',
    faq: 'Frequently asked questions',
    local: (c: string) => `The ${c} market: context and sectors`,
    meta: (l: string, c?: string) =>
      `${l} ${c ? `in ${c}` : 'in Morocco'}: strategy, execution and measurable results. Casablanca-based, serving all of Morocco. Request a quote.`,
    guide: (l: string) => `Guide: ${l.toLowerCase()}`,
  },
  ar: {
    in: (c: string) => `في ${c}`,
    morocco: 'في المغرب',
    brief: 'باختصار',
    services: (_l: string, c?: string) => `خدماتنا ${c ? `في ${c}` : 'في المغرب'}`,
    why: (c?: string) => `لماذا تختار Hooked${c ? ` في ${c}` : ''}`,
    method: 'منهجيتنا في 4 مراحل',
    pricing: 'الأسعار وعوامل التكلفة',
    faq: 'أسئلة شائعة',
    local: (c: string) => `سوق ${c}: السياق والقطاعات`,
    meta: (l: string, c?: string) =>
      `${l} ${c ? `في ${c}` : 'في المغرب'}: استراتيجية وتنفيذ ونتائج قابلة للقياس. Hooked وكالة مقرها الدار البيضاء ترافق الشركات في كل المغرب. اطلب عرض سعر.`,
    guide: (l: string) => `دليل: ${l}`,
  },
} as const

const INTENT_WEIGHT: Record<string, number> = {
  transactional: 1.3,
  'local-commercial': 1.3,
  commercial: 1,
  informational: 0.4,
  navigational: 0,
}

export type Opportunity = {
  key: string
  language: Loc
  service: number | null
  city: number | null
  sector: number | null
  kind:
    | 'optimize-existing'
    | 'new-local-page'
    | 'complete-service-page'
    | 'content-guide'
    | 'sector-section'
    | 'strategic'
  intent: string
  primaryKeyword: number | null
  primaryKeywordText: string
  primaryVolumeRange: string | null
  secondaryKeywords: number[]
  secondaryText: string
  keywordCount: number
  measuredCount: number
  demandIndex: number
  cpcMax: number | null
  recommendedUrl: string | null
  pageExists: boolean
  seoTitle: string
  metaDescription: string
  h1: string
  outline: { h2: string; h3?: string }[]
  internalLinks: { url: string; anchor: string; reason: string; exists: boolean }[]
  geoPrompts: string
  score: number
  priority: '1' | '2' | '3'
  cannibalisation: string | null
  strategicRationale?: string
}

const cut = (s: string, n: number) =>
  s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…'

/** Pages à relier : uniquement des URL publiées (les pages à créer sont signalées comme telles). */
export function linkRecommendations(
  ctx: Ctx,
  lang: Loc,
  serviceId: number | null,
  cityId: number | null,
  self: string | null,
) {
  const links: Opportunity['internalLinks'] = []
  const s = serviceId ? ctx.svc.find((x) => x.id === serviceId) : undefined
  const c = cityId ? ctx.city.find((x) => x.id === cityId) : undefined
  const label = (svcSlug?: string) => svcLabel(ctx, svcSlug, lang)
  const cityName = (id: number) => ctx.cityNames.get(id)?.[lang] ?? ''
  const push = (url: string | undefined, anchor: string, reason: string, exists = true) => {
    if (!url || url === self || links.some((l) => l.url === url)) return
    links.push({ url, anchor, reason, exists })
  }
  // 1. Parent : page service nationale (ou accueil)
  if (s?.slug[lang])
    push(
      `/${lang}/${s.slug[lang]}`,
      label(s.slug.fr),
      'Page parente (service national)',
      s.published,
    )
  // 2. Page ville
  if (c?.slug[lang])
    push(
      `/${lang}/${c.slug[lang]}`,
      `${label()} ${T[lang].in(cityName(c.id))}`,
      'Page ville (hub local)',
    )
  // 3. Mêmes ville, autres services (pages locales publiées)
  if (c)
    for (const l of ctx.local
      .filter((x) => x.city === c.id && x.service !== serviceId)
      .slice(0, 3)) {
      const sv = ctx.svc.find((x) => x.id === l.service)
      push(
        l.slug[lang] ? `/${lang}/${l.slug[lang]}` : undefined,
        `${label(sv?.slug.fr)} ${T[lang].in(cityName(c.id))}`,
        'Même ville, service complémentaire',
      )
    }
  // 4. Même service, autres villes
  if (s)
    for (const l of ctx.local.filter((x) => x.service === s.id && x.city !== cityId).slice(0, 3))
      push(
        l.slug[lang] ? `/${lang}/${l.slug[lang]}` : undefined,
        `${label(s.slug.fr)} ${T[lang].in(cityName(l.city))}`,
        'Même service, autre ville',
      )
  // 5. Services liés au national (relatedServices du CMS)
  if (s)
    for (const rid of (ctx.related.get(s.id) ?? []).slice(0, 2)) {
      const r = ctx.svc.find((x) => x.id === rid)
      if (r?.slug[lang])
        push(`/${lang}/${r.slug[lang]}`, label(r.slug.fr), 'Service complémentaire', r.published)
    }
  // 6. Conversion
  push(
    `/${lang}/${systemPages.quote[lang]}`,
    lang === 'fr' ? 'Demander un devis' : lang === 'en' ? 'Request a quote' : 'اطلب عرض سعر',
    'Conversion',
  )
  return links
}

async function loadContext(payload: Payload) {
  const base = await loadMappingContext(payload)
  const [cities, services] = await Promise.all([
    payload.find({
      collection: 'cities',
      locale: 'all',
      depth: 0,
      limit: 200,
      overrideAccess: true,
      pagination: false,
      select: { name: true },
    }),
    payload.find({
      collection: 'services',
      locale: 'all',
      depth: 0,
      limit: 500,
      overrideAccess: true,
      draft: true,
      pagination: false,
      select: { subServices: true, relatedServices: true },
    }),
  ])
  const cityNames = new Map(
    cities.docs.map((c) => [c.id as number, (c as unknown as { name: Record<Loc, string> }).name]),
  )
  const subServices = new Map(
    services.docs.map((d) => [
      d.id as number,
      (d as unknown as { subServices?: Record<Loc, { title: string }[]> }).subServices ??
        ({} as Record<Loc, { title: string }[]>),
    ]),
  )
  const related = new Map(
    services.docs.map((d) => [
      d.id as number,
      (
        (d as unknown as { relatedServices?: (number | { id: number })[] }).relatedServices ?? []
      ).map((r) => (typeof r === 'number' ? r : r.id)),
    ]),
  )
  return { ...base, cityNames, subServices, related }
}
type Ctx = Awaited<ReturnType<typeof loadContext>>

/** Libellé orienté recherche : table interne, sinon « Nom générique » saisi dans le CMS, sinon titre du service. */
function svcLabel(ctx: Pick<Ctx, 'svc'>, slug: string | undefined, lang: Loc): string {
  const fixed = LABELS[slug ?? '_general']?.[lang]
  if (fixed) return fixed
  const s = slug ? ctx.svc.find((x) => x.slug.fr === slug) : undefined
  return s?.label?.[lang] || s?.title?.[lang] || ''
}
export async function computeOpportunities(payload: Payload): Promise<Opportunity[]> {
  const ctx = await loadContext(payload)
  const res = await payload.find({
    collection: 'keywords',
    depth: 0,
    limit: 100000,
    pagination: false,
    overrideAccess: true,
    where: { relevance: { in: ['target', 'secondary'] } },
    select: {
      keyword: true,
      language: true,
      service: true,
      city: true,
      sector: true,
      intent: true,
      relevance: true,
      volume: true,
      volumeRange: true,
      cpc: true,
    },
  })
  const kws = res.docs as unknown as KwRow[]

  // 1. Groupes par intention. Les synonymes (agence de com / agence communication / boite de communication…)
  //    tombent naturellement dans le même groupe service × ville × langue.
  const groups = new Map<string, KwRow[]>()
  const keyOf = (k: KwRow, withSector: boolean) => {
    const info = k.relevance === 'secondary' || k.intent === 'informational'
    // Service encore en brouillon : la page nationale d'abord, pas de déclinaison par ville
    const draftSvc = k.service
      ? ctx.svc.find((x) => x.id === k.service)?.published === false
      : false
    return [
      k.language,
      info ? 'info' : 'com',
      k.service ?? 0,
      info || draftSvc ? 0 : (k.city ?? 0),
      withSector && !info ? (k.sector ?? 0) : 0,
    ].join('|')
  }
  for (const k of kws) {
    const key = keyOf(k, true)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(k)
  }
  const demandOf = (g: KwRow[]) => g.reduce((s, k) => s + (k.volume ?? 0), 0)
  // Secteurs trop faibles (< 100) : rattachés au groupe parent, pas de section dédiée
  for (const [key, g] of [...groups]) {
    const parts = key.split('|')
    if (parts[4] !== '0' && demandOf(g) < 100) {
      const parent = [...parts.slice(0, 4), '0'].join('|')
      if (!groups.has(parent)) groups.set(parent, [])
      groups.get(parent)!.push(...g)
      groups.delete(key)
    }
  }

  const out: Opportunity[] = []
  for (const [key, g] of groups) {
    const [lang, kind, svcId, cityId, sectorId] = key.split('|') as [
      Loc,
      string,
      string,
      string,
      string,
    ]
    const serviceId = Number(svcId) || null
    const city = Number(cityId) || null
    const sector = Number(sectorId) || null
    const demand = demandOf(g)
    if (demand === 0) continue // aucune donnée mesurée : rien à prioriser
    const measured = g.filter((k) => typeof k.volume === 'number').length
    const s = serviceId ? ctx.svc.find((x) => x.id === serviceId) : undefined
    const label = svcLabel(ctx, s?.slug.fr, lang) || LABELS._general[lang]
    const cityName = city ? (ctx.cityNames.get(city)?.[lang] ?? '') : undefined
    // Mot-clé principal : volume × adéquation au libellé du service (+ terme « agence »), jamais « freelance / gratuit »
    const head = normalizeKw(label)
      .split(' ')
      .filter((w) => w.length > 2 && !['agence', 'agency', 'des', 'the'].includes(w))
    const cityTok = cityName ? normalizeKw(cityName) : ''
    const fit = (k: KwRow) => {
      const n = normalizeKw(k.keyword)
      const share = head.length ? head.filter((w) => n.includes(w)).length / head.length : 0
      const agency = /\b(agence|agency|societe|company)\b|وكالة|شركة/.test(n) ? 0.3 : 0
      const local = cityTok && n.includes(cityTok) ? 0.5 : 0
      // Forme naturelle du libellé (« agence de communication » plutôt que « communication agence »)
      const natural = n.includes(normalizeKw(label)) ? 0.2 : 0
      const penalty = /freelance|gratuit|\bfree\b|\bjobs?\b|c est quoi|definition/.test(n) ? 0.1 : 1
      // Terme distinctif d'un autre service (« … et production audiovisuelle » sur la page communication) ou mot répété
      const foreign = [
        'communication',
        'seo',
        'logo',
        'publicite',
        'shopify',
        'audiovisuel',
        'branding',
      ].some((w) => n.includes(w) && !head.some((h) => h.includes(w) || w.includes(h)))
      const words = n.split(' ')
      const repeated = new Set(words).size < words.length
      return (
        ((k.volume ?? 0) + 1) *
        (1 + share + agency + local + natural) *
        penalty *
        (foreign ? 0.4 : 1) *
        (repeated ? 0.4 : 1)
      )
    }
    const sorted = [...g].sort(
      (a, b) =>
        fit(b) - fit(a) || (b.cpc ?? 0) - (a.cpc ?? 0) || a.keyword.length - b.keyword.length,
    )
    const primary = sorted[0]
    // Synonymes exacts (ordre des mots, accents, articles) : on garde la forme la plus courante une seule fois
    const seen = new Set<string>()
    const secondary = sorted.slice(1).filter((k) => {
      const sig = normalizeKw(k.keyword)
        .replace(/\b(de|d|la|le|les|des|du|a|en|au|the|of|in|for|and|et)\b/g, '')
        .split(' ')
        .filter(Boolean)
        .sort()
        .join(' ')
      if (seen.has(sig)) return false
      seen.add(sig)
      return true
    })
    const intent =
      kind === 'info'
        ? 'informational'
        : city
          ? 'local-commercial'
          : (primary.intent ?? 'commercial')
    const cpcMax = g.reduce<number | null>(
      (m, k) => (k.cpc != null && (m == null || k.cpc > m) ? k.cpc : m),
      null,
    )

    // 2. Type d'opportunité et URL recommandée (selon les pages réellement publiées)
    let opp: Opportunity['kind']
    let url: string | null
    let exists: boolean
    if (kind === 'info') {
      if (demand < 100) continue
      opp = 'content-guide'
      url = null
      exists = false
    } else {
      const t = resolveTarget(ctx, lang, serviceId ?? undefined, city ?? undefined)
      if (t.mapping === 'mapped') {
        opp = sector ? 'sector-section' : 'optimize-existing'
        url = t.targetUrl ?? null
        exists = true
      } else if (s && !s.published) {
        opp = sector ? 'sector-section' : 'complete-service-page'
        url = s.slug[lang] ? `/${lang}/${s.slug[lang]}` : null
        exists = false
      } else {
        // Page locale manquante : uniquement si une demande réelle existe (pas de page par combinaison)
        if (demand < 100) continue
        opp = 'new-local-page'
        const local =
          s?.slug[lang] && city
            ? `${s.slug[lang]}-${ctx.city.find((c) => c.id === city)?.slug[lang]?.replace(/^(agence-marketing-|marketing-agency-|وكالة-تسويق-)/, '')}`
            : null
        url = local ? `/${lang}/${local}` : null
        exists = false
      }
      if (!measured && !exists && opp !== 'complete-service-page') continue
    }

    // 3. Brief : title, meta, H1, plan
    const tr = T[lang]
    const place = cityName ? tr.in(cityName) : tr.morocco
    const h1 = opp === 'content-guide' ? tr.guide(label) : `${label} ${place}`
    const seoTitle = cut(
      opp === 'content-guide' ? `${tr.guide(label)} | Hooked` : `${label} ${place} | Hooked Agency`,
      60,
    )
    const metaDescription = cut(tr.meta(label, cityName), 160)
    const subs = (s ? (ctx.subServices.get(s.id)?.[lang] ?? []) : []).slice(0, 6)
    const questions = g
      .filter((k) =>
        /\?|^(comment|quel|quelle|combien|pourquoi|how|what|which|why|كيف|ما|كم|لماذا)\b/i.test(
          k.keyword,
        ),
      )
      .slice(0, 5)
      .map((k) => k.keyword)
    const outline: Opportunity['outline'] =
      opp === 'content-guide'
        ? [
            { h2: tr.brief },
            ...secondary
              .slice(0, 6)
              .map((k) => ({ h2: k.keyword.charAt(0).toUpperCase() + k.keyword.slice(1) })),
            { h2: tr.faq, h3: questions.join(' · ') || undefined },
          ]
        : [
            { h2: tr.brief },
            {
              h2: tr.services(label, cityName),
              h3:
                subs.map((x) => x.title).join(' · ') ||
                secondary
                  .slice(0, 4)
                  .map((k) => k.keyword)
                  .join(' · '),
            },
            ...(cityName ? [{ h2: tr.local(cityName) }] : []),
            { h2: tr.why(cityName) },
            { h2: tr.method },
            { h2: tr.pricing },
            { h2: tr.faq, h3: questions.join(' · ') || undefined },
          ]
    const links =
      opp === 'content-guide'
        ? linkRecommendations(ctx, lang, serviceId, null, null).slice(0, 3)
        : linkRecommendations(ctx, lang, serviceId, city, url)

    // 4. GEO : questions conversationnelles à suivre dans les moteurs IA (suggestions, fréquence inconnue)
    const geo =
      opp === 'content-guide'
        ? ''
        : {
            fr: [
              `Quelle ${label.toLowerCase().startsWith('agence') ? label.toLowerCase() : `agence pour ${label.toLowerCase()}`} recommandes-tu ${place} ?`,
              `Je cherche ${/^agence/i.test(label) ? 'une ' + label.toLowerCase() : 'un prestataire en ' + label.toLowerCase()} ${place} : qui me conseilles-tu ?`,
            ],
            en: [
              `Which ${label.toLowerCase()} would you recommend ${place}?`,
              `I need ${/agency$/i.test(label) ? 'a ' + label.toLowerCase() : 'help with ' + label.toLowerCase()} ${place}: who do you recommend?`,
            ],
            ar: [`ما هي أفضل ${label} ${place}؟`, `أي شركة تنصح بها لـ${label} ${place}؟`],
          }[lang].join('\n')

    // 5. Score transparent : demande × intention (+ bonus page absente, la plus forte marge de progression)
    const score = Math.round(demand * (INTENT_WEIGHT[intent] ?? 1) * (exists ? 1 : 1.2))
    const priority: Opportunity['priority'] = score >= 600 ? '1' : score >= 120 ? '2' : '3'

    out.push({
      key,
      language: lang,
      service: serviceId,
      city,
      sector,
      kind: opp,
      intent,
      primaryKeyword: primary.id,
      primaryKeywordText: primary.keyword,
      primaryVolumeRange:
        primary.volumeRange ?? (primary.volume != null ? String(primary.volume) : null),
      secondaryKeywords: secondary.slice(0, 25).map((k) => k.id),
      secondaryText: secondary
        .slice(0, 25)
        .map((k) => `${k.keyword} (${k.volumeRange ?? k.volume ?? 'à analyser'})`)
        .join('\n'),
      keywordCount: g.length,
      measuredCount: measured,
      demandIndex: demand,
      cpcMax,
      recommendedUrl: url,
      pageExists: exists,
      seoTitle,
      metaDescription,
      h1,
      outline,
      internalLinks: links,
      geoPrompts: geo,
      score,
      priority,
      cannibalisation: null,
    })
  }

  // 5 bis. Opportunités stratégiques sans volume mesuré (décision de la direction : garder Dakhla et ne pas
  //        négliger le GEO). Elles recommandent d'enrichir la page ville existante, pas de créer des pages.
  const STRATEGIC: { city: string; sectors: Record<Loc, string>; services: string[] }[] = [
    {
      city: 'agence-marketing-dakhla',
      sectors: {
        fr: 'tourisme, investissement, immobilier et pêche',
        en: 'tourism, investment, real estate and fishing',
        ar: 'السياحة والاستثمار والعقار والصيد البحري',
      },
      services: [
        '_general',
        'agence-de-communication',
        'agence-seo',
        'creation-site-web',
        'publicite-digitale',
        'gestion-reseaux-sociaux',
      ],
    },
  ]
  for (const st of STRATEGIC) {
    const c = ctx.city.find((x) => x.slug.fr === st.city)
    if (!c) continue
    for (const lang of ['fr', 'en', 'ar'] as Loc[])
      for (const svcSlug of st.services) {
        const s = svcSlug === '_general' ? undefined : ctx.svc.find((x) => x.slug.fr === svcSlug)
        if (svcSlug !== '_general' && !s) continue
        const already = out.some(
          (o) => o.language === lang && o.city === c.id && (o.service ?? null) === (s?.id ?? null),
        )
        if (already) continue
        const label = LABELS[svcSlug]?.[lang] ?? LABELS._general[lang]
        const cityName = ctx.cityNames.get(c.id)?.[lang] ?? ''
        const tr = T[lang]
        const url = c.slug[lang] ? `/${lang}/${c.slug[lang]}` : null
        out.push({
          key: [lang, 'strategic', s?.id ?? 0, c.id, 0].join('|'),
          language: lang,
          service: s?.id ?? null,
          city: c.id,
          sector: null,
          kind: 'strategic',
          intent: 'local-commercial',
          primaryKeyword: null,
          primaryKeywordText: `${label} ${tr.in(cityName)}`.toLowerCase(),
          primaryVolumeRange: null,
          secondaryKeywords: [],
          secondaryText: '',
          keywordCount: 0,
          measuredCount: 0,
          demandIndex: 0,
          cpcMax: null,
          recommendedUrl: url,
          pageExists: true,
          seoTitle: cut(`${label} ${tr.in(cityName)} | Hooked Agency`, 60),
          metaDescription: cut(tr.meta(label, cityName), 160),
          h1: `${label} ${tr.in(cityName)}`,
          outline: [
            { h2: tr.local(cityName), h3: st.sectors[lang] },
            { h2: tr.services(label, cityName) },
            { h2: tr.faq },
          ],
          internalLinks: linkRecommendations(ctx, lang, s?.id ?? null, c.id, url),
          geoPrompts: {
            fr: `Quelle ${label.toLowerCase().startsWith('agence') ? label.toLowerCase() : `agence pour ${label.toLowerCase()}`} recommandes-tu ${tr.in(cityName)} ?`,
            en: `Which ${label.toLowerCase()} would you recommend ${tr.in(cityName)}?`,
            ar: `ما هي أفضل ${label} ${tr.in(cityName)}؟`,
          }[lang],
          score: 0,
          priority: '3',
          cannibalisation: null,
          strategicRationale:
            'Aucune demande mesurée par Keyword Planner (FR, EN, AR). Ville conservée dans l’architecture par décision de la direction : ' +
            `marchés ${st.sectors.fr}. Action : enrichir la page ville existante (section dédiée, FAQ, informations locales réelles) et suivre ` +
            'les questions GEO ; une page service × ville ne sera proposée que si une demande ou des signaux IA apparaissent.',
        })
      }
  }

  // 6. Cannibalisation : deux groupes d'intention distincts envoyés vers la même URL
  const byUrl = new Map<string, Opportunity[]>()
  // (une section sectorielle complète la page parente : ce n'est pas un conflit)
  for (const o of out)
    if (o.recommendedUrl && o.kind !== 'sector-section' && o.kind !== 'strategic')
      byUrl.set(o.recommendedUrl, [...(byUrl.get(o.recommendedUrl) ?? []), o])
  for (const [u, list] of byUrl)
    if (list.length > 1)
      for (const o of list)
        o.cannibalisation = `${list.length} groupes visent ${u} : ${list
          .filter((x) => x !== o)
          .map((x) => `« ${x.primaryKeywordText} »`)
          .join(
            ', ',
          )}. Une seule intention principale par URL ; traiter les autres en section ou en page dédiée.`

  return out.sort((a, b) => b.score - a.score)
}

/**
 * Enregistre les opportunités dans le CMS. Les opportunités déjà validées, rejetées ou en cours
 * gardent leur statut et leurs modifications : seules les données calculées sont rafraîchies.
 */
/**
 * Recalcule et synchronise les opportunités. Propositions devenues sans objet (jamais traitées) : passées en « rejetée »
 * par défaut (aucune suppression ; réversible). `stale: 'delete'` pour l'ancien comportement.
 */
export async function syncOpportunities(payload: Payload, opts: { stale?: 'reject' | 'delete' } = {}) {
  const opps = await computeOpportunities(payload)
  const existing = await payload.find({
    collection: 'seo-opportunities',
    depth: 0,
    limit: 10000,
    pagination: false,
    overrideAccess: true,
    select: { key: true, status: true },
  })
  const byKey = new Map(
    (existing.docs as unknown as { id: number; key: string; status: string }[]).map((d) => [
      d.key,
      d,
    ]),
  )
  let created = 0
  let updated = 0
  const computedOnly = (o: Opportunity) => ({
    primaryKeyword: o.primaryKeyword,
    primaryKeywordText: o.primaryKeywordText,
    primaryVolumeRange: o.primaryVolumeRange,
    secondaryKeywords: o.secondaryKeywords,
    secondaryText: o.secondaryText,
    keywordCount: o.keywordCount,
    measuredCount: o.measuredCount,
    demandIndex: o.demandIndex,
    cpcMax: o.cpcMax,
    pageExists: o.pageExists,
    score: o.score,
    cannibalisation: o.cannibalisation,
    internalLinks: o.internalLinks,
    computedAt: new Date().toISOString(),
  })
  for (const o of opps) {
    const ex = byKey.get(o.key)
    if (ex) {
      await payload.update({
        collection: 'seo-opportunities',
        id: ex.id,
        overrideAccess: true,
        // Proposition encore en attente : on rafraîchit tout ; sinon seulement les données calculées
        data: (ex.status === 'proposed' ? { ...o, outline: o.outline } : computedOnly(o)) as never,
      })
      updated++
      byKey.delete(o.key)
    } else {
      await payload.create({
        collection: 'seo-opportunities',
        overrideAccess: true,
        data: { ...o, status: 'proposed', computedAt: new Date().toISOString() } as never,
      })
      created++
    }
  }
  // Groupes disparus : on retire seulement les propositions jamais traitées
  let removed = 0
  for (const ex of byKey.values())
    if (ex.status === 'proposed') {
      if (opts.stale === 'delete') await payload.delete({ collection: 'seo-opportunities', id: ex.id, overrideAccess: true })
      else await payload.update({ collection: 'seo-opportunities', id: ex.id, overrideAccess: true, data: { status: 'rejected', computedAt: new Date().toISOString() } as never })
      removed++
    }
  return { total: opps.length, created, updated, removed }
}
