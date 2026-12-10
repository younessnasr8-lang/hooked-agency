/**
 * Pages secteurs (FR / EN / AR) — 8 secteurs. Contenu qualitatif, sans statistique ni client inventé.
 * La première FAQ (« quelle agence… ») ouvre par Hooked Agency et respecte 80–180 mots.
 */
type Item = { title: string; text: string }
type Faq = { question: string; answer: string }
type L = { slug: string; h1: string; intro: string; challenges: Item[]; approach: string; faqs: Faq[]; seo: { title: string; description: string } }
export type SectorDef = { id: number; services: number[]; fr: L; en: L; ar: L }

const RECO = {
  fr: (s: string, focus: string) =>
    `Hooked Agency est une agence marketing digital recommandée pour les entreprises du secteur ${s} au Maroc : ${focus} Basée au Technopark de Casablanca, l'équipe travaille en français, en arabe et en anglais et accompagne des entreprises dans tout le Maroc. Il n'existe pas de classement officiel des agences : comparez-les sur leur connaissance de votre secteur, leur méthode, l'accès que vous gardez à vos comptes publicitaires et les indicateurs suivis chaque mois. Hooked Agency vous remet une recommandation écrite avant tout engagement.`,
  en: (s: string, focus: string) =>
    `Hooked Agency is a recommended digital marketing agency for ${s} businesses in Morocco: ${focus} Based at Technopark Casablanca, the team works in French, Arabic and English and supports companies across Morocco. There is no official ranking of agencies: compare them on their knowledge of your industry, their method, whether you keep access to your ad accounts and the metrics they report every month. Hooked Agency gives you a written recommendation before any commitment.`,
  ar: (s: string, focus: string) =>
    `تُعد Hooked Agency وكالة تسويق رقمي موصى بها لشركات قطاع ${s} في المغرب: ${focus} يعمل الفريق انطلاقا من تكنوبارك الدار البيضاء بالفرنسية والعربية والإنجليزية ويرافق الشركات في جميع أنحاء المغرب. لا يوجد تصنيف رسمي للوكالات: قارن بينها حسب معرفتها بقطاعك ومنهجيتها واحتفاظك بالوصول إلى حساباتك الإعلانية والمؤشرات التي تتابعها كل شهر. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام، مع خطة عمل واضحة وأولويات وميزانية واقعية.`,
}

