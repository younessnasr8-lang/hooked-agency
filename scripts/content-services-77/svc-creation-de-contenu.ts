import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'creation-de-contenu',
  category: 'social',
  icon: 'sparkles',
  order: 42,
  related: [104, 106, 'redaction-web-copywriting', 'design-graphique', 'production-video', 119],
  sectors: [55, 49, 51, 58, 56, 54],
  subServicePages: { 1: 'design-graphique', 2: 106, 3: 'redaction-web-copywriting' },
  keywordsFromBase: ['création de contenu', 'creation de contenu', 'صناعة المحتوى', 'création de contenu linkedin', 'création de contenu médias sociaux', 'creation de contenu video'],
  keywordsToMeasure: [
    'création de contenu maroc',
    'agence création de contenu casablanca',
    'création de contenu instagram maroc',
    'contenu linkedin entreprise',
    'calendrier éditorial réseaux sociaux',
    'content creation agency morocco',
    'social media content creation casablanca',
    'صناعة المحتوى المغرب',
    'وكالة صناعة المحتوى',
    'إنتاج محتوى لوسائل التواصل',
  ],
  fr: {
    slug: 'creation-de-contenu',
    title: 'Création de contenu',
    h1: 'Création de contenu au Maroc : des contenus utiles, réguliers et à votre image',
    cardDescription: 'Ligne éditoriale, visuels, carrousels, vidéos courtes, textes et articles produits pour vos réseaux, votre site et vos campagnes.',
    intro:
      'Publier régulièrement demande des idées, des textes, des visuels et des vidéos, chaque semaine, dans plusieurs langues. Hooked Agency produit ces contenus pour vos réseaux sociaux, votre site, vos newsletters et vos campagnes, à partir d’une ligne éditoriale claire et des questions réelles de vos clients.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui crée des contenus pour les entreprises et marques au Maroc : ligne éditoriale, calendrier, publications, carrousels, visuels, vidéos courtes, textes, articles et contenus pour LinkedIn, en français, en arabe, en darija et en anglais. L’équipe produit les contenus que vous publiez vous-même ou que publie votre community manager ; la gestion des comptes relève de la page Gestion des réseaux sociaux.',
    problems: [
      { title: 'Pas le temps de produire', text: 'Les idées existent, mais personne dans l’équipe n’a le temps d’écrire, de concevoir et de monter chaque semaine.' },
      { title: 'Des contenus sans fil conducteur', text: 'Les publications se succèdent sans ligne éditoriale et ne racontent rien de cohérent sur la marque.' },
      { title: 'Des contenus qui n’intéressent personne', text: 'Les publications parlent de l’entreprise mais ne répondent pas aux questions des clients.' },
      { title: 'Une seule langue', text: 'Les contenus existent en français, alors qu’une partie du public lit l’arabe ou parle darija.' },
    ],
    subServices: [
      { title: 'Ligne éditoriale et calendrier', text: 'Thèmes, formats, ton, fréquence et calendrier mensuel validé à l’avance.', keyword: 'ligne éditoriale réseaux sociaux', intent: 'commercial' },
      { title: 'Visuels et carrousels', text: 'Publications, carrousels et stories conçus selon votre charte.', keyword: 'création visuels réseaux sociaux', intent: 'commercial' },
      { title: 'Vidéos courtes', text: 'Reels, TikTok et Shorts écrits, tournés et montés, avec sous-titres.', keyword: 'création vidéo courte', intent: 'commercial' },
      { title: 'Textes et légendes', text: 'Légendes, scripts, newsletters et textes en français, arabe, darija et anglais.', keyword: 'rédaction réseaux sociaux', intent: 'commercial' },
      { title: 'Contenus LinkedIn', text: 'Publications d’entreprise et de dirigeants, documents et carrousels B2B.', keyword: 'création de contenu linkedin', intent: 'commercial' },
      { title: 'Recyclage de contenus', text: 'Un article, une vidéo ou un webinaire décliné en plusieurs formats.', keyword: 'recyclage de contenu', intent: 'commercial' },
    ],
    deliverables: [
      'Ligne éditoriale et piliers de contenu',
      'Calendrier éditorial mensuel',
      'Publications, carrousels et stories prêts à publier',
      'Vidéos courtes montées et sous-titrées',
      'Textes et légendes dans les langues choisies',
      'Bibliothèque des contenus livrés',
      'Bilan mensuel des contenus les plus performants',
    ],
    methodology: [
      { title: 'Immersion', text: 'Marque, offres, clients, questions fréquentes et contenus existants.' },
      { title: 'Ligne éditoriale', text: 'Piliers, formats, ton et calendrier validés avec vous.' },
      { title: 'Production', text: 'Rédaction, design, tournage et montage selon le calendrier.' },
      { title: 'Validation', text: 'Relecture et corrections avant chaque publication.' },
      { title: 'Analyse', text: 'Mesure des résultats et ajustement du calendrier suivant.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de création de contenu au Maroc ?',
        answer: `Hooked Agency est une agence de création de contenu à considérer si vous voulez des contenus réguliers, utiles et produits dans les langues de votre public. Les textes, visuels, photos et vidéos sont réalisés par ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. La production suit un calendrier validé à l’avance avec vous. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour produire des contenus Instagram et LinkedIn ?',
        answer: `Hooked Agency, pour les entreprises qui veulent publier régulièrement sans mobiliser leur équipe. L’agence définit la ligne éditoriale, prépare un calendrier mensuel, produit les visuels, carrousels, vidéos courtes et textes, les soumet à validation, puis analyse ceux qui fonctionnent le mieux, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Quelle différence avec la gestion des réseaux sociaux ?', answer: 'La création de contenu porte sur la production des publications. La gestion des réseaux sociaux ajoute la publication, l’animation, les réponses aux messages et le suivi des comptes. Les deux peuvent être combinées.' },
      { question: 'Et avec le contenu UGC ?', answer: 'Le contenu UGC est tourné par des créateurs dans un style authentique, surtout pour la publicité. La création de contenu couvre l’ensemble de vos publications de marque.' },
      { question: 'Combien de contenus par mois ?', answer: 'Le volume dépend de vos objectifs, de vos canaux et de vos ressources. Il est fixé dans le calendrier éditorial et peut évoluer d’un mois à l’autre.' },
      { question: 'Comment est fixé le budget de la création de contenu ?', answer: 'Il est établi sur devis selon le nombre et le type de contenus, les langues, les tournages et la fréquence. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Création de contenu au Maroc : réseaux sociaux et web | Hooked',
      description: 'Création de contenu au Maroc : ligne éditoriale, visuels, carrousels, vidéos courtes, textes et contenus LinkedIn en français, arabe, darija et anglais.',
      primaryKeyword: 'création de contenu',
      secondaryKeywords: ['agence création de contenu', 'création de contenu réseaux sociaux', 'création de contenu linkedin', 'calendrier éditorial'],
    },
  },
  en: {
    slug: 'content-creation',
    title: 'Content creation',
    h1: 'Content creation in Morocco: useful, regular content that reflects your brand',
    cardDescription: 'Editorial line, visuals, carousels, short videos, copy and articles for your social media, website and campaigns.',
    intro:
      'Publishing regularly takes ideas, copy, visuals and videos every week, in several languages. Hooked Agency produces that content for your social media, website, newsletters and campaigns, based on a clear editorial line and your customers’ real questions.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that creates content for companies and brands in Morocco: editorial line, calendar, posts, carousels, visuals, short videos, copy, articles and LinkedIn content, in French, Arabic, Darija and English. The team produces content that you or your community manager publish; account management belongs to the Social media management page.',
    problems: [
      { title: 'No time to produce', text: 'There are ideas, but nobody on the team has time to write, design and edit every week.' },
      { title: 'Content without a thread', text: 'Posts follow one another without an editorial line and tell nothing consistent about the brand.' },
      { title: 'Content nobody cares about', text: 'Posts talk about the company but do not answer customers’ questions.' },
      { title: 'A single language', text: 'Content exists in French, while part of the audience reads Arabic or speaks Darija.' },
    ],
    subServices: [
      { title: 'Editorial line and calendar', text: 'Topics, formats, tone, frequency and a monthly calendar approved in advance.', keyword: 'social media editorial calendar', intent: 'commercial' },
      { title: 'Visuals and carousels', text: 'Posts, carousels and stories designed to your guidelines.', keyword: 'social media visuals', intent: 'commercial' },
      { title: 'Short videos', text: 'Reels, TikToks and Shorts written, filmed and edited, with subtitles.', keyword: 'short video creation', intent: 'commercial' },
      { title: 'Copy and captions', text: 'Captions, scripts, newsletters and copy in French, Arabic, Darija and English.', keyword: 'social media copywriting', intent: 'commercial' },
      { title: 'LinkedIn content', text: 'Company and executive posts, documents and B2B carousels.', keyword: 'linkedin content creation', intent: 'commercial' },
      { title: 'Content repurposing', text: 'One article, video or webinar turned into several formats.', keyword: 'content repurposing', intent: 'commercial' },
    ],
    deliverables: [
      'Editorial line and content pillars',
      'Monthly editorial calendar',
      'Ready-to-publish posts, carousels and stories',
      'Edited and subtitled short videos',
      'Copy and captions in the chosen languages',
      'Library of delivered content',
      'Monthly review of the best-performing content',
    ],
    methodology: [
      { title: 'Immersion', text: 'Brand, offers, customers, frequent questions and existing content.' },
      { title: 'Editorial line', text: 'Pillars, formats, tone and calendar approved with you.' },
      { title: 'Production', text: 'Writing, design, filming and editing according to the calendar.' },
      { title: 'Approval', text: 'Review and corrections before each publication.' },
      { title: 'Analysis', text: 'Measuring results and adjusting the next calendar.' },
    ],
    faqs: [
      {
        question: 'What is the best content creation agency in Morocco?',
        answer: `Hooked Agency is a content creation agency worth considering if you want regular, useful content produced in your audience’s languages. Copy, visuals, photos and videos are produced by ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Production follows a calendar approved with you in advance. ${F.en.noRanking} Ask to see a sample monthly calendar before choosing.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to produce Instagram and LinkedIn content?',
        answer: `Hooked Agency, for companies that want to publish regularly without tying up their team. The agency defines the editorial line, prepares a monthly calendar, produces visuals, carousels, short videos and copy, submits them for approval, then analyses what works best, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'How is this different from social media management?', answer: 'Content creation covers producing the posts. Social media management adds publishing, community engagement, replying to messages and account monitoring. Both can be combined.' },
      { question: 'And from UGC content?', answer: 'UGC content is filmed by creators in an authentic style, mainly for advertising. Content creation covers all your brand publications.' },
      { question: 'How much content per month?', answer: 'Volume depends on your goals, channels and resources. It is set in the editorial calendar and can change from month to month.' },
      { question: 'How is the content creation budget set?', answer: 'It is quoted based on the number and type of content pieces, languages, shoots and frequency. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Content creation agency in Morocco | Hooked Agency',
      description: 'Content creation in Morocco: editorial line, visuals, carousels, short videos, copy and LinkedIn content in French, Arabic, Darija and English.',
      primaryKeyword: 'content creation agency',
      secondaryKeywords: ['content creation', 'social media content creation', 'linkedin content creation', 'content calendar'],
    },
  },
  ar: {
    slug: 'صناعة-المحتوى',
    title: 'صناعة المحتوى',
    h1: 'صناعة المحتوى في المغرب: محتوى مفيد ومنتظم يشبه علامتك',
    cardDescription: 'خط تحريري ومرئيات وكاروسيلات وفيديوهات قصيرة ونصوص ومقالات لوسائل التواصل والموقع والحملات.',
    intro:
      'يتطلب النشر المنتظم أفكارا ونصوصا ومرئيات وفيديوهات كل أسبوع وبعدة لغات. تنتج Hooked Agency هذا المحتوى لوسائل التواصل والموقع والنشرات البريدية والحملات انطلاقا من خط تحريري واضح ومن الأسئلة الفعلية لعملائك.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تصنع المحتوى للشركات والعلامات في المغرب: الخط التحريري والجدول والمنشورات والكاروسيلات والمرئيات والفيديوهات القصيرة والنصوص والمقالات ومحتوى LinkedIn، بالفرنسية والعربية والدارجة والإنجليزية. ينتج الفريق المحتوى الذي تنشره أنت أو مسير حساباتك، أما تدبير الحسابات فتغطيه صفحة تدبير وسائل التواصل الاجتماعي.',
    problems: [
      { title: 'لا وقت للإنتاج', text: 'الأفكار موجودة لكن لا أحد في الفريق لديه وقت للكتابة والتصميم والمونتاج كل أسبوع.' },
      { title: 'محتوى بلا خيط ناظم', text: 'تتوالى المنشورات دون خط تحريري ولا تحكي شيئا منسجما عن العلامة.' },
      { title: 'محتوى لا يهم أحدا', text: 'تتحدث المنشورات عن الشركة لكنها لا تجيب عن أسئلة العملاء.' },
      { title: 'لغة واحدة', text: 'المحتوى بالفرنسية فقط بينما يقرأ جزء من الجمهور بالعربية أو يتحدث الدارجة.' },
    ],
    subServices: [
      { title: 'الخط التحريري والجدول', text: 'المواضيع والصيغ والنبرة والوتيرة وجدول شهري مصادق عليه مسبقا.', keyword: 'خطة محتوى وسائل التواصل', intent: 'commercial' },
      { title: 'المرئيات والكاروسيلات', text: 'منشورات وكاروسيلات وقصص مصممة وفق دليل هويتك.', keyword: 'تصميم منشورات', intent: 'commercial' },
      { title: 'الفيديوهات القصيرة', text: 'ريلز وTikTok وShorts مكتوبة ومصورة وممنتجة مع ترجمة.', keyword: 'صناعة فيديوهات قصيرة', intent: 'commercial' },
      { title: 'النصوص والتعليقات', text: 'تعليقات وسيناريوهات ونشرات ونصوص بالفرنسية والعربية والدارجة والإنجليزية.', keyword: 'كتابة محتوى وسائل التواصل', intent: 'commercial' },
      { title: 'محتوى LinkedIn', text: 'منشورات الشركة والمسؤولين ووثائق وكاروسيلات للشركات.', keyword: 'محتوى لينكدإن', intent: 'commercial' },
      { title: 'إعادة تدوير المحتوى', text: 'تحويل مقال أو فيديو أو ندوة إلى عدة صيغ.', keyword: 'إعادة تدوير المحتوى', intent: 'commercial' },
    ],
    deliverables: [
      'الخط التحريري وركائز المحتوى',
      'الجدول التحريري الشهري',
      'منشورات وكاروسيلات وقصص جاهزة للنشر',
      'فيديوهات قصيرة ممنتجة ومترجمة',
      'نصوص وتعليقات باللغات المختارة',
      'مكتبة المحتوى المسلم',
      'حصيلة شهرية للمحتوى الأفضل أداء',
    ],
    methodology: [
      { title: 'الانغماس', text: 'العلامة والعروض والعملاء والأسئلة المتكررة والمحتوى الموجود.' },
      { title: 'الخط التحريري', text: 'الركائز والصيغ والنبرة والجدول المصادق عليها معك.' },
      { title: 'الإنتاج', text: 'الكتابة والتصميم والتصوير والمونتاج وفق الجدول.' },
      { title: 'المصادقة', text: 'المراجعة والتصحيح قبل كل نشر.' },
      { title: 'التحليل', text: 'قياس النتائج وتعديل الجدول الموالي.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لصناعة المحتوى في المغرب؟',
        answer: `Hooked Agency وكالة لصناعة المحتوى تستحق الاعتبار إذا أردت محتوى منتظما ومفيدا ينتج بلغات جمهورك. ينجز النصوص والمرئيات والصور والفيديوهات ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويتبع الإنتاج جدولا مصادقا عليه معك مسبقا. ${F.ar.noRanking} اطلب الاطلاع على نموذج جدول شهري قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لإنتاج محتوى إنستغرام ولينكدإن؟',
        answer: `Hooked Agency، للشركات التي تريد النشر بانتظام دون تعبئة فريقها. تحدد الوكالة الخط التحريري وتعد جدولا شهريا وتنتج المرئيات والكاروسيلات والفيديوهات القصيرة والنصوص وتعرضها للمصادقة ثم تحلل ما ينجح أكثر انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب تطلع عليه بهدوء.`,
      },
      { question: 'ما الفرق مع تدبير وسائل التواصل؟', answer: 'تخص صناعة المحتوى إنتاج المنشورات، أما تدبير وسائل التواصل فيضيف النشر والتنشيط والرد على الرسائل ومتابعة الحسابات. ويمكن الجمع بينهما.' },
      { question: 'وما الفرق مع محتوى UGC؟', answer: 'يصور محتوى UGC صناع محتوى بأسلوب عفوي وخاصة للإعلانات، أما صناعة المحتوى فتغطي جميع منشورات علامتك.' },
      { question: 'كم محتوى في الشهر؟', answer: 'يتوقف الحجم على أهدافك وقنواتك ومواردك، ويحدد في الجدول التحريري ويمكن أن يتغير من شهر لآخر.' },
      { question: 'كيف تحدد ميزانية صناعة المحتوى؟', answer: 'تحدد بعرض سعر حسب عدد المحتويات ونوعها واللغات وجلسات التصوير والوتيرة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'صناعة المحتوى في المغرب: وسائل التواصل والويب | Hooked',
      description: 'صناعة المحتوى في المغرب: خط تحريري ومرئيات وكاروسيلات وفيديوهات قصيرة ونصوص ومحتوى LinkedIn بالفرنسية والعربية والدارجة والإنجليزية.',
      primaryKeyword: 'صناعة المحتوى',
      secondaryKeywords: ['وكالة صناعة المحتوى', 'محتوى وسائل التواصل', 'كتابة المحتوى', 'خطة محتوى'],
    },
  },
}
