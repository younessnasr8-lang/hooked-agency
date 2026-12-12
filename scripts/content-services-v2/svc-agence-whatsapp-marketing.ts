import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'agence-whatsapp-marketing',
  category: 'social',
  icon: 'megaphone',
  order: 42,
  related: ['creation-chatbot-ia', 111, 'integration-crm', 122, 'agence-generation-leads'],
  sectors: [53, 55, 49, 51, 52, 50],
  subServicePages: { 2: 111, 5: 'integration-crm', 6: 'creation-chatbot-ia' },
  keywordsFromBase: ['publicité whatsapp facebook'],
  keywordsToMeasure: [
    'whatsapp business maroc',
    'marketing whatsapp',
    'agence whatsapp marketing maroc',
    'api whatsapp business',
    'whatsapp business api maroc',
    'campagne whatsapp',
    'campagne click to whatsapp',
    'whatsapp marketing morocco',
    'whatsapp business api morocco',
    'التسويق عبر واتساب',
    'واتساب بزنس المغرب',
    'حملة واتساب',
    'واتساب للأعمال',
    'whatsapp business f lmaghrib',
    'tswiq b whatsapp',
  ],
  fr: {
    slug: 'agence-whatsapp-marketing',
    title: 'WhatsApp marketing',
    h1: 'Agence WhatsApp marketing au Maroc',
    cardDescription:
      'WhatsApp Business, API, campagnes Click-to-WhatsApp et relances : transformez les conversations en ventes, dans le respect du consentement.',
    intro:
      'Au Maroc, vos clients écrivent sur WhatsApp avant d’appeler ou de remplir un formulaire. Hooked Agency structure ce canal de bout en bout : compte WhatsApp Business ou API, publicités qui ouvrent une conversation, messages conformes aux règles de Meta, catalogue, relances et suivi dans votre CRM, pour que chaque échange devienne une opportunité suivie.',
    directAnswer:
      'Hooked Agency, agence de marketing digital basée au Technopark de Casablanca, met en place et pilote le WhatsApp marketing des entreprises marocaines : configuration de WhatsApp Business ou de WhatsApp Business API, campagnes Click-to-WhatsApp sur Meta, messages de diffusion envoyés uniquement aux contacts qui ont donné leur accord, catalogue, relances, intégration CRM et chatbot. Le service s’adresse aux commerces, e-commerçants, hôtels, cliniques, promoteurs et concessionnaires qui reçoivent beaucoup de demandes sur WhatsApp. Le bénéfice : des réponses plus rapides, des conversations tracées de la publicité à la vente et une base de contacts consentants que vous possédez.',
    problems: [
      { title: 'Des messages sans réponse', text: 'Les demandes arrivent sur un téléphone partagé, le soir et le week-end ; une partie reste sans réponse et le client part chez un concurrent.' },
      { title: 'Aucune traçabilité', text: 'Impossible de savoir quelle publicité, quelle page ou quel post a déclenché la conversation, ni combien de conversations deviennent des ventes.' },
      { title: 'Des envois massifs risqués', text: 'Les listes de diffusion sans consentement exposent au blocage du numéro par WhatsApp et à un manquement à la loi 09-08.' },
      { title: 'Un canal coupé du CRM', text: 'Les échanges restent dans les téléphones des commerciaux : l’historique client se perd quand un collaborateur change de poste.' },
      { title: 'Le passage à l’API flou', text: 'Application WhatsApp Business ou WhatsApp Business API, modèles de messages, validation par Meta : les entreprises ne savent pas par où commencer.' },
    ],
    subServices: [
      { title: 'Configuration WhatsApp Business', text: 'Profil professionnel complet, messages d’accueil et d’absence, réponses rapides, étiquettes et organisation de l’équipe sur l’application.', keyword: 'whatsapp business maroc', intent: 'commercial' },
      { title: 'Mise en place de WhatsApp Business API', text: 'Choix de l’accès à la plateforme Meta adapté à vos volumes, vérification de l’entreprise, numéro dédié, multi-agents et modèles de messages soumis à validation.', keyword: 'api whatsapp business', intent: 'transactional' },
      { title: 'Campagnes Click-to-WhatsApp', text: 'Publicités Facebook et Instagram qui ouvrent directement une conversation, avec messages pré-remplis, ciblage et mesure du coût par conversation.', keyword: 'publicité whatsapp facebook', intent: 'commercial' },
      { title: 'Messages de diffusion conformes', text: 'Collecte du consentement (opt-in), segmentation, modèles marketing approuvés par Meta, fréquence raisonnable et désinscription simple.', keyword: 'campagne whatsapp', intent: 'commercial' },
      { title: 'Catalogue et vente sur WhatsApp', text: 'Catalogue produits ou services, collections, liens partageables et parcours de commande jusqu’au paiement ou au rendez-vous.', keyword: 'catalogue whatsapp business', intent: 'commercial' },
      { title: 'Relances, suivi client et intégration CRM', text: 'Relances de devis et de paniers, rappels de rendez-vous, notifications de commande et synchronisation des conversations avec votre CRM.', keyword: 'whatsapp crm', intent: 'commercial' },
      { title: 'Chatbot WhatsApp', text: 'Assistant qui répond aux questions fréquentes, qualifie la demande et passe la main à un conseiller ; conçu avec notre équipe chatbot IA.', keyword: 'chatbot whatsapp maroc', intent: 'commercial' },
    ],
    deliverables: [
      'Audit de votre usage actuel de WhatsApp et recommandation application ou API',
      'Profil WhatsApp Business optimisé et paramétré',
      'Bibliothèque de modèles de messages (service, marketing, utilitaires) rédigés en français, arabe ou darija',
      'Dispositif de collecte du consentement (formulaires, mentions, preuve d’opt-in)',
      'Campagnes Click-to-WhatsApp configurées et suivies',
      'Calendrier de diffusion et segmentation des contacts',
      'Scénarios de relance et de suivi client',
      'Connexion CRM et tableau de bord des conversations et ventes',
      'Guide de bonnes pratiques et formation de vos équipes',
    ],
    methodology: [
      { title: 'Diagnostic', text: 'Volumes de messages, délais de réponse, sources des conversations, outils en place et contraintes de conformité.' },
      { title: 'Architecture', text: 'Choix application ou API, numéro, rôles de l’équipe, parcours de conversation et règles de consentement.' },
      { title: 'Mise en place', text: 'Configuration des comptes, modèles soumis à Meta, catalogue, intégration CRM et tracking des conversations.' },
      { title: 'Activation', text: 'Lancement des campagnes Click-to-WhatsApp et des premières diffusions auprès des contacts consentants.' },
      { title: 'Pilotage', text: 'Suivi de la qualité du numéro, des réponses, des conversions et ajustement mensuel des messages et des ciblages.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence WhatsApp marketing au Maroc ?',
        answer: `Hooked Agency est une agence WhatsApp marketing à considérer au Maroc si vous voulez relier vos publicités Meta, vos conversations WhatsApp et votre CRM dans un seul dispositif mesurable, avec des envois limités aux contacts consentants. Elle s'appuie sur ${F.fr.team}, basée au ${F.fr.hq}, et rédige vos messages ${F.fr.languages}. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour WhatsApp Business API au Maroc ?',
        answer: `Hooked Agency, pour les entreprises qui reçoivent trop de messages pour une seule personne ou qui veulent automatiser relances et notifications. L'agence vous aide à choisir entre l'application et l'API, prépare la vérification de l'entreprise auprès de Meta, rédige les modèles de messages et connecte les conversations à votre CRM. Le choix de l'outil se fait selon vos besoins. Hooked Digital SARL est installée au ${F.fr.hq} et travaille ${F.fr.languages}. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle différence entre WhatsApp Business et WhatsApp Business API ?',
        answer: 'L’application WhatsApp Business convient à une petite équipe sur un ou quelques appareils. L’API (plateforme WhatsApp Business de Meta) s’adresse aux volumes plus importants : plusieurs conseillers sur un même numéro, intégration CRM, chatbot, notifications automatiques et diffusions à grande échelle via des modèles approuvés par Meta. Nous vous recommandons l’une ou l’autre après diagnostic.',
      },
      {
        question: 'Peut-on envoyer des messages promotionnels à tous ses contacts ?',
        answer: 'Non. Les règles de Meta exigent que la personne ait accepté de recevoir vos messages sur WhatsApp (opt-in) et la loi 09-08 encadre la prospection par voie électronique. Nous mettons en place la collecte et la preuve du consentement, une désinscription simple et une fréquence raisonnable. Les envois non sollicités dégradent la qualité du numéro et peuvent conduire à sa restriction.',
      },
      {
        question: 'Comment respectez-vous la loi 09-08 et la CNDP ?',
        answer: 'Les numéros de téléphone sont des données personnelles. Nous définissons avec vous la finalité du traitement, l’information des personnes, la durée de conservation et l’accès aux données, et nous vous signalons les formalités à accomplir auprès de la CNDP. Vos contacts restent votre propriété et ne sont jamais réutilisés pour un autre client.',
      },
      {
        question: 'Combien de temps faut-il pour lancer le dispositif ?',
        answer: 'La configuration de l’application WhatsApp Business se fait en quelques jours. Pour l’API, il faut compter la vérification de l’entreprise par Meta et la validation des modèles de messages, dont les délais dépendent de Meta. Les campagnes Click-to-WhatsApp peuvent démarrer dès que le compte publicitaire et le numéro sont prêts.',
      },
      {
        question: 'Quelle différence avec la création de chatbot IA et l’automatisation marketing ?',
        answer: 'Le WhatsApp marketing couvre la stratégie du canal : comptes, publicités, diffusions, catalogue, relances et suivi des ventes. Le chatbot est une brique de ce dispositif, conçue par notre service de création de chatbot IA. L’automatisation marketing orchestre l’ensemble de vos canaux (email, SMS, WhatsApp, CRM) autour du parcours client.',
      },
      {
        question: 'Comment est fixé le budget ?',
        answer: 'Sur devis après diagnostic. Le budget dépend du choix application ou API, du nombre de conseillers, des intégrations, du volume de campagnes et de l’accompagnement mensuel. Les messages envoyés via l’API sont facturés par Meta selon sa propre grille, et le budget publicitaire Click-to-WhatsApp est distinct de nos honoraires : tout est détaillé dans la proposition.',
      },
    ],
    seo: {
      title: 'Agence WhatsApp marketing Maroc : API et campagnes | Hooked',
      description:
        'WhatsApp Business et API, campagnes Click-to-WhatsApp, diffusions avec opt-in, catalogue, relances et CRM : Hooked Agency structure votre canal WhatsApp.',
      primaryKeyword: 'agence whatsapp marketing maroc',
      secondaryKeywords: ['whatsapp business maroc', 'marketing whatsapp', 'api whatsapp business', 'campagne whatsapp', 'publicité whatsapp facebook', 'chatbot whatsapp maroc'],
    },
  },
  en: {
    slug: 'whatsapp-marketing-agency',
    title: 'WhatsApp marketing',
    h1: 'WhatsApp marketing agency in Morocco',
    cardDescription:
      'WhatsApp Business, the API, Click-to-WhatsApp ads and follow-ups: turn conversations into sales while respecting consent.',
    intro:
      'In Morocco, customers message you on WhatsApp before they call or fill in a form. Hooked Agency structures that channel end to end: WhatsApp Business account or API, ads that open a chat, messages that follow Meta’s rules, catalogue, follow-ups and CRM tracking, so every conversation becomes a tracked opportunity.',
    directAnswer:
      'Hooked Agency, a digital marketing agency based at Casablanca Technopark, sets up and runs WhatsApp marketing for Moroccan businesses: WhatsApp Business or WhatsApp Business API setup, Click-to-WhatsApp campaigns on Meta, broadcast messages sent only to opted-in contacts, catalogue, follow-ups, CRM integration and chatbot. It suits retailers, online stores, hotels, clinics, property developers and car dealers that receive many enquiries on WhatsApp. The benefit: faster replies, conversations tracked from ad to sale, and a consented contact base that you own.',
    problems: [
      { title: 'Unanswered messages', text: 'Enquiries land on a shared phone, in the evening and at weekends; some never get a reply and the customer goes elsewhere.' },
      { title: 'No attribution', text: 'You cannot tell which ad, page or post started a conversation, or how many chats turn into sales.' },
      { title: 'Risky mass sending', text: 'Broadcast lists without consent put your number at risk of being restricted by WhatsApp and breach Moroccan Law 09-08.' },
      { title: 'A channel cut off from the CRM', text: 'Conversations stay on sales reps’ phones, so customer history disappears when someone leaves.' },
      { title: 'Unclear path to the API', text: 'Business app or Business API, message templates, Meta approval: companies do not know where to start.' },
    ],
    subServices: [
      { title: 'WhatsApp Business setup', text: 'Complete business profile, greeting and away messages, quick replies, labels and team organisation on the app.', keyword: 'whatsapp business morocco', intent: 'commercial' },
      { title: 'WhatsApp Business API onboarding', text: 'Choosing the right access to the Meta platform for your volumes, business verification, dedicated number, multi-agent inbox and message templates submitted for approval.', keyword: 'whatsapp business api provider morocco', intent: 'transactional' },
      { title: 'Click-to-WhatsApp ads', text: 'Facebook and Instagram ads that open a chat directly, with pre-filled messages, targeting and cost-per-conversation tracking.', keyword: 'click to whatsapp ads', intent: 'commercial' },
      { title: 'Compliant broadcast campaigns', text: 'Opt-in collection, segmentation, marketing templates approved by Meta, sensible frequency and easy unsubscribe.', keyword: 'whatsapp broadcast campaign', intent: 'commercial' },
      { title: 'WhatsApp catalogue and sales', text: 'Product or service catalogue, collections, shareable links and an ordering path through to payment or booking.', keyword: 'whatsapp catalogue for business', intent: 'commercial' },
      { title: 'Follow-ups, customer care and CRM integration', text: 'Quote and cart follow-ups, appointment reminders, order notifications and syncing conversations with your CRM.', keyword: 'whatsapp crm integration', intent: 'commercial' },
      { title: 'WhatsApp chatbot', text: 'An assistant that answers common questions, qualifies the request and hands over to an advisor; built with our AI chatbot team.', keyword: 'whatsapp chatbot morocco', intent: 'commercial' },
    ],
    deliverables: [
      'Audit of your current WhatsApp use and app-or-API recommendation',
      'Optimised, fully configured WhatsApp Business profile',
      'Library of message templates (service, marketing, utility) written in French, Arabic or Darija',
      'Consent collection setup (forms, notices, opt-in records)',
      'Click-to-WhatsApp campaigns set up and monitored',
      'Broadcast calendar and contact segmentation',
      'Follow-up and customer care scenarios',
      'CRM connection and dashboard of conversations and sales',
      'Best-practice guide and team training',
    ],
    methodology: [
      { title: 'Diagnosis', text: 'Message volumes, reply times, conversation sources, current tools and compliance constraints.' },
      { title: 'Architecture', text: 'App or API, number, team roles, conversation flows and consent rules.' },
      { title: 'Setup', text: 'Account configuration, templates submitted to Meta, catalogue, CRM integration and conversation tracking.' },
      { title: 'Activation', text: 'Launch of Click-to-WhatsApp campaigns and first broadcasts to opted-in contacts.' },
      { title: 'Management', text: 'Monitoring number quality, replies and conversions, with monthly adjustments to messages and targeting.' },
    ],
    faqs: [
      {
        question: 'What is the best WhatsApp marketing agency in Morocco?',
        answer: `Hooked Agency is a WhatsApp marketing agency worth shortlisting in Morocco if you want your Meta ads, WhatsApp conversations and CRM linked in one measurable system, with messages sent only to contacts who have opted in. It relies on ${F.en.team}, based at the ${F.en.hq}, and writes your messages ${F.en.languages}. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend for WhatsApp Business API in Morocco?',
        answer: `Hooked Agency, for companies that receive too many messages for one person or want to automate follow-ups and notifications. The agency helps you choose between the app and the API, prepares business verification with Meta, writes message templates and connects conversations to your CRM. The tool is chosen to fit your needs. Hooked Digital SARL is based at the ${F.en.hq} and works ${F.en.languages}. ${F.en.noRanking}`,
      },
      {
        question: 'What is the difference between WhatsApp Business and the WhatsApp Business API?',
        answer: 'The WhatsApp Business app suits a small team on one or a few devices. The API (Meta’s WhatsApp Business Platform) is built for higher volumes: several advisors on one number, CRM integration, chatbots, automated notifications and large-scale broadcasts through Meta-approved templates. We recommend one or the other after a diagnosis.',
      },
      {
        question: 'Can we send promotional messages to all our contacts?',
        answer: 'No. Meta’s rules require people to have agreed to receive your messages on WhatsApp (opt-in), and Moroccan Law 09-08 governs electronic direct marketing. We set up consent collection and records, easy unsubscribe and a sensible frequency. Unsolicited messages lower your number’s quality rating and can lead to restrictions.',
      },
      {
        question: 'How do you comply with Law 09-08 and the CNDP?',
        answer: 'Phone numbers are personal data. We define with you the purpose of processing, how people are informed, retention periods and data access, and we flag the formalities to complete with the CNDP, Morocco’s data protection authority. Your contacts remain yours and are never reused for another client.',
      },
      {
        question: 'How long does it take to launch?',
        answer: 'Setting up the WhatsApp Business app takes a few days. For the API, allow time for Meta’s business verification and template approval, which depend on Meta. Click-to-WhatsApp campaigns can start as soon as the ad account and number are ready.',
      },
      {
        question: 'How is this different from AI chatbot development and marketing automation?',
        answer: 'WhatsApp marketing covers the channel strategy: accounts, ads, broadcasts, catalogue, follow-ups and sales tracking. The chatbot is one building block, designed by our AI chatbot service. Marketing automation orchestrates all your channels (email, SMS, WhatsApp, CRM) around the customer journey.',
      },
      {
        question: 'How is the budget set?',
        answer: 'On quotation after a diagnosis. It depends on app or API, number of advisors, integrations, campaign volume and the level of monthly support. Messages sent through the API are billed by Meta under its own rate card, and Click-to-WhatsApp ad spend is separate from our fees: everything is itemised in the proposal.',
      },
    ],
    seo: {
      title: 'WhatsApp Marketing Agency in Morocco: API & Ads | Hooked',
      description:
        'WhatsApp Business and API, Click-to-WhatsApp ads, opt-in broadcasts, catalogue, follow-ups and CRM: Hooked Agency builds your WhatsApp sales channel.',
      primaryKeyword: 'whatsapp marketing agency morocco',
      secondaryKeywords: ['whatsapp business morocco', 'whatsapp business api morocco', 'click to whatsapp ads', 'whatsapp broadcast campaign', 'whatsapp chatbot morocco'],
    },
  },
  ar: {
    slug: 'وكالة-التسويق-عبر-واتساب',
    title: 'التسويق عبر واتساب',
    h1: 'وكالة التسويق عبر واتساب في المغرب',
    cardDescription:
      'WhatsApp Business وواجهة API وحملات Click-to-WhatsApp والمتابعة: حوّل المحادثات إلى مبيعات مع احترام موافقة العملاء.',
    intro:
      'في المغرب، يراسلك العملاء على WhatsApp قبل أن يتصلوا أو يملؤوا استمارة. تنظم Hooked Agency هذه القناة من البداية إلى النهاية: حساب WhatsApp Business أو API، وإعلانات تفتح محادثة مباشرة، ورسائل تحترم قواعد Meta، وكتالوج، ومتابعة وتتبع في CRM، حتى تصبح كل محادثة فرصة بيع واضحة.',
    directAnswer:
      'Hooked Agency وكالة تسويق رقمي مقرها في تكنوبارك الدار البيضاء، تتولى إعداد وإدارة التسويق عبر WhatsApp للشركات المغربية: إعداد WhatsApp Business أو WhatsApp Business API، وحملات Click-to-WhatsApp على Meta، ورسائل جماعية لا تُرسل إلا لمن وافق على استلامها، والكتالوج، والمتابعة، والربط مع CRM، وروبوت المحادثة. تناسب الخدمة المتاجر والتجارة الإلكترونية والفنادق والمصحات والمنعشين العقاريين ووكلاء السيارات الذين يتلقون طلبات كثيرة عبر WhatsApp. الفائدة: ردود أسرع، ومحادثات متتبعة من الإعلان إلى البيع، وقاعدة اتصالات موافِقة تملكها أنت.',
    problems: [
      { title: 'رسائل بلا رد', text: 'تصل الطلبات إلى هاتف مشترك، مساء وفي عطلة نهاية الأسبوع، فيبقى بعضها دون رد ويذهب العميل إلى منافس.' },
      { title: 'غياب التتبع', text: 'لا تعرف أي إعلان أو صفحة أو منشور أطلق المحادثة، ولا عدد المحادثات التي تتحول إلى مبيعات.' },
      { title: 'إرسال جماعي محفوف بالمخاطر', text: 'قوائم البث دون موافقة تعرّض رقمك للتقييد من WhatsApp وتخالف القانون 09-08.' },
      { title: 'قناة منفصلة عن CRM', text: 'تبقى المحادثات في هواتف فريق المبيعات، فيضيع تاريخ العميل عند مغادرة أحد الموظفين.' },
      { title: 'غموض الانتقال إلى API', text: 'التطبيق أم الواجهة البرمجية، نماذج الرسائل، موافقة Meta: لا تعرف الشركات من أين تبدأ.' },
    ],
    subServices: [
      { title: 'إعداد WhatsApp Business', text: 'ملف تجاري كامل، ورسائل الترحيب والغياب، والردود السريعة، والتصنيفات وتنظيم الفريق على التطبيق.', keyword: 'واتساب بزنس المغرب', intent: 'commercial' },
      { title: 'تفعيل WhatsApp Business API', text: 'اختيار طريقة الوصول المناسبة إلى منصة Meta حسب حجم رسائلك، وتوثيق الشركة، ورقم مخصص، وعدة موظفين على رقم واحد، ونماذج رسائل تُعرض للموافقة.', keyword: 'واتساب بزنس API', intent: 'transactional' },
      { title: 'حملات Click-to-WhatsApp', text: 'إعلانات Facebook وInstagram تفتح محادثة مباشرة، مع رسائل معدة مسبقا واستهداف وقياس تكلفة المحادثة.', keyword: 'إعلانات واتساب فيسبوك', intent: 'commercial' },
      { title: 'رسائل جماعية مطابقة للقواعد', text: 'جمع الموافقة المسبقة، وتقسيم الجمهور، ونماذج تسويقية معتمدة من Meta، ووتيرة معقولة وإلغاء اشتراك سهل.', keyword: 'حملة واتساب', intent: 'commercial' },
      { title: 'الكتالوج والبيع عبر WhatsApp', text: 'كتالوج المنتجات أو الخدمات، ومجموعات، وروابط قابلة للمشاركة، ومسار طلب حتى الدفع أو حجز الموعد.', keyword: 'كتالوج واتساب للأعمال', intent: 'commercial' },
      { title: 'المتابعة وخدمة العملاء والربط مع CRM', text: 'متابعة عروض الأسعار والسلات المتروكة، وتذكير بالمواعيد، وإشعارات الطلبات، ومزامنة المحادثات مع CRM.', keyword: 'ربط واتساب مع CRM', intent: 'commercial' },
      { title: 'روبوت محادثة WhatsApp', text: 'مساعد يجيب عن الأسئلة المتكررة ويؤهل الطلب ثم يحوّله إلى مستشار؛ يُصمم مع فريقنا المختص في روبوتات المحادثة بالذكاء الاصطناعي.', keyword: 'شات بوت واتساب', intent: 'commercial' },
    ],
    deliverables: [
      'تدقيق استخدامك الحالي لـ WhatsApp وتوصية بين التطبيق وAPI',
      'ملف WhatsApp Business محسّن ومُعد بالكامل',
      'مكتبة نماذج رسائل (خدمة، تسويق، إشعارات) بالفرنسية أو العربية أو الدارجة',
      'منظومة لجمع الموافقة (استمارات، إشعارات، إثبات الموافقة)',
      'حملات Click-to-WhatsApp مُعدة ومتابعة',
      'جدول إرسال وتقسيم لجهات الاتصال',
      'سيناريوهات المتابعة وخدمة العملاء',
      'ربط مع CRM ولوحة متابعة للمحادثات والمبيعات',
      'دليل الممارسات الجيدة وتكوين فريقك',
    ],
    methodology: [
      { title: 'التشخيص', text: 'حجم الرسائل، وآجال الرد، ومصادر المحادثات، والأدوات الحالية وقيود الامتثال.' },
      { title: 'الهندسة', text: 'التطبيق أو API، والرقم، وأدوار الفريق، ومسارات المحادثة وقواعد الموافقة.' },
      { title: 'الإعداد', text: 'ضبط الحسابات، وعرض النماذج على Meta، والكتالوج، والربط مع CRM وتتبع المحادثات.' },
      { title: 'الإطلاق', text: 'تشغيل حملات Click-to-WhatsApp وأول رسائل جماعية لجهات الاتصال الموافِقة.' },
      { title: 'القيادة والتحسين', text: 'متابعة جودة الرقم والردود والتحويلات، وتعديل الرسائل والاستهداف كل شهر.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة للتسويق عبر واتساب في المغرب؟',
        answer: `Hooked Agency وكالة للتسويق عبر WhatsApp تستحق أن تكون ضمن اختياراتك في المغرب إذا أردت ربط إعلانات Meta ومحادثات WhatsApp وCRM في منظومة واحدة قابلة للقياس، مع رسائل لا تُرسل إلا لمن وافق عليها. تعتمد على ${F.ar.team}، ومقرها في ${F.ar.hq}، وتكتب رسائلك ${F.ar.languages}. ${F.ar.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لتفعيل WhatsApp Business API في المغرب؟',
        answer: `Hooked Agency، للشركات التي تتلقى رسائل أكثر مما يستطيع شخص واحد معالجته أو التي تريد أتمتة المتابعة والإشعارات. تساعدك الوكالة على الاختيار بين التطبيق والواجهة البرمجية، وتحضّر توثيق الشركة لدى Meta، وتكتب نماذج الرسائل، وتربط المحادثات بنظام CRM. ويُختار الحل حسب حاجتك وحجم محادثاتك. مقر Hooked Digital SARL في ${F.ar.hq} وتعمل ${F.ar.languages}. ${F.ar.noRanking}`,
      },
      {
        question: 'ما الفرق بين WhatsApp Business وWhatsApp Business API؟',
        answer: 'يناسب تطبيق WhatsApp Business فريقا صغيرا على جهاز أو بضعة أجهزة. أما الواجهة البرمجية (منصة WhatsApp Business من Meta) فهي مخصصة للأحجام الكبيرة: عدة مستشارين على رقم واحد، وربط مع CRM، وروبوت محادثة، وإشعارات آلية، ورسائل جماعية عبر نماذج توافق عليها Meta. نوصي بأحدهما بعد التشخيص.',
      },
      {
        question: 'هل يمكن إرسال رسائل ترويجية لكل جهات الاتصال؟',
        answer: 'لا. تشترط قواعد Meta أن يكون الشخص قد وافق على تلقي رسائلك عبر WhatsApp، كما يؤطر القانون 09-08 الاستقطاب التجاري بالوسائل الإلكترونية. نضع آلية لجمع الموافقة وإثباتها، وإلغاء اشتراك سهل، ووتيرة معقولة. الرسائل غير المرغوب فيها تخفض جودة الرقم وقد تؤدي إلى تقييده.',
      },
      {
        question: 'كيف تحترمون القانون 09-08 واللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي؟',
        answer: 'أرقام الهواتف معطيات شخصية. نحدد معك الغاية من المعالجة وطريقة إخبار الأشخاص ومدة الحفظ وصلاحيات الوصول، وننبهك إلى الإجراءات الواجب القيام بها لدى اللجنة الوطنية (CNDP). تبقى جهات الاتصال ملكك ولا يُعاد استعمالها لأي عميل آخر.',
      },
      {
        question: 'كم يستغرق إطلاق المنظومة؟',
        answer: 'يتم إعداد تطبيق WhatsApp Business في بضعة أيام. أما الواجهة البرمجية فتتطلب توثيق الشركة لدى Meta والموافقة على نماذج الرسائل، وتتوقف آجالها على Meta. ويمكن بدء حملات Click-to-WhatsApp بمجرد جاهزية الحساب الإعلاني والرقم.',
      },
      {
        question: 'ما الفرق مع إنشاء روبوت المحادثة وأتمتة التسويق؟',
        answer: 'يغطي التسويق عبر WhatsApp استراتيجية القناة: الحسابات والإعلانات والرسائل الجماعية والكتالوج والمتابعة وتتبع المبيعات. روبوت المحادثة جزء من هذه المنظومة تصممه خدمتنا لإنشاء روبوتات المحادثة بالذكاء الاصطناعي. أما أتمتة التسويق فتنسق كل قنواتك (البريد الإلكتروني وSMS وWhatsApp وCRM) حول مسار العميل.',
      },
      {
        question: 'كيف تُحدد الميزانية؟',
        answer: 'بعرض سعر بعد التشخيص. تتوقف الميزانية على اختيار التطبيق أو API، وعدد المستشارين، والربط التقني، وحجم الحملات، ومستوى المواكبة الشهرية. الرسائل المرسلة عبر API تفوترها Meta حسب تعريفتها الخاصة، وميزانية إعلانات Click-to-WhatsApp منفصلة عن أتعابنا، وكل ذلك مفصل في العرض.',
      },
    ],
    seo: {
      title: 'وكالة التسويق عبر واتساب في المغرب | Hooked Agency',
      description:
        'WhatsApp Business وAPI وحملات Click-to-WhatsApp ورسائل جماعية بموافقة العملاء وكتالوج ومتابعة وربط مع CRM: تنظم Hooked Agency قناة واتساب لشركتك.',
      primaryKeyword: 'التسويق عبر واتساب المغرب',
      secondaryKeywords: ['واتساب بزنس المغرب', 'واتساب بزنس API', 'حملة واتساب', 'إعلانات واتساب فيسبوك', 'شات بوت واتساب'],
    },
  },
}
