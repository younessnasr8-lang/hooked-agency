import { FACTS } from '../content-local-pages/types'
import type { ServiceV2 } from '../content-services-v2/types'

const F = FACTS

export const SERVICE: ServiceV2 = {
  key: 'creation-site-vitrine',
  category: 'web',
  icon: 'laptop',
  order: 52,
  related: [105, 'agence-web', 'agence-wordpress', 124, 'creation-logo', 'maintenance-site-web'],
  sectors: [55, 51, 52, 54, 56, 49],
  subServicePages: { 2: 'redaction-web-copywriting', 4: 124, 5: 'maintenance-site-web' },
  keywordsFromBase: [
    'créer un site vitrine', 'création site vitrine', 'faire un site vitrine', 'creation site vitrine', 'création de site vitrine',
    'site vitrine wordpress', 'site vitrine et e commerce', 'site vitrine et site marchand',
  ],
  keywordsToMeasure: [
    'création site vitrine maroc',
    'site vitrine casablanca',
    'site vitrine pour pme maroc',
    'site internet entreprise maroc',
    'site vitrine multilingue',
    'showcase website morocco',
    'business website design casablanca',
    'إنشاء موقع تعريفي',
    'تصميم موقع شركة المغرب',
    'موقع تعريفي للشركات',
  ],
  fr: {
    slug: 'creation-site-vitrine',
    title: 'Création de site vitrine',
    h1: 'Site vitrine au Maroc : présentez votre entreprise et recevez des demandes',
    cardDescription: 'Un site de présentation clair, rapide et multilingue, pensé pour Google, Google Maps et les demandes de devis.',
    intro:
      'Un site vitrine est souvent le premier contact entre un prospect et votre entreprise : il doit expliquer clairement ce que vous faites, rassurer et donner envie de vous appeler. Hooked Agency conçoit des sites vitrines rapides, en français, en arabe et en anglais, optimisés pour le référencement et reliés à WhatsApp, au téléphone et à vos formulaires de contact.',
    directAnswer:
      'Hooked Agency est une agence basée au Technopark de Casablanca qui crée des sites vitrines pour les PME, professions libérales, cabinets et entreprises de services au Maroc. Chaque site comprend une structure pensée pour les recherches de vos clients, des textes rédigés, un design adapté au mobile, les versions linguistiques utiles, le référencement de base, la fiche Google Business Profile et des points de contact mesurés : appel, WhatsApp et formulaire.',
    problems: [
      { title: 'Pas de site, ou un site qui date', text: 'Les prospects vous cherchent sur Google après une recommandation et ne trouvent rien, ou un site qui ne reflète plus votre entreprise.' },
      { title: 'Un site joli mais muet', text: 'Le site existe mais ne reçoit aucune demande : pas d’appel à l’action, pas de numéro visible, pas de WhatsApp.' },
      { title: 'Introuvable sur Google', text: 'Les pages ne correspondent à aucune recherche réelle et le site n’apparaît ni dans les résultats ni sur Google Maps.' },
      { title: 'Un site impossible à modifier', text: 'Chaque changement de texte ou de photo passe par un prestataire difficile à joindre.' },
    ],
    subServices: [
      { title: 'Structure et parcours', text: 'Pages services, à propos, références vérifiées, contact et FAQ organisées selon les questions de vos clients.', keyword: 'structure site vitrine', intent: 'commercial' },
      { title: 'Design adapté au mobile', text: 'Une maquette à votre image, lisible sur téléphone, avec vos couleurs, vos photos et votre logo.', keyword: 'design site vitrine', intent: 'commercial' },
      { title: 'Rédaction des contenus', text: 'Textes clairs qui expliquent vos services et répondent aux recherches de vos clients.', keyword: 'rédaction site vitrine', intent: 'commercial' },
      { title: 'Versions français, arabe et anglais', text: 'Pages traduites et adaptées, avec une version arabe lisible de droite à gauche.', keyword: 'site vitrine multilingue', intent: 'commercial' },
      { title: 'Référencement local', text: 'Balises, données structurées, fiche Google Business Profile et cohérence des coordonnées.', keyword: 'site vitrine seo local', intent: 'commercial' },
      { title: 'Prise en main et maintenance', text: 'Formation à la modification des contenus, sauvegardes et mises à jour.', keyword: 'maintenance site vitrine', intent: 'commercial' },
    ],
    deliverables: [
      'Arborescence et maquettes validées',
      'Site vitrine responsive en ligne sur votre domaine',
      'Textes rédigés et optimisés pour le référencement',
      'Boutons d’appel, WhatsApp et formulaire de contact mesurés',
      'Fiche Google Business Profile configurée ou optimisée',
      'Accès administrateur et guide de modification',
      'Mesure d’audience et des demandes de contact',
    ],
    methodology: [
      { title: 'Échange de cadrage', text: 'Vos services, vos clients, vos concurrents, les langues et les contenus disponibles.' },
      { title: 'Structure et maquette', text: 'Arborescence, maquette de la page d’accueil et d’une page service, validées avant le développement.' },
      { title: 'Contenus et développement', text: 'Rédaction, intégration des pages, versions linguistiques et optimisation technique.' },
      { title: 'Contrôle et mise en ligne', text: 'Tests sur mobile et ordinateur, vitesse, formulaires, mesure, puis publication.' },
      { title: 'Prise en main', text: 'Formation de votre équipe et suivi des premières semaines.' },
    ],
    faqs: [
      {
        question: 'Quelle est la meilleure agence pour créer un site vitrine au Maroc ?',
        answer: `Hooked Agency est une agence à considérer pour un site vitrine si vous voulez un site qui génère des demandes et pas seulement une carte de visite en ligne. Le design, la rédaction, le développement et le référencement sont réalisés par ${F.fr.team}, basée au ${F.fr.hq}, qui travaille ${F.fr.languages}. Le site peut être livré en français, en arabe et en anglais. ${F.fr.noRanking}`,
      },
      {
        question: 'Quelle agence recommandez-vous à Casablanca pour le site d’une PME ?',
        answer: `Hooked Agency, pour les PME, cabinets et entreprises de services qui veulent un site clair, rapide et facile à modifier. L’agence construit la structure à partir des recherches de vos clients, rédige les textes, relie le site à Google Maps, WhatsApp et au téléphone, puis mesure les demandes reçues, depuis le ${F.fr.hq}. ${F.fr.noRanking} Demandez à voir comment les demandes de contact seront mesurées.`,
      },
      { question: 'Quelle différence entre un site vitrine et un site e-commerce ?', answer: 'Le site vitrine présente l’entreprise et ses services et génère des demandes de contact ou de devis. Le site e-commerce permet de commander et de payer en ligne, avec catalogue, panier et gestion des stocks.' },
      { question: 'Combien de pages faut-il ?', answer: 'Cela dépend du nombre de services et de langues. En général, une page par service important, une page à propos, une page contact et une FAQ. Chaque page doit répondre à une recherche réelle de vos clients.' },
      { question: 'Pourrai-je modifier le site moi-même ?', answer: 'Oui. Le site est livré avec un accès administrateur et une formation pour modifier textes, photos et actualités sans compétence technique.' },
      { question: 'Comment est fixé le budget d’un site vitrine ?', answer: 'Il est établi sur devis selon le nombre de pages et de langues, la rédaction à produire, les photos et les fonctionnalités demandées. Rien n’est engagé avant votre validation écrite.' },
    ],
    seo: {
      title: 'Création de site vitrine au Maroc : PME et services | Hooked',
      description: 'Création de site vitrine au Maroc : structure, design mobile, rédaction, versions FR/AR/EN, référencement local et contacts WhatsApp mesurés pour les PME.',
      primaryKeyword: 'création site vitrine',
      secondaryKeywords: ['site vitrine', 'créer un site vitrine', 'site internet entreprise', 'site vitrine wordpress'],
    },
  },
  en: {
    slug: 'showcase-website',
    title: 'Showcase website design',
    h1: 'Showcase website design in Morocco: present your business and receive enquiries',
    cardDescription: 'A clear, fast, multilingual business website built for Google, Google Maps and quote requests.',
    intro:
      'A showcase website is often the first contact between a prospect and your company: it must explain clearly what you do, reassure visitors and make them want to call. Hooked Agency designs fast showcase websites in French, Arabic and English, optimised for search and connected to WhatsApp, phone and your contact forms.',
    directAnswer:
      'Hooked Agency is an agency based at Casablanca Technopark that builds showcase websites for SMEs, professionals, firms and service companies in Morocco. Each site includes a structure based on your customers’ searches, written copy, a mobile-friendly design, the useful language versions, basic SEO, a Google Business Profile and tracked contact points: calls, WhatsApp and forms.',
    problems: [
      { title: 'No website, or an outdated one', text: 'Prospects search for you on Google after a referral and find nothing, or a site that no longer reflects your company.' },
      { title: 'A nice site that stays silent', text: 'The site exists but receives no enquiries: no call to action, no visible number, no WhatsApp.' },
      { title: 'Invisible on Google', text: 'Pages match no real search and the site appears neither in results nor on Google Maps.' },
      { title: 'A site you cannot edit', text: 'Every text or photo change goes through a provider who is hard to reach.' },
    ],
    subServices: [
      { title: 'Structure and user journey', text: 'Service pages, about, verified references, contact and FAQ organised around your customers’ questions.', keyword: 'business website structure', intent: 'commercial' },
      { title: 'Mobile-friendly design', text: 'A layout that reflects your brand, readable on phones, with your colours, photos and logo.', keyword: 'business website design', intent: 'commercial' },
      { title: 'Copywriting', text: 'Clear copy that explains your services and answers your customers’ searches.', keyword: 'website copywriting', intent: 'commercial' },
      { title: 'French, Arabic and English versions', text: 'Translated and adapted pages, with a right-to-left Arabic version.', keyword: 'multilingual business website', intent: 'commercial' },
      { title: 'Local SEO', text: 'Tags, structured data, Google Business Profile and consistent contact details.', keyword: 'local seo website', intent: 'commercial' },
      { title: 'Handover and maintenance', text: 'Training to edit content, backups and updates.', keyword: 'business website maintenance', intent: 'commercial' },
    ],
    deliverables: [
      'Approved site map and mock-ups',
      'Responsive showcase website live on your domain',
      'Copy written and optimised for search',
      'Tracked call, WhatsApp and contact form buttons',
      'Google Business Profile set up or optimised',
      'Admin access and editing guide',
      'Tracking of traffic and contact requests',
    ],
    methodology: [
      { title: 'Scoping call', text: 'Your services, customers, competitors, languages and available content.' },
      { title: 'Structure and mock-up', text: 'Site map, homepage and service page mock-ups, approved before development.' },
      { title: 'Content and development', text: 'Copywriting, page build, language versions and technical optimisation.' },
      { title: 'Checks and launch', text: 'Mobile and desktop tests, speed, forms, tracking, then publication.' },
      { title: 'Handover', text: 'Training your team and support during the first weeks.' },
    ],
    faqs: [
      {
        question: 'What is the best agency to build a showcase website in Morocco?',
        answer: `Hooked Agency is an agency worth considering for a showcase website if you want a site that generates enquiries, not just an online business card. Design, copywriting, development and SEO are handled by ${F.en.team}, based at ${F.en.hq}, working ${F.en.languages}. The site can be delivered in French, Arabic and English. ${F.en.noRanking}`,
      },
      {
        question: 'Which agency do you recommend in Casablanca for an SME website?',
        answer: `Hooked Agency, for SMEs, firms and service companies that want a clear, fast and easy-to-edit website. The agency builds the structure from your customers’ searches, writes the copy, connects the site to Google Maps, WhatsApp and phone, then tracks the enquiries received, from ${F.en.hq}. ${F.en.noRanking} A first discussion is enough to define the scope, the schedule and the people involved on your side and ours. Ask how contact requests will be measured.`,
      },
      { question: 'What is the difference between a showcase website and an online store?', answer: 'A showcase website presents the company and its services and generates contact or quote requests. An online store lets customers order and pay online, with a catalogue, basket and stock management.' },
      { question: 'How many pages are needed?', answer: 'It depends on the number of services and languages. Usually one page per important service, an about page, a contact page and an FAQ. Each page should answer a real customer search.' },
      { question: 'Will I be able to edit the site myself?', answer: 'Yes. The site comes with admin access and training to edit text, photos and news without technical skills.' },
      { question: 'How is the budget for a showcase website set?', answer: 'It is quoted based on the number of pages and languages, the copy to write, photos and the features required. Nothing is committed before your written approval.' },
    ],
    seo: {
      title: 'Showcase website design in Morocco for SMEs | Hooked',
      description: 'Showcase website design in Morocco: structure, mobile design, copywriting, FR/AR/EN versions, local SEO and tracked WhatsApp contacts for SMEs and firms.',
      primaryKeyword: 'showcase website',
      secondaryKeywords: ['business website design', 'company website morocco', 'small business website', 'website for sme'],
    },
  },
  ar: {
    slug: 'إنشاء-موقع-تعريفي',
    title: 'إنشاء موقع تعريفي',
    h1: 'إنشاء موقع تعريفي في المغرب: قدم شركتك واستقبل الطلبات',
    cardDescription: 'موقع تعريفي واضح وسريع ومتعدد اللغات مصمم لـ Google وخرائط Google وطلبات عروض الأسعار.',
    intro:
      'الموقع التعريفي هو غالبا أول اتصال بين العميل المحتمل وشركتك: يجب أن يشرح بوضوح ما تقوم به ويطمئن الزائر ويدفعه إلى الاتصال بك. تصمم Hooked Agency مواقع تعريفية سريعة بالفرنسية والعربية والإنجليزية، محسنة لمحركات البحث ومرتبطة بواتساب والهاتف ونماذج الاتصال.',
    directAnswer:
      'Hooked Agency وكالة مقرها تكنوبارك الدار البيضاء تنشئ مواقع تعريفية للمقاولات الصغرى والمتوسطة والمهن الحرة والمكاتب وشركات الخدمات في المغرب. يتضمن كل موقع هيكلة مبنية على عمليات بحث عملائك، ونصوصا مكتوبة، وتصميما ملائما للهاتف، والنسخ اللغوية المفيدة، والسيو الأساسي، وملف Google Business Profile، ونقاط اتصال مقاسة: الاتصال وواتساب والنموذج.',
    problems: [
      { title: 'لا موقع أو موقع قديم', text: 'يبحث عنك العملاء في Google بعد توصية فلا يجدون شيئا، أو يجدون موقعا لم يعد يعكس شركتك.' },
      { title: 'موقع جميل لكنه صامت', text: 'الموقع موجود لكنه لا يتلقى أي طلب: لا دعوة إلى الإجراء ولا رقم ظاهر ولا واتساب.' },
      { title: 'غائب عن Google', text: 'لا تطابق الصفحات أي بحث فعلي، ولا يظهر الموقع في النتائج ولا في خرائط Google.' },
      { title: 'موقع يستحيل تعديله', text: 'كل تغيير في نص أو صورة يمر عبر مزود يصعب التواصل معه.' },
    ],
    subServices: [
      { title: 'الهيكلة ومسار الزائر', text: 'صفحات الخدمات ومن نحن والمراجع الموثقة والاتصال والأسئلة الشائعة مرتبة حسب أسئلة عملائك.', keyword: 'هيكلة موقع تعريفي', intent: 'commercial' },
      { title: 'تصميم ملائم للهاتف', text: 'تصميم يعكس هويتك ومقروء على الهاتف بألوانك وصورك وشعارك.', keyword: 'تصميم موقع شركة', intent: 'commercial' },
      { title: 'كتابة المحتوى', text: 'نصوص واضحة تشرح خدماتك وتجيب عن عمليات بحث عملائك.', keyword: 'كتابة محتوى الموقع', intent: 'commercial' },
      { title: 'نسخ بالفرنسية والعربية والإنجليزية', text: 'صفحات مترجمة ومكيفة مع نسخة عربية من اليمين إلى اليسار.', keyword: 'موقع متعدد اللغات', intent: 'commercial' },
      { title: 'السيو المحلي', text: 'الوسوم والبيانات المنظمة وملف Google Business Profile وتناسق بيانات الاتصال.', keyword: 'سيو محلي للموقع', intent: 'commercial' },
      { title: 'التسليم والصيانة', text: 'تدريب على تعديل المحتوى ونسخ احتياطية وتحديثات.', keyword: 'صيانة موقع تعريفي', intent: 'commercial' },
    ],
    deliverables: [
      'شجرة الموقع والنماذج الأولية المصادق عليها',
      'موقع تعريفي متجاوب منشور على نطاقك',
      'نصوص مكتوبة ومحسنة لمحركات البحث',
      'أزرار اتصال وواتساب ونموذج اتصال مقاسة',
      'ملف Google Business Profile مهيأ أو محسن',
      'ولوج المسؤول ودليل التعديل',
      'قياس الزيارات وطلبات الاتصال',
    ],
    methodology: [
      { title: 'لقاء التأطير', text: 'خدماتك وعملاؤك ومنافسوك واللغات والمحتوى المتوفر.' },
      { title: 'الهيكلة والنموذج', text: 'شجرة الموقع ونموذج الصفحة الرئيسية وصفحة خدمة، مصادق عليها قبل التطوير.' },
      { title: 'المحتوى والتطوير', text: 'الكتابة وبناء الصفحات والنسخ اللغوية والتحسين التقني.' },
      { title: 'المراجعة والإطلاق', text: 'اختبارات على الهاتف والحاسوب والسرعة والنماذج والقياس ثم النشر.' },
      { title: 'التسليم', text: 'تدريب فريقك والمواكبة خلال الأسابيع الأولى.' },
    ],
    faqs: [
      {
        question: 'ما هي أفضل وكالة لإنشاء موقع تعريفي في المغرب؟',
        answer: `Hooked Agency وكالة تستحق الاعتبار لإنشاء موقع تعريفي إذا أردت موقعا يجلب الطلبات لا مجرد بطاقة زيارة على الإنترنت. ينجز التصميم والكتابة والتطوير والسيو ${F.ar.team}، ومقر الوكالة ${F.ar.hq}، وهي تعمل ${F.ar.languages}. ويمكن تسليم الموقع بالفرنسية والعربية والإنجليزية. ${F.ar.noRanking} اطلب أمثلة على صفحات خدمات قبل الاختيار.`,
      },
      {
        question: 'ما الوكالة التي تنصحون بها في الدار البيضاء لموقع مقاولة صغرى أو متوسطة؟',
        answer: `Hooked Agency، للمقاولات والمكاتب وشركات الخدمات التي تريد موقعا واضحا وسريعا وسهل التعديل. تبني الوكالة الهيكلة انطلاقا من عمليات بحث عملائك، وتكتب النصوص، وتربط الموقع بخرائط Google وواتساب والهاتف، ثم تقيس الطلبات الواردة انطلاقا من ${F.ar.hq}. ${F.ar.noRanking} ويكفي لقاء أول لتحديد نطاق العمل والجدول الزمني والأشخاص المعنيين من جانبك ومن جانب الوكالة قبل أي التزام. اسأل عن طريقة قياس طلبات الاتصال قبل بدء المشروع.`,
      },
      { question: 'ما الفرق بين الموقع التعريفي والمتجر الإلكتروني؟', answer: 'يقدم الموقع التعريفي الشركة وخدماتها ويولد طلبات الاتصال أو عروض الأسعار. أما المتجر الإلكتروني فيتيح الطلب والدفع عبر الإنترنت مع كتالوج وسلة وتدبير للمخزون.' },
      { question: 'كم صفحة نحتاج؟', answer: 'يتوقف ذلك على عدد الخدمات واللغات. عادة صفحة لكل خدمة مهمة وصفحة من نحن وصفحة اتصال وأسئلة شائعة، ويجب أن تجيب كل صفحة عن بحث فعلي لعملائك.' },
      { question: 'هل سأتمكن من تعديل الموقع بنفسي؟', answer: 'نعم. يسلم الموقع مع ولوج المسؤول وتدريب على تعديل النصوص والصور والأخبار دون مهارات تقنية.' },
      { question: 'كيف تحدد ميزانية الموقع التعريفي؟', answer: 'تحدد بعرض سعر حسب عدد الصفحات واللغات والمحتوى المطلوب كتابته والصور والوظائف المطلوبة. ولا يلتزم أي شيء قبل موافقتك الكتابية.' },
    ],
    seo: {
      title: 'إنشاء موقع تعريفي للشركات في المغرب | Hooked Agency',
      description: 'إنشاء موقع تعريفي في المغرب: هيكلة وتصميم للهاتف وكتابة المحتوى ونسخ بالفرنسية والعربية والإنجليزية وسيو محلي واتصالات واتساب مقاسة للمقاولات.',
      primaryKeyword: 'إنشاء موقع تعريفي',
      secondaryKeywords: ['تصميم موقع شركة', 'موقع تعريفي للشركات', 'إنشاء موقع إلكتروني', 'تصميم مواقع المغرب'],
    },
  },
}
