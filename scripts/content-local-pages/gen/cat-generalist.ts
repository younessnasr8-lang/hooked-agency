import type { Category } from './types'

/** Agences généralistes : agence digitale, agence de communication, agence de publicité. */
export const GENERALIST: Category = {
  key: 'generalist',
  themes: {
    b2b: {
      fr: {
        sector: 'Les entreprises de services et les organisations professionnelles vendent de la confiance : un discours clair, des preuves vérifiables et une présence cohérente sur le site, LinkedIn et les supports commerciaux.',
        problem: { title: 'Une offre difficile à expliquer', text: 'Les prestations B2B sont souvent présentées avec le vocabulaire interne de l’entreprise : le décideur ne comprend pas vite ce qu’il achète ni pourquoi choisir ce prestataire.' },
        solution: { title: 'Un message et des supports pour décideurs', text: 'Nous reformulons l’offre autour des problèmes du client, puis déclinons ce message sur le site, les présentations commerciales, LinkedIn et les campagnes.' },
      },
      en: {
        sector: 'Service firms and professional organisations sell trust: a clear message, verifiable proof and a consistent presence across the website, LinkedIn and sales materials.',
        problem: { title: 'An offer that is hard to explain', text: 'B2B services are often described in the company’s internal vocabulary: decision-makers do not quickly understand what they are buying or why they should choose this provider.' },
        solution: { title: 'A message and materials for decision-makers', text: 'We rephrase the offer around the client’s problems, then roll that message out across the website, sales decks, LinkedIn and campaigns.' },
      },
      ar: {
        sector: 'شركات الخدمات والهيئات المهنية تبيع الثقة: رسالة واضحة وأدلة قابلة للتحقق وحضور منسجم في الموقع ولينكدإن ووثائق البيع.',
        problem: { title: 'عرض يصعب شرحه', text: 'غالبا ما تقدم خدمات الشركات بلغة داخلية خاصة بالمؤسسة، فلا يفهم صاحب القرار بسرعة ما الذي يشتريه ولماذا يختار هذا المزود.' },
        solution: { title: 'رسالة ووثائق موجهة لأصحاب القرار', text: 'نعيد صياغة العرض انطلاقا من مشاكل العميل، ثم ننشر هذه الرسالة في الموقع والعروض التجارية ولينكدإن والحملات.' },
      },
    },
    retail: {
      fr: {
        sector: 'Les commerces, enseignes et marques de produits ont besoin d’être vus au bon moment : lancement de collection, ouverture de point de vente, période de fêtes ou de rentrée.',
        problem: { title: 'Des temps forts mal préparés', text: 'Les promotions et les nouveautés sont souvent annoncées à la dernière minute, sans visuels adaptés à chaque canal ni budget prévu pour les diffuser.' },
        solution: { title: 'Un calendrier commercial planifié', text: 'Nous préparons à l’avance les temps forts de l’année : visuels, messages, publications et campagnes prêts à partir, avec un bilan après chaque opération.' },
      },
      en: {
        sector: 'Shops, retail chains and product brands need to be seen at the right moment: collection launches, store openings, holiday and back-to-school seasons.',
        problem: { title: 'Key dates poorly prepared', text: 'Promotions and new products are often announced at the last minute, without visuals suited to each channel or a budget set aside to promote them.' },
        solution: { title: 'A planned commercial calendar', text: 'We prepare the year’s key dates in advance: visuals, messages, posts and campaigns ready to go, with a review after each operation.' },
      },
      ar: {
        sector: 'تحتاج المتاجر والعلامات التجارية إلى الظهور في الوقت المناسب: إطلاق تشكيلة جديدة أو افتتاح نقطة بيع أو فترة الأعياد والدخول المدرسي.',
        problem: { title: 'مواعيد تجارية غير مهيأة', text: 'كثيرا ما يعلن عن العروض والمنتجات الجديدة في آخر لحظة، دون تصاميم ملائمة لكل قناة ودون ميزانية مخصصة لنشرها.' },
        solution: { title: 'روزنامة تجارية مخططة', text: 'نحضر المواعيد الكبرى للسنة مسبقا: تصاميم ورسائل ومنشورات وحملات جاهزة، مع حصيلة بعد كل عملية.' },
      },
    },
    realestate: {
      fr: {
        sector: 'Les promoteurs et agences immobilières vendent des projets avant qu’ils existent : la communication doit rendre le programme concret et rassurer sur le sérieux du promoteur.',
        problem: { title: 'Un projet encore abstrait', text: 'Plans et rendus 3D ne suffisent pas : les acheteurs veulent comprendre le quartier, l’avancement du chantier et les conditions d’achat avant de se déplacer.' },
        solution: { title: 'Une communication de programme', text: 'Nous construisons l’identité du programme, sa page dédiée, les contenus d’avancement du chantier et les campagnes qui amènent des visites qualifiées.' },
      },
      en: {
        sector: 'Developers and real estate agencies sell projects before they exist: communication has to make the programme tangible and reassure buyers about the developer’s reliability.',
        problem: { title: 'A project that still feels abstract', text: 'Plans and 3D renders are not enough: buyers want to understand the neighbourhood, construction progress and purchase terms before visiting.' },
        solution: { title: 'Programme-level communication', text: 'We build the programme’s identity, its dedicated page, construction progress content and the campaigns that bring qualified visits.' },
      },
      ar: {
        sector: 'يبيع المنعشون والوكالات العقارية مشاريع قبل إنجازها: على التواصل أن يجعل المشروع ملموسا وأن يطمئن المشتري على جدية المنعش.',
        problem: { title: 'مشروع ما زال مجردا', text: 'لا تكفي التصاميم والصور ثلاثية الأبعاد: يريد المشترون فهم الحي وتقدم الأشغال وشروط الشراء قبل التنقل.' },
        solution: { title: 'تواصل خاص بكل مشروع', text: 'نبني هوية المشروع وصفحته الخاصة ومحتوى تقدم الأشغال والحملات التي تجلب زيارات مؤهلة.' },
      },
    },
    education: {
      fr: {
        sector: 'Écoles, établissements supérieurs et centres de formation recrutent sur une période courte : les familles et les étudiants comparent les programmes, les débouchés et les témoignages.',
        problem: { title: 'Une campagne d’inscriptions tardive', text: 'La communication démarre souvent quand les familles ont déjà fait leur choix, avec des messages identiques pour les parents et pour les étudiants.' },
        solution: { title: 'Un plan d’inscriptions anticipé', text: 'Nous planifions la communication des mois avant la rentrée : portes ouvertes, pages programmes, contenus pour les parents et pour les étudiants, suivi des demandes.' },
      },
      en: {
        sector: 'Schools, higher education institutions and training centres recruit within a short window: families and students compare programmes, career outcomes and testimonials.',
        problem: { title: 'A late enrolment campaign', text: 'Communication often starts once families have already decided, with the same messages for parents and for students.' },
        solution: { title: 'An enrolment plan started early', text: 'We plan communication months before the new academic year: open days, programme pages, content for parents and for students, and enquiry tracking.' },
      },
      ar: {
        sector: 'تستقطب المدارس ومؤسسات التعليم العالي ومراكز التكوين طلبتها في فترة قصيرة: تقارن الأسر والطلبة بين البرامج والآفاق المهنية والشهادات.',
        problem: { title: 'حملة تسجيل متأخرة', text: 'غالبا ما يبدأ التواصل بعد أن تكون الأسر قد اختارت، مع رسائل موحدة للآباء والطلبة.' },
        solution: { title: 'مخطط تسجيلات مبكر', text: 'نخطط للتواصل قبل الدخول بأشهر: أيام مفتوحة وصفحات البرامج ومحتوى للآباء وآخر للطلبة وتتبع الطلبات.' },
      },
    },
    health: {
      fr: {
        sector: 'Cliniques, cabinets et centres de santé doivent informer sans promettre : la communication santé est encadrée et doit rester factuelle, respectueuse et utile au patient.',
        problem: { title: 'Une communication santé risquée', text: 'Promesses de résultats, photos de patients ou comparaisons : certaines pratiques courantes exposent l’établissement et abîment la confiance.' },
        solution: { title: 'Une communication informative et conforme', text: 'Nous présentons les spécialités, l’équipe, l’accès et le déroulé des consultations avec des contenus pédagogiques, sans promesse ni image de patient non autorisée.' },
      },
      en: {
        sector: 'Clinics, practices and health centres must inform without promising: healthcare communication is regulated and must remain factual, respectful and useful to patients.',
        problem: { title: 'Risky healthcare communication', text: 'Promised results, patient photos or comparisons: some common practices expose the facility and damage trust.' },
        solution: { title: 'Informative, compliant communication', text: 'We present specialties, the team, access and how consultations work through educational content, without promises or unauthorised patient images.' },
      },
      ar: {
        sector: 'على المصحات والعيادات والمراكز الصحية أن تخبر دون أن تعد: التواصل الصحي مؤطر ويجب أن يبقى دقيقا ومحترما ومفيدا للمريض.',
        problem: { title: 'تواصل صحي محفوف بالمخاطر', text: 'وعود بنتائج أو صور مرضى أو مقارنات: بعض الممارسات الشائعة تعرض المؤسسة للمساءلة وتضعف الثقة.' },
        solution: { title: 'تواصل إخباري ومطابق للقواعد', text: 'نقدم التخصصات والفريق وطرق الوصول ومسار الاستشارة بمحتوى تثقيفي، دون وعود ودون صور مرضى غير مرخص بها.' },
      },
    },
    tourism: {
      fr: {
        sector: 'Hôtels, riads, restaurants et activités sont choisis sur des images, des avis et des informations pratiques, souvent par des visiteurs qui ne parlent pas tous la même langue.',
        problem: { title: 'Une dépendance aux plateformes', text: 'Une grande partie des réservations passe par des plateformes intermédiaires : l’établissement maîtrise mal son image et ses réservations directes.' },
        solution: { title: 'Une image propre et des réservations directes', text: 'Nous produisons des visuels réels de l’établissement, une présence soignée sur Google et les réseaux, et des campagnes multilingues vers votre propre site.' },
      },
      en: {
        sector: 'Hotels, riads, restaurants and activities are chosen on images, reviews and practical information, often by visitors who do not all speak the same language.',
        problem: { title: 'Dependence on booking platforms', text: 'A large share of bookings goes through intermediary platforms: the business has little control over its image and its direct bookings.' },
        solution: { title: 'Your own image and direct bookings', text: 'We produce real visuals of your property, a well-kept presence on Google and social media, and multilingual campaigns pointing to your own website.' },
      },
      ar: {
        sector: 'تختار الفنادق والرياضات والمطاعم والأنشطة بناء على الصور والتقييمات والمعلومات العملية، وغالبا من طرف زوار لا يتحدثون اللغة نفسها.',
        problem: { title: 'تبعية للمنصات الوسيطة', text: 'يمر جزء كبير من الحجوزات عبر منصات وسيطة: تتحكم المؤسسة بشكل ضعيف في صورتها وفي حجوزاتها المباشرة.' },
        solution: { title: 'صورة خاصة وحجوزات مباشرة', text: 'ننتج صورا حقيقية للمؤسسة وحضورا متقنا على جوجل والشبكات الاجتماعية وحملات متعددة اللغات نحو موقعكم الخاص.' },
      },
    },
    industry: {
      fr: {
        sector: 'Industriels, sous-traitants et logisticiens s’adressent à des acheteurs exigeants, souvent étrangers : capacités, certifications obtenues, délais et références autorisées doivent être lisibles.',
        problem: { title: 'Une image en retard sur l’outil industriel', text: 'Le site et les supports ne montrent ni les capacités réelles ni la qualité de production : l’entreprise paraît plus petite qu’elle ne l’est.' },
        solution: { title: 'Une présentation industrielle crédible', text: 'Nous réalisons les reportages d’usine, les fiches de capacités, un site bilingue ou trilingue et les supports pour salons et rendez-vous acheteurs.' },
      },
      en: {
        sector: 'Manufacturers, subcontractors and logistics firms address demanding buyers, often from abroad: capacity, certifications held, lead times and approved references must be easy to read.',
        problem: { title: 'An image lagging behind the plant', text: 'The website and materials show neither real capacity nor production quality: the company looks smaller than it is.' },
        solution: { title: 'A credible industrial presentation', text: 'We produce factory reports, capability sheets, a bilingual or trilingual website and materials for trade fairs and buyer meetings.' },
      },
      ar: {
        sector: 'يخاطب الصناعيون والمناولون وشركات اللوجستيك مشترين متطلبين، غالبا من الخارج: يجب أن تكون القدرات والشهادات المحصل عليها والآجال والمراجع المرخص بها واضحة.',
        problem: { title: 'صورة متأخرة عن الأداة الصناعية', text: 'لا يبرز الموقع ولا الوثائق القدرات الحقيقية ولا جودة الإنتاج: تبدو الشركة أصغر مما هي عليه.' },
        solution: { title: 'تقديم صناعي موثوق', text: 'ننجز روبورتاجات المصانع وبطاقات القدرات وموقعا بلغتين أو ثلاث ووثائق المعارض ولقاءات المشترين.' },
      },
    },
    agrifood: {
      fr: {
        sector: 'Producteurs, coopératives, conserveries et exportateurs doivent prouver l’origine, la traçabilité et la régularité de leurs produits auprès d’acheteurs nationaux et étrangers.',
        problem: { title: 'Des produits sans histoire racontée', text: 'La qualité est réelle mais invisible : peu de contenus sur l’origine, les méthodes et les contrôles, et une marque trop discrète face aux concurrents.' },
        solution: { title: 'Une marque d’origine et de traçabilité', text: 'Nous mettons en scène les sites de production, les méthodes et les contrôles, et préparons les supports pour la distribution et l’export.' },
      },
      en: {
        sector: 'Growers, cooperatives, canneries and exporters must prove the origin, traceability and consistency of their products to domestic and foreign buyers.',
        problem: { title: 'Products without a story', text: 'The quality is real but invisible: little content on origin, methods and controls, and a brand too discreet next to competitors.' },
        solution: { title: 'An origin and traceability brand', text: 'We showcase production sites, methods and quality controls, and prepare materials for distribution and export.' },
      },
      ar: {
        sector: 'على المنتجين والتعاونيات ومصانع التصبير والمصدرين إثبات مصدر منتجاتهم وتتبعها وانتظام جودتها أمام المشترين في المغرب والخارج.',
        problem: { title: 'منتجات دون قصة تروى', text: 'الجودة حقيقية لكنها غير مرئية: محتوى قليل عن المصدر والطرق والمراقبة، وعلامة متحفظة أمام المنافسين.' },
        solution: { title: 'علامة للمصدر والتتبع', text: 'نبرز مواقع الإنتاج والطرق وعمليات المراقبة، ونعد وثائق التوزيع والتصدير.' },
      },
    },
  },
  market: {
    casablanca: {
      fr: 'Casablanca concentre une grande part des sièges sociaux, des enseignes et des agences du pays : les décideurs sont sollicités en permanence et comparent plusieurs prestataires avant de choisir. Une marque y gagne en se montrant précise, constante et facile à joindre.',
      en: 'Casablanca hosts a large share of the country’s head offices, retail chains and agencies: decision-makers are constantly approached and compare several providers before choosing. A brand stands out by being precise, consistent and easy to reach.',
      ar: 'تضم الدار البيضاء جزءا كبيرا من المقرات الاجتماعية والعلامات والوكالات في البلاد: يتلقى أصحاب القرار عروضا باستمرار ويقارنون بين عدة مزودين قبل الاختيار. تتميز العلامة بالدقة والانتظام وسهولة التواصل.',
    },
    rabat: {
      fr: 'Capitale administrative, Rabat compte de nombreuses institutions, fédérations, établissements d’enseignement et cabinets de conseil. Les décisions y sont souvent collectives et documentées : la communication doit être sobre, argumentée et irréprochable sur la forme.',
      en: 'As the administrative capital, Rabat is home to many institutions, federations, education providers and consulting firms. Decisions are often collective and documented: communication must be sober, well argued and flawless in form.',
      ar: 'باعتبارها العاصمة الإدارية، تضم الرباط مؤسسات وجامعات مهنية ومؤسسات تعليمية ومكاتب استشارة كثيرة. غالبا ما تكون القرارات جماعية وموثقة: يجب أن يكون التواصل رصينا ومعللا ومتقنا في الشكل.',
    },
    marrakech: {
      fr: 'À Marrakech, l’économie touristique fixe le niveau d’exigence visuelle : hôtels, riads, restaurants, boutiques et promoteurs se disputent l’attention d’une clientèle internationale qui découvre la ville en ligne avant d’arriver.',
      en: 'In Marrakech, the tourism economy sets the bar for visual quality: hotels, riads, restaurants, boutiques and developers compete for the attention of international visitors who discover the city online before they arrive.',
      ar: 'في مراكش، يحدد الاقتصاد السياحي مستوى الجودة البصرية: تتنافس الفنادق والرياضات والمطاعم والمتاجر والمنعشون على جذب زبناء دوليين يكتشفون المدينة عبر الإنترنت قبل وصولهم.',
    },
    tanger: {
      fr: 'Tanger s’est transformée avec le port Tanger Med et ses zones industrielles et franches : les entreprises locales parlent à des donneurs d’ordre européens autant qu’au marché marocain, souvent en français, en espagnol et en anglais.',
      en: 'Tangier has been transformed by the Tanger Med port and its industrial and free zones: local companies speak to European buyers as much as to the Moroccan market, often in French, Spanish and English.',
      ar: 'تغيرت طنجة مع ميناء طنجة المتوسط ومناطقها الصناعية والحرة: تخاطب الشركات المحلية الزبناء الأوروبيين بقدر ما تخاطب السوق المغربية، غالبا بالفرنسية والإسبانية والإنجليزية.',
    },
    agadir: {
      fr: 'Agadir vit au rythme de deux publics : les visiteurs de la station balnéaire et les acheteurs professionnels des filières agricoles du Souss. Une même entreprise doit parfois parler aux deux, avec des messages très différents.',
      en: 'Agadir lives to the rhythm of two audiences: visitors to the seaside resort and professional buyers from the Souss farming sector. The same company sometimes has to speak to both, with very different messages.',
      ar: 'تعيش أكادير على إيقاع جمهورين: زوار المحطة الشاطئية والمشترون المهنيون لسلاسل الفلاحة بسوس. وقد تضطر الشركة نفسها إلى مخاطبة الاثنين برسائل مختلفة جدا.',
    },
    dakhla: {
      fr: 'Dakhla est une destination connue au-delà du Maroc pour sa lagune et le kitesurf, et une ville tournée vers la pêche, l’aquaculture et de grands projets d’infrastructure. La plupart des clients des entreprises locales viennent d’ailleurs : la communication doit voyager.',
      en: 'Dakhla is known well beyond Morocco for its lagoon and kitesurfing, and is a city focused on fishing, aquaculture and major infrastructure projects. Most customers of local businesses come from elsewhere: communication has to travel.',
      ar: 'تعرف الداخلة خارج المغرب ببحيرتها ورياضة الكايت سيرف، وهي مدينة متجهة نحو الصيد البحري وتربية الأحياء المائية والمشاريع الكبرى للبنية التحتية. أغلب زبناء الشركات المحلية يأتون من خارجها: يجب أن ينتقل التواصل بعيدا.',
    },
    mohammedia: {
      fr: 'Entre Casablanca et Rabat, Mohammedia combine une base industrielle et portuaire et une ville résidentielle et balnéaire en croissance. Ses entreprises doivent se distinguer d’une offre casablancaise toute proche, que leurs clients consultent aussi.',
      en: 'Between Casablanca and Rabat, Mohammedia combines an industrial and port base with a growing residential and seaside town. Its companies must stand out from the nearby Casablanca offer, which their customers also consider.',
      ar: 'بين الدار البيضاء والرباط، تجمع المحمدية بين قاعدة صناعية ومينائية ومدينة سكنية وشاطئية متنامية. على شركاتها أن تتميز عن العرض البيضاوي القريب الذي يطلع عليه زبناؤها أيضا.',
    },
    fes: {
      fr: 'Fès associe une médina classée au patrimoine mondial, un artisanat reconnu, un pôle universitaire et médical régional et l’agroalimentaire de la plaine du Saïss. Ses entreprises ont une histoire forte à raconter, encore peu visible en ligne.',
      en: 'Fez combines a World Heritage medina, renowned crafts, a regional university and medical hub, and the agri-food industry of the Saïss plain. Its businesses have a strong story to tell that is still barely visible online.',
      ar: 'تجمع فاس بين مدينة عتيقة مصنفة تراثا عالميا وصناعة تقليدية معروفة وقطب جامعي وطبي جهوي والصناعات الغذائية لسهل سايس. لشركاتها قصة قوية تستحق أن تروى، لكنها ما زالت قليلة الظهور على الإنترنت.',
    },
  },
}
