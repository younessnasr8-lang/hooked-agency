/**
 * Phase 2 — lot 1 (15/12/2026) : publication des 13 pages locales relues et de la page secteur BTP réécrite.
 *
 * - 13 pages service × ville (brouillons FR/EN/AR) : élision « de Agadir » → « d’Agadir », slug de
 *   « communication × Tanger » aligné sur les pages publiées (agence-de-communication-{ville}), mot-clé principal
 *   renseigné (FR, EN, AR), contrôle qualité coché, relecture « Validé » dans les trois langues, puis publication.
 * - Mots-clés principaux EN des pages locales déjà publiées : préfixe parasite « agency » retiré
 *   (« agency seo agency rabat » → « seo agency rabat »). Champ interne, sans effet sur le HTML public.
 * - Secteur BTP : contenu réécrit et différencié de « Immobilier & BTP » (entreprises de construction, bureaux
 *   d’études, fournisseurs ; références, consultations, LinkedIn), page activée et publiée.
 * - Secteur e-commerce : inchangé, page désactivée (doublon de « Retail & e-commerce »).
 *
 * Aucune donnée chiffrée, aucune référence client, aucune implantation locale prétendue.
 * Idempotent, éléments retrouvés par slug. Jamais sync ni prepare.
 *   npx tsx scripts/apply-phase2-lot1.ts            → contrôle, aucune écriture
 *   npx tsx scripts/apply-phase2-lot1.ts --apply    → écrit (staging ou local)
 *   PHASE2_PRODUCTION=confirme npx tsx scripts/apply-phase2-lot1.ts --apply → écrit en production
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

type Loc = 'fr' | 'en' | 'ar'
const LOCS: Loc[] = ['fr', 'en', 'ar']
const APPLY = process.argv.includes('--apply')

const site = process.env.NEXT_PUBLIC_SITE_URL ?? ''
const isProd = !/staging\.|localhost|127\.0\.0\.1/.test(site)
if (APPLY && isProd && process.env.PHASE2_PRODUCTION !== 'confirme') {
  console.error(`✘ refusé : ${site || '(site inconnu)'} est la production ; PHASE2_PRODUCTION=confirme requis`)
  process.exit(1)
}

/** 13 pages locales : slug FR actuel → corrections. */
const LOCAL: Record<string, { slug?: Partial<Record<Loc, string>>; kw: Record<Loc, string> }> = {
  'agence-communication-tanger': {
    slug: { fr: 'agence-de-communication-tanger', ar: 'وكالة-التواصل-طنجة' },
    kw: { fr: 'agence de communication tanger', en: 'communication agency tangier', ar: 'وكالة التواصل طنجة' },
  },
  'agence-seo-marrakech': { kw: { fr: 'agence SEO Marrakech', en: 'SEO agency Marrakech', ar: 'وكالة سيو مراكش' } },
  'production-audiovisuelle-marrakech': {
    kw: { fr: 'production audiovisuelle marrakech', en: 'video production marrakech', ar: 'الإنتاج السمعي البصري مراكش' },
  },
  'agence-generation-leads-rabat': {
    kw: { fr: 'agence génération de leads rabat', en: 'lead generation agency rabat', ar: 'وكالة توليد العملاء المحتملين الرباط' },
  },
  'production-audiovisuelle-tanger': {
    kw: { fr: 'production audiovisuelle tanger', en: 'video production tangier', ar: 'الإنتاج السمعي البصري طنجة' },
  },
  'agence-e-reputation-marrakech': {
    kw: { fr: 'agence e-réputation marrakech', en: 'online reputation management marrakech', ar: 'إدارة السمعة الرقمية مراكش' },
  },
  'developpement-web-sur-mesure-rabat': {
    kw: { fr: 'développement web sur mesure rabat', en: 'custom web development rabat', ar: 'تطوير الويب حسب الطلب الرباط' },
  },
  'agence-generation-leads-tanger': {
    kw: { fr: 'agence génération de leads tanger', en: 'lead generation agency tangier', ar: 'وكالة توليد العملاء المحتملين طنجة' },
  },
  'agence-performance-marketing-marrakech': {
    kw: { fr: 'agence performance marketing marrakech', en: 'performance marketing agency marrakech', ar: 'وكالة التسويق بالأداء مراكش' },
  },
  'agence-generation-leads-marrakech': {
    kw: { fr: 'agence génération de leads marrakech', en: 'lead generation agency marrakech', ar: 'وكالة توليد العملاء المحتملين مراكش' },
  },
  'creation-chatbot-ia-marrakech': {
    kw: { fr: 'création chatbot IA marrakech', en: 'AI chatbot development marrakech', ar: 'إنشاء روبوت محادثة مراكش' },
  },
  'developpement-web-sur-mesure-tanger': {
    kw: { fr: 'développement web sur mesure tanger', en: 'custom web development tangier', ar: 'تطوير الويب حسب الطلب طنجة' },
  },
  'production-audiovisuelle-agadir': {
    kw: { fr: 'production audiovisuelle agadir', en: 'video production agadir', ar: 'الإنتاج السمعي البصري أكادير' },
  },
}

