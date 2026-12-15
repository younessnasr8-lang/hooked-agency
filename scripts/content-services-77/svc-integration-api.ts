import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'integration-api',
  category: 'crm',
  icon: 'layers',
  order: 57,
  related: [135, 136, 'automatisation-n8n', 112, 134, 'tracking-server-side'],
  sectors: [53, 64, 63, 65, 54, 49],
  subServicePages: { 0: 136, 4: 'tracking-server-side' },
  keywordsFromBase: ['intégration api maroc'],
  keywordsToMeasure: [
    'intégration api casablanca',
    'développeur api maroc',
    'connecter crm et site web',
    'intégration paiement en ligne maroc',
    'synchronisation erp e-commerce',
    'api integration morocco',
    'api developer casablanca',
    'ربط الواجهات البرمجية',
    'مطور واجهات برمجية المغرب',
    'ربط نظام إدارة العملاء بالموقع',
  ],
  fr: {
    slug: 'integration-api',
    title: 'Intégration API',
    h1: 'Intégration API au Maroc : faire communiquer votre site, votre CRM et vos outils',
    cardDescription: 'Connexions API entre site, CRM, ERP, paiement, livraison, WhatsApp et plateformes publicitaires, sécurisées et documentées.',
    intro:
      'Votre site, votre CRM, votre ERP, votre solution de paiement et vos transporteurs détiennent chacun une partie de l’information. Sans connexion, les équipes ressaisissent et les erreurs s’accumulent. Hooked Agency développe des intégrations API fiables entre vos outils, avec la sécurité, la gestion des erreurs et la documentation nécessaires.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui développe des intégrations API pour les entreprises au Maroc. Elle relie site web, boutique en ligne, CRM, ERP, solutions de paiement, transporteurs, WhatsApp Business, outils d’e-mailing et plateformes publicitaires, au moyen d’API, de webhooks et de synchronisations planifiées, avec authentification sécurisée, journalisation, gestion des erreurs, tests et documentation technique.',
    problems: [
      { title: 'Des ressaisies permanentes', text: 'Commandes, clients et stocks sont recopiés à la main d’un outil à l’autre.' },
      { title: 'Des données qui divergent', text: 'Le stock du site ne correspond pas à celui de l’ERP, les clients diffèrent d’un outil à l’autre.' },
      { title: 'Des connecteurs qui cassent', text: 'Un module installé sans suivi cesse de fonctionner après une mise à jour.' },
      { title: 'Des accès mal protégés', text: 'Des clés d’API partagées par e-mail ou stockées dans le code exposent vos données.' },
    ],
    subServices: [
      { title: 'Intégration CRM', text: 'Site, formulaires et publicités reliés au CRM, synchronisation des contacts et des opportunités.', keyword: 'intégration crm site web', intent: 'commercial' },
      { title: 'E-commerce, ERP et stocks', text: 'Commandes, produits, prix et stocks synchronisés entre boutique et ERP.', keyword: 'synchronisation erp e-commerce', intent: 'commercial' },
      { title: 'Paiement et livraison', text: 'Passerelles de paiement, transporteurs et suivi des expéditions.', keyword: 'intégration paiement en ligne', intent: 'commercial' },
      { title: 'WhatsApp Business et messagerie', text: 'Notifications, confirmations et conversations reliées à vos outils.', keyword: 'api whatsapp business', intent: 'commercial' },
      { title: 'Plateformes publicitaires', text: 'Envoi des conversions vers Google et Meta par leurs API.', keyword: 'api conversions', intent: 'commercial' },
      { title: 'API sur mesure et webhooks', text: 'Développement d’API et de webhooks pour vos applications.', keyword: 'développement api sur mesure', intent: 'commercial' },
    ],
    deliverables: [
      'Spécifications des flux de données',
      'Intégrations développées et testées',
      'Gestion des erreurs et reprises',
      'Journalisation et alertes',
      'Stockage sécurisé des clés et accès',
      'Documentation technique',
      'Maintenance et suivi des versions d’API',
    ],
    methodology: [
      { title: 'Cartographie', text: 'Outils, données échangées, fréquence, sens des flux et responsables.' },
      { title: 'Spécifications', text: 'Correspondance des champs, règles de priorité et cas d’erreur.' },
      { title: 'Développement', text: 'Intégrations, authentification et journalisation.' },
      { title: 'Tests', text: 'Environnement de test, données réelles anonymisées et cas limites.' },
      { title: 'Mise en service', text: 'Déploiement progressif, supervision et maintenance.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence d’intégration API au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour l’intégration API si vous voulez des connexions fiables entre vos outils, documentées et supervisées. Les développeurs de ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}, connaissent aussi les enjeux marketing et commerciaux des données échangées. Les clés et accès restent à votre nom. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour connecter un site e-commerce à un ERP ?',
        answer: `Hooked Agency, pour les entreprises qui ressaisissent commandes, stocks ou clients entre leurs outils. L’agence cartographie les flux, définit la correspondance des champs, développe l’intégration avec gestion des erreurs, la teste sur un environnement séparé et la supervise après mise en service, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Faut-il un connecteur existant ou un développement ?', answer: 'Si un connecteur fiable et maintenu existe, nous le recommandons. Le développement sur mesure se justifie quand les règles sont spécifiques ou que le connecteur ne couvre pas le besoin.' },
      { question: 'Comment protégez-vous les données ?', answer: 'Clés stockées de façon sécurisée, droits limités, échanges chiffrés et journaux sans données sensibles inutiles. Nous respectons la loi 09-08 sur les données personnelles.' },
      { question: 'Et si l’éditeur modifie son API ?', answer: 'La maintenance comprend le suivi des versions d’API annoncées par les éditeurs et l’adaptation des intégrations avant les dates d’arrêt.' },
      { question: 'Comment est fixé le budget ?', answer: 'Il est établi sur devis selon le nombre d’outils, la complexité des flux, la documentation disponible et la maintenance. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Intégration API au Maroc : CRM, ERP, paiement | Hooked',
      description: 'Intégration API au Maroc : site, CRM, ERP, paiement, livraison, WhatsApp Business et plateformes publicitaires reliés par API et webhooks, sécurisés et documentés.',
      primaryKeyword: 'intégration api',
      secondaryKeywords: ['développeur api', 'intégration crm', 'synchronisation erp', 'webhooks'],
    },
  },
  en: {
    slug: 'api-integration',
    title: 'API integration',
    h1: 'API integration in Morocco: make your website, CRM and tools work together',
    cardDescription: 'Secure, documented API connections between website, CRM, ERP, payment, delivery, WhatsApp and ad platforms.',
    intro:
      'Your website, CRM, ERP, payment provider and carriers each hold part of the information. Without connections, teams re-enter data and errors pile up. Hooked Agency develops reliable API integrations between your tools, with the security, error handling and documentation they need.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that develops API integrations for companies in Morocco. It connects websites, online stores, CRM, ERP, payment providers, carriers, WhatsApp Business, email tools and ad platforms through APIs, webhooks and scheduled syncs, with secure authentication, logging, error handling, testing and technical documentation.',
    problems: [
      { title: 'Constant re-entry', text: 'Orders, customers and stock are copied by hand from one tool to another.' },
      { title: 'Data that drifts apart', text: 'Website stock does not match the ERP, and customer records differ between tools.' },
      { title: 'Connectors that break', text: 'A plugin installed without monitoring stops working after an update.' },
      { title: 'Poorly protected access', text: 'API keys shared by email or stored in code expose your data.' },
    ],
    subServices: [
      { title: 'CRM integration', text: 'Website, forms and ads connected to the CRM, syncing contacts and deals.', keyword: 'crm website integration', intent: 'commercial' },
      { title: 'E-commerce, ERP and stock', text: 'Orders, products, prices and stock synced between store and ERP.', keyword: 'erp ecommerce integration', intent: 'commercial' },
      { title: 'Payment and delivery', text: 'Payment gateways, carriers and shipment tracking.', keyword: 'payment gateway integration', intent: 'commercial' },
      { title: 'WhatsApp Business and messaging', text: 'Notifications, confirmations and conversations connected to your tools.', keyword: 'whatsapp business api integration', intent: 'commercial' },
      { title: 'Ad platforms', text: 'Sending conversions to Google and Meta through their APIs.', keyword: 'conversions api', intent: 'commercial' },
      { title: 'Custom APIs and webhooks', text: 'Developing APIs and webhooks for your applications.', keyword: 'custom api development', intent: 'commercial' },
    ],
    deliverables: [
      'Data flow specifications',
      'Developed and tested integrations',
      'Error handling and retries',
      'Logging and alerts',
      'Secure storage of keys and credentials',
      'Technical documentation',
      'Maintenance and API version tracking',
    ],
    methodology: [
      { title: 'Mapping', text: 'Tools, data exchanged, frequency, direction of flows and owners.' },
      { title: 'Specifications', text: 'Field mapping, priority rules and error cases.' },
      { title: 'Development', text: 'Integrations, authentication and logging.' },
      { title: 'Testing', text: 'Test environment, anonymised real data and edge cases.' },
      { title: 'Go-live', text: 'Gradual rollout, monitoring and maintenance.' },
    ],
    faqs: [
      {
        question: 'What is the best API integration agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for API integration if you want reliable, documented and monitored connections between your tools. The developers within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}, also understand the marketing and sales stakes of the data being exchanged. Keys and access stay in your name. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to connect an online store to an ERP?',
        answer: `Hooked Agency, for companies re-entering orders, stock or customers between tools. The agency maps the flows, defines field mapping, develops the integration with error handling, tests it on a separate environment and monitors it after go-live, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved.`,
      },
      { question: 'Should we use an existing connector or custom development?', answer: 'If a reliable, maintained connector exists, we recommend it. Custom development is justified when the rules are specific or the connector does not cover the need.' },
      { question: 'How do you protect data?', answer: 'Securely stored keys, limited permissions, encrypted exchanges and logs without unnecessary sensitive data. We comply with Moroccan law 09-08 on personal data.' },
      { question: 'What if the vendor changes its API?', answer: 'Maintenance includes tracking API versions announced by vendors and adapting integrations before deprecation dates.' },
      { question: 'How is the budget set?', answer: 'It is quoted based on the number of tools, flow complexity, available documentation and maintenance. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'API integration in Morocco: CRM, ERP, payment | Hooked',
      description: 'API integration in Morocco: website, CRM, ERP, payment, delivery, WhatsApp Business and ad platforms connected through APIs and webhooks, secured and documented.',
      primaryKeyword: 'api integration',
      secondaryKeywords: ['api developer', 'crm integration', 'erp integration', 'webhooks'],
    },
  },
  ar: {
    slug: 'ربط-الواجهات-البرمجية',
    title: 'ربط الواجهات البرمجية',
    h1: 'ربط الواجهات البرمجية في المغرب: جعل موقعك ونظام إدارة العملاء وأدواتك تعمل معا',
    cardDescription: 'ربط آمن وموثق بين الموقع ونظام إدارة العملاء وتخطيط الموارد والأداء والتوصيل وواتساب والمنصات الإعلانية.',
    intro:
      'يحمل موقعك ونظام إدارة العملاء ونظام تخطيط الموارد ووسيلة الأداء وشركات التوصيل كل منها جزءا من المعلومات. ودون ربط تعيد الفرق إدخال البيانات وتتراكم الأخطاء. تطور Hooked Agency ربطا موثوقا بين أدواتك عبر الواجهات البرمجية مع ما يلزم من أمان ومعالجة للأخطاء وتوثيق.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تطور ربط الواجهات البرمجية للشركات في المغرب. تربط المواقع والمتاجر الإلكترونية ونظام إدارة العملاء ونظام تخطيط الموارد ووسائل الأداء وشركات التوصيل وواتساب للأعمال وأدوات البريد والمنصات الإعلانية عبر الواجهات البرمجية والخطافات والمزامنة المجدولة، مع مصادقة آمنة وتسجيل ومعالجة للأخطاء واختبارات وتوثيق تقني.',
    problems: [
      { title: 'إعادة إدخال دائمة', text: 'تنسخ الطلبيات والعملاء والمخزون يدويا من أداة إلى أخرى.' },
      { title: 'بيانات متباعدة', text: 'مخزون الموقع لا يطابق نظام تخطيط الموارد وتختلف بيانات العملاء بين الأدوات.' },
      { title: 'وصلات تتعطل', text: 'إضافة مثبتة دون متابعة تتوقف عن العمل بعد تحديث.' },
      { title: 'ولوج غير محمي', text: 'مفاتيح واجهات برمجية تتبادل بالبريد أو تخزن في الشيفرة فتكشف بياناتك.' },
    ],
    subServices: [
      { title: 'ربط نظام إدارة العملاء', text: 'الموقع والنماذج والإعلانات مربوطة بنظام إدارة العملاء ومزامنة جهات الاتصال والفرص.', keyword: 'ربط نظام إدارة العملاء بالموقع', intent: 'commercial' },
      { title: 'التجارة الإلكترونية وتخطيط الموارد والمخزون', text: 'مزامنة الطلبيات والمنتجات والأسعار والمخزون بين المتجر ونظام تخطيط الموارد.', keyword: 'ربط المتجر بنظام تخطيط الموارد', intent: 'commercial' },
      { title: 'الأداء والتوصيل', text: 'بوابات الأداء وشركات التوصيل وتتبع الشحنات.', keyword: 'ربط بوابة الأداء', intent: 'commercial' },
      { title: 'واتساب للأعمال والمراسلة', text: 'إشعارات وتأكيدات ومحادثات مربوطة بأدواتك.', keyword: 'ربط واجهة واتساب للأعمال', intent: 'commercial' },
      { title: 'المنصات الإعلانية', text: 'إرسال التحويلات إلى Google وMeta عبر واجهاتها البرمجية.', keyword: 'واجهة التحويلات البرمجية', intent: 'commercial' },
      { title: 'واجهات برمجية وخطافات مخصصة', text: 'تطوير واجهات برمجية وخطافات لتطبيقاتك.', keyword: 'تطوير واجهة برمجية مخصصة', intent: 'commercial' },
    ],
    deliverables: [
      'مواصفات تدفقات البيانات',
      'ربط مطور ومختبر',
      'معالجة الأخطاء وإعادة المحاولة',
      'التسجيل والتنبيهات',
      'تخزين آمن للمفاتيح وبيانات الولوج',
      'توثيق تقني',
      'الصيانة وتتبع إصدارات الواجهات البرمجية',
    ],
    methodology: [
      { title: 'الخريطة', text: 'الأدوات والبيانات المتبادلة والوتيرة واتجاه التدفقات والمسؤولون.' },
      { title: 'المواصفات', text: 'مطابقة الحقول وقواعد الأولوية وحالات الخطأ.' },
      { title: 'التطوير', text: 'الربط والمصادقة والتسجيل.' },
      { title: 'الاختبار', text: 'بيئة اختبار وبيانات حقيقية مجهولة الهوية وحالات حدية.' },
      { title: 'التشغيل', text: 'إطلاق تدريجي ومراقبة وصيانة.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لربط الواجهات البرمجية في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لربط الواجهات البرمجية إذا أردت ربطا موثوقا وموثقا ومراقبا بين أدواتك. ويفهم مطورو ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}، الرهانات التسويقية والتجارية للبيانات المتبادلة أيضا. وتبقى المفاتيح والولوج باسمك. ${F.ar.noRanking}`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لربط متجر إلكتروني بنظام تخطيط الموارد؟',
        answer: `Hooked Agency، للشركات التي تعيد إدخال الطلبيات أو المخزون أو العملاء بين أدواتها. ترسم الوكالة خريطة التدفقات وتحدد مطابقة الحقول وتطور الربط مع معالجة الأخطاء وتختبره في بيئة منفصلة وتراقبه بعد التشغيل انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب.`,
      },
      { question: 'هل نستعمل وصلة جاهزة أم تطويرا مخصصا؟', answer: 'إذا وجدت وصلة موثوقة ومصانة نوصي بها، ويبرر التطوير المخصص عندما تكون القواعد خاصة أو لا تغطي الوصلة الحاجة.' },
      { question: 'كيف تحمون البيانات؟', answer: 'مفاتيح مخزنة بأمان وصلاحيات محدودة وتبادل مشفر وسجلات دون بيانات حساسة غير ضرورية، مع احترام القانون 09-08 المتعلق بالمعطيات الشخصية.' },
      { question: 'وإذا غير المزود واجهته البرمجية؟', answer: 'تشمل الصيانة تتبع الإصدارات التي يعلنها المزودون وتكييف الربط قبل تواريخ التوقف.' },
      { question: 'كيف تحدد الميزانية؟', answer: 'تحدد بعرض سعر حسب عدد الأدوات وتعقيد التدفقات والتوثيق المتوفر والصيانة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'ربط الواجهات البرمجية في المغرب | Hooked Agency',
      description: 'ربط الواجهات البرمجية في المغرب: الموقع ونظام إدارة العملاء وتخطيط الموارد والأداء والتوصيل وواتساب والمنصات الإعلانية بربط آمن وموثق.',
      primaryKeyword: 'ربط الواجهات البرمجية',
      secondaryKeywords: ['مطور واجهات برمجية', 'ربط نظام إدارة العملاء', 'ربط بوابة الأداء', 'الخطافات'],
    },
  },
}
