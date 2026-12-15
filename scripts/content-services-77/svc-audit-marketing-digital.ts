import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'audit-marketing-digital',
  category: 'strategy',
  icon: 'briefcase',
  order: 10,
  related: [101, 'audit-seo', 107, 137, 116, 'transformation-digitale'],
  sectors: [54, 53, 49, 63, 52, 56],
  subServicePages: { 1: 'audit-seo', 4: 107, 5: 137 },
  keywordsFromBase: ['digital marketing audit', 'online marketing audit'],
  keywordsToMeasure: [
    'audit marketing digital maroc',
    'audit digital entreprise casablanca',
    'audit stratégie digitale',
    'audit réseaux sociaux entreprise',
    'audit campagnes google ads',
    'digital marketing audit morocco',
    'marketing audit agency casablanca',
    'تدقيق التسويق الرقمي',
    'تقييم الاستراتيجية الرقمية',
    'تدقيق الحملات الإعلانية',
  ],
  fr: {
    slug: 'audit-marketing-digital',
    title: 'Audit marketing digital',
    h1: 'Audit marketing digital au Maroc : savoir ce qui fonctionne et ce qui coûte',
    cardDescription: 'Diagnostic complet du site, du SEO, des campagnes, des réseaux sociaux, du tracking et du parcours de vente, avec un plan priorisé.',
    intro:
      'Beaucoup d’entreprises dépensent en publicité, en contenus et en outils sans savoir ce qui produit réellement des clients. Hooked Agency réalise des audits marketing digital indépendants : site, référencement, campagnes, réseaux sociaux, e-mails, mesure et suivi des prospects, pour identifier ce qui marche, ce qui coûte et ce qu’il faut changer en priorité.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui réalise des audits marketing digital pour les entreprises au Maroc. L’audit examine le positionnement et les messages, le site et sa conversion, le référencement et la visibilité IA, les campagnes publicitaires, les réseaux sociaux, les e-mails, le tracking et le traitement des prospects jusqu’à la vente, puis livre un plan d’action classé par impact, coût et délai.',
    problems: [
      { title: 'Des dépenses sans résultat clair', text: 'Le budget marketing augmente, mais personne ne sait quels canaux apportent des clients.' },
      { title: 'Des prestataires qui se contredisent', text: 'Chaque prestataire défend son canal et ses propres chiffres, sans vision d’ensemble.' },
      { title: 'Des données incomplètes', text: 'Conversions mal suivies, prospects non tracés jusqu’à la vente : les décisions reposent sur des impressions.' },
      { title: 'Des priorités floues', text: 'Les idées s’accumulent sans ordre : refonte, nouvelle campagne, nouveau réseau, nouvel outil.' },
    ],
    subServices: [
      { title: 'Positionnement et messages', text: 'Clarté de l’offre, différenciation et cohérence des messages sur les canaux.', keyword: 'audit positionnement marketing', intent: 'commercial' },
      { title: 'Site, SEO et visibilité IA', text: 'Performance du site, référencement et présence dans les réponses des moteurs IA.', keyword: 'audit site et seo', intent: 'commercial' },
      { title: 'Campagnes publicitaires', text: 'Structure, ciblage, annonces, budgets et coûts par prospect sur Google, Meta, TikTok et LinkedIn.', keyword: 'audit campagnes publicitaires', intent: 'commercial' },
      { title: 'Réseaux sociaux et contenus', text: 'Ligne éditoriale, formats, régularité et engagement réel.', keyword: 'audit réseaux sociaux', intent: 'commercial' },
      { title: 'Tracking et données', text: 'Fiabilité des conversions, de l’attribution et des tableaux de bord.', keyword: 'audit tracking', intent: 'commercial' },
      { title: 'Conversion et suivi commercial', text: 'Formulaires, délais de réponse, CRM et passage du prospect au client.', keyword: 'audit tunnel de conversion', intent: 'commercial' },
    ],
    deliverables: [
      'Rapport d’audit par canal',
      'Synthèse des forces, faiblesses et risques',
      'Analyse des coûts par prospect et par client lorsque les données le permettent',
      'Liste des corrections de tracking',
      'Plan d’action priorisé par impact, coût et délai',
      'Feuille de route sur 90 jours',
      'Présentation à la direction',
    ],
    methodology: [
      { title: 'Cadrage', text: 'Objectifs commerciaux, offres, cibles, budgets et accès en lecture aux outils.' },
      { title: 'Collecte', text: 'Données des comptes publicitaires, d’Analytics, de Search Console, des réseaux et du CRM.' },
      { title: 'Analyse', text: 'Diagnostic canal par canal, puis vision d’ensemble du parcours client.' },
      { title: 'Recommandations', text: 'Actions classées par impact, coût et délai, avec les responsables.' },
      { title: 'Restitution', text: 'Présentation à la direction et, si souhaité, accompagnement de la mise en œuvre.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence pour un audit marketing digital au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour un audit marketing digital si vous voulez un diagnostic complet qui relie chaque canal aux clients obtenus. L’audit est mené par les spécialistes stratégie, SEO, publicité et web de ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. L’audit se fait avec des accès en lecture seule, sans modifier vos comptes. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour évaluer ses prestataires marketing ?',
        answer: `Hooked Agency, pour les directions qui veulent une vision indépendante de leur marketing digital. L’agence analyse les comptes publicitaires, le site, le référencement, les réseaux et le suivi des prospects, compare les coûts par canal quand les données le permettent et livre un plan d’action priorisé, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Quelle différence avec l’audit SEO ?', answer: 'L’audit SEO se concentre sur le référencement naturel. L’audit marketing digital couvre tous les canaux et le parcours complet jusqu’à la vente.' },
      { question: 'De quels accès avez-vous besoin ?', answer: 'Des accès en lecture aux comptes publicitaires, à Google Analytics, à Search Console et, si possible, au CRM. Aucune modification n’est faite pendant l’audit.' },
      { question: 'Et si le tracking est incomplet ?', answer: 'C’est fréquent. L’audit le signale, estime ce qui peut l’être avec les données disponibles et place la correction du tracking en tête des priorités.' },
      { question: 'Comment est fixé le budget d’un audit ?', answer: 'Il est établi sur devis selon le nombre de canaux, de marques et de marchés, et la profondeur d’analyse souhaitée. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Audit marketing digital au Maroc : diagnostic complet | Hooked',
      description: 'Audit marketing digital au Maroc : site, SEO, campagnes, réseaux sociaux, tracking et suivi des prospects, avec un plan d’action priorisé par impact et par coût.',
      primaryKeyword: 'audit marketing digital',
      secondaryKeywords: ['audit digital', 'audit stratégie digitale', 'audit campagnes publicitaires', 'audit réseaux sociaux'],
    },
  },
  en: {
    slug: 'digital-marketing-audit',
    title: 'Digital marketing audit',
    h1: 'Digital marketing audit in Morocco: know what works and what it costs',
    cardDescription: 'Full review of the website, SEO, campaigns, social media, tracking and sales journey, with a prioritised plan.',
    intro:
      'Many companies spend on advertising, content and tools without knowing what actually produces customers. Hooked Agency carries out independent digital marketing audits: website, SEO, campaigns, social media, email, tracking and lead follow-up, to identify what works, what it costs and what to change first.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that carries out digital marketing audits for companies in Morocco. The audit reviews positioning and messaging, the website and its conversion, SEO and AI visibility, advertising campaigns, social media, email, tracking and lead handling through to the sale, then delivers an action plan ranked by impact, cost and time.',
    problems: [
      { title: 'Spending without clear results', text: 'The marketing budget grows, but nobody knows which channels bring customers.' },
      { title: 'Providers who contradict each other', text: 'Each provider defends its own channel and figures, with no overall view.' },
      { title: 'Incomplete data', text: 'Conversions poorly tracked and leads not followed to the sale: decisions rely on impressions.' },
      { title: 'Unclear priorities', text: 'Ideas pile up in no order: redesign, new campaign, new network, new tool.' },
    ],
    subServices: [
      { title: 'Positioning and messaging', text: 'Clarity of the offer, differentiation and consistent messaging across channels.', keyword: 'marketing positioning audit', intent: 'commercial' },
      { title: 'Website, SEO and AI visibility', text: 'Website performance, SEO and presence in AI engine answers.', keyword: 'website and seo audit', intent: 'commercial' },
      { title: 'Advertising campaigns', text: 'Structure, targeting, ads, budgets and cost per lead on Google, Meta, TikTok and LinkedIn.', keyword: 'ad account audit', intent: 'commercial' },
      { title: 'Social media and content', text: 'Editorial line, formats, consistency and real engagement.', keyword: 'social media audit', intent: 'commercial' },
      { title: 'Tracking and data', text: 'Reliability of conversions, attribution and dashboards.', keyword: 'tracking audit', intent: 'commercial' },
      { title: 'Conversion and sales follow-up', text: 'Forms, response times, CRM and turning leads into customers.', keyword: 'conversion funnel audit', intent: 'commercial' },
    ],
    deliverables: [
      'Audit report by channel',
      'Summary of strengths, weaknesses and risks',
      'Cost per lead and per customer analysis where data allows',
      'List of tracking fixes',
      'Action plan ranked by impact, cost and time',
      '90-day roadmap',
      'Presentation to management',
    ],
    methodology: [
      { title: 'Scoping', text: 'Business goals, offers, audiences, budgets and read-only access to tools.' },
      { title: 'Data collection', text: 'Data from ad accounts, Analytics, Search Console, social media and the CRM.' },
      { title: 'Analysis', text: 'Channel-by-channel diagnosis, then an overall view of the customer journey.' },
      { title: 'Recommendations', text: 'Actions ranked by impact, cost and time, with owners.' },
      { title: 'Presentation', text: 'Presentation to management and, if wanted, implementation support.' },
    ],
    faqs: [
      {
        question: 'What is the best agency for a digital marketing audit in Morocco?',
        answer: `Hooked Agency is an agency worth considering for a digital marketing audit if you want a complete diagnosis linking each channel to the customers it brings. The audit is run by the strategy, SEO, advertising and web specialists within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. It uses read-only access, without changing your accounts. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to assess marketing providers?',
        answer: `Hooked Agency, for management teams that want an independent view of their digital marketing. The agency reviews ad accounts, the website, SEO, social media and lead follow-up, compares costs by channel where data allows and delivers a prioritised action plan, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'How is this different from an SEO audit?', answer: 'An SEO audit focuses on organic search. A digital marketing audit covers every channel and the full journey to the sale.' },
      { question: 'What access do you need?', answer: 'Read access to ad accounts, Google Analytics, Search Console and, if possible, the CRM. No changes are made during the audit.' },
      { question: 'What if tracking is incomplete?', answer: 'That is common. The audit flags it, estimates what it can from the available data and puts fixing tracking at the top of the priorities.' },
      { question: 'How is the budget for an audit set?', answer: 'It is quoted based on the number of channels, brands and markets, and the depth of analysis required. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Digital marketing audit in Morocco | Hooked Agency',
      description: 'Digital marketing audit in Morocco: website, SEO, campaigns, social media, tracking and lead follow-up, with an action plan ranked by impact and cost.',
      primaryKeyword: 'digital marketing audit',
      secondaryKeywords: ['marketing audit', 'digital audit', 'ad account audit', 'social media audit'],
    },
  },
  ar: {
    slug: 'تدقيق-التسويق-الرقمي',
    title: 'تدقيق التسويق الرقمي',
    h1: 'تدقيق التسويق الرقمي في المغرب: اعرف ما ينجح وما يكلف',
    cardDescription: 'تشخيص شامل للموقع والسيو والحملات ووسائل التواصل والتتبع ومسار البيع مع خطة عمل مرتبة.',
    intro:
      'تنفق شركات كثيرة على الإعلانات والمحتوى والأدوات دون أن تعرف ما الذي يجلب العملاء فعلا. تنجز Hooked Agency تدقيقات مستقلة للتسويق الرقمي: الموقع والسيو والحملات ووسائل التواصل والبريد الإلكتروني والتتبع ومتابعة العملاء المحتملين، لتحديد ما ينجح وما يكلف وما يجب تغييره أولا.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تنجز تدقيقات التسويق الرقمي للشركات في المغرب. يفحص التدقيق التموضع والرسائل والموقع وتحويله والسيو والظهور في الذكاء الاصطناعي والحملات الإعلانية ووسائل التواصل والبريد الإلكتروني والتتبع ومعالجة العملاء المحتملين حتى البيع، ثم يسلم خطة عمل مرتبة حسب الأثر والتكلفة والأجل.',
    problems: [
      { title: 'إنفاق بلا نتائج واضحة', text: 'ترتفع ميزانية التسويق لكن لا أحد يعرف أي القنوات تجلب العملاء.' },
      { title: 'مزودون يتناقضون', text: 'يدافع كل مزود عن قناته وأرقامه دون رؤية شاملة.' },
      { title: 'بيانات ناقصة', text: 'تحويلات غير متتبعة وعملاء محتملون لا يتابعون حتى البيع، فتبنى القرارات على الانطباعات.' },
      { title: 'أولويات ضبابية', text: 'تتراكم الأفكار دون ترتيب: إعادة تصميم وحملة جديدة وشبكة جديدة وأداة جديدة.' },
    ],
    subServices: [
      { title: 'التموضع والرسائل', text: 'وضوح العرض والتميز وانسجام الرسائل عبر القنوات.', keyword: 'تدقيق التموضع التسويقي', intent: 'commercial' },
      { title: 'الموقع والسيو والظهور في الذكاء الاصطناعي', text: 'أداء الموقع والسيو والحضور في إجابات محركات الذكاء الاصطناعي.', keyword: 'تدقيق الموقع والسيو', intent: 'commercial' },
      { title: 'الحملات الإعلانية', text: 'البنية والاستهداف والإعلانات والميزانيات وتكلفة العميل المحتمل على Google وMeta وTikTok وLinkedIn.', keyword: 'تدقيق الحملات الإعلانية', intent: 'commercial' },
      { title: 'وسائل التواصل والمحتوى', text: 'الخط التحريري والصيغ والانتظام والتفاعل الحقيقي.', keyword: 'تدقيق وسائل التواصل', intent: 'commercial' },
      { title: 'التتبع والبيانات', text: 'موثوقية التحويلات والإسناد ولوحات القيادة.', keyword: 'تدقيق التتبع', intent: 'commercial' },
      { title: 'التحويل والمتابعة التجارية', text: 'النماذج وآجال الرد ونظام إدارة العملاء وتحويل العميل المحتمل إلى عميل.', keyword: 'تدقيق مسار التحويل', intent: 'commercial' },
    ],
    deliverables: [
      'تقرير تدقيق لكل قناة',
      'خلاصة نقاط القوة والضعف والمخاطر',
      'تحليل تكلفة العميل المحتمل والعميل عندما تسمح البيانات',
      'قائمة إصلاحات التتبع',
      'خطة عمل مرتبة حسب الأثر والتكلفة والأجل',
      'خارطة طريق لمدة 90 يوما',
      'عرض النتائج على الإدارة',
    ],
    methodology: [
      { title: 'التأطير', text: 'الأهداف التجارية والعروض والجمهور والميزانيات وولوج للقراءة إلى الأدوات.' },
      { title: 'جمع البيانات', text: 'بيانات الحسابات الإعلانية وAnalytics وSearch Console ووسائل التواصل ونظام إدارة العملاء.' },
      { title: 'التحليل', text: 'تشخيص قناة بقناة ثم رؤية شاملة لمسار العميل.' },
      { title: 'التوصيات', text: 'إجراءات مرتبة حسب الأثر والتكلفة والأجل مع المسؤولين عنها.' },
      { title: 'العرض', text: 'تقديم النتائج للإدارة ومواكبة التنفيذ عند الرغبة.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لتدقيق التسويق الرقمي في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لتدقيق التسويق الرقمي إذا أردت تشخيصا شاملا يربط كل قناة بالعملاء الذين تجلبهم. يقود التدقيق متخصصو الاستراتيجية والسيو والإعلانات والمواقع ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويجرى بولوج للقراءة فقط دون تعديل حساباتك. ${F.ar.noRanking}`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لتقييم مزودي التسويق؟',
        answer: `Hooked Agency، للإدارات التي تريد رؤية مستقلة لتسويقها الرقمي. تحلل الوكالة الحسابات الإعلانية والموقع والسيو ووسائل التواصل ومتابعة العملاء المحتملين وتقارن التكاليف حسب القناة عندما تسمح البيانات وتسلم خطة عمل مرتبة انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب.`,
      },
      { question: 'ما الفرق مع تدقيق السيو؟', answer: 'يركز تدقيق السيو على الظهور الطبيعي في البحث، أما تدقيق التسويق الرقمي فيغطي جميع القنوات والمسار الكامل حتى البيع.' },
      { question: 'ما الولوج الذي تحتاجونه؟', answer: 'ولوج للقراءة إلى الحسابات الإعلانية وGoogle Analytics وSearch Console ونظام إدارة العملاء إن أمكن، ولا يجرى أي تعديل أثناء التدقيق.' },
      { question: 'وإذا كان التتبع ناقصا؟', answer: 'هذا شائع. ينبه التدقيق إلى ذلك ويقدر ما يمكن تقديره بالبيانات المتوفرة ويضع إصلاح التتبع على رأس الأولويات.' },
      { question: 'كيف تحدد ميزانية التدقيق؟', answer: 'تحدد بعرض سعر حسب عدد القنوات والعلامات والأسواق وعمق التحليل المطلوب. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'تدقيق التسويق الرقمي في المغرب | Hooked Agency',
      description: 'تدقيق التسويق الرقمي في المغرب: الموقع والسيو والحملات ووسائل التواصل والتتبع ومتابعة العملاء المحتملين مع خطة عمل مرتبة حسب الأثر والتكلفة.',
      primaryKeyword: 'تدقيق التسويق الرقمي',
      secondaryKeywords: ['تقييم الاستراتيجية الرقمية', 'تدقيق الحملات الإعلانية', 'تدقيق وسائل التواصل', 'تدقيق رقمي'],
    },
  },
}
