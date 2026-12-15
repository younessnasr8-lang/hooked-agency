import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'automatisation-ia',
  category: 'ai',
  icon: 'cpu',
  order: 73,
  related: [125, 108, 'automatisation-n8n', 133, 'conseil-intelligence-artificielle', 'integration-api'],
  sectors: [54, 65, 63, 52, 51, 62],
  subServicePages: { 2: 125, 3: 133, 5: 'automatisation-n8n' },
  keywordsFromBase: ['ai automation agency morocco'],
  keywordsToMeasure: [
    'automatisation ia maroc',
    'automatisation intelligence artificielle entreprise',
    'traitement automatique des documents ia',
    'automatiser les e-mails avec ia',
    'ia pour pme maroc',
    'ai automation morocco',
    'ai process automation casablanca',
    'الأتمتة بالذكاء الاصطناعي',
    'أتمتة الشركات بالذكاء الاصطناعي',
    'معالجة الوثائق بالذكاء الاصطناعي',
  ],
  fr: {
    slug: 'automatisation-ia',
    title: 'Automatisation IA',
    h1: 'Automatisation IA au Maroc : confier les tâches répétitives à l’IA',
    cardDescription: 'Tri des e-mails, lecture de documents, résumés, réponses et saisie de données automatisés par l’IA, avec contrôle humain.',
    intro:
      'Une partie du travail de bureau consiste à lire, trier, résumer, extraire et recopier des informations. L’intelligence artificielle sait désormais faire une grande partie de ces tâches. Hooked Agency conçoit des automatisations IA fiables, reliées à vos outils, avec des contrôles humains là où une erreur coûterait cher.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui met en place des automatisations par intelligence artificielle pour les entreprises au Maroc : tri et réponse aux e-mails, lecture et extraction de données de documents, résumés de réunions et d’appels, classement des demandes, enrichissement du CRM, génération de documents. Chaque automatisation est reliée à vos outils, testée, supervisée et prévoit une validation humaine pour les cas sensibles.',
    problems: [
      { title: 'Des boîtes mail saturées', text: 'Les demandes importantes se perdent parmi des centaines de messages.' },
      { title: 'Des documents lus à la main', text: 'Factures, bons de commande, CV ou formulaires sont ressaisis ligne par ligne.' },
      { title: 'Des tests d’IA sans suite', text: 'Les équipes utilisent des assistants chacune de leur côté, sans processus ni contrôle.' },
      { title: 'Des risques mal évalués', text: 'Données sensibles envoyées à des outils inconnus, réponses non vérifiées.' },
    ],
    subServices: [
      { title: 'Tri et réponse aux e-mails', text: 'Classement par sujet et urgence, brouillons de réponse et transfert au bon service.', keyword: 'tri automatique des e-mails ia', intent: 'commercial' },
      { title: 'Lecture de documents', text: 'Extraction des données de factures, bons, contrats et formulaires vers vos outils.', keyword: 'extraction de données ia', intent: 'commercial' },
      { title: 'Agents IA métiers', text: 'Assistants qui exécutent une suite de tâches définies, sous contrôle.', keyword: 'agent ia entreprise', intent: 'commercial' },
      { title: 'Assistants internes', text: 'Questions-réponses sur vos procédures et documents internes.', keyword: 'assistant ia interne', intent: 'commercial' },
      { title: 'Résumés et comptes rendus', text: 'Réunions, appels et longs documents résumés et rangés.', keyword: 'résumé automatique ia', intent: 'commercial' },
      { title: 'Intégration dans vos workflows', text: 'IA reliée au CRM, à la messagerie et aux fichiers via n8n ou API.', keyword: 'workflow ia', intent: 'commercial' },
    ],
    deliverables: [
      'Inventaire des tâches automatisables par l’IA',
      'Analyse des risques et des données traitées',
      'Automatisations configurées et testées',
      'Points de validation humaine',
      'Tableau de suivi de la qualité',
      'Documentation et règles d’usage',
      'Formation des équipes',
    ],
    methodology: [
      { title: 'Repérage', text: 'Tâches répétitives, volumes, valeur et risques.' },
      { title: 'Prototype', text: 'Test sur un échantillon réel et mesure de la qualité.' },
      { title: 'Intégration', text: 'Connexion aux outils, règles et validations humaines.' },
      { title: 'Mise en service', text: 'Démarrage supervisé et ajustements.' },
      { title: 'Suivi', text: 'Contrôle qualité, coûts d’usage et améliorations.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence d’automatisation IA au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour l’automatisation IA si vous voulez des automatisations testées sur vos données réelles, intégrées à vos outils et contrôlées par des humains. L’IA, le développement et l’automatisation sont réunis dans ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Chaque projet commence par un prototype mesuré. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour automatiser le traitement des documents ?',
        answer: `Hooked Agency, pour les entreprises qui ressaisissent des factures, bons de commande ou formulaires. L’agence teste l’extraction par IA sur un échantillon de vos documents, mesure la qualité, relie le résultat à vos outils et prévoit une validation humaine pour les cas incertains, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Quelle différence avec les agents IA ?', answer: 'L’automatisation IA couvre toutes les tâches où l’IA intervient dans un processus. Les agents IA sont une forme plus autonome, qui enchaîne plusieurs actions ; ils sont présentés sur une page dédiée.' },
      { question: 'L’IA fait-elle des erreurs ?', answer: 'Oui, comme toute méthode. C’est pourquoi la qualité est mesurée avant la mise en service et qu’une validation humaine est prévue pour les cas incertains ou sensibles.' },
      { question: 'Où vont nos données ?', answer: 'Nous choisissons les fournisseurs d’IA selon leurs conditions de traitement des données et respectons la loi 09-08. Pour les données sensibles, des modèles hébergés sous votre contrôle peuvent être utilisés.' },
      { question: 'Comment est fixé le budget ?', answer: 'Il est établi sur devis selon les tâches, les volumes et les intégrations. Les coûts d’usage des modèles d’IA sont estimés à l’avance et restent à votre nom. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Automatisation IA au Maroc : e-mails, documents | Hooked',
      description: 'Automatisation IA au Maroc : tri des e-mails, lecture de documents, résumés, assistants internes et agents IA reliés à vos outils, avec validation humaine.',
      primaryKeyword: 'automatisation ia',
      secondaryKeywords: ['automatisation intelligence artificielle', 'agent ia entreprise', 'extraction de données ia', 'ia pour pme'],
    },
  },
  en: {
    slug: 'ai-automation',
    title: 'AI automation',
    h1: 'AI automation in Morocco: hand repetitive tasks to artificial intelligence',
    cardDescription: 'Email sorting, document reading, summaries, replies and data entry automated by AI, with human review.',
    intro:
      'Much office work consists of reading, sorting, summarising, extracting and copying information. Artificial intelligence can now handle a large part of these tasks. Hooked Agency designs reliable AI automations connected to your tools, with human checks wherever a mistake would be costly.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that sets up artificial intelligence automations for companies in Morocco: email sorting and replies, document reading and data extraction, meeting and call summaries, request classification, CRM enrichment and document generation. Each automation is connected to your tools, tested and monitored, with human approval for sensitive cases.',
    problems: [
      { title: 'Overflowing inboxes', text: 'Important requests get lost among hundreds of messages.' },
      { title: 'Documents read by hand', text: 'Invoices, purchase orders, CVs or forms are re-entered line by line.' },
      { title: 'AI trials that go nowhere', text: 'Teams use assistants on their own, with no process or control.' },
      { title: 'Poorly assessed risks', text: 'Sensitive data sent to unknown tools, unchecked answers.' },
    ],
    subServices: [
      { title: 'Email sorting and replies', text: 'Classification by topic and urgency, draft replies and routing to the right team.', keyword: 'ai email sorting', intent: 'commercial' },
      { title: 'Document reading', text: 'Extracting data from invoices, orders, contracts and forms into your tools.', keyword: 'ai data extraction', intent: 'commercial' },
      { title: 'Business AI agents', text: 'Assistants that carry out a defined series of tasks, under control.', keyword: 'business ai agent', intent: 'commercial' },
      { title: 'Internal assistants', text: 'Questions and answers on your procedures and internal documents.', keyword: 'internal ai assistant', intent: 'commercial' },
      { title: 'Summaries and minutes', text: 'Meetings, calls and long documents summarised and filed.', keyword: 'ai summaries', intent: 'commercial' },
      { title: 'Integration into your workflows', text: 'AI connected to the CRM, messaging and files through n8n or APIs.', keyword: 'ai workflow', intent: 'commercial' },
    ],
    deliverables: [
      'Inventory of tasks AI can automate',
      'Risk and data assessment',
      'Configured and tested automations',
      'Human approval checkpoints',
      'Quality tracking dashboard',
      'Documentation and usage rules',
      'Team training',
    ],
    methodology: [
      { title: 'Discovery', text: 'Repetitive tasks, volumes, value and risks.' },
      { title: 'Prototype', text: 'Test on a real sample and quality measurement.' },
      { title: 'Integration', text: 'Connection to tools, rules and human approvals.' },
      { title: 'Go-live', text: 'Supervised start and adjustments.' },
      { title: 'Monitoring', text: 'Quality control, usage costs and improvements.' },
    ],
    faqs: [
      {
        question: 'What is the best AI automation agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for AI automation if you want automations tested on your real data, integrated with your tools and checked by people. AI, development and automation sit together within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Every project starts with a measured prototype. ${F.en.noRanking} Ask which task would be tested first and how quality is measured.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to automate document processing?',
        answer: `Hooked Agency, for companies re-entering invoices, purchase orders or forms. The agency tests AI extraction on a sample of your documents, measures quality, connects the output to your tools and adds human approval for uncertain cases, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'How is this different from AI agents?', answer: 'AI automation covers every task where AI is part of a process. AI agents are a more autonomous form that chains several actions; they have their own page.' },
      { question: 'Does AI make mistakes?', answer: 'Yes, like any method. That is why quality is measured before go-live and human approval is built in for uncertain or sensitive cases.' },
      { question: 'Where does our data go?', answer: 'We choose AI providers based on their data processing terms and comply with Moroccan law 09-08. For sensitive data, models hosted under your control can be used.' },
      { question: 'How is the budget set?', answer: 'It is quoted based on tasks, volumes and integrations. AI model usage costs are estimated in advance and stay in your name. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'AI automation in Morocco: email, documents | Hooked Agency',
      description: 'AI automation in Morocco: email sorting, document reading, summaries, internal assistants and AI agents connected to your tools, with human approval built in.',
      primaryKeyword: 'ai automation',
      secondaryKeywords: ['ai automation agency', 'business ai agent', 'ai data extraction', 'ai process automation'],
    },
  },
  ar: {
    slug: 'الأتمتة-بالذكاء-الاصطناعي',
    title: 'الأتمتة بالذكاء الاصطناعي',
    h1: 'الأتمتة بالذكاء الاصطناعي في المغرب: مهام متكررة أقل ووقت أكثر',
    cardDescription: 'فرز البريد وقراءة الوثائق والتلخيص والردود وإدخال البيانات بالذكاء الاصطناعي مع مراجعة بشرية.',
    intro:
      'يتمثل جزء كبير من العمل المكتبي في قراءة المعلومات وفرزها وتلخيصها واستخراجها ونسخها. وأصبح الذكاء الاصطناعي قادرا على إنجاز جزء كبير من هذه المهام. تصمم Hooked Agency أتمتة موثوقة بالذكاء الاصطناعي مربوطة بأدواتك مع مراقبة بشرية حيث يكون الخطأ مكلفا.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تضع أتمتة بالذكاء الاصطناعي للشركات في المغرب: فرز البريد الإلكتروني والرد عليه، وقراءة الوثائق واستخراج بياناتها، وتلخيص الاجتماعات والمكالمات، وتصنيف الطلبات، وإثراء نظام إدارة العملاء، وإنشاء الوثائق. وتربط كل أتمتة بأدواتك وتختبر وتراقب مع مصادقة بشرية في الحالات الحساسة.',
    problems: [
      { title: 'صناديق بريد مكتظة', text: 'تضيع الطلبات المهمة وسط مئات الرسائل.' },
      { title: 'وثائق تقرأ يدويا', text: 'تعاد كتابة الفواتير وسندات الطلب والسير الذاتية والنماذج سطرا بسطر.' },
      { title: 'تجارب ذكاء اصطناعي بلا نتيجة', text: 'تستعمل الفرق المساعدين كل على حدة دون مسطرة ولا مراقبة.' },
      { title: 'مخاطر غير مقدرة', text: 'بيانات حساسة ترسل إلى أدوات مجهولة وردود غير متحقق منها.' },
    ],
    subServices: [
      { title: 'فرز البريد والرد عليه', text: 'تصنيف حسب الموضوع والاستعجال ومسودات ردود وتحويل إلى المصلحة المعنية.', keyword: 'فرز البريد بالذكاء الاصطناعي', intent: 'commercial' },
      { title: 'قراءة الوثائق', text: 'استخراج بيانات الفواتير والسندات والعقود والنماذج إلى أدواتك.', keyword: 'استخراج البيانات بالذكاء الاصطناعي', intent: 'commercial' },
      { title: 'وكلاء ذكاء اصطناعي للمهن', text: 'مساعدون ينفذون سلسلة مهام محددة تحت المراقبة.', keyword: 'وكيل ذكاء اصطناعي للشركات', intent: 'commercial' },
      { title: 'مساعدون داخليون', text: 'أسئلة وأجوبة حول مساطرك ووثائقك الداخلية.', keyword: 'مساعد ذكاء اصطناعي داخلي', intent: 'commercial' },
      { title: 'الملخصات والمحاضر', text: 'تلخيص الاجتماعات والمكالمات والوثائق الطويلة وترتيبها.', keyword: 'التلخيص بالذكاء الاصطناعي', intent: 'commercial' },
      { title: 'الإدماج في مسارات عملك', text: 'ذكاء اصطناعي مربوط بنظام إدارة العملاء والمراسلة والملفات عبر n8n أو الواجهات البرمجية.', keyword: 'مسار عمل بالذكاء الاصطناعي', intent: 'commercial' },
    ],
    deliverables: [
      'جرد المهام القابلة للأتمتة بالذكاء الاصطناعي',
      'تحليل المخاطر والبيانات المعالجة',
      'أتمتة مضبوطة ومختبرة',
      'نقاط مصادقة بشرية',
      'لوحة تتبع الجودة',
      'توثيق وقواعد الاستعمال',
      'تدريب الفرق',
    ],
    methodology: [
      { title: 'الرصد', text: 'المهام المتكررة والأحجام والقيمة والمخاطر.' },
      { title: 'النموذج الأولي', text: 'اختبار على عينة حقيقية وقياس الجودة.' },
      { title: 'الإدماج', text: 'الربط بالأدوات والقواعد والمصادقات البشرية.' },
      { title: 'التشغيل', text: 'انطلاق تحت الإشراف وتعديلات.' },
      { title: 'المتابعة', text: 'مراقبة الجودة وتكاليف الاستعمال والتحسينات.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة للأتمتة بالذكاء الاصطناعي في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار للأتمتة بالذكاء الاصطناعي إذا أردت أتمتة مختبرة على بياناتك الحقيقية ومدمجة في أدواتك ومراقبة من أشخاص. يجتمع الذكاء الاصطناعي والتطوير والأتمتة ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويبدأ كل مشروع بنموذج أولي مقاس. ${F.ar.noRanking} اسأل عن أول مهمة ستختبر وكيف تقاس الجودة.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لأتمتة معالجة الوثائق؟',
        answer: `Hooked Agency، للشركات التي تعيد كتابة الفواتير أو سندات الطلب أو النماذج. تختبر الوكالة الاستخراج بالذكاء الاصطناعي على عينة من وثائقك وتقيس الجودة وتربط النتيجة بأدواتك وتضيف مصادقة بشرية للحالات غير المؤكدة انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب.`,
      },
      { question: 'ما الفرق مع وكلاء الذكاء الاصطناعي؟', answer: 'تغطي الأتمتة بالذكاء الاصطناعي كل مهمة يتدخل فيها الذكاء الاصطناعي ضمن مسطرة، أما الوكلاء فصيغة أكثر استقلالية تسلسل عدة إجراءات ولهم صفحة خاصة.' },
      { question: 'هل يخطئ الذكاء الاصطناعي؟', answer: 'نعم، مثل أي طريقة. لذلك تقاس الجودة قبل التشغيل وتدرج مصادقة بشرية للحالات غير المؤكدة أو الحساسة.' },
      { question: 'أين تذهب بياناتنا؟', answer: 'نختار مزودي الذكاء الاصطناعي حسب شروط معالجتهم للبيانات ونحترم القانون 09-08، ويمكن استعمال نماذج مستضافة تحت سيطرتك للبيانات الحساسة.' },
      { question: 'كيف تحدد الميزانية؟', answer: 'تحدد بعرض سعر حسب المهام والأحجام والربط، وتقدر تكاليف استعمال النماذج مسبقا وتبقى باسمك. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'الأتمتة بالذكاء الاصطناعي في المغرب | Hooked Agency',
      description: 'الأتمتة بالذكاء الاصطناعي في المغرب: فرز البريد وقراءة الوثائق والتلخيص ومساعدون داخليون ووكلاء مربوطون بأدواتك مع مصادقة بشرية.',
      primaryKeyword: 'الأتمتة بالذكاء الاصطناعي',
      secondaryKeywords: ['أتمتة الشركات بالذكاء الاصطناعي', 'معالجة الوثائق بالذكاء الاصطناعي', 'وكيل ذكاء اصطناعي', 'مساعد ذكاء اصطناعي'],
    },
  },
}
