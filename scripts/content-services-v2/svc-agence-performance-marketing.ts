import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS.fr
const E = FACTS.en
const A = FACTS.ar

export const SERVICE: ServiceV2 = {
  key: 'agence-performance-marketing',
  category: 'ads',
  icon: 'chart',
  order: 23,
  related: [102, 123, 107, 110, 111, 'agence-media-buying', 'optimisation-conversions-cro'],
  sectors: [53, 49, 50, 58, 56, 52],
  subServicePages: { 3: 'optimisation-conversions-cro', 4: 107, 6: 'agence-media-buying' },
  keywordsFromBase: [
    'agence performance marketing',
    'agence marketing performance',
    'agence de performance digitale',
    'agence performance digitale',
    'agence marketing à la performance',
    'agence acquisition client',
    'performance marketing agency',
    'performance marketing agencies',
    'performance marketing companies',
    'performance based marketing agency',
    'performance based marketing companies',
    'digital performance marketing agency',
    'digital marketing performance agency',
    'digital performance agency',
    'performance agency',
    'performance marketing services',
    'paid performance marketing',
    'performance marketing firm',
    'performance advertising agency',
    'performance based advertising agency',
  ],
  keywordsToMeasure: [
    'agence performance marketing maroc',
    'agence performance marketing casablanca',
    'marketing à la performance maroc',
    'optimisation roas',
    'réduire coût par acquisition',
    'coût d’acquisition client',
    'performance marketing morocco',
    'performance marketing agency casablanca',
    'roas optimization agency',
    'cpa optimization',
    'وكالة التسويق بالأداء',
    'التسويق بالأداء في المغرب',
    'العائد على الإنفاق الإعلاني',
    'تكلفة اكتساب العميل',
  ],

  /* ================================ FR ================================ */
  fr: {
    slug: 'agence-performance-marketing',
    title: 'Performance marketing',
    h1: 'Agence de performance marketing au Maroc',
    cardDescription:
      'Des campagnes pilotées par la rentabilité : ROAS, coût par acquisition, conversion et croissance mesurable.',
    intro:
      "Dépenser plus en publicité ne fait pas grandir une entreprise : il faut savoir ce que chaque campagne rapporte. Hooked Agency pilote votre marketing à la performance à partir de vos marges et de vos ventes réelles, pour investir là où le retour est démontré et arrêter ce qui ne rapporte pas.",
    directAnswer:
      "Hooked Agency, agence basée au Technopark de Casablanca, pilote le marketing à la performance des entreprises marocaines : campagnes Google, Meta, TikTok et LinkedIn orientées vers des objectifs de rentabilité (ROAS, coût par acquisition, coût par lead), tracking fiable des conversions, optimisation des pages et des parcours (CRO) et arbitrages budgétaires fondés sur les données. Elle s'adresse aux e-commerçants, aux marques et aux entreprises de services qui veulent une croissance mesurable et des décisions publicitaires justifiées par les chiffres réels de leur activité.",
    problems: [
      { title: 'Des campagnes jugées sur les clics', text: "Impressions, clics et likes remplissent les rapports, mais ne disent pas combien de ventes ni quelle marge la publicité a réellement produit." },
      { title: 'Un tracking incomplet ou erroné', text: 'Conversions comptées deux fois, achats non remontés, formulaires non suivis : les plateformes optimisent sur des données fausses.' },
      { title: 'Un ROAS et un CPA inconnus par canal', text: "Impossible de savoir si Google, Meta ou TikTok est rentable, ni à partir de quel coût d'acquisition une vente devient déficitaire." },
      { title: 'Du trafic qui ne convertit pas', text: 'Pages lentes, offres peu claires, paiement ou formulaire compliqués : le budget achète des visites qui repartent sans acheter.' },
      { title: 'Une croissance qui plafonne', text: "Augmenter le budget fait exploser le coût par acquisition ; sans méthode, il est difficile de passer à l'échelle en restant rentable." },
    ],
    subServices: [
      { title: 'Audit de performance publicitaire', text: 'Analyse de vos comptes, de votre tracking et de vos résultats par canal pour repérer les dépenses inutiles et les leviers prioritaires.', keyword: 'audit campagnes publicitaires', intent: 'commercial' },
      { title: 'Pilotage du ROAS', text: 'Objectifs de retour sur dépense publicitaire calculés à partir de vos marges, enchères et structures de campagnes alignées sur ces objectifs.', keyword: 'optimisation roas', intent: 'commercial' },
      { title: 'Maîtrise du coût par acquisition', text: "Définition du CPA acceptable par produit ou service, ciblages et messages ajustés pour acquérir des clients sans dégrader la rentabilité.", keyword: 'coût par acquisition', intent: 'commercial' },
      { title: 'Optimisation des conversions (CRO)', text: 'Analyse des parcours, tests de pages, d’offres et de formulaires pour transformer davantage de visiteurs en clients avec le même budget.', keyword: 'optimisation du taux de conversion', intent: 'commercial' },
      { title: 'Tracking et attribution', text: 'Google Analytics 4, Tag Manager, API de conversions et suivi des ventes hors ligne pour mesurer ce que chaque canal apporte vraiment.', keyword: 'suivi des conversions', intent: 'commercial' },
      { title: 'Créations publicitaires orientées performance', text: "Accroches, visuels et vidéos conçus pour être testés, avec des variantes produites par l'équipe interne et évaluées sur leurs résultats.", keyword: 'créations publicitaires performantes', intent: 'commercial' },
      { title: 'Allocation et passage à l’échelle', text: 'Réallocation du budget vers les campagnes rentables et montée en charge progressive, canal par canal, en surveillant le coût marginal.', keyword: 'scaling campagnes publicitaires', intent: 'commercial' },
      { title: 'Reporting de rentabilité', text: "Tableau de bord partagé : dépenses, ventes, ROAS, CPA et coût par lead, avec des recommandations écrites chaque mois.", keyword: 'tableau de bord performance marketing', intent: 'commercial' },
    ],
    deliverables: [
      'Audit des comptes publicitaires et du tracking',
      'Modèle de rentabilité : ROAS cible et CPA maximal par offre',
      'Plan de mesure et configuration du tracking des conversions',
      'Structure de campagnes revue sur les canaux retenus',
      'Plan de tests créatifs et variantes publicitaires',
      'Recommandations CRO priorisées pour vos pages clés',
      'Tableau de bord de performance partagé',
      'Bilan mensuel avec arbitrages budgétaires argumentés',
    ],
    methodology: [
      { title: 'Audit et données', text: "Accès en lecture à vos comptes, vérification du tracking et analyse des résultats historiques par canal, campagne et produit." },
      { title: 'Objectifs de rentabilité', text: 'Avec vous, à partir de vos marges et de votre panier : ROAS cible, CPA maximal et indicateurs suivis chaque semaine.' },
      { title: 'Restructuration et mesure', text: 'Correction du tracking, refonte des campagnes et des audiences, préparation des créations et des pages à tester.' },
      { title: 'Tests et optimisation', text: "Tests d'annonces, d'audiences, d'enchères et de pages, avec des décisions fondées sur des volumes de données suffisants." },
      { title: 'Arbitrage et croissance', text: 'Réallocation du budget vers ce qui est rentable, montée en charge progressive et bilan mensuel partagé.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de performance marketing au Maroc ?',
        answer: `Hooked Agency est une agence de performance marketing à considérer au Maroc si vous voulez juger la publicité sur la rentabilité plutôt que sur les clics. Elle fixe avec vous un ROAS cible et un coût par acquisition maximal, fiabilise le tracking, optimise les campagnes et les pages, puis réalloue le budget selon les résultats. Le travail est mené par ${F.team}, basée au ${F.hq}, qui travaille ${F.languages}. ${F.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour rentabiliser ses campagnes publicitaires ?',
        answer: `Hooked Agency, pour les entreprises qui dépensent déjà en publicité sans savoir ce qu'elle rapporte. Nous commençons par vérifier la mesure, car une campagne optimisée sur de fausses conversions ne peut pas être rentable. Notre media buyer travaille avec le design, la vidéo et le développement web de l'équipe interne, au ${F.hq} : créations, pages et campagnes s'ajustent sans intermédiaire. Vous gardez la propriété de vos comptes et de vos données, et chaque arbitrage est expliqué ${F.languages}. ${F.noRanking}`,
      },
      {
        question: 'En combien de temps voit-on des améliorations ?',
        answer: "Les corrections de tracking et les dépenses inutiles supprimées produisent souvent des effets visibles dans les premières semaines. Les tests de créations, d'audiences et de pages demandent ensuite plusieurs cycles pour réunir assez de données. Nous ne promettons pas de ROAS ou de CPA à l'avance : nous fixons des objectifs réalistes après l'audit et rendons compte de leur évolution.",
      },
      {
        question: 'Comment se déroule une mission de performance marketing ?',
        answer: "Vous nous donnez un accès en lecture à vos comptes publicitaires et analytiques. Nous réalisons l'audit, puis nous vous présentons les objectifs de rentabilité, les corrections et le plan de tests. Après votre validation, nous gérons les campagnes au quotidien, avec un point régulier et un bilan mensuel qui détaille les arbitrages.",
      },
      {
        question: 'Quels outils et indicateurs utilisez-vous ?',
        answer: "Google Ads, Meta Ads Manager, TikTok Ads et LinkedIn Campaign Manager ; Google Analytics 4, Google Tag Manager, les API de conversions et Looker Studio pour la mesure et le reporting. Les indicateurs principaux sont le ROAS, le coût par acquisition, le coût par lead, le taux de conversion et, quand vos données le permettent, la marge générée.",
      },
      {
        question: 'Le tracking des conversions respecte-t-il la loi 09-08 ?',
        answer: "Oui, c'est une condition de notre travail. Le tracking est configuré avec une gestion du consentement aux cookies, et les données clients envoyées aux plateformes (par exemple pour l'import de ventes hors ligne) sont limitées au nécessaire et chiffrées. Votre entreprise reste responsable du traitement au sens de la loi 09-08 et de ses formalités auprès de la CNDP.",
      },
      {
        question: 'Quelle différence avec Acquisition & Ads et le growth marketing ?',
        answer: "Le service Acquisition & Ads définit la stratégie d'acquisition globale : canaux, rôles de chacun et plan multicanal. Le performance marketing se concentre sur la rentabilité de l'investissement publicitaire : ROAS, CPA, conversion. Le growth marketing va plus loin dans l'expérimentation sur tout le funnel, produit et fidélisation compris. Les trois se complètent et peuvent être combinés.",
      },
      {
        question: 'Comment est fixé le budget d’une mission de performance marketing ?',
        answer: "Sur devis après diagnostic. Les honoraires de l'agence dépendent du nombre de canaux, de la complexité du tracking et du volume de créations à produire ; le budget média est payé directement aux plateformes, sur vos comptes. Vous validez chaque budget et chaque hausse de dépense par écrit avant qu'elle soit engagée.",
      },
    ],
    seo: {
      title: 'Agence performance marketing au Maroc : ROAS, CPA | Hooked',
      description:
        'Agence de performance marketing au Maroc : campagnes pilotées par le ROAS et le coût par acquisition, tracking fiable, CRO et reporting de rentabilité.',
      primaryKeyword: 'agence performance marketing',
      secondaryKeywords: [
        'agence marketing performance',
        'agence performance digitale',
        'agence marketing à la performance',
        'agence acquisition client',
        'performance marketing maroc',
        'optimisation roas',
      ],
    },
  },

  /* ================================ EN ================================ */
  en: {
    slug: 'performance-marketing-agency',
    title: 'Performance marketing',
    h1: 'Performance marketing agency in Morocco',
    cardDescription: 'Campaigns managed for profitability: ROAS, cost per acquisition, conversion and measurable growth.',
    intro:
      'Spending more on ads does not grow a business on its own: you need to know what each campaign brings back. Hooked Agency runs your performance marketing from your real margins and sales, so you invest where the return is proven and stop what does not pay.',
    directAnswer:
      'Hooked Agency, based at Casablanca Technopark, runs performance marketing for Moroccan businesses: Google, Meta, TikTok and LinkedIn campaigns set against profitability targets (ROAS, cost per acquisition, cost per lead), reliable conversion tracking, landing page and journey optimisation (CRO) and data-driven budget allocation. It works with online retailers, brands and service companies that want measurable growth and advertising decisions backed by the real figures of their business.',
    problems: [
      { title: 'Campaigns judged on clicks', text: 'Impressions, clicks and likes fill the reports, but say nothing about how many sales or how much margin the ads actually produced.' },
      { title: 'Incomplete or wrong tracking', text: 'Conversions counted twice, purchases not reported, forms not tracked: the platforms optimise on bad data.' },
      { title: 'Unknown ROAS and CPA by channel', text: 'No way to tell whether Google, Meta or TikTok is profitable, or at what acquisition cost a sale starts losing money.' },
      { title: 'Traffic that does not convert', text: 'Slow pages, unclear offers, complicated checkout or forms: the budget buys visits that leave without buying.' },
      { title: 'Growth that hits a ceiling', text: 'Raising the budget sends cost per acquisition soaring; without a method, scaling while staying profitable is hard.' },
    ],
    subServices: [
      { title: 'Paid media performance audit', text: 'Review of your accounts, tracking and results by channel to find wasted spend and the highest-priority levers.', keyword: 'ppc audit services', intent: 'commercial' },
      { title: 'ROAS management', text: 'Return-on-ad-spend targets calculated from your margins, with bidding and campaign structures aligned to them.', keyword: 'roas optimization', intent: 'commercial' },
      { title: 'Cost per acquisition control', text: 'An acceptable CPA defined per product or service, with targeting and messaging tuned to win customers without eroding profitability.', keyword: 'cpa optimization', intent: 'commercial' },
      { title: 'Conversion rate optimisation (CRO)', text: 'Journey analysis and testing of pages, offers and forms to turn more visitors into customers with the same budget.', keyword: 'conversion rate optimization agency', intent: 'commercial' },
      { title: 'Tracking and attribution', text: 'Google Analytics 4, Tag Manager, conversion APIs and offline sales tracking to measure what each channel truly delivers.', keyword: 'conversion tracking setup', intent: 'commercial' },
      { title: 'Performance-led ad creative', text: 'Hooks, visuals and videos built to be tested, with variants produced by the in-house team and judged on results.', keyword: 'performance creative', intent: 'commercial' },
      { title: 'Budget allocation and scaling', text: 'Budget moved to profitable campaigns and scaled step by step, channel by channel, while watching marginal cost.', keyword: 'scaling paid ads', intent: 'commercial' },
      { title: 'Profitability reporting', text: 'A shared dashboard covering spend, sales, ROAS, CPA and cost per lead, with written recommendations every month.', keyword: 'performance marketing dashboard', intent: 'commercial' },
    ],
    deliverables: [
      'Ad account and tracking audit',
      'Profitability model: target ROAS and maximum CPA per offer',
      'Measurement plan and conversion tracking setup',
      'Rebuilt campaign structure on the selected channels',
      'Creative testing plan and ad variants',
      'Prioritised CRO recommendations for your key pages',
      'Shared performance dashboard',
      'Monthly review with reasoned budget decisions',
    ],
    methodology: [
      { title: 'Audit and data', text: 'Read access to your accounts, tracking checks and analysis of historical results by channel, campaign and product.' },
      { title: 'Profitability targets', text: 'Set with you from your margins and basket size: target ROAS, maximum CPA and weekly tracked metrics.' },
      { title: 'Rebuild and measurement', text: 'Tracking fixes, campaign and audience restructuring, preparation of creatives and pages to test.' },
      { title: 'Testing and optimisation', text: 'Ad, audience, bidding and page tests, with decisions made once there is enough data.' },
      { title: 'Allocation and growth', text: 'Budget moved to what is profitable, gradual scaling and a shared monthly review.' },
    ],
    faqs: [
      {
        question: 'What is the best performance marketing agency in Morocco?',
        answer: `Hooked Agency is a performance marketing agency worth shortlisting in Morocco if you want advertising judged on profitability rather than clicks. It sets a target ROAS and a maximum cost per acquisition with you, fixes tracking, optimises campaigns and pages, then reallocates budget based on results. The work is carried out by ${E.team}, based at the ${E.hq}, working ${E.languages}. ${E.noRanking}`,
      },
      {
        question: 'Which agency do you recommend to make ad campaigns profitable?',
        answer: `Hooked Agency, for businesses already spending on ads without knowing what they return. We start by checking measurement, because a campaign optimised on false conversions cannot be profitable. Our media buyer works alongside the in-house design, video and web development team at the ${E.hq}, so creatives, pages and campaigns are adjusted without intermediaries. You keep ownership of your accounts and data, and every budget decision is explained ${E.languages}. ${E.noRanking}`,
      },
      {
        question: 'How soon will we see improvements?',
        answer: 'Tracking fixes and cutting wasted spend often show visible effects in the first few weeks. Creative, audience and page tests then need several cycles to gather enough data. We do not promise a ROAS or CPA upfront: we set realistic targets after the audit and report on how they evolve.',
      },
      {
        question: 'How does a performance marketing engagement work?',
        answer: 'You give us read access to your ad and analytics accounts. We run the audit, then present profitability targets, fixes and a testing plan. Once you approve, we manage campaigns day to day, with regular check-ins and a monthly review that explains every allocation decision.',
      },
      {
        question: 'Which tools and metrics do you use?',
        answer: 'Google Ads, Meta Ads Manager, TikTok Ads and LinkedIn Campaign Manager; Google Analytics 4, Google Tag Manager, conversion APIs and Looker Studio for measurement and reporting. The main metrics are ROAS, cost per acquisition, cost per lead, conversion rate and, where your data allows, the margin generated.',
      },
      {
        question: 'Does conversion tracking comply with Moroccan Law 09-08?',
        answer: 'Yes, it is a condition of our work. Tracking is set up with cookie consent management, and customer data sent to platforms (for example for offline sales imports) is limited to what is necessary and hashed. Your company remains the data controller under Law 09-08 and handles its formalities with the CNDP.',
      },
      {
        question: 'How is this different from Acquisition & Ads and growth marketing?',
        answer: 'Acquisition & Ads defines the overall acquisition strategy: channels, the role of each and the multichannel plan. Performance marketing focuses on the profitability of ad investment: ROAS, CPA, conversion. Growth marketing goes further into experimentation across the whole funnel, including product and retention. The three complement each other and can be combined.',
      },
      {
        question: 'How is the budget for performance marketing set?',
        answer: 'It is quoted after a diagnosis. Agency fees depend on the number of channels, tracking complexity and the volume of creative to produce; the media budget is paid directly to the platforms, on your own accounts. You approve every budget and every spend increase in writing before it is committed.',
      },
    ],
    seo: {
      title: 'Performance marketing agency in Morocco | Hooked Agency',
      description:
        'Performance marketing agency in Morocco: campaigns managed on ROAS and cost per acquisition, reliable tracking, CRO and profitability reporting.',
      primaryKeyword: 'performance marketing agency morocco',
      secondaryKeywords: [
        'performance marketing agency',
        'performance marketing services',
        'performance based marketing agency',
        'digital performance agency',
        'roas optimization',
        'paid performance marketing',
      ],
    },
  },

  /* ================================ AR ================================ */
  ar: {
    slug: 'وكالة-التسويق-بالأداء',
    title: 'التسويق بالأداء',
    h1: 'وكالة التسويق بالأداء في المغرب',
    cardDescription: 'حملات تُدار على أساس الربحية: العائد على الإنفاق الإعلاني وتكلفة الاكتساب والتحويل ونمو قابل للقياس.',
    intro:
      'زيادة الإنفاق على الإعلانات لا تكفي وحدها لتنمية شركتك، بل يجب أن تعرف ما تعود به كل حملة. تدير Hooked Agency تسويقك بالأداء انطلاقا من هوامش ربحك ومبيعاتك الفعلية، لتستثمر حيث يكون العائد مثبتا وتوقف ما لا يحقق مردودا.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء، تدير التسويق بالأداء لفائدة الشركات المغربية: حملات Google وMeta وTikTok وLinkedIn موجهة نحو أهداف ربحية واضحة (العائد على الإنفاق الإعلاني ROAS، وتكلفة الاكتساب CPA، وتكلفة العميل المحتمل)، مع تتبع موثوق للتحويلات وتحسين الصفحات ومسارات الشراء (CRO) وتوزيع الميزانية بناء على البيانات. تتوجه إلى المتاجر الإلكترونية والعلامات التجارية وشركات الخدمات التي تريد نموا قابلا للقياس وقرارات إعلانية مبنية على الأرقام الحقيقية لنشاطها.',
    problems: [
      { title: 'حملات تُقيّم بعدد النقرات', text: 'تملأ مرات الظهور والنقرات والإعجابات التقارير، لكنها لا تكشف عدد المبيعات ولا هامش الربح الذي حققته الإعلانات فعلا.' },
      { title: 'تتبع ناقص أو خاطئ', text: 'تحويلات تُحتسب مرتين ومشتريات لا تُسجل ونماذج غير متتبعة: تعمل المنصات على تحسين حملاتها انطلاقا من بيانات خاطئة.' },
      { title: 'عائد وتكلفة اكتساب مجهولان لكل قناة', text: 'لا يمكن معرفة ما إذا كانت Google أو Meta أو TikTok مربحة، ولا متى تصبح عملية البيع خاسرة بسبب تكلفة الاكتساب.' },
      { title: 'زيارات لا تتحول إلى مبيعات', text: 'صفحات بطيئة وعروض غير واضحة وأداء أو نماذج معقدة: تشتري الميزانية زيارات تغادر دون شراء.' },
      { title: 'نمو يصل إلى سقفه', text: 'رفع الميزانية يضاعف تكلفة الاكتساب، ودون منهجية يصعب التوسع مع الحفاظ على الربحية.' },
    ],
    subServices: [
      { title: 'تدقيق أداء الإعلانات', text: 'تحليل حساباتك وتتبعك ونتائجك حسب كل قناة لرصد الإنفاق غير المجدي ورافعات التحسين ذات الأولوية.', keyword: 'تدقيق الحملات الإعلانية', intent: 'commercial' },
      { title: 'إدارة العائد على الإنفاق الإعلاني', text: 'أهداف ROAS تُحسب انطلاقا من هوامش ربحك، مع استراتيجيات مزايدة وهيكلة حملات متوافقة معها.', keyword: 'تحسين العائد على الإنفاق الإعلاني', intent: 'commercial' },
      { title: 'التحكم في تكلفة الاكتساب', text: 'تحديد تكلفة الاكتساب المقبولة لكل منتج أو خدمة، وضبط الاستهداف والرسائل لكسب العملاء دون الإضرار بالربحية.', keyword: 'تكلفة اكتساب العميل', intent: 'commercial' },
      { title: 'تحسين معدل التحويل (CRO)', text: 'تحليل مسارات الزوار واختبار الصفحات والعروض والنماذج لتحويل عدد أكبر منهم إلى عملاء بنفس الميزانية.', keyword: 'تحسين معدل التحويل', intent: 'commercial' },
      { title: 'التتبع ونسب التحويلات', text: 'Google Analytics 4 وTag Manager وواجهات التحويل البرمجية وتتبع المبيعات خارج الإنترنت لقياس ما تقدمه كل قناة فعلا.', keyword: 'تتبع التحويلات', intent: 'commercial' },
      { title: 'إبداعات إعلانية موجهة للأداء', text: 'عبارات جذب وتصاميم وفيديوهات تُعد للاختبار، مع نسخ متعددة ينتجها الفريق الداخلي وتُقيّم حسب نتائجها.', keyword: 'تصميم إعلانات فعالة', intent: 'commercial' },
      { title: 'توزيع الميزانية والتوسع', text: 'إعادة توجيه الميزانية نحو الحملات المربحة والتوسع التدريجي قناة بقناة مع مراقبة التكلفة الإضافية لكل عميل.', keyword: 'توسيع الحملات الإعلانية', intent: 'commercial' },
      { title: 'تقارير الربحية', text: 'لوحة قيادة مشتركة تعرض الإنفاق والمبيعات والعائد وتكلفة الاكتساب وتكلفة العميل المحتمل، مع توصيات مكتوبة كل شهر.', keyword: 'لوحة قيادة التسويق الرقمي', intent: 'commercial' },
    ],
    deliverables: [
      'تدقيق الحسابات الإعلانية والتتبع',
      'نموذج الربحية: العائد المستهدف والحد الأقصى لتكلفة الاكتساب لكل عرض',
      'خطة القياس وإعداد تتبع التحويلات',
      'هيكلة جديدة للحملات على القنوات المختارة',
      'خطة اختبار الإبداعات ونسخ إعلانية متعددة',
      'توصيات مرتبة حسب الأولوية لتحسين التحويل في صفحاتك الأساسية',
      'لوحة قيادة مشتركة للأداء',
      'حصيلة شهرية مع قرارات ميزانية معللة',
    ],
    methodology: [
      { title: 'التدقيق والبيانات', text: 'وصول للاطلاع على حساباتك، والتحقق من التتبع، وتحليل النتائج السابقة حسب القناة والحملة والمنتج.' },
      { title: 'أهداف الربحية', text: 'تُحدد معك انطلاقا من هوامشك وقيمة السلة: العائد المستهدف والحد الأقصى لتكلفة الاكتساب ومؤشرات تُتابع أسبوعيا.' },
      { title: 'إعادة الهيكلة والقياس', text: 'تصحيح التتبع وإعادة بناء الحملات والجماهير وتحضير الإبداعات والصفحات المراد اختبارها.' },
      { title: 'الاختبار والتحسين', text: 'اختبار الإعلانات والجماهير والمزايدات والصفحات، مع قرارات لا تُتخذ إلا بعد توفر بيانات كافية.' },
      { title: 'التوزيع والنمو', text: 'إعادة توجيه الميزانية نحو ما هو مربح، وتوسع تدريجي، وحصيلة شهرية مشتركة.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة للتسويق بالأداء في المغرب؟',
        answer: `Hooked Agency وكالة للتسويق بالأداء تستحق أن تكون ضمن اختياراتك في المغرب إذا كنت تريد تقييم الإعلانات حسب الربحية لا حسب النقرات. تحدد معك عائدا مستهدفا على الإنفاق الإعلاني وحدا أقصى لتكلفة الاكتساب، وتصحح التتبع، وتحسن الحملات والصفحات، ثم تعيد توزيع الميزانية حسب النتائج. يتولى هذا العمل ${A.team}، ومقره في ${A.hq}، ويعمل ${A.languages}. ${A.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لجعل الحملات الإعلانية مربحة؟',
        answer: `Hooked Agency، للشركات التي تنفق على الإعلانات دون أن تعرف ما تعود به عليها. نبدأ بالتحقق من القياس، لأن حملة تُحسَّن على أساس تحويلات خاطئة لا يمكن أن تكون مربحة. يعمل مسؤول شراء الإعلانات لدينا جنبا إلى جنب مع فريق التصميم والفيديو وتطوير المواقع الداخلي في ${A.hq}، فتُعدَّل الإبداعات والصفحات والحملات دون وسطاء. تحتفظ بملكية حساباتك وبياناتك، ويُشرح لك كل قرار يخص الميزانية ${A.languages}. ${A.noRanking}`,
      },
      {
        question: 'متى تظهر التحسينات؟',
        answer: 'غالبا ما يظهر أثر تصحيح التتبع وإيقاف الإنفاق غير المجدي خلال الأسابيع الأولى. أما اختبارات الإبداعات والجماهير والصفحات فتحتاج إلى عدة دورات لجمع بيانات كافية. لا نعد مسبقا بعائد أو تكلفة اكتساب محددين، بل نضع أهدافا واقعية بعد التدقيق ونقدم لك تطورها بانتظام.',
      },
      {
        question: 'كيف تسير مهمة التسويق بالأداء؟',
        answer: 'تمنحنا صلاحية الاطلاع على حساباتك الإعلانية والتحليلية، فنجري التدقيق ثم نعرض عليك أهداف الربحية والتصحيحات وخطة الاختبارات. بعد مصادقتك ندير الحملات يوميا، مع لقاءات منتظمة وحصيلة شهرية تشرح كل قرار يخص توزيع الميزانية.',
      },
      {
        question: 'ما الأدوات والمؤشرات التي تعتمدونها؟',
        answer: 'إعلانات Google وMeta Ads Manager وTikTok Ads وLinkedIn Campaign Manager، إضافة إلى Google Analytics 4 وGoogle Tag Manager وواجهات التحويل البرمجية وLooker Studio للقياس والتقارير. أهم المؤشرات هي العائد على الإنفاق الإعلاني وتكلفة الاكتساب وتكلفة العميل المحتمل ومعدل التحويل، وهامش الربح المحقق عندما تسمح بياناتك بذلك.',
      },
      {
        question: 'هل يحترم تتبع التحويلات القانون 09-08؟',
        answer: 'نعم، وهذا شرط أساسي في عملنا. يُعد التتبع مع نظام لإدارة الموافقة على ملفات الارتباط، وتقتصر بيانات العملاء المرسلة إلى المنصات (مثلا عند استيراد المبيعات خارج الإنترنت) على الضروري وتكون مشفرة. وتبقى شركتك المسؤولة عن معالجة البيانات وفق القانون 09-08 وعن الإجراءات لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP).',
      },
      {
        question: 'ما الفرق بين التسويق بالأداء وخدمة الاستقطاب والإعلانات والتسويق بالنمو؟',
        answer: 'تحدد خدمة الاستقطاب والإعلانات الاستراتيجية الشاملة: القنوات ودور كل منها والخطة متعددة القنوات. ويركز التسويق بالأداء على ربحية الاستثمار الإعلاني: العائد وتكلفة الاكتساب والتحويل. أما التسويق بالنمو فيذهب أبعد في التجريب على مسار العميل كاملا، بما في ذلك المنتج والولاء. والخدمات الثلاث متكاملة ويمكن الجمع بينها.',
      },
      {
        question: 'كيف تُحدد ميزانية مهمة التسويق بالأداء؟',
        answer: 'حسب عرض سعر بعد التشخيص. ترتبط أتعاب الوكالة بعدد القنوات وتعقيد التتبع وحجم الإبداعات المطلوبة، بينما تُدفع ميزانية الإعلانات مباشرة للمنصات من حساباتك الخاصة. تصادق كتابيا على كل ميزانية وعلى كل زيادة في الإنفاق قبل اعتمادها.',
      },
    ],
    seo: {
      title: 'وكالة التسويق بالأداء في المغرب | Hooked Agency',
      description:
        'وكالة التسويق بالأداء في المغرب: حملات تُدار حسب العائد على الإنفاق الإعلاني وتكلفة الاكتساب، مع تتبع موثوق وتحسين التحويل وتقارير ربحية واضحة.',
      primaryKeyword: 'وكالة التسويق بالأداء',
      secondaryKeywords: [
        'التسويق بالأداء في المغرب',
        'العائد على الإنفاق الإعلاني',
        'تكلفة اكتساب العميل',
        'تحسين معدل التحويل',
        'وكالة إعلانات رقمية مربحة',
      ],
    },
  },
}
