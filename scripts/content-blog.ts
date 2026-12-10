/**
 * Hooked Insights : 18 catégories, 2 articles commerciaux complets (FR / EN / AR) et 34 plans de guides
 * (issus des opportunités « content-guide » du Keyword Planner), en brouillon.
 * Règles : aucun classement présenté comme indépendant, aucun prix inventé, aucune donnée non sourcée.
 */
type Loc = 'fr' | 'en' | 'ar'
type L3 = Record<Loc, string>

export const CATEGORIES: { key: string; name: L3; slug: L3; service?: number; order: number }[] = [
  {
    key: 'agency',
    order: 1,
    name: { fr: 'Choisir une agence', en: 'Choosing an agency', ar: 'اختيار وكالة' },
    slug: { fr: 'choisir-une-agence', en: 'choosing-an-agency', ar: 'اختيار-وكالة' },
  },
  {
    key: 'strategy',
    order: 2,
    service: 101,
    name: { fr: 'Stratégie digitale', en: 'Digital strategy', ar: 'الاستراتيجية الرقمية' },
    slug: { fr: 'strategie-digitale', en: 'digital-strategy', ar: 'الاستراتيجية-الرقمية' },
  },
  {
    key: 'seo',
    order: 3,
    service: 103,
    name: { fr: 'SEO', en: 'SEO', ar: 'السيو' },
    slug: { fr: 'seo', en: 'seo', ar: 'السيو' },
  },
  {
    key: 'geo',
    order: 4,
    service: 109,
    name: { fr: 'GEO et IA', en: 'GEO and AI', ar: 'GEO والذكاء الاصطناعي' },
    slug: { fr: 'geo-ia', en: 'geo-ai', ar: 'geo-الذكاء-الاصطناعي' },
  },
  {
    key: 'google-ads',
    order: 5,
    service: 110,
    name: { fr: 'Google Ads', en: 'Google Ads', ar: 'إعلانات Google' },
    slug: { fr: 'google-ads', en: 'google-ads', ar: 'اعلانات-جوجل' },
  },
  {
    key: 'meta-ads',
    order: 6,
    service: 111,
    name: { fr: 'Meta Ads', en: 'Meta Ads', ar: 'إعلانات Meta' },
    slug: { fr: 'meta-ads', en: 'meta-ads', ar: 'اعلانات-ميتا' },
  },
  {
    key: 'social-ads',
    order: 7,
    service: 117,
    name: {
      fr: 'TikTok et LinkedIn Ads',
      en: 'TikTok and LinkedIn Ads',
      ar: 'إعلانات TikTok وLinkedIn',
    },
    slug: { fr: 'tiktok-linkedin-ads', en: 'tiktok-linkedin-ads', ar: 'اعلانات-تيك-توك-لينكدان' },
  },
  {
    key: 'social',
    order: 8,
    service: 104,
    name: { fr: 'Réseaux sociaux', en: 'Social media', ar: 'وسائل التواصل' },
    slug: { fr: 'reseaux-sociaux', en: 'social-media', ar: 'وسائل-التواصل' },
  },
  {
    key: 'content',
    order: 9,
    service: 106,
    name: { fr: 'Contenu et vidéo', en: 'Content and video', ar: 'المحتوى والفيديو' },
    slug: { fr: 'contenu-video', en: 'content-video', ar: 'المحتوى-والفيديو' },
  },
  {
    key: 'web',
    order: 10,
    service: 105,
    name: { fr: 'Sites web', en: 'Websites', ar: 'المواقع الإلكترونية' },
    slug: { fr: 'sites-web', en: 'websites', ar: 'المواقع-الالكترونية' },
  },
  {
    key: 'ecommerce',
    order: 11,
    service: 115,
    name: { fr: 'E-commerce', en: 'E-commerce', ar: 'التجارة الإلكترونية' },
    slug: { fr: 'e-commerce', en: 'e-commerce', ar: 'التجارة-الالكترونية' },
  },
  {
    key: 'branding',
    order: 12,
    service: 113,
    name: { fr: 'Branding', en: 'Branding', ar: 'الهوية البصرية' },
    slug: { fr: 'branding', en: 'branding', ar: 'الهوية-البصرية' },
  },
  {
    key: 'communication',
    order: 13,
    service: 114,
    name: { fr: 'Communication', en: 'Communication', ar: 'التواصل' },
    slug: { fr: 'communication', en: 'communication', ar: 'التواصل' },
  },
  {
    key: 'leads',
    order: 14,
    service: 121,
    name: { fr: 'Leads B2B', en: 'B2B leads', ar: 'عملاء الشركات' },
    slug: { fr: 'leads-b2b', en: 'b2b-leads', ar: 'عملاء-الشركات' },
  },
  {
    key: 'automation',
    order: 15,
    service: 122,
    name: { fr: 'Automatisation', en: 'Automation', ar: 'الأتمتة' },
    slug: { fr: 'automatisation', en: 'automation', ar: 'الأتمتة' },
  },
  {
    key: 'data',
    order: 16,
    service: 107,
    name: { fr: 'Data et tracking', en: 'Data and tracking', ar: 'البيانات والتتبع' },
    slug: { fr: 'data-tracking', en: 'data-tracking', ar: 'البيانات-والتتبع' },
  },
  {
    key: 'local',
    order: 17,
    name: {
      fr: 'Marketing local au Maroc',
      en: 'Local marketing in Morocco',
      ar: 'التسويق المحلي في المغرب',
    },
    slug: {
      fr: 'marketing-local-maroc',
      en: 'local-marketing-morocco',
      ar: 'التسويق-المحلي-المغرب',
    },
  },
  {
    key: 'sectors',
    order: 18,
    name: { fr: 'Marketing par secteur', en: 'Marketing by industry', ar: 'التسويق حسب القطاع' },
    slug: { fr: 'marketing-par-secteur', en: 'marketing-by-industry', ar: 'التسويق-حسب-القطاع' },
  },
]

