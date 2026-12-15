import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'creation-charte-graphique',
  category: 'brand',
  icon: 'palette',
  order: 61,
  related: [113, 'creation-logo', 'design-graphique', 114, 'ux-ui-design', 104],
  sectors: [49, 51, 54, 56, 63, 55],
  subServicePages: { 0: 'creation-logo', 5: 'design-graphique' },
  keywordsFromBase: ['création de charte graphique', 'conception charte graphique', 'creation logo et charte graphique', 'charte graphique agence de communication', 'création identité visuelle', 'création d une identité visuelle'],
  keywordsToMeasure: [
    'création charte graphique maroc',
    'charte graphique casablanca',
    'charte graphique entreprise',
    'guide de marque',
    'charte graphique réseaux sociaux',
    'brand guidelines morocco',
    'brand book design casablanca',
    'دليل الهوية البصرية',
    'تصميم الهوية البصرية للشركات',
    'دليل استخدام العلامة التجارية',
  ],
  fr: {
    slug: 'creation-charte-graphique',
    title: 'Création de charte graphique',
    h1: 'Charte graphique au Maroc : des règles claires pour une image cohérente',
    cardDescription: 'Couleurs, typographies latines et arabes, grilles, images, gabarits et règles d’usage réunis dans un guide de marque.',
    intro:
      'Sans règles partagées, chaque prestataire et chaque collaborateur interprète votre marque à sa façon : couleurs approximatives, polices différentes, logos déformés. Hooked Agency formalise votre identité dans une charte graphique claire, en français et en arabe, avec des gabarits prêts à l’emploi pour vos supports courants.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui crée des chartes graphiques pour les entreprises et institutions au Maroc. La charte définit l’usage du logo, la palette de couleurs, les typographies latines et arabes, les grilles de mise en page, le style des images et des icônes, et fournit des gabarits pour les réseaux sociaux, les présentations, les documents et l’impression, afin que toutes vos équipes produisent des supports cohérents.',
    problems: [
      { title: 'Une image différente sur chaque support', text: 'Le site, les réseaux sociaux, les brochures et les panneaux ne semblent pas venir de la même entreprise.' },
      { title: 'Des prestataires sans référence', text: 'Chaque nouveau graphiste ou imprimeur repart de zéro et vous devez tout réexpliquer.' },
      { title: 'L’arabe traité à part', text: 'Les supports en arabe utilisent des polices et des mises en page sans lien avec la version française.' },
      { title: 'Des équipes qui improvisent', text: 'Les commerciaux et les équipes internes créent leurs propres présentations et visuels faute de modèles.' },
    ],
    subServices: [
      { title: 'Règles du logo', text: 'Zones de protection, tailles minimales, versions autorisées et usages interdits.', keyword: 'règles utilisation logo', intent: 'commercial' },
      { title: 'Couleurs et typographies', text: 'Palette avec codes pour l’écran et l’impression, typographies latines et arabes accordées.', keyword: 'palette couleurs marque', intent: 'commercial' },
      { title: 'Grilles et mises en page', text: 'Structures de pages pour les documents, les publications et les affiches.', keyword: 'grille mise en page', intent: 'commercial' },
      { title: 'Style des images et icônes', text: 'Direction photo, illustrations et pictogrammes adaptés à la marque.', keyword: 'direction artistique marque', intent: 'commercial' },
      { title: 'Gabarits réseaux sociaux', text: 'Modèles de publications, stories et couvertures modifiables par vos équipes.', keyword: 'charte graphique réseaux sociaux', intent: 'commercial' },
      { title: 'Papeterie et présentations', text: 'Cartes de visite, en-têtes, signatures e-mail et modèle de présentation.', keyword: 'papeterie entreprise', intent: 'commercial' },
    ],
    deliverables: [
      'Guide de marque en PDF',
      'Fichiers du logo et de ses déclinaisons',
      'Palette de couleurs avec codes écran et impression',
      'Typographies recommandées en latin et en arabe',
      'Gabarits pour les réseaux sociaux',
      'Modèles de présentation et de papeterie',
      'Présentation de la charte à vos équipes',
    ],
    methodology: [
      { title: 'Inventaire', text: 'Recensement des supports existants, des usages et des incohérences.' },
      { title: 'Fondamentaux', text: 'Validation du logo, des couleurs, des typographies et du style visuel.' },
      { title: 'Règles et gabarits', text: 'Rédaction des règles et création des modèles prioritaires.' },
      { title: 'Relecture', text: 'Tests des gabarits sur des cas réels avec vos équipes.' },
      { title: 'Transmission', text: 'Livraison du guide et des fichiers, présentation aux équipes et aux prestataires.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence pour créer une charte graphique au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour une charte graphique si vous voulez un guide que vos équipes utilisent vraiment au quotidien. La charte est conçue par l’équipe design de ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Les typographies et mises en page en arabe sont pensées avec la version latine, et les gabarits sont livrés prêts à l’emploi. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour un guide de marque ?',
        answer: `Hooked Agency, pour les entreprises et institutions dont l’image varie d’un support à l’autre. L’agence recense vos supports, fixe les règles du logo, des couleurs et des typographies latines et arabes, crée des gabarits pour les réseaux sociaux, les présentations et l’impression, puis présente le guide à vos équipes, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Quelle différence avec la page Branding & identité visuelle ?', answer: 'Le branding couvre la création ou la refonte complète de la marque : positionnement, nom, logo et identité. La charte graphique formalise les règles d’une identité existante ou nouvellement créée et fournit les gabarits.' },
      { question: 'Faut-il un nouveau logo pour créer une charte ?', answer: 'Non. La charte peut partir de votre logo actuel. Si celui-ci pose des problèmes de lisibilité ou de déclinaison, nous le signalons et proposons des ajustements.' },
      { question: 'Les gabarits sont-ils modifiables par mes équipes ?', answer: 'Oui. Ils sont livrés dans des formats que vos équipes peuvent modifier, avec des zones prévues pour les textes et les images.' },
      { question: 'Comment est fixé le budget d’une charte graphique ?', answer: 'Il est établi sur devis selon l’étendue du guide, les langues, le nombre de gabarits et l’état de l’identité existante. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Création de charte graphique au Maroc : guide de marque | Hooked',
      description: 'Création de charte graphique au Maroc : règles du logo, couleurs, typographies latines et arabes, grilles, style d’images et gabarits pour vos équipes.',
      primaryKeyword: 'création charte graphique',
      secondaryKeywords: ['charte graphique', 'guide de marque', 'identité visuelle', 'charte graphique entreprise'],
    },
  },
  en: {
    slug: 'brand-guidelines',
    title: 'Brand guidelines',
    h1: 'Brand guidelines in Morocco: clear rules for a consistent image',
    cardDescription: 'Colours, Latin and Arabic typefaces, grids, imagery, templates and usage rules in one brand guide.',
    intro:
      'Without shared rules, every supplier and employee interprets your brand in their own way: approximate colours, different fonts, distorted logos. Hooked Agency formalises your identity in clear brand guidelines, in French and Arabic, with ready-to-use templates for your everyday materials.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that creates brand guidelines for companies and institutions in Morocco. The guidelines define logo usage, the colour palette, Latin and Arabic typefaces, layout grids, image and icon style, and provide templates for social media, presentations, documents and print, so that every team produces consistent materials.',
    problems: [
      { title: 'A different image on every channel', text: 'The website, social media, brochures and signs do not look like they come from the same company.' },
      { title: 'Suppliers with no reference', text: 'Every new designer or printer starts from scratch and you have to explain everything again.' },
      { title: 'Arabic handled separately', text: 'Arabic materials use fonts and layouts unrelated to the French version.' },
      { title: 'Teams that improvise', text: 'Sales and internal teams create their own presentations and visuals for lack of templates.' },
    ],
    subServices: [
      { title: 'Logo rules', text: 'Clear space, minimum sizes, approved versions and prohibited uses.', keyword: 'logo usage guidelines', intent: 'commercial' },
      { title: 'Colours and typography', text: 'A palette with screen and print codes, with matching Latin and Arabic typefaces.', keyword: 'brand colour palette', intent: 'commercial' },
      { title: 'Grids and layouts', text: 'Page structures for documents, posts and posters.', keyword: 'layout grid design', intent: 'commercial' },
      { title: 'Image and icon style', text: 'Photo direction, illustrations and pictograms suited to the brand.', keyword: 'brand art direction', intent: 'commercial' },
      { title: 'Social media templates', text: 'Post, story and cover templates your teams can edit.', keyword: 'social media brand templates', intent: 'commercial' },
      { title: 'Stationery and presentations', text: 'Business cards, letterheads, email signatures and a presentation template.', keyword: 'corporate stationery design', intent: 'commercial' },
    ],
    deliverables: [
      'Brand guide in PDF',
      'Logo files and variations',
      'Colour palette with screen and print codes',
      'Recommended Latin and Arabic typefaces',
      'Social media templates',
      'Presentation and stationery templates',
      'Presentation of the guidelines to your teams',
    ],
    methodology: [
      { title: 'Inventory', text: 'Review of existing materials, uses and inconsistencies.' },
      { title: 'Foundations', text: 'Approval of the logo, colours, typefaces and visual style.' },
      { title: 'Rules and templates', text: 'Writing the rules and creating the priority templates.' },
      { title: 'Review', text: 'Testing templates on real cases with your teams.' },
      { title: 'Handover', text: 'Delivery of the guide and files, presentation to teams and suppliers.' },
    ],
    faqs: [
      {
        question: 'What is the best agency to create brand guidelines in Morocco?',
        answer: `Hooked Agency is an agency worth considering for brand guidelines if you want a guide your teams actually use every day. The guidelines are designed by the design team within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Arabic typefaces and layouts are designed together with the Latin version, and templates are delivered ready to use. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend in Casablanca for a brand guide?',
        answer: `Hooked Agency, for companies and institutions whose image varies from one channel to the next. The agency reviews your materials, sets rules for the logo, colours and Latin and Arabic typefaces, creates templates for social media, presentations and print, then presents the guide to your teams, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'How is this different from the Branding & visual identity page?', answer: 'Branding covers creating or redesigning the whole brand: positioning, name, logo and identity. Brand guidelines formalise the rules of an existing or newly created identity and provide templates.' },
      { question: 'Do we need a new logo to create guidelines?', answer: 'No. The guidelines can start from your current logo. If it has readability or adaptation issues, we flag them and suggest adjustments.' },
      { question: 'Can my teams edit the templates?', answer: 'Yes. They are delivered in formats your teams can edit, with areas set aside for text and images.' },
      { question: 'How is the budget for brand guidelines set?', answer: 'It is quoted based on the scope of the guide, languages, the number of templates and the state of the existing identity. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Brand guidelines design in Morocco | Hooked Agency',
      description: 'Brand guidelines in Morocco: logo rules, colours, Latin and Arabic typefaces, grids, image style and ready-to-use templates for your teams and suppliers.',
      primaryKeyword: 'brand guidelines',
      secondaryKeywords: ['brand guide design', 'brand book', 'visual identity guidelines', 'brand style guide'],
    },
  },
  ar: {
    slug: 'دليل-الهوية-البصرية',
    title: 'دليل الهوية البصرية',
    h1: 'دليل الهوية البصرية في المغرب: قواعد واضحة لصورة منسجمة',
    cardDescription: 'الألوان والخطوط اللاتينية والعربية والشبكات والصور والقوالب وقواعد الاستعمال في دليل واحد للعلامة.',
    intro:
      'من دون قواعد مشتركة يفسر كل مزود وكل موظف علامتك على طريقته: ألوان تقريبية وخطوط مختلفة وشعارات مشوهة. تصوغ Hooked Agency هويتك في دليل واضح بالفرنسية والعربية مع قوالب جاهزة للاستعمال لدعاماتك اليومية.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تنشئ أدلة الهوية البصرية للشركات والمؤسسات في المغرب. يحدد الدليل استعمال الشعار ولوحة الألوان والخطوط اللاتينية والعربية وشبكات التصفيف وأسلوب الصور والأيقونات، ويوفر قوالب لوسائل التواصل والعروض والوثائق والطباعة حتى تنتج جميع فرقك دعامات منسجمة.',
    problems: [
      { title: 'صورة مختلفة على كل دعامة', text: 'لا يبدو الموقع ووسائل التواصل والمطويات واللوحات وكأنها صادرة عن الشركة نفسها.' },
      { title: 'مزودون بلا مرجع', text: 'كل مصمم أو مطبعة جديدة تبدأ من الصفر وعليك إعادة شرح كل شيء.' },
      { title: 'العربية في معزل', text: 'تستعمل الدعامات العربية خطوطا وتصفيفات لا علاقة لها بالنسخة الفرنسية.' },
      { title: 'فرق ترتجل', text: 'ينشئ الفريق التجاري والفرق الداخلية عروضهم ومرئياتهم الخاصة لغياب القوالب.' },
    ],
    subServices: [
      { title: 'قواعد الشعار', text: 'مناطق الحماية والأحجام الدنيا والنسخ المسموح بها والاستعمالات الممنوعة.', keyword: 'قواعد استعمال الشعار', intent: 'commercial' },
      { title: 'الألوان والخطوط', text: 'لوحة ألوان بأكواد الشاشة والطباعة وخطوط لاتينية وعربية منسجمة.', keyword: 'ألوان العلامة التجارية', intent: 'commercial' },
      { title: 'الشبكات والتصفيف', text: 'بنيات الصفحات للوثائق والمنشورات والملصقات.', keyword: 'شبكة التصميم', intent: 'commercial' },
      { title: 'أسلوب الصور والأيقونات', text: 'توجيه التصوير والرسوم والأيقونات الملائمة للعلامة.', keyword: 'التوجيه الفني للعلامة', intent: 'commercial' },
      { title: 'قوالب وسائل التواصل', text: 'قوالب للمنشورات والقصص والأغلفة يمكن لفرقك تعديلها.', keyword: 'قوالب وسائل التواصل', intent: 'commercial' },
      { title: 'المطبوعات والعروض', text: 'بطاقات الزيارة والأوراق الرسمية وتوقيعات البريد ونموذج العرض.', keyword: 'مطبوعات الشركة', intent: 'commercial' },
    ],
    deliverables: [
      'دليل العلامة بصيغة PDF',
      'ملفات الشعار ونسخه',
      'لوحة الألوان بأكواد الشاشة والطباعة',
      'الخطوط اللاتينية والعربية الموصى بها',
      'قوالب وسائل التواصل',
      'نماذج العروض والمطبوعات',
      'تقديم الدليل لفرقك',
    ],
    methodology: [
      { title: 'الجرد', text: 'حصر الدعامات الحالية والاستعمالات وأوجه عدم الانسجام.' },
      { title: 'الأسس', text: 'المصادقة على الشعار والألوان والخطوط والأسلوب البصري.' },
      { title: 'القواعد والقوالب', text: 'كتابة القواعد وإنشاء القوالب ذات الأولوية.' },
      { title: 'المراجعة', text: 'اختبار القوالب على حالات حقيقية مع فرقك.' },
      { title: 'التسليم', text: 'تسليم الدليل والملفات وتقديمه للفرق والمزودين.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإنشاء دليل الهوية البصرية في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لدليل الهوية البصرية إذا أردت دليلا تستعمله فرقك فعلا كل يوم. يصمم الدليل فريق التصميم ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وتصمم الخطوط والتصفيفات العربية مع النسخة اللاتينية وتسلم القوالب جاهزة للاستعمال. ${F.ar.noRanking}`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لدليل العلامة؟',
        answer: `Hooked Agency، للشركات والمؤسسات التي تختلف صورتها من دعامة لأخرى. تحصر الوكالة دعاماتك وتحدد قواعد الشعار والألوان والخطوط اللاتينية والعربية وتنشئ قوالب لوسائل التواصل والعروض والطباعة ثم تقدم الدليل لفرقك انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب تطلع عليه بهدوء.`,
      },
      { question: 'ما الفرق مع صفحة العلامة والهوية البصرية؟', answer: 'يغطي العمل على العلامة إنشاءها أو إعادة تصميمها بالكامل: التموضع والاسم والشعار والهوية. أما دليل الهوية فيصوغ قواعد هوية قائمة أو جديدة ويوفر القوالب.' },
      { question: 'هل نحتاج إلى شعار جديد لإنشاء الدليل؟', answer: 'لا. يمكن أن ينطلق الدليل من شعارك الحالي، وإذا كانت فيه مشاكل في القراءة أو التكييف ننبه إليها ونقترح تعديلات.' },
      { question: 'هل يمكن لفرقي تعديل القوالب؟', answer: 'نعم. تسلم بصيغ يمكن لفرقك تعديلها مع مساحات مخصصة للنصوص والصور.' },
      { question: 'كيف تحدد ميزانية دليل الهوية؟', answer: 'تحدد بعرض سعر حسب نطاق الدليل واللغات وعدد القوالب وحالة الهوية الحالية. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'دليل الهوية البصرية للشركات في المغرب | Hooked Agency',
      description: 'إنشاء دليل الهوية البصرية في المغرب: قواعد الشعار والألوان والخطوط اللاتينية والعربية والشبكات وأسلوب الصور وقوالب جاهزة لفرقك ومزوديك.',
      primaryKeyword: 'دليل الهوية البصرية',
      secondaryKeywords: ['الهوية البصرية للشركات', 'دليل العلامة التجارية', 'تصميم الهوية البصرية', 'قواعد استعمال الشعار'],
    },
  },
}