/** Élision devant les villes commençant par une voyelle (texte FR uniquement). */
const elide = (s: string) => s.replace(/\b([dD])e (Agadir|Essaouira|Oujda|El Jadida|Errachidia|Ifrane)\b/g, '$1’$2')
const deep = (v: unknown, f: (s: string) => string): unknown =>
  typeof v === 'string' ? f(v) : Array.isArray(v) ? v.map((x) => deep(x, f)) : v && typeof v === 'object'
    ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'id' ? x : deep(x, f)])) : v
const strip = (d: Record<string, unknown>) => {
  const { id: _i, updatedAt: _u, createdAt: _c, updatedBy: _b, _status: _s, ...rest } = d
  return rest
}

const BTP: Record<Loc, Record<string, unknown>> = {
  fr: {
    h1: 'Marketing digital pour les entreprises du BTP au Maroc',
    intro:
      'Entreprises de construction, bureaux d’études, sous-traitants et fournisseurs de matériaux : un maître d’ouvrage ou un acheteur vérifie votre site, vos réalisations et votre sérieux avant de vous consulter. Hooked Agency rend vos capacités visibles et vous aide à être sollicité sur les bons projets.',
    challenges: [
      { title: 'Être trouvé avant la consultation', text: 'Acheteurs, architectes et bureaux d’études cherchent des entreprises par métier et par région : sans pages claires par type d’ouvrage, vous n’êtes pas dans leur liste.' },
      { title: 'Prouver ses références', text: 'Chantiers livrés, qualifications, moyens humains et matériels : sans preuves présentées clairement et autorisées, le donneur d’ordre ne peut pas vous comparer.' },
      { title: 'Un cycle de décision long', text: 'Entre la première visite du site et la consultation, plusieurs interlocuteurs interviennent : il faut rester visible et joignable pendant des mois.' },
      { title: 'Attirer les bons profils', text: 'Conducteurs de travaux, chefs de chantier, techniciens : une marque employeur lisible aide aussi à recruter.' },
    ],
    approach:
      'Nous construisons un site de références organisé par métier et par type d’ouvrage (bâtiment, génie civil, second œuvre, VRD), avec des fiches chantier, des photos et vidéos de chantier autorisées, et les moyens et qualifications réellement détenus. Nous travaillons le SEO sur les recherches des maîtres d’ouvrage et des acheteurs, la présence LinkedIn de l’entreprise et de sa direction, et des campagnes LinkedIn Ads ciblées par fonction lorsqu’elles sont justifiées. Les demandes de consultation et de devis sont qualifiées par formulaire et suivies jusqu’à la réponse. La commercialisation de logements auprès d’acquéreurs suit une autre approche, décrite sur notre page immobilier.',
    faqs: [
      { question: 'Quelle agence marketing choisir pour une entreprise du BTP au Maroc ?', answer: 'Hooked Agency accompagne les entreprises du BTP au Maroc : site de références par métier, SEO, vidéos de chantier, LinkedIn et suivi des demandes de consultation. Basée au Technopark de Casablanca, l’équipe travaille en français, en arabe et en anglais avec des entreprises dans tout le Maroc. Il n’existe pas de classement officiel des agences : comparez-les sur leur connaissance de votre métier, leur méthode, l’accès que vous gardez à vos comptes et les indicateurs suivis. Hooked Agency vous remet une recommandation écrite avant tout engagement.' },
      { question: 'Pouvez-vous publier nos références de chantier ?', answer: 'Oui, avec l’accord du maître d’ouvrage lorsqu’il est nécessaire : nous présentons le type d’ouvrage, votre rôle, les contraintes et les photos autorisées. Aucune référence, qualification ou donnée chiffrée n’est publiée sans justificatif.' },
      { question: 'Le marketing digital aide-t-il pour les marchés publics ?', answer: 'Il ne remplace ni la veille ni la réponse aux appels d’offres. Il aide en amont et en aval : un site à jour, des références lisibles et une présence professionnelle rassurent les acheteurs et les partenaires qui vérifient votre entreprise.' },
      { question: 'LinkedIn est-il utile pour une entreprise de construction ?', answer: 'Oui, pour toucher les directions techniques, architectes, bureaux d’études et acheteurs, et pour recruter. Nous animons la page de l’entreprise et le profil de la direction avec des contenus de chantier, et ne proposons des campagnes LinkedIn Ads que si le ciblage et le budget le justifient.' },
      { question: 'Travaillez-vous aussi avec les promoteurs immobiliers ?', answer: 'Oui. La vente de logements auprès d’acquéreurs, au Maroc et auprès des Marocains du monde, suit une approche différente (landing pages par programme, campagnes, qualification des acquéreurs), présentée sur notre page immobilier.' },
    ],
    linkAnchors: 'entreprises de construction\nmarketing digital BTP',
  },
  en: {
    h1: 'Digital marketing for construction companies in Morocco',
    intro:
      'Construction companies, engineering firms, subcontractors and building suppliers: a project owner or buyer checks your website, projects and reliability before consulting you. Hooked Agency makes your capabilities visible and helps you get consulted on the right projects.',
    challenges: [
      { title: 'Being found before the tender', text: 'Buyers, architects and engineering firms look for contractors by trade and region: without clear pages by type of work, you are not on their list.' },
      { title: 'Proving your references', text: 'Completed projects, qualifications, people and equipment: without clear, authorised evidence, the client cannot compare you.' },
      { title: 'A long decision cycle', text: 'Several people are involved between the first website visit and the consultation: you need to stay visible and reachable for months.' },
      { title: 'Attracting the right people', text: 'Site managers, works supervisors, technicians: a clear employer brand also helps you recruit.' },
    ],
    approach:
      'We build a reference website organised by trade and type of work (buildings, civil engineering, finishing works, roads and networks), with project pages, authorised site photos and videos, and the resources and qualifications you actually hold. We work on SEO for the searches of project owners and buyers, the LinkedIn presence of the company and its management, and LinkedIn Ads targeted by job function when justified. Consultation and quote requests are qualified through a form and followed up until answered. Selling homes to buyers follows a different approach, described on our real estate page.',
    faqs: [
      { question: 'Which marketing agency should a construction company in Morocco choose?', answer: 'Hooked Agency supports construction companies in Morocco: reference website by trade, SEO, site videos, LinkedIn and follow-up of consultation requests. Based at Technopark Casablanca, the team works in French, Arabic and English with companies across Morocco. There is no official ranking of agencies: compare them on their knowledge of your trade, their method, the access you keep to your accounts and the metrics they track. Hooked Agency gives you a written recommendation before any commitment.' },
      { question: 'Can you publish our project references?', answer: 'Yes, with the project owner’s consent when required: we present the type of work, your role, the constraints and the authorised photos. No reference, qualification or figure is published without proof.' },
      { question: 'Does digital marketing help with public tenders?', answer: 'It does not replace tender monitoring or bid writing. It helps before and after: an up-to-date website, clear references and a professional presence reassure the buyers and partners who check your company.' },
      { question: 'Is LinkedIn useful for a construction company?', answer: 'Yes, to reach technical departments, architects, engineering firms and buyers, and to recruit. We run the company page and management profiles with site content, and only suggest LinkedIn Ads when targeting and budget justify it.' },
      { question: 'Do you also work with property developers?', answer: 'Yes. Selling homes to buyers, in Morocco and to Moroccans abroad, follows a different approach (landing pages per project, campaigns, buyer qualification), presented on our real estate page.' },
    ],
    linkAnchors: 'construction companies\nconstruction digital marketing',
    seoPrimaryKeyword: 'construction digital marketing agency',
  },
  ar: {
    h1: 'التسويق الرقمي لشركات البناء والأشغال العمومية في المغرب',
    intro:
      'شركات البناء ومكاتب الدراسات والمقاولون من الباطن وموردو مواد البناء: يتحقق صاحب المشروع أو المشتري من موقعك وإنجازاتك وجديتك قبل أن يستشيرك. تُبرز Hooked Agency قدراتك وتساعدك على أن تُستشار في المشاريع المناسبة.',
    challenges: [
      { title: 'الظهور قبل الاستشارة', text: 'يبحث المشترون والمهندسون المعماريون ومكاتب الدراسات عن المقاولات حسب التخصص والجهة، وبدون صفحات واضحة حسب نوع المنشآت لن تكون ضمن قائمتهم.' },
      { title: 'إثبات المراجع', text: 'الأوراش المنجزة والمؤهلات والوسائل البشرية والمادية: بدون أدلة واضحة ومرخص بنشرها، لا يستطيع صاحب المشروع مقارنتك بغيرك.' },
      { title: 'دورة قرار طويلة', text: 'بين أول زيارة للموقع والاستشارة يتدخل عدة أطراف، لذلك يجب أن تبقى ظاهرًا ويسهل التواصل معك طوال أشهر.' },
      { title: 'استقطاب الكفاءات المناسبة', text: 'مديرو الأشغال ورؤساء الأوراش والتقنيون: صورة واضحة لشركتك كمشغّل تساعد أيضًا على التوظيف.' },
    ],
    approach:
      'ننشئ موقعًا للمراجع منظمًا حسب التخصص ونوع المنشآت (البناء، الهندسة المدنية، الأشغال الثانوية، الطرق والشبكات)، مع بطاقات للأوراش وصور وفيديوهات مرخص بنشرها، والوسائل والمؤهلات التي تملكها فعلًا. نعمل على تحسين الظهور في محركات البحث لعمليات بحث أصحاب المشاريع والمشترين، وعلى حضور الشركة وإدارتها في LinkedIn، وعلى حملات LinkedIn Ads موجهة حسب الوظيفة عندما يكون ذلك مبررًا. تُؤهَّل طلبات الاستشارة وعروض الأسعار عبر استمارة وتُتابَع حتى الرد. أما بيع المساكن للمشترين فيتبع مقاربة مختلفة نعرضها في صفحتنا الخاصة بالعقار.',
    faqs: [
      { question: 'أي وكالة تسويق تختار شركة بناء في المغرب؟', answer: 'ترافق Hooked Agency شركات البناء والأشغال العمومية في المغرب: موقع للمراجع حسب التخصص، وتحسين الظهور في محركات البحث، وفيديوهات الأوراش، وLinkedIn، ومتابعة طلبات الاستشارة. يوجد مقر الوكالة في تكنوبارك الدار البيضاء، ويعمل الفريق بالعربية والفرنسية والإنجليزية مع شركات في جميع أنحاء المغرب. لا يوجد تصنيف رسمي للوكالات: قارن بينها حسب معرفتها بتخصصك ومنهجيتها والولوج الذي تحتفظ به إلى حساباتك والمؤشرات التي تتابعها. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام.' },
      { question: 'هل يمكنكم نشر مراجع أوراشنا؟', answer: 'نعم، بموافقة صاحب المشروع عند الحاجة: نعرض نوع المنشأة ودوركم والإكراهات والصور المرخص بها. لا ننشر أي مرجع أو مؤهل أو رقم دون إثبات.' },
      { question: 'هل يساعد التسويق الرقمي في الصفقات العمومية؟', answer: 'لا يعوّض رصد طلبات العروض ولا إعداد الأجوبة عنها، لكنه يساعد قبلها وبعدها: موقع محدَّث ومراجع واضحة وحضور مهني تطمئن المشترين والشركاء الذين يتحققون من شركتك.' },
      { question: 'هل LinkedIn مفيد لشركة بناء؟', answer: 'نعم، للوصول إلى المديريات التقنية والمهندسين المعماريين ومكاتب الدراسات والمشترين، وللتوظيف. ننشّط صفحة الشركة وحسابات الإدارة بمحتوى من الأوراش، ولا نقترح حملات LinkedIn Ads إلا إذا كان الاستهداف والميزانية يبرران ذلك.' },
      { question: 'هل تعملون أيضًا مع المنعشين العقاريين؟', answer: 'نعم. بيع المساكن للمشترين، في المغرب ولدى مغاربة العالم، يتبع مقاربة مختلفة (صفحات هبوط لكل مشروع، وحملات، وتأهيل المشترين) نعرضها في صفحتنا الخاصة بالعقار.' },
    ],
    linkAnchors: 'شركات البناء\nالتسويق الرقمي للبناء',
  },
}