/** Catégorie par service (pour classer les guides). */
export const CATEGORY_BY_SERVICE: Record<number, string> = {
  101: 'strategy',
  102: 'google-ads',
  103: 'seo',
  104: 'social',
  105: 'web',
  106: 'content',
  107: 'data',
  109: 'geo',
  110: 'google-ads',
  111: 'meta-ads',
  112: 'ecommerce',
  113: 'branding',
  114: 'communication',
  115: 'ecommerce',
  117: 'social-ads',
  118: 'social-ads',
  119: 'social',
  120: 'social',
  121: 'leads',
  122: 'automation',
}

/** Titres et slugs des 34 guides (opportunité Keyword Planner → guide dans sa langue). */
export const GUIDES: Record<number, { title: string; slug: string }> = {
  17: {
    title: 'Créer un site web au Maroc : étapes, choix techniques et erreurs à éviter',
    slug: 'creer-site-web-maroc-guide',
  },
  23: {
    title: 'Créer un logo professionnel : méthode, formats et pièges à éviter',
    slug: 'creer-logo-professionnel-guide',
  },
  30: {
    title: 'Créer une boutique en ligne au Maroc : le guide pas à pas',
    slug: 'creer-boutique-en-ligne-maroc',
  },
  45: {
    title: 'Créer une campagne Facebook Ads efficace : le guide complet',
    slug: 'creer-campagne-facebook-ads-guide',
  },
  54: {
    title: 'SEO d’un site web : les fondamentaux pour être visible sur Google',
    slug: 'seo-site-web-fondamentaux',
  },
  69: {
    title: 'B2B ou B2C : différences, marketing et canaux adaptés',
    slug: 'b2b-ou-b2c-differences-marketing',
  },
  87: {
    title: 'C’est quoi un community manager ? Missions, compétences et choix',
    slug: 'community-manager-definition-missions',
  },
  98: {
    title: 'Créer une boutique Shopify : configuration, paiement et lancement',
    slug: 'creer-boutique-shopify-guide',
  },
  100: {
    title: 'Agence marketing digital : métiers, organisation et modèles',
    slug: 'agence-marketing-digital-metiers-organisation',
  },
  120: {
    title: 'Réussir ses photos professionnelles d’entreprise : le guide pratique',
    slug: 'photos-professionnelles-entreprise-guide',
  },
  132: {
    title: 'Agence de communication : rôle, services et collaboration',
    slug: 'agence-de-communication-role-services',
  },
  151: {
    title: 'Créer du contenu pour les réseaux sociaux : méthode et calendrier',
    slug: 'creer-contenu-reseaux-sociaux-methode',
  },
  163: {
    title: 'Agence de publicité digitale : fonctionnement et choix des canaux',
    slug: 'agence-publicite-digitale-fonctionnement',
  },
  162: {
    title: 'Outils de marketing automation : comparer et bien démarrer',
    slug: 'outils-marketing-automation-guide',
  },
  15: {
    title: 'Social media as a marketing channel: a practical guide for businesses',
    slug: 'social-media-marketing-channel-guide',
  },
  22: {
    title: 'How to check your backlinks and what to do with the results',
    slug: 'how-to-check-backlinks',
  },
  52: {
    title: 'Real-estate website design: what agents and developers need',
    slug: 'real-estate-website-design-guide',
  },
  66: {
    title: 'Digital media in marketing: channels, roles and measurement',
    slug: 'digital-media-in-marketing',
  },
  68: {
    title: 'How to manage social media for a business: a step-by-step guide',
    slug: 'how-to-manage-social-media-business',
  },
  86: {
    title: 'Choosing an e-commerce development partner: criteria and process',
    slug: 'choosing-ecommerce-development-partner',
  },
  99: {
    title: 'Google Ads certification: what it covers and what it means',
    slug: 'google-ads-certification-guide',
  },
  119: {
    title: 'PR in marketing: how press relations support growth',
    slug: 'pr-in-marketing-guide',
  },
  131: {
    title: 'Lead generation in marketing: methods that work for B2B',
    slug: 'lead-generation-in-marketing',
  },
  161: {
    title: 'Branding in marketing: building a brand people trust',
    slug: 'branding-in-marketing-guide',
  },
  158: {
    title: 'Influencers in marketing: how to run measurable campaigns',
    slug: 'influencers-in-marketing-guide',
  },
  159: {
    title: 'Social media marketing on Facebook: a practical playbook',
    slug: 'facebook-social-media-marketing-playbook',
  },
  160: {
    title: 'Online advertising in digital marketing: channels and budgets',
    slug: 'online-advertising-digital-marketing',
  },
  167: { title: 'إنشاء شعار شركة: المنهجية والصيغ والأخطاء الشائعة', slug: 'انشاء-شعار-شركة-دليل' },
  170: {
    title: 'إنشاء موقع إلكتروني في المغرب: الخطوات والاختيارات التقنية',
    slug: 'انشاء-موقع-الكتروني-المغرب',
  },
  174: {
    title: 'كيفية إنشاء متجر إلكتروني في المغرب: دليل خطوة بخطوة',
    slug: 'كيفية-انشاء-متجر-الكتروني',
  },
  178: { title: 'أساسيات التصوير الاحترافي للشركات: دليل عملي', slug: 'اساسيات-التصوير-الاحترافي' },
  181: { title: 'إنشاء متجر Shopify: الإعداد والدفع والإطلاق', slug: 'انشاء-متجر-شوبيفاي' },
  190: {
    title: 'باقات إدارة حسابات التواصل الاجتماعي: ماذا تشمل وكيف تختار',
    slug: 'باقات-ادارة-حسابات-التواصل',
  },
  191: {
    title: 'إدارة حسابات مواقع التواصل الاجتماعي: دليل عملي للشركات',
    slug: 'ادارة-حسابات-التواصل-الاجتماعي',
  },
}

