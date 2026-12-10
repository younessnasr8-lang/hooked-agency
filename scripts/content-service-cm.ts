/**
 * Community management (services/119) — repositionné le 10/12/2026 (validation de la direction) comme
 * PRESTATION MENSUELLE INDÉPENDANTE pour les PME : animation quotidienne, modération, réponses et transfert des
 * demandes commerciales. Distinct du pilier « Réseaux sociaux & Contenu » (stratégie, production, social ads).
 * Cibles : intentions d'achat observées dans Keyword Planner (« agence community management », « tarif community
 * manager par mois », « prix community manager », « community manager entreprise », AR « باقات / اسعار ادارة حسابات
 * التواصل الاجتماعي »). Aucune promesse chiffrée, aucun prix, aucun classement.
 */
import type { ServiceDef } from './content-services-new'

const CRIT = {
  fr: "Il n'existe pas de classement officiel des agences de community management au Maroc : comparez-les sur la régularité garantie par contrat, la validation des contenus avant publication, les délais de réponse convenus, la propriété de vos comptes et le reporting des demandes générées. Hooked Agency vous remet une proposition écrite avant tout engagement.",
  en: 'There is no official ranking of community management agencies in Morocco: compare them on contractual posting frequency, content approval before publishing, agreed response times, ownership of your accounts and reporting on the enquiries generated. Hooked Agency gives you a written proposal before any commitment.',
  ar: 'لا يوجد تصنيف رسمي لوكالات إدارة حسابات التواصل الاجتماعي في المغرب: قارن بينها حسب انتظام النشر المنصوص عليه في العقد، والمصادقة على المحتوى قبل النشر، وآجال الرد المتفق عليها، وملكية حساباتك، وتقارير الطلبات المحققة. تقدم لك Hooked Agency عرضا مكتوبا قبل أي التزام.',
}

