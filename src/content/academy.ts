import type { Locale } from '@/i18n/config'

/**
 * Présentation de Hooked Academy, initiative pédagogique de Hooked Digital (future unité dédiée).
 * Règles : aucune formation, certification, partenariat, formateur ou nombre d'apprenants inventé.
 * Ce qui existe est marqué « disponible » ; tout le reste est « prévu » (feuille de route, sans date promise).
 */
export const ACADEMY_TAGLINE = 'Learn. Build. Grow.'

/** Domaines d'apprentissage reliés aux services publiés (slug FR) qui les mettent en pratique. */
export const ACADEMY_AREAS: { key: string; services: string[]; tools: string[] }[] = [
  { key: 'strategy', services: ['strategie-digitale', 'audit-marketing-digital'], tools: ['cpa-target', 'clv'] },
  { key: 'seo-geo', services: ['agence-seo', 'agence-geo'], tools: ['serp-preview', 'geo-checklist'] },
  { key: 'ads', services: ['agence-google-ads', 'agence-meta-ads'], tools: ['ads-budget', 'roas'] },
  { key: 'social', services: ['gestion-reseaux-sociaux', 'community-management'], tools: ['engagement-rate'] },
  { key: 'web', services: ['creation-site-web', 'creation-site-e-commerce'], tools: ['conversion-rate'] },
  { key: 'brand', services: ['branding-identite-visuelle', 'production-audiovisuelle'], tools: [] },
  { key: 'ai', services: ['agence-intelligence-artificielle', 'agence-agents-ia'], tools: ['llms-txt'] },
  { key: 'crm', services: ['integration-crm', 'automatisation-marketing'], tools: ['whatsapp-link'] },
  { key: 'data', services: ['data-analytics-tracking'], tools: ['utm'] },
  { key: 'business', services: [], tools: ['clv', 'cpa-target'] },
]

type Item = { title: string; text: string }
type Copy = {
  heroTitle: string
  heroLead: string
  ctaPrimary: string
  ctaSecondary: string
  definitionTitle: string
  definition: string
  directAnswer: string
  positioning: string[]
  missionTitle: string
  mission: Item[]
  audiencesTitle: string
  audiences: Item[]
  approachTitle: string
  approach: Item[]
  areasTitle: string
  areasLead: string
  areas: Record<string, Item>
  practiceLabel: string
  toolsLabel: string
  availableTitle: string
  availableLead: string
  availableTools: string
  availableGuides: string
  guidesPublished: (n: number) => string
  guidesPending: string
  businessTitle: string
  business: string
  businessCta: string
  roadmapTitle: string
  roadmapLead: string
  statusAvailable: string
  statusPlanned: string
  roadmap: Item[]
  architectureTitle: string
  architecture: string
  faqTitle: string
  faq: { question: string; answer: string }[]
  finalTitle: string
  finalText: string
}

