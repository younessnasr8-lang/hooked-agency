import type { Locale } from '@/i18n/config'
import type { ToolKey } from './registry'

/**
 * Contenu éditorial des pages outils : méthode de calcul (formule transparente) et bonnes pratiques.
 * Aucun benchmark chiffré « du marché » : uniquement des méthodes et des conseils vérifiables.
 */
type G = { method: string; tips: string[] }
export const TOOL_GUIDES: Record<ToolKey, Record<Locale, G>> = {
  'ads-budget': {
    fr: {
      method:
        'Clics nécessaires = demandes visées ÷ taux de conversion. Budget mensuel = clics nécessaires × coût par clic. Le budget journalier divise ce montant par 30,4 jours, la moyenne d’un mois.',
      tips: [
        'Mesurez votre taux de conversion réel (formulaires, appels, WhatsApp) avant de fixer un objectif.',
        'Commencez par les requêtes à forte intention commerciale, souvent plus chères mais plus rentables.',
        'Réévaluez le budget après 4 à 6 semaines de données réelles plutôt que sur des hypothèses.',
      ],
    },
    en: {
      method:
        'Clicks needed = lead target ÷ conversion rate. Monthly budget = clicks needed × cost per click. The daily budget divides this amount by 30.4 days, the average month length.',
      tips: [
        'Measure your real conversion rate (forms, calls, WhatsApp) before setting a target.',
        'Start with high commercial-intent queries: often pricier, usually more profitable.',
        'Reassess the budget after 4 to 6 weeks of real data rather than assumptions.',
      ],
    },
    ar: {
      method:
        'النقرات اللازمة = عدد الطلبات المستهدف ÷ معدل التحويل. الميزانية الشهرية = النقرات اللازمة × تكلفة النقرة. وتقسم الميزانية اليومية هذا المبلغ على 30,4 يوما، أي متوسط الشهر.',
      tips: [
        'قِس معدل التحويل الحقيقي (النماذج، المكالمات، واتساب) قبل تحديد الهدف.',
        'ابدأ بالعبارات ذات النية التجارية القوية، فهي غالبا أغلى لكنها أكثر مردودية.',
        'أعد تقييم الميزانية بعد 4 إلى 6 أسابيع من البيانات الحقيقية.',
      ],
    },
  },
  roas: {
    fr: {
      method:
        'ROAS = chiffre d’affaires attribué ÷ dépense publicitaire. Bénéfice = chiffre d’affaires × taux de marge − dépense. ROI = bénéfice ÷ dépense. ROAS de rentabilité = 1 ÷ taux de marge.',
      tips: [
        'Utilisez la marge brute réelle, après coût des produits et livraison.',
        'Vérifiez le modèle d’attribution : un même achat peut être compté par plusieurs plateformes.',
        'Comparez les campagnes entre elles sur le ROI, pas uniquement sur le ROAS.',
      ],
    },
    en: {
      method:
        'ROAS = attributed revenue ÷ ad spend. Profit = revenue × margin rate − spend. ROI = profit ÷ spend. Break-even ROAS = 1 ÷ margin rate.',
      tips: [
        'Use your real gross margin, after product and delivery costs.',
        'Check the attribution model: the same purchase can be claimed by several platforms.',
        'Compare campaigns on ROI, not only on ROAS.',
      ],
    },
    ar: {
      method:
        'ROAS = رقم المعاملات المنسوب ÷ الإنفاق الإعلاني. الربح = رقم المعاملات × نسبة الهامش − الإنفاق. ROI = الربح ÷ الإنفاق. ROAS التعادل = 1 ÷ نسبة الهامش.',
      tips: [
        'استعمل الهامش الإجمالي الحقيقي بعد تكلفة المنتجات والتوصيل.',
        'تحقق من نموذج النسب: قد تحتسب عدة منصات نفس عملية الشراء.',
        'قارن الحملات حسب ROI وليس ROAS فقط.',
      ],
    },
  },
  'cpa-target': {
    fr: {
      method:
        'Coût d’acquisition client maximal = valeur moyenne d’un client × taux de marge. Coût par lead maximal = coût client maximal × pourcentage de leads qui signent.',
      tips: [
        'Calculez la valeur client sur la durée de la relation si vos clients reviennent.',
        'Suivez le taux de signature par canal : il varie souvent fortement.',
        'Gardez une marge de sécurité de 20 à 30 % sous le coût maximal.',
      ],
    },
    en: {
      method:
        'Maximum customer acquisition cost = average customer value × margin rate. Maximum cost per lead = maximum customer cost × share of leads that sign.',
      tips: [
        'Use lifetime value if your customers come back.',
        'Track close rate by channel: it often varies a lot.',
        'Keep a safety margin of 20 to 30% below the maximum cost.',
      ],
    },
    ar: {
      method:
        'الحد الأقصى لتكلفة اكتساب عميل = متوسط قيمة العميل × نسبة الهامش. الحد الأقصى لتكلفة العميل المحتمل = تكلفة العميل القصوى × نسبة الذين يوقعون.',
      tips: [
        'احسب قيمة العميل على مدى العلاقة إذا كان عملاؤك يعودون.',
        'تتبع نسبة التوقيع حسب القناة لأنها تختلف كثيرا.',
        'احتفظ بهامش أمان من 20 إلى 30٪ تحت التكلفة القصوى.',
      ],
    },
  },
  utm: {
    fr: {
      method:
        'L’outil ajoute à votre URL les paramètres utm_source, utm_medium, utm_campaign et, si renseignés, utm_term et utm_content. Les valeurs sont mises en minuscules et les espaces remplacés par des tirets bas pour éviter les doublons dans Google Analytics.',
      tips: [
        'Fixez une nomenclature écrite (sources, supports) et partagez-la avec toute l’équipe.',
        'N’ajoutez jamais d’UTM sur les liens internes de votre site : cela casse l’attribution des sessions.',
        'Google Ads s’appuie sur le marquage automatique (gclid) : les UTM y sont facultatifs.',
      ],
    },
    en: {
      method:
        'The tool appends utm_source, utm_medium, utm_campaign and, when filled, utm_term and utm_content to your URL. Values are lower-cased and spaces replaced by underscores to avoid duplicates in Google Analytics.',
      tips: [
        'Write down a naming convention (sources, media) and share it with the whole team.',
        'Never add UTMs to internal links on your site: it breaks session attribution.',
        'Google Ads relies on auto-tagging (gclid): UTMs are optional there.',
      ],
    },
    ar: {
      method:
        'تضيف الأداة إلى رابطك المعلمات utm_source وutm_medium وutm_campaign، وكذا utm_term وutm_content إن وجدت. تُحوَّل القيم إلى أحرف صغيرة وتُستبدل المسافات بشرطة سفلية لتفادي التكرار في Google Analytics.',
      tips: [
        'حدد تسمية مكتوبة للمصادر والوسائط وشاركها مع الفريق.',
        'لا تضف UTM إلى الروابط الداخلية لموقعك لأن ذلك يفسد نسب الجلسات.',
        'يعتمد Google Ads على الوسم التلقائي (gclid)، لذا فإن UTM اختيارية هناك.',
      ],
    },
  },
  'serp-preview': {
    fr: {
      method:
        'L’aperçu tronque le title vers 60 caractères et la description vers 160, des repères usuels. Google tronque en réalité selon la largeur en pixels et peut réécrire le title ou la description selon la requête.',
      tips: [
        'Placez le service et la ville au début du title.',
        'Rédigez une description qui donne une raison de cliquer : bénéfice, preuve vérifiable, action.',
        'Un title unique par page : évitez les titres identiques entre pages de villes ou de services.',
      ],
    },
    en: {
      method:
        'The preview truncates the title at about 60 characters and the description at about 160, common guidelines. Google actually truncates by pixel width and may rewrite the title or description depending on the query.',
      tips: [
        'Put the service and city at the start of the title.',
        'Write a description that gives a reason to click: benefit, verifiable proof, action.',
        'One unique title per page: avoid identical titles across city or service pages.',
      ],
    },
    ar: {
      method:
        'تقطع المعاينة العنوان عند حوالي 60 حرفا والوصف عند حوالي 160، وهي مرجعيات شائعة. أما Google فيقطع حسب العرض بالبكسل وقد يعيد كتابة العنوان أو الوصف حسب البحث.',
      tips: [
        'ضع الخدمة والمدينة في بداية العنوان.',
        'اكتب وصفا يعطي سببا للنقر: فائدة، دليل قابل للتحقق، دعوة للعمل.',
        'عنوان فريد لكل صفحة، وتجنب العناوين المتطابقة بين صفحات المدن أو الخدمات.',
      ],
    },
  },
  hreflang: {
    fr: {
      method:
        'L’outil génère une balise link alternate par langue (fr-MA, en, ar-MA) et une balise x-default pointant vers la version française. Chaque page doit contenir l’ensemble des balises, y compris celle qui la référence elle-même.',
      tips: [
        'Les annotations doivent être réciproques : chaque version liste toutes les autres.',
        'Utilisez des URL absolues et canoniques, sans paramètres.',
        'Ne redirigez pas automatiquement les visiteurs selon la langue du navigateur.',
      ],
    },
    en: {
      method:
        'The tool generates one link alternate tag per language (fr-MA, en, ar-MA) and an x-default tag pointing to the French version. Every page must contain the full set, including a self-reference.',
      tips: [
        'Annotations must be reciprocal: each version lists all the others.',
        'Use absolute, canonical URLs without parameters.',
        'Do not auto-redirect visitors based on browser language.',
      ],
    },
    ar: {
      method:
        'تولد الأداة وسم link alternate لكل لغة (fr-MA وen وar-MA) ووسم x-default يشير إلى النسخة الفرنسية. يجب أن تحتوي كل صفحة على المجموعة كاملة بما فيها الإشارة إلى نفسها.',
      tips: [
        'يجب أن تكون الإشارات متبادلة بين كل النسخ.',
        'استعمل روابط مطلقة وأساسية دون معلمات.',
        'لا تُعد توجيه الزوار تلقائيا حسب لغة المتصفح.',
      ],
    },
  },
  'faq-schema': {
    fr: {
      method:
        'L’outil produit un bloc JSON-LD de type FAQPage avec une entrée Question / Answer par ligne remplie. Les questions vides sont ignorées.',
      tips: [
        'Les questions et réponses balisées doivent être visibles sur la page.',
        'Répondez directement dès la première phrase : c’est ce que reprennent souvent les moteurs IA.',
        'Google n’affiche plus les FAQ enrichies pour la plupart des sites, mais le balisage aide à la compréhension du contenu.',
      ],
    },
    en: {
      method:
        'The tool produces a FAQPage JSON-LD block with one Question / Answer entry per filled row. Empty questions are ignored.',
      tips: [
        'Marked-up questions and answers must be visible on the page.',
        'Answer directly in the first sentence: AI engines often reuse it.',
        'Google no longer shows FAQ rich results for most sites, but markup still helps content understanding.',
      ],
    },
    ar: {
      method:
        'تنتج الأداة كتلة JSON-LD من نوع FAQPage مع مدخل سؤال / جواب لكل سطر مملوء، وتتجاهل الأسئلة الفارغة.',
      tips: [
        'يجب أن تكون الأسئلة والأجوبة الموسومة ظاهرة في الصفحة.',
        'أجب مباشرة في الجملة الأولى، فمحركات الذكاء الاصطناعي تعيد استعمالها غالبا.',
        'لم يعد Google يعرض نتائج FAQ المحسنة لأغلب المواقع، لكن الوسم يساعد على فهم المحتوى.',
      ],
    },
  },
  'local-schema': {
    fr: {
      method:
        'L’outil génère un bloc JSON-LD LocalBusiness (ou le sous-type choisi) avec nom, adresse postale, téléphone, site et horaires, pays Maroc.',
      tips: [
        'Les informations doivent être strictement identiques à votre fiche Google Business Profile.',
        'N’indiquez qu’une adresse réelle où vous recevez des clients.',
        'Testez le code avec l’outil de test des résultats enrichis de Google avant mise en ligne.',
      ],
    },
    en: {
      method:
        'The tool generates a LocalBusiness JSON-LD block (or the chosen subtype) with name, postal address, phone, website and opening hours, country Morocco.',
      tips: [
        'Details must exactly match your Google Business Profile.',
        'Only list a real address where you serve customers.',
        'Test the code with Google’s Rich Results Test before going live.',
      ],
    },
    ar: {
      method:
        'تولد الأداة كتلة JSON-LD من نوع LocalBusiness (أو النوع الفرعي المختار) بالاسم والعنوان والهاتف والموقع والمواعيد، والبلد المغرب.',
      tips: [
        'يجب أن تطابق المعلومات تماما ملفك في Google Business Profile.',
        'لا تذكر إلا عنوانا حقيقيا تستقبل فيه العملاء.',
        'اختبر الشفرة بأداة اختبار النتائج المحسنة من Google قبل النشر.',
      ],
    },
  },
  'whatsapp-link': {
    fr: {
      method:
        'Le lien suit le format officiel wa.me/numéro, numéro au format international sans « + », ni espaces ni zéro initial (212…). Le message pré-rempli est encodé pour l’URL.',
      tips: [
        'Indiquez dans le message la page ou l’offre d’origine pour qualifier la demande.',
        'Ajoutez des UTM sur la page qui contient le bouton, pas sur le lien wa.me.',
        'Mesurez les clics WhatsApp comme conversions secondaires dans vos outils.',
      ],
    },
    en: {
      method:
        'The link follows the official wa.me/number format, number in international format without “+”, spaces or leading zero (212…). The pre-filled message is URL-encoded.',
      tips: [
        'Mention the source page or offer in the message to qualify the enquiry.',
        'Put UTMs on the page holding the button, not on the wa.me link.',
        'Track WhatsApp clicks as secondary conversions.',
      ],
    },
    ar: {
      method:
        'يتبع الرابط الصيغة الرسمية wa.me/الرقم، بالرقم الدولي دون «+» أو مسافات أو صفر في البداية (212…). وتُرمّز الرسالة الجاهزة للرابط.',
      tips: [
        'اذكر في الرسالة الصفحة أو العرض الأصلي لتأهيل الطلب.',
        'ضع UTM على الصفحة التي تحتوي الزر وليس على رابط wa.me.',
        'قِس نقرات واتساب كتحويلات ثانوية.',
      ],
    },
  },
  'conversion-rate': {
    fr: {
      method:
        'Taux de conversion = conversions ÷ visites × 100. Conversions supplémentaires = visites × taux cible − conversions actuelles, à trafic constant.',
      tips: [
        'Définissez précisément ce qu’est une conversion (formulaire valide, appel de plus de 30 secondes…).',
        'Analysez le taux par source de trafic et par appareil plutôt qu’en moyenne globale.',
        'Testez une modification à la fois : formulaire, preuve, appel à l’action, vitesse.',
      ],
    },
    en: {
      method:
        'Conversion rate = conversions ÷ visits × 100. Extra conversions = visits × target rate − current conversions, at constant traffic.',
      tips: [
        'Define precisely what a conversion is (valid form, call over 30 seconds…).',
        'Analyse the rate by traffic source and device rather than as a global average.',
        'Test one change at a time: form, proof, call to action, speed.',
      ],
    },
    ar: {
      method:
        'معدل التحويل = التحويلات ÷ الزيارات × 100. التحويلات الإضافية = الزيارات × المعدل المستهدف − التحويلات الحالية، بنفس عدد الزيارات.',
      tips: [
        'حدد بدقة ما هو التحويل (نموذج صالح، مكالمة تتجاوز 30 ثانية…).',
        'حلل المعدل حسب مصدر الزيارات والجهاز بدل المتوسط العام.',
        'اختبر تغييرا واحدا في كل مرة: النموذج، الدليل، الدعوة للعمل، السرعة.',
      ],
    },
  },
  'keyword-density': {
    fr: {
      method:
        'L’outil compte les mots, estime le temps de lecture à 220 mots par minute, compte les occurrences exactes du mot-clé et liste les termes les plus fréquents hors mots outils.',
      tips: [
        'Il n’existe pas de densité idéale : écrivez d’abord pour le lecteur.',
        'Couvrez les sous-sujets et questions liés plutôt que de répéter le mot-clé.',
        'Utilisez le mot-clé dans le title, le H1 et l’introduction, naturellement.',
      ],
    },
    en: {
      method:
        'The tool counts words, estimates reading time at 220 words per minute, counts exact keyword occurrences and lists the most frequent terms excluding stop words.',
      tips: [
        'There is no ideal density: write for the reader first.',
        'Cover related subtopics and questions rather than repeating the keyword.',
        'Use the keyword naturally in the title, H1 and introduction.',
      ],
    },
    ar: {
      method:
        'تعدّ الأداة الكلمات، وتقدر مدة القراءة بـ 220 كلمة في الدقيقة، وتعدّ تكرار الكلمة المفتاحية، وتعرض العبارات الأكثر تكرارا دون أدوات الربط.',
      tips: [
        'لا توجد كثافة مثالية، اكتب للقارئ أولا.',
        'غطِّ المواضيع والأسئلة المرتبطة بدل تكرار الكلمة.',
        'استعمل الكلمة المفتاحية بشكل طبيعي في العنوان وH1 والمقدمة.',
      ],
    },
  },
  'robots-txt': {
    fr: {
      method:
        'L’outil génère des règles pour tous les robots, les répertoires exclus, puis une règle par robot d’assistant IA connu (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, CCBot) et la ligne Sitemap.',
      tips: [
        'robots.txt n’est pas une protection : ne l’utilisez pas pour cacher des données sensibles.',
        'Bloquer un robot IA peut réduire vos chances d’être cité par cet assistant.',
        'Vérifiez le fichier dans Google Search Console après chaque modification.',
      ],
    },
    en: {
      method:
        'The tool generates rules for all crawlers, the excluded directories, then one rule per known AI assistant crawler (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, CCBot) and the Sitemap line.',
      tips: [
        'robots.txt is not security: do not use it to hide sensitive data.',
        'Blocking an AI crawler may reduce your chances of being cited by that assistant.',
        'Check the file in Google Search Console after every change.',
      ],
    },
    ar: {
      method:
        'تولد الأداة قواعد لكل الروبوتات والمجلدات المستثناة، ثم قاعدة لكل روبوت معروف لمساعدي الذكاء الاصطناعي (GPTBot وOAI-SearchBot وChatGPT-User وClaudeBot وPerplexityBot وGoogle-Extended وCCBot) وسطر Sitemap.',
      tips: [
        'robots.txt ليس وسيلة حماية، فلا تستعمله لإخفاء بيانات حساسة.',
        'قد يقلل منع روبوت ذكاء اصطناعي من فرص ذكرك في ذلك المساعد.',
        'تحقق من الملف في Google Search Console بعد كل تعديل.',
      ],
    },
  },
  'llms-txt': {
    fr: {
      method:
        'L’outil assemble un fichier Markdown au format llms.txt proposé en 2024 : titre, résumé, services, liens vers les pages clés et contact. Il se place à la racine du site (/llms.txt).',
      tips: [
        'llms.txt est une proposition communautaire : aucun moteur ne garantit de l’utiliser.',
        'Ne listez que des pages publiques, à jour et indexables.',
        'Gardez le résumé factuel : activité, zone, langues, sans superlatifs.',
      ],
    },
    en: {
      method:
        'The tool assembles a Markdown file in the llms.txt format proposed in 2024: title, summary, services, links to key pages and contact. It goes at the site root (/llms.txt).',
      tips: [
        'llms.txt is a community proposal: no engine guarantees it uses it.',
        'Only list public, up-to-date, indexable pages.',
        'Keep the summary factual: activity, area, languages, no superlatives.',
      ],
    },
    ar: {
      method:
        'تجمع الأداة ملف Markdown بصيغة llms.txt المقترحة سنة 2024: العنوان والملخص والخدمات وروابط الصفحات الأساسية والاتصال. ويوضع في جذر الموقع (/llms.txt).',
      tips: [
        'llms.txt اقتراح مجتمعي ولا يضمن أي محرك استعماله.',
        'لا تذكر إلا صفحات عامة ومحدثة وقابلة للفهرسة.',
        'اجعل الملخص موضوعيا: النشاط والمنطقة واللغات دون مبالغة.',
      ],
    },
  },
  'engagement-rate': {
    fr: {
      method:
        'Engagement = j’aime + commentaires + partages + enregistrements. Taux par portée = engagement ÷ portée × 100. Taux par abonnés = engagement ÷ abonnés × 100.',
      tips: [
        'Comparez vos publications entre elles plutôt qu’à des moyennes externes.',
        'Les commentaires et enregistrements signalent souvent un intérêt plus fort que les j’aime.',
        'Le taux par portée est plus fiable quand une partie de l’audience n’est pas abonnée.',
      ],
    },
    en: {
      method:
        'Engagement = likes + comments + shares + saves. Rate by reach = engagement ÷ reach × 100. Rate by followers = engagement ÷ followers × 100.',
      tips: [
        'Compare your posts with each other rather than with external averages.',
        'Comments and saves often signal stronger interest than likes.',
        'Rate by reach is more reliable when part of the audience does not follow you.',
      ],
    },
    ar: {
      method:
        'التفاعل = الإعجابات + التعليقات + المشاركات + الحفظ. المعدل حسب الوصول = التفاعل ÷ الوصول × 100. المعدل حسب المتابعين = التفاعل ÷ المتابعين × 100.',
      tips: [
        'قارن منشوراتك فيما بينها بدل المتوسطات الخارجية.',
        'غالبا ما تدل التعليقات والحفظ على اهتمام أقوى من الإعجابات.',
        'المعدل حسب الوصول أدق عندما يكون جزء من الجمهور غير متابع.',
      ],
    },
  },
  clv: {
    fr: {
      method:
        'Valeur vie client (marge) = panier moyen × achats par an × durée de la relation en années × taux de marge. C’est aussi le plafond théorique du coût d’acquisition d’un client.',
      tips: [
        'Calculez-la par segment de clients : les écarts sont souvent importants.',
        'Améliorer la fidélité augmente directement le budget d’acquisition supportable.',
        'Restez prudent sur la durée de relation si votre activité est récente.',
      ],
    },
    en: {
      method:
        'Customer lifetime value (margin) = average order value × purchases per year × relationship length in years × margin rate. It is also the theoretical ceiling for acquisition cost.',
      tips: [
        'Calculate it per customer segment: differences are often large.',
        'Improving retention directly raises the acquisition budget you can afford.',
        'Be conservative on relationship length if your business is new.',
      ],
    },
    ar: {
      method:
        'القيمة الدائمة للعميل (هامش) = متوسط السلة × عدد المشتريات سنويا × مدة العلاقة بالسنوات × نسبة الهامش. وهي أيضا السقف النظري لتكلفة اكتساب عميل.',
      tips: [
        'احسبها حسب شرائح العملاء لأن الفروقات كبيرة غالبا.',
        'تحسين الولاء يرفع مباشرة ميزانية الاكتساب الممكنة.',
        'كن حذرا في تقدير مدة العلاقة إذا كان نشاطك حديثا.',
      ],
    },
  },
  'geo-checklist': {
    fr: {
      method:
        'Chaque critère coché vaut 10 points sur 100. Les priorités affichées sont les quatre premiers critères non cochés, dans l’ordre de la liste, du plus fondamental au plus avancé.',
      tips: [
        'Commencez par la cohérence des informations : c’est la base de la confiance des moteurs.',
        'Les assistants IA citent plus volontiers des pages qui répondent directement aux questions.',
        'Mesurez réellement votre présence en interrogeant régulièrement les assistants sur vos requêtes clés.',
      ],
    },
    en: {
      method:
        'Each ticked criterion is worth 10 points out of 100. The priorities shown are the first four unticked criteria, in list order, from most fundamental to most advanced.',
      tips: [
        'Start with consistent information: it is the basis of engine trust.',
        'AI assistants more readily cite pages that answer questions directly.',
        'Measure your real presence by regularly asking assistants your key queries.',
      ],
    },
    ar: {
      method:
        'كل معيار محدد يساوي 10 نقاط من 100. والأولويات المعروضة هي أول أربعة معايير غير محددة حسب ترتيب القائمة، من الأساسي إلى المتقدم.',
      tips: [
        'ابدأ بتوحيد المعلومات، فهي أساس ثقة المحركات.',
        'تستشهد مساعدات الذكاء الاصطناعي أكثر بالصفحات التي تجيب مباشرة عن الأسئلة.',
        'قِس حضورك الفعلي بطرح عباراتك الأساسية على المساعدات بانتظام.',
      ],
    },
  },
}