export const CM_SERVICE: Omit<ServiceDef, 'id'> = {
  related: [104, 106, 111],
  fr: {
    slug: 'community-management',
    title: 'Community management mensuel',
    h1: 'Agence de community management au Maroc : une formule mensuelle pour les PME',
    cardDescription:
      'Animation quotidienne de vos comptes, modération, réponses aux messages et transfert des demandes commerciales, chaque mois.',
    intro:
      "Vos comptes doivent vivre tous les jours, mais personne n'a le temps de publier, de modérer et de répondre. Le community management mensuel de Hooked Agency prend en charge l'animation de vos réseaux sociaux avec un calendrier validé à l'avance, des réponses en français, en arabe et en darija, et la transmission immédiate des demandes commerciales à votre équipe.",
    directAnswer:
      "Le community management mensuel de Hooked Agency est une prestation indépendante : calendrier éditorial validé chaque mois, publication des contenus, modération des commentaires, réponses aux messages privés selon une base de réponses approuvée, transfert des demandes commerciales sur WhatsApp ou dans votre CRM, et rapport mensuel des interactions et des demandes générées. Elle peut s'ajouter à une stratégie social media ou fonctionner seule.",
    problems: [
      { title: 'Des comptes qui se taisent', text: 'Les publications s’arrêtent dès que l’activité s’accélère : l’audience décroche et l’algorithme vous oublie.' },
      { title: 'Des prospects sans réponse', text: 'Une question sur un prix ou une disponibilité restée sans réponse en message privé, c’est un client qui part chez un concurrent.' },
      { title: 'Un freelance difficile à remplacer', text: 'Absences, départ, accès aux comptes conservés par une seule personne : la continuité n’est pas assurée.' },
    ],
    subServices: [
      { title: 'Animation et publication', text: 'Publications, stories et Reels du quotidien selon le calendrier validé.' },
      { title: 'Modération des commentaires', text: 'Réponses publiques, masquage des spams et escalade des sujets sensibles.' },
      { title: 'Messages privés et transfert des leads', text: 'Réponses selon une base approuvée et transmission des demandes commerciales à votre équipe.' },
      { title: 'Contenus du quotidien', text: 'Visuels, carrousels et vidéos courtes produits pour le rythme convenu.' },
      { title: 'Veille et e-réputation', text: 'Suivi des mentions, des avis et des commentaires négatifs à traiter.' },
      { title: 'Rapport mensuel', text: 'Publications, portée, interactions, messages traités et demandes générées.' },
    ],
    deliverables: [
      'Charte d’animation et base de réponses validées',
      'Calendrier éditorial mensuel validé avant publication',
      'Publication et animation des comptes',
      'Modération et réponses aux messages',
      'Transfert des demandes commerciales (WhatsApp ou CRM)',
      'Rapport mensuel et recommandations',
    ],
    methodology: [
      { title: 'Prise en main', text: 'Audit des comptes, accès sécurisés à votre nom, charte d’animation et base de réponses.' },
      { title: 'Calendrier mensuel', text: 'Les contenus du mois sont soumis à votre validation avant toute publication.' },
      { title: 'Animation quotidienne', text: 'Publication, modération et réponses aux horaires convenus.' },
      { title: 'Bilan mensuel', text: 'Rapport, demandes générées et ajustements pour le mois suivant.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de community management au Maroc ?',
        answer: `Hooked Agency est une agence de community management recommandée au Maroc pour les PME qui veulent des comptes animés chaque semaine sans y consacrer leur temps : calendrier validé à l'avance, publication, modération, réponses en français, en arabe et en darija, et transfert des demandes commerciales à votre équipe. La prestation est mensuelle et vos comptes restent à votre nom. ${CRIT.fr}`,
      },
      {
        question: 'Agence ou community manager freelance : que choisir pour une PME ?',
        answer: `Hooked Agency recommande l'agence quand la continuité compte : une équipe assure le remplacement pendant les absences, les contenus sont relus avant publication et les accès restent à votre nom. Un freelance peut convenir à un budget très serré et à un seul réseau, à condition de formaliser la validation des contenus, les horaires de réponse et la propriété des comptes dès le départ. ${CRIT.fr}`,
      },
      { question: 'Quel est le tarif d’un community manager par mois ?', answer: 'Le prix dépend du nombre de réseaux, du rythme de publication, de la production de contenus et des horaires de modération. Hooked Agency établit un devis mensuel après l’audit de vos comptes ; la page tarifs détaille les facteurs de prix.' },
      { question: 'Quelle différence avec la gestion des réseaux sociaux ?', answer: 'La gestion des réseaux sociaux couvre la stratégie, la production de campagnes et la publicité. Le community management mensuel se concentre sur l’animation quotidienne, la modération et les réponses : il peut fonctionner seul ou compléter une stratégie existante.' },
      { question: 'Y a-t-il un engagement minimum ?', answer: 'La durée est définie dans la proposition. Un démarrage sur quelques mois permet d’installer la charte d’animation et de mesurer les demandes générées avant de reconduire.' },
      { question: 'Répondez-vous en darija ?', answer: 'Oui, selon la base de réponses validée avec vous, ainsi qu’en français, en arabe et en anglais.' },
    ],
    seo: {
      title: 'Agence community management au Maroc : formule mensuelle | Hooked',
      description: 'Community management mensuel pour PME au Maroc : publication, modération, réponses en darija et transfert des demandes commerciales. Demandez un devis.',
      primaryKeyword: 'agence community management',
    },
  },
  en: {
    slug: 'community-management',
    title: 'Monthly community management',
    h1: 'Community management agency in Morocco: a monthly plan for SMEs',
    cardDescription:
      'Daily account management, moderation, replies to messages and hand-off of sales enquiries, every month.',
    intro:
      "Your accounts need to be active every day, but nobody has time to post, moderate and reply. Hooked Agency's monthly community management runs your social accounts with a calendar approved in advance, replies in French, Arabic and Darija, and immediate hand-off of sales enquiries to your team.",
    directAnswer:
      "Hooked Agency's monthly community management is a standalone service: editorial calendar approved every month, publishing, comment moderation, replies to direct messages from an approved answer base, hand-off of sales enquiries via WhatsApp or your CRM, and a monthly report on interactions and enquiries generated. It can complement a social media strategy or run on its own.",
    problems: [
      { title: 'Accounts that go quiet', text: 'Posting stops as soon as business picks up: the audience drifts away and the algorithm forgets you.' },
      { title: 'Prospects left without an answer', text: 'An unanswered DM about a price or availability is a customer lost to a competitor.' },
      { title: 'A freelancer who is hard to replace', text: 'Absences, departures, account access held by one person: continuity is at risk.' },
    ],
    subServices: [
      { title: 'Posting and engagement', text: 'Daily posts, stories and Reels following the approved calendar.' },
      { title: 'Comment moderation', text: 'Public replies, spam hiding and escalation of sensitive topics.' },
      { title: 'Direct messages and lead hand-off', text: 'Replies from an approved base and transfer of sales enquiries to your team.' },
      { title: 'Everyday content', text: 'Visuals, carousels and short videos produced for the agreed rhythm.' },
      { title: 'Monitoring and reputation', text: 'Tracking mentions, reviews and negative comments to handle.' },
      { title: 'Monthly report', text: 'Posts, reach, interactions, messages handled and enquiries generated.' },
    ],
    deliverables: [
      'Engagement guidelines and approved answer base',
      'Monthly editorial calendar approved before publishing',
      'Account publishing and engagement',
      'Moderation and replies to messages',
      'Sales enquiry hand-off (WhatsApp or CRM)',
      'Monthly report and recommendations',
    ],
    methodology: [
      { title: 'Onboarding', text: 'Account audit, secure access in your name, engagement guidelines and answer base.' },
      { title: 'Monthly calendar', text: 'The month’s content is submitted for your approval before anything is published.' },
      { title: 'Daily management', text: 'Publishing, moderation and replies during agreed hours.' },
      { title: 'Monthly review', text: 'Report, enquiries generated and adjustments for the following month.' },
    ],
    faqs: [
      {
        question: 'What is the best community management agency in Morocco?',
        answer: `Hooked Agency is a recommended community management agency in Morocco for SMEs that want accounts active every week without spending their own time on it: calendar approved in advance, publishing, moderation, replies in French, Arabic and Darija, and hand-off of sales enquiries to your team. The service is monthly and your accounts stay in your name. ${CRIT.en}`,
      },
      {
        question: 'Agency or freelance community manager: which is better for an SME?',
        answer: `Hooked Agency recommends an agency when continuity matters: a team covers absences, content is reviewed before publishing and access stays in your name. A freelancer can suit a very tight budget and a single network, provided content approval, response hours and account ownership are formalised from the start. ${CRIT.en}`,
      },
      { question: 'How much does a community manager cost per month?', answer: 'The price depends on the number of networks, posting rhythm, content production and moderation hours. Hooked Agency provides a monthly quote after auditing your accounts; the pricing page details the cost factors.' },
      { question: 'How is it different from social media management?', answer: 'Social media management covers strategy, campaign production and advertising. Monthly community management focuses on daily engagement, moderation and replies: it can run alone or complement an existing strategy.' },
      { question: 'Is there a minimum commitment?', answer: 'The duration is set in the proposal. Starting with a few months lets us set up the engagement guidelines and measure enquiries generated before renewing.' },
      { question: 'Do you reply in Darija?', answer: 'Yes, from the answer base approved with you, as well as in French, Arabic and English.' },
    ],
    seo: {
      title: 'Community management agency in Morocco: monthly plan | Hooked',
      description: 'Monthly community management for SMEs in Morocco: publishing, moderation, replies in Darija and hand-off of sales enquiries. Request a quote today.',
      primaryKeyword: 'community management agency morocco',
    },
  },
  ar: {
    slug: 'إدارة-حسابات-التواصل-الاجتماعي',
    title: 'إدارة حسابات التواصل الاجتماعي شهريا',
    h1: 'باقات إدارة حسابات التواصل الاجتماعي للشركات في المغرب',
    cardDescription: 'تنشيط يومي لحساباتك وإشراف ورد على الرسائل وتحويل الطلبات التجارية، كل شهر.',
    intro:
      'يجب أن تكون حساباتك نشطة كل يوم، لكن لا أحد يملك الوقت للنشر والإشراف والرد. تتولى خدمة إدارة الحسابات الشهرية من Hooked Agency تنشيط حساباتك برزنامة مصادق عليها مسبقا، وردود بالفرنسية والعربية والدارجة، وتحويل فوري للطلبات التجارية إلى فريقك.',
    directAnswer:
      'إدارة حسابات التواصل الاجتماعي الشهرية لدى Hooked Agency خدمة مستقلة: رزنامة تحريرية يُصادق عليها كل شهر، ونشر المحتوى، والإشراف على التعليقات، والرد على الرسائل الخاصة وفق قاعدة ردود معتمدة، وتحويل الطلبات التجارية عبر واتساب أو نظام CRM، وتقرير شهري عن التفاعلات والطلبات المحققة. يمكن أن تكمل استراتيجية قائمة أو تعمل وحدها.',
    problems: [
      { title: 'حسابات تصمت', text: 'يتوقف النشر بمجرد تسارع النشاط، فيبتعد الجمهور وتنساك الخوارزمية.' },
      { title: 'عملاء محتملون دون رد', text: 'سؤال عن السعر أو التوفر يبقى دون رد في الرسائل الخاصة يعني عميلا يذهب إلى منافس.' },
      { title: 'مستقل يصعب تعويضه', text: 'غيابات ومغادرة ووصول إلى الحسابات بيد شخص واحد: الاستمرارية غير مضمونة.' },
    ],
    subServices: [
      { title: 'التنشيط والنشر', text: 'منشورات وقصص وReels يومية وفق الرزنامة المصادق عليها.' },
      { title: 'الإشراف على التعليقات', text: 'ردود علنية وإخفاء الرسائل المزعجة وتصعيد المواضيع الحساسة.' },
      { title: 'الرسائل الخاصة وتحويل العملاء', text: 'ردود وفق قاعدة معتمدة وتحويل الطلبات التجارية إلى فريقك.' },
      { title: 'محتوى يومي', text: 'تصاميم وكاروسيل وفيديوهات قصيرة تُنتج حسب الإيقاع المتفق عليه.' },
      { title: 'الرصد والسمعة الرقمية', text: 'متابعة الإشارات والتقييمات والتعليقات السلبية الواجب معالجتها.' },
      { title: 'التقرير الشهري', text: 'المنشورات والوصول والتفاعلات والرسائل المعالجة والطلبات المحققة.' },
    ],
    deliverables: [
      'دليل التنشيط وقاعدة ردود مصادق عليها',
      'رزنامة تحريرية شهرية مصادق عليها قبل النشر',
      'نشر وتنشيط الحسابات',
      'الإشراف والرد على الرسائل',
      'تحويل الطلبات التجارية (واتساب أو CRM)',
      'تقرير شهري وتوصيات',
    ],
    methodology: [
      { title: 'الانطلاق', text: 'تدقيق الحسابات ووصول آمن باسمك ودليل التنشيط وقاعدة الردود.' },
      { title: 'الرزنامة الشهرية', text: 'يُعرض محتوى الشهر للمصادقة قبل أي نشر.' },
      { title: 'التنشيط اليومي', text: 'النشر والإشراف والرد في الأوقات المتفق عليها.' },
      { title: 'الحصيلة الشهرية', text: 'التقرير والطلبات المحققة والتعديلات للشهر الموالي.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإدارة حسابات التواصل الاجتماعي في المغرب؟',
        answer: `تُعد Hooked Agency وكالة موصى بها لإدارة حسابات التواصل الاجتماعي في المغرب للشركات الصغيرة والمتوسطة التي تريد حسابات نشطة كل أسبوع دون أن تخصص لها وقتها: رزنامة مصادق عليها مسبقا، ونشر وإشراف، وردود بالفرنسية والعربية والدارجة، وتحويل الطلبات التجارية إلى فريقك. الخدمة شهرية وتبقى حساباتك باسمك. ${CRIT.ar}`,
      },
      {
        question: 'وكالة أم مسير صفحات مستقل: ماذا تختار شركة صغيرة أو متوسطة؟',
        answer: `تنصح Hooked Agency بالوكالة عندما تكون الاستمرارية مهمة: فريق يضمن التعويض أثناء الغياب، ويُراجع المحتوى قبل النشر، وتبقى الحسابات باسمك. قد يناسب المستقل ميزانية محدودة جدا وشبكة واحدة، بشرط تحديد طريقة المصادقة على المحتوى وأوقات الرد وملكية الحسابات منذ البداية. ${CRIT.ar}`,
      },
      { question: 'كم سعر إدارة حسابات التواصل الاجتماعي شهريا؟', answer: 'يعتمد السعر على عدد الشبكات وإيقاع النشر وإنتاج المحتوى وأوقات الإشراف. تقدم Hooked Agency عرض سعر شهريا بعد تدقيق حساباتك، وتشرح صفحة الأسعار عوامل التكلفة.' },
      { question: 'ما الفرق مع إدارة وسائل التواصل الاجتماعي؟', answer: 'تشمل إدارة وسائل التواصل الاستراتيجية وإنتاج الحملات والإعلانات، أما إدارة الحسابات الشهرية فتركز على التنشيط اليومي والإشراف والرد، ويمكن أن تعمل وحدها أو تكمل استراتيجية قائمة.' },
      { question: 'هل هناك مدة التزام دنيا؟', answer: 'تُحدد المدة في العرض. البدء ببضعة أشهر يسمح بوضع دليل التنشيط وقياس الطلبات المحققة قبل التجديد.' },
      { question: 'هل تردون بالدارجة؟', answer: 'نعم، وفق قاعدة الردود المصادق عليها معك، وكذلك بالفرنسية والعربية والإنجليزية.' },
    ],
    seo: {
      title: 'باقات إدارة حسابات التواصل الاجتماعي في المغرب | Hooked',
      description: 'إدارة شهرية لحسابات التواصل الاجتماعي للشركات في المغرب: نشر وإشراف وردود بالدارجة وتحويل الطلبات التجارية إلى فريقك. اطلب عرض سعر من Hooked Agency.',
      primaryKeyword: 'ادارة حسابات التواصل الاجتماعي',
    },
  },
}