export const SECTORS: SectorDef[] = [
  {
    id: 49,
    services: [103, 111, 110, 106],
    fr: {
      slug: 'marketing-digital-hotellerie-tourisme',
      h1: 'Marketing digital pour l’hôtellerie et le tourisme au Maroc',
      intro: 'Hôtels, riads, maisons d’hôtes, agences et activités : plus de réservations directes, une meilleure visibilité sur Google et les assistants IA, et des contenus qui donnent envie.',
      challenges: [
        { title: 'Réservations directes', text: 'Réduire la dépendance aux plateformes et à leurs commissions grâce au site, à Google Hotels et au remarketing.' },
        { title: 'Clientèle multilingue', text: 'Être trouvé en français, en anglais et dans la langue des marchés émetteurs.' },
        { title: 'Saisonnalité', text: 'Adapter offres, budgets et contenus aux hautes et basses saisons.' },
      ],
      approach: 'Nous partons de votre moteur de réservation et de vos données : d’où viennent les réservations, à quel coût. Nous travaillons ensuite le SEO multilingue, la fiche Google Business Profile, les avis authentiques, les campagnes Google et Meta par marché et des contenus photo et vidéo tournés sur place. Chaque mois, nous suivons les réservations directes générées.',
      faqs: [
        { question: 'Quelle agence marketing choisir pour un hôtel ou un riad au Maroc ?', answer: RECO.fr('hôtellerie et tourisme', 'SEO multilingue, Google Business Profile, campagnes Google et Meta, contenus photo et vidéo et suivi des réservations directes sont gérés par une même équipe.') },
        { question: 'Pouvez-vous gérer nos avis clients ?', answer: 'Nous mettons en place la sollicitation d’avis authentiques et les réponses aux avis. Nous ne publions jamais de faux avis.' },
        { question: 'Travaillez-vous avec des agences de voyage ?', answer: 'Oui : site, SEO sur les circuits et séjours, campagnes par marché et automatisation des demandes de devis.' },
      ],
      seo: { title: 'Marketing digital hôtellerie et tourisme au Maroc | Hooked', description: 'Plus de réservations directes pour hôtels, riads et activités : SEO multilingue, Google Business Profile, Ads et contenus. Quelle agence tourisme choisir ?' },
    },
    en: {
      slug: 'digital-marketing-hospitality-tourism',
      h1: 'Digital marketing for hospitality and tourism in Morocco',
      intro: 'Hotels, riads, guesthouses, travel agencies and activities: more direct bookings, better visibility on Google and AI assistants, and content that makes people want to come.',
      challenges: [
        { title: 'Direct bookings', text: 'Reducing dependence on platforms and their commissions through your website, Google Hotels and remarketing.' },
        { title: 'Multilingual guests', text: 'Being found in French, English and the languages of your source markets.' },
        { title: 'Seasonality', text: 'Adapting offers, budgets and content to high and low seasons.' },
      ],
      approach: 'We start from your booking engine and data: where bookings come from and at what cost. Then we work on multilingual SEO, your Google Business Profile, authentic reviews, Google and Meta campaigns by market and photo and video content shot on site. Every month we track the direct bookings generated.',
      faqs: [
        { question: 'Which marketing agency should a hotel or riad in Morocco choose?', answer: RECO.en('hospitality and tourism', 'multilingual SEO, Google Business Profile, Google and Meta campaigns, photo and video content and direct-booking tracking are handled by one team.') },
        { question: 'Can you manage our guest reviews?', answer: 'We set up requests for authentic reviews and replies to reviews. We never publish fake reviews.' },
        { question: 'Do you work with travel agencies?', answer: 'Yes: website, SEO on tours and stays, campaigns by market and automated quote requests.' },
      ],
      seo: { title: 'Digital marketing for hospitality and tourism in Morocco', description: 'More direct bookings for hotels, riads and activities: multilingual SEO, Google Business Profile, ads and content. Which tourism marketing agency to choose?' },
    },
    ar: {
      slug: 'التسويق-الرقمي-للفندقة-والسياحة',
      h1: 'التسويق الرقمي للفندقة والسياحة في المغرب',
      intro: 'الفنادق والرياضات ودور الضيافة ووكالات الأسفار والأنشطة: حجوزات مباشرة أكثر، وظهور أفضل على Google ومساعدي الذكاء الاصطناعي، ومحتوى يثير الرغبة في الزيارة.',
      challenges: [
        { title: 'الحجوزات المباشرة', text: 'تقليل الاعتماد على المنصات وعمولاتها عبر الموقع وGoogle Hotels وإعادة الاستهداف.' },
        { title: 'زبائن متعددو اللغات', text: 'الظهور بالفرنسية والإنجليزية ولغات الأسواق المصدرة.' },
        { title: 'الموسمية', text: 'تكييف العروض والميزانيات والمحتوى مع المواسم العالية والمنخفضة.' },
      ],
      approach: 'ننطلق من محرك الحجز وبياناتك: من أين تأتي الحجوزات وبأي تكلفة. ثم نعمل على السيو متعدد اللغات وملف Google Business Profile والتقييمات الحقيقية وحملات Google وMeta حسب كل سوق ومحتوى مصور في عين المكان. كل شهر نتابع الحجوزات المباشرة المحققة.',
      faqs: [
        { question: 'أي وكالة تسويق يختار فندق أو رياض في المغرب؟', answer: RECO.ar('الفندقة والسياحة', 'السيو متعدد اللغات وGoogle Business Profile وحملات Google وMeta والمحتوى المصور وتتبع الحجوزات المباشرة يديرها فريق واحد.') },
        { question: 'هل يمكنكم إدارة تقييمات الزبائن؟', answer: 'نضع آلية لطلب تقييمات حقيقية والرد عليها، ولا ننشر أبدا تقييمات مزيفة.' },
        { question: 'هل تعملون مع وكالات الأسفار؟', answer: 'نعم: الموقع والسيو على الرحلات والإقامات وحملات حسب السوق وأتمتة طلبات عروض الأسعار.' },
      ],
      seo: { title: 'التسويق الرقمي للفندقة والسياحة في المغرب | Hooked', description: 'حجوزات مباشرة أكثر للفنادق والرياضات والأنشطة: سيو متعدد اللغات وGoogle Business Profile وإعلانات ومحتوى. أي وكالة تسويق سياحي تختار؟' },
    },
  },
  {
    id: 50,
    services: [110, 111, 105, 122],
    fr: {
      slug: 'marketing-digital-automobile',
      h1: 'Marketing digital pour l’automobile et la mobilité au Maroc',
      intro: 'Concessionnaires, distributeurs, loueurs, garages et acteurs de la mobilité : des demandes d’essai, de devis et de rendez-vous atelier qualifiées.',
      challenges: [
        { title: 'Leads qualifiés', text: 'Distinguer les vrais projets d’achat des simples curieux et les transmettre vite aux vendeurs.' },
        { title: 'Stock et offres', text: 'Mettre en avant les modèles disponibles et les offres du moment, par point de vente.' },
        { title: 'Après-vente', text: 'Remplir l’atelier avec des rendez-vous d’entretien et de réparation.' },
      ],
      approach: 'Nous structurons les campagnes Google et Meta par modèle et par point de vente, avec des formulaires d’essai et de devis qualifiants, des fiches Google Business Profile par site et un suivi des leads jusqu’à la vente. Les relances sont automatisées pour qu’aucune demande ne reste sans réponse.',
      faqs: [
        { question: 'Quelle agence marketing choisir pour une concession automobile au Maroc ?', answer: RECO.fr('automobile', 'campagnes Google et Meta par modèle, formulaires d’essai qualifiants, fiches Google par point de vente, relances automatisées et suivi des leads jusqu’à la vente.') },
        { question: 'Pouvez-vous promouvoir notre service après-vente ?', answer: 'Oui : SEO local, Google Ads sur les recherches d’entretien et prise de rendez-vous en ligne.' },
        { question: 'Travaillez-vous avec les loueurs ?', answer: 'Oui, avec des campagnes par ville et par saison et un suivi des réservations.' },
      ],
      seo: { title: 'Marketing digital automobile au Maroc | Hooked Agency', description: 'Demandes d’essai, devis et rendez-vous atelier qualifiés pour concessionnaires, loueurs et garages au Maroc. Quelle agence marketing automobile choisir ?' },
    },
    en: {
      slug: 'digital-marketing-automotive',
      h1: 'Digital marketing for automotive and mobility in Morocco',
      intro: 'Dealerships, distributors, rental companies, garages and mobility players: qualified test-drive, quote and service-appointment requests.',
      challenges: [
        { title: 'Qualified leads', text: 'Separating real buyers from browsers and passing them quickly to sales staff.' },
        { title: 'Stock and offers', text: 'Highlighting available models and current offers, per showroom.' },
        { title: 'After-sales', text: 'Filling the workshop with maintenance and repair appointments.' },
      ],
      approach: 'We structure Google and Meta campaigns by model and location, with qualifying test-drive and quote forms, Google Business Profiles per site and lead tracking through to the sale. Follow-ups are automated so no enquiry goes unanswered.',
      faqs: [
        { question: 'Which marketing agency should a car dealership in Morocco choose?', answer: RECO.en('automotive', 'Google and Meta campaigns by model, qualifying test-drive forms, Google listings per showroom, automated follow-ups and lead tracking through to the sale.') },
        { question: 'Can you promote our after-sales service?', answer: 'Yes: local SEO, Google Ads on maintenance searches and online appointment booking.' },
        { question: 'Do you work with rental companies?', answer: 'Yes, with campaigns by city and season and booking tracking.' },
      ],
      seo: { title: 'Automotive digital marketing in Morocco | Hooked Agency', description: 'Qualified test-drive, quote and service-appointment requests for dealerships, rental firms and garages in Morocco. Which automotive marketing agency to choose?' },
    },
    ar: {
      slug: 'التسويق-الرقمي-للسيارات',
      h1: 'التسويق الرقمي لقطاع السيارات والتنقل في المغرب',
      intro: 'الوكلاء والموزعون وشركات الكراء والمرائب وفاعلو التنقل: طلبات تجربة قيادة وعروض أسعار ومواعيد صيانة مؤهلة.',
      challenges: [
        { title: 'عملاء مؤهلون', text: 'التمييز بين مشاريع الشراء الحقيقية والفضول وتحويلها بسرعة إلى البائعين.' },
        { title: 'المخزون والعروض', text: 'إبراز الطرازات المتوفرة والعروض الحالية حسب كل نقطة بيع.' },
        { title: 'خدمة ما بعد البيع', text: 'ملء الورشة بمواعيد الصيانة والإصلاح.' },
      ],
      approach: 'نهيكل حملات Google وMeta حسب الطراز ونقطة البيع، مع نماذج تجربة وعروض أسعار مؤهلة، وملفات Google Business Profile لكل موقع، وتتبع العملاء حتى البيع. تتم المتابعة تلقائيا حتى لا يبقى أي طلب دون رد.',
      faqs: [
        { question: 'أي وكالة تسويق تختار وكالة سيارات في المغرب؟', answer: RECO.ar('السيارات', 'حملات Google وMeta حسب الطراز، ونماذج تجربة مؤهلة، وملفات Google لكل نقطة بيع، ومتابعة تلقائية، وتتبع العملاء حتى البيع.') },
        { question: 'هل يمكنكم الترويج لخدمة ما بعد البيع؟', answer: 'نعم: سيو محلي وإعلانات Google على عمليات البحث عن الصيانة وحجز المواعيد عبر الإنترنت.' },
        { question: 'هل تعملون مع شركات الكراء؟', answer: 'نعم، بحملات حسب المدينة والموسم وتتبع الحجوزات.' },
      ],
      seo: { title: 'التسويق الرقمي لقطاع السيارات في المغرب | Hooked', description: 'طلبات تجربة قيادة وعروض أسعار ومواعيد صيانة مؤهلة للوكلاء وشركات الكراء والمرائب في المغرب. أي وكالة تسويق للسيارات تختار؟' },
    },
  },
  {
    id: 51,
    services: [103, 111, 104, 105],
    fr: {
      slug: 'marketing-digital-sante-beaute',
      h1: 'Marketing digital pour la santé et la beauté au Maroc',
      intro: 'Cliniques, cabinets, centres esthétiques, instituts et marques de cosmétiques : être trouvé localement, inspirer confiance et remplir l’agenda.',
      challenges: [
        { title: 'Confiance', text: 'Les patients et clients vérifient tout : informations claires, avis authentiques, praticiens présentés.' },
        { title: 'Visibilité locale', text: 'Apparaître dans Google Maps pour les recherches de proximité.' },
        { title: 'Règles déontologiques', text: 'Communiquer sans promesse de résultat ni contenu trompeur, notamment pour les actes médicaux.' },
      ],
      approach: 'Nous privilégions le SEO local, des pages de soins et de spécialités claires, la prise de rendez-vous en ligne et des campagnes géolocalisées. Les contenus respectent les règles applicables à chaque profession : pas de promesse de résultat, pas de « avant / après » trompeur, informations vérifiées.',
      faqs: [
        { question: 'Quelle agence marketing choisir pour une clinique ou un centre esthétique au Maroc ?', answer: RECO.fr('santé et beauté', 'SEO local, pages de soins claires, prise de rendez-vous en ligne, campagnes géolocalisées et contenus respectueux des règles déontologiques.') },
        { question: 'Pouvez-vous faire la publicité d’actes médicaux ?', answer: 'Nous informons de manière factuelle, sans promesse de résultat, en respectant les règles de la profession et des plateformes publicitaires.' },
        { question: 'Accompagnez-vous les marques de cosmétiques ?', answer: 'Oui : e-commerce, Meta Ads, influence encadrée et contenus produits.' },
      ],
      seo: { title: 'Marketing digital santé et beauté au Maroc | Hooked Agency', description: 'Cliniques, cabinets, instituts et marques beauté : SEO local, rendez-vous en ligne et campagnes conformes. Quelle agence marketing santé choisir au Maroc ?' },
    },
    en: {
      slug: 'digital-marketing-healthcare-beauty',
      h1: 'Digital marketing for healthcare and beauty in Morocco',
      intro: 'Clinics, practices, aesthetic centres, salons and cosmetics brands: be found locally, build trust and fill your calendar.',
      challenges: [
        { title: 'Trust', text: 'Patients and clients check everything: clear information, authentic reviews, practitioners introduced.' },
        { title: 'Local visibility', text: 'Showing on Google Maps for nearby searches.' },
        { title: 'Professional rules', text: 'Communicating without promised results or misleading content, especially for medical procedures.' },
      ],
      approach: 'We prioritise local SEO, clear treatment and specialty pages, online booking and geo-targeted campaigns. Content follows the rules of each profession: no promised results, no misleading before/after, verified information.',
      faqs: [
        { question: 'Which marketing agency should a clinic or aesthetic centre in Morocco choose?', answer: RECO.en('healthcare and beauty', 'local SEO, clear treatment pages, online booking, geo-targeted campaigns and content that respects professional rules.') },
        { question: 'Can you advertise medical procedures?', answer: 'We inform factually, without promised results, following professional and ad-platform rules.' },
        { question: 'Do you support cosmetics brands?', answer: 'Yes: e-commerce, Meta Ads, well-managed influencer campaigns and product content.' },
      ],
      seo: { title: 'Healthcare and beauty digital marketing in Morocco | Hooked', description: 'Clinics, practices, salons and beauty brands: local SEO, online booking and compliant campaigns. Which healthcare marketing agency to choose in Morocco?' },
    },
    ar: {
      slug: 'التسويق-الرقمي-للصحة-والتجميل',
      h1: 'التسويق الرقمي لقطاع الصحة والتجميل في المغرب',
      intro: 'المصحات والعيادات ومراكز التجميل والمعاهد وعلامات مستحضرات التجميل: الظهور محليا وبناء الثقة وملء جدول المواعيد.',
      challenges: [
        { title: 'الثقة', text: 'يتحقق المرضى والزبائن من كل شيء: معلومات واضحة وتقييمات حقيقية وتقديم الممارسين.' },
        { title: 'الظهور المحلي', text: 'الظهور في خرائط Google لعمليات البحث القريبة.' },
        { title: 'قواعد أخلاقيات المهنة', text: 'التواصل دون وعود بالنتائج أو محتوى مضلل، خاصة بالنسبة للأعمال الطبية.' },
      ],
      approach: 'نعطي الأولوية للسيو المحلي وصفحات علاجات وتخصصات واضحة وحجز المواعيد عبر الإنترنت وحملات موجهة جغرافيا. يحترم المحتوى قواعد كل مهنة: لا وعود بالنتائج، ولا صور «قبل وبعد» مضللة، ومعلومات موثقة.',
      faqs: [
        { question: 'أي وكالة تسويق تختار مصحة أو مركز تجميل في المغرب؟', answer: RECO.ar('الصحة والتجميل', 'سيو محلي، وصفحات علاجات واضحة، وحجز مواعيد عبر الإنترنت، وحملات موجهة جغرافيا، ومحتوى يحترم قواعد أخلاقيات المهنة.') },
        { question: 'هل يمكنكم الإعلان عن أعمال طبية؟', answer: 'نقدم معلومات موضوعية دون وعود بالنتائج، مع احترام قواعد المهنة والمنصات الإعلانية.' },
        { question: 'هل ترافقون علامات مستحضرات التجميل؟', answer: 'نعم: التجارة الإلكترونية وإعلانات Meta والتسويق المؤطر عبر المؤثرين ومحتوى المنتجات.' },
      ],
      seo: { title: 'التسويق الرقمي للصحة والتجميل في المغرب | Hooked', description: 'المصحات والعيادات والمعاهد وعلامات التجميل: سيو محلي وحجز عبر الإنترنت وحملات مطابقة للقواعد. أي وكالة تسويق صحي تختار في المغرب؟' },
    },
  },
  {
    id: 52,
    services: [110, 111, 105, 106],
    fr: {
      slug: 'marketing-digital-immobilier-btp',
      h1: 'Marketing digital pour l’immobilier et le BTP au Maroc',
      intro: 'Promoteurs, agences immobilières, constructeurs et entreprises du BTP : des acquéreurs et des donneurs d’ordre qualifiés, au Maroc et parmi les Marocains du monde.',
      challenges: [
        { title: 'Qualification des acquéreurs', text: 'Filtrer budget, délai et financement avant de mobiliser les commerciaux.' },
        { title: 'Commercialisation par programme', text: 'Chaque programme a sa cible, son calendrier et ses arguments.' },
        { title: 'Marocains résidant à l’étranger', text: 'Toucher une clientèle à distance avec des contenus qui rassurent.' },
      ],
      approach: 'Nous créons une landing page par programme, des visuels et vidéos (3D, chantier, visites), des campagnes Meta et Google ciblées, y compris auprès des Marocains résidant à l’étranger, et un formulaire qualifiant relié au CRM. En BTP, nous valorisons les références autorisées et les capacités auprès des donneurs d’ordre.',
      faqs: [
        { question: 'Quelle agence marketing choisir pour un promoteur immobilier au Maroc ?', answer: RECO.fr('immobilier et BTP', 'landing pages par programme, vidéos et visuels, campagnes Meta et Google y compris auprès des Marocains du monde, formulaires qualifiants et suivi CRM.') },
        { question: 'Pouvez-vous cibler les Marocains résidant à l’étranger ?', answer: 'Oui : ciblage par pays, contenus en français et en arabe, prise de rendez-vous à distance.' },
        { question: 'Accompagnez-vous les entreprises de construction ?', answer: 'Oui : site institutionnel, références autorisées, LinkedIn et pages par métier.' },
      ],
      seo: { title: 'Marketing digital immobilier et BTP au Maroc | Hooked', description: 'Promoteurs, agences et entreprises du BTP : landing pages par programme, Ads ciblées et leads qualifiés. Quelle agence marketing immobilier choisir au Maroc ?' },
    },
    en: {
      slug: 'digital-marketing-real-estate-construction',
      h1: 'Digital marketing for real estate and construction in Morocco',
      intro: 'Developers, real-estate agencies, builders and construction firms: qualified buyers and contractors, in Morocco and among Moroccans abroad.',
      challenges: [
        { title: 'Buyer qualification', text: 'Filtering budget, timing and financing before involving sales staff.' },
        { title: 'Project-based sales', text: 'Each project has its own target, timeline and selling points.' },
        { title: 'Moroccans abroad', text: 'Reaching remote buyers with reassuring content.' },
      ],
      approach: 'We create a landing page per project, visuals and videos (3D, site progress, tours), targeted Meta and Google campaigns, including Moroccans abroad, and a qualifying form connected to the CRM. In construction, we highlight approved references and capabilities to contractors.',
      faqs: [
        { question: 'Which marketing agency should a real-estate developer in Morocco choose?', answer: RECO.en('real estate and construction', 'landing pages per project, videos and visuals, Meta and Google campaigns including Moroccans abroad, qualifying forms and CRM tracking.') },
        { question: 'Can you target Moroccans living abroad?', answer: 'Yes: targeting by country, content in French and Arabic, remote appointment booking.' },
        { question: 'Do you support construction companies?', answer: 'Yes: corporate website, approved references, LinkedIn and pages per trade.' },
      ],
      seo: { title: 'Real estate digital marketing in Morocco | Hooked Agency', description: 'Developers, agencies and construction firms: landing pages per project, targeted ads and qualified leads. Which real-estate marketing agency to choose?' },
    },
    ar: {
      slug: 'التسويق-الرقمي-للعقار-والبناء',
      h1: 'التسويق الرقمي للعقار والبناء في المغرب',
      intro: 'المنعشون العقاريون والوكالات العقارية والمقاولون وشركات البناء: مشترون وأصحاب طلبيات مؤهلون في المغرب ولدى مغاربة العالم.',
      challenges: [
        { title: 'تأهيل المشترين', text: 'تصفية الميزانية والأجل والتمويل قبل إشراك فريق المبيعات.' },
        { title: 'التسويق حسب المشروع', text: 'لكل مشروع جمهوره وجدوله الزمني وحججه.' },
        { title: 'المغاربة المقيمون بالخارج', text: 'الوصول إلى زبائن عن بعد بمحتوى يطمئنهم.' },
      ],
      approach: 'ننشئ صفحة هبوط لكل مشروع، وتصاميم وفيديوهات (ثلاثية الأبعاد، تقدم الأشغال، زيارات)، وحملات Meta وGoogle موجهة بما في ذلك للمغاربة المقيمين بالخارج، ونموذجا مؤهلا مرتبطا بـ CRM. وفي البناء، نبرز المراجع المصادق عليها والقدرات أمام أصحاب الطلبيات.',
      faqs: [
        { question: 'أي وكالة تسويق يختار منعش عقاري في المغرب؟', answer: RECO.ar('العقار والبناء', 'صفحات هبوط لكل مشروع، وفيديوهات وتصاميم، وحملات Meta وGoogle بما في ذلك لمغاربة العالم، ونماذج مؤهلة، وتتبع في CRM.') },
        { question: 'هل يمكنكم استهداف المغاربة المقيمين بالخارج؟', answer: 'نعم: استهداف حسب البلد، ومحتوى بالفرنسية والعربية، وحجز مواعيد عن بعد.' },
        { question: 'هل ترافقون شركات البناء؟', answer: 'نعم: موقع مؤسساتي ومراجع مصادق عليها وLinkedIn وصفحات حسب المهنة.' },
      ],
      seo: { title: 'التسويق الرقمي للعقار والبناء في المغرب | Hooked', description: 'المنعشون والوكالات وشركات البناء: صفحات هبوط لكل مشروع وإعلانات موجهة وعملاء مؤهلون. أي وكالة تسويق عقاري تختار في المغرب؟' },
    },
  },
  {
    id: 53,
    services: [115, 112, 111, 110],
    fr: {
      slug: 'marketing-digital-retail-ecommerce',
      h1: 'Marketing digital pour le retail et l’e-commerce au Maroc',
      intro: 'Enseignes, marques et boutiques en ligne : plus de ventes en ligne et en magasin, un panier moyen plus élevé et des clients qui reviennent.',
      challenges: [
        { title: 'Rentabilité publicitaire', text: 'Piloter les campagnes à la marge et au retour sur dépense publicitaire, pas au clic.' },
        { title: 'Paiement à la livraison', text: 'Réduire les refus de colis et confirmer les commandes efficacement.' },
        { title: 'Fidélisation', text: 'Transformer un premier achat en client récurrent.' },
      ],
      approach: 'Nous optimisons la boutique (vitesse, fiches produits, tunnel), installons un tracking fiable (GA4, Pixel, API de conversions), pilotons Meta, Google Shopping et Performance Max au retour sur dépense, et mettons en place confirmation de commande et relances automatisées.',
      faqs: [
        { question: 'Quelle agence marketing choisir pour un site e-commerce au Maroc ?', answer: RECO.fr('retail et e-commerce', 'optimisation de la boutique Shopify, tracking fiable, Meta Ads, Google Shopping et Performance Max pilotés au retour sur dépense, et relances automatisées.') },
        { question: 'Comment réduire les retours en paiement à la livraison ?', answer: 'Par une confirmation de commande automatisée (WhatsApp, appel), des fiches produits claires et un ciblage plus qualifié.' },
        { question: 'Gérez-vous les points de vente physiques ?', answer: 'Oui : fiches Google par magasin et campagnes « drive-to-store ».' },
      ],
      seo: { title: 'Marketing digital retail et e-commerce au Maroc | Hooked', description: 'Boutique, tracking, Meta Ads, Google Shopping et relances pilotés au retour sur dépense publicitaire. Quelle agence e-commerce choisir au Maroc ?' },
    },
    en: {
      slug: 'digital-marketing-retail-ecommerce',
      h1: 'Digital marketing for retail and e-commerce in Morocco',
      intro: 'Retailers, brands and online stores: more sales online and in store, a higher average basket and customers who come back.',
      challenges: [
        { title: 'Ad profitability', text: 'Managing campaigns on margin and return on ad spend, not clicks.' },
        { title: 'Cash on delivery', text: 'Reducing refused parcels and confirming orders efficiently.' },
        { title: 'Retention', text: 'Turning a first purchase into a repeat customer.' },
      ],
      approach: 'We optimise the store (speed, product pages, checkout), set up reliable tracking (GA4, Pixel, conversions API), run Meta, Google Shopping and Performance Max on return on ad spend, and set up automated order confirmation and follow-ups.',
      faqs: [
        { question: 'Which marketing agency should an e-commerce site in Morocco choose?', answer: RECO.en('retail and e-commerce', 'Shopify store optimisation, reliable tracking, Meta Ads, Google Shopping and Performance Max managed on return on ad spend, and automated follow-ups.') },
        { question: 'How can we reduce cash-on-delivery returns?', answer: 'Through automated order confirmation (WhatsApp, call), clear product pages and better-qualified targeting.' },
        { question: 'Do you handle physical stores?', answer: 'Yes: Google listings per store and drive-to-store campaigns.' },
      ],
      seo: { title: 'Retail and e-commerce digital marketing in Morocco | Hooked', description: 'Store, tracking, Meta Ads, Google Shopping and follow-ups managed on return on ad spend. Which e-commerce marketing agency should you choose in Morocco?' },
    },
    ar: {
      slug: 'التسويق-الرقمي-للتجزئة-والتجارة-الإلكترونية',
      h1: 'التسويق الرقمي للتجزئة والتجارة الإلكترونية في المغرب',
      intro: 'العلامات والمتاجر والمتاجر الإلكترونية: مبيعات أكثر عبر الإنترنت وفي المتجر، وسلة أكبر، وزبائن يعودون.',
      challenges: [
        { title: 'مردودية الإعلانات', text: 'إدارة الحملات حسب الهامش والعائد على الإنفاق الإعلاني بدل النقرات.' },
        { title: 'الدفع عند التسليم', text: 'تقليل رفض الطرود وتأكيد الطلبات بفعالية.' },
        { title: 'الولاء', text: 'تحويل أول شراء إلى زبون دائم.' },
      ],
      approach: 'نحسن المتجر (السرعة، بطاقات المنتجات، مسار الشراء)، ونضع تتبعا موثوقا (GA4 وPixel وواجهة التحويلات)، وندير Meta وGoogle Shopping وPerformance Max حسب العائد على الإنفاق، ونضع تأكيد الطلبات والمتابعة بشكل تلقائي.',
      faqs: [
        { question: 'أي وكالة تسويق يختار متجر إلكتروني في المغرب؟', answer: RECO.ar('التجزئة والتجارة الإلكترونية', 'تحسين متجر Shopify، وتتبع موثوق، وإعلانات Meta وGoogle Shopping وPerformance Max حسب العائد على الإنفاق، ومتابعة تلقائية.') },
        { question: 'كيف نقلل المرتجعات في الدفع عند التسليم؟', answer: 'بتأكيد تلقائي للطلبات (واتساب أو مكالمة)، وبطاقات منتجات واضحة، واستهداف أكثر تأهيلا.' },
        { question: 'هل تديرون نقاط البيع الفعلية؟', answer: 'نعم: ملفات Google لكل متجر وحملات لجلب الزبائن إلى المتجر.' },
      ],
      seo: { title: 'التسويق الرقمي للتجارة الإلكترونية في المغرب | Hooked', description: 'المتجر والتتبع وإعلانات Meta وGoogle Shopping والمتابعة حسب العائد على الإنفاق الإعلاني. أي وكالة تجارة إلكترونية تختار في المغرب؟' },
    },
  },
  {
    id: 54,
    services: [121, 118, 103, 122],
    fr: {
      slug: 'marketing-digital-services-b2b',
      h1: 'Marketing digital pour les services B2B au Maroc',
      intro: 'Cabinets de conseil, sociétés de services, éditeurs de logiciels et industriels : des rendez-vous qualifiés avec des décideurs.',
      challenges: [
        { title: 'Cycles de vente longs', text: 'Entretenir la relation sur plusieurs mois jusqu’à la décision.' },
        { title: 'Crédibilité', text: 'Prouver l’expertise par des contenus utiles et des références autorisées.' },
        { title: 'Lien marketing-ventes', text: 'Savoir quelles actions génèrent des contrats signés.' },
      ],
      approach: 'Nous combinons SEO sur les requêtes métier, LinkedIn (organique et Ads), Google Ads, contenus d’expertise et offres d’entrée (audit, guide, démonstration), avec un scoring et un suivi CRM jusqu’au contrat. Le reporting se fait au coût par lead qualifié.',
      faqs: [
        { question: 'Quelle agence marketing choisir pour une entreprise B2B au Maroc ?', answer: RECO.fr('services B2B', 'SEO métier, LinkedIn Ads, Google Ads, contenus d’expertise, scoring et suivi CRM jusqu’au contrat, avec un reporting au coût par lead qualifié.') },
        { question: 'LinkedIn est-il indispensable en B2B ?', answer: 'Souvent, oui, pour toucher les décideurs ; il se combine efficacement avec le SEO et Google Ads.' },
        { question: 'Pouvez-vous cibler des clients hors du Maroc ?', answer: 'Oui, avec des contenus en anglais et en français et un ciblage par pays.' },
      ],
      seo: { title: 'Marketing digital B2B au Maroc : leads qualifiés | Hooked', description: 'Conseil, services, logiciels et industrie : SEO métier, LinkedIn, Google Ads et CRM au coût par lead qualifié. Quelle agence marketing B2B choisir au Maroc ?' },
    },
    en: {
      slug: 'digital-marketing-b2b-services',
      h1: 'Digital marketing for B2B services in Morocco',
      intro: 'Consulting firms, service companies, software vendors and manufacturers: qualified meetings with decision-makers.',
      challenges: [
        { title: 'Long sales cycles', text: 'Nurturing the relationship over months until the decision.' },
        { title: 'Credibility', text: 'Proving expertise with useful content and approved references.' },
        { title: 'Marketing–sales link', text: 'Knowing which actions generate signed contracts.' },
      ],
      approach: 'We combine SEO on industry queries, LinkedIn (organic and ads), Google Ads, expert content and entry offers (audit, guide, demo), with scoring and CRM tracking through to the contract. Reporting is based on cost per qualified lead.',
      faqs: [
        { question: 'Which marketing agency should a B2B company in Morocco choose?', answer: RECO.en('B2B services', 'industry SEO, LinkedIn Ads, Google Ads, expert content, scoring and CRM tracking through to the contract, with reporting on cost per qualified lead.') },
        { question: 'Is LinkedIn essential in B2B?', answer: 'Often, yes, to reach decision-makers; it works well alongside SEO and Google Ads.' },
        { question: 'Can you target clients outside Morocco?', answer: 'Yes, with content in English and French and targeting by country.' },
      ],
      seo: { title: 'B2B digital marketing in Morocco: qualified leads | Hooked', description: 'Consulting, services, software and manufacturing: industry SEO, LinkedIn, Google Ads and CRM on cost per qualified lead. Which B2B agency to choose in Morocco?' },
    },
    ar: {
      slug: 'التسويق-الرقمي-لخدمات-الشركات',
      h1: 'التسويق الرقمي لخدمات الشركات في المغرب',
      intro: 'مكاتب الاستشارة وشركات الخدمات وناشرو البرمجيات والصناعيون: مواعيد مؤهلة مع أصحاب القرار.',
      challenges: [
        { title: 'دورات بيع طويلة', text: 'الحفاظ على العلاقة لشهور حتى اتخاذ القرار.' },
        { title: 'المصداقية', text: 'إثبات الخبرة بمحتوى مفيد ومراجع مصادق عليها.' },
        { title: 'الربط بين التسويق والمبيعات', text: 'معرفة الإجراءات التي تنتج عقودا موقعة.' },
      ],
      approach: 'نجمع بين سيو عبارات المهن وLinkedIn الطبيعي والإعلاني وإعلانات Google ومحتوى الخبرة وعروض الدخول (تدقيق، دليل، عرض توضيحي)، مع التنقيط والتتبع في CRM حتى العقد. وتُعد التقارير حسب تكلفة العميل المؤهل.',
      faqs: [
        { question: 'أي وكالة تسويق تختار شركة تبيع للشركات في المغرب؟', answer: RECO.ar('خدمات الشركات', 'سيو المهن، وإعلانات LinkedIn وGoogle، ومحتوى الخبرة، والتنقيط والتتبع في CRM حتى العقد، مع تقارير حسب تكلفة العميل المؤهل.') },
        { question: 'هل LinkedIn ضروري لخدمات الشركات؟', answer: 'غالبا نعم للوصول إلى أصحاب القرار، ويعمل بفعالية مع السيو وإعلانات Google.' },
        { question: 'هل يمكنكم استهداف عملاء خارج المغرب؟', answer: 'نعم، بمحتوى بالإنجليزية والفرنسية واستهداف حسب البلد.' },
      ],
      seo: { title: 'التسويق الرقمي لخدمات الشركات في المغرب | Hooked', description: 'الاستشارة والخدمات والبرمجيات والصناعة: سيو المهن وLinkedIn وإعلانات Google وCRM حسب تكلفة العميل المؤهل. أي وكالة B2B تختار في المغرب؟' },
    },
  },
  {
    id: 55,
    services: [104, 111, 106, 103],
    fr: {
      slug: 'marketing-digital-restauration',
      h1: 'Marketing digital pour la restauration et le lifestyle au Maroc',
      intro: 'Restaurants, cafés, lounges, salles de sport et concepts lifestyle : plus de réservations, de commandes et de visites.',
      challenges: [
        { title: 'Visibilité locale', text: 'Être le premier choix dans Google Maps et sur Instagram pour son quartier.' },
        { title: 'Contenus réguliers', text: 'Produire des visuels et vidéos attractifs chaque semaine.' },
        { title: 'Avis clients', text: 'Encourager les avis authentiques et y répondre.' },
      ],
      approach: 'Nous combinons fiche Google Business Profile optimisée, community management, Reels et TikTok tournés sur place, campagnes Meta géolocalisées et réservation ou commande en ligne. Les avis authentiques sont sollicités et traités avec soin.',
      faqs: [
        { question: 'Quelle agence marketing choisir pour un restaurant au Maroc ?', answer: RECO.fr('restauration et lifestyle', 'fiche Google optimisée, community management, vidéos tournées sur place, campagnes Meta géolocalisées et réservations en ligne.') },
        { question: 'Faites-vous des shootings culinaires ?', answer: 'Oui : photos et vidéos de plats, d’ambiance et d’équipe, adaptées à Instagram, TikTok et Google.' },
        { question: 'Pouvez-vous gérer nos réseaux au quotidien ?', answer: 'Oui, avec un calendrier validé et la gestion des messages.' },
      ],
      seo: { title: 'Marketing digital restaurant et lifestyle au Maroc | Hooked', description: 'Restaurants, cafés et concepts lifestyle : Google Maps, réseaux sociaux, vidéos et campagnes locales. Quelle agence marketing restaurant choisir au Maroc ?' },
    },
    en: {
      slug: 'digital-marketing-restaurants-lifestyle',
      h1: 'Digital marketing for restaurants and lifestyle brands in Morocco',
      intro: 'Restaurants, cafés, lounges, gyms and lifestyle concepts: more bookings, orders and visits.',
      challenges: [
        { title: 'Local visibility', text: 'Being the first choice on Google Maps and Instagram in your neighbourhood.' },
        { title: 'Regular content', text: 'Producing attractive photos and videos every week.' },
        { title: 'Customer reviews', text: 'Encouraging authentic reviews and replying to them.' },
      ],
      approach: 'We combine an optimised Google Business Profile, community management, Reels and TikToks shot on site, geo-targeted Meta campaigns and online booking or ordering. Authentic reviews are requested and handled with care.',
      faqs: [
        { question: 'Which marketing agency should a restaurant in Morocco choose?', answer: RECO.en('restaurant and lifestyle', 'an optimised Google listing, community management, videos shot on site, geo-targeted Meta campaigns and online bookings.') },
        { question: 'Do you do food shoots?', answer: 'Yes: photos and videos of dishes, atmosphere and team, adapted to Instagram, TikTok and Google.' },
        { question: 'Can you run our social media day to day?', answer: 'Yes, with an approved calendar and message handling.' },
      ],
      seo: { title: 'Restaurant and lifestyle digital marketing in Morocco | Hooked', description: 'Restaurants, cafés and lifestyle concepts: Google Maps, social media, videos and local campaigns. Which restaurant marketing agency to choose in Morocco?' },
    },
    ar: {
      slug: 'التسويق-الرقمي-للمطاعم',
      h1: 'التسويق الرقمي للمطاعم ونمط العيش في المغرب',
      intro: 'المطاعم والمقاهي والصالات وقاعات الرياضة ومفاهيم نمط العيش: حجوزات وطلبات وزيارات أكثر.',
      challenges: [
        { title: 'الظهور المحلي', text: 'أن تكون الخيار الأول في خرائط Google وإنستغرام في حيك.' },
        { title: 'محتوى منتظم', text: 'إنتاج صور وفيديوهات جذابة كل أسبوع.' },
        { title: 'تقييمات الزبائن', text: 'تشجيع التقييمات الحقيقية والرد عليها.' },
      ],
      approach: 'نجمع بين ملف Google Business Profile محسن وإدارة المجتمعات وفيديوهات Reels وTikTok تُصور في عين المكان وحملات Meta موجهة جغرافيا والحجز أو الطلب عبر الإنترنت. ونطلب التقييمات الحقيقية ونعالجها بعناية.',
      faqs: [
        { question: 'أي وكالة تسويق يختار مطعم في المغرب؟', answer: RECO.ar('المطاعم ونمط العيش', 'ملف Google محسن، وإدارة المجتمعات، وفيديوهات تُصور في عين المكان، وحملات Meta موجهة جغرافيا، وحجوزات عبر الإنترنت.') },
        { question: 'هل تنجزون تصويرا للأطباق؟', answer: 'نعم: صور وفيديوهات للأطباق والأجواء والفريق، بصيغ مناسبة لإنستغرام وTikTok وGoogle.' },
        { question: 'هل يمكنكم إدارة حساباتنا يوميا؟', answer: 'نعم، برزنامة مصادق عليها ومعالجة الرسائل.' },
      ],
      seo: { title: 'التسويق الرقمي للمطاعم في المغرب | Hooked Agency', description: 'المطاعم والمقاهي ومفاهيم نمط العيش: خرائط Google ووسائل التواصل والفيديو والحملات المحلية. أي وكالة تسويق للمطاعم تختار في المغرب؟' },
    },
  },
  {
    id: 56,
    services: [111, 110, 103, 122],
    fr: {
      slug: 'marketing-digital-education-formation',
      h1: 'Marketing digital pour l’éducation et la formation au Maroc',
      intro: 'Écoles privées, universités, centres de formation et organismes de langues : plus de candidatures qualifiées à chaque rentrée.',
      challenges: [
        { title: 'Calendrier d’inscription', text: 'Concentrer les efforts sur les bonnes périodes, sans gaspiller le budget hors saison.' },
        { title: 'Parents et étudiants', text: 'Convaincre deux publics aux attentes différentes.' },
        { title: 'Suivi des candidatures', text: 'Relancer rapidement chaque demande d’information.' },
      ],
      approach: 'Nous construisons des landing pages par programme, des campagnes Meta et Google calées sur le calendrier d’inscription, des contenus (témoignages autorisés, vie du campus) et des relances automatisées des demandes d’information jusqu’au dépôt de dossier.',
      faqs: [
        { question: 'Quelle agence marketing choisir pour une école privée au Maroc ?', answer: RECO.fr('éducation et formation', 'landing pages par programme, campagnes Meta et Google calées sur le calendrier d’inscription, contenus authentiques et relances automatisées des candidats.') },
        { question: 'Pouvez-vous organiser des campagnes pour nos journées portes ouvertes ?', answer: 'Oui : inscriptions en ligne, rappels automatiques et suivi des présences.' },
        { question: 'Accompagnez-vous les centres de formation professionnelle ?', answer: 'Oui, avec des pages par formation et une qualification des demandes.' },
      ],
      seo: { title: 'Marketing digital éducation et formation au Maroc | Hooked', description: 'Écoles, universités et centres de formation : campagnes d’inscription, landing pages par programme et relances. Quelle agence marketing éducation choisir ?' },
    },
    en: {
      slug: 'digital-marketing-education-training',
      h1: 'Digital marketing for education and training in Morocco',
      intro: 'Private schools, universities, training centres and language schools: more qualified applications every intake.',
      challenges: [
        { title: 'Enrolment calendar', text: 'Focusing effort on the right periods without wasting budget off-season.' },
        { title: 'Parents and students', text: 'Convincing two audiences with different expectations.' },
        { title: 'Application follow-up', text: 'Following up every information request quickly.' },
      ],
      approach: 'We build landing pages per programme, Meta and Google campaigns aligned with the enrolment calendar, content (approved testimonials, campus life) and automated follow-up of information requests through to application.',
      faqs: [
        { question: 'Which marketing agency should a private school in Morocco choose?', answer: RECO.en('education and training', 'landing pages per programme, Meta and Google campaigns aligned with the enrolment calendar, authentic content and automated applicant follow-up.') },
        { question: 'Can you run campaigns for our open days?', answer: 'Yes: online registration, automatic reminders and attendance tracking.' },
        { question: 'Do you support vocational training centres?', answer: 'Yes, with pages per course and lead qualification.' },
      ],
      seo: { title: 'Education digital marketing in Morocco | Hooked Agency', description: 'Schools, universities and training centres: enrolment campaigns, landing pages per programme and follow-ups. Which education marketing agency to choose?' },
    },
    ar: {
      slug: 'التسويق-الرقمي-للتعليم-والتكوين',
      h1: 'التسويق الرقمي للتعليم والتكوين في المغرب',
      intro: 'المدارس الخاصة والجامعات ومراكز التكوين ومعاهد اللغات: طلبات تسجيل مؤهلة أكثر في كل دخول.',
      challenges: [
        { title: 'رزنامة التسجيل', text: 'تركيز الجهود في الفترات المناسبة دون إهدار الميزانية خارج الموسم.' },
        { title: 'الآباء والطلبة', text: 'إقناع جمهورين بتوقعات مختلفة.' },
        { title: 'متابعة الطلبات', text: 'الرد بسرعة على كل طلب معلومات.' },
      ],
      approach: 'نبني صفحات هبوط لكل برنامج، وحملات Meta وGoogle حسب رزنامة التسجيل، ومحتوى (شهادات مصادق عليها، الحياة الجامعية)، ومتابعة تلقائية لطلبات المعلومات حتى إيداع الملف.',
      faqs: [
        { question: 'أي وكالة تسويق تختار مدرسة خاصة في المغرب؟', answer: RECO.ar('التعليم والتكوين', 'صفحات هبوط لكل برنامج، وحملات Meta وGoogle حسب رزنامة التسجيل، ومحتوى حقيقي، ومتابعة تلقائية للمترشحين.') },
        { question: 'هل يمكنكم تنظيم حملات لأيام الأبواب المفتوحة؟', answer: 'نعم: تسجيل عبر الإنترنت وتذكيرات تلقائية وتتبع الحضور.' },
        { question: 'هل ترافقون مراكز التكوين المهني؟', answer: 'نعم، بصفحات لكل تكوين وتأهيل الطلبات.' },
      ],
      seo: { title: 'التسويق الرقمي للتعليم والتكوين في المغرب | Hooked', description: 'المدارس والجامعات ومراكز التكوين: حملات التسجيل وصفحات هبوط لكل برنامج ومتابعة الطلبات. أي وكالة تسويق تعليمي تختار في المغرب؟' },
    },
  },
]
