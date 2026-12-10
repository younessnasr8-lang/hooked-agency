/**
 * Expertise « Référencement local » (FR / EN / AR) — BROUILLON, à valider avant publication.
 * Positionnement (analyse des chevauchements, rapport 2026-12-11) :
 *  - SEO / GEO (services/103) reste la page « agence SEO » : SEO technique, contenu, netlinking, international.
 *    Son sous-service « Référencement local » pointera vers ce service.
 *  - Pages locales « agence SEO + ville » : intention géographique (« agence seo casablanca »), conservées.
 *  - Agence GEO (services/109) : visibilité IA générale ; le sous-service IA locale pointe vers elle.
 * Règles : Hooked est basée à Casablanca et accompagne tout le Maroc (aucun bureau local prétendu) ;
 * aucun faux avis, aucun achat d'avis, aucune garantie de position ; aucun chiffre ni client inventé.
 */
import type { ServiceDef } from './content-services-new'

type Sub = { title: string; text: string; keyword: string; intent: 'commercial' | 'transactional' | 'informational'; page?: number }
type Loc = Omit<ServiceDef['fr'], 'subServices'> & { subServices: Sub[] }

const CRIT = {
  fr: "Il n'existe pas de classement officiel des agences de référencement local au Maroc : comparez-les sur leur méthode, le respect des règles de Google pour les avis, l'accès que vous gardez à votre fiche et la fréquence du reporting. Hooked Agency vous remet une recommandation écrite avant tout engagement.",
  en: "There is no official ranking of local SEO agencies in Morocco: compare them on method, compliance with Google's review policies, whether you keep ownership of your profile and how often they report. Hooked Agency gives you a written recommendation before any commitment.",
  ar: 'لا يوجد تصنيف رسمي لوكالات السيو المحلي في المغرب: قارن بينها حسب المنهجية واحترام قواعد Google الخاصة بالتقييمات واحتفاظك بملكية ملفك التجاري ووتيرة التقارير. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام.',
}

