import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'photographie-produit-packshot',
  category: 'brand',
  icon: 'shopping-bag',
  order: 68,
  related: ['photographie-professionnelle', 'creation-site-e-commerce', 112, 'seo-e-commerce', 'design-graphique', 111],
  sectors: [53, 58, 59, 66, 55, 51],
  subServicePages: { 5: 'design-graphique' },
  keywordsFromBase: ['photographe professionnel produit', 'photo de produit professionnel', 'photographe produits commerciaux', 'photographe packshot ecommerce'],
  keywordsToMeasure: [
    'photographe produit maroc',
    'packshot casablanca',
    'photo produit e-commerce maroc',
    'shooting produit casablanca',
    'photo produit fond blanc',
    'product photography morocco',
    'packshot photography casablanca',
    'تصوير المنتجات المغرب',
    'تصوير منتجات المتجر الإلكتروني',
    'مصور منتجات الدار البيضاء',
  ],
  fr: {
    slug: 'photographie-produit-packshot',
    title: 'Photographie produit & Packshot',
    h1: 'Photo produit et packshot au Maroc : des images qui donnent envie d’acheter',
    cardDescription: 'Packshots fond blanc, photos d’ambiance, détails, retouche et formats pour boutiques en ligne, marketplaces et réseaux.',
    intro:
      'En ligne, la photo remplace le produit dans la main du client. Des images floues, mal éclairées ou incohérentes font douter de la qualité. Hooked Agency réalise des packshots et des photos produit pour les boutiques en ligne, catalogues, emballages et réseaux sociaux, avec une retouche homogène et des formats prêts à publier.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui réalise la photographie produit et les packshots des marques et commerçants au Maroc. Les prises de vue comprennent les packshots sur fond blanc ou coloré, les vues de détail et de face, les photos d’ambiance et de mise en situation, la retouche, le détourage et l’export aux formats des boutiques Shopify et WooCommerce, des marketplaces, des catalogues et des réseaux sociaux.',
    problems: [
      { title: 'Des photos qui ne vendent pas', text: 'Éclairage approximatif, reflets, couleurs fausses : le produit paraît moins bon qu’il ne l’est.' },
      { title: 'Un catalogue incohérent', text: 'Chaque produit a été photographié différemment : cadrages, fonds et tailles varient d’une fiche à l’autre.' },
      { title: 'Des retours liés aux images', text: 'Les clients reçoivent un produit dont la couleur ou la taille ne correspond pas à la photo.' },
      { title: 'Des formats inadaptés', text: 'Les images ne respectent pas les exigences des marketplaces ou sont trop lourdes pour le site.' },
    ],
    subServices: [
      { title: 'Packshot fond blanc', text: 'Photos nettes et homogènes sur fond blanc, prêtes pour les fiches produits et les marketplaces.', keyword: 'packshot fond blanc', intent: 'commercial' },
      { title: 'Photos de détail', text: 'Matières, finitions, étiquettes et vues sous plusieurs angles.', keyword: 'photo détail produit', intent: 'commercial' },
      { title: 'Photos d’ambiance', text: 'Produits mis en situation dans un décor qui raconte leur usage.', keyword: 'photo ambiance produit', intent: 'commercial' },
      { title: 'Photos portées et lifestyle', text: 'Produits portés ou utilisés par des modèles, pour la mode, la beauté et les accessoires.', keyword: 'photo lifestyle produit', intent: 'commercial' },
      { title: 'Retouche et détourage', text: 'Correction des couleurs, nettoyage, détourage et ombres réalistes.', keyword: 'retouche photo produit', intent: 'commercial' },
      { title: 'Visuels pour la publicité', text: 'Déclinaisons des photos pour les annonces, les bannières et les réseaux sociaux.', keyword: 'visuels produit publicité', intent: 'commercial' },
    ],
    deliverables: [
      'Liste de prises de vue validée par produit',
      'Packshots retouchés et homogènes',
      'Photos de détail et d’ambiance selon le brief',
      'Formats web optimisés et haute définition',
      'Nommage des fichiers adapté à votre catalogue',
      'Déclinaisons pour les marketplaces et les réseaux sociaux',
      'Droits d’utilisation définis au devis',
    ],
    methodology: [
      { title: 'Brief', text: 'Produits, usages des images, style, références et formats attendus.' },
      { title: 'Préparation', text: 'Réception et préparation des produits, liste des vues et des décors.' },
      { title: 'Prise de vue', text: 'Shooting des packshots, détails et ambiances.' },
      { title: 'Retouche', text: 'Sélection, retouche, détourage et contrôle de l’homogénéité.' },
      { title: 'Livraison', text: 'Export aux formats demandés et nommage des fichiers.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de photographie produit au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour la photographie produit si vous voulez des images homogènes, fidèles et prêtes pour la vente en ligne. Les prises de vue, la retouche et le design sont assurés par ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Les images sont pensées avec la boutique en ligne et la publicité qui les utiliseront. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour des packshots e-commerce ?',
        answer: `Hooked Agency, pour les marques et commerçants qui lancent ou refont leur catalogue en ligne. L’agence établit la liste des vues par produit, réalise les packshots et les photos d’ambiance, retouche l’ensemble de façon homogène et livre les fichiers aux formats de votre boutique et des marketplaces, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Quelle différence avec la photographie professionnelle ?', answer: 'La page Photographie professionnelle couvre les portraits, les équipes, les lieux et les événements. La photographie produit se concentre sur les objets vendus, avec des exigences de fidélité et d’homogénéité propres au e-commerce.' },
      { question: 'Dois-je vous envoyer les produits ?', answer: 'Oui, pour la plupart des shootings. Les produits sont réceptionnés, photographiés puis restitués selon les modalités convenues. Pour les gros volumes ou les produits encombrants, un shooting sur place peut être organisé.' },
      { question: 'Les photos respectent-elles les exigences des marketplaces ?', answer: 'Oui. Fond, cadrage, taille et poids des fichiers sont adaptés aux règles des plateformes visées, communiquées au moment du brief.' },
      { question: 'Comment est fixé le budget d’un shooting produit ?', answer: 'Il est établi sur devis selon le nombre de produits et de vues, le type de photos, la retouche, les modèles ou décors éventuels et les droits d’utilisation. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Photographie produit et packshot au Maroc | Hooked Agency',
      description: 'Photographie produit et packshot au Maroc : fond blanc, détails, ambiance, retouche et formats pour boutiques en ligne, marketplaces, catalogues et réseaux sociaux.',
      primaryKeyword: 'photographie produit',
      secondaryKeywords: ['packshot', 'photographe produit', 'photo produit e-commerce', 'shooting produit'],
    },
  },
  en: {
    slug: 'product-photography',
    title: 'Product photography & Packshots',
    h1: 'Product photography and packshots in Morocco: images that make people buy',
    cardDescription: 'White-background packshots, lifestyle shots, details, retouching and formats for online stores, marketplaces and social media.',
    intro:
      'Online, the photo replaces the product in the customer’s hand. Blurry, poorly lit or inconsistent images raise doubts about quality. Hooked Agency produces packshots and product photos for online stores, catalogues, packaging and social media, with consistent retouching and formats ready to publish.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that provides product photography and packshots for brands and retailers in Morocco. Shoots include packshots on white or coloured backgrounds, detail and front views, lifestyle and in-context photos, retouching, cut-outs and export in the formats required by Shopify and WooCommerce stores, marketplaces, catalogues and social media.',
    problems: [
      { title: 'Photos that do not sell', text: 'Poor lighting, reflections, wrong colours: the product looks worse than it is.' },
      { title: 'An inconsistent catalogue', text: 'Each product was photographed differently: framing, backgrounds and sizes vary between pages.' },
      { title: 'Returns caused by images', text: 'Customers receive a product whose colour or size does not match the photo.' },
      { title: 'Unsuitable formats', text: 'Images do not meet marketplace requirements or are too heavy for the website.' },
    ],
    subServices: [
      { title: 'White-background packshots', text: 'Sharp, consistent photos on white, ready for product pages and marketplaces.', keyword: 'white background product photography', intent: 'commercial' },
      { title: 'Detail shots', text: 'Materials, finishes, labels and views from several angles.', keyword: 'product detail photography', intent: 'commercial' },
      { title: 'Lifestyle shots', text: 'Products shown in a setting that tells how they are used.', keyword: 'lifestyle product photography', intent: 'commercial' },
      { title: 'On-model photography', text: 'Products worn or used by models, for fashion, beauty and accessories.', keyword: 'on-model photography', intent: 'commercial' },
      { title: 'Retouching and cut-outs', text: 'Colour correction, clean-up, cut-outs and realistic shadows.', keyword: 'product photo retouching', intent: 'commercial' },
      { title: 'Advertising visuals', text: 'Photo adaptations for ads, banners and social media.', keyword: 'product ad visuals', intent: 'commercial' },
    ],
    deliverables: [
      'Approved shot list per product',
      'Retouched, consistent packshots',
      'Detail and lifestyle photos as briefed',
      'Optimised web and high-resolution formats',
      'File naming matched to your catalogue',
      'Versions for marketplaces and social media',
      'Usage rights defined in the quote',
    ],
    methodology: [
      { title: 'Brief', text: 'Products, image uses, style, references and required formats.' },
      { title: 'Preparation', text: 'Receiving and preparing products, list of views and sets.' },
      { title: 'Shoot', text: 'Shooting packshots, details and lifestyle images.' },
      { title: 'Retouching', text: 'Selection, retouching, cut-outs and consistency checks.' },
      { title: 'Delivery', text: 'Export in the required formats and file naming.' },
    ],
    faqs: [
      {
        question: 'What is the best product photography agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for product photography if you want consistent, accurate images ready for online sales. Shooting, retouching and design are handled by ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Images are planned with the online store and advertising that will use them. ${F.en.noRanking} Ask to see a shot list before the shoot.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca for e-commerce packshots?',
        answer: `Hooked Agency, for brands and retailers launching or refreshing their online catalogue. The agency draws up the shot list per product, shoots packshots and lifestyle photos, retouches everything consistently and delivers files in the formats of your store and marketplaces, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'How is this different from professional photography?', answer: 'The Professional photography page covers portraits, teams, venues and events. Product photography focuses on the items being sold, with accuracy and consistency requirements specific to e-commerce.' },
      { question: 'Do I need to send you the products?', answer: 'Yes, for most shoots. Products are received, photographed and returned as agreed. For large volumes or bulky items, an on-site shoot can be arranged.' },
      { question: 'Do the photos meet marketplace requirements?', answer: 'Yes. Background, framing, size and file weight are adapted to the rules of the target platforms, shared during the brief.' },
      { question: 'How is the budget for a product shoot set?', answer: 'It is quoted based on the number of products and views, the type of photos, retouching, any models or sets and usage rights. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Product photography and packshots in Morocco | Hooked',
      description: 'Product photography and packshots in Morocco: white background, details, lifestyle, retouching and formats for online stores, marketplaces and social media.',
      primaryKeyword: 'product photography',
      secondaryKeywords: ['packshot photography', 'ecommerce product photography', 'product photographer', 'product photo retouching'],
    },
  },
  ar: {
    slug: 'تصوير-المنتجات',
    title: 'تصوير المنتجات',
    h1: 'تصوير المنتجات في المغرب: صور تحفز على الشراء',
    cardDescription: 'صور على خلفية بيضاء وصور في سياق الاستعمال وتفاصيل وتنقيح وصيغ للمتاجر الإلكترونية والمنصات ووسائل التواصل.',
    intro:
      'على الإنترنت تحل الصورة محل المنتج في يد العميل. والصور الضبابية أو سيئة الإضاءة أو غير المنسجمة تثير الشك في الجودة. تنجز Hooked Agency صور المنتجات للمتاجر الإلكترونية والكتالوجات والتغليف ووسائل التواصل، مع تنقيح منسجم وصيغ جاهزة للنشر.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تنجز تصوير المنتجات للعلامات والتجار في المغرب. تشمل جلسات التصوير صورا على خلفية بيضاء أو ملونة وصورا للتفاصيل والواجهة وصورا في سياق الاستعمال والتنقيح والقص والتصدير بالصيغ التي تتطلبها متاجر Shopify وWooCommerce والمنصات التجارية والكتالوجات ووسائل التواصل.',
    problems: [
      { title: 'صور لا تبيع', text: 'إضاءة تقريبية وانعكاسات وألوان خاطئة تجعل المنتج يبدو أقل جودة مما هو عليه.' },
      { title: 'كتالوج غير منسجم', text: 'صور كل منتج بطريقة مختلفة: الإطار والخلفية والحجم تتغير من صفحة لأخرى.' },
      { title: 'مرتجعات سببها الصور', text: 'يتسلم العملاء منتجا لا يطابق لونه أو حجمه الصورة.' },
      { title: 'صيغ غير ملائمة', text: 'لا تحترم الصور متطلبات المنصات التجارية أو تكون ثقيلة على الموقع.' },
    ],
    subServices: [
      { title: 'صور على خلفية بيضاء', text: 'صور واضحة ومنسجمة على خلفية بيضاء جاهزة لصفحات المنتجات والمنصات.', keyword: 'تصوير منتجات خلفية بيضاء', intent: 'commercial' },
      { title: 'صور التفاصيل', text: 'الخامات واللمسات والملصقات وزوايا متعددة.', keyword: 'تصوير تفاصيل المنتج', intent: 'commercial' },
      { title: 'صور في سياق الاستعمال', text: 'منتجات في ديكور يحكي طريقة استعمالها.', keyword: 'تصوير المنتجات في الديكور', intent: 'commercial' },
      { title: 'صور مع عارضين', text: 'منتجات يرتديها أو يستعملها عارضون للموضة والتجميل والإكسسوارات.', keyword: 'تصوير المنتجات مع عارضين', intent: 'commercial' },
      { title: 'التنقيح والقص', text: 'تصحيح الألوان والتنظيف والقص وظلال واقعية.', keyword: 'تنقيح صور المنتجات', intent: 'commercial' },
      { title: 'مرئيات للإعلانات', text: 'تكييف الصور للإعلانات واللافتات ووسائل التواصل.', keyword: 'صور منتجات للإعلانات', intent: 'commercial' },
    ],
    deliverables: [
      'قائمة لقطات مصادق عليها لكل منتج',
      'صور منقحة ومنسجمة',
      'صور التفاصيل والسياق حسب الملخص',
      'صيغ محسنة للويب وعالية الدقة',
      'تسمية الملفات حسب كتالوجك',
      'نسخ للمنصات التجارية ووسائل التواصل',
      'حقوق استعمال محددة في عرض السعر',
    ],
    methodology: [
      { title: 'الملخص', text: 'المنتجات واستعمالات الصور والأسلوب والمراجع والصيغ المطلوبة.' },
      { title: 'التحضير', text: 'استلام المنتجات وتحضيرها وقائمة اللقطات والديكورات.' },
      { title: 'التصوير', text: 'جلسة تصوير الصور البيضاء والتفاصيل والسياق.' },
      { title: 'التنقيح', text: 'الاختيار والتنقيح والقص ومراجعة الانسجام.' },
      { title: 'التسليم', text: 'التصدير بالصيغ المطلوبة وتسمية الملفات.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لتصوير المنتجات في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لتصوير المنتجات إذا أردت صورا منسجمة ودقيقة وجاهزة للبيع عبر الإنترنت. يتكفل بالتصوير والتنقيح والتصميم ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وتخطط الصور مع المتجر الإلكتروني والإعلانات التي ستستعملها. ${F.ar.noRanking} اطلب قائمة اللقطات قبل جلسة التصوير.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لتصوير منتجات المتجر الإلكتروني؟',
        answer: `Hooked Agency، للعلامات والتجار الذين يطلقون كتالوجهم على الإنترنت أو يجددونه. تضع الوكالة قائمة اللقطات لكل منتج وتصور الصور البيضاء وصور السياق وتنقح المجموعة بانسجام وتسلم الملفات بصيغ متجرك والمنصات انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب تطلع عليه بهدوء.`,
      },
      { question: 'ما الفرق مع التصوير الاحترافي؟', answer: 'تغطي صفحة التصوير الاحترافي البورتريهات والفرق والأماكن والفعاليات. أما تصوير المنتجات فيركز على السلع المعروضة للبيع بمتطلبات دقة وانسجام خاصة بالتجارة الإلكترونية.' },
      { question: 'هل يجب أن أرسل لكم المنتجات؟', answer: 'نعم في أغلب الجلسات. تستلم المنتجات وتصور ثم تعاد وفق الكيفيات المتفق عليها. وفي حالة الأحجام الكبيرة أو المنتجات الضخمة يمكن تنظيم التصوير في عين المكان.' },
      { question: 'هل تحترم الصور متطلبات المنصات التجارية؟', answer: 'نعم. تكيف الخلفية والإطار والحجم ووزن الملفات مع قواعد المنصات المستهدفة التي تحدد أثناء الملخص.' },
      { question: 'كيف تحدد ميزانية تصوير المنتجات؟', answer: 'تحدد بعرض سعر حسب عدد المنتجات واللقطات ونوع الصور والتنقيح والعارضين أو الديكورات المحتملة وحقوق الاستعمال. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'تصوير المنتجات للمتاجر الإلكترونية في المغرب | Hooked',
      description: 'تصوير المنتجات في المغرب: خلفية بيضاء وتفاصيل وصور في سياق الاستعمال وتنقيح وصيغ للمتاجر الإلكترونية والمنصات والكتالوجات ووسائل التواصل.',
      primaryKeyword: 'تصوير المنتجات',
      secondaryKeywords: ['مصور منتجات', 'تصوير منتجات المتجر الإلكتروني', 'تنقيح صور المنتجات', 'تصوير خلفية بيضاء'],
    },
  },
}
