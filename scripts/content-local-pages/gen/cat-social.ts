import type { Category } from './types'

/** Réseaux sociaux : gestion des réseaux sociaux, community management, marketing d'influence. */
export const SOCIAL: Category = {
  key: 'social',
  themes: {
    b2b: {
      fr: {
        sector: 'En B2B, LinkedIn est le réseau principal : la présence des dirigeants et des experts y compte souvent davantage que la page de l’entreprise.',
        problem: { title: 'Une page LinkedIn sans audience', text: 'Publications irrégulières, annonces internes sans intérêt pour les clients et dirigeants absents : la page entreprise ne crée ni notoriété ni contacts.' },
        solution: { title: 'Une ligne éditoriale d’expertise', text: 'Calendrier éditorial autour des problèmes des clients, accompagnement des dirigeants pour publier en leur nom et reprise des contenus sur la page entreprise.' },
      },
      en: {
        sector: 'In B2B, LinkedIn is the main network: the presence of executives and experts often matters more than the company page.',
        problem: { title: 'A LinkedIn page with no audience', text: 'Irregular posts, internal announcements of no interest to clients and absent executives: the company page builds neither awareness nor contacts.' },
        solution: { title: 'An expertise-led editorial line', text: 'An editorial calendar built around clients’ problems, support for executives posting in their own name and reuse of that content on the company page.' },
      },
      ar: {
        sector: 'في مجال الخدمات بين الشركات، لينكدإن هو الشبكة الأساسية: حضور المسيرين والخبراء أهم غالبا من صفحة الشركة.',
        problem: { title: 'صفحة لينكدإن بلا جمهور', text: 'منشورات غير منتظمة، وإعلانات داخلية لا تهم العملاء، ومسيرون غائبون: لا تبني صفحة الشركة شهرة ولا علاقات.' },
        solution: { title: 'خط تحريري قائم على الخبرة', text: 'روزنامة تحريرية حول مشاكل العملاء، ومرافقة المسيرين للنشر بأسمائهم، وإعادة استعمال المحتوى في صفحة الشركة.' },
      },
    },
    retail: {
      fr: {
        sector: 'Pour le commerce, Instagram, Facebook et TikTok sont à la fois une vitrine, un service client et un canal de vente : les questions arrivent en commentaires et en messages privés.',
        problem: { title: 'Des messages sans réponse', text: 'Les demandes de prix, de taille ou de disponibilité restent des heures sans réponse : le client achète ailleurs.' },
        solution: { title: 'Une modération orientée vente', text: 'Réponses rapides avec des modèles validés, catalogue relié aux réseaux, suivi des demandes jusqu’à la commande et bilan mensuel des ventes issues des réseaux.' },
      },
      en: {
        sector: 'For retail, Instagram, Facebook and TikTok are a shop window, a customer service desk and a sales channel at once: questions arrive in comments and direct messages.',
        problem: { title: 'Unanswered messages', text: 'Questions about price, size or availability go unanswered for hours: the customer buys elsewhere.' },
        solution: { title: 'Sales-oriented moderation', text: 'Fast replies with approved templates, a catalogue connected to the networks, follow-up of enquiries through to the order and a monthly review of social sales.' },
      },
      ar: {
        sector: 'بالنسبة للتجارة، إنستغرام وفيسبوك وتيك توك واجهة وخدمة زبناء وقناة بيع في الوقت نفسه: تصل الأسئلة في التعليقات والرسائل الخاصة.',
        problem: { title: 'رسائل دون رد', text: 'تبقى أسئلة الثمن والمقاس والتوفر ساعات دون رد: فيشتري الزبون من مكان آخر.' },
        solution: { title: 'إشراف موجه نحو البيع', text: 'ردود سريعة بنماذج مصادق عليها، وكتالوج مرتبط بالشبكات، وتتبع الطلبات حتى الشراء، وحصيلة شهرية للمبيعات القادمة من الشبكات.' },
      },
    },
    realestate: {
      fr: {
        sector: 'En immobilier, les réseaux sociaux montrent ce qu’un plan ne montre pas : le quartier, l’avancement du chantier, les finitions et la vie autour du programme.',
        problem: { title: 'Des publications qui se ressemblent toutes', text: 'Les mêmes rendus 3D sont publiés pendant des mois : l’audience décroche et les questions sérieuses ne trouvent pas de réponse.' },
        solution: { title: 'Un récit de chantier régulier', text: 'Vidéos d’avancement, visites d’appartements témoins, réponses aux questions fréquentes et prise de contact simplifiée depuis les réseaux.' },
      },
      en: {
        sector: 'In real estate, social media shows what a floor plan cannot: the neighbourhood, construction progress, finishes and life around the programme.',
        problem: { title: 'Posts that all look the same', text: 'The same 3D renders are posted for months: the audience drifts away and serious questions go unanswered.' },
        solution: { title: 'A regular construction story', text: 'Progress videos, show-flat tours, answers to frequent questions and simplified contact straight from social media.' },
      },
      ar: {
        sector: 'في العقار، تظهر الشبكات الاجتماعية ما لا يظهره التصميم: الحي وتقدم الأشغال والتشطيبات والحياة حول المشروع.',
        problem: { title: 'منشورات متشابهة', text: 'تنشر الصور ثلاثية الأبعاد نفسها لأشهر: يبتعد الجمهور وتبقى الأسئلة الجادة دون جواب.' },
        solution: { title: 'سرد منتظم لتقدم الأشغال', text: 'فيديوهات تقدم الأشغال، وزيارات للشقق النموذجية، وأجوبة عن الأسئلة المتكررة، وتواصل مبسط انطلاقا من الشبكات.' },
      },
    },
    education: {
      fr: {
        sector: 'Pour une école, les réseaux sociaux montrent la vie de l’établissement aux familles et aux futurs étudiants, qui y cherchent des signes concrets de qualité.',
        problem: { title: 'Une vie d’école invisible', text: 'Seules les affiches d’inscription sont publiées : les familles ne voient ni les projets, ni les enseignants, ni la réussite des élèves.' },
        solution: { title: 'Des contenus de vie scolaire autorisés', text: 'Projets, événements, témoignages d’enseignants et d’anciens, avec autorisations de droit à l’image, et réponses aux questions des parents.' },
      },
      en: {
        sector: 'For a school, social media shows the life of the institution to families and future students, who look there for concrete signs of quality.',
        problem: { title: 'School life nobody sees', text: 'Only enrolment posters are posted: families see neither the projects, the teachers nor students’ achievements.' },
        solution: { title: 'Authorised school-life content', text: 'Projects, events, testimonials from teachers and alumni, with image-rights consent, and answers to parents’ questions.' },
      },
      ar: {
        sector: 'بالنسبة للمدرسة، تعرض الشبكات الاجتماعية حياة المؤسسة للأسر والطلبة المستقبليين الذين يبحثون فيها عن علامات ملموسة للجودة.',
        problem: { title: 'حياة مدرسية غير مرئية', text: 'لا تنشر إلا ملصقات التسجيل: لا ترى الأسر المشاريع ولا الأساتذة ولا نجاحات التلاميذ.' },
        solution: { title: 'محتوى مرخص عن الحياة المدرسية', text: 'مشاريع وأنشطة وشهادات أساتذة وخريجين، مع ترخيص حق الصورة، وأجوبة عن أسئلة الآباء.' },
      },
    },
    health: {
      fr: {
        sector: 'En santé, les réseaux sociaux servent à informer et à rassurer, jamais à promettre : la prudence sur les images de patients et les commentaires est indispensable.',
        problem: { title: 'Des commentaires difficiles à gérer', text: 'Questions médicales personnelles en public, avis négatifs, demandes de prix : sans règles claires, la page devient un risque.' },
        solution: { title: 'Une modération santé encadrée', text: 'Charte de modération validée par l’établissement, renvoi des questions médicales vers la consultation, contenus de prévention et informations pratiques.' },
      },
      en: {
        sector: 'In healthcare, social media is for informing and reassuring, never promising: caution with patient images and comments is essential.',
        problem: { title: 'Comments that are hard to handle', text: 'Personal medical questions in public, negative reviews, price requests: without clear rules, the page becomes a risk.' },
        solution: { title: 'Framed healthcare moderation', text: 'A moderation charter approved by the facility, medical questions redirected to consultation, prevention content and practical information.' },
      },
      ar: {
        sector: 'في مجال الصحة، تستعمل الشبكات الاجتماعية للإخبار والطمأنة دون أي وعد: الحذر في صور المرضى والتعليقات ضروري.',
        problem: { title: 'تعليقات يصعب تدبيرها', text: 'أسئلة طبية شخصية علنية وتقييمات سلبية وطلبات أسعار: دون قواعد واضحة تصبح الصفحة مصدر خطر.' },
        solution: { title: 'إشراف صحي مؤطر', text: 'ميثاق إشراف تصادق عليه المؤسسة، وتوجيه الأسئلة الطبية نحو الاستشارة، ومحتوى وقائي ومعلومات عملية.' },
      },
    },
    tourism: {
      fr: {
        sector: 'Pour le tourisme, Instagram et TikTok inspirent le voyage et les messages privés servent à réserver : les contenus doivent donner envie et répondre dans plusieurs langues.',
        problem: { title: 'Des images trop retouchées', text: 'Photos de banque d’images ou trop retouchées : les voyageurs ne reconnaissent pas l’établissement et la confiance baisse.' },
        solution: { title: 'Des contenus réels et multilingues', text: 'Contenus tournés sur place, réponses aux messages en plusieurs langues, mise en avant des avis autorisés et liens vers la réservation directe.' },
      },
      en: {
        sector: 'For tourism, Instagram and TikTok inspire travel and direct messages are used to book: content must inspire and replies must come in several languages.',
        problem: { title: 'Over-edited images', text: 'Stock or heavily retouched photos: travellers do not recognise the property and trust drops.' },
        solution: { title: 'Real, multilingual content', text: 'Content shot on location, replies to messages in several languages, approved reviews highlighted and links to direct booking.' },
      },
      ar: {
        sector: 'بالنسبة للسياحة، يلهم إنستغرام وتيك توك السفر وتستعمل الرسائل الخاصة للحجز: يجب أن يثير المحتوى الرغبة وأن تأتي الردود بعدة لغات.',
        problem: { title: 'صور معدلة أكثر من اللازم', text: 'صور من بنوك الصور أو معدلة بإفراط: لا يتعرف المسافرون على المؤسسة فتتراجع الثقة.' },
        solution: { title: 'محتوى حقيقي ومتعدد اللغات', text: 'محتوى مصور في عين المكان، وردود على الرسائل بعدة لغات، وإبراز التقييمات المرخص بها، وروابط نحو الحجز المباشر.' },
      },
    },
    industry: {
      fr: {
        sector: 'Pour l’industrie, les réseaux sociaux servent surtout la marque employeur et la crédibilité auprès des acheteurs : montrer l’outil, les équipes et les savoir-faire.',
        problem: { title: 'Des recrutements difficiles', text: 'Les profils techniques ne connaissent pas l’entreprise : les offres d’emploi reçoivent peu de candidatures qualifiées.' },
        solution: { title: 'Une présence marque employeur', text: 'Portraits de métiers, visites d’atelier autorisées, actualités industrielles et diffusion ciblée des offres sur LinkedIn et Facebook.' },
      },
      en: {
        sector: 'For manufacturing, social media mostly serves the employer brand and credibility with buyers: showing the plant, the teams and the know-how.',
        problem: { title: 'Hard-to-fill positions', text: 'Technical profiles do not know the company: job offers receive few qualified applications.' },
        solution: { title: 'An employer-brand presence', text: 'Job portraits, authorised workshop tours, industrial news and targeted promotion of job offers on LinkedIn and Facebook.' },
      },
      ar: {
        sector: 'بالنسبة للصناعة، تخدم الشبكات الاجتماعية أساسا علامة المشغل والمصداقية لدى المشترين: إظهار الأداة الصناعية والفرق والخبرات.',
        problem: { title: 'توظيف صعب', text: 'لا تعرف الكفاءات التقنية الشركة: تتلقى عروض الشغل ترشيحات مؤهلة قليلة.' },
        solution: { title: 'حضور لعلامة المشغل', text: 'بورتريهات للمهن، وزيارات مرخصة للورشات، وأخبار صناعية، ونشر موجه لعروض الشغل على لينكدإن وفيسبوك.' },
      },
    },
    agrifood: {
      fr: {
        sector: 'Pour l’agroalimentaire et les produits de la mer, les réseaux sociaux racontent l’origine et le savoir-faire, et créent une relation avec les consommateurs comme avec les acheteurs.',
        problem: { title: 'Une marque sans visage', text: 'Les produits sont présents en rayon mais la marque n’a aucune présence en ligne : les consommateurs ne la reconnaissent pas.' },
        solution: { title: 'Des contenus d’origine et d’usage', text: 'Récolte, pêche, transformation, recettes et conseils d’utilisation, avec une prise de parole adaptée au grand public et une autre aux professionnels.' },
      },
      en: {
        sector: 'For agri-food and seafood, social media tells the story of origin and know-how, and builds a relationship with consumers as well as buyers.',
        problem: { title: 'A brand without a face', text: 'Products are on the shelves but the brand has no online presence: consumers do not recognise it.' },
        solution: { title: 'Origin and usage content', text: 'Harvest, fishing, processing, recipes and usage tips, with one voice for consumers and another for professionals.' },
      },
      ar: {
        sector: 'بالنسبة للصناعات الغذائية ومنتجات البحر، تروي الشبكات الاجتماعية قصة المصدر والخبرة، وتبني علاقة مع المستهلكين ومع المشترين.',
        problem: { title: 'علامة بلا وجه', text: 'المنتجات موجودة في الرفوف لكن العلامة غائبة عن الإنترنت: لا يتعرف عليها المستهلكون.' },
        solution: { title: 'محتوى حول المصدر والاستعمال', text: 'الجني والصيد والتحويل والوصفات ونصائح الاستعمال، بخطاب للعموم وآخر للمهنيين.' },
      },
    },
  },
  market: {
    casablanca: {
      fr: 'À Casablanca, les audiences sont sollicitées en permanence par de nombreuses marques nationales et internationales. Pour être remarquée, une entreprise a besoin d’une ligne éditoriale claire, de contenus tournés chez elle et d’une réactivité forte en commentaires et en messages.',
      en: 'In Casablanca, audiences are constantly solicited by many national and international brands. To be noticed, a business needs a clear editorial line, content shot on its own premises and strong responsiveness in comments and messages.',
      ar: 'في الدار البيضاء، تتعرض الجماهير باستمرار لمحتوى علامات وطنية ودولية كثيرة. لكي تلفت الانتباه، تحتاج الشركة إلى خط تحريري واضح ومحتوى مصور في مقرها وتفاعل سريع في التعليقات والرسائل.',
    },
    rabat: {
      fr: 'À Rabat, de nombreuses organisations communiquent auprès de publics exigeants — institutions, familles, étudiants, patients — qui attendent un ton sérieux et des informations exactes. LinkedIn et Facebook y occupent une place importante aux côtés d’Instagram.',
      en: 'In Rabat, many organisations communicate with demanding audiences — institutions, families, students, patients — who expect a serious tone and accurate information. LinkedIn and Facebook hold an important place alongside Instagram.',
      ar: 'في الرباط، تتواصل مؤسسات كثيرة مع جماهير متطلبة — مؤسسات وأسر وطلبة ومرضى — تنتظر نبرة جادة ومعلومات دقيقة. يحتل لينكدإن وفيسبوك مكانة مهمة إلى جانب إنستغرام.',
    },
    marrakech: {
      fr: 'À Marrakech, l’image de la ville circule largement sur Instagram et TikTok, portée par les voyageurs eux-mêmes. Les établissements doivent se distinguer dans un flux très visuel et répondre à des messages venus du monde entier.',
      en: 'In Marrakech, the city’s image circulates widely on Instagram and TikTok, carried by travellers themselves. Businesses must stand out in a very visual feed and reply to messages from all over the world.',
      ar: 'في مراكش، تنتشر صورة المدينة على نطاق واسع في إنستغرام وتيك توك بفضل المسافرين أنفسهم. على المؤسسات أن تتميز في تدفق بصري كثيف وأن ترد على رسائل قادمة من العالم كله.',
    },
    tanger: {
      fr: 'À Tanger, les audiences sociales mêlent habitants, entreprises des zones industrielles et voisins espagnols. Le choix des langues de publication et des réseaux selon la cible y est une décision stratégique.',
      en: 'In Tangier, social audiences mix residents, companies from the industrial zones and Spanish neighbours. Choosing posting languages and networks by audience is a strategic decision there.',
      ar: 'في طنجة، تمزج الجماهير الاجتماعية بين السكان وشركات المناطق الصناعية والجيران الإسبان. اختيار لغات النشر والشبكات حسب الجمهور قرار استراتيجي.',
    },
    agadir: {
      fr: 'À Agadir, l’activité sur les réseaux suit les saisons touristiques, tandis que les filières agricoles communiquent plutôt vers les professionnels. Un calendrier éditorial adapté aux pics de fréquentation évite de publier dans le vide.',
      en: 'In Agadir, social media activity follows the tourist seasons, while the farming sector communicates mostly with professionals. An editorial calendar adapted to peak periods avoids posting into the void.',
      ar: 'في أكادير، يتبع النشاط على الشبكات المواسم السياحية، بينما تتواصل السلاسل الفلاحية أساسا مع المهنيين. الروزنامة التحريرية الملائمة لفترات الذروة تتفادى النشر دون صدى.',
    },
    dakhla: {
      fr: 'À Dakhla, les réseaux sociaux sont la principale vitrine internationale des acteurs du kitesurf et de l’écotourisme : les vidéos de la lagune voyagent loin. Le défi est de transformer cette visibilité en réservations et en demandes concrètes.',
      en: 'In Dakhla, social media is the main international shop window for kitesurfing and ecotourism businesses: lagoon videos travel far. The challenge is turning that visibility into bookings and concrete enquiries.',
      ar: 'في الداخلة، الشبكات الاجتماعية هي الواجهة الدولية الأساسية لفاعلي الكايت سيرف والسياحة البيئية: تنتشر فيديوهات البحيرة بعيدا. التحدي هو تحويل هذا الظهور إلى حجوزات وطلبات ملموسة.',
    },
    mohammedia: {
      fr: 'À Mohammedia, les habitants suivent autant les comptes casablancais que les commerces de leur ville. Une présence de proximité — événements locaux, vie du quartier, offres réservées à la ville — aide les entreprises à fidéliser une clientèle locale.',
      en: 'In Mohammedia, residents follow Casablanca accounts as much as their own city’s shops. A local presence — local events, neighbourhood life, city-only offers — helps businesses retain local customers.',
      ar: 'في المحمدية، يتابع السكان حسابات الدار البيضاء بقدر ما يتابعون متاجر مدينتهم. الحضور القريب — الأنشطة المحلية وحياة الحي والعروض الخاصة بالمدينة — يساعد الشركات على كسب وفاء الزبناء المحليين.',
    },
    fes: {
      fr: 'À Fès, le patrimoine, l’artisanat et la vie étudiante offrent une matière riche pour les réseaux sociaux, encore peu exploitée par beaucoup d’entreprises locales. Des contenus authentiques et réguliers y gagnent vite en visibilité.',
      en: 'In Fez, heritage, crafts and student life offer rich material for social media, still little used by many local businesses. Authentic, regular content quickly gains visibility there.',
      ar: 'في فاس، يوفر التراث والصناعة التقليدية والحياة الطلابية مادة غنية للشبكات الاجتماعية، ما زالت شركات محلية كثيرة لا تستغلها. المحتوى الأصيل والمنتظم يكسب الظهور بسرعة.',
    },
  },
}
