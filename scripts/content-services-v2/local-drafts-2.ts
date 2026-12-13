import { commonFaqs, FACTS, type LocalePage, type Loc } from '../content-local-pages/types'

/**
 * Pages locales « service v2 × ville », vague 2 (BROUILLONS, à relire avant publication).
 * Source de la sélection et des justifications : scripts/content-services-v2/cities-analysis.md, section 3.
 * Hooked Agency n’a de bureau qu’au Technopark de Casablanca : ces pages ne prétendent jamais à une implantation
 * locale. L’équipe travaille à distance et se déplace dans la ville quand le projet le demande.
 * Le tissu économique est décrit en termes généraux et vérifiables : les secteurs cités ne sont pas des clients.
 * Aucun chiffre, tarif, avis, partenariat ni classement. Aucune de ces pages n’a de volume local mesuré
 * (Keyword Planner, import du 10/12/2026) : publication seulement après mesure et case `qualityChecked`.
 */

type CitySlug =
  | 'agence-marketing-rabat'
  | 'agence-marketing-marrakech'
  | 'agence-marketing-tanger'
  | 'agence-marketing-agadir'
  | 'agence-marketing-dakhla'

export type LocalDraft = {
  service: string
  city: CitySlug
  justification: string
  fr: LocalePage
  en: LocalePage
  ar: LocalePage
}

const about: Record<Loc, (city: string, what: string) => string> = {
  fr: (city, what) =>
    `Hooked Agency est une agence marketing digital 360° basée au ${FACTS.fr.hq}. Elle accompagne les entreprises de ${city} et de tout le Maroc en ${what}, avec une équipe interne qui réunit stratégie, design, développement web, production photo et vidéo, media buying, community management et suivi client. Hooked Agency n’a pas de bureau à ${city} : le travail se fait à distance au quotidien, avec un interlocuteur dédié, et l’équipe se déplace depuis Casablanca quand le projet le demande.`,
  en: (city, what) =>
    `Hooked Agency is a 360° digital marketing agency based at the ${FACTS.en.hq}. It works with businesses in ${city} and across Morocco on ${what}, with an in-house team covering strategy, design, web development, photo and video production, media buying, community management and account management. Hooked Agency has no office in ${city}: day-to-day work is remote, with one dedicated contact, and the team travels from Casablanca when the project requires it.`,
  ar: (city, what) =>
    `Hooked Agency وكالة تسويق رقمي 360° مقرها في ${FACTS.ar.hq}. ترافق الشركات في ${city} وفي كل المغرب في ${what}، بفريق داخلي يجمع الاستراتيجية والتصميم وتطوير المواقع والتصوير الفوتوغرافي والفيديو وشراء الإعلانات وإدارة حسابات التواصل الاجتماعي ومتابعة العملاء. ليس لـ Hooked Agency مكتب في ${city}: يتم العمل اليومي عن بعد مع مخاطب واحد مخصص لك، ويتنقل الفريق من الدار البيضاء عندما يتطلب المشروع ذلك.`,
}

