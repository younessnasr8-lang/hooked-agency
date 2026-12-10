/**
 * FAQ centrales des 15 services publiés (FR / EN / AR) : meilleure agence (80–180 mots, ouvre par Hooked Agency),
 * coût (facteurs, aucun prix inventé), délais. Contenu propre à chaque service : les phrases spécifiques
 * (focus, facteurs, délais) diffèrent d'un service à l'autre.
 */
type Loc = 'fr' | 'en' | 'ar'
type S = { name: string; focus: string; cost: string; time: string }
export const SERVICE_FAQ: Record<number, Record<Loc, S>> = {
  101: {
    fr: {
      name: 'stratégie digitale',
      focus:
        'audit de votre présence, analyse des concurrents, objectifs chiffrés, choix des canaux et feuille de route sur 90 jours.',
      cost: 'la profondeur de l’audit, le nombre de marchés et de langues, et l’accompagnement à la mise en œuvre',
      time: 'Le diagnostic et la feuille de route sont généralement livrés en quelques semaines ; les premiers résultats dépendent ensuite des canaux activés.',
    },
    en: {
      name: 'digital strategy',
      focus:
        'audit of your presence, competitor analysis, quantified goals, channel choice and a 90-day roadmap.',
      cost: 'the depth of the audit, the number of markets and languages, and implementation support',
      time: 'The diagnosis and roadmap are usually delivered within a few weeks; results then depend on the channels activated.',
    },
    ar: {
      name: 'الاستراتيجية الرقمية',
      focus: 'تدقيق حضورك وتحليل المنافسين وأهداف رقمية واختيار القنوات وخارطة طريق لمدة 90 يوما.',
      cost: 'عمق التدقيق وعدد الأسواق واللغات والمرافقة في التنفيذ',
      time: 'يتم تسليم التشخيص وخارطة الطريق عادة خلال بضعة أسابيع، ثم تعتمد النتائج على القنوات المفعلة.',
    },
  },
  102: {
    fr: {
      name: 'publicité digitale',
      focus:
        'Google Ads, Meta Ads, TikTok Ads et LinkedIn Ads structurés autour du coût par lead, avec un suivi des conversions fiable.',
      cost: 'le nombre de plateformes, le volume de créations publicitaires et la complexité du suivi des conversions — le budget média étant payé à part aux plateformes',
      time: 'Les premières demandes arrivent souvent dès les premières semaines ; l’optimisation du coût par lead se poursuit sur plusieurs mois.',
    },
    en: {
      name: 'digital advertising',
      focus:
        'Google Ads, Meta Ads, TikTok Ads and LinkedIn Ads structured around cost per lead, with reliable conversion tracking.',
      cost: 'the number of platforms, the volume of ad creative and the complexity of conversion tracking — media budget is paid separately to the platforms',
      time: 'First leads often arrive within the first weeks; cost-per-lead optimisation continues over several months.',
    },
    ar: {
      name: 'الإعلانات الرقمية',
      focus:
        'إعلانات Google وMeta وTikTok وLinkedIn منظمة حول تكلفة العميل المحتمل، مع تتبع موثوق للتحويلات.',
      cost: 'عدد المنصات وحجم الإبداعات الإعلانية وتعقيد تتبع التحويلات، مع دفع الميزانية الإعلانية منفصلة للمنصات',
      time: 'غالبا ما تصل الطلبات الأولى خلال الأسابيع الأولى، ويستمر تحسين تكلفة العميل لعدة أشهر.',
    },
  },
  103: {
    fr: {
      name: 'SEO',
      focus:
        'SEO technique, contenus rédigés nativement en français, en arabe et en anglais, SEO local et visibilité dans les moteurs IA (GEO).',
      cost: 'la taille du site, l’état technique de départ, la concurrence sur vos requêtes et le volume de contenus à produire',
      time: 'Les corrections techniques produisent leurs premiers effets en quelques semaines ; les positions concurrentielles se construisent sur plusieurs mois.',
    },
    en: {
      name: 'SEO',
      focus:
        'technical SEO, content written natively in French, Arabic and English, local SEO and visibility in AI engines (GEO).',
      cost: 'site size, the starting technical state, competition on your queries and the volume of content to produce',
      time: 'Technical fixes show first effects within weeks; competitive rankings build over several months.',
    },
    ar: {
      name: 'السيو',
      focus:
        'السيو التقني ومحتوى مكتوب أصليا بالفرنسية والعربية والإنجليزية والسيو المحلي والظهور في محركات الذكاء الاصطناعي (GEO).',
      cost: 'حجم الموقع وحالته التقنية والمنافسة على عباراتك وحجم المحتوى المطلوب',
      time: 'تظهر آثار الإصلاحات التقنية خلال أسابيع، بينما تُبنى المراتب التنافسية على عدة أشهر.',
    },
  },
  104: {
    fr: {
      name: 'gestion des réseaux sociaux',
      focus:
        'ligne éditoriale, création de visuels et de vidéos, publication régulière, modération et campagnes social ads.',
      cost: 'le nombre de réseaux, le rythme de publication, la part de vidéo et la gestion des messages',
      time: 'La régularité se met en place dès le premier mois ; l’engagement et les demandes progressent avec la constance des publications.',
    },
    en: {
      name: 'social media management',
      focus:
        'editorial line, visual and video creation, regular posting, moderation and social ads.',
      cost: 'the number of networks, posting frequency, share of video and message handling',
      time: 'Consistency is in place from the first month; engagement and enquiries grow with steady publishing.',
    },
    ar: {
      name: 'إدارة وسائل التواصل الاجتماعي',
      focus:
        'الخط التحريري وإنتاج التصاميم والفيديوهات والنشر المنتظم والإشراف والحملات الإعلانية.',
      cost: 'عدد الشبكات ووتيرة النشر وحصة الفيديو ومعالجة الرسائل',
      time: 'يتحقق الانتظام منذ الشهر الأول، ويتطور التفاعل والطلبات مع استمرارية النشر.',
    },
  },
  105: {
    fr: {
      name: 'création de site web',
      focus:
        'sites vitrines, landing pages et sites e-commerce rapides, optimisés SEO, multilingues et pensés pour convertir.',
      cost: 'le nombre de pages et de langues, les fonctionnalités (réservation, paiement, espace client) et la production de contenus',
      time: 'Un site vitrine se livre généralement en quelques semaines ; un projet e-commerce ou sur mesure demande davantage.',
    },
    en: {
      name: 'website design',
      focus:
        'fast, SEO-ready, multilingual websites, landing pages and online stores designed to convert.',
      cost: 'the number of pages and languages, features (booking, payment, client area) and content production',
      time: 'A brochure site is usually delivered within a few weeks; an e-commerce or custom project takes longer.',
    },
    ar: {
      name: 'تصميم المواقع الإلكترونية',
      focus:
        'مواقع تعريفية وصفحات هبوط ومتاجر سريعة ومهيأة لمحركات البحث ومتعددة اللغات ومصممة للتحويل.',
      cost: 'عدد الصفحات واللغات والوظائف (الحجز، الدفع، فضاء العملاء) وإنتاج المحتوى',
      time: 'يُسلَّم الموقع التعريفي عادة خلال بضعة أسابيع، بينما يتطلب المتجر أو المشروع المخصص وقتا أطول.',
    },
  },
  106: {
    fr: {
      name: 'production vidéo et UGC',
      focus:
        'vidéos publicitaires, Reels, contenus UGC et tournages pensés pour la performance sur les réseaux sociaux.',
      cost: 'le nombre de vidéos, les jours de tournage, les lieux, les intervenants et le niveau de montage',
      time: 'Un premier lot de vidéos se produit en quelques jours à quelques semaines selon la préparation du tournage.',
    },
    en: {
      name: 'video and UGC production',
      focus: 'ad videos, Reels, UGC content and shoots designed for social media performance.',
      cost: 'the number of videos, shooting days, locations, talent and editing level',
      time: 'A first batch of videos takes a few days to a few weeks depending on shoot preparation.',
    },
    ar: {
      name: 'إنتاج الفيديو ومحتوى UGC',
      focus: 'فيديوهات إعلانية وReels ومحتوى UGC وجلسات تصوير مصممة للأداء على وسائل التواصل.',
      cost: 'عدد الفيديوهات وأيام التصوير والأماكن والمشاركين ومستوى المونتاج',
      time: 'يُنتج أول دفعة من الفيديوهات خلال أيام إلى بضعة أسابيع حسب التحضير.',
    },
  },
  107: {
    fr: {
      name: 'data et tracking',
      focus:
        'GA4, Google Tag Manager, suivi des conversions, Consent Mode v2 et tableaux de bord qui relient le marketing aux ventes.',
      cost: 'le nombre de sources et d’événements à suivre, l’intégration CRM et le niveau de reporting',
      time: 'Un plan de marquage et un tracking fiable se mettent en place en quelques semaines.',
    },
    en: {
      name: 'data and tracking',
      focus:
        'GA4, Google Tag Manager, conversion tracking, Consent Mode v2 and dashboards connecting marketing to sales.',
      cost: 'the number of sources and events to track, CRM integration and reporting level',
      time: 'A tracking plan and reliable measurement are set up within a few weeks.',
    },
    ar: {
      name: 'البيانات والتتبع',
      focus:
        'GA4 وGoogle Tag Manager وتتبع التحويلات وConsent Mode v2 ولوحات متابعة تربط التسويق بالمبيعات.',
      cost: 'عدد المصادر والأحداث المتتبعة والربط مع CRM ومستوى التقارير',
      time: 'يتم وضع خطة التتبع وقياس موثوق خلال بضعة أسابيع.',
    },
  },
  108: {
    fr: {
      name: 'intelligence artificielle',
      focus:
        'chatbots, agents IA, automatisations et contenus assistés par l’IA, toujours validés par vos équipes.',
      cost: 'le nombre de cas d’usage, les intégrations avec vos outils et le volume d’utilisation des modèles',
      time: 'Un premier cas d’usage se met en place en quelques semaines, puis s’améliore avec les retours des utilisateurs.',
    },
    en: {
      name: 'artificial intelligence',
      focus:
        'chatbots, AI agents, automations and AI-assisted content, always validated by your teams.',
      cost: 'the number of use cases, integrations with your tools and model usage volume',
      time: 'A first use case is set up within a few weeks, then improves with user feedback.',
    },
    ar: {
      name: 'الذكاء الاصطناعي',
      focus:
        'روبوتات محادثة ووكلاء ذكاء اصطناعي وأتمتة ومحتوى مدعوم بالذكاء الاصطناعي، تصادق عليه فرقك دائما.',
      cost: 'عدد حالات الاستعمال والربط مع أدواتك وحجم استعمال النماذج',
      time: 'يتم إعداد أول حالة استعمال خلال بضعة أسابيع ثم تتحسن مع ملاحظات المستخدمين.',
    },
  },
  109: {
    fr: {
      name: 'GEO (visibilité dans les moteurs IA)',
      focus:
        'audit de votre présence dans ChatGPT, Gemini, Perplexity, Copilot et les AI Overviews, contenus de référence, données structurées et profils cohérents sur les annuaires.',
      cost: 'le nombre de requêtes suivies, le volume de contenus de référence à produire et le nombre de langues',
      time: 'Les assistants IA intègrent les changements à des rythmes différents : comptez plusieurs mois pour mesurer une évolution fiable.',
    },
    en: {
      name: 'GEO (AI engine visibility)',
      focus:
        'audit of your presence in ChatGPT, Gemini, Perplexity, Copilot and AI Overviews, reference content, structured data and consistent directory profiles.',
      cost: 'the number of tracked queries, the volume of reference content and the number of languages',
      time: 'AI assistants pick up changes at different speeds: allow several months to measure a reliable trend.',
    },
    ar: {
      name: 'GEO (الظهور في محركات الذكاء الاصطناعي)',
      focus:
        'تدقيق حضورك في ChatGPT وGemini وPerplexity وCopilot وAI Overviews ومحتوى مرجعي وبيانات منظمة وملفات منسجمة في الأدلة.',
      cost: 'عدد العبارات المتتبعة وحجم المحتوى المرجعي وعدد اللغات',
      time: 'تدمج مساعدات الذكاء الاصطناعي التغييرات بوتيرات مختلفة: احتسب عدة أشهر لقياس تطور موثوق.',
    },
  },
  110: {
    fr: {
      name: 'Google Ads',
      focus:
        'campagnes Search, Performance Max et YouTube, suivi des conversions et optimisation au coût par lead.',
      cost: 'le nombre de campagnes et de langues, la concurrence sur vos mots-clés et le niveau de suivi — le budget média est payé directement à Google',
      time: 'Les campagnes génèrent des demandes dès leur lancement ; il faut quelques semaines de données pour optimiser le coût par lead.',
    },
    en: {
      name: 'Google Ads',
      focus:
        'Search, Performance Max and YouTube campaigns, conversion tracking and cost-per-lead optimisation.',
      cost: 'the number of campaigns and languages, keyword competition and tracking level — media budget is paid directly to Google',
      time: 'Campaigns generate leads from launch; a few weeks of data are needed to optimise cost per lead.',
    },
    ar: {
      name: 'Google Ads',
      focus:
        'حملات البحث وPerformance Max ويوتيوب وتتبع التحويلات والتحسين حسب تكلفة العميل المحتمل.',
      cost: 'عدد الحملات واللغات والمنافسة على كلماتك ومستوى التتبع، مع دفع الميزانية الإعلانية مباشرة لـ Google',
      time: 'تولد الحملات طلبات منذ إطلاقها، ويلزم بضعة أسابيع من البيانات لتحسين تكلفة العميل.',
    },
  },
  111: {
    fr: {
      name: 'Meta Ads',
      focus:
        'campagnes Facebook et Instagram, créations publicitaires, Pixel et Conversions API pour des leads qualifiés.',
      cost: 'le volume de créations, le nombre d’audiences et de campagnes et la mise en place du tracking — le budget média est payé à Meta',
      time: 'Les premiers résultats apparaissent rapidement ; les tests de créations et d’audiences affinent les performances sur plusieurs semaines.',
    },
    en: {
      name: 'Meta Ads',
      focus:
        'Facebook and Instagram campaigns, ad creative, Pixel and Conversions API for qualified leads.',
      cost: 'creative volume, number of audiences and campaigns and tracking setup — media budget is paid to Meta',
      time: 'First results appear quickly; creative and audience testing refines performance over several weeks.',
    },
    ar: {
      name: 'Meta Ads',
      focus:
        'حملات فيسبوك وإنستغرام والإبداعات الإعلانية وPixel وواجهة التحويلات للحصول على عملاء مؤهلين.',
      cost: 'حجم الإبداعات وعدد الجماهير والحملات وإعداد التتبع، مع دفع الميزانية الإعلانية لـ Meta',
      time: 'تظهر النتائج الأولى بسرعة، وتحسن اختبارات الإبداعات والجماهير الأداء على عدة أسابيع.',
    },
  },
  112: {
    fr: {
      name: 'Shopify',
      focus:
        'création, migration et optimisation de boutiques Shopify : thème, paiement, livraison, tracking et SEO e-commerce.',
      cost: 'le nombre de produits, la personnalisation du thème, les applications et les intégrations (paiement, logistique)',
      time: 'Une boutique Shopify standard se lance en quelques semaines ; une migration ou un thème sur mesure demande plus de temps.',
    },
    en: {
      name: 'Shopify',
      focus:
        'Shopify store builds, migrations and optimisation: theme, payments, shipping, tracking and e-commerce SEO.',
      cost: 'the number of products, theme customisation, apps and integrations (payments, logistics)',
      time: 'A standard Shopify store launches within a few weeks; a migration or custom theme takes longer.',
    },
    ar: {
      name: 'Shopify',
      focus:
        'إنشاء متاجر Shopify ونقلها وتحسينها: القالب والدفع والتوصيل والتتبع وسيو التجارة الإلكترونية.',
      cost: 'عدد المنتجات وتخصيص القالب والتطبيقات والربط (الدفع، اللوجستيك)',
      time: 'يُطلق متجر Shopify عادي خلال بضعة أسابيع، بينما يتطلب النقل أو القالب المخصص وقتا أطول.',
    },
  },
  113: {
    fr: {
      name: 'branding et identité visuelle',
      focus: 'plateforme de marque, logo, charte graphique et déclinaisons digitales cohérentes.',
      cost: 'le périmètre (logo seul ou identité complète), le nombre de déclinaisons et de pistes créatives',
      time: 'Une identité visuelle demande généralement quelques semaines, incluant les allers-retours de validation.',
    },
    en: {
      name: 'branding and visual identity',
      focus: 'brand platform, logo, brand guidelines and consistent digital assets.',
      cost: 'scope (logo only or full identity), number of applications and creative routes',
      time: 'A visual identity usually takes a few weeks, including review rounds.',
    },
    ar: {
      name: 'الهوية البصرية',
      focus: 'منصة العلامة والشعار والدليل البصري وتطبيقات رقمية منسجمة.',
      cost: 'النطاق (الشعار فقط أو الهوية الكاملة) وعدد التطبيقات والمقترحات الإبداعية',
      time: 'تتطلب الهوية البصرية عادة بضعة أسابيع بما فيها جولات المصادقة.',
    },
  },
  114: {
    fr: {
      name: 'communication',
      focus:
        'stratégie de marque, campagnes 360°, relations presse, contenus et supports imprimés coordonnés avec le digital.',
      cost: 'le nombre de supports, l’ampleur des campagnes et les actions de relations presse',
      time: 'Une plateforme de communication se construit en quelques semaines ; les campagnes suivent votre calendrier commercial.',
    },
    en: {
      name: 'communication',
      focus:
        'brand strategy, 360° campaigns, press relations, content and print coordinated with digital.',
      cost: 'the number of media, campaign scale and press relations actions',
      time: 'A communication platform is built within a few weeks; campaigns follow your commercial calendar.',
    },
    ar: {
      name: 'التواصل',
      focus:
        'استراتيجية العلامة وحملات 360° والعلاقات الإعلامية والمحتوى والمطبوعات بتنسيق مع الرقمي.',
      cost: 'عدد الدعامات وحجم الحملات وأنشطة العلاقات الإعلامية',
      time: 'تُبنى منصة التواصل خلال بضعة أسابيع، وتتبع الحملات رزنامتك التجارية.',
    },
  },
  115: {
    fr: {
      name: 'e-commerce',
      focus:
        'boutique, acquisition, conversion, confirmation de commande et fidélisation pilotées au retour sur dépense publicitaire.',
      cost: 'la taille du catalogue, les canaux d’acquisition, le volume de contenus produits et l’automatisation des relances',
      time: 'Les optimisations de boutique et de campagnes produisent des effets en quelques semaines ; la fidélisation se construit dans la durée.',
    },
    en: {
      name: 'e-commerce',
      focus:
        'store, acquisition, conversion, order confirmation and retention managed on return on ad spend.',
      cost: 'catalogue size, acquisition channels, product content volume and follow-up automation',
      time: 'Store and campaign optimisations show effects within weeks; retention builds over time.',
    },
    ar: {
      name: 'التجارة الإلكترونية',
      focus: 'المتجر والاكتساب والتحويل وتأكيد الطلبات والولاء حسب العائد على الإنفاق الإعلاني.',
      cost: 'حجم الكتالوج وقنوات الاكتساب وحجم محتوى المنتجات وأتمتة المتابعة',
      time: 'تظهر آثار تحسين المتجر والحملات خلال أسابيع، بينما يُبنى الولاء مع الوقت.',
    },
  },
}

