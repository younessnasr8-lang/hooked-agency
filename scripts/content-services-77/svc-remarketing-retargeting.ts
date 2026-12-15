import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'remarketing-retargeting',
  category: 'ads',
  icon: 'target',
  order: 28,
  related: [110, 111, 102, 'tracking-server-side', 137, 127],
  sectors: [53, 58, 49, 50, 52, 56],
  subServicePages: { 0: 110, 1: 111, 5: 'tracking-server-side' },
  keywordsFromBase: ['remarketing agency', 'retargeting agency', 'retargeting companies', 'agence retargeting', 'google remarketing agency', 'facebook retargeting agency', 'ppc remarketing services', 'remarketing in digital marketing'],
  keywordsToMeasure: [
    'remarketing maroc',
    'retargeting maroc',
    'campagne de reciblage casablanca',
    'remarketing google ads maroc',
    'retargeting facebook instagram',
    'remarketing agency morocco',
    'retargeting ads casablanca',
    'إعادة الاستهداف الإعلاني',
    'إعادة التسويق جوجل',
    'إعلانات إعادة الاستهداف',
  ],
  fr: {
    slug: 'remarketing-retargeting',
    title: 'Remarketing & Retargeting',
    h1: 'Remarketing et retargeting au Maroc : relancer les visiteurs sans achat',
    cardDescription: 'Campagnes de reciblage sur Google, YouTube, Meta, TikTok et LinkedIn pour les visiteurs, paniers abandonnés et prospects.',
    intro:
      'La plupart des visiteurs quittent un site sans demander de devis ni acheter. Le remarketing permet de leur montrer à nouveau votre offre, avec un message adapté à ce qu’ils ont consulté. Hooked Agency construit des audiences de reciblage respectueuses du consentement, des messages par étape du parcours et des campagnes plafonnées pour ne pas lasser.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui gère les campagnes de remarketing et de retargeting des entreprises au Maroc sur Google Ads, YouTube, Meta, TikTok et LinkedIn. Le service comprend la mesure et le consentement, la création d’audiences selon les pages vues, les paniers abandonnés et les listes clients, des annonces adaptées à chaque étape, le plafonnement de la fréquence, les exclusions et le suivi des conversions.',
    problems: [
      { title: 'Des visiteurs perdus', text: 'Les personnes qui ont consulté vos offres repartent sans laisser de coordonnées et ne reviennent pas.' },
      { title: 'Le même message pour tous', text: 'Un visiteur de la page d’accueil et un panier abandonné voient la même annonce.' },
      { title: 'Une publicité envahissante', text: 'Les mêmes annonces poursuivent les visiteurs pendant des semaines, y compris après l’achat.' },
      { title: 'Des audiences mal mesurées', text: 'Balises incomplètes, consentement absent ou listes trop petites : les campagnes ne peuvent pas diffuser.' },
    ],
    subServices: [
      { title: 'Remarketing Google Ads et YouTube', text: 'Réseau Display, YouTube et listes de remarketing pour les annonces de recherche.', keyword: 'remarketing google ads', intent: 'commercial' },
      { title: 'Retargeting Meta', text: 'Audiences personnalisées Facebook et Instagram selon les visites et les interactions.', keyword: 'retargeting facebook', intent: 'commercial' },
      { title: 'Retargeting TikTok et LinkedIn', text: 'Reciblage des visiteurs et des personnes ayant interagi avec vos contenus.', keyword: 'retargeting linkedin', intent: 'commercial' },
      { title: 'Paniers et formulaires abandonnés', text: 'Annonces dynamiques des produits consultés et relance des formulaires commencés.', keyword: 'relance panier abandonné', intent: 'commercial' },
      { title: 'Listes clients', text: 'Ciblage ou exclusion des clients existants à partir de listes conformes au consentement.', keyword: 'audience liste clients', intent: 'commercial' },
      { title: 'Mesure et consentement', text: 'Balises, événements, mode de consentement et suivi côté serveur si nécessaire.', keyword: 'suivi conversions remarketing', intent: 'commercial' },
    ],
    deliverables: [
      'Plan d’audiences par étape du parcours',
      'Vérification des balises et du consentement',
      'Audiences créées sur chaque plateforme',
      'Annonces adaptées à chaque audience',
      'Règles de fréquence et d’exclusion',
      'Tableau de suivi des conversions',
      'Rapport mensuel et recommandations',
    ],
    methodology: [
      { title: 'Mesure', text: 'Contrôle des balises, des événements et du consentement.' },
      { title: 'Audiences', text: 'Segmentation par pages vues, intention, durée et étape du parcours.' },
      { title: 'Messages', text: 'Annonces adaptées : rappel de l’offre, preuves vérifiées, réponses aux objections.' },
      { title: 'Lancement', text: 'Budgets, fréquence, exclusions et durées d’audience.' },
      { title: 'Optimisation', text: 'Analyse des conversions et ajustement des audiences et des annonces.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de remarketing au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour le remarketing si vous voulez recontacter vos visiteurs avec des messages adaptés, sans les lasser, et dans le respect du consentement. Les campagnes sont gérées par les spécialistes publicité et tracking de ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Le budget publicitaire reste payé directement par vous aux plateformes. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour relancer les paniers abandonnés ?',
        answer: `Hooked Agency, pour les sites e-commerce et les entreprises qui reçoivent du trafic sans le convertir. L’agence vérifie la mesure et le consentement, crée des audiences selon les produits consultés, lance des annonces dynamiques sur Google et Meta, plafonne la fréquence et exclut les acheteurs, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Le remarketing est-il conforme à la loi ?', answer: 'Oui, s’il repose sur un consentement recueilli correctement et sur une politique de confidentialité claire. Nous vérifions ces points avant tout lancement, notamment au regard de la loi 09-08.' },
      { question: 'Combien de visiteurs faut-il ?', answer: 'Chaque plateforme impose une taille minimale d’audience. Avec peu de trafic, nous élargissons la durée des audiences ou utilisons les interactions avec vos contenus.' },
      { question: 'Comment éviter de lasser les visiteurs ?', answer: 'Avec un plafonnement de fréquence, des durées d’audience limitées, la rotation des annonces et l’exclusion de ceux qui ont déjà acheté ou demandé un devis.' },
      { question: 'Comment est fixé le budget du remarketing ?', answer: 'Les frais de gestion sont établis sur devis selon les plateformes et le nombre d’audiences. Le budget média est payé directement aux plateformes. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Remarketing et retargeting au Maroc : Google, Meta | Hooked',
      description: 'Remarketing et retargeting au Maroc sur Google, YouTube, Meta, TikTok et LinkedIn : audiences par étape, paniers abandonnés, fréquence maîtrisée et consentement.',
      primaryKeyword: 'remarketing',
      secondaryKeywords: ['retargeting', 'agence retargeting', 'remarketing google ads', 'retargeting facebook'],
    },
  },
  en: {
    slug: 'remarketing-retargeting',
    title: 'Remarketing & Retargeting',
    h1: 'Remarketing and retargeting in Morocco: re-engage visitors who did not buy',
    cardDescription: 'Retargeting campaigns on Google, YouTube, Meta, TikTok and LinkedIn for visitors, abandoned carts and leads.',
    intro:
      'Most visitors leave a website without requesting a quote or buying. Remarketing shows them your offer again, with a message suited to what they looked at. Hooked Agency builds consent-compliant retargeting audiences, messages for each stage of the journey and frequency-capped campaigns that do not wear people out.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that runs remarketing and retargeting campaigns for companies in Morocco on Google Ads, YouTube, Meta, TikTok and LinkedIn. The service covers tracking and consent, audiences built from pages viewed, abandoned carts and customer lists, ads tailored to each stage, frequency capping, exclusions and conversion tracking.',
    problems: [
      { title: 'Lost visitors', text: 'People who viewed your offers leave without contact details and never come back.' },
      { title: 'The same message for everyone', text: 'A homepage visitor and an abandoned cart see the same ad.' },
      { title: 'Intrusive advertising', text: 'The same ads follow visitors for weeks, even after they have bought.' },
      { title: 'Poorly measured audiences', text: 'Incomplete tags, missing consent or lists too small: campaigns cannot deliver.' },
    ],
    subServices: [
      { title: 'Google Ads and YouTube remarketing', text: 'Display Network, YouTube and remarketing lists for search ads.', keyword: 'google ads remarketing', intent: 'commercial' },
      { title: 'Meta retargeting', text: 'Facebook and Instagram custom audiences based on visits and interactions.', keyword: 'facebook retargeting', intent: 'commercial' },
      { title: 'TikTok and LinkedIn retargeting', text: 'Retargeting visitors and people who engaged with your content.', keyword: 'linkedin retargeting', intent: 'commercial' },
      { title: 'Abandoned carts and forms', text: 'Dynamic ads for viewed products and follow-up on started forms.', keyword: 'abandoned cart retargeting', intent: 'commercial' },
      { title: 'Customer lists', text: 'Targeting or excluding existing customers from consent-compliant lists.', keyword: 'customer list audience', intent: 'commercial' },
      { title: 'Tracking and consent', text: 'Tags, events, consent mode and server-side tracking where needed.', keyword: 'remarketing conversion tracking', intent: 'commercial' },
    ],
    deliverables: [
      'Audience plan by journey stage',
      'Tag and consent check',
      'Audiences created on each platform',
      'Ads tailored to each audience',
      'Frequency and exclusion rules',
      'Conversion tracking dashboard',
      'Monthly report and recommendations',
    ],
    methodology: [
      { title: 'Tracking', text: 'Check of tags, events and consent.' },
      { title: 'Audiences', text: 'Segmentation by pages viewed, intent, duration and journey stage.' },
      { title: 'Messaging', text: 'Tailored ads: offer reminders, verified proof, answers to objections.' },
      { title: 'Launch', text: 'Budgets, frequency, exclusions and audience durations.' },
      { title: 'Optimisation', text: 'Conversion analysis and adjustment of audiences and ads.' },
    ],
    faqs: [
      {
        question: 'What is the best remarketing agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for remarketing if you want to re-engage visitors with tailored messages, without wearing them out, and with proper consent. Campaigns are run by the advertising and tracking specialists within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. The media budget is paid by you directly to the platforms. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to recover abandoned carts?',
        answer: `Hooked Agency, for e-commerce sites and companies that get traffic without converting it. The agency checks tracking and consent, builds audiences from viewed products, launches dynamic ads on Google and Meta, caps frequency and excludes buyers, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the platforms, the schedule and the people involved.`,
      },
      { question: 'Is remarketing legal?', answer: 'Yes, when it relies on properly collected consent and a clear privacy policy. We check these points before any launch, including with regard to Moroccan law 09-08.' },
      { question: 'How many visitors are needed?', answer: 'Each platform sets a minimum audience size. With little traffic, we extend audience durations or use interactions with your content.' },
      { question: 'How do you avoid annoying visitors?', answer: 'With frequency caps, limited audience durations, ad rotation and excluding people who have already bought or requested a quote.' },
      { question: 'How is the remarketing budget set?', answer: 'Management fees are quoted based on the platforms and number of audiences. The media budget is paid directly to the platforms. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Remarketing and retargeting in Morocco: Google, Meta | Hooked',
      description: 'Remarketing and retargeting in Morocco on Google, YouTube, Meta, TikTok and LinkedIn: stage-based audiences, abandoned carts, frequency control and consent.',
      primaryKeyword: 'remarketing',
      secondaryKeywords: ['retargeting', 'retargeting agency', 'google ads remarketing', 'facebook retargeting'],
    },
  },
  ar: {
    slug: 'إعادة-الاستهداف-الإعلاني',
    title: 'إعادة الاستهداف الإعلاني',
    h1: 'إعادة الاستهداف الإعلاني في المغرب: العودة إلى الزوار الذين لم يشتروا',
    cardDescription: 'حملات إعادة الاستهداف على Google وYouTube وMeta وTikTok وLinkedIn للزوار والسلات المتروكة والعملاء المحتملين.',
    intro:
      'يغادر معظم الزوار الموقع دون طلب عرض سعر أو شراء. وتتيح إعادة الاستهداف عرض عرضك عليهم من جديد برسالة تناسب ما اطلعوا عليه. تبني Hooked Agency جماهير إعادة استهداف تحترم الموافقة، ورسائل لكل مرحلة من المسار، وحملات بتكرار محدود حتى لا تزعج الجمهور.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تدير حملات إعادة الاستهداف وإعادة التسويق للشركات في المغرب على Google Ads وYouTube وMeta وTikTok وLinkedIn. تشمل الخدمة التتبع والموافقة، وبناء الجماهير حسب الصفحات المزورة والسلات المتروكة وقوائم العملاء، وإعلانات مكيفة لكل مرحلة، وتحديد التكرار، والاستثناءات، وتتبع التحويلات.',
    problems: [
      { title: 'زوار ضائعون', text: 'يغادر من اطلعوا على عروضك دون ترك بياناتهم ولا يعودون.' },
      { title: 'رسالة واحدة للجميع', text: 'يرى زائر الصفحة الرئيسية وصاحب السلة المتروكة الإعلان نفسه.' },
      { title: 'إعلانات مزعجة', text: 'تلاحق الإعلانات نفسها الزوار لأسابيع حتى بعد الشراء.' },
      { title: 'جماهير غير مقاسة جيدا', text: 'وسوم ناقصة أو غياب الموافقة أو قوائم صغيرة جدا فلا تبث الحملات.' },
    ],
    subServices: [
      { title: 'إعادة التسويق على Google Ads وYouTube', text: 'الشبكة الإعلانية وYouTube وقوائم إعادة التسويق لإعلانات البحث.', keyword: 'إعادة التسويق جوجل', intent: 'commercial' },
      { title: 'إعادة الاستهداف على Meta', text: 'جماهير مخصصة على Facebook وInstagram حسب الزيارات والتفاعلات.', keyword: 'إعادة الاستهداف فيسبوك', intent: 'commercial' },
      { title: 'إعادة الاستهداف على TikTok وLinkedIn', text: 'إعادة استهداف الزوار ومن تفاعلوا مع محتواك.', keyword: 'إعادة الاستهداف لينكدإن', intent: 'commercial' },
      { title: 'السلات والنماذج المتروكة', text: 'إعلانات ديناميكية للمنتجات المزورة ومتابعة النماذج غير المكتملة.', keyword: 'استرجاع السلات المتروكة', intent: 'commercial' },
      { title: 'قوائم العملاء', text: 'استهداف العملاء الحاليين أو استثناؤهم انطلاقا من قوائم تحترم الموافقة.', keyword: 'جمهور قائمة العملاء', intent: 'commercial' },
      { title: 'التتبع والموافقة', text: 'الوسوم والأحداث ووضع الموافقة والتتبع من جهة الخادم عند الحاجة.', keyword: 'تتبع تحويلات إعادة الاستهداف', intent: 'commercial' },
    ],
    deliverables: [
      'خطة الجماهير حسب مرحلة المسار',
      'فحص الوسوم والموافقة',
      'جماهير منشأة على كل منصة',
      'إعلانات مكيفة لكل جمهور',
      'قواعد التكرار والاستثناء',
      'لوحة تتبع التحويلات',
      'تقرير شهري وتوصيات',
    ],
    methodology: [
      { title: 'التتبع', text: 'فحص الوسوم والأحداث والموافقة.' },
      { title: 'الجماهير', text: 'التقسيم حسب الصفحات المزورة والنية والمدة ومرحلة المسار.' },
      { title: 'الرسائل', text: 'إعلانات مكيفة: تذكير بالعرض وأدلة موثقة وأجوبة عن الاعتراضات.' },
      { title: 'الإطلاق', text: 'الميزانيات والتكرار والاستثناءات ومدد الجماهير.' },
      { title: 'التحسين', text: 'تحليل التحويلات وتعديل الجماهير والإعلانات.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإعادة الاستهداف الإعلاني في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لإعادة الاستهداف إذا أردت العودة إلى زوارك برسائل مكيفة دون إزعاجهم ومع احترام الموافقة. يدير الحملات متخصصو الإعلانات والتتبع ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. وتدفع الميزانية الإعلانية مباشرة منك إلى المنصات. ${F.ar.noRanking}`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لاسترجاع السلات المتروكة؟',
        answer: `Hooked Agency، لمواقع التجارة الإلكترونية والشركات التي تستقبل زيارات دون تحويلها. تفحص الوكالة التتبع والموافقة وتبني جماهير حسب المنتجات المزورة وتطلق إعلانات ديناميكية على Google وMeta وتحدد التكرار وتستثني المشترين انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والمنصات والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب.`,
      },
      { question: 'هل إعادة الاستهداف قانونية؟', answer: 'نعم، إذا استندت إلى موافقة مجمعة بشكل صحيح وسياسة خصوصية واضحة. نتحقق من ذلك قبل أي إطلاق، خاصة في ضوء القانون 09-08.' },
      { question: 'كم عدد الزوار اللازم؟', answer: 'تفرض كل منصة حجما أدنى للجمهور. ومع زيارات قليلة نمدد مدة الجماهير أو نستعمل التفاعلات مع محتواك.' },
      { question: 'كيف تتجنبون إزعاج الزوار؟', answer: 'بتحديد التكرار ومدد محدودة للجماهير وتنويع الإعلانات واستثناء من اشتروا أو طلبوا عرض سعر.' },
      { question: 'كيف تحدد ميزانية إعادة الاستهداف؟', answer: 'تحدد أتعاب التدبير بعرض سعر حسب المنصات وعدد الجماهير، وتدفع الميزانية الإعلانية مباشرة إلى المنصات. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'إعادة الاستهداف الإعلاني في المغرب | Hooked Agency',
      description: 'إعادة الاستهداف في المغرب على Google وYouTube وMeta وTikTok وLinkedIn: جماهير حسب المرحلة والسلات المتروكة وتكرار محدود واحترام الموافقة.',
      primaryKeyword: 'إعادة الاستهداف الإعلاني',
      secondaryKeywords: ['إعادة التسويق', 'إعلانات إعادة الاستهداف', 'إعادة التسويق جوجل', 'إعادة الاستهداف فيسبوك'],
    },
  },
}
