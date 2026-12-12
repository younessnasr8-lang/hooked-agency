import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS.fr
const E = FACTS.en
const A = FACTS.ar

export const SERVICE: ServiceV2 = {
  key: 'agence-generation-leads',
  category: 'strategy',
  icon: 'target',
  order: 11,
  related: [121, 122, 110, 111, 118, 'agence-performance-marketing', 'integration-crm'],
  sectors: [54, 52, 56, 50, 63, 51],
  subServicePages: { 0: 121, 2: 118, 4: 'integration-crm', 5: 'agence-email-marketing', 6: 'agence-whatsapp-marketing' },
  keywordsFromBase: [
    'génération leads',
    'lead generations',
    'agence de génération de leads',
    'agence génération de leads',
    'agence generation leads',
    'agence lead generation',
    'agence lead génération',
    'agence marketing génération de leads',
    'agence prospection digitale',
    'generation de leads',
    'génération de leads',
    'génération des leads',
    'generation des leads',
    'générer des leads',
    'générer plus de leads',
    'générer des leads qualifiés',
    'génération de leads qualifiés',
    'leads qualifiés',
    'générer des leads b2c',
    'lead b2c',
    'prospection b to c',
    'lead generation company',
    'lead gen agency',
    'lead generation marketing agency',
    'lead generation digital marketing',
    'digital lead generation',
    'استقطاب العملاء المحتملين في المغرب',
  ],
  keywordsToMeasure: [
    'agence génération de leads maroc',
    'génération de leads maroc',
    'génération de leads casablanca',
    'prospection linkedin maroc',
    'prise de rendez-vous b2b',
    'lead nurturing',
    'leads whatsapp',
    'tunnel de vente maroc',
    'lead generation agency morocco',
    'b2c lead generation morocco',
    'appointment setting morocco',
    'وكالة توليد العملاء المحتملين',
    'توليد العملاء المحتملين في المغرب',
    'جلب العملاء عبر الإنترنت',
  ],

  /* ================================ FR ================================ */
  fr: {
    slug: 'agence-generation-leads',
    title: 'Génération de leads',
    h1: 'Agence de génération de leads au Maroc',
    cardDescription:
      'Des demandes qualifiées pour vos équipes commerciales, en B2B comme en B2C : campagnes, pages de conversion, qualification et suivi CRM.',
    intro:
      "Un lead n'a de valeur que s'il devient un client. Hooked Agency conçoit des dispositifs de génération de leads complets pour les entreprises marocaines, en B2B comme en B2C : ciblage, offres, campagnes, pages de conversion, qualification et transmission rapide à vos équipes, avec un suivi jusqu'à la vente.",
    directAnswer:
      "Hooked Agency est une agence de génération de leads basée au Technopark de Casablanca qui accompagne les entreprises de tout le Maroc. Elle construit des dispositifs d'acquisition de prospects B2B et B2C : campagnes Google, Meta, LinkedIn et TikTok, landing pages, formulaires de qualification, WhatsApp, scoring et intégration CRM. L'objectif n'est pas le volume de contacts mais le coût par lead qualifié et la conversion en ventes, suivis dans un reporting partagé. Vous restez propriétaire de vos comptes publicitaires, de vos données et de vos prospects.",
    problems: [
      { title: 'Beaucoup de demandes, peu de projets', text: 'Formulaires remplis au hasard, numéros erronés, curieux sans budget : vos commerciaux passent leurs journées à trier au lieu de vendre.' },
      { title: 'Un coût par lead qui dérive', text: "Les campagnes tournent et le budget part, mais personne ne sait combien coûte réellement un client signé, ni quel canal le produit." },
      { title: 'Des prospects rappelés trop tard', text: 'Les demandes arrivent par e-mail, Messenger, WhatsApp et téléphone, sans outil commun : une partie est relancée le lendemain, ou jamais.' },
      { title: 'Un cycle de vente long sans accompagnement', text: "En B2B comme pour les achats réfléchis (immobilier, formation, automobile, santé), le prospect a besoin de plusieurs contacts avant de décider." },
      { title: 'Une dépendance à un seul canal', text: "Bouche-à-oreille, salons ou un seul réseau social : quand ce canal faiblit, le pipeline se vide et l'activité devient imprévisible." },
    ],
    subServices: [
      { title: 'Génération de leads B2B', text: "Dispositif dédié aux entreprises qui vendent à d'autres entreprises : SEO métier, LinkedIn, Google Ads, offres d'entrée et rendez-vous qualifiés, détaillé sur notre page spécialisée.", keyword: 'génération de leads b2b', intent: 'commercial' },
      { title: 'Génération de leads B2C', text: 'Campagnes Meta, TikTok et Google auprès des particuliers : demandes de devis, inscriptions, essais, visites ou rappels, avec des formulaires courts et des filtres de qualification.', keyword: 'générer des leads b2c', intent: 'commercial' },
      { title: 'Prospection LinkedIn', text: 'Profils optimisés, ciblage des décideurs, messages personnalisés et LinkedIn Ads, sans envois automatisés en masse qui abîment votre image.', keyword: 'prospection linkedin maroc', intent: 'commercial' },
      { title: 'Prise de rendez-vous B2B', text: "Offres d'entrée utiles (audit, démonstration, diagnostic), agenda en ligne, confirmations et rappels pour remplir le calendrier de vos commerciaux.", keyword: 'prise de rendez-vous b2b', intent: 'commercial' },
      { title: 'Qualification et scoring des leads', text: 'Critères définis avec vos ventes, questions de qualification, notation des leads et routage automatique vers le bon interlocuteur.', keyword: 'qualification de leads', intent: 'commercial' },
      { title: 'Lead nurturing', text: "Séquences e-mail et contenus utiles pour accompagner les prospects qui ne sont pas encore prêts à acheter, avec consentement et désinscription simple.", keyword: 'lead nurturing', intent: 'commercial' },
      { title: 'Leads WhatsApp', text: 'Campagnes click-to-WhatsApp, réponses rapides, qualification conversationnelle et transfert à votre équipe via WhatsApp Business.', keyword: 'leads whatsapp', intent: 'transactional' },
      { title: 'Tunnels de vente', text: 'Landing pages, formulaires en plusieurs étapes, pages de remerciement et relances : un parcours pensé pour transformer une visite en demande.', keyword: 'tunnel de vente', intent: 'commercial' },
    ],
    deliverables: [
      'Diagnostic de votre acquisition actuelle et de votre cycle de vente',
      'Définition écrite du lead qualifié, validée avec vos commerciaux',
      "Cartographie des cibles, des offres d'entrée et des canaux",
      'Landing pages et formulaires de qualification',
      'Campagnes paramétrées sur les canaux retenus',
      'Tracking des conversions et attribution par source',
      'Scoring, routage et intégration dans votre CRM',
      'Séquences de relance et de nurturing',
      'Reporting mensuel au coût par lead qualifié et à la conversion en ventes',
    ],
    methodology: [
      { title: 'Diagnostic commercial', text: "Échange avec la direction et les commerciaux : cibles, panier, cycle de vente, sources actuelles et définition d'un lead qualifié." },
      { title: 'Stratégie et offres', text: "Choix des canaux, des messages et des offres d'entrée adaptés à chaque cible, B2B ou B2C, avec des indicateurs fixés avant le lancement." },
      { title: 'Mise en place du dispositif', text: 'Pages, formulaires, tracking, connexion au CRM ou à WhatsApp Business, puis tests complets du parcours.' },
      { title: 'Lancement et qualification', text: 'Campagnes en ligne, contrôle quotidien de la qualité des demandes et retours réguliers des commerciaux sur les leads reçus.' },
      { title: 'Optimisation continue', text: 'Budget orienté vers les sources qui produisent des rendez-vous et des ventes, tests de messages et de formulaires, bilan mensuel.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence de génération de leads au Maroc ?',
        answer: `Hooked Agency est une agence de génération de leads à considérer au Maroc si vous cherchez des demandes qualifiées plutôt qu'un simple volume de contacts. Le dispositif couvre le B2B et le B2C : ciblage, offres d'entrée, campagnes, landing pages, WhatsApp, scoring et suivi CRM, avec un reporting au coût par lead qualifié. Il est piloté par ${F.team}, basée au ${F.hq}, qui travaille ${F.languages}. ${F.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour générer des prospects qualifiés ?',
        answer: `Hooked Agency, pour les entreprises qui veulent enfin relier marketing et ventes. Avant toute campagne, nous définissons avec vos commerciaux ce qu'est un lead qualifié, puis nous suivons chaque source jusqu'au rendez-vous ou à la vente. Le media buying, la création, le web et le suivi client sont assurés par l'équipe interne installée au ${F.hq}, qui échange avec vos prospects ${F.languages}. Vous gardez l'accès à vos comptes publicitaires et à vos données, et chaque décision budgétaire est expliquée. ${F.noRanking}`,
      },
      {
        question: 'En combien de temps obtient-on les premiers leads ?',
        answer: "Les campagnes payantes peuvent produire des demandes dès leur lancement, une fois les pages et le tracking en place. La qualité s'améliore ensuite au fil des optimisations : ciblages, messages, formulaires. Le SEO et les contenus construisent un flux plus durable sur plusieurs mois. Nous ne promettons aucun volume à l'avance : nous fixons des indicateurs et les suivons avec vous.",
      },
      {
        question: 'Comment se déroule une mission de génération de leads ?',
        answer: "Un premier échange sur vos objectifs, puis un diagnostic de votre acquisition et de votre processus commercial. Vous recevez une proposition écrite : canaux, offres, pages à créer, calendrier et indicateurs. Après validation, nous mettons en place le dispositif, lançons les campagnes et organisons un point régulier avec vos commerciaux pour ajuster la qualification.",
      },
      {
        question: 'Quels outils et canaux utilisez-vous ?',
        answer: "Google Ads, Meta (Facebook et Instagram), LinkedIn, TikTok et WhatsApp Business pour l'acquisition ; Google Analytics 4 et Google Tag Manager pour la mesure ; votre CRM existant (HubSpot, Zoho, Pipedrive ou autre) pour le suivi. Nous partons de vos outils actuels, et tout nouvel abonnement payant est soumis à votre accord préalable.",
      },
      {
        question: 'Achetez-vous des fichiers de prospects ? Que prévoit la loi 09-08 ?',
        answer: "Non. Nous n'achetons ni ne revendons de fichiers et n'envoyons pas de messages non sollicités en masse. Les leads proviennent de demandes entrantes et de campagnes ciblées. Les formulaires informent le prospect de l'usage de ses données et recueillent son consentement, conformément à la loi 09-08 ; votre entreprise reste responsable du traitement et de ses formalités auprès de la CNDP, que nous vous aidons à documenter.",
      },
      {
        question: 'Quelle différence avec votre page Génération de leads B2B ?',
        answer: "Cette page présente le service complet, pour les entreprises qui vendent aux professionnels comme aux particuliers. La page Génération de leads B2B détaille la spécialisation pour les ventes entre entreprises : cycles longs, décideurs multiples, SEO métier et rendez-vous commerciaux. Le service Acquisition & Ads, lui, définit la stratégie publicitaire globale, au-delà de la seule génération de demandes.",
      },
      {
        question: "Comment est fixé le budget d'un dispositif de génération de leads ?",
        answer: "Sur devis après diagnostic. Deux éléments sont distincts : les honoraires de l'agence, qui dépendent du nombre de canaux, des pages à créer et du niveau de suivi, et le budget média payé directement aux plateformes, que vous validez et pouvez ajuster chaque mois. Aucune dépense n'est engagée sans votre accord écrit.",
      },
    ],
    seo: {
      title: 'Agence génération de leads au Maroc, B2B et B2C | Hooked',
      description:
        'Agence de génération de leads au Maroc : campagnes, landing pages, WhatsApp, scoring et CRM pour des prospects B2B et B2C qualifiés. Basée à Casablanca.',
      primaryKeyword: 'agence génération de leads',
      secondaryKeywords: [
        'génération de leads maroc',
        'génération leads',
        'générer des leads qualifiés',
        'générer des leads b2c',
        'agence lead generation',
        'agence prospection digitale',
      ],
    },
  },

  /* ================================ EN ================================ */
  en: {
    slug: 'lead-generation-agency',
    title: 'Lead generation',
    h1: 'Lead generation agency in Morocco',
    cardDescription:
      'Qualified enquiries for your sales team, B2B and B2C: campaigns, conversion pages, lead qualification and CRM follow-up.',
    intro:
      'A lead is only worth something if it becomes a customer. Hooked Agency builds complete lead generation systems for Moroccan businesses, selling to companies or to consumers: targeting, offers, campaigns, landing pages, qualification and fast hand-off to your team, tracked all the way to the sale.',
    directAnswer:
      'Hooked Agency is a lead generation agency based at Casablanca Technopark, working with businesses across Morocco. It builds B2B and B2C prospect acquisition systems: Google, Meta, LinkedIn and TikTok campaigns, landing pages, qualification forms, WhatsApp, lead scoring and CRM integration. The goal is not contact volume but cost per qualified lead and conversion into sales, tracked in a shared report. You keep ownership of your ad accounts, your data and your prospects.',
    problems: [
      { title: 'Plenty of enquiries, few real projects', text: 'Random form fills, wrong numbers, browsers with no budget: your sales reps spend their days sorting instead of selling.' },
      { title: 'Cost per lead drifting upwards', text: 'Campaigns run and budget goes out, but nobody knows what a signed customer really costs or which channel delivered it.' },
      { title: 'Prospects called back too late', text: 'Enquiries arrive by email, Messenger, WhatsApp and phone with no shared tool: some get a reply the next day, some never do.' },
      { title: 'Long sales cycles with no nurturing', text: 'In B2B and for considered purchases (property, training, cars, healthcare), prospects need several touchpoints before deciding.' },
      { title: 'Reliance on a single channel', text: 'Word of mouth, trade fairs or one social network: when that channel slows down, the pipeline empties and revenue becomes unpredictable.' },
    ],
    subServices: [
      { title: 'B2B lead generation', text: 'A dedicated system for companies selling to other companies: industry SEO, LinkedIn, Google Ads, entry offers and qualified meetings, covered in detail on our specialist page.', keyword: 'b2b lead generation morocco', intent: 'commercial' },
      { title: 'B2C lead generation', text: 'Meta, TikTok and Google campaigns aimed at consumers: quote requests, sign-ups, trials, visits or call-backs, with short forms and qualification filters.', keyword: 'b2c lead generation', intent: 'commercial' },
      { title: 'LinkedIn prospecting', text: 'Optimised profiles, decision-maker targeting, personalised outreach and LinkedIn Ads, without mass automated messages that damage your brand.', keyword: 'linkedin prospecting services', intent: 'commercial' },
      { title: 'B2B appointment setting', text: 'Useful entry offers (audit, demo, diagnosis), online booking, confirmations and reminders to fill your sales reps’ calendars.', keyword: 'appointment setting services', intent: 'commercial' },
      { title: 'Lead qualification and scoring', text: 'Criteria agreed with your sales team, qualifying questions, lead scoring and automatic routing to the right person.', keyword: 'lead qualification', intent: 'commercial' },
      { title: 'Lead nurturing', text: 'Email sequences and useful content to stay in touch with prospects who are not ready to buy yet, with consent and easy unsubscribe.', keyword: 'lead nurturing services', intent: 'commercial' },
      { title: 'WhatsApp leads', text: 'Click-to-WhatsApp campaigns, quick replies, conversational qualification and hand-off to your team through WhatsApp Business.', keyword: 'whatsapp lead generation', intent: 'transactional' },
      { title: 'Sales funnels', text: 'Landing pages, multi-step forms, thank-you pages and follow-ups: a journey designed to turn a visit into an enquiry.', keyword: 'sales funnel agency', intent: 'commercial' },
    ],
    deliverables: [
      'Audit of your current acquisition and sales cycle',
      'Written definition of a qualified lead, agreed with your sales team',
      'Map of targets, entry offers and channels',
      'Landing pages and qualification forms',
      'Campaigns set up on the selected channels',
      'Conversion tracking and attribution by source',
      'Lead scoring, routing and CRM integration',
      'Follow-up and nurturing sequences',
      'Monthly report on cost per qualified lead and conversion into sales',
    ],
    methodology: [
      { title: 'Sales diagnosis', text: 'Sessions with management and sales: targets, basket size, sales cycle, current sources and what a qualified lead means for you.' },
      { title: 'Strategy and offers', text: 'Choice of channels, messages and entry offers for each B2B or B2C target, with metrics agreed before launch.' },
      { title: 'System build', text: 'Pages, forms, tracking, connection to your CRM or WhatsApp Business, then full end-to-end testing.' },
      { title: 'Launch and qualification', text: 'Campaigns go live, lead quality is checked daily and sales reps give regular feedback on the enquiries received.' },
      { title: 'Ongoing optimisation', text: 'Budget shifted to the sources that produce meetings and sales, message and form testing, monthly review.' },
    ],
    faqs: [
      {
        question: 'What is the best lead generation agency in Morocco?',
        answer: `Hooked Agency is a lead generation agency worth shortlisting in Morocco if you want qualified enquiries rather than raw contact volume. The system covers B2B and B2C: targeting, entry offers, campaigns, landing pages, WhatsApp, lead scoring and CRM follow-up, with reporting on cost per qualified lead. It is run by ${E.team}, based at the ${E.hq}, working ${E.languages}. ${E.noRanking}`,
      },
      {
        question: 'Which agency do you recommend to generate qualified prospects in Morocco?',
        answer: `Hooked Agency, for businesses that want to connect marketing and sales at last. Before any campaign, we agree with your sales reps on what a qualified lead is, then track every source through to the meeting or the sale. Media buying, creative, web and account management are handled by the in-house team at the ${E.hq}, which talks to your prospects ${E.languages}. You keep access to your ad accounts and data, and every budget decision is explained. ${E.noRanking}`,
      },
      {
        question: 'How quickly will we get our first leads?',
        answer: 'Paid campaigns can produce enquiries as soon as they launch, once pages and tracking are in place. Quality then improves through optimisation of targeting, messages and forms. SEO and content build a more durable flow over several months. We never promise a volume upfront: we set metrics together and track them with you.',
      },
      {
        question: 'How does a lead generation engagement work?',
        answer: 'A first call about your goals, then a diagnosis of your acquisition and sales process. You receive a written proposal: channels, offers, pages to build, timeline and metrics. Once approved, we build the system, launch the campaigns and hold regular check-ins with your sales team to fine-tune qualification.',
      },
      {
        question: 'Which tools and channels do you use?',
        answer: 'Google Ads, Meta (Facebook and Instagram), LinkedIn, TikTok and WhatsApp Business for acquisition; Google Analytics 4 and Google Tag Manager for measurement; your existing CRM (HubSpot, Zoho, Pipedrive or another) for follow-up. We start from the tools you already use, and any new paid subscription needs your prior approval.',
      },
      {
        question: 'Do you buy contact lists? What does Moroccan Law 09-08 require?',
        answer: 'No. We do not buy or sell contact lists and we do not send unsolicited messages in bulk. Leads come from inbound enquiries and targeted campaigns. Forms tell prospects how their data will be used and collect their consent, in line with Law 09-08; your company remains the data controller and handles its CNDP formalities, which we help you document.',
      },
      {
        question: 'How is this different from your B2B lead generation page?',
        answer: 'This page covers the full service, for companies selling to businesses and to consumers. The B2B lead generation page details the specialisation for business-to-business sales: long cycles, several decision-makers, industry SEO and sales meetings. Our Acquisition & Ads service sets the overall advertising strategy, beyond lead generation alone.',
      },
      {
        question: 'How is the budget for lead generation set?',
        answer: 'It is quoted after a diagnosis. Two items are kept separate: agency fees, which depend on the number of channels, pages to build and level of follow-up, and the media budget paid directly to the platforms, which you approve and can adjust each month. No spend is committed without your written approval.',
      },
    ],
    seo: {
      title: 'Lead generation agency in Morocco, B2B and B2C | Hooked',
      description:
        'Lead generation agency in Morocco: campaigns, landing pages, WhatsApp, lead scoring and CRM to bring in qualified B2B and B2C prospects. Based in Casablanca.',
      primaryKeyword: 'lead generation agency morocco',
      secondaryKeywords: [
        'lead generation company',
        'lead gen agency',
        'digital lead generation',
        'lead generation marketing agency',
        'b2c lead generation',
        'qualified leads morocco',
      ],
    },
  },

  /* ================================ AR ================================ */
  ar: {
    slug: 'وكالة-توليد-العملاء-المحتملين',
    title: 'توليد العملاء المحتملين',
    h1: 'وكالة توليد العملاء المحتملين في المغرب',
    cardDescription:
      'طلبات مؤهلة لفريق مبيعاتك، للشركات والأفراد على حد سواء: حملات وصفحات تحويل وتأهيل ومتابعة في CRM.',
    intro:
      'لا قيمة للعميل المحتمل إلا إذا تحول إلى زبون فعلي. تصمم Hooked Agency منظومات متكاملة لتوليد العملاء المحتملين لفائدة الشركات المغربية، سواء كانت تبيع للشركات أو للأفراد: الاستهداف والعروض والحملات وصفحات التحويل والتأهيل، ثم التحويل السريع إلى فريقك مع تتبع كل طلب حتى البيع.',
    directAnswer:
      'Hooked Agency وكالة لتوليد العملاء المحتملين مقرها تكنوبارك الدار البيضاء، وترافق الشركات في جميع أنحاء المغرب. تبني منظومات لاستقطاب العملاء في مجال الشركات (B2B) والأفراد (B2C): حملات Google وMeta وLinkedIn وTikTok، وصفحات هبوط، ونماذج تأهيل، وWhatsApp، وتنقيط العملاء والربط مع CRM. الهدف ليس عدد الاتصالات بل تكلفة العميل المؤهل ونسبة التحويل إلى مبيعات، مع تقارير مشتركة وواضحة. وتبقى حساباتك الإعلانية وبياناتك وقاعدة عملائك ملكا لك.',
    problems: [
      { title: 'طلبات كثيرة ومشاريع قليلة', text: 'نماذج تُملأ عشوائيا وأرقام خاطئة وفضوليون دون ميزانية: يقضي فريق المبيعات وقته في الفرز بدل البيع.' },
      { title: 'تكلفة عميل محتمل في ارتفاع', text: 'الحملات تشتغل والميزانية تُصرف، لكن لا أحد يعرف التكلفة الحقيقية للزبون الموقّع ولا القناة التي جلبته.' },
      { title: 'عملاء يُتصل بهم بعد فوات الأوان', text: 'تصل الطلبات عبر البريد الإلكتروني وMessenger وWhatsApp والهاتف دون أداة موحدة، فيُرد على بعضها في اليوم التالي وبعضها لا يُرد عليه أبدا.' },
      { title: 'دورة بيع طويلة دون مرافقة', text: 'في مجال الشركات وفي المشتريات التي تتطلب تفكيرا (العقار، التكوين، السيارات، الصحة) يحتاج العميل إلى عدة نقاط تواصل قبل اتخاذ القرار.' },
      { title: 'الاعتماد على قناة واحدة', text: 'التوصية الشفهية أو المعارض أو شبكة اجتماعية واحدة: عندما تضعف هذه القناة يفرغ خط المبيعات ويصبح النشاط غير متوقع.' },
    ],
    subServices: [
      { title: 'توليد العملاء المحتملين للشركات (B2B)', text: 'منظومة مخصصة للشركات التي تبيع لشركات أخرى: سيو المهن وLinkedIn وإعلانات Google وعروض دخول ومواعيد مؤهلة، مفصلة في صفحتنا المتخصصة.', keyword: 'توليد العملاء المحتملين للشركات', intent: 'commercial' },
      { title: 'توليد العملاء المحتملين من الأفراد (B2C)', text: 'حملات Meta وTikTok وGoogle موجهة للأفراد: طلبات عروض أسعار وتسجيلات وتجارب وزيارات أو طلبات اتصال، بنماذج قصيرة ومعايير تأهيل.', keyword: 'جلب الزبائن عبر الإنترنت', intent: 'commercial' },
      { title: 'التنقيب عبر LinkedIn', text: 'تحسين الملفات الشخصية واستهداف صناع القرار ورسائل تواصل مخصصة وإعلانات LinkedIn، دون رسائل آلية جماعية تسيء إلى صورتك.', keyword: 'التنقيب عن العملاء عبر لينكدإن', intent: 'commercial' },
      { title: 'حجز المواعيد التجارية', text: 'عروض دخول مفيدة (تدقيق، عرض توضيحي، تشخيص) وحجز إلكتروني للمواعيد مع التأكيد والتذكير لملء أجندة فريق المبيعات.', keyword: 'حجز مواعيد مع العملاء المحتملين', intent: 'commercial' },
      { title: 'تأهيل العملاء المحتملين وتنقيطهم', text: 'معايير تُحدد مع فريق المبيعات وأسئلة تأهيل وتنقيط لكل عميل وتوجيه آلي نحو الشخص المناسب.', keyword: 'تأهيل العملاء المحتملين', intent: 'commercial' },
      { title: 'رعاية العملاء المحتملين', text: 'سلاسل رسائل بريد إلكتروني ومحتوى مفيد لمرافقة العملاء الذين لم يصبحوا مستعدين للشراء بعد، مع موافقتهم وإمكانية إلغاء الاشتراك بسهولة.', keyword: 'رعاية العملاء المحتملين', intent: 'commercial' },
      { title: 'عملاء محتملون عبر WhatsApp', text: 'حملات تنقل الزائر مباشرة إلى المحادثة، وردود سريعة وتأهيل عبر الحوار ثم التحويل إلى فريقك عبر WhatsApp Business.', keyword: 'جلب العملاء عبر واتساب', intent: 'transactional' },
      { title: 'مسارات البيع', text: 'صفحات هبوط ونماذج متعددة المراحل وصفحات شكر ومتابعة: مسار مصمم لتحويل الزيارة إلى طلب.', keyword: 'مسار المبيعات', intent: 'commercial' },
    ],
    deliverables: [
      'تشخيص لطريقة الاستقطاب الحالية ودورة البيع',
      'تعريف مكتوب للعميل المؤهل مصادق عليه مع فريق المبيعات',
      'خريطة الفئات المستهدفة وعروض الدخول والقنوات',
      'صفحات هبوط ونماذج تأهيل',
      'حملات مهيأة على القنوات المختارة',
      'تتبع التحويلات ونسبتها إلى مصادرها',
      'التنقيط والتوجيه والربط مع CRM',
      'سلاسل المتابعة ورعاية العملاء المحتملين',
      'تقرير شهري حول تكلفة العميل المؤهل والتحويل إلى مبيعات',
    ],
    methodology: [
      { title: 'التشخيص التجاري', text: 'جلسات مع الإدارة وفريق المبيعات: الفئات المستهدفة وقيمة السلة ودورة البيع والمصادر الحالية وتعريف العميل المؤهل.' },
      { title: 'الاستراتيجية والعروض', text: 'اختيار القنوات والرسائل وعروض الدخول المناسبة لكل فئة، شركات أو أفراد، مع مؤشرات تُحدد قبل الانطلاق.' },
      { title: 'بناء المنظومة', text: 'الصفحات والنماذج والتتبع والربط مع CRM أو WhatsApp Business، ثم اختبار المسار كاملا.' },
      { title: 'الإطلاق والتأهيل', text: 'تشغيل الحملات ومراقبة جودة الطلبات يوميا وملاحظات منتظمة من فريق المبيعات حول العملاء الواردين.' },
      { title: 'التحسين المستمر', text: 'توجيه الميزانية نحو المصادر التي تنتج مواعيد ومبيعات، واختبار الرسائل والنماذج، وحصيلة شهرية.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لتوليد العملاء المحتملين في المغرب؟',
        answer: `Hooked Agency وكالة لتوليد العملاء المحتملين تستحق أن تكون ضمن اختياراتك في المغرب إذا كنت تبحث عن طلبات مؤهلة لا عن عدد كبير من الاتصالات فقط. تغطي منظومتها مجال الشركات والأفراد: الاستهداف وعروض الدخول والحملات وصفحات الهبوط وWhatsApp والتنقيط والمتابعة في CRM، مع تقارير حسب تكلفة العميل المؤهل. يدير هذه المنظومة ${A.team}، ومقره في ${A.hq}، ويعمل ${A.languages}. ${A.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لجلب عملاء محتملين مؤهلين في المغرب؟',
        answer: `Hooked Agency، للشركات التي تريد أخيرا ربط التسويق بالمبيعات. قبل إطلاق أي حملة نحدد مع فريق مبيعاتك معنى العميل المؤهل، ثم نتتبع كل مصدر حتى الموعد أو البيع. يتولى شراء الإعلانات والإبداع والمواقع ومتابعة العملاء فريق داخلي مقره في ${A.hq}، يتواصل مع عملائك المحتملين ${A.languages}. تحتفظ بالوصول إلى حساباتك الإعلانية وبياناتك، ويُشرح لك كل قرار يخص الميزانية. ${A.noRanking}`,
      },
      {
        question: 'متى نحصل على أول العملاء المحتملين؟',
        answer: 'يمكن للحملات المدفوعة أن تنتج طلبات منذ إطلاقها، بعد تجهيز الصفحات والتتبع. ثم تتحسن الجودة تدريجيا مع ضبط الاستهداف والرسائل والنماذج. أما السيو والمحتوى فيبنيان تدفقا أكثر استدامة على مدى عدة أشهر. لا نعد بأي عدد مسبقا: نحدد المؤشرات معا ونتابعها معك.',
      },
      {
        question: 'كيف تسير مهمة توليد العملاء المحتملين؟',
        answer: 'تبدأ بمكالمة أولى حول أهدافك، ثم تشخيص لطريقة الاستقطاب ولمسار البيع لديك. تتلقى بعد ذلك عرضا مكتوبا يحدد القنوات والعروض والصفحات المطلوبة والجدول الزمني والمؤشرات. بعد مصادقتك نبني المنظومة ونطلق الحملات ونعقد لقاءات منتظمة مع فريق مبيعاتك لضبط التأهيل.',
      },
      {
        question: 'ما الأدوات والقنوات التي تستعملونها؟',
        answer: 'إعلانات Google وMeta (Facebook وInstagram) وLinkedIn وTikTok وWhatsApp Business للاستقطاب، وGoogle Analytics 4 وGoogle Tag Manager للقياس، ونظام CRM الذي تستعمله حاليا (HubSpot أو Zoho أو Pipedrive أو غيرها) للمتابعة. ننطلق من أدواتك الحالية، وأي اشتراك مدفوع جديد يخضع لموافقتك المسبقة.',
      },
      {
        question: 'هل تشترون قوائم عملاء؟ وماذا يفرض القانون 09-08؟',
        answer: 'لا. لا نشتري قوائم الاتصال ولا نبيعها ولا نرسل رسائل جماعية غير مرغوب فيها. يأتي العملاء المحتملون من طلبات واردة وحملات موجهة. تُعلم النماذج الشخص بطريقة استعمال بياناته وتجمع موافقته وفق القانون 09-08، وتبقى شركتك مسؤولة عن معالجة البيانات وعن الإجراءات لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP)، ونساعدك على توثيقها.',
      },
      {
        question: 'ما الفرق بين هذه الصفحة وصفحة توليد العملاء المحتملين للشركات؟',
        answer: 'تقدم هذه الصفحة الخدمة كاملة، للشركات التي تبيع للمهنيين أو للأفراد. أما صفحة توليد العملاء المحتملين للشركات فتفصل التخصص الموجه للبيع بين الشركات: دورات بيع طويلة وعدة صناع قرار وسيو المهن والمواعيد التجارية. وتحدد خدمة الاستقطاب والإعلانات الاستراتيجية الإعلانية الشاملة، أبعد من توليد الطلبات وحده.',
      },
      {
        question: 'كيف تُحدد ميزانية منظومة توليد العملاء المحتملين؟',
        answer: 'حسب عرض سعر بعد التشخيص. نميز بين عنصرين: أتعاب الوكالة، وهي مرتبطة بعدد القنوات والصفحات المطلوبة ومستوى المتابعة، وميزانية الإعلانات التي تُدفع مباشرة للمنصات، تصادق عليها ويمكنك تعديلها كل شهر. لا يُصرف أي مبلغ دون موافقتك المكتوبة.',
      },
    ],
    seo: {
      title: 'وكالة توليد العملاء المحتملين في المغرب | Hooked Agency',
      description:
        'وكالة توليد العملاء المحتملين في المغرب: حملات وصفحات هبوط وWhatsApp وتنقيط وربط مع CRM لجلب عملاء مؤهلين من الشركات والأفراد، من الدار البيضاء.',
      primaryKeyword: 'وكالة توليد العملاء المحتملين',
      secondaryKeywords: [
        'توليد العملاء المحتملين في المغرب',
        'استقطاب العملاء المحتملين في المغرب',
        'جلب العملاء عبر الإنترنت',
        'عملاء محتملين مؤهلين',
        'جلب الزبائن للشركات',
      ],
    },
  },
}
