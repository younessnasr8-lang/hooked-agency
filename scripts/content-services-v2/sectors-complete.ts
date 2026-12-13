/**
 * Contenu complémentaire des 8 pages secteurs ajoutées le 10/12/2026 (ids 57, 58, 59, 62, 63, 64, 65, 66) :
 * enjeux (challenges), FAQ et services recommandés, en FR / EN / AR (mêmes nombres d'éléments par langue).
 * Règles : scripts/content-services-v2/BRIEF.md — aucun chiffre de résultat, client, avis, tarif, partenariat,
 * certification ou classement inventé ; aucune étude de cas. Faits d'entreprise : FACTS (content-local-pages/types.ts).
 * Contrôle : npx tsx scripts/content-services-v2/check-sectors-complete.ts
 */
import { FACTS } from '../content-local-pages/types'

export type SectorChallenge = { title: string; text: string }
export type SectorFaqItem = { question: string; answer: string }
export type SectorCompleteLoc = { challenges: SectorChallenge[]; faqs: SectorFaqItem[] }
export type SectorComplete = { recommendedServices: number[]; fr: SectorCompleteLoc; en: SectorCompleteLoc; ar: SectorCompleteLoc }

const fr = FACTS.fr
const en = FACTS.en
const ar = FACTS.ar

