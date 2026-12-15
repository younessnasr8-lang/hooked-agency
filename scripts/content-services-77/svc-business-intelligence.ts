import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'business-intelligence',
  category: 'ai',
  icon: 'bar-chart',
  order: 74,
  related: [107, 'tracking-server-side', 'audit-marketing-digital', 136, 'integration-api', 131],
  sectors: [53, 63, 65, 62, 49, 66],
  subServicePages: { 0: 'integration-api', 3: 'tracking-server-side' },
  keywordsFromBase: [],
  keywordsToMeasure: [
    'business intelligence maroc',
    'tableau de bord power bi casablanca',
    'consultant looker studio maroc',
    'reporting marketing automatisé',
    'tableau de bord direction commerciale',
    'business intelligence morocco',
    'power bi consultant casablanca',
    'ذكاء الأعمال',
    'لوحات القيادة power bi',
    'تحليل البيانات للشركات المغرب',
  ],
  fr: {
    slug: 'business-intelligence',
    title: 'Business Intelligence',
    h1: 'Business Intelligence au Maroc : des tableaux de bord fiables pour décider',
    cardDescription: 'Données marketing, ventes et opérations réunies dans des tableaux de bord Looker Studio ou Power BI, fiables et mis à jour automatiquement.',
    intro:
      'Les données existent, mais elles sont dispersées entre les plateformes publicitaires, Google Analytics, le CRM, la caisse, l’ERP et des fichiers Excel. Chaque réunion commence par un débat sur les chiffres. Hooked Agency réunit ces sources, fiabilise les définitions et construit des tableaux de bord que la direction et les équipes consultent vraiment.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui met en place la Business Intelligence des entreprises au Maroc. Le service comprend l’inventaire des sources de données, leur connexion automatique, le nettoyage et la définition des indicateurs, l’entrepôt de données si nécessaire, des tableaux de bord Looker Studio ou Power BI pour la direction, le marketing et les ventes, les droits d’accès et la formation des utilisateurs.',
    problems: [
      { title: 'Des chiffres qui ne concordent pas', text: 'Le marketing, les ventes et la finance présentent des chiffres différents pour la même période.' },
      { title: 'Des rapports faits à la main', text: 'Des heures chaque semaine à copier des exports dans Excel.' },
      { title: 'Des tableaux de bord ignorés', text: 'Trop d’indicateurs, pas de décisions associées : personne ne les ouvre.' },
      { title: 'Une vision en retard', text: 'Les problèmes sont découverts à la fin du mois, quand il est trop tard pour agir.' },
    ],
    subServices: [
      { title: 'Connexion des sources', text: 'Publicités, Analytics, Search Console, CRM, e-commerce, ERP et fichiers reliés automatiquement.', keyword: 'connecteurs de données', intent: 'commercial' },
      { title: 'Définition des indicateurs', text: 'Indicateurs, formules et objectifs validés avec la direction.', keyword: 'définition kpi', intent: 'commercial' },
      { title: 'Entrepôt de données', text: 'Base centralisée, par exemple BigQuery, quand les volumes ou les croisements l’exigent.', keyword: 'entrepôt de données bigquery', intent: 'commercial' },
      { title: 'Tableaux de bord marketing', text: 'Coûts, prospects, conversions et rentabilité par canal.', keyword: 'tableau de bord marketing', intent: 'commercial' },
      { title: 'Tableaux de bord direction et ventes', text: 'Chiffre d’affaires, pipeline, marges et indicateurs opérationnels.', keyword: 'tableau de bord direction', intent: 'commercial' },
      { title: 'Formation et gouvernance', text: 'Droits d’accès, dictionnaire des indicateurs et formation des utilisateurs.', keyword: 'formation power bi', intent: 'commercial' },
    ],
    deliverables: [
      'Inventaire des sources de données',
      'Dictionnaire des indicateurs',
      'Connexions automatisées',
      'Tableaux de bord par public',
      'Contrôles de cohérence des données',
      'Gestion des droits d’accès',
      'Formation et documentation',
    ],
    methodology: [
      { title: 'Questions', text: 'Décisions à éclairer et indicateurs utiles pour chaque public.' },
      { title: 'Sources', text: 'Inventaire, qualité des données et accès.' },
      { title: 'Modèle', text: 'Connexions, nettoyage et calculs validés.' },
      { title: 'Tableaux de bord', text: 'Conception, maquettes et validation par les utilisateurs.' },
      { title: 'Adoption', text: 'Formation, rituels de revue et évolutions.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de Business Intelligence au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour la Business Intelligence si vous voulez des tableaux de bord fiables, reliés aux décisions de la direction et du marketing. Les spécialistes data, tracking et développement de ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}, partent de vos questions avant de choisir les indicateurs. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour créer un tableau de bord Power BI ou Looker Studio ?',
        answer: `Hooked Agency, pour les entreprises qui passent trop de temps à produire des rapports manuels. L’agence connecte vos sources, définit les indicateurs avec vous, construit des tableaux de bord adaptés à chaque public, met en place des contrôles de cohérence et forme les utilisateurs, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Looker Studio ou Power BI ?', answer: 'Looker Studio convient bien aux données marketing et Google. Power BI est souvent préféré quand l’entreprise utilise déjà Microsoft 365 ou a des données financières complexes. Nous recommandons selon votre contexte.' },
      { question: 'Quelle différence avec le service Data & Analytics ?', answer: 'Data & Analytics porte sur la mesure du marketing : tracking, Analytics et attribution. La Business Intelligence réunit toutes les sources de l’entreprise dans des tableaux de bord de pilotage.' },
      { question: 'Nos données restent-elles chez nous ?', answer: 'Oui. Les comptes, entrepôts et tableaux de bord sont créés à votre nom, avec des droits d’accès définis par vous.' },
      { question: 'Comment est fixé le budget ?', answer: 'Il est établi sur devis selon le nombre de sources, la complexité des calculs, les tableaux de bord et les licences éventuelles. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Business Intelligence au Maroc : Power BI, Looker | Hooked',
      description: 'Business Intelligence au Maroc : sources connectées, indicateurs définis et tableaux de bord Looker Studio ou Power BI pour la direction et le marketing.',
      primaryKeyword: 'business intelligence',
      secondaryKeywords: ['tableau de bord power bi', 'looker studio', 'tableau de bord direction', 'reporting automatisé'],
    },
  },
  en: {
    slug: 'business-intelligence',
    title: 'Business Intelligence',
    h1: 'Business Intelligence in Morocco: reliable dashboards for better decisions',
    cardDescription: 'Marketing, sales and operations data brought together in reliable, automatically updated Looker Studio or Power BI dashboards.',
    intro:
      'The data exists, but it is scattered across ad platforms, Google Analytics, the CRM, the till, the ERP and Excel files. Every meeting starts with a debate about the figures. Hooked Agency brings these sources together, makes definitions reliable and builds dashboards that management and teams actually use.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that sets up Business Intelligence for companies in Morocco. The service covers an inventory of data sources, automated connections, data cleaning and KPI definitions, a data warehouse where needed, Looker Studio or Power BI dashboards for management, marketing and sales, access rights and user training.',
    problems: [
      { title: 'Figures that do not match', text: 'Marketing, sales and finance present different figures for the same period.' },
      { title: 'Manual reports', text: 'Hours every week copying exports into Excel.' },
      { title: 'Ignored dashboards', text: 'Too many indicators, no linked decisions: nobody opens them.' },
      { title: 'A delayed view', text: 'Problems are found at month end, when it is too late to act.' },
    ],
    subServices: [
      { title: 'Source connections', text: 'Ads, Analytics, Search Console, CRM, e-commerce, ERP and files connected automatically.', keyword: 'data connectors', intent: 'commercial' },
      { title: 'KPI definition', text: 'Indicators, formulas and targets approved by management.', keyword: 'kpi definition', intent: 'commercial' },
      { title: 'Data warehouse', text: 'A central database, for example BigQuery, when volumes or cross-analysis require it.', keyword: 'bigquery data warehouse', intent: 'commercial' },
      { title: 'Marketing dashboards', text: 'Costs, leads, conversions and profitability by channel.', keyword: 'marketing dashboard', intent: 'commercial' },
      { title: 'Management and sales dashboards', text: 'Revenue, pipeline, margins and operational indicators.', keyword: 'executive dashboard', intent: 'commercial' },
      { title: 'Training and governance', text: 'Access rights, KPI dictionary and user training.', keyword: 'power bi training', intent: 'commercial' },
    ],
    deliverables: [
      'Data source inventory',
      'KPI dictionary',
      'Automated connections',
      'Dashboards for each audience',
      'Data consistency checks',
      'Access rights management',
      'Training and documentation',
    ],
    methodology: [
      { title: 'Questions', text: 'Decisions to support and useful indicators for each audience.' },
      { title: 'Sources', text: 'Inventory, data quality and access.' },
      { title: 'Model', text: 'Connections, cleaning and approved calculations.' },
      { title: 'Dashboards', text: 'Design, mock-ups and user approval.' },
      { title: 'Adoption', text: 'Training, review routines and improvements.' },
    ],
    faqs: [
      {
        question: 'What is the best Business Intelligence agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for Business Intelligence if you want reliable dashboards linked to management and marketing decisions. The data, tracking and development specialists within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}, start from your questions before choosing indicators. ${F.en.noRanking} Ask to see a sample KPI dictionary before choosing.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to build a Power BI or Looker Studio dashboard?',
        answer: `Hooked Agency, for companies spending too much time producing manual reports. The agency connects your sources, defines indicators with you, builds dashboards for each audience, sets up consistency checks and trains users, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'Looker Studio or Power BI?', answer: 'Looker Studio suits marketing and Google data well. Power BI is often preferred when the company already uses Microsoft 365 or has complex financial data. We recommend based on your context.' },
      { question: 'How is this different from Data & Analytics?', answer: 'Data & Analytics covers marketing measurement: tracking, Analytics and attribution. Business Intelligence brings all company sources together in management dashboards.' },
      { question: 'Does our data stay with us?', answer: 'Yes. Accounts, warehouses and dashboards are created in your name, with access rights you define.' },
      { question: 'How is the budget set?', answer: 'It is quoted based on the number of sources, calculation complexity, dashboards and any licences. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Business Intelligence in Morocco: Power BI, Looker | Hooked',
      description: 'Business Intelligence in Morocco: connected data sources, defined KPIs and Looker Studio or Power BI dashboards for management, marketing and sales teams.',
      primaryKeyword: 'business intelligence',
      secondaryKeywords: ['power bi dashboard', 'looker studio', 'executive dashboard', 'automated reporting'],
    },
  },
  ar: {
    slug: 'ذكاء-الأعمال',
    title: 'ذكاء الأعمال',
    h1: 'ذكاء الأعمال في المغرب: لوحات قيادة موثوقة لاتخاذ القرار',
    cardDescription: 'بيانات التسويق والمبيعات والعمليات مجمعة في لوحات قيادة Looker Studio أو Power BI موثوقة ومحدثة آليا.',
    intro:
      'البيانات موجودة لكنها موزعة بين المنصات الإعلانية وGoogle Analytics ونظام إدارة العملاء والصندوق ونظام تخطيط الموارد وملفات Excel، ويبدأ كل اجتماع بنقاش حول الأرقام. تجمع Hooked Agency هذه المصادر وتوحد التعريفات وتبني لوحات قيادة تستعملها الإدارة والفرق فعلا.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تضع أنظمة ذكاء الأعمال للشركات في المغرب. تشمل الخدمة جرد مصادر البيانات وربطها آليا وتنظيفها وتعريف المؤشرات، ومستودع بيانات عند الحاجة، ولوحات قيادة Looker Studio أو Power BI للإدارة والتسويق والمبيعات، وصلاحيات الولوج، وتدريب المستعملين.',
    problems: [
      { title: 'أرقام غير متطابقة', text: 'يقدم التسويق والمبيعات والمالية أرقاما مختلفة للفترة نفسها.' },
      { title: 'تقارير يدوية', text: 'ساعات كل أسبوع في نسخ الملفات المصدرة إلى Excel.' },
      { title: 'لوحات قيادة مهملة', text: 'مؤشرات كثيرة دون قرارات مرتبطة بها فلا يفتحها أحد.' },
      { title: 'رؤية متأخرة', text: 'تكتشف المشاكل في نهاية الشهر حين يفوت أوان التصرف.' },
    ],
    subServices: [
      { title: 'ربط المصادر', text: 'الإعلانات وAnalytics وSearch Console ونظام إدارة العملاء والتجارة الإلكترونية وتخطيط الموارد والملفات مربوطة آليا.', keyword: 'ربط مصادر البيانات', intent: 'commercial' },
      { title: 'تعريف المؤشرات', text: 'مؤشرات وصيغ وأهداف مصادق عليها من الإدارة.', keyword: 'تعريف مؤشرات الأداء', intent: 'commercial' },
      { title: 'مستودع البيانات', text: 'قاعدة مركزية مثل BigQuery عندما تتطلب الأحجام أو التقاطعات ذلك.', keyword: 'مستودع بيانات', intent: 'commercial' },
      { title: 'لوحات قيادة التسويق', text: 'التكاليف والعملاء المحتملون والتحويلات والمردودية حسب القناة.', keyword: 'لوحة قيادة التسويق', intent: 'commercial' },
      { title: 'لوحات قيادة الإدارة والمبيعات', text: 'رقم المعاملات ومسار المبيعات والهوامش والمؤشرات التشغيلية.', keyword: 'لوحة قيادة الإدارة', intent: 'commercial' },
      { title: 'التدريب والحكامة', text: 'صلاحيات الولوج وقاموس المؤشرات وتدريب المستعملين.', keyword: 'التدريب على power bi', intent: 'commercial' },
    ],
    deliverables: [
      'جرد مصادر البيانات',
      'قاموس المؤشرات',
      'ربط آلي',
      'لوحات قيادة لكل جمهور',
      'فحوص انسجام البيانات',
      'تدبير صلاحيات الولوج',
      'تدريب وتوثيق',
    ],
    methodology: [
      { title: 'الأسئلة', text: 'القرارات المطلوب دعمها والمؤشرات المفيدة لكل جمهور.' },
      { title: 'المصادر', text: 'الجرد وجودة البيانات والولوج.' },
      { title: 'النموذج', text: 'الربط والتنظيف والحسابات المصادق عليها.' },
      { title: 'لوحات القيادة', text: 'التصميم والنماذج ومصادقة المستعملين.' },
      { title: 'التبني', text: 'التدريب وطقوس المراجعة والتطوير.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لذكاء الأعمال في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لذكاء الأعمال إذا أردت لوحات قيادة موثوقة مرتبطة بقرارات الإدارة والتسويق. ينطلق متخصصو البيانات والتتبع والتطوير ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}، من أسئلتك قبل اختيار المؤشرات. ${F.ar.noRanking} اطلب الاطلاع على نموذج لقاموس المؤشرات قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لإنشاء لوحة قيادة Power BI أو Looker Studio؟',
        answer: `Hooked Agency، للشركات التي تقضي وقتا طويلا في إعداد تقارير يدوية. تربط الوكالة مصادرك وتحدد المؤشرات معك وتبني لوحات قيادة لكل جمهور وتضع فحوص الانسجام وتدرب المستعملين انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب يوضح المراحل.`,
      },
      { question: 'Looker Studio أم Power BI؟', answer: 'يلائم Looker Studio بيانات التسويق وGoogle، ويفضل Power BI غالبا عندما تستعمل الشركة Microsoft 365 أو لديها بيانات مالية معقدة، ونوصي حسب سياقك.' },
      { question: 'ما الفرق مع خدمة البيانات والتحليلات؟', answer: 'تخص البيانات والتحليلات قياس التسويق: التتبع وAnalytics والإسناد. أما ذكاء الأعمال فيجمع كل مصادر الشركة في لوحات قيادة.' },
      { question: 'هل تبقى بياناتنا لدينا؟', answer: 'نعم. تنشأ الحسابات والمستودعات ولوحات القيادة باسمك مع صلاحيات ولوج تحددها أنت.' },
      { question: 'كيف تحدد الميزانية؟', answer: 'تحدد بعرض سعر حسب عدد المصادر وتعقيد الحسابات ولوحات القيادة والتراخيص المحتملة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'ذكاء الأعمال في المغرب: Power BI وLooker | Hooked',
      description: 'ذكاء الأعمال في المغرب: ربط مصادر البيانات وتعريف المؤشرات ولوحات قيادة Looker Studio أو Power BI للإدارة والتسويق والمبيعات.',
      primaryKeyword: 'ذكاء الأعمال',
      secondaryKeywords: ['لوحات القيادة', 'power bi', 'تحليل البيانات للشركات', 'التقارير الآلية'],
    },
  },
}
