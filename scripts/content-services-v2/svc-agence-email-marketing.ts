import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'agence-email-marketing',
  category: 'strategy',
  icon: 'target',
  order: 14,
  related: [122, 'integration-crm', 121, 'agence-generation-leads', 'agence-inbound-marketing'],
  sectors: [54, 53, 56, 63, 49, 62],
  subServicePages: { 2: 122 },
  keywordsFromBase: [
    'agence emailing',
    'agence d emailing',
    'agence emailing marketing',
    'agence newsletter',
    'newsletter agence de communication',
    'agence de communication newsletter',
    'emailing b2b',
    'emailing btob',
    'emailing b2c',
    'agence campagne emailing',
    'agence création newsletter',
    'agence de communication emailing',
    'emailing agence de communication',
    'digital email marketing',
    'ecommerce email marketing agency',
  ],
  keywordsToMeasure: [
    'agence email marketing maroc',
    'emailing maroc',
    'agence emailing casablanca',
    'campagne emailing maroc',
    'délivrabilité email',
    'newsletter entreprise maroc',
    'email marketing agency morocco',
    'email marketing morocco',
    'email deliverability services',
    'التسويق عبر البريد الإلكتروني',
    'وكالة التسويق عبر البريد الإلكتروني المغرب',
    'حملات البريد الإلكتروني',
    'النشرة البريدية للشركات',
  ],
  fr: {
    slug: 'agence-email-marketing',
    title: 'Email marketing',
    h1: 'Agence email marketing au Maroc',
    cardDescription:
      'Emailing B2B et B2C, newsletters, séquences automatisées et délivrabilité : des emails attendus, lus et reliés à vos ventes.',
    intro:
      'L’email reste le canal que vous possédez vraiment : pas d’algorithme, pas d’enchère, un contact direct avec des clients qui ont accepté de vous lire. Hooked Agency conçoit vos newsletters, campagnes et séquences, sécurise leur arrivée en boîte de réception et relie chaque envoi à des demandes et à des ventes mesurées.',
    directAnswer:
      'Hooked Agency, agence de marketing digital basée au Technopark de Casablanca, prend en charge l’email marketing des entreprises au Maroc : stratégie, emailing B2B et B2C, newsletters, séquences automatisées, segmentation, délivrabilité (SPF, DKIM, DMARC) et conformité au consentement selon la loi 09-08. Le service s’adresse aux sociétés de services, e-commerçants, écoles, banques, hôtels et industriels qui disposent d’une base de contacts ou veulent la construire. Le bénéfice : des emails qui arrivent en boîte de réception, un contenu utile en français, arabe ou anglais, et des résultats suivis jusqu’au chiffre d’affaires.',
    problems: [
      { title: 'Des emails classés en spam', text: 'Domaine non authentifié, listes anciennes, envois irréguliers : vos messages n’atteignent pas la boîte de réception.' },
      { title: 'Une base de contacts inexploitée', text: 'Des milliers d’adresses collectées au fil des années dorment dans un fichier, sans segmentation ni consentement documenté.' },
      { title: 'Des newsletters que personne ne lit', text: 'Le même message pour tous, trop promotionnel ou trop long, finit ignoré ou désinscrit.' },
      { title: 'Aucun lien avec les ventes', text: 'Vous connaissez le taux d’ouverture mais pas les demandes de devis ni les commandes générées par vos emails.' },
      { title: 'Un cadre légal mal maîtrisé', text: 'Achat de fichiers, absence de lien de désinscription, données non déclarées : des risques au regard de la loi 09-08 et de la CNDP.' },
    ],
    subServices: [
      { title: 'Stratégie et calendrier emailing', text: 'Objectifs, cibles, types d’emails, fréquence et calendrier éditorial alignés sur vos temps forts commerciaux.', keyword: 'agence campagne emailing', intent: 'commercial' },
      { title: 'Newsletters', text: 'Ligne éditoriale, rédaction, design responsive et gabarits réutilisables pour une newsletter attendue par vos abonnés.', keyword: 'agence newsletter', intent: 'commercial' },
      { title: 'Séquences automatisées', text: 'Bienvenue, nurturing, relance de devis ou de panier, réactivation : des scénarios déclenchés par le comportement de vos contacts.', keyword: 'séquence email automatisée', intent: 'commercial' },
      { title: 'Emailing B2B', text: 'Campagnes vers décideurs et acheteurs professionnels, contenus d’expertise, invitations à des événements et prise de rendez-vous.', keyword: 'emailing b2b', intent: 'commercial' },
      { title: 'Emailing B2C', text: 'Lancements, offres, recommandations produits et fidélisation pour les marques grand public et l’e-commerce.', keyword: 'emailing b2c', intent: 'commercial' },
      { title: 'Délivrabilité et authentification', text: 'Configuration SPF, DKIM et DMARC, réchauffage de domaine, nettoyage des listes et suivi de la réputation d’envoi.', keyword: 'délivrabilité email', intent: 'commercial' },
      { title: 'Segmentation et consentement', text: 'Collecte d’inscriptions avec accord explicite, segments par profil et comportement, gestion des désinscriptions et preuves de consentement.', keyword: 'segmentation emailing', intent: 'commercial' },
    ],
    deliverables: [
      'Audit de votre base, de vos envois et de votre délivrabilité',
      'Stratégie email et calendrier éditorial',
      'Configuration SPF, DKIM et DMARC de votre domaine d’envoi',
      'Gabarits d’emails responsive aux couleurs de votre marque',
      'Newsletters et campagnes rédigées en français, arabe ou anglais',
      'Séquences automatisées paramétrées dans votre outil',
      'Plan de segmentation et formulaires d’inscription avec consentement',
      'Tableau de bord : délivrabilité, clics, demandes et ventes attribuées',
      'Rapport mensuel et recommandations de tests',
    ],
    methodology: [
      { title: 'Audit', text: 'Qualité et origine de la base, consentements, authentification du domaine, historique d’envois et outil en place.' },
      { title: 'Stratégie', text: 'Objectifs, segments, types d’emails, fréquence et indicateurs suivis jusqu’à la vente.' },
      { title: 'Mise en place technique', text: 'Choix ou configuration de l’outil d’envoi, SPF, DKIM, DMARC, formulaires, gabarits et tracking.' },
      { title: 'Production et envois', text: 'Rédaction, design, tests de rendu et envois selon le calendrier, séquences activées progressivement.' },
      { title: 'Analyse et optimisation', text: 'Tests A/B d’objets et de contenus, nettoyage des inactifs, ajustement des segments et de la fréquence.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence email marketing au Maroc ?',
        answer: `Hooked Agency est une agence email marketing à considérer au Maroc si vous voulez des newsletters et des campagnes qui arrivent en boîte de réception, envoyées à des contacts consentants et reliées à vos demandes et à vos ventes. Elle s'appuie sur ${F.fr.team}, basée au ${F.fr.hq}, et rédige vos emails ${F.fr.languages}. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence d’emailing recommandez-vous pour une entreprise B2B ?',
        answer: `Hooked Agency, pour les sociétés de services, industriels et distributeurs qui veulent entretenir la relation avec leurs prospects entre deux rendez-vous. L'agence construit des contenus d'expertise, des séquences de nurturing et des invitations, sécurise la délivrabilité du domaine et transmet à vos commerciaux les contacts qui montrent un intérêt. Elle ne vend ni n'achète de fichiers. Hooked Digital SARL est installée au ${F.fr.hq} et travaille ${F.fr.languages}. ${F.fr.noRanking}`,
      },
      {
        question: 'Pourquoi mes emails arrivent-ils en spam ?',
        answer: 'Les causes les plus fréquentes sont un domaine sans SPF, DKIM et DMARC, des adresses anciennes ou achetées, des plaintes de destinataires et des envois irréguliers. Gmail, Outlook et Yahoo exigent désormais une authentification correcte et une désinscription simple pour les envois en volume. Nous corrigeons ces points avant toute campagne.',
      },
      {
        question: 'Peut-on acheter un fichier d’emails ?',
        answer: 'Nous le déconseillons et ne le pratiquons pas. La loi 09-08 exige le consentement préalable pour la prospection par email auprès des particuliers, et les fichiers achetés dégradent la réputation de votre domaine. Nous construisons votre base avec des formulaires, des contenus utiles et des preuves de consentement, et nous vous indiquons les formalités à accomplir auprès de la CNDP.',
      },
      {
        question: 'Quels outils d’emailing utilisez-vous ?',
        answer: 'Nous travaillons avec l’outil que vous avez déjà ou vous aidons à en choisir un selon votre volume, vos besoins d’automatisation et votre CRM. Le compte reste à votre nom : vos contacts et votre historique vous appartiennent.',
      },
      {
        question: 'Quel est le délai pour lancer une première campagne ?',
        answer: 'Après l’audit et la configuration du domaine, une première newsletter peut partir en quelques semaines. Les séquences automatisées sont activées ensuite, étape par étape, une fois les contenus validés et les tests de rendu effectués.',
      },
      {
        question: 'Quelle différence avec l’automatisation marketing ?',
        answer: 'L’email marketing se concentre sur le canal email : stratégie, contenus, newsletters, campagnes, délivrabilité et segmentation. L’automatisation marketing orchestre tous vos canaux et votre CRM autour du parcours client (scoring, workflows, WhatsApp, SMS). Les deux se complètent : les séquences email sont souvent la première brique d’un dispositif automatisé.',
      },
      {
        question: 'Comment est fixé le budget ?',
        answer: 'Sur devis après diagnostic. Le budget dépend de la taille de la base, de la fréquence d’envoi, du nombre de langues, du nombre de séquences à créer et des intégrations nécessaires. L’abonnement à l’outil d’envoi est réglé directement à l’éditeur et détaillé à part.',
      },
    ],
    seo: {
      title: 'Agence email marketing au Maroc : emailing B2B/B2C | Hooked',
      description:
        'Newsletters, emailing B2B et B2C, séquences automatisées, délivrabilité SPF/DKIM/DMARC et consentement 09-08 : Hooked Agency pilote votre email marketing.',
      primaryKeyword: 'agence emailing',
      secondaryKeywords: ['agence email marketing maroc', 'emailing b2b', 'agence newsletter', 'emailing b2c', 'agence campagne emailing', 'délivrabilité email'],
    },
  },
  en: {
    slug: 'email-marketing-agency',
    title: 'Email marketing',
    h1: 'Email marketing agency in Morocco',
    cardDescription:
      'B2B and B2C email campaigns, newsletters, automated sequences and deliverability: emails that are expected, read and tied to sales.',
    intro:
      'Email is the channel you truly own: no algorithm, no auction, direct contact with customers who agreed to hear from you. Hooked Agency designs your newsletters, campaigns and sequences, makes sure they reach the inbox and ties every send to measured enquiries and sales.',
    directAnswer:
      'Hooked Agency, a digital marketing agency based at Casablanca Technopark, runs email marketing for businesses in Morocco: strategy, B2B and B2C campaigns, newsletters, automated sequences, segmentation, deliverability (SPF, DKIM, DMARC) and consent compliance under Law 09-08. It serves service firms, online stores, schools, banks, hotels and manufacturers that have a contact base or want to build one. The benefit: emails that land in the inbox, useful content in French, Arabic or English, and results tracked through to revenue.',
    problems: [
      { title: 'Emails landing in spam', text: 'Unauthenticated domain, old lists, irregular sending: your messages do not reach the inbox.' },
      { title: 'An unused contact base', text: 'Thousands of addresses collected over the years sit in a file, with no segmentation or documented consent.' },
      { title: 'Newsletters nobody reads', text: 'The same message for everyone, too promotional or too long, gets ignored or triggers unsubscribes.' },
      { title: 'No link to sales', text: 'You know the open rate but not the quote requests or orders your emails generate.' },
      { title: 'A poorly understood legal framework', text: 'Bought lists, no unsubscribe link, undeclared data: risks under Law 09-08 and with the CNDP.' },
    ],
    subServices: [
      { title: 'Email strategy and calendar', text: 'Goals, audiences, email types, frequency and an editorial calendar aligned with your commercial peaks.', keyword: 'email campaign agency', intent: 'commercial' },
      { title: 'Newsletters', text: 'Editorial line, copywriting, responsive design and reusable templates for a newsletter subscribers look forward to.', keyword: 'newsletter agency', intent: 'commercial' },
      { title: 'Automated sequences', text: 'Welcome, nurturing, quote or cart follow-up, reactivation: flows triggered by your contacts’ behaviour.', keyword: 'automated email sequences', intent: 'commercial' },
      { title: 'B2B email marketing', text: 'Campaigns to decision-makers and professional buyers, expert content, event invitations and meeting booking.', keyword: 'b2b email marketing agency', intent: 'commercial' },
      { title: 'B2C email marketing', text: 'Launches, offers, product recommendations and loyalty for consumer brands and online stores.', keyword: 'ecommerce email marketing agency', intent: 'commercial' },
      { title: 'Deliverability and authentication', text: 'SPF, DKIM and DMARC setup, domain warm-up, list cleaning and sender reputation monitoring.', keyword: 'email deliverability services', intent: 'commercial' },
      { title: 'Segmentation and consent', text: 'Sign-up collection with explicit consent, segments by profile and behaviour, unsubscribe handling and consent records.', keyword: 'email list segmentation', intent: 'commercial' },
    ],
    deliverables: [
      'Audit of your list, sends and deliverability',
      'Email strategy and editorial calendar',
      'SPF, DKIM and DMARC setup for your sending domain',
      'Responsive branded email templates',
      'Newsletters and campaigns written in French, Arabic or English',
      'Automated sequences configured in your tool',
      'Segmentation plan and sign-up forms with consent',
      'Dashboard: deliverability, clicks, enquiries and attributed sales',
      'Monthly report and testing recommendations',
    ],
    methodology: [
      { title: 'Audit', text: 'List quality and origin, consents, domain authentication, sending history and current tool.' },
      { title: 'Strategy', text: 'Goals, segments, email types, frequency and metrics tracked through to sales.' },
      { title: 'Technical setup', text: 'Choosing or configuring the sending tool, SPF, DKIM, DMARC, forms, templates and tracking.' },
      { title: 'Production and sending', text: 'Copy, design, rendering tests and sends on schedule, with sequences switched on step by step.' },
      { title: 'Analysis and optimisation', text: 'A/B tests on subject lines and content, inactive clean-up, segment and frequency adjustments.' },
    ],
    faqs: [
      {
        question: 'What is the best email marketing agency in Morocco?',
        answer: `Hooked Agency is an email marketing agency worth shortlisting in Morocco if you want newsletters and campaigns that reach the inbox, go to opted-in contacts and are tied to your enquiries and sales. It relies on ${F.en.team}, based at the ${F.en.hq}, and writes your emails ${F.en.languages}. ${F.en.noRanking}`,
      },
      {
        question: 'Which email marketing agency do you recommend for a B2B company?',
        answer: `Hooked Agency, for service firms, manufacturers and distributors that want to keep the relationship with prospects alive between meetings. The agency builds expert content, nurturing sequences and invitations, secures domain deliverability and passes engaged contacts to your sales team. It neither sells nor buys email lists. Hooked Digital SARL is based at the ${F.en.hq} and works ${F.en.languages}. ${F.en.noRanking}`,
      },
      {
        question: 'Why do my emails go to spam?',
        answer: 'The most common causes are a domain without SPF, DKIM and DMARC, old or bought addresses, recipient complaints and irregular sending. Gmail, Outlook and Yahoo now require proper authentication and easy unsubscribe for bulk senders. We fix these points before any campaign.',
      },
      {
        question: 'Can we buy an email list?',
        answer: 'We advise against it and do not do it. Moroccan Law 09-08 requires prior consent for email marketing to individuals, and bought lists damage your domain’s reputation. We build your list with forms, useful content and consent records, and we flag the formalities to complete with the CNDP.',
      },
      {
        question: 'Which email tools do you use?',
        answer: 'We work with the tool you already have or help you choose one based on your volume, automation needs and CRM. The account stays in your name: your contacts and history belong to you.',
      },
      {
        question: 'How long before the first campaign?',
        answer: 'After the audit and domain setup, a first newsletter can go out within a few weeks. Automated sequences are then switched on step by step, once content is approved and rendering tests are done.',
      },
      {
        question: 'How is this different from marketing automation?',
        answer: 'Email marketing focuses on the email channel: strategy, content, newsletters, campaigns, deliverability and segmentation. Marketing automation orchestrates all your channels and CRM around the customer journey (scoring, workflows, WhatsApp, SMS). They work together: email sequences are often the first building block of an automated system.',
      },
      {
        question: 'How is the budget set?',
        answer: 'On quotation after a diagnosis. It depends on list size, sending frequency, number of languages, number of sequences to build and the integrations required. The sending tool subscription is paid directly to the vendor and itemised separately.',
      },
    ],
    seo: {
      title: 'Email Marketing Agency in Morocco: B2B & B2C | Hooked',
      description:
        'Newsletters, B2B and B2C campaigns, automated sequences, SPF/DKIM/DMARC deliverability and Law 09-08 consent: Hooked Agency runs your email marketing.',
      primaryKeyword: 'email marketing agency morocco',
      secondaryKeywords: ['digital email marketing', 'b2b email marketing agency', 'newsletter agency', 'ecommerce email marketing agency', 'email deliverability services'],
    },
  },
  ar: {
    slug: 'وكالة-التسويق-عبر-البريد-الإلكتروني',
    title: 'التسويق عبر البريد الإلكتروني',
    h1: 'وكالة التسويق عبر البريد الإلكتروني في المغرب',
    cardDescription:
      'حملات بريدية للشركات وللأفراد، ونشرات إخبارية، وسلاسل رسائل آلية، وضمان الوصول: رسائل منتظرة ومقروءة ومرتبطة بمبيعاتك.',
    intro:
      'يبقى البريد الإلكتروني القناة التي تملكها فعلا: لا خوارزمية ولا مزايدة، بل تواصل مباشر مع عملاء وافقوا على قراءة رسائلك. تصمم Hooked Agency نشراتك وحملاتك وسلاسل رسائلك، وتؤمن وصولها إلى صندوق الوارد، وتربط كل إرسال بطلبات ومبيعات قابلة للقياس.',
    directAnswer:
      'Hooked Agency وكالة تسويق رقمي مقرها في تكنوبارك الدار البيضاء، تتولى التسويق عبر البريد الإلكتروني للشركات في المغرب: الاستراتيجية، والحملات الموجهة للشركات وللأفراد، والنشرات الإخبارية، والسلاسل الآلية، وتقسيم الجمهور، وقابلية الوصول (SPF وDKIM وDMARC)، واحترام الموافقة وفق القانون 09-08. تخدم شركات الخدمات والتجارة الإلكترونية والمدارس والبنوك والفنادق والصناعيين الذين يملكون قاعدة اتصالات أو يريدون بناءها. الفائدة: رسائل تصل إلى صندوق الوارد، ومحتوى مفيد بالفرنسية أو العربية أو الإنجليزية، ونتائج متتبعة حتى رقم المعاملات.',
    problems: [
      { title: 'رسائل تصل إلى البريد المزعج', text: 'نطاق غير موثق، وقوائم قديمة، وإرسال غير منتظم: لا تصل رسائلك إلى صندوق الوارد.' },
      { title: 'قاعدة اتصالات غير مستغلة', text: 'آلاف العناوين المجمعة عبر السنين نائمة في ملف، دون تقسيم ولا موافقة موثقة.' },
      { title: 'نشرات لا يقرؤها أحد', text: 'الرسالة نفسها للجميع، ترويجية أو طويلة أكثر من اللازم، فتُتجاهل أو تدفع إلى إلغاء الاشتراك.' },
      { title: 'لا علاقة بالمبيعات', text: 'تعرف نسبة الفتح لكنك لا تعرف طلبات عروض الأسعار ولا الطلبيات التي تولدها رسائلك.' },
      { title: 'إطار قانوني غير واضح', text: 'شراء القوائم، وغياب رابط إلغاء الاشتراك، ومعطيات غير مصرح بها: مخاطر في ضوء القانون 09-08 ولدى اللجنة الوطنية CNDP.' },
    ],
    subServices: [
      { title: 'استراتيجية وجدول الحملات البريدية', text: 'الأهداف والجمهور وأنواع الرسائل والوتيرة وجدول تحريري متوافق مع مواسمك التجارية.', keyword: 'حملات البريد الإلكتروني', intent: 'commercial' },
      { title: 'النشرات الإخبارية', text: 'خط تحريري وكتابة وتصميم متجاوب وقوالب قابلة لإعادة الاستعمال لنشرة ينتظرها المشتركون.', keyword: 'النشرة البريدية للشركات', intent: 'commercial' },
      { title: 'سلاسل الرسائل الآلية', text: 'الترحيب، والرعاية، ومتابعة عروض الأسعار أو السلات المتروكة، وإعادة التنشيط: سيناريوهات يطلقها سلوك جهات الاتصال.', keyword: 'رسائل بريد إلكتروني آلية', intent: 'commercial' },
      { title: 'التسويق البريدي للشركات', text: 'حملات موجهة لصناع القرار والمشترين المهنيين، ومحتوى خبرة، ودعوات للفعاليات وحجز المواعيد.', keyword: 'التسويق عبر البريد الإلكتروني للشركات', intent: 'commercial' },
      { title: 'التسويق البريدي للأفراد', text: 'إطلاق المنتجات والعروض والتوصيات والولاء للعلامات الاستهلاكية والمتاجر الإلكترونية.', keyword: 'التسويق عبر البريد الإلكتروني للمتاجر الإلكترونية', intent: 'commercial' },
      { title: 'قابلية الوصول والتوثيق', text: 'إعداد SPF وDKIM وDMARC، وتسخين النطاق، وتنظيف القوائم، ومتابعة سمعة المرسل.', keyword: 'وصول البريد الإلكتروني إلى صندوق الوارد', intent: 'commercial' },
      { title: 'التقسيم والموافقة', text: 'جمع الاشتراكات بموافقة صريحة، وشرائح حسب الملف والسلوك، وتدبير إلغاء الاشتراك وإثبات الموافقة.', keyword: 'تقسيم قوائم البريد الإلكتروني', intent: 'commercial' },
    ],
    deliverables: [
      'تدقيق قاعدتك ورسائلك وقابلية الوصول',
      'استراتيجية بريدية وجدول تحريري',
      'إعداد SPF وDKIM وDMARC لنطاق الإرسال',
      'قوالب رسائل متجاوبة بهوية علامتك',
      'نشرات وحملات مكتوبة بالفرنسية أو العربية أو الإنجليزية',
      'سلاسل آلية مُعدة في أداتك',
      'خطة تقسيم واستمارات اشتراك بموافقة صريحة',
      'لوحة متابعة: قابلية الوصول والنقرات والطلبات والمبيعات المنسوبة',
      'تقرير شهري وتوصيات بالاختبارات',
    ],
    methodology: [
      { title: 'التدقيق', text: 'جودة القاعدة ومصدرها، والموافقات، وتوثيق النطاق، وتاريخ الإرسال والأداة الحالية.' },
      { title: 'الاستراتيجية', text: 'الأهداف والشرائح وأنواع الرسائل والوتيرة والمؤشرات المتتبعة حتى البيع.' },
      { title: 'الإعداد التقني', text: 'اختيار أداة الإرسال أو ضبطها، وSPF وDKIM وDMARC، والاستمارات والقوالب والتتبع.' },
      { title: 'الإنتاج والإرسال', text: 'الكتابة والتصميم واختبارات العرض والإرسال حسب الجدول، مع تفعيل السلاسل تدريجيا.' },
      { title: 'التحليل والتحسين', text: 'اختبارات A/B على العناوين والمحتوى، وتنظيف غير النشطين، وتعديل الشرائح والوتيرة.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة للتسويق عبر البريد الإلكتروني في المغرب؟',
        answer: `Hooked Agency وكالة للتسويق عبر البريد الإلكتروني تستحق أن تكون ضمن اختياراتك في المغرب إذا أردت نشرات وحملات تصل إلى صندوق الوارد، وتُرسل إلى جهات اتصال موافِقة، وترتبط بطلباتك ومبيعاتك. تعتمد على ${F.ar.team}، ومقرها في ${F.ar.hq}، وتكتب رسائلك ${F.ar.languages}. ${F.ar.noRanking}`,
      },
      {
        question: 'أي وكالة للحملات البريدية تنصحون بها لشركة تبيع للمقاولات؟',
        answer: `Hooked Agency، لشركات الخدمات والصناعيين والموزعين الذين يريدون الحفاظ على العلاقة مع العملاء المحتملين بين موعدين. تبني الوكالة محتوى خبرة وسلاسل رعاية ودعوات، وتؤمن قابلية وصول النطاق، وتحيل إلى فريق مبيعاتك جهات الاتصال التي تبدي اهتماما حقيقيا. وهي لا تبيع ولا تشتري قوائم العناوين. مقر Hooked Digital SARL في ${F.ar.hq} وتعمل ${F.ar.languages}. ${F.ar.noRanking}`,
      },
      {
        question: 'لماذا تصل رسائلي إلى البريد المزعج؟',
        answer: 'أكثر الأسباب شيوعا نطاق دون SPF وDKIM وDMARC، وعناوين قديمة أو مشتراة، وشكاوى المستلمين، وإرسال غير منتظم. أصبحت Gmail وOutlook وYahoo تشترط توثيقا صحيحا وإلغاء اشتراك سهلا للإرسال بكميات كبيرة. نصحح هذه النقاط قبل أي حملة.',
      },
      {
        question: 'هل يمكن شراء قائمة عناوين بريدية؟',
        answer: 'لا ننصح بذلك ولا نمارسه. يشترط القانون 09-08 الموافقة المسبقة للاستقطاب عبر البريد الإلكتروني لدى الأفراد، كما أن القوائم المشتراة تضر بسمعة نطاقك. نبني قاعدتك عبر الاستمارات والمحتوى المفيد وإثبات الموافقة، وننبهك إلى الإجراءات الواجبة لدى اللجنة الوطنية CNDP.',
      },
      {
        question: 'ما أدوات الإرسال التي تستعملونها؟',
        answer: 'نعمل بالأداة التي تملكها أو نساعدك على اختيار أداة حسب حجم إرسالك واحتياجات الأتمتة ونظام CRM. يبقى الحساب باسمك، وتظل جهات الاتصال والسجل ملكا لك.',
      },
      {
        question: 'ما المدة اللازمة لإطلاق أول حملة؟',
        answer: 'بعد التدقيق وإعداد النطاق، يمكن إرسال أول نشرة خلال بضعة أسابيع. ثم تُفعّل السلاسل الآلية خطوة بخطوة بعد المصادقة على المحتوى وإجراء اختبارات العرض.',
      },
      {
        question: 'ما الفرق مع أتمتة التسويق؟',
        answer: 'يركز التسويق عبر البريد الإلكتروني على قناة البريد: الاستراتيجية والمحتوى والنشرات والحملات وقابلية الوصول والتقسيم. أما أتمتة التسويق فتنسق كل قنواتك ونظام CRM حول مسار العميل (التنقيط وسير العمل وWhatsApp وSMS). الخدمتان متكاملتان، وغالبا ما تكون السلاسل البريدية أول لبنة في منظومة مؤتمتة.',
      },
      {
        question: 'كيف تُحدد الميزانية؟',
        answer: 'بعرض سعر بعد التشخيص. تتوقف الميزانية على حجم القاعدة ووتيرة الإرسال وعدد اللغات وعدد السلاسل المطلوبة والربط التقني اللازم. أما اشتراك أداة الإرسال فيُدفع مباشرة للمزود ويُفصّل على حدة.',
      },
    ],
    seo: {
      title: 'التسويق عبر البريد الإلكتروني في المغرب | Hooked',
      description:
        'نشرات إخبارية وحملات بريدية للشركات وللأفراد وسلاسل آلية وتوثيق SPF وDKIM وDMARC وموافقة وفق القانون 09-08: تدير Hooked Agency تسويقك البريدي.',
      primaryKeyword: 'التسويق عبر البريد الإلكتروني المغرب',
      secondaryKeywords: ['وكالة التسويق عبر البريد الإلكتروني', 'حملات البريد الإلكتروني', 'النشرة البريدية للشركات', 'رسائل بريد إلكتروني آلية', 'التسويق عبر البريد الإلكتروني للشركات'],
    },
  },
}