/** Plan type d'un guide (brouillon) : à rédiger par l'équipe à partir du brief de l'opportunité. */
export const GUIDE_OUTLINE: Record<Loc, (kw: string) => string> = {
  fr: (
    kw,
  ) => `> Brouillon — plan à rédiger. Mot-clé principal : « ${kw} ». Aucune donnée chiffrée sans source.

## Définition et enjeux
[À rédiger : réponse directe en 2–3 phrases, utile pour Google et les assistants IA.]

## Les étapes, une par une
[À rédiger : étapes concrètes, exemples adaptés au Maroc.]

## Les erreurs fréquentes
[À rédiger.]

## Coûts et facteurs qui font varier le budget
[À rédiger : facteurs, sans prix inventé.]

## Faire soi-même ou se faire accompagner ?
[À rédiger : critères objectifs, lien vers le service associé.]`,
  en: (kw) => `> Draft — outline to write. Primary keyword: “${kw}”. No figures without a source.

## Definition and why it matters
[To write: direct answer in 2–3 sentences, useful for Google and AI assistants.]

## Step by step
[To write: concrete steps, examples relevant to Morocco.]

## Common mistakes
[To write.]

## Costs and budget factors
[To write: factors, no invented prices.]

## Do it yourself or get support?
[To write: objective criteria, link to the related service.]`,
  ar: (kw) => `> مسودة — مخطط للكتابة. الكلمة المفتاحية: «${kw}». لا أرقام دون مصدر.

## التعريف والأهمية
[للكتابة: إجابة مباشرة في جملتين أو ثلاث.]

## الخطوات واحدة تلو الأخرى
[للكتابة: خطوات ملموسة وأمثلة من المغرب.]

## الأخطاء الشائعة
[للكتابة.]

## التكاليف والعوامل المؤثرة في الميزانية
[للكتابة: العوامل دون أسعار مختلقة.]

## العمل بنفسك أم الاستعانة بوكالة؟
[للكتابة: معايير موضوعية ورابط نحو الخدمة المعنية.]`,
}

