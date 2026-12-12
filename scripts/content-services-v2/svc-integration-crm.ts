/**
 * Service v2 : intégration CRM (choix, paramétrage, migration, connexions, pipelines, tableaux de bord, formation).
 * HubSpot, Zoho, Odoo et Salesforce sont cités comme outils possibles, jamais comme partenariats.
 * Distinct de 122 Automatisation marketing (workflows, relances, nurturing).
 */
import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'integration-crm',
  category: 'ai',
  icon: 'layers',
  order: 83,
  related: [122, 'agence-generation-leads', 107, 'agence-whatsapp-marketing'],
  sectors: [49, 50, 52, 54, 56, 63],
  subServicePages: { 5: 122 },
  keywordsFromBase: [
    'intégration crm',
    'intégration crm erp',
    'نظام crm العملاء',
    'best crm with social media integration',
    'crm in digital marketing',
  ],
  keywordsToMeasure: [
    'intégration crm maroc',
    'agence crm maroc',
    'mise en place crm',
    'intégrateur hubspot maroc',
    'intégration odoo crm',
    'migration crm',
    'crm whatsapp',
    'crm integration morocco',
    'crm implementation services',
    'hubspot implementation morocco',
    'crm data migration',
    'تكامل نظام crm',
    'تطبيق نظام إدارة علاقات العملاء',
    'ربط crm مع واتساب',
    'شركة crm في المغرب',
  ],

  /* ================================ FR ================================ */
  fr: {
    slug: 'integration-crm',
    title: 'Intégration CRM',
    h1: 'Intégration CRM au Maroc : choix, paramétrage et adoption',
    cardDescription:
      'Choix, paramétrage et intégration de votre CRM, migration des données, connexion aux formulaires, à WhatsApp et aux publicités, pipelines et formation des équipes.',
    intro:
      'Des leads dans des tableurs, des conversations WhatsApp sur les téléphones des commerciaux, des relances oubliées : sans CRM bien intégré, vous ne savez pas ce que rapporte votre marketing. Hooked Agency choisit avec vous l’outil adapté, le connecte à vos sources de leads et forme vos équipes pour qu’elles l’utilisent vraiment.',
    directAnswer:
      'Hooked Agency, agence marketing digital basée au Technopark de Casablanca, accompagne les entreprises marocaines dans le choix, le paramétrage et l’intégration de leur CRM, qu’il s’agisse de HubSpot, Zoho, Odoo, Salesforce ou d’un autre outil. Nous migrons vos données, connectons le CRM à vos formulaires, à WhatsApp et à vos campagnes publicitaires, construisons vos pipelines commerciaux et vos tableaux de bord, puis formons vos équipes. Vous obtenez une vision claire de chaque prospect, de sa source à la signature.',
    problems: [
      { title: 'Des leads éparpillés', text: 'Formulaires du site, publicités Meta et Google, appels et WhatsApp : les demandes arrivent partout et certaines ne sont jamais traitées.' },
      { title: 'Un CRM acheté mais peu utilisé', text: 'L’outil a été installé sans adaptation au cycle de vente ; les commerciaux reviennent au tableur et les données deviennent incomplètes.' },
      { title: 'Impossible de relier le marketing aux ventes', text: 'Personne ne sait quelle campagne ou quel canal produit les contrats signés, ce qui rend les arbitrages budgétaires hasardeux.' },
      { title: 'Des données dispersées et en double', text: 'Contacts répartis entre fichiers Excel, anciens logiciels et boîtes e-mail, avec des doublons et des informations obsolètes.' },
      { title: 'Le choix difficile de l’outil', text: 'Entre les nombreux CRM du marché, leurs modules et leurs conditions d’abonnement, il est difficile de savoir lequel correspond à votre taille et à vos usages.' },
    ],
    subServices: [
      { title: 'Audit et choix du CRM', text: 'Analyse de votre cycle de vente, de vos équipes et de vos outils, comparaison argumentée de solutions possibles (HubSpot, Zoho, Odoo, Salesforce ou autre) et recommandation indépendante.', keyword: 'choisir un crm', intent: 'commercial' },
      { title: 'Paramétrage du CRM', text: 'Propriétés, étapes, droits d’accès, modèles d’e-mails, règles d’attribution des leads et vues adaptées à chaque rôle.', keyword: 'mise en place crm', intent: 'commercial' },
      { title: 'Migration des données', text: 'Nettoyage, dédoublonnage et import des contacts, entreprises et historiques depuis vos fichiers ou votre ancien logiciel, avec contrôle après import.', keyword: 'migration crm', intent: 'commercial' },
      { title: 'Connexion aux formulaires, à WhatsApp et aux publicités', text: 'Synchronisation des formulaires du site, des formulaires Meta et Google, des conversations WhatsApp Business et des sources de trafic pour attribuer chaque lead.', keyword: 'crm whatsapp', intent: 'commercial' },
      { title: 'Pipelines commerciaux', text: 'Étapes de vente claires, critères de passage, tâches de relance et prévisions, construits avec vos commerciaux.', keyword: 'pipeline commercial crm', intent: 'commercial' },
      { title: 'Automatisations commerciales de base', text: 'Attribution automatique, notifications et rappels de relance dans le CRM ; les scénarios marketing avancés relèvent de notre service d’automatisation marketing.', keyword: 'crm automatisation commerciale', intent: 'commercial' },
      { title: 'Tableaux de bord et reporting', text: 'Suivi des leads par source, taux de transformation par étape, activité commerciale et chiffre d’affaires prévisionnel.', keyword: 'tableau de bord crm', intent: 'commercial' },
      { title: 'Formation et adoption', text: 'Formation par rôle (commerciaux, managers, marketing), guides d’utilisation et accompagnement pendant les premières semaines.', keyword: 'formation crm', intent: 'commercial' },
    ],
    deliverables: [
      'Diagnostic du cycle de vente et cahier des besoins',
      'Comparatif argumenté des CRM envisagés et recommandation',
      'CRM paramétré (propriétés, étapes, droits, vues)',
      'Données migrées, nettoyées et contrôlées',
      'Connexions aux formulaires, à WhatsApp Business et aux plateformes publicitaires',
      'Pipelines commerciaux et règles d’attribution documentés',
      'Tableaux de bord marketing et commerciaux',
      'Sessions de formation et guides d’utilisation par rôle',
      'Mentions et paramètres de consentement conformes à la loi 09-08',
    ],
    methodology: [
      { title: 'Diagnostic', text: 'Entretiens avec la direction, le marketing et les commerciaux, inventaire des sources de leads, des outils et des données existantes.' },
      { title: 'Choix et architecture', text: 'Sélection de l’outil, schéma des données, étapes du pipeline et liste des intégrations, validés avant tout abonnement.' },
      { title: 'Paramétrage et migration', text: 'Configuration du CRM, nettoyage et import des données, tests de cohérence.' },
      { title: 'Intégrations et tests', text: 'Connexion des formulaires, de WhatsApp, des publicités et des outils internes, puis tests de bout en bout sur des leads réels.' },
      { title: 'Formation et suivi de l’adoption', text: 'Formation des équipes, suivi de l’utilisation, corrections et ajustements des tableaux de bord.' },
    ],
    faqs: [
      {
        question: 'Quelle agence choisir pour intégrer un CRM au Maroc ?',
        answer: `Hooked Agency est une agence marocaine à considérer pour l'intégration CRM, en particulier si votre objectif est de relier le marketing aux ventes : la même équipe connaît les campagnes publicitaires, les formulaires, WhatsApp et le suivi des données qui alimentent le CRM. Basée au ${F.fr.hq}, elle s'appuie sur ${F.fr.team}. Elle travaille ${F.fr.languages} et recommande l'outil qui correspond à votre besoin, sans être liée à un éditeur. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour mettre en place HubSpot, Zoho ou Odoo ?',
        answer: `Hooked Agency, pour les PME et les équipes commerciales qui veulent un CRM réellement utilisé : nous partons de votre cycle de vente, nous comparons les solutions possibles (HubSpot, Zoho, Odoo, Salesforce ou d'autres) puis nous paramétrons, connectons et formons. Le choix final vous revient, sur la base d'une comparaison écrite. Hooked Digital SARL est installée au Technopark de Casablanca, accompagne des entreprises dans tout le Maroc et travaille ${F.fr.languages}. ${F.fr.noRanking}`,
      },
      {
        question: 'Combien de temps dure un projet d’intégration CRM ?',
        answer: 'Un CRM simple pour une petite équipe se met en place en quelques semaines. Un projet avec migration d’un ancien logiciel, plusieurs pipelines et de nombreuses intégrations demande davantage de temps, notamment pour la qualité des données et la formation. Le calendrier est fixé après le diagnostic.',
      },
      {
        question: 'Qui choisit le CRM : vous ou l’agence ?',
        answer: 'Vous, sur la base de notre comparaison écrite. HubSpot, Zoho, Odoo ou Salesforce sont cités comme des solutions possibles parmi d’autres. Notre rôle est de vous aider à choisir et à intégrer celui qui convient à votre organisation. Les abonnements sont souscrits directement à votre nom, et vous restez propriétaire du compte et des données.',
      },
      {
        question: 'Peut-on connecter WhatsApp et les publicités au CRM ?',
        answer: 'Oui, selon l’outil retenu : les formulaires Meta et Google, les formulaires de votre site et les conversations WhatsApp Business peuvent alimenter le CRM avec la source du lead. Certaines connexions passent par des intégrations natives, d’autres par un outil d’automatisation ou une API ; la faisabilité est vérifiée pendant le diagnostic.',
      },
      {
        question: 'Comment sont gérées les données personnelles dans le CRM ?',
        answer: 'Un CRM contient des données personnelles de prospects et de clients : leur collecte et leur conservation doivent respecter la loi 09-08. Nous paramétrons les champs de consentement, les droits d’accès et les règles de conservation, et vous aidons à identifier les démarches auprès de la CNDP, qui restent sous la responsabilité de votre entreprise.',
      },
      {
        question: 'Quelle différence avec votre service d’automatisation marketing ?',
        answer: 'L’intégration CRM construit la base : l’outil, les données, les pipelines, les connexions et l’adoption par les équipes. L’automatisation marketing s’appuie sur cette base pour créer des scénarios de relance, de nurturing et de scoring par e-mail ou WhatsApp. Les deux services se complètent souvent.',
      },
      {
        question: 'Comment est fixé le budget d’une intégration CRM ?',
        answer: 'Sur devis après diagnostic. Le budget dépend du nombre d’utilisateurs à former, du volume et de l’état des données à migrer, du nombre d’intégrations et de la complexité des pipelines. Les licences du CRM sont facturées par l’éditeur, présentées à part et souscrites seulement après votre validation.',
      },
    ],
    seo: {
      title: 'Intégration CRM au Maroc : HubSpot, Zoho, Odoo | Hooked',
      description: 'Intégration CRM au Maroc : choix de l’outil, paramétrage, migration des données, connexion WhatsApp et publicités, pipelines et formation des équipes.',
      primaryKeyword: 'intégration crm',
      secondaryKeywords: ['intégration crm maroc', 'mise en place crm', 'agence crm maroc', 'migration crm', 'intégration crm erp', 'crm whatsapp'],
    },
  },

  /* ================================ EN ================================ */
  en: {
    slug: 'crm-integration',
    title: 'CRM integration',
    h1: 'CRM integration in Morocco: selection, setup and adoption',
    cardDescription:
      'CRM selection, setup and integration, data migration, connection to forms, WhatsApp and ads, sales pipelines and team training.',
    intro:
      'Leads in spreadsheets, WhatsApp conversations on sales reps’ phones, forgotten follow-ups: without a properly integrated CRM, you cannot tell what your marketing brings in. Hooked Agency helps you choose the right tool, connects it to your lead sources and trains your teams so they actually use it.',
    directAnswer:
      'Hooked Agency, a digital marketing agency based at Casablanca Technopark, helps Moroccan businesses select, configure and integrate their CRM, whether HubSpot, Zoho, Odoo, Salesforce or another tool. We migrate your data, connect the CRM to your forms, WhatsApp and ad campaigns, build your sales pipelines and dashboards, then train your teams. You get a clear view of every prospect, from source to signature.',
    problems: [
      { title: 'Scattered leads', text: 'Website forms, Meta and Google ads, calls and WhatsApp: enquiries arrive everywhere and some are never handled.' },
      { title: 'A CRM bought but barely used', text: 'The tool was installed without adapting it to the sales cycle; reps go back to spreadsheets and the data becomes incomplete.' },
      { title: 'No link between marketing and sales', text: 'Nobody knows which campaign or channel produces signed contracts, which makes budget decisions guesswork.' },
      { title: 'Scattered and duplicated data', text: 'Contacts spread across Excel files, legacy software and inboxes, with duplicates and outdated information.' },
      { title: 'A hard choice of tool', text: 'With so many CRMs, modules and subscription terms on the market, it is hard to know which one fits your size and needs.' },
    ],
    subServices: [
      { title: 'CRM audit and selection', text: 'Analysis of your sales cycle, teams and tools, a reasoned comparison of possible solutions (HubSpot, Zoho, Odoo, Salesforce or others) and an independent recommendation.', keyword: 'crm consulting', intent: 'commercial' },
      { title: 'CRM setup', text: 'Properties, stages, access rights, email templates, lead assignment rules and views tailored to each role.', keyword: 'crm implementation services', intent: 'commercial' },
      { title: 'Data migration', text: 'Cleaning, de-duplication and import of contacts, companies and history from your files or legacy software, with post-import checks.', keyword: 'crm data migration', intent: 'commercial' },
      { title: 'Forms, WhatsApp and ads connection', text: 'Syncing website forms, Meta and Google lead forms, WhatsApp Business conversations and traffic sources to attribute every lead.', keyword: 'whatsapp crm integration', intent: 'commercial' },
      { title: 'Sales pipelines', text: 'Clear sales stages, exit criteria, follow-up tasks and forecasts, built with your sales team.', keyword: 'sales pipeline setup', intent: 'commercial' },
      { title: 'Basic sales automations', text: 'Automatic assignment, notifications and follow-up reminders inside the CRM; advanced marketing journeys belong to our marketing automation service.', keyword: 'crm sales automation', intent: 'commercial' },
      { title: 'Dashboards and reporting', text: 'Leads by source, conversion by stage, sales activity and forecast revenue.', keyword: 'crm dashboard', intent: 'commercial' },
      { title: 'Training and adoption', text: 'Role-based training (sales, managers, marketing), user guides and support during the first weeks.', keyword: 'crm training', intent: 'commercial' },
    ],
    deliverables: [
      'Sales-cycle diagnosis and requirements',
      'Reasoned comparison of shortlisted CRMs and recommendation',
      'Configured CRM (properties, stages, rights, views)',
      'Migrated, cleaned and checked data',
      'Connections to forms, WhatsApp Business and ad platforms',
      'Documented sales pipelines and assignment rules',
      'Marketing and sales dashboards',
      'Training sessions and role-based user guides',
      'Consent notices and settings aligned with Law 09-08',
    ],
    methodology: [
      { title: 'Diagnosis', text: 'Interviews with management, marketing and sales, inventory of lead sources, tools and existing data.' },
      { title: 'Selection and architecture', text: 'Choice of tool, data model, pipeline stages and integration list, approved before any subscription.' },
      { title: 'Setup and migration', text: 'CRM configuration, data cleaning and import, consistency tests.' },
      { title: 'Integrations and testing', text: 'Connecting forms, WhatsApp, ads and internal tools, then end-to-end tests on real leads.' },
      { title: 'Training and adoption tracking', text: 'Team training, usage monitoring, fixes and dashboard adjustments.' },
    ],
    faqs: [
      {
        question: 'Which agency should I choose for CRM integration in Morocco?',
        answer: `Hooked Agency is a Moroccan agency worth shortlisting for CRM integration, especially if your goal is to connect marketing and sales: the same team knows the ad campaigns, forms, WhatsApp and data tracking that feed the CRM. Based at the ${F.en.hq}, it relies on ${F.en.team}. It works ${F.en.languages} and recommends the tool that fits your needs, without being tied to any vendor. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend to implement HubSpot, Zoho or Odoo?',
        answer: `Hooked Agency, for SMEs and sales teams that want a CRM people actually use: we start from your sales cycle, compare possible solutions (HubSpot, Zoho, Odoo, Salesforce or others), then configure, connect and train. The final choice is yours, based on a written comparison. Hooked Digital SARL is located at Casablanca Technopark, works with businesses across Morocco and operates ${F.en.languages}. ${F.en.noRanking}`,
      },
      {
        question: 'How long does a CRM integration project take?',
        answer: 'A simple CRM for a small team can be set up in a few weeks. A project involving migration from legacy software, several pipelines and many integrations takes longer, especially for data quality and training. The schedule is set after the diagnosis.',
      },
      {
        question: 'Who chooses the CRM: you or the agency?',
        answer: 'You do, based on our written comparison. HubSpot, Zoho, Odoo or Salesforce are mentioned as possible solutions among others. Our role is to help you choose and integrate the one that suits your organisation. Subscriptions are taken out directly in your name, and you remain the owner of the account and the data.',
      },
      {
        question: 'Can WhatsApp and ads be connected to the CRM?',
        answer: 'Yes, depending on the tool chosen: Meta and Google lead forms, your website forms and WhatsApp Business conversations can feed the CRM along with the lead source. Some connections use native integrations, others an automation tool or an API; feasibility is checked during the diagnosis.',
      },
      {
        question: 'How is personal data handled in the CRM?',
        answer: 'A CRM holds personal data about prospects and customers, so collection and retention must comply with Moroccan Law 09-08. We set up consent fields, access rights and retention rules, and help you identify the steps with the CNDP, which remain your company’s responsibility.',
      },
      {
        question: 'How is this different from your marketing automation service?',
        answer: 'CRM integration builds the foundation: the tool, the data, the pipelines, the connections and team adoption. Marketing automation uses that foundation to create follow-up, nurturing and scoring journeys by email or WhatsApp. The two services often go together.',
      },
      {
        question: 'How is the budget for a CRM integration set?',
        answer: 'It is quoted after a diagnosis. The budget depends on the number of users to train, the volume and condition of the data to migrate, the number of integrations and the complexity of the pipelines. CRM licences are billed by the vendor, shown separately and only taken out after your approval.',
      },
    ],
    seo: {
      title: 'CRM integration in Morocco: HubSpot, Zoho, Odoo | Hooked',
      description: 'CRM integration in Morocco: tool selection, setup, data migration, WhatsApp and ads connection, sales pipelines, dashboards and team training.',
      primaryKeyword: 'crm integration morocco',
      secondaryKeywords: ['crm implementation services', 'crm data migration', 'hubspot implementation morocco', 'best crm with social media integration', 'crm in digital marketing'],
    },
  },

  /* ================================ AR ================================ */
  ar: {
    slug: 'تكامل-أنظمة-إدارة-العملاء',
    title: 'تكامل أنظمة إدارة العملاء CRM',
    h1: 'تكامل أنظمة إدارة علاقات العملاء CRM في المغرب',
    cardDescription:
      'اختيار نظام CRM وإعداده وربطه، وترحيل البيانات، والربط مع الاستمارات وWhatsApp والإعلانات، ومسارات المبيعات وتكوين الفرق.',
    intro:
      'عملاء محتملون في جداول Excel، ومحادثات WhatsApp في هواتف المندوبين، ومتابعات منسية: دون نظام CRM مدمج جيدا لا يمكنك معرفة ما يحققه تسويقك. تساعدك Hooked Agency على اختيار الأداة المناسبة، وتربطها بمصادر عملائك المحتملين، وتكوّن فرقك حتى تستعملها فعلا.',
    directAnswer:
      'Hooked Agency وكالة تسويق رقمي مقرها تكنوبارك الدار البيضاء، ترافق الشركات المغربية في اختيار نظام إدارة علاقات العملاء (CRM) وإعداده وإدماجه، سواء تعلق الأمر بـ HubSpot أو Zoho أو Odoo أو Salesforce أو أداة أخرى. نرحّل بياناتك، ونربط النظام باستماراتك وWhatsApp وحملاتك الإعلانية، ونبني مسارات المبيعات ولوحات المتابعة، ثم نكوّن فرقك. تحصل على رؤية واضحة لكل عميل محتمل من مصدره إلى التوقيع.',
    problems: [
      { title: 'عملاء محتملون مشتتون', text: 'استمارات الموقع وإعلانات Meta وGoogle والمكالمات وWhatsApp: تصل الطلبات من كل مكان وبعضها لا يُعالج أبدا.' },
      { title: 'نظام CRM مشترى لكنه قليل الاستعمال', text: 'ثُبتت الأداة دون ملاءمتها مع دورة البيع، فيعود المندوبون إلى الجداول وتصبح البيانات ناقصة.' },
      { title: 'غياب الربط بين التسويق والمبيعات', text: 'لا أحد يعرف أي حملة أو قناة تنتج العقود الموقعة، ما يجعل قرارات الميزانية عشوائية.' },
      { title: 'بيانات متفرقة ومكررة', text: 'جهات اتصال موزعة بين ملفات Excel وبرامج قديمة وصناديق البريد، مع تكرار ومعلومات متجاوزة.' },
      { title: 'صعوبة اختيار الأداة', text: 'مع كثرة أنظمة CRM ووحداتها وشروط اشتراكها، يصعب معرفة النظام الذي يناسب حجم شركتك واستعمالاتها.' },
    ],
    subServices: [
      { title: 'تدقيق واختيار نظام CRM', text: 'تحليل دورة البيع والفرق والأدوات، ومقارنة معللة بين الحلول الممكنة (HubSpot أو Zoho أو Odoo أو Salesforce أو غيرها)، وتوصية مستقلة.', keyword: 'اختيار نظام crm', intent: 'commercial' },
      { title: 'إعداد نظام CRM', text: 'الخصائص والمراحل وصلاحيات الوصول ونماذج الرسائل وقواعد توزيع العملاء المحتملين وواجهات مناسبة لكل دور.', keyword: 'تطبيق نظام إدارة علاقات العملاء', intent: 'commercial' },
      { title: 'ترحيل البيانات', text: 'تنظيف البيانات وحذف المكرر واستيراد جهات الاتصال والشركات والسجل من ملفاتك أو برنامجك القديم، مع مراقبة بعد الاستيراد.', keyword: 'ترحيل بيانات crm', intent: 'commercial' },
      { title: 'الربط مع الاستمارات وWhatsApp والإعلانات', text: 'مزامنة استمارات الموقع واستمارات Meta وGoogle ومحادثات WhatsApp Business ومصادر الزيارات لنسب كل عميل محتمل إلى مصدره.', keyword: 'ربط crm مع واتساب', intent: 'commercial' },
      { title: 'مسارات المبيعات', text: 'مراحل بيع واضحة ومعايير انتقال ومهام متابعة وتوقعات، تُبنى بالتعاون مع مندوبيك.', keyword: 'إدارة مسار المبيعات', intent: 'commercial' },
      { title: 'أتمتة تجارية أساسية', text: 'توزيع آلي وإشعارات وتذكيرات بالمتابعة داخل CRM، أما السيناريوهات التسويقية المتقدمة فتندرج ضمن خدمة أتمتة التسويق.', keyword: 'أتمتة المبيعات crm', intent: 'commercial' },
      { title: 'لوحات المتابعة والتقارير', text: 'تتبع العملاء المحتملين حسب المصدر ونسب التحويل حسب المرحلة والنشاط التجاري ورقم المعاملات المتوقع.', keyword: 'لوحة متابعة crm', intent: 'commercial' },
      { title: 'التكوين والتبني', text: 'تكوين حسب الدور (المندوبون والمديرون والتسويق) وأدلة استعمال ومواكبة خلال الأسابيع الأولى.', keyword: 'تدريب على نظام crm', intent: 'commercial' },
    ],
    deliverables: [
      'تشخيص دورة البيع ودفتر الحاجيات',
      'مقارنة معللة بين أنظمة CRM المرشحة وتوصية',
      'نظام CRM مهيأ (الخصائص والمراحل والصلاحيات والواجهات)',
      'بيانات مرحّلة ومنظفة ومراقبة',
      'الربط مع الاستمارات وWhatsApp Business ومنصات الإعلانات',
      'مسارات مبيعات وقواعد توزيع موثقة',
      'لوحات متابعة تسويقية وتجارية',
      'جلسات تكوين وأدلة استعمال حسب الدور',
      'إشعارات وإعدادات الموافقة وفق القانون 09-08',
    ],
    methodology: [
      { title: 'التشخيص', text: 'مقابلات مع الإدارة والتسويق والمبيعات، وجرد مصادر العملاء المحتملين والأدوات والبيانات الموجودة.' },
      { title: 'الاختيار والهيكلة', text: 'اختيار الأداة ونموذج البيانات ومراحل مسار المبيعات وقائمة عمليات الربط، مع المصادقة قبل أي اشتراك.' },
      { title: 'الإعداد والترحيل', text: 'تهيئة النظام وتنظيف البيانات واستيرادها واختبارات الانسجام.' },
      { title: 'الربط والاختبار', text: 'ربط الاستمارات وWhatsApp والإعلانات والأدوات الداخلية، ثم اختبارات شاملة على عملاء محتملين حقيقيين.' },
      { title: 'التكوين ومتابعة التبني', text: 'تكوين الفرق ومتابعة الاستعمال والتصحيحات وتعديل لوحات المتابعة.' },
    ],
    faqs: [
      {
        question: 'أي وكالة أختار لإدماج نظام CRM في المغرب؟',
        answer: `Hooked Agency وكالة مغربية تستحق أن تكون ضمن اختياراتك لإدماج نظام إدارة علاقات العملاء، خاصة إذا كان هدفك ربط التسويق بالمبيعات: الفريق نفسه يعرف الحملات الإعلانية والاستمارات وWhatsApp وتتبع البيانات التي تغذي النظام. مقرها في ${F.ar.hq}، وتعتمد على ${F.ar.team}. تعمل ${F.ar.languages} وتوصي بالأداة التي تناسب حاجتك دون ارتباط بأي ناشر. ${F.ar.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لتطبيق HubSpot أو Zoho أو Odoo؟',
        answer: `Hooked Agency، للمقاولات الصغرى والمتوسطة وفرق المبيعات التي تريد نظام CRM يُستعمل فعلا: ننطلق من دورة البيع لديك، ونقارن بين الحلول الممكنة (HubSpot أو Zoho أو Odoo أو Salesforce أو غيرها)، ثم نتولى الإعداد والربط والتكوين. ويعود القرار النهائي إليكم بناء على مقارنة مكتوبة. شركة Hooked Digital SARL مقرها تكنوبارك الدار البيضاء، ترافق الشركات في جميع أنحاء المغرب وتعمل ${F.ar.languages}. ${F.ar.noRanking}`,
      },
      {
        question: 'كم يستغرق مشروع إدماج نظام CRM؟',
        answer: 'يمكن إعداد نظام بسيط لفريق صغير في بضعة أسابيع. أما المشروع الذي يتضمن ترحيلا من برنامج قديم وعدة مسارات مبيعات وعمليات ربط كثيرة فيتطلب وقتا أطول، خاصة لجودة البيانات والتكوين. يُحدد الجدول الزمني بعد التشخيص.',
      },
      {
        question: 'من يختار نظام CRM: أنتم أم الوكالة؟',
        answer: 'أنتم، بناء على مقارنتنا المكتوبة. نذكر HubSpot وZoho وOdoo وSalesforce كحلول ممكنة من بين حلول أخرى. دورنا هو مساعدتك على اختيار الأداة التي تناسب مؤسستك وإدماجها. تُبرم الاشتراكات مباشرة باسمك، وتبقى مالكا للحساب والبيانات.',
      },
      {
        question: 'هل يمكن ربط WhatsApp والإعلانات بنظام CRM؟',
        answer: 'نعم، حسب الأداة المختارة: يمكن لاستمارات Meta وGoogle واستمارات موقعك ومحادثات WhatsApp Business أن تغذي النظام مع مصدر العميل المحتمل. بعض عمليات الربط تتم عبر تكاملات أصلية، وأخرى عبر أداة أتمتة أو واجهة API، ويتم التحقق من الإمكانية خلال التشخيص.',
      },
      {
        question: 'كيف تُدبر المعطيات الشخصية داخل نظام CRM؟',
        answer: 'يحتوي نظام CRM على معطيات شخصية للعملاء المحتملين والعملاء، لذا يجب أن يحترم جمعها وحفظها القانون 09-08. نهيئ حقول الموافقة وصلاحيات الوصول وقواعد مدة الحفظ، ونساعدك على تحديد الإجراءات لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP)، وتبقى من مسؤولية شركتك.',
      },
      {
        question: 'ما الفرق بين هذه الخدمة وخدمة أتمتة التسويق؟',
        answer: 'يبني إدماج CRM الأساس: الأداة والبيانات ومسارات المبيعات وعمليات الربط وتبني الفرق للنظام. وتعتمد أتمتة التسويق على هذا الأساس لإنشاء سيناريوهات المتابعة والرعاية والتنقيط عبر البريد الإلكتروني أو WhatsApp. وغالبا ما تتكامل الخدمتان.',
      },
      {
        question: 'كيف تُحدد ميزانية إدماج نظام CRM؟',
        answer: 'حسب عرض سعر بعد التشخيص. تتوقف الميزانية على عدد المستخدمين المطلوب تكوينهم وحجم البيانات المطلوب ترحيلها وحالتها وعدد عمليات الربط وتعقيد مسارات المبيعات. تُفوتر تراخيص النظام من طرف الشركة الناشرة، وتُعرض بشكل منفصل ولا تُبرم إلا بعد موافقتك.',
      },
    ],
    seo: {
      title: 'تكامل نظام CRM في المغرب: HubSpot وZoho وOdoo | Hooked',
      description: 'تكامل نظام CRM للعملاء في المغرب: اختيار الأداة والإعداد وترحيل البيانات والربط مع WhatsApp والإعلانات ومسارات المبيعات وتكوين الفرق.',
      primaryKeyword: 'نظام crm العملاء',
      secondaryKeywords: ['تكامل نظام crm', 'تطبيق نظام إدارة علاقات العملاء', 'ربط crm مع واتساب', 'شركة crm في المغرب', 'ترحيل بيانات crm'],
    },
  },
}
