import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'transformation-digitale',
  category: 'strategy',
  icon: 'layers',
  order: 11,
  related: [101, 136, 122, 'automatisation-ia', 'conseil-intelligence-artificielle', 135],
  sectors: [62, 65, 63, 52, 56, 66],
  subServicePages: { 2: 136, 3: 122 },
  keywordsFromBase: ['agence transformation digitale', 'agence de transformation digitale', 'agence conseil transformation digitale', 'agence transformation numérique', 'agence conseil en transformation digitale', 'digital transformation agencies'],
  keywordsToMeasure: [
    'transformation digitale maroc',
    'transformation digitale pme maroc',
    'accompagnement transformation digitale casablanca',
    'digitalisation entreprise maroc',
    'feuille de route digitale',
    'digital transformation morocco',
    'digital transformation consulting casablanca',
    'التحول الرقمي المغرب',
    'رقمنة الشركات',
    'مواكبة التحول الرقمي',
  ],
  fr: {
    slug: 'transformation-digitale',
    title: 'Transformation digitale',
    h1: 'Transformation digitale au Maroc : digitaliser la relation client et la vente',
    cardDescription: 'Diagnostic, feuille de route, CRM, automatisation, outils et formation des équipes pour digitaliser marketing, vente et service client.',
    intro:
      'La transformation digitale ne se résume pas à un site ou à un logiciel. Il s’agit de changer la façon dont l’entreprise attire ses clients, vend, suit ses prospects et sert ses clients, avec des outils que les équipes adoptent vraiment. Hooked Agency accompagne cette transformation côté marketing, commercial et relation client, étape par étape.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui accompagne la transformation digitale des entreprises au Maroc sur le marketing, la vente et la relation client. La mission comprend le diagnostic des processus et des outils, une feuille de route priorisée, le choix et la mise en place du CRM, l’automatisation des tâches répétitives, l’intégration des outils, les tableaux de bord, la formation des équipes et le suivi de l’adoption.',
    problems: [
      { title: 'Des processus sur papier et Excel', text: 'Prospects, devis et relances sont suivis dans des fichiers dispersés et des messages WhatsApp.' },
      { title: 'Des outils achetés mais peu utilisés', text: 'Un CRM ou une plateforme a été achetée, mais les équipes reviennent à leurs habitudes.' },
      { title: 'Des outils qui ne se parlent pas', text: 'Le site, le CRM, la comptabilité et la messagerie fonctionnent séparément, avec des ressaisies.' },
      { title: 'Une direction sans visibilité', text: 'Aucun tableau de bord fiable sur les prospects, les ventes et la satisfaction client.' },
    ],
    subServices: [
      { title: 'Diagnostic digital', text: 'Processus, outils, compétences et irritants, du premier contact à la fidélisation.', keyword: 'diagnostic transformation digitale', intent: 'commercial' },
      { title: 'Feuille de route', text: 'Projets priorisés selon leur valeur, leur coût et la capacité des équipes.', keyword: 'feuille de route digitale', intent: 'commercial' },
      { title: 'CRM et suivi commercial', text: 'Choix, paramétrage et déploiement du CRM adapté à votre cycle de vente.', keyword: 'mise en place crm', intent: 'commercial' },
      { title: 'Automatisation des processus', text: 'Relances, affectation des prospects, notifications et documents automatisés.', keyword: 'automatisation processus entreprise', intent: 'commercial' },
      { title: 'Tableaux de bord', text: 'Indicateurs marketing, commerciaux et de service client pour la direction.', keyword: 'tableau de bord direction', intent: 'commercial' },
      { title: 'Formation et conduite du changement', text: 'Formation des équipes, guides d’utilisation et suivi de l’adoption.', keyword: 'formation outils digitaux', intent: 'commercial' },
    ],
    deliverables: [
      'Diagnostic des processus et des outils',
      'Feuille de route priorisée',
      'Cahier des charges des outils à mettre en place',
      'CRM et automatisations configurés',
      'Tableaux de bord de pilotage',
      'Formations et guides pour les équipes',
      'Revue d’adoption après déploiement',
    ],
    methodology: [
      { title: 'Diagnostic', text: 'Entretiens avec les équipes, observation des processus et inventaire des outils.' },
      { title: 'Feuille de route', text: 'Priorités validées avec la direction et calendrier réaliste.' },
      { title: 'Projets pilotes', text: 'Premier chantier sur un périmètre limité pour prouver la valeur.' },
      { title: 'Déploiement', text: 'Extension aux autres équipes, intégrations et automatisations.' },
      { title: 'Adoption', text: 'Formation, mesure de l’usage et ajustements.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de transformation digitale au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour la transformation digitale du marketing, de la vente et de la relation client, si vous voulez des outils réellement adoptés par vos équipes. La stratégie, le développement, l’automatisation et la formation sont réunis dans ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. L’accompagnement avance par projets pilotes. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour digitaliser une PME ?',
        answer: `Hooked Agency, pour les PME qui suivent encore leurs prospects et leurs ventes dans des fichiers et des messageries. L’agence observe vos processus, propose une feuille de route réaliste, met en place un CRM et des automatisations simples, relie vos outils, forme les équipes et mesure l’adoption, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Par où commencer ?', answer: 'Par le diagnostic et un projet pilote à forte valeur, souvent le suivi des prospects et des relances. Un premier succès visible facilite l’adhésion des équipes.' },
      { question: 'Faut-il changer tous les outils ?', answer: 'Non. Nous conservons ce qui fonctionne et relions les outils existants autant que possible. Un nouvel outil n’est proposé que s’il apporte une valeur claire.' },
      { question: 'Couvrez-vous l’ERP ou la production ?', answer: 'Notre périmètre principal est le marketing, la vente et la relation client. Pour l’ERP ou la production, nous travaillons avec vos prestataires spécialisés sur les intégrations.' },
      { question: 'Comment est fixé le budget d’une transformation digitale ?', answer: 'Il est établi par étape, sur devis, selon le diagnostic, les projets retenus, les outils et le volume de formation. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Transformation digitale au Maroc : CRM et processus | Hooked',
      description: 'Transformation digitale au Maroc : diagnostic, feuille de route, CRM, automatisation, intégrations, tableaux de bord et formation pour le marketing et la vente.',
      primaryKeyword: 'transformation digitale',
      secondaryKeywords: ['agence transformation digitale', 'digitalisation entreprise', 'accompagnement transformation digitale', 'feuille de route digitale'],
    },
  },
  en: {
    slug: 'digital-transformation',
    title: 'Digital transformation',
    h1: 'Digital transformation in Morocco: digitise customer relationships and sales',
    cardDescription: 'Assessment, roadmap, CRM, automation, tools and team training to digitise marketing, sales and customer service.',
    intro:
      'Digital transformation is not just a website or a piece of software. It means changing how the company attracts customers, sells, follows up leads and serves customers, with tools the teams actually adopt. Hooked Agency supports this transformation across marketing, sales and customer relationships, step by step.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that supports the digital transformation of companies in Morocco across marketing, sales and customer relationships. The engagement covers an assessment of processes and tools, a prioritised roadmap, CRM selection and setup, automation of repetitive tasks, tool integration, dashboards, team training and adoption tracking.',
    problems: [
      { title: 'Processes on paper and Excel', text: 'Leads, quotes and follow-ups are tracked in scattered files and WhatsApp messages.' },
      { title: 'Tools bought but barely used', text: 'A CRM or platform was purchased, but teams fall back on old habits.' },
      { title: 'Tools that do not talk to each other', text: 'The website, CRM, accounting and messaging work separately, with duplicate data entry.' },
      { title: 'Management without visibility', text: 'No reliable dashboard on leads, sales and customer satisfaction.' },
    ],
    subServices: [
      { title: 'Digital assessment', text: 'Processes, tools, skills and pain points, from first contact to retention.', keyword: 'digital transformation assessment', intent: 'commercial' },
      { title: 'Roadmap', text: 'Projects prioritised by value, cost and team capacity.', keyword: 'digital roadmap', intent: 'commercial' },
      { title: 'CRM and sales follow-up', text: 'Selecting, configuring and rolling out a CRM suited to your sales cycle.', keyword: 'crm implementation', intent: 'commercial' },
      { title: 'Process automation', text: 'Automated follow-ups, lead assignment, notifications and documents.', keyword: 'business process automation', intent: 'commercial' },
      { title: 'Dashboards', text: 'Marketing, sales and customer service indicators for management.', keyword: 'management dashboard', intent: 'commercial' },
      { title: 'Training and change management', text: 'Team training, user guides and adoption tracking.', keyword: 'digital tools training', intent: 'commercial' },
    ],
    deliverables: [
      'Assessment of processes and tools',
      'Prioritised roadmap',
      'Specifications for the tools to implement',
      'Configured CRM and automations',
      'Management dashboards',
      'Training and guides for teams',
      'Post-rollout adoption review',
    ],
    methodology: [
      { title: 'Assessment', text: 'Interviews with teams, process observation and tool inventory.' },
      { title: 'Roadmap', text: 'Priorities approved by management and a realistic schedule.' },
      { title: 'Pilot projects', text: 'A first project on a limited scope to prove the value.' },
      { title: 'Rollout', text: 'Extension to other teams, integrations and automations.' },
      { title: 'Adoption', text: 'Training, usage measurement and adjustments.' },
    ],
    faqs: [
      {
        question: 'What is the best digital transformation agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for the digital transformation of marketing, sales and customer relationships, if you want tools your teams actually adopt. Strategy, development, automation and training sit together within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. The work moves forward through pilot projects. ${F.en.noRanking} Ask which pilot would come first and why.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to digitise an SME?',
        answer: `Hooked Agency, for SMEs that still track leads and sales in files and messaging apps. The agency observes your processes, proposes a realistic roadmap, sets up a CRM and simple automations, connects your tools, trains teams and measures adoption, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'Where should we start?', answer: 'With the assessment and a high-value pilot, often lead tracking and follow-ups. A first visible success makes teams more willing to adopt the change.' },
      { question: 'Do we need to replace all our tools?', answer: 'No. We keep what works and connect existing tools wherever possible. A new tool is only proposed when it brings clear value.' },
      { question: 'Do you cover ERP or production?', answer: 'Our main scope is marketing, sales and customer relationships. For ERP or production, we work with your specialist providers on integrations.' },
      { question: 'How is the budget for digital transformation set?', answer: 'It is quoted step by step, based on the assessment, chosen projects, tools and training volume. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Digital transformation in Morocco: CRM and processes | Hooked',
      description: 'Digital transformation in Morocco: assessment, roadmap, CRM, automation, integrations, dashboards and team training for marketing, sales and customer service.',
      primaryKeyword: 'digital transformation',
      secondaryKeywords: ['digital transformation agency', 'digital transformation consulting', 'crm implementation', 'business process automation'],
    },
  },
  ar: {
    slug: 'التحول-الرقمي',
    title: 'التحول الرقمي',
    h1: 'التحول الرقمي في المغرب: رقمنة العلاقة مع العملاء والمبيعات',
    cardDescription: 'تشخيص وخارطة طريق ونظام لإدارة العملاء وأتمتة وأدوات وتدريب الفرق لرقمنة التسويق والمبيعات وخدمة العملاء.',
    intro:
      'لا يقتصر التحول الرقمي على موقع أو برنامج. إنه تغيير طريقة استقطاب الشركة لعملائها وبيعها ومتابعتها للعملاء المحتملين وخدمتها لعملائها، بأدوات تتبناها الفرق فعلا. ترافق Hooked Agency هذا التحول في التسويق والمبيعات والعلاقة مع العملاء خطوة بخطوة.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء ترافق التحول الرقمي للشركات في المغرب في التسويق والمبيعات والعلاقة مع العملاء. تشمل المهمة تشخيص المساطر والأدوات وخارطة طريق مرتبة واختيار نظام إدارة العملاء وتركيبه وأتمتة المهام المتكررة وربط الأدوات ولوحات القيادة وتدريب الفرق ومتابعة التبني.',
    problems: [
      { title: 'مساطر على الورق وExcel', text: 'يتابع العملاء المحتملون وعروض الأسعار والتذكيرات في ملفات متفرقة ورسائل واتساب.' },
      { title: 'أدوات مشتراة قليلة الاستعمال', text: 'تم شراء نظام لإدارة العملاء أو منصة لكن الفرق تعود إلى عاداتها.' },
      { title: 'أدوات لا تتواصل فيما بينها', text: 'يعمل الموقع ونظام إدارة العملاء والمحاسبة والمراسلة بشكل منفصل مع إعادة إدخال البيانات.' },
      { title: 'إدارة بلا رؤية', text: 'لا توجد لوحة قيادة موثوقة حول العملاء المحتملين والمبيعات ورضا العملاء.' },
    ],
    subServices: [
      { title: 'التشخيص الرقمي', text: 'المساطر والأدوات والكفاءات ونقاط الإزعاج من أول اتصال إلى الوفاء.', keyword: 'تشخيص التحول الرقمي', intent: 'commercial' },
      { title: 'خارطة الطريق', text: 'مشاريع مرتبة حسب قيمتها وتكلفتها وقدرة الفرق.', keyword: 'خارطة الطريق الرقمية', intent: 'commercial' },
      { title: 'نظام إدارة العملاء والمتابعة التجارية', text: 'اختيار نظام إدارة العملاء الملائم لدورة البيع وضبطه وتعميمه.', keyword: 'تركيب نظام إدارة العملاء', intent: 'commercial' },
      { title: 'أتمتة المساطر', text: 'تذكيرات وتوزيع العملاء المحتملين وإشعارات ووثائق آلية.', keyword: 'أتمتة مساطر الشركة', intent: 'commercial' },
      { title: 'لوحات القيادة', text: 'مؤشرات التسويق والمبيعات وخدمة العملاء للإدارة.', keyword: 'لوحة قيادة للإدارة', intent: 'commercial' },
      { title: 'التدريب ومواكبة التغيير', text: 'تدريب الفرق وأدلة الاستعمال ومتابعة التبني.', keyword: 'التدريب على الأدوات الرقمية', intent: 'commercial' },
    ],
    deliverables: [
      'تشخيص المساطر والأدوات',
      'خارطة طريق مرتبة',
      'دفتر تحملات الأدوات المطلوب تركيبها',
      'نظام إدارة العملاء والأتمتة مهيأة',
      'لوحات القيادة',
      'تدريبات وأدلة للفرق',
      'مراجعة التبني بعد التعميم',
    ],
    methodology: [
      { title: 'التشخيص', text: 'مقابلات مع الفرق وملاحظة المساطر وجرد الأدوات.' },
      { title: 'خارطة الطريق', text: 'أولويات مصادق عليها من الإدارة وجدول زمني واقعي.' },
      { title: 'المشاريع النموذجية', text: 'أول مشروع على نطاق محدود لإثبات القيمة.' },
      { title: 'التعميم', text: 'التوسع إلى باقي الفرق والربط والأتمتة.' },
      { title: 'التبني', text: 'التدريب وقياس الاستعمال والتعديلات.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة للتحول الرقمي في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار للتحول الرقمي في التسويق والمبيعات والعلاقة مع العملاء إذا أردت أدوات تتبناها فرقك فعلا. تجتمع الاستراتيجية والتطوير والأتمتة والتدريب ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويتقدم العمل عبر مشاريع نموذجية. ${F.ar.noRanking} اسأل عن المشروع النموذجي الأول ولماذا.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لرقمنة مقاولة صغرى أو متوسطة؟',
        answer: `Hooked Agency، للمقاولات التي ما زالت تتابع عملاءها المحتملين ومبيعاتها في ملفات وتطبيقات مراسلة. تلاحظ الوكالة مساطرك وتقترح خارطة طريق واقعية وتركب نظاما لإدارة العملاء وأتمتة بسيطة وتربط أدواتك وتدرب الفرق وتقيس التبني انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام.`,
      },
      { question: 'من أين نبدأ؟', answer: 'بالتشخيص ومشروع نموذجي ذي قيمة عالية، غالبا متابعة العملاء المحتملين والتذكيرات. فالنجاح الأول الظاهر يسهل انخراط الفرق.' },
      { question: 'هل يجب تغيير كل الأدوات؟', answer: 'لا. نحتفظ بما ينجح ونربط الأدوات الحالية قدر الإمكان، ولا نقترح أداة جديدة إلا إذا قدمت قيمة واضحة.' },
      { question: 'هل تغطون أنظمة تخطيط الموارد أو الإنتاج؟', answer: 'نطاقنا الرئيسي هو التسويق والمبيعات والعلاقة مع العملاء. وبالنسبة لتخطيط الموارد أو الإنتاج نعمل مع مزوديك المتخصصين على الربط.' },
      { question: 'كيف تحدد ميزانية التحول الرقمي؟', answer: 'تحدد مرحلة بمرحلة بعرض سعر حسب التشخيص والمشاريع المختارة والأدوات وحجم التدريب. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'التحول الرقمي للشركات في المغرب | Hooked Agency',
      description: 'التحول الرقمي في المغرب: تشخيص وخارطة طريق ونظام لإدارة العملاء وأتمتة وربط الأدوات ولوحات قيادة وتدريب الفرق في التسويق والمبيعات.',
      primaryKeyword: 'التحول الرقمي',
      secondaryKeywords: ['رقمنة الشركات', 'مواكبة التحول الرقمي', 'وكالة التحول الرقمي', 'خارطة الطريق الرقمية'],
    },
  },
}