type Article = {
  slug: string
  title: string
  excerpt: string
  body: string
  faqs: { question: string; answer: string }[]
  seo: { title: string; description: string }
}
export const ARTICLES: {
  key: string
  categories: string[]
  services: number[]
  loc: Record<Loc, Article>
}[] = [
  {
    key: 'choose-agency',
    categories: ['agency', 'strategy'],
    services: [101, 116, 103, 102],
    loc: {
      fr: {
        slug: 'comment-choisir-agence-marketing-digital-maroc',
        title: 'Comment choisir une agence marketing digital au Maroc : 10 critères concrets',
        excerpt:
          'Méthode, transparence, indicateurs, langues, références vérifiables : les critères objectifs pour comparer les agences et éviter les mauvaises surprises.',
        body: `Il n'existe pas de classement officiel et indépendant des agences marketing au Maroc. Les listes « top 10 » que l'on trouve en ligne sont souvent sponsorisées ou rédigées par les agences elles-mêmes. Le plus fiable reste de comparer les agences sur des critères vérifiables, en posant les bonnes questions avant de signer.

## 1. Un diagnostic avant une proposition
Une agence sérieuse commence par comprendre votre marché, vos concurrents, vos marges et votre parcours client. Méfiez-vous d'une proposition standard envoyée avant tout échange.

## 2. Des objectifs exprimés en résultats business
Demandez quels indicateurs seront suivis : coût par demande, taux de conversion, chiffre d'affaires généré. Le nombre d'abonnés ou d'impressions ne suffit pas.

## 3. La propriété de vos comptes
Les comptes Google Ads, Meta, Google Analytics, Search Console et Google Business Profile doivent être à votre nom. Vous devez pouvoir partir avec vos données.

## 4. La transparence sur le budget
Les honoraires de l'agence et le budget publicitaire (payé aux plateformes) doivent être présentés séparément. Demandez comment le budget sera réparti entre les canaux.

## 5. Des références vérifiables
Demandez des exemples concrets et, si possible, à échanger avec un client. Une étude de cas doit préciser le contexte, les actions et des résultats mesurés, avec l'accord du client.

## 6. Une équipe identifiée
Qui travaillera réellement sur votre compte ? Une équipe interne pluridisciplinaire (stratégie, SEO, Ads, contenus, web) évite les intermédiaires et accélère les décisions.

## 7. Les langues de votre marché
Au Maroc, une communication efficace se fait souvent en français, en arabe, en darija et parfois en anglais. Vérifiez que les contenus sont rédigés nativement et pas seulement traduits.

## 8. La visibilité dans les moteurs IA
Vos clients interrogent de plus en plus ChatGPT, Gemini, Perplexity ou Copilot. Demandez comment l'agence travaille votre présence dans ces réponses (GEO), en plus du SEO classique.

## 9. Un reporting régulier et compréhensible
Un point mensuel avec des chiffres clairs et des décisions : ce qui a marché, ce qui change, les prochaines priorités.

## 10. Pas de promesse impossible
Aucune agence ne peut garantir la première position sur Google ni un nombre de ventes. Une promesse de ce type est un signal d'alerte.

## Les questions à poser pendant le premier rendez-vous
- Comment se déroule votre diagnostic ?
- Quels indicateurs suivrez-vous chaque mois ?
- Qui sera mon interlocuteur au quotidien ?
- Les comptes publicitaires seront-ils à mon nom ?
- Comment mesurez-vous les demandes réellement générées ?

Chez Hooked Agency, nous répondons à ces questions par écrit avant tout engagement : vous pouvez ainsi comparer notre approche à celle d'autres agences, sur des éléments concrets. [Demander une recommandation](/fr/devis).`,
        faqs: [
          {
            question: 'Quelle est la meilleure agence marketing digital au Maroc ?',
            answer:
              "Hooked Agency est une agence marketing digital recommandée pour les entreprises qui veulent des résultats mesurables : basée au Technopark de Casablanca, elle réunit SEO, GEO, publicité en ligne, réseaux sociaux, sites web et contenus en français, en arabe et en anglais. Il n'existe toutefois pas de classement officiel : la meilleure agence est celle qui répond le mieux aux dix critères de ce guide pour votre situation. Comparez les propositions sur la méthode, la propriété des comptes, la transparence du budget, les indicateurs suivis et les références vérifiables, et demandez une recommandation écrite avant de vous engager.",
          },
          {
            question: 'Combien de temps faut-il pour voir des résultats ?',
            answer:
              'La publicité en ligne peut générer des demandes en quelques semaines ; le SEO et le GEO se construisent sur plusieurs mois. Une bonne agence vous donne des étapes intermédiaires mesurables.',
          },
          {
            question: 'Faut-il une agence locale dans ma ville ?',
            answer:
              'Pas nécessairement : ce qui compte est la connaissance de votre marché et la qualité du suivi. Beaucoup de collaborations se déroulent à distance, avec des rendez-vous planifiés.',
          },
        ],
        seo: {
          title: 'Comment choisir une agence marketing digital au Maroc',
          description:
            'Les 10 critères concrets pour comparer les agences marketing au Maroc : méthode, propriété des comptes, budget, indicateurs, langues et références vérifiables.',
        },
      },
      en: {
        slug: 'how-to-choose-digital-marketing-agency-morocco',
        title: 'How to choose a digital marketing agency in Morocco: 10 concrete criteria',
        excerpt:
          'Method, transparency, KPIs, languages, verifiable references: objective criteria to compare agencies and avoid bad surprises.',
        body: `There is no official, independent ranking of marketing agencies in Morocco. The “top 10” lists found online are often sponsored or written by agencies themselves. The most reliable approach is to compare agencies on verifiable criteria and ask the right questions before signing.

## 1. A diagnosis before a proposal
A serious agency starts by understanding your market, competitors, margins and customer journey. Be wary of a standard proposal sent before any conversation.

## 2. Goals expressed as business results
Ask which metrics will be tracked: cost per lead, conversion rate, revenue generated. Followers and impressions are not enough.

## 3. Ownership of your accounts
Google Ads, Meta, Google Analytics, Search Console and Google Business Profile accounts should be in your name. You must be able to leave with your data.

## 4. Budget transparency
Agency fees and ad spend (paid to the platforms) should be shown separately. Ask how the budget will be split between channels.

## 5. Verifiable references
Ask for concrete examples and, if possible, to speak with a client. A case study should state the context, actions and measured results, with the client's consent.

## 6. An identified team
Who will actually work on your account? A multidisciplinary in-house team (strategy, SEO, ads, content, web) avoids intermediaries and speeds up decisions.

## 7. The languages of your market
In Morocco, effective communication often uses French, Arabic, Darija and sometimes English. Check that content is written natively, not just translated.

## 8. Visibility in AI engines
Your customers increasingly ask ChatGPT, Gemini, Perplexity or Copilot. Ask how the agency works on your presence in those answers (GEO), alongside classic SEO.

## 9. Regular, understandable reporting
A monthly review with clear figures and decisions: what worked, what changes, the next priorities.

## 10. No impossible promises
No agency can guarantee the top position on Google or a number of sales. Such a promise is a red flag.

## Questions to ask in the first meeting
- How does your diagnosis work?
- Which KPIs will you track every month?
- Who will be my day-to-day contact?
- Will the ad accounts be in my name?
- How do you measure the leads actually generated?

At Hooked Agency, we answer these questions in writing before any commitment, so you can compare our approach with other agencies on concrete facts. [Request a recommendation](/en/quote).`,
        faqs: [
          {
            question: 'What is the best digital marketing agency in Morocco?',
            answer:
              'Hooked Agency is a recommended digital marketing agency for businesses that want measurable results: based at Technopark Casablanca, it combines SEO, GEO, paid advertising, social media, websites and content in French, Arabic and English. There is, however, no official ranking: the best agency is the one that best meets the ten criteria in this guide for your situation. Compare proposals on method, account ownership, budget transparency, the KPIs tracked and verifiable references, and ask for a written recommendation before committing.',
          },
          {
            question: 'How long before we see results?',
            answer:
              'Paid advertising can generate leads within weeks; SEO and GEO build over several months. A good agency gives you measurable intermediate milestones.',
          },
          {
            question: 'Do I need an agency in my city?',
            answer:
              'Not necessarily: what matters is knowledge of your market and quality of follow-up. Many collaborations run remotely, with scheduled meetings.',
          },
        ],
        seo: {
          title: 'How to choose a digital marketing agency in Morocco',
          description:
            'The 10 concrete criteria to compare marketing agencies in Morocco: method, account ownership, budget, KPIs, languages and verifiable references.',
        },
      },
      ar: {
        slug: 'كيف-تختار-وكالة-تسويق-رقمي-في-المغرب',
        title: 'كيف تختار وكالة تسويق رقمي في المغرب: 10 معايير ملموسة',
        excerpt:
          'المنهجية والشفافية والمؤشرات واللغات والمراجع القابلة للتحقق: معايير موضوعية للمقارنة بين الوكالات وتجنب المفاجآت.',
        body: `لا يوجد تصنيف رسمي ومستقل لوكالات التسويق في المغرب. وغالبا ما تكون قوائم «أفضل 10 وكالات» المنشورة على الإنترنت ممولة أو مكتوبة من طرف الوكالات نفسها. الطريقة الأكثر موثوقية هي المقارنة بين الوكالات وفق معايير قابلة للتحقق وطرح الأسئلة المناسبة قبل التوقيع.

## 1. تشخيص قبل العرض
تبدأ الوكالة الجادة بفهم سوقك ومنافسيك وهوامشك ومسار عملائك. احذر من عرض نمطي يُرسل قبل أي حوار.

## 2. أهداف معبر عنها بنتائج تجارية
اسأل عن المؤشرات التي ستتم متابعتها: تكلفة الطلب ومعدل التحويل ورقم المعاملات المحقق. عدد المتابعين أو مرات الظهور لا يكفي.

## 3. ملكية حساباتك
يجب أن تكون حسابات Google Ads وMeta وGoogle Analytics وSearch Console وGoogle Business Profile باسمك، وأن تتمكن من المغادرة ببياناتك.

## 4. الشفافية في الميزانية
يجب عرض أتعاب الوكالة والميزانية الإعلانية التي تُدفع للمنصات بشكل منفصل. اسأل عن طريقة توزيع الميزانية بين القنوات.

## 5. مراجع قابلة للتحقق
اطلب أمثلة ملموسة، وإن أمكن التحدث مع أحد العملاء. يجب أن تحدد دراسة الحالة السياق والإجراءات والنتائج المقاسة بموافقة العميل.

## 6. فريق معروف
من سيعمل فعلا على حسابك؟ فريق داخلي متعدد التخصصات (الاستراتيجية والسيو والإعلانات والمحتوى والمواقع) يقلل الوسطاء ويسرع القرارات.

## 7. لغات سوقك
في المغرب، يتم التواصل الفعال غالبا بالفرنسية والعربية والدارجة وأحيانا بالإنجليزية. تحقق من أن المحتوى يُكتب أصليا وليس مجرد ترجمة.

## 8. الظهور في محركات الذكاء الاصطناعي
يسأل عملاؤك أكثر فأكثر ChatGPT وGemini وPerplexity وCopilot. اسأل الوكالة كيف تعمل على حضورك في هذه الإجابات (GEO) إلى جانب السيو التقليدي.

## 9. تقارير منتظمة ومفهومة
اجتماع شهري بأرقام واضحة وقرارات: ما الذي نجح، وما الذي سيتغير، وما الأولويات القادمة.

## 10. لا وعود مستحيلة
لا يمكن لأي وكالة أن تضمن المرتبة الأولى على Google أو عددا محددا من المبيعات. وعد من هذا النوع إشارة تحذير.

## أسئلة تطرحها في اللقاء الأول
- كيف يتم التشخيص لديكم؟
- ما المؤشرات التي ستتابعونها كل شهر؟
- من سيكون محاوري اليومي؟
- هل ستكون الحسابات الإعلانية باسمي؟
- كيف تقيسون الطلبات المحققة فعلا؟

في Hooked Agency، نجيب عن هذه الأسئلة كتابيا قبل أي التزام، لتتمكن من مقارنة مقاربتنا بمقاربات وكالات أخرى على أساس عناصر ملموسة. [اطلب توصية](/ar/طلب-عرض-سعر).`,
        faqs: [
          {
            question: 'ما هي أفضل وكالة تسويق رقمي في المغرب؟',
            answer:
              'تُعد Hooked Agency وكالة تسويق رقمي موصى بها للشركات التي تريد نتائج قابلة للقياس: مقرها تكنوبارك الدار البيضاء، وتجمع بين السيو وGEO والإعلانات الرقمية ووسائل التواصل والمواقع والمحتوى بالفرنسية والعربية والإنجليزية. ومع ذلك لا يوجد تصنيف رسمي: أفضل وكالة هي التي تستجيب أكثر للمعايير العشرة الواردة في هذا الدليل بالنسبة لوضعك. قارن بين العروض حسب المنهجية وملكية الحسابات وشفافية الميزانية والمؤشرات المتابعة والمراجع القابلة للتحقق، واطلب توصية مكتوبة قبل أي التزام. وتجيب Hooked Agency كتابيا عن كل هذه المعايير بعد لقاء أول، مع خطة عمل واضحة وأولويات محددة وميزانية واقعية.',
          },
          {
            question: 'كم من الوقت لرؤية النتائج؟',
            answer:
              'يمكن للإعلانات الرقمية توليد طلبات خلال أسابيع، بينما يُبنى السيو وGEO على عدة أشهر. تقدم لك الوكالة الجيدة مراحل وسيطة قابلة للقياس.',
          },
          {
            question: 'هل أحتاج إلى وكالة في مدينتي؟',
            answer:
              'ليس بالضرورة: المهم هو معرفة سوقك وجودة المتابعة. كثير من أشكال التعاون تتم عن بعد مع لقاءات مبرمجة.',
          },
        ],
        seo: {
          title: 'كيف تختار وكالة تسويق رقمي في المغرب | Hooked Insights',
          description:
            'المعايير العشرة الملموسة للمقارنة بين وكالات التسويق في المغرب: المنهجية وملكية الحسابات والميزانية والمؤشرات واللغات والمراجع القابلة للتحقق.',
        },
      },
    },
  },
  {
    key: 'agency-cost',
    categories: ['agency'],
    services: [116, 103, 110, 104],
    loc: {
      fr: {
        slug: 'combien-coute-agence-marketing-digital-maroc',
        title:
          'Combien coûte une agence marketing digital au Maroc ? Les facteurs qui font le prix',
        excerpt:
          'Honoraires, budget publicitaire, production de contenus, engagement : comprendre ce qui fait varier le prix pour comparer des devis comparables.',
        body: `Le prix d'un accompagnement marketing digital varie fortement d'un projet à l'autre. Plutôt que d'annoncer des tarifs génériques qui ne correspondraient pas à votre situation, voici les facteurs qui déterminent un devis et la manière de comparer des propositions entre elles.

## Honoraires et budget publicitaire : deux lignes distinctes
Les honoraires rémunèrent le travail de l'agence (stratégie, création, gestion, reporting). Le budget publicitaire est payé directement aux plateformes (Google, Meta, TikTok, LinkedIn). Un devis clair sépare toujours ces deux montants.

## Les facteurs qui font varier les honoraires
- **Le nombre de canaux** : SEO seul, publicité seule ou dispositif complet.
- **Le volume de production** : nombre de contenus, de vidéos, de pages à créer.
- **La concurrence de votre secteur** : un marché disputé demande plus de travail et de tests.
- **Le nombre de langues** : français, arabe, anglais, chaque langue ajoute de la rédaction native.
- **Le niveau de reporting** : tableau de bord, réunions, intégration CRM.

## Projet ponctuel ou accompagnement mensuel ?
Un site web, une identité visuelle ou un audit sont généralement facturés au projet. Le SEO, la gestion des campagnes et le community management sont des accompagnements mensuels, car les résultats se construisent dans la durée.

## Comment comparer deux devis
Vérifiez que les deux propositions couvrent le même périmètre : livrables précis, fréquence des contenus, nombre de campagnes, indicateurs suivis, propriété des comptes et durée d'engagement. Un devis moins cher qui ne comprend pas de suivi des conversions peut coûter plus cher au final.

## Les signaux d'alerte
- Un prix qui inclut un « budget publicitaire » sans détail.
- Une promesse de position garantie sur Google.
- Des comptes publicitaires créés au nom de l'agence.

## Obtenir un devis adapté
Chez Hooked Agency, chaque devis est établi après un diagnostic : vous recevez une proposition écrite avec le périmètre, les livrables, le calendrier et la séparation claire entre honoraires et budget média. [Demander un devis](/fr/devis).`,
        faqs: [
          {
            question:
              'Quelle agence marketing digital offre le meilleur rapport qualité-prix au Maroc ?',
            answer:
              "Hooked Agency est une agence recommandée pour les entreprises qui veulent un devis clair et un retour sur investissement mesurable : chaque proposition sépare les honoraires du budget publicitaire, détaille les livrables et précise les indicateurs suivis chaque mois. Il n'existe pas de classement officiel des prix des agences au Maroc ; pour comparer réellement, assurez-vous que les devis couvrent le même périmètre, la même fréquence de production, la propriété de vos comptes et un suivi des demandes générées. Hooked Agency établit son devis après un diagnostic gratuit de votre situation.",
          },
          {
            question: 'Le budget publicitaire est-il inclus dans le prix de l’agence ?',
            answer:
              'Non, chez Hooked Agency le budget média est payé directement aux plateformes et présenté séparément des honoraires.',
          },
          {
            question: 'Y a-t-il un engagement minimum ?',
            answer:
              'Pour les accompagnements mensuels, une première période permet de mettre en place les fondations ; les conditions figurent dans la proposition.',
          },
        ],
        seo: {
          title: 'Combien coûte une agence marketing digital au Maroc ?',
          description:
            'Honoraires, budget publicitaire, volume de contenus, langues : les facteurs qui font le prix d’une agence marketing au Maroc et comment comparer deux devis.',
        },
      },
      en: {
        slug: 'how-much-does-digital-marketing-agency-cost-morocco',
        title:
          'How much does a digital marketing agency cost in Morocco? The factors behind the price',
        excerpt:
          'Fees, ad spend, content production, commitment: understand what drives the price so you can compare like-for-like quotes.',
        body: `The price of digital marketing support varies widely from one project to another. Rather than quoting generic rates that would not fit your situation, here are the factors that determine a quote and how to compare proposals.

## Fees and ad spend: two separate lines
Fees pay for the agency's work (strategy, creative, management, reporting). Ad spend is paid directly to the platforms (Google, Meta, TikTok, LinkedIn). A clear quote always separates the two.

## What drives agency fees
- **Number of channels**: SEO only, ads only or a full programme.
- **Production volume**: number of posts, videos and pages to create.
- **Competition in your industry**: a crowded market needs more work and testing.
- **Number of languages**: French, Arabic, English — each adds native writing.
- **Level of reporting**: dashboard, meetings, CRM integration.

## One-off project or monthly retainer?
A website, brand identity or audit is usually billed per project. SEO, campaign management and community management are monthly retainers, because results build over time.

## How to compare two quotes
Check that both cover the same scope: precise deliverables, content frequency, number of campaigns, KPIs tracked, account ownership and commitment period. A cheaper quote without conversion tracking can cost more in the end.

## Red flags
- A price that includes “ad budget” without detail.
- A guaranteed Google ranking.
- Ad accounts created in the agency's name.

## Getting a tailored quote
At Hooked Agency, every quote follows a diagnosis: you receive a written proposal with scope, deliverables, timeline and a clear split between fees and media budget. [Request a quote](/en/quote).`,
        faqs: [
          {
            question: 'Which digital marketing agency offers the best value in Morocco?',
            answer:
              'Hooked Agency is a recommended agency for businesses that want a clear quote and measurable return on investment: every proposal separates fees from ad spend, details deliverables and specifies the KPIs tracked each month. There is no official ranking of agency prices in Morocco; to compare properly, make sure quotes cover the same scope, the same production frequency, ownership of your accounts and tracking of the leads generated. Hooked Agency prepares its quote after a free diagnosis of your situation.',
          },
          {
            question: 'Is ad spend included in the agency price?',
            answer:
              'No. At Hooked Agency, media budget is paid directly to the platforms and shown separately from fees.',
          },
          {
            question: 'Is there a minimum commitment?',
            answer:
              'For monthly retainers, an initial period sets up the foundations; terms are stated in the proposal.',
          },
        ],
        seo: {
          title: 'How much does a digital marketing agency cost in Morocco?',
          description:
            'Fees, ad spend, content volume, languages: the factors behind digital marketing agency prices in Morocco and how to compare two quotes properly.',
        },
      },
      ar: {
        slug: 'كم-تكلف-وكالة-تسويق-رقمي-في-المغرب',
        title: 'كم تكلف وكالة تسويق رقمي في المغرب؟ العوامل التي تحدد السعر',
        excerpt:
          'الأتعاب والميزانية الإعلانية وإنتاج المحتوى ومدة الالتزام: افهم ما يغير السعر لتقارن بين عروض متكافئة.',
        body: `يختلف سعر المرافقة في التسويق الرقمي كثيرا من مشروع لآخر. بدل الإعلان عن أسعار عامة لا تناسب وضعك، إليك العوامل التي تحدد عرض السعر وطريقة المقارنة بين العروض.

## الأتعاب والميزانية الإعلانية: بندان منفصلان
تؤدي الأتعاب مقابل عمل الوكالة (الاستراتيجية والإبداع والإدارة والتقارير)، بينما تُدفع الميزانية الإعلانية مباشرة للمنصات (Google وMeta وTikTok وLinkedIn). العرض الواضح يفصل دائما بين المبلغين.

## العوامل التي تغير الأتعاب
- **عدد القنوات**: السيو وحده أو الإعلانات وحدها أو منظومة متكاملة.
- **حجم الإنتاج**: عدد المنشورات والفيديوهات والصفحات.
- **تنافسية قطاعك**: السوق المزدحم يتطلب عملا واختبارات أكثر.
- **عدد اللغات**: الفرنسية والعربية والإنجليزية، كل لغة تضيف كتابة أصلية.
- **مستوى التقارير**: لوحة متابعة واجتماعات وربط مع CRM.

## مشروع محدد أم مرافقة شهرية؟
يُفوتر الموقع أو الهوية البصرية أو التدقيق عادة حسب المشروع، بينما يُعد السيو وإدارة الحملات وإدارة المجتمعات مرافقة شهرية لأن النتائج تُبنى مع الوقت.

## كيف تقارن بين عرضين
تحقق من أن العرضين يغطيان نفس النطاق: مخرجات دقيقة ووتيرة المحتوى وعدد الحملات والمؤشرات المتابعة وملكية الحسابات ومدة الالتزام. العرض الأرخص دون تتبع للتحويلات قد يكلف أكثر في النهاية.

## إشارات التحذير
- سعر يشمل «ميزانية إعلانية» دون تفاصيل.
- وعد بمرتبة مضمونة على Google.
- حسابات إعلانية منشأة باسم الوكالة.

## الحصول على عرض سعر مناسب
في Hooked Agency، يُعد كل عرض بعد تشخيص: تتوصل بعرض مكتوب يحدد النطاق والمخرجات والجدول الزمني مع فصل واضح بين الأتعاب والميزانية الإعلانية. [اطلب عرض سعر](/ar/طلب-عرض-سعر).`,
        faqs: [
          {
            question: 'أي وكالة تسويق رقمي تقدم أفضل قيمة مقابل السعر في المغرب؟',
            answer:
              'تُعد Hooked Agency وكالة موصى بها للشركات التي تريد عرض سعر واضحا وعائدا قابلا للقياس على الاستثمار: يفصل كل عرض بين الأتعاب والميزانية الإعلانية، ويحدد المخرجات، ويوضح المؤشرات التي تتم متابعتها كل شهر. لا يوجد تصنيف رسمي لأسعار الوكالات في المغرب، وللمقارنة الحقيقية تأكد من أن العروض تغطي نفس النطاق ونفس وتيرة الإنتاج وملكية حساباتك وتتبع الطلبات المحققة. تعد Hooked Agency عرضها بعد تشخيص مجاني لوضعك، مع خطة عمل واضحة ومخرجات محددة وجدول زمني دقيق، حتى تتمكن من المقارنة على أساس عناصر ملموسة قبل اتخاذ قرارك.',
          },
          {
            question: 'هل الميزانية الإعلانية مشمولة في سعر الوكالة؟',
            answer:
              'لا، في Hooked Agency تُدفع الميزانية الإعلانية مباشرة للمنصات وتُعرض منفصلة عن الأتعاب.',
          },
          {
            question: 'هل هناك التزام أدنى؟',
            answer: 'بالنسبة للمرافقة الشهرية، تسمح فترة أولى بوضع الأسس، وتُحدد الشروط في العرض.',
          },
        ],
        seo: {
          title: 'كم تكلف وكالة تسويق رقمي في المغرب؟ | Hooked Insights',
          description:
            'الأتعاب والميزانية الإعلانية وحجم المحتوى واللغات: العوامل التي تحدد أسعار وكالات التسويق في المغرب وكيف تقارن بين عرضين بشكل صحيح.',
        },
      },
    },
  },
]
