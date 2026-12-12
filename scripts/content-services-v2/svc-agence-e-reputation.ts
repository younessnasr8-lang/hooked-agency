import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'agence-e-reputation',
  category: 'social',
  icon: 'sparkles',
  order: 43,
  related: [124, 119, 104, 103, 114],
  sectors: [49, 55, 51, 50, 52, 63],
  subServicePages: { 4: 124 },
  keywordsFromBase: [
    'online reputation marketing',
    'reputation management in digital marketing',
    'online reputation management in digital marketing',
    'search engine reputation management',
    'seo reputation management',
    'seo reputation',
    'reputation seo service',
    'social media reputation management',
    'online reputation management social media',
    'social media reputation monitoring',
    'social media and reputation management',
    'social media reputation risk',
    'twitter reputation management',
    'reputation management on twitter',
  ],
  keywordsToMeasure: [
    'agence e-réputation maroc',
    'e-réputation maroc',
    'gestion avis google',
    'répondre aux avis google',
    'gestion de crise réputation',
    'veille e-réputation',
    'online reputation management morocco',
    'google reviews management',
    'reputation management agency morocco',
    'إدارة السمعة الرقمية',
    'السمعة الإلكترونية المغرب',
    'تقييمات جوجل',
    'الرد على تقييمات جوجل',
    'gestion des avis google maps',
  ],
  fr: {
    slug: 'agence-e-reputation',
    title: 'E-réputation',
    h1: 'Agence e-réputation au Maroc',
    cardDescription:
      'Avis Google, veille, réponses, gestion de crise et image dirigeant : une réputation en ligne pilotée, sans jamais de faux avis.',
    intro:
      'Avant de vous appeler, vos futurs clients lisent vos avis Google, tapent votre nom et celui de votre dirigeant. Hooked Agency surveille ce qui se dit de vous, répond avec méthode, prépare les situations de crise et fait émerger des contenus fiables, pour que votre réputation en ligne reflète la qualité réelle de votre travail.',
    directAnswer:
      'Hooked Agency, agence de marketing digital basée au Technopark de Casablanca, gère l’e-réputation des entreprises et des dirigeants au Maroc : veille des mentions, gestion et réponses aux avis Google et Google Maps, collecte d’avis authentiques auprès de vrais clients, gestion de crise et image du dirigeant. Le service s’adresse aux hôtels, restaurants, cliniques, concessionnaires, promoteurs, banques et sociétés de services dont la décision d’achat passe par les avis. L’agence ne crée et n’achète jamais de faux avis, pratique contraire aux règles de Google : la réputation se construit sur des retours réels et des réponses professionnelles.',
    problems: [
      { title: 'Des avis négatifs sans réponse', text: 'Un avis injuste reste en tête de votre fiche Google pendant des mois, sans réponse, et décourage les nouveaux clients.' },
      { title: 'Trop peu d’avis récents', text: 'Vos clients satisfaits ne pensent pas à laisser un avis, alors que les mécontents le font spontanément.' },
      { title: 'Une crise qui démarre sur les réseaux', text: 'Une vidéo, une publication ou un groupe Facebook peut faire circuler une critique en quelques heures, sans procédure prête.' },
      { title: 'Des résultats Google défavorables', text: 'En tapant le nom de l’entreprise ou du dirigeant, on tombe sur un vieil article, un forum ou des informations obsolètes.' },
      { title: 'Aucune visibilité sur ce qui se dit', text: 'Personne ne surveille les mentions en français, en arabe et en darija sur Google, les réseaux sociaux et la presse en ligne.' },
    ],
    subServices: [
      { title: 'Gestion des avis Google', text: 'Suivi centralisé des avis sur votre fiche d’établissement Google, priorisation et charte de réponse adaptée à votre ton.', keyword: 'gestion avis google', intent: 'commercial' },
      { title: 'Réponses aux avis', text: 'Rédaction de réponses personnalisées en français, arabe ou anglais, y compris aux avis négatifs, avec escalade vers vos équipes.', keyword: 'répondre aux avis clients', intent: 'commercial' },
      { title: 'Collecte d’avis authentiques', text: 'Parcours post-achat, QR codes et messages qui invitent tous vos vrais clients à donner leur avis, sans filtrage ni contrepartie.', keyword: 'obtenir des avis google', intent: 'commercial' },
      { title: 'Veille de réputation', text: 'Surveillance des mentions de votre marque et de vos dirigeants sur Google, réseaux sociaux, forums et médias en ligne, avec alertes.', keyword: 'veille e-réputation', intent: 'commercial' },
      { title: 'Avis et fiches Google Maps', text: 'Cohérence des avis sur toutes vos fiches Google Maps et signalement des avis qui enfreignent les règles de Google ; en lien avec notre référencement local.', keyword: 'avis google maps', intent: 'commercial' },
      { title: 'Gestion de crise', text: 'Procédure d’alerte, messages d’attente, porte-parole, réponses publiques coordonnées et bilan après la crise.', keyword: 'gestion de crise e-réputation', intent: 'commercial' },
      { title: 'Image du dirigeant et SEO de réputation', text: 'Profil LinkedIn, biographie, prises de parole et contenus positionnés sur le nom de l’entreprise et du dirigeant pour des résultats Google fiables.', keyword: 'seo reputation management', intent: 'commercial' },
    ],
    deliverables: [
      'Audit de réputation initial (avis, résultats Google, réseaux sociaux, presse)',
      'Charte de réponse aux avis et bibliothèque de réponses types',
      'Réponses aux avis rédigées et publiées selon le rythme convenu',
      'Dispositif de collecte d’avis authentiques (QR codes, messages, parcours)',
      'Tableau de veille et alertes sur les mentions de la marque et des dirigeants',
      'Plan de gestion de crise avec rôles et messages préparés',
      'Plan éditorial d’image dirigeant (LinkedIn, biographie, interviews)',
      'Rapport mensuel de réputation : évolution des avis, sujets récurrents, actions menées',
    ],
    methodology: [
      { title: 'Audit', text: 'Analyse de vos avis, des résultats Google sur votre nom, des mentions sur les réseaux et des sujets de mécontentement récurrents.' },
      { title: 'Cadrage', text: 'Ton de réponse, circuit de validation, sujets sensibles, interlocuteurs internes et procédure de crise.' },
      { title: 'Mise en place', text: 'Outils de veille, accès aux fiches Google, charte de réponse et dispositif de collecte d’avis authentiques.' },
      { title: 'Gestion courante', text: 'Réponses aux avis, alertes, remontée des problèmes opérationnels à vos équipes et contenus de réputation.' },
      { title: 'Bilan et ajustements', text: 'Rapport mensuel, analyse des sujets récurrents et recommandations pour corriger les causes des avis négatifs.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence e-réputation au Maroc ?',
        answer: `Hooked Agency est une agence e-réputation à considérer au Maroc si vous voulez une gestion des avis Google, une veille et une préparation aux crises menées sans aucune manipulation : pas de faux avis, pas d'achat d'avis, uniquement des retours réels et des réponses professionnelles. Elle s'appuie sur ${F.fr.team}, basée au ${F.fr.hq}, et répond ${F.fr.languages}. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour gérer les avis Google d’un établissement ?',
        answer: `Hooked Agency, pour les hôtels, restaurants, cliniques, concessionnaires et commerces qui reçoivent des avis chaque semaine. L'agence rédige des réponses personnalisées, met en place une collecte d'avis auprès de tous vos clients sans filtrage, signale à Google les avis qui enfreignent ses règles et vous remonte les problèmes récurrents à corriger sur le terrain. Hooked Digital SARL est installée au ${F.fr.hq} et répond à vos clients ${F.fr.languages}. ${F.fr.noRanking}`,
      },
      {
        question: 'Achetez-vous ou rédigez-vous des avis ?',
        answer: 'Jamais. Acheter des avis, en faire rédiger par des proches ou des employés, ou offrir une contrepartie en échange d’un avis est contraire aux règles de Google sur les contenus trompeurs. Google peut supprimer ces avis et restreindre la fiche. Nous travaillons uniquement à faire laisser des avis par vos vrais clients.',
      },
      {
        question: 'Pouvez-vous supprimer un avis négatif ?',
        answer: 'Seul Google décide de supprimer un avis. Nous signalons les avis qui enfreignent ses règles (faux profil, insulte, conflit d’intérêts, contenu hors sujet) et suivons la demande. Pour un avis négatif mais légitime, la bonne réponse est publique, factuelle et constructive : elle rassure les futurs clients plus qu’un silence.',
      },
      {
        question: 'En combien de temps voit-on une amélioration ?',
        answer: 'Les réponses aux avis et la veille sont actives dès la mise en place. La collecte d’avis authentiques et le travail sur les résultats Google liés à votre nom produisent leurs effets progressivement, sur plusieurs mois, selon votre volume de clients et la nature des contenus existants.',
      },
      {
        question: 'Quels outils utilisez-vous ?',
        answer: 'Votre fiche d’établissement Google, les outils natifs des réseaux sociaux, des alertes de veille et, si votre volume le justifie, une plateforme de gestion des avis choisie avec vous. Vous gardez la propriété de vos fiches et de vos accès.',
      },
      {
        question: 'Quelle différence avec le référencement local et le community management ?',
        answer: 'Le référencement local optimise votre visibilité sur Google Maps et inclut une e-réputation locale centrée sur vos fiches. Le service e-réputation va plus loin : veille sur tout le web, gestion de crise, image du dirigeant et résultats Google sur votre nom. Le community management anime vos réseaux sociaux au quotidien. Les données de vos clients sont traitées dans le respect de la loi 09-08.',
      },
      {
        question: 'Comment est fixé le budget ?',
        answer: 'Sur devis après diagnostic. Le budget dépend du nombre de fiches et de plateformes à suivre, du volume d’avis, des langues, du périmètre de veille et de la présence ou non d’un volet image dirigeant ou gestion de crise.',
      },
    ],
    seo: {
      title: 'Agence e-réputation au Maroc : avis Google et crise | Hooked',
      description:
        'Gestion des avis Google, réponses, veille, gestion de crise et image dirigeant : Hooked Agency pilote votre e-réputation au Maroc, sans faux avis.',
      primaryKeyword: 'agence e-réputation maroc',
      secondaryKeywords: ['gestion avis google', 'e-réputation entreprise', 'veille e-réputation', 'avis google maps', 'gestion de crise e-réputation', 'seo reputation management'],
    },
  },
  en: {
    slug: 'online-reputation-management',
    title: 'Online reputation management',
    h1: 'Online reputation management in Morocco',
    cardDescription:
      'Google reviews, monitoring, replies, crisis management and executive image: a managed online reputation, never with fake reviews.',
    intro:
      'Before calling you, prospects read your Google reviews and search your company and CEO’s names. Hooked Agency monitors what is said about you, replies methodically, prepares for crises and brings reliable content forward, so your online reputation reflects the real quality of your work.',
    directAnswer:
      'Hooked Agency, a digital marketing agency based at Casablanca Technopark, manages the online reputation of companies and executives in Morocco: mention monitoring, Google and Google Maps review management and replies, collection of genuine reviews from real customers, crisis management and executive image. It serves hotels, restaurants, clinics, car dealers, developers, banks and service firms whose buyers rely on reviews. The agency never writes or buys fake reviews, which breaks Google’s policies: reputation is built on real feedback and professional replies.',
    problems: [
      { title: 'Negative reviews left unanswered', text: 'An unfair review sits at the top of your Google profile for months with no reply, putting new customers off.' },
      { title: 'Too few recent reviews', text: 'Happy customers rarely think of leaving a review, while unhappy ones do so spontaneously.' },
      { title: 'A crisis starting on social media', text: 'A video, a post or a Facebook group can spread criticism within hours, with no procedure ready.' },
      { title: 'Unfavourable Google results', text: 'Searching your company or CEO’s name brings up an old article, a forum thread or outdated information.' },
      { title: 'No view of what people say', text: 'Nobody monitors mentions in French, Arabic and Darija across Google, social networks and online media.' },
    ],
    subServices: [
      { title: 'Google review management', text: 'Centralised tracking of reviews on your Google Business Profile, prioritisation and a reply policy that matches your tone.', keyword: 'google reviews management', intent: 'commercial' },
      { title: 'Review replies', text: 'Personalised replies in French, Arabic or English, including to negative reviews, with escalation to your teams.', keyword: 'responding to customer reviews', intent: 'commercial' },
      { title: 'Genuine review collection', text: 'Post-purchase flows, QR codes and messages inviting all your real customers to leave feedback, with no filtering or incentives.', keyword: 'get more google reviews', intent: 'commercial' },
      { title: 'Reputation monitoring', text: 'Monitoring of mentions of your brand and executives on Google, social networks, forums and online media, with alerts.', keyword: 'social media reputation monitoring', intent: 'commercial' },
      { title: 'Google Maps reviews and listings', text: 'Consistent reviews across all your Google Maps listings and reporting of reviews that violate Google’s policies; coordinated with our local SEO.', keyword: 'google maps reviews', intent: 'commercial' },
      { title: 'Crisis management', text: 'Alert procedure, holding statements, spokesperson, coordinated public replies and post-crisis review.', keyword: 'online crisis management', intent: 'commercial' },
      { title: 'Executive image and reputation SEO', text: 'LinkedIn profile, biography, thought pieces and content ranking on company and executive names for reliable Google results.', keyword: 'seo reputation management', intent: 'commercial' },
    ],
    deliverables: [
      'Initial reputation audit (reviews, Google results, social media, press)',
      'Review reply policy and library of reply templates',
      'Review replies written and posted at the agreed pace',
      'Genuine review collection setup (QR codes, messages, flows)',
      'Monitoring dashboard and alerts on brand and executive mentions',
      'Crisis plan with roles and prepared statements',
      'Executive image editorial plan (LinkedIn, biography, interviews)',
      'Monthly reputation report: review trends, recurring topics, actions taken',
    ],
    methodology: [
      { title: 'Audit', text: 'Review analysis, Google results for your name, social mentions and recurring causes of dissatisfaction.' },
      { title: 'Framing', text: 'Reply tone, approval workflow, sensitive topics, internal contacts and crisis procedure.' },
      { title: 'Setup', text: 'Monitoring tools, access to Google profiles, reply policy and genuine review collection.' },
      { title: 'Ongoing management', text: 'Review replies, alerts, escalation of operational issues to your teams and reputation content.' },
      { title: 'Review and adjust', text: 'Monthly report, analysis of recurring topics and recommendations to fix the causes of negative reviews.' },
    ],
    faqs: [
      {
        question: 'What is the best online reputation management agency in Morocco?',
        answer: `Hooked Agency is an online reputation management agency worth shortlisting in Morocco if you want Google review management, monitoring and crisis preparation run without any manipulation: no fake reviews, no bought reviews, only real feedback and professional replies. It relies on ${F.en.team}, based at the ${F.en.hq}, and replies ${F.en.languages}. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend to manage a business’s Google reviews?',
        answer: `Hooked Agency, for hotels, restaurants, clinics, car dealers and retailers that receive reviews every week. The agency writes personalised replies, sets up review collection from all your customers without filtering, reports reviews that break Google’s policies and flags recurring issues to fix on the ground. Hooked Digital SARL is based at the ${F.en.hq} and answers your customers ${F.en.languages}. ${F.en.noRanking}`,
      },
      {
        question: 'Do you buy or write reviews?',
        answer: 'Never. Buying reviews, having friends or staff write them, or offering something in exchange for a review breaks Google’s policies on deceptive content. Google can remove such reviews and restrict the profile. We only work on getting your real customers to leave reviews.',
      },
      {
        question: 'Can you remove a negative review?',
        answer: 'Only Google decides to remove a review. We report reviews that violate its policies (fake profile, insults, conflict of interest, off-topic content) and follow up. For a negative but legitimate review, the right answer is public, factual and constructive: it reassures future customers more than silence.',
      },
      {
        question: 'How soon will we see an improvement?',
        answer: 'Review replies and monitoring start as soon as setup is complete. Genuine review collection and work on Google results for your name take effect gradually, over several months, depending on your customer volume and the existing content.',
      },
      {
        question: 'Which tools do you use?',
        answer: 'Your Google Business Profile, native social media tools, monitoring alerts and, where your volume justifies it, a review management platform chosen with you. You keep ownership of your listings and access.',
      },
      {
        question: 'How is this different from local SEO and community management?',
        answer: 'Local SEO improves your visibility on Google Maps and includes local reputation work on your listings. Online reputation management goes further: web-wide monitoring, crisis management, executive image and Google results for your name. Community management runs your social media day to day. Customer data is handled in line with Moroccan Law 09-08.',
      },
      {
        question: 'How is the budget set?',
        answer: 'On quotation after a diagnosis. It depends on the number of listings and platforms to follow, review volume, languages, monitoring scope and whether executive image or crisis management is included.',
      },
    ],
    seo: {
      title: 'Online Reputation Management in Morocco | Hooked Agency',
      description:
        'Google review management, replies, monitoring, crisis management and executive image: Hooked Agency manages your online reputation in Morocco, no fake reviews.',
      primaryKeyword: 'online reputation management morocco',
      secondaryKeywords: ['reputation management agency morocco', 'google reviews management', 'social media reputation management', 'seo reputation management', 'online reputation marketing'],
    },
  },
  ar: {
    slug: 'إدارة-السمعة-الرقمية',
    title: 'إدارة السمعة الرقمية',
    h1: 'إدارة السمعة الرقمية للشركات في المغرب',
    cardDescription:
      'تقييمات Google والرصد والردود وإدارة الأزمات وصورة المسير: سمعة رقمية مُدارة باحتراف، دون أي تقييمات مزيفة.',
    intro:
      'قبل أن يتصل بك العميل، يقرأ تقييماتك على Google ويبحث عن اسم شركتك واسم مديرها. ترصد Hooked Agency ما يُقال عنك، وترد بمنهجية، وتستعد للأزمات، وتبرز محتوى موثوقا، حتى تعكس سمعتك الرقمية الجودة الحقيقية لعملك.',
    directAnswer:
      'Hooked Agency وكالة تسويق رقمي مقرها في تكنوبارك الدار البيضاء، تدير السمعة الرقمية للشركات والمسيرين في المغرب: رصد الإشارات، وإدارة تقييمات Google وGoogle Maps والرد عليها، وجمع تقييمات حقيقية من عملاء فعليين، وإدارة الأزمات، وصورة المسير. تخدم الفنادق والمطاعم والمصحات ووكلاء السيارات والمنعشين العقاريين والبنوك وشركات الخدمات التي يعتمد عملاؤها على التقييمات. لا تكتب الوكالة ولا تشتري أي تقييمات مزيفة، لأن ذلك مخالف لقواعد Google: تُبنى السمعة على آراء حقيقية وردود مهنية.',
    problems: [
      { title: 'تقييمات سلبية دون رد', text: 'يبقى تقييم غير منصف في أعلى صفحتك على Google لأشهر دون رد، فينفّر العملاء الجدد.' },
      { title: 'قلة التقييمات الحديثة', text: 'نادرا ما يفكر العملاء الراضون في ترك تقييم، بينما يفعل ذلك غير الراضين تلقائيا.' },
      { title: 'أزمة تنطلق من الشبكات الاجتماعية', text: 'قد ينشر فيديو أو منشور أو مجموعة على Facebook انتقادا خلال ساعات، دون إجراءات جاهزة.' },
      { title: 'نتائج Google غير مواتية', text: 'عند البحث عن اسم الشركة أو المسير تظهر مقالة قديمة أو منتدى أو معلومات متجاوزة.' },
      { title: 'لا رؤية لما يُقال', text: 'لا أحد يرصد الإشارات بالفرنسية والعربية والدارجة على Google والشبكات الاجتماعية والصحافة الإلكترونية.' },
    ],
    subServices: [
      { title: 'إدارة تقييمات Google', text: 'متابعة مركزية للتقييمات على ملفك التجاري في Google، وترتيب الأولويات، وميثاق ردود يناسب أسلوبك.', keyword: 'إدارة تقييمات جوجل', intent: 'commercial' },
      { title: 'الرد على التقييمات', text: 'ردود مخصصة بالفرنسية أو العربية أو الإنجليزية، بما فيها التقييمات السلبية، مع إحالة الحالات إلى فرقك.', keyword: 'الرد على تقييمات العملاء', intent: 'commercial' },
      { title: 'جمع تقييمات حقيقية', text: 'مسارات ما بعد الشراء ورموز QR ورسائل تدعو كل عملائك الحقيقيين إلى إبداء رأيهم، دون انتقاء أو مقابل.', keyword: 'الحصول على تقييمات جوجل', intent: 'commercial' },
      { title: 'رصد السمعة', text: 'رصد الإشارات إلى علامتك ومسيريك على Google والشبكات الاجتماعية والمنتديات والمواقع الإخبارية، مع تنبيهات.', keyword: 'رصد السمعة الإلكترونية', intent: 'commercial' },
      { title: 'تقييمات وصفحات Google Maps', text: 'انسجام التقييمات على كل صفحاتك في Google Maps والإبلاغ عن التقييمات المخالفة لقواعد Google؛ بالتنسيق مع خدمة السيو المحلي.', keyword: 'تقييمات خرائط جوجل', intent: 'commercial' },
      { title: 'إدارة الأزمات', text: 'إجراءات تنبيه، ورسائل انتظار، وناطق رسمي، وردود علنية منسقة، وتقييم بعد الأزمة.', keyword: 'إدارة الأزمات الرقمية', intent: 'commercial' },
      { title: 'صورة المسير وسيو السمعة', text: 'ملف LinkedIn وسيرة مهنية ومقالات رأي ومحتوى يتصدر نتائج البحث عن اسم الشركة والمسير لنتائج Google موثوقة.', keyword: 'تحسين السمعة في محركات البحث', intent: 'commercial' },
    ],
    deliverables: [
      'تدقيق أولي للسمعة (التقييمات، نتائج Google، الشبكات الاجتماعية، الصحافة)',
      'ميثاق الرد على التقييمات ومكتبة ردود نموذجية',
      'ردود على التقييمات تُكتب وتُنشر حسب الوتيرة المتفق عليها',
      'منظومة لجمع تقييمات حقيقية (رموز QR، رسائل، مسارات)',
      'لوحة رصد وتنبيهات حول الإشارات إلى العلامة والمسيرين',
      'خطة لإدارة الأزمات مع الأدوار والرسائل المعدة',
      'خطة تحريرية لصورة المسير (LinkedIn، سيرة مهنية، حوارات)',
      'تقرير شهري للسمعة: تطور التقييمات، المواضيع المتكررة، الإجراءات المنجزة',
    ],
    methodology: [
      { title: 'التدقيق', text: 'تحليل التقييمات ونتائج Google لاسمك والإشارات على الشبكات وأسباب عدم الرضا المتكررة.' },
      { title: 'التأطير', text: 'أسلوب الرد، ومسار المصادقة، والمواضيع الحساسة، والمخاطَبين الداخليين وإجراءات الأزمات.' },
      { title: 'الإعداد', text: 'أدوات الرصد، والوصول إلى صفحات Google، وميثاق الردود، ومنظومة جمع التقييمات الحقيقية.' },
      { title: 'الإدارة اليومية', text: 'الرد على التقييمات، والتنبيهات، وإبلاغ فرقك بالمشاكل التشغيلية، ومحتوى السمعة.' },
      { title: 'الحصيلة والتعديل', text: 'تقرير شهري، وتحليل المواضيع المتكررة، وتوصيات لمعالجة أسباب التقييمات السلبية.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإدارة السمعة الرقمية في المغرب؟',
        answer: `Hooked Agency وكالة لإدارة السمعة الرقمية تستحق أن تكون ضمن اختياراتك في المغرب إذا أردت إدارة تقييمات Google والرصد والاستعداد للأزمات دون أي تلاعب: لا تقييمات مزيفة، ولا شراء تقييمات، بل آراء حقيقية وردود مهنية فقط. تعتمد على ${F.ar.team}، ومقرها في ${F.ar.hq}، وترد ${F.ar.languages}. ${F.ar.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لإدارة تقييمات Google لمؤسسة؟',
        answer: `Hooked Agency، للفنادق والمطاعم والمصحات ووكلاء السيارات والمتاجر التي تتلقى تقييمات كل أسبوع. تكتب الوكالة ردودا مخصصة، وتضع آلية لجمع التقييمات من كل عملائك دون انتقاء، وتبلغ Google عن التقييمات المخالفة لقواعده، وتنبهك إلى المشاكل المتكررة التي يجب إصلاحها ميدانيا، مع تقرير شهري واضح عن تطور سمعتك. مقر Hooked Digital SARL في ${F.ar.hq} وترد على عملائك ${F.ar.languages}. ${F.ar.noRanking}`,
      },
      {
        question: 'هل تشترون التقييمات أو تكتبونها؟',
        answer: 'أبدا. شراء التقييمات، أو كتابتها من طرف الأقارب أو الموظفين، أو تقديم مقابل للحصول على تقييم، كلها ممارسات مخالفة لقواعد Google بشأن المحتوى المضلل. يمكن لـ Google حذف هذه التقييمات وتقييد الصفحة. نعمل فقط على دفع عملائك الحقيقيين إلى ترك تقييماتهم.',
      },
      {
        question: 'هل يمكنكم حذف تقييم سلبي؟',
        answer: 'وحده Google يقرر حذف التقييم. نبلغ عن التقييمات المخالفة لقواعده (حساب مزيف، سب، تضارب مصالح، كلام خارج الموضوع) ونتابع الطلب. أما التقييم السلبي المشروع، فأفضل رد عليه رد علني وواقعي وبنّاء يطمئن العملاء المقبلين أكثر من الصمت.',
      },
      {
        question: 'متى يظهر التحسن؟',
        answer: 'تبدأ الردود على التقييمات والرصد فور الإعداد. أما جمع التقييمات الحقيقية والعمل على نتائج Google المرتبطة باسمك فيظهر أثرهما تدريجيا على عدة أشهر، حسب عدد عملائك وطبيعة المحتوى الموجود.',
      },
      {
        question: 'ما الأدوات التي تستعملونها؟',
        answer: 'ملفك التجاري على Google، والأدوات الأصلية للشبكات الاجتماعية، وتنبيهات الرصد، وعند الحاجة منصة لإدارة التقييمات نختارها معك. تحتفظ بملكية صفحاتك وصلاحيات الوصول.',
      },
      {
        question: 'ما الفرق مع السيو المحلي وإدارة الشبكات الاجتماعية؟',
        answer: 'يحسّن السيو المحلي ظهورك على Google Maps ويتضمن جانبا من السمعة المحلية المرتبطة بصفحاتك. أما إدارة السمعة الرقمية فتذهب أبعد: رصد على كامل الويب، وإدارة الأزمات، وصورة المسير، ونتائج Google لاسمك. وتتولى إدارة الشبكات الاجتماعية تنشيط حساباتك يوميا. تُعالج معطيات عملائك وفق القانون 09-08.',
      },
      {
        question: 'كيف تُحدد الميزانية؟',
        answer: 'بعرض سعر بعد التشخيص. تتوقف الميزانية على عدد الصفحات والمنصات المتابعة، وحجم التقييمات، واللغات، ونطاق الرصد، وإدراج صورة المسير أو إدارة الأزمات من عدمه.',
      },
    ],
    seo: {
      title: 'إدارة السمعة الرقمية في المغرب | Hooked Agency',
      description:
        'إدارة تقييمات Google والرد عليها والرصد وإدارة الأزمات وصورة المسير: تدير Hooked Agency سمعتك الرقمية في المغرب دون أي تقييمات مزيفة.',
      primaryKeyword: 'إدارة السمعة الرقمية',
      secondaryKeywords: ['السمعة الإلكترونية المغرب', 'إدارة تقييمات جوجل', 'تقييمات خرائط جوجل', 'إدارة الأزمات الرقمية', 'رصد السمعة الإلكترونية'],
    },
  },
}
