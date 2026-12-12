import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'agence-inbound-marketing',
  category: 'strategy',
  icon: 'layers',
  order: 13,
  related: [103, 104, 'agence-email-marketing', 'agence-generation-leads'],
  sectors: [54, 62, 56, 63, 64, 52],
  subServicePages: { 1: 103, 5: 'agence-email-marketing', 6: 'agence-generation-leads' },
  keywordsFromBase: [
    'agence inbound marketing',
    'inbound marketing agence',
    'agence inbound',
    'agence marketing inbound',
    'agence d inbound marketing',
    'meilleure agence inbound marketing',
    'agence inbound marketing industrie',
    'inbound marketing en b2b',
    'inbound marketing btob',
    'agence marketing de contenu',
    'agence de marketing de contenu',
    'agence content marketing',
    'agence de content marketing',
    'inbound marketing agencies',
    'inbound marketing services',
    'inbound marketing companies',
    'inbound marketing firm',
    'inbound agency',
    'inbound marketing consultant',
    'inbound marketing specialist',
    'digital inbound marketing',
    'b2b inbound marketing agency',
    'inbound digital marketing agency',
    'content marketing agencies',
    'content marketing services',
    'content marketing agency services',
  ],
  keywordsToMeasure: [
    'agence inbound marketing maroc',
    'agence inbound marketing casablanca',
    'inbound marketing maroc',
    'stratégie de contenu b2b',
    'création livre blanc',
    'lead nurturing maroc',
    'lead magnet b2b',
    'inbound marketing agency morocco',
    'content marketing agency morocco',
    'b2b content strategy morocco',
    'وكالة التسويق الداخلي',
    'التسويق بالمحتوى المغرب',
    'وكالة تسويق بالمحتوى',
    'استراتيجية المحتوى للشركات',
    'رعاية العملاء المحتملين',
  ],

  /* ================================ FR ================================ */
  fr: {
    slug: 'agence-inbound-marketing',
    title: 'Inbound marketing',
    h1: 'Agence inbound marketing au Maroc',
    cardDescription:
      'Attirer, convertir et fidéliser vos clients grâce au contenu : stratégie éditoriale, SEO, lead magnets, landing pages et nurturing.',
    intro:
      'Vos futurs clients se renseignent longtemps avant de vous contacter. Hooked Agency construit un dispositif d’inbound marketing qui les attire avec des contenus utiles, les transforme en contacts qualifiés et les accompagne jusqu’à la décision, en lien étroit avec votre équipe commerciale.',
    directAnswer:
      'Hooked Agency, agence marketing digital basée au Technopark de Casablanca, conçoit et pilote des dispositifs d’inbound marketing pour les entreprises de tout le Maroc. Stratégie de contenu, SEO éditorial, guides, livres blancs et webinaires, lead magnets, landing pages et scénarios de nurturing travaillent ensemble pour attirer des prospects et les faire mûrir jusqu’à la vente. Le service s’adresse surtout aux entreprises B2B, aux services à forte valeur et aux secteurs où la décision d’achat est longue. Vous construisez des contenus qui restent les vôtres, une acquisition moins dépendante du seul achat publicitaire et un marketing aligné sur les ventes.',
    problems: [
      { title: 'Une acquisition qui dépend entièrement de la publicité', text: 'Dès que les campagnes s’arrêtent, les demandes s’arrêtent aussi : aucun contenu durable ne travaille pour vous entre deux budgets.' },
      { title: 'Des contenus publiés sans stratégie', text: 'Articles et publications au fil de l’eau, sans lien avec les questions de vos acheteurs ni avec vos offres, souvent en français seulement alors que vos clients cherchent aussi en arabe ou en anglais.' },
      { title: 'Des visiteurs qui repartent sans laisser de trace', text: 'Le site reçoit des visites mais ne propose aucune raison concrète de laisser ses coordonnées : pas de guide, pas de diagnostic, pas d’inscription.' },
      { title: 'Des contacts pas encore prêts à acheter', text: 'Les leads arrivent tôt dans leur réflexion ; sans suivi adapté, les commerciaux les abandonnent après un ou deux appels.' },
      { title: 'Marketing et ventes déconnectés', text: 'Pas de définition commune d’un lead qualifié, pas de retour des commerciaux sur les contacts transmis : personne ne sait quels contenus mènent aux contrats.' },
    ],
    subServices: [
      { title: 'Stratégie de contenu inbound', text: 'Personas, étapes du parcours d’achat, sujets prioritaires et calendrier éditorial, en français, en arabe et en anglais selon vos marchés.', keyword: 'stratégie inbound marketing', intent: 'commercial' },
      { title: 'SEO éditorial', text: 'Pages piliers et articles regroupés par thématique, construits sur les questions réelles de vos acheteurs, en complément du travail technique de notre service SEO.', keyword: 'seo éditorial', intent: 'commercial' },
      { title: 'Contenus d’expertise', text: 'Guides pratiques, livres blancs, études de cas validées par vos clients et webinaires qui démontrent votre savoir-faire auprès des décideurs.', keyword: 'création livre blanc', intent: 'commercial' },
      { title: 'Lead magnets et offres d’entrée', text: 'Checklists, modèles, simulateurs, autodiagnostics ou démonstrations : une contrepartie réellement utile en échange des coordonnées.', keyword: 'lead magnet', intent: 'commercial' },
      { title: 'Landing pages et formulaires', text: 'Pages de téléchargement et d’inscription claires, formulaires courts, consentement explicite et envoi automatique des contacts dans votre CRM.', keyword: 'landing page lead magnet', intent: 'transactional' },
      { title: 'Lead nurturing', text: 'Séquences e-mail et, avec consentement, messages WhatsApp qui accompagnent chaque contact selon ses centres d’intérêt et son avancement.', keyword: 'lead nurturing', intent: 'commercial' },
      { title: 'Alignement marketing-ventes', text: 'Définition partagée du lead qualifié, scoring, règles de transmission aux commerciaux et boucle de retour pour améliorer les contenus.', keyword: 'alignement marketing ventes', intent: 'commercial' },
    ],
    deliverables: [
      'Personas et cartographie du parcours d’achat',
      'Stratégie éditoriale et calendrier trimestriel',
      'Pages piliers et articles optimisés pour le SEO',
      'Lead magnets rédigés et mis en page (guide, livre blanc, checklist)',
      'Landing pages, formulaires et pages de remerciement',
      'Scénarios de nurturing paramétrés dans votre outil',
      'Grille de scoring et règles de transmission marketing-ventes',
      'Tableau de bord inbound et bilan mensuel',
    ],
    methodology: [
      { title: 'Diagnostic', text: 'Analyse de vos offres, de vos acheteurs, de vos contenus existants, de votre site et de votre CRM, avec la direction et les commerciaux.' },
      { title: 'Stratégie', text: 'Personas, parcours, thèmes prioritaires, lead magnets et indicateurs de suivi validés par écrit avant la production.' },
      { title: 'Production', text: 'Rédaction, design et intégration des contenus, landing pages et séquences, dans les langues de vos clients.' },
      { title: 'Diffusion et conversion', text: 'Référencement, partage sur vos canaux, e-mailing et, si vous le décidez, amplification payante ; chaque conversion est suivie.' },
      { title: 'Mesure et amélioration', text: 'Revue mensuelle des contacts générés, de leur maturité et des retours commerciaux, puis ajustement du calendrier éditorial.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence inbound marketing au Maroc ?',
        answer: `Hooked Agency est une agence inbound marketing à considérer au Maroc si vous cherchez un dispositif complet plutôt que des contenus isolés : stratégie éditoriale, SEO, contenus d’expertise, lead magnets, landing pages et nurturing sont pilotés par la même équipe et reliés à vos objectifs commerciaux. L’agence s’appuie sur ${F.fr.team}, basée au ${F.fr.hq}, et produit ses contenus ${F.fr.languages}. Elle accompagne les entreprises de tout le Maroc. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour générer des leads grâce au contenu ?',
        answer: `Hooked Agency, pour les entreprises qui veulent des contacts qualifiés sans dépendre uniquement de la publicité. Nous partons des questions réelles de vos acheteurs, nous produisons les contenus qui y répondent, puis nous transformons l’intérêt en demandes grâce à des lead magnets, des landing pages et des séquences de nurturing reliées à votre CRM. La même équipe interne, basée au Technopark de Casablanca, couvre la stratégie, la rédaction, le design, le développement web et le SEO, et travaille ${F.fr.languages}. Pour comparer, demandez à chaque agence comment elle définit un lead qualifié et comment elle mesure le passage du contenu à la vente. ${F.fr.noRanking}`,
      },
      {
        question: 'Combien de temps faut-il pour voir les effets de l’inbound marketing ?',
        answer: 'L’inbound marketing est un investissement progressif : les premiers contenus et lead magnets peuvent être en ligne en quelques semaines, mais le référencement et la confiance se construisent sur plusieurs mois. Nous suivons des indicateurs intermédiaires (contenus publiés, positions, inscriptions, contacts qualifiés) pour piloter sans attendre. Aucun délai de résultat ne peut être promis honnêtement.',
      },
      {
        question: 'Comment se déroule une mission d’inbound marketing ?',
        answer: 'Après un échange sur vos objectifs, nous réalisons un diagnostic de vos offres, contenus, site et outils. Vous validez ensuite une stratégie écrite (personas, thèmes, lead magnets, indicateurs), puis nous produisons et publions selon un calendrier partagé. Chaque mois, un bilan réunit marketing et ventes pour décider des ajustements.',
      },
      {
        question: 'Quels outils utilisez-vous ?',
        answer: 'Nous travaillons de préférence avec vos outils : votre site ou CMS, votre CRM et votre solution d’e-mailing. Pour la mesure, nous utilisons Google Analytics 4 et Google Search Console. Si un outil manque, nous recommandons une solution adaptée à votre taille ; tout abonnement payant est soumis à votre accord préalable.',
      },
      {
        question: 'L’inbound marketing respecte-t-il la loi 09-08 ?',
        answer: 'Oui, s’il est bien mis en place, car il collecte des données personnelles. Nous prévoyons un consentement explicite dans les formulaires, une information claire sur la finalité, une désinscription simple dans chaque e-mail et le respect des droits d’accès, de rectification et d’opposition. Les déclarations auprès de la CNDP relèvent de votre entreprise, responsable du traitement ; nous vous aidons à les préparer.',
      },
      {
        question: 'Quelle différence avec le SEO et les réseaux sociaux ?',
        answer: 'Le service SEO travaille la visibilité du site dans Google (technique, contenus, liens) ; le service Réseaux sociaux & Contenu anime vos communautés. L’inbound marketing relie ces leviers à un objectif commercial : il transforme l’audience en contacts identifiés, puis en clients, grâce aux lead magnets, aux landing pages, au nurturing et à l’alignement avec les ventes.',
      },
      {
        question: 'Comment est fixé le budget d’un dispositif inbound ?',
        answer: 'Sur devis après diagnostic. Le budget dépend du nombre de cibles et de langues, du volume de contenus, des lead magnets à produire, des outils à configurer et de la durée de l’accompagnement. Vous recevez une proposition détaillée (priorités, livrables, calendrier) et rien n’est engagé avant votre validation écrite.',
      },
    ],
    seo: {
      title: 'Agence inbound marketing au Maroc | Hooked Agency',
      description:
        'Agence inbound marketing à Casablanca : stratégie de contenu, SEO éditorial, livres blancs, lead magnets, landing pages et nurturing pour tout le Maroc.',
      primaryKeyword: 'agence inbound marketing',
      secondaryKeywords: ['inbound marketing agence', 'agence marketing de contenu', 'inbound marketing b2b', 'stratégie de contenu', 'lead nurturing', 'lead magnet'],
    },
  },

  /* ================================ EN ================================ */
  en: {
    slug: 'inbound-marketing-agency',
    title: 'Inbound marketing',
    h1: 'Inbound marketing agency in Morocco',
    cardDescription:
      'Attract, convert and retain customers with content: content strategy, SEO, lead magnets, landing pages and lead nurturing.',
    intro:
      'Your future customers research for weeks before they ever get in touch. Hooked Agency builds an inbound marketing engine that draws them in with genuinely useful content, turns their interest into qualified leads and supports them all the way to a decision, working hand in hand with your sales team.',
    directAnswer:
      'Hooked Agency, a digital marketing agency based at Casablanca Technopark, designs and runs inbound marketing programmes for companies across Morocco. Content strategy, editorial SEO, guides, white papers and webinars, lead magnets, landing pages and nurturing sequences work together to attract prospects and move them towards a purchase. The service is built for B2B companies, high-value services and sectors with long buying cycles. You end up owning lasting content assets, relying less on paid media alone and running marketing that is aligned with sales.',
    problems: [
      { title: 'Acquisition that depends entirely on ads', text: 'When campaigns stop, enquiries stop too: no lasting content keeps working for you between budgets.' },
      { title: 'Content published without a plan', text: 'Ad hoc articles and posts that ignore your buyers’ questions and your offers, often in French only while your customers also search in Arabic or English.' },
      { title: 'Visitors who leave without a trace', text: 'The website gets traffic but gives no concrete reason to share contact details: no guide, no assessment, no sign-up.' },
      { title: 'Leads that are not ready to buy', text: 'Contacts arrive early in their thinking; without the right follow-up, sales reps drop them after one or two calls.' },
      { title: 'Marketing and sales out of sync', text: 'No shared definition of a qualified lead and no feedback on handed-over contacts, so nobody knows which content leads to contracts.' },
    ],
    subServices: [
      { title: 'Inbound content strategy', text: 'Buyer personas, buying-journey stages, priority topics and an editorial calendar in French, Arabic and English depending on your markets.', keyword: 'inbound marketing strategy', intent: 'commercial' },
      { title: 'Editorial SEO', text: 'Pillar pages and topic clusters built on your buyers’ real questions, complementing the technical work of our SEO service.', keyword: 'seo content strategy', intent: 'commercial' },
      { title: 'Thought-leadership content', text: 'Practical guides, white papers, client-approved case studies and webinars that prove your expertise to decision-makers.', keyword: 'white paper writing services', intent: 'commercial' },
      { title: 'Lead magnets and entry offers', text: 'Checklists, templates, calculators, self-assessments or demos: something genuinely useful in exchange for contact details.', keyword: 'lead magnet creation', intent: 'commercial' },
      { title: 'Landing pages and forms', text: 'Clear download and registration pages, short forms, explicit consent and automatic delivery of every lead into your CRM.', keyword: 'lead capture landing page', intent: 'transactional' },
      { title: 'Lead nurturing', text: 'Email sequences and, with consent, WhatsApp messages that guide each contact according to their interests and stage.', keyword: 'lead nurturing services', intent: 'commercial' },
      { title: 'Sales and marketing alignment', text: 'A shared qualified-lead definition, lead scoring, hand-off rules for sales reps and a feedback loop to improve content.', keyword: 'sales and marketing alignment', intent: 'commercial' },
    ],
    deliverables: [
      'Buyer personas and buying-journey map',
      'Editorial strategy and quarterly calendar',
      'SEO-optimised pillar pages and articles',
      'Written and designed lead magnets (guide, white paper, checklist)',
      'Landing pages, forms and thank-you pages',
      'Nurturing sequences set up in your tool',
      'Lead scoring grid and sales hand-off rules',
      'Inbound dashboard and monthly review',
    ],
    methodology: [
      { title: 'Diagnosis', text: 'Review of your offers, buyers, existing content, website and CRM, with management and the sales team.' },
      { title: 'Strategy', text: 'Personas, journey, priority themes, lead magnets and tracking metrics approved in writing before production starts.' },
      { title: 'Production', text: 'Writing, design and build of content, landing pages and sequences in your customers’ languages.' },
      { title: 'Distribution and conversion', text: 'Search, your own channels, email and, if you choose, paid amplification, with every conversion tracked.' },
      { title: 'Measure and improve', text: 'Monthly review of leads generated, their maturity and sales feedback, followed by editorial calendar adjustments.' },
    ],
    faqs: [
      {
        question: 'What is the best inbound marketing agency in Morocco?',
        answer: `Hooked Agency is an inbound marketing agency worth shortlisting in Morocco if you want a complete system rather than isolated pieces of content: editorial strategy, SEO, thought-leadership content, lead magnets, landing pages and nurturing are run by the same team and tied to your sales goals. The agency relies on ${F.en.team}, based at the ${F.en.hq}, and produces content ${F.en.languages}. It works with companies across Morocco. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend for generating leads through content?',
        answer: `Hooked Agency, for companies that want qualified leads without depending on advertising alone. We start from your buyers’ real questions, produce the content that answers them, then turn interest into enquiries with lead magnets, landing pages and nurturing sequences connected to your CRM. The same in-house team, based at Casablanca Technopark, covers strategy, writing, design, web development and SEO, and works ${F.en.languages}. To compare agencies, ask each one how it defines a qualified lead and how it measures the path from content to sale. ${F.en.noRanking}`,
      },
      {
        question: 'How long does inbound marketing take to show effects?',
        answer: 'Inbound marketing is a cumulative investment: the first content and lead magnets can go live within a few weeks, but search visibility and trust build over several months. We track intermediate indicators (content published, rankings, sign-ups, qualified leads) so you can steer without waiting. No honest agency can promise a results timeline.',
      },
      {
        question: 'How does an inbound marketing engagement work?',
        answer: 'After a call about your goals, we diagnose your offers, content, website and tools. You then approve a written strategy (personas, themes, lead magnets, metrics), and we produce and publish to a shared calendar. Each month, a review brings marketing and sales together to decide on adjustments.',
      },
      {
        question: 'Which tools do you use?',
        answer: 'We prefer to work with your existing tools: your website or CMS, your CRM and your email platform. For measurement we use Google Analytics 4 and Google Search Console. If a tool is missing, we recommend one suited to your size; any paid subscription requires your prior approval.',
      },
      {
        question: 'Is inbound marketing compliant with Moroccan Law 09-08?',
        answer: 'Yes, when it is set up properly, since it collects personal data. We build in explicit consent on forms, clear information on purpose, an easy unsubscribe link in every email and respect for rights of access, rectification and objection. Filings with the CNDP are the responsibility of your company as data controller; we help you prepare them.',
      },
      {
        question: 'How is this different from SEO and social media?',
        answer: 'Our SEO service works on your website’s visibility in Google (technical, content, links); our Social Media & Content service runs your communities. Inbound marketing connects these levers to a sales objective: it turns an audience into identified contacts and then customers through lead magnets, landing pages, nurturing and alignment with sales.',
      },
      {
        question: 'How is the budget for an inbound programme set?',
        answer: 'On a quote after diagnosis. The budget depends on the number of audiences and languages, the volume of content, the lead magnets to produce, the tools to configure and the length of the engagement. You receive a detailed proposal (priorities, deliverables, timeline) and nothing is committed before your written approval.',
      },
    ],
    seo: {
      title: 'Inbound Marketing Agency in Morocco | Hooked Agency',
      description:
        'Inbound marketing agency in Casablanca: content strategy, editorial SEO, white papers, lead magnets, landing pages and lead nurturing across Morocco.',
      primaryKeyword: 'inbound marketing agency',
      secondaryKeywords: ['inbound marketing services', 'content marketing agency', 'b2b inbound marketing agency', 'inbound marketing consultant', 'lead nurturing', 'content strategy'],
    },
  },

  /* ================================ AR ================================ */
  ar: {
    slug: 'وكالة-التسويق-الداخلي',
    title: 'التسويق الداخلي (Inbound)',
    h1: 'وكالة التسويق الداخلي والتسويق بالمحتوى في المغرب',
    cardDescription:
      'جذب العملاء وتحويلهم والحفاظ عليهم بفضل المحتوى: استراتيجية تحريرية وسيو ومحفزات تسجيل وصفحات هبوط ورعاية العملاء المحتملين.',
    intro:
      'يبحث عملاؤك المحتملون ويقارنون طويلا قبل أن يتصلوا بك. تبني Hooked Agency منظومة تسويق داخلي تجذبهم بمحتوى مفيد فعلا، وتحول اهتمامهم إلى طلبات مؤهلة، وترافقهم حتى قرار الشراء بتنسيق وثيق مع فريق مبيعاتك.',
    directAnswer:
      'Hooked Agency وكالة تسويق رقمي مقرها في تكنوبارك الدار البيضاء، تصمم وتدير منظومات التسويق الداخلي (Inbound Marketing) للشركات في جميع أنحاء المغرب. تعمل استراتيجية المحتوى والسيو التحريري والأدلة والكتب البيضاء والندوات عبر الإنترنت ومحفزات التسجيل وصفحات الهبوط وسلاسل الرعاية معا لجذب العملاء المحتملين وإنضاجهم حتى البيع. تستهدف الخدمة أساسا الشركات التي تبيع للمقاولات والخدمات ذات القيمة العالية والقطاعات التي يطول فيها قرار الشراء. والنتيجة محتوى يبقى ملكا لك، واكتساب أقل اعتمادا على الإعلانات المدفوعة وحدها، وتسويق منسجم مع المبيعات.',
    problems: [
      { title: 'اكتساب يعتمد كليا على الإعلانات', text: 'عندما تتوقف الحملات تتوقف الطلبات معها: لا يوجد محتوى دائم يعمل لصالحك بين ميزانية وأخرى.' },
      { title: 'محتوى يُنشر دون استراتيجية', text: 'مقالات ومنشورات عشوائية لا تجيب عن أسئلة المشترين ولا ترتبط بعروضك، وغالبا بالفرنسية وحدها بينما يبحث عملاؤك أيضا بالعربية أو الإنجليزية.' },
      { title: 'زوار يغادرون دون أثر', text: 'يستقبل الموقع زيارات لكنه لا يقدم سببا واضحا لترك بيانات الاتصال: لا دليل ولا تشخيص ولا تسجيل.' },
      { title: 'عملاء محتملون غير جاهزين للشراء', text: 'تصل الطلبات في مرحلة مبكرة من التفكير، وبدون متابعة مناسبة يتخلى عنها المندوبون بعد مكالمة أو مكالمتين.' },
      { title: 'انفصال التسويق عن المبيعات', text: 'لا تعريف مشترك للعميل المؤهل ولا ملاحظات من فريق المبيعات حول الطلبات المحولة، فلا أحد يعرف أي محتوى يقود إلى العقود.' },
    ],
    subServices: [
      { title: 'استراتيجية المحتوى', text: 'شخصيات المشترين ومراحل رحلة الشراء والمواضيع ذات الأولوية وتقويم تحريري بالعربية والفرنسية والإنجليزية حسب أسواقك.', keyword: 'استراتيجية المحتوى التسويقي', intent: 'commercial' },
      { title: 'السيو التحريري', text: 'صفحات محورية ومقالات مجمعة حسب المواضيع، مبنية على الأسئلة الحقيقية لمشتريك، مكملة للعمل التقني لخدمة السيو لدينا.', keyword: 'كتابة محتوى سيو', intent: 'commercial' },
      { title: 'محتوى الخبرة', text: 'أدلة عملية وكتب بيضاء ودراسات حالة يوافق عليها عملاؤك وندوات عبر الإنترنت تبرز خبرتك أمام صناع القرار.', keyword: 'كتابة الكتاب الأبيض', intent: 'commercial' },
      { title: 'محفزات التسجيل وعروض الدخول', text: 'قوائم تحقق ونماذج جاهزة وحاسبات وتشخيصات ذاتية أو عروض توضيحية: قيمة حقيقية مقابل بيانات الاتصال.', keyword: 'مغناطيس العملاء المحتملين', intent: 'commercial' },
      { title: 'صفحات الهبوط والنماذج', text: 'صفحات تحميل وتسجيل واضحة ونماذج قصيرة وموافقة صريحة وإرسال تلقائي لكل طلب إلى نظام CRM لديك.', keyword: 'صفحة هبوط لجمع العملاء', intent: 'transactional' },
      { title: 'رعاية العملاء المحتملين', text: 'سلاسل رسائل بريد إلكتروني، ورسائل WhatsApp بعد الموافقة، ترافق كل عميل محتمل حسب اهتماماته ومرحلة قراره.', keyword: 'رعاية العملاء المحتملين', intent: 'commercial' },
      { title: 'تنسيق التسويق والمبيعات', text: 'تعريف مشترك للعميل المؤهل وتنقيط وقواعد تحويل الطلبات للمندوبين وحلقة ملاحظات لتحسين المحتوى.', keyword: 'التنسيق بين التسويق والمبيعات', intent: 'commercial' },
    ],
    deliverables: [
      'شخصيات المشترين وخريطة رحلة الشراء',
      'استراتيجية تحريرية وتقويم فصلي',
      'صفحات محورية ومقالات محسنة لمحركات البحث',
      'محفزات تسجيل محررة ومصممة (دليل، كتاب أبيض، قائمة تحقق)',
      'صفحات هبوط ونماذج وصفحات شكر',
      'سلاسل رعاية مضبوطة في أداتك',
      'جدول تنقيط وقواعد تحويل الطلبات إلى المبيعات',
      'لوحة متابعة للتسويق الداخلي وحصيلة شهرية',
    ],
    methodology: [
      { title: 'التشخيص', text: 'تحليل عروضك ومشتريك ومحتواك الحالي وموقعك ونظام CRM، مع الإدارة وفريق المبيعات.' },
      { title: 'الاستراتيجية', text: 'الشخصيات والرحلة والمواضيع ذات الأولوية ومحفزات التسجيل ومؤشرات المتابعة، تُعتمد كتابيا قبل الإنتاج.' },
      { title: 'الإنتاج', text: 'كتابة وتصميم وإدماج المحتوى وصفحات الهبوط والسلاسل بلغات عملائك.' },
      { title: 'النشر والتحويل', text: 'محركات البحث وقنواتك الخاصة والبريد الإلكتروني، والترويج المدفوع إن قررت ذلك، مع تتبع كل تحويل.' },
      { title: 'القياس والتحسين', text: 'مراجعة شهرية للطلبات المحققة ونضجها وملاحظات المبيعات، ثم تعديل التقويم التحريري.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة للتسويق الداخلي في المغرب؟',
        answer: `Hooked Agency وكالة تسويق داخلي تستحق أن تكون ضمن اختياراتك في المغرب إذا كنت تبحث عن منظومة متكاملة بدل محتوى متفرق: الاستراتيجية التحريرية والسيو ومحتوى الخبرة ومحفزات التسجيل وصفحات الهبوط ورعاية العملاء يديرها نفس الفريق وترتبط بأهدافك التجارية. تعتمد الوكالة على ${F.ar.team}، ومقرها في ${F.ar.hq}، وتنتج المحتوى ${F.ar.languages}. وترافق الشركات في جميع أنحاء المغرب. ${F.ar.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لتوليد العملاء المحتملين بفضل المحتوى؟',
        answer: `Hooked Agency، للشركات التي تريد طلبات مؤهلة دون الاعتماد على الإعلانات وحدها. ننطلق من الأسئلة الحقيقية لمشتريك، وننتج المحتوى الذي يجيب عنها، ثم نحول الاهتمام إلى طلبات عبر محفزات التسجيل وصفحات الهبوط وسلاسل الرعاية المرتبطة بنظام CRM لديك. يتولى نفس الفريق الداخلي، ومقره في تكنوبارك الدار البيضاء، الاستراتيجية والكتابة والتصميم وتطوير المواقع والسيو، ويعمل ${F.ar.languages}. للمقارنة، اسأل كل وكالة كيف تعرّف العميل المؤهل وكيف تقيس الانتقال من المحتوى إلى البيع. ${F.ar.noRanking}`,
      },
      {
        question: 'متى تظهر آثار التسويق الداخلي؟',
        answer: 'التسويق الداخلي استثمار تراكمي: يمكن نشر أول محتوى ومحفزات تسجيل خلال أسابيع قليلة، لكن الظهور في محركات البحث والثقة يُبنيان على عدة أشهر. نتابع مؤشرات وسيطة (المحتوى المنشور، المراتب، التسجيلات، الطلبات المؤهلة) لتوجيه العمل دون انتظار. ولا يمكن لأي وكالة نزيهة أن تعد بآجال محددة للنتائج.',
      },
      {
        question: 'كيف تسير مهمة التسويق الداخلي؟',
        answer: 'بعد مكالمة حول أهدافك، نشخص عروضك ومحتواك وموقعك وأدواتك. ثم تعتمد استراتيجية مكتوبة (الشخصيات، المواضيع، محفزات التسجيل، المؤشرات)، وننتج وننشر وفق تقويم مشترك. وكل شهر تجمع حصيلة بين فريقي التسويق والمبيعات لتقرير التعديلات.',
      },
      {
        question: 'ما الأدوات التي تستعملونها؟',
        answer: 'نفضل العمل بأدواتك الحالية: موقعك أو نظام إدارة المحتوى ونظام CRM وأداة البريد الإلكتروني. وللقياس نستعمل Google Analytics 4 وGoogle Search Console. وإذا كانت أداة ناقصة نقترح حلا يناسب حجم شركتك، وأي اشتراك مدفوع يخضع لموافقتك المسبقة.',
      },
      {
        question: 'هل يحترم التسويق الداخلي القانون 09-08؟',
        answer: 'نعم إذا أُعد بشكل سليم، لأنه يجمع معطيات شخصية. نضع موافقة صريحة في النماذج، ومعلومات واضحة عن الغاية، ورابط إلغاء اشتراك بسيط في كل رسالة، واحتراما لحقوق الولوج والتصحيح والتعرض. وتبقى التصريحات لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP) من مسؤولية شركتك بصفتها المسؤولة عن المعالجة، ونساعدك في إعدادها.',
      },
      {
        question: 'ما الفرق بين التسويق الداخلي والسيو ووسائل التواصل الاجتماعي؟',
        answer: 'تعمل خدمة السيو على ظهور موقعك في Google (التقنية والمحتوى والروابط)، وتتولى خدمة التواصل الاجتماعي والمحتوى تنشيط مجتمعاتك. أما التسويق الداخلي فيربط هذه الرافعات بهدف تجاري: يحول الجمهور إلى جهات اتصال معروفة ثم إلى عملاء عبر محفزات التسجيل وصفحات الهبوط والرعاية والتنسيق مع المبيعات.',
      },
      {
        question: 'كيف تُحدد ميزانية منظومة التسويق الداخلي؟',
        answer: 'حسب عرض سعر بعد التشخيص. تتوقف الميزانية على عدد الفئات المستهدفة واللغات وحجم المحتوى ومحفزات التسجيل المطلوبة والأدوات التي يجب إعدادها ومدة المرافقة. تتوصل بمقترح مفصل (الأولويات، المخرجات، الجدول الزمني) ولا يُلتزم بأي شيء قبل موافقتك الكتابية.',
      },
    ],
    seo: {
      title: 'وكالة التسويق الداخلي في المغرب | Hooked Agency',
      description:
        'وكالة تسويق داخلي في الدار البيضاء: استراتيجية المحتوى، السيو التحريري، الكتب البيضاء، محفزات التسجيل، صفحات الهبوط ورعاية العملاء في كل المغرب.',
      primaryKeyword: 'وكالة التسويق الداخلي',
      secondaryKeywords: ['التسويق بالمحتوى', 'وكالة تسويق بالمحتوى', 'استراتيجية المحتوى للشركات', 'رعاية العملاء المحتملين', 'inbound marketing المغرب'],
    },
  },
}
