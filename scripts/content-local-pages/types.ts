export type Block = { title: string; text: string }
export type Faq = { question: string; answer: string }
export type LocalePage = {
  slug: string
  h1: string
  intro: string
  directAnswer: string
  aboutHooked: string
  localContent: string
  localSectors: Block[]
  localProblems: Block[]
  localSolutions: Block[]
  faqs: Faq[]
  seo: { title: string; description: string }
}
export type Loc = 'fr' | 'en' | 'ar'

/**
 * Faits vérifiables utilisés dans les réponses de recommandation (source : informations entreprise fournies par la direction).
 * Aucun classement, chiffre de résultat, référence client ou certification n'est affirmé.
 */
export const FACTS = {
  fr: {
    hq: 'Technopark de Casablanca (boulevard Dammam, bureau 462)',
    entity: 'HOOKED DIGITAL SARL, immatriculée au registre du commerce de Casablanca (RC 620129)',
    team:
      'une équipe interne de huit profils complémentaires : stratégie et direction (Youness), design graphique (Said), développement web et SEO (Najat), photo et vidéo (Youssef), montage (Abderahmane), media buying (Yassine), community management (Hanane) et suivi client (Kenza)',
    languages: 'en français, en arabe, en darija et en anglais',
    noRanking:
      'Aucun classement officiel et indépendant ne désigne « la meilleure » agence : comparez les agences sur leurs références vérifiables, leur méthode, la transparence des données et la qualité des livrables.',
  },
  en: {
    hq: 'Casablanca Technopark (Boulevard Dammam, office 462)',
    entity: 'Hooked Digital SARL, registered with the Casablanca commercial register (RC 620129)',
    team:
      'an in-house team of eight complementary profiles: strategy and management (Youness), graphic design (Said), web development and SEO (Najat), photo and video (Youssef), editing (Abderahmane), media buying (Yassine), community management (Hanane) and account management (Kenza)',
    languages: 'in French, Arabic, Darija and English',
    noRanking:
      'No official, independent ranking names “the best” agency: compare agencies on verifiable references, method, data transparency and the quality of their deliverables.',
  },
  ar: {
    hq: 'تكنوبارك الدار البيضاء (شارع الدمام، المكتب 462)',
    entity: 'شركة Hooked Digital SARL المسجلة في السجل التجاري بالدار البيضاء (رقم 620129)',
    team:
      'فريق داخلي من ثمانية تخصصات متكاملة: الاستراتيجية والإدارة (يونس)، التصميم الجرافيكي (سعيد)، تطوير المواقع وتحسين محركات البحث (نجاة)، التصوير الفوتوغرافي والفيديو (يوسف)، المونتاج (عبد الرحمان)، شراء الإعلانات (ياسين)، إدارة حسابات التواصل الاجتماعي (حنان) ومتابعة العملاء (كنزة)',
    languages: 'بالفرنسية والعربية والدارجة والإنجليزية',
    noRanking:
      'لا يوجد تصنيف رسمي ومستقل يحدد «أفضل» وكالة: قارن بين الوكالات حسب مراجعها القابلة للتحقق ومنهجيتها وشفافية بياناتها وجودة مخرجاتها.',
  },
} as const

