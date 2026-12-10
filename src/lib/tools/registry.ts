import type { Locale } from '@/i18n/config'

/**
 * Outils gratuits Hooked Agency : calculs et générateurs exécutés dans le navigateur, sans collecte de données
 * ni valeur de référence inventée (l'utilisateur saisit ses propres chiffres).
 */
export const TOOLS_SECTION: Record<Locale, string> = { fr: 'outils', en: 'tools', ar: 'ادوات' }

type T = {
  slug: string
  title: string
  description: string
  howTo: string
  faq: { question: string; answer: string }[]
}
export type ToolDef = {
  key: ToolKey
  category: 'ads' | 'seo' | 'geo' | 'social' | 'business'
  service?: string
  loc: Record<Locale, T>
}
export type ToolKey =
  | 'ads-budget'
  | 'roas'
  | 'cpa-target'
  | 'utm'
  | 'serp-preview'
  | 'hreflang'
  | 'faq-schema'
  | 'local-schema'
  | 'whatsapp-link'
  | 'conversion-rate'
  | 'keyword-density'
  | 'robots-txt'
  | 'llms-txt'
  | 'engagement-rate'
  | 'clv'
  | 'geo-checklist'

const f = (question: string, answer: string) => ({ question, answer })

export const TOOLS: ToolDef[] = [
  {
    key: 'ads-budget',
    category: 'ads',
    service: 'agence-google-ads',
    loc: {
      fr: {
        slug: 'calculateur-budget-google-ads',
        title: 'Calculateur de budget Google Ads',
        description:
          'Estimez le budget publicitaire nécessaire à partir de vos propres hypothèses : coût par clic, taux de conversion et objectif de leads.',
        howTo:
          'Renseignez le coût par clic observé dans votre compte ou dans Keyword Planner, votre taux de conversion du site et le nombre de demandes visé : le calculateur en déduit le nombre de clics et le budget mensuel.',
        faq: [
          f(
            'Le calculateur utilise-t-il des CPC du marché marocain ?',
            'Non : il utilise uniquement vos chiffres. Les CPC varient selon le secteur, la ville et la concurrence ; consultez Keyword Planner ou votre compte Google Ads.',
          ),
          f(
            'Le budget inclut-il les honoraires d’agence ?',
            'Non, il s’agit uniquement du budget média payé à Google.',
          ),
        ],
      },
      en: {
        slug: 'google-ads-budget-calculator',
        title: 'Google Ads budget calculator',
        description:
          'Estimate the ad budget you need from your own assumptions: cost per click, conversion rate and lead target.',
        howTo:
          'Enter the cost per click seen in your account or Keyword Planner, your website conversion rate and your lead target: the calculator derives the clicks and monthly budget needed.',
        faq: [
          f(
            'Does the calculator use Moroccan market CPCs?',
            'No: it only uses your figures. CPCs vary by industry, city and competition; check Keyword Planner or your Google Ads account.',
          ),
          f('Does the budget include agency fees?', 'No, it is media budget paid to Google only.'),
        ],
      },
      ar: {
        slug: 'حاسبة-ميزانية-اعلانات-جوجل',
        title: 'حاسبة ميزانية إعلانات Google',
        description:
          'قدّر الميزانية الإعلانية اللازمة انطلاقا من فرضياتك: تكلفة النقرة ومعدل التحويل وعدد الطلبات المستهدف.',
        howTo:
          'أدخل تكلفة النقرة الملاحظة في حسابك أو في Keyword Planner ومعدل تحويل موقعك وعدد الطلبات المستهدف، فتحسب الأداة عدد النقرات والميزانية الشهرية.',
        faq: [
          f(
            'هل تستعمل الأداة أسعار نقرة السوق المغربي؟',
            'لا، تستعمل أرقامك فقط. تختلف تكلفة النقرة حسب القطاع والمدينة والمنافسة.',
          ),
          f(
            'هل تشمل الميزانية أتعاب الوكالة؟',
            'لا، إنها الميزانية الإعلانية المدفوعة لـ Google فقط.',
          ),
        ],
      },
    },
  },
  {
    key: 'roas',
    category: 'ads',
    service: 'publicite-digitale',
    loc: {
      fr: {
        slug: 'calculateur-roas-roi',
        title: 'Calculateur de ROAS et de ROI publicitaire',
        description:
          'Calculez le retour sur dépense publicitaire (ROAS), le ROI et le seuil de rentabilité de vos campagnes à partir de votre marge.',
        howTo:
          'Indiquez la dépense publicitaire, le chiffre d’affaires attribué aux campagnes et votre taux de marge : vous obtenez le ROAS, le ROI et le ROAS minimum pour être rentable.',
        faq: [
          f(
            'Quelle différence entre ROAS et ROI ?',
            'Le ROAS compare le chiffre d’affaires à la dépense publicitaire ; le ROI tient compte de la marge, donc de la rentabilité réelle.',
          ),
          f(
            'Quel ROAS viser ?',
            'Au minimum l’inverse de votre taux de marge (ROAS de seuil), affiché par l’outil.',
          ),
        ],
      },
      en: {
        slug: 'roas-roi-calculator',
        title: 'ROAS and advertising ROI calculator',
        description:
          'Calculate return on ad spend (ROAS), ROI and the break-even point of your campaigns from your margin.',
        howTo:
          'Enter ad spend, revenue attributed to campaigns and your margin rate: you get ROAS, ROI and the minimum ROAS to be profitable.',
        faq: [
          f(
            'What is the difference between ROAS and ROI?',
            'ROAS compares revenue to ad spend; ROI accounts for margin, i.e. real profitability.',
          ),
          f(
            'Which ROAS should I target?',
            'At least the inverse of your margin rate (break-even ROAS), shown by the tool.',
          ),
        ],
      },
      ar: {
        slug: 'حاسبة-العائد-على-الاعلانات',
        title: 'حاسبة العائد على الإنفاق الإعلاني والربحية',
        description:
          'احسب العائد على الإنفاق الإعلاني (ROAS) والعائد على الاستثمار ونقطة التعادل انطلاقا من هامشك.',
        howTo:
          'أدخل الإنفاق الإعلاني ورقم المعاملات المنسوب للحملات ونسبة هامشك، فتحصل على ROAS وROI والحد الأدنى للمردودية.',
        faq: [
          f(
            'ما الفرق بين ROAS وROI؟',
            'يقارن ROAS رقم المعاملات بالإنفاق الإعلاني، بينما يأخذ ROI الهامش بعين الاعتبار.',
          ),
          f(
            'ما ROAS الذي يجب استهدافه؟',
            'على الأقل مقلوب نسبة هامشك (عتبة التعادل) كما تعرضه الأداة.',
          ),
        ],
      },
    },
  },
  {
    key: 'cpa-target',
    category: 'business',
    service: 'generation-leads-b2b',
    loc: {
      fr: {
        slug: 'calculateur-cout-par-lead-cible',
        title: 'Calculateur de coût par lead acceptable',
        description:
          'Déterminez combien vous pouvez payer un lead à partir de votre panier moyen, de votre marge et de votre taux de signature.',
        howTo:
          'Saisissez la valeur moyenne d’un client, votre taux de marge et le pourcentage de leads qui signent : l’outil calcule le coût par lead maximal et le coût par client acceptable.',
        faq: [
          f(
            'Pourquoi calculer un coût par lead cible ?',
            'Pour piloter les campagnes sur la rentabilité plutôt que sur le volume de clics.',
          ),
          f(
            'Faut-il viser le coût maximal ?',
            'Non : visez en dessous pour garder une marge de sécurité.',
          ),
        ],
      },
      en: {
        slug: 'target-cost-per-lead-calculator',
        title: 'Acceptable cost-per-lead calculator',
        description:
          'Work out how much you can pay per lead from your average deal value, margin and close rate.',
        howTo:
          'Enter the average customer value, margin rate and the share of leads that sign: the tool calculates the maximum cost per lead and acceptable cost per customer.',
        faq: [
          f(
            'Why calculate a target cost per lead?',
            'To manage campaigns on profitability rather than click volume.',
          ),
          f('Should I aim for the maximum?', 'No: aim below it to keep a safety margin.'),
        ],
      },
      ar: {
        slug: 'حاسبة-تكلفة-العميل-المقبولة',
        title: 'حاسبة تكلفة العميل المحتمل المقبولة',
        description:
          'حدد المبلغ الذي يمكنك دفعه مقابل كل عميل محتمل انطلاقا من متوسط قيمة الصفقة والهامش ونسبة التوقيع.',
        howTo:
          'أدخل متوسط قيمة العميل ونسبة الهامش ونسبة العملاء الذين يوقعون، فتحسب الأداة الحد الأقصى لتكلفة العميل المحتمل.',
        faq: [
          f('لماذا نحسب تكلفة مستهدفة؟', 'لإدارة الحملات حسب المردودية بدل عدد النقرات.'),
          f('هل يجب استهداف الحد الأقصى؟', 'لا، استهدف أقل منه للاحتفاظ بهامش أمان.'),
        ],
      },
    },
  },
  {
    key: 'utm',
    category: 'ads',
    service: 'data-analytics-tracking',
    loc: {
      fr: {
        slug: 'generateur-utm',
        title: 'Générateur de liens UTM',
        description:
          'Créez des liens UTM propres pour suivre vos campagnes dans Google Analytics 4 et dans le CRM.',
        howTo:
          'Collez l’URL de destination, puis renseignez source, support et campagne. Le lien généré se copie en un clic ; les valeurs sont mises en minuscules et sans espaces.',
        faq: [
          f(
            'Quels paramètres sont obligatoires ?',
            'utm_source, utm_medium et utm_campaign. utm_term et utm_content sont facultatifs.',
          ),
          f(
            'Faut-il des UTM sur Google Ads ?',
            'Avec le marquage automatique (gclid), ce n’est pas nécessaire pour Google Ads.',
          ),
        ],
      },
      en: {
        slug: 'utm-builder',
        title: 'UTM link builder',
        description:
          'Create clean UTM links to track your campaigns in Google Analytics 4 and your CRM.',
        howTo:
          'Paste the destination URL, then fill in source, medium and campaign. The generated link copies in one click; values are lower-cased with no spaces.',
        faq: [
          f(
            'Which parameters are required?',
            'utm_source, utm_medium and utm_campaign. utm_term and utm_content are optional.',
          ),
          f('Do I need UTMs on Google Ads?', 'With auto-tagging (gclid), not for Google Ads.'),
        ],
      },
      ar: {
        slug: 'مولد-روابط-utm',
        title: 'مولد روابط UTM',
        description: 'أنشئ روابط UTM نظيفة لتتبع حملاتك في Google Analytics 4 وفي CRM.',
        howTo: 'ألصق رابط الوجهة ثم أدخل المصدر والوسيط والحملة، وانسخ الرابط بنقرة واحدة.',
        faq: [
          f(
            'ما المعلمات الإلزامية؟',
            'utm_source وutm_medium وutm_campaign، أما utm_term وutm_content فاختيارية.',
          ),
          f('هل نحتاج UTM في Google Ads؟', 'مع الوسم التلقائي (gclid) لا حاجة لذلك.'),
        ],
      },
    },
  },
  {
    key: 'serp-preview',
    category: 'seo',
    service: 'agence-seo',
    loc: {
      fr: {
        slug: 'simulateur-title-meta-description',
        title: 'Simulateur de title et meta description',
        description:
          'Prévisualisez l’affichage de votre page dans Google et vérifiez la longueur du title et de la meta description.',
        howTo:
          'Saisissez le title, la meta description et l’URL : l’aperçu se met à jour et signale les textes trop longs ou trop courts.',
        faq: [
          f(
            'Quelle longueur pour un title ?',
            'Environ 50 à 60 caractères pour éviter la troncature ; Google mesure en pixels, l’outil donne une estimation.',
          ),
          f(
            'Google réécrit-il les meta descriptions ?',
            'Oui, parfois. Une description claire et fidèle au contenu limite les réécritures.',
          ),
        ],
      },
      en: {
        slug: 'title-meta-description-preview',
        title: 'Title and meta description preview',
        description:
          'Preview how your page appears in Google and check title and meta description length.',
        howTo:
          'Enter title, meta description and URL: the preview updates and flags texts that are too long or too short.',
        faq: [
          f(
            'How long should a title be?',
            'About 50–60 characters to avoid truncation; Google measures in pixels, the tool gives an estimate.',
          ),
          f(
            'Does Google rewrite meta descriptions?',
            'Sometimes. A clear description that matches the content reduces rewrites.',
          ),
        ],
      },
      ar: {
        slug: 'محاكي-العنوان-والوصف',
        title: 'محاكي العنوان والوصف في Google',
        description: 'عاين ظهور صفحتك في Google وتحقق من طول العنوان والوصف.',
        howTo: 'أدخل العنوان والوصف والرابط، فيتحدث العرض وينبهك إلى النصوص الطويلة أو القصيرة.',
        faq: [
          f('ما الطول المناسب للعنوان؟', 'حوالي 50 إلى 60 حرفا لتجنب القطع، والأداة تعطي تقديرا.'),
          f('هل يعيد Google كتابة الوصف؟', 'أحيانا، والوصف الواضح المطابق للمحتوى يقلل ذلك.'),
        ],
      },
    },
  },
  {
    key: 'hreflang',
    category: 'seo',
    service: 'agence-seo',
    loc: {
      fr: {
        slug: 'generateur-hreflang',
        title: 'Générateur de balises hreflang',
        description:
          'Générez les balises hreflang réciproques d’un site multilingue (français, arabe, anglais) avec x-default.',
        howTo:
          'Indiquez l’URL de chaque version linguistique : l’outil produit le bloc de balises à placer dans le <head> de chaque version.',
        faq: [
          f(
            'Faut-il un x-default ?',
            'Recommandé : il indique la version à afficher quand aucune langue ne correspond.',
          ),
          f(
            'Les balises doivent-elles être réciproques ?',
            'Oui, chaque version doit pointer vers toutes les autres et vers elle-même.',
          ),
        ],
      },
      en: {
        slug: 'hreflang-generator',
        title: 'Hreflang tag generator',
        description:
          'Generate reciprocal hreflang tags for a multilingual site (French, Arabic, English) with x-default.',
        howTo:
          'Enter the URL of each language version: the tool outputs the tag block to place in the <head> of every version.',
        faq: [
          f(
            'Do I need x-default?',
            'Recommended: it tells search engines which version to show when no language matches.',
          ),
          f(
            'Must tags be reciprocal?',
            'Yes, each version must point to all others and to itself.',
          ),
        ],
      },
      ar: {
        slug: 'مولد-وسوم-hreflang',
        title: 'مولد وسوم hreflang',
        description:
          'أنشئ وسوم hreflang متبادلة لموقع متعدد اللغات (الفرنسية والعربية والإنجليزية) مع x-default.',
        howTo: 'أدخل رابط كل نسخة لغوية، فتنتج الأداة الوسوم التي توضع في <head> كل نسخة.',
        faq: [
          f('هل نحتاج x-default؟', 'يُنصح به لتحديد النسخة المعروضة عند عدم تطابق اللغة.'),
          f(
            'هل يجب أن تكون الوسوم متبادلة؟',
            'نعم، يجب أن تشير كل نسخة إلى جميع النسخ وإلى نفسها.',
          ),
        ],
      },
    },
  },
  {
    key: 'faq-schema',
    category: 'geo',
    service: 'agence-geo',
    loc: {
      fr: {
        slug: 'generateur-schema-faq',
        title: 'Générateur de données structurées FAQ (JSON-LD)',
        description:
          'Créez le balisage FAQPage de vos questions-réponses, utile au SEO et à la reprise par les moteurs IA.',
        howTo:
          'Ajoutez vos questions et réponses (visibles sur la page) ; copiez le JSON-LD généré dans la page concernée.',
        faq: [
          f(
            'Les questions doivent-elles être visibles ?',
            'Oui : le balisage doit correspondre à un contenu affiché sur la page.',
          ),
          f(
            'Le balisage FAQ aide-t-il les moteurs IA ?',
            'Il rend vos réponses plus faciles à comprendre et à citer, sans garantie d’affichage.',
          ),
        ],
      },
      en: {
        slug: 'faq-schema-generator',
        title: 'FAQ structured data generator (JSON-LD)',
        description:
          'Create FAQPage markup for your Q&A, useful for SEO and for AI engines to reuse your answers.',
        howTo:
          'Add your questions and answers (visible on the page); copy the generated JSON-LD into that page.',
        faq: [
          f('Must questions be visible?', 'Yes: markup must match content displayed on the page.'),
          f(
            'Does FAQ markup help AI engines?',
            'It makes your answers easier to understand and cite, with no guarantee of display.',
          ),
        ],
      },
      ar: {
        slug: 'مولد-بيانات-الاسئلة-الشائعة',
        title: 'مولد البيانات المنظمة للأسئلة الشائعة (JSON-LD)',
        description: 'أنشئ وسوم FAQPage لأسئلتك وأجوبتك، المفيدة للسيو ولمحركات الذكاء الاصطناعي.',
        howTo: 'أضف الأسئلة والأجوبة الظاهرة في الصفحة ثم انسخ JSON-LD المولد.',
        faq: [
          f('هل يجب أن تكون الأسئلة ظاهرة؟', 'نعم، يجب أن تطابق الوسوم محتوى معروضا في الصفحة.'),
          f('هل تساعد محركات الذكاء الاصطناعي؟', 'تجعل أجوبتك أسهل فهما واقتباسا دون ضمان للظهور.'),
        ],
      },
    },
  },
  {
    key: 'local-schema',
    category: 'seo',
    service: 'agence-seo',
    loc: {
      fr: {
        slug: 'generateur-schema-localbusiness',
        title: 'Générateur de données structurées LocalBusiness',
        description:
          'Générez le JSON-LD LocalBusiness de votre entreprise : nom, adresse, téléphone, horaires et zone desservie.',
        howTo:
          'Renseignez les informations exactement comme sur votre fiche Google Business Profile, puis copiez le JSON-LD dans votre site.',
        faq: [
          f(
            'Pourquoi garder les mêmes coordonnées partout ?',
            'La cohérence du nom, de l’adresse et du téléphone renforce la confiance des moteurs de recherche.',
          ),
          f('Où placer ce code ?', 'Sur la page d’accueil ou la page contact.'),
        ],
      },
      en: {
        slug: 'localbusiness-schema-generator',
        title: 'LocalBusiness structured data generator',
        description:
          'Generate your business LocalBusiness JSON-LD: name, address, phone, opening hours and service area.',
        howTo:
          'Enter details exactly as on your Google Business Profile, then copy the JSON-LD into your site.',
        faq: [
          f(
            'Why keep the same details everywhere?',
            'Consistent name, address and phone strengthen search engines’ trust.',
          ),
          f('Where should the code go?', 'On the homepage or contact page.'),
        ],
      },
      ar: {
        slug: 'مولد-بيانات-النشاط-المحلي',
        title: 'مولد البيانات المنظمة للنشاط المحلي',
        description: 'أنشئ JSON-LD لنشاطك: الاسم والعنوان والهاتف والمواعيد ومنطقة الخدمة.',
        howTo: 'أدخل المعلومات كما في ملف Google Business Profile ثم انسخ الكود إلى موقعك.',
        faq: [
          f(
            'لماذا نفس المعلومات في كل مكان؟',
            'انسجام الاسم والعنوان والهاتف يعزز ثقة محركات البحث.',
          ),
          f('أين أضع الكود؟', 'في الصفحة الرئيسية أو صفحة الاتصال.'),
        ],
      },
    },
  },
  {
    key: 'whatsapp-link',
    category: 'business',
    service: 'automatisation-marketing',
    loc: {
      fr: {
        slug: 'generateur-lien-whatsapp',
        title: 'Générateur de lien WhatsApp',
        description:
          'Créez un lien wa.me avec message pré-rempli pour votre site, vos publicités et vos réseaux sociaux.',
        howTo:
          'Saisissez le numéro au format international et le message d’accueil ; copiez le lien ou testez-le directement.',
        faq: [
          f(
            'Quel format de numéro ?',
            'Indicatif pays sans « + » ni zéro initial, par exemple 212612345678.',
          ),
          f(
            'Peut-on suivre les clics ?',
            'Oui, avec un événement de clic dans Google Tag Manager.',
          ),
        ],
      },
      en: {
        slug: 'whatsapp-link-generator',
        title: 'WhatsApp link generator',
        description:
          'Create a wa.me link with a pre-filled message for your website, ads and social media.',
        howTo:
          'Enter the number in international format and the greeting; copy the link or test it directly.',
        faq: [
          f('Which number format?', 'Country code without “+” or leading zero, e.g. 212612345678.'),
          f('Can clicks be tracked?', 'Yes, with a click event in Google Tag Manager.'),
        ],
      },
      ar: {
        slug: 'مولد-رابط-واتساب',
        title: 'مولد رابط واتساب',
        description: 'أنشئ رابط wa.me برسالة جاهزة لموقعك وإعلاناتك وشبكاتك.',
        howTo: 'أدخل الرقم بالصيغة الدولية ورسالة الترحيب، ثم انسخ الرابط أو جربه.',
        faq: [
          f('ما صيغة الرقم؟', 'رمز البلد دون «+» ولا صفر في البداية، مثل 212612345678.'),
          f('هل يمكن تتبع النقرات؟', 'نعم، بحدث نقر في Google Tag Manager.'),
        ],
      },
    },
  },
  {
    key: 'conversion-rate',
    category: 'business',
    service: 'creation-site-web',
    loc: {
      fr: {
        slug: 'calculateur-taux-de-conversion',
        title: 'Calculateur de taux de conversion',
        description:
          'Calculez le taux de conversion de votre site et l’impact d’une amélioration sur vos demandes ou vos ventes.',
        howTo:
          'Indiquez le nombre de visites et de conversions, puis un taux cible : l’outil montre le gain potentiel à trafic constant.',
        faq: [
          f(
            'Qu’est-ce qu’une conversion ?',
            'L’action attendue : demande de devis, appel, achat, inscription.',
          ),
          f(
            'Faut-il plus de trafic ou plus de conversion ?',
            'Souvent, améliorer la conversion coûte moins cher qu’acheter du trafic supplémentaire.',
          ),
        ],
      },
      en: {
        slug: 'conversion-rate-calculator',
        title: 'Conversion rate calculator',
        description:
          'Calculate your website conversion rate and the impact of an improvement on leads or sales.',
        howTo:
          'Enter visits and conversions, then a target rate: the tool shows the potential gain at constant traffic.',
        faq: [
          f(
            'What is a conversion?',
            'The expected action: quote request, call, purchase, sign-up.',
          ),
          f(
            'More traffic or better conversion?',
            'Improving conversion is often cheaper than buying extra traffic.',
          ),
        ],
      },
      ar: {
        slug: 'حاسبة-معدل-التحويل',
        title: 'حاسبة معدل التحويل',
        description: 'احسب معدل تحويل موقعك وأثر تحسينه على الطلبات أو المبيعات.',
        howTo:
          'أدخل عدد الزيارات والتحويلات ثم معدلا مستهدفا، فتعرض الأداة المكسب المحتمل بنفس الزيارات.',
        faq: [
          f('ما هو التحويل؟', 'الإجراء المنتظر: طلب عرض سعر أو مكالمة أو شراء أو تسجيل.'),
          f(
            'زيارات أكثر أم تحويل أفضل؟',
            'غالبا ما يكون تحسين التحويل أقل تكلفة من شراء زيارات إضافية.',
          ),
        ],
      },
    },
  },
  {
    key: 'keyword-density',
    category: 'seo',
    service: 'agence-seo',
    loc: {
      fr: {
        slug: 'compteur-mots-densite-mots-cles',
        title: 'Compteur de mots et densité de mots-clés',
        description:
          'Comptez les mots d’un texte, estimez le temps de lecture et repérez les répétitions excessives.',
        howTo:
          'Collez votre texte et, si vous le souhaitez, le mot-clé principal : l’outil affiche le nombre de mots, le temps de lecture et les termes les plus fréquents.',
        faq: [
          f(
            'Existe-t-il une densité idéale ?',
            'Non. Écrivez pour le lecteur ; l’outil sert surtout à repérer les répétitions artificielles.',
          ),
          f(
            'Le texte est-il envoyé à un serveur ?',
            'Non, l’analyse se fait dans votre navigateur.',
          ),
        ],
      },
      en: {
        slug: 'word-counter-keyword-density',
        title: 'Word counter and keyword density',
        description: 'Count words, estimate reading time and spot excessive repetition.',
        howTo:
          'Paste your text and, optionally, the main keyword: the tool shows word count, reading time and the most frequent terms.',
        faq: [
          f(
            'Is there an ideal density?',
            'No. Write for readers; the tool mainly spots artificial repetition.',
          ),
          f('Is the text sent to a server?', 'No, analysis happens in your browser.'),
        ],
      },
      ar: {
        slug: 'عداد-الكلمات-وكثافة-الكلمات-المفتاحية',
        title: 'عداد الكلمات وكثافة الكلمات المفتاحية',
        description: 'احسب عدد الكلمات وقدّر مدة القراءة واكتشف التكرار المفرط.',
        howTo:
          'ألصق نصك والكلمة المفتاحية إن شئت، فتعرض الأداة عدد الكلمات ومدة القراءة والعبارات الأكثر تكرارا.',
        faq: [
          f('هل توجد كثافة مثالية؟', 'لا، اكتب للقارئ، والأداة تساعد على رصد التكرار المصطنع.'),
          f('هل يُرسل النص إلى خادم؟', 'لا، يتم التحليل في متصفحك.'),
        ],
      },
    },
  },
  {
    key: 'robots-txt',
    category: 'geo',
    service: 'agence-geo',
    loc: {
      fr: {
        slug: 'generateur-robots-txt',
        title: 'Générateur de robots.txt (moteurs de recherche et IA)',
        description:
          'Générez un robots.txt qui autorise ou bloque les moteurs de recherche et les robots des assistants IA (GPTBot, ClaudeBot, PerplexityBot…).',
        howTo:
          'Choisissez les robots autorisés, les répertoires à exclure et l’URL du sitemap ; copiez le fichier généré à la racine de votre site.',
        faq: [
          f(
            'Faut-il bloquer les robots IA ?',
            'C’est un choix : les bloquer réduit la reprise de vos contenus par les assistants, les autoriser favorise votre visibilité GEO.',
          ),
          f(
            'robots.txt protège-t-il des pages privées ?',
            'Non : utilisez une authentification ou un noindex.',
          ),
        ],
      },
      en: {
        slug: 'robots-txt-generator',
        title: 'Robots.txt generator (search and AI bots)',
        description:
          'Generate a robots.txt that allows or blocks search engines and AI assistant crawlers (GPTBot, ClaudeBot, PerplexityBot…).',
        howTo:
          'Choose allowed bots, directories to exclude and the sitemap URL; copy the file to your site root.',
        faq: [
          f(
            'Should I block AI bots?',
            'It is a choice: blocking reduces reuse of your content by assistants, allowing it supports GEO visibility.',
          ),
          f('Does robots.txt protect private pages?', 'No: use authentication or noindex.'),
        ],
      },
      ar: {
        slug: 'مولد-robots-txt',
        title: 'مولد ملف robots.txt (محركات البحث والذكاء الاصطناعي)',
        description:
          'أنشئ ملف robots.txt يسمح أو يمنع محركات البحث وروبوتات مساعدي الذكاء الاصطناعي.',
        howTo:
          'اختر الروبوتات المسموح بها والمجلدات المستثناة ورابط خريطة الموقع، ثم انسخ الملف إلى جذر موقعك.',
        faq: [
          f(
            'هل يجب منع روبوتات الذكاء الاصطناعي؟',
            'هذا اختيار: المنع يقلل استعمال محتواك، والسماح يدعم ظهورك في GEO.',
          ),
          f('هل يحمي robots.txt الصفحات الخاصة؟', 'لا، استعمل المصادقة أو noindex.'),
        ],
      },
    },
  },
  {
    key: 'llms-txt',
    category: 'geo',
    service: 'agence-geo',
    loc: {
      fr: {
        slug: 'generateur-llms-txt',
        title: 'Générateur de fichier llms.txt',
        description:
          'Créez un fichier llms.txt qui présente votre entreprise et vos pages clés aux assistants IA.',
        howTo:
          'Renseignez le nom, la description, les services et les pages importantes ; publiez le fichier à la racine (/llms.txt).',
        faq: [
          f(
            'llms.txt est-il un standard officiel ?',
            'C’est une proposition communautaire, pas encore un standard ; il est simple à publier et sans risque.',
          ),
          f(
            'Que mettre dedans ?',
            'Des informations exactes et vérifiables : activité, zones, pages de référence, contact.',
          ),
        ],
      },
      en: {
        slug: 'llms-txt-generator',
        title: 'llms.txt file generator',
        description:
          'Create an llms.txt file presenting your company and key pages to AI assistants.',
        howTo:
          'Fill in name, description, services and key pages; publish the file at the root (/llms.txt).',
        faq: [
          f(
            'Is llms.txt an official standard?',
            'It is a community proposal, not yet a standard; it is simple and risk-free to publish.',
          ),
          f(
            'What should it contain?',
            'Accurate, verifiable information: activity, areas, reference pages, contact.',
          ),
        ],
      },
      ar: {
        slug: 'مولد-ملف-llms-txt',
        title: 'مولد ملف llms.txt',
        description: 'أنشئ ملف llms.txt يقدم شركتك وصفحاتك الأساسية لمساعدي الذكاء الاصطناعي.',
        howTo: 'أدخل الاسم والوصف والخدمات والصفحات المهمة، ثم انشر الملف في الجذر (/llms.txt).',
        faq: [
          f(
            'هل llms.txt معيار رسمي؟',
            'إنه مقترح مجتمعي وليس معيارا رسميا بعد، ونشره بسيط ودون مخاطر.',
          ),
          f(
            'ماذا أضع فيه؟',
            'معلومات دقيقة وقابلة للتحقق: النشاط والمناطق والصفحات المرجعية ووسائل الاتصال.',
          ),
        ],
      },
    },
  },
  {
    key: 'engagement-rate',
    category: 'social',
    service: 'gestion-reseaux-sociaux',
    loc: {
      fr: {
        slug: 'calculateur-taux-engagement',
        title: 'Calculateur de taux d’engagement',
        description:
          'Calculez le taux d’engagement de vos publications Instagram, Facebook, TikTok ou LinkedIn.',
        howTo:
          'Saisissez likes, commentaires, partages et enregistrements, ainsi que la portée ou le nombre d’abonnés : l’outil donne les deux taux d’engagement.',
        faq: [
          f(
            'Portée ou abonnés ?',
            'Le taux sur la portée mesure mieux la qualité d’une publication ; le taux sur les abonnés permet de comparer des comptes.',
          ),
          f(
            'Quel taux est « bon » ?',
            'Il dépend du réseau, du secteur et de la taille du compte : comparez-vous à vos propres moyennes.',
          ),
        ],
      },
      en: {
        slug: 'engagement-rate-calculator',
        title: 'Engagement rate calculator',
        description:
          'Calculate the engagement rate of your Instagram, Facebook, TikTok or LinkedIn posts.',
        howTo:
          'Enter likes, comments, shares and saves, plus reach or followers: the tool gives both engagement rates.',
        faq: [
          f(
            'Reach or followers?',
            'Rate by reach better measures post quality; rate by followers compares accounts.',
          ),
          f(
            'What is a “good” rate?',
            'It depends on network, industry and account size: compare with your own averages.',
          ),
        ],
      },
      ar: {
        slug: 'حاسبة-معدل-التفاعل',
        title: 'حاسبة معدل التفاعل',
        description: 'احسب معدل التفاعل لمنشوراتك على إنستغرام وفيسبوك وTikTok وLinkedIn.',
        howTo:
          'أدخل الإعجابات والتعليقات والمشاركات والحفظ، والوصول أو عدد المتابعين، فتعطيك الأداة معدلي التفاعل.',
        faq: [
          f(
            'الوصول أم المتابعون؟',
            'المعدل حسب الوصول يقيس جودة المنشور، والمعدل حسب المتابعين يسمح بمقارنة الحسابات.',
          ),
          f('ما هو المعدل الجيد؟', 'يعتمد على الشبكة والقطاع وحجم الحساب: قارن بمتوسطاتك.'),
        ],
      },
    },
  },
  {
    key: 'clv',
    category: 'business',
    service: 'agence-e-commerce',
    loc: {
      fr: {
        slug: 'calculateur-valeur-vie-client',
        title: 'Calculateur de valeur vie client (CLV)',
        description:
          'Estimez la valeur d’un client sur toute la relation pour fixer un coût d’acquisition raisonnable.',
        howTo:
          'Indiquez le panier moyen, la fréquence d’achat annuelle, la durée de la relation et la marge : l’outil calcule la CLV et le coût d’acquisition maximal.',
        faq: [
          f(
            'À quoi sert la CLV ?',
            'À décider combien investir pour acquérir un client sans perdre d’argent.',
          ),
          f(
            'Comment estimer la durée de relation ?',
            'À partir de votre historique clients ; à défaut, restez prudent.',
          ),
        ],
      },
      en: {
        slug: 'customer-lifetime-value-calculator',
        title: 'Customer lifetime value (CLV) calculator',
        description:
          'Estimate a customer’s value over the whole relationship to set a sensible acquisition cost.',
        howTo:
          'Enter average order value, yearly purchase frequency, relationship length and margin: the tool calculates CLV and maximum acquisition cost.',
        faq: [
          f(
            'What is CLV for?',
            'To decide how much to invest to acquire a customer without losing money.',
          ),
          f(
            'How do I estimate relationship length?',
            'From your customer history; otherwise stay conservative.',
          ),
        ],
      },
      ar: {
        slug: 'حاسبة-القيمة-الدائمة-للعميل',
        title: 'حاسبة القيمة الدائمة للعميل',
        description: 'قدّر قيمة العميل طوال العلاقة لتحديد تكلفة اكتساب معقولة.',
        howTo:
          'أدخل متوسط السلة وتكرار الشراء السنوي ومدة العلاقة والهامش، فتحسب الأداة القيمة الدائمة والحد الأقصى لتكلفة الاكتساب.',
        faq: [
          f('ما فائدة هذه القيمة؟', 'تحديد المبلغ الذي يمكن استثماره لاكتساب عميل دون خسارة.'),
          f('كيف أقدر مدة العلاقة؟', 'من تاريخ عملائك، وإلا فكن حذرا.'),
        ],
      },
    },
  },
  {
    key: 'geo-checklist',
    category: 'geo',
    service: 'agence-geo',
    loc: {
      fr: {
        slug: 'audit-geo-checklist',
        title: 'Auto-diagnostic GEO : votre entreprise est-elle prête pour les moteurs IA ?',
        description:
          'Évaluez en 2 minutes votre préparation à la visibilité dans ChatGPT, Gemini, Perplexity et Copilot.',
        howTo:
          'Cochez les éléments déjà en place : l’outil calcule un score et liste les priorités. Ce n’est pas une mesure de votre visibilité réelle.',
        faq: [
          f(
            'Le score mesure-t-il ma présence dans ChatGPT ?',
            'Non : il évalue les fondations. La présence réelle se mesure en interrogeant les assistants (relevés ou API).',
          ),
          f(
            'Par quoi commencer ?',
            'Informations d’entreprise cohérentes, pages de référence claires et réponses directes aux questions de vos clients.',
          ),
        ],
      },
      en: {
        slug: 'geo-readiness-checklist',
        title: 'GEO self-assessment: is your business ready for AI engines?',
        description:
          'Assess in 2 minutes how ready you are to be visible in ChatGPT, Gemini, Perplexity and Copilot.',
        howTo:
          'Tick what is already in place: the tool calculates a score and lists priorities. It does not measure your actual visibility.',
        faq: [
          f(
            'Does the score measure my presence in ChatGPT?',
            'No: it assesses foundations. Real presence is measured by querying the assistants (manual checks or API).',
          ),
          f(
            'Where should I start?',
            'Consistent business information, clear reference pages and direct answers to customer questions.',
          ),
        ],
      },
      ar: {
        slug: 'تشخيص-جاهزية-geo',
        title: 'تشخيص ذاتي GEO: هل شركتك جاهزة لمحركات الذكاء الاصطناعي؟',
        description: 'قيّم في دقيقتين جاهزيتك للظهور في ChatGPT وGemini وPerplexity وCopilot.',
        howTo:
          'ضع علامة على العناصر المتوفرة، فتحسب الأداة نتيجة وتعرض الأولويات. لا تقيس ظهورك الفعلي.',
        faq: [
          f(
            'هل تقيس النتيجة حضوري في ChatGPT؟',
            'لا، تقيّم الأسس فقط، والحضور الفعلي يُقاس بمساءلة المساعدات.',
          ),
          f(
            'من أين أبدأ؟',
            'معلومات شركة منسجمة وصفحات مرجعية واضحة وأجوبة مباشرة عن أسئلة عملائك.',
          ),
        ],
      },
    },
  },
]

export const toolBySlug = (locale: Locale, slug: string) =>
  TOOLS.find((t) => t.loc[locale].slug === slug)
export const toolPath = (locale: Locale, t: ToolDef) =>
  `/${locale}/${TOOLS_SECTION[locale]}/${t.loc[locale].slug}`