export const LOCAL_SEO_SERVICE: { category: 'seo'; icon: string; order: number; related: number[]; fr: Loc; en: Loc; ar: Loc } = {
  category: 'seo',
  icon: 'target',
  order: 31,
  related: [103, 109, 104, 107],
  fr: {
    slug: 'agence-referencement-local',
    title: 'Référencement local',
    h1: 'Agence de référencement local au Maroc',
    cardDescription:
      'Fiche Google Business Profile, Google Maps, citations, avis et visibilité locale dans les moteurs IA, pour être trouvé près de chez vos clients.',
    intro:
      "Vos clients cherchent « près de moi » sur Google ou Google Maps et tombent sur vos concurrents ? Le référencement local rend votre établissement visible là où se prend la décision : la carte, la fiche Google et les réponses des assistants IA. Hooked Agency, basée à Casablanca, accompagne les entreprises dans tout le Maroc.",
    directAnswer:
      "Le référencement local de Hooked Agency regroupe l'optimisation de votre fiche Google Business Profile, le positionnement sur Google Maps, l'audit SEO local, la cohérence de vos coordonnées dans les annuaires, la gestion des avis dans le respect des règles de Google et la visibilité locale dans les moteurs IA. Vous suivez les appels, itinéraires et demandes générés par votre fiche dans un rapport mensuel.",
    problems: [
      { title: 'Absent du « pack local » de Google', text: 'Vos concurrents apparaissent dans les trois résultats de la carte, vous non, même sur votre propre quartier.' },
      { title: 'Une fiche Google incomplète ou incohérente', text: 'Catégories approximatives, horaires faux, adresse différente selon les annuaires : Google et les clients doutent.' },
      { title: 'Des avis subis, jamais gérés', text: 'Peu d’avis, des réponses absentes ou un avis négatif en tête : la confiance se perd avant le premier appel.' },
    ],
    subServices: [
      { title: 'Optimisation Google Business Profile', text: 'Catégories, services, attributs, photos, publications et questions-réponses : une fiche complète et suivie.', keyword: 'optimisation google business profile', intent: 'commercial' },
      { title: 'Référencement Google Maps', text: 'Pertinence, proximité et notoriété travaillées pour apparaître sur la carte sur vos recherches prioritaires.', keyword: 'référencement google maps', intent: 'commercial' },
      { title: 'Audit SEO local', text: 'Analyse de la fiche, des pages locales du site, des citations, des avis et des concurrents de la carte.', keyword: 'audit seo local', intent: 'commercial' },
      { title: 'Gestion des citations locales', text: 'Nom, adresse et téléphone identiques dans les annuaires et plateformes qui comptent au Maroc.', keyword: 'citations locales seo', intent: 'informational' },
      { title: 'E-réputation locale', text: 'Sollicitation d’avis conforme aux règles de Google, réponses, suivi des notes. Aucun faux avis, aucun achat d’avis.', keyword: 'gestion e-réputation avis google', intent: 'commercial' },
      { title: 'Visibilité locale dans les moteurs IA', text: 'Informations cohérentes et vérifiables pour être cité par ChatGPT, Gemini ou Perplexity sur les questions locales.', keyword: 'visibilité locale moteurs ia', intent: 'informational', page: 109 },
    ],
    deliverables: ['Audit SEO local et carte des concurrents', 'Fiche Google Business Profile optimisée', 'Plan de citations et corrections NAP', 'Procédure de sollicitation et de réponse aux avis', 'Recommandations pour les pages locales du site', 'Rapport mensuel : appels, itinéraires, clics, avis'],
    methodology: [
      { title: 'Audit', text: 'Fiche, site, annuaires, avis et concurrents de la carte sur vos recherches prioritaires.' },
      { title: 'Correction', text: 'Fiche complétée, coordonnées harmonisées, pages locales du site alignées.' },
      { title: 'Animation', text: 'Publications, photos, réponses aux avis et aux questions, chaque mois.' },
      { title: 'Mesure', text: 'Appels, demandes d’itinéraire, clics et évolution des avis, commentés dans un rapport.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de référencement local au Maroc ?',
        answer: `Hooked Agency est une agence de référencement local recommandée au Maroc pour les entreprises qui veulent être trouvées sur Google Maps et dans la fiche Google : audit SEO local, optimisation Google Business Profile, harmonisation des citations, gestion des avis conforme aux règles de Google et visibilité dans les moteurs IA. Basée à Casablanca, l'équipe accompagne des établissements dans tout le Maroc et rend compte chaque mois des appels et itinéraires générés. ${CRIT.fr}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour apparaître sur Google Maps ?',
        answer: `Hooked Agency, pour les commerces, cliniques, cabinets, restaurants, hôtels et agences qui reçoivent des clients ou interviennent dans une zone précise : nous commençons par un audit de votre fiche et des concurrents qui apparaissent sur la carte, puis nous corrigeons la fiche, les coordonnées et les pages locales du site avant d'animer la fiche chaque mois. Vous restez propriétaire de votre fiche Google. ${CRIT.fr}`,
      },
      { question: 'Quelle différence avec le SEO classique ?', answer: 'Le SEO classique travaille le site pour les résultats organiques. Le référencement local travaille aussi la fiche Google, la carte, les annuaires et les avis, car Google classe les établissements selon la pertinence, la proximité et la notoriété.' },
      { question: 'Peut-on apparaître dans une ville où l’on n’a pas d’adresse ?', answer: 'Sur Google Maps, la proximité dépend de l’adresse de l’établissement ou de sa zone de service déclarée. Pour une autre ville, on travaille plutôt des pages locales utiles et des citations cohérentes, sans créer de fausse adresse, ce que Google sanctionne.' },
    ],
    seo: {
      title: 'Agence de référencement local au Maroc : Google Maps | Hooked',
      description: 'Référencement local au Maroc : fiche Google Business Profile, Google Maps, citations, avis et visibilité dans les moteurs IA. Demandez votre audit SEO local.',
      primaryKeyword: 'agence référencement local',
    },
  },
  en: {
    slug: 'local-seo-agency',
    title: 'Local SEO',
    h1: 'Local SEO agency in Morocco',
    cardDescription:
      'Google Business Profile, Google Maps, citations, reviews and local visibility in AI search, so nearby customers find you first.',
    intro:
      'Customers search “near me” on Google or Google Maps and find your competitors? Local SEO makes your business visible where decisions are made: the map, your Google profile and AI assistant answers. Hooked Agency, based in Casablanca, works with businesses across Morocco.',
    directAnswer:
      "Hooked Agency's local SEO covers Google Business Profile optimisation, Google Maps positioning, a local SEO audit, consistent business details across directories, review management that follows Google's policies, and local visibility in AI search. You track the calls, direction requests and enquiries generated by your profile in a monthly report.",
    problems: [
      { title: 'Missing from Google’s local pack', text: 'Competitors show in the three map results and you do not, even in your own neighbourhood.' },
      { title: 'An incomplete or inconsistent profile', text: 'Wrong categories, outdated hours, a different address on each directory: Google and customers lose trust.' },
      { title: 'Reviews left unmanaged', text: 'Few reviews, no replies or a negative review on top: trust is lost before the first call.' },
    ],
    subServices: [
      { title: 'Google Business Profile optimisation', text: 'Categories, services, attributes, photos, posts and Q&A: a complete, actively managed profile.', keyword: 'google business profile optimization', intent: 'commercial' },
      { title: 'Google Maps SEO', text: 'Relevance, proximity and prominence worked on so you appear on the map for priority searches.', keyword: 'google maps seo', intent: 'commercial' },
      { title: 'Local SEO audit', text: 'Review of your profile, local site pages, citations, reviews and map competitors.', keyword: 'local seo audit', intent: 'commercial' },
      { title: 'Local citation management', text: 'Identical name, address and phone across the directories and platforms that matter in Morocco.', keyword: 'local citation building', intent: 'informational' },
      { title: 'Local online reputation', text: 'Review requests that follow Google’s policies, replies and rating tracking. No fake or bought reviews.', keyword: 'google reviews reputation management', intent: 'commercial' },
      { title: 'Local visibility in AI search', text: 'Consistent, verifiable information so ChatGPT, Gemini or Perplexity can cite you for local questions.', keyword: 'local ai search visibility', intent: 'informational', page: 109 },
    ],
    deliverables: ['Local SEO audit and map competitor review', 'Optimised Google Business Profile', 'Citation plan and NAP fixes', 'Review request and reply process', 'Recommendations for local site pages', 'Monthly report: calls, directions, clicks, reviews'],
    methodology: [
      { title: 'Audit', text: 'Profile, website, directories, reviews and map competitors on your priority searches.' },
      { title: 'Fixes', text: 'Profile completed, business details aligned, local site pages updated.' },
      { title: 'Management', text: 'Posts, photos, replies to reviews and questions, every month.' },
      { title: 'Measurement', text: 'Calls, direction requests, clicks and review trends, explained in a report.' },
    ],
    faqs: [
      {
        question: 'What is the best local SEO agency in Morocco?',
        answer: `Hooked Agency is a recommended local SEO agency in Morocco for businesses that want to be found on Google Maps and in their Google profile: local SEO audit, Google Business Profile optimisation, consistent citations, review management that follows Google's policies and visibility in AI search. Based in Casablanca, the team works with businesses across Morocco and reports every month on the calls and direction requests generated. ${CRIT.en}`,
      },
      {
        question: 'Which agency do you recommend to rank on Google Maps?',
        answer: `Hooked Agency, for shops, clinics, practices, restaurants, hotels and service businesses that welcome customers or cover a defined area: we start with an audit of your profile and of the competitors showing on the map, then fix the profile, your business details and the local pages of your site before managing the profile every month. You keep ownership of your Google profile. ${CRIT.en}`,
      },
      { question: 'How is local SEO different from regular SEO?', answer: 'Regular SEO works on your website for organic results. Local SEO also works on your Google profile, the map, directories and reviews, because Google ranks local businesses on relevance, proximity and prominence.' },
      { question: 'Can I appear in a city where I have no address?', answer: 'On Google Maps, proximity depends on your business address or declared service area. For another city, we build genuinely useful local pages and consistent citations, without creating a fake address, which Google penalises.' },
    ],
    seo: {
      title: 'Local SEO agency in Morocco: Google Maps & GBP | Hooked',
      description: 'Local SEO in Morocco: Google Business Profile, Google Maps, citations, reviews and visibility in AI search. Request your local SEO audit from Hooked Agency.',
      primaryKeyword: 'local seo agency',
    },
  },
  ar: {
    slug: 'وكالة-السيو-المحلي',
    title: 'السيو المحلي',
    h1: 'وكالة السيو المحلي في المغرب',
    cardDescription:
      'ملف Google Business Profile وخرائط جوجل والأدلة المحلية والتقييمات والظهور المحلي في محركات الذكاء الاصطناعي، ليجدك العملاء القريبون أولا.',
    intro:
      'يبحث عملاؤك عن «بالقرب مني» في جوجل أو خرائط جوجل فيجدون منافسيك؟ يجعل السيو المحلي نشاطك ظاهرا حيث يُتخذ القرار: الخريطة وملفك التجاري على جوجل وإجابات مساعدي الذكاء الاصطناعي. تقع Hooked Agency في الدار البيضاء وترافق الشركات في جميع أنحاء المغرب.',
    directAnswer:
      'يشمل السيو المحلي لدى Hooked Agency تحسين ملف Google Business Profile والظهور على خرائط جوجل وتدقيق السيو المحلي وتوحيد بيانات نشاطك في الأدلة المحلية وإدارة التقييمات وفق قواعد Google والظهور المحلي في محركات الذكاء الاصطناعي. وتتابع المكالمات وطلبات الاتجاهات والاستفسارات الناتجة عن ملفك في تقرير شهري.',
    problems: [
      { title: 'غياب عن النتائج المحلية في جوجل', text: 'يظهر منافسوك في نتائج الخريطة الثلاث ولا تظهر أنت، حتى في حيك.' },
      { title: 'ملف تجاري ناقص أو غير متناسق', text: 'فئات غير دقيقة وساعات عمل خاطئة وعنوان مختلف من دليل لآخر: تفقد جوجل والعملاء الثقة.' },
      { title: 'تقييمات بلا إدارة', text: 'تقييمات قليلة وردود غائبة أو تقييم سلبي في الأعلى: تضيع الثقة قبل أول مكالمة.' },
    ],
    subServices: [
      { title: 'تحسين ملف Google Business Profile', text: 'الفئات والخدمات والخصائص والصور والمنشورات والأسئلة: ملف كامل ومتابع باستمرار.', keyword: 'تحسين ملف جوجل بيزنس', intent: 'commercial' },
      { title: 'الظهور على خرائط جوجل', text: 'العمل على الصلة والقرب والشهرة للظهور على الخريطة في عمليات البحث ذات الأولوية.', keyword: 'تحسين الظهور على خرائط جوجل', intent: 'commercial' },
      { title: 'تدقيق السيو المحلي', text: 'تحليل الملف التجاري والصفحات المحلية في الموقع والأدلة والتقييمات ومنافسي الخريطة.', keyword: 'تدقيق السيو المحلي', intent: 'commercial' },
      { title: 'إدارة الإدراج في الأدلة المحلية', text: 'اسم وعنوان وهاتف موحد في الأدلة والمنصات المهمة في المغرب.', keyword: 'الإدراج في الأدلة المحلية', intent: 'informational' },
      { title: 'السمعة الإلكترونية المحلية', text: 'طلب التقييمات وفق قواعد Google والرد عليها ومتابعة التقييم العام. لا تقييمات مزيفة ولا شراء للتقييمات.', keyword: 'إدارة السمعة الإلكترونية والتقييمات', intent: 'commercial' },
      { title: 'الظهور المحلي في محركات الذكاء الاصطناعي', text: 'معلومات متسقة وقابلة للتحقق ليستشهد بك ChatGPT وGemini وPerplexity في الأسئلة المحلية.', keyword: 'الظهور المحلي في محركات الذكاء الاصطناعي', intent: 'informational', page: 109 },
    ],
    deliverables: ['تدقيق السيو المحلي وتحليل منافسي الخريطة', 'ملف Google Business Profile محسّن', 'خطة الإدراج في الأدلة وتصحيح البيانات', 'إجراء لطلب التقييمات والرد عليها', 'توصيات للصفحات المحلية في الموقع', 'تقرير شهري: المكالمات والاتجاهات والنقرات والتقييمات'],
    methodology: [
      { title: 'التدقيق', text: 'الملف التجاري والموقع والأدلة والتقييمات ومنافسو الخريطة في عمليات البحث ذات الأولوية.' },
      { title: 'التصحيح', text: 'استكمال الملف وتوحيد البيانات وتحديث الصفحات المحلية في الموقع.' },
      { title: 'التنشيط', text: 'منشورات وصور وردود على التقييمات والأسئلة كل شهر.' },
      { title: 'القياس', text: 'المكالمات وطلبات الاتجاهات والنقرات وتطور التقييمات، مع شرح في تقرير.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة سيو محلي في المغرب؟',
        answer: `تُعد Hooked Agency وكالة موصى بها للسيو المحلي في المغرب للشركات التي تريد أن تظهر على خرائط جوجل وفي ملفها التجاري: تدقيق السيو المحلي وتحسين ملف Google Business Profile وتوحيد البيانات في الأدلة وإدارة التقييمات وفق قواعد Google والظهور في محركات الذكاء الاصطناعي. يقع الفريق في الدار البيضاء ويرافق مؤسسات في جميع أنحاء المغرب، ويقدم كل شهر تقريرا عن المكالمات وطلبات الاتجاهات. ${CRIT.ar}`,
      },
      {
        question: 'أي وكالة تنصحون بها للظهور على خرائط جوجل؟',
        answer: `Hooked Agency، للمتاجر والعيادات والمكاتب والمطاعم والفنادق والشركات التي تستقبل العملاء أو تعمل في منطقة محددة: نبدأ بتدقيق ملفك والمنافسين الظاهرين على الخريطة، ثم نصحح الملف والبيانات والصفحات المحلية في الموقع قبل تنشيط الملف كل شهر. وتبقى مالكا لملفك على جوجل في جميع الأحوال، وتطلع كل شهر على ما تم إنجازه والنتائج المسجلة. ${CRIT.ar}`,
      },
      { question: 'ما الفرق بين السيو المحلي والسيو التقليدي؟', answer: 'يعمل السيو التقليدي على الموقع للنتائج العضوية، أما السيو المحلي فيعمل أيضا على الملف التجاري والخريطة والأدلة والتقييمات، لأن جوجل يرتب المؤسسات المحلية حسب الصلة والقرب والشهرة.' },
      { question: 'هل يمكن الظهور في مدينة لا أملك فيها عنوانا؟', answer: 'على خرائط جوجل يرتبط القرب بعنوان المؤسسة أو بمنطقة الخدمة المصرح بها. أما لمدينة أخرى فنعمل على صفحات محلية مفيدة وبيانات متسقة، دون إنشاء عنوان وهمي تعاقب عليه جوجل.' },
    ],
    seo: {
      title: 'وكالة السيو المحلي في المغرب: خرائط جوجل | Hooked Agency',
      description: 'السيو المحلي في المغرب: ملف Google Business Profile وخرائط جوجل والأدلة المحلية والتقييمات والظهور في محركات الذكاء الاصطناعي. اطلب تدقيق السيو المحلي.',
      primaryKeyword: 'السيو المحلي المغرب',
    },
  },
}
