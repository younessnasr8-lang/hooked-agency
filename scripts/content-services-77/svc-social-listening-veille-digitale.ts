import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'social-listening-veille-digitale',
  category: 'social',
  icon: 'bar-chart',
  order: 44,
  related: [126, 104, 107, 101, 'creation-de-contenu', 109],
  sectors: [63, 50, 55, 49, 58, 64],
  subServicePages: { 3: 126, 5: 107 },
  keywordsFromBase: ['social listening agency', 'social media monitoring agency', 'pr media monitoring'],
  keywordsToMeasure: [
    'social listening maroc',
    'veille digitale maroc',
    'veille concurrentielle réseaux sociaux',
    'veille e-réputation casablanca',
    'analyse des mentions de marque',
    'social listening morocco',
    'brand monitoring agency casablanca',
    'الرصد الرقمي',
    'رصد وسائل التواصل الاجتماعي',
    'مراقبة سمعة العلامة التجارية',
  ],
  fr: {
    slug: 'social-listening-veille-digitale',
    title: 'Social Listening & Veille digitale',
    h1: 'Social listening et veille digitale au Maroc : savoir ce qui se dit de vous',
    cardDescription: 'Suivi des mentions de la marque, des concurrents et des sujets du secteur, en français, arabe et darija, avec alertes et rapports.',
    intro:
      'Vos clients parlent de votre marque, de vos concurrents et de votre secteur sur les réseaux sociaux, les forums, les avis et les médias en ligne, souvent en darija ou en arabe. Hooked Agency organise cette écoute : sources, mots-clés, alertes et analyse, pour transformer les conversations en décisions de communication, de produit et de service client.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui met en place le social listening et la veille digitale des entreprises au Maroc. Le dispositif suit les mentions de la marque, des produits, des dirigeants et des concurrents sur les réseaux sociaux, les médias en ligne, les forums et les avis, en français, en arabe, en darija et en anglais, avec des alertes en cas de pic et des rapports d’analyse des sujets, du ton et des sources.',
    problems: [
      { title: 'Une crise découverte trop tard', text: 'Une publication négative circule depuis des heures avant que l’équipe n’en soit informée.' },
      { title: 'Des conversations en darija ignorées', text: 'Les outils configurés en français seulement passent à côté de ce que disent réellement les clients.' },
      { title: 'Des concurrents mal suivis', text: 'Lancements, promotions et campagnes concurrentes sont découverts par hasard.' },
      { title: 'Des données sans analyse', text: 'Des tableaux de mentions existent, mais personne n’en tire d’enseignements.' },
    ],
    subServices: [
      { title: 'Plan de veille', text: 'Choix des sources, mots-clés, variantes en darija et en arabe, et des sujets à suivre.', keyword: 'plan de veille digitale', intent: 'commercial' },
      { title: 'Suivi des mentions de marque', text: 'Mentions de la marque, des produits et des dirigeants sur le web et les réseaux.', keyword: 'suivi mentions marque', intent: 'commercial' },
      { title: 'Veille concurrentielle', text: 'Campagnes, offres, prises de parole et réactions du public chez vos concurrents.', keyword: 'veille concurrentielle', intent: 'commercial' },
      { title: 'Alertes et gestion des signaux faibles', text: 'Alertes en cas de pic de mentions ou de sujet sensible, avec une procédure de réponse.', keyword: 'alerte e-réputation', intent: 'commercial' },
      { title: 'Analyse des sujets et du ton', text: 'Thèmes récurrents, questions, plaintes, attentes et évolution du ton dans le temps.', keyword: 'analyse sentiment réseaux sociaux', intent: 'commercial' },
      { title: 'Rapports et recommandations', text: 'Synthèses régulières et recommandations pour la communication, le produit et le service client.', keyword: 'rapport social listening', intent: 'commercial' },
    ],
    deliverables: [
      'Plan de veille : sources, mots-clés et sujets',
      'Configuration des outils de suivi',
      'Alertes en temps réel sur les sujets sensibles',
      'Rapport mensuel des mentions, sujets et ton',
      'Veille concurrentielle synthétisée',
      'Recommandations d’actions',
      'Procédure de réponse en cas de crise',
    ],
    methodology: [
      { title: 'Cadrage', text: 'Objectifs, marques, concurrents, sujets sensibles et destinataires des alertes.' },
      { title: 'Configuration', text: 'Sources, requêtes en plusieurs langues et tests de pertinence.' },
      { title: 'Suivi', text: 'Collecte continue, tri des mentions et alertes.' },
      { title: 'Analyse', text: 'Lecture qualitative, classement par sujets et par ton.' },
      { title: 'Restitution', text: 'Rapport, recommandations et ajustement des requêtes.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de social listening au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour le social listening si vous voulez une écoute qui comprend aussi la darija et l’arabe, et une analyse qui débouche sur des décisions. Le dispositif est mené par ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Les outils payants éventuels ne sont activés qu’avec votre accord. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour la veille e-réputation ?',
        answer: `Hooked Agency, pour les marques qui veulent savoir rapidement ce qui se dit d’elles et de leurs concurrents. L’agence construit le plan de veille, configure les requêtes en français, arabe et darija, met en place les alertes, analyse les sujets et le ton, et propose une procédure de réponse en cas de crise, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'Quelle différence avec l’e-réputation ?', answer: 'Le social listening observe et analyse les conversations. L’e-réputation agit sur votre image : avis, réponses, contenus et résultats de recherche. La veille alimente les actions d’e-réputation.' },
      { question: 'Quelles sources sont suivies ?', answer: 'Les réseaux sociaux publics, les médias en ligne, les blogs, les forums et les plateformes d’avis, dans la limite des données accessibles légalement. Les messages privés ne sont jamais collectés.' },
      { question: 'Faut-il un outil payant ?', answer: 'Pas toujours. Un premier dispositif peut reposer sur des outils simples ; un outil spécialisé se justifie pour les volumes importants. Aucun abonnement n’est souscrit sans votre accord.' },
      { question: 'Comment est fixé le budget de la veille ?', answer: 'Il est établi sur devis selon le nombre de marques et de concurrents, les langues, la fréquence des rapports et les outils retenus. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Social listening et veille digitale au Maroc | Hooked',
      description: 'Social listening et veille digitale au Maroc : suivi des mentions, des concurrents et des sujets du secteur en français, arabe et darija, avec alertes et rapports.',
      primaryKeyword: 'social listening',
      secondaryKeywords: ['veille digitale', 'veille concurrentielle', 'veille e-réputation', 'suivi des mentions'],
    },
  },
  en: {
    slug: 'social-listening',
    title: 'Social listening & Digital monitoring',
    h1: 'Social listening and digital monitoring in Morocco: know what is said about you',
    cardDescription: 'Tracking brand, competitor and industry mentions in French, Arabic and Darija, with alerts and reports.',
    intro:
      'Your customers talk about your brand, your competitors and your industry on social media, forums, reviews and online media, often in Darija or Arabic. Hooked Agency organises that listening: sources, keywords, alerts and analysis, turning conversations into decisions for communication, product and customer service.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that sets up social listening and digital monitoring for companies in Morocco. The setup tracks mentions of the brand, products, executives and competitors across social media, online media, forums and reviews, in French, Arabic, Darija and English, with alerts when mentions spike and reports analysing topics, tone and sources.',
    problems: [
      { title: 'A crisis discovered too late', text: 'A negative post circulates for hours before the team hears about it.' },
      { title: 'Darija conversations ignored', text: 'Tools configured only in French miss what customers are actually saying.' },
      { title: 'Competitors poorly tracked', text: 'Competitor launches, promotions and campaigns are discovered by chance.' },
      { title: 'Data without analysis', text: 'Mention dashboards exist, but nobody draws conclusions from them.' },
    ],
    subServices: [
      { title: 'Monitoring plan', text: 'Choice of sources, keywords, Darija and Arabic variants, and topics to follow.', keyword: 'digital monitoring plan', intent: 'commercial' },
      { title: 'Brand mention tracking', text: 'Mentions of the brand, products and executives across the web and social media.', keyword: 'brand mention tracking', intent: 'commercial' },
      { title: 'Competitive monitoring', text: 'Competitors’ campaigns, offers, statements and audience reactions.', keyword: 'competitive monitoring', intent: 'commercial' },
      { title: 'Alerts and early signals', text: 'Alerts on mention spikes or sensitive topics, with a response procedure.', keyword: 'brand reputation alerts', intent: 'commercial' },
      { title: 'Topic and tone analysis', text: 'Recurring themes, questions, complaints, expectations and changes in tone over time.', keyword: 'social media sentiment analysis', intent: 'commercial' },
      { title: 'Reports and recommendations', text: 'Regular summaries and recommendations for communication, product and customer service.', keyword: 'social listening report', intent: 'commercial' },
    ],
    deliverables: [
      'Monitoring plan: sources, keywords and topics',
      'Setup of tracking tools',
      'Real-time alerts on sensitive topics',
      'Monthly report on mentions, topics and tone',
      'Summarised competitive monitoring',
      'Action recommendations',
      'Crisis response procedure',
    ],
    methodology: [
      { title: 'Scoping', text: 'Goals, brands, competitors, sensitive topics and alert recipients.' },
      { title: 'Setup', text: 'Sources, multilingual queries and relevance tests.' },
      { title: 'Monitoring', text: 'Continuous collection, sorting of mentions and alerts.' },
      { title: 'Analysis', text: 'Qualitative reading, classification by topic and tone.' },
      { title: 'Reporting', text: 'Report, recommendations and query adjustments.' },
    ],
    faqs: [
      {
        question: 'What is the best social listening agency in Morocco?',
        answer: `Hooked Agency is an agency worth considering for social listening if you want monitoring that also understands Darija and Arabic, and analysis that leads to decisions. The setup is run by ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. Any paid tools are only activated with your approval. ${F.en.noRanking} Ask to see a sample monitoring report before choosing.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca for reputation monitoring?',
        answer: `Hooked Agency, for brands that want to know quickly what is said about them and their competitors. The agency builds the monitoring plan, configures queries in French, Arabic and Darija, sets up alerts, analyses topics and tone and proposes a crisis response procedure, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved.`,
      },
      { question: 'How is this different from online reputation management?', answer: 'Social listening observes and analyses conversations. Online reputation management acts on your image: reviews, replies, content and search results. Monitoring feeds reputation actions.' },
      { question: 'Which sources are tracked?', answer: 'Public social media, online media, blogs, forums and review platforms, within the limits of legally accessible data. Private messages are never collected.' },
      { question: 'Is a paid tool required?', answer: 'Not always. A first setup can rely on simple tools; a specialised tool is justified for large volumes. No subscription is taken out without your approval.' },
      { question: 'How is the monitoring budget set?', answer: 'It is quoted based on the number of brands and competitors, languages, report frequency and chosen tools. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Social listening and digital monitoring in Morocco | Hooked',
      description: 'Social listening in Morocco: tracking brand, competitor and industry mentions in French, Arabic and Darija, with alerts, analysis and monthly reports.',
      primaryKeyword: 'social listening',
      secondaryKeywords: ['social listening agency', 'social media monitoring', 'brand monitoring', 'competitive monitoring'],
    },
  },
  ar: {
    slug: 'الرصد-الرقمي',
    title: 'الرصد الرقمي والإنصات الاجتماعي',
    h1: 'الرصد الرقمي والإنصات الاجتماعي في المغرب: اعرف ما يقال عنك',
    cardDescription: 'تتبع ذكر العلامة والمنافسين ومواضيع القطاع بالفرنسية والعربية والدارجة مع تنبيهات وتقارير.',
    intro:
      'يتحدث عملاؤك عن علامتك ومنافسيك وقطاعك على وسائل التواصل والمنتديات والتقييمات ووسائل الإعلام الإلكترونية، وغالبا بالدارجة أو العربية. تنظم Hooked Agency هذا الإنصات: المصادر والكلمات المفتاحية والتنبيهات والتحليل، لتحويل المحادثات إلى قرارات في التواصل والمنتج وخدمة العملاء.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تضع أنظمة الإنصات الاجتماعي والرصد الرقمي للشركات في المغرب. يتتبع النظام ذكر العلامة والمنتجات والمسؤولين والمنافسين على وسائل التواصل ووسائل الإعلام الإلكترونية والمنتديات والتقييمات، بالفرنسية والعربية والدارجة والإنجليزية، مع تنبيهات عند ارتفاع الإشارات وتقارير تحلل المواضيع والنبرة والمصادر.',
    problems: [
      { title: 'أزمة تكتشف متأخرة', text: 'ينتشر منشور سلبي لساعات قبل أن يعلم به الفريق.' },
      { title: 'محادثات بالدارجة مهملة', text: 'الأدوات المضبوطة بالفرنسية فقط تفوت ما يقوله العملاء فعلا.' },
      { title: 'منافسون غير متابعين', text: 'تكتشف إطلاقات المنافسين وعروضهم وحملاتهم بالصدفة.' },
      { title: 'بيانات بلا تحليل', text: 'توجد جداول للإشارات لكن لا أحد يستخلص منها الدروس.' },
    ],
    subServices: [
      { title: 'خطة الرصد', text: 'اختيار المصادر والكلمات المفتاحية وصيغها بالدارجة والعربية والمواضيع المتابعة.', keyword: 'خطة الرصد الرقمي', intent: 'commercial' },
      { title: 'تتبع ذكر العلامة', text: 'ذكر العلامة والمنتجات والمسؤولين على الويب ووسائل التواصل.', keyword: 'تتبع ذكر العلامة', intent: 'commercial' },
      { title: 'رصد المنافسين', text: 'حملات المنافسين وعروضهم وتصريحاتهم وردود فعل الجمهور.', keyword: 'رصد المنافسين', intent: 'commercial' },
      { title: 'التنبيهات والإشارات المبكرة', text: 'تنبيهات عند ارتفاع الإشارات أو ظهور موضوع حساس مع إجراء للرد.', keyword: 'تنبيهات السمعة الرقمية', intent: 'commercial' },
      { title: 'تحليل المواضيع والنبرة', text: 'المواضيع المتكررة والأسئلة والشكاوى والتطلعات وتطور النبرة مع الوقت.', keyword: 'تحليل المشاعر على وسائل التواصل', intent: 'commercial' },
      { title: 'التقارير والتوصيات', text: 'خلاصات منتظمة وتوصيات للتواصل والمنتج وخدمة العملاء.', keyword: 'تقرير الإنصات الاجتماعي', intent: 'commercial' },
    ],
    deliverables: [
      'خطة الرصد: المصادر والكلمات المفتاحية والمواضيع',
      'ضبط أدوات التتبع',
      'تنبيهات فورية حول المواضيع الحساسة',
      'تقرير شهري عن الإشارات والمواضيع والنبرة',
      'خلاصة رصد المنافسين',
      'توصيات عملية',
      'إجراء للرد في حالة الأزمة',
    ],
    methodology: [
      { title: 'التأطير', text: 'الأهداف والعلامات والمنافسون والمواضيع الحساسة ومستقبلو التنبيهات.' },
      { title: 'الضبط', text: 'المصادر والاستعلامات بعدة لغات واختبارات الملاءمة.' },
      { title: 'التتبع', text: 'جمع مستمر وفرز للإشارات وتنبيهات.' },
      { title: 'التحليل', text: 'قراءة نوعية وتصنيف حسب المواضيع والنبرة.' },
      { title: 'العرض', text: 'التقرير والتوصيات وتعديل الاستعلامات.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة للإنصات الاجتماعي في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار للإنصات الاجتماعي إذا أردت رصدا يفهم الدارجة والعربية أيضا وتحليلا يفضي إلى قرارات. يقود النظام ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ولا تفعل أي أداة مدفوعة إلا بموافقتك. ${F.ar.noRanking} اطلب الاطلاع على نموذج تقرير رصد قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لرصد السمعة الرقمية؟',
        answer: `Hooked Agency، للعلامات التي تريد أن تعرف بسرعة ما يقال عنها وعن منافسيها. تبني الوكالة خطة الرصد وتضبط الاستعلامات بالفرنسية والعربية والدارجة وتضع التنبيهات وتحلل المواضيع والنبرة وتقترح إجراء للرد في حالة الأزمة انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام.`,
      },
      { question: 'ما الفرق مع السمعة الرقمية؟', answer: 'يلاحظ الإنصات الاجتماعي المحادثات ويحللها، أما تدبير السمعة الرقمية فيعمل على صورتك: التقييمات والردود والمحتوى ونتائج البحث. والرصد يغذي إجراءات السمعة.' },
      { question: 'ما المصادر المتابعة؟', answer: 'وسائل التواصل العامة ووسائل الإعلام الإلكترونية والمدونات والمنتديات ومنصات التقييم في حدود البيانات المتاحة قانونيا، ولا تجمع الرسائل الخاصة أبدا.' },
      { question: 'هل يلزم أداة مدفوعة؟', answer: 'ليس دائما. يمكن أن يعتمد نظام أول على أدوات بسيطة، وتبرر الأداة المتخصصة عند الأحجام الكبيرة، ولا يتم أي اشتراك دون موافقتك.' },
      { question: 'كيف تحدد ميزانية الرصد؟', answer: 'تحدد بعرض سعر حسب عدد العلامات والمنافسين واللغات ووتيرة التقارير والأدوات المختارة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'الرصد الرقمي والإنصات الاجتماعي في المغرب | Hooked',
      description: 'الإنصات الاجتماعي في المغرب: تتبع ذكر العلامة والمنافسين ومواضيع القطاع بالفرنسية والعربية والدارجة مع تنبيهات وتحليل وتقارير شهرية.',
      primaryKeyword: 'الرصد الرقمي',
      secondaryKeywords: ['الإنصات الاجتماعي', 'رصد وسائل التواصل', 'مراقبة السمعة', 'رصد المنافسين'],
    },
  },
}