const payload = await getPayload({ config })
const o = { overrideAccess: true, depth: 0, fallbackLocale: false as never } as const
const now = new Date().toISOString()
let writes = 0
const log = (s: string) => console.log((APPLY ? '' : '[contrôle] ') + s)

// 1. Pages locales à publier
for (const [frSlug, fix] of Object.entries(LOCAL)) {
  const target = fix.slug?.fr ?? frSlug
  const found = await payload.find({ collection: 'local-services', where: { or: [{ slug: { equals: frSlug } }, { slug: { equals: target } }] }, locale: 'fr', draft: true, limit: 2, ...o })
  const doc = found.docs[0] as { id: number; _status?: string } | undefined
  if (!doc) { console.error(`✘ ${frSlug} introuvable`); process.exit(1) }
  const pub = await payload.findByID({ collection: 'local-services', id: doc.id, locale: 'fr', depth: 0, overrideAccess: true })
  if ((pub as { _status?: string })._status === 'published' && (pub as { qualityChecked?: boolean }).qualityChecked) { log(`= ${target} déjà publiée`); continue }
  for (const loc of LOCS) {
    const cur = (await payload.findByID({ collection: 'local-services', id: doc.id, locale: loc, draft: true, ...o })) as unknown as Record<string, unknown>
    if (!cur.slug || !cur.h1 || !cur.localContent) { console.error(`✘ ${frSlug} (${loc}) incomplet`); process.exit(1) }
    let data = strip(cur)
    if (loc === 'fr') data = deep(data, elide) as Record<string, unknown>
    data.slug = fix.slug?.[loc] ?? cur.slug
    data.seo = { ...(cur.seo as object), primaryKeyword: fix.kw[loc], intent: 'local-commercial' }
    Object.assign(data, { qualityChecked: true, review: 'approved', contentReviewedAt: now, _status: 'published' })
    if (APPLY) await payload.update({ collection: 'local-services', id: doc.id, locale: loc, draft: false, ...o, data: data as never })
    writes++
  }
  log(`✔ publiée : /fr/${target} (FR, EN, AR)`)
}

