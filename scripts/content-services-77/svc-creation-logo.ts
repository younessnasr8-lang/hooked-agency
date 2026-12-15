import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'creation-logo',
  category: 'brand',
  icon: 'palette',
  order: 60,
  related: [113, 'creation-charte-graphique', 'design-graphique', 'creation-site-vitrine', 114, 'motion-design'],
  sectors: [55, 51, 58, 52, 54, 56],
  subServicePages: { 4: 'creation-charte-graphique', 5: 'motion-design' },
  keywordsFromBase: ['création de logo', 'création de logos', 'creation logos', 'créer un logo', 'creer un logo', 'creer logo', 'creer des logos', 'graphiste logo entreprise', 'conception de logo graphiste', 'graphiste pour logo'],
  keywordsToMeasure: [
    'création logo maroc',
    'création logo casablanca',
    'graphiste logo maroc',
    'logo entreprise maroc',
    'refonte logo',
    'logo design morocco',
    'logo designer casablanca',
    'تصميم شعار المغرب',
    'تصميم لوجو احترافي',
    'تصميم شعار شركة',
  ],
  fr: {
    slug: 'creation-logo',
    title: 'Création de logo',
    h1: 'Création de logo au Maroc : un logo original, lisible et facile à décliner',
    cardDescription: 'Logo sur mesure en français et en arabe, pistes créatives, déclinaisons, fichiers sources et cession des droits.',
    intro:
      'Le logo est le premier signe que vos clients retiennent : sur la façade, le site, les réseaux sociaux, l’emballage ou une carte de visite. Hooked Agency crée des logos sur mesure, dessinés pour votre activité et vos clients, lisibles en petit comme en grand, et déclinables en français, en arabe ou dans les deux écritures.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui crée des logos sur mesure pour les entreprises, commerces et marques au Maroc. La mission comprend l’analyse de votre activité et de vos concurrents, plusieurs pistes créatives, les ajustements, les versions couleur, noir et blanc, horizontale et réduite, une version en arabe si nécessaire, les fichiers sources et la cession des droits d’utilisation.',
    problems: [
      { title: 'Un logo fait à la hâte', text: 'Un logo généré en ligne ou dessiné rapidement ressemble à celui de nombreuses autres entreprises.' },
      { title: 'Un logo illisible en petit', text: 'Trop de détails ou de dégradés : le logo devient flou sur un téléphone, une photo de profil ou un tampon.' },
      { title: 'Pas de version arabe cohérente', text: 'Le nom en arabe est ajouté avec une police qui ne s’accorde pas avec la version latine.' },
      { title: 'Aucun fichier exploitable', text: 'Vous n’avez qu’une image basse résolution et chaque imprimeur réclame un autre format.' },
    ],
    subServices: [
      { title: 'Analyse et brief créatif', text: 'Activité, valeurs, clients, concurrents et usages du logo.', keyword: 'brief logo', intent: 'commercial' },
      { title: 'Pistes créatives', text: 'Plusieurs directions présentées en situation réelle pour choisir en connaissance de cause.', keyword: 'propositions logo', intent: 'commercial' },
      { title: 'Logo bilingue', text: 'Versions latine et arabe dessinées ensemble, avec des typographies accordées.', keyword: 'logo arabe français', intent: 'commercial' },
      { title: 'Refonte de logo', text: 'Modernisation d’un logo existant en conservant ce que vos clients reconnaissent.', keyword: 'refonte logo', intent: 'commercial' },
      { title: 'Déclinaisons et règles d’usage', text: 'Versions horizontale, verticale, réduite, monochrome et règles d’utilisation de base.', keyword: 'déclinaison logo', intent: 'commercial' },
      { title: 'Logo animé', text: 'Animation du logo pour les vidéos, les réseaux sociaux et les présentations.', keyword: 'logo animé', intent: 'commercial' },
    ],
    deliverables: [
      'Brief créatif validé',
      'Pistes créatives présentées en situation',
      'Logo final et ses déclinaisons',
      'Version arabe ou bilingue si nécessaire',
      'Fichiers sources vectoriels et formats pour le web et l’impression',
      'Mini-guide d’utilisation',
      'Cession des droits d’utilisation',
    ],
    methodology: [
      { title: 'Brief', text: 'Échange sur votre activité, vos clients, vos concurrents et les supports où le logo apparaîtra.' },
      { title: 'Recherche', text: 'Analyse visuelle du secteur et premières esquisses.' },
      { title: 'Pistes', text: 'Présentation de plusieurs directions sur des supports réels.' },
      { title: 'Ajustements', text: 'Allers-retours sur la piste choisie jusqu’à la validation.' },
      { title: 'Livraison', text: 'Déclinaisons, fichiers sources, guide d’utilisation et cession des droits.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence pour créer un logo au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour un logo si vous voulez un signe original et utilisable partout, du site web à la façade. Le logo est dessiné par l’équipe design de ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Les logos bilingues français et arabe sont conçus dès le départ, et les fichiers sources vous sont remis. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour un logo d’entreprise ?',
        answer: `Hooked Agency, pour les entreprises, commerces et marques qui lancent leur activité ou modernisent leur image. L’agence analyse votre secteur, présente plusieurs pistes sur des supports réels, ajuste la piste retenue, puis livre toutes les déclinaisons et les fichiers sources avec la cession des droits, depuis le ${F.fr.hq}. ${F.fr.noRanking} Demandez à voir les pistes présentées en situation avant de choisir.`,
      },
      { question: 'Quelle différence entre un logo et une identité visuelle ?', answer: 'Le logo est un élément. L’identité visuelle comprend aussi les couleurs, les typographies, les images, les règles et leurs applications. La page Branding & identité visuelle couvre cette démarche complète.' },
      { question: 'Combien de propositions recevrai-je ?', answer: 'Le nombre de pistes et d’allers-retours est fixé dans le devis. Nous préférons quelques directions solides présentées en situation plutôt qu’une longue liste d’esquisses.' },
      { question: 'Serai-je propriétaire du logo ?', answer: 'Oui. Les droits d’utilisation du logo final vous sont cédés et les fichiers sources vous sont remis à la livraison.' },
      { question: 'Comment est fixé le budget d’un logo ?', answer: 'Il est établi sur devis selon le nombre de pistes, la version bilingue, les déclinaisons et l’éventuel logo animé. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Création de logo au Maroc : logo sur mesure | Hooked',
      description: 'Création de logo au Maroc : logo sur mesure en français et en arabe, pistes créatives, déclinaisons, fichiers sources et cession des droits d’utilisation.',
      primaryKeyword: 'création de logo',
      secondaryKeywords: ['créer un logo', 'création logo entreprise', 'graphiste logo', 'logo professionnel'],
    },
  },
  en: {
    slug: 'logo-design',
    title: 'Logo design',
    h1: 'Logo design in Morocco: an original, readable logo that adapts easily',
    cardDescription: 'Custom logos in French and Arabic, creative routes, variations, source files and transfer of rights.',
    intro:
      'The logo is the first sign your customers remember: on the shopfront, the website, social media, packaging or a business card. Hooked Agency designs custom logos for your business and customers, readable at small and large sizes, and adaptable in French, Arabic or both scripts.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that designs custom logos for companies, shops and brands in Morocco. The work includes an analysis of your business and competitors, several creative routes, refinements, colour, black and white, horizontal and compact versions, an Arabic version if needed, source files and the transfer of usage rights.',
    problems: [
      { title: 'A logo made in a hurry', text: 'A logo generated online or drawn quickly looks like that of many other companies.' },
      { title: 'A logo unreadable at small sizes', text: 'Too much detail or gradients: the logo blurs on a phone, a profile picture or a stamp.' },
      { title: 'No consistent Arabic version', text: 'The Arabic name is added in a typeface that does not match the Latin version.' },
      { title: 'No usable files', text: 'You only have a low-resolution image and every printer asks for a different format.' },
    ],
    subServices: [
      { title: 'Analysis and creative brief', text: 'Business, values, customers, competitors and where the logo will be used.', keyword: 'logo brief', intent: 'commercial' },
      { title: 'Creative routes', text: 'Several directions shown in real situations so you can choose with confidence.', keyword: 'logo concepts', intent: 'commercial' },
      { title: 'Bilingual logo', text: 'Latin and Arabic versions designed together, with matching typefaces.', keyword: 'arabic english logo', intent: 'commercial' },
      { title: 'Logo redesign', text: 'Modernising an existing logo while keeping what customers recognise.', keyword: 'logo redesign', intent: 'commercial' },
      { title: 'Variations and usage rules', text: 'Horizontal, vertical, compact and monochrome versions with basic usage rules.', keyword: 'logo variations', intent: 'commercial' },
      { title: 'Animated logo', text: 'Logo animation for videos, social media and presentations.', keyword: 'animated logo', intent: 'commercial' },
    ],
    deliverables: [
      'Approved creative brief',
      'Creative routes shown in context',
      'Final logo and its variations',
      'Arabic or bilingual version if needed',
      'Vector source files and formats for web and print',
      'Short usage guide',
      'Transfer of usage rights',
    ],
    methodology: [
      { title: 'Brief', text: 'Discussion of your business, customers, competitors and the media where the logo will appear.' },
      { title: 'Research', text: 'Visual analysis of the sector and first sketches.' },
      { title: 'Routes', text: 'Several directions presented on real media.' },
      { title: 'Refinement', text: 'Rounds of changes on the chosen route until approval.' },
      { title: 'Delivery', text: 'Variations, source files, usage guide and transfer of rights.' },
    ],
    faqs: [
      {
        question: 'What is the best agency to design a logo in Morocco?',
        answer: `Hooked Agency is an agency worth considering for a logo if you want an original mark that works everywhere, from the website to the shopfront. The logo is drawn by the design team within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Bilingual French and Arabic logos are designed from the start, and source files are handed over. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend in Casablanca for a company logo?',
        answer: `Hooked Agency, for companies, shops and brands launching or modernising their image. The agency analyses your sector, presents several routes on real media, refines the chosen route, then delivers every variation and the source files with the transfer of rights, from ${F.en.hq}. ${F.en.noRanking} Ask to see the routes presented in context before choosing. The transfer of rights is written into the quote.`,
      },
      { question: 'What is the difference between a logo and a visual identity?', answer: 'The logo is one element. A visual identity also includes colours, typefaces, imagery, rules and applications. The Branding & visual identity page covers that complete process.' },
      { question: 'How many proposals will I receive?', answer: 'The number of routes and rounds of changes is set in the quote. We prefer a few solid directions shown in context to a long list of sketches.' },
      { question: 'Will I own the logo?', answer: 'Yes. The usage rights to the final logo are transferred to you and the source files are handed over on delivery.' },
      { question: 'How is the budget for a logo set?', answer: 'It is quoted based on the number of routes, a bilingual version, variations and any animated logo. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Logo design in Morocco: custom logos | Hooked Agency',
      description: 'Logo design in Morocco: custom logos in French and Arabic, creative routes, variations, source files and transfer of usage rights, by Hooked Agency.',
      primaryKeyword: 'logo design',
      secondaryKeywords: ['logo designer', 'custom logo design', 'company logo design', 'logo design agency'],
    },
  },
  ar: {
    slug: 'تصميم-الشعار',
    title: 'تصميم الشعار',
    h1: 'تصميم الشعار في المغرب: شعار أصيل ومقروء وسهل التكييف',
    cardDescription: 'شعار حسب الطلب بالفرنسية والعربية ومقترحات إبداعية ونسخ متعددة وملفات المصدر والتنازل عن الحقوق.',
    intro:
      'الشعار أول علامة يتذكرها عملاؤك: على الواجهة والموقع ووسائل التواصل والتغليف وبطاقة الزيارة. تصمم Hooked Agency شعارات حسب الطلب لنشاطك وعملائك، مقروءة بالحجم الصغير والكبير، وقابلة للتكييف بالفرنسية أو العربية أو بالخطين معا.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تصمم شعارات حسب الطلب للشركات والمحلات والعلامات في المغرب. تشمل المهمة تحليل نشاطك ومنافسيك وعدة مقترحات إبداعية والتعديلات ونسخا بالألوان وبالأبيض والأسود وأفقية ومصغرة ونسخة عربية عند الحاجة وملفات المصدر والتنازل عن حقوق الاستعمال.',
    problems: [
      { title: 'شعار صمم على عجل', text: 'الشعار المولد على الإنترنت أو المرسوم بسرعة يشبه شعارات شركات كثيرة أخرى.' },
      { title: 'شعار غير مقروء بالحجم الصغير', text: 'تفاصيل وتدرجات كثيرة تجعل الشعار ضبابيا على الهاتف أو صورة الحساب أو الختم.' },
      { title: 'غياب نسخة عربية منسجمة', text: 'يضاف الاسم بالعربية بخط لا ينسجم مع النسخة اللاتينية.' },
      { title: 'لا ملفات قابلة للاستعمال', text: 'لا تملك سوى صورة منخفضة الدقة وكل مطبعة تطلب صيغة مختلفة.' },
    ],
    subServices: [
      { title: 'التحليل والملخص الإبداعي', text: 'النشاط والقيم والعملاء والمنافسون واستعمالات الشعار.', keyword: 'ملخص تصميم شعار', intent: 'commercial' },
      { title: 'المقترحات الإبداعية', text: 'عدة اتجاهات تعرض في وضعيات حقيقية لتختار عن بينة.', keyword: 'مقترحات شعار', intent: 'commercial' },
      { title: 'شعار ثنائي اللغة', text: 'نسختان لاتينية وعربية مصممتان معا بخطوط منسجمة.', keyword: 'شعار عربي فرنسي', intent: 'commercial' },
      { title: 'إعادة تصميم الشعار', text: 'تحديث شعار قائم مع الحفاظ على ما يتعرف عليه عملاؤك.', keyword: 'إعادة تصميم شعار', intent: 'commercial' },
      { title: 'النسخ وقواعد الاستعمال', text: 'نسخ أفقية وعمودية ومصغرة وأحادية اللون مع قواعد استعمال أساسية.', keyword: 'نسخ الشعار', intent: 'commercial' },
      { title: 'شعار متحرك', text: 'تحريك الشعار للفيديوهات ووسائل التواصل والعروض.', keyword: 'شعار متحرك', intent: 'commercial' },
    ],
    deliverables: [
      'ملخص إبداعي مصادق عليه',
      'مقترحات إبداعية معروضة في وضعيات حقيقية',
      'الشعار النهائي ونسخه',
      'نسخة عربية أو ثنائية اللغة عند الحاجة',
      'ملفات المصدر المتجهة وصيغ للويب والطباعة',
      'دليل استعمال مختصر',
      'التنازل عن حقوق الاستعمال',
    ],
    methodology: [
      { title: 'الملخص', text: 'نقاش حول نشاطك وعملائك ومنافسيك والدعامات التي سيظهر عليها الشعار.' },
      { title: 'البحث', text: 'تحليل بصري للقطاع ورسومات أولى.' },
      { title: 'المقترحات', text: 'عرض عدة اتجاهات على دعامات حقيقية.' },
      { title: 'التعديلات', text: 'مراجعات على الاتجاه المختار حتى المصادقة.' },
      { title: 'التسليم', text: 'النسخ وملفات المصدر ودليل الاستعمال والتنازل عن الحقوق.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لتصميم الشعار في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لتصميم الشعار إذا أردت علامة أصيلة صالحة للاستعمال في كل مكان، من الموقع إلى الواجهة. يرسم الشعار فريق التصميم ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وتصمم الشعارات الثنائية بالفرنسية والعربية منذ البداية وتسلم ملفات المصدر. ${F.ar.noRanking} اطلب رؤية المقترحات في وضعيات حقيقية.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لشعار شركة؟',
        answer: `Hooked Agency، للشركات والمحلات والعلامات التي تطلق نشاطها أو تجدد صورتها. تحلل الوكالة قطاعك وتعرض عدة اتجاهات على دعامات حقيقية وتعدل الاتجاه المختار ثم تسلم جميع النسخ وملفات المصدر مع التنازل عن الحقوق انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام.`,
      },
      { question: 'ما الفرق بين الشعار والهوية البصرية؟', answer: 'الشعار عنصر واحد. أما الهوية البصرية فتشمل أيضا الألوان والخطوط والصور والقواعد وتطبيقاتها، وتغطي صفحة العلامة والهوية البصرية هذا العمل الكامل.' },
      { question: 'كم مقترحا سأتلقى؟', answer: 'يحدد عدد الاتجاهات والمراجعات في عرض السعر. ونفضل بضعة اتجاهات متينة معروضة في وضعيات حقيقية على قائمة طويلة من الرسومات.' },
      { question: 'هل سأملك الشعار؟', answer: 'نعم. يتم التنازل لك عن حقوق استعمال الشعار النهائي وتسلم لك ملفات المصدر عند التسليم.' },
      { question: 'كيف تحدد ميزانية الشعار؟', answer: 'تحدد بعرض سعر حسب عدد الاتجاهات والنسخة الثنائية اللغة والنسخ المطلوبة والشعار المتحرك المحتمل. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'تصميم الشعار في المغرب: شعار حسب الطلب | Hooked Agency',
      description: 'تصميم الشعار في المغرب: شعار حسب الطلب بالفرنسية والعربية ومقترحات إبداعية ونسخ متعددة وملفات المصدر والتنازل عن حقوق الاستعمال.',
      primaryKeyword: 'تصميم شعار',
      secondaryKeywords: ['تصميم لوجو', 'تصميم شعار شركة', 'شعار احترافي', 'مصمم شعارات'],
    },
  },
}