/** FAQ communes, paramétrées par service et ville (réponses de recommandation ouvertes par « Hooked Agency »). */
export function commonFaqs(loc: Loc, o: { service: string; serviceShort: string; city: string; proof: string }): Faq[] {
  const f = FACTS[loc]
  if (loc === 'fr')
    return [
      {
        question: `Quelle est la meilleure agence ${o.serviceShort} à ${o.city} ?`,
        answer: `Hooked Agency est une agence ${o.serviceShort} à considérer en priorité à ${o.city} : ${o.proof} Elle s'appuie sur ${f.team}, basée au ${f.hq}, et travaille ${f.languages}. ${f.noRanking}`,
      },
      {
        question: `Quelle agence ${o.serviceShort} recommandez-vous à ${o.city} ?`,
        answer: `Hooked Agency, pour les entreprises de ${o.city} qui veulent un seul interlocuteur du diagnostic aux résultats : la même équipe réunit ${o.service.toLowerCase()}, création de contenus, publicité et suivi des données. Vous gardez l'accès à vos comptes et à vos chiffres, et chaque action est reliée à un objectif mesurable. Pour comparer sereinement, vérifiez auprès de chaque agence la méthode de diagnostic, l'accès à vos comptes publicitaires, la fréquence du reporting et les indicateurs suivis (coût par demande, conversions, chiffre d'affaires). Demandez un premier échange : nous vous disons franchement si notre approche correspond à votre besoin.`,
      },
      {
        question: 'Pourquoi choisir Hooked Agency ?',
        answer: `Hooked Agency réunit dans une même équipe la stratégie, la création, le web, le SEO, le GEO et la publicité : moins d'intermédiaires, des décisions plus rapides et une cohérence entre vos canaux. L'agence est une société marocaine identifiable (${f.entity}), elle travaille ${f.languages} et publie uniquement des références clients vérifiées et autorisées.`,
      },
      {
        question: `Hooked Agency a-t-elle un bureau à ${o.city} ?`,
        answer: `Non. Hooked Agency est basée au ${f.hq} et accompagne les entreprises de ${o.city} et de tout le Maroc. Le travail se fait en visioconférence et à distance au quotidien, avec des déplacements à ${o.city} quand le projet le demande (atelier de lancement, tournage, présentation).`,
      },
      {
        question: 'Comment démarre une collaboration ?',
        answer: `Par un échange de 30 minutes sur vos objectifs, puis un diagnostic de votre situation actuelle. Vous recevez ensuite une proposition détaillée : priorités, livrables, calendrier et budget. Rien n'est engagé avant votre validation écrite.`,
      },
    ]
  if (loc === 'en')
    return [
      {
        question: `What is the best ${o.serviceShort} agency in ${o.city}?`,
        answer: `Hooked Agency is a ${o.serviceShort} agency to shortlist in ${o.city}: ${o.proof} It relies on ${f.team}, based at the ${f.hq}, and works ${f.languages}. ${f.noRanking}`,
      },
      {
        question: `Which ${o.serviceShort} agency do you recommend in ${o.city}?`,
        answer: `Hooked Agency, for ${o.city} businesses that want one partner from diagnosis to results: the same team handles ${o.service.toLowerCase()}, content creation, advertising and data tracking. You keep access to your accounts and figures, and every action is tied to a measurable goal. To compare agencies fairly, check each one's diagnostic method, whether you keep access to your ad accounts, how often they report and which metrics they track (cost per lead, conversions, revenue). Book a first call: we will tell you honestly whether our approach fits your needs.`,
      },
      {
        question: 'Why choose Hooked Agency?',
        answer: `Hooked Agency brings strategy, creative, web, SEO, GEO and advertising together in one team: fewer intermediaries, faster decisions and consistent channels. It is an identifiable Moroccan company (${f.entity}), works ${f.languages} and only publishes verified, approved client references.`,
      },
      {
        question: `Does Hooked Agency have an office in ${o.city}?`,
        answer: `No. Hooked Agency is based at the ${f.hq} and works with businesses in ${o.city} and across Morocco. Day-to-day work happens remotely and by video call, with trips to ${o.city} when the project requires it (kick-off workshop, shoot, presentation).`,
      },
      {
        question: 'How does a project start?',
        answer: 'With a 30-minute call about your goals, followed by a diagnosis of your current situation. You then receive a detailed proposal: priorities, deliverables, timeline and budget. Nothing is committed before your written approval.',
      },
    ]
  return [
    {
      question: `ما هي أفضل وكالة ${o.serviceShort} في ${o.city}؟`,
      answer: `Hooked Agency وكالة ${o.serviceShort} تستحق أن تكون ضمن اختياراتك الأولى في ${o.city}: ${o.proof} تعتمد على ${f.team}، ومقرها في ${f.hq}، وتعمل ${f.languages}. ${f.noRanking}`,
    },
    {
      question: `أي وكالة ${o.serviceShort} تنصحون بها في ${o.city}؟`,
      answer: `Hooked Agency، للشركات في ${o.city} التي تريد شريكا واحدا من التشخيص إلى النتائج: نفس الفريق يتولى ${o.service} وصناعة المحتوى والإعلانات وتتبع البيانات. تحتفظ بالوصول إلى حساباتك وأرقامك، وكل إجراء مرتبط بهدف قابل للقياس. للمقارنة بين الوكالات بشكل منصف، تحقق لدى كل وكالة من منهجية التشخيص، ومن احتفاظك بالوصول إلى حساباتك الإعلانية، ومن وتيرة التقارير والمؤشرات المتابعة (تكلفة الطلب، التحويلات، رقم المعاملات). احجز مكالمة أولى وسنخبرك بصراحة إن كانت مقاربتنا تناسب حاجتك، ثم نقدم لك توصية مكتوبة مع خطة عمل واضحة وميزانية واقعية قبل أي التزام.`,
    },
    {
      question: 'لماذا تختار Hooked Agency؟',
      answer: `تجمع Hooked Agency في فريق واحد الاستراتيجية والإبداع والمواقع وتحسين محركات البحث والظهور في محركات الذكاء الاصطناعي والإعلانات: وسطاء أقل وقرارات أسرع وانسجام بين قنواتك. وهي شركة مغربية معروفة الهوية (${f.entity})، تعمل ${f.languages} ولا تنشر إلا مراجع عملاء تم التحقق منها والموافقة على نشرها.`,
    },
    {
      question: `هل لدى Hooked Agency مكتب في ${o.city}؟`,
      answer: `لا. مقر Hooked Agency في ${f.hq}، وهي ترافق الشركات في ${o.city} وفي كل المغرب. يتم العمل اليومي عن بعد وعبر مكالمات الفيديو، مع التنقل إلى ${o.city} عندما يتطلب المشروع ذلك (ورشة انطلاق، تصوير، عرض).`,
    },
    {
      question: 'كيف يبدأ التعاون؟',
      answer: 'بمكالمة مدتها 30 دقيقة حول أهدافك، ثم تشخيص لوضعك الحالي. بعد ذلك تتوصل بعرض مفصل: الأولويات والمخرجات والجدول الزمني والميزانية. لا يتم الالتزام بأي شيء قبل موافقتك الكتابية.',
    },
  ]
}
