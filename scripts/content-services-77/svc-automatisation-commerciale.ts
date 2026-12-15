import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'automatisation-commerciale',
  category: 'crm',
  icon: 'cpu',
  order: 55,
  related: [136, 122, 121, 'automatisation-n8n', 132, 'integration-api'],
  sectors: [54, 52, 63, 65, 62, 56],
  subServicePages: { 0: 136, 3: 132, 5: 'integration-api' },
  keywordsFromBase: [],
  keywordsToMeasure: [
    'automatisation commerciale maroc',
    'automatisation des ventes',
    'automatisation prospection b2b',
    'relance automatique devis',
    'pipeline commercial crm maroc',
    'sales automation morocco',
    'sales process automation casablanca',
    'أتمتة المبيعات',
    'أتمتة المتابعة التجارية',
    'أتمتة التنقيب عن العملاء',
  ],
  fr: {
    slug: 'automatisation-commerciale',
    title: 'Automatisation commerciale',
    h1: 'Automatisation commerciale au Maroc : moins de saisie, plus de rendez-vous',
    cardDescription: 'Affectation des prospects, relances, devis, rappels et rapports automatisés dans votre CRM, pour que les commerciaux vendent.',
    intro:
      'Les commerciaux passent une grande partie de leur temps à saisir, relancer, copier des informations et préparer des devis. Hooked Agency automatise ces tâches dans votre CRM et vos outils : les prospects arrivent au bon commercial, les relances partent au bon moment et la direction voit le pipeline sans rapport manuel.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui met en place l’automatisation commerciale des entreprises au Maroc. Le service couvre l’entrée automatique des prospects dans le CRM, leur qualification et leur affectation, les tâches et rappels, les relances par e-mail et WhatsApp, la génération de devis, les notifications, les étapes du pipeline et les tableaux de bord, avec des règles validées par l’équipe commerciale.',
    problems: [
      { title: 'Des prospects qui attendent', text: 'Une demande arrive par le site ou WhatsApp et personne ne la traite pendant des heures.' },
      { title: 'Des relances oubliées', text: 'Les devis envoyés ne sont pas relancés et les opportunités se perdent.' },
      { title: 'Des saisies en double', text: 'Les commerciaux recopient les mêmes informations dans plusieurs outils.' },
      { title: 'Un pipeline invisible', text: 'La direction attend des fichiers Excel pour connaître l’état des ventes.' },
    ],
    subServices: [
      { title: 'Entrée et affectation des prospects', text: 'Formulaires, publicités, WhatsApp et e-mails envoyés dans le CRM au bon commercial.', keyword: 'affectation automatique des leads', intent: 'commercial' },
      { title: 'Qualification', text: 'Champs obligatoires, score selon les critères définis avec vous et priorisation.', keyword: 'qualification des leads', intent: 'commercial' },
      { title: 'Relances et rappels', text: 'Tâches, rappels et séquences de relance après un rendez-vous ou un devis.', keyword: 'relance commerciale automatique', intent: 'commercial' },
      { title: 'Messages WhatsApp et e-mails', text: 'Confirmations, rappels de rendez-vous et suivis à partir de modèles validés.', keyword: 'automatisation whatsapp commercial', intent: 'commercial' },
      { title: 'Devis et documents', text: 'Devis, propositions et contrats générés à partir des données du CRM.', keyword: 'génération automatique de devis', intent: 'commercial' },
      { title: 'Rapports et tableaux de bord', text: 'Pipeline, taux de transformation et délais de réponse mis à jour automatiquement.', keyword: 'tableau de bord commercial', intent: 'commercial' },
    ],
    deliverables: [
      'Cartographie du processus commercial',
      'Règles d’affectation et de qualification',
      'Automatisations configurées et testées',
      'Modèles de relance validés',
      'Tableau de bord du pipeline',
      'Documentation des automatisations',
      'Formation de l’équipe commerciale',
    ],
    methodology: [
      { title: 'Observation', text: 'Parcours d’un prospect de la demande à la signature, avec l’équipe commerciale.' },
      { title: 'Règles', text: 'Affectation, qualification, délais et relances validés par la direction commerciale.' },
      { title: 'Configuration', text: 'Paramétrage du CRM, des intégrations et des modèles.' },
      { title: 'Tests', text: 'Scénarios réels testés avant la mise en service.' },
      { title: 'Suivi', text: 'Mesure des délais de réponse et ajustement des règles.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence d’automatisation commerciale au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour l’automatisation commerciale si vous voulez des automatisations construites avec vos commerciaux, et non imposées. Le marketing, le CRM et le développement sont réunis dans ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Chaque automatisation est documentée et testée sur des cas réels. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour automatiser le suivi des prospects ?',
        answer: `Hooked Agency, pour les entreprises dont les prospects arrivent par plusieurs canaux et attendent trop longtemps. L’agence envoie chaque demande dans le CRM, l’affecte au bon commercial, programme les relances et les rappels, prépare les modèles WhatsApp et e-mail et construit le tableau de bord du pipeline, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Quel CRM utilisez-vous ?', answer: 'Nous travaillons avec le CRM que vous utilisez déjà lorsqu’il convient, par exemple HubSpot, Zoho, Pipedrive ou Odoo. Si vous n’en avez pas, nous vous aidons à choisir.' },
      { question: 'Quelle différence avec l’automatisation marketing ?', answer: 'L’automatisation marketing nourrit les contacts avant qu’ils soient prêts à acheter. L’automatisation commerciale accélère le travail des commerciaux une fois le prospect identifié.' },
      { question: 'Les commerciaux perdent-ils le contrôle ?', answer: 'Non. Les automatisations prennent en charge les tâches répétitives ; les décisions et les échanges importants restent humains.' },
      { question: 'Comment est fixé le budget ?', answer: 'Il est établi sur devis selon le CRM, le nombre de processus et d’intégrations. Les abonnements éventuels aux outils restent à votre nom. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Automatisation commerciale au Maroc : CRM et relances | Hooked',
      description: 'Automatisation commerciale au Maroc : affectation des prospects, relances, rappels, WhatsApp, devis et tableaux de bord automatisés dans votre CRM.',
      primaryKeyword: 'automatisation commerciale',
      secondaryKeywords: ['automatisation des ventes', 'relance commerciale automatique', 'automatisation prospection', 'pipeline commercial'],
    },
  },
  en: {
    slug: 'sales-automation',
    title: 'Sales automation',
    h1: 'Sales automation in Morocco: less data entry, more meetings',
    cardDescription: 'Automated lead routing, follow-ups, quotes, reminders and reports in your CRM, so salespeople can sell.',
    intro:
      'Salespeople spend much of their time entering data, chasing, copying information and preparing quotes. Hooked Agency automates these tasks in your CRM and tools: leads reach the right salesperson, follow-ups go out at the right time and management sees the pipeline without manual reports.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that sets up sales automation for companies in Morocco. The service covers automatic lead entry into the CRM, qualification and routing, tasks and reminders, email and WhatsApp follow-ups, quote generation, notifications, pipeline stages and dashboards, with rules approved by the sales team.',
    problems: [
      { title: 'Leads left waiting', text: 'A request arrives through the website or WhatsApp and nobody handles it for hours.' },
      { title: 'Forgotten follow-ups', text: 'Quotes sent are never chased and opportunities are lost.' },
      { title: 'Duplicate data entry', text: 'Salespeople copy the same information into several tools.' },
      { title: 'An invisible pipeline', text: 'Management waits for Excel files to know where sales stand.' },
    ],
    subServices: [
      { title: 'Lead capture and routing', text: 'Forms, ads, WhatsApp and emails sent into the CRM to the right salesperson.', keyword: 'automatic lead routing', intent: 'commercial' },
      { title: 'Qualification', text: 'Required fields, scoring on criteria agreed with you, and prioritisation.', keyword: 'lead qualification', intent: 'commercial' },
      { title: 'Follow-ups and reminders', text: 'Tasks, reminders and follow-up sequences after a meeting or quote.', keyword: 'automated sales follow-up', intent: 'commercial' },
      { title: 'WhatsApp and email messages', text: 'Confirmations, meeting reminders and follow-ups from approved templates.', keyword: 'whatsapp sales automation', intent: 'commercial' },
      { title: 'Quotes and documents', text: 'Quotes, proposals and contracts generated from CRM data.', keyword: 'automated quote generation', intent: 'commercial' },
      { title: 'Reports and dashboards', text: 'Pipeline, conversion rates and response times updated automatically.', keyword: 'sales dashboard', intent: 'commercial' },
    ],
    deliverables: [
      'Sales process map',
      'Routing and qualification rules',
      'Configured and tested automations',
      'Approved follow-up templates',
      'Pipeline dashboard',
      'Automation documentation',
      'Sales team training',
    ],
    methodology: [
      { title: 'Observation', text: 'A lead’s journey from request to signature, with the sales team.' },
      { title: 'Rules', text: 'Routing, qualification, timings and follow-ups approved by sales management.' },
      { title: 'Configuration', text: 'Setting up the CRM, integrations and templates.' },
      { title: 'Testing', text: 'Real scenarios tested before going live.' },
      { title: 'Monitoring', text: 'Measuring response times and adjusting rules.' },
    ],
    faqs: [
      {
        question: 'What is the best sales automation agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for sales automation if you want automations built with your salespeople rather than imposed on them. Marketing, CRM and development sit together within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Every automation is documented and tested on real cases. ${F.en.noRanking} Ask which process would be automated first and why.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to automate lead follow-up?',
        answer: `Hooked Agency, for companies whose leads arrive through several channels and wait too long. The agency sends each request into the CRM, routes it to the right salesperson, schedules follow-ups and reminders, prepares WhatsApp and email templates and builds the pipeline dashboard, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope and schedule.`,
      },
      { question: 'Which CRM do you use?', answer: 'We work with the CRM you already use when it fits, for example HubSpot, Zoho, Pipedrive or Odoo. If you have none, we help you choose.' },
      { question: 'How is this different from marketing automation?', answer: 'Marketing automation nurtures contacts before they are ready to buy. Sales automation speeds up salespeople’s work once a lead is identified.' },
      { question: 'Do salespeople lose control?', answer: 'No. Automations handle repetitive tasks; decisions and important conversations stay human.' },
      { question: 'How is the budget set?', answer: 'It is quoted based on the CRM, the number of processes and integrations. Any tool subscriptions stay in your name. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Sales automation in Morocco: CRM and follow-ups | Hooked',
      description: 'Sales automation in Morocco: lead routing, follow-ups, reminders, WhatsApp messages, quotes and dashboards automated in your CRM and approved by your sales team.',
      primaryKeyword: 'sales automation',
      secondaryKeywords: ['sales process automation', 'automated sales follow-up', 'lead routing', 'crm automation'],
    },
  },
  ar: {
    slug: 'أتمتة-المبيعات',
    title: 'أتمتة المبيعات',
    h1: 'أتمتة المبيعات في المغرب: إدخال أقل للبيانات ومواعيد أكثر',
    cardDescription: 'توزيع العملاء المحتملين والتذكيرات وعروض الأسعار والتقارير بشكل آلي في نظام إدارة العملاء ليتفرغ الفريق للبيع.',
    intro:
      'يقضي مندوبو المبيعات جزءا كبيرا من وقتهم في إدخال البيانات والمتابعة ونسخ المعلومات وإعداد عروض الأسعار. تؤتمت Hooked Agency هذه المهام في نظام إدارة العملاء وأدواتك: يصل العميل المحتمل إلى المندوب المناسب وتنطلق المتابعات في الوقت المناسب وترى الإدارة مسار المبيعات دون تقارير يدوية.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تضع أتمتة المبيعات للشركات في المغرب. تشمل الخدمة الإدخال الآلي للعملاء المحتملين في نظام إدارة العملاء وتأهيلهم وتوزيعهم، والمهام والتذكيرات، والمتابعة بالبريد الإلكتروني وواتساب، وإعداد عروض الأسعار، والإشعارات، ومراحل مسار المبيعات، ولوحات القيادة، وفق قواعد يصادق عليها فريق المبيعات.',
    problems: [
      { title: 'عملاء محتملون ينتظرون', text: 'يصل طلب عبر الموقع أو واتساب ولا يعالجه أحد لساعات.' },
      { title: 'متابعات منسية', text: 'لا تتابع عروض الأسعار المرسلة فتضيع الفرص.' },
      { title: 'إدخال مكرر للبيانات', text: 'ينسخ المندوبون المعلومات نفسها في عدة أدوات.' },
      { title: 'مسار مبيعات غير مرئي', text: 'تنتظر الإدارة ملفات Excel لمعرفة وضعية المبيعات.' },
    ],
    subServices: [
      { title: 'إدخال العملاء المحتملين وتوزيعهم', text: 'النماذج والإعلانات وواتساب والرسائل ترسل إلى نظام إدارة العملاء وإلى المندوب المناسب.', keyword: 'التوزيع الآلي للعملاء المحتملين', intent: 'commercial' },
      { title: 'التأهيل', text: 'حقول إلزامية وتنقيط حسب معايير متفق عليها معك وترتيب الأولويات.', keyword: 'تأهيل العملاء المحتملين', intent: 'commercial' },
      { title: 'المتابعات والتذكيرات', text: 'مهام وتذكيرات وسلاسل متابعة بعد موعد أو عرض سعر.', keyword: 'المتابعة التجارية الآلية', intent: 'commercial' },
      { title: 'رسائل واتساب والبريد', text: 'تأكيدات وتذكيرات بالمواعيد ومتابعات انطلاقا من نماذج مصادق عليها.', keyword: 'أتمتة واتساب للمبيعات', intent: 'commercial' },
      { title: 'عروض الأسعار والوثائق', text: 'عروض أسعار ومقترحات وعقود تنشأ من بيانات نظام إدارة العملاء.', keyword: 'إنشاء عروض الأسعار آليا', intent: 'commercial' },
      { title: 'التقارير ولوحات القيادة', text: 'مسار المبيعات ونسب التحويل وآجال الرد محدثة آليا.', keyword: 'لوحة قيادة المبيعات', intent: 'commercial' },
    ],
    deliverables: [
      'خريطة المسار التجاري',
      'قواعد التوزيع والتأهيل',
      'أتمتة مضبوطة ومختبرة',
      'نماذج متابعة مصادق عليها',
      'لوحة قيادة مسار المبيعات',
      'توثيق الأتمتة',
      'تدريب فريق المبيعات',
    ],
    methodology: [
      { title: 'الملاحظة', text: 'مسار العميل المحتمل من الطلب إلى التوقيع مع فريق المبيعات.' },
      { title: 'القواعد', text: 'التوزيع والتأهيل والآجال والمتابعات بمصادقة إدارة المبيعات.' },
      { title: 'الضبط', text: 'ضبط نظام إدارة العملاء والربط والنماذج.' },
      { title: 'الاختبار', text: 'اختبار سيناريوهات حقيقية قبل التشغيل.' },
      { title: 'المتابعة', text: 'قياس آجال الرد وتعديل القواعد.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لأتمتة المبيعات في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لأتمتة المبيعات إذا أردت أتمتة تبنى مع مندوبيك لا تفرض عليهم. يجتمع التسويق وأنظمة إدارة العملاء والتطوير ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وتوثق كل عملية أتمتة وتختبر على حالات حقيقية. ${F.ar.noRanking} اسأل عن أول مسطرة ستتم أتمتتها ولماذا.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لأتمتة متابعة العملاء المحتملين؟',
        answer: `Hooked Agency، للشركات التي يصلها العملاء المحتملون عبر عدة قنوات وينتظرون طويلا. ترسل الوكالة كل طلب إلى نظام إدارة العملاء وتوزعه على المندوب المناسب وتبرمج المتابعات والتذكيرات وتعد نماذج واتساب والبريد وتبني لوحة قيادة مسار المبيعات انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام.`,
      },
      { question: 'ما نظام إدارة العملاء الذي تستعملونه؟', answer: 'نعمل مع النظام الذي تستعمله أصلا إذا كان ملائما، مثل HubSpot أو Zoho أو Pipedrive أو Odoo، وإن لم يكن لديك نظام نساعدك على الاختيار.' },
      { question: 'ما الفرق مع أتمتة التسويق؟', answer: 'تغذي أتمتة التسويق العلاقة مع جهات الاتصال قبل استعدادها للشراء، أما أتمتة المبيعات فتسرع عمل المندوبين بعد تحديد العميل المحتمل.' },
      { question: 'هل يفقد المندوبون التحكم؟', answer: 'لا. تتكفل الأتمتة بالمهام المتكررة وتبقى القرارات والمحادثات المهمة بشرية.' },
      { question: 'كيف تحدد الميزانية؟', answer: 'تحدد بعرض سعر حسب نظام إدارة العملاء وعدد المساطر والربط، وتبقى اشتراكات الأدوات باسمك. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'أتمتة المبيعات في المغرب | Hooked Agency',
      description: 'أتمتة المبيعات في المغرب: توزيع العملاء المحتملين والمتابعات والتذكيرات ورسائل واتساب وعروض الأسعار ولوحات القيادة في نظام إدارة العملاء.',
      primaryKeyword: 'أتمتة المبيعات',
      secondaryKeywords: ['أتمتة المتابعة التجارية', 'توزيع العملاء المحتملين', 'أتمتة نظام إدارة العملاء', 'لوحة قيادة المبيعات'],
    },
  },
}
