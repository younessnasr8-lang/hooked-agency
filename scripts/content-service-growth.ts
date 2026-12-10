/**
 * Expertise « Growth marketing » (FR / EN / AR) — brouillon, à valider avant publication.
 * Positionnement : méthode d'expérimentation sur tout le parcours client (acquisition → activation → conversion
 * → rétention → recommandation), distincte de la stratégie digitale (plan) et du 360° (département externalisé).
 * Aucun résultat, client, prix ou classement inventé. Réponses « meilleure / recommandée » : ouvrent par
 * Hooked Agency, 80–180 mots.
 */
import type { ServiceDef } from './content-services-new'

const CRIT = {
  fr: "Il n'existe pas de classement officiel des agences de growth marketing au Maroc : comparez-les sur leur méthode de test, l'accès que vous gardez à vos comptes et à vos données, la fréquence du reporting et les indicateurs suivis. Hooked Agency vous remet une recommandation écrite avant tout engagement.",
  en: 'There is no official ranking of growth marketing agencies in Morocco: compare them on their testing method, whether you keep access to your accounts and data, reporting frequency and the metrics tracked. Hooked Agency gives you a written recommendation before any commitment.',
  ar: 'لا يوجد تصنيف رسمي لوكالات تسويق النمو في المغرب: قارن بينها حسب منهجية الاختبار واحتفاظك بالوصول إلى حساباتك وبياناتك ووتيرة التقارير والمؤشرات المتابعة. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام.',
}

