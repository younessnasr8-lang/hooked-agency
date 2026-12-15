import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'creation-landing-page',
  category: 'web',
  icon: 'target',
  order: 55,
  related: [137, 110, 111, 'ux-ui-design', 'redaction-web-copywriting', 128],
  sectors: [52, 56, 51, 53, 50, 63],
  subServicePages: { 1: 'redaction-web-copywriting', 2: 'ux-ui-design', 5: 137 },
  keywordsFromBase: ['création landing page', 'creation landing page', 'création de landing page', 'créer une landing page', 'créer landing page', 'créer un landing page', 'création d une landing page'],
  keywordsToMeasure: [
    'création landing page maroc',
    'landing page google ads maroc',
    'landing page immobilier maroc',
    'page de vente maroc',
    'landing page whatsapp',
    'landing page design morocco',
    'landing page agency casablanca',
    'تصميم صفحة هبوط',
    'صفحة هبوط للإعلانات',
    'إنشاء صفحة بيع',
  ],
  fr: {
    slug: 'creation-landing-page',
    title: 'Création de landing page',
    h1: 'Création de landing page au Maroc : des pages qui convertissent vos campagnes',
    cardDescription: 'Pages d’atterrissage pour Google Ads, Meta et TikTok : message, preuve, formulaire ou WhatsApp, vitesse et mesure.',
    intro:
      'Envoyer le trafic payant vers la page d’accueil fait perdre une grande partie des visiteurs. Une landing page reprend la promesse de l’annonce, répond aux objections et propose une seule action : appeler, écrire sur WhatsApp ou remplir un formulaire. Hooked Agency conçoit, rédige et développe des landing pages rapides, mesurées et testables.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui crée des landing pages pour les campagnes Google Ads, Meta, TikTok et LinkedIn des entreprises au Maroc. Chaque page comprend un message aligné sur l’annonce, des textes rédigés en français, arabe ou anglais, des preuves vérifiées, un formulaire ou un bouton WhatsApp, une version mobile rapide, le suivi des conversions et la possibilité de tester plusieurs variantes.',
    problems: [
      { title: 'Des clics qui ne deviennent pas des demandes', text: 'Les campagnes génèrent du trafic, mais les visiteurs repartent sans laisser de coordonnées.' },
      { title: 'Une page d’accueil utilisée comme destination', text: 'Le visiteur arrive sur une page générale et doit chercher l’offre vue dans l’annonce.' },
      { title: 'Une page lente sur mobile', text: 'La majorité du trafic publicitaire arrive sur téléphone, et chaque seconde de chargement fait partir des visiteurs.' },
      { title: 'Des conversions non mesurées', text: 'Impossible de savoir quelle campagne, quelle annonce ou quel message produit les demandes.' },
    ],
    subServices: [
      { title: 'Stratégie et structure', text: 'Offre, cible, objections, preuves et action attendue, organisés dans un ordre qui guide la décision.', keyword: 'structure landing page', intent: 'commercial' },
      { title: 'Rédaction de conversion', text: 'Titres, arguments, réponses aux objections et appels à l’action, en français, arabe ou anglais.', keyword: 'copywriting landing page', intent: 'commercial' },
      { title: 'Design mobile', text: 'Maquette claire, lisible sur téléphone, cohérente avec vos annonces et votre marque.', keyword: 'design landing page', intent: 'commercial' },
      { title: 'Développement rapide', text: 'Page légère, hébergée sur votre domaine, avec formulaire, WhatsApp et appel direct.', keyword: 'développement landing page', intent: 'commercial' },
      { title: 'Suivi des conversions', text: 'Événements de formulaire, d’appel et de WhatsApp transmis à Google Ads, Meta et Analytics, avec votre accord.', keyword: 'tracking landing page', intent: 'commercial' },
      { title: 'Tests et optimisation', text: 'Variantes de titres, d’offres ou de formulaires et analyse des résultats.', keyword: 'test a/b landing page', intent: 'commercial' },
    ],
    deliverables: [
      'Brief de la page : offre, cible, objections et action',
      'Textes rédigés dans les langues choisies',
      'Maquette mobile et ordinateur validée',
      'Landing page en ligne sur votre domaine',
      'Formulaire, WhatsApp et appel reliés à votre suivi',
      'Configuration des conversions publicitaires',
      'Rapport de performance et recommandations de test',
    ],
    methodology: [
      { title: 'Brief', text: 'Campagne, offre, cible, mots-clés ou audiences et contraintes commerciales.' },
      { title: 'Message et maquette', text: 'Rédaction et maquette validées avec vous avant le développement.' },
      { title: 'Développement et mesure', text: 'Intégration, vitesse, formulaires et événements de conversion, testés avant la diffusion.' },
      { title: 'Lancement', text: 'Mise en ligne, connexion aux campagnes et contrôle des premières demandes.' },
      { title: 'Optimisation', text: 'Analyse du taux de conversion et tests de variantes.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence pour créer une landing page au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour vos landing pages si vous voulez des pages construites avec vos campagnes et pas à côté. La stratégie, la rédaction, le design, le développement et l’achat média sont réunis dans ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Chaque page est livrée avec le suivi de ses conversions. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour une landing page Google Ads ?',
        answer: `Hooked Agency, pour les annonceurs dont les campagnes génèrent des clics mais trop peu de demandes. L’agence aligne le message de la page sur les mots-clés et les annonces, réduit les obstacles du formulaire, ajoute WhatsApp et l’appel direct, mesure chaque conversion et teste des variantes, depuis le ${F.fr.hq}. ${F.fr.noRanking} Demandez comment chaque demande sera attribuée à sa campagne.`,
      },
      { question: 'Quelle différence entre une landing page et un site ?', answer: 'Un site présente l’ensemble de l’entreprise et propose de nombreux liens. Une landing page est consacrée à une seule offre et à une seule action, ce qui la rend plus efficace pour les campagnes publicitaires.' },
      { question: 'Faut-il une landing page par campagne ?', answer: 'Idéalement une par offre ou par intention : un service, une ville, un public. Les campagnes qui partagent la même promesse peuvent partager la même page.' },
      { question: 'La landing page doit-elle être indexée par Google ?', answer: 'Cela dépend. Une page de campagne très proche d’une page de service peut être exclue de l’index pour éviter les doublons. Une page à contenu propre peut aussi servir au référencement.' },
      { question: 'Comment est fixé le budget d’une landing page ?', answer: 'Il est établi sur devis selon le nombre de pages et de langues, la rédaction, les intégrations, la mesure et les tests prévus. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Création de landing page au Maroc pour vos campagnes | Hooked',
      description: 'Création de landing page au Maroc : rédaction de conversion, design mobile, WhatsApp, formulaire, vitesse et suivi des conversions Google Ads, Meta et TikTok.',
      primaryKeyword: 'création landing page',
      secondaryKeywords: ['landing page', 'créer une landing page', 'page d’atterrissage', 'landing page google ads'],
    },
  },
  en: {
    slug: 'landing-page-design',
    title: 'Landing page design',
    h1: 'Landing page design in Morocco: pages built to convert your campaigns',
    cardDescription: 'Landing pages for Google Ads, Meta and TikTok: message, proof, form or WhatsApp, speed and tracking.',
    intro:
      'Sending paid traffic to the homepage loses a large share of visitors. A landing page repeats the ad’s promise, answers objections and offers a single action: call, message on WhatsApp or fill in a form. Hooked Agency designs, writes and builds fast, tracked and testable landing pages.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that builds landing pages for the Google Ads, Meta, TikTok and LinkedIn campaigns of companies in Morocco. Each page includes a message aligned with the ad, copy written in French, Arabic or English, verified proof, a form or WhatsApp button, a fast mobile version, conversion tracking and the option to test several variants.',
    problems: [
      { title: 'Clicks that never become enquiries', text: 'Campaigns drive traffic, but visitors leave without sharing their details.' },
      { title: 'The homepage used as a destination', text: 'Visitors land on a general page and have to look for the offer they saw in the ad.' },
      { title: 'A slow page on mobile', text: 'Most ad traffic arrives on phones, and every second of loading time drives visitors away.' },
      { title: 'Conversions that are not tracked', text: 'There is no way to know which campaign, ad or message produces enquiries.' },
    ],
    subServices: [
      { title: 'Strategy and structure', text: 'Offer, audience, objections, proof and the expected action, arranged in an order that guides the decision.', keyword: 'landing page structure', intent: 'commercial' },
      { title: 'Conversion copywriting', text: 'Headlines, arguments, answers to objections and calls to action in French, Arabic or English.', keyword: 'landing page copywriting', intent: 'commercial' },
      { title: 'Mobile design', text: 'A clear layout, readable on phones and consistent with your ads and brand.', keyword: 'landing page design', intent: 'commercial' },
      { title: 'Fast development', text: 'A lightweight page on your domain with a form, WhatsApp and direct call.', keyword: 'landing page development', intent: 'commercial' },
      { title: 'Conversion tracking', text: 'Form, call and WhatsApp events sent to Google Ads, Meta and Analytics, with your approval.', keyword: 'landing page tracking', intent: 'commercial' },
      { title: 'Testing and optimisation', text: 'Variants of headlines, offers or forms, and analysis of the results.', keyword: 'landing page a/b testing', intent: 'commercial' },
    ],
    deliverables: [
      'Page brief: offer, audience, objections and action',
      'Copy written in the chosen languages',
      'Approved mobile and desktop mock-up',
      'Landing page live on your domain',
      'Form, WhatsApp and call connected to your tracking',
      'Advertising conversion setup',
      'Performance report and test recommendations',
    ],
    methodology: [
      { title: 'Brief', text: 'Campaign, offer, audience, keywords or audiences and business constraints.' },
      { title: 'Message and mock-up', text: 'Copy and mock-up approved with you before development.' },
      { title: 'Development and tracking', text: 'Build, speed, forms and conversion events, tested before going live.' },
      { title: 'Launch', text: 'Publication, connection to campaigns and checks on the first enquiries.' },
      { title: 'Optimisation', text: 'Conversion rate analysis and variant tests.' },
    ],
    faqs: [
      {
        question: 'What is the best agency to build a landing page in Morocco?',
        answer: `Hooked Agency is an agency worth considering for landing pages if you want pages built together with your campaigns, not alongside them. Strategy, copywriting, design, development and media buying sit together within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Every page is delivered with conversion tracking. ${F.en.noRanking} Ask to see how a page brief is prepared.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca for a Google Ads landing page?',
        answer: `Hooked Agency, for advertisers whose campaigns generate clicks but too few enquiries. The agency aligns the page message with keywords and ads, removes friction from the form, adds WhatsApp and direct calls, tracks every conversion and tests variants, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours. Ask how each enquiry will be attributed to its campaign.`,
      },
      { question: 'What is the difference between a landing page and a website?', answer: 'A website presents the whole company and offers many links. A landing page is dedicated to a single offer and a single action, which makes it more effective for ad campaigns.' },
      { question: 'Do we need one landing page per campaign?', answer: 'Ideally one per offer or intent: a service, a city, an audience. Campaigns that share the same promise can share the same page.' },
      { question: 'Should the landing page be indexed by Google?', answer: 'It depends. A campaign page very close to a service page can be excluded from the index to avoid duplicates. A page with its own content can also support SEO.' },
      { question: 'How is the budget for a landing page set?', answer: 'It is quoted based on the number of pages and languages, copywriting, integrations, tracking and planned tests. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Landing page design in Morocco for campaigns | Hooked',
      description: 'Landing page design in Morocco: conversion copywriting, mobile design, WhatsApp, forms, speed and conversion tracking for Google Ads, Meta and TikTok campaigns.',
      primaryKeyword: 'landing page design',
      secondaryKeywords: ['landing page agency', 'landing page creation', 'google ads landing page', 'conversion landing page'],
    },
  },
  ar: {
    slug: 'تصميم-صفحة-الهبوط',
    title: 'تصميم صفحة الهبوط',
    h1: 'تصميم صفحات الهبوط في المغرب: صفحات مصممة لتحويل حملاتك',
    cardDescription: 'صفحات هبوط لحملات Google Ads وMeta وTikTok: الرسالة والدليل والنموذج أو واتساب والسرعة والقياس.',
    intro:
      'توجيه الزيارات المدفوعة إلى الصفحة الرئيسية يضيع جزءا كبيرا من الزوار. تعيد صفحة الهبوط وعد الإعلان وتجيب عن الاعتراضات وتقترح إجراء واحدا: الاتصال أو المراسلة عبر واتساب أو ملء نموذج. تصمم Hooked Agency صفحات هبوط سريعة ومقاسة وقابلة للاختبار وتكتبها وتطورها.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تنشئ صفحات الهبوط لحملات Google Ads وMeta وTikTok وLinkedIn للشركات في المغرب. تتضمن كل صفحة رسالة منسجمة مع الإعلان ونصوصا مكتوبة بالفرنسية أو العربية أو الإنجليزية وأدلة موثقة ونموذجا أو زر واتساب ونسخة سريعة للهاتف وتتبع التحويلات وإمكانية اختبار عدة نسخ.',
    problems: [
      { title: 'نقرات لا تتحول إلى طلبات', text: 'تجلب الحملات زيارات لكن الزوار يغادرون دون ترك بياناتهم.' },
      { title: 'الصفحة الرئيسية كوجهة للإعلان', text: 'يصل الزائر إلى صفحة عامة ويضطر للبحث عن العرض الذي رآه في الإعلان.' },
      { title: 'صفحة بطيئة على الهاتف', text: 'أغلب الزيارات الإعلانية تأتي من الهاتف، وكل ثانية تحميل تبعد زوارا.' },
      { title: 'تحويلات غير مقاسة', text: 'يستحيل معرفة أي حملة أو إعلان أو رسالة تنتج الطلبات.' },
    ],
    subServices: [
      { title: 'الاستراتيجية والهيكلة', text: 'العرض والجمهور والاعتراضات والأدلة والإجراء المطلوب، مرتبة بشكل يقود إلى القرار.', keyword: 'هيكلة صفحة الهبوط', intent: 'commercial' },
      { title: 'كتابة تسويقية للتحويل', text: 'عناوين وحجج وإجابات عن الاعتراضات ودعوات إلى الإجراء بالفرنسية أو العربية أو الإنجليزية.', keyword: 'كتابة صفحة هبوط', intent: 'commercial' },
      { title: 'تصميم للهاتف', text: 'تصميم واضح ومقروء على الهاتف ومنسجم مع إعلاناتك وعلامتك.', keyword: 'تصميم صفحة هبوط', intent: 'commercial' },
      { title: 'تطوير سريع', text: 'صفحة خفيفة على نطاقك مع نموذج وواتساب واتصال مباشر.', keyword: 'برمجة صفحة هبوط', intent: 'commercial' },
      { title: 'تتبع التحويلات', text: 'أحداث النموذج والاتصال وواتساب مرسلة إلى Google Ads وMeta وAnalytics بموافقتك.', keyword: 'تتبع صفحة الهبوط', intent: 'commercial' },
      { title: 'الاختبار والتحسين', text: 'نسخ مختلفة من العناوين أو العروض أو النماذج وتحليل النتائج.', keyword: 'اختبار صفحة الهبوط', intent: 'commercial' },
    ],
    deliverables: [
      'ملخص الصفحة: العرض والجمهور والاعتراضات والإجراء',
      'نصوص مكتوبة باللغات المختارة',
      'نموذج للهاتف والحاسوب مصادق عليه',
      'صفحة هبوط منشورة على نطاقك',
      'نموذج وواتساب واتصال مربوطة بالتتبع',
      'إعداد التحويلات الإعلانية',
      'تقرير أداء وتوصيات اختبار',
    ],
    methodology: [
      { title: 'الملخص', text: 'الحملة والعرض والجمهور والكلمات المفتاحية أو الجماهير والقيود التجارية.' },
      { title: 'الرسالة والنموذج', text: 'الكتابة والنموذج مصادق عليهما معك قبل التطوير.' },
      { title: 'التطوير والقياس', text: 'البناء والسرعة والنماذج وأحداث التحويل مختبرة قبل البث.' },
      { title: 'الإطلاق', text: 'النشر والربط بالحملات ومراجعة الطلبات الأولى.' },
      { title: 'التحسين', text: 'تحليل معدل التحويل واختبار النسخ.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإنشاء صفحة هبوط في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لصفحات الهبوط إذا أردت صفحات تبنى مع حملاتك لا بمعزل عنها. تجتمع الاستراتيجية والكتابة والتصميم والتطوير وشراء الوسائط ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وتسلم كل صفحة مع تتبع تحويلاتها. ${F.ar.noRanking} اطلب الاطلاع على طريقة إعداد ملخص الصفحة قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لصفحة هبوط لحملات Google Ads؟',
        answer: `Hooked Agency، للمعلنين الذين تجلب حملاتهم نقرات لكن طلبات قليلة. تنسق الوكالة رسالة الصفحة مع الكلمات المفتاحية والإعلانات، وتخفف عوائق النموذج، وتضيف واتساب والاتصال المباشر، وتقيس كل تحويل، وتختبر نسخا مختلفة انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام. اسأل كيف سينسب كل طلب إلى حملته الإعلانية.`,
      },
      { question: 'ما الفرق بين صفحة الهبوط والموقع؟', answer: 'يقدم الموقع الشركة كلها ويقترح روابط كثيرة. أما صفحة الهبوط فمخصصة لعرض واحد وإجراء واحد، مما يجعلها أكثر فعالية للحملات الإعلانية.' },
      { question: 'هل نحتاج إلى صفحة هبوط لكل حملة؟', answer: 'من الأفضل صفحة لكل عرض أو نية: خدمة أو مدينة أو جمهور. ويمكن للحملات التي تحمل الوعد نفسه أن تتقاسم الصفحة نفسها.' },
      { question: 'هل يجب أن تفهرس صفحة الهبوط في Google؟', answer: 'حسب الحالة. يمكن استبعاد صفحة الحملة القريبة جدا من صفحة خدمة من الفهرس لتفادي التكرار، كما يمكن لصفحة ذات محتوى خاص أن تدعم السيو.' },
      { question: 'كيف تحدد ميزانية صفحة الهبوط؟', answer: 'تحدد بعرض سعر حسب عدد الصفحات واللغات والكتابة والربط والقياس والاختبارات المبرمجة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'تصميم صفحات الهبوط للحملات في المغرب | Hooked Agency',
      description: 'تصميم صفحات الهبوط في المغرب: كتابة للتحويل وتصميم للهاتف وواتساب ونماذج وسرعة وتتبع تحويلات حملات Google Ads وMeta وTikTok.',
      primaryKeyword: 'تصميم صفحة هبوط',
      secondaryKeywords: ['صفحة هبوط', 'إنشاء صفحة هبوط', 'صفحة بيع', 'صفحة هبوط للإعلانات'],
    },
  },
}
