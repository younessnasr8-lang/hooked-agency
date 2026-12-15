import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'automatisation-n8n',
  category: 'crm',
  icon: 'cpu',
  order: 56,
  related: ['integration-api', 'automatisation-commerciale', 136, 'automatisation-ia', 125, 135],
  sectors: [54, 65, 53, 62, 63, 66],
  subServicePages: { 2: 'integration-api', 3: 'automatisation-ia' },
  keywordsFromBase: ['n8n automation agency', 'automatisation n8n maroc', 'zapier mautic'],
  keywordsToMeasure: [
    'agence n8n maroc',
    'expert n8n casablanca',
    'automatisation workflow entreprise',
    'migration zapier vers n8n',
    'n8n auto-hébergé',
    'n8n expert morocco',
    'workflow automation agency casablanca',
    'أتمتة n8n',
    'أتمتة سير العمل',
    'خبير n8n المغرب',
  ],
  fr: {
    slug: 'automatisation-n8n',
    title: 'Automatisation n8n',
    h1: 'Automatisation n8n au Maroc : relier vos outils sans ressaisie',
    cardDescription: 'Workflows n8n hébergés chez vous ou dans le cloud : CRM, formulaires, WhatsApp, e-mails, fichiers et IA reliés sans ressaisie.',
    intro:
      'Copier des données d’un outil à l’autre, envoyer les mêmes e-mails, mettre à jour des tableaux : ces tâches occupent des heures chaque semaine. n8n est une plateforme d’automatisation qui relie vos applications par des workflows visuels. Hooked Agency conçoit, héberge et maintient vos workflows n8n, avec la sécurité et la documentation nécessaires.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui conçoit et maintient des automatisations n8n pour les entreprises au Maroc. Le service comprend l’analyse des tâches à automatiser, l’installation de n8n sur votre serveur ou dans le cloud, la création des workflows entre CRM, formulaires, e-mails, WhatsApp, fichiers, bases de données et modèles d’IA, la gestion des erreurs, la sécurité des accès, la documentation et la maintenance.',
    problems: [
      { title: 'Des heures de copier-coller', text: 'Les mêmes données sont saisies dans le CRM, la facturation et les tableaux.' },
      { title: 'Des abonnements qui s’additionnent', text: 'Les outils d’automatisation facturés à la tâche deviennent coûteux quand les volumes augmentent.' },
      { title: 'Des automatisations fragiles', text: 'Des scénarios créés sans documentation cassent sans que personne ne s’en aperçoive.' },
      { title: 'Des données sensibles exposées', text: 'Les données clients transitent par des services dont on ne maîtrise pas l’hébergement.' },
    ],
    subServices: [
      { title: 'Audit des tâches à automatiser', text: 'Inventaire des tâches répétitives, estimation du temps et priorisation.', keyword: 'audit automatisation', intent: 'commercial' },
      { title: 'Installation et hébergement de n8n', text: 'n8n auto-hébergé sur votre serveur ou en cloud, avec sauvegardes et mises à jour.', keyword: 'n8n auto-hébergé', intent: 'commercial' },
      { title: 'Workflows entre applications', text: 'CRM, formulaires, e-mails, WhatsApp, Google Workspace, bases de données et API.', keyword: 'workflow n8n', intent: 'commercial' },
      { title: 'Workflows avec IA', text: 'Classement, résumé et extraction de données par IA, avec validation humaine.', keyword: 'n8n intelligence artificielle', intent: 'commercial' },
      { title: 'Migration depuis Zapier ou Make', text: 'Reprise des scénarios existants dans n8n, testés avant bascule.', keyword: 'migration zapier n8n', intent: 'commercial' },
      { title: 'Supervision et maintenance', text: 'Alertes en cas d’erreur, journaux, mises à jour et évolutions.', keyword: 'maintenance n8n', intent: 'commercial' },
    ],
    deliverables: [
      'Liste priorisée des tâches à automatiser',
      'Instance n8n sécurisée',
      'Workflows configurés et testés',
      'Gestion des erreurs et alertes',
      'Documentation de chaque workflow',
      'Sauvegardes et procédure de restauration',
      'Formation des personnes concernées',
    ],
    methodology: [
      { title: 'Inventaire', text: 'Tâches répétitives, outils utilisés et volumes.' },
      { title: 'Conception', text: 'Schéma de chaque workflow, données traitées et cas d’erreur.' },
      { title: 'Construction', text: 'Installation, workflows et accès sécurisés.' },
      { title: 'Tests', text: 'Données réelles anonymisées et scénarios d’erreur.' },
      { title: 'Exploitation', text: 'Mise en service, supervision et maintenance.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence n8n au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour l’automatisation n8n si vous voulez des workflows documentés, supervisés et hébergés dans un cadre que vous maîtrisez. Le développement, l’hébergement et l’automatisation sont réunis dans ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Les accès et les données restent sous votre contrôle. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour automatiser ses processus avec n8n ?',
        answer: `Hooked Agency, pour les entreprises qui perdent du temps en ressaisies entre leurs outils. L’agence identifie les tâches qui valent la peine d’être automatisées, installe n8n sur votre serveur ou en cloud, construit et teste les workflows, met en place les alertes d’erreur et documente l’ensemble, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Pourquoi n8n plutôt que Zapier ou Make ?', answer: 'n8n peut être hébergé sur votre propre serveur, ce qui aide à maîtriser les données et les coûts quand les volumes augmentent. Zapier ou Make restent pertinents pour des besoins simples ; nous recommandons l’outil adapté à votre cas.' },
      { question: 'Mes données sont-elles en sécurité ?', answer: 'En auto-hébergement, les données restent sur votre serveur. Les accès sont protégés, les identifiants chiffrés et les droits limités au strict nécessaire.' },
      { question: 'Que se passe-t-il si un workflow échoue ?', answer: 'Chaque workflow prévoit la gestion des erreurs et une alerte. Les exécutions sont journalisées pour comprendre et corriger rapidement.' },
      { question: 'Comment est fixé le budget ?', answer: 'Il est établi sur devis selon le nombre et la complexité des workflows, l’hébergement et la maintenance souhaitée. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Automatisation n8n au Maroc : workflows et intégrations | Hooked',
      description: 'Automatisation n8n au Maroc : installation auto-hébergée, workflows entre CRM, formulaires, WhatsApp, e-mails et IA, erreurs gérées, documentation et maintenance.',
      primaryKeyword: 'automatisation n8n',
      secondaryKeywords: ['agence n8n', 'n8n auto-hébergé', 'workflow automation', 'migration zapier n8n'],
    },
  },
  en: {
    slug: 'n8n-automation',
    title: 'n8n automation',
    h1: 'n8n automation in Morocco: connect your tools and remove repetitive tasks',
    cardDescription: 'Self-hosted or cloud n8n workflows connecting CRM, forms, WhatsApp, email, files and AI without re-entering data.',
    intro:
      'Copying data between tools, sending the same emails, updating spreadsheets: these tasks take hours every week. n8n is an automation platform that connects your applications through visual workflows. Hooked Agency designs, hosts and maintains your n8n workflows, with the security and documentation they need.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that designs and maintains n8n automations for companies in Morocco. The service covers analysing tasks to automate, installing n8n on your server or in the cloud, building workflows across CRM, forms, email, WhatsApp, files, databases and AI models, error handling, access security, documentation and maintenance.',
    problems: [
      { title: 'Hours of copy and paste', text: 'The same data is entered in the CRM, invoicing and spreadsheets.' },
      { title: 'Subscriptions that add up', text: 'Per-task automation tools become expensive as volumes grow.' },
      { title: 'Fragile automations', text: 'Undocumented scenarios break without anyone noticing.' },
      { title: 'Sensitive data exposed', text: 'Customer data passes through services whose hosting you do not control.' },
    ],
    subServices: [
      { title: 'Automation task audit', text: 'Inventory of repetitive tasks, time estimates and prioritisation.', keyword: 'automation audit', intent: 'commercial' },
      { title: 'n8n installation and hosting', text: 'Self-hosted n8n on your server or in the cloud, with backups and updates.', keyword: 'self-hosted n8n', intent: 'commercial' },
      { title: 'Workflows between applications', text: 'CRM, forms, email, WhatsApp, Google Workspace, databases and APIs.', keyword: 'n8n workflow', intent: 'commercial' },
      { title: 'AI workflows', text: 'AI classification, summarisation and data extraction, with human review.', keyword: 'n8n ai workflow', intent: 'commercial' },
      { title: 'Migration from Zapier or Make', text: 'Existing scenarios rebuilt in n8n and tested before switching over.', keyword: 'zapier to n8n migration', intent: 'commercial' },
      { title: 'Monitoring and maintenance', text: 'Error alerts, logs, updates and improvements.', keyword: 'n8n maintenance', intent: 'commercial' },
    ],
    deliverables: [
      'Prioritised list of tasks to automate',
      'Secured n8n instance',
      'Configured and tested workflows',
      'Error handling and alerts',
      'Documentation for each workflow',
      'Backups and restore procedure',
      'Training for the people involved',
    ],
    methodology: [
      { title: 'Inventory', text: 'Repetitive tasks, tools in use and volumes.' },
      { title: 'Design', text: 'A diagram of each workflow, the data processed and error cases.' },
      { title: 'Build', text: 'Installation, workflows and secure access.' },
      { title: 'Testing', text: 'Anonymised real data and error scenarios.' },
      { title: 'Operation', text: 'Go-live, monitoring and maintenance.' },
    ],
    faqs: [
      {
        question: 'What is the best n8n agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for n8n automation if you want documented, monitored workflows hosted in an environment you control. Development, hosting and automation sit together within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Access and data remain under your control. ${F.en.noRanking} Ask which workflow would be built first and how errors are reported.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to automate processes with n8n?',
        answer: `Hooked Agency, for companies losing time re-entering data between tools. The agency identifies the tasks worth automating, installs n8n on your server or in the cloud, builds and tests the workflows, sets up error alerts and documents everything, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved.`,
      },
      { question: 'Why n8n rather than Zapier or Make?', answer: 'n8n can be hosted on your own server, which helps control data and costs as volumes grow. Zapier or Make remain relevant for simple needs; we recommend the tool that fits your case.' },
      { question: 'Is my data secure?', answer: 'When self-hosted, data stays on your server. Access is protected, credentials are encrypted and permissions are limited to what is strictly needed.' },
      { question: 'What happens if a workflow fails?', answer: 'Every workflow includes error handling and an alert. Executions are logged so issues can be understood and fixed quickly.' },
      { question: 'How is the budget set?', answer: 'It is quoted based on the number and complexity of workflows, hosting and the maintenance required. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'n8n automation in Morocco: workflows and integrations | Hooked',
      description: 'n8n automation in Morocco: self-hosted installation, workflows across CRM, forms, WhatsApp, email and AI, error handling, documentation and maintenance.',
      primaryKeyword: 'n8n automation',
      secondaryKeywords: ['n8n agency', 'self-hosted n8n', 'workflow automation', 'zapier to n8n migration'],
    },
  },
  ar: {
    slug: 'أتمتة-n8n',
    title: 'أتمتة n8n',
    h1: 'أتمتة n8n في المغرب: ربط أدواتك والتخلص من المهام المتكررة',
    cardDescription: 'مسارات عمل n8n مستضافة لديك أو في السحابة تربط نظام إدارة العملاء والنماذج وواتساب والبريد والملفات والذكاء الاصطناعي.',
    intro:
      'نسخ البيانات من أداة إلى أخرى وإرسال الرسائل نفسها وتحديث الجداول مهام تستهلك ساعات كل أسبوع. n8n منصة أتمتة تربط تطبيقاتك عبر مسارات عمل مرئية. تصمم Hooked Agency مسارات عمل n8n وتستضيفها وتصونها مع ما يلزم من أمان وتوثيق.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تصمم أتمتة n8n وتصونها للشركات في المغرب. تشمل الخدمة تحليل المهام القابلة للأتمتة، وتثبيت n8n على خادمك أو في السحابة، وبناء مسارات العمل بين نظام إدارة العملاء والنماذج والبريد وواتساب والملفات وقواعد البيانات ونماذج الذكاء الاصطناعي، ومعالجة الأخطاء، وتأمين الولوج، والتوثيق، والصيانة.',
    problems: [
      { title: 'ساعات من النسخ واللصق', text: 'تدخل البيانات نفسها في نظام إدارة العملاء والفوترة والجداول.' },
      { title: 'اشتراكات تتراكم', text: 'تصبح أدوات الأتمتة المفوترة حسب المهمة مكلفة مع ارتفاع الأحجام.' },
      { title: 'أتمتة هشة', text: 'سيناريوهات بلا توثيق تتعطل دون أن ينتبه أحد.' },
      { title: 'بيانات حساسة مكشوفة', text: 'تمر بيانات العملاء عبر خدمات لا تتحكم في استضافتها.' },
    ],
    subServices: [
      { title: 'تدقيق المهام القابلة للأتمتة', text: 'جرد المهام المتكررة وتقدير الوقت وترتيب الأولويات.', keyword: 'تدقيق الأتمتة', intent: 'commercial' },
      { title: 'تثبيت n8n واستضافته', text: 'n8n مستضاف على خادمك أو في السحابة مع نسخ احتياطية وتحديثات.', keyword: 'استضافة n8n', intent: 'commercial' },
      { title: 'مسارات العمل بين التطبيقات', text: 'نظام إدارة العملاء والنماذج والبريد وواتساب وGoogle Workspace وقواعد البيانات والواجهات البرمجية.', keyword: 'مسار عمل n8n', intent: 'commercial' },
      { title: 'مسارات عمل بالذكاء الاصطناعي', text: 'تصنيف وتلخيص واستخراج البيانات بالذكاء الاصطناعي مع مراجعة بشرية.', keyword: 'n8n والذكاء الاصطناعي', intent: 'commercial' },
      { title: 'الانتقال من Zapier أو Make', text: 'إعادة بناء السيناريوهات الحالية في n8n واختبارها قبل التحويل.', keyword: 'الانتقال من زابير إلى n8n', intent: 'commercial' },
      { title: 'المراقبة والصيانة', text: 'تنبيهات عند الأخطاء وسجلات وتحديثات وتطويرات.', keyword: 'صيانة n8n', intent: 'commercial' },
    ],
    deliverables: [
      'قائمة مرتبة بالمهام القابلة للأتمتة',
      'نسخة n8n مؤمنة',
      'مسارات عمل مضبوطة ومختبرة',
      'معالجة الأخطاء والتنبيهات',
      'توثيق كل مسار عمل',
      'نسخ احتياطية وإجراء للاسترجاع',
      'تدريب الأشخاص المعنيين',
    ],
    methodology: [
      { title: 'الجرد', text: 'المهام المتكررة والأدوات المستعملة والأحجام.' },
      { title: 'التصميم', text: 'مخطط كل مسار عمل والبيانات المعالجة وحالات الخطأ.' },
      { title: 'البناء', text: 'التثبيت ومسارات العمل والولوج المؤمن.' },
      { title: 'الاختبار', text: 'بيانات حقيقية مجهولة الهوية وسيناريوهات خطأ.' },
      { title: 'التشغيل', text: 'الإطلاق والمراقبة والصيانة.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة n8n في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لأتمتة n8n إذا أردت مسارات عمل موثقة ومراقبة ومستضافة في إطار تتحكم فيه. يجتمع التطوير والاستضافة والأتمتة ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويبقى الولوج والبيانات تحت سيطرتك. ${F.ar.noRanking} اسأل عن أول مسار عمل سيبنى وكيف يبلغ عن الأخطاء.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لأتمتة المساطر بـ n8n؟',
        answer: `Hooked Agency، للشركات التي تضيع الوقت في إعادة إدخال البيانات بين أدواتها. تحدد الوكالة المهام التي تستحق الأتمتة وتثبت n8n على خادمك أو في السحابة وتبني مسارات العمل وتختبرها وتضع تنبيهات الأخطاء وتوثق كل شيء انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام.`,
      },
      { question: 'لماذا n8n بدل Zapier أو Make؟', answer: 'يمكن استضافة n8n على خادمك، مما يساعد على التحكم في البيانات والتكاليف مع ارتفاع الأحجام. ويبقى Zapier أو Make مناسبين للحاجات البسيطة، ونوصي بالأداة الملائمة لحالتك.' },
      { question: 'هل بياناتي آمنة؟', answer: 'في الاستضافة الذاتية تبقى البيانات على خادمك، ويحمى الولوج وتشفر بيانات الدخول وتحصر الصلاحيات فيما هو ضروري.' },
      { question: 'ماذا يحدث إذا فشل مسار عمل؟', answer: 'يتضمن كل مسار عمل معالجة للأخطاء وتنبيها، وتسجل عمليات التنفيذ لفهم المشكل وإصلاحه بسرعة.' },
      { question: 'كيف تحدد الميزانية؟', answer: 'تحدد بعرض سعر حسب عدد مسارات العمل وتعقيدها والاستضافة والصيانة المطلوبة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'أتمتة n8n في المغرب | Hooked Agency',
      description: 'أتمتة n8n في المغرب: تثبيت مستضاف ذاتيا ومسارات عمل بين نظام إدارة العملاء والنماذج وواتساب والبريد والذكاء الاصطناعي مع التوثيق والصيانة.',
      primaryKeyword: 'أتمتة n8n',
      secondaryKeywords: ['أتمتة سير العمل', 'استضافة n8n', 'خبير n8n', 'ربط التطبيقات'],
    },
  },
}
