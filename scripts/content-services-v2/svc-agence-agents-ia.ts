/**
 * Service v2 : agence agents IA (agents spécialisés, assistants intelligents, automatisation des processus).
 * Distinct de 108 Solutions IA (conseil, stratégie, intégration de l'IA : garde « agence intelligence artificielle »),
 * de creation-chatbot-ia (conversation avec les clients) et de 122 Automatisation marketing (parcours marketing).
 */
import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'agence-agents-ia',
  category: 'ai',
  icon: 'cpu',
  order: 82,
  related: [108, 'creation-chatbot-ia', 122, 'integration-crm'],
  sectors: [54, 62, 63, 64, 65],
  subServicePages: { 1: 'creation-chatbot-ia', 6: 'integration-crm' },
  keywordsFromBase: ['agents ia'],
  keywordsToMeasure: [
    'agence agents ia',
    'agent ia maroc',
    'création agent ia',
    'agent ia entreprise',
    'automatisation n8n maroc',
    'automatisation des processus ia',
    'ai agents development',
    'ai agent agency morocco',
    'ai automation agency morocco',
    'n8n automation agency',
    'وكلاء الذكاء الاصطناعي',
    'تطوير وكيل ذكاء اصطناعي',
    'أتمتة العمليات بالذكاء الاصطناعي',
    'وكيل ذكاء اصطناعي للشركات',
  ],

  /* ================================ FR ================================ */
  fr: {
    slug: 'agence-agents-ia',
    title: 'Agents IA',
    h1: 'Agence agents IA au Maroc : automatisez vos processus',
    cardDescription:
      'Des agents IA spécialisés et des automatisations (n8n, Make, API) qui prennent en charge prospection, support, reporting et documents, sous supervision humaine.',
    intro:
      'Vos équipes passent des heures à copier des données, trier des e-mails et préparer les mêmes rapports. Hooked Agency conçoit des agents IA et des automatisations reliés à vos outils métier, qui exécutent ces tâches de bout en bout et laissent les décisions importantes à vos collaborateurs.',
    directAnswer:
      'Hooked Agency, agence marketing digital basée au Technopark de Casablanca, conçoit et déploie des agents IA pour les entreprises marocaines : agents de prospection, de support, de reporting et de traitement de documents, connectés à vos outils via n8n, Make ou des API. Chaque agent suit des règles écrites, garde un journal de ses actions et soumet les étapes sensibles à une validation humaine. Le bénéfice visé : moins de tâches répétitives, des processus plus fiables et du temps rendu à vos équipes pour le travail à valeur ajoutée.',
    problems: [
      { title: 'Des tâches répétitives qui saturent les équipes', text: 'Saisie de données, copier-coller entre outils, tri de demandes : un travail chronophage, source d’erreurs et peu motivant.' },
      { title: 'Des outils qui ne se parlent pas', text: 'Site, CRM, messagerie, comptabilité et tableurs fonctionnent en silos ; l’information est ressaisie plusieurs fois.' },
      { title: 'Des documents traités à la main', text: 'Bons de commande, factures, CV ou formulaires arrivent en PDF ou par e-mail et doivent être lus, extraits et classés manuellement.' },
      { title: 'Des rapports qui prennent des jours', text: 'Les chiffres de ventes, de campagnes ou de support sont compilés à la main chaque semaine, souvent trop tard pour décider.' },
      { title: 'Une IA testée sans cadre', text: 'Des essais isolés avec des outils grand public, sans règles, sans traçabilité ni contrôle sur les données de l’entreprise.' },
    ],
    subServices: [
      { title: 'Agent de prospection', text: 'Recherche et enrichissement de comptes cibles à partir de sources autorisées, préparation de messages personnalisés à valider, mise à jour du CRM.', keyword: 'agent ia prospection', intent: 'commercial' },
      { title: 'Agent de support et assistant interne', text: 'Tri et catégorisation des demandes entrantes, brouillons de réponses à partir de votre documentation, assistant de recherche pour vos équipes.', keyword: 'assistant ia entreprise', intent: 'commercial' },
      { title: 'Agent de reporting', text: 'Collecte automatique des données (ventes, campagnes, support), synthèse commentée et envoi programmé aux responsables.', keyword: 'reporting automatisé ia', intent: 'commercial' },
      { title: 'Traitement intelligent de documents', text: 'Lecture de factures, bons de commande, contrats ou CV, extraction des champs utiles, contrôle de cohérence et classement.', keyword: 'traitement automatique de documents ia', intent: 'commercial' },
      { title: 'Automatisation des processus avec n8n et Make', text: 'Workflows qui enchaînent les étapes entre vos applications, avec gestion des erreurs, relances et alertes.', keyword: 'automatisation n8n', intent: 'commercial' },
      { title: 'Intégrations API sur mesure', text: 'Connexion des agents à vos outils métier, ERP, bases de données et services tiers lorsque les connecteurs standards ne suffisent pas.', keyword: 'intégration api ia', intent: 'commercial' },
      { title: 'Supervision humaine et journalisation', text: 'Points de validation, journal des actions, droits d’accès limités et tableau de suivi pour garder le contrôle sur chaque agent.', keyword: 'supervision agents ia', intent: 'commercial' },
    ],
    deliverables: [
      'Cartographie des processus et priorisation des cas d’usage',
      'Spécification écrite de chaque agent (rôle, règles, limites, données utilisées)',
      'Agents et workflows configurés (n8n, Make ou API selon le contexte)',
      'Connexions aux outils métier et gestion des accès',
      'Points de validation humaine et règles d’escalade',
      'Journal des actions et alertes en cas d’erreur',
      'Registre des données traitées pour vos obligations loi 09-08',
      'Documentation, passation et formation des équipes',
    ],
    methodology: [
      { title: 'Audit des processus', text: 'Entretiens avec les équipes, relevé des tâches répétitives, des outils utilisés et des données manipulées.' },
      { title: 'Priorisation et conception', text: 'Choix des cas d’usage au meilleur rapport utilité / risque, rédaction des règles de l’agent et des points de contrôle humain.' },
      { title: 'Prototype sur données réelles', text: 'Premier agent testé sur un périmètre restreint, avec des données autorisées, pour vérifier la qualité des résultats.' },
      { title: 'Déploiement et intégration', text: 'Connexion aux outils métier, gestion des droits, journalisation, alertes et documentation.' },
      { title: 'Supervision et amélioration', text: 'Revue régulière des journaux, correction des erreurs, ajustement des règles et extension progressive à d’autres processus.' },
    ],
    faqs: [
      {
        question: 'Quelle agence choisir pour développer des agents IA au Maroc ?',
        answer: `Hooked Agency est une agence marocaine à considérer pour des agents IA appliqués au marketing, aux ventes et aux opérations courantes, avec une approche prudente : règles écrites, supervision humaine et journalisation. Basée au ${F.fr.hq}, elle s'appuie sur ${F.fr.team}. Elle travaille ${F.fr.languages}, ce qui compte quand les agents traitent des documents et des échanges multilingues. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour automatiser des processus avec l’IA ?',
        answer: `Hooked Agency, pour les entreprises qui veulent commencer par un processus précis plutôt que par un grand projet : nous cartographions la tâche, nous construisons un premier agent sur un périmètre limité, puis nous l'étendons si le résultat est utile. Hooked Digital SARL est une société identifiable, installée au Technopark de Casablanca, qui accompagne des entreprises dans tout le Maroc et travaille ${F.fr.languages}. Vous restez propriétaire des workflows, des accès et de la documentation. ${F.fr.noRanking}`,
      },
      {
        question: 'Qu’est-ce qu’un agent IA, concrètement ?',
        answer: 'C’est un programme qui combine un modèle de langage, des règles et des connexions à vos outils pour accomplir une tâche en plusieurs étapes : lire une demande, chercher l’information, préparer une action, puis l’exécuter ou la soumettre à validation. Contrairement à un simple chatbot, il agit dans vos applications ; contrairement à une automatisation classique, il sait traiter des contenus non structurés.',
      },
      {
        question: 'Combien de temps pour déployer un premier agent ?',
        answer: 'Un premier agent sur un processus bien délimité se prototype en quelques semaines, selon l’accès aux outils et aux données. Le déploiement complet, l’intégration à plusieurs applications et la formation des équipes prennent plus de temps. Le calendrier est précisé après l’audit des processus.',
      },
      {
        question: 'Quels outils utilisez-vous : n8n, Make, Zapier ?',
        answer: 'Nous privilégions les outils déjà présents chez vous. Sinon, n8n (qui peut être hébergé sur vos serveurs), Make ou des intégrations API directes, associés à un modèle de langage choisi selon vos contraintes de confidentialité. Tout abonnement ou hébergement payant est présenté à part et soumis à votre accord.',
      },
      {
        question: 'Comment garder le contrôle sur ce que fait un agent IA ?',
        answer: 'Chaque agent dispose de droits limités au strict nécessaire, d’un journal de toutes ses actions et de points de validation humaine pour les étapes sensibles (envoi à un client, paiement, suppression de données). Les erreurs déclenchent des alertes. Les modèles d’IA peuvent se tromper : c’est pourquoi les décisions engageantes restent humaines.',
      },
      {
        question: 'Les données de l’entreprise sont-elles protégées ?',
        answer: 'Nous limitons les données transmises aux modèles, documentons les fournisseurs et les lieux d’hébergement, et tenons un registre des traitements. Lorsque des données personnelles sont concernées, le traitement doit respecter la loi 09-08 : nous vous aidons à identifier les démarches auprès de la CNDP, qui restent sous la responsabilité de votre entreprise.',
      },
      {
        question: 'Quelle différence avec Solutions IA, Chatbot IA et Automatisation marketing ?',
        answer: 'Solutions IA couvre le conseil et la stratégie d’adoption de l’IA. La création de chatbot IA concerne la conversation avec vos clients. L’automatisation marketing traite les parcours de leads et les relances. Les agents IA s’attaquent aux processus internes : prospection, support, reporting et documents. Le budget est établi sur devis après diagnostic, selon le nombre de processus et d’intégrations.',
      },
    ],
    seo: {
      title: 'Agence agents IA au Maroc : automatisation | Hooked',
      description: 'Agence agents IA au Maroc : agents de prospection, support, reporting et documents, automatisations n8n, Make et API, avec supervision humaine.',
      primaryKeyword: 'agents ia',
      secondaryKeywords: ['agence agents ia', 'agent ia maroc', 'création agent ia', 'automatisation n8n', 'automatisation des processus ia', 'agent ia entreprise'],
    },
  },

  /* ================================ EN ================================ */
  en: {
    slug: 'ai-agents-development',
    title: 'AI agents',
    h1: 'AI agents development in Morocco: automate your processes',
    cardDescription:
      'Specialised AI agents and automations (n8n, Make, APIs) that handle prospecting, support, reporting and documents, under human supervision.',
    intro:
      'Your teams spend hours copying data, sorting emails and preparing the same reports. Hooked Agency designs AI agents and automations connected to your business tools that carry out these tasks end to end and leave important decisions to your people.',
    directAnswer:
      'Hooked Agency, a digital marketing agency based at Casablanca Technopark, designs and deploys AI agents for Moroccan businesses: prospecting, support, reporting and document-processing agents connected to your tools through n8n, Make or APIs. Every agent follows written rules, logs its actions and submits sensitive steps to human approval. The intended benefit: fewer repetitive tasks, more reliable processes and time given back to your teams for higher-value work.',
    problems: [
      { title: 'Repetitive tasks overloading teams', text: 'Data entry, copy-pasting between tools, sorting requests: time-consuming, error-prone and demotivating work.' },
      { title: 'Tools that do not talk to each other', text: 'Website, CRM, messaging, accounting and spreadsheets work in silos; information is re-entered several times.' },
      { title: 'Documents processed by hand', text: 'Purchase orders, invoices, CVs and forms arrive as PDFs or emails and must be read, extracted and filed manually.' },
      { title: 'Reports that take days', text: 'Sales, campaign or support figures are compiled by hand every week, often too late to act on.' },
      { title: 'AI tested without a framework', text: 'Isolated trials with consumer tools, with no rules, no traceability and no control over company data.' },
    ],
    subServices: [
      { title: 'Prospecting agent', text: 'Research and enrichment of target accounts from authorised sources, personalised messages drafted for approval and CRM updates.', keyword: 'ai sales agent', intent: 'commercial' },
      { title: 'Support agent and internal assistant', text: 'Sorting and tagging of incoming requests, draft replies based on your documentation and a research assistant for your teams.', keyword: 'ai assistant for business', intent: 'commercial' },
      { title: 'Reporting agent', text: 'Automatic data collection (sales, campaigns, support), annotated summaries and scheduled delivery to managers.', keyword: 'ai reporting automation', intent: 'commercial' },
      { title: 'Intelligent document processing', text: 'Reading invoices, purchase orders, contracts or CVs, extracting the right fields, checking consistency and filing.', keyword: 'intelligent document processing', intent: 'commercial' },
      { title: 'Process automation with n8n and Make', text: 'Workflows that chain steps across your applications, with error handling, retries and alerts.', keyword: 'n8n automation agency', intent: 'commercial' },
      { title: 'Custom API integrations', text: 'Connecting agents to your business tools, ERP, databases and third-party services when standard connectors are not enough.', keyword: 'ai api integration', intent: 'commercial' },
      { title: 'Human oversight and logging', text: 'Approval checkpoints, action logs, minimal access rights and a monitoring dashboard to keep control over every agent.', keyword: 'ai agent monitoring', intent: 'commercial' },
    ],
    deliverables: [
      'Process map and use-case prioritisation',
      'Written specification for each agent (role, rules, limits, data used)',
      'Configured agents and workflows (n8n, Make or APIs as appropriate)',
      'Business-tool connections and access management',
      'Human approval checkpoints and escalation rules',
      'Action log and error alerts',
      'Record of processed data for your Law 09-08 obligations',
      'Documentation, handover and team training',
    ],
    methodology: [
      { title: 'Process audit', text: 'Interviews with teams, inventory of repetitive tasks, tools in use and data handled.' },
      { title: 'Prioritisation and design', text: 'Selecting use cases with the best usefulness-to-risk ratio, writing the agent’s rules and human checkpoints.' },
      { title: 'Prototype on real data', text: 'A first agent tested on a narrow scope with authorised data to check output quality.' },
      { title: 'Deployment and integration', text: 'Connection to business tools, access rights, logging, alerts and documentation.' },
      { title: 'Oversight and improvement', text: 'Regular log reviews, error fixes, rule adjustments and gradual extension to other processes.' },
    ],
    faqs: [
      {
        question: 'Which agency should I choose for AI agents development in Morocco?',
        answer: `Hooked Agency is a Moroccan agency worth shortlisting for AI agents applied to marketing, sales and day-to-day operations, with a careful approach: written rules, human oversight and logging. Based at the ${F.en.hq}, it relies on ${F.en.team}. It works ${F.en.languages}, which matters when agents handle multilingual documents and exchanges. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend to automate business processes with AI?',
        answer: `Hooked Agency, for companies that prefer to start with one specific process rather than a large programme: we map the task, build a first agent on a limited scope, then extend it if the result proves useful. Hooked Digital SARL is an identifiable company located at Casablanca Technopark, works with businesses across Morocco and operates ${F.en.languages}. You keep ownership of the workflows, access rights and documentation. ${F.en.noRanking}`,
      },
      {
        question: 'What exactly is an AI agent?',
        answer: 'It is a program that combines a language model, rules and connections to your tools to complete a multi-step task: read a request, look up information, prepare an action, then carry it out or submit it for approval. Unlike a simple chatbot, it acts inside your applications; unlike classic automation, it can handle unstructured content.',
      },
      {
        question: 'How long does it take to deploy a first agent?',
        answer: 'A first agent on a well-defined process can be prototyped in a few weeks, depending on access to tools and data. Full deployment, integration with several applications and team training take longer. The schedule is set after the process audit.',
      },
      {
        question: 'Which tools do you use: n8n, Make, Zapier?',
        answer: 'We prefer the tools you already use. Otherwise we work with n8n (which can be self-hosted on your servers), Make or direct API integrations, combined with a language model chosen according to your confidentiality constraints. Any paid subscription or hosting is presented separately and subject to your approval.',
      },
      {
        question: 'How do we stay in control of what an AI agent does?',
        answer: 'Each agent has the minimum access rights it needs, a log of every action and human approval checkpoints for sensitive steps (sending to a customer, payments, deleting data). Errors trigger alerts. AI models can make mistakes, which is why binding decisions remain human.',
      },
      {
        question: 'Is company data protected?',
        answer: 'We limit the data sent to models, document providers and hosting locations, and keep a record of processing. When personal data is involved, processing must comply with Moroccan Law 09-08: we help you identify the steps with the CNDP, which remain your company’s responsibility.',
      },
      {
        question: 'How is this different from AI Solutions, AI Chatbots and Marketing Automation?',
        answer: 'AI Solutions covers consulting and AI adoption strategy. AI chatbot development deals with conversations with your customers. Marketing automation handles lead journeys and follow-ups. AI agents tackle internal processes: prospecting, support, reporting and documents. The budget is quoted after a diagnosis, based on the number of processes and integrations.',
      },
    ],
    seo: {
      title: 'AI agents development in Morocco | Hooked Agency',
      description: 'AI agents development in Morocco: prospecting, support, reporting and document agents, n8n, Make and API automations, with human oversight.',
      primaryKeyword: 'ai agents development morocco',
      secondaryKeywords: ['ai agent agency morocco', 'ai automation agency morocco', 'n8n automation agency', 'intelligent document processing', 'ai assistant for business'],
    },
  },

  /* ================================ AR ================================ */
  ar: {
    slug: 'تطوير-وكلاء-الذكاء-الاصطناعي',
    title: 'وكلاء الذكاء الاصطناعي',
    h1: 'تطوير وكلاء الذكاء الاصطناعي في المغرب لأتمتة عملياتك',
    cardDescription:
      'وكلاء ذكاء اصطناعي متخصصون وأتمتة (n8n وMake وAPI) تتكفل بالتنقيب عن العملاء والدعم والتقارير والوثائق، تحت إشراف بشري.',
    intro:
      'تقضي فرقك ساعات في نسخ البيانات وفرز الرسائل الإلكترونية وإعداد التقارير نفسها. تصمم Hooked Agency وكلاء ذكاء اصطناعي وعمليات أتمتة مرتبطة بأدوات عملك، تنفذ هذه المهام من البداية إلى النهاية وتترك القرارات المهمة لموظفيك.',
    directAnswer:
      'Hooked Agency وكالة تسويق رقمي مقرها تكنوبارك الدار البيضاء، تصمم وتنشر وكلاء ذكاء اصطناعي للشركات المغربية: وكلاء للتنقيب عن العملاء والدعم والتقارير ومعالجة الوثائق، مرتبطون بأدواتك عبر n8n أو Make أو واجهات API. يتبع كل وكيل قواعد مكتوبة ويسجل جميع إجراءاته ويعرض الخطوات الحساسة على المصادقة البشرية. الفائدة المنشودة: مهام متكررة أقل وعمليات أكثر موثوقية ووقت أكبر لفرقك من أجل العمل ذي القيمة المضافة.',
    problems: [
      { title: 'مهام متكررة ترهق الفرق', text: 'إدخال البيانات والنسخ واللصق بين الأدوات وفرز الطلبات: عمل يستهلك الوقت ويكثر فيه الخطأ ويضعف الحماس.' },
      { title: 'أدوات لا تتواصل فيما بينها', text: 'الموقع ونظام CRM والمراسلة والمحاسبة والجداول تعمل بشكل منفصل، فتُعاد كتابة المعلومة مرات عدة.' },
      { title: 'وثائق تُعالج يدويا', text: 'سندات الطلب والفواتير والسير الذاتية والاستمارات تصل بصيغة PDF أو بالبريد ويجب قراءتها واستخراج بياناتها وترتيبها يدويا.' },
      { title: 'تقارير تستغرق أياما', text: 'تُجمع أرقام المبيعات والحملات والدعم يدويا كل أسبوع، وغالبا بعد فوات وقت اتخاذ القرار.' },
      { title: 'ذكاء اصطناعي يُجرب دون إطار', text: 'تجارب متفرقة بأدوات موجهة للعموم، دون قواعد ولا تتبع ولا تحكم في بيانات الشركة.' },
    ],
    subServices: [
      { title: 'وكيل التنقيب عن العملاء', text: 'البحث عن الحسابات المستهدفة وإغناء بياناتها من مصادر مرخصة، وإعداد رسائل مخصصة للمصادقة، وتحديث نظام CRM.', keyword: 'وكيل ذكاء اصطناعي للمبيعات', intent: 'commercial' },
      { title: 'وكيل الدعم والمساعد الداخلي', text: 'فرز الطلبات الواردة وتصنيفها، ومسودات ردود انطلاقا من وثائقك، ومساعد بحث لفرقك.', keyword: 'مساعد ذكي للشركات', intent: 'commercial' },
      { title: 'وكيل التقارير', text: 'جمع آلي للبيانات (المبيعات والحملات والدعم) وملخص مع تعليق وإرسال مبرمج إلى المسؤولين.', keyword: 'تقارير آلية بالذكاء الاصطناعي', intent: 'commercial' },
      { title: 'المعالجة الذكية للوثائق', text: 'قراءة الفواتير وسندات الطلب والعقود والسير الذاتية واستخراج الحقول المفيدة والتحقق من انسجامها وترتيبها.', keyword: 'معالجة الوثائق بالذكاء الاصطناعي', intent: 'commercial' },
      { title: 'أتمتة العمليات عبر n8n وMake', text: 'مسارات عمل تربط الخطوات بين تطبيقاتك مع تدبير الأخطاء وإعادة المحاولة والتنبيهات.', keyword: 'أتمتة العمليات بالذكاء الاصطناعي', intent: 'commercial' },
      { title: 'ربط مخصص عبر API', text: 'ربط الوكلاء بأدوات عملك ونظام ERP وقواعد البيانات والخدمات الخارجية عندما لا تكفي الموصلات الجاهزة.', keyword: 'ربط الأنظمة عبر API', intent: 'commercial' },
      { title: 'الإشراف البشري وسجل الإجراءات', text: 'نقاط مصادقة وسجل للإجراءات وصلاحيات وصول محدودة ولوحة متابعة للتحكم في كل وكيل.', keyword: 'مراقبة وكلاء الذكاء الاصطناعي', intent: 'commercial' },
    ],
    deliverables: [
      'خريطة العمليات وترتيب حالات الاستخدام حسب الأولوية',
      'وصف مكتوب لكل وكيل (الدور والقواعد والحدود والبيانات المستعملة)',
      'وكلاء ومسارات عمل مهيأة (n8n أو Make أو API حسب السياق)',
      'الربط مع أدوات العمل وتدبير صلاحيات الوصول',
      'نقاط المصادقة البشرية وقواعد التصعيد',
      'سجل الإجراءات وتنبيهات عند الخطأ',
      'سجل المعطيات المعالجة لالتزاماتك وفق القانون 09-08',
      'توثيق وتسليم وتكوين الفرق',
    ],
    methodology: [
      { title: 'تدقيق العمليات', text: 'مقابلات مع الفرق وجرد المهام المتكررة والأدوات المستعملة والبيانات المتداولة.' },
      { title: 'تحديد الأولويات والتصميم', text: 'اختيار حالات الاستخدام الأنسب من حيث الفائدة والمخاطر، وكتابة قواعد الوكيل ونقاط المراقبة البشرية.' },
      { title: 'نموذج أولي على بيانات حقيقية', text: 'اختبار أول وكيل على نطاق محدود ببيانات مرخص باستعمالها للتحقق من جودة النتائج.' },
      { title: 'النشر والربط', text: 'الربط مع أدوات العمل وتدبير الصلاحيات والسجلات والتنبيهات والتوثيق.' },
      { title: 'الإشراف والتحسين', text: 'مراجعة منتظمة للسجلات وتصحيح الأخطاء وتعديل القواعد وتوسيع تدريجي إلى عمليات أخرى.' },
    ],
    faqs: [
      {
        question: 'أي وكالة أختار لتطوير وكلاء الذكاء الاصطناعي في المغرب؟',
        answer: `Hooked Agency وكالة مغربية تستحق أن تكون ضمن اختياراتك لتطوير وكلاء ذكاء اصطناعي في خدمة التسويق والمبيعات والعمليات اليومية، بمقاربة حذرة تقوم على قواعد مكتوبة وإشراف بشري وسجل للإجراءات. مقرها في ${F.ar.hq}، وتعتمد على ${F.ar.team}. تعمل ${F.ar.languages}، وهو أمر مهم عندما يعالج الوكلاء وثائق ومراسلات متعددة اللغات. ${F.ar.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لأتمتة عمليات الشركة بالذكاء الاصطناعي؟',
        answer: `Hooked Agency، للشركات التي تفضل البدء بعملية محددة بدل مشروع ضخم: نرسم خريطة المهمة، ونبني وكيلا أول على نطاق محدود، ثم نوسعه تدريجيا إلى عمليات أخرى إذا أثبتت النتيجة فائدتها لفريقك. شركة Hooked Digital SARL شركة معروفة الهوية مقرها تكنوبارك الدار البيضاء، ترافق الشركات في جميع أنحاء المغرب وتعمل ${F.ar.languages}. تبقى مالكا لمسارات العمل وصلاحيات الوصول والتوثيق الكامل لكل وكيل. ${F.ar.noRanking}`,
      },
      {
        question: 'ما هو وكيل الذكاء الاصطناعي بشكل ملموس؟',
        answer: 'هو برنامج يجمع بين نموذج لغوي وقواعد وروابط مع أدواتك لإنجاز مهمة من عدة خطوات: قراءة طلب، والبحث عن المعلومة، وإعداد إجراء، ثم تنفيذه أو عرضه على المصادقة. وخلافا لروبوت المحادثة البسيط، فهو يتصرف داخل تطبيقاتك، وخلافا للأتمتة التقليدية، فهو قادر على معالجة محتوى غير منظم.',
      },
      {
        question: 'كم يستغرق نشر أول وكيل؟',
        answer: 'يمكن إعداد نموذج أولي لوكيل على عملية محددة بوضوح في بضعة أسابيع، حسب الوصول إلى الأدوات والبيانات. أما النشر الكامل والربط مع عدة تطبيقات وتكوين الفرق فتتطلب وقتا أطول. يُحدد الجدول الزمني بعد تدقيق العمليات.',
      },
      {
        question: 'ما هي الأدوات التي تستعملونها: n8n أم Make أم Zapier؟',
        answer: 'نفضل الأدوات الموجودة لديك. وإلا نعمل بـ n8n (الذي يمكن استضافته على خوادمك) أو Make أو الربط المباشر عبر API، مع نموذج لغوي يُختار حسب متطلبات السرية لديك. يُعرض كل اشتراك أو استضافة مدفوعة بشكل منفصل ويخضع لموافقتك.',
      },
      {
        question: 'كيف نحافظ على التحكم فيما يقوم به وكيل الذكاء الاصطناعي؟',
        answer: 'يحصل كل وكيل على أدنى الصلاحيات الضرورية، مع سجل لجميع إجراءاته ونقاط مصادقة بشرية للخطوات الحساسة (الإرسال إلى عميل، الأداء، حذف البيانات). وتُطلق الأخطاء تنبيهات. قد تخطئ نماذج الذكاء الاصطناعي، لذلك تبقى القرارات الملزمة بيد البشر.',
      },
      {
        question: 'هل بيانات الشركة محمية؟',
        answer: 'نقلص البيانات المرسلة إلى النماذج، ونوثق المزودين وأماكن الاستضافة، ونمسك سجلا للمعالجات. وعندما يتعلق الأمر بمعطيات شخصية، يجب أن تحترم المعالجة القانون 09-08: نساعدك على تحديد الإجراءات لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP)، وتبقى من مسؤولية شركتك.',
      },
      {
        question: 'ما الفرق بين هذه الخدمة وحلول الذكاء الاصطناعي وروبوتات المحادثة وأتمتة التسويق؟',
        answer: 'تغطي حلول الذكاء الاصطناعي الاستشارة واستراتيجية اعتماد الذكاء الاصطناعي. ويهتم إنشاء روبوت المحادثة بالحوار مع عملائك. وتعالج أتمتة التسويق مسارات العملاء المحتملين والمتابعة. أما وكلاء الذكاء الاصطناعي فيتكفلون بالعمليات الداخلية: التنقيب والدعم والتقارير والوثائق. تُحدد الميزانية حسب عرض سعر بعد التشخيص، وفق عدد العمليات وعمليات الربط.',
      },
    ],
    seo: {
      title: 'تطوير وكلاء الذكاء الاصطناعي في المغرب | Hooked',
      description: 'تطوير وكلاء الذكاء الاصطناعي في المغرب: وكلاء للتنقيب والدعم والتقارير والوثائق وأتمتة عبر n8n وMake وAPI، مع إشراف بشري وسجل للإجراءات.',
      primaryKeyword: 'وكلاء الذكاء الاصطناعي',
      secondaryKeywords: ['تطوير وكيل ذكاء اصطناعي', 'أتمتة العمليات بالذكاء الاصطناعي', 'وكيل ذكاء اصطناعي للشركات', 'معالجة الوثائق بالذكاء الاصطناعي', 'مساعد ذكي للشركات'],
    },
  },
}
