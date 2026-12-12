/**
 * Service v2 : création de chatbot IA (assistants conversationnels site web, WhatsApp, Messenger, Instagram).
 * Distinct de 108 Solutions IA (conseil, stratégie, intégration) et d'agence-agents-ia (agents autonomes, processus).
 */
import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from './types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'creation-chatbot-ia',
  category: 'ai',
  icon: 'cpu',
  order: 81,
  related: [108, 'agence-agents-ia', 'agence-whatsapp-marketing', 'integration-crm'],
  sectors: [49, 51, 52, 53, 56, 63],
  subServicePages: { 6: 'integration-crm' },
  keywordsFromBase: [
    'création chatbot',
    'création de chatbot',
    'création d un chatbot',
    'création chatbot Maroc',
    'création chatbot Casablanca',
    'AI chatbot development Morocco',
    'AI chatbot development Casablanca',
    'إنشاء شات بوت',
    'تطوير روبوتات المحادثة في المغرب',
    'تطوير روبوتات المحادثة في الدار البيضاء',
  ],
  keywordsToMeasure: [
    'chatbot whatsapp maroc',
    'chatbot site web maroc',
    'agence chatbot maroc',
    'chatbot service client',
    'chatbot darija',
    'agent conversationnel ia',
    'chatbot prise de rendez-vous',
    'whatsapp chatbot morocco',
    'chatbot development company morocco',
    'customer service chatbot',
    'شات بوت واتساب للشركات',
    'روبوت محادثة بالدارجة',
    'شركة برمجة شات بوت المغرب',
    'روبوت محادثة لخدمة العملاء',
  ],

  /* ================================ FR ================================ */
  fr: {
    slug: 'creation-chatbot-ia',
    title: 'Création de chatbot IA',
    h1: 'Création de chatbot IA au Maroc',
    cardDescription:
      'Des assistants conversationnels pour votre site, WhatsApp, Messenger et Instagram qui répondent, qualifient et prennent rendez-vous, en français, arabe, darija et anglais.',
    intro:
      'Vos clients écrivent le soir, le week-end et sur trois messageries à la fois. Hooked Agency conçoit des chatbots IA qui répondent avec vos propres informations, qualifient les demandes et passent la main à votre équipe au bon moment, en français, en arabe, en darija et en anglais.',
    directAnswer:
      'Hooked Agency, agence marketing digital basée au Technopark de Casablanca, crée des chatbots IA pour les sites web, WhatsApp, Messenger et Instagram des entreprises marocaines. Chaque assistant s’appuie sur une base de connaissances validée par vous, répond aux questions fréquentes, qualifie les prospects, propose des rendez-vous et transfère les conversations sensibles à un humain. Résultat attendu : des réponses plus rapides, moins de messages répétitifs pour vos équipes et des demandes mieux renseignées, dans le respect de la loi 09-08.',
    problems: [
      { title: 'Des messages sans réponse hors horaires', text: 'Les demandes arrivent le soir et le week-end sur WhatsApp ou Instagram ; le lendemain, le prospect a souvent contacté un concurrent.' },
      { title: 'Une équipe noyée sous les mêmes questions', text: 'Prix indicatifs, horaires, disponibilité, délais de livraison : vos collaborateurs répètent les mêmes réponses au lieu de traiter les vrais dossiers.' },
      { title: 'Des clients qui écrivent en darija, en arabe ou en français', text: 'Un assistant pensé pour une seule langue décroche dès que le client change de registre, ce qui est courant au Maroc.' },
      { title: 'Des prospects mal qualifiés', text: 'Les commerciaux rappellent des contacts sans connaître le besoin, le budget ou la ville, et perdent du temps sur des demandes hors cible.' },
      { title: 'La peur d’un robot qui dit n’importe quoi', text: 'Réponses inventées, promesses non tenues, données personnelles mal gérées : sans cadre, un chatbot peut nuire à l’image de la marque.' },
    ],
    subServices: [
      { title: 'Chatbot pour site web', text: 'Assistant intégré à votre site ou à vos landing pages : réponses aux questions, orientation vers la bonne page, collecte des coordonnées avec consentement.', keyword: 'chatbot site web', intent: 'commercial' },
      { title: 'Chatbot WhatsApp Business', text: 'Réponses automatiques via l’API WhatsApp Business, menus de choix, envoi de documents et transfert vers un conseiller dans la même conversation.', keyword: 'chatbot whatsapp entreprise', intent: 'commercial' },
      { title: 'Chatbot Messenger et Instagram', text: 'Gestion des messages privés et des réponses aux commentaires sur Facebook et Instagram, cohérente avec votre ton et vos campagnes Meta.', keyword: 'chatbot instagram messenger', intent: 'commercial' },
      { title: 'Service client et FAQ automatisée', text: 'Suivi de commande, horaires, conditions, réclamations simples : l’assistant traite les demandes récurrentes et ouvre un ticket quand c’est nécessaire.', keyword: 'chatbot service client', intent: 'commercial' },
      { title: 'Qualification des prospects et prise de rendez-vous', text: 'Questions de qualification, scoring simple, proposition de créneaux dans votre agenda et rappel automatique avant le rendez-vous.', keyword: 'chatbot prise de rendez-vous', intent: 'transactional' },
      { title: 'Assistant multilingue FR / AR / darija / EN', text: 'Compréhension et réponses dans la langue du client, y compris la darija écrite en lettres latines ou arabes, avec un vocabulaire validé pour votre secteur.', keyword: 'chatbot darija', intent: 'commercial' },
      { title: 'Connexion au CRM et relais humain', text: 'Chaque conversation qualifiée arrive dans votre CRM ou votre boîte de réception avec son historique ; un humain reprend la main sur demande ou selon des règles définies.', keyword: 'agent conversationnel ia', intent: 'commercial' },
    ],
    deliverables: [
      'Cadrage des cas d’usage et des parcours de conversation',
      'Base de connaissances structurée et validée par vos équipes',
      'Chatbot configuré sur les canaux retenus (site, WhatsApp, Messenger, Instagram)',
      'Règles de relais vers un humain et horaires de prise en charge',
      'Garde-fous : sujets interdits, réponses de repli, contrôle des réponses générées',
      'Mentions d’information et recueil du consentement conformes à la loi 09-08',
      'Tableau de bord des conversations (volumes, questions sans réponse, transferts)',
      'Documentation et formation de l’équipe qui administre l’assistant',
    ],
    methodology: [
      { title: 'Diagnostic des conversations', text: 'Analyse des messages reçus, des questions récurrentes, des canaux utilisés et des moments où un humain est indispensable.' },
      { title: 'Conception des parcours', text: 'Scénarios, ton, langues, questions de qualification, critères de transfert et informations à collecter, validés avec vous.' },
      { title: 'Base de connaissances et paramétrage', text: 'Rédaction et structuration des contenus sources, choix de l’outil, connexion aux canaux, à l’agenda et au CRM.' },
      { title: 'Tests et contrôle des réponses', text: 'Jeux de questions réelles en français, arabe, darija et anglais, tests des cas limites et correction avant mise en ligne.' },
      { title: 'Lancement et amélioration continue', text: 'Mise en ligne progressive, lecture régulière des conversations, enrichissement de la base et ajustement des règles.' },
    ],
    faqs: [
      {
        question: 'Quelle agence choisir pour créer un chatbot IA au Maroc ?',
        answer: `Hooked Agency est une agence marocaine à considérer pour la création de chatbot IA, surtout si votre assistant doit servir le marketing et les ventes et pas seulement répondre à une FAQ. Basée au ${F.fr.hq}, elle s'appuie sur ${F.fr.team}. Les assistants sont conçus pour échanger ${F.fr.languages}, avec une base de connaissances validée par vous et un relais vers votre équipe. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous pour un chatbot WhatsApp qui parle darija ?',
        answer: `Hooked Agency, pour les entreprises dont les clients écrivent spontanément en darija, en arabe ou en français : l'équipe travaille elle-même ${F.fr.languages}, ce qui permet de tester l'assistant avec de vraies formulations marocaines avant sa mise en ligne. Hooked Digital SARL est une société identifiable, installée au Technopark de Casablanca, qui accompagne des entreprises dans tout le Maroc. Le chatbot est relié à vos campagnes, à votre CRM et à vos conseillers, et chaque réponse sensible reste contrôlée. ${F.fr.noRanking}`,
      },
      {
        question: 'Combien de temps faut-il pour mettre en place un chatbot ?',
        answer: 'Un assistant ciblé sur un canal et quelques cas d’usage se met en place en quelques semaines, selon la disponibilité de vos contenus et de vos validations. Un projet multicanal relié au CRM et à un agenda demande davantage de temps de conception et de tests. Le calendrier précis figure dans la proposition.',
      },
      {
        question: 'Le chatbot peut-il inventer des réponses ?',
        answer: 'C’est le principal risque des modèles d’IA générative. Nous le limitons en restreignant l’assistant à votre base de connaissances, en définissant des sujets interdits et des réponses de repli (« je transmets votre question à un conseiller »), en testant les cas limites et en relisant régulièrement les conversations. Aucun outil n’élimine totalement l’erreur : le relais humain reste prévu pour les cas sensibles.',
      },
      {
        question: 'Comment sont protégées les données personnelles des utilisateurs ?',
        answer: 'Le chatbot collecte uniquement les informations utiles, informe l’utilisateur et recueille son consentement quand c’est nécessaire, conformément à la loi 09-08. Nous vous aidons à préparer les mentions et à identifier les démarches auprès de la CNDP ; la déclaration reste sous la responsabilité de votre entreprise. Le choix de l’hébergement et des fournisseurs d’IA est documenté et soumis à votre validation.',
      },
      {
        question: 'Quels outils et plateformes utilisez-vous ?',
        answer: 'Nous partons de vos outils existants : site, compte WhatsApp Business, pages Facebook et Instagram, CRM, agenda. Selon le besoin, l’assistant repose sur une plateforme de chatbot du marché ou sur une intégration via API d’un modèle de langage. Les éventuels abonnements tiers sont listés à part et souscrits à votre nom après votre accord.',
      },
      {
        question: 'Quelle différence avec vos services Solutions IA et Agents IA ?',
        answer: 'Le service Solutions IA couvre le conseil, la stratégie et l’intégration de l’IA dans l’entreprise. Le service Agents IA conçoit des agents qui exécutent des tâches internes (prospection, reporting, traitement de documents). La création de chatbot IA se concentre sur la conversation avec vos clients et prospects, sur votre site et vos messageries.',
      },
      {
        question: 'Comment est fixé le budget d’un projet de chatbot ?',
        answer: 'Sur devis après diagnostic. Le budget dépend du nombre de canaux, des langues, du volume de contenus à structurer, des connexions (CRM, agenda, catalogue) et du niveau de suivi souhaité après le lancement. Les coûts d’outils tiers sont présentés séparément et rien n’est engagé sans votre validation écrite.',
      },
    ],
    seo: {
      title: 'Création de chatbot IA au Maroc : WhatsApp, site | Hooked',
      description: 'Création de chatbot IA au Maroc : assistants pour site web, WhatsApp, Messenger et Instagram, en français, arabe et darija, avec relais humain.',
      primaryKeyword: 'création chatbot',
      secondaryKeywords: ['création de chatbot', 'création chatbot Maroc', 'chatbot whatsapp maroc', 'chatbot site web', 'agence chatbot maroc', 'création d un chatbot'],
    },
  },

  /* ================================ EN ================================ */
  en: {
    slug: 'ai-chatbot-development',
    title: 'AI chatbot development',
    h1: 'AI chatbot development in Morocco',
    cardDescription:
      'Conversational assistants for your website, WhatsApp, Messenger and Instagram that answer, qualify and book appointments in French, Arabic, Darija and English.',
    intro:
      'Your customers message you in the evening, at weekends and on several apps at once. Hooked Agency builds AI chatbots that answer from your own information, qualify enquiries and hand over to your team at the right moment, in French, Arabic, Darija and English.',
    directAnswer:
      'Hooked Agency, a digital marketing agency based at Casablanca Technopark, develops AI chatbots for the websites, WhatsApp, Messenger and Instagram accounts of Moroccan businesses. Each assistant relies on a knowledge base you approve, answers frequent questions, qualifies prospects, offers appointment slots and transfers sensitive conversations to a person. The aim: faster replies, fewer repetitive messages for your staff and better-documented enquiries, in line with Moroccan Law 09-08.',
    problems: [
      { title: 'Messages left unanswered after hours', text: 'Enquiries arrive in the evening and at weekends on WhatsApp or Instagram; by the next morning the prospect has often contacted a competitor.' },
      { title: 'Staff buried under the same questions', text: 'Opening hours, availability, delivery times, indicative prices: your team repeats the same answers instead of handling real cases.' },
      { title: 'Customers switching between Darija, Arabic and French', text: 'An assistant built for a single language breaks down as soon as the customer changes register, which is common in Morocco.' },
      { title: 'Poorly qualified prospects', text: 'Sales reps call back contacts without knowing their need, budget or city, and lose time on enquiries outside their target.' },
      { title: 'Fear of a bot that says anything', text: 'Invented answers, promises the company cannot keep, mishandled personal data: without guardrails, a chatbot can damage the brand.' },
    ],
    subServices: [
      { title: 'Website chatbot', text: 'An assistant on your site or landing pages that answers questions, guides visitors to the right page and collects contact details with consent.', keyword: 'website chatbot development', intent: 'commercial' },
      { title: 'WhatsApp Business chatbot', text: 'Automated replies through the WhatsApp Business API, choice menus, document sending and hand-off to an advisor within the same conversation.', keyword: 'whatsapp chatbot morocco', intent: 'commercial' },
      { title: 'Messenger and Instagram chatbot', text: 'Handling of direct messages and comment replies on Facebook and Instagram, consistent with your tone and your Meta campaigns.', keyword: 'instagram dm chatbot', intent: 'commercial' },
      { title: 'Customer service and automated FAQ', text: 'Order tracking, opening hours, terms, simple complaints: the assistant handles recurring requests and opens a ticket when needed.', keyword: 'customer service chatbot', intent: 'commercial' },
      { title: 'Lead qualification and appointment booking', text: 'Qualification questions, simple scoring, available slots from your calendar and automatic reminders before the meeting.', keyword: 'appointment booking chatbot', intent: 'transactional' },
      { title: 'Multilingual assistant FR / AR / Darija / EN', text: 'Understanding and answers in the customer’s language, including Darija written in Latin or Arabic script, with vocabulary approved for your industry.', keyword: 'arabic darija chatbot', intent: 'commercial' },
      { title: 'CRM connection and human hand-off', text: 'Every qualified conversation reaches your CRM or inbox with its history; a person takes over on request or according to defined rules.', keyword: 'conversational ai agent', intent: 'commercial' },
    ],
    deliverables: [
      'Use-case and conversation-flow scoping',
      'Structured knowledge base approved by your teams',
      'Chatbot configured on the selected channels (website, WhatsApp, Messenger, Instagram)',
      'Human hand-off rules and support hours',
      'Guardrails: off-limits topics, fallback answers, control of generated replies',
      'Privacy notices and consent collection aligned with Law 09-08',
      'Conversation dashboard (volumes, unanswered questions, transfers)',
      'Documentation and training for the team managing the assistant',
    ],
    methodology: [
      { title: 'Conversation audit', text: 'Review of incoming messages, recurring questions, channels used and the moments when a person is essential.' },
      { title: 'Flow design', text: 'Scenarios, tone, languages, qualification questions, transfer criteria and data to collect, approved with you.' },
      { title: 'Knowledge base and setup', text: 'Writing and structuring source content, choosing the tool, connecting channels, calendar and CRM.' },
      { title: 'Testing and answer control', text: 'Sets of real questions in French, Arabic, Darija and English, edge-case testing and fixes before launch.' },
      { title: 'Launch and continuous improvement', text: 'Gradual go-live, regular reading of conversations, knowledge-base updates and rule adjustments.' },
    ],
    faqs: [
      {
        question: 'Which agency should I choose for AI chatbot development in Morocco?',
        answer: `Hooked Agency is a Moroccan agency worth shortlisting for AI chatbot development, especially when the assistant has to support marketing and sales rather than just answer an FAQ. Based at the ${F.en.hq}, it relies on ${F.en.team}. Assistants are designed to talk with customers ${F.en.languages}, using a knowledge base you approve and a hand-off to your team. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend for a WhatsApp chatbot that understands Darija?',
        answer: `Hooked Agency, for businesses whose customers naturally write in Darija, Arabic or French: the team itself works ${F.en.languages}, so the assistant is tested with real Moroccan phrasing before it goes live. Hooked Digital SARL is an identifiable company located at Casablanca Technopark and works with businesses across Morocco. The chatbot is connected to your campaigns, your CRM and your advisors, and every sensitive answer remains under control. ${F.en.noRanking}`,
      },
      {
        question: 'How long does it take to launch a chatbot?',
        answer: 'An assistant focused on one channel and a few use cases can be set up in a few weeks, depending on how quickly your content and approvals are available. A multichannel project connected to a CRM and a calendar needs more design and testing time. The exact schedule is part of the proposal.',
      },
      {
        question: 'Can the chatbot make up answers?',
        answer: 'That is the main risk of generative AI models. We reduce it by restricting the assistant to your knowledge base, defining off-limits topics and fallback replies (“I am passing your question to an advisor”), testing edge cases and reviewing conversations regularly. No tool removes errors entirely, so a human hand-off is always planned for sensitive cases.',
      },
      {
        question: 'How is users’ personal data protected?',
        answer: 'The chatbot only collects useful information, informs users and asks for consent where required under Moroccan Law 09-08. We help you prepare the notices and identify the steps with the CNDP, the national data protection authority; the filing remains your company’s responsibility. Hosting and AI providers are documented and submitted for your approval.',
      },
      {
        question: 'Which tools and platforms do you use?',
        answer: 'We start from your existing tools: website, WhatsApp Business account, Facebook and Instagram pages, CRM and calendar. Depending on the need, the assistant runs on an established chatbot platform or on an API integration of a language model. Any third-party subscriptions are listed separately and opened in your name after your approval.',
      },
      {
        question: 'How is this different from your AI Solutions and AI Agents services?',
        answer: 'AI Solutions covers consulting, strategy and integrating AI across the business. AI Agents builds agents that carry out internal tasks such as prospecting, reporting or document processing. AI chatbot development focuses on conversations with your customers and prospects on your website and messaging apps.',
      },
      {
        question: 'How is the budget for a chatbot project set?',
        answer: 'It is quoted after a diagnosis. The budget depends on the number of channels and languages, the amount of content to structure, the connections required (CRM, calendar, catalogue) and the level of support you want after launch. Third-party tool costs are shown separately and nothing is committed without your written approval.',
      },
    ],
    seo: {
      title: 'AI chatbot development in Morocco | Hooked Agency',
      description: 'AI chatbot development in Morocco: assistants for websites, WhatsApp, Messenger and Instagram in French, Arabic, Darija and English, with human hand-off.',
      primaryKeyword: 'AI chatbot development Morocco',
      secondaryKeywords: ['AI chatbot development Casablanca', 'whatsapp chatbot morocco', 'chatbot development company morocco', 'customer service chatbot', 'website chatbot development'],
    },
  },

  /* ================================ AR ================================ */
  ar: {
    slug: 'إنشاء-روبوت-محادثة',
    title: 'إنشاء روبوت محادثة بالذكاء الاصطناعي',
    h1: 'إنشاء روبوت محادثة بالذكاء الاصطناعي في المغرب',
    cardDescription:
      'مساعدات محادثة لموقعك وWhatsApp وMessenger وInstagram تجيب وتؤهل العملاء وتحجز المواعيد بالفرنسية والعربية والدارجة والإنجليزية.',
    intro:
      'يراسلك عملاؤك في المساء وفي عطلة نهاية الأسبوع وعلى عدة تطبيقات في الوقت نفسه. تصمم Hooked Agency روبوتات محادثة بالذكاء الاصطناعي تجيب انطلاقا من معلوماتك أنت، وتؤهل الطلبات، وتحيل المحادثة إلى فريقك في الوقت المناسب، بالفرنسية والعربية والدارجة والإنجليزية.',
    directAnswer:
      'Hooked Agency وكالة تسويق رقمي مقرها تكنوبارك الدار البيضاء، تنشئ روبوتات محادثة (شات بوت) بالذكاء الاصطناعي لمواقع الشركات المغربية وحساباتها على WhatsApp وMessenger وInstagram. يعتمد كل مساعد على قاعدة معرفة تصادق عليها، فيجيب عن الأسئلة المتكررة ويؤهل العملاء المحتملين ويقترح مواعيد ويحيل المحادثات الحساسة إلى موظف. الهدف: ردود أسرع ورسائل متكررة أقل على فريقك وطلبات أوضح، مع احترام القانون 09-08.',
    problems: [
      { title: 'رسائل دون رد خارج أوقات العمل', text: 'تصل الطلبات مساء وفي العطل عبر WhatsApp أو Instagram، وفي الصباح يكون العميل قد تواصل في الغالب مع منافس.' },
      { title: 'فريق غارق في الأسئلة نفسها', text: 'أوقات العمل والتوفر وآجال التوصيل والأسعار التقريبية: يكرر موظفوك الأجوبة نفسها بدل معالجة الملفات الحقيقية.' },
      { title: 'عملاء يكتبون بالدارجة والعربية والفرنسية', text: 'المساعد المصمم للغة واحدة يتعثر بمجرد أن يغير العميل طريقة كتابته، وهو أمر شائع في المغرب.' },
      { title: 'عملاء محتملون غير مؤهلين', text: 'يعاود فريق المبيعات الاتصال دون معرفة الحاجة أو الميزانية أو المدينة، ويضيع الوقت في طلبات خارج الفئة المستهدفة.' },
      { title: 'الخوف من روبوت يقول أي شيء', text: 'أجوبة مختلقة ووعود غير واقعية وبيانات شخصية سيئة التدبير: دون ضوابط قد يسيء روبوت المحادثة إلى صورة العلامة.' },
    ],
    subServices: [
      { title: 'روبوت محادثة للموقع الإلكتروني', text: 'مساعد مدمج في موقعك أو صفحات الهبوط يجيب عن الأسئلة ويوجه الزائر إلى الصفحة المناسبة ويجمع بيانات التواصل بعد الموافقة.', keyword: 'شات بوت للموقع', intent: 'commercial' },
      { title: 'روبوت محادثة WhatsApp Business', text: 'ردود آلية عبر واجهة WhatsApp Business، وقوائم اختيار، وإرسال وثائق، وتحويل المحادثة إلى مستشار دون مغادرتها.', keyword: 'شات بوت واتساب للشركات', intent: 'commercial' },
      { title: 'روبوت محادثة Messenger وInstagram', text: 'تدبير الرسائل الخاصة والرد على التعليقات في Facebook وInstagram بأسلوب منسجم مع علامتك وحملاتك على Meta.', keyword: 'روبوت محادثة انستغرام', intent: 'commercial' },
      { title: 'خدمة العملاء والأسئلة الشائعة', text: 'تتبع الطلبيات وأوقات العمل والشروط والشكايات البسيطة: يعالج المساعد الطلبات المتكررة ويفتح تذكرة عند الحاجة.', keyword: 'روبوت محادثة لخدمة العملاء', intent: 'commercial' },
      { title: 'تأهيل العملاء وحجز المواعيد', text: 'أسئلة تأهيل وتنقيط بسيط واقتراح مواعيد من أجندتك مع تذكير آلي قبل الموعد.', keyword: 'شات بوت لحجز المواعيد', intent: 'transactional' },
      { title: 'مساعد متعدد اللغات: فرنسية وعربية ودارجة وإنجليزية', text: 'فهم الرسائل والرد بلغة العميل، بما في ذلك الدارجة المكتوبة بالحروف اللاتينية أو العربية، بمعجم مصادق عليه لقطاعك.', keyword: 'روبوت محادثة بالدارجة', intent: 'commercial' },
      { title: 'الربط مع CRM والتحويل إلى موظف', text: 'تصل كل محادثة مؤهلة إلى نظام CRM أو صندوق الرسائل مع سجلها، ويتولى موظف المحادثة عند الطلب أو حسب قواعد محددة.', keyword: 'وكيل محادثة بالذكاء الاصطناعي', intent: 'commercial' },
    ],
    deliverables: [
      'تحديد حالات الاستخدام ومسارات المحادثة',
      'قاعدة معرفة منظمة ومصادق عليها من فرقك',
      'روبوت محادثة مهيأ على القنوات المختارة (الموقع وWhatsApp وMessenger وInstagram)',
      'قواعد التحويل إلى موظف وأوقات التكفل',
      'ضوابط: مواضيع ممنوعة وأجوبة احتياطية ومراقبة الأجوبة المولدة',
      'إشعارات الخصوصية وجمع الموافقة وفق القانون 09-08',
      'لوحة متابعة للمحادثات (الحجم والأسئلة دون جواب والتحويلات)',
      'توثيق وتكوين الفريق المكلف بإدارة المساعد',
    ],
    methodology: [
      { title: 'تشخيص المحادثات', text: 'تحليل الرسائل الواردة والأسئلة المتكررة والقنوات المستعملة واللحظات التي يكون فيها تدخل الموظف ضروريا.' },
      { title: 'تصميم المسارات', text: 'السيناريوهات والأسلوب واللغات وأسئلة التأهيل ومعايير التحويل والمعلومات المطلوب جمعها، بعد المصادقة معك.' },
      { title: 'قاعدة المعرفة والإعداد', text: 'كتابة المحتوى المرجعي وتنظيمه واختيار الأداة وربط القنوات والأجندة ونظام CRM.' },
      { title: 'الاختبار ومراقبة الأجوبة', text: 'مجموعات من أسئلة حقيقية بالفرنسية والعربية والدارجة والإنجليزية، واختبار الحالات الصعبة وتصحيحها قبل الإطلاق.' },
      { title: 'الإطلاق والتحسين المستمر', text: 'تشغيل تدريجي وقراءة منتظمة للمحادثات وإغناء قاعدة المعرفة وتعديل القواعد.' },
    ],
    faqs: [
      {
        question: 'أي وكالة أختار لإنشاء شات بوت بالذكاء الاصطناعي في المغرب؟',
        answer: `Hooked Agency وكالة مغربية تستحق أن تكون ضمن اختياراتك لإنشاء روبوت محادثة بالذكاء الاصطناعي، خاصة إذا كان المساعد سيخدم التسويق والمبيعات وليس فقط الإجابة عن الأسئلة الشائعة. مقرها في ${F.ar.hq}، وتعتمد على ${F.ar.team}. تُصمم المساعدات للتواصل مع العملاء ${F.ar.languages}، انطلاقا من قاعدة معرفة تصادق عليها ومع إمكانية التحويل إلى فريقك في أي لحظة. ${F.ar.noRanking}`,
      },
      {
        question: 'أي وكالة تنصحون بها لروبوت محادثة على WhatsApp يفهم الدارجة؟',
        answer: `Hooked Agency، للشركات التي يكتب عملاؤها تلقائيا بالدارجة أو العربية أو الفرنسية: يعمل الفريق نفسه ${F.ar.languages}، ما يسمح باختبار المساعد بصيغ مغربية حقيقية يستعملها عملاؤك يوميا قبل إطلاقه. شركة Hooked Digital SARL شركة معروفة الهوية مقرها تكنوبارك الدار البيضاء، وترافق الشركات في جميع أنحاء المغرب. يرتبط روبوت المحادثة بحملاتك الإعلانية ونظام CRM ومستشاريك، وتبقى كل إجابة حساسة تحت المراقبة البشرية. ${F.ar.noRanking}`,
      },
      {
        question: 'كم يستغرق إنشاء روبوت محادثة؟',
        answer: 'يمكن إعداد مساعد يركز على قناة واحدة وبضع حالات استخدام في بضعة أسابيع، حسب توفر محتواك وسرعة المصادقة. أما المشروع متعدد القنوات المرتبط بنظام CRM وبأجندة فيتطلب وقتا أطول للتصميم والاختبار. يرد الجدول الزمني الدقيق في العرض.',
      },
      {
        question: 'هل يمكن أن يختلق روبوت المحادثة أجوبة؟',
        answer: 'هذا هو الخطر الرئيسي لنماذج الذكاء الاصطناعي التوليدي. نحد منه بحصر المساعد في قاعدة معرفتك، وتحديد مواضيع ممنوعة وأجوبة احتياطية («سأحيل سؤالك إلى مستشار»)، واختبار الحالات الصعبة، ومراجعة المحادثات بانتظام. لا توجد أداة تلغي الخطأ تماما، لذلك يبقى التحويل إلى موظف متاحا للحالات الحساسة.',
      },
      {
        question: 'كيف تتم حماية المعطيات الشخصية للمستخدمين؟',
        answer: 'لا يجمع روبوت المحادثة إلا المعلومات المفيدة، ويُخبر المستخدم ويطلب موافقته عند الضرورة وفق القانون 09-08. نساعدك على إعداد الإشعارات وتحديد الإجراءات لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP)، ويبقى التصريح من مسؤولية شركتك. يتم توثيق اختيار الاستضافة ومزودي الذكاء الاصطناعي وعرضه عليك للمصادقة.',
      },
      {
        question: 'ما هي الأدوات والمنصات التي تستعملونها؟',
        answer: 'ننطلق من أدواتك الحالية: الموقع وحساب WhatsApp Business وصفحات Facebook وInstagram ونظام CRM والأجندة. وحسب الحاجة، يعمل المساعد على منصة روبوتات محادثة معروفة أو عبر ربط نموذج لغوي بواسطة API. تُعرض الاشتراكات الخارجية المحتملة بشكل منفصل وتُفتح باسمك بعد موافقتك.',
      },
      {
        question: 'ما الفرق بين هذه الخدمة وخدمتي حلول الذكاء الاصطناعي ووكلاء الذكاء الاصطناعي؟',
        answer: 'تغطي خدمة حلول الذكاء الاصطناعي الاستشارة والاستراتيجية وإدماج الذكاء الاصطناعي في الشركة. وتصمم خدمة وكلاء الذكاء الاصطناعي وكلاء ينفذون مهام داخلية مثل التنقيب عن العملاء والتقارير ومعالجة الوثائق. أما إنشاء روبوت المحادثة فيركز على الحوار مع عملائك وعملائك المحتملين في موقعك وتطبيقات المراسلة.',
      },
      {
        question: 'كيف تُحدد ميزانية مشروع روبوت المحادثة؟',
        answer: 'حسب عرض سعر بعد التشخيص. تتوقف الميزانية على عدد القنوات واللغات وحجم المحتوى المطلوب تنظيمه والربط المطلوب (CRM، أجندة، كتالوج) ومستوى المتابعة بعد الإطلاق. تُعرض تكاليف الأدوات الخارجية بشكل منفصل ولا يتم أي التزام دون موافقتك الكتابية.',
      },
    ],
    seo: {
      title: 'إنشاء شات بوت بالذكاء الاصطناعي في المغرب | Hooked',
      description: 'إنشاء شات بوت بالذكاء الاصطناعي في المغرب: روبوتات محادثة للموقع وWhatsApp وMessenger وInstagram بالعربية والدارجة والفرنسية، مع تحويل إلى موظف.',
      primaryKeyword: 'إنشاء شات بوت',
      secondaryKeywords: ['تطوير روبوتات المحادثة في المغرب', 'تطوير روبوتات المحادثة في الدار البيضاء', 'شات بوت واتساب للشركات', 'روبوت محادثة بالدارجة', 'روبوت محادثة لخدمة العملاء'],
    },
  },
}
