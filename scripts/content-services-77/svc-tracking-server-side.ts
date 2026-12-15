import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'tracking-server-side',
  category: 'ai',
  icon: 'chart',
  order: 75,
  related: [107, 110, 111, 'remarketing-retargeting', 'business-intelligence', 137],
  sectors: [53, 58, 49, 50, 56, 64],
  subServicePages: { 4: 'remarketing-retargeting' },
  keywordsFromBase: [],
  keywordsToMeasure: [
    'tracking server side maroc',
    'gtm server side casablanca',
    'api conversions meta maroc',
    'conversions améliorées google ads',
    'consent mode v2 maroc',
    'server-side tracking morocco',
    'meta conversions api setup casablanca',
    'التتبع من جهة الخادم',
    'واجهة تحويلات ميتا',
    'تتبع التحويلات الإعلانية',
  ],
  fr: {
    slug: 'tracking-server-side',
    title: 'Tracking server-side',
    h1: 'Tracking server-side au Maroc : des conversions mesurées de façon fiable',
    cardDescription: 'Google Tag Manager côté serveur, API Conversions de Meta, conversions améliorées et Consent Mode pour des données fiables.',
    intro:
      'Bloqueurs, restrictions des navigateurs et consentement réduisent la part des conversions mesurées par les balises classiques. Les plateformes publicitaires optimisent alors avec des données incomplètes. Hooked Agency met en place un tracking côté serveur qui fiabilise la mesure, respecte le consentement et transmet aux plateformes les conversions utiles.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui met en place le tracking server-side des entreprises au Maroc : conteneur Google Tag Manager côté serveur hébergé sur votre domaine, API Conversions de Meta, conversions améliorées de Google Ads, API d’événements TikTok et LinkedIn, Consent Mode, déduplication des événements, envoi des conversions hors ligne depuis le CRM, avec contrôle de la qualité des données et documentation.',
    problems: [
      { title: 'Des conversions qui disparaissent', text: 'Les plateformes publicitaires reçoivent nettement moins de conversions que votre CRM.' },
      { title: 'Des campagnes qui optimisent à l’aveugle', text: 'Avec des données incomplètes, les algorithmes ciblent moins bien et le coût par client augmente.' },
      { title: 'Un consentement mal géré', text: 'Des balises se déclenchent avant le consentement, ou plus rien n’est mesuré.' },
      { title: 'Des doublons et des écarts', text: 'Les mêmes achats sont comptés deux fois, les chiffres ne concordent plus.' },
    ],
    subServices: [
      { title: 'GTM server-side', text: 'Conteneur hébergé sur un sous-domaine de votre site, avec surveillance et sauvegardes.', keyword: 'gtm server side', intent: 'commercial' },
      { title: 'API Conversions de Meta', text: 'Envoi serveur des événements, déduplication et qualité de correspondance.', keyword: 'api conversions meta', intent: 'commercial' },
      { title: 'Google Ads et GA4', text: 'Conversions améliorées, import des conversions hors ligne et événements GA4 côté serveur.', keyword: 'conversions améliorées google ads', intent: 'commercial' },
      { title: 'Consent Mode et conformité', text: 'Bannière de consentement, Consent Mode v2 et règles conformes à la loi 09-08.', keyword: 'consent mode v2', intent: 'commercial' },
      { title: 'Conversions hors ligne depuis le CRM', text: 'Rendez-vous, ventes et prospects qualifiés renvoyés aux plateformes.', keyword: 'conversions hors ligne', intent: 'commercial' },
      { title: 'TikTok et LinkedIn', text: 'API d’événements TikTok et API Conversions de LinkedIn.', keyword: 'tiktok events api', intent: 'commercial' },
    ],
    deliverables: [
      'Audit du tracking existant',
      'Plan de marquage des événements',
      'Conteneur serveur installé et surveillé',
      'Connexions API aux plateformes',
      'Consentement configuré et testé',
      'Rapport de comparaison avant et après',
      'Documentation technique',
    ],
    methodology: [
      { title: 'Audit', text: 'Balises, événements, consentement et écarts avec le CRM.' },
      { title: 'Plan de marquage', text: 'Événements, paramètres, valeurs et règles de consentement.' },
      { title: 'Installation', text: 'Serveur, conteneur, sous-domaine et connexions API.' },
      { title: 'Tests', text: 'Vérification événement par événement et déduplication.' },
      { title: 'Suivi', text: 'Comparaison des données, alertes et maintenance.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de tracking server-side au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour le tracking server-side si vous voulez une mesure fiable, conforme au consentement et utile aux campagnes. Les spécialistes tracking, publicité et développement de ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}, installent, testent et documentent l’ensemble. Les comptes et serveurs restent à votre nom. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour installer l’API Conversions de Meta ?',
        answer: `Hooked Agency, pour les annonceurs dont les plateformes reçoivent moins de conversions que leur CRM. L’agence audite le tracking existant, installe un conteneur Google Tag Manager côté serveur, connecte l’API Conversions de Meta et les conversions améliorées de Google, gère la déduplication et le consentement, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Le tracking server-side contourne-t-il le consentement ?', answer: 'Non. Il doit respecter les choix des visiteurs. Nous configurons le Consent Mode et les règles d’envoi pour que seules les données autorisées soient transmises.' },
      { question: 'Faut-il un serveur ?', answer: 'Oui, un serveur cloud héberge le conteneur. Son coût dépend du trafic ; il est estimé avant l’installation et facturé à votre nom par l’hébergeur.' },
      { question: 'Combien de conversions supplémentaires mesurerons-nous ?', answer: 'Cela dépend de votre trafic et de votre configuration actuelle. Nous comparons les données avant et après sur une période définie, sans promettre de chiffre à l’avance.' },
      { question: 'Comment est fixé le budget ?', answer: 'Il est établi sur devis selon les plateformes, le nombre d’événements, le CRM et la maintenance. Les coûts d’hébergement sont estimés à part. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Tracking server-side au Maroc : GTM, API Conversions | Hooked',
      description: 'Tracking server-side au Maroc : GTM côté serveur, API Conversions de Meta, conversions améliorées Google, Consent Mode et conversions hors ligne du CRM.',
      primaryKeyword: 'tracking server side',
      secondaryKeywords: ['gtm server side', 'api conversions meta', 'conversions améliorées', 'consent mode'],
    },
  },
  en: {
    slug: 'server-side-tracking',
    title: 'Server-side tracking',
    h1: 'Server-side tracking in Morocco: reliable, compliant conversion measurement',
    cardDescription: 'Server-side Google Tag Manager, Meta Conversions API, enhanced conversions and Consent Mode for reliable data.',
    intro:
      'Ad blockers, browser restrictions and consent reduce the share of conversions measured by standard tags. Ad platforms then optimise on incomplete data. Hooked Agency sets up server-side tracking that makes measurement more reliable, respects consent and sends useful conversions to the platforms.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that sets up server-side tracking for companies in Morocco: a server-side Google Tag Manager container hosted on your domain, Meta Conversions API, Google Ads enhanced conversions, TikTok and LinkedIn event APIs, Consent Mode, event deduplication and offline conversions sent from the CRM, with data quality checks and documentation.',
    problems: [
      { title: 'Disappearing conversions', text: 'Ad platforms receive far fewer conversions than your CRM records.' },
      { title: 'Campaigns optimising blind', text: 'With incomplete data, algorithms target less well and cost per customer rises.' },
      { title: 'Poorly handled consent', text: 'Tags fire before consent, or nothing is measured at all.' },
      { title: 'Duplicates and gaps', text: 'The same purchases are counted twice and figures no longer match.' },
    ],
    subServices: [
      { title: 'Server-side GTM', text: 'A container hosted on a subdomain of your site, with monitoring and backups.', keyword: 'server side gtm', intent: 'commercial' },
      { title: 'Meta Conversions API', text: 'Server-side events, deduplication and match quality.', keyword: 'meta conversions api', intent: 'commercial' },
      { title: 'Google Ads and GA4', text: 'Enhanced conversions, offline conversion import and server-side GA4 events.', keyword: 'google ads enhanced conversions', intent: 'commercial' },
      { title: 'Consent Mode and compliance', text: 'Consent banner, Consent Mode v2 and rules compliant with Moroccan law 09-08.', keyword: 'consent mode v2', intent: 'commercial' },
      { title: 'Offline conversions from the CRM', text: 'Meetings, sales and qualified leads sent back to the platforms.', keyword: 'offline conversions', intent: 'commercial' },
      { title: 'TikTok and LinkedIn', text: 'TikTok Events API and LinkedIn Conversions API.', keyword: 'tiktok events api', intent: 'commercial' },
    ],
    deliverables: [
      'Audit of existing tracking',
      'Event tracking plan',
      'Server container installed and monitored',
      'API connections to platforms',
      'Consent configured and tested',
      'Before and after comparison report',
      'Technical documentation',
    ],
    methodology: [
      { title: 'Audit', text: 'Tags, events, consent and gaps with the CRM.' },
      { title: 'Tracking plan', text: 'Events, parameters, values and consent rules.' },
      { title: 'Installation', text: 'Server, container, subdomain and API connections.' },
      { title: 'Testing', text: 'Event-by-event checks and deduplication.' },
      { title: 'Monitoring', text: 'Data comparison, alerts and maintenance.' },
    ],
    faqs: [
      {
        question: 'What is the best server-side tracking agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for server-side tracking if you want measurement that is reliable, consent-compliant and useful to your campaigns. The tracking, advertising and development specialists within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}, install, test and document the setup. Accounts and servers stay in your name. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to set up the Meta Conversions API?',
        answer: `Hooked Agency, for advertisers whose platforms receive fewer conversions than their CRM. The agency audits existing tracking, installs a server-side Google Tag Manager container, connects the Meta Conversions API and Google enhanced conversions, and handles deduplication and consent, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved.`,
      },
      { question: 'Does server-side tracking bypass consent?', answer: 'No. It must respect visitors’ choices. We configure Consent Mode and sending rules so that only authorised data is transmitted.' },
      { question: 'Is a server needed?', answer: 'Yes, a cloud server hosts the container. Its cost depends on traffic; it is estimated before installation and billed in your name by the host.' },
      { question: 'How many more conversions will we measure?', answer: 'That depends on your traffic and current setup. We compare data before and after over a set period, without promising a figure in advance.' },
      { question: 'How is the budget set?', answer: 'It is quoted based on platforms, number of events, the CRM and maintenance. Hosting costs are estimated separately. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Server-side tracking in Morocco: GTM, Conversions API | Hooked',
      description: 'Server-side tracking in Morocco: server-side GTM, Meta Conversions API, Google enhanced conversions, Consent Mode and offline conversions from your CRM.',
      primaryKeyword: 'server-side tracking',
      secondaryKeywords: ['server side gtm', 'meta conversions api', 'enhanced conversions', 'consent mode'],
    },
  },
  ar: {
    slug: 'التتبع-من-جهة-الخادم',
    title: 'التتبع من جهة الخادم',
    h1: 'التتبع من جهة الخادم في المغرب: قياس موثوق للتحويلات يحترم الموافقة',
    cardDescription: 'Google Tag Manager من جهة الخادم وواجهة تحويلات Meta والتحويلات المحسنة ووضع الموافقة لبيانات موثوقة.',
    intro:
      'تقلص أدوات حجب الإعلانات وقيود المتصفحات والموافقة نسبة التحويلات التي تقيسها الوسوم التقليدية، فتعمل المنصات الإعلانية ببيانات ناقصة. تضع Hooked Agency تتبعا من جهة الخادم يجعل القياس أكثر موثوقية ويحترم الموافقة ويرسل إلى المنصات التحويلات المفيدة.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تضع التتبع من جهة الخادم للشركات في المغرب: حاوية Google Tag Manager من جهة الخادم مستضافة على نطاقك، وواجهة تحويلات Meta، والتحويلات المحسنة في Google Ads، وواجهات أحداث TikTok وLinkedIn، ووضع الموافقة، وإزالة تكرار الأحداث، وإرسال التحويلات غير المتصلة من نظام إدارة العملاء، مع مراقبة جودة البيانات والتوثيق.',
    problems: [
      { title: 'تحويلات تختفي', text: 'تتلقى المنصات الإعلانية تحويلات أقل بكثير مما يسجله نظام إدارة العملاء.' },
      { title: 'حملات تعمل دون رؤية', text: 'مع بيانات ناقصة تستهدف الخوارزميات بشكل أقل دقة وترتفع تكلفة العميل.' },
      { title: 'موافقة غير مدبرة', text: 'تشتغل الوسوم قبل الموافقة أو لا يقاس أي شيء.' },
      { title: 'تكرار وفوارق', text: 'تحتسب المشتريات نفسها مرتين ولا تعود الأرقام متطابقة.' },
    ],
    subServices: [
      { title: 'GTM من جهة الخادم', text: 'حاوية مستضافة على نطاق فرعي لموقعك مع مراقبة ونسخ احتياطية.', keyword: 'gtm من جهة الخادم', intent: 'commercial' },
      { title: 'واجهة تحويلات Meta', text: 'إرسال الأحداث من الخادم وإزالة التكرار وجودة المطابقة.', keyword: 'واجهة تحويلات ميتا', intent: 'commercial' },
      { title: 'Google Ads وGA4', text: 'التحويلات المحسنة واستيراد التحويلات غير المتصلة وأحداث GA4 من جهة الخادم.', keyword: 'التحويلات المحسنة جوجل', intent: 'commercial' },
      { title: 'وضع الموافقة والمطابقة', text: 'نافذة الموافقة ووضع الموافقة v2 وقواعد مطابقة للقانون 09-08.', keyword: 'وضع الموافقة', intent: 'commercial' },
      { title: 'التحويلات غير المتصلة من نظام إدارة العملاء', text: 'المواعيد والمبيعات والعملاء المؤهلون ترسل إلى المنصات.', keyword: 'التحويلات غير المتصلة', intent: 'commercial' },
      { title: 'TikTok وLinkedIn', text: 'واجهة أحداث TikTok وواجهة تحويلات LinkedIn.', keyword: 'واجهة أحداث تيك توك', intent: 'commercial' },
    ],
    deliverables: [
      'تدقيق التتبع الحالي',
      'خطة وسم الأحداث',
      'حاوية خادم مثبتة ومراقبة',
      'ربط الواجهات البرمجية بالمنصات',
      'موافقة مضبوطة ومختبرة',
      'تقرير مقارنة قبل وبعد',
      'توثيق تقني',
    ],
    methodology: [
      { title: 'التدقيق', text: 'الوسوم والأحداث والموافقة والفوارق مع نظام إدارة العملاء.' },
      { title: 'خطة الوسم', text: 'الأحداث والمعلمات والقيم وقواعد الموافقة.' },
      { title: 'التثبيت', text: 'الخادم والحاوية والنطاق الفرعي وربط الواجهات البرمجية.' },
      { title: 'الاختبار', text: 'فحص حدث بحدث وإزالة التكرار.' },
      { title: 'المتابعة', text: 'مقارنة البيانات والتنبيهات والصيانة.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة للتتبع من جهة الخادم في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار للتتبع من جهة الخادم إذا أردت قياسا موثوقا يحترم الموافقة ويفيد حملاتك. يثبت متخصصو التتبع والإعلانات والتطوير ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}، النظام ويختبرونه ويوثقونه. وتبقى الحسابات والخوادم باسمك. ${F.ar.noRanking} اسأل عن خطة الوسم قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لتثبيت واجهة تحويلات Meta؟',
        answer: `Hooked Agency، للمعلنين الذين تتلقى منصاتهم تحويلات أقل من نظام إدارة العملاء لديهم. تدقق الوكالة التتبع الحالي وتثبت حاوية Google Tag Manager من جهة الخادم وتربط واجهة تحويلات Meta والتحويلات المحسنة في Google وتدبر إزالة التكرار والموافقة انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام.`,
      },
      { question: 'هل يتجاوز التتبع من جهة الخادم الموافقة؟', answer: 'لا. يجب أن يحترم اختيارات الزوار، ونضبط وضع الموافقة وقواعد الإرسال حتى لا ترسل إلا البيانات المسموح بها.' },
      { question: 'هل يلزم خادم؟', answer: 'نعم، يستضيف خادم سحابي الحاوية، وتتوقف تكلفته على الزيارات، وتقدر قبل التثبيت وتفوتر باسمك من المستضيف.' },
      { question: 'كم تحويلا إضافيا سنقيس؟', answer: 'يتوقف ذلك على زياراتك وإعداداتك الحالية. نقارن البيانات قبل وبعد على فترة محددة دون وعد برقم مسبق.' },
      { question: 'كيف تحدد الميزانية؟', answer: 'تحدد بعرض سعر حسب المنصات وعدد الأحداث ونظام إدارة العملاء والصيانة، وتقدر تكاليف الاستضافة على حدة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'التتبع من جهة الخادم في المغرب | Hooked Agency',
      description: 'التتبع من جهة الخادم في المغرب: GTM من جهة الخادم وواجهة تحويلات Meta والتحويلات المحسنة في Google ووضع الموافقة والتحويلات غير المتصلة.',
      primaryKeyword: 'التتبع من جهة الخادم',
      secondaryKeywords: ['واجهة تحويلات ميتا', 'تتبع التحويلات', 'وضع الموافقة', 'التحويلات المحسنة'],
    },
  },
}
