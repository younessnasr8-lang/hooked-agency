import type { Category } from './types'

/** Visibilité organique : SEO, GEO (moteurs IA), référencement local. */
export const SEO: Category = {
  key: 'seo',
  themes: {
    b2b: {
      fr: {
        sector: 'En B2B, les acheteurs se renseignent longtemps avant de contacter un fournisseur : guides, comparatifs, pages de services précises et réponses claires dans les moteurs de recherche et les assistants IA.',
        problem: { title: 'Un site qui ne répond pas aux questions des acheteurs', text: 'Les pages parlent de l’entreprise plutôt que des besoins des clients : elles ne se positionnent sur aucune requête utile et ne sont jamais citées par les moteurs IA.' },
        solution: { title: 'Des pages de services et des contenus experts', text: 'Une page par prestation, des articles qui répondent aux vraies questions des acheteurs et des données structurées qui rendent l’offre compréhensible par les moteurs.' },
      },
      en: {
        sector: 'In B2B, buyers research for a long time before contacting a supplier: guides, comparisons, precise service pages and clear answers in search engines and AI assistants.',
        problem: { title: 'A website that does not answer buyers’ questions', text: 'Pages talk about the company rather than clients’ needs: they rank for no useful query and are never cited by AI engines.' },
        solution: { title: 'Service pages and expert content', text: 'One page per service, articles that answer buyers’ real questions and structured data that make the offer understandable to search engines.' },
      },
      ar: {
        sector: 'في مجال الخدمات بين الشركات، يبحث المشترون طويلا قبل التواصل مع المورد: أدلة ومقارنات وصفحات خدمات دقيقة وأجوبة واضحة في محركات البحث والمساعدات الذكية.',
        problem: { title: 'موقع لا يجيب عن أسئلة المشترين', text: 'تتحدث الصفحات عن الشركة بدل حاجات العملاء: لا تظهر في أي بحث مفيد ولا تستشهد بها محركات الذكاء الاصطناعي.' },
        solution: { title: 'صفحات خدمات ومحتوى خبير', text: 'صفحة لكل خدمة، ومقالات تجيب عن الأسئلة الحقيقية للمشترين، وبيانات منظمة تجعل العرض مفهوما لمحركات البحث.' },
      },
    },
    retail: {
      fr: {
        sector: 'Pour le commerce et l’e-commerce, le référencement porte sur des centaines de pages produits et catégories, et sur la fiche Google des points de vente physiques.',
        problem: { title: 'Des fiches produits invisibles', text: 'Descriptions copiées du fournisseur, catégories mal structurées et pages en double : Google ne sait pas quelle page afficher et n’en affiche aucune.' },
        solution: { title: 'Une architecture catalogue optimisée', text: 'Catégories construites sur les recherches réelles, fiches produits rédigées, gestion des doublons et des produits épuisés, fiches Google des magasins à jour.' },
      },
      en: {
        sector: 'For retail and e-commerce, search optimisation covers hundreds of product and category pages, plus the Google profile of physical stores.',
        problem: { title: 'Invisible product pages', text: 'Descriptions copied from suppliers, poorly structured categories and duplicate pages: Google does not know which page to show and shows none.' },
        solution: { title: 'An optimised catalogue architecture', text: 'Categories built on real searches, written product pages, handling of duplicates and out-of-stock items, up-to-date Google store profiles.' },
      },
      ar: {
        sector: 'بالنسبة للتجارة والتجارة الإلكترونية، يشمل تحسين الظهور مئات صفحات المنتجات والأصناف، إضافة إلى ملف جوجل الخاص بنقاط البيع.',
        problem: { title: 'صفحات منتجات غير مرئية', text: 'أوصاف منسوخة من المورد وأصناف غير منظمة وصفحات مكررة: لا يعرف جوجل أي صفحة يعرض فلا يعرض أيا منها.' },
        solution: { title: 'هيكلة كتالوج محسنة', text: 'أصناف مبنية على عمليات البحث الحقيقية، وصفحات منتجات محررة، ومعالجة التكرار والمنتجات النافدة، وملفات جوجل محدثة للمتاجر.' },
      },
    },
    realestate: {
      fr: {
        sector: 'En immobilier, les recherches combinent un type de bien et un quartier précis : la visibilité se gagne quartier par quartier et programme par programme.',
        problem: { title: 'Des programmes absents des recherches de quartier', text: 'Le site présente les programmes sur une seule page générique : aucun ne ressort quand un acheteur cherche un appartement dans un quartier donné.' },
        solution: { title: 'Des pages programme et quartier', text: 'Une page par programme et par quartier, avec plans, avancement, accès et services de proximité, reliées à la fiche Google du bureau de vente.' },
      },
      en: {
        sector: 'In real estate, searches combine a property type with a specific neighbourhood: visibility is won district by district and programme by programme.',
        problem: { title: 'Programmes missing from neighbourhood searches', text: 'The website shows all programmes on one generic page: none of them comes up when a buyer looks for a flat in a given district.' },
        solution: { title: 'Programme and neighbourhood pages', text: 'One page per programme and district, with plans, progress, access and nearby amenities, linked to the sales office’s Google profile.' },
      },
      ar: {
        sector: 'في العقار، تجمع عمليات البحث بين نوع العقار وحي محدد: يكتسب الظهور حيا بحي ومشروعا بمشروع.',
        problem: { title: 'مشاريع غائبة عن عمليات البحث حسب الحي', text: 'يعرض الموقع كل المشاريع في صفحة عامة واحدة: لا يظهر أي منها حين يبحث المشتري عن شقة في حي معين.' },
        solution: { title: 'صفحات للمشاريع والأحياء', text: 'صفحة لكل مشروع وحي، مع التصاميم وتقدم الأشغال والوصول والخدمات القريبة، مرتبطة بملف جوجل لمكتب البيع.' },
      },
    },
    education: {
      fr: {
        sector: 'Les familles et les étudiants comparent les établissements par filière, par diplôme et par ville : chaque programme mérite une page qui répond à ces questions.',
        problem: { title: 'Des filières introuvables', text: 'Les formations sont listées dans un PDF ou une page unique : les recherches par filière et par diplôme mènent aux concurrents.' },
        solution: { title: 'Une page par formation', text: 'Pages programmes avec conditions d’admission, débouchés et calendrier, FAQ pour les parents et les étudiants, et données structurées de formation.' },
      },
      en: {
        sector: 'Families and students compare institutions by field, degree and city: each programme deserves a page that answers those questions.',
        problem: { title: 'Programmes nobody can find', text: 'Courses are listed in a PDF or on a single page: searches by field and degree lead to competitors.' },
        solution: { title: 'One page per programme', text: 'Programme pages with admission requirements, career outcomes and calendar, FAQs for parents and students, and course structured data.' },
      },
      ar: {
        sector: 'تقارن الأسر والطلبة بين المؤسسات حسب الشعبة والشهادة والمدينة: كل برنامج يستحق صفحة تجيب عن هذه الأسئلة.',
        problem: { title: 'شعب يصعب العثور عليها', text: 'تدرج التكوينات في ملف PDF أو في صفحة واحدة: تقود عمليات البحث حسب الشعبة والشهادة إلى المنافسين.' },
        solution: { title: 'صفحة لكل تكوين', text: 'صفحات للبرامج تتضمن شروط القبول والآفاق المهنية والجدول الزمني، وأسئلة شائعة للآباء والطلبة، وبيانات منظمة للتكوين.' },
      },
    },
    health: {
      fr: {
        sector: 'En santé, Google et les moteurs IA appliquent des exigences de fiabilité renforcées : auteurs identifiés, informations médicales exactes et sources sérieuses.',
        problem: { title: 'Des contenus santé jugés peu fiables', text: 'Articles non signés, informations approximatives ou copiées : les pages santé de l’établissement restent derrière les sites d’information médicale.' },
        solution: { title: 'Des contenus santé signés et vérifiés', text: 'Pages spécialités relues par les praticiens, auteurs identifiés, informations pratiques exactes et fiche Google complète pour chaque site de consultation.' },
      },
      en: {
        sector: 'In healthcare, Google and AI engines apply stricter reliability requirements: identified authors, accurate medical information and serious sources.',
        problem: { title: 'Healthcare content judged unreliable', text: 'Unsigned articles, approximate or copied information: the facility’s health pages stay behind medical information websites.' },
        solution: { title: 'Signed, verified healthcare content', text: 'Specialty pages reviewed by practitioners, identified authors, accurate practical information and a complete Google profile for each practice location.' },
      },
      ar: {
        sector: 'في مجال الصحة، يطبق جوجل ومحركات الذكاء الاصطناعي متطلبات موثوقية مشددة: مؤلفون معروفون ومعلومات طبية دقيقة ومصادر جادة.',
        problem: { title: 'محتوى صحي يعتبر غير موثوق', text: 'مقالات غير موقعة ومعلومات تقريبية أو منسوخة: تبقى الصفحات الصحية للمؤسسة خلف مواقع الإعلام الطبي.' },
        solution: { title: 'محتوى صحي موقع ومراجع', text: 'صفحات تخصصات يراجعها الأطباء، ومؤلفون معروفون، ومعلومات عملية دقيقة، وملف جوجل كامل لكل موقع استشارة.' },
      },
    },
    tourism: {
      fr: {
        sector: 'Les voyageurs cherchent dans leur propre langue et posent de plus en plus leurs questions aux assistants IA : un établissement doit exister clairement dans plusieurs langues et sur plusieurs plateformes.',
        problem: { title: 'Un site dans une seule langue', text: 'Le site n’existe qu’en français ou n’a qu’une traduction automatique : les voyageurs anglophones, espagnols ou arabophones ne le trouvent pas.' },
        solution: { title: 'Un référencement multilingue', text: 'Versions linguistiques complètes avec balises hreflang, contenus sur la destination et les activités, fiche Google soignée et cohérence des informations sur les plateformes.' },
      },
      en: {
        sector: 'Travellers search in their own language and increasingly ask AI assistants: a property must exist clearly in several languages and across several platforms.',
        problem: { title: 'A website in a single language', text: 'The website exists only in French or relies on machine translation: English, Spanish or Arabic-speaking travellers do not find it.' },
        solution: { title: 'Multilingual search optimisation', text: 'Complete language versions with hreflang tags, content on the destination and activities, a well-kept Google profile and consistent information across platforms.' },
      },
      ar: {
        sector: 'يبحث المسافرون بلغتهم ويطرحون أسئلتهم بشكل متزايد على المساعدات الذكية: يجب أن تكون المؤسسة حاضرة بوضوح بعدة لغات وعلى عدة منصات.',
        problem: { title: 'موقع بلغة واحدة', text: 'الموقع متوفر بالفرنسية فقط أو بترجمة آلية: لا يعثر عليه المسافرون الناطقون بالإنجليزية أو الإسبانية أو العربية.' },
        solution: { title: 'تحسين ظهور متعدد اللغات', text: 'نسخ لغوية كاملة مع وسوم hreflang، ومحتوى حول الوجهة والأنشطة، وملف جوجل متقن، وانسجام المعلومات على المنصات.' },
      },
    },
    industry: {
      fr: {
        sector: 'Les acheteurs industriels cherchent des capacités précises — procédé, matière, certification, délai — souvent en anglais ou en espagnol : le référencement se joue sur des requêtes techniques.',
        problem: { title: 'Des capacités techniques non référencées', text: 'Le site décrit l’entreprise en termes généraux : les procédés, les matières et les certifications détenues n’apparaissent sur aucune requête technique.' },
        solution: { title: 'Des pages techniques par capacité', text: 'Une page par procédé ou capacité, des fiches techniques indexables, des versions anglaise et espagnole et des données structurées d’organisation.' },
      },
      en: {
        sector: 'Industrial buyers search for specific capabilities — process, material, certification, lead time — often in English or Spanish: visibility depends on technical queries.',
        problem: { title: 'Technical capabilities not indexed', text: 'The website describes the company in general terms: processes, materials and certifications held appear on no technical query.' },
        solution: { title: 'Technical pages per capability', text: 'One page per process or capability, indexable data sheets, English and Spanish versions and organisation structured data.' },
      },
      ar: {
        sector: 'يبحث المشترون الصناعيون عن قدرات محددة — طريقة التصنيع والمادة والشهادة والأجل — غالبا بالإنجليزية أو الإسبانية: يتحدد الظهور في عمليات بحث تقنية.',
        problem: { title: 'قدرات تقنية غير مفهرسة', text: 'يصف الموقع الشركة بعبارات عامة: لا تظهر طرق التصنيع والمواد والشهادات المحصل عليها في أي بحث تقني.' },
        solution: { title: 'صفحات تقنية لكل قدرة', text: 'صفحة لكل طريقة تصنيع أو قدرة، وبطاقات تقنية قابلة للفهرسة، ونسختان بالإنجليزية والإسبانية، وبيانات منظمة للمؤسسة.' },
      },
    },
    agrifood: {
      fr: {
        sector: 'Pour l’agroalimentaire et les produits de la mer, les importateurs et distributeurs recherchent des fournisseurs par produit, origine et norme : un catalogue clair et traduit fait la différence.',
        problem: { title: 'Un catalogue absent des recherches d’importateurs', text: 'Les produits, calibres, conditionnements et certifications détenues ne figurent que dans des fichiers envoyés par e-mail : les acheteurs qui cherchent en ligne ne les trouvent pas.' },
        solution: { title: 'Un catalogue export référencé', text: 'Pages produits par espèce ou variété, origine, conditionnement et saisonnalité, en français, anglais et espagnol, avec une page dédiée aux demandes des importateurs.' },
      },
      en: {
        sector: 'For agri-food and seafood, importers and distributors look for suppliers by product, origin and standard: a clear, translated catalogue makes the difference.',
        problem: { title: 'A catalogue missing from importer searches', text: 'Products, grades, packaging and certifications held exist only in files sent by email: buyers searching online cannot find them.' },
        solution: { title: 'An indexed export catalogue', text: 'Product pages by species or variety, origin, packaging and seasonality, in French, English and Spanish, with a dedicated page for importer enquiries.' },
      },
      ar: {
        sector: 'بالنسبة للصناعات الغذائية ومنتجات البحر، يبحث المستوردون والموزعون عن الموردين حسب المنتج والمصدر والمعيار: يصنع الكتالوج الواضح والمترجم الفرق.',
        problem: { title: 'كتالوج غائب عن بحث المستوردين', text: 'لا توجد المنتجات والأحجام والتعبئة والشهادات المحصل عليها إلا في ملفات ترسل بالبريد الإلكتروني: لا يجدها المشترون الذين يبحثون على الإنترنت.' },
        solution: { title: 'كتالوج تصدير مفهرس', text: 'صفحات منتجات حسب النوع أو الصنف والمصدر والتعبئة والموسمية، بالفرنسية والإنجليزية والإسبانية، مع صفحة خاصة بطلبات المستوردين.' },
      },
    },
  },
  market: {
    casablanca: {
      fr: 'À Casablanca, les requêtes commerciales sont disputées par de nombreux acteurs nationaux et internationaux, et les résultats locaux sont saturés dans les quartiers d’affaires. Se positionner demande des pages très précises par service et par quartier, une autorité construite dans la durée et une fiche Google irréprochable.',
      en: 'In Casablanca, commercial queries are contested by many national and international players, and local results are saturated in business districts. Ranking requires very precise pages per service and neighbourhood, authority built over time and an impeccable Google profile.',
      ar: 'في الدار البيضاء، تتنافس على عمليات البحث التجارية جهات وطنية ودولية كثيرة، والنتائج المحلية مشبعة في أحياء الأعمال. يتطلب الظهور صفحات دقيقة جدا لكل خدمة وحي، وسلطة تبنى على المدى الطويل، وملف جوجل متقنا.',
    },
    rabat: {
      fr: 'À Rabat, les recherches portent beaucoup sur les services professionnels, l’enseignement et la santé, dans l’agglomération Rabat-Salé-Témara. Les moteurs y valorisent les contenus fiables, signés et à jour, ce qui avantage les organisations qui documentent sérieusement leur expertise.',
      en: 'In Rabat, searches focus heavily on professional services, education and healthcare, across the Rabat-Salé-Témara area. Search engines reward reliable, signed and up-to-date content, which favours organisations that document their expertise seriously.',
      ar: 'في الرباط، تتركز عمليات البحث على الخدمات المهنية والتعليم والصحة في تجمع الرباط وسلا وتمارة. تكافئ المحركات المحتوى الموثوق والموقع والمحدث، مما يمنح الأفضلية للمؤسسات التي توثق خبرتها بجدية.',
    },
    marrakech: {
      fr: 'À Marrakech, une grande partie des recherches est faite par des voyageurs, depuis l’étranger et dans leur langue, avant et pendant le séjour. Les plateformes de réservation et les guides occupent les premières positions : un établissement doit viser des requêtes plus précises et soigner sa présence locale.',
      en: 'In Marrakech, a large share of searches are made by travellers, from abroad and in their own language, before and during their stay. Booking platforms and guides hold the top positions: a business must target more specific queries and take care of its local presence.',
      ar: 'في مراكش، يجري المسافرون جزءا كبيرا من عمليات البحث، من الخارج وبلغتهم، قبل الإقامة وأثناءها. تحتل منصات الحجز والأدلة المراتب الأولى: على المؤسسة أن تستهدف عمليات بحث أدق وأن تعتني بحضورها المحلي.',
    },
    tanger: {
      fr: 'À Tanger, les recherches viennent du marché local, des entreprises installées dans les zones industrielles et d’Europe, en français, en espagnol et en anglais. Une stratégie de référencement multilingue y a plus de poids que dans la plupart des villes marocaines.',
      en: 'In Tangier, searches come from the local market, companies located in the industrial zones and Europe, in French, Spanish and English. A multilingual search strategy carries more weight here than in most Moroccan cities.',
      ar: 'في طنجة، تأتي عمليات البحث من السوق المحلية والشركات المستقرة في المناطق الصناعية ومن أوروبا، بالفرنسية والإسبانية والإنجليزية. للاستراتيجية متعددة اللغات وزن أكبر هنا من أغلب المدن المغربية.',
    },
    agadir: {
      fr: 'À Agadir, la demande de recherche suit la saison touristique et l’activité agricole du Souss. La concurrence en ligne reste moins forte qu’à Casablanca sur beaucoup de requêtes locales : un travail sérieux permet de prendre position plus rapidement.',
      en: 'In Agadir, search demand follows the tourist season and the Souss farming activity. Online competition remains weaker than in Casablanca on many local queries: serious work makes it possible to gain ground faster.',
      ar: 'في أكادير، يتبع الطلب على البحث الموسم السياحي والنشاط الفلاحي بسوس. تبقى المنافسة على الإنترنت أضعف منها في الدار البيضاء في كثير من عمليات البحث المحلية: يسمح العمل الجاد بكسب مواقع بسرعة أكبر.',
    },
    dakhla: {
      fr: 'À Dakhla, le volume de recherches locales est faible mais très qualifié : l’essentiel vient de voyageurs et de professionnels qui préparent un séjour ou un projet depuis l’étranger ou depuis d’autres villes. La visibilité se gagne en anglais, en français et sur les assistants IA qu’ils consultent.',
      en: 'In Dakhla, local search volume is small but highly qualified: most of it comes from travellers and professionals planning a stay or a project from abroad or from other cities. Visibility is won in English, in French and on the AI assistants they consult.',
      ar: 'في الداخلة، حجم البحث المحلي ضعيف لكنه مؤهل جدا: يأتي أغلبه من مسافرين ومهنيين يحضرون لإقامة أو مشروع من الخارج أو من مدن أخرى. يكتسب الظهور بالإنجليزية والفرنسية وعلى المساعدات الذكية التي يستعملونها.',
    },
    mohammedia: {
      fr: 'À Mohammedia, beaucoup de recherches affichent aussi des résultats casablancais. Pour exister, une entreprise doit rendre son ancrage local explicite — adresse, zone desservie, pages et fiche Google cohérentes — et répondre aux requêtes qui mentionnent la ville.',
      en: 'In Mohammedia, many searches also show Casablanca results. To exist, a business must make its local presence explicit — address, service area, consistent pages and Google profile — and answer queries that mention the city.',
      ar: 'في المحمدية، تظهر عمليات بحث كثيرة نتائج من الدار البيضاء أيضا. لكي توجد، يجب على الشركة أن تبرز حضورها المحلي بوضوح — العنوان ومنطقة الخدمة وصفحات وملف جوجل منسجمين — وأن تجيب عن عمليات البحث التي تذكر المدينة.',
    },
    fes: {
      fr: 'À Fès, de nombreux secteurs — riads, artisanat, écoles, cliniques — sont encore peu travaillés en référencement. Les contenus utiles, multilingues et bien structurés y ont un fort potentiel, à condition de rester exacts et propres à la ville.',
      en: 'In Fez, many sectors — riads, crafts, schools, clinics — are still little worked on in search. Useful, multilingual and well-structured content has strong potential, provided it remains accurate and specific to the city.',
      ar: 'في فاس، ما زالت قطاعات كثيرة — الرياضات والصناعة التقليدية والمدارس والمصحات — قليلة الاشتغال على تحسين الظهور. للمحتوى المفيد والمتعدد اللغات والمنظم جيدا إمكانات كبيرة، شرط أن يبقى دقيقا وخاصا بالمدينة.',
    },
  },
}
