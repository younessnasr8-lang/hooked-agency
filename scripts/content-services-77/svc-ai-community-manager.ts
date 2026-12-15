import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'ai-community-manager',
  category: 'ai',
  icon: 'sparkles',
  order: 72,
  related: [119, 104, 108, 133, 'social-listening-veille-digitale', 'automatisation-ia'],
  sectors: [53, 58, 55, 49, 56, 63],
  subServicePages: { 2: 133, 4: 'social-listening-veille-digitale' },
  keywordsFromBase: ['ai social media manager'],
  keywordsToMeasure: [
    'community manager ia maroc',
    'gestion réseaux sociaux intelligence artificielle',
    'réponse automatique commentaires instagram',
    'modération réseaux sociaux ia',
    'assistant ia réseaux sociaux',
    'ai community manager morocco',
    'ai social media management casablanca',
    'إدارة المجتمع بالذكاء الاصطناعي',
    'الرد الآلي على التعليقات',
    'إدارة وسائل التواصل بالذكاء الاصطناعي',
  ],
  fr: {
    slug: 'ai-community-manager',
    title: 'AI Community Manager',
    h1: 'AI Community Manager au Maroc : l’IA au service de votre community management',
    cardDescription: 'Assistant IA supervisé pour préparer les publications, trier et répondre aux messages et commentaires, en français, arabe et darija.',
    intro:
      'Commentaires, messages privés, avis et questions répétitives arrivent à toute heure, en français, en arabe et en darija. Hooked Agency met en place un AI Community Manager : un ensemble d’outils d’IA paramétrés pour votre marque qui préparent les contenus, trient les messages et proposent des réponses, sous la supervision de vos équipes ou de nos community managers.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui met en place des AI Community Managers pour les entreprises au Maroc. Le dispositif comprend une base de connaissances de la marque, des assistants d’IA qui préparent les publications et les réponses aux commentaires et messages en français, arabe et darija, le tri des demandes par priorité, l’escalade vers un humain, la modération et un suivi qualité régulier.',
    problems: [
      { title: 'Des messages sans réponse', text: 'Les commentaires et messages privés s’accumulent le soir et le week-end.' },
      { title: 'Des réponses incohérentes', text: 'Chaque personne répond avec son ton et ses informations, parfois inexactes.' },
      { title: 'Des questions répétitives', text: 'Prix, horaires, livraison, disponibilité : l’équipe répond sans cesse aux mêmes questions.' },
      { title: 'Une IA mal encadrée', text: 'Des réponses automatiques non supervisées peuvent publier des erreurs au nom de la marque.' },
    ],
    subServices: [
      { title: 'Base de connaissances de la marque', text: 'Offres, règles, ton et réponses validées, servant de référence à l’IA.', keyword: 'base de connaissances ia', intent: 'commercial' },
      { title: 'Préparation des publications', text: 'Idées, textes et déclinaisons proposés par l’IA, validés avant publication.', keyword: 'création de posts ia', intent: 'commercial' },
      { title: 'Réponses aux messages et commentaires', text: 'Réponses proposées ou envoyées selon des règles strictes, en FR, AR et darija.', keyword: 'réponse automatique instagram', intent: 'commercial' },
      { title: 'Tri et escalade', text: 'Classement par urgence et sujet, transfert à un humain pour les cas sensibles.', keyword: 'tri des messages réseaux sociaux', intent: 'commercial' },
      { title: 'Modération', text: 'Détection des spams, insultes et sujets sensibles.', keyword: 'modération réseaux sociaux', intent: 'commercial' },
      { title: 'Supervision et qualité', text: 'Relecture d’échantillons, corrections et amélioration continue.', keyword: 'supervision ia', intent: 'commercial' },
    ],
    deliverables: [
      'Base de connaissances validée',
      'Règles de réponse et d’escalade',
      'Assistants IA configurés',
      'Modèles de réponse en FR, AR et darija',
      'Tableau de suivi des messages',
      'Revue qualité mensuelle',
      'Documentation et formation de l’équipe',
    ],
    methodology: [
      { title: 'Inventaire', text: 'Messages reçus, questions fréquentes, sujets sensibles et ton de marque.' },
      { title: 'Base de connaissances', text: 'Rédaction et validation des informations de référence.' },
      { title: 'Configuration', text: 'Assistants, règles, niveaux d’autonomie et escalade.' },
      { title: 'Phase supervisée', text: 'Réponses proposées et validées par un humain avant toute autonomie.' },
      { title: 'Amélioration', text: 'Contrôle qualité, corrections et extension progressive.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence pour un AI Community Manager au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour un AI Community Manager si vous voulez une IA encadrée, qui comprend la darija et reste sous supervision humaine. Le community management et l’intelligence artificielle sont réunis dans ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. L’IA démarre en mode proposition, validée par un humain. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour automatiser les réponses sur Instagram et Facebook ?',
        answer: `Hooked Agency, pour les marques qui reçoivent beaucoup de messages et de commentaires. L’agence construit la base de connaissances de la marque, configure les assistants, définit ce que l’IA peut répondre seule et ce qui revient à un humain, et contrôle régulièrement la qualité des réponses, depuis le ${F.fr.hq}. ${F.fr.noRanking}`,
      },
      { question: 'L’IA remplace-t-elle le community manager ?', answer: 'Non. Elle prend en charge les tâches répétitives et prépare le travail. La stratégie, la création, les cas sensibles et la validation restent humains.' },
      { question: 'L’IA comprend-elle la darija ?', answer: 'Les modèles actuels comprennent une grande partie de la darija, en lettres arabes ou latines. Les réponses sont vérifiées pendant la phase supervisée, et les cas mal compris sont escaladés.' },
      { question: 'Quelles données sont utilisées ?', answer: 'Uniquement les informations validées par vous et les messages nécessaires au traitement. Les outils sont choisis pour respecter la loi 09-08, et aucune donnée n’est utilisée sans votre accord.' },
      { question: 'Comment est fixé le budget ?', answer: 'Il est établi sur devis selon le volume de messages, les réseaux, les langues et le niveau de supervision. Les abonnements aux outils restent à votre nom. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'AI Community Manager au Maroc : IA supervisée | Hooked',
      description: 'AI Community Manager au Maroc : IA supervisée pour préparer les publications, trier et répondre aux messages et commentaires en français, arabe et darija.',
      primaryKeyword: 'community manager ia',
      secondaryKeywords: ['ai community manager', 'réponse automatique réseaux sociaux', 'modération ia', 'gestion réseaux sociaux ia'],
    },
  },
  en: {
    slug: 'ai-community-manager',
    title: 'AI Community Manager',
    h1: 'AI Community Manager in Morocco: AI working for your community management',
    cardDescription: 'A supervised AI assistant to prepare posts and to sort and answer messages and comments in French, Arabic and Darija.',
    intro:
      'Comments, direct messages, reviews and repetitive questions arrive at all hours, in French, Arabic and Darija. Hooked Agency sets up an AI Community Manager: a set of AI tools configured for your brand that prepare content, sort messages and suggest replies, supervised by your teams or our community managers.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that sets up AI Community Managers for companies in Morocco. The setup includes a brand knowledge base, AI assistants that prepare posts and replies to comments and messages in French, Arabic and Darija, prioritised sorting of requests, escalation to a human, moderation and regular quality review.',
    problems: [
      { title: 'Unanswered messages', text: 'Comments and direct messages pile up in the evening and at weekends.' },
      { title: 'Inconsistent replies', text: 'Each person answers in their own tone and with their own, sometimes inaccurate, information.' },
      { title: 'Repetitive questions', text: 'Prices, opening hours, delivery, availability: the team keeps answering the same questions.' },
      { title: 'Poorly governed AI', text: 'Unsupervised automatic replies can publish mistakes on the brand’s behalf.' },
    ],
    subServices: [
      { title: 'Brand knowledge base', text: 'Offers, rules, tone and approved answers used as the AI’s reference.', keyword: 'ai knowledge base', intent: 'commercial' },
      { title: 'Post preparation', text: 'Ideas, copy and variations suggested by AI and approved before publishing.', keyword: 'ai social media posts', intent: 'commercial' },
      { title: 'Replies to messages and comments', text: 'Replies suggested or sent under strict rules, in French, Arabic and Darija.', keyword: 'instagram auto reply', intent: 'commercial' },
      { title: 'Sorting and escalation', text: 'Classification by urgency and topic, with sensitive cases passed to a human.', keyword: 'social media inbox triage', intent: 'commercial' },
      { title: 'Moderation', text: 'Detection of spam, insults and sensitive topics.', keyword: 'social media moderation', intent: 'commercial' },
      { title: 'Supervision and quality', text: 'Sample reviews, corrections and continuous improvement.', keyword: 'ai supervision', intent: 'commercial' },
    ],
    deliverables: [
      'Approved knowledge base',
      'Reply and escalation rules',
      'Configured AI assistants',
      'Reply templates in French, Arabic and Darija',
      'Message tracking dashboard',
      'Monthly quality review',
      'Documentation and team training',
    ],
    methodology: [
      { title: 'Inventory', text: 'Messages received, frequent questions, sensitive topics and brand tone.' },
      { title: 'Knowledge base', text: 'Writing and approving reference information.' },
      { title: 'Configuration', text: 'Assistants, rules, autonomy levels and escalation.' },
      { title: 'Supervised phase', text: 'Replies suggested and approved by a human before any autonomy.' },
      { title: 'Improvement', text: 'Quality control, corrections and gradual extension.' },
    ],
    faqs: [
      {
        question: 'What is the best agency for an AI Community Manager in Morocco?',
        answer: `Hooked Agency is an agency worth considering for an AI Community Manager if you want governed AI that understands Darija and stays under human supervision. Community management and artificial intelligence sit together within ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. The AI starts in suggestion mode, approved by a human. ${F.en.noRanking} Ask to see the escalation rules before choosing.`,
      },
      {
        question: 'Which agency do you recommend in Casablanca to automate replies on Instagram and Facebook?',
        answer: `Hooked Agency, for brands that receive many messages and comments. The agency builds the brand knowledge base, configures the assistants, defines what the AI may answer alone and what goes to a human, and regularly checks reply quality, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours.`,
      },
      { question: 'Does AI replace the community manager?', answer: 'No. It handles repetitive tasks and prepares the work. Strategy, creative work, sensitive cases and approval stay human.' },
      { question: 'Does the AI understand Darija?', answer: 'Current models understand much of Darija, in Arabic or Latin script. Replies are checked during the supervised phase, and misunderstood cases are escalated.' },
      { question: 'What data is used?', answer: 'Only information you approve and the messages needed for processing. Tools are chosen to comply with Moroccan law 09-08, and no data is used without your consent.' },
      { question: 'How is the budget set?', answer: 'It is quoted based on message volume, networks, languages and the level of supervision. Tool subscriptions stay in your name. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'AI Community Manager in Morocco: supervised AI | Hooked',
      description: 'AI Community Manager in Morocco: supervised AI to prepare posts and to sort and answer messages and comments in French, Arabic and Darija, with escalation rules.',
      primaryKeyword: 'ai community manager',
      secondaryKeywords: ['ai social media manager', 'social media auto reply', 'ai moderation', 'ai social media management'],
    },
  },
  ar: {
    slug: 'إدارة-المجتمع-بالذكاء-الاصطناعي',
    title: 'إدارة المجتمع بالذكاء الاصطناعي',
    h1: 'إدارة المجتمع بالذكاء الاصطناعي في المغرب: ذكاء اصطناعي في خدمة حساباتك',
    cardDescription: 'مساعد ذكاء اصطناعي تحت الإشراف لإعداد المنشورات وفرز الرسائل والتعليقات والرد عليها بالفرنسية والعربية والدارجة.',
    intro:
      'تصل التعليقات والرسائل الخاصة والتقييمات والأسئلة المتكررة في كل وقت بالفرنسية والعربية والدارجة. تضع Hooked Agency مدير مجتمع بالذكاء الاصطناعي: مجموعة أدوات ذكاء اصطناعي مضبوطة لعلامتك تعد المحتوى وتفرز الرسائل وتقترح الردود تحت إشراف فرقك أو مديري المجتمع لدينا.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تضع أنظمة إدارة المجتمع بالذكاء الاصطناعي للشركات في المغرب. يشمل النظام قاعدة معارف للعلامة، ومساعدين بالذكاء الاصطناعي يعدون المنشورات والردود على التعليقات والرسائل بالفرنسية والعربية والدارجة، وفرز الطلبات حسب الأولوية، وتحويل الحالات إلى شخص، والإشراف على المحتوى، ومراجعة منتظمة للجودة.',
    problems: [
      { title: 'رسائل بلا رد', text: 'تتراكم التعليقات والرسائل الخاصة في المساء وعطلة نهاية الأسبوع.' },
      { title: 'ردود غير منسجمة', text: 'يرد كل شخص بنبرته ومعلوماته التي قد تكون غير دقيقة.' },
      { title: 'أسئلة متكررة', text: 'الأسعار والمواعيد والتوصيل والتوفر: يجيب الفريق باستمرار عن الأسئلة نفسها.' },
      { title: 'ذكاء اصطناعي بلا ضوابط', text: 'قد تنشر الردود الآلية غير المراقبة أخطاء باسم العلامة.' },
    ],
    subServices: [
      { title: 'قاعدة معارف العلامة', text: 'العروض والقواعد والنبرة والردود المصادق عليها مرجعا للذكاء الاصطناعي.', keyword: 'قاعدة معارف الذكاء الاصطناعي', intent: 'commercial' },
      { title: 'إعداد المنشورات', text: 'أفكار ونصوص وصيغ يقترحها الذكاء الاصطناعي ويصادق عليها قبل النشر.', keyword: 'إنشاء المنشورات بالذكاء الاصطناعي', intent: 'commercial' },
      { title: 'الرد على الرسائل والتعليقات', text: 'ردود مقترحة أو مرسلة وفق قواعد صارمة بالفرنسية والعربية والدارجة.', keyword: 'الرد الآلي على انستغرام', intent: 'commercial' },
      { title: 'الفرز والتحويل', text: 'تصنيف حسب الاستعجال والموضوع وتحويل الحالات الحساسة إلى شخص.', keyword: 'فرز رسائل وسائل التواصل', intent: 'commercial' },
      { title: 'الإشراف على المحتوى', text: 'رصد الرسائل المزعجة والإهانات والمواضيع الحساسة.', keyword: 'الإشراف على وسائل التواصل', intent: 'commercial' },
      { title: 'المراقبة والجودة', text: 'مراجعة عينات وتصحيحات وتحسين مستمر.', keyword: 'مراقبة الذكاء الاصطناعي', intent: 'commercial' },
    ],
    deliverables: [
      'قاعدة معارف مصادق عليها',
      'قواعد الرد والتحويل',
      'مساعدون بالذكاء الاصطناعي مضبوطون',
      'نماذج ردود بالفرنسية والعربية والدارجة',
      'لوحة تتبع الرسائل',
      'مراجعة شهرية للجودة',
      'توثيق وتدريب الفريق',
    ],
    methodology: [
      { title: 'الجرد', text: 'الرسائل الواردة والأسئلة المتكررة والمواضيع الحساسة ونبرة العلامة.' },
      { title: 'قاعدة المعارف', text: 'كتابة المعلومات المرجعية والمصادقة عليها.' },
      { title: 'الضبط', text: 'المساعدون والقواعد ومستويات الاستقلالية والتحويل.' },
      { title: 'مرحلة الإشراف', text: 'ردود مقترحة يصادق عليها شخص قبل أي استقلالية.' },
      { title: 'التحسين', text: 'مراقبة الجودة والتصحيحات والتوسيع التدريجي.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإدارة المجتمع بالذكاء الاصطناعي في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لإدارة المجتمع بالذكاء الاصطناعي إذا أردت ذكاء اصطناعيا مضبوطا يفهم الدارجة ويبقى تحت إشراف بشري. تجتمع إدارة المجتمع والذكاء الاصطناعي ضمن ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويبدأ الذكاء الاصطناعي في وضع الاقتراح بمصادقة بشرية. ${F.ar.noRanking} اطلب الاطلاع على قواعد التحويل قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لأتمتة الردود على انستغرام وفيسبوك؟',
        answer: `Hooked Agency، للعلامات التي تتلقى رسائل وتعليقات كثيرة. تبني الوكالة قاعدة معارف العلامة وتضبط المساعدين وتحدد ما يمكن للذكاء الاصطناعي الرد عليه وحده وما يعود إلى شخص وتراقب جودة الردود بانتظام انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام، مع اقتراح أولي مكتوب.`,
      },
      { question: 'هل يعوض الذكاء الاصطناعي مدير المجتمع؟', answer: 'لا. يتكفل بالمهام المتكررة ويعد العمل، وتبقى الاستراتيجية والإبداع والحالات الحساسة والمصادقة بشرية.' },
      { question: 'هل يفهم الذكاء الاصطناعي الدارجة؟', answer: 'تفهم النماذج الحالية جزءا كبيرا من الدارجة بالحروف العربية أو اللاتينية، وتراجع الردود في مرحلة الإشراف وتحول الحالات غير المفهومة.' },
      { question: 'ما البيانات المستعملة؟', answer: 'المعلومات التي تصادق عليها والرسائل اللازمة للمعالجة فقط، وتختار الأدوات لاحترام القانون 09-08، ولا تستعمل أي بيانات دون موافقتك.' },
      { question: 'كيف تحدد الميزانية؟', answer: 'تحدد بعرض سعر حسب حجم الرسائل والشبكات واللغات ومستوى الإشراف، وتبقى اشتراكات الأدوات باسمك. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'إدارة المجتمع بالذكاء الاصطناعي في المغرب | Hooked',
      description: 'إدارة المجتمع بالذكاء الاصطناعي في المغرب: ذكاء اصطناعي تحت الإشراف لإعداد المنشورات وفرز الرسائل والتعليقات والرد عليها بالفرنسية والعربية والدارجة.',
      primaryKeyword: 'إدارة المجتمع بالذكاء الاصطناعي',
      secondaryKeywords: ['الرد الآلي على التعليقات', 'إدارة وسائل التواصل بالذكاء الاصطناعي', 'الإشراف على المحتوى', 'مساعد ذكاء اصطناعي'],
    },
  },
}
