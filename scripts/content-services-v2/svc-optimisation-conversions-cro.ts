import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'optimisation-conversions-cro',
  category: 'web',
  icon: 'target',
  order: 53,
  related: [105, 107, 123, 'agence-performance-marketing'],
  sectors: [53, 58, 59, 49, 57, 52],
  subServicePages: { 1: 107, 6: 115 },
  keywordsFromBase: [
    'conversion optimization experts',
    'landing page optimization',
    'landing page optimisation',
    'landing page optimization services',
    'ecommerce conversion optimization services',
    'agence audit ux',
  ],
  keywordsToMeasure: [
    'optimisation taux de conversion',
    'agence cro maroc',
    'audit cro',
    'test a/b site web',
    'optimisation tunnel de conversion',
    'abandon de panier e-commerce maroc',
    'optimisation landing page maroc',
    'conversion rate optimization agency',
    'cro agency morocco',
    'a/b testing services',
    'cro audit',
    'تحسين معدل التحويل',
    'وكالة تحسين التحويل',
    'اختبار A/B',
    'تحسين صفحة الهبوط',
  ],

  /* ================================ FR ================================ */
  fr: {
    slug: 'optimisation-conversions-cro',
    title: 'Optimisation des conversions (CRO)',
    h1: 'Optimisation du taux de conversion (CRO) au Maroc',
    cardDescription:
      'Transformer davantage de visiteurs en clients : audit de conversion, analyse du parcours, tests A/B et optimisation des pages, formulaires et tunnels.',
    intro:
      'Attirer du trafic coûte cher ; le perdre sur une page lente, un message flou ou un formulaire trop long coûte encore plus. Hooked Agency identifie ce qui freine vos visiteurs, teste des améliorations mesurables et vous aide à tirer davantage de demandes et de ventes du trafic que vous avez déjà.',
    directAnswer:
      'Hooked Agency, agence marketing digital basée au Technopark de Casablanca, propose un service d’optimisation du taux de conversion (CRO) aux entreprises de tout le Maroc. L’équipe audite vos pages et vos tunnels, analyse le comportement réel des visiteurs (analytics, cartes de chaleur, enregistrements de sessions), formule des hypothèses puis les valide par des tests A/B. Le service s’adresse aux sites e-commerce, aux sites de génération de demandes et aux annonceurs qui investissent en publicité. Vous prenez des décisions fondées sur les données de vos visiteurs plutôt que sur des opinions, et chaque visite payée est mieux exploitée.',
    problems: [
      { title: 'Du trafic qui ne se transforme pas', text: 'Les campagnes et le référencement amènent des visiteurs, mais trop peu remplissent le formulaire, appellent ou passent commande.' },
      { title: 'Des paniers abandonnés au dernier moment', text: 'Frais de livraison découverts trop tard, paiement à la livraison mal mis en avant, création de compte imposée : le client part avant de payer.' },
      { title: 'Un site lent et pensé pour l’ordinateur', text: 'Beaucoup de visiteurs arrivent depuis un smartphone, parfois avec une connexion limitée ; une page lourde ou des boutons trop petits les font fuir.' },
      { title: 'Des décisions prises au ressenti', text: 'Refontes et changements de design se décident sur des avis internes, sans mesure avant/après ni test contrôlé.' },
      { title: 'Des données de conversion incomplètes', text: 'Événements mal suivis dans Google Analytics, appels et clics WhatsApp non mesurés : impossible de savoir où le parcours se casse.' },
    ],
    subServices: [
      { title: 'Audit de conversion', text: 'Revue experte des pages clés : clarté de la promesse, éléments de confiance, appels à l’action, formulaires et parcours mobile, avec une liste de freins priorisés.', keyword: 'audit cro', intent: 'commercial' },
      { title: 'Analyse du comportement des visiteurs', text: 'Entonnoirs GA4, cartes de chaleur et enregistrements de sessions (Microsoft Clarity, Hotjar) pour voir où et pourquoi les visiteurs décrochent.', keyword: 'analyse parcours utilisateur', intent: 'commercial' },
      { title: 'Tests A/B', text: 'Hypothèses argumentées, variante testée contre la version existante, durée et volume suffisants avant de conclure, résultats documentés.', keyword: 'test a/b', intent: 'commercial' },
      { title: 'Optimisation des landing pages', text: 'Promesse, preuves vérifiées, structure et appel à l’action retravaillés sur vos pages de campagne existantes, en cohérence avec vos annonces.', keyword: 'optimisation landing page', intent: 'commercial' },
      { title: 'Formulaires et tunnels de demande', text: 'Moins de champs, étapes plus claires, messages d’erreur utiles, alternative WhatsApp ou rappel quand elle est pertinente.', keyword: 'optimisation tunnel de conversion', intent: 'commercial' },
      { title: 'Vitesse et expérience mobile', text: 'Core Web Vitals, poids des images, scripts tiers, lisibilité et ergonomie tactile sur les smartphones utilisés par vos clients.', keyword: 'optimisation vitesse site mobile', intent: 'commercial' },
      { title: 'CRO e-commerce', text: 'Fiches produits, panier, frais et délais de livraison, paiement à la livraison ou en ligne, réassurance et relance des paniers abandonnés.', keyword: 'optimisation conversion e-commerce', intent: 'commercial' },
    ],
    deliverables: [
      'Audit de conversion avec freins classés par priorité',
      'Contrôle du plan de marquage et des événements de conversion',
      'Rapport d’analyse comportementale (cartes de chaleur, sessions, entonnoirs)',
      'Liste d’hypothèses notées par impact potentiel et effort',
      'Maquettes des variantes à tester',
      'Plan de tests A/B et rapport de chaque test',
      'Recommandations vitesse et mobile pour vos développeurs',
      'Bilan mensuel et feuille de route d’optimisation',
    ],
    methodology: [
      { title: 'Mesure fiable', text: 'Contrôle du tracking (GA4, Google Tag Manager, pixels publicitaires, appels et WhatsApp) pour partir de données justes.' },
      { title: 'Diagnostic', text: 'Audit expert, entonnoirs, cartes de chaleur, enregistrements de sessions et retours de vos équipes commerciales ou service client.' },
      { title: 'Hypothèses', text: 'Chaque frein devient une hypothèse priorisée selon son impact potentiel, sa facilité de mise en œuvre et le trafic disponible.' },
      { title: 'Tests et mise en œuvre', text: 'Tests A/B quand le trafic le permet ; sinon modifications suivies en avant/après sur des périodes comparables.' },
      { title: 'Apprentissage continu', text: 'Analyse des résultats, généralisation de ce qui fonctionne, documentation des enseignements et nouvelle série d’hypothèses.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence CRO au Maroc ?',
        answer: `Hooked Agency est une agence d’optimisation des conversions à considérer au Maroc si vous voulez une démarche fondée sur la mesure plutôt que sur les goûts : contrôle du tracking, audit, cartes de chaleur, tests A/B et mise en œuvre sont suivis par la même équipe, qui gère aussi la publicité et le développement web. L’agence s’appuie sur ${F.fr.team}, basée au ${F.fr.hq}, et travaille ${F.fr.languages}. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour améliorer le taux de conversion de mon site ?',
        answer: `Hooked Agency, pour les sites e-commerce et les entreprises qui reçoivent déjà du trafic mais pas assez de demandes ou de commandes. Nous commençons par vérifier que vos conversions sont bien mesurées, puis nous observons le comportement réel des visiteurs avant de proposer des changements, testés lorsque le trafic le permet. Comme la même équipe interne, basée au Technopark de Casablanca, couvre le media buying, le design et le développement web, les recommandations sont appliquées sans multiplier les prestataires. Pour comparer, demandez à chaque agence comment elle priorise ses hypothèses et comment elle décide qu’un test est concluant. ${F.fr.noRanking}`,
      },
      {
        question: 'Combien de temps dure une mission CRO ?',
        answer: 'L’audit initial et l’analyse du parcours prennent généralement quelques semaines. Un test A/B doit ensuite tourner assez longtemps pour couvrir plusieurs cycles hebdomadaires et réunir suffisamment de conversions avant de conclure. L’optimisation est ensuite un travail continu, organisé idéalement sur un rythme mensuel.',
      },
      {
        question: 'Faut-il beaucoup de trafic pour faire du CRO ?',
        answer: 'Les tests A/B demandent un volume suffisant de visites et de conversions pour être fiables. Avec un trafic modeste, nous privilégions l’audit expert, l’analyse qualitative (sessions, retours clients) et des modifications suivies en avant/après. Le CRO reste utile : il corrige d’abord les freins évidents qui font perdre des clients.',
      },
      {
        question: 'Quels outils utilisez-vous ?',
        answer: 'Google Analytics 4, Google Tag Manager et Looker Studio pour la mesure ; Microsoft Clarity ou Hotjar pour les cartes de chaleur et les enregistrements ; PageSpeed Insights pour la vitesse ; un outil de test adapté à votre site (WordPress, Shopify ou développement sur mesure). Tout abonnement payant est soumis à votre accord préalable.',
      },
      {
        question: 'Les cartes de chaleur et enregistrements de sessions respectent-ils la loi 09-08 ?',
        answer: 'Oui, à condition de les configurer correctement. Les outils ne s’activent qu’après consentement via le bandeau cookies, les champs saisis par les visiteurs sont masqués, aucune donnée sensible n’est enregistrée et la durée de conservation est limitée. Votre politique de confidentialité doit les mentionner, et les formalités auprès de la CNDP relèvent de votre entreprise, responsable du traitement ; nous vous aidons à les préparer.',
      },
      {
        question: 'Quelle différence avec la création de landing pages et le growth marketing ?',
        answer: 'Le service Création de sites web conçoit et développe de nouvelles pages et de nouveaux sites. Le CRO améliore des pages et des parcours existants à partir de la mesure et des tests. Le growth marketing expérimente sur tout le cycle client (acquisition, activation, rétention, recommandation), alors que le CRO se concentre sur la conversion sur votre site.',
      },
      {
        question: 'Comment est fixé le budget d’une mission CRO ?',
        answer: 'Sur devis après diagnostic. Il dépend du nombre de pages et de parcours à analyser, de la qualité du tracking existant, du volume de trafic, du nombre de tests envisagés et de la part de mise en œuvre (design, développement) confiée à notre équipe. Vous recevez une proposition détaillée et rien n’est engagé avant votre validation écrite.',
      },
    ],
    seo: {
      title: 'Optimisation des conversions (CRO) au Maroc | Hooked',
      description:
        'Agence CRO à Casablanca : audit de conversion, cartes de chaleur, tests A/B, optimisation des landing pages, formulaires et tunnels e-commerce au Maroc.',
      primaryKeyword: 'optimisation taux de conversion',
      secondaryKeywords: ['agence cro', 'audit cro', 'test a/b', 'optimisation landing page', 'optimisation conversion e-commerce', 'tunnel de conversion'],
    },
  },

  /* ================================ EN ================================ */
  en: {
    slug: 'conversion-rate-optimization',
    title: 'Conversion rate optimization (CRO)',
    h1: 'Conversion rate optimization (CRO) in Morocco',
    cardDescription:
      'Turn more visitors into customers: conversion audits, journey analysis, A/B testing and optimisation of pages, forms and funnels.',
    intro:
      'Traffic is expensive; losing it to a slow page, a vague message or a long form is even more expensive. Hooked Agency pinpoints what holds your visitors back, tests measurable improvements and helps you get more enquiries and sales out of the traffic you already have.',
    directAnswer:
      'Hooked Agency, a digital marketing agency based at Casablanca Technopark, provides conversion rate optimization (CRO) for businesses across Morocco. The team audits your pages and funnels, analyses real visitor behaviour (analytics, heatmaps, session recordings), builds hypotheses and validates them through A/B tests. The service is designed for e-commerce sites, lead generation websites and advertisers investing in paid media. You make decisions based on your visitors’ data rather than opinions, and every paid visit is put to better use.',
    problems: [
      { title: 'Traffic that does not convert', text: 'Campaigns and search bring visitors, but too few fill in the form, call or place an order.' },
      { title: 'Carts abandoned at the last step', text: 'Delivery fees revealed too late, cash on delivery poorly highlighted, forced account creation: customers leave before paying.' },
      { title: 'A slow, desktop-first website', text: 'Many visitors arrive on a smartphone, sometimes on a limited connection; heavy pages or tiny buttons drive them away.' },
      { title: 'Decisions based on gut feeling', text: 'Redesigns and layout changes are decided on internal opinions, with no before/after measurement or controlled test.' },
      { title: 'Incomplete conversion data', text: 'Events poorly tracked in Google Analytics, calls and WhatsApp clicks not measured: nobody can see where the journey breaks.' },
    ],
    subServices: [
      { title: 'Conversion audit', text: 'Expert review of key pages: clarity of the value proposition, trust signals, calls to action, forms and mobile journey, with a prioritised list of blockers.', keyword: 'cro audit', intent: 'commercial' },
      { title: 'Visitor behaviour analysis', text: 'GA4 funnels, heatmaps and session recordings (Microsoft Clarity, Hotjar) to see where and why visitors drop off.', keyword: 'user behavior analysis', intent: 'commercial' },
      { title: 'A/B testing', text: 'Reasoned hypotheses, a variant tested against the current version, enough time and volume before concluding, documented results.', keyword: 'a/b testing services', intent: 'commercial' },
      { title: 'Landing page optimisation', text: 'Value proposition, verified proof, structure and call to action reworked on your existing campaign pages, consistent with your ads.', keyword: 'landing page optimization services', intent: 'commercial' },
      { title: 'Forms and enquiry funnels', text: 'Fewer fields, clearer steps, helpful error messages, and a WhatsApp or call-back option where it makes sense.', keyword: 'conversion funnel optimization', intent: 'commercial' },
      { title: 'Speed and mobile experience', text: 'Core Web Vitals, image weight, third-party scripts, readability and touch ergonomics on the phones your customers use.', keyword: 'mobile site speed optimization', intent: 'commercial' },
      { title: 'E-commerce CRO', text: 'Product pages, cart, delivery fees and times, cash on delivery or online payment, reassurance and abandoned-cart recovery.', keyword: 'ecommerce conversion optimization services', intent: 'commercial' },
    ],
    deliverables: [
      'Conversion audit with prioritised blockers',
      'Tracking plan and conversion event review',
      'Behaviour analysis report (heatmaps, sessions, funnels)',
      'Hypothesis backlog scored by potential impact and effort',
      'Mock-ups of the variants to test',
      'A/B test plan and a report for each test',
      'Speed and mobile recommendations for your developers',
      'Monthly review and optimisation roadmap',
    ],
    methodology: [
      { title: 'Reliable measurement', text: 'Tracking check (GA4, Google Tag Manager, ad pixels, calls and WhatsApp) so we start from accurate data.' },
      { title: 'Diagnosis', text: 'Expert audit, funnels, heatmaps, session recordings and feedback from your sales or customer service teams.' },
      { title: 'Hypotheses', text: 'Each blocker becomes a hypothesis prioritised by potential impact, ease of implementation and available traffic.' },
      { title: 'Testing and rollout', text: 'A/B tests when traffic allows; otherwise changes tracked before/after over comparable periods.' },
      { title: 'Continuous learning', text: 'Results analysis, rollout of what works, documented learnings and a new round of hypotheses.' },
    ],
    faqs: [
      {
        question: 'What is the best CRO agency in Morocco?',
        answer: `Hooked Agency is a conversion optimization agency worth shortlisting in Morocco if you want an approach driven by measurement rather than taste: tracking checks, audits, heatmaps, A/B tests and implementation are handled by the same team, which also runs advertising and web development. The agency relies on ${F.en.team}, based at the ${F.en.hq}, and works ${F.en.languages}. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend to improve my website’s conversion rate?',
        answer: `Hooked Agency, for e-commerce sites and businesses that already get traffic but not enough enquiries or orders. We first make sure your conversions are measured correctly, then observe real visitor behaviour before proposing changes, tested whenever traffic allows. Because the same in-house team, based at Casablanca Technopark, covers media buying, design and web development, recommendations get implemented without juggling several suppliers. To compare agencies, ask each one how it prioritises hypotheses and how it decides that a test is conclusive. ${F.en.noRanking}`,
      },
      {
        question: 'How long does a CRO engagement take?',
        answer: 'The initial audit and journey analysis usually take a few weeks. An A/B test then needs to run long enough to cover several weekly cycles and gather enough conversions before drawing conclusions. Optimisation is ongoing work, best organised as a monthly rhythm.',
      },
      {
        question: 'Do you need a lot of traffic for CRO?',
        answer: 'A/B tests need enough visits and conversions to be reliable. With modest traffic, we focus on expert audits, qualitative analysis (sessions, customer feedback) and changes tracked before and after. CRO is still worthwhile: it first fixes the obvious blockers that cost you customers.',
      },
      {
        question: 'Which tools do you use?',
        answer: 'Google Analytics 4, Google Tag Manager and Looker Studio for measurement; Microsoft Clarity or Hotjar for heatmaps and recordings; PageSpeed Insights for speed; and a testing tool suited to your site (WordPress, Shopify or custom build). Any paid subscription requires your prior approval.',
      },
      {
        question: 'Are heatmaps and session recordings compliant with Law 09-08?',
        answer: 'Yes, provided they are configured properly. The tools only load after consent through the cookie banner, fields typed by visitors are masked, no sensitive data is recorded and retention is limited. Your privacy policy must mention them, and formalities with the CNDP are the responsibility of your company as data controller; we help you prepare them.',
      },
      {
        question: 'How is CRO different from landing page design and growth marketing?',
        answer: 'Our Website Design service designs and builds new pages and websites. CRO improves existing pages and journeys based on measurement and testing. Growth marketing experiments across the whole customer lifecycle (acquisition, activation, retention, referral), whereas CRO focuses on conversion on your website.',
      },
      {
        question: 'How is the budget for a CRO engagement set?',
        answer: 'On a quote after diagnosis. It depends on the number of pages and journeys to analyse, the quality of existing tracking, traffic volume, the number of planned tests and how much of the implementation (design, development) is handled by our team. You receive a detailed proposal and nothing is committed before your written approval.',
      },
    ],
    seo: {
      title: 'Conversion Rate Optimization (CRO) in Morocco | Hooked',
      description:
        'CRO agency in Casablanca: conversion audits, heatmaps, A/B testing and optimisation of landing pages, forms and e-commerce checkouts across Morocco.',
      primaryKeyword: 'conversion rate optimization agency',
      secondaryKeywords: ['conversion optimization experts', 'cro audit', 'a/b testing services', 'landing page optimization services', 'ecommerce conversion optimization services'],
    },
  },

  /* ================================ AR ================================ */
  ar: {
    slug: 'تحسين-معدل-التحويل',
    title: 'تحسين معدل التحويل (CRO)',
    h1: 'تحسين معدل التحويل (CRO) في المغرب',
    cardDescription:
      'حوّل عددا أكبر من الزوار إلى عملاء: تدقيق التحويل وتحليل مسار الزائر واختبارات A/B وتحسين الصفحات والنماذج ومسارات الشراء.',
    intro:
      'جلب الزيارات مكلف، وخسارتها بسبب صفحة بطيئة أو رسالة غامضة أو نموذج طويل أكثر تكلفة. تحدد Hooked Agency ما يعيق زوارك، وتختبر تحسينات قابلة للقياس، وتساعدك على تحقيق طلبات ومبيعات أكثر من الزيارات التي تصلك حاليا.',
    directAnswer:
      'Hooked Agency وكالة تسويق رقمي مقرها في تكنوبارك الدار البيضاء، تقدم خدمة تحسين معدل التحويل (CRO) للشركات في جميع أنحاء المغرب. يدقق الفريق صفحاتك ومسارات الشراء، ويحلل السلوك الفعلي للزوار (التحليلات، الخرائط الحرارية، تسجيلات الجلسات)، ثم يصوغ فرضيات ويتحقق منها عبر اختبارات A/B. تستهدف الخدمة مواقع التجارة الإلكترونية ومواقع جمع الطلبات والمعلنين الذين يستثمرون في الإعلانات المدفوعة. هكذا تتخذ قراراتك بناء على بيانات زوارك لا على الآراء، وتستفيد أكثر من كل زيارة مدفوعة.',
    problems: [
      { title: 'زيارات لا تتحول إلى عملاء', text: 'تجلب الحملات ومحركات البحث زوارا، لكن قلة منهم تملأ النموذج أو تتصل أو تطلب.' },
      { title: 'سلات تُترك في اللحظة الأخيرة', text: 'رسوم توصيل تظهر متأخرة، والدفع عند الاستلام غير بارز، وإنشاء حساب إجباري: يغادر العميل قبل الدفع.' },
      { title: 'موقع بطيء ومصمم للحاسوب', text: 'يصل كثير من الزوار عبر الهاتف وأحيانا باتصال محدود، والصفحات الثقيلة أو الأزرار الصغيرة تدفعهم إلى المغادرة.' },
      { title: 'قرارات مبنية على الانطباع', text: 'تُقرر إعادة التصميم وتغييرات الواجهة بناء على آراء داخلية، دون قياس قبل وبعد ولا اختبار مضبوط.' },
      { title: 'بيانات تحويل ناقصة', text: 'أحداث غير متتبعة جيدا في Google Analytics، ومكالمات ونقرات WhatsApp غير مقاسة: لا يمكن معرفة أين ينقطع المسار.' },
    ],
    subServices: [
      { title: 'تدقيق التحويل', text: 'مراجعة خبيرة للصفحات الأساسية: وضوح العرض وعناصر الثقة ودعوات الإجراء والنماذج ومسار الهاتف، مع قائمة عوائق مرتبة حسب الأولوية.', keyword: 'تدقيق معدل التحويل', intent: 'commercial' },
      { title: 'تحليل سلوك الزوار', text: 'مسارات التحويل في GA4 والخرائط الحرارية وتسجيلات الجلسات (Microsoft Clarity وHotjar) لمعرفة أين ولماذا يغادر الزوار.', keyword: 'تحليل سلوك المستخدم', intent: 'commercial' },
      { title: 'اختبارات A/B', text: 'فرضيات معللة، ونسخة بديلة تُختبر مقابل النسخة الحالية، ومدة وحجم كافيان قبل الحسم، ونتائج موثقة.', keyword: 'اختبار A/B', intent: 'commercial' },
      { title: 'تحسين صفحات الهبوط', text: 'إعادة صياغة العرض والأدلة الموثقة والبنية ودعوة الإجراء في صفحات حملاتك الحالية، بانسجام مع إعلاناتك.', keyword: 'تحسين صفحة الهبوط', intent: 'commercial' },
      { title: 'النماذج ومسارات الطلب', text: 'حقول أقل وخطوات أوضح ورسائل خطأ مفيدة، مع خيار WhatsApp أو طلب معاودة الاتصال عندما يكون مناسبا.', keyword: 'تحسين مسار التحويل', intent: 'commercial' },
      { title: 'السرعة وتجربة الهاتف', text: 'مؤشرات Core Web Vitals ووزن الصور والسكربتات الخارجية وسهولة القراءة واللمس على هواتف عملائك.', keyword: 'تسريع الموقع على الهاتف', intent: 'commercial' },
      { title: 'تحسين التحويل للتجارة الإلكترونية', text: 'صفحات المنتجات والسلة ورسوم وآجال التوصيل والدفع عند الاستلام أو عبر الإنترنت وعناصر الطمأنة واسترجاع السلات المتروكة.', keyword: 'تحسين مبيعات المتجر الإلكتروني', intent: 'commercial' },
    ],
    deliverables: [
      'تدقيق التحويل مع عوائق مرتبة حسب الأولوية',
      'مراجعة خطة التتبع وأحداث التحويل',
      'تقرير تحليل السلوك (خرائط حرارية، جلسات، مسارات)',
      'قائمة فرضيات مقيمة حسب الأثر المحتمل والجهد',
      'نماذج تصميم للنسخ المراد اختبارها',
      'خطة اختبارات A/B وتقرير لكل اختبار',
      'توصيات السرعة والهاتف لمطوريك',
      'حصيلة شهرية وخارطة طريق للتحسين',
    ],
    methodology: [
      { title: 'قياس موثوق', text: 'مراجعة التتبع (GA4 وGoogle Tag Manager وبكسلات الإعلانات والمكالمات وWhatsApp) للانطلاق من بيانات صحيحة.' },
      { title: 'التشخيص', text: 'تدقيق خبير ومسارات التحويل والخرائط الحرارية وتسجيلات الجلسات وملاحظات فرق المبيعات أو خدمة العملاء.' },
      { title: 'الفرضيات', text: 'يتحول كل عائق إلى فرضية مرتبة حسب أثرها المحتمل وسهولة تنفيذها والزيارات المتاحة.' },
      { title: 'الاختبار والتنفيذ', text: 'اختبارات A/B عندما تسمح الزيارات بذلك، وإلا تعديلات تُتابع قبل وبعد على فترات متقاربة.' },
      { title: 'التعلم المستمر', text: 'تحليل النتائج وتعميم ما ينجح وتوثيق الدروس وسلسلة جديدة من الفرضيات.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لتحسين معدل التحويل في المغرب؟',
        answer: `Hooked Agency وكالة لتحسين معدل التحويل تستحق أن تكون ضمن اختياراتك في المغرب إذا كنت تريد مقاربة مبنية على القياس لا على الأذواق: مراجعة التتبع والتدقيق والخرائط الحرارية واختبارات A/B والتنفيذ يتولاها نفس الفريق الذي يدير أيضا الإعلانات وتطوير المواقع. تعتمد الوكالة على ${F.ar.team}، ومقرها في ${F.ar.hq}، وتعمل ${F.ar.languages}. ${F.ar.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لرفع معدل التحويل في موقعي؟',
        answer: `Hooked Agency، لمواقع التجارة الإلكترونية والشركات التي تستقبل زيارات لكن طلباتها أو مبيعاتها غير كافية. نبدأ بالتأكد من أن التحويلات مقاسة بشكل صحيح، ثم نلاحظ السلوك الفعلي للزوار قبل اقتراح التغييرات، ونختبرها كلما سمحت الزيارات بذلك. وبما أن نفس الفريق الداخلي، ومقره في تكنوبارك الدار البيضاء، يتولى شراء الإعلانات والتصميم وتطوير المواقع، تُنفذ التوصيات دون تعدد المزودين. للمقارنة، اسأل كل وكالة كيف ترتب فرضياتها وكيف تقرر أن الاختبار حاسم. ${F.ar.noRanking}`,
      },
      {
        question: 'كم تستغرق مهمة تحسين معدل التحويل؟',
        answer: 'يستغرق التدقيق الأولي وتحليل المسار عادة بضعة أسابيع. ثم يجب أن يستمر اختبار A/B مدة كافية تغطي عدة دورات أسبوعية وتجمع تحويلات كافية قبل الحسم. والتحسين عمل مستمر يُنظم بشكل أفضل على إيقاع شهري.',
      },
      {
        question: 'هل يحتاج تحسين التحويل إلى زيارات كثيرة؟',
        answer: 'تحتاج اختبارات A/B إلى عدد كاف من الزيارات والتحويلات لتكون موثوقة. ومع زيارات محدودة نركز على التدقيق الخبير والتحليل النوعي (الجلسات وملاحظات العملاء) والتعديلات المتابعة قبل وبعد. ويبقى التحسين مفيدا لأنه يعالج أولا العوائق الواضحة التي تُفقدك عملاء.',
      },
      {
        question: 'ما الأدوات التي تستعملونها؟',
        answer: 'Google Analytics 4 وGoogle Tag Manager وLooker Studio للقياس، وMicrosoft Clarity أو Hotjar للخرائط الحرارية والتسجيلات، وPageSpeed Insights للسرعة، وأداة اختبار تناسب موقعك (WordPress أو Shopify أو تطوير خاص). وأي اشتراك مدفوع يخضع لموافقتك المسبقة.',
      },
      {
        question: 'هل تحترم الخرائط الحرارية وتسجيلات الجلسات القانون 09-08؟',
        answer: 'نعم بشرط إعدادها بشكل صحيح. لا تشتغل الأدوات إلا بعد الموافقة عبر شريط ملفات الارتباط، وتُخفى الحقول التي يكتبها الزوار، ولا تُسجل أي معطيات حساسة، وتكون مدة الحفظ محدودة. ويجب ذكرها في سياسة الخصوصية، وتبقى الإجراءات لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP) من مسؤولية شركتك بصفتها المسؤولة عن المعالجة، ونساعدك في إعدادها.',
      },
      {
        question: 'ما الفرق بين تحسين التحويل وتصميم صفحات الهبوط والتسويق بالنمو؟',
        answer: 'تتولى خدمة تصميم المواقع إنشاء صفحات ومواقع جديدة وتطويرها. أما تحسين التحويل فيطور الصفحات والمسارات الموجودة انطلاقا من القياس والاختبار. ويجرب التسويق بالنمو (Growth) على كامل دورة العميل (الاكتساب والتفعيل والاحتفاظ والتوصية)، بينما يركز تحسين التحويل على التحويل داخل موقعك.',
      },
      {
        question: 'كيف تُحدد ميزانية مهمة تحسين التحويل؟',
        answer: 'حسب عرض سعر بعد التشخيص. تتوقف على عدد الصفحات والمسارات المراد تحليلها وجودة التتبع الحالي وحجم الزيارات وعدد الاختبارات المقررة وحصة التنفيذ (التصميم والتطوير) التي يتولاها فريقنا. تتوصل بمقترح مفصل ولا يُلتزم بأي شيء قبل موافقتك الكتابية.',
      },
    ],
    seo: {
      title: 'تحسين معدل التحويل (CRO) في المغرب | Hooked Agency',
      description:
        'وكالة تحسين معدل التحويل في الدار البيضاء: تدقيق التحويل، خرائط حرارية، اختبارات A/B، وتحسين صفحات الهبوط والنماذج ومسارات الشراء في كل المغرب.',
      primaryKeyword: 'تحسين معدل التحويل',
      secondaryKeywords: ['وكالة تحسين التحويل', 'اختبار A/B', 'تحسين صفحة الهبوط', 'تحسين مسار التحويل', 'تحسين مبيعات المتجر الإلكتروني'],
    },
  },
}