export const LOCAL_DRAFTS_2: LocalDraft[] = [
  /* ------------------------------------------------------------------ */
  /* 7. Performance marketing × Marrakech                                */
  /* ------------------------------------------------------------------ */
  {
    service: 'agence-performance-marketing',
    city: 'agence-marketing-marrakech',
    justification:
      'Intention distincte : hôtels et riads de Marrakech qui veulent plus de réservations directes rentables face aux plateformes de réservation (suivi des réservations, coût par réservation, optimisation du moteur de réservation). Signaux : la demande « agence + Marrakech » est la plus forte de la base sur les requêtes génériques et « agence performance marketing » est dans la tranche 10 – 100 au niveau national. Reste à mesurer : aucune requête « performance marketing + Marrakech » n’existe dans la base, il faut la créer et la mesurer avant publication.',
    fr: {
      slug: 'agence-performance-marketing-marrakech',
      h1: 'Agence de performance marketing à Marrakech',
      intro:
        'Plus de réservations directes et rentables pour les hôtels, riads et maisons d’hôtes de Marrakech : suivi des réservations sur votre propre site, coût par réservation maîtrisé et parcours de réservation qui convertit, face aux commissions des plateformes.',
      directAnswer:
        'Hooked Agency, agence basée au Technopark de Casablanca, accompagne les établissements hôteliers et touristiques de Marrakech en performance marketing. Elle met en place le suivi des réservations jusqu’au moteur de réservation, pilote les campagnes Google et Meta sur le coût par réservation et la valeur des séjours, et améliore les pages chambres et offres pour transformer davantage de visiteurs en réservations directes. L’équipe n’a pas de bureau à Marrakech : elle travaille à distance au quotidien et se déplace pour les ateliers de lancement et les revues importantes.',
      aboutHooked: about.fr('Marrakech', 'performance marketing, suivi des réservations, campagnes Google et Meta et optimisation des pages de réservation'),
      localContent:
        'Marrakech est l’une des principales destinations touristiques du Maroc : hôtels, riads de la médina, maisons d’hôtes et resorts de la Palmeraie s’adressent à une clientèle internationale qui réserve souvent en ligne, plusieurs semaines à l’avance, depuis l’Europe ou d’autres marchés. Une grande partie de ces réservations passe par des plateformes de réservation en ligne, utiles pour la visibilité mais rémunérées à la commission. Pour un établissement, l’enjeu de la performance marketing n’est pas de supprimer ces plateformes, mais de développer la part de réservations directes là où elles sont rentables : voyageurs qui recherchent déjà le nom de l’établissement, clients qui reviennent, marchés et périodes où la publicité coûte moins cher qu’une commission. Cela suppose de savoir ce que rapporte réellement chaque campagne : réservations confirmées dans le moteur de réservation, valeur du séjour, annulations, demandes reçues par WhatsApp ou par téléphone. La saisonnalité marquée de la ville (hautes saisons, événements, vacances des marchés émetteurs) impose aussi d’ajuster budgets et messages au calendrier de remplissage. L’équipe Hooked travaille ces sujets à distance depuis Casablanca, avec des déplacements à Marrakech pour les ateliers avec la direction, la réception et la personne chargée des tarifs.',
      localSectors: [
        { title: 'Hôtels et resorts', text: 'Campagnes sur le nom de l’établissement et sur les recherches de destination, suivi des réservations par marché émetteur et par type de chambre.' },
        { title: 'Riads et maisons d’hôtes', text: 'Dispositif adapté à un petit nombre de chambres : budget concentré sur les périodes à remplir, pages claires et réservation directe simplifiée.' },
        { title: 'Restaurants, spas et activités', text: 'Mesure des réservations de tables, de soins ou d’excursions issues des campagnes, y compris par WhatsApp et par téléphone.' },
        { title: 'Agences réceptives et circuits', text: 'Suivi des demandes de devis et des réservations de séjours, et arbitrage des budgets selon la valeur des dossiers.' },
      ],
      localProblems: [
        { title: 'Une dépendance coûteuse aux plateformes', text: 'Les commissions pèsent sur la marge, et l’établissement ne connaît ni le coût réel d’une réservation directe ni les campagnes qui la produisent.' },
        { title: 'Un moteur de réservation non suivi', text: 'Le moteur fonctionne sur un autre domaine ou sans balisage : Google et Meta ne voient pas les réservations et optimisent à l’aveugle.' },
        { title: 'Des budgets décalés de la saison', text: 'Mêmes dépenses en période pleine et en période creuse, mêmes messages pour tous les marchés : le budget ne suit pas le remplissage.' },
      ],
      localSolutions: [
        { title: 'Suivi des réservations de bout en bout', text: 'Google Analytics 4, Tag Manager, suivi inter-domaines du moteur de réservation, valeur des séjours, clics WhatsApp et appels.' },
        { title: 'Campagnes sur le nom et la destination', text: 'Protection des recherches sur le nom de l’établissement, annonces hôtelières de Google, campagnes Meta par marché et par langue.' },
        { title: 'Pages et parcours de réservation optimisés', text: 'Pages chambres et offres, vitesse sur mobile, avantages de la réservation directe mis en avant et tests A/B.' },
        { title: 'Pilotage au calendrier de remplissage', text: 'Budgets et messages ajustés aux saisons, aux événements et aux périodes à remplir, en lien avec la personne qui fixe vos tarifs.' },
      ],
      faqs: [
        ...commonFaqs('fr', {
          service: 'Le performance marketing',
          serviceShort: 'de performance marketing',
          city: 'Marrakech',
          proof:
            'son media buyer, sa développeuse web et son designer travaillent ensemble sur les campagnes, le suivi des réservations et les pages de l’établissement, et l’équipe se déplace depuis Casablanca pour les ateliers de lancement.',
        }),
        {
          question: 'Quelle différence avec la page nationale de performance marketing ?',
          answer:
            'La page nationale présente notre méthode pour tous les secteurs. Cette page traite d’un cas précis à Marrakech : la rentabilité des réservations directes pour l’hôtellerie et le tourisme, avec le suivi du moteur de réservation, la saisonnalité et les marchés émetteurs internationaux. Pour des demandes liées à un programme immobilier ou à un événement d’entreprise, consultez plutôt notre page génération de leads à Marrakech.',
        },
        {
          question: 'Pouvez-vous suivre les réservations faites dans notre moteur de réservation ?',
          answer:
            'Le plus souvent, oui, mais cela dépend de l’outil. Certains moteurs permettent d’installer Google Tag Manager ou de transmettre la valeur des réservations ; d’autres limitent le suivi. Nous vérifions ce que permet le vôtre pendant l’audit, puis nous expliquons clairement ce qui est mesuré directement et ce qui ne l’est pas.',
        },
        {
          question: 'Faut-il quitter les plateformes de réservation ?',
          answer:
            'Non. Elles apportent de la visibilité, notamment auprès des voyageurs qui ne connaissent pas encore l’établissement. L’objectif est d’équilibrer : développer les réservations directes là où elles coûtent moins cher qu’une commission, sans mettre en danger le remplissage. Les décisions se prennent avec votre direction et la personne qui gère vos tarifs.',
        },
        {
          question: 'Garantissez-vous un nombre de réservations ou un coût par réservation ?',
          answer:
            'Non. Le résultat dépend aussi de vos tarifs, de vos disponibilités, de vos avis et de la saison. Nous fixons des objectifs réalistes après diagnostic, suivons le coût par réservation et la valeur des séjours, et rendons compte de chaque écart. Les données des clients utilisées pour la mesure sont traitées conformément à la loi 09-08.',
        },
        {
          question: 'Comment est fixé le budget ?',
          answer:
            'Sur devis après diagnostic. Il dépend du nombre de canaux, de l’état du suivi des réservations, des pages à retravailler et de la fréquence des revues. Le budget publicitaire est payé directement aux plateformes depuis vos comptes, et rien n’est engagé sans votre validation écrite.',
        },
      ],
      seo: {
        title: 'Agence performance marketing Marrakech | Hooked',
        description:
          'Performance marketing à Marrakech pour hôtels et riads : suivi des réservations, coût par réservation, campagnes Google et Meta et réservations directes.',
      },
    },
    en: {
      slug: 'performance-marketing-agency-marrakech',
      h1: 'Performance marketing agency in Marrakech',
      intro:
        'More profitable direct bookings for Marrakech hotels, riads and guesthouses: booking tracking on your own website, controlled cost per booking and a booking journey that converts, as an alternative to platform commissions.',
      directAnswer:
        'Hooked Agency, based at Casablanca Technopark, helps Marrakech hotels and tourism businesses with performance marketing. It sets up booking tracking all the way to the booking engine, manages Google and Meta campaigns on cost per booking and stay value, and improves room and offer pages so more visitors book direct. The team has no office in Marrakech: it works remotely day to day and travels to the city for kick-off workshops and key reviews.',
      aboutHooked: about.en('Marrakech', 'performance marketing, booking tracking, Google and Meta campaigns and booking page optimisation'),
      localContent:
        'Marrakech is one of Morocco’s main tourist destinations: hotels, medina riads, guesthouses and Palmeraie resorts serve an international clientele that often books online, weeks in advance, from Europe and other markets. Many of these bookings go through online travel platforms, which bring visibility but charge commission. For a property, performance marketing is not about dropping those platforms; it is about growing the share of direct bookings where they are profitable: travellers already searching for the property’s name, returning guests, and markets and periods where advertising costs less than a commission. That requires knowing what each campaign really brings in: bookings confirmed in the booking engine, stay value, cancellations, and requests received by WhatsApp or phone. The city’s strong seasonality (peak seasons, events, school holidays in source markets) also means budgets and messages must follow the occupancy calendar. The Hooked team handles this remotely from Casablanca and travels to Marrakech for workshops with management, front office and whoever sets your rates.',
      localSectors: [
        { title: 'Hotels and resorts', text: 'Brand-name and destination search campaigns, with booking tracking by source market and room type.' },
        { title: 'Riads and guesthouses', text: 'A set-up sized for a handful of rooms: budget focused on the dates to fill, clear pages and a simple direct booking flow.' },
        { title: 'Restaurants, spas and activities', text: 'Measurement of table, treatment and excursion bookings driven by campaigns, including WhatsApp and phone bookings.' },
        { title: 'Inbound tour operators', text: 'Tracking of quote requests and trip bookings, with budgets allocated according to booking value.' },
      ],
      localProblems: [
        { title: 'Costly reliance on platforms', text: 'Commissions eat into margin, and the property knows neither the real cost of a direct booking nor which campaigns produce it.' },
        { title: 'An untracked booking engine', text: 'The engine runs on another domain or without tags: Google and Meta cannot see bookings and optimise blindly.' },
        { title: 'Budgets out of step with the season', text: 'The same spend in peak and low season, the same message for every market: budget does not follow occupancy.' },
      ],
      localSolutions: [
        { title: 'End-to-end booking tracking', text: 'Google Analytics 4, Tag Manager, cross-domain booking engine tracking, stay value, WhatsApp clicks and calls.' },
        { title: 'Brand and destination campaigns', text: 'Protecting searches for your property’s name, Google hotel ads, and Meta campaigns by market and language.' },
        { title: 'Optimised booking pages and journey', text: 'Room and offer pages, mobile speed, clear direct booking benefits and A/B tests.' },
        { title: 'Management by occupancy calendar', text: 'Budgets and messages adjusted to seasons, events and dates to fill, in line with whoever sets your rates.' },
      ],
      faqs: [
        ...commonFaqs('en', {
          service: 'Performance marketing',
          serviceShort: 'performance marketing',
          city: 'Marrakech',
          proof:
            'its media buyer, web developer and designer work together on campaigns, booking tracking and property pages, and the team travels from Casablanca for kick-off workshops.',
        }),
        {
          question: 'How does this page differ from your national performance marketing page?',
          answer:
            'The national page describes our method for every sector. This page covers one specific case in Marrakech: profitable direct bookings for hotels and tourism, with booking engine tracking, seasonality and international source markets. For enquiries about a real estate development or a corporate event, see our lead generation page for Marrakech instead.',
        },
        {
          question: 'Can you track bookings made in our booking engine?',
          answer:
            'Usually, yes, but it depends on the tool. Some engines allow Google Tag Manager or pass booking values; others restrict tracking. We check what yours allows during the audit, then explain clearly what is measured directly and what is not.',
        },
        {
          question: 'Should we stop using booking platforms?',
          answer:
            'No. They bring visibility, especially with travellers who do not know the property yet. The aim is balance: grow direct bookings where they cost less than a commission, without putting occupancy at risk. Decisions are made with your management and whoever handles your rates.',
        },
        {
          question: 'Do you guarantee a number of bookings or a cost per booking?',
          answer:
            'No. Results also depend on your rates, availability, reviews and the season. We set realistic goals after a diagnosis, track cost per booking and stay value, and report on every gap. Guest data used for measurement is handled in line with Moroccan law 09-08.',
        },
        {
          question: 'How is the budget set?',
          answer:
            'Through a quote after a diagnosis. It depends on the number of channels, the state of booking tracking, the pages to rework and review frequency. Ad spend is paid directly to the platforms from your accounts, and nothing is committed without your written approval.',
        },
      ],
      seo: {
        title: 'Performance marketing agency Marrakech | Hooked',
        description:
          'Performance marketing in Marrakech for hotels and riads: booking tracking, cost per booking, Google and Meta campaigns and more profitable direct bookings.',
      },
    },
    ar: {
      slug: 'وكالة-التسويق-بالأداء-مراكش',
      h1: 'وكالة التسويق بالأداء في مراكش',
      intro:
        'حجوزات مباشرة أكثر ومربحة للفنادق والرياضات ودور الضيافة في مراكش: تتبع الحجوزات على موقعك الخاص، وتكلفة حجز متحكم فيها، ومسار حجز يحول الزوار إلى نزلاء، في مواجهة عمولات منصات الحجز.',
      directAnswer:
        'ترافق Hooked Agency، التي يوجد مقرها في تكنوبارك الدار البيضاء، المؤسسات الفندقية والسياحية في مراكش في التسويق بالأداء. تضع تتبع الحجوزات حتى محرك الحجز، وتدير حملات Google وMeta على أساس تكلفة الحجز وقيمة الإقامة، وتحسن صفحات الغرف والعروض لتحويل عدد أكبر من الزوار إلى حجوزات مباشرة. ليس للفريق مكتب في مراكش: يعمل عن بعد يوميا ويتنقل إلى المدينة لورشات الانطلاق والمراجعات المهمة.',
      aboutHooked: about.ar('مراكش', 'التسويق بالأداء وتتبع الحجوزات وحملات Google وMeta وتحسين صفحات الحجز'),
      localContent:
        'مراكش من أهم الوجهات السياحية في المغرب: الفنادق ورياضات المدينة العتيقة ودور الضيافة ومنتجعات النخيل تتوجه إلى زبناء دوليين يحجزون غالبا عبر الإنترنت وقبل أسابيع، من أوروبا ومن أسواق أخرى. ويمر جزء كبير من هذه الحجوزات عبر منصات الحجز الإلكترونية، وهي مفيدة للظهور لكنها تتقاضى عمولة. بالنسبة لأي مؤسسة، لا يعني التسويق بالأداء التخلي عن هذه المنصات، بل تنمية حصة الحجوزات المباشرة حيث تكون مربحة: مسافرون يبحثون أصلا عن اسم المؤسسة، ونزلاء يعودون، وأسواق وفترات تكون فيها تكلفة الإعلان أقل من العمولة. وهذا يتطلب معرفة ما تحققه كل حملة فعلا: الحجوزات المؤكدة في محرك الحجز، وقيمة الإقامة، والإلغاءات، والطلبات الواردة عبر واتساب أو الهاتف. كما تفرض الموسمية القوية للمدينة (المواسم المرتفعة والتظاهرات وعطل الأسواق المصدرة للسياح) ملاءمة الميزانيات والرسائل مع رزنامة الامتلاء. يشتغل فريق Hooked على هذه المواضيع عن بعد من الدار البيضاء، ويتنقل إلى مراكش لعقد ورشات مع الإدارة والاستقبال والمسؤول عن الأسعار.',
      localSectors: [
        { title: 'الفنادق والمنتجعات', text: 'حملات على اسم المؤسسة وعلى عمليات البحث عن الوجهة، مع تتبع الحجوزات حسب السوق المصدرة ونوع الغرفة.' },
        { title: 'الرياضات ودور الضيافة', text: 'منظومة تناسب عددا محدودا من الغرف: ميزانية مركزة على الفترات التي يجب ملؤها، وصفحات واضحة، وحجز مباشر مبسط.' },
        { title: 'المطاعم والمنتجعات الصحية والأنشطة', text: 'قياس حجوزات الطاولات والعلاجات والرحلات الناتجة عن الحملات، بما فيها الحجوزات عبر واتساب والهاتف.' },
        { title: 'وكالات الاستقبال السياحي والجولات', text: 'تتبع طلبات عروض الأسعار وحجوزات الرحلات، وتوزيع الميزانية حسب قيمة كل ملف.' },
      ],
      localProblems: [
        { title: 'اعتماد مكلف على المنصات', text: 'العمولات تثقل الهامش، والمؤسسة لا تعرف التكلفة الحقيقية للحجز المباشر ولا الحملات التي تحققه.' },
        { title: 'محرك حجز غير متتبع', text: 'يعمل المحرك على نطاق آخر أو بدون وسوم تتبع: لا ترى Google وMeta الحجوزات وتحسن الحملات بشكل أعمى.' },
        { title: 'ميزانيات لا تواكب الموسم', text: 'نفس الإنفاق في الذروة وفي فترات الركود، ونفس الرسالة لكل الأسواق: الميزانية لا تتبع نسبة الامتلاء.' },
      ],
      localSolutions: [
        { title: 'تتبع الحجوزات من البداية إلى النهاية', text: 'Google Analytics 4 وTag Manager وتتبع محرك الحجز بين النطاقات وقيمة الإقامة ونقرات واتساب والمكالمات.' },
        { title: 'حملات على الاسم والوجهة', text: 'حماية عمليات البحث عن اسم المؤسسة، وإعلانات Google الخاصة بالفنادق، وحملات Meta حسب السوق واللغة.' },
        { title: 'تحسين صفحات ومسار الحجز', text: 'صفحات الغرف والعروض، والسرعة على الهاتف، وإبراز مزايا الحجز المباشر، واختبارات A/B.' },
        { title: 'إدارة حسب رزنامة الامتلاء', text: 'ملاءمة الميزانيات والرسائل مع المواسم والتظاهرات والفترات التي يجب ملؤها، بتنسيق مع المسؤول عن أسعارك.' },
      ],
      faqs: [
        ...commonFaqs('ar', {
          service: 'التسويق بالأداء',
          serviceShort: 'التسويق بالأداء',
          city: 'مراكش',
          proof:
            'يعمل مختص شراء الإعلانات ومطورة الويب والمصمم في فريقها الداخلي معا على الحملات وتتبع الحجوزات وصفحات المؤسسة، ويتنقل الفريق من الدار البيضاء لورشات الانطلاق.',
        }),
        {
          question: 'ما الفرق بين هذه الصفحة والصفحة الوطنية للتسويق بالأداء؟',
          answer:
            'تعرض الصفحة الوطنية منهجيتنا في كل القطاعات. أما هذه الصفحة فتعالج حالة محددة في مراكش: مردودية الحجوزات المباشرة للفندقة والسياحة، مع تتبع محرك الحجز والموسمية والأسواق الدولية المصدرة للسياح. وبالنسبة للطلبات المرتبطة بمشروع عقاري أو بتظاهرة للشركات، اطلع بدلا من ذلك على صفحتنا الخاصة بتوليد العملاء المحتملين في مراكش.',
        },
        {
          question: 'هل يمكنكم تتبع الحجوزات التي تتم عبر محرك الحجز الخاص بنا؟',
          answer:
            'في أغلب الحالات نعم، لكن ذلك يتوقف على الأداة. بعض المحركات تسمح بتثبيت Google Tag Manager أو بإرسال قيمة الحجوزات، وبعضها يحد من التتبع. نتحقق مما يتيحه محرككم خلال التدقيق، ثم نوضح بجلاء ما يقاس مباشرة وما لا يقاس.',
        },
        {
          question: 'هل يجب التخلي عن منصات الحجز؟',
          answer:
            'لا. فهي تمنح الظهور، خاصة لدى المسافرين الذين لا يعرفون المؤسسة بعد. الهدف هو التوازن: تنمية الحجوزات المباشرة حيث تكون أقل تكلفة من العمولة، دون تعريض نسبة الامتلاء للخطر. وتتخذ القرارات مع إدارتكم والمسؤول عن الأسعار.',
        },
        {
          question: 'هل تضمنون عددا من الحجوزات أو تكلفة معينة للحجز؟',
          answer:
            'لا. تتوقف النتيجة أيضا على أسعاركم وتوفر الغرف والتقييمات والموسم. نحدد أهدافا واقعية بعد التشخيص، ونتتبع تكلفة الحجز وقيمة الإقامة، ونقدم تفسيرا لكل فارق. وتعالج معطيات النزلاء المستعملة في القياس وفق القانون 09-08.',
        },
        {
          question: 'كيف تحدد الميزانية؟',
          answer:
            'بعرض سعر بعد التشخيص. تتوقف الميزانية على عدد القنوات وحالة تتبع الحجوزات والصفحات التي يجب تحسينها ووتيرة المراجعات. تدفع ميزانية الإعلانات مباشرة للمنصات من حساباتكم، ولا يتم الالتزام بأي شيء دون موافقتكم الكتابية.',
        },
      ],
      seo: {
        title: 'وكالة التسويق بالأداء في مراكش | Hooked Agency',
        description:
          'التسويق بالأداء في مراكش للفنادق والرياضات: تتبع الحجوزات وتكلفة الحجز وحملات Google وMeta لزيادة الحجوزات المباشرة المربحة. فريق Hooked من الدار البيضاء.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 8. Génération de leads × Marrakech                                  */
  /* ------------------------------------------------------------------ */
  {
    service: 'agence-generation-leads',
    city: 'agence-marketing-marrakech',
    justification:
      'Intention distincte : promoteurs et agences immobilières (acheteurs marocains et étrangers) et organisateurs d’événements B2B de Marrakech qui veulent des leads qualifiés, et non des réservations hôtelières, ce qui la sépare de la page performance marketing Marrakech. Signaux : forte demande « agence + Marrakech » sur les requêtes génériques et « génération leads » dans la tranche 100 – 1 000 au niveau national. Reste à mesurer : « génération de leads Marrakech » et « lead generation agency Marrakech », déjà générées dans la base mais sans volume.',
    fr: {
      slug: 'agence-generation-leads-marrakech',
      h1: 'Agence de génération de leads à Marrakech',
      intro:
        'Des demandes qualifiées pour les promoteurs, agences immobilières et organisateurs d’événements d’entreprise de Marrakech : visites, rendez-vous, demandes de devis de séminaires, en plusieurs langues et avec un tri avant transmission à vos équipes.',
      directAnswer:
        'Hooked Agency, basée au Technopark de Casablanca, conçoit des dispositifs de génération de leads pour les entreprises de Marrakech dont la vente demande un échange : promotion et agences immobilières qui s’adressent à des acheteurs marocains, à des Marocains résidant à l’étranger et à des acheteurs étrangers, organisateurs de congrès, de séminaires et d’événements d’entreprise. Landing pages par programme ou par offre, campagnes Google, Meta et LinkedIn, qualification par formulaire et WhatsApp, puis transmission à vos commerciaux. L’équipe travaille à distance et se déplace à Marrakech quand le projet le demande ; elle n’a pas de bureau sur place.',
      aboutHooked: about.fr('Marrakech', 'génération de leads, campagnes d’acquisition et qualification des demandes'),
      localContent:
        'À Marrakech, une partie importante de l’économie repose sur des ventes à forte valeur et à cycle long, qui ne se concluent pas en ligne. L’immobilier résidentiel et les résidences secondaires attirent des acheteurs du reste du Maroc, des Marocains résidant à l’étranger et des acheteurs étrangers, qui découvrent un programme sur internet, demandent une documentation, puis planifient une visite parfois des mois plus tard. Le tourisme d’affaires est l’autre moteur : la ville accueille congrès, séminaires, voyages de motivation et événements d’entreprise, et les organisateurs reçoivent des demandes de devis d’entreprises installées à Casablanca, à Rabat ou en Europe. Dans les deux cas, le besoin n’est pas une réservation immédiate mais un contact qualifié : budget, calendrier, nombre de participants ou type de bien, langue de l’interlocuteur. Générer des leads à Marrakech, c’est donc cibler au-delà de la ville, parler plusieurs langues, filtrer les curieux sans décourager les vrais projets, et assurer une relance rapide malgré les décalages horaires. Hooked pilote ces dispositifs à distance depuis Casablanca, avec des déplacements à Marrakech pour les ateliers avec vos équipes commerciales ou la visite d’un programme.',
      localSectors: [
        { title: 'Promotion immobilière', text: 'Pages par programme, demandes de documentation et de visite, qualification du type de bien, du budget et du mode de financement.' },
        { title: 'Agences immobilières', text: 'Demandes d’estimation, de mandat et de visite, avec ciblage des acheteurs au Maroc et à l’étranger selon la langue.' },
        { title: 'Événementiel B2B et séminaires', text: 'Demandes de devis de congrès, de séminaires et d’événements d’entreprise, qualifiées par date, nombre de participants et type de prestation.' },
        { title: 'Lieux de réception et hôtels d’affaires', text: 'Leads pour la privatisation d’espaces et les journées d’étude, distincts des réservations de chambres individuelles.' },
      ],
      localProblems: [
        { title: 'Des demandes sans projet réel', text: 'Formulaires remplis par curiosité, numéros incomplets, budgets incompatibles : les commerciaux trient au lieu de vendre.' },
        { title: 'Des prospects dispersés et multilingues', text: 'Acheteurs et organisateurs écrivent depuis plusieurs pays, en plusieurs langues et à toute heure : une partie des demandes n’est jamais relancée.' },
        { title: 'Un cycle de décision long', text: 'Entre la première demande et la visite ou la signature, il peut s’écouler des mois : sans suivi, le prospect oublie ou part chez un concurrent.' },
      ],
      localSolutions: [
        { title: 'Ciblage au-delà de Marrakech', text: 'Campagnes par pays, par langue et par profil (acheteurs, MRE, décideurs d’entreprise sur LinkedIn), et exclusion des zones que vous ne servez pas.' },
        { title: 'Pages et formulaires qui qualifient', text: 'Une page par programme ou par offre événementielle, questions de qualification, bouton WhatsApp suivi et prise de rendez-vous.' },
        { title: 'Relance organisée', text: 'Notifications immédiates, messages de confirmation, séquences de relance par e-mail ou WhatsApp et statut de chaque lead dans votre CRM.' },
        { title: 'Pilotage sur les visites et les devis signés', text: 'Retour des statuts commerciaux pour optimiser les campagnes sur les visites réalisées et les devis acceptés, pas sur le volume de formulaires.' },
      ],
      faqs: [
        ...commonFaqs('fr', {
          service: 'La génération de leads',
          serviceShort: 'de génération de leads',
          city: 'Marrakech',
          proof:
            'elle conçoit les pages, produit les créations et pilote les campagnes Google, Meta et LinkedIn en interne, en français, en arabe et en anglais, et se déplace depuis Casablanca pour les ateliers avec vos commerciaux.',
        }),
        {
          question: 'Quelle différence avec votre page performance marketing à Marrakech ?',
          answer:
            'La page performance marketing traite des réservations directes pour l’hôtellerie et le tourisme : une transaction en ligne, suivie jusqu’au moteur de réservation. Cette page concerne les ventes qui passent par un échange commercial : biens immobiliers, événements d’entreprise, privatisations. L’objectif est un contact qualifié transmis à vos équipes, puis un rendez-vous, une visite ou un devis accepté.',
        },
        {
          question: 'Pouvez-vous toucher des acheteurs étrangers ou des Marocains résidant à l’étranger ?',
          answer:
            'Oui. Google, Meta et LinkedIn permettent de cibler par pays, par langue et par centres d’intérêt. L’équipe rédige et échange en français, en arabe, en darija et en anglais ; pour d’autres langues, nous prévoyons des traductions relues par vos soins ou par un traducteur. Les annonces immobilières respectent les règles de chaque plateforme.',
        },
        {
          question: 'Comment qualifier les demandes pour un programme immobilier ou un séminaire ?',
          answer:
            'Par quelques questions choisies avec vos commerciaux : type de bien et budget, ou date, nombre de participants et prestations souhaitées. Les demandes complètes sont transmises en priorité, les autres reçoivent une réponse adaptée. Les critères évoluent ensuite selon les retours de votre équipe.',
        },
        {
          question: 'Les données des prospects sont-elles protégées ?',
          answer:
            'Oui. Les campagnes tournent sur vos comptes et les contacts arrivent dans vos outils. Leur collecte et leur usage respectent la loi 09-08 : information des personnes, consentement, durée de conservation et déclarations auprès de la CNDP lorsqu’elles sont nécessaires, qui restent sous la responsabilité de votre entreprise.',
        },
        {
          question: 'Comment est fixé le budget ?',
          answer:
            'Sur devis après diagnostic. Il dépend des marchés ciblés, des langues, du nombre de programmes ou d’offres à présenter, des canaux et de l’outil de suivi des leads. Le budget publicitaire est payé directement aux plateformes depuis vos comptes, et rien n’est engagé sans votre validation écrite.',
        },
      ],
      seo: {
        title: 'Agence génération de leads Marrakech | Hooked',
        description:
          'Génération de leads à Marrakech pour l’immobilier et l’événementiel B2B : pages par programme, campagnes multilingues, qualification et relance des prospects.',
      },
    },
    en: {
      slug: 'lead-generation-agency-marrakech',
      h1: 'Lead generation agency in Marrakech',
      intro:
        'Qualified enquiries for Marrakech property developers, real estate agencies and corporate event organisers: viewings, meetings and seminar quote requests, in several languages and screened before they reach your team.',
      directAnswer:
        'Hooked Agency, based at Casablanca Technopark, builds lead generation systems for Marrakech businesses whose sales need a conversation: property developers and agencies selling to Moroccan buyers, Moroccans living abroad and foreign buyers, and organisers of conferences, seminars and corporate events. It combines landing pages per development or offer, Google, Meta and LinkedIn campaigns, qualification through forms and WhatsApp, and hand-off to your sales reps. The team works remotely and travels to Marrakech when the project requires it; it has no office there.',
      aboutHooked: about.en('Marrakech', 'lead generation, acquisition campaigns and lead qualification'),
      localContent:
        'A large part of Marrakech’s economy relies on high-value sales with long cycles that are not closed online. Residential property and second homes attract buyers from the rest of Morocco, Moroccans living abroad and foreign buyers, who discover a development online, request a brochure, then plan a viewing sometimes months later. Business tourism is the other driver: the city hosts conferences, seminars, incentive trips and corporate events, and organisers receive quote requests from companies based in Casablanca, Rabat or Europe. In both cases the need is not an instant booking but a qualified contact: budget, timing, number of attendees or type of property, and the contact’s language. Generating leads in Marrakech therefore means targeting beyond the city, speaking several languages, filtering out casual enquiries without discouraging real projects, and following up quickly despite time differences. Hooked runs these systems remotely from Casablanca, travelling to Marrakech for workshops with your sales team or to visit a development.',
      localSectors: [
        { title: 'Property development', text: 'Pages per development, brochure and viewing requests, qualification of property type, budget and financing.' },
        { title: 'Real estate agencies', text: 'Valuation, listing and viewing requests, with buyers targeted in Morocco and abroad by language.' },
        { title: 'B2B events and seminars', text: 'Quote requests for conferences, seminars and corporate events, qualified by date, number of attendees and services required.' },
        { title: 'Event venues and business hotels', text: 'Leads for venue hire and study days, kept separate from individual room bookings.' },
      ],
      localProblems: [
        { title: 'Enquiries without a real project', text: 'Forms filled out of curiosity, incomplete numbers, mismatched budgets: sales reps sort instead of selling.' },
        { title: 'Scattered, multilingual prospects', text: 'Buyers and organisers write from several countries, in several languages and at all hours: some enquiries are never followed up.' },
        { title: 'A long decision cycle', text: 'Months can pass between the first enquiry and the viewing or contract: without follow-up, prospects forget or go to a competitor.' },
      ],
      localSolutions: [
        { title: 'Targeting beyond Marrakech', text: 'Campaigns by country, language and profile (buyers, Moroccans abroad, corporate decision-makers on LinkedIn), excluding areas you do not serve.' },
        { title: 'Pages and forms that qualify', text: 'One page per development or event offer, qualification questions, a tracked WhatsApp button and meeting booking.' },
        { title: 'Organised follow-up', text: 'Instant notifications, confirmation messages, email or WhatsApp follow-up sequences and each lead’s status in your CRM.' },
        { title: 'Managed on viewings and signed quotes', text: 'Sales statuses fed back so campaigns optimise for completed viewings and accepted quotes, not form volume.' },
      ],
      faqs: [
        ...commonFaqs('en', {
          service: 'Lead generation',
          serviceShort: 'lead generation',
          city: 'Marrakech',
          proof:
            'it designs the pages, produces the creatives and runs Google, Meta and LinkedIn campaigns in-house, in French, Arabic and English, and travels from Casablanca for workshops with your sales team.',
        }),
        {
          question: 'How does this page differ from your Marrakech performance marketing page?',
          answer:
            'The performance marketing page covers direct bookings for hotels and tourism: an online transaction tracked up to the booking engine. This page covers sales that go through a conversation: property, corporate events, venue hire. The goal is a qualified contact passed to your team, followed by a meeting, a viewing or an accepted quote.',
        },
        {
          question: 'Can you reach foreign buyers or Moroccans living abroad?',
          answer:
            'Yes. Google, Meta and LinkedIn allow targeting by country, language and interests. The team writes and talks in French, Arabic, Darija and English; for other languages we plan translations reviewed by you or by a translator. Property ads follow each platform’s rules.',
        },
        {
          question: 'How do you qualify enquiries for a development or a seminar?',
          answer:
            'With a few questions chosen with your sales reps: property type and budget, or date, number of attendees and services required. Complete enquiries are passed on first, others receive a suitable reply. Criteria then evolve based on your team’s feedback.',
        },
        {
          question: 'Is prospect data protected?',
          answer:
            'Yes. Campaigns run on your accounts and contacts land in your tools. Collection and use comply with Moroccan law 09-08: informing people, consent, retention periods and CNDP declarations where required, which remain your company’s responsibility.',
        },
        {
          question: 'How is the budget set?',
          answer:
            'Through a quote after a diagnosis. It depends on the target markets, languages, number of developments or offers to present, channels and lead tracking tool. Ad spend is paid directly to the platforms from your accounts, and nothing is committed without your written approval.',
        },
      ],
      seo: {
        title: 'Lead generation agency in Marrakech | Hooked',
        description:
          'Lead generation in Marrakech for real estate and B2B events: pages per development, multilingual campaigns, lead qualification and follow-up. Team from Casablanca.',
      },
    },
    ar: {
      slug: 'وكالة-توليد-العملاء-المحتملين-مراكش',
      h1: 'وكالة توليد العملاء المحتملين في مراكش',
      intro:
        'طلبات مؤهلة للمنعشين العقاريين والوكالات العقارية ومنظمي تظاهرات الشركات في مراكش: زيارات ومواعيد وطلبات عروض أسعار للندوات، بعدة لغات ومع فرز قبل وصولها إلى فرقك.',
      directAnswer:
        'تصمم Hooked Agency، التي يوجد مقرها في تكنوبارك الدار البيضاء، منظومات لتوليد العملاء المحتملين لشركات مراكش التي يتطلب البيع لديها تواصلا مباشرا: المنعشون والوكالات العقارية الذين يتوجهون إلى مشترين مغاربة وإلى مغاربة العالم وإلى مشترين أجانب، ومنظمو المؤتمرات والندوات وتظاهرات الشركات. صفحات هبوط لكل مشروع أو عرض، وحملات Google وMeta وLinkedIn، وتأهيل عبر النماذج وواتساب، ثم تسليم الطلبات لفريق المبيعات. يعمل الفريق عن بعد ويتنقل إلى مراكش عندما يتطلب المشروع ذلك، وليس له مكتب هناك.',
      aboutHooked: about.ar('مراكش', 'توليد العملاء المحتملين وحملات الاستقطاب وتأهيل الطلبات'),
      localContent:
        'يقوم جزء مهم من اقتصاد مراكش على مبيعات ذات قيمة مرتفعة ودورة طويلة لا تحسم عبر الإنترنت. فالعقار السكني والإقامات الثانوية يجذبان مشترين من باقي مدن المغرب ومن مغاربة العالم ومن الأجانب، يكتشفون المشروع على الإنترنت ويطلبون وثائقه ثم يبرمجون زيارة قد تأتي بعد أشهر. أما المحرك الآخر فهو سياحة الأعمال: تستضيف المدينة مؤتمرات وندوات ورحلات تحفيزية وتظاهرات للشركات، ويتلقى المنظمون طلبات عروض أسعار من شركات في الدار البيضاء أو الرباط أو أوروبا. وفي الحالتين، لا تكون الحاجة حجزا فوريا بل اتصالا مؤهلا: الميزانية والتوقيت وعدد المشاركين أو نوع العقار ولغة المخاطب. لذلك يعني توليد العملاء المحتملين في مراكش الاستهداف خارج حدود المدينة، والتواصل بعدة لغات، وفرز الطلبات غير الجدية دون تنفير أصحاب المشاريع الحقيقية، وضمان متابعة سريعة رغم فارق التوقيت. تدير Hooked هذه المنظومات عن بعد من الدار البيضاء، مع التنقل إلى مراكش لورشات مع فرقكم التجارية أو لزيارة مشروع.',
      localSectors: [
        { title: 'الإنعاش العقاري', text: 'صفحات لكل مشروع، وطلبات الوثائق والزيارات، وتأهيل نوع العقار والميزانية وطريقة التمويل.' },
        { title: 'الوكالات العقارية', text: 'طلبات التقييم والتفويض والزيارة، مع استهداف المشترين داخل المغرب وخارجه حسب اللغة.' },
        { title: 'تظاهرات الشركات والندوات', text: 'طلبات عروض أسعار للمؤتمرات والندوات وتظاهرات الشركات، مؤهلة حسب التاريخ وعدد المشاركين ونوع الخدمات.' },
        { title: 'فضاءات الاستقبال وفنادق الأعمال', text: 'طلبات لكراء الفضاءات وأيام الدراسة، منفصلة عن حجوزات الغرف الفردية.' },
      ],
      localProblems: [
        { title: 'طلبات بدون مشروع حقيقي', text: 'نماذج تملأ بدافع الفضول وأرقام ناقصة وميزانيات غير ملائمة: يقضي فريق المبيعات وقته في الفرز بدل البيع.' },
        { title: 'عملاء متفرقون ومتعددو اللغات', text: 'يكتب المشترون والمنظمون من عدة بلدان وبعدة لغات وفي كل الأوقات: جزء من الطلبات لا تتم متابعته أبدا.' },
        { title: 'دورة قرار طويلة', text: 'قد تمر أشهر بين الطلب الأول والزيارة أو التوقيع: بدون متابعة ينسى العميل أو يتجه إلى منافس.' },
      ],
      localSolutions: [
        { title: 'استهداف يتجاوز مراكش', text: 'حملات حسب البلد واللغة والفئة (مشترون ومغاربة العالم وأصحاب القرار في الشركات على LinkedIn)، مع استبعاد المناطق التي لا تخدمونها.' },
        { title: 'صفحات ونماذج تؤهل الطلبات', text: 'صفحة لكل مشروع أو عرض تظاهرات، وأسئلة تأهيل، وزر واتساب متتبع، وحجز مواعيد.' },
        { title: 'متابعة منظمة', text: 'إشعارات فورية ورسائل تأكيد وسلاسل متابعة عبر البريد الإلكتروني أو واتساب، وحالة كل طلب في نظام إدارة العملاء.' },
        { title: 'إدارة على أساس الزيارات والعروض الموقعة', text: 'إرجاع الحالات التجارية لتحسين الحملات على أساس الزيارات المنجزة والعروض المقبولة، لا على عدد النماذج.' },
      ],
      faqs: [
        ...commonFaqs('ar', {
          service: 'توليد العملاء المحتملين',
          serviceShort: 'توليد العملاء المحتملين',
          city: 'مراكش',
          proof:
            'تصمم الصفحات وتنتج المواد الإبداعية وتدير حملات Google وMeta وLinkedIn داخليا بالفرنسية والعربية والإنجليزية، ويتنقل فريقها من الدار البيضاء لعقد ورشات مع فريق مبيعاتك.',
        }),
        {
          question: 'ما الفرق بين هذه الصفحة وصفحة التسويق بالأداء في مراكش؟',
          answer:
            'تعالج صفحة التسويق بالأداء الحجوزات المباشرة للفندقة والسياحة: معاملة عبر الإنترنت تتبع حتى محرك الحجز. أما هذه الصفحة فتخص المبيعات التي تمر عبر تواصل تجاري: العقار وتظاهرات الشركات وكراء الفضاءات. والهدف هو اتصال مؤهل يسلم لفرقكم، ثم موعد أو زيارة أو عرض سعر مقبول.',
        },
        {
          question: 'هل يمكنكم الوصول إلى مشترين أجانب أو إلى مغاربة العالم؟',
          answer:
            'نعم. تتيح Google وMeta وLinkedIn الاستهداف حسب البلد واللغة والاهتمامات. يكتب الفريق ويتواصل بالفرنسية والعربية والدارجة والإنجليزية، وبالنسبة للغات أخرى نعتمد ترجمات تراجعونها أنتم أو مترجم مختص. وتحترم الإعلانات العقارية قواعد كل منصة.',
        },
        {
          question: 'كيف يتم تأهيل الطلبات الخاصة بمشروع عقاري أو بندوة؟',
          answer:
            'ببضعة أسئلة نختارها مع فريق مبيعاتكم: نوع العقار والميزانية، أو التاريخ وعدد المشاركين والخدمات المطلوبة. تسلم الطلبات المكتملة بالأولوية، وتتلقى الطلبات الأخرى ردا مناسبا. ثم تتطور المعايير حسب ملاحظات فريقكم.',
        },
        {
          question: 'هل معطيات العملاء المحتملين محمية؟',
          answer:
            'نعم. تشتغل الحملات على حساباتكم وتصل الاتصالات إلى أدواتكم. ويحترم جمعها واستعمالها القانون 09-08: إخبار الأشخاص والموافقة ومدة الحفظ والتصريح لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي عند الحاجة، وهو من مسؤولية شركتكم.',
        },
        {
          question: 'كيف تحدد الميزانية؟',
          answer:
            'بعرض سعر بعد التشخيص. تتوقف على الأسواق المستهدفة واللغات وعدد المشاريع أو العروض والقنوات وأداة تتبع الطلبات. تدفع ميزانية الإعلانات مباشرة للمنصات من حساباتكم، ولا يتم الالتزام بأي شيء دون موافقتكم الكتابية.',
        },
      ],
      seo: {
        title: 'وكالة توليد العملاء المحتملين في مراكش | Hooked',
        description:
          'توليد العملاء المحتملين في مراكش للعقار وتظاهرات الشركات: صفحات لكل مشروع وحملات متعددة اللغات وتأهيل الطلبات ومتابعتها. فريق Hooked من الدار البيضاء.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 9. Création de chatbot IA × Marrakech                               */
  /* ------------------------------------------------------------------ */
  {
    service: 'creation-chatbot-ia',
    city: 'agence-marketing-marrakech',
    justification:
      'Intention distincte : un assistant conversationnel multilingue sur le site et WhatsApp pour répondre aux voyageurs (disponibilités, transferts, services) et passer la main à l’équipe, besoin propre à l’hôtellerie et au tourisme de Marrakech. Signaux : « création chatbot » dans la tranche 10 – 100 au niveau national et demande « agence + Marrakech » la plus forte de la base. Reste à mesurer : « création chatbot Marrakech » et « AI chatbot development Marrakech », générées dans la base mais sans volume.',
    fr: {
      slug: 'creation-chatbot-ia-marrakech',
      h1: 'Création de chatbot IA à Marrakech pour l’accueil des voyageurs',
      intro:
        'Un assistant conversationnel multilingue sur votre site et sur WhatsApp pour répondre aux voyageurs qui contactent votre hôtel, votre riad ou votre activité à Marrakech, à toute heure, et passer la main à votre équipe quand il le faut.',
      directAnswer:
        'Hooked Agency, basée au Technopark de Casablanca, crée des chatbots IA pour les établissements touristiques de Marrakech : hôtels, riads, maisons d’hôtes, restaurants, spas, agences d’excursions et de transferts. L’assistant répond aux questions fréquentes des voyageurs (accès, horaires, services, transferts, conditions), collecte les demandes de réservation et les transmet à la réception, en français, en anglais et en arabe, avec d’autres langues possibles après validation. Il s’appuie uniquement sur une base de connaissances validée par vous. L’équipe travaille à distance et se déplace à Marrakech pour l’atelier de cadrage si besoin ; elle n’a pas de bureau sur place.',
      aboutHooked: about.fr('Marrakech', 'création de chatbots IA pour site web et WhatsApp, automatisation des réponses et qualification des demandes'),
      localContent:
        'Les établissements touristiques de Marrakech reçoivent chaque jour des messages de voyageurs qui écrivent depuis l’étranger, souvent en dehors des heures de bureau à cause du décalage horaire, et dans des langues différentes : français, anglais, espagnol, arabe, parfois d’autres encore. Les questions se répètent : comment rejoindre un riad dans la médina quand les voitures ne peuvent pas y entrer, à quelle heure se font l’arrivée et le départ, comment organiser un transfert depuis l’aéroport, quelles excursions proposer vers l’Atlas ou le désert, si le petit-déjeuner ou le hammam sont inclus. Pour une petite équipe de réception, répondre à tout, sur le site, sur WhatsApp et sur Instagram, tout en accueillant les clients présents, est difficile ; une réponse tardive peut faire perdre une réservation. Un chatbot bien conçu prend en charge ces questions récurrentes, recueille les informations utiles (dates, nombre de personnes, besoin de transfert) et transmet la demande à un humain pour la confirmation. Il ne remplace pas l’hospitalité de l’équipe : il lui libère du temps. Hooked conçoit l’assistant à distance depuis Casablanca, avec des tests réalisés à partir de vraies questions de vos clients et un atelier sur place quand le projet le justifie.',
      localSectors: [
        { title: 'Hôtels, riads et maisons d’hôtes', text: 'Accès, arrivée et départ, services, conditions d’annulation et demandes de réservation transmises à la réception.' },
        { title: 'Agences d’excursions et de transferts', text: 'Présentation des circuits, points de rendez-vous, informations pratiques et collecte des demandes de devis.' },
        { title: 'Restaurants et spas', text: 'Horaires, menus, soins proposés et demandes de réservation, avec transfert vers l’équipe pour la confirmation.' },
        { title: 'Lieux d’événements', text: 'Premières réponses aux organisateurs et aux invités : accès, capacités annoncées par vos soins, logistique et contact.' },
      ],
      localProblems: [
        { title: 'Des messages à toute heure et dans toutes les langues', text: 'Les voyageurs écrivent depuis plusieurs fuseaux horaires et en plusieurs langues : une partie attend une réponse jusqu’au lendemain.' },
        { title: 'Une réception occupée par les mêmes questions', text: 'Itinéraire, horaires, transferts, petit-déjeuner : les mêmes réponses sont tapées chaque jour au détriment des clients présents.' },
        { title: 'Des informations dispersées', text: 'Site, WhatsApp, Instagram et e-mail donnent parfois des réponses différentes, ce qui crée des malentendus à l’arrivée.' },
      ],
      localSolutions: [
        { title: 'Assistant sur le site et sur WhatsApp', text: 'Un même assistant sur votre site et sur WhatsApp Business, avec des réponses cohérentes et un historique partagé.' },
        { title: 'Base de connaissances de l’établissement', text: 'Accès, plans, horaires, services, conditions et excursions rédigés et validés avec vous, mis à jour à chaque saison.' },
        { title: 'Réponses dans la langue du voyageur', text: 'Français, anglais et arabe testés par l’équipe ; autres langues ajoutées avec une relecture par un locuteur.' },
        { title: 'Relais vers la réception', text: 'Demandes de réservation, réclamations et cas sensibles transmis à un humain avec le résumé de la conversation.' },
      ],
      faqs: [
        ...commonFaqs('fr', {
          service: 'La création de chatbots IA',
          serviceShort: 'de création de chatbot IA',
          city: 'Marrakech',
          proof:
            'elle conçoit l’assistant, sa base de connaissances et son intégration au site et à WhatsApp avec sa propre équipe, teste les réponses à partir de vraies questions de voyageurs et prévoit toujours un relais vers votre réception.',
        }),
        {
          question: 'Le chatbot peut-il répondre en espagnol ou dans d’autres langues ?',
          answer:
            'Les modèles d’IA actuels comprennent et rédigent dans de nombreuses langues. L’équipe Hooked teste elle-même le français, l’anglais, l’arabe et la darija. Pour l’espagnol ou d’autres langues de vos voyageurs, nous prévoyons une relecture des réponses clés par un locuteur, de votre équipe ou externe, avant la mise en ligne.',
        },
        {
          question: 'Le chatbot peut-il confirmer une réservation ?',
          answer:
            'Seulement s’il est relié à des disponibilités à jour, par exemple via votre moteur de réservation lorsque celui-ci le permet. Sinon, l’assistant recueille la demande (dates, nombre de personnes, transfert) et la transmet à la réception, qui confirme. Il n’annonce jamais une disponibilité ou un tarif qu’il ne connaît pas.',
        },
        {
          question: 'Que se passe-t-il quand un voyageur veut parler à quelqu’un ?',
          answer:
            'Il peut le demander à tout moment. La conversation est transmise à votre équipe avec son historique, selon les horaires et les règles que vous définissez. Les réclamations, les urgences et les questions sensibles sont orientées vers un humain dès le départ.',
        },
        {
          question: 'Comment sont protégées les données des voyageurs ?',
          answer:
            'L’assistant ne collecte que les informations nécessaires à la demande et informe l’utilisateur, conformément à la loi 09-08. Nous déconseillons de recueillir des copies de documents d’identité par le chatbot. Nous vous aidons à préparer les mentions d’information ; les déclarations auprès de la CNDP restent sous votre responsabilité.',
        },
        {
          question: 'Comment est fixé le budget d’un chatbot ?',
          answer:
            'Sur devis après diagnostic. Il dépend du nombre de canaux, des langues, du volume d’informations à structurer, des connexions éventuelles (moteur de réservation, CRM, agenda) et du suivi souhaité après le lancement. Les abonnements à des outils tiers sont présentés à part et souscrits à votre nom après votre accord.',
        },
      ],
      seo: {
        title: 'Création chatbot IA Marrakech : site, WhatsApp | Hooked',
        description:
          'Création de chatbot IA à Marrakech pour hôtels, riads et activités : assistant multilingue sur site et WhatsApp, réponses aux voyageurs, relais vers la réception.',
      },
    },
    en: {
      slug: 'ai-chatbot-development-marrakech',
      h1: 'AI chatbot development in Marrakech for guest messaging',
      intro:
        'A multilingual chat assistant on your website and WhatsApp that answers travellers contacting your Marrakech hotel, riad or activity at any hour, and hands over to your team when needed.',
      directAnswer:
        'Hooked Agency, based at Casablanca Technopark, builds AI chatbots for Marrakech tourism businesses: hotels, riads, guesthouses, restaurants, spas, excursion and transfer companies. The assistant answers travellers’ frequent questions (directions, times, services, transfers, policies), collects booking requests and passes them to reception, in French, English and Arabic, with other languages possible after review. It relies only on a knowledge base you approve. The team works remotely and can travel to Marrakech for the scoping workshop; it has no office there.',
      aboutHooked: about.en('Marrakech', 'AI chatbots for websites and WhatsApp, automated replies and enquiry qualification'),
      localContent:
        'Marrakech tourism businesses receive messages every day from travellers writing from abroad, often outside office hours because of time differences, and in different languages: French, English, Spanish, Arabic and sometimes others. The questions repeat: how to reach a riad in the medina where cars cannot enter, check-in and check-out times, how to arrange an airport transfer, which trips to offer to the Atlas or the desert, whether breakfast or the hammam is included. For a small front-office team, answering everything on the website, WhatsApp and Instagram while looking after guests on site is hard, and a late reply can cost a booking. A well-designed chatbot handles these recurring questions, collects useful details (dates, number of guests, transfer needs) and passes the request to a person for confirmation. It does not replace the team’s hospitality; it frees up their time. Hooked designs the assistant remotely from Casablanca, tests it with real questions from your guests and runs an on-site workshop when the project justifies it.',
      localSectors: [
        { title: 'Hotels, riads and guesthouses', text: 'Directions, check-in and check-out, services, cancellation policy and booking requests passed to reception.' },
        { title: 'Excursion and transfer companies', text: 'Tour descriptions, meeting points, practical information and quote request collection.' },
        { title: 'Restaurants and spas', text: 'Opening hours, menus, treatments and booking requests, handed to the team for confirmation.' },
        { title: 'Event venues', text: 'First answers for organisers and guests: access, capacities you specify, logistics and contact details.' },
      ],
      localProblems: [
        { title: 'Messages at all hours in every language', text: 'Travellers write from several time zones and in several languages: some wait until the next day for an answer.' },
        { title: 'Reception tied up by the same questions', text: 'Directions, times, transfers, breakfast: the same answers are typed every day at the expense of guests on site.' },
        { title: 'Scattered information', text: 'Website, WhatsApp, Instagram and email sometimes give different answers, causing misunderstandings on arrival.' },
      ],
      localSolutions: [
        { title: 'Assistant on your website and WhatsApp', text: 'One assistant on your website and WhatsApp Business, with consistent answers and a shared history.' },
        { title: 'Property knowledge base', text: 'Directions, maps, times, services, policies and excursions written and approved with you, updated every season.' },
        { title: 'Replies in the traveller’s language', text: 'French, English and Arabic tested by the team; other languages added with review by a native speaker.' },
        { title: 'Hand-off to reception', text: 'Booking requests, complaints and sensitive cases passed to a person with a summary of the conversation.' },
      ],
      faqs: [
        ...commonFaqs('en', {
          service: 'Chatbot development',
          serviceShort: 'chatbot development',
          city: 'Marrakech',
          proof:
            'it designs the assistant, its knowledge base and its website and WhatsApp integration with its own team, tests replies against real traveller questions and always plans a hand-off to your reception.',
        }),
        {
          question: 'Can the chatbot answer in Spanish or other languages?',
          answer:
            'Current AI models understand and write in many languages. The Hooked team itself tests French, English, Arabic and Darija. For Spanish or other languages your guests use, we have key answers reviewed by a native speaker, from your team or external, before launch.',
        },
        {
          question: 'Can the chatbot confirm a booking?',
          answer:
            'Only if it is connected to up-to-date availability, for example through your booking engine where it allows this. Otherwise, the assistant collects the request (dates, number of guests, transfer) and passes it to reception, which confirms. It never announces availability or a rate it does not know.',
        },
        {
          question: 'What happens when a traveller wants to talk to a person?',
          answer:
            'They can ask at any time. The conversation is passed to your team with its history, according to the hours and rules you set. Complaints, emergencies and sensitive questions go to a person from the start.',
        },
        {
          question: 'How is guest data protected?',
          answer:
            'The assistant only collects what the request needs and informs the user, in line with Moroccan law 09-08. We advise against collecting copies of identity documents through the chatbot. We help you prepare the information notices; CNDP declarations remain your responsibility.',
        },
        {
          question: 'How is the budget for a chatbot set?',
          answer:
            'Through a quote after a diagnosis. It depends on the number of channels, languages, the amount of information to structure, any connections (booking engine, CRM, calendar) and the follow-up you want after launch. Third-party tool subscriptions are listed separately and taken out in your name after your approval.',
        },
      ],
      seo: {
        title: 'AI chatbot development in Marrakech | Hooked',
        description:
          'AI chatbot development in Marrakech for hotels, riads and activities: multilingual assistant on your website and WhatsApp, guest answers and hand-off to reception.',
      },
    },
    ar: {
      slug: 'إنشاء-روبوت-محادثة-مراكش',
      h1: 'إنشاء روبوت محادثة بالذكاء الاصطناعي في مراكش لاستقبال المسافرين',
      intro:
        'مساعد محادثة متعدد اللغات على موقعك وعلى واتساب يجيب المسافرين الذين يتواصلون مع فندقك أو رياضك أو نشاطك في مراكش في أي وقت، ويحول المحادثة إلى فريقك عند الحاجة.',
      directAnswer:
        'تنشئ Hooked Agency، التي يوجد مقرها في تكنوبارك الدار البيضاء، روبوتات محادثة بالذكاء الاصطناعي للمؤسسات السياحية في مراكش: الفنادق والرياضات ودور الضيافة والمطاعم والمنتجعات الصحية ووكالات الرحلات والنقل. يجيب المساعد عن الأسئلة المتكررة للمسافرين (الوصول والمواعيد والخدمات والنقل والشروط)، ويجمع طلبات الحجز ويحيلها إلى الاستقبال، بالفرنسية والإنجليزية والعربية، مع إمكانية إضافة لغات أخرى بعد المراجعة. ويعتمد فقط على قاعدة معارف تصادقون عليها. يعمل الفريق عن بعد ويمكنه التنقل إلى مراكش لورشة التأطير، وليس له مكتب هناك.',
      aboutHooked: about.ar('مراكش', 'إنشاء روبوتات المحادثة بالذكاء الاصطناعي للمواقع وواتساب وأتمتة الردود وتأهيل الطلبات'),
      localContent:
        'تتلقى المؤسسات السياحية في مراكش يوميا رسائل من مسافرين يكتبون من الخارج، وغالبا خارج أوقات العمل بسبب فارق التوقيت، وبلغات مختلفة: الفرنسية والإنجليزية والإسبانية والعربية وأحيانا غيرها. والأسئلة تتكرر: كيف أصل إلى رياض داخل المدينة العتيقة حيث لا تدخل السيارات، وما مواعيد الوصول والمغادرة، وكيف أرتب النقل من المطار، وما الرحلات المقترحة نحو الأطلس أو الصحراء، وهل الفطور أو الحمام مشمولان. بالنسبة لفريق استقبال صغير، يصعب الرد على كل شيء في الموقع وواتساب وInstagram مع العناية بالنزلاء الحاضرين، وقد يكلف الرد المتأخر حجزا. يتكفل روبوت المحادثة المصمم جيدا بهذه الأسئلة المتكررة، ويجمع المعلومات المفيدة (التواريخ وعدد الأشخاص والحاجة إلى النقل)، ثم يحيل الطلب إلى شخص من الفريق للتأكيد. فهو لا يعوض كرم ضيافة الفريق، بل يوفر له الوقت. تصمم Hooked المساعد عن بعد من الدار البيضاء، وتختبره بأسئلة حقيقية من نزلائكم، وتنظم ورشة في عين المكان عندما يبرر المشروع ذلك.',
      localSectors: [
        { title: 'الفنادق والرياضات ودور الضيافة', text: 'طريقة الوصول ومواعيد الدخول والمغادرة والخدمات وشروط الإلغاء وطلبات الحجز المحالة إلى الاستقبال.' },
        { title: 'وكالات الرحلات والنقل', text: 'تقديم الجولات ونقاط اللقاء والمعلومات العملية وجمع طلبات عروض الأسعار.' },
        { title: 'المطاعم والمنتجعات الصحية', text: 'المواعيد وقوائم الطعام والعلاجات المقترحة وطلبات الحجز، مع تحويلها إلى الفريق للتأكيد.' },
        { title: 'فضاءات التظاهرات', text: 'ردود أولية للمنظمين والمدعوين: الوصول والطاقة الاستيعابية التي تحددونها واللوجستيك وبيانات الاتصال.' },
      ],
      localProblems: [
        { title: 'رسائل في كل وقت وبكل اللغات', text: 'يكتب المسافرون من مناطق زمنية مختلفة وبعدة لغات: بعضهم ينتظر الرد حتى اليوم الموالي.' },
        { title: 'استقبال منشغل بنفس الأسئلة', text: 'الطريق والمواعيد والنقل والفطور: نفس الأجوبة تكتب يوميا على حساب النزلاء الحاضرين.' },
        { title: 'معلومات متفرقة', text: 'يعطي الموقع وواتساب وInstagram والبريد الإلكتروني أحيانا أجوبة مختلفة، مما يخلق سوء فهم عند الوصول.' },
      ],
      localSolutions: [
        { title: 'مساعد على الموقع وواتساب', text: 'مساعد واحد على موقعك وعلى WhatsApp Business، بأجوبة منسجمة وسجل محادثات مشترك.' },
        { title: 'قاعدة معارف خاصة بالمؤسسة', text: 'طريقة الوصول والخرائط والمواعيد والخدمات والشروط والرحلات، تحرر وتعتمد معكم وتحدث كل موسم.' },
        { title: 'أجوبة بلغة المسافر', text: 'الفرنسية والإنجليزية والعربية يختبرها الفريق، ولغات أخرى تضاف بعد مراجعتها من متحدث أصلي.' },
        { title: 'تحويل إلى الاستقبال', text: 'طلبات الحجز والشكايات والحالات الحساسة تحال إلى شخص من الفريق مع ملخص المحادثة.' },
      ],
      faqs: [
        ...commonFaqs('ar', {
          service: 'إنشاء روبوتات المحادثة بالذكاء الاصطناعي',
          serviceShort: 'إنشاء روبوتات المحادثة',
          city: 'مراكش',
          proof:
            'تصمم المساعد وقاعدة معارفه وربطه بالموقع وواتساب بفريقها الخاص، وتختبر الأجوبة بأسئلة حقيقية من المسافرين، وتضمن دائما تحويل المحادثة إلى الاستقبال.',
        }),
        {
          question: 'هل يمكن لروبوت المحادثة الرد بالإسبانية أو بلغات أخرى؟',
          answer:
            'تفهم نماذج الذكاء الاصطناعي الحالية لغات كثيرة وتكتب بها. يختبر فريق Hooked بنفسه الفرنسية والإنجليزية والعربية والدارجة. أما الإسبانية أو اللغات الأخرى التي يستعملها نزلاؤكم، فنعتمد مراجعة الأجوبة الأساسية من طرف متحدث أصلي، من فريقكم أو من خارجه، قبل الإطلاق.',
        },
        {
          question: 'هل يمكن لروبوت المحادثة تأكيد حجز؟',
          answer:
            'فقط إذا كان مرتبطا بتوفر محين للغرف، مثلا عبر محرك الحجز عندما يسمح بذلك. وإلا فإن المساعد يجمع الطلب (التواريخ وعدد الأشخاص والنقل) ويحيله إلى الاستقبال الذي يؤكده. ولا يعلن أبدا عن توفر أو سعر لا يعرفه.',
        },
        {
          question: 'ماذا يحدث عندما يريد المسافر التحدث مع شخص؟',
          answer:
            'يمكنه طلب ذلك في أي لحظة. تحال المحادثة إلى فريقكم مع سجلها، حسب المواعيد والقواعد التي تحددونها. وتوجه الشكايات والحالات المستعجلة والأسئلة الحساسة إلى شخص من الفريق منذ البداية.',
        },
        {
          question: 'كيف تحمى معطيات المسافرين؟',
          answer:
            'لا يجمع المساعد إلا المعلومات الضرورية للطلب ويخبر المستعمل بذلك، وفق القانون 09-08. ولا ننصح بجمع نسخ من وثائق الهوية عبر روبوت المحادثة. نساعدكم في إعداد نصوص الإخبار، ويبقى التصريح لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي من مسؤوليتكم.',
        },
        {
          question: 'كيف تحدد ميزانية روبوت المحادثة؟',
          answer:
            'بعرض سعر بعد التشخيص. تتوقف على عدد القنوات واللغات وحجم المعلومات المراد تنظيمها والربط المحتمل (محرك الحجز، نظام إدارة العملاء، الأجندة) والمتابعة المطلوبة بعد الإطلاق. وتعرض اشتراكات الأدوات الخارجية بشكل منفصل وتبرم باسمكم بعد موافقتكم.',
        },
      ],
      seo: {
        title: 'إنشاء روبوت محادثة بالذكاء الاصطناعي في مراكش | Hooked',
        description:
          'إنشاء روبوت محادثة بالذكاء الاصطناعي في مراكش للفنادق والرياضات والأنشطة: مساعد متعدد اللغات على الموقع وواتساب للرد على المسافرين وتحويلهم إلى الاستقبال.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 10. Développement web sur mesure × Tanger                           */
  /* ------------------------------------------------------------------ */
  {
    service: 'developpement-web-sur-mesure',
    city: 'agence-marketing-tanger',
    justification:
      'Intention distincte : outils B2B pour la logistique et l’industrie de Tanger (suivi d’expéditions, demandes de cotation, portails clients et transporteurs, connexions API avec les outils existants), différente d’un site vitrine et des pages SEO ou communication de Tanger. Signaux : « développement web » dans la tranche 100 – 1 000 au niveau national et « agence marketing digital Tanger » en 100 – 1 000. Reste à mesurer : aucune requête « développement web sur mesure + Tanger » n’existe dans la base, il faut créer et mesurer ces variantes avant publication.',
    fr: {
      slug: 'developpement-web-sur-mesure-tanger',
      h1: 'Développement web sur mesure à Tanger pour la logistique et l’industrie',
      intro:
        'Applications web et portails B2B pour les transitaires, transporteurs, logisticiens et industriels de Tanger : suivi d’expéditions, demandes de cotation, espaces clients et transporteurs, connectés à vos outils existants.',
      directAnswer:
        'Hooked Agency, basée au Technopark de Casablanca, développe des applications web sur mesure pour les entreprises de logistique, de transport et d’industrie de Tanger : portails de suivi d’expéditions, formulaires de demande de cotation structurés, espaces clients et partenaires, outils internes de planification et intégrations API avec un ERP, un TMS ou un CRM. Chaque projet part d’un cadrage avec vos équipes d’exploitation et avance par versions testables. L’équipe travaille à distance, se déplace à Tanger pour les ateliers de cadrage et de recette, et n’a pas de bureau sur place.',
      aboutHooked: about.fr('Tanger', 'développement d’applications web, portails B2B et intégrations API'),
      localContent:
        'Tanger est devenue une plateforme industrielle et logistique tournée vers l’export, portée par le port de Tanger Med, ses zones d’activités et ses zones d’accélération industrielle, la filière automobile, le textile et la sous-traitance. Dans cet environnement, une grande partie du travail quotidien consiste à échanger des informations avec des clients, des transporteurs, des transitaires et des donneurs d’ordre souvent situés en Europe : où en est une expédition, quel document manque, quel prix pour tel flux, quelle capacité disponible la semaine prochaine. Ces échanges passent encore souvent par des e-mails, des appels et des tableurs partagés, avec des ressaisies et des erreurs. Une application web sur mesure peut centraliser ces informations : portail où le client suit ses dossiers et télécharge ses documents, formulaire de cotation qui recueille d’emblée les bonnes données (origine, destination, type de marchandise, conditionnement), espace transporteurs, tableau de bord interne. L’enjeu n’est pas de remplacer votre ERP ou votre TMS, mais de les compléter et de les connecter quand ils le permettent. Hooked mène ces projets à distance depuis Casablanca, avec des démonstrations en visioconférence et des déplacements à Tanger pour comprendre vos flux sur le terrain et animer la recette.',
      localSectors: [
        { title: 'Transit et commission en douane', text: 'Portail clients pour le suivi des dossiers, le dépôt et le téléchargement de documents, et les notifications d’étape.' },
        { title: 'Transport et logistique', text: 'Demandes de cotation structurées, espace transporteurs, planification des enlèvements et suivi des expéditions.' },
        { title: 'Industrie et sous-traitance', text: 'Portails donneurs d’ordre, suivi des commandes et des lots, gestion documentaire qualité et outils internes de production.' },
        { title: 'Entreposage', text: 'Espaces clients pour consulter les stocks, demander une préparation ou un enlèvement, et suivre les opérations.' },
      ],
      localProblems: [
        { title: 'Des échanges dispersés', text: 'Statuts, documents et cotations circulent par e-mail, téléphone et tableurs : les informations se perdent et les clients relancent.' },
        { title: 'Des demandes de cotation incomplètes', text: 'Il faut plusieurs allers-retours pour obtenir les données nécessaires avant de chiffrer, ce qui retarde la réponse aux prospects.' },
        { title: 'Des outils qui ne se parlent pas', text: 'ERP, TMS, CRM et fichiers internes fonctionnent en silos : les équipes ressaisissent les mêmes données plusieurs fois.' },
      ],
      localSolutions: [
        { title: 'Cadrage avec vos équipes d’exploitation', text: 'Cartographie des flux d’information, des utilisateurs et des priorités, en atelier à Tanger ou en visioconférence.' },
        { title: 'Portails clients et partenaires', text: 'Accès par rôle, suivi des dossiers, documents, notifications et interface en français, anglais ou arabe, et en espagnol si vos partenaires l’exigent.' },
        { title: 'Intégrations API', text: 'Connexion à votre ERP, TMS ou CRM lorsqu’ils disposent d’une API ou d’exports, pour éviter les ressaisies.' },
        { title: 'Livraison par versions et maintenance', text: 'Une première version centrée sur l’essentiel, des démonstrations régulières, puis des évolutions, l’hébergement et la maintenance.' },
      ],
      faqs: [
        ...commonFaqs('fr', {
          service: 'Le développement web sur mesure',
          serviceShort: 'de développement web sur mesure',
          city: 'Tanger',
          proof:
            'sa développeuse web conçoit et développe les applications en interne avec le designer de l’équipe, et le projet est piloté par un interlocuteur dédié qui se déplace depuis Casablanca pour les ateliers de cadrage et de recette.',
        }),
        {
          question: 'Pouvez-vous connecter l’application à notre ERP ou à notre TMS ?',
          answer:
            'Souvent, oui, si l’outil propose une API, des exports automatiques ou une base accessible. Nous l’étudions pendant le cadrage avec votre éditeur ou votre service informatique, et nous disons clairement ce qui est possible. Quand aucune connexion n’existe, nous proposons une solution intermédiaire, par exemple un import de fichiers planifié.',
        },
        {
          question: 'L’interface peut-elle être en plusieurs langues ?',
          answer:
            'Oui. L’application peut être conçue en français, en anglais et en arabe, avec une interface de droite à gauche pour l’arabe. D’autres langues, comme l’espagnol, peuvent être ajoutées : les traductions sont alors fournies ou validées par vos équipes ou par un traducteur.',
        },
        {
          question: 'Qui est propriétaire du code et des données ?',
          answer:
            'Vos données vous appartiennent. La propriété du code et les conditions d’hébergement sont précisées dans le contrat avant le démarrage. Nous utilisons des technologies web répandues et documentons l’application pour qu’un autre développeur puisse la reprendre.',
        },
        {
          question: 'Comment sont gérées la sécurité et les données personnelles ?',
          answer:
            'Accès par rôles, échanges chiffrés, sauvegardes et journalisation font partie du cahier des charges. Lorsque l’application traite des données personnelles, elle est conçue dans le respect de la loi 09-08 et nous vous aidons à identifier les démarches auprès de la CNDP.',
        },
        {
          question: 'Comment est fixé le budget ?',
          answer:
            'Sur devis après diagnostic et cadrage, selon les fonctionnalités, le nombre de profils d’utilisateurs, les intégrations, les langues, l’hébergement et le niveau de maintenance. Le devis est découpé par lots, et rien n’est engagé avant votre validation écrite.',
        },
      ],
      seo: {
        title: 'Développement web sur mesure Tanger | Hooked',
        description:
          'Développement web sur mesure à Tanger : portails clients, suivi d’expéditions, demandes de cotation et intégrations API pour la logistique et l’industrie.',
      },
    },
    en: {
      slug: 'custom-web-development-tangier',
      h1: 'Custom web development in Tangier for logistics and industry',
      intro:
        'Web applications and B2B portals for Tangier freight forwarders, carriers, logistics providers and manufacturers: shipment tracking, quote requests, customer and carrier portals, connected to your existing tools.',
      directAnswer:
        'Hooked Agency, based at Casablanca Technopark, builds custom web applications for logistics, transport and manufacturing companies in Tangier: shipment tracking portals, structured quote request forms, customer and partner portals, internal planning tools and API integrations with an ERP, TMS or CRM. Every project starts with scoping alongside your operations team and moves forward in testable releases. The team works remotely, travels to Tangier for scoping and acceptance workshops, and has no office there.',
      aboutHooked: about.en('Tangier', 'web application development, B2B portals and API integrations'),
      localContent:
        'Tangier has become an export-oriented industrial and logistics hub, driven by the Tanger Med port, its business parks and industrial acceleration zones, the automotive industry, textiles and subcontracting. In this environment, much of the daily work is exchanging information with customers, carriers, forwarders and principals often based in Europe: where a shipment is, which document is missing, what price for a given lane, what capacity is available next week. These exchanges still often run on email, phone calls and shared spreadsheets, with re-keying and errors. A custom web application can centralise this information: a portal where customers track their files and download documents, a quote form that captures the right data from the start (origin, destination, type of goods, packaging), a carrier area, an internal dashboard. The aim is not to replace your ERP or TMS but to complement and connect them where they allow it. Hooked runs these projects remotely from Casablanca, with video demos and trips to Tangier to understand your flows on the ground and run acceptance testing.',
      localSectors: [
        { title: 'Freight forwarding and customs brokerage', text: 'Customer portal for file tracking, document upload and download, and milestone notifications.' },
        { title: 'Transport and logistics', text: 'Structured quote requests, carrier area, pick-up planning and shipment tracking.' },
        { title: 'Manufacturing and subcontracting', text: 'Principal portals, order and batch tracking, quality document management and internal production tools.' },
        { title: 'Warehousing', text: 'Customer areas to view stock, request picking or collection, and follow operations.' },
      ],
      localProblems: [
        { title: 'Scattered exchanges', text: 'Statuses, documents and quotes travel by email, phone and spreadsheets: information gets lost and customers chase updates.' },
        { title: 'Incomplete quote requests', text: 'Several rounds of questions are needed before pricing, which delays answers to prospects.' },
        { title: 'Tools that do not talk to each other', text: 'ERP, TMS, CRM and internal files run in silos: teams re-enter the same data several times.' },
      ],
      localSolutions: [
        { title: 'Scoping with your operations team', text: 'Mapping of information flows, users and priorities, in a workshop in Tangier or by video call.' },
        { title: 'Customer and partner portals', text: 'Role-based access, file tracking, documents, notifications and an interface in French, English or Arabic, plus Spanish if your partners require it.' },
        { title: 'API integrations', text: 'Connection to your ERP, TMS or CRM where they offer an API or exports, to avoid re-keying.' },
        { title: 'Release-based delivery and maintenance', text: 'A first release focused on essentials, regular demos, then improvements, hosting and maintenance.' },
      ],
      faqs: [
        ...commonFaqs('en', {
          service: 'Custom web development',
          serviceShort: 'custom web development',
          city: 'Tangier',
          proof:
            'its web developer designs and builds applications in-house with the team’s designer, and the project is led by a dedicated contact who travels from Casablanca for scoping and acceptance workshops.',
        }),
        {
          question: 'Can you connect the application to our ERP or TMS?',
          answer:
            'Often, yes, if the tool offers an API, automatic exports or an accessible database. We look into it during scoping with your vendor or IT team and say clearly what is possible. Where no connection exists, we suggest an interim solution, such as a scheduled file import.',
        },
        {
          question: 'Can the interface be multilingual?',
          answer:
            'Yes. The application can be built in French, English and Arabic, with a right-to-left interface for Arabic. Other languages, such as Spanish, can be added: translations are then supplied or approved by your team or a translator.',
        },
        {
          question: 'Who owns the code and the data?',
          answer:
            'Your data belongs to you. Code ownership and hosting terms are set out in the contract before work starts. We use widely adopted web technologies and document the application so another developer can take it over.',
        },
        {
          question: 'How are security and personal data handled?',
          answer:
            'Role-based access, encrypted connections, backups and logging are part of the specification. Where the application processes personal data, it is designed in line with Moroccan law 09-08 and we help you identify any CNDP formalities.',
        },
        {
          question: 'How is the budget set?',
          answer:
            'Through a quote after a diagnosis and scoping, based on features, number of user profiles, integrations, languages, hosting and level of maintenance. The quote is split into phases, and nothing is committed before your written approval.',
        },
      ],
      seo: {
        title: 'Custom web development in Tangier | Hooked',
        description:
          'Custom web development in Tangier: customer portals, shipment tracking, quote requests and API integrations for logistics and manufacturing companies.',
      },
    },
    ar: {
      slug: 'تطوير-الويب-حسب-الطلب-طنجة',
      h1: 'تطوير الويب حسب الطلب في طنجة للوجستيك والصناعة',
      intro:
        'تطبيقات ويب وبوابات للشركات لفائدة وكلاء العبور والناقلين ومقدمي الخدمات اللوجستية والصناعيين في طنجة: تتبع الشحنات وطلبات التسعير وفضاءات العملاء والناقلين، مرتبطة بأدواتكم الحالية.',
      directAnswer:
        'تطور Hooked Agency، التي يوجد مقرها في تكنوبارك الدار البيضاء، تطبيقات ويب حسب الطلب لشركات اللوجستيك والنقل والصناعة في طنجة: بوابات لتتبع الشحنات، ونماذج منظمة لطلب التسعير، وفضاءات للعملاء والشركاء، وأدوات داخلية للتخطيط، وربط عبر واجهات API بنظام تخطيط الموارد أو نظام إدارة النقل أو نظام إدارة العملاء. ينطلق كل مشروع من تأطير مع فرق الاستغلال لديكم ويتقدم عبر نسخ قابلة للاختبار. يعمل الفريق عن بعد، ويتنقل إلى طنجة لورشات التأطير والاختبار، وليس له مكتب هناك.',
      aboutHooked: about.ar('طنجة', 'تطوير تطبيقات الويب وبوابات الشركات والربط عبر واجهات API'),
      localContent:
        'أصبحت طنجة منصة صناعية ولوجستية موجهة نحو التصدير، بفضل ميناء طنجة المتوسط ومناطق الأنشطة ومناطق التسريع الصناعي وقطاع السيارات والنسيج والمناولة. في هذه البيئة، يتمثل جزء كبير من العمل اليومي في تبادل المعلومات مع عملاء وناقلين ووكلاء عبور وآمرين بالأشغال يوجد كثير منهم في أوروبا: أين وصلت الشحنة، وما الوثيقة الناقصة، وما سعر خط معين، وما الطاقة المتاحة الأسبوع المقبل. وما تزال هذه التبادلات تمر غالبا عبر البريد الإلكتروني والمكالمات والجداول المشتركة، مع إعادة إدخال البيانات والأخطاء. يمكن لتطبيق ويب حسب الطلب أن يجمع هذه المعلومات: بوابة يتابع فيها العميل ملفاته ويحمل وثائقه، ونموذج تسعير يجمع منذ البداية البيانات الصحيحة (المصدر والوجهة ونوع البضاعة والتعبئة)، وفضاء للناقلين، ولوحة قيادة داخلية. والهدف ليس تعويض نظام تخطيط الموارد أو نظام إدارة النقل، بل استكمالهما وربطهما عندما يسمحان بذلك. تدير Hooked هذه المشاريع عن بعد من الدار البيضاء، مع عروض عبر الفيديو وتنقلات إلى طنجة لفهم تدفقاتكم في الميدان وتنشيط مرحلة الاختبار.',
      localSectors: [
        { title: 'العبور والتخليص الجمركي', text: 'بوابة للعملاء لتتبع الملفات وإيداع الوثائق وتحميلها والإشعار بكل مرحلة.' },
        { title: 'النقل واللوجستيك', text: 'طلبات تسعير منظمة وفضاء للناقلين وتخطيط عمليات الشحن وتتبع الشحنات.' },
        { title: 'الصناعة والمناولة', text: 'بوابات للآمرين بالأشغال وتتبع الطلبيات والدفعات وتدبير وثائق الجودة وأدوات داخلية للإنتاج.' },
        { title: 'التخزين', text: 'فضاءات للعملاء للاطلاع على المخزون وطلب التحضير أو السحب وتتبع العمليات.' },
      ],
      localProblems: [
        { title: 'تبادلات متفرقة', text: 'الحالات والوثائق والتسعيرات تمر عبر البريد الإلكتروني والهاتف والجداول: تضيع المعلومات ويكثر اتصال العملاء للاستفسار.' },
        { title: 'طلبات تسعير ناقصة', text: 'تلزم عدة مراسلات للحصول على البيانات الضرورية قبل التسعير، مما يؤخر الرد على العملاء المحتملين.' },
        { title: 'أدوات لا تتواصل فيما بينها', text: 'تعمل أنظمة تخطيط الموارد وإدارة النقل وإدارة العملاء والملفات الداخلية بشكل منفصل: تعيد الفرق إدخال نفس البيانات مرات عدة.' },
      ],
      localSolutions: [
        { title: 'تأطير مع فرق الاستغلال', text: 'رسم تدفقات المعلومات والمستعملين والأولويات، في ورشة بطنجة أو عبر الفيديو.' },
        { title: 'بوابات للعملاء والشركاء', text: 'ولوج حسب الأدوار وتتبع الملفات والوثائق والإشعارات، بواجهة بالفرنسية أو الإنجليزية أو العربية، وبالإسبانية إذا طلبها شركاؤكم.' },
        { title: 'الربط عبر واجهات API', text: 'ربط بنظام تخطيط الموارد أو إدارة النقل أو إدارة العملاء عندما يوفر واجهة API أو تصديرا للبيانات، لتفادي إعادة الإدخال.' },
        { title: 'تسليم على مراحل وصيانة', text: 'نسخة أولى تركز على الأساسي، وعروض منتظمة، ثم تطويرات واستضافة وصيانة.' },
      ],
      faqs: [
        ...commonFaqs('ar', {
          service: 'تطوير الويب حسب الطلب',
          serviceShort: 'تطوير الويب حسب الطلب',
          city: 'طنجة',
          proof:
            'تصمم مطورة الويب في فريقها الداخلي التطبيقات وتطورها مع مصمم الفريق، ويدير المشروع مخاطب مخصص يتنقل من الدار البيضاء لورشات التأطير والاختبار.',
        }),
        {
          question: 'هل يمكنكم ربط التطبيق بنظام تخطيط الموارد أو نظام إدارة النقل لدينا؟',
          answer:
            'غالبا نعم، إذا كانت الأداة توفر واجهة API أو تصديرا آليا أو قاعدة بيانات يمكن الوصول إليها. ندرس ذلك خلال التأطير مع ناشر البرنامج أو مصلحتكم المعلوماتية ونوضح ما هو ممكن. وعندما لا يوجد أي ربط، نقترح حلا وسيطا مثل استيراد ملفات مبرمج.',
        },
        {
          question: 'هل يمكن أن تكون الواجهة بعدة لغات؟',
          answer:
            'نعم. يمكن تصميم التطبيق بالفرنسية والإنجليزية والعربية، مع واجهة من اليمين إلى اليسار للعربية. ويمكن إضافة لغات أخرى مثل الإسبانية، وتوفر الترجمات أو تعتمد حينها من طرف فرقكم أو مترجم مختص.',
        },
        {
          question: 'من يملك الشيفرة والبيانات؟',
          answer:
            'بياناتكم ملك لكم. وتحدد ملكية الشيفرة وشروط الاستضافة في العقد قبل الانطلاق. نستعمل تقنيات ويب واسعة الانتشار ونوثق التطبيق حتى يتمكن مطور آخر من استلامه.',
        },
        {
          question: 'كيف يتم تدبير الأمن والمعطيات الشخصية؟',
          answer:
            'الولوج حسب الأدوار وتشفير الاتصالات والنسخ الاحتياطية وسجلات العمليات جزء من دفتر التحملات. وعندما يعالج التطبيق معطيات شخصية، يصمم وفق القانون 09-08، ونساعدكم على تحديد الإجراءات اللازمة لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي.',
        },
        {
          question: 'كيف تحدد الميزانية؟',
          answer:
            'بعرض سعر بعد التشخيص والتأطير، حسب الوظائف وعدد فئات المستعملين والربط مع الأنظمة واللغات والاستضافة ومستوى الصيانة. يقسم العرض إلى مراحل، ولا يتم الالتزام بأي شيء قبل موافقتكم الكتابية.',
        },
      ],
      seo: {
        title: 'تطوير الويب حسب الطلب في طنجة | Hooked Agency',
        description:
          'تطوير الويب حسب الطلب في طنجة: بوابات للعملاء وتتبع الشحنات وطلبات التسعير والربط عبر واجهات API لشركات اللوجستيك والصناعة. فريق Hooked من الدار البيضاء.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 11. Production audiovisuelle × Agadir                               */
  /* ------------------------------------------------------------------ */
  {
    service: 'production-audiovisuelle',
    city: 'agence-marketing-agadir',
    justification:
      'Intention distincte : films et photos d’établissements pour l’hôtellerie balnéaire d’Agadir, et vidéos de stations de conditionnement et d’exploitations agricoles destinées aux acheteurs étrangers de l’agro-export du Souss-Massa. Signaux : « agence de communication agadir » dans la tranche 100 – 1 000 et demande nationale « production audiovisuelle » et « photographe professionnel » en 100 – 1 000. Reste à mesurer : « production audiovisuelle Agadir » et « video production agency Agadir », générées dans la base mais sans volume.',
    fr: {
      slug: 'production-audiovisuelle-agadir',
      h1: 'Production audiovisuelle à Agadir : hôtellerie et agro-export',
      intro:
        'Films, photos et vidéos courtes pour les hôtels et résidences balnéaires d’Agadir, et vidéos de présentation pour les exploitations, stations de conditionnement et entreprises agroalimentaires du Souss-Massa qui vendent à l’étranger.',
      directAnswer:
        'Hooked Agency, basée au Technopark de Casablanca, produit des films et des photos pour les entreprises d’Agadir et du Souss-Massa : présentation d’hôtels, de résidences et d’activités touristiques, photos de chambres et d’espaces, vidéos d’exploitations agricoles, de stations de conditionnement et d’unités agroalimentaires destinées aux acheteurs étrangers. L’équipe interne écrit, tourne, monte et décline les contenus en français, en anglais et en arabe. Elle n’a pas de bureau à Agadir : elle se déplace depuis Casablanca pour les repérages et les tournages, et assure la préparation et la post-production à distance.',
      aboutHooked: about.fr('Agadir', 'production audiovisuelle, photographie professionnelle et contenus vidéo pour le web et les réseaux sociaux'),
      localContent:
        'Agadir associe deux économies qui ont chacune besoin d’images de qualité. D’un côté, le tourisme balnéaire : hôtels-clubs, résidences, restaurants du front de mer, golfs et activités autour de la baie et des spots de surf voisins, qui accueillent une clientèle européenne de séjour et marocaine. Leurs visiteurs choisissent sur photos et vidéos ; des images datées ou prises au téléphone pèsent sur la décision. De l’autre, la région du Souss-Massa est un grand bassin agricole tourné vers l’export : primeurs, agrumes, serres, stations de conditionnement, auxquels s’ajoutent la pêche, le port et l’industrie agroalimentaire. Pour ces entreprises, la vidéo sert à montrer à un acheteur étranger, qui ne visitera peut-être jamais le site, comment les produits sont cultivés, triés, conditionnés et expédiés. Ces tournages ont leurs contraintes : règles d’hygiène et tenues dans les zones de conditionnement, fenêtres de récolte, lumière, autorisations de vol drone, droits à l’image du personnel. Hooked prépare chaque tournage à distance depuis Casablanca (script, liste de plans, planning), se déplace à Agadir avec son équipe photo et vidéo, puis livre les montages et leurs déclinaisons pour le site, les salons, les réseaux sociaux et les présentations commerciales.',
      localSectors: [
        { title: 'Hôtellerie balnéaire et résidences', text: 'Film de présentation, photos de chambres, de piscines et d’espaces communs, vidéos courtes pour les réseaux sociaux et les plateformes de réservation.' },
        { title: 'Agriculture et agro-export', text: 'Vidéos d’exploitations et de serres, process de récolte, de tri et de conditionnement, pour les acheteurs et les salons internationaux.' },
        { title: 'Pêche et agroalimentaire', text: 'Films de présentation d’unités de transformation, photos de produits et d’installations, dans le respect des règles d’hygiène du site.' },
        { title: 'Activités touristiques et restauration', text: 'Contenus pour les golfs, activités nautiques, excursions et restaurants : vidéos verticales, photos de plats et d’ambiance.' },
      ],
      localProblems: [
        { title: 'Des images qui ne donnent pas envie', text: 'Photos anciennes, sombres ou prises au téléphone : face à des destinations concurrentes, l’établissement paraît moins attractif qu’il ne l’est.' },
        { title: 'Un site agricole difficile à montrer', text: 'L’acheteur étranger ne visite pas toujours l’exploitation ou la station : sans vidéo claire, il juge sur une fiche technique et un prix.' },
        { title: 'Des contraintes de tournage spécifiques', text: 'Hygiène, saison de récolte, chaleur et lumière, autorisations drone : un tournage mal préparé produit des images inutilisables.' },
      ],
      localSolutions: [
        { title: 'Préparation à distance', text: 'Script, liste de plans, repérages sur photos et planning validés avec vous avant le déplacement de l’équipe depuis Casablanca.' },
        { title: 'Tournage et photo sur site', text: 'Équipe photo et vidéo sur place, prises de vue drone lorsque les autorisations sont obtenues, respect des règles d’hygiène et de sécurité du site.' },
        { title: 'Versions pour l’export et le tourisme', text: 'Voix off ou sous-titres en français, anglais et arabe ; autres langues avec des traductions validées par vos soins.' },
        { title: 'Déclinaisons multi-supports', text: 'Film principal, formats courts et verticaux, photos retouchées pour le site, les salons, les réseaux sociaux et les plateformes de réservation.' },
      ],
      faqs: [
        ...commonFaqs('fr', {
          service: 'La production audiovisuelle',
          serviceShort: 'de production audiovisuelle',
          city: 'Agadir',
          proof:
            'son photographe-vidéaste et son monteur font partie de l’équipe interne, se déplacent depuis Casablanca pour les tournages et livrent des versions adaptées au site, aux salons et aux réseaux sociaux.',
        }),
        {
          question: 'Pouvez-vous tourner dans une station de conditionnement ou une exploitation ?',
          answer:
            'Oui, avec l’accord de l’entreprise et dans le respect de ses règles d’hygiène et de sécurité : tenues, zones accessibles, horaires. Nous préparons la liste de plans avec votre responsable qualité ou de production, et nous recueillons les autorisations de droit à l’image des personnes filmées.',
        },
        {
          question: 'Quand faut-il prévoir le tournage ?',
          answer:
            'Pour un hôtel, de préférence avant la période où vous voulez diffuser les contenus, avec des espaces prêts et une lumière favorable. Pour une exploitation agricole, pendant la campagne concernée, quand les cultures, la récolte ou le conditionnement sont visibles. Nous fixons la date ensemble lors de la préparation.',
        },
        {
          question: 'Pouvez-vous filmer avec un drone à Agadir ?',
          answer:
            'Lorsque le projet le justifie, oui. Les vols de drone sont soumis aux autorisations requises au Maroc : nous les intégrons au planning et aucun vol n’est réalisé sans elles. Si l’autorisation n’est pas obtenue à temps, nous proposons d’autres prises de vue.',
        },
        {
          question: 'En quelles langues livrez-vous les vidéos ?',
          answer:
            'L’équipe travaille en français, en arabe, en darija et en anglais, pour les voix off, les interviews et les sous-titres. Pour les acheteurs ou les voyageurs d’autres pays, nous ajoutons des sous-titres dans d’autres langues à partir de traductions fournies ou validées par vos soins.',
        },
        {
          question: 'Comment est fixé le budget d’un tournage à Agadir ?',
          answer:
            'Sur devis après un premier échange. Il dépend du nombre de jours de tournage, des lieux, des formats à livrer, des langues, des éventuelles prises de vue drone et des frais de déplacement de l’équipe depuis Casablanca, présentés à part. Rien n’est engagé avant votre validation écrite.',
        },
      ],
      seo: {
        title: 'Production audiovisuelle Agadir | Hooked Agency',
        description:
          'Production audiovisuelle à Agadir : films et photos pour l’hôtellerie balnéaire, vidéos d’exploitations et de stations de conditionnement pour l’agro-export.',
      },
    },
    en: {
      slug: 'audiovisual-production-agadir',
      h1: 'Audiovisual production in Agadir: hospitality and agri-food exports',
      intro:
        'Films, photos and short videos for Agadir’s beach hotels and residences, and presentation videos for Souss-Massa farms, packing stations and food companies that sell abroad.',
      directAnswer:
        'Hooked Agency, based at Casablanca Technopark, produces films and photos for businesses in Agadir and the Souss-Massa region: presentations of hotels, residences and tourist activities, photos of rooms and facilities, and videos of farms, packing stations and food processing units for foreign buyers. The in-house team writes, shoots, edits and adapts content in French, English and Arabic. It has no office in Agadir: it travels from Casablanca for location scouting and shoots, and handles preparation and post-production remotely.',
      aboutHooked: about.en('Agadir', 'audiovisual production, professional photography and video content for the web and social media'),
      localContent:
        'Agadir combines two economies that both need quality images. On one side, beach tourism: resort hotels, residences, seafront restaurants, golf courses and activities around the bay and nearby surf spots, welcoming European holidaymakers and Moroccan guests. Visitors choose on photos and videos, and dated or phone-shot images weigh on their decision. On the other, the Souss-Massa region is a major export-oriented farming area: early vegetables, citrus, greenhouses and packing stations, alongside fishing, the port and the food industry. For these companies, video shows a foreign buyer, who may never visit the site, how produce is grown, sorted, packed and shipped. These shoots come with constraints: hygiene rules and protective clothing in packing areas, harvest windows, light, drone flight permits and staff image rights. Hooked prepares each shoot remotely from Casablanca (script, shot list, schedule), travels to Agadir with its photo and video team, then delivers edits and cut-downs for your website, trade fairs, social media and sales presentations.',
      localSectors: [
        { title: 'Beach hotels and residences', text: 'Presentation film, photos of rooms, pools and common areas, short videos for social media and booking platforms.' },
        { title: 'Agriculture and agri-food exports', text: 'Videos of farms and greenhouses, harvesting, sorting and packing processes, for buyers and international trade fairs.' },
        { title: 'Fishing and food processing', text: 'Presentation films of processing units, product and facility photos, following the site’s hygiene rules.' },
        { title: 'Tourist activities and restaurants', text: 'Content for golf courses, water sports, excursions and restaurants: vertical videos, food and ambience photos.' },
      ],
      localProblems: [
        { title: 'Images that do not inspire', text: 'Old, dark or phone-shot photos: against competing destinations, the property looks less appealing than it really is.' },
        { title: 'A farm site that is hard to show', text: 'Foreign buyers do not always visit the farm or packing station: without a clear video, they judge on a spec sheet and a price.' },
        { title: 'Specific shooting constraints', text: 'Hygiene, harvest season, heat and light, drone permits: a poorly prepared shoot produces unusable footage.' },
      ],
      localSolutions: [
        { title: 'Remote preparation', text: 'Script, shot list, photo-based scouting and schedule approved with you before the team travels from Casablanca.' },
        { title: 'On-site filming and photography', text: 'Photo and video team on site, drone shots once permits are obtained, and compliance with the site’s hygiene and safety rules.' },
        { title: 'Versions for export and tourism', text: 'Voice-over or subtitles in French, English and Arabic; other languages from translations you approve.' },
        { title: 'Multi-format cut-downs', text: 'Main film, short and vertical formats, retouched photos for the website, trade fairs, social media and booking platforms.' },
      ],
      faqs: [
        ...commonFaqs('en', {
          service: 'Audiovisual production',
          serviceShort: 'video and audiovisual production',
          city: 'Agadir',
          proof:
            'its photographer-videographer and editor are part of the in-house team, travel from Casablanca for shoots and deliver versions adapted to your website, trade fairs and social media.',
        }),
        {
          question: 'Can you film in a packing station or on a farm?',
          answer:
            'Yes, with the company’s agreement and in line with its hygiene and safety rules: protective clothing, accessible areas, hours. We prepare the shot list with your quality or production manager and obtain image release forms from the people filmed.',
        },
        {
          question: 'When should the shoot be scheduled?',
          answer:
            'For a hotel, ideally before the period when you want to publish the content, with spaces ready and good light. For a farm, during the relevant season, when crops, harvesting or packing are visible. We set the date together during preparation.',
        },
        {
          question: 'Can you film with a drone in Agadir?',
          answer:
            'Where the project justifies it, yes. Drone flights require the permits applicable in Morocco: we build them into the schedule and no flight takes place without them. If a permit is not obtained in time, we suggest alternative shots.',
        },
        {
          question: 'Which languages do you deliver videos in?',
          answer:
            'The team works in French, Arabic, Darija and English for voice-overs, interviews and subtitles. For buyers or travellers from other countries, we add subtitles in other languages from translations you supply or approve.',
        },
        {
          question: 'How is the budget for a shoot in Agadir set?',
          answer:
            'Through a quote after an initial call. It depends on the number of shooting days, locations, formats to deliver, languages, any drone shots and the team’s travel costs from Casablanca, listed separately. Nothing is committed before your written approval.',
        },
      ],
      seo: {
        title: 'Audiovisual production in Agadir | Hooked Agency',
        description:
          'Audiovisual production in Agadir: films and photos for beach hotels, and videos of farms and packing stations for agri-food exporters. Team from Casablanca.',
      },
    },
    ar: {
      slug: 'الإنتاج-السمعي-البصري-أكادير',
      h1: 'الإنتاج السمعي البصري في أكادير: الفندقة والتصدير الفلاحي',
      intro:
        'أفلام وصور وفيديوهات قصيرة للفنادق والإقامات الشاطئية في أكادير، وفيديوهات تقديمية للضيعات ومحطات التلفيف وشركات الصناعة الغذائية في سوس ماسة التي تبيع في الخارج.',
      directAnswer:
        'تنتج Hooked Agency، التي يوجد مقرها في تكنوبارك الدار البيضاء، أفلاما وصورا لشركات أكادير وجهة سوس ماسة: تقديم الفنادق والإقامات والأنشطة السياحية، وصور الغرف والفضاءات، وفيديوهات للضيعات الفلاحية ومحطات التلفيف ووحدات الصناعة الغذائية موجهة للمشترين الأجانب. يكتب الفريق الداخلي المحتوى ويصوره ويركبه ويكيفه بالفرنسية والإنجليزية والعربية. ليس له مكتب في أكادير: يتنقل من الدار البيضاء للمعاينة والتصوير، ويتولى التحضير وما بعد الإنتاج عن بعد.',
      aboutHooked: about.ar('أكادير', 'الإنتاج السمعي البصري والتصوير الاحترافي ومحتوى الفيديو للويب ووسائل التواصل الاجتماعي'),
      localContent:
        'تجمع أكادير بين اقتصادين يحتاج كل منهما إلى صور عالية الجودة. من جهة، السياحة الشاطئية: فنادق الإقامة الشاملة والإقامات السياحية ومطاعم الواجهة البحرية وملاعب الغولف والأنشطة حول الخليج ومواقع ركوب الأمواج القريبة، التي تستقبل زبناء أوروبيين يقضون عطلهم وزبناء مغاربة. يختار الزوار على أساس الصور والفيديوهات، والصور القديمة أو الملتقطة بالهاتف تؤثر سلبا على قرارهم. ومن جهة أخرى، تعد جهة سوس ماسة حوضا فلاحيا كبيرا موجها للتصدير: الخضر المبكرة والحوامض والبيوت المغطاة ومحطات التلفيف، إضافة إلى الصيد البحري والميناء والصناعة الغذائية. بالنسبة لهذه الشركات، يتيح الفيديو أن تري المشتري الأجنبي، الذي قد لا يزور الموقع أبدا، كيف تزرع المنتجات وتفرز وتلفف وتشحن. ولهذه الجلسات قيودها: قواعد النظافة والألبسة الخاصة في مناطق التلفيف، وفترات الجني، والإضاءة، وتراخيص الطائرات المسيرة، وحقوق صورة العاملين. تحضر Hooked كل تصوير عن بعد من الدار البيضاء (السيناريو وقائمة اللقطات والبرمجة)، وتتنقل إلى أكادير بفريق التصوير الفوتوغرافي والفيديو، ثم تسلم المونتاج ونسخه المختلفة للموقع والمعارض ووسائل التواصل الاجتماعي والعروض التجارية.',
      localSectors: [
        { title: 'الفندقة الشاطئية والإقامات', text: 'فيلم تقديمي وصور للغرف والمسابح والفضاءات المشتركة وفيديوهات قصيرة لوسائل التواصل الاجتماعي ومنصات الحجز.' },
        { title: 'الفلاحة والتصدير الفلاحي', text: 'فيديوهات للضيعات والبيوت المغطاة ومراحل الجني والفرز والتلفيف، موجهة للمشترين والمعارض الدولية.' },
        { title: 'الصيد البحري والصناعة الغذائية', text: 'أفلام تقديمية لوحدات التحويل وصور للمنتجات والمنشآت، مع احترام قواعد النظافة في الموقع.' },
        { title: 'الأنشطة السياحية والمطاعم', text: 'محتوى لملاعب الغولف والأنشطة البحرية والرحلات والمطاعم: فيديوهات عمودية وصور للأطباق والأجواء.' },
      ],
      localProblems: [
        { title: 'صور لا تغري', text: 'صور قديمة أو مظلمة أو ملتقطة بالهاتف: أمام وجهات منافسة، تبدو المؤسسة أقل جاذبية مما هي عليه فعلا.' },
        { title: 'موقع فلاحي يصعب إبرازه', text: 'لا يزور المشتري الأجنبي دائما الضيعة أو المحطة: بدون فيديو واضح يحكم على أساس بطاقة تقنية وسعر.' },
        { title: 'قيود تصوير خاصة', text: 'النظافة وموسم الجني والحرارة والإضاءة وتراخيص الطائرات المسيرة: التصوير غير المحضر جيدا ينتج لقطات غير صالحة.' },
      ],
      localSolutions: [
        { title: 'تحضير عن بعد', text: 'السيناريو وقائمة اللقطات والمعاينة عبر الصور والبرمجة، تعتمد معكم قبل تنقل الفريق من الدار البيضاء.' },
        { title: 'تصوير فوتوغرافي وفيديو في الموقع', text: 'فريق تصوير في عين المكان، ولقطات بالطائرة المسيرة بعد الحصول على التراخيص، واحترام قواعد النظافة والسلامة في الموقع.' },
        { title: 'نسخ للتصدير والسياحة', text: 'تعليق صوتي أو ترجمة مكتوبة بالفرنسية والإنجليزية والعربية، ولغات أخرى انطلاقا من ترجمات تعتمدونها.' },
        { title: 'نسخ لكل الوسائط', text: 'الفيلم الرئيسي وصيغ قصيرة وعمودية وصور معالجة للموقع والمعارض ووسائل التواصل الاجتماعي ومنصات الحجز.' },
      ],
      faqs: [
        ...commonFaqs('ar', {
          service: 'الإنتاج السمعي البصري',
          serviceShort: 'إنتاج سمعي بصري',
          city: 'أكادير',
          proof:
            'المصور ومختص المونتاج جزء من فريقها الداخلي، يتنقلان من الدار البيضاء للتصوير ويسلمان نسخا ملائمة للموقع والمعارض ووسائل التواصل الاجتماعي.',
        }),
        {
          question: 'هل يمكنكم التصوير داخل محطة تلفيف أو ضيعة فلاحية؟',
          answer:
            'نعم، بموافقة الشركة ومع احترام قواعد النظافة والسلامة لديها: الألبسة الخاصة والمناطق المسموح بها والمواعيد. نحضر قائمة اللقطات مع مسؤول الجودة أو الإنتاج، ونحصل على موافقات حق الصورة من الأشخاص الذين يتم تصويرهم.',
        },
        {
          question: 'متى يجب برمجة التصوير؟',
          answer:
            'بالنسبة للفندق، يفضل قبل الفترة التي تريدون فيها نشر المحتوى، مع فضاءات جاهزة وإضاءة مناسبة. وبالنسبة للضيعة الفلاحية، خلال الموسم المعني، عندما تكون المزروعات أو الجني أو التلفيف ظاهرة. نحدد التاريخ معا خلال التحضير.',
        },
        {
          question: 'هل يمكنكم التصوير بطائرة مسيرة في أكادير؟',
          answer:
            'نعم عندما يبرر المشروع ذلك. تخضع رحلات الطائرات المسيرة للتراخيص المطلوبة في المغرب: ندمجها في البرمجة ولا تتم أي رحلة بدونها. وإذا لم يتم الحصول على الترخيص في الوقت المناسب، نقترح لقطات بديلة.',
        },
        {
          question: 'بأي لغات تسلمون الفيديوهات؟',
          answer:
            'يعمل الفريق بالفرنسية والعربية والدارجة والإنجليزية في التعليق الصوتي والمقابلات والترجمة المكتوبة. وبالنسبة للمشترين أو المسافرين من بلدان أخرى، نضيف ترجمة مكتوبة بلغات أخرى انطلاقا من ترجمات توفرونها أو تعتمدونها.',
        },
        {
          question: 'كيف تحدد ميزانية تصوير في أكادير؟',
          answer:
            'بعرض سعر بعد تواصل أول. تتوقف على عدد أيام التصوير والمواقع والصيغ المطلوبة واللغات واللقطات المحتملة بالطائرة المسيرة ومصاريف تنقل الفريق من الدار البيضاء، التي تعرض بشكل منفصل. لا يتم الالتزام بأي شيء قبل موافقتكم الكتابية.',
        },
      ],
      seo: {
        title: 'الإنتاج السمعي البصري في أكادير | Hooked Agency',
        description:
          'الإنتاج السمعي البصري في أكادير: أفلام وصور للفندقة الشاطئية وفيديوهات للضيعات ومحطات التلفيف لفائدة المصدرين الفلاحيين. فريق Hooked يتنقل من الدار البيضاء.',
      },
    },
  },
]