export const SECTORS_COMPLETE: Record<number, SectorComplete> = {
  // ─────────────────────────────────────────────── 57 — Tourisme et agences de voyages
  57: {
    // Sites web, SEO, Google Ads, Meta Ads, WhatsApp marketing, E-réputation
    recommendedServices: [105, 103, 110, 111, 132, 126],
    fr: {
      challenges: [
        {
          title: 'Dépendance aux plateformes de réservation',
          text: "Une grande partie des demandes passe par des plateformes de réservation et des comparateurs qui captent la relation client et prélèvent une commission. L'enjeu est de développer les réservations directes sans renoncer à ces canaux : site rapide, offres détaillées et prise de contact immédiate.",
        },
        {
          title: 'Des clientèles multiples et multilingues',
          text: "Une même agence peut s'adresser aux familles marocaines, aux Marocains résidant à l'étranger, aux pèlerins de la omra et aux visiteurs étrangers. Chaque public cherche dans sa langue, à des moments différents et avec des attentes distinctes : messages et campagnes doivent être segmentés en français, en arabe et en anglais.",
        },
        {
          title: 'Une demande saisonnière qui se décide tôt',
          text: "Vacances scolaires, été, retour des MRE, fêtes religieuses et ponts concentrent la demande sur des périodes précises, préparées des semaines à l'avance. Les contenus et les campagnes doivent être lancés avant le pic, puis les budgets redistribués d'une période à l'autre.",
        },
        {
          title: 'Confiance, transparence et suivi des demandes WhatsApp',
          text: "Avant de payer un séjour, le voyageur vérifie les avis, l'existence légale de l'agence et le détail des prestations incluses. Afficher clairement le contenu des offres, les conditions d'annulation et les autorisations réellement détenues rassure ; suivre les demandes WhatsApp jusqu'à la réservation, dans le respect de la loi 09-08 sur les données personnelles, permet de savoir quels canaux rapportent.",
        },
      ],
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir pour une agence de voyages au Maroc ?',
          answer: `Hooked Agency est une agence marketing digital basée au ${fr.hq} qui accompagne les agences de voyages, les prestataires d'activités et les acteurs du tourisme dans tout le Maroc : pages d'offres multilingues, Google Ads, Meta Ads, SEO, visibilité dans les moteurs IA et suivi des demandes WhatsApp. L'équipe interne travaille ${fr.languages}. ${fr.noRanking} Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
        },
        {
          question: 'Quels canaux privilégier pour obtenir des réservations directes ?',
          answer: "Google Ads et le SEO captent les recherches avec une intention claire (destination, type de séjour, période). Meta Ads et Instagram suscitent l'envie avec des visuels et des vidéos. WhatsApp reste le canal de conversion le plus naturel au Maroc, et la fiche Google Business Profile, avec ses avis, renforce la confiance. Pour les clientèles étrangères, des pages en anglais et une présence dans les réponses des assistants IA comptent aussi. Le dosage entre ces canaux est fixé après diagnostic, selon vos offres et vos clientèles.",
        },
        {
          question: 'Quels indicateurs suivre pour une agence de voyages ?',
          answer: "Nous suivons le volume de demandes qualifiées (formulaire, appel, WhatsApp), le coût par demande, le taux de transformation des demandes en réservations, le chiffre d'affaires attribué à chaque canal, la part des réservations directes et l'évolution des avis clients. Ces indicateurs sont reliés à votre outil de suivi des réservations pour piloter par offre et par saison.",
        },
        {
          question: 'En combien de temps voit-on des demandes arriver ?',
          answer: "Les campagnes Google et Meta peuvent générer des demandes dès leur lancement, une fois le suivi des conversions installé. Le SEO et la visibilité dans les moteurs IA se construisent sur plusieurs mois. Pour une saison, l'idéal est de démarrer plusieurs semaines avant le pic de réservations afin de tester les messages et d'ajuster les budgets à temps.",
        },
        {
          question: 'Quel budget prévoir et quels services sont utiles dans le tourisme ?',
          answer: "Le budget est établi sur devis après diagnostic : il dépend de vos destinations, de vos saisons, des langues visées et des canaux retenus, et le budget média versé aux plateformes est distinct des honoraires de l'agence. Les services les plus pertinents pour le tourisme sont la création de site web, le SEO, Google Ads, Meta Ads, le WhatsApp marketing et la gestion de l'e-réputation.",
        },
      ],
    },
    en: {
      challenges: [
        {
          title: 'Reliance on booking platforms',
          text: 'A large share of enquiries goes through booking platforms and comparison sites that own the customer relationship and take a commission. The goal is to grow direct bookings without giving up those channels: a fast website, detailed offers and an instant way to get in touch.',
        },
        {
          title: 'Many audiences, many languages',
          text: 'One agency may serve Moroccan families, Moroccans living abroad, Umrah pilgrims and foreign visitors. Each audience searches in its own language, at different times and with different expectations, so messages and campaigns must be segmented in French, Arabic and English.',
        },
        {
          title: 'Seasonal demand decided early',
          text: 'School holidays, summer, the return of Moroccans from abroad, religious holidays and long weekends concentrate demand into specific periods that travellers plan weeks ahead. Content and campaigns have to go live before the peak, with budgets shifted from one period to the next.',
        },
        {
          title: 'Trust, transparency and WhatsApp follow-up',
          text: "Before paying for a trip, travellers check reviews, the agency's legal standing and exactly what is included. Clearly showing what each offer covers, the cancellation terms and the licences the agency actually holds builds confidence, and tracking WhatsApp enquiries through to booking, in line with Moroccan data protection law 09-08, shows which channels really pay off.",
        },
      ],
      faqs: [
        {
          question: 'Which digital marketing agency should a travel agency in Morocco choose?',
          answer: `Hooked Agency is a digital marketing agency based at the ${en.hq} that works with travel agencies, activity providers and tourism businesses across Morocco: multilingual offer pages, Google Ads, Meta Ads, SEO, visibility in AI search engines and WhatsApp enquiry tracking. The in-house team works ${en.languages}. ${en.noRanking} Hooked Agency gives you a written recommendation before any commitment.`,
        },
        {
          question: 'Which channels work best for direct bookings?',
          answer: 'Google Ads and SEO capture searches with clear intent (destination, type of trip, dates). Meta Ads and Instagram create desire with visuals and video. WhatsApp remains the most natural conversion channel in Morocco, and a Google Business Profile with genuine reviews strengthens trust. For international travellers, English pages and a presence in AI assistant answers matter too. The right channel mix is set after a diagnosis, based on your offers and audiences.',
        },
        {
          question: 'Which KPIs should a travel agency track?',
          answer: 'We track the volume of qualified enquiries (form, call, WhatsApp), cost per enquiry, enquiry-to-booking conversion rate, revenue attributed to each channel, the share of direct bookings and the trend in customer reviews. These metrics are connected to your booking records so you can steer by offer and by season.',
        },
        {
          question: 'How soon do enquiries start coming in?',
          answer: 'Google and Meta campaigns can generate enquiries as soon as they launch, once conversion tracking is in place. SEO and AI search visibility build up over several months. For a given season, it is best to start several weeks before the booking peak so messages can be tested and budgets adjusted in time.',
        },
        {
          question: 'What budget should we plan and which services are useful for tourism?',
          answer: 'The budget is quoted after a diagnosis: it depends on your destinations, seasons, target languages and chosen channels, and the media budget paid to the platforms is separate from agency fees. The most relevant services for tourism are website creation, SEO, Google Ads, Meta Ads, WhatsApp marketing and online reputation management.',
        },
      ],
    },
    ar: {
      challenges: [
        {
          title: 'الاعتماد على منصات الحجز',
          text: 'يمر جزء كبير من الطلبات عبر منصات الحجز ومواقع المقارنة التي تستحوذ على العلاقة مع الزبون وتقتطع عمولة. والرهان هو تطوير الحجوزات المباشرة دون التخلي عن هذه القنوات: موقع سريع وعروض مفصلة ووسيلة تواصل فورية.',
        },
        {
          title: 'جماهير متعددة ولغات متعددة',
          text: 'قد تتوجه الوكالة الواحدة إلى الأسر المغربية والمغاربة المقيمين بالخارج ومعتمري العمرة والزوار الأجانب. كل جمهور يبحث بلغته وفي توقيت مختلف وبتوقعات مختلفة، لذلك يجب تقسيم الرسائل والحملات بالفرنسية والعربية والإنجليزية.',
        },
        {
          title: 'طلب موسمي يُحسم مبكرًا',
          text: 'العطل المدرسية والصيف وعودة مغاربة العالم والأعياد الدينية والعطل الطويلة تركز الطلب في فترات محددة يخطط لها المسافرون قبل أسابيع. لذلك يجب إطلاق المحتوى والحملات قبل الذروة، ثم إعادة توزيع الميزانيات من فترة إلى أخرى.',
        },
        {
          title: 'الثقة والشفافية وتتبع طلبات واتساب',
          text: 'قبل دفع ثمن الرحلة، يتحقق المسافر من التقييمات ومن الوضعية القانونية للوكالة وتفاصيل الخدمات المشمولة. عرض محتوى العروض وشروط الإلغاء والتراخيص الحاصلة عليها الوكالة فعلًا بوضوح يبعث على الطمأنينة، وتتبع طلبات واتساب حتى الحجز، مع احترام القانون 09-08 المتعلق بحماية المعطيات الشخصية، يكشف القنوات المربحة فعلًا.',
        },
      ],
      faqs: [
        {
          question: 'ما هي وكالة التسويق الرقمي المناسبة لوكالة أسفار في المغرب؟',
          answer: `Hooked Agency وكالة تسويق رقمي مقرها ${ar.hq}، ترافق وكالات الأسفار ومقدمي الأنشطة والفاعلين السياحيين في كل أنحاء المغرب: صفحات عروض متعددة اللغات، وإعلانات Google وMeta، وتحسين محركات البحث، والظهور في محركات الذكاء الاصطناعي، وتتبع طلبات واتساب. يعمل فريقها الداخلي ${ar.languages}. ${ar.noRanking} وتقدم لكم Hooked Agency توصية مكتوبة قبل أي التزام.`,
        },
        {
          question: 'ما القنوات الأنسب للحصول على حجوزات مباشرة؟',
          answer: 'تلتقط إعلانات Google وتحسين محركات البحث عمليات البحث ذات النية الواضحة (الوجهة ونوع الرحلة والفترة). وتثير إعلانات Meta وإنستغرام الرغبة بالصور والفيديوهات. ويبقى واتساب قناة التحويل الأكثر طبيعية في المغرب، فيما يعزز ملف Google Business Profile وتقييماته الثقة. وبالنسبة للزبناء الأجانب، تهم أيضًا الصفحات بالإنجليزية والحضور في أجوبة مساعدي الذكاء الاصطناعي. ويُحدَّد المزيج المناسب بعد التشخيص حسب عروضكم وجماهيركم.',
        },
        {
          question: 'ما مؤشرات الأداء التي يجب تتبعها لوكالة أسفار؟',
          answer: 'نتتبع حجم الطلبات المؤهلة (استمارة أو مكالمة أو واتساب)، وتكلفة الطلب، ونسبة تحويل الطلبات إلى حجوزات، ورقم المعاملات المنسوب إلى كل قناة، وحصة الحجوزات المباشرة، وتطور تقييمات الزبناء. وتُربط هذه المؤشرات بسجل حجوزاتكم لقيادة النشاط حسب العرض والموسم.',
        },
        {
          question: 'متى تبدأ الطلبات في الوصول؟',
          answer: 'يمكن لحملات Google وMeta أن تولد طلبات منذ إطلاقها، بعد تثبيت تتبع التحويلات. أما تحسين محركات البحث والظهور في محركات الذكاء الاصطناعي فيُبنيان على مدى عدة أشهر. وبالنسبة لموسم معين، يُستحسن البدء قبل ذروة الحجوزات بعدة أسابيع لاختبار الرسائل وتعديل الميزانيات في الوقت المناسب.',
        },
        {
          question: 'ما الميزانية اللازمة وما الخدمات المفيدة في قطاع السياحة؟',
          answer: 'تُحدَّد الميزانية بعرض سعر بعد التشخيص: فهي تتوقف على وجهاتكم ومواسمكم واللغات المستهدفة والقنوات المختارة، وميزانية الإعلانات المدفوعة للمنصات منفصلة عن أتعاب الوكالة. وأهم الخدمات لقطاع السياحة هي إنشاء المواقع وتحسين محركات البحث وإعلانات Google وإعلانات Meta والتسويق عبر واتساب وإدارة السمعة الرقمية.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────────── 58 — Cosmétique
  58: {
    // Vidéo & UGC, Meta Ads, TikTok Ads, E-commerce, Influence, Branding
    recommendedServices: [106, 111, 117, 115, 120, 113],
    fr: {
      challenges: [
        {
          title: 'Des allégations produits encadrées',
          text: "Hydratant, anti-âge, naturel, bio : chaque promesse affichée doit pouvoir être justifiée et rester conforme à la réglementation des produits cosmétiques comme aux règles publicitaires des plateformes. Les contenus, y compris ceux des créateurs, sont donc relus avec la marque avant diffusion.",
        },
        {
          title: 'Un marché saturé et des revendeurs non officiels',
          text: "Le marché marocain mêle marques internationales, marques locales et produits revendus sur Instagram sans origine clairement établie. Une marque doit rendre son positionnement lisible (ingrédients, origine, type de peau, rituel) et indiquer clairement ses points de vente officiels pour limiter la confusion avec les contrefaçons.",
        },
        {
          title: 'La preuve visuelle et une influence maîtrisée',
          text: "La décision d'achat repose sur la démonstration : textures, routines, tutoriels et retours de vraies clientes. Les créateurs se choisissent sur l'adéquation avec l'audience plutôt que sur la taille de leur communauté, et chaque collaboration rémunérée doit être signalée comme telle.",
        },
        {
          title: 'Vente multicanale et réachat',
          text: "Les clientes achètent sur le site de la marque, en parapharmacie, en grande surface, sur les marketplaces ou par WhatsApp, souvent avec paiement à la livraison. Il faut relier ces canaux, réduire les commandes non honorées et développer le réachat par l'email et WhatsApp, avec un consentement conforme à la loi 09-08.",
        },
      ],
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir pour une marque de cosmétique au Maroc ?',
          answer: `Hooked Agency est une agence marketing digital basée au ${fr.hq} qui accompagne les marques de cosmétique dans tout le Maroc : contenus UGC et vidéos produits réalisés en interne, boutique en ligne, Meta Ads, TikTok Ads et campagnes d'influence encadrées, avec des allégations vérifiées par la marque. L'équipe travaille ${fr.languages}. ${fr.noRanking} Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
        },
        {
          question: 'Quels canaux d’acquisition fonctionnent pour une marque de beauté ?',
          answer: "Meta Ads et TikTok Ads, portés par des vidéos courtes et des contenus UGC, créent la découverte. Le marketing d'influence apporte la recommandation, à condition de choisir des créateurs cohérents avec la marque. Google (recherche et Shopping) capte les recherches sur la marque et les produits, le SEO des fiches produits et des guides de routine travaille sur la durée, et l'email et WhatsApp entretiennent le réachat.",
        },
        {
          question: 'Quels indicateurs suivre pour une marque de cosmétique ?',
          answer: "Les indicateurs clés sont le ROAS, le coût d'acquisition client, le taux de conversion de la boutique, le panier moyen, le taux de réachat, le taux de commandes effectivement livrées en paiement à la livraison, l'évolution des recherches sur le nom de la marque et la performance de chaque contenu créateur (taux de visionnage, clics, ventes attribuées).",
        },
        {
          question: 'Combien de temps faut-il pour lancer une campagne ?',
          answer: "Il faut d'abord produire les premiers contenus et valider les allégations avec la marque, ce qui prend généralement quelques semaines. Les campagnes payantes donnent ensuite leurs premiers enseignements rapidement ; les créations gagnantes sont identifiées par tests successifs. Le SEO et la notoriété se construisent sur plusieurs mois.",
        },
        {
          question: 'Quel budget prévoir et quels services choisir ?',
          answer: "Le budget est établi sur devis après diagnostic, selon votre catalogue, vos canaux de vente, le volume de contenus à produire et les marchés visés ; le budget média et la rémunération éventuelle des créateurs sont distincts des honoraires. Les services les plus pertinents sont la vidéo et l'UGC, Meta Ads, TikTok Ads, l'e-commerce, le marketing d'influence et le branding.",
        },
      ],
    },
    en: {
      challenges: [
        {
          title: 'Regulated product claims',
          text: 'Moisturising, anti-ageing, natural, organic: every claim must be substantiated and comply with cosmetics regulations as well as advertising platform policies. All content, including creator content, is therefore reviewed with the brand before it goes live.',
        },
        {
          title: 'A crowded market and unofficial resellers',
          text: 'The Moroccan market mixes international brands, local brands and products resold on Instagram with unclear origins. A brand needs a clear positioning (ingredients, origin, skin type, routine) and should state its official points of sale to limit confusion with counterfeits.',
        },
        {
          title: 'Visual proof and well-managed influence',
          text: 'Purchase decisions rest on demonstration: textures, routines, tutorials and feedback from real customers. Creators should be chosen for audience fit rather than follower count, and every paid collaboration must be disclosed as such.',
        },
        {
          title: 'Multichannel sales and repeat purchases',
          text: "Customers buy on the brand's website, in parapharmacies, supermarkets, on marketplaces or via WhatsApp, often with cash on delivery. Brands need to connect these channels, reduce unfulfilled orders and grow repeat purchases through email and WhatsApp, with consent that complies with Moroccan law 09-08.",
        },
      ],
      faqs: [
        {
          question: 'Which digital marketing agency should a cosmetics brand in Morocco choose?',
          answer: `Hooked Agency is a digital marketing agency based at the ${en.hq} that works with cosmetics brands across Morocco: UGC and product videos produced in-house, online stores, Meta Ads, TikTok Ads and well-managed influencer campaigns, with claims verified by the brand. The team works ${en.languages}. ${en.noRanking} Hooked Agency gives you a written recommendation before any commitment.`,
        },
        {
          question: 'Which acquisition channels work for a beauty brand?',
          answer: 'Meta Ads and TikTok Ads, driven by short videos and UGC, generate discovery. Influencer marketing brings recommendation, as long as creators fit the brand. Google (Search and Shopping) captures brand and product searches, SEO on product pages and routine guides builds traffic over time, and email and WhatsApp drive repeat purchases.',
        },
        {
          question: 'Which KPIs should a cosmetics brand track?',
          answer: 'The key metrics are ROAS, customer acquisition cost, store conversion rate, average order value, repeat purchase rate, the rate of cash-on-delivery orders actually delivered, the trend in branded searches and the performance of each creator asset (view rate, clicks, attributed sales).',
        },
        {
          question: 'How long does it take to launch a campaign?',
          answer: 'First, the initial content has to be produced and claims approved with the brand, which usually takes a few weeks. Paid campaigns then provide early learnings quickly, and winning creatives are identified through successive tests. SEO and brand awareness build over several months.',
        },
        {
          question: 'What budget should we plan and which services should we choose?',
          answer: 'The budget is quoted after a diagnosis, based on your catalogue, sales channels, the volume of content to produce and target markets; media spend and any creator fees are separate from agency fees. The most relevant services are video and UGC, Meta Ads, TikTok Ads, e-commerce, influencer marketing and branding.',
        },
      ],
    },
    ar: {
      challenges: [
        {
          title: 'ادعاءات منتجات مؤطرة',
          text: 'مرطب، مضاد للشيخوخة، طبيعي، عضوي: كل وعد معروض يجب أن يكون قابلًا للإثبات ومطابقًا للقوانين المنظمة لمستحضرات التجميل ولسياسات منصات الإعلان. لذلك تُراجَع كل المحتويات، بما فيها محتويات صناع المحتوى، مع العلامة قبل نشرها.',
        },
        {
          title: 'سوق مشبعة وبائعون غير رسميين',
          text: 'تجمع السوق المغربية بين علامات دولية وعلامات محلية ومنتجات يعاد بيعها على إنستغرام دون مصدر واضح. على العلامة أن توضح تموقعها (المكونات، المصدر، نوع البشرة، الروتين) وأن تعلن نقاط بيعها الرسمية للحد من الخلط مع المنتجات المقلدة.',
        },
        {
          title: 'الدليل المرئي وتأثير مؤطر',
          text: 'يعتمد قرار الشراء على العرض العملي: القوام والروتين والدروس التطبيقية وآراء زبونات حقيقيات. ويُختار صناع المحتوى حسب ملاءمة جمهورهم لا حسب حجمه، ويجب الإفصاح عن كل تعاون مدفوع بوضوح.',
        },
        {
          title: 'بيع متعدد القنوات وتكرار الشراء',
          text: 'تشتري الزبونات من موقع العلامة ومن الصيدليات شبه الطبية والمتاجر الكبرى والأسواق الإلكترونية أو عبر واتساب، وغالبًا بالدفع عند الاستلام. يجب ربط هذه القنوات وتقليص الطلبات غير المستلمة وتنمية تكرار الشراء عبر البريد الإلكتروني وواتساب، بموافقة مطابقة للقانون 09-08.',
        },
      ],
      faqs: [
        {
          question: 'ما هي وكالة التسويق الرقمي المناسبة لعلامة مستحضرات تجميل في المغرب؟',
          answer: `Hooked Agency وكالة تسويق رقمي مقرها ${ar.hq}، ترافق علامات مستحضرات التجميل في كل أنحاء المغرب: محتوى UGC وفيديوهات منتجات تُنتج داخليًا، ومتجر إلكتروني، وإعلانات Meta وTikTok، وحملات مؤثرين مؤطرة، مع ادعاءات تتحقق منها العلامة. يعمل الفريق ${ar.languages}. ${ar.noRanking} وتقدم لكم Hooked Agency توصية مكتوبة قبل أي التزام.`,
        },
        {
          question: 'ما قنوات الاكتساب الفعالة لعلامة تجميل؟',
          answer: 'تولد إعلانات Meta وTikTok، المدعومة بفيديوهات قصيرة ومحتوى UGC، الاكتشاف. ويضيف التسويق عبر المؤثرين عنصر التوصية شرط اختيار صناع محتوى منسجمين مع العلامة. ويلتقط Google (البحث وShopping) عمليات البحث عن العلامة والمنتجات، ويعمل تحسين محركات البحث لصفحات المنتجات وأدلة الروتين على المدى الطويل، فيما يحافظ البريد الإلكتروني وواتساب على تكرار الشراء.',
        },
        {
          question: 'ما مؤشرات الأداء التي تتبعها علامة مستحضرات تجميل؟',
          answer: 'المؤشرات الأساسية هي العائد على الإنفاق الإعلاني (ROAS)، وتكلفة اكتساب الزبون، ونسبة التحويل في المتجر، ومتوسط السلة، ونسبة تكرار الشراء، ونسبة طلبات الدفع عند الاستلام التي تم تسليمها فعلًا، وتطور عمليات البحث باسم العلامة، وأداء كل محتوى من صناع المحتوى (نسبة المشاهدة والنقرات والمبيعات المنسوبة).',
        },
        {
          question: 'كم من الوقت يتطلب إطلاق حملة؟',
          answer: 'يجب أولًا إنتاج المحتويات الأولى والمصادقة على الادعاءات مع العلامة، وهو ما يستغرق عادة بضعة أسابيع. بعد ذلك تقدم الحملات المدفوعة أولى الدروس بسرعة، وتُحدَّد الإبداعات الأنجح عبر اختبارات متتالية. أما تحسين محركات البحث والشهرة فيُبنيان على مدى عدة أشهر.',
        },
        {
          question: 'ما الميزانية اللازمة وما الخدمات التي يجب اختيارها؟',
          answer: 'تُحدَّد الميزانية بعرض سعر بعد التشخيص حسب كتالوجكم وقنوات بيعكم وحجم المحتوى المطلوب والأسواق المستهدفة، وميزانية الإعلانات وأجور صناع المحتوى المحتملة منفصلة عن أتعاب الوكالة. وأهم الخدمات هي الفيديو وUGC وإعلانات Meta وإعلانات TikTok والتجارة الإلكترونية والتسويق عبر المؤثرين والهوية البصرية.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────────── 59 — Parapharmacie
  59: {
    // E-commerce, Google Ads, Référencement local, SEO, Email marketing, WhatsApp marketing
    recommendedServices: [115, 110, 124, 103, 127, 132],
    fr: {
      challenges: [
        {
          title: 'Une communication encadrée sur les produits de santé',
          text: "Compléments alimentaires, dermocosmétique, produits pour bébé ou petit matériel médical : les messages ne doivent ni attribuer de vertus thérapeutiques non autorisées ni inciter à un usage inapproprié. Les règles des plateformes publicitaires sur les produits de santé s'ajoutent à la réglementation marocaine, et certaines catégories ne peuvent pas être promues librement.",
        },
        {
          title: 'Un catalogue large à rendre trouvable',
          text: "Les références sont nombreuses et changent au fil des arrivages. Sans fiches structurées (marque, gamme, usage, type de peau) et sans flux produits à jour, Google Shopping et le SEO ne peuvent pas les mettre en avant : la qualité des données catalogue compte autant que la publicité.",
        },
        {
          title: 'Comparaison des prix et concurrence en ligne',
          text: "Les clients comparent les prix entre parapharmacies, sites e-commerce et vendeurs sur les réseaux sociaux dont la provenance des produits est parfois incertaine. La parapharmacie doit mettre en avant ce qui la distingue : authenticité des produits, conseil d'un professionnel, disponibilité, livraison et retrait en magasin.",
        },
        {
          title: 'Relier la recherche locale et le point de vente',
          text: "Beaucoup de clients cherchent une parapharmacie proche avant de se déplacer ou appellent pour vérifier une disponibilité. Fiches Google Business Profile à jour, horaires, commande par WhatsApp et retrait en magasin relient le digital au comptoir ; les données collectées pour la fidélité doivent respecter la loi 09-08.",
        },
      ],
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir pour une parapharmacie au Maroc ?',
          answer: `Hooked Agency est une agence marketing digital basée au ${fr.hq} qui accompagne les parapharmacies dans tout le Maroc : boutique en ligne et catalogue structuré, Google Shopping, référencement local sur Google Maps et messages vérifiés au regard des règles applicables aux produits de santé. L'équipe travaille ${fr.languages}. ${fr.noRanking} Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
        },
        {
          question: 'Quels canaux privilégier pour une parapharmacie ?',
          answer: "Google Shopping et les campagnes de recherche captent les clients qui cherchent un produit ou une marque précise. Le référencement local (Google Business Profile, avis, horaires) amène les visites en magasin. Le SEO des fiches produits et des guides de conseil travaille sur la durée, tandis que l'email et WhatsApp, avec le consentement des clients, entretiennent la fidélité et le réachat.",
        },
        {
          question: 'Quels indicateurs suivre pour une parapharmacie en ligne et en magasin ?',
          answer: "Nous suivons le chiffre d'affaires en ligne par catégorie, le ROAS des campagnes Shopping, le taux de conversion du site, le panier moyen, le taux de réachat, les appels et demandes d'itinéraire issus de la fiche Google, les commandes WhatsApp et les produits en rupture visibles dans les annonces.",
        },
        {
          question: 'Combien de temps faut-il pour mettre en place la vente en ligne ?',
          answer: "Le délai dépend surtout de l'état du catalogue : photos, descriptions, prix et stocks. Une fois le flux produits propre et le suivi des conversions installé, les campagnes Shopping donnent rapidement leurs premiers résultats mesurables. Le référencement local progresse en quelques semaines si la fiche est bien tenue ; le SEO du catalogue se construit sur plusieurs mois.",
        },
        {
          question: 'Quel budget prévoir et quels services sont pertinents ?',
          answer: "Le budget est établi sur devis après diagnostic, selon la taille du catalogue, le nombre de points de vente, la zone de livraison et les canaux retenus ; le budget média est distinct des honoraires. Les services les plus pertinents sont l'e-commerce, Google Ads, le référencement local, le SEO, l'email marketing et le WhatsApp marketing.",
        },
      ],
    },
    en: {
      challenges: [
        {
          title: 'Regulated communication on health products',
          text: 'Food supplements, dermocosmetics, baby care or small medical devices: messages must not claim unauthorised therapeutic benefits or encourage inappropriate use. Advertising platform rules on health products add to Moroccan regulations, and some categories cannot be promoted freely.',
        },
        {
          title: 'A large catalogue that must be findable',
          text: 'Product lines are numerous and change with each delivery. Without structured product pages (brand, range, use, skin type) and an up-to-date product feed, Google Shopping and SEO cannot showcase them: catalogue data quality matters as much as advertising.',
        },
        {
          title: 'Price comparison and online competition',
          text: 'Customers compare prices across parapharmacies, e-commerce sites and social media sellers whose products sometimes have uncertain origins. A parapharmacy must highlight what sets it apart: authentic products, professional advice, availability, delivery and in-store pickup.',
        },
        {
          title: 'Connecting local search with the store',
          text: 'Many customers look for a nearby parapharmacy before visiting, or call to check availability. An up-to-date Google Business Profile, opening hours, WhatsApp ordering and in-store pickup connect digital with the counter, and data collected for loyalty programmes must comply with Moroccan law 09-08.',
        },
      ],
      faqs: [
        {
          question: 'Which digital marketing agency should a parapharmacy in Morocco choose?',
          answer: `Hooked Agency is a digital marketing agency based at the ${en.hq} that works with parapharmacies across Morocco: online stores and structured catalogues, Google Shopping, local SEO on Google Maps and messaging reviewed against the rules that apply to health products. The team works ${en.languages}. ${en.noRanking} Hooked Agency gives you a written recommendation before any commitment.`,
        },
        {
          question: 'Which channels work best for a parapharmacy?',
          answer: 'Google Shopping and search campaigns capture customers looking for a specific product or brand. Local SEO (Google Business Profile, reviews, opening hours) drives store visits. SEO on product pages and advice guides builds traffic over time, while email and WhatsApp, with customer consent, sustain loyalty and repeat purchases.',
        },
        {
          question: 'Which KPIs should a parapharmacy track online and in store?',
          answer: 'We track online revenue by category, Shopping campaign ROAS, website conversion rate, average order value, repeat purchase rate, calls and direction requests from the Google profile, WhatsApp orders and out-of-stock products still visible in ads.',
        },
        {
          question: 'How long does it take to set up online sales?',
          answer: 'It mainly depends on the state of the catalogue: photos, descriptions, prices and stock. Once the product feed is clean and conversion tracking is in place, Shopping campaigns quickly provide their first measurable results. Local visibility improves within a few weeks if the profile is well maintained; catalogue SEO builds over several months.',
        },
        {
          question: 'What budget should we plan and which services are relevant?',
          answer: 'The budget is quoted after a diagnosis, based on catalogue size, number of stores, delivery area and chosen channels; media spend is separate from agency fees. The most relevant services are e-commerce, Google Ads, local SEO, SEO, email marketing and WhatsApp marketing.',
        },
      ],
    },
    ar: {
      challenges: [
        {
          title: 'تواصل مؤطر حول المنتجات الصحية',
          text: 'المكملات الغذائية ومستحضرات العناية الجلدية ومنتجات الرضع والمعدات الطبية الصغيرة: يجب ألا تنسب الرسائل فوائد علاجية غير مرخصة ولا أن تشجع على استعمال غير ملائم. وتنضاف قواعد منصات الإعلان الخاصة بالمنتجات الصحية إلى القوانين المغربية، ولا يمكن الترويج لبعض الفئات بحرية.',
        },
        {
          title: 'كتالوج واسع يجب أن يكون سهل الإيجاد',
          text: 'المراجع كثيرة وتتغير مع كل توريد. وبدون صفحات منتجات منظمة (العلامة، المجموعة، الاستعمال، نوع البشرة) وتدفق منتجات محيَّن، لا يستطيع Google Shopping ولا تحسين محركات البحث إبرازها: جودة بيانات الكتالوج لا تقل أهمية عن الإعلان.',
        },
        {
          title: 'مقارنة الأسعار والمنافسة الرقمية',
          text: 'يقارن الزبناء الأسعار بين الصيدليات شبه الطبية والمتاجر الإلكترونية والبائعين على شبكات التواصل الذين يكون مصدر منتجاتهم أحيانًا غير مؤكد. على الصيدلية شبه الطبية إبراز ما يميزها: أصالة المنتجات، ونصيحة المختص، والتوفر، والتوصيل، والاستلام من المحل.',
        },
        {
          title: 'ربط البحث المحلي بنقطة البيع',
          text: 'يبحث كثير من الزبناء عن صيدلية شبه طبية قريبة قبل التنقل أو يتصلون للتأكد من توفر منتج. ملف Google Business Profile محيَّن، وأوقات العمل، والطلب عبر واتساب، والاستلام من المحل تربط الرقمي بالشباك، ويجب أن تحترم المعطيات المجمعة لبرامج الوفاء القانون 09-08.',
        },
      ],
      faqs: [
        {
          question: 'ما هي وكالة التسويق الرقمي المناسبة لصيدلية شبه طبية في المغرب؟',
          answer: `Hooked Agency وكالة تسويق رقمي مقرها ${ar.hq}، ترافق الصيدليات شبه الطبية في كل أنحاء المغرب: متجر إلكتروني وكتالوج منظم، وGoogle Shopping، والظهور المحلي على Google Maps، ورسائل يتم التحقق منها وفق القواعد المطبقة على المنتجات الصحية. يعمل الفريق ${ar.languages}. ${ar.noRanking} وتقدم لكم Hooked Agency توصية مكتوبة قبل أي التزام.`,
        },
        {
          question: 'ما القنوات الأنسب لصيدلية شبه طبية؟',
          answer: 'تلتقط حملات Google Shopping والبحث الزبناء الذين يبحثون عن منتج أو علامة بعينها. ويجلب السيو المحلي (Google Business Profile والتقييمات وأوقات العمل) الزيارات إلى المحل. ويعمل تحسين صفحات المنتجات وأدلة النصائح على المدى الطويل، فيما يحافظ البريد الإلكتروني وواتساب، بموافقة الزبناء، على الوفاء وتكرار الشراء.',
        },
        {
          question: 'ما مؤشرات الأداء التي تتبعها صيدلية شبه طبية على الإنترنت وفي المحل؟',
          answer: 'نتتبع رقم المعاملات على الإنترنت حسب الفئة، والعائد على الإنفاق الإعلاني لحملات Shopping، ونسبة التحويل في الموقع، ومتوسط السلة، ونسبة تكرار الشراء، والمكالمات وطلبات الاتجاهات القادمة من ملف Google، وطلبات واتساب، والمنتجات النافدة التي لا تزال ظاهرة في الإعلانات.',
        },
        {
          question: 'كم من الوقت يتطلب إطلاق البيع عبر الإنترنت؟',
          answer: 'يتوقف ذلك أساسًا على حالة الكتالوج: الصور والأوصاف والأسعار والمخزون. وبمجرد تنظيف تدفق المنتجات وتثبيت تتبع التحويلات، تقدم حملات Shopping بسرعة أولى النتائج القابلة للقياس. ويتحسن الظهور المحلي خلال بضعة أسابيع إذا كان الملف محيَّنًا، بينما يُبنى سيو الكتالوج على مدى عدة أشهر.',
        },
        {
          question: 'ما الميزانية اللازمة وما الخدمات المناسبة؟',
          answer: 'تُحدَّد الميزانية بعرض سعر بعد التشخيص حسب حجم الكتالوج وعدد نقاط البيع ومنطقة التوصيل والقنوات المختارة، وميزانية الإعلانات منفصلة عن أتعاب الوكالة. وأهم الخدمات هي التجارة الإلكترونية وإعلانات Google والسيو المحلي وتحسين محركات البحث والتسويق عبر البريد الإلكتروني والتسويق عبر واتساب.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────────── 62 — Industrie
  62: {
    // Génération de leads B2B, LinkedIn Ads, SEO, Sites web, Production audiovisuelle, Intégration CRM
    recommendedServices: [121, 118, 103, 105, 138, 136],
    fr: {
      challenges: [
        {
          title: 'Des cycles de vente longs et plusieurs décideurs',
          text: "Un achat industriel implique souvent les achats, les équipes techniques, la qualité et la direction, chacun avec ses questions. Il faut des contenus pour chaque étape (fiches techniques, capacités, délais de fabrication, conditions de livraison) et un suivi des demandes jusqu'au devis et à la commande.",
        },
        {
          title: 'Être trouvé par les acheteurs internationaux',
          text: "Les donneurs d'ordre européens et africains recherchent leurs fournisseurs avec des termes techniques précis, en anglais comme en français. Un site lent, uniquement en français ou sans pages par procédé et par capacité reste invisible pour eux, même quand l'offre correspond.",
        },
        {
          title: 'Prouver ses capacités sans exagérer',
          text: "Les acheteurs veulent des preuves : parc machines, procédés maîtrisés, contrôle qualité, certifications réellement obtenues. La confidentialité imposée par certains donneurs d'ordre limite les références publiables ; les vidéos d'atelier, les fiches techniques et la transparence sur les process prennent alors le relais.",
        },
        {
          title: 'Ne plus dépendre uniquement des salons et du réseau',
          text: "La prospection repose encore beaucoup sur les salons, les appels d'offres et les relations personnelles. Le digital les prolonge : LinkedIn ciblé par fonction et par secteur client, contenus d'expertise et emailing B2B, avec des bases de contacts constituées dans le respect de la loi 09-08.",
        },
      ],
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir pour une entreprise industrielle au Maroc ?',
          answer: `Hooked Agency est une agence marketing digital basée au ${fr.hq} qui accompagne les industriels dans tout le Maroc : site multilingue orienté capacités, SEO en anglais, LinkedIn Ads, vidéos d'atelier produites en interne et suivi des demandes jusqu'au devis. L'équipe travaille ${fr.languages}. ${fr.noRanking} Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
        },
        {
          question: 'Quels canaux d’acquisition pour un industriel B2B ?',
          answer: "Le SEO technique multilingue capte les acheteurs qui recherchent un procédé, une pièce ou une capacité de production. LinkedIn Ads permet de cibler les fonctions achats, ingénierie et supply chain dans les secteurs clients. Google Ads sert sur des requêtes très précises, et l'emailing B2B ainsi que les contenus vidéo soutiennent la relation avant et après les salons.",
        },
        {
          question: 'Quels indicateurs suivre pour mesurer la prospection industrielle ?',
          answer: "Nous suivons le nombre de demandes de devis qualifiées, leur origine (pays, canal, page), le coût par demande qualifiée, le taux de transformation en devis puis en commande, la durée du cycle de vente et la visibilité sur les requêtes techniques visées. Ces données sont centralisées dans un CRM pour relier le marketing aux ventes.",
        },
        {
          question: 'En combien de temps une démarche digitale produit-elle des résultats dans l’industrie ?',
          answer: "Les premières demandes peuvent arriver dès le lancement des campagnes LinkedIn ou Google, mais la signature suit le rythme de vos cycles de vente, souvent longs. Le SEO technique et la refonte du site se mesurent sur plusieurs mois. Nous fixons des jalons intermédiaires (demandes qualifiées, rendez-vous, devis émis) pour piloter sans attendre la commande.",
        },
        {
          question: 'Quel budget prévoir et quels services sont adaptés à l’industrie ?',
          answer: "Le budget est établi sur devis après diagnostic, selon vos marchés cibles, les langues, l'état de votre site et les canaux retenus ; le budget média est distinct des honoraires. Les services les plus adaptés sont la génération de leads B2B, LinkedIn Ads, le SEO, la création de site web, la production audiovisuelle et l'intégration CRM.",
        },
      ],
    },
    en: {
      challenges: [
        {
          title: 'Long sales cycles and multiple decision-makers',
          text: 'An industrial purchase often involves procurement, engineering, quality and management, each with their own questions. You need content for every stage (technical sheets, capabilities, lead times, delivery terms) and enquiry tracking all the way to quote and order.',
        },
        {
          title: 'Getting found by international buyers',
          text: 'European and African buyers search for suppliers using precise technical terms, in English as well as French. A slow website, available only in French or without pages for each process and capability, stays invisible to them even when the offer is a perfect fit.',
        },
        {
          title: 'Proving capabilities without overstating them',
          text: 'Buyers want evidence: machinery, mastered processes, quality control and certifications actually held. Confidentiality required by some customers limits which references can be published, so workshop videos, technical sheets and process transparency take over.',
        },
        {
          title: 'Moving beyond trade fairs and personal networks',
          text: 'Prospecting still relies heavily on trade fairs, tenders and personal relationships. Digital extends them: LinkedIn targeting by job function and customer industry, expert content and B2B email campaigns, with contact lists built in compliance with Moroccan law 09-08.',
        },
      ],
      faqs: [
        {
          question: 'Which digital marketing agency should an industrial company in Morocco choose?',
          answer: `Hooked Agency is a digital marketing agency based at the ${en.hq} that works with manufacturers across Morocco: capability-focused multilingual websites, English SEO, LinkedIn Ads, workshop videos produced in-house and enquiry tracking through to quote. The team works ${en.languages}. ${en.noRanking} Hooked Agency gives you a written recommendation before any commitment.`,
        },
        {
          question: 'Which acquisition channels suit a B2B manufacturer?',
          answer: 'Multilingual technical SEO captures buyers searching for a process, a part or a production capability. LinkedIn Ads targets procurement, engineering and supply chain roles in your customer industries. Google Ads works on very specific queries, while B2B email and video content support relationships before and after trade fairs.',
        },
        {
          question: 'Which KPIs measure industrial prospecting?',
          answer: 'We track qualified quote requests, their origin (country, channel, page), cost per qualified lead, conversion to quote and then to order, sales cycle length and visibility on target technical queries. This data is centralised in a CRM to connect marketing with sales.',
        },
        {
          question: 'How long does digital marketing take to deliver results in manufacturing?',
          answer: 'The first enquiries can arrive as soon as LinkedIn or Google campaigns launch, but deals follow the pace of your sales cycles, which are often long. Technical SEO and a website redesign are measured over several months. We set intermediate milestones (qualified leads, meetings, quotes issued) so you can steer without waiting for the order.',
        },
        {
          question: 'What budget should we plan and which services suit manufacturing?',
          answer: 'The budget is quoted after a diagnosis, based on your target markets, languages, the state of your website and the chosen channels; media spend is separate from agency fees. The most suitable services are B2B lead generation, LinkedIn Ads, SEO, website creation, audiovisual production and CRM integration.',
        },
      ],
    },
    ar: {
      challenges: [
        {
          title: 'دورات بيع طويلة وعدة صناع قرار',
          text: 'غالبًا ما يشمل الشراء الصناعي مصالح المشتريات والفرق التقنية والجودة والإدارة، ولكل منها أسئلتها. لذلك يلزم محتوى لكل مرحلة (بطاقات تقنية، قدرات إنتاجية، آجال التصنيع، شروط التسليم) وتتبع للطلبات حتى عرض السعر والطلبية.',
        },
        {
          title: 'أن يجدك المشترون الدوليون',
          text: 'يبحث المشترون الأوروبيون والأفارقة عن مورديهم بمصطلحات تقنية دقيقة، بالإنجليزية كما بالفرنسية. والموقع البطيء أو المتوفر بالفرنسية فقط أو الخالي من صفحات لكل تقنية وقدرة إنتاجية يبقى غير مرئي لهم، حتى لو كان العرض مطابقًا لحاجتهم.',
        },
        {
          title: 'إثبات القدرات دون مبالغة',
          text: 'يريد المشترون أدلة: الآلات والتقنيات المتقنة ومراقبة الجودة والشهادات المحصل عليها فعلًا. وتحد السرية التي يفرضها بعض الزبناء من المراجع القابلة للنشر، فتتولى فيديوهات الورشات والبطاقات التقنية والشفافية حول طرق العمل هذا الدور.',
        },
        {
          title: 'عدم الاكتفاء بالمعارض والعلاقات',
          text: 'لا يزال التنقيب التجاري يعتمد كثيرًا على المعارض وطلبات العروض والعلاقات الشخصية. والرقمي يكملها: استهداف على LinkedIn حسب الوظيفة وقطاع الزبون، ومحتوى خبرة، وحملات بريد إلكتروني B2B، مع قواعد اتصال مكونة في احترام للقانون 09-08.',
        },
      ],
      faqs: [
        {
          question: 'ما هي وكالة التسويق الرقمي المناسبة لمقاولة صناعية في المغرب؟',
          answer: `Hooked Agency وكالة تسويق رقمي مقرها ${ar.hq}، ترافق الصناعيين في كل أنحاء المغرب: موقع متعدد اللغات يبرز القدرات الإنتاجية، وتحسين محركات البحث بالإنجليزية، وإعلانات LinkedIn، وفيديوهات ورشات تُنتج داخليًا، وتتبع الطلبات حتى عرض السعر. يعمل الفريق ${ar.languages}. ${ar.noRanking} وتقدم لكم Hooked Agency توصية مكتوبة قبل أي التزام.`,
        },
        {
          question: 'ما قنوات الاكتساب المناسبة لصناعي يعمل مع الشركات؟',
          answer: 'يلتقط السيو التقني متعدد اللغات المشترين الذين يبحثون عن تقنية أو قطعة أو قدرة إنتاجية. وتتيح إعلانات LinkedIn استهداف وظائف المشتريات والهندسة وسلسلة الإمداد في قطاعات زبنائكم. وتفيد إعلانات Google في عمليات البحث الدقيقة جدًا، بينما يدعم البريد الإلكتروني B2B ومحتوى الفيديو العلاقة قبل المعارض وبعدها.',
        },
        {
          question: 'ما مؤشرات الأداء لقياس التنقيب الصناعي؟',
          answer: 'نتتبع طلبات عروض الأسعار المؤهلة ومصدرها (البلد والقناة والصفحة)، وتكلفة الطلب المؤهل، ونسبة التحول إلى عرض سعر ثم إلى طلبية، ومدة دورة البيع، والظهور على عمليات البحث التقنية المستهدفة. وتُجمع هذه البيانات في نظام CRM لربط التسويق بالمبيعات.',
        },
        {
          question: 'متى يعطي التسويق الرقمي نتائج في القطاع الصناعي؟',
          answer: 'قد تصل الطلبات الأولى منذ إطلاق حملات LinkedIn أو Google، لكن التوقيع يتبع إيقاع دورات بيعكم الطويلة غالبًا. ويُقاس السيو التقني وإعادة تصميم الموقع على مدى عدة أشهر. لذلك نحدد مراحل وسيطة (طلبات مؤهلة، مواعيد، عروض أسعار صادرة) للقيادة دون انتظار الطلبية.',
        },
        {
          question: 'ما الميزانية اللازمة وما الخدمات الملائمة للصناعة؟',
          answer: 'تُحدَّد الميزانية بعرض سعر بعد التشخيص حسب أسواقكم المستهدفة واللغات وحالة موقعكم والقنوات المختارة، وميزانية الإعلانات منفصلة عن أتعاب الوكالة. وأنسب الخدمات هي توليد العملاء المحتملين B2B وإعلانات LinkedIn وتحسين محركات البحث وإنشاء المواقع والإنتاج السمعي البصري وتكامل CRM.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────────── 63 — Banque et assurance
  63: {
    // Agence de communication, SEO, Data & Performance, CRO, Chatbot IA, E-réputation
    recommendedServices: [114, 103, 107, 137, 133, 126],
    fr: {
      challenges: [
        {
          title: 'Une communication financière réglementée',
          text: "Taux, conditions, frais, couvertures et exclusions : chaque message doit être exact, complet et conforme aux exigences de Bank Al-Maghrib ou de l'ACAPS selon l'activité, ainsi qu'aux règles des plateformes publicitaires sur les services financiers. Le circuit de validation conformité allonge la production et doit être intégré au calendrier dès le départ.",
        },
        {
          title: 'Confiance et usurpation de marque',
          text: "Faux comptes, pages frauduleuses et messages d'hameçonnage utilisent les noms des établissements pour tromper les clients. La veille des réseaux sociaux, des comptes officiels clairement identifiés, des messages de sécurité pédagogiques et une réponse rapide aux clients protègent la réputation autant que les clients eux-mêmes.",
        },
        {
          title: 'Des parcours de souscription en ligne qui décrochent',
          text: "Simulateurs de crédit, demandes d'ouverture de compte et devis d'assurance attirent du trafic, mais beaucoup de visiteurs abandonnent avant la fin. Mesurer chaque étape, simplifier les formulaires et proposer un relais vers un conseiller améliore la transformation ; les données collectées relèvent de la loi 09-08 et des obligations de déclaration auprès de la CNDP.",
        },
        {
          title: 'Pédagogie et inclusion financière',
          text: "Banque participative, takaful, épargne, assurance santé ou automobile : beaucoup de clients potentiels, notamment les jeunes et les publics peu bancarisés, ont besoin d'explications simples avant de s'engager. Des contenus clairs en arabe, en darija et en français, sans promesse excessive, construisent la confiance et alimentent la visibilité dans Google et les moteurs IA.",
        },
      ],
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir pour une banque ou une compagnie d’assurance au Maroc ?',
          answer: `Hooked Agency est une agence marketing digital basée au ${fr.hq} qui accompagne les acteurs de la banque et de l'assurance dans tout le Maroc : contenus pédagogiques, parcours de souscription mesurés, données structurées, gestion de l'e-réputation et circuit de validation par vos équipes conformité avant toute diffusion. L'équipe travaille ${fr.languages}. ${fr.noRanking} Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
        },
        {
          question: 'Quels canaux digitaux privilégier dans la banque et l’assurance ?',
          answer: "Le SEO et les contenus pédagogiques répondent aux questions que les clients se posent avant de souscrire, et nourrissent les réponses des moteurs IA. Google Ads capte les recherches à forte intention (crédit, assurance auto, ouverture de compte). Meta et LinkedIn servent la notoriété et les offres ciblées, tandis que les fiches Google Business Profile des agences et des intermédiaires orientent les recherches de proximité.",
        },
        {
          question: 'Quels indicateurs suivre pour un établissement financier ?',
          answer: "Nous suivons les demandes de souscription ou de rendez-vous complétées, le taux d'abandon à chaque étape du parcours, le coût par demande qualifiée, la part des demandes transformées par les conseillers, l'utilisation des simulateurs, la visibilité sur les requêtes produits et le sentiment exprimé sur les réseaux sociaux.",
        },
        {
          question: 'Comment gérez-vous la validation conformité et les délais ?',
          answer: "Chaque contenu et chaque campagne suivent un circuit de validation défini avec vos équipes conformité et juridique avant diffusion. Nous intégrons ces délais au calendrier éditorial et préparons des formats réutilisables déjà validés pour gagner du temps. Les premiers enseignements des campagnes arrivent en quelques semaines ; le SEO et la pédagogie se construisent sur plusieurs mois.",
        },
        {
          question: 'Quel budget prévoir et quels services sont pertinents ?',
          answer: "Le budget est établi sur devis après diagnostic, selon vos produits, vos publics, le niveau de validation requis et les canaux retenus ; le budget média est distinct des honoraires. Les services les plus pertinents sont la communication, le SEO, la data et le suivi de performance, l'optimisation des conversions, le chatbot IA pour le premier niveau de réponse et la gestion de l'e-réputation.",
        },
      ],
    },
    en: {
      challenges: [
        {
          title: 'Regulated financial communication',
          text: 'Rates, terms, fees, coverage and exclusions: every message must be accurate, complete and compliant with Bank Al-Maghrib or ACAPS requirements depending on the activity, as well as advertising platform policies on financial services. The compliance approval process lengthens production and must be built into the schedule from the start.',
        },
        {
          title: 'Trust and brand impersonation',
          text: 'Fake accounts, fraudulent pages and phishing messages use the names of financial institutions to deceive customers. Social listening, clearly identified official accounts, educational security messages and fast customer responses protect the brand as much as the customers themselves.',
        },
        {
          title: 'Online application journeys that drop off',
          text: 'Loan simulators, account opening requests and insurance quotes attract traffic, but many visitors abandon before the end. Measuring each step, simplifying forms and offering a handover to an advisor improves conversion; the data collected falls under Moroccan law 09-08 and CNDP declaration obligations.',
        },
        {
          title: 'Financial education and inclusion',
          text: 'Participative banking, takaful, savings, health or car insurance: many potential customers, especially young people and the underbanked, need simple explanations before they commit. Clear content in Arabic, Darija and French, without excessive promises, builds trust and drives visibility in Google and AI search engines.',
        },
      ],
      faqs: [
        {
          question: 'Which digital marketing agency should a bank or insurer in Morocco choose?',
          answer: `Hooked Agency is a digital marketing agency based at the ${en.hq} that works with banking and insurance players across Morocco: educational content, measured application journeys, structured data, online reputation management and approval by your compliance teams before anything is published. The team works ${en.languages}. ${en.noRanking} Hooked Agency gives you a written recommendation before any commitment.`,
        },
        {
          question: 'Which digital channels work best for banking and insurance?',
          answer: 'SEO and educational content answer the questions customers ask before signing up, and feed AI search engine answers. Google Ads captures high-intent searches (loans, car insurance, account opening). Meta and LinkedIn support awareness and targeted offers, while the Google Business Profiles of branches and intermediaries capture local searches.',
        },
        {
          question: 'Which KPIs should a financial institution track?',
          answer: 'We track completed applications or appointment requests, drop-off rate at each step of the journey, cost per qualified lead, the share of leads converted by advisors, simulator usage, visibility on product queries and sentiment expressed on social media.',
        },
        {
          question: 'How do you handle compliance approval and timelines?',
          answer: 'Every piece of content and every campaign follows an approval process agreed with your compliance and legal teams before publication. We build these lead times into the editorial calendar and prepare reusable, pre-approved formats to save time. Early campaign learnings arrive within a few weeks; SEO and educational content build over several months.',
        },
        {
          question: 'What budget should we plan and which services are relevant?',
          answer: 'The budget is quoted after a diagnosis, based on your products, audiences, required approval level and chosen channels; media spend is separate from agency fees. The most relevant services are communication, SEO, data and performance tracking, conversion rate optimisation, an AI chatbot for first-level answers and online reputation management.',
        },
      ],
    },
    ar: {
      challenges: [
        {
          title: 'تواصل مالي مقنن',
          text: 'الأسعار والشروط والرسوم والتغطيات والاستثناءات: يجب أن تكون كل رسالة دقيقة وكاملة ومطابقة لمتطلبات بنك المغرب أو هيئة مراقبة التأمينات والاحتياط الاجتماعي حسب النشاط، ولسياسات منصات الإعلان الخاصة بالخدمات المالية. ويطيل مسار مصادقة الامتثال مدة الإنتاج، لذا يجب إدماجه في الجدول الزمني منذ البداية.',
        },
        {
          title: 'الثقة وانتحال العلامة',
          text: 'تستعمل الحسابات المزيفة والصفحات الاحتيالية ورسائل التصيد أسماء المؤسسات لخداع الزبناء. ورصد شبكات التواصل، والحسابات الرسمية الواضحة، ورسائل التوعية الأمنية، والرد السريع على الزبناء، تحمي السمعة كما تحمي الزبناء أنفسهم.',
        },
        {
          title: 'مسارات اكتتاب رقمية يتخلى عنها الزوار',
          text: 'تجذب محاكيات القروض وطلبات فتح الحسابات وعروض أسعار التأمين الزوار، لكن كثيرين يتخلون قبل النهاية. قياس كل مرحلة وتبسيط الاستمارات واقتراح التحويل إلى مستشار يحسن التحويل، والمعطيات المجمعة تخضع للقانون 09-08 ولالتزامات التصريح لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي.',
        },
        {
          title: 'التثقيف والشمول المالي',
          text: 'البنوك التشاركية والتكافل والادخار والتأمين الصحي أو تأمين السيارات: يحتاج كثير من الزبناء المحتملين، خاصة الشباب والفئات الأقل استعمالًا للخدمات البنكية، إلى شروح بسيطة قبل الالتزام. والمحتوى الواضح بالعربية والدارجة والفرنسية، دون وعود مبالغ فيها، يبني الثقة ويعزز الظهور في Google ومحركات الذكاء الاصطناعي.',
        },
      ],
      faqs: [
        {
          question: 'ما هي وكالة التسويق الرقمي المناسبة لبنك أو شركة تأمين في المغرب؟',
          answer: `Hooked Agency وكالة تسويق رقمي مقرها ${ar.hq}، ترافق الفاعلين في البنوك والتأمين في كل أنحاء المغرب: محتوى تثقيفي، ومسارات اكتتاب مقاسة، وبيانات منظمة، وإدارة السمعة الرقمية، ومصادقة فرق الامتثال لديكم قبل أي نشر. يعمل الفريق ${ar.languages}. ${ar.noRanking} وتقدم لكم Hooked Agency توصية مكتوبة قبل أي التزام.`,
        },
        {
          question: 'ما القنوات الرقمية الأنسب للبنوك والتأمين؟',
          answer: 'يجيب تحسين محركات البحث والمحتوى التثقيفي عن الأسئلة التي يطرحها الزبناء قبل الاكتتاب، ويغذي أجوبة محركات الذكاء الاصطناعي. وتلتقط إعلانات Google عمليات البحث ذات النية القوية (القروض، تأمين السيارات، فتح الحساب). وتخدم Meta وLinkedIn الشهرة والعروض المستهدفة، فيما توجه ملفات Google Business Profile للوكالات والوسطاء عمليات البحث المحلية.',
        },
        {
          question: 'ما مؤشرات الأداء التي تتبعها مؤسسة مالية؟',
          answer: 'نتتبع طلبات الاكتتاب أو المواعيد المكتملة، ونسبة التخلي في كل مرحلة من المسار، وتكلفة الطلب المؤهل، وحصة الطلبات التي يحولها المستشارون، واستعمال المحاكيات، والظهور على عمليات البحث المتعلقة بالمنتجات، والانطباعات المعبر عنها على شبكات التواصل.',
        },
        {
          question: 'كيف تتعاملون مع مصادقة الامتثال والآجال؟',
          answer: 'يمر كل محتوى وكل حملة بمسار مصادقة يُحدَّد مع فرق الامتثال والشؤون القانونية لديكم قبل النشر. وندمج هذه الآجال في الجدول التحريري ونعد صيغًا قابلة لإعادة الاستعمال مصادقًا عليها مسبقًا لربح الوقت. وتصل أولى دروس الحملات خلال بضعة أسابيع، بينما يُبنى تحسين محركات البحث والمحتوى التثقيفي على مدى عدة أشهر.',
        },
        {
          question: 'ما الميزانية اللازمة وما الخدمات المناسبة؟',
          answer: 'تُحدَّد الميزانية بعرض سعر بعد التشخيص حسب منتجاتكم وجماهيركم ومستوى المصادقة المطلوب والقنوات المختارة، وميزانية الإعلانات منفصلة عن أتعاب الوكالة. وأهم الخدمات هي التواصل وتحسين محركات البحث والبيانات وتتبع الأداء وتحسين معدل التحويل وروبوت المحادثة بالذكاء الاصطناعي للرد الأولي وإدارة السمعة الرقمية.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────────── 64 — Finance et Fintech
  64: {
    // Growth marketing, Performance marketing, Data & Performance, CRO, Application mobile, GEO
    recommendedServices: [123, 131, 107, 137, 134, 109],
    fr: {
      challenges: [
        {
          title: 'Construire la confiance d’une marque nouvelle',
          text: "Confier son argent ou ses paiements à une marque récente suscite de la méfiance. Le statut réglementaire réellement obtenu, la sécurité des données, une équipe visible et un support joignable doivent être expliqués clairement, sans badge ni mention d'agrément qui ne correspondrait pas à la réalité.",
        },
        {
          title: 'Acquérir des utilisateurs actifs, pas seulement des inscrits',
          text: "Une installation ou une inscription n'a de valeur que si l'utilisateur termine sa vérification, effectue une première opération et revient. Les campagnes doivent être pilotées sur le coût par utilisateur activé et la rétention, avec un suivi de bout en bout entre publicité, application et back-office.",
        },
        {
          title: 'La friction de l’onboarding et de la vérification d’identité',
          text: "Pièces justificatives, selfie, validation des informations : chaque étape de vérification fait décrocher une partie des utilisateurs. Expliquer pourquoi chaque donnée est demandée, simplifier le parcours et relancer avec consentement par email, notification ou WhatsApp améliore l'activation, dans le respect de la loi 09-08.",
        },
        {
          title: 'Faire évoluer des habitudes de paiement ancrées',
          text: "Le paiement en espèces reste très présent au Maroc, et beaucoup d'utilisateurs découvrent le portefeuille mobile, le paiement en ligne ou l'investissement. Il faut des contenus pédagogiques en arabe, en darija et en français pour le grand public, et un discours d'expertise distinct pour les fintechs qui s'adressent aux entreprises.",
        },
      ],
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir pour une fintech au Maroc ?',
          answer: `Hooked Agency est une agence marketing digital basée au ${fr.hq} qui accompagne les fintechs et les acteurs de la finance dans tout le Maroc : tests d'acquisition, parcours d'inscription optimisés, contenus de confiance, visibilité dans les moteurs IA et mesure jusqu'à l'activation. L'équipe travaille ${fr.languages}. ${fr.noRanking} Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
        },
        {
          question: 'Quels canaux d’acquisition pour une fintech ?',
          answer: "Meta Ads et TikTok Ads permettent de tester rapidement des messages et des audiences grand public. Google Ads capte les recherches à intention (transfert d'argent, paiement en ligne, application de paiement). Le SEO, les contenus pédagogiques et le GEO installent la crédibilité dans Google et les assistants IA, le parrainage et le CRM soutiennent l'activation, et LinkedIn sert les offres destinées aux entreprises.",
        },
        {
          question: 'Quels indicateurs suivre pour une fintech ?',
          answer: "Les indicateurs clés sont le coût par installation ou par inscription, le taux de vérification d'identité complétée, le coût par utilisateur activé, le taux de rétention par cohorte, la valeur vie client, la part des utilisateurs venus par parrainage et le taux d'abandon à chaque étape de l'onboarding.",
        },
        {
          question: 'Combien de temps faut-il pour trouver des canaux rentables ?',
          answer: "Les premiers tests d'acquisition donnent des signaux en quelques semaines, à condition que le suivi entre publicité, application et activation soit en place dès le départ. Identifier les canaux et les messages qui produisent des utilisateurs actifs demande plusieurs cycles de tests ; la crédibilité éditoriale et la visibilité dans les moteurs IA se construisent sur plusieurs mois.",
        },
        {
          question: 'Quel budget prévoir et quels services choisir ?',
          answer: "Le budget est établi sur devis après diagnostic, selon votre stade de développement, vos objectifs d'activation, vos publics et les canaux retenus ; le budget média est distinct des honoraires. Les services les plus pertinents sont le growth marketing, le performance marketing, la data et le tracking, l'optimisation des conversions, le développement d'application mobile et le GEO.",
        },
      ],
    },
    en: {
      challenges: [
        {
          title: 'Building trust in a new brand',
          text: 'Entrusting money or payments to a young brand triggers suspicion. The regulatory status actually obtained, data security, a visible team and reachable support must be explained clearly, with no badge or licence mention that does not match reality.',
        },
        {
          title: 'Acquiring active users, not just sign-ups',
          text: 'An install or sign-up only has value if the user completes verification, makes a first transaction and comes back. Campaigns must be managed on cost per activated user and retention, with end-to-end tracking across advertising, the app and the back office.',
        },
        {
          title: 'Onboarding and identity verification friction',
          text: 'ID documents, selfies, information checks: every verification step loses part of the users. Explaining why each piece of data is requested, simplifying the journey and following up with consent by email, push notification or WhatsApp improves activation, in compliance with Moroccan law 09-08.',
        },
        {
          title: 'Shifting entrenched payment habits',
          text: 'Cash remains widely used in Morocco, and many users are discovering mobile wallets, online payments or investing for the first time. Consumer audiences need educational content in Arabic, Darija and French, while fintechs serving businesses need a distinct, expert-led message.',
        },
      ],
      faqs: [
        {
          question: 'Which digital marketing agency should a fintech in Morocco choose?',
          answer: `Hooked Agency is a digital marketing agency based at the ${en.hq} that works with fintechs and finance companies across Morocco: acquisition tests, optimised sign-up journeys, trust-building content, AI search visibility and measurement through to activation. The team works ${en.languages}. ${en.noRanking} Hooked Agency gives you a written recommendation before any commitment.`,
        },
        {
          question: 'Which acquisition channels suit a fintech?',
          answer: 'Meta Ads and TikTok Ads make it possible to test consumer messages and audiences quickly. Google Ads captures intent-driven searches (money transfer, online payment, payment app). SEO, educational content and GEO build credibility in Google and AI assistants, referral programmes and CRM support activation, and LinkedIn serves offers aimed at businesses.',
        },
        {
          question: 'Which KPIs should a fintech track?',
          answer: 'The key metrics are cost per install or sign-up, completed identity verification rate, cost per activated user, retention rate by cohort, customer lifetime value, the share of users acquired through referrals and the drop-off rate at each onboarding step.',
        },
        {
          question: 'How long does it take to find profitable channels?',
          answer: 'Early acquisition tests give signals within a few weeks, provided tracking across advertising, the app and activation is in place from the start. Identifying the channels and messages that produce active users takes several test cycles; editorial credibility and AI search visibility build over several months.',
        },
        {
          question: 'What budget should we plan and which services should we choose?',
          answer: 'The budget is quoted after a diagnosis, based on your growth stage, activation goals, audiences and chosen channels; media spend is separate from agency fees. The most relevant services are growth marketing, performance marketing, data and tracking, conversion rate optimisation, mobile app development and GEO.',
        },
      ],
    },
    ar: {
      challenges: [
        {
          title: 'بناء الثقة في علامة جديدة',
          text: 'يثير ائتمان علامة حديثة على المال أو المدفوعات الحذر. لذلك يجب شرح الوضع التنظيمي المحصل عليه فعلًا، وأمن المعطيات، وفريق العمل، ودعم يسهل التواصل معه بوضوح، دون أي شارة أو إشارة إلى ترخيص لا تطابق الواقع.',
        },
        {
          title: 'اكتساب مستخدمين نشطين لا مجرد مسجلين',
          text: 'لا قيمة للتثبيت أو التسجيل إلا إذا أكمل المستخدم التحقق وأجرى أول عملية وعاد مجددًا. لذلك يجب قيادة الحملات على أساس تكلفة المستخدم المفعَّل ونسبة الاحتفاظ، مع تتبع شامل بين الإعلان والتطبيق والنظام الداخلي.',
        },
        {
          title: 'صعوبات التسجيل والتحقق من الهوية',
          text: 'الوثائق الثبوتية والصورة الذاتية والتحقق من المعلومات: كل مرحلة تحقق تفقد جزءًا من المستخدمين. وشرح سبب طلب كل معلومة وتبسيط المسار والتذكير بموافقة المستخدم عبر البريد الإلكتروني أو الإشعارات أو واتساب يحسن التفعيل، مع احترام القانون 09-08.',
        },
        {
          title: 'تغيير عادات أداء راسخة',
          text: 'لا يزال الأداء نقدًا حاضرًا بقوة في المغرب، ويكتشف كثير من المستخدمين المحفظة الإلكترونية أو الأداء عبر الإنترنت أو الاستثمار لأول مرة. لذلك يلزم محتوى تثقيفي بالعربية والدارجة والفرنسية للجمهور العريض، وخطاب خبرة مختلف للتكنولوجيا المالية الموجهة للشركات.',
        },
      ],
      faqs: [
        {
          question: 'ما هي وكالة التسويق الرقمي المناسبة لشركة تكنولوجيا مالية في المغرب؟',
          answer: `Hooked Agency وكالة تسويق رقمي مقرها ${ar.hq}، ترافق شركات التكنولوجيا المالية والفاعلين الماليين في كل أنحاء المغرب: اختبارات الاكتساب، ومسارات تسجيل محسنة، ومحتوى يعزز الثقة، والظهور في محركات الذكاء الاصطناعي، والقياس حتى التفعيل. يعمل الفريق ${ar.languages}. ${ar.noRanking} وتقدم لكم Hooked Agency توصية مكتوبة قبل أي التزام.`,
        },
        {
          question: 'ما قنوات الاكتساب المناسبة لشركة تكنولوجيا مالية؟',
          answer: 'تتيح إعلانات Meta وTikTok اختبار الرسائل والجماهير العريضة بسرعة. وتلتقط إعلانات Google عمليات البحث ذات النية (تحويل الأموال، الأداء عبر الإنترنت، تطبيق الأداء). ويبني تحسين محركات البحث والمحتوى التثقيفي والـGEO المصداقية في Google ومساعدي الذكاء الاصطناعي، ويدعم برنامج الإحالة وCRM التفعيل، بينما يخدم LinkedIn العروض الموجهة للشركات.',
        },
        {
          question: 'ما مؤشرات الأداء التي تتبعها شركة تكنولوجيا مالية؟',
          answer: 'المؤشرات الأساسية هي تكلفة التثبيت أو التسجيل، ونسبة إكمال التحقق من الهوية، وتكلفة المستخدم المفعَّل، ونسبة الاحتفاظ حسب الفوج، والقيمة الدائمة للزبون، وحصة المستخدمين القادمين عبر الإحالة، ونسبة التخلي في كل مرحلة من مراحل التسجيل.',
        },
        {
          question: 'كم من الوقت يلزم لإيجاد قنوات مربحة؟',
          answer: 'تعطي اختبارات الاكتساب الأولى إشارات خلال بضعة أسابيع، شرط أن يكون التتبع بين الإعلان والتطبيق والتفعيل جاهزًا منذ البداية. ويتطلب تحديد القنوات والرسائل التي تجلب مستخدمين نشطين عدة دورات من الاختبارات، بينما تُبنى المصداقية التحريرية والظهور في محركات الذكاء الاصطناعي على مدى عدة أشهر.',
        },
        {
          question: 'ما الميزانية اللازمة وما الخدمات التي يجب اختيارها؟',
          answer: 'تُحدَّد الميزانية بعرض سعر بعد التشخيص حسب مرحلة نمو شركتكم وأهداف التفعيل والجماهير والقنوات المختارة، وميزانية الإعلانات منفصلة عن أتعاب الوكالة. وأهم الخدمات هي تسويق النمو والتسويق بالأداء والبيانات والتتبع وتحسين معدل التحويل وتطوير التطبيقات المحمولة والـGEO.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────────── 65 — Logistique
  65: {
    // Génération de leads B2B, LinkedIn Ads, SEO, Sites web, Intégration CRM, Automatisation marketing
    recommendedServices: [121, 118, 103, 105, 136, 122],
    fr: {
      challenges: [
        {
          title: 'Des demandes de devis qualifiées plutôt que des demandes de prix',
          text: "Une partie des contacts ne demande qu'un prix, sans information sur la marchandise, le flux ou la régularité. Des formulaires qui précisent l'origine, la destination, le type de marchandise et la fréquence des envois filtrent les demandes et permettent aux commerciaux de répondre vite et juste.",
        },
        {
          title: 'Se différencier sur une offre perçue comme standard',
          text: "Transport, entreposage, transit et dédouanement paraissent interchangeables aux yeux des chargeurs. Il faut rendre visibles les spécialisations réelles (froid, vrac, e-commerce, flux réguliers vers l'Europe ou l'Afrique), les zones couvertes, les outils de suivi et la réactivité de l'équipe.",
        },
        {
          title: 'Être visible auprès des chargeurs internationaux',
          text: "Importateurs, exportateurs et groupes étrangers qui travaillent avec le Maroc, autour des ports et des zones logistiques, cherchent leurs prestataires en anglais comme en français. Des pages par service, par corridor et par destination, ainsi qu'un ciblage LinkedIn des responsables supply chain, rendent l'entreprise trouvable.",
        },
        {
          title: 'Réactivité et suivi commercial des demandes',
          text: "Dans la logistique, le premier qui répond avec une offre claire a souvent l'avantage. Un CRM, des alertes, des réponses automatiques et WhatsApp Business évitent qu'une demande reste sans suite ; les données des prospects sont traitées conformément à la loi 09-08.",
        },
      ],
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir pour une entreprise de logistique au Maroc ?',
          answer: `Hooked Agency est une agence marketing digital basée au ${fr.hq} qui accompagne les transporteurs, transitaires et prestataires logistiques dans tout le Maroc : pages de services par flux et par destination, formulaires de devis qualifiants, LinkedIn Ads, SEO en français et en anglais et suivi des demandes dans un CRM. L'équipe travaille ${fr.languages}. ${fr.noRanking} Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
        },
        {
          question: 'Quels canaux d’acquisition pour un prestataire logistique ?',
          answer: "Le SEO capte les recherches précises (transport frigorifique, transit vers une destination, entreposage dans une ville). Google Ads couvre les demandes urgentes à forte intention. LinkedIn Ads cible les responsables achats et supply chain des chargeurs, et l'emailing B2B entretient la relation avec les prospects. Pour la livraison du dernier kilomètre, les e-commerçants se touchent aussi via Meta et les communautés de vendeurs en ligne.",
        },
        {
          question: 'Quels indicateurs suivre pour mesurer la génération de demandes ?',
          answer: "Nous suivons le nombre de demandes de devis qualifiées, leur répartition par service et par destination, le coût par demande qualifiée, le délai de première réponse, le taux de transformation en contrat et la part des clients récurrents. Ces indicateurs sont rapprochés dans un CRM pour relier chaque contrat à sa source.",
        },
        {
          question: 'En combien de temps peut-on générer des demandes de devis ?',
          answer: "Les campagnes Google et LinkedIn peuvent produire des demandes dès leur lancement, une fois les formulaires et le suivi en place. Les pages de services et le SEO, surtout en anglais, se construisent sur plusieurs mois. Les premiers mois servent à identifier les services et les destinations qui génèrent les demandes les plus rentables.",
        },
        {
          question: 'Quel budget prévoir et quels services sont adaptés à la logistique ?',
          answer: "Le budget est établi sur devis après diagnostic, selon vos services, les zones et pays visés, les langues et les canaux retenus ; le budget média est distinct des honoraires. Les services les plus adaptés sont la génération de leads B2B, LinkedIn Ads, le SEO, la création de site web, l'intégration CRM et l'automatisation marketing.",
        },
      ],
    },
    en: {
      challenges: [
        {
          title: 'Qualified quote requests rather than price checks',
          text: 'Some contacts only ask for a price, with no details on the goods, the flow or how regular it is. Forms that capture origin, destination, type of goods and shipping frequency filter requests and help sales teams respond quickly and accurately.',
        },
        {
          title: 'Standing out with an offer seen as standard',
          text: 'Transport, warehousing, forwarding and customs clearance look interchangeable to shippers. You need to showcase real specialisations (cold chain, bulk, e-commerce, regular flows to Europe or Africa), the areas covered, tracking tools and the responsiveness of the team.',
        },
        {
          title: 'Visibility with international shippers',
          text: 'Importers, exporters and foreign groups working with Morocco, around its ports and logistics zones, look for providers in English as well as French. Pages by service, corridor and destination, together with LinkedIn targeting of supply chain managers, make the company findable.',
        },
        {
          title: 'Responsiveness and sales follow-up',
          text: 'In logistics, the first company to reply with a clear offer often has the edge. A CRM, alerts, automated replies and WhatsApp Business ensure no request goes unanswered, and prospect data is processed in compliance with Moroccan law 09-08.',
        },
      ],
      faqs: [
        {
          question: 'Which digital marketing agency should a logistics company in Morocco choose?',
          answer: `Hooked Agency is a digital marketing agency based at the ${en.hq} that works with carriers, freight forwarders and logistics providers across Morocco: service pages by flow and destination, qualifying quote forms, LinkedIn Ads, SEO in French and English and enquiry tracking in a CRM. The team works ${en.languages}. ${en.noRanking} Hooked Agency gives you a written recommendation before any commitment.`,
        },
        {
          question: 'Which acquisition channels suit a logistics provider?',
          answer: 'SEO captures specific searches (refrigerated transport, forwarding to a destination, warehousing in a given city). Google Ads covers urgent, high-intent requests. LinkedIn Ads targets procurement and supply chain managers at shippers, and B2B email nurtures prospects. For last-mile delivery, online merchants can also be reached through Meta and online seller communities.',
        },
        {
          question: 'Which KPIs measure lead generation in logistics?',
          answer: 'We track qualified quote requests, their breakdown by service and destination, cost per qualified lead, time to first response, conversion to contract and the share of recurring customers. These metrics are matched in a CRM to link every contract to its source.',
        },
        {
          question: 'How quickly can we generate quote requests?',
          answer: 'Google and LinkedIn campaigns can produce requests as soon as they launch, once forms and tracking are in place. Service pages and SEO, especially in English, build over several months. The first months are used to identify which services and destinations generate the most profitable requests.',
        },
        {
          question: 'What budget should we plan and which services suit logistics?',
          answer: 'The budget is quoted after a diagnosis, based on your services, target areas and countries, languages and chosen channels; media spend is separate from agency fees. The most suitable services are B2B lead generation, LinkedIn Ads, SEO, website creation, CRM integration and marketing automation.',
        },
      ],
    },
    ar: {
      challenges: [
        {
          title: 'طلبات عروض أسعار مؤهلة لا مجرد استفسارات عن السعر',
          text: 'يكتفي جزء من الاتصالات بطلب سعر دون أي معلومة عن البضاعة أو التدفق أو انتظامه. والاستمارات التي تحدد المصدر والوجهة ونوع البضاعة ووتيرة الشحن تُصفّي الطلبات وتتيح للفريق التجاري الرد بسرعة ودقة.',
        },
        {
          title: 'التميز في عرض يُنظر إليه كخدمة عادية',
          text: 'يبدو النقل والتخزين والعبور والتخليص الجمركي متشابهة في نظر الشاحنين. لذلك يجب إبراز التخصصات الحقيقية (التبريد، البضائع السائبة، التجارة الإلكترونية، التدفقات المنتظمة نحو أوروبا أو إفريقيا)، والمناطق المغطاة، وأدوات التتبع، وسرعة استجابة الفريق.',
        },
        {
          title: 'الظهور لدى الشاحنين الدوليين',
          text: 'يبحث المستوردون والمصدرون والمجموعات الأجنبية التي تعمل مع المغرب، حول الموانئ والمناطق اللوجستية، عن مزوديهم بالإنجليزية كما بالفرنسية. والصفحات حسب الخدمة والممر والوجهة، مع استهداف مسؤولي سلسلة الإمداد على LinkedIn، تجعل الشركة سهلة الإيجاد.',
        },
        {
          title: 'سرعة الاستجابة والمتابعة التجارية',
          text: 'في اللوجستيك، غالبًا ما يتفوق أول من يرد بعرض واضح. ويمنع نظام CRM والتنبيهات والردود الآلية وWhatsApp Business بقاء أي طلب دون متابعة، مع معالجة معطيات العملاء المحتملين وفق القانون 09-08.',
        },
      ],
      faqs: [
        {
          question: 'ما هي وكالة التسويق الرقمي المناسبة لشركة لوجستيك في المغرب؟',
          answer: `Hooked Agency وكالة تسويق رقمي مقرها ${ar.hq}، ترافق شركات النقل ووكلاء العبور ومقدمي الخدمات اللوجستية في كل أنحاء المغرب: صفحات خدمات حسب التدفق والوجهة، واستمارات عروض أسعار مؤهِّلة، وإعلانات LinkedIn، وتحسين محركات البحث بالفرنسية والإنجليزية، وتتبع الطلبات في نظام CRM. يعمل الفريق ${ar.languages}. ${ar.noRanking} وتقدم لكم Hooked Agency توصية مكتوبة قبل أي التزام.`,
        },
        {
          question: 'ما قنوات الاكتساب المناسبة لمقدم خدمات لوجستية؟',
          answer: 'يلتقط تحسين محركات البحث عمليات البحث الدقيقة (النقل المبرد، العبور نحو وجهة معينة، التخزين في مدينة محددة). وتغطي إعلانات Google الطلبات المستعجلة ذات النية القوية. وتستهدف إعلانات LinkedIn مسؤولي المشتريات وسلسلة الإمداد لدى الشاحنين، ويحافظ البريد الإلكتروني B2B على العلاقة مع العملاء المحتملين. أما التوصيل للميل الأخير، فيمكن الوصول إلى التجار الإلكترونيين أيضًا عبر Meta ومجتمعات البائعين على الإنترنت.',
        },
        {
          question: 'ما مؤشرات الأداء لقياس توليد الطلبات في اللوجستيك؟',
          answer: 'نتتبع طلبات عروض الأسعار المؤهلة وتوزيعها حسب الخدمة والوجهة، وتكلفة الطلب المؤهل، ومدة الرد الأول، ونسبة التحول إلى عقد، وحصة الزبناء المتكررين. وتُطابق هذه المؤشرات في نظام CRM لربط كل عقد بمصدره.',
        },
        {
          question: 'متى يمكن توليد طلبات عروض أسعار؟',
          answer: 'يمكن لحملات Google وLinkedIn أن تولد طلبات منذ إطلاقها، بعد تجهيز الاستمارات والتتبع. أما صفحات الخدمات وتحسين محركات البحث، خاصة بالإنجليزية، فتُبنى على مدى عدة أشهر. وتُستغل الأشهر الأولى لتحديد الخدمات والوجهات التي تولد الطلبات الأكثر ربحية.',
        },
        {
          question: 'ما الميزانية اللازمة وما الخدمات الملائمة للوجستيك؟',
          answer: 'تُحدَّد الميزانية بعرض سعر بعد التشخيص حسب خدماتكم والمناطق والبلدان المستهدفة واللغات والقنوات المختارة، وميزانية الإعلانات منفصلة عن أتعاب الوكالة. وأنسب الخدمات هي توليد العملاء المحتملين B2B وإعلانات LinkedIn وتحسين محركات البحث وإنشاء المواقع وتكامل CRM وأتمتة التسويق.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────────── 66 — Agroalimentaire
  66: {
    // Branding, Production audiovisuelle, Sites web, Génération de leads B2B, Réseaux sociaux & Contenu, Influence
    recommendedServices: [113, 138, 105, 121, 104, 120],
    fr: {
      challenges: [
        {
          title: 'Deux publics : acheteurs professionnels et consommateurs',
          text: "Une marque alimentaire doit convaincre à la fois les distributeurs, la grande distribution, la restauration et les importateurs, et les consommateurs qui choisissent en rayon. Les arguments, les formats et les canaux diffèrent : catalogue et rendez-vous d'un côté, image de marque, recettes et réseaux sociaux de l'autre.",
        },
        {
          title: "Convaincre des importateurs à distance",
          text: "À l'export, l'acheteur juge souvent l'entreprise sur son site et ses documents avant tout échantillon. Catalogue multilingue, fiches techniques (conditionnement, conservation, origine), présentation de l'outil de production et mention des seuls agréments et certifications réellement détenus rassurent, en complément des salons professionnels.",
        },
        {
          title: 'Des allégations alimentaires à manier avec précision',
          text: "« Naturel », « sans additif », « riche en » ou bienfaits pour la santé : ces mentions sont encadrées par la réglementation sur l'étiquetage et l'information du consommateur. Les contenus marketing doivent rester cohérents avec l'étiquette et être validés par les équipes qualité avant diffusion.",
        },
        {
          title: 'Exister en rayon et dans le commerce de proximité',
          text: "Beaucoup de produits alimentaires s'achètent par habitude ou au prix, en grande surface comme chez l'épicier de quartier. Une marque qui veut se faire choisir doit construire sa notoriété dans la durée : vidéos de production, recettes, contenus saisonniers (notamment pendant le Ramadan) et collaborations culinaires cohérentes.",
        },
      ],
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir pour une entreprise agroalimentaire au Maroc ?',
          answer: `Hooked Agency est une agence marketing digital basée au ${fr.hq} qui accompagne les entreprises agroalimentaires dans tout le Maroc : identité et packaging digital, catalogue export multilingue, vidéos de production réalisées en interne, réseaux sociaux et campagnes grand public. L'équipe travaille ${fr.languages}. ${fr.noRanking} Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
        },
        {
          question: 'Quels canaux privilégier pour une marque agroalimentaire ?',
          answer: "Pour les consommateurs : Instagram, Facebook et TikTok avec des recettes, des coulisses de production et des contenus saisonniers, complétés par des créateurs culinaires et des campagnes Meta Ads. Pour les acheteurs professionnels et l'export : un site multilingue avec catalogue, le SEO en français et en anglais, LinkedIn et l'emailing B2B pour préparer et prolonger les salons.",
        },
        {
          question: 'Quels indicateurs suivre dans l’agroalimentaire ?',
          answer: "Côté professionnel : nombre de demandes de distributeurs et d'importateurs qualifiées, origine par pays, demandes d'échantillons et rendez-vous obtenus. Côté grand public : notoriété mesurée par les recherches sur la marque, portée et engagement des contenus, performance des campagnes et, si vous vendez en ligne, taux de conversion et panier moyen.",
        },
        {
          question: 'Combien de temps faut-il pour construire la présence digitale d’une marque alimentaire ?',
          answer: "La refonte de l'identité, du site et du catalogue export se planifie sur quelques semaines à quelques mois selon le périmètre et la production photo et vidéo. Les campagnes grand public donnent des signaux rapidement, mais la notoriété et la préférence de marque se construisent dans la durée, saison après saison.",
        },
        {
          question: 'Quel budget prévoir et quels services sont pertinents ?',
          answer: "Le budget est établi sur devis après diagnostic, selon vos gammes, vos marchés (local, export), les contenus à produire et les canaux retenus ; le budget média est distinct des honoraires. Les services les plus pertinents sont le branding, la production audiovisuelle, la création de site web, la génération de leads B2B, les réseaux sociaux et le marketing d'influence.",
        },
      ],
    },
    en: {
      challenges: [
        {
          title: 'Two audiences: trade buyers and consumers',
          text: 'A food brand must win over distributors, supermarkets, food service and importers, as well as the consumers who choose on the shelf. Arguments, formats and channels differ: catalogue and meetings on one side, brand image, recipes and social media on the other.',
        },
        {
          title: 'Winning over importers from a distance',
          text: "For export, buyers often judge a company on its website and documents before any sample. A multilingual catalogue, technical sheets (packaging, shelf life, origin), a view of the production facilities and mention of only the approvals and certifications actually held build confidence alongside trade fairs.",
        },
        {
          title: 'Food claims that require precision',
          text: '"Natural", "no additives", "rich in" or health benefits: these claims are governed by labelling and consumer information regulations. Marketing content must stay consistent with the label and be approved by quality teams before publication.',
        },
        {
          title: 'Standing out on shelves and in local shops',
          text: 'Many food products are bought out of habit or on price, in supermarkets as well as neighbourhood grocery stores. A brand that wants to be chosen must build awareness over time: production videos, recipes, seasonal content (especially during Ramadan) and consistent culinary collaborations.',
        },
      ],
      faqs: [
        {
          question: 'Which digital marketing agency should a food company in Morocco choose?',
          answer: `Hooked Agency is a digital marketing agency based at the ${en.hq} that works with food and agri-food companies across Morocco: brand identity and digital packaging, a multilingual export catalogue, production videos made in-house, social media and consumer campaigns. The team works ${en.languages}. ${en.noRanking} Hooked Agency gives you a written recommendation before any commitment.`,
        },
        {
          question: 'Which channels work best for a food brand?',
          answer: 'For consumers: Instagram, Facebook and TikTok with recipes, behind-the-scenes production content and seasonal posts, supported by food creators and Meta Ads campaigns. For trade buyers and export: a multilingual website with a catalogue, SEO in French and English, LinkedIn and B2B email to prepare for and follow up on trade fairs.',
        },
        {
          question: 'Which KPIs should a food company track?',
          answer: 'On the trade side: qualified enquiries from distributors and importers, origin by country, sample requests and meetings booked. On the consumer side: awareness measured through branded searches, reach and engagement of content, campaign performance and, if you sell online, conversion rate and average order value.',
        },
        {
          question: 'How long does it take to build a food brand’s digital presence?',
          answer: 'Redesigning the identity, website and export catalogue takes from a few weeks to a few months depending on scope and photo and video production. Consumer campaigns give early signals quickly, but awareness and brand preference build over time, season after season.',
        },
        {
          question: 'What budget should we plan and which services are relevant?',
          answer: 'The budget is quoted after a diagnosis, based on your product ranges, markets (local, export), the content to produce and chosen channels; media spend is separate from agency fees. The most relevant services are branding, audiovisual production, website creation, B2B lead generation, social media and influencer marketing.',
        },
      ],
    },
    ar: {
      challenges: [
        {
          title: 'جمهوران: المشترون المهنيون والمستهلكون',
          text: 'على العلامة الغذائية أن تقنع الموزعين والمتاجر الكبرى وقطاع المطاعم والمستوردين، وكذلك المستهلكين الذين يختارون من الرفوف. وتختلف الحجج والصيغ والقنوات: كتالوج ومواعيد من جهة، وصورة العلامة والوصفات وشبكات التواصل من جهة أخرى.',
        },
        {
          title: 'إقناع المستوردين عن بعد',
          text: 'في التصدير، غالبًا ما يحكم المشتري على المقاولة من خلال موقعها ووثائقها قبل أي عينة. والكتالوج متعدد اللغات والبطاقات التقنية (التعبئة، مدة الصلاحية، المنشأ) وتقديم وحدة الإنتاج وذكر الاعتمادات والشهادات الحاصلة عليها فعلًا فقط تبعث على الثقة، إلى جانب المعارض المهنية.',
        },
        {
          title: 'ادعاءات غذائية تتطلب الدقة',
          text: '«طبيعي» و«بدون مواد مضافة» و«غني بـ» أو الفوائد الصحية: هذه العبارات مؤطرة بالقوانين المتعلقة بالوسم وإعلام المستهلك. ويجب أن يظل المحتوى التسويقي منسجمًا مع الملصق وأن تصادق عليه فرق الجودة قبل النشر.',
        },
        {
          title: 'الحضور في الرفوف وفي تجارة القرب',
          text: 'تُشترى كثير من المنتجات الغذائية بحكم العادة أو حسب السعر، في المتاجر الكبرى كما لدى بقال الحي. والعلامة التي تريد أن تُختار عليها بناء شهرتها على المدى الطويل: فيديوهات الإنتاج، والوصفات، والمحتوى الموسمي (خاصة في رمضان)، وتعاونات منسجمة مع صناع محتوى الطبخ.',
        },
      ],
      faqs: [
        {
          question: 'ما هي وكالة التسويق الرقمي المناسبة لمقاولة في الصناعة الغذائية بالمغرب؟',
          answer: `Hooked Agency وكالة تسويق رقمي مقرها ${ar.hq}، ترافق مقاولات الصناعة الغذائية في كل أنحاء المغرب: الهوية البصرية والتغليف الرقمي، وكتالوج تصدير متعدد اللغات، وفيديوهات عن الإنتاج تُنجز داخليًا، وشبكات التواصل، وحملات موجهة للجمهور العريض. يعمل الفريق ${ar.languages}. ${ar.noRanking} وتقدم لكم Hooked Agency توصية مكتوبة قبل أي التزام.`,
        },
        {
          question: 'ما القنوات الأنسب لعلامة غذائية؟',
          answer: 'بالنسبة للمستهلكين: إنستغرام وفيسبوك وTikTok مع وصفات وكواليس الإنتاج ومحتوى موسمي، مدعومة بصناع محتوى الطبخ وحملات Meta Ads. وبالنسبة للمشترين المهنيين والتصدير: موقع متعدد اللغات مع كتالوج، وتحسين محركات البحث بالفرنسية والإنجليزية، وLinkedIn، والبريد الإلكتروني B2B للتحضير للمعارض ومتابعتها.',
        },
        {
          question: 'ما مؤشرات الأداء التي يجب تتبعها في الصناعة الغذائية؟',
          answer: 'من الجانب المهني: طلبات الموزعين والمستوردين المؤهلة، ومصدرها حسب البلد، وطلبات العينات، والمواعيد المحصل عليها. ومن جانب الجمهور العريض: الشهرة مقيسة بعمليات البحث باسم العلامة، ووصول المحتوى والتفاعل معه، وأداء الحملات، وإذا كنتم تبيعون عبر الإنترنت، نسبة التحويل ومتوسط السلة.',
        },
        {
          question: 'كم من الوقت يلزم لبناء الحضور الرقمي لعلامة غذائية؟',
          answer: 'تمتد إعادة تصميم الهوية والموقع وكتالوج التصدير من بضعة أسابيع إلى بضعة أشهر حسب النطاق وإنتاج الصور والفيديو. وتعطي الحملات الموجهة للجمهور العريض إشارات بسرعة، لكن الشهرة وتفضيل العلامة يُبنيان على المدى الطويل، موسمًا بعد موسم.',
        },
        {
          question: 'ما الميزانية اللازمة وما الخدمات المناسبة؟',
          answer: 'تُحدَّد الميزانية بعرض سعر بعد التشخيص حسب مجموعات منتجاتكم وأسواقكم (المحلية أو التصدير) والمحتوى المطلوب والقنوات المختارة، وميزانية الإعلانات منفصلة عن أتعاب الوكالة. وأهم الخدمات هي الهوية البصرية والإنتاج السمعي البصري وإنشاء المواقع وتوليد العملاء المحتملين B2B وشبكات التواصل والتسويق عبر المؤثرين.',
        },
      ],
    },
  },
}
