import type { Category } from './types'

/** Web : création de site, e-commerce, WordPress, Shopify, développement sur mesure. */
export const WEB: Category = {
  key: 'web',
  themes: {
    b2b: {
      fr: {
        sector: 'Pour une entreprise de services, le site est souvent le premier contrôle fait par un décideur : il doit montrer l’offre, la méthode, l’équipe et des références autorisées, et faciliter la prise de contact.',
        problem: { title: 'Un site vitrine qui ne génère aucune demande', text: 'Pages génériques, pas de cas concrets, formulaire caché : les visiteurs repartent sans comprendre ce que l’entreprise fait mieux que les autres.' },
        solution: { title: 'Un site orienté prise de rendez-vous', text: 'Pages par service et par secteur, preuves vérifiables, appels à l’action visibles, formulaire qualifiant relié à votre CRM et suivi des conversions.' },
      },
      en: {
        sector: 'For a service firm, the website is often the first check a decision-maker makes: it must show the offer, the method, the team and approved references, and make contact easy.',
        problem: { title: 'A brochure site that generates no enquiries', text: 'Generic pages, no concrete cases, a hidden form: visitors leave without understanding what the company does better than others.' },
        solution: { title: 'A website built for booking meetings', text: 'Pages per service and industry, verifiable proof, visible calls to action, a qualifying form connected to your CRM and conversion tracking.' },
      },
      ar: {
        sector: 'بالنسبة لشركة خدمات، غالبا ما يكون الموقع أول ما يتحقق منه صاحب القرار: يجب أن يعرض العرض والمنهجية والفريق والمراجع المرخص بها، وأن يسهل التواصل.',
        problem: { title: 'موقع تعريفي لا يجلب أي طلب', text: 'صفحات عامة، ولا حالات ملموسة، واستمارة مخفية: يغادر الزوار دون أن يفهموا ما الذي تتميز به الشركة.' },
        solution: { title: 'موقع موجه لأخذ المواعيد', text: 'صفحات حسب الخدمة والقطاع، وأدلة قابلة للتحقق، ودعوات واضحة للتواصل، واستمارة مؤهِّلة مرتبطة بنظام إدارة العملاء، وتتبع التحويلات.' },
      },
    },
    retail: {
      fr: {
        sector: 'Pour le commerce, le site doit gérer un catalogue, des stocks, des promotions et des modes de paiement et de livraison adaptés au Maroc, dont le paiement à la livraison.',
        problem: { title: 'Des paniers abandonnés', text: 'Tunnel de commande trop long, frais de livraison découverts à la fin, paiement mal adapté : les clients ajoutent au panier mais ne commandent pas.' },
        solution: { title: 'Un parcours d’achat court et rassurant', text: 'Fiches produits complètes, frais et délais affichés tôt, paiement par carte et à la livraison, confirmation par WhatsApp ou SMS et suivi des commandes.' },
      },
      en: {
        sector: 'For retail, the website must handle a catalogue, stock, promotions, and payment and delivery options suited to Morocco, including cash on delivery.',
        problem: { title: 'Abandoned carts', text: 'A checkout that is too long, shipping fees revealed at the end, unsuitable payment: customers add to cart but do not order.' },
        solution: { title: 'A short, reassuring purchase path', text: 'Complete product pages, fees and lead times shown early, card and cash-on-delivery payment, confirmation by WhatsApp or SMS and order tracking.' },
      },
      ar: {
        sector: 'بالنسبة للتجارة، يجب أن يدير الموقع كتالوجا ومخزونا وعروضا وطرق دفع وتوصيل ملائمة للمغرب، منها الدفع عند الاستلام.',
        problem: { title: 'سلات مشتريات متروكة', text: 'مسار طلب طويل، ومصاريف توصيل تكتشف في النهاية، وطريقة دفع غير ملائمة: يضيف الزبناء المنتجات إلى السلة دون إتمام الطلب.' },
        solution: { title: 'مسار شراء قصير ومطمئن', text: 'صفحات منتجات كاملة، ومصاريف وآجال معروضة مبكرا، والدفع بالبطاقة وعند الاستلام، وتأكيد عبر واتساب أو الرسائل القصيرة، وتتبع الطلبات.' },
      },
    },
    realestate: {
      fr: {
        sector: 'Pour un promoteur ou une agence immobilière, le site présente des programmes, des typologies et des disponibilités qui changent souvent, et doit transformer la curiosité en demande de visite.',
        problem: { title: 'Des disponibilités jamais à jour', text: 'Les lots vendus restent affichés, les plans sont en PDF lourds et la demande de visite passe par un formulaire générique.' },
        solution: { title: 'Un site programmes administrable', text: 'Pages programmes avec typologies, plans légers et disponibilités modifiables par votre équipe, demande de visite par lot et alertes pour les nouveaux programmes.' },
      },
      en: {
        sector: 'For a developer or real estate agency, the website shows programmes, unit types and availability that change often, and must turn curiosity into visit requests.',
        problem: { title: 'Availability never up to date', text: 'Sold units stay online, floor plans are heavy PDFs and visit requests go through a generic form.' },
        solution: { title: 'A manageable programmes website', text: 'Programme pages with unit types, lightweight plans and availability your team can update, visit requests per unit and alerts for new programmes.' },
      },
      ar: {
        sector: 'بالنسبة للمنعش أو الوكالة العقارية، يعرض الموقع مشاريع وأنواع شقق وتوفرا يتغير باستمرار، ويجب أن يحول الفضول إلى طلب زيارة.',
        problem: { title: 'توفر غير محدث أبدا', text: 'تبقى الوحدات المباعة معروضة، والتصاميم في ملفات PDF ثقيلة، وطلب الزيارة يمر عبر استمارة عامة.' },
        solution: { title: 'موقع مشاريع قابل للإدارة', text: 'صفحات مشاريع بأنواع الشقق وتصاميم خفيفة وتوفر يحدثه فريقكم، وطلب زيارة لكل وحدة، وتنبيهات للمشاريع الجديدة.' },
      },
    },
    education: {
      fr: {
        sector: 'Pour une école ou un centre de formation, le site sert à informer les familles, recevoir les candidatures et publier les actualités, souvent en plusieurs langues.',
        problem: { title: 'Des candidatures perdues', text: 'Les demandes arrivent par e-mail, téléphone et réseaux sociaux sans suivi commun : certaines familles ne sont jamais rappelées.' },
        solution: { title: 'Un site avec candidature en ligne', text: 'Pages formations, formulaire de pré-inscription, envoi de documents et tableau de suivi des candidatures pour l’équipe d’admission.' },
      },
      en: {
        sector: 'For a school or training centre, the website informs families, receives applications and publishes news, often in several languages.',
        problem: { title: 'Lost applications', text: 'Requests arrive by email, phone and social media with no shared tracking: some families are never called back.' },
        solution: { title: 'A website with online applications', text: 'Programme pages, a pre-registration form, document upload and an application tracking board for the admissions team.' },
      },
      ar: {
        sector: 'بالنسبة للمدرسة أو مركز التكوين، يستعمل الموقع لإخبار الأسر واستقبال الترشيحات ونشر الأخبار، غالبا بعدة لغات.',
        problem: { title: 'ترشيحات ضائعة', text: 'تصل الطلبات عبر البريد الإلكتروني والهاتف والشبكات الاجتماعية دون تتبع موحد: لا يتم الاتصال ببعض الأسر أبدا.' },
        solution: { title: 'موقع بترشيح عبر الإنترنت', text: 'صفحات التكوينات، واستمارة تسجيل أولي، وإرسال الوثائق، ولوحة تتبع الترشيحات لفريق القبول.' },
      },
    },
    health: {
      fr: {
        sector: 'Pour une clinique ou un cabinet, le site doit présenter les spécialités et les praticiens, faciliter la prise de rendez-vous et protéger les données des patients.',
        problem: { title: 'Une prise de rendez-vous saturée', text: 'Tout passe par le téléphone : le standard est saturé aux heures de pointe et les patients se tournent vers un autre établissement.' },
        solution: { title: 'Un site santé avec rendez-vous', text: 'Pages spécialités et praticiens, prise de rendez-vous ou demande de rappel en ligne, informations d’accès et formulaires conformes à la loi 09-08.' },
      },
      en: {
        sector: 'For a clinic or practice, the website must present specialties and practitioners, make booking easy and protect patient data.',
        problem: { title: 'Overloaded appointment booking', text: 'Everything goes through the phone: the switchboard is saturated at peak times and patients turn to another facility.' },
        solution: { title: 'A healthcare website with booking', text: 'Specialty and practitioner pages, online booking or call-back requests, access information and forms compliant with Moroccan law 09-08.' },
      },
      ar: {
        sector: 'بالنسبة للمصحة أو العيادة، يجب أن يعرض الموقع التخصصات والأطباء، وأن يسهل أخذ المواعيد، وأن يحمي بيانات المرضى.',
        problem: { title: 'أخذ مواعيد مكتظ', text: 'كل شيء يمر عبر الهاتف: يكتظ مركز الاتصال في أوقات الذروة فيتجه المرضى إلى مؤسسة أخرى.' },
        solution: { title: 'موقع صحي بحجز المواعيد', text: 'صفحات التخصصات والأطباء، وحجز موعد أو طلب اتصال عبر الإنترنت، ومعلومات الوصول، واستمارات مطابقة للقانون 09-08.' },
      },
    },
    tourism: {
      fr: {
        sector: 'Pour un hôtel, un riad ou une activité, le site doit vendre en direct : photos réelles, disponibilités, réservation en quelques clics et contenus dans les langues des visiteurs.',
        problem: { title: 'Un site qui renvoie vers les plateformes', text: 'Le bouton « Réserver » mène vers une plateforme intermédiaire : l’établissement paie une commission même quand le client l’a trouvé directement.' },
        solution: { title: 'Un site de réservation directe', text: 'Moteur de réservation intégré, pages chambres et activités, galeries légères, versions linguistiques complètes et suivi des réservations directes.' },
      },
      en: {
        sector: 'For a hotel, riad or activity, the website must sell directly: real photos, availability, booking in a few clicks and content in visitors’ languages.',
        problem: { title: 'A website that sends guests to platforms', text: 'The “Book” button leads to an intermediary platform: the property pays a commission even when the guest found it directly.' },
        solution: { title: 'A direct-booking website', text: 'An integrated booking engine, room and activity pages, lightweight galleries, complete language versions and direct-booking tracking.' },
      },
      ar: {
        sector: 'بالنسبة للفندق أو الرياض أو النشاط السياحي، يجب أن يبيع الموقع مباشرة: صور حقيقية وتوفر وحجز بنقرات قليلة ومحتوى بلغات الزوار.',
        problem: { title: 'موقع يحيل على المنصات', text: 'يقود زر «احجز» إلى منصة وسيطة: تدفع المؤسسة عمولة حتى عندما يكون الزبون قد وجدها مباشرة.' },
        solution: { title: 'موقع للحجز المباشر', text: 'محرك حجز مدمج، وصفحات الغرف والأنشطة، ومعارض صور خفيفة، ونسخ لغوية كاملة، وتتبع الحجوزات المباشرة.' },
      },
    },
    industry: {
      fr: {
        sector: 'Pour un industriel ou un logisticien, le site est un outil commercial à l’international : capacités, équipements, certifications détenues, implantation et contact commercial dans la langue de l’acheteur.',
        problem: { title: 'Un site ancien et monolingue', text: 'Le site date de plusieurs années, n’existe qu’en français et ne présente ni les capacités actuelles ni les interlocuteurs commerciaux.' },
        solution: { title: 'Un site industriel multilingue', text: 'Pages capacités et équipements, fiches techniques téléchargeables, versions anglaise et espagnole, demande de devis structurée et hébergement rapide.' },
      },
      en: {
        sector: 'For a manufacturer or logistics firm, the website is an international sales tool: capabilities, equipment, certifications held, location and sales contacts in the buyer’s language.',
        problem: { title: 'An old, single-language website', text: 'The website is several years old, exists only in French and shows neither current capabilities nor sales contacts.' },
        solution: { title: 'A multilingual industrial website', text: 'Capability and equipment pages, downloadable data sheets, English and Spanish versions, structured quote requests and fast hosting.' },
      },
      ar: {
        sector: 'بالنسبة للصناعي أو شركة اللوجستيك، الموقع أداة تجارية على المستوى الدولي: القدرات والتجهيزات والشهادات المحصل عليها والموقع والتواصل التجاري بلغة المشتري.',
        problem: { title: 'موقع قديم بلغة واحدة', text: 'يعود الموقع إلى سنوات، ولا يتوفر إلا بالفرنسية، ولا يعرض القدرات الحالية ولا المخاطبين التجاريين.' },
        solution: { title: 'موقع صناعي متعدد اللغات', text: 'صفحات القدرات والتجهيزات، وبطاقات تقنية قابلة للتحميل، ونسختان بالإنجليزية والإسبانية، وطلب عرض سعر منظم، واستضافة سريعة.' },
      },
    },
    agrifood: {
      fr: {
        sector: 'Pour un producteur ou un exportateur agroalimentaire, le site doit présenter les produits, l’origine, les conditionnements et rassurer les acheteurs sur la traçabilité.',
        problem: { title: 'Un catalogue envoyé en pièce jointe', text: 'Les produits ne sont visibles que dans des PDF envoyés à la demande : impossible pour un nouvel acheteur de découvrir l’offre seul.' },
        solution: { title: 'Un catalogue en ligne pour acheteurs', text: 'Catalogue produits par variété ou espèce, fiches de conditionnement, pages origine et qualité, formulaire d’échantillon et versions linguistiques export.' },
      },
      en: {
        sector: 'For an agri-food grower or exporter, the website must present products, origin and packaging, and reassure buyers on traceability.',
        problem: { title: 'A catalogue sent as an attachment', text: 'Products are only visible in PDFs sent on request: a new buyer cannot discover the offer on their own.' },
        solution: { title: 'An online catalogue for buyers', text: 'A product catalogue by variety or species, packaging sheets, origin and quality pages, a sample request form and export language versions.' },
      },
      ar: {
        sector: 'بالنسبة للمنتج أو المصدر في الصناعات الغذائية، يجب أن يعرض الموقع المنتجات والمصدر والتعبئة، وأن يطمئن المشترين بشأن التتبع.',
        problem: { title: 'كتالوج يرسل كمرفق', text: 'لا تظهر المنتجات إلا في ملفات PDF ترسل عند الطلب: لا يستطيع مشتر جديد اكتشاف العرض بمفرده.' },
        solution: { title: 'كتالوج على الإنترنت للمشترين', text: 'كتالوج منتجات حسب الصنف أو النوع، وبطاقات التعبئة، وصفحات المصدر والجودة، واستمارة طلب عينات، ونسخ لغوية للتصدير.' },
      },
    },
  },
  market: {
    casablanca: {
      fr: 'À Casablanca, les clients comparent plusieurs prestataires en quelques minutes, souvent sur mobile : un site lent, daté ou difficile à parcourir fait perdre la demande au profit du concurrent suivant. La qualité technique et la clarté de l’offre y pèsent autant que le design.',
      en: 'In Casablanca, customers compare several providers within minutes, often on mobile: a slow, dated or hard-to-navigate website loses the enquiry to the next competitor. Technical quality and a clear offer matter as much as design.',
      ar: 'في الدار البيضاء، يقارن الزبناء بين عدة مزودين في دقائق، غالبا على الهاتف: الموقع البطيء أو القديم أو الصعب التصفح يضيع الطلب لصالح المنافس التالي. للجودة التقنية ووضوح العرض وزن يعادل التصميم.',
    },
    rabat: {
      fr: 'À Rabat, de nombreux sites doivent répondre à des exigences fortes de fiabilité, d’accessibilité et de protection des données : établissements d’enseignement, cliniques, cabinets et organisations professionnelles. Un site sobre, rapide et bien structuré y inspire confiance.',
      en: 'In Rabat, many websites must meet high standards of reliability, accessibility and data protection: education providers, clinics, firms and professional organisations. A sober, fast and well-structured website builds trust there.',
      ar: 'في الرباط، يجب أن تستجيب مواقع كثيرة لمتطلبات عالية من الموثوقية وسهولة الولوج وحماية البيانات: مؤسسات التعليم والمصحات والمكاتب والهيئات المهنية. الموقع الرصين والسريع والمنظم يبعث على الثقة.',
    },
    marrakech: {
      fr: 'À Marrakech, une grande partie des visiteurs d’un site arrivent de l’étranger et découvrent l’établissement sur mobile, souvent avec une connexion d’itinérance. Photos optimisées, versions linguistiques complètes et réservation simple y font la différence.',
      en: 'In Marrakech, a large share of a website’s visitors arrive from abroad and discover the business on mobile, often over roaming connections. Optimised photos, complete language versions and simple booking make the difference.',
      ar: 'في مراكش، يصل جزء كبير من زوار الموقع من الخارج ويكتشفون المؤسسة على الهاتف، غالبا عبر اتصال التجوال. الصور المحسنة والنسخ اللغوية الكاملة والحجز البسيط تصنع الفرق.',
    },
    tanger: {
      fr: 'À Tanger, un site d’entreprise doit souvent parler à des clients marocains, à des donneurs d’ordre européens et à une clientèle espagnole proche. Les versions linguistiques et la clarté des informations commerciales y comptent davantage qu’ailleurs.',
      en: 'In Tangier, a company website often has to speak to Moroccan customers, European buyers and nearby Spanish customers. Language versions and clear commercial information matter more here than elsewhere.',
      ar: 'في طنجة، يجب أن يخاطب موقع الشركة غالبا زبناء مغاربة وزبناء أوروبيين وزبناء إسبان قريبين. للنسخ اللغوية ووضوح المعلومات التجارية أهمية أكبر هنا من غيرها.',
    },
    agadir: {
      fr: 'À Agadir, les sites d’entreprise servent souvent deux publics : des visiteurs qui réservent et des acheteurs professionnels des filières agricoles. Un site bien conçu sépare clairement ces parcours plutôt que de tout mélanger sur une même page.',
      en: 'In Agadir, company websites often serve two audiences: visitors who book and professional buyers from the farming sector. A well-designed website clearly separates these journeys instead of mixing everything on one page.',
      ar: 'في أكادير، تخدم مواقع الشركات غالبا جمهورين: زوار يحجزون ومشترون مهنيون من سلاسل الفلاحة. الموقع الجيد التصميم يفصل بوضوح بين المسارين بدل خلط كل شيء في صفحة واحدة.',
    },
    dakhla: {
      fr: 'À Dakhla, le site est souvent le seul point de contact avant l’arrivée d’un client venu de loin. Il doit répondre à toutes les questions pratiques — accès, saison, équipements, langues parlées — et fonctionner parfaitement sur mobile.',
      en: 'In Dakhla, the website is often the only point of contact before a customer arrives from far away. It must answer every practical question — access, season, equipment, languages spoken — and work perfectly on mobile.',
      ar: 'في الداخلة، غالبا ما يكون الموقع نقطة الاتصال الوحيدة قبل وصول زبون قادم من بعيد. يجب أن يجيب عن كل الأسئلة العملية — الوصول والموسم والتجهيزات واللغات المتحدث بها — وأن يعمل بشكل ممتاز على الهاتف.',
    },
    mohammedia: {
      fr: 'À Mohammedia, les entreprises sont comparées directement aux prestataires casablancais. Un site moderne, rapide et qui affiche clairement la zone desservie et les avantages de proximité aide à ne pas être écarté dès la première recherche.',
      en: 'In Mohammedia, businesses are compared directly with Casablanca providers. A modern, fast website that clearly shows the service area and the benefits of proximity helps avoid being ruled out at the first search.',
      ar: 'في المحمدية، تقارن الشركات مباشرة بالمزودين في الدار البيضاء. الموقع الحديث والسريع الذي يبرز بوضوح منطقة الخدمة ومزايا القرب يساعد على عدم الإقصاء منذ أول بحث.',
    },
    fes: {
      fr: 'À Fès, beaucoup d’entreprises — riads, artisans, écoles, cliniques — ont un site ancien, peu adapté au mobile ou absent. Un site moderne, rapide et multilingue y constitue un avantage concurrentiel réel.',
      en: 'In Fez, many businesses — riads, artisans, schools, clinics — have an old website, poorly suited to mobile, or none at all. A modern, fast, multilingual website is a real competitive advantage there.',
      ar: 'في فاس، تملك شركات كثيرة — الرياضات والحرفيون والمدارس والمصحات — موقعا قديما قليل الملاءمة للهاتف أو لا تملك موقعا أصلا. الموقع الحديث والسريع والمتعدد اللغات ميزة تنافسية حقيقية.',
    },
  },
}
