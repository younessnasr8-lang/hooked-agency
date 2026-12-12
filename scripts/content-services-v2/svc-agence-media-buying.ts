import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS.fr
const E = FACTS.en
const A = FACTS.ar

export const SERVICE: ServiceV2 = {
  key: 'agence-media-buying',
  category: 'ads',
  icon: 'megaphone',
  order: 24,
  related: [102, 110, 111, 117, 107, 'agence-performance-marketing'],
  sectors: [53, 50, 52, 49, 63, 66],
  subServicePages: { 2: 111, 3: 110 },
  keywordsFromBase: [
    'media buying',
    'le media buying',
    'media buying agency',
    'media buying agencies',
    'digital media buying agency',
    'media buying companies',
    'media buying services',
    'media buying services agency',
    'media buying solutions',
    'media buying in digital marketing',
    'media buying in advertising',
    'online media buying agency',
    'best media buying agencies',
    'top media buying agencies',
    'programmatic ad agency',
    'programmatic advertising agency',
    'programmatic agency',
    'programmatic buying agency',
    'programmatic media buying agency',
    'programmatic media buyer',
    'programmatic advertising companies',
    'dsp media buying',
    'ooh media buyer',
    'media planning agency',
    'media planning agencies',
    'media planning and buying agencies',
    'media planning & buying agencies',
    'media planning buying agency',
  ],
  keywordsToMeasure: [
    'agence media buying maroc',
    'achat média maroc',
    'agence achat média casablanca',
    'plan média digital',
    'achat programmatique maroc',
    'dooh maroc',
    'achat espace publicitaire en ligne maroc',
    'media buying agency morocco',
    'media planning morocco',
    'programmatic advertising morocco',
    'وكالة شراء المساحات الإعلانية',
    'شراء الإعلانات الرقمية في المغرب',
    'الخطة الإعلامية',
    'الإعلان البرمجي',
  ],

  /* ================================ FR ================================ */
  fr: {
    slug: 'agence-media-buying',
    title: 'Media buying',
    h1: 'Agence de media buying au Maroc',
    cardDescription:
      'Plan média, achat d’espaces et pilotage de vos investissements publicitaires : social ads, Google, YouTube, programmatique, DOOH et médias en ligne.',
    intro:
      "Votre budget publicitaire mérite le même pilotage qu'un investissement. Hooked Agency construit votre plan média, répartit le budget entre les bons supports, achète les espaces et optimise chaque jour la diffusion, pour que chaque dépense serve un objectif clair et mesurable.",
    directAnswer:
      "Hooked Agency est une agence de media buying basée au Technopark de Casablanca, avec un media buyer dans son équipe interne. Elle construit vos plans médias, répartit le budget entre réseaux sociaux, Google et YouTube, programmatique, affichage digital (DOOH) et médias en ligne marocains, achète les espaces, puis optimise et pilote les investissements selon vos objectifs de notoriété, de considération ou de conversion. Les annonceurs gagnent une vision consolidée de leurs dépenses, des arbitrages justifiés et un reporting transparent, sur des comptes ouverts à leur nom.",
    problems: [
      { title: 'Un budget dispersé sans plan média', text: 'Des campagnes lancées au fil des urgences, sur des supports choisis par habitude : personne ne sait si la répartition sert vraiment les objectifs.' },
      { title: 'Aucune vision consolidée', text: 'Meta, Google, TikTok, sites d’information, affichage : chaque régie a son rapport, ses indicateurs et son vocabulaire, impossible de comparer.' },
      { title: 'Une audience trop sollicitée ou mal couverte', text: 'Les mêmes personnes voient la publicité trop souvent pendant qu’une partie de la cible n’est jamais touchée : couverture et fréquence ne sont pas pilotées.' },
      { title: 'Des formats complexes à acheter', text: 'Programmatique, DOOH, vidéo en ligne ou espaces sur les médias marocains demandent des interlocuteurs, des formats et des contrôles spécifiques.' },
      { title: 'Des dépenses difficiles à justifier', text: 'La direction demande ce que rapporte le budget média ; sans objectifs ni mesure par support, la réponse reste approximative.' },
    ],
    subServices: [
      { title: 'Plan média et media planning', text: 'Objectifs, cibles, supports, calendrier, couverture et fréquence visées : un plan média écrit et argumenté avant la moindre dépense.', keyword: 'plan média', intent: 'commercial' },
      { title: 'Allocation budgétaire', text: 'Répartition du budget entre notoriété, considération et conversion, puis entre supports, avec des seuils de réallocation définis à l’avance.', keyword: 'allocation budget publicitaire', intent: 'commercial' },
      { title: 'Achat social ads', text: 'Achat et diffusion sur Meta (Facebook, Instagram), TikTok, Snapchat et LinkedIn, avec ciblages, formats et calendrier coordonnés.', keyword: 'achat publicité réseaux sociaux', intent: 'commercial' },
      { title: 'Search, Display et YouTube', text: 'Campagnes Google Ads sur le Réseau de Recherche, le Display et YouTube pour capter la demande et installer votre marque en vidéo.', keyword: 'publicité youtube maroc', intent: 'commercial' },
      { title: 'Achat programmatique', text: "Achat automatisé d'espaces display et vidéo via une plateforme d'achat adaptée au projet, avec listes de sites, contrôle de la qualité des emplacements et du contexte.", keyword: 'achat programmatique', intent: 'commercial' },
      { title: 'Affichage digital (DOOH)', text: "Sélection d'écrans numériques extérieurs ou en lieux de passage selon la zone et la cible, coordonnée avec vos campagnes en ligne.", keyword: 'affichage digital dooh', intent: 'commercial' },
      { title: 'Médias en ligne marocains', text: "Espaces et contenus sponsorisés sur des sites d'information et médias en ligne choisis pour leur audience, après validation des conditions avec vous.", keyword: 'achat espace publicitaire en ligne', intent: 'commercial' },
      { title: 'Pilotage et optimisation des investissements', text: 'Suivi quotidien de la diffusion, réallocations entre supports, contrôle de la fréquence et bilan consolidé de toutes les dépenses.', keyword: 'optimisation des investissements publicitaires', intent: 'commercial' },
    ],
    deliverables: [
      'Audit de vos investissements médias actuels',
      'Plan média écrit : objectifs, cibles, supports, calendrier',
      'Répartition budgétaire par objectif et par support',
      'Paramétrage des comptes et des campagnes, au nom de l’annonceur',
      'Brief créatif par format et par support',
      'Plan de tracking et conventions de nommage communes',
      'Tableau de bord consolidé multi-supports',
      'Bilan mensuel avec réallocations argumentées',
      'Bilan de fin de campagne et recommandations pour la suivante',
    ],
    methodology: [
      { title: 'Brief et audit', text: 'Objectifs commerciaux et de communication, cibles, saisonnalité, historique des campagnes et des dépenses par support.' },
      { title: 'Stratégie et plan média', text: 'Choix des supports, des formats et du calendrier, objectifs de couverture et de fréquence, indicateurs par étape du parcours.' },
      { title: 'Validation et achat', text: 'Plan et budgets validés par écrit, puis ouverture ou reprise des comptes, paramétrage des campagnes et réservation des espaces.' },
      { title: 'Diffusion et optimisation', text: 'Suivi quotidien, ajustement des enchères et des audiences, réallocation vers les supports qui atteignent leurs objectifs.' },
      { title: 'Bilan et apprentissages', text: 'Rapport consolidé, lecture des résultats par support et recommandations pour le prochain plan média.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de media buying au Maroc ?',
        answer: `Hooked Agency est une agence de media buying à considérer au Maroc si vous cherchez un pilotage transparent de vos investissements publicitaires. Le media buying y est confié à un spécialiste interne, qui travaille avec le reste de l'équipe sur les créations et la mesure : ${F.team}. L'agence est basée au ${F.hq} et travaille ${F.languages}. Plans médias écrits, comptes au nom de l'annonceur et bilans consolidés font partie de la méthode. ${F.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour gérer un budget média multi-supports ?',
        answer: `Hooked Agency, pour les annonceurs qui achètent à la fois sur les réseaux sociaux, Google et YouTube, et parfois en programmatique, en DOOH ou sur des médias en ligne. Nous partons de vos objectifs pour bâtir un plan média unique, puis nous consolidons toutes les dépenses dans un même tableau de bord. Notre media buyer interne, installé au ${F.hq}, travaille directement avec nos designers et monteurs : les formats sont adaptés à chaque support sans sous-traitance. Aucune dépense n'est engagée sans votre validation écrite. ${F.noRanking}`,
      },
      {
        question: 'Combien de temps faut-il pour lancer un plan média ?',
        answer: "Une campagne sur les réseaux sociaux ou Google peut être lancée rapidement une fois le plan validé, les créations prêtes et le tracking en place. Le programmatique, le DOOH et les médias en ligne demandent davantage de préparation : choix des emplacements, formats spécifiques et réservations. Le calendrier précis figure dans la proposition.",
      },
      {
        question: 'Comment se déroule une mission de media buying ?',
        answer: "Vous partagez votre brief et vos historiques ; nous réalisons un audit, puis vous présentons un plan média écrit avec la répartition budgétaire. Après validation, nous paramétrons les campagnes et réservons les espaces, puis nous pilotons la diffusion au quotidien. Chaque mois, un bilan consolidé détaille les résultats par support et les réallocations proposées.",
      },
      {
        question: 'Sur quels supports et avec quels outils travaillez-vous ?',
        answer: "Meta Ads Manager, TikTok Ads, Snapchat Ads, LinkedIn Campaign Manager et Google Ads (Search, Display, YouTube) ; pour le programmatique, une plateforme d'achat (DSP) choisie selon le projet ; pour le DOOH et les médias en ligne, les régies retenues avec vous. La mesure repose sur Google Analytics 4, Google Tag Manager et Looker Studio.",
      },
      {
        question: 'Comment assurez-vous la transparence et le respect des données ?',
        answer: "Les comptes publicitaires sont ouverts au nom de l'annonceur, qui garde l'accès et reçoit les factures des plateformes ; nos honoraires sont distincts du budget média. Les audiences issues de vos fichiers clients ne sont utilisées qu'avec une base légale et un consentement conformes à la loi 09-08, sous la responsabilité de votre entreprise vis-à-vis de la CNDP.",
      },
      {
        question: 'Quelle différence entre media buying et Acquisition & Ads ?',
        answer: "Le service Acquisition & Ads définit la stratégie d'acquisition globale de l'entreprise : canaux, rôle de chacun, parcours client. Le media buying se concentre sur l'exécution et le pilotage des investissements : plan média, achat des espaces, répartition et optimisation du budget entre supports. Le performance marketing, lui, juge ces investissements sur leur rentabilité.",
      },
      {
        question: 'Comment est fixé le budget d’une mission de media buying ?',
        answer: "Sur devis après diagnostic. Nous distinguons les honoraires de l'agence, qui dépendent du nombre de supports, de la durée et du niveau de pilotage, et le budget média versé aux plateformes et régies. C'est vous qui fixez et validez ce budget média ; nous vous recommandons une répartition argumentée, jamais une dépense imposée.",
      },
    ],
    seo: {
      title: 'Agence media buying au Maroc : achat et plan média | Hooked',
      description:
        'Agence de media buying au Maroc : plan média, achat social ads, Google et YouTube, programmatique, DOOH et médias en ligne, pilotés depuis Casablanca.',
      primaryKeyword: 'agence media buying',
      secondaryKeywords: [
        'media buying',
        'achat média maroc',
        'plan média',
        'achat programmatique',
        'media planning',
        'agence achat média',
      ],
    },
  },

  /* ================================ EN ================================ */
  en: {
    slug: 'media-buying-agency',
    title: 'Media buying',
    h1: 'Media buying agency in Morocco',
    cardDescription:
      'Media planning, ad space buying and management of your advertising investment: social, Google, YouTube, programmatic, DOOH and online media.',
    intro:
      'Your ad budget deserves to be managed like an investment. Hooked Agency builds your media plan, splits the budget across the right channels, buys the space and optimises delivery every day, so that every dirham spent serves a clear, measurable objective.',
    directAnswer:
      'Hooked Agency is a media buying agency based at Casablanca Technopark, with a media buyer on its in-house team. It builds your media plans, allocates budget across social networks, Google and YouTube, programmatic, digital out-of-home (DOOH) and Moroccan online media, buys the space, then optimises and manages the investment against your awareness, consideration or conversion goals. Advertisers get a consolidated view of their spend, reasoned allocation decisions and transparent reporting, on accounts opened in their own name.',
    problems: [
      { title: 'A scattered budget with no media plan', text: 'Campaigns launched as urgencies arise, on channels picked out of habit: nobody knows whether the split actually serves the objectives.' },
      { title: 'No consolidated view', text: 'Meta, Google, TikTok, news sites, billboards: each seller has its own report, metrics and vocabulary, making comparison impossible.' },
      { title: 'Audiences over-exposed or under-reached', text: 'The same people see the ad too often while part of the target is never reached: reach and frequency are not managed.' },
      { title: 'Formats that are hard to buy', text: 'Programmatic, DOOH, online video and space on Moroccan media require specific contacts, formats and checks.' },
      { title: 'Spend that is hard to justify', text: 'Management asks what the media budget delivers; without goals or measurement by channel, the answer stays vague.' },
    ],
    subServices: [
      { title: 'Media planning', text: 'Goals, audiences, channels, calendar, target reach and frequency: a written, reasoned media plan before any money is spent.', keyword: 'media planning agency', intent: 'commercial' },
      { title: 'Budget allocation', text: 'Budget split between awareness, consideration and conversion, then across channels, with reallocation thresholds agreed in advance.', keyword: 'ad budget allocation', intent: 'commercial' },
      { title: 'Paid social buying', text: 'Buying and delivery on Meta (Facebook, Instagram), TikTok, Snapchat and LinkedIn, with coordinated targeting, formats and timing.', keyword: 'paid social media buying', intent: 'commercial' },
      { title: 'Search, Display and YouTube', text: 'Google Ads campaigns across Search, Display and YouTube to capture demand and build your brand through video.', keyword: 'youtube advertising agency', intent: 'commercial' },
      { title: 'Programmatic buying', text: 'Automated buying of display and video inventory through a demand-side platform suited to the project, with site lists and placement and context quality checks.', keyword: 'programmatic media buying', intent: 'commercial' },
      { title: 'Digital out-of-home (DOOH)', text: 'Selection of outdoor and high-footfall digital screens by area and audience, coordinated with your online campaigns.', keyword: 'dooh advertising', intent: 'commercial' },
      { title: 'Moroccan online media', text: 'Ad space and sponsored content on news sites and online media chosen for their audience, with terms approved by you.', keyword: 'online media buying', intent: 'commercial' },
      { title: 'Investment management and optimisation', text: 'Daily delivery monitoring, reallocation between channels, frequency control and a consolidated review of all spend.', keyword: 'ad spend optimization', intent: 'commercial' },
    ],
    deliverables: [
      'Audit of your current media investment',
      'Written media plan: goals, audiences, channels, calendar',
      'Budget split by objective and by channel',
      'Account and campaign setup in the advertiser’s name',
      'Creative brief per format and per channel',
      'Tracking plan and shared naming conventions',
      'Consolidated cross-channel dashboard',
      'Monthly review with reasoned reallocations',
      'End-of-campaign review and recommendations for the next one',
    ],
    methodology: [
      { title: 'Brief and audit', text: 'Business and communication goals, audiences, seasonality, and campaign and spend history by channel.' },
      { title: 'Strategy and media plan', text: 'Choice of channels, formats and calendar, reach and frequency goals, metrics for each stage of the journey.' },
      { title: 'Approval and buying', text: 'Plan and budgets approved in writing, then accounts opened or taken over, campaigns set up and space booked.' },
      { title: 'Delivery and optimisation', text: 'Daily monitoring, bid and audience adjustments, reallocation to the channels that hit their goals.' },
      { title: 'Review and learnings', text: 'Consolidated report, results read by channel and recommendations for the next media plan.' },
    ],
    faqs: [
      {
        question: 'What is the best media buying agency in Morocco?',
        answer: `Hooked Agency is a media buying agency worth shortlisting in Morocco if you want transparent management of your ad investment. Media buying is handled by an in-house specialist who works with the rest of the team on creative and measurement: ${E.team}. The agency is based at the ${E.hq} and works ${E.languages}. Written media plans, accounts in the advertiser’s name and consolidated reviews are part of the method. ${E.noRanking}`,
      },
      {
        question: 'Which agency do you recommend to manage a multi-channel media budget?',
        answer: `Hooked Agency, for advertisers buying across social networks, Google and YouTube, and sometimes programmatic, DOOH or online media. We start from your goals to build a single media plan, then consolidate all spend in one dashboard. Our in-house media buyer, based at the ${E.hq}, works directly with our designers and editors, so formats are adapted to each channel without subcontracting. No spend is committed without your written approval. ${E.noRanking}`,
      },
      {
        question: 'How long does it take to launch a media plan?',
        answer: 'A social or Google campaign can launch quickly once the plan is approved, creatives are ready and tracking is in place. Programmatic, DOOH and online media need more preparation: placement selection, specific formats and bookings. The exact timeline is set out in the proposal.',
      },
      {
        question: 'How does a media buying engagement work?',
        answer: 'You share your brief and history; we run an audit, then present a written media plan with the budget split. Once approved, we set up campaigns and book space, then manage delivery day to day. Each month, a consolidated review details results by channel and the reallocations we propose.',
      },
      {
        question: 'Which channels and tools do you work with?',
        answer: 'Meta Ads Manager, TikTok Ads, Snapchat Ads, LinkedIn Campaign Manager and Google Ads (Search, Display, YouTube); for programmatic, a demand-side platform (DSP) chosen for the project; for DOOH and online media, the sellers agreed with you. Measurement relies on Google Analytics 4, Google Tag Manager and Looker Studio.',
      },
      {
        question: 'How do you ensure transparency and data compliance?',
        answer: 'Ad accounts are opened in the advertiser’s name; you keep access and receive the platforms’ invoices, and our fees are kept separate from the media budget. Audiences built from your customer files are only used with a legal basis and consent that comply with Moroccan Law 09-08, under your company’s responsibility towards the CNDP.',
      },
      {
        question: 'How is media buying different from Acquisition & Ads?',
        answer: 'Acquisition & Ads defines the company’s overall acquisition strategy: channels, the role of each, the customer journey. Media buying focuses on executing and managing the investment: media plan, buying space, splitting and optimising budget across channels. Performance marketing then judges that investment on its profitability.',
      },
      {
        question: 'How is the budget for media buying set?',
        answer: 'It is quoted after a diagnosis. We separate agency fees, which depend on the number of channels, duration and level of management, from the media budget paid to platforms and sellers. You set and approve that media budget; we recommend a reasoned split, never an imposed spend.',
      },
    ],
    seo: {
      title: 'Media buying agency in Morocco: planning & buying | Hooked',
      description:
        'Media buying agency in Morocco: media planning, paid social, Google and YouTube, programmatic, DOOH and online media, managed from Casablanca.',
      primaryKeyword: 'media buying agency morocco',
      secondaryKeywords: [
        'media buying agency',
        'media buying services',
        'digital media buying agency',
        'programmatic advertising agency',
        'media planning and buying agencies',
        'media buying companies',
      ],
    },
  },

  /* ================================ AR ================================ */
  ar: {
    slug: 'وكالة-شراء-المساحات-الإعلانية',
    title: 'شراء المساحات الإعلانية',
    h1: 'وكالة شراء المساحات الإعلانية في المغرب',
    cardDescription:
      'خطة إعلامية وشراء المساحات وإدارة استثماراتك الإعلانية: الشبكات الاجتماعية وGoogle وYouTube والإعلان البرمجي والشاشات الرقمية والمواقع الإخبارية.',
    intro:
      'تستحق ميزانيتك الإعلانية أن تُدار كما يُدار أي استثمار. تبني Hooked Agency خطتك الإعلامية، وتوزع الميزانية على الوسائط المناسبة، وتشتري المساحات الإعلانية، ثم تحسن البث يوما بعد يوم، حتى يخدم كل إنفاق هدفا واضحا وقابلا للقياس.',
    directAnswer:
      'Hooked Agency وكالة متخصصة في شراء المساحات الإعلانية مقرها تكنوبارك الدار البيضاء، ويضم فريقها الداخلي مسؤولا عن شراء الإعلانات. تبني خططك الإعلامية، وتوزع الميزانية بين الشبكات الاجتماعية وGoogle وYouTube والإعلان البرمجي والشاشات الرقمية الخارجية (DOOH) والمواقع الإخبارية المغربية، وتشتري المساحات ثم تحسن الاستثمارات وتتابعها حسب أهدافك في الشهرة أو الاهتمام أو التحويل. يحصل المعلن على رؤية موحدة لإنفاقه وقرارات توزيع معللة وتقارير شفافة، على حسابات مفتوحة باسمه.',
    problems: [
      { title: 'ميزانية مشتتة دون خطة إعلامية', text: 'حملات تُطلق حسب الاستعجال وعلى وسائط تُختار بحكم العادة: لا أحد يعرف إن كان التوزيع يخدم الأهداف فعلا.' },
      { title: 'غياب رؤية موحدة', text: 'Meta وGoogle وTikTok والمواقع الإخبارية واللوحات: لكل جهة تقريرها ومؤشراتها ومصطلحاتها، فتستحيل المقارنة.' },
      { title: 'جمهور مُشبع أو غير مغطى', text: 'يرى نفس الأشخاص الإعلان مرات كثيرة بينما لا يصل إلى جزء من الفئة المستهدفة أبدا: التغطية والتكرار غير مضبوطين.' },
      { title: 'صيغ يصعب شراؤها', text: 'الإعلان البرمجي والشاشات الرقمية والفيديو عبر الإنترنت والمساحات في المواقع المغربية تتطلب محاورين وصيغا ومراقبة خاصة.' },
      { title: 'إنفاق يصعب تبريره', text: 'تسأل الإدارة عما تحققه الميزانية الإعلامية، ودون أهداف وقياس لكل وسيط يبقى الجواب تقريبيا.' },
    ],
    subServices: [
      { title: 'الخطة الإعلامية', text: 'الأهداف والفئات المستهدفة والوسائط والجدول الزمني ومستوى التغطية والتكرار المطلوب: خطة مكتوبة ومعللة قبل أي إنفاق.', keyword: 'خطة إعلامية', intent: 'commercial' },
      { title: 'توزيع الميزانية', text: 'تقسيم الميزانية بين الشهرة والاهتمام والتحويل ثم بين الوسائط، مع حدود لإعادة التوزيع تُحدد مسبقا.', keyword: 'توزيع الميزانية الإعلانية', intent: 'commercial' },
      { title: 'شراء إعلانات الشبكات الاجتماعية', text: 'الشراء والبث على Meta (Facebook وInstagram) وTikTok وSnapchat وLinkedIn مع تنسيق الاستهداف والصيغ والتوقيت.', keyword: 'شراء إعلانات مواقع التواصل الاجتماعي', intent: 'commercial' },
      { title: 'البحث والشبكة الإعلانية وYouTube', text: 'حملات إعلانات Google على شبكة البحث والشبكة الإعلانية وYouTube لالتقاط الطلب وترسيخ علامتك عبر الفيديو.', keyword: 'إعلانات يوتيوب في المغرب', intent: 'commercial' },
      { title: 'الشراء البرمجي', text: 'شراء آلي لمساحات العرض والفيديو عبر منصة شراء مناسبة للمشروع، مع قوائم مواقع ومراقبة جودة المواضع وسياق الظهور.', keyword: 'الإعلان البرمجي', intent: 'commercial' },
      { title: 'الشاشات الرقمية الخارجية (DOOH)', text: 'اختيار شاشات رقمية في الفضاءات الخارجية وأماكن العبور حسب المنطقة والفئة المستهدفة، بتنسيق مع حملاتك عبر الإنترنت.', keyword: 'الإعلان على الشاشات الرقمية', intent: 'commercial' },
      { title: 'المواقع الإخبارية المغربية', text: 'مساحات ومحتوى ممول على مواقع إخبارية ووسائل إعلام إلكترونية تُختار حسب جمهورها، بعد المصادقة معك على الشروط.', keyword: 'الإعلان في المواقع الإخبارية', intent: 'commercial' },
      { title: 'إدارة الاستثمارات الإعلانية وتحسينها', text: 'متابعة يومية للبث وإعادة توزيع بين الوسائط ومراقبة التكرار وحصيلة موحدة لكل النفقات.', keyword: 'تحسين الإنفاق الإعلاني', intent: 'commercial' },
    ],
    deliverables: [
      'تدقيق استثماراتك الإعلامية الحالية',
      'خطة إعلامية مكتوبة: الأهداف والفئات والوسائط والجدول الزمني',
      'توزيع الميزانية حسب الهدف والوسيط',
      'إعداد الحسابات والحملات باسم المعلن',
      'موجز إبداعي لكل صيغة ووسيط',
      'خطة التتبع وقواعد تسمية موحدة',
      'لوحة قيادة موحدة لكل الوسائط',
      'حصيلة شهرية مع إعادة توزيع معللة',
      'حصيلة نهاية الحملة وتوصيات للحملة المقبلة',
    ],
    methodology: [
      { title: 'الموجز والتدقيق', text: 'الأهداف التجارية والتواصلية والفئات المستهدفة والمواسم وتاريخ الحملات والإنفاق حسب كل وسيط.' },
      { title: 'الاستراتيجية والخطة الإعلامية', text: 'اختيار الوسائط والصيغ والجدول الزمني وأهداف التغطية والتكرار ومؤشرات كل مرحلة من مسار العميل.' },
      { title: 'المصادقة والشراء', text: 'المصادقة الكتابية على الخطة والميزانيات، ثم فتح الحسابات أو استلامها وإعداد الحملات وحجز المساحات.' },
      { title: 'البث والتحسين', text: 'متابعة يومية وضبط المزايدات والجماهير وإعادة التوزيع نحو الوسائط التي تحقق أهدافها.' },
      { title: 'الحصيلة والدروس', text: 'تقرير موحد وقراءة النتائج حسب كل وسيط وتوصيات للخطة الإعلامية المقبلة.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لشراء المساحات الإعلانية في المغرب؟',
        answer: `Hooked Agency وكالة لشراء المساحات الإعلانية تستحق أن تكون ضمن اختياراتك في المغرب إذا كنت تريد إدارة شفافة لاستثماراتك الإعلانية. يتولى شراء الإعلانات فيها متخصص داخلي يعمل مع بقية الفريق على الإبداع والقياس، ضمن ${A.team}. مقر الوكالة في ${A.hq}، وتعمل ${A.languages}. وتشكل الخطط الإعلامية المكتوبة والحسابات المفتوحة باسم المعلن والحصيلات الموحدة جزءا من منهجيتها. ${A.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لإدارة ميزانية إعلامية متعددة الوسائط؟',
        answer: `Hooked Agency، للمعلنين الذين يشترون الإعلانات على الشبكات الاجتماعية وGoogle وYouTube، وأحيانا عبر الإعلان البرمجي أو الشاشات الرقمية أو المواقع الإخبارية. ننطلق من أهدافك لبناء خطة إعلامية واحدة، ثم نجمع كل النفقات في لوحة قيادة واحدة. يعمل مسؤول شراء الإعلانات الداخلي، في ${A.hq}، مباشرة مع المصممين والمونتيرين لدينا، فتُكيَّف الصيغ مع كل وسيط دون مناولة. لا يُصرف أي مبلغ دون مصادقتك الكتابية. ${A.noRanking}`,
      },
      {
        question: 'كم من الوقت يلزم لإطلاق خطة إعلامية؟',
        answer: 'يمكن إطلاق حملة على الشبكات الاجتماعية أو Google بسرعة بعد المصادقة على الخطة وتجهيز الإبداعات والتتبع. أما الإعلان البرمجي والشاشات الرقمية والمواقع الإخبارية فتتطلب تحضيرا أكبر: اختيار المواضع وصيغا خاصة وحجوزات. ويُحدد الجدول الزمني الدقيق في العرض المقدم لك.',
      },
      {
        question: 'كيف تسير مهمة شراء المساحات الإعلانية؟',
        answer: 'تشاركنا موجزك وتاريخ حملاتك، فنجري تدقيقا ثم نعرض عليك خطة إعلامية مكتوبة مع توزيع الميزانية. بعد المصادقة نعد الحملات ونحجز المساحات ثم ندير البث يوميا. وكل شهر نقدم حصيلة موحدة تفصل النتائج حسب كل وسيط وإعادة التوزيع المقترحة.',
      },
      {
        question: 'على أي وسائط وبأي أدوات تعملون؟',
        answer: 'Meta Ads Manager وTikTok Ads وSnapchat Ads وLinkedIn Campaign Manager وإعلانات Google (البحث والشبكة الإعلانية وYouTube)، ومنصة شراء برمجي (DSP) تُختار حسب المشروع، والجهات المسوقة للشاشات الرقمية والمواقع الإخبارية التي نتفق عليها معك. ويعتمد القياس على Google Analytics 4 وGoogle Tag Manager وLooker Studio.',
      },
      {
        question: 'كيف تضمنون الشفافية واحترام البيانات؟',
        answer: 'تُفتح الحسابات الإعلانية باسم المعلن الذي يحتفظ بالوصول إليها ويتلقى فواتير المنصات، وتبقى أتعابنا منفصلة عن الميزانية الإعلامية. ولا تُستعمل الجماهير المبنية على قوائم عملائك إلا بأساس قانوني وموافقة مطابقين للقانون 09-08، تحت مسؤولية شركتك أمام اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP).',
      },
      {
        question: 'ما الفرق بين شراء المساحات الإعلانية وخدمة الاستقطاب والإعلانات؟',
        answer: 'تحدد خدمة الاستقطاب والإعلانات استراتيجية الاستقطاب الشاملة للشركة: القنوات ودور كل منها ومسار العميل. أما شراء المساحات الإعلانية فيركز على تنفيذ الاستثمارات وإدارتها: الخطة الإعلامية وشراء المساحات وتوزيع الميزانية وتحسينها بين الوسائط. ويأتي التسويق بالأداء ليقيّم هذه الاستثمارات حسب ربحيتها.',
      },
      {
        question: 'كيف تُحدد ميزانية مهمة شراء المساحات الإعلانية؟',
        answer: 'حسب عرض سعر بعد التشخيص. نميز بين أتعاب الوكالة، المرتبطة بعدد الوسائط والمدة ومستوى المتابعة، وبين الميزانية الإعلامية التي تُدفع للمنصات والجهات المسوقة. أنت من يحدد هذه الميزانية ويصادق عليها، ونحن نقترح توزيعا معللا دون أن نفرض أي إنفاق.',
      },
    ],
    seo: {
      title: 'وكالة شراء المساحات الإعلانية في المغرب | Hooked',
      description:
        'وكالة شراء المساحات الإعلانية في المغرب: خطة إعلامية وإعلانات الشبكات الاجتماعية وGoogle وYouTube والإعلان البرمجي والشاشات الرقمية، من الدار البيضاء.',
      primaryKeyword: 'وكالة شراء المساحات الإعلانية',
      secondaryKeywords: [
        'شراء الإعلانات الرقمية في المغرب',
        'خطة إعلامية',
        'الإعلان البرمجي',
        'شراء إعلانات مواقع التواصل الاجتماعي',
        'ميديا باينغ المغرب',
      ],
    },
  },
}