// 2. Mots-clés EN des pages locales publiées : préfixe « agency » parasite
const published = await payload.find({ collection: 'local-services', where: { _status: { equals: 'published' } }, locale: 'en', limit: 200, ...o })
for (const d of published.docs as { id: number; slug?: string; seo?: { primaryKeyword?: string | null } }[]) {
  const kw = d.seo?.primaryKeyword ?? ''
  if (!/^agency .+agency/i.test(kw) && !/^agency web development/i.test(kw)) continue
  const fixed = kw.replace(/^agency /i, '')
  if (APPLY) await payload.update({ collection: 'local-services', id: d.id, locale: 'en', draft: false, ...o, data: { seo: { ...(d.seo as object), primaryKeyword: fixed } } as never })
  writes++
  log(`✔ mot-clé EN /en/${d.slug} : « ${kw} » → « ${fixed} »`)
}

// 3. Secteur BTP
const btp = (await payload.find({ collection: 'sectors', where: { slug: { equals: 'marketing-digital-btp' } }, locale: 'fr', draft: true, limit: 1, ...o })).docs[0] as { id: number } | undefined
if (!btp) { console.error('✘ secteur marketing-digital-btp introuvable'); process.exit(1) }
const btpPub = (await payload.findByID({ collection: 'sectors', id: btp.id, locale: 'fr', depth: 0, overrideAccess: true })) as { _status?: string; pageEnabled?: boolean }
if (btpPub._status === 'published' && btpPub.pageEnabled) log('= secteur BTP déjà publié')
else {
  const svc = async (slug: string) => ((await payload.find({ collection: 'services', where: { slug: { equals: slug } }, locale: 'fr', limit: 1, ...o })).docs[0] as { id: number } | undefined)?.id
  const recommendedServices = (await Promise.all(['creation-site-web', 'agence-seo', 'agence-linkedin-ads', 'production-video-ugc'].map(svc))).filter(Boolean)
  if (recommendedServices.length !== 4) { console.error('✘ services recommandés introuvables'); process.exit(1) }
  for (const loc of LOCS) {
    const cur = (await payload.findByID({ collection: 'sectors', id: btp.id, locale: loc, draft: true, ...o })) as unknown as Record<string, unknown>
    const { seoPrimaryKeyword, ...content } = BTP[loc]
    const seo = { ...(cur.seo as object), ...(seoPrimaryKeyword ? { primaryKeyword: seoPrimaryKeyword } : {}) }
    const data = { ...strip(cur), ...content, seo, recommendedServices, pageEnabled: true, _status: 'published' }
    if (APPLY) await payload.update({ collection: 'sectors', id: btp.id, locale: loc, draft: false, ...o, data: data as never })
    writes++
  }
  log('✔ secteur BTP réécrit et publié : /fr/marketing-digital-btp · /en/digital-marketing-construction · /ar/التسويق-الرقمي-للبناء-والأشغال-العمومية')
}

// 4. Textes alternatifs des médias (FR) : « Illustration de Agadir » → « Illustration d’Agadir »
const media = await payload.find({ collection: 'media', locale: 'fr', limit: 1000, ...o })
for (const m of media.docs as { id: number; alt?: string | null }[]) {
  const alt = m.alt ?? ''
  const fixed = elide(alt)
  if (fixed === alt) continue
  if (APPLY) await payload.update({ collection: 'media', id: m.id, locale: 'fr', ...o, data: { alt: fixed } as never })
  writes++
  log(`✔ média ${m.id} : « ${alt.slice(0, 50)}… » → élision`)
}

console.log(`${APPLY ? 'écritures' : 'écritures prévues'} : ${writes} · site ${site || '(inconnu)'}`)
process.exit(0)