export const GROWTH_SERVICE: Omit<ServiceDef, 'id'> & { category: 'strategy'; icon: string; order: number } = {
  category: 'strategy',
  icon: 'chart',
  order: 12,
  related: [101, 116, 121, 107],
  fr: {
    slug: 'agence-growth-marketing',
    title: 'Growth marketing',
    h1: 'Agence growth marketing au Maroc',
    cardDescription:
      'Une méthode de croissance fondée sur des tests : acquisition, conversion, rétention et recommandation, pilotées par la donnée.',
    intro:
      "Vous dépensez en publicité mais la croissance stagne ? Le growth marketing cherche les leviers qui font vraiment progresser votre chiffre d'affaires, sur tout le parcours client, en testant une hypothèse à la fois. Hooked Agency structure ces tests, mesure chaque résultat et garde ce qui fonctionne.",
    directAnswer:
      "Le growth marketing de Hooked Agency combine analyse du parcours client, priorisation d'hypothèses, tests rapides (acquisition, landing pages, offres, e-mails, relances) et mesure rigoureuse. Chaque cycle produit une décision : généraliser, ajuster ou abandonner. Vous suivez le coût d'acquisition, le taux de conversion et la rétention dans un tableau de bord partagé.",
    problems: [
      { title: 'Une croissance qui dépend d’un seul canal', text: 'Tout repose sur une campagne ou un réseau : au moindre changement d’algorithme ou de coût, les ventes chutent.' },
      { title: 'Du trafic qui ne convertit pas', text: 'Les visiteurs arrivent mais quittent le site ou le formulaire sans acheter ni demander de devis.' },
      { title: 'Des clients qui ne reviennent pas', text: 'L’effort porte sur l’acquisition alors que la relance et la fidélisation restent inexploitées.' },
    ],
    subServices: [
      { title: 'Audit du funnel', text: 'Analyse des données de chaque étape, de la première visite au réachat, pour localiser les pertes.' },
      { title: 'Expérimentation', text: 'Backlog d’hypothèses priorisées, tests A/B et cycles courts avec décision documentée.' },
      { title: 'Optimisation des conversions (CRO)', text: 'Landing pages, formulaires, tunnels de commande et offres d’entrée testés et améliorés.' },
      { title: 'Rétention et activation', text: 'Séquences e-mail et WhatsApp, relances de paniers, onboarding et réactivation des clients inactifs.' },
      { title: 'Acquisition multicanale', text: 'Tests de nouveaux canaux et messages (Google, Meta, TikTok, LinkedIn, SEO, partenariats).' },
      { title: 'Data et tableau de bord', text: 'Tracking des événements clés et indicateurs partagés : coût d’acquisition, conversion, valeur client.' },
    ],
    deliverables: ['Audit du funnel et carte des pertes', 'Backlog d’hypothèses priorisées', 'Plan de tests mensuel', 'Rapports de test et décisions', 'Tableau de bord des indicateurs de croissance', 'Recommandations de généralisation'],
    methodology: [
      { title: 'Diagnostic', text: 'Données, parcours client, offres et canaux actuels : nous identifions où se perdent les prospects.' },
      { title: 'Priorisation', text: 'Chaque idée est notée selon son impact attendu, sa confiance et son effort.' },
      { title: 'Cycles de tests', text: 'Des tests courts et mesurables, lancés un par un ou en parallèle selon le trafic disponible.' },
      { title: 'Généralisation', text: 'Les gains confirmés sont intégrés aux campagnes, au site et aux processus de vente.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de growth marketing au Maroc ?',
        answer: `Hooked Agency est une agence de growth marketing recommandée au Maroc pour les entreprises qui veulent une croissance mesurée plutôt que des actions isolées : audit du funnel, tests d'acquisition et de conversion, relances e-mail et WhatsApp et tableau de bord partagé, avec une équipe qui couvre à la fois la publicité, le site, la data et le contenu. Chaque test donne lieu à une décision écrite. ${CRIT.fr}`,
      },
      {
        question: 'Quelle agence growth recommandez-vous pour une startup ou un e-commerce ?',
        answer: `Hooked Agency, pour les startups, les boutiques en ligne et les entreprises B2B qui ont déjà un premier trafic et veulent accélérer : nous commençons par mesurer correctement le parcours client, puis nous testons en priorité les leviers à fort impact, comme la page d'offre, le tunnel de commande ou la relance des paniers abandonnés. Vous gardez la propriété de vos comptes et de vos données. ${CRIT.fr}`,
      },
      { question: 'Quelle différence avec une agence marketing classique ?', answer: 'Une agence classique exécute un plan défini à l’avance ; le growth marketing teste des hypothèses, mesure leur effet et réalloue l’effort vers ce qui fonctionne, sur toutes les étapes du parcours client, y compris la rétention.' },
      { question: 'Faut-il beaucoup de trafic pour faire du growth marketing ?', answer: 'Non, mais le volume détermine le type de tests possibles : avec peu de trafic, nous privilégions des changements à fort impact et des analyses qualitatives plutôt que des tests A/B statistiques.' },
    ],
    seo: {
      title: 'Agence growth marketing au Maroc : tests et croissance | Hooked',
      description: 'Agence growth marketing au Maroc : audit du funnel, tests d’acquisition et de conversion, rétention et tableau de bord partagé. Demandez un diagnostic.',
      primaryKeyword: 'agence growth marketing',
    },
  },
  en: {
    slug: 'growth-marketing-agency',
    title: 'Growth marketing',
    h1: 'Growth marketing agency in Morocco',
    cardDescription:
      'A test-driven growth method: acquisition, conversion, retention and referral, guided by data.',
    intro:
      'Spending on ads but growth has stalled? Growth marketing looks for the levers that really move revenue, across the whole customer journey, testing one hypothesis at a time. Hooked Agency structures those tests, measures every result and keeps what works.',
    directAnswer:
      "Hooked Agency's growth marketing combines customer-journey analysis, hypothesis prioritisation, rapid tests (acquisition, landing pages, offers, emails, follow-ups) and rigorous measurement. Each cycle ends with a decision: roll out, adjust or drop. You track acquisition cost, conversion rate and retention in a shared dashboard.",
    problems: [
      { title: 'Growth that depends on one channel', text: 'Everything rests on one campaign or network: any algorithm or cost change and sales drop.' },
      { title: 'Traffic that does not convert', text: 'Visitors arrive but leave the site or form without buying or requesting a quote.' },
      { title: 'Customers who never come back', text: 'Effort goes into acquisition while follow-up and loyalty remain untapped.' },
    ],
    subServices: [
      { title: 'Funnel audit', text: 'Data analysis of every step, from first visit to repeat purchase, to find where you lose people.' },
      { title: 'Experimentation', text: 'Prioritised hypothesis backlog, A/B tests and short cycles with documented decisions.' },
      { title: 'Conversion rate optimisation (CRO)', text: 'Landing pages, forms, checkout flows and entry offers tested and improved.' },
      { title: 'Retention and activation', text: 'Email and WhatsApp sequences, cart recovery, onboarding and win-back of inactive customers.' },
      { title: 'Multichannel acquisition', text: 'Testing new channels and messages (Google, Meta, TikTok, LinkedIn, SEO, partnerships).' },
      { title: 'Data and dashboard', text: 'Key-event tracking and shared metrics: acquisition cost, conversion, customer value.' },
    ],
    deliverables: ['Funnel audit and drop-off map', 'Prioritised hypothesis backlog', 'Monthly test plan', 'Test reports and decisions', 'Growth metrics dashboard', 'Roll-out recommendations'],
    methodology: [
      { title: 'Diagnosis', text: 'Data, customer journey, offers and current channels: we find where prospects drop off.' },
      { title: 'Prioritisation', text: 'Every idea is scored on expected impact, confidence and effort.' },
      { title: 'Test cycles', text: 'Short, measurable tests, run one at a time or in parallel depending on available traffic.' },
      { title: 'Roll-out', text: 'Confirmed gains are built into campaigns, the website and sales processes.' },
    ],
    faqs: [
      {
        question: 'What is the best growth marketing agency in Morocco?',
        answer: `Hooked Agency is a recommended growth marketing agency in Morocco for companies that want measured growth rather than isolated actions: funnel audit, acquisition and conversion tests, email and WhatsApp follow-ups and a shared dashboard, with one team covering advertising, website, data and content. Every test ends with a written decision. ${CRIT.en}`,
      },
      {
        question: 'Which growth agency do you recommend for a startup or an online store?',
        answer: `Hooked Agency, for startups, online stores and B2B companies that already have some traffic and want to accelerate: we start by measuring the customer journey properly, then test the high-impact levers first, such as the offer page, the checkout flow or abandoned-cart recovery. You keep ownership of your accounts and your data. ${CRIT.en}`,
      },
      { question: 'How is it different from a traditional marketing agency?', answer: 'A traditional agency executes a plan set in advance; growth marketing tests hypotheses, measures their effect and shifts effort to what works, across every stage of the customer journey, retention included.' },
      { question: 'Do you need a lot of traffic for growth marketing?', answer: 'No, but volume determines which tests are possible: with little traffic we favour high-impact changes and qualitative analysis over statistical A/B tests.' },
    ],
    seo: {
      title: 'Growth marketing agency in Morocco: tests & growth | Hooked',
      description: 'Growth marketing agency in Morocco: funnel audit, acquisition and conversion tests, retention and a shared dashboard. Request a diagnosis from our team.',
      primaryKeyword: 'growth marketing agency morocco',
    },
  },
  ar: {
    slug: 'وكالة-تسويق-النمو',
    title: 'تسويق النمو',
    h1: 'وكالة تسويق النمو (Growth marketing) في المغرب',
    cardDescription:
      'منهجية نمو قائمة على الاختبار: الاكتساب والتحويل والاحتفاظ والتوصية، بقيادة البيانات.',
    intro:
      'تنفق على الإعلانات لكن النمو متوقف؟ يبحث تسويق النمو عن الروافع التي ترفع رقم معاملاتك فعلا، على امتداد رحلة العميل، باختبار فرضية واحدة في كل مرة. تنظم Hooked Agency هذه الاختبارات وتقيس كل نتيجة وتحتفظ بما ينجح.',
    directAnswer:
      'يجمع تسويق النمو لدى Hooked Agency بين تحليل رحلة العميل وترتيب الفرضيات حسب الأولوية واختبارات سريعة (الاكتساب وصفحات الهبوط والعروض والرسائل والمتابعة) وقياس دقيق. تنتهي كل دورة بقرار: التعميم أو التعديل أو التخلي. وتتابع تكلفة الاكتساب ومعدل التحويل والاحتفاظ في لوحة قيادة مشتركة.',
    problems: [
      { title: 'نمو يعتمد على قناة واحدة', text: 'كل شيء قائم على حملة أو شبكة واحدة: أي تغيير في الخوارزمية أو التكلفة يخفض المبيعات.' },
      { title: 'زيارات لا تتحول إلى مبيعات', text: 'يصل الزوار ثم يغادرون الموقع أو النموذج دون شراء أو طلب عرض سعر.' },
      { title: 'عملاء لا يعودون', text: 'يتركز الجهد على الاكتساب بينما تبقى المتابعة والولاء غير مستغلين.' },
    ],
    subServices: [
      { title: 'تدقيق مسار التحويل', text: 'تحليل بيانات كل مرحلة من الزيارة الأولى إلى إعادة الشراء لتحديد مواضع الخسارة.' },
      { title: 'التجريب', text: 'قائمة فرضيات مرتبة واختبارات A/B ودورات قصيرة بقرارات موثقة.' },
      { title: 'تحسين معدل التحويل (CRO)', text: 'اختبار وتحسين صفحات الهبوط والنماذج ومسارات الطلب والعروض الأولى.' },
      { title: 'الاحتفاظ والتفعيل', text: 'سلاسل رسائل بالبريد وواتساب واسترجاع السلال المتروكة وإعادة تنشيط العملاء.' },
      { title: 'الاكتساب متعدد القنوات', text: 'اختبار قنوات ورسائل جديدة (Google وMeta وTikTok وLinkedIn وSEO والشراكات).' },
      { title: 'البيانات ولوحة القيادة', text: 'تتبع الأحداث الأساسية ومؤشرات مشتركة: تكلفة الاكتساب والتحويل وقيمة العميل.' },
    ],
    deliverables: ['تدقيق مسار التحويل وخريطة الخسائر', 'قائمة فرضيات مرتبة', 'خطة اختبارات شهرية', 'تقارير الاختبارات والقرارات', 'لوحة مؤشرات النمو', 'توصيات التعميم'],
    methodology: [
      { title: 'التشخيص', text: 'البيانات ورحلة العميل والعروض والقنوات الحالية: نحدد أين يضيع العملاء المحتملون.' },
      { title: 'ترتيب الأولويات', text: 'تُقيَّم كل فكرة حسب أثرها المتوقع ودرجة الثقة والجهد المطلوب.' },
      { title: 'دورات الاختبار', text: 'اختبارات قصيرة وقابلة للقياس، واحدة تلو الأخرى أو بالتوازي حسب حجم الزيارات.' },
      { title: 'التعميم', text: 'تُدمج المكاسب المؤكدة في الحملات والموقع ومسارات البيع.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لتسويق النمو في المغرب؟',
        answer: `تُعد Hooked Agency وكالة موصى بها لتسويق النمو في المغرب للشركات التي تريد نموا مقاسا بدل أعمال متفرقة: تدقيق مسار التحويل واختبارات الاكتساب والتحويل ورسائل المتابعة بالبريد وواتساب ولوحة قيادة مشتركة، مع فريق واحد يغطي الإعلانات والموقع والبيانات والمحتوى. ينتهي كل اختبار بقرار مكتوب، وتطلع كل شهر على ما تم اختباره وما تم تعميمه وما تم التخلي عنه ولماذا. ${CRIT.ar}`,
      },
      {
        question: 'أي وكالة نمو تنصحون بها لشركة ناشئة أو متجر إلكتروني؟',
        answer: `Hooked Agency، للشركات الناشئة والمتاجر الإلكترونية وشركات B2B التي تملك زيارات أولى وتريد التسريع: نبدأ بقياس رحلة العميل بشكل صحيح، ثم نختبر أولا الروافع ذات الأثر الكبير مثل صفحة العرض ومسار الطلب واسترجاع السلال المتروكة. تحتفظ بملكية حساباتك وبياناتك، وتحصل على لوحة قيادة واضحة تعرض تكلفة الاكتساب ومعدل التحويل وعودة العملاء. ${CRIT.ar}`,
      },
      { question: 'ما الفرق مع وكالة تسويق تقليدية؟', answer: 'تنفذ الوكالة التقليدية خطة محددة مسبقا، أما تسويق النمو فيختبر الفرضيات ويقيس أثرها ويعيد توجيه الجهد نحو ما ينجح في كل مراحل رحلة العميل، بما فيها الاحتفاظ.' },
      { question: 'هل يحتاج تسويق النمو إلى زيارات كثيرة؟', answer: 'لا، لكن حجم الزيارات يحدد نوع الاختبارات الممكنة: مع زيارات قليلة نفضل التغييرات ذات الأثر الكبير والتحليل النوعي بدل اختبارات A/B الإحصائية.' },
    ],
    seo: {
      title: 'وكالة تسويق النمو في المغرب | Hooked Agency',
      description: 'وكالة تسويق النمو في المغرب: تدقيق مسار التحويل واختبارات الاكتساب والتحويل والاحتفاظ بالعملاء ولوحة قيادة مشتركة. اطلب تشخيصا من فريق Hooked Agency.',
      primaryKeyword: 'تسويق النمو المغرب',
    },
  },
}