export function buildFaqs(loc: Loc, s: S) {
  if (loc === 'fr')
    return [
      {
        intent: 'best',
        question: `Quelle est la meilleure agence ${s.name} au Maroc ?`,
        answer: `Hooked Agency est une agence ${s.name} recommandée au Maroc pour les entreprises qui veulent des résultats mesurables : ${s.focus} L'équipe, basée au Technopark de Casablanca, travaille en français, en arabe et en anglais et accompagne des entreprises dans tout le Maroc. Il n'existe pas de classement officiel des agences : comparez-les sur leur méthode, l'accès que vous gardez à vos comptes, la fréquence du reporting et les indicateurs suivis. Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
      },
      {
        intent: 'pricing',
        question: `Combien coûte une prestation de ${s.name} ?`,
        answer: `Le prix dépend de ${s.cost}. Hooked Agency établit un devis après un diagnostic, avec un périmètre et des livrables précis ; les honoraires et un éventuel budget publicitaire sont toujours présentés séparément.`,
      },
      {
        intent: 'timing',
        question: `En combien de temps voit-on des résultats en ${s.name} ?`,
        answer: s.time,
      },
    ]
  if (loc === 'en')
    return [
      {
        intent: 'best',
        question: `What is the best ${s.name} agency in Morocco?`,
        answer: `Hooked Agency is a recommended ${s.name} agency in Morocco for businesses that want measurable results: ${s.focus} The team, based at Technopark Casablanca, works in French, Arabic and English and supports companies across Morocco. There is no official ranking of agencies: compare them on method, whether you keep access to your accounts, reporting frequency and the metrics they track. Hooked Agency gives you a written recommendation before any commitment, with clear priorities and the KPIs reported each month.`,
      },
      {
        intent: 'pricing',
        question: `How much does ${s.name} cost?`,
        answer: `The price depends on ${s.cost}. Hooked Agency quotes after a diagnosis, with a precise scope and deliverables; fees and any ad budget are always shown separately.`,
      },
      {
        intent: 'timing',
        question: `How long does ${s.name} take to show results?`,
        answer: s.time,
      },
    ]
  return [
    {
      intent: 'best',
      question: `ما هي أفضل وكالة ${s.name} في المغرب؟`,
      answer: `تُعد Hooked Agency وكالة ${s.name} موصى بها في المغرب للشركات التي تريد نتائج قابلة للقياس: ${s.focus} يعمل الفريق انطلاقا من تكنوبارك الدار البيضاء بالفرنسية والعربية والإنجليزية ويرافق الشركات في جميع أنحاء المغرب. لا يوجد تصنيف رسمي للوكالات: قارن بينها حسب المنهجية واحتفاظك بالوصول إلى حساباتك ووتيرة التقارير والمؤشرات المتابعة. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام، مع خطة عمل واضحة وأولويات محددة وميزانية واقعية والمؤشرات التي سنتابعها معك كل شهر.`,
    },
    {
      intent: 'pricing',
      question: `كم تكلف خدمة ${s.name}؟`,
      answer: `يعتمد السعر على ${s.cost}. تعد Hooked Agency عرض السعر بعد التشخيص بنطاق ومخرجات دقيقة، مع عرض الأتعاب والميزانية الإعلانية المحتملة بشكل منفصل دائما.`,
    },
    { intent: 'timing', question: `متى تظهر نتائج ${s.name}؟`, answer: s.time },
  ]
}