export const ACADEMY_COPY: Record<Locale, Copy> = {
  fr: {
    heroTitle: 'Hooked Academy : apprendre le marketing digital au Maroc',
    heroLead:
      'L’initiative pédagogique de Hooked Digital pour comprendre, construire et faire grandir une présence digitale rentable : des ressources gratuites aujourd’hui, des parcours complets demain.',
    ctaPrimary: 'Découvrir les outils gratuits',
    ctaSecondary: 'Former mon équipe',
    definitionTitle: 'Qu’est-ce que Hooked Academy ?',
    definition:
      'Hooked Academy est le programme d’éducation de Hooked Digital, appelé à devenir une unité dédiée. Elle transmet les méthodes que l’agence applique pour ses clients : stratégie, SEO et GEO, publicité, réseaux sociaux, web, marque, intelligence artificielle, CRM et données.',
    directAnswer:
      'En bref : Hooked Academy aide les entreprises, les équipes marketing et les indépendants au Maroc à apprendre le marketing digital par la pratique, en français, en anglais et en arabe, à partir de ressources gratuites (guides et outils) puis de parcours de formation à venir.',
    positioning: [
      'Pratique avant tout : chaque notion débouche sur une action et un outil.',
      'Ancrée au Maroc : exemples, canaux et contraintes du marché marocain.',
      'Trilingue : français, anglais et arabe.',
      'Honnête : des méthodes vérifiables, sans promesse de résultat garanti.',
    ],
    missionTitle: 'Mission, vision et objectifs',
    mission: [
      { title: 'Mission', text: 'Rendre le marketing digital compréhensible et actionnable pour les entreprises et les talents au Maroc.' },
      { title: 'Vision', text: 'Devenir une référence de l’apprentissage du marketing digital au Maroc, en lien direct avec la pratique d’agence.' },
      { title: 'Objectifs', text: 'Publier des ressources gratuites de qualité, structurer des parcours progressifs, puis proposer des formations pour les équipes.' },
    ],
    audiencesTitle: 'À qui s’adresse Hooked Academy ?',
    audiences: [
      { title: 'Dirigeants et entrepreneurs', text: 'Comprendre les leviers pour décider, budgéter et piloter un prestataire.' },
      { title: 'Équipes marketing et communication', text: 'Monter en compétence sur les canaux et les outils du quotidien.' },
      { title: 'Indépendants et freelances', text: 'Structurer une offre et des méthodes de travail professionnelles.' },
      { title: 'Étudiants et jeunes diplômés', text: 'Acquérir des bases solides et orientées métier.' },
    ],
    approachTitle: 'Notre approche pédagogique',
    approach: [
      { title: 'Comprendre', text: 'Des définitions claires et des réponses directes, sans jargon inutile.' },
      { title: 'Pratiquer', text: 'Des outils et des exercices pour appliquer immédiatement.' },
      { title: 'Mesurer', text: 'Des indicateurs pour vérifier ce qui fonctionne vraiment.' },
      { title: 'Progresser', text: 'Des niveaux successifs, du débutant au confirmé.' },
    ],
    areasTitle: 'Domaines d’apprentissage',
    areasLead: 'Chaque domaine renvoie au service de l’agence qui le met en pratique et aux outils gratuits associés.',
    areas: {
      strategy: { title: 'Marketing digital et stratégie', text: 'Objectifs, budget, indicateurs et plan d’acquisition.' },
      'seo-geo': { title: 'SEO et GEO', text: 'Être trouvé sur Google et cité par les moteurs IA.' },
      ads: { title: 'Google Ads, Meta Ads et publicité digitale', text: 'Structurer, piloter et mesurer des campagnes rentables.' },
      social: { title: 'Réseaux sociaux et community management', text: 'Ligne éditoriale, animation et modération.' },
      web: { title: 'Développement web et e-commerce', text: 'Sites qui chargent vite, convertissent et se mesurent.' },
      brand: { title: 'Branding et production audiovisuelle', text: 'Identité de marque, contenus photo et vidéo.' },
      ai: { title: 'Intelligence artificielle et agents IA', text: 'Usages concrets de l’IA en marketing et en vente.' },
      crm: { title: 'CRM et automatisation', text: 'Suivi des prospects, relances et workflows.' },
      data: { title: 'Data, analytics et tracking', text: 'Mesure fiable, attribution et tableaux de bord.' },
      business: { title: 'Entrepreneuriat et freelancing', text: 'Construire une activité, fixer ses prix et piloter sa rentabilité.' },
    },
    practiceLabel: 'Mettre en pratique',
    toolsLabel: 'Outils',
    availableTitle: 'Ressources disponibles aujourd’hui',
    availableLead: 'Seules les ressources réellement publiées sont listées.',
    availableTools: 'Outils gratuits en ligne, sans inscription',
    availableGuides: 'Guides pratiques',
    guidesPublished: (n) => `${n} guide(s) publié(s), classés par parcours ci-dessous.`,
    guidesPending: 'Les guides sont en cours de rédaction et de relecture ; ils seront publiés après validation.',
    businessTitle: 'Hooked Academy pour les entreprises',
    business:
      'Des formations sur mesure pour les équipes sont en préparation : ateliers sur vos propres comptes publicitaires, votre site et vos outils. Vous pouvez dès maintenant nous décrire vos besoins ; nous vous répondrons avec un programme adapté.',
    businessCta: 'Décrire mes besoins de formation',
    roadmapTitle: 'L’écosystème Hooked Academy',
    roadmapLead: 'Feuille de route : ce qui est disponible et ce qui est prévu. Aucune date n’est promise.',
    statusAvailable: 'Disponible',
    statusPlanned: 'Prévu',
    roadmap: [
      { title: 'Guides et outils gratuits', text: 'Ressources en accès libre.' },
      { title: 'Cours gratuits et payants', text: 'Modules structurés par niveau.' },
      { title: 'Leçons vidéo et tutoriels', text: 'Démonstrations pas à pas.' },
      { title: 'Parcours d’apprentissage', text: 'Progression guidée par objectif.' },
      { title: 'Masterclasses et webinaires', text: 'Sessions thématiques en direct.' },
      { title: 'Ateliers et bootcamps', text: 'Formats intensifs et pratiques.' },
      { title: 'Comptes apprenants et suivi de progression', text: 'Espace personnel et avancement.' },
      { title: 'Quiz et évaluations', text: 'Vérifier les acquis.' },
      { title: 'Attestations internes', text: 'Attestations de suivi délivrées par Hooked Academy (non diplômantes).' },
      { title: 'Ressources téléchargeables', text: 'Modèles, check-lists et canevas.' },
      { title: 'Communauté et mentorat', text: 'Échanges entre apprenants et praticiens.' },
      { title: 'Formation en entreprise', text: 'Programmes sur mesure pour les équipes.' },
      { title: 'Partenariats pédagogiques', text: 'Collaborations avec des écoles et organisations (à construire).' },
    ],
    architectureTitle: 'Une plateforme pensée avec Hooked Agency OS',
    architecture:
      'La future plateforme sera reliée à Hooked Agency OS : catalogue de contenus, inscriptions et demandes de formation dans le CRM, suivi de progression et mesure de l’audience, sans exposer de données personnelles sur le site public.',
    faqTitle: 'Questions fréquentes',
    faq: [
      { question: 'Hooked Academy est-elle gratuite ?', answer: 'Les ressources publiées aujourd’hui (guides et outils) sont gratuites. Des formations payantes, notamment pour les entreprises, sont prévues.' },
      { question: 'Faut-il créer un compte ?', answer: 'Non. Les comptes apprenants font partie de la feuille de route ; aujourd’hui, tout est en accès libre.' },
      { question: 'Délivrez-vous des certifications ?', answer: 'Pas à ce jour. Des attestations internes de suivi sont prévues ; elles ne sont pas des diplômes ni des certifications officielles.' },
      { question: 'Dans quelles langues ?', answer: 'En français, en anglais et en arabe.' },
      { question: 'Pouvez-vous former mon équipe ?', answer: 'Les formations en entreprise sont en préparation. Décrivez vos besoins via le formulaire de devis : nous vous proposerons un programme adapté.' },
    ],
    finalTitle: 'Apprendre, construire, grandir',
    finalText: 'Commencez avec les outils gratuits, ou parlez-nous de vos besoins de formation.',
  },
  en: {
    heroTitle: 'Hooked Academy: learn digital marketing in Morocco',
    heroLead:
      'Hooked Digital’s education initiative to understand, build and grow a profitable digital presence: free resources today, complete learning paths tomorrow.',
    ctaPrimary: 'Explore the free tools',
    ctaSecondary: 'Train my team',
    definitionTitle: 'What is Hooked Academy?',
    definition:
      'Hooked Academy is Hooked Digital’s education programme, intended to become a dedicated business unit. It shares the methods the agency applies for its clients: strategy, SEO and GEO, advertising, social media, web, branding, artificial intelligence, CRM and data.',
    directAnswer:
      'In short: Hooked Academy helps businesses, marketing teams and freelancers in Morocco learn digital marketing through practice, in French, English and Arabic, starting with free resources (guides and tools) and, later, structured training paths.',
    positioning: [
      'Practice first: every concept leads to an action and a tool.',
      'Rooted in Morocco: examples, channels and constraints of the Moroccan market.',
      'Trilingual: French, English and Arabic.',
      'Honest: verifiable methods, no guaranteed results.',
    ],
    missionTitle: 'Mission, vision and goals',
    mission: [
      { title: 'Mission', text: 'Make digital marketing understandable and actionable for businesses and talent in Morocco.' },
      { title: 'Vision', text: 'Become a reference for digital marketing education in Morocco, directly connected to agency practice.' },
      { title: 'Goals', text: 'Publish quality free resources, structure progressive paths, then offer team training.' },
    ],
    audiencesTitle: 'Who is Hooked Academy for?',
    audiences: [
      { title: 'Business owners and entrepreneurs', text: 'Understand the levers to decide, budget and manage a provider.' },
      { title: 'Marketing and communication teams', text: 'Build skills on everyday channels and tools.' },
      { title: 'Independents and freelancers', text: 'Structure a professional offer and working methods.' },
      { title: 'Students and graduates', text: 'Gain solid, job-oriented foundations.' },
    ],
    approachTitle: 'Our learning approach',
    approach: [
      { title: 'Understand', text: 'Clear definitions and direct answers, without unnecessary jargon.' },
      { title: 'Practise', text: 'Tools and exercises to apply immediately.' },
      { title: 'Measure', text: 'Metrics to check what actually works.' },
      { title: 'Progress', text: 'Successive levels, from beginner to advanced.' },
    ],
    areasTitle: 'Learning areas',
    areasLead: 'Each area links to the agency service that puts it into practice and to related free tools.',
    areas: {
      strategy: { title: 'Digital marketing and strategy', text: 'Goals, budget, KPIs and acquisition plan.' },
      'seo-geo': { title: 'SEO and GEO', text: 'Be found on Google and cited by AI engines.' },
      ads: { title: 'Google Ads, Meta Ads and digital advertising', text: 'Structure, manage and measure profitable campaigns.' },
      social: { title: 'Social media and community management', text: 'Editorial line, engagement and moderation.' },
      web: { title: 'Web development and e-commerce', text: 'Fast websites that convert and can be measured.' },
      brand: { title: 'Branding and audiovisual production', text: 'Brand identity, photo and video content.' },
      ai: { title: 'Artificial intelligence and AI agents', text: 'Concrete uses of AI in marketing and sales.' },
      crm: { title: 'CRM and automation', text: 'Lead follow-up, reminders and workflows.' },
      data: { title: 'Data, analytics and tracking', text: 'Reliable measurement, attribution and dashboards.' },
      business: { title: 'Entrepreneurship and freelancing', text: 'Build a business, set prices and manage profitability.' },
    },
    practiceLabel: 'Put into practice',
    toolsLabel: 'Tools',
    availableTitle: 'Resources available today',
    availableLead: 'Only resources that are actually published are listed.',
    availableTools: 'Free online tools, no sign-up',
    availableGuides: 'Practical guides',
    guidesPublished: (n) => `${n} published guide(s), organised by path below.`,
    guidesPending: 'Guides are being written and reviewed; they will be published once approved.',
    businessTitle: 'Hooked Academy for businesses',
    business:
      'Tailored team training is being prepared: workshops on your own ad accounts, website and tools. You can already describe your needs; we will reply with a suitable programme.',
    businessCta: 'Describe my training needs',
    roadmapTitle: 'The Hooked Academy ecosystem',
    roadmapLead: 'Roadmap: what is available and what is planned. No dates are promised.',
    statusAvailable: 'Available',
    statusPlanned: 'Planned',
    roadmap: [
      { title: 'Free guides and tools', text: 'Open-access resources.' },
      { title: 'Free and paid courses', text: 'Modules structured by level.' },
      { title: 'Video lessons and tutorials', text: 'Step-by-step demonstrations.' },
      { title: 'Learning paths', text: 'Goal-based guided progression.' },
      { title: 'Masterclasses and webinars', text: 'Live themed sessions.' },
      { title: 'Workshops and bootcamps', text: 'Intensive, hands-on formats.' },
      { title: 'Learner accounts and progress tracking', text: 'Personal space and progress.' },
      { title: 'Quizzes and assessments', text: 'Check what you have learned.' },
      { title: 'Internal certificates', text: 'Certificates of completion issued by Hooked Academy (not formal qualifications).' },
      { title: 'Downloadable resources', text: 'Templates, checklists and canvases.' },
      { title: 'Community and mentoring', text: 'Exchanges between learners and practitioners.' },
      { title: 'Corporate training', text: 'Tailored programmes for teams.' },
      { title: 'Educational partnerships', text: 'Collaborations with schools and organisations (to be built).' },
    ],
    architectureTitle: 'A platform designed with Hooked Agency OS',
    architecture:
      'The future platform will be connected to Hooked Agency OS: content catalogue, sign-ups and training requests in the CRM, progress tracking and audience measurement, without exposing personal data on the public website.',
    faqTitle: 'Frequently asked questions',
    faq: [
      { question: 'Is Hooked Academy free?', answer: 'Resources published today (guides and tools) are free. Paid training, especially for businesses, is planned.' },
      { question: 'Do I need an account?', answer: 'No. Learner accounts are on the roadmap; everything is currently open access.' },
      { question: 'Do you issue certifications?', answer: 'Not at this time. Internal certificates of completion are planned; they are not diplomas or official certifications.' },
      { question: 'In which languages?', answer: 'French, English and Arabic.' },
      { question: 'Can you train my team?', answer: 'Corporate training is being prepared. Describe your needs through the quote form and we will propose a suitable programme.' },
    ],
    finalTitle: 'Learn, build, grow',
    finalText: 'Start with the free tools, or tell us about your training needs.',
  },
  ar: {
    heroTitle: 'Hooked Academy: تعلّم التسويق الرقمي في المغرب',
    heroLead:
      'مبادرة Hooked Digital التعليمية لفهم حضور رقمي مربح وبنائه وتنميته: موارد مجانية اليوم، ومسارات تعليمية متكاملة لاحقا.',
    ctaPrimary: 'اكتشف الأدوات المجانية',
    ctaSecondary: 'تدريب فريقي',
    definitionTitle: 'ما هي Hooked Academy؟',
    definition:
      'Hooked Academy هي برنامج التعليم لدى Hooked Digital، ومن المقرر أن تصبح وحدة مستقلة. تنقل الأساليب التي تطبقها الوكالة لعملائها: الاستراتيجية، وSEO وGEO، والإعلان، ووسائل التواصل، والمواقع، والهوية، والذكاء الاصطناعي، وCRM، والبيانات.',
    directAnswer:
      'باختصار: تساعد Hooked Academy الشركات وفرق التسويق والمستقلين في المغرب على تعلّم التسويق الرقمي بالممارسة، بالفرنسية والإنجليزية والعربية، انطلاقا من موارد مجانية (أدلة وأدوات) ثم مسارات تدريبية لاحقة.',
    positioning: [
      'الممارسة أولا: كل مفهوم يؤدي إلى إجراء وأداة.',
      'مرتبطة بالمغرب: أمثلة وقنوات وقيود السوق المغربية.',
      'ثلاثية اللغة: الفرنسية والإنجليزية والعربية.',
      'صادقة: أساليب قابلة للتحقق دون وعود بنتائج مضمونة.',
    ],
    missionTitle: 'المهمة والرؤية والأهداف',
    mission: [
      { title: 'المهمة', text: 'جعل التسويق الرقمي مفهوما وقابلا للتطبيق للشركات والكفاءات في المغرب.' },
      { title: 'الرؤية', text: 'أن تصبح مرجعا لتعلم التسويق الرقمي في المغرب، مرتبطا مباشرة بممارسة الوكالة.' },
      { title: 'الأهداف', text: 'نشر موارد مجانية عالية الجودة، وبناء مسارات متدرجة، ثم تقديم تدريب للفرق.' },
    ],
    audiencesTitle: 'لمن Hooked Academy؟',
    audiences: [
      { title: 'المسيرون ورواد الأعمال', text: 'فهم الرافعات لاتخاذ القرار ووضع الميزانية وتتبع مزود الخدمة.' },
      { title: 'فرق التسويق والتواصل', text: 'تطوير المهارات في القنوات والأدوات اليومية.' },
      { title: 'المستقلون', text: 'بناء عرض وأساليب عمل احترافية.' },
      { title: 'الطلبة والخريجون الجدد', text: 'اكتساب أسس متينة موجهة نحو المهنة.' },
    ],
    approachTitle: 'منهجنا التعليمي',
    approach: [
      { title: 'الفهم', text: 'تعريفات واضحة وإجابات مباشرة دون مصطلحات غير ضرورية.' },
      { title: 'الممارسة', text: 'أدوات وتمارين للتطبيق الفوري.' },
      { title: 'القياس', text: 'مؤشرات للتحقق مما ينجح فعلا.' },
      { title: 'التقدم', text: 'مستويات متتالية من المبتدئ إلى المتقدم.' },
    ],
    areasTitle: 'مجالات التعلم',
    areasLead: 'يرتبط كل مجال بخدمة الوكالة التي تطبقه وبالأدوات المجانية المرتبطة به.',
    areas: {
      strategy: { title: 'التسويق الرقمي والاستراتيجية', text: 'الأهداف والميزانية والمؤشرات وخطة الاكتساب.' },
      'seo-geo': { title: 'SEO وGEO', text: 'الظهور على Google والاستشهاد في محركات الذكاء الاصطناعي.' },
      ads: { title: 'إعلانات Google وMeta والإعلان الرقمي', text: 'هيكلة الحملات المربحة وإدارتها وقياسها.' },
      social: { title: 'وسائل التواصل وإدارة المجتمعات', text: 'الخط التحريري والتنشيط والإشراف.' },
      web: { title: 'تطوير المواقع والتجارة الإلكترونية', text: 'مواقع سريعة تحقق التحويل وقابلة للقياس.' },
      brand: { title: 'الهوية البصرية والإنتاج السمعي البصري', text: 'هوية العلامة ومحتوى الصور والفيديو.' },
      ai: { title: 'الذكاء الاصطناعي ووكلاء الذكاء الاصطناعي', text: 'استخدامات عملية للذكاء الاصطناعي في التسويق والمبيعات.' },
      crm: { title: 'CRM والأتمتة', text: 'متابعة العملاء المحتملين والتذكير وسير العمل.' },
      data: { title: 'البيانات والتحليلات والتتبع', text: 'قياس موثوق وإسناد ولوحات متابعة.' },
      business: { title: 'ريادة الأعمال والعمل الحر', text: 'بناء نشاط وتحديد الأسعار وتتبع الربحية.' },
    },
    practiceLabel: 'للتطبيق',
    toolsLabel: 'أدوات',
    availableTitle: 'الموارد المتاحة اليوم',
    availableLead: 'لا تُعرض إلا الموارد المنشورة فعلا.',
    availableTools: 'أدوات مجانية عبر الإنترنت دون تسجيل',
    availableGuides: 'أدلة عملية',
    guidesPublished: (n) => `${n} دليل منشور، مرتبة حسب المسار أدناه.`,
    guidesPending: 'الأدلة قيد الكتابة والمراجعة، وستُنشر بعد المصادقة عليها.',
    businessTitle: 'Hooked Academy للشركات',
    business:
      'نُعدّ تدريبات مخصصة للفرق: ورشات على حساباتكم الإعلانية وموقعكم وأدواتكم. يمكنكم من الآن وصف احتياجاتكم وسنرد ببرنامج مناسب.',
    businessCta: 'وصف احتياجاتي التدريبية',
    roadmapTitle: 'منظومة Hooked Academy',
    roadmapLead: 'خارطة الطريق: ما هو متاح وما هو مخطط له. لا نَعِد بأي موعد.',
    statusAvailable: 'متاح',
    statusPlanned: 'مخطط له',
    roadmap: [
      { title: 'أدلة وأدوات مجانية', text: 'موارد مفتوحة الوصول.' },
      { title: 'دورات مجانية ومدفوعة', text: 'وحدات حسب المستوى.' },
      { title: 'دروس فيديو وشروحات', text: 'عروض خطوة بخطوة.' },
      { title: 'مسارات تعليمية', text: 'تقدم موجّه حسب الهدف.' },
      { title: 'دروس متقدمة وندوات عبر الإنترنت', text: 'جلسات مباشرة حسب الموضوع.' },
      { title: 'ورشات ومعسكرات مكثفة', text: 'صيغ تطبيقية مكثفة.' },
      { title: 'حسابات المتعلمين وتتبع التقدم', text: 'فضاء شخصي ومستوى التقدم.' },
      { title: 'اختبارات وتقييمات', text: 'التحقق من المكتسبات.' },
      { title: 'شهادات داخلية', text: 'شهادات متابعة تصدرها Hooked Academy (ليست شهادات رسمية).' },
      { title: 'موارد قابلة للتنزيل', text: 'نماذج وقوائم تحقق.' },
      { title: 'مجتمع وإرشاد', text: 'تبادل بين المتعلمين والممارسين.' },
      { title: 'تدريب الشركات', text: 'برامج مخصصة للفرق.' },
      { title: 'شراكات تعليمية', text: 'تعاون مع مدارس ومنظمات (قيد البناء).' },
    ],
    architectureTitle: 'منصة مصممة مع Hooked Agency OS',
    architecture:
      'سترتبط المنصة المستقبلية بـ Hooked Agency OS: فهرس المحتوى، والتسجيلات وطلبات التدريب في CRM، وتتبع التقدم وقياس الجمهور، دون كشف أي بيانات شخصية على الموقع العام.',
    faqTitle: 'أسئلة شائعة',
    faq: [
      { question: 'هل Hooked Academy مجانية؟', answer: 'الموارد المنشورة اليوم (أدلة وأدوات) مجانية. ومن المخطط تقديم تدريبات مدفوعة، خاصة للشركات.' },
      { question: 'هل يجب إنشاء حساب؟', answer: 'لا. حسابات المتعلمين جزء من خارطة الطريق، وكل شيء متاح حاليا دون تسجيل.' },
      { question: 'هل تمنحون شهادات؟', answer: 'ليس حاليا. من المخطط تقديم شهادات متابعة داخلية، وهي ليست شهادات رسمية أو دبلومات.' },
      { question: 'بأي لغات؟', answer: 'بالفرنسية والإنجليزية والعربية.' },
      { question: 'هل يمكنكم تدريب فريقي؟', answer: 'تدريب الشركات قيد الإعداد. صف احتياجاتك عبر نموذج طلب عرض السعر وسنقترح برنامجا مناسبا.' },
    ],
    finalTitle: 'تعلّم، ابنِ، انمُ',
    finalText: 'ابدأ بالأدوات المجانية، أو حدّثنا عن احتياجاتك التدريبية.',
  },
}
