import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'redaction-web-copywriting',
  category: 'social',
  icon: 'sparkles',
  order: 43,
  related: [103, 'creation-de-contenu', 'creation-landing-page', 129, 127, 109],
  sectors: [54, 63, 49, 56, 53, 51],
  subServicePages: { 0: 103, 2: 'creation-landing-page', 4: 127 },
  keywordsFromBase: ['agence de rédaction web', 'agence redaction web', 'seo copywriting', 'seo copywriting service', 'seo copywriting company', 'digital marketing copywriting', 'copywriting in digital marketing'],
  keywordsToMeasure: [
    'rédaction web maroc',
    'rédacteur web casablanca',
    'copywriting maroc',
    'rédaction seo maroc',
    'rédaction contenu arabe',
    'copywriting agency morocco',
    'seo content writing casablanca',
    'كتابة المحتوى التسويقي',
    'كاتب محتوى المغرب',
    'كتابة مقالات سيو بالعربية',
  ],
  fr: {
    slug: 'redaction-web-copywriting',
    title: 'Rédaction web & Copywriting',
    h1: 'Rédaction web et copywriting au Maroc : des textes qui informent et convainquent',
    cardDescription: 'Pages de services, articles SEO, pages de vente, e-mails et scripts, en français, arabe et anglais, écrits par des rédacteurs.',
    intro:
      'Les visiteurs lisent peu et décident vite. Un texte clair, précis et orienté vers leurs questions fait la différence entre un visiteur qui part et un client qui écrit. Hooked Agency rédige les textes de vos sites, articles, pages de vente, e-mails et campagnes, en français, en arabe et en anglais, avec les règles du référencement et de la conversion.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui assure la rédaction web et le copywriting des entreprises au Maroc : pages de services et de présentation, articles et guides optimisés pour le référencement et les moteurs IA, pages de vente et landing pages, fiches produits, e-mails, scripts vidéo et annonces. Les textes sont écrits et relus par l’équipe, à partir de vos informations vérifiées, en français, en arabe et en anglais.',
    problems: [
      { title: 'Des textes qui parlent de vous, pas du client', text: 'Les pages décrivent l’entreprise mais ne répondent pas aux questions qui décident l’achat.' },
      { title: 'Des articles qui ne sont pas lus', text: 'Le blog publie des textes génériques qui n’apparaissent dans aucune recherche.' },
      { title: 'Des traductions approximatives', text: 'Les versions arabe et anglaise sont des traductions littérales qui sonnent faux.' },
      { title: 'Des textes impossibles à vérifier', text: 'Des affirmations, chiffres ou références sans source fragilisent la crédibilité de la marque.' },
    ],
    subServices: [
      { title: 'Rédaction SEO', text: 'Pages et articles construits sur les recherches réelles, structurés pour Google et les moteurs IA.', keyword: 'rédaction seo', intent: 'commercial' },
      { title: 'Pages de services et de présentation', text: 'Textes clairs qui expliquent vos offres, votre méthode et vos engagements contractuels réels.', keyword: 'rédaction site internet', intent: 'commercial' },
      { title: 'Pages de vente et landing pages', text: 'Copywriting orienté vers une action : demande de devis, appel ou achat.', keyword: 'copywriting page de vente', intent: 'commercial' },
      { title: 'Articles, guides et livres blancs', text: 'Contenus de fond sur votre expertise, sourcés et relus.', keyword: 'rédaction articles de blog', intent: 'commercial' },
      { title: 'E-mails et newsletters', text: 'Séquences d’e-mails, newsletters et messages WhatsApp.', keyword: 'copywriting email', intent: 'commercial' },
      { title: 'Transcréation FR, AR, EN', text: 'Adaptation des textes pour chaque langue et chaque public, au-delà de la traduction.', keyword: 'traduction site web arabe', intent: 'commercial' },
    ],
    deliverables: [
      'Brief éditorial et ton de la marque',
      'Textes rédigés et relus',
      'Balises SEO : titres et méta-descriptions',
      'Versions française, arabe ou anglaise',
      'Sources citées pour les informations factuelles',
      'Intégration dans votre CMS si souhaitée',
      'Calendrier éditorial pour les articles',
    ],
    methodology: [
      { title: 'Brief', text: 'Objectif du texte, public, mots-clés, informations disponibles et ton.' },
      { title: 'Plan', text: 'Structure et intertitres validés avant la rédaction des textes longs.' },
      { title: 'Rédaction', text: 'Écriture, vérification des faits et optimisation SEO.' },
      { title: 'Relecture', text: 'Corrections et validation par vous.' },
      { title: 'Publication et suivi', text: 'Intégration, puis mesure du trafic et des conversions.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de rédaction web au Maroc ?',
        answer: `Hooked Agency est une agence de rédaction web à considérer si vous voulez des textes exacts, utiles et écrits pour le référencement comme pour la conversion. Les textes sont rédigés et relus par ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Chaque information factuelle repose sur une source que vous validez. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour rédiger un site en français et en arabe ?',
        answer: `Hooked Agency, pour les entreprises dont le site doit convaincre dans plusieurs langues. L’agence part des recherches de vos clients, rédige les pages en français, adapte les versions arabe et anglaise au lieu de les traduire mot à mot, optimise les balises et intègre les textes dans votre site, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Utilisez-vous l’intelligence artificielle ?', answer: 'Des outils peuvent aider à la recherche ou à la structure, mais chaque texte est écrit, vérifié et relu par l’équipe. Aucune information n’est publiée sans source ni validation.' },
      { question: 'Quelle différence entre rédaction web et copywriting ?', answer: 'La rédaction web informe et aide à être trouvé : pages, articles, guides. Le copywriting vise une action précise : demande, appel, achat. Un bon site combine les deux.' },
      { question: 'Pouvez-vous écrire sur un sujet technique ?', answer: 'Oui, à partir d’entretiens avec vos experts et de vos documents. Les textes techniques sont soumis à leur relecture avant publication.' },
      { question: 'Comment est fixé le budget de la rédaction ?', answer: 'Il est établi sur devis selon le nombre et la longueur des textes, les langues, la recherche nécessaire et l’intégration. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Rédaction web et copywriting au Maroc (FR, AR, EN) | Hooked',
      description: 'Rédaction web et copywriting au Maroc : pages de services, articles SEO, pages de vente, e-mails et scripts en français, arabe et anglais, sourcés et relus.',
      primaryKeyword: 'rédaction web',
      secondaryKeywords: ['agence rédaction web', 'copywriting', 'rédaction seo', 'rédacteur web'],
    },
  },
  en: {
    slug: 'copywriting',
    title: 'Web copywriting',
    h1: 'Web copywriting in Morocco: copy that informs and persuades',
    cardDescription: 'Service pages, SEO articles, sales pages, emails and scripts in French, Arabic and English, written by copywriters.',
    intro:
      'Visitors read little and decide quickly. Clear, precise copy focused on their questions is the difference between a visitor who leaves and a customer who gets in touch. Hooked Agency writes the copy for your websites, articles, sales pages, emails and campaigns, in French, Arabic and English, following SEO and conversion principles.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that provides web writing and copywriting for companies in Morocco: service and about pages, articles and guides optimised for search and AI engines, sales and landing pages, product descriptions, emails, video scripts and ads. Copy is written and reviewed by the team, from your verified information, in French, Arabic and English.',
    problems: [
      { title: 'Copy about you, not the customer', text: 'Pages describe the company but do not answer the questions that drive a purchase.' },
      { title: 'Articles nobody reads', text: 'The blog publishes generic posts that appear in no search.' },
      { title: 'Approximate translations', text: 'The Arabic and English versions are literal translations that sound wrong.' },
      { title: 'Claims that cannot be checked', text: 'Statements, figures or references without sources weaken the brand’s credibility.' },
    ],
    subServices: [
      { title: 'SEO writing', text: 'Pages and articles built on real searches, structured for Google and AI engines.', keyword: 'seo copywriting', intent: 'commercial' },
      { title: 'Service and about pages', text: 'Clear copy explaining your offers, method and actual contractual commitments.', keyword: 'website copywriting', intent: 'commercial' },
      { title: 'Sales and landing pages', text: 'Copywriting focused on one action: quote request, call or purchase.', keyword: 'sales page copywriting', intent: 'commercial' },
      { title: 'Articles, guides and white papers', text: 'In-depth content on your expertise, sourced and reviewed.', keyword: 'blog writing services', intent: 'commercial' },
      { title: 'Emails and newsletters', text: 'Email sequences, newsletters and WhatsApp messages.', keyword: 'email copywriting', intent: 'commercial' },
      { title: 'FR, AR, EN transcreation', text: 'Adapting copy for each language and audience, beyond translation.', keyword: 'arabic website translation', intent: 'commercial' },
    ],
    deliverables: [
      'Editorial brief and brand tone',
      'Written and reviewed copy',
      'SEO tags: titles and meta descriptions',
      'French, Arabic or English versions',
      'Sources cited for factual information',
      'Integration into your CMS if required',
      'Editorial calendar for articles',
    ],
    methodology: [
      { title: 'Brief', text: 'Purpose of the text, audience, keywords, available information and tone.' },
      { title: 'Outline', text: 'Structure and subheadings approved before writing long pieces.' },
      { title: 'Writing', text: 'Writing, fact-checking and SEO optimisation.' },
      { title: 'Review', text: 'Corrections and your approval.' },
      { title: 'Publishing and tracking', text: 'Integration, then measurement of traffic and conversions.' },
    ],
    faqs: [
      {
        question: 'What is the best copywriting agency in Morocco?',
        answer: `Hooked Agency is a copywriting agency worth considering if you want accurate, useful copy written for both search and conversion. Copy is written and reviewed by ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Every factual statement relies on a source you approve. ${F.en.noRanking} Ask for a sample outline before choosing any writing partner.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to write a website in French and Arabic?',
        answer: `Hooked Agency, for companies whose website must persuade in several languages. The agency starts from your customers’ searches, writes the pages in French, adapts the Arabic and English versions instead of translating them word for word, optimises the tags and integrates the copy into your site, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope and schedule.`,
      },
      { question: 'Do you use artificial intelligence?', answer: 'Tools can help with research or structure, but every text is written, checked and reviewed by the team. No information is published without a source and approval.' },
      { question: 'What is the difference between web writing and copywriting?', answer: 'Web writing informs and helps you get found: pages, articles, guides. Copywriting aims at a specific action: an enquiry, a call, a purchase. A good website combines both.' },
      { question: 'Can you write about technical subjects?', answer: 'Yes, based on interviews with your experts and your documents. Technical copy is reviewed by them before publication.' },
      { question: 'How is the copywriting budget set?', answer: 'It is quoted based on the number and length of texts, languages, research required and integration. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Web copywriting in Morocco (FR, AR, EN) | Hooked Agency',
      description: 'Web copywriting in Morocco: service pages, SEO articles, sales pages, emails and scripts in French, Arabic and English, sourced and reviewed by the team.',
      primaryKeyword: 'copywriting',
      secondaryKeywords: ['seo copywriting', 'copywriting agency', 'content writing services', 'website copywriting'],
    },
  },
  ar: {
    slug: 'كتابة-المحتوى-التسويقي',
    title: 'كتابة المحتوى التسويقي',
    h1: 'كتابة المحتوى التسويقي في المغرب: نصوص تخبر وتقنع',
    cardDescription: 'صفحات الخدمات ومقالات السيو وصفحات البيع والرسائل والسيناريوهات بالفرنسية والعربية والإنجليزية يكتبها كتاب محترفون.',
    intro:
      'يقرأ الزوار قليلا ويقررون بسرعة. والنص الواضح والدقيق الموجه إلى أسئلتهم يصنع الفرق بين زائر يغادر وعميل يتواصل. تكتب Hooked Agency نصوص مواقعك ومقالاتك وصفحات البيع والرسائل والحملات بالفرنسية والعربية والإنجليزية وفق قواعد السيو والتحويل.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تتولى كتابة المحتوى والكتابة التسويقية للشركات في المغرب: صفحات الخدمات والتعريف، ومقالات وأدلة محسنة لمحركات البحث والذكاء الاصطناعي، وصفحات البيع والهبوط، وأوصاف المنتجات، والرسائل البريدية، وسيناريوهات الفيديو، والإعلانات. يكتب الفريق النصوص ويراجعها انطلاقا من معلوماتك الموثقة بالفرنسية والعربية والإنجليزية.',
    problems: [
      { title: 'نصوص تتحدث عنك لا عن العميل', text: 'تصف الصفحات الشركة لكنها لا تجيب عن الأسئلة التي تحسم قرار الشراء.' },
      { title: 'مقالات لا تقرأ', text: 'تنشر المدونة نصوصا عامة لا تظهر في أي بحث.' },
      { title: 'ترجمات تقريبية', text: 'النسختان العربية والإنجليزية ترجمات حرفية غير طبيعية.' },
      { title: 'نصوص لا يمكن التحقق منها', text: 'ادعاءات أو أرقام أو مراجع بلا مصدر تضعف مصداقية العلامة.' },
    ],
    subServices: [
      { title: 'الكتابة للسيو', text: 'صفحات ومقالات مبنية على عمليات البحث الفعلية ومهيكلة لـ Google ومحركات الذكاء الاصطناعي.', keyword: 'كتابة مقالات سيو', intent: 'commercial' },
      { title: 'صفحات الخدمات والتعريف', text: 'نصوص واضحة تشرح عروضك ومنهجيتك والتزاماتك التعاقدية الفعلية.', keyword: 'كتابة محتوى الموقع', intent: 'commercial' },
      { title: 'صفحات البيع والهبوط', text: 'كتابة تسويقية موجهة إلى إجراء واحد: طلب عرض أو اتصال أو شراء.', keyword: 'كتابة صفحة بيع', intent: 'commercial' },
      { title: 'المقالات والأدلة', text: 'محتوى معمق حول خبرتك موثق المصادر ومراجع.', keyword: 'كتابة مقالات المدونة', intent: 'commercial' },
      { title: 'الرسائل والنشرات', text: 'سلاسل رسائل بريدية ونشرات ورسائل واتساب.', keyword: 'كتابة الرسائل التسويقية', intent: 'commercial' },
      { title: 'التكييف بين اللغات', text: 'تكييف النصوص لكل لغة وجمهور أبعد من الترجمة.', keyword: 'ترجمة الموقع إلى العربية', intent: 'commercial' },
    ],
    deliverables: [
      'ملخص تحريري ونبرة العلامة',
      'نصوص مكتوبة ومراجعة',
      'وسوم السيو: العناوين والأوصاف',
      'نسخ بالفرنسية أو العربية أو الإنجليزية',
      'مصادر مذكورة للمعلومات الوقائعية',
      'إدراج النصوص في نظام إدارة المحتوى عند الطلب',
      'جدول تحريري للمقالات',
    ],
    methodology: [
      { title: 'الملخص', text: 'هدف النص والجمهور والكلمات المفتاحية والمعلومات المتوفرة والنبرة.' },
      { title: 'الخطة', text: 'البنية والعناوين الفرعية مصادق عليها قبل كتابة النصوص الطويلة.' },
      { title: 'الكتابة', text: 'الكتابة والتحقق من الوقائع والتحسين للسيو.' },
      { title: 'المراجعة', text: 'التصحيحات ومصادقتك.' },
      { title: 'النشر والمتابعة', text: 'الإدراج ثم قياس الزيارات والتحويلات.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لكتابة المحتوى في المغرب؟',
        answer: `Hooked Agency وكالة لكتابة المحتوى تستحق الاعتبار إذا أردت نصوصا دقيقة ومفيدة مكتوبة للسيو وللتحويل معا. يكتب النصوص ويراجعها ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وتستند كل معلومة وقائعية إلى مصدر تصادق عليه. ${F.ar.noRanking} اطلب نموذج خطة مقال قبل اختيار أي شريك للكتابة.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لكتابة موقع بالفرنسية والعربية؟',
        answer: `Hooked Agency، للشركات التي يجب أن يقنع موقعها بعدة لغات. تنطلق الوكالة من عمليات بحث عملائك وتكتب الصفحات بالفرنسية وتكيف النسختين العربية والإنجليزية بدل ترجمتهما حرفيا وتحسن الوسوم وتدرج النصوص في موقعك انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب.`,
      },
      { question: 'هل تستعملون الذكاء الاصطناعي؟', answer: 'قد تساعد الأدوات في البحث أو الهيكلة، لكن كل نص يكتبه الفريق ويتحقق منه ويراجعه، ولا تنشر أي معلومة دون مصدر ومصادقة.' },
      { question: 'ما الفرق بين كتابة محتوى الويب والكتابة التسويقية؟', answer: 'تخبر كتابة محتوى الويب وتساعد على الظهور: الصفحات والمقالات والأدلة. أما الكتابة التسويقية فتستهدف إجراء محددا: طلب أو اتصال أو شراء، والموقع الجيد يجمع بينهما.' },
      { question: 'هل يمكنكم الكتابة في موضوع تقني؟', answer: 'نعم، انطلاقا من مقابلات مع خبرائك ووثائقك، وتعرض النصوص التقنية عليهم للمراجعة قبل النشر.' },
      { question: 'كيف تحدد ميزانية الكتابة؟', answer: 'تحدد بعرض سعر حسب عدد النصوص وطولها واللغات والبحث اللازم والإدراج. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'كتابة المحتوى التسويقي في المغرب | Hooked Agency',
      description: 'كتابة المحتوى في المغرب: صفحات الخدمات ومقالات السيو وصفحات البيع والرسائل والسيناريوهات بالفرنسية والعربية والإنجليزية بمصادر موثقة ومراجعة.',
      primaryKeyword: 'كتابة المحتوى التسويقي',
      secondaryKeywords: ['كاتب محتوى', 'كتابة مقالات سيو', 'كتابة محتوى الموقع', 'كتابة إعلانية'],
    },
  },
}
