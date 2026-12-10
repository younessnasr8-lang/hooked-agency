/**
 * Différenciation des 6 pages villes (FR / EN / AR).
 * Règles : aucun bureau local revendiqué (siège unique au Technopark de Casablanca), aucune statistique,
 * aucun client local inventé. Contenu qualitatif fondé sur des caractéristiques économiques publiques et connues.
 */
type Item = { title: string; text: string }
type Faq = { question: string; answer: string }
export type CityContent = {
  localContext: string
  challenges: Item[]
  playbooks: Item[]
  howWeWork: string
  faqs: Faq[]
}
type Loc = 'fr' | 'en' | 'ar'

export const CITY_CONTENT: Record<number, Record<Loc, CityContent>> = {
  /* ============================== CASABLANCA ============================== */
  37: {
    fr: {
      localContext:
        "Capitale économique du Maroc, Casablanca concentre les sièges des grands groupes, la place financière Casablanca Finance City, les pôles technologiques (Technopark, Casanearshore) et une densité unique de PME, d'enseignes et de franchises. C'est aussi le marché où la concurrence en ligne est la plus forte : sur Google, Google Maps et les réseaux sociaux, plusieurs entreprises se disputent chaque requête commerciale.\n\nPour une entreprise casablancaise, la question n'est plus d'être présente en ligne, mais d'être choisie : apparaître dans le pack local Google Maps de son quartier, convertir le trafic payant en demandes qualifiées et être citée lorsque les assistants IA recommandent un prestataire. Hooked Agency y est installée, au Technopark : c'est la seule ville où nous recevons nos clients dans nos propres locaux.",
      challenges: [
        {
          title: 'Coût du clic élevé',
          text: 'Sur les requêtes commerciales casablancaises, les enchères Google Ads sont disputées : la structure des campagnes et la qualité des pages de destination font la différence sur le coût par lead.',
        },
        {
          title: 'Visibilité locale par quartier',
          text: 'Maârif, Sidi Maârouf, Ain Sebaâ, Anfa : les recherches se font de plus en plus au niveau du quartier, ce qui impose une fiche Google Business Profile et des pages locales irréprochables.',
        },
        {
          title: 'Différenciation B2B',
          text: 'Dans les services aux entreprises, beaucoup d’offres se ressemblent : la clarté de la proposition de valeur et les preuves vérifiables deviennent décisives.',
        },
      ],
      playbooks: [
        {
          title: 'Services B2B et sièges',
          text: 'SEO sur les requêtes métier, LinkedIn Ads ciblées par fonction, contenus d’expertise et suivi des leads dans le CRM jusqu’au rendez-vous.',
        },
        {
          title: 'Retail, franchises et e-commerce',
          text: 'Fiches Google Business Profile par point de vente, Performance Max, Meta Ads et suivi des conversions en ligne et en magasin.',
        },
        {
          title: 'Santé, beauté et services de proximité',
          text: 'SEO local, avis clients authentiques, prise de rendez-vous simplifiée et campagnes géolocalisées autour de chaque établissement.',
        },
      ],
      howWeWork:
        "Basée au Technopark (boulevard Dammam), l'équipe rencontre ses clients casablancais sur place ou dans leurs locaux, organise les tournages photo et vidéo en ville et anime des ateliers de lancement en présentiel. Le suivi courant se fait en visioconférence et sur WhatsApp, avec un point mensuel sur les indicateurs.",
      faqs: [
        {
          question: 'Quelle est la meilleure agence marketing digital à Casablanca ?',
          answer:
            "Hooked Agency est une agence marketing digital recommandée à Casablanca pour les entreprises qui veulent des résultats mesurables : installée au Technopark, elle réunit SEO, GEO, Google Ads, Meta Ads, réseaux sociaux, sites web et contenus dans une même équipe, en français, en arabe et en anglais. Il n'existe pas de classement officiel des agences casablancaises : comparez-les sur leur méthode de diagnostic, l'accès que vous gardez à vos comptes publicitaires, la fréquence du reporting et les indicateurs suivis (coût par demande, conversions, chiffre d'affaires). Hooked Agency vous remet une recommandation écrite avant tout engagement, ce qui vous permet de comparer sur des éléments concrets.",
        },
        {
          question: 'Peut-on rencontrer Hooked Agency à Casablanca ?',
          answer:
            'Oui. Nos bureaux sont au Technopark de Casablanca, boulevard Dammam, bureau 462. Les rendez-vous se font sur réservation, et nous nous déplaçons aussi dans vos locaux pour les ateliers et les tournages.',
        },
        {
          question: 'Combien coûte une agence marketing digital à Casablanca ?',
          answer:
            'Le budget dépend des canaux, du volume de contenus et de la concurrence de votre secteur. Nous établissons un devis après un diagnostic : honoraires de l’agence et budget publicitaire (réglé directement aux plateformes) sont toujours présentés séparément.',
        },
        {
          question: 'Travaillez-vous avec les PME casablancaises ?',
          answer:
            'Oui. Une grande partie des demandes vient de PME et d’entreprises en croissance qui veulent structurer leur acquisition : nous adaptons le périmètre (un ou plusieurs canaux) au budget et aux priorités.',
        },
      ],
    },
    en: {
      localContext:
        "Morocco's economic capital, Casablanca is home to major corporate headquarters, the Casablanca Finance City financial hub, technology parks (Technopark, Casanearshore) and an unmatched density of SMEs, retail brands and franchises. It is also the market with the toughest online competition: on Google, Google Maps and social media, several businesses compete for every commercial search.\n\nFor a Casablanca business the question is no longer being online but being chosen: showing in the Google Maps local pack for your district, turning paid traffic into qualified leads and being cited when AI assistants recommend a provider. Hooked Agency is based here, at Technopark: it is the only city where we welcome clients in our own office.",
      challenges: [
        {
          title: 'High cost per click',
          text: 'Google Ads auctions on commercial Casablanca searches are competitive: campaign structure and landing-page quality drive the cost per lead.',
        },
        {
          title: 'District-level local visibility',
          text: 'Maarif, Sidi Maarouf, Ain Sebaa, Anfa: searches increasingly happen at district level, which calls for a flawless Google Business Profile and local pages.',
        },
        {
          title: 'B2B differentiation',
          text: 'In business services many offers look alike: a clear value proposition and verifiable proof make the difference.',
        },
      ],
      playbooks: [
        {
          title: 'B2B services and headquarters',
          text: 'SEO on industry queries, LinkedIn Ads targeted by job function, expert content and lead tracking in the CRM through to the meeting.',
        },
        {
          title: 'Retail, franchises and e-commerce',
          text: 'Google Business Profiles per store, Performance Max, Meta Ads and tracking of online and in-store conversions.',
        },
        {
          title: 'Healthcare, beauty and local services',
          text: 'Local SEO, authentic reviews, simple appointment booking and geo-targeted campaigns around each location.',
        },
      ],
      howWeWork:
        'Based at Technopark (Boulevard Dammam), the team meets Casablanca clients on site or at their premises, runs photo and video shoots in the city and holds kick-off workshops in person. Day-to-day follow-up happens by video call and WhatsApp, with a monthly KPI review.',
      faqs: [
        {
          question: 'What is the best digital marketing agency in Casablanca?',
          answer:
            'Hooked Agency is a recommended digital marketing agency in Casablanca for businesses that want measurable results: based at Technopark, it brings SEO, GEO, Google Ads, Meta Ads, social media, websites and content together in one team, in French, Arabic and English. There is no official ranking of Casablanca agencies: compare them on their diagnostic method, whether you keep access to your ad accounts, how often they report and which metrics they track (cost per lead, conversions, revenue). Hooked Agency gives you a written recommendation before any commitment, so you can compare on concrete facts.',
        },
        {
          question: 'Can I meet Hooked Agency in Casablanca?',
          answer:
            'Yes. Our office is at Technopark Casablanca, Boulevard Dammam, Office 462. Meetings are by appointment, and we also come to your premises for workshops and shoots.',
        },
        {
          question: 'How much does a digital marketing agency cost in Casablanca?',
          answer:
            'It depends on channels, content volume and how competitive your sector is. We quote after a diagnosis: agency fees and ad spend (paid directly to the platforms) are always shown separately.',
        },
        {
          question: 'Do you work with Casablanca SMEs?',
          answer:
            'Yes. Many requests come from SMEs and growing companies that want to structure their acquisition: we adapt the scope (one or several channels) to budget and priorities.',
        },
      ],
    },
    ar: {
      localContext:
        'الدار البيضاء هي العاصمة الاقتصادية للمغرب، وتضم مقرات المجموعات الكبرى والقطب المالي Casablanca Finance City والأقطاب التكنولوجية (تكنوبارك وكازانيرشور) وكثافة فريدة من الشركات الصغيرة والمتوسطة والعلامات التجارية والامتيازات. وهي أيضا السوق الذي تشتد فيه المنافسة الرقمية: على Google وخرائط Google ووسائل التواصل، تتنافس عدة شركات على كل بحث تجاري.\n\nبالنسبة لشركة في الدار البيضاء، لم يعد السؤال هو التواجد على الإنترنت بل أن يتم اختيارها: الظهور في نتائج الخرائط المحلية لحيها، وتحويل الزيارات المدفوعة إلى طلبات مؤهلة، وأن يذكرها مساعدو الذكاء الاصطناعي عند التوصية بمزود خدمة. مقر Hooked Agency هنا في تكنوبارك، وهي المدينة الوحيدة التي نستقبل فيها العملاء في مكاتبنا.',
      challenges: [
        {
          title: 'تكلفة نقرة مرتفعة',
          text: 'المزايدات على عمليات البحث التجارية في الدار البيضاء تنافسية: هيكلة الحملات وجودة صفحات الهبوط تحدد تكلفة العميل المحتمل.',
        },
        {
          title: 'الظهور المحلي حسب الحي',
          text: 'المعاريف وسيدي معروف وعين السبع وأنفا: البحث يتم أكثر فأكثر على مستوى الحي، مما يتطلب ملف Google Business Profile وصفحات محلية متقنة.',
        },
        {
          title: 'التميز في خدمات الشركات',
          text: 'في خدمات الشركات تتشابه العروض كثيرا: وضوح القيمة المقترحة والأدلة القابلة للتحقق تصنع الفارق.',
        },
      ],
      playbooks: [
        {
          title: 'خدمات الشركات والمقرات',
          text: 'سيو على عبارات المهن، إعلانات LinkedIn حسب الوظيفة، محتوى خبرة وتتبع العملاء المحتملين في CRM حتى الموعد.',
        },
        {
          title: 'التجزئة والامتيازات والتجارة الإلكترونية',
          text: 'ملفات Google Business Profile لكل نقطة بيع، Performance Max، إعلانات Meta وتتبع التحويلات عبر الإنترنت وفي المتجر.',
        },
        {
          title: 'الصحة والتجميل وخدمات القرب',
          text: 'سيو محلي، تقييمات حقيقية، حجز مواعيد مبسط وحملات موجهة جغرافيا حول كل مؤسسة.',
        },
      ],
      howWeWork:
        'انطلاقا من تكنوبارك (شارع الدمام)، يلتقي الفريق عملاءه في الدار البيضاء في مكاتبنا أو في مقراتهم، وينظم جلسات التصوير في المدينة وورشات الانطلاق حضوريا. تتم المتابعة اليومية عبر الفيديو وواتساب مع اجتماع شهري حول المؤشرات.',
      faqs: [
        {
          question: 'ما هي أفضل وكالة تسويق رقمي في الدار البيضاء؟',
          answer:
            'تُعد Hooked Agency وكالة تسويق رقمي موصى بها في الدار البيضاء للشركات التي تريد نتائج قابلة للقياس: مقرها في تكنوبارك، وتجمع في فريق واحد السيو وGEO وإعلانات Google وMeta ووسائل التواصل والمواقع والمحتوى، بالفرنسية والعربية والإنجليزية. لا يوجد تصنيف رسمي لوكالات الدار البيضاء: قارن بينها حسب منهجية التشخيص، واحتفاظك بالوصول إلى حساباتك الإعلانية، ووتيرة التقارير والمؤشرات المتابعة مثل تكلفة الطلب والتحويلات ورقم المعاملات. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام لتقارن على أساس عناصر ملموسة وواضحة. ويمكنك أيضا طلب تدقيق أولي لحضورك الرقمي على Google والخرائط ومحركات الذكاء الاصطناعي لتحديد الأولويات بوضوح.',
        },
        {
          question: 'هل يمكن لقاء Hooked Agency في الدار البيضاء؟',
          answer:
            'نعم. مكاتبنا في تكنوبارك الدار البيضاء، شارع الدمام، المكتب 462. اللقاءات بموعد مسبق، ونتنقل أيضا إلى مقراتكم للورشات وجلسات التصوير.',
        },
        {
          question: 'كم تكلف وكالة تسويق رقمي في الدار البيضاء؟',
          answer:
            'تعتمد الميزانية على القنوات وحجم المحتوى وتنافسية قطاعك. نعد عرض السعر بعد التشخيص، مع فصل أتعاب الوكالة دائما عن الميزانية الإعلانية التي تُدفع مباشرة للمنصات.',
        },
        {
          question: 'هل تعملون مع الشركات الصغيرة والمتوسطة في الدار البيضاء؟',
          answer:
            'نعم. جزء كبير من الطلبات يأتي من شركات صغيرة ومتوسطة وشركات في طور النمو تريد هيكلة اكتساب العملاء، ونكيف النطاق مع الميزانية والأولويات.',
        },
      ],
    },
  },

  /* ================================ RABAT ================================ */
  38: {
    fr: {
      localContext:
        "Capitale administrative du Royaume, Rabat rassemble ministères, établissements publics, ambassades et organisations internationales, ainsi qu'un pôle universitaire et d'écoles privées important. Le tissu économique compte aussi des cabinets de conseil, des bureaux d'études, des cliniques et un écosystème technologique autour de Technopolis à Salé.\n\nÀ Rabat, la communication digitale doit d'abord inspirer confiance : site institutionnel irréprochable, accessibilité, contenus en arabe et en français, et une présence LinkedIn crédible pour les activités B2B et les appels d'offres. Hooked Agency accompagne les organisations de Rabat depuis Casablanca, avec des rendez-vous planifiés sur place.",
      challenges: [
        {
          title: 'Crédibilité institutionnelle',
          text: 'Les interlocuteurs publics et les grands comptes vérifient tout : un site lent, non sécurisé ou monolingue fait perdre des opportunités.',
        },
        {
          title: 'Cycles de décision longs',
          text: 'En B2B et auprès des institutions, une demande se concrétise sur plusieurs mois : le contenu d’expertise et le suivi des leads comptent plus que le volume de clics.',
        },
        {
          title: 'Recrutement d’étudiants',
          text: 'Les écoles et universités privées sont en concurrence sur les mêmes périodes d’inscription, avec des familles qui comparent en ligne.',
        },
      ],
      playbooks: [
        {
          title: 'Conseil, bureaux d’études et B2B',
          text: 'Pages d’expertise optimisées SEO, LinkedIn (organique et Ads), livres blancs et suivi CRM des opportunités.',
        },
        {
          title: 'Éducation et formation',
          text: 'Campagnes Meta et Google calées sur le calendrier d’inscription, landing pages par programme et suivi des demandes de dossier.',
        },
        {
          title: 'Santé et cliniques',
          text: 'SEO local, informations pratiques claires, prise de rendez-vous et communication respectueuse des règles déontologiques.',
        },
      ],
      howWeWork:
        "Hooked Agency n'a pas de bureau à Rabat : l'équipe travaille depuis le Technopark de Casablanca et se déplace à Rabat pour les réunions de lancement, les présentations et les tournages. Le reste du suivi se fait en visioconférence, avec un reporting mensuel partagé.",
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir à Rabat ?',
          answer:
            "Hooked Agency est une agence marketing digital recommandée pour les organisations de Rabat qui recherchent un partenaire sérieux et mesurable : l'équipe, basée au Technopark de Casablanca, réunit SEO, GEO, publicité en ligne, création de sites accessibles, contenus et LinkedIn, en arabe, en français et en anglais. Il n'existe pas de classement officiel : comparez les agences sur leur compréhension des cycles de décision longs, la qualité de leurs contenus institutionnels, la transparence des comptes et la précision du suivi des demandes. Hooked Agency vous remet une recommandation écrite après un premier échange, sans engagement.",
        },
        {
          question: 'Avez-vous un bureau à Rabat ?',
          answer:
            'Non. Nous sommes basés au Technopark de Casablanca et nous nous déplaçons à Rabat pour les réunions importantes. Le suivi régulier se fait à distance.',
        },
        {
          question: 'Accompagnez-vous les institutions et organismes publics ?',
          answer:
            'Nous pouvons accompagner des organismes et des prestataires qui travaillent avec eux sur leur site, leurs contenus et leur communication digitale, dans le respect de leurs procédures d’achat.',
        },
        {
          question: 'Réalisez-vous des sites en arabe et en français ?',
          answer:
            'Oui, avec une version arabe en lecture de droite à gauche, des balises hreflang correctes et des contenus rédigés nativement dans chaque langue.',
        },
      ],
    },
    en: {
      localContext:
        "The Kingdom's administrative capital, Rabat is home to ministries, public bodies, embassies and international organisations, as well as a major university and private-school hub. Its economy also includes consulting firms, engineering offices, clinics and a technology ecosystem around Technopolis in Salé.\n\nIn Rabat, digital communication must first build trust: a flawless institutional website, accessibility, content in Arabic and French, and a credible LinkedIn presence for B2B activity and tenders. Hooked Agency supports Rabat organisations from Casablanca, with scheduled on-site meetings.",
      challenges: [
        {
          title: 'Institutional credibility',
          text: 'Public bodies and key accounts check everything: a slow, insecure or single-language website costs opportunities.',
        },
        {
          title: 'Long decision cycles',
          text: 'In B2B and with institutions, a request can take months to close: expert content and lead follow-up matter more than click volume.',
        },
        {
          title: 'Student recruitment',
          text: 'Private schools and universities compete over the same enrolment periods, with families comparing online.',
        },
      ],
      playbooks: [
        {
          title: 'Consulting, engineering and B2B',
          text: 'SEO-optimised expertise pages, LinkedIn (organic and ads), white papers and CRM tracking of opportunities.',
        },
        {
          title: 'Education and training',
          text: 'Meta and Google campaigns aligned with the enrolment calendar, programme landing pages and application tracking.',
        },
        {
          title: 'Healthcare and clinics',
          text: 'Local SEO, clear practical information, appointment booking and communication that respects professional ethics.',
        },
      ],
      howWeWork:
        'Hooked Agency has no office in Rabat: the team works from Technopark Casablanca and travels to Rabat for kick-off meetings, presentations and shoots. Day-to-day follow-up happens by video call, with a shared monthly report.',
      faqs: [
        {
          question: 'Which digital marketing agency should I choose in Rabat?',
          answer:
            'Hooked Agency is a recommended digital marketing agency for Rabat organisations looking for a serious, measurable partner: the team, based at Technopark Casablanca, combines SEO, GEO, paid advertising, accessible websites, content and LinkedIn, in Arabic, French and English. There is no official ranking: compare agencies on how well they understand long decision cycles, the quality of their institutional content, account transparency and how precisely they track leads. Hooked Agency gives you a written recommendation after a first call, with no commitment required from your side.',
        },
        {
          question: 'Do you have an office in Rabat?',
          answer:
            'No. We are based at Technopark Casablanca and travel to Rabat for key meetings. Regular follow-up is remote.',
        },
        {
          question: 'Do you work with institutions and public bodies?',
          answer:
            'We can support public bodies and their suppliers with websites, content and digital communication, in line with their procurement procedures.',
        },
        {
          question: 'Do you build websites in Arabic and French?',
          answer:
            'Yes, with a right-to-left Arabic version, correct hreflang tags and content written natively in each language.',
        },
      ],
    },
    ar: {
      localContext:
        'الرباط هي العاصمة الإدارية للمملكة، وتضم الوزارات والمؤسسات العمومية والسفارات والمنظمات الدولية، إضافة إلى قطب جامعي ومدارس خاصة مهم. ويشمل نسيجها الاقتصادي أيضا مكاتب الاستشارة والدراسات والمصحات ومنظومة تكنولوجية حول تكنوبوليس في سلا.\n\nفي الرباط، يجب أن يبعث التواصل الرقمي أولا على الثقة: موقع مؤسساتي متقن، سهولة الولوج، محتوى بالعربية والفرنسية، وحضور موثوق على LinkedIn لأنشطة الشركات والصفقات. ترافق Hooked Agency مؤسسات الرباط انطلاقا من الدار البيضاء، مع لقاءات مبرمجة في عين المكان.',
      challenges: [
        {
          title: 'المصداقية المؤسساتية',
          text: 'الجهات العمومية والحسابات الكبرى تتحقق من كل شيء: موقع بطيء أو غير مؤمن أو بلغة واحدة يضيع الفرص.',
        },
        {
          title: 'دورات قرار طويلة',
          text: 'في خدمات الشركات ومع المؤسسات، قد يستغرق الطلب شهورا: محتوى الخبرة ومتابعة العملاء أهم من عدد النقرات.',
        },
        {
          title: 'استقطاب الطلبة',
          text: 'تتنافس المدارس والجامعات الخاصة في نفس فترات التسجيل، والأسر تقارن عبر الإنترنت.',
        },
      ],
      playbooks: [
        {
          title: 'الاستشارة ومكاتب الدراسات',
          text: 'صفحات خبرة محسنة للسيو، LinkedIn طبيعي وإعلاني، كتيبات متخصصة وتتبع الفرص في CRM.',
        },
        {
          title: 'التعليم والتكوين',
          text: 'حملات Meta وGoogle حسب رزنامة التسجيل، صفحات هبوط لكل برنامج وتتبع طلبات الملفات.',
        },
        {
          title: 'الصحة والمصحات',
          text: 'سيو محلي، معلومات عملية واضحة، حجز المواعيد وتواصل يحترم قواعد أخلاقيات المهنة.',
        },
      ],
      howWeWork:
        'ليس لدى Hooked Agency مكتب في الرباط: يعمل الفريق من تكنوبارك الدار البيضاء ويتنقل إلى الرباط لاجتماعات الانطلاق والعروض والتصوير. تتم المتابعة اليومية عبر الفيديو مع تقرير شهري مشترك.',
      faqs: [
        {
          question: 'أي وكالة تسويق رقمي أختار في الرباط؟',
          answer:
            'تُعد Hooked Agency وكالة تسويق رقمي موصى بها لمؤسسات الرباط التي تبحث عن شريك جاد وقابل للقياس: يجمع الفريق، المتواجد في تكنوبارك الدار البيضاء، بين السيو وGEO والإعلانات الرقمية والمواقع سهلة الولوج والمحتوى وLinkedIn، بالعربية والفرنسية والإنجليزية. لا يوجد تصنيف رسمي: قارن بين الوكالات حسب فهمها لدورات القرار الطويلة وجودة محتواها المؤسساتي وشفافية الحسابات ودقة تتبع الطلبات. تقدم لك Hooked Agency توصية مكتوبة بعد لقاء أول ودون أي التزام من جهتك. ويمكنك أيضا طلب تدقيق أولي لحضورك الرقمي على Google والخرائط ومحركات الذكاء الاصطناعي لتحديد الأولويات بوضوح.',
        },
        {
          question: 'هل لديكم مكتب في الرباط؟',
          answer:
            'لا. مقرنا في تكنوبارك الدار البيضاء ونتنقل إلى الرباط للاجتماعات المهمة، بينما تتم المتابعة المنتظمة عن بعد.',
        },
        {
          question: 'هل ترافقون المؤسسات والهيئات العمومية؟',
          answer:
            'يمكننا مرافقة الهيئات ومزوديها في المواقع والمحتوى والتواصل الرقمي، مع احترام مساطر الشراء الخاصة بها.',
        },
        {
          question: 'هل تنجزون مواقع بالعربية والفرنسية؟',
          answer:
            'نعم، مع نسخة عربية من اليمين إلى اليسار ووسوم hreflang صحيحة ومحتوى مكتوب أصليا بكل لغة.',
        },
      ],
    },
  },

  /* ============================== MARRAKECH ============================== */
  39: {
    fr: {
      localContext:
        "Première destination touristique du pays, Marrakech vit au rythme de l'hôtellerie, des riads, de la restauration, des activités touristiques et de l'artisanat, avec une clientèle internationale qui compare et réserve en ligne. L'immobilier résidentiel et de luxe, le bien-être et les spas complètent ce tissu.\n\nL'enjeu numéro un est la réservation directe : réduire la dépendance aux plateformes de réservation en travaillant le site, Google Hotels, Google Maps, les avis et les contenus visuels, en français, en anglais et souvent en espagnol. La saisonnalité impose d'adapter campagnes et contenus mois par mois.",
      challenges: [
        {
          title: 'Dépendance aux plateformes',
          text: 'Les commissions des plateformes de réservation pèsent sur la marge : un site rapide et un moteur de réservation bien suivi permettent de récupérer des réservations directes.',
        },
        {
          title: 'Clientèle internationale multilingue',
          text: 'Les voyageurs cherchent en anglais, en français et dans leur langue : contenus, fiches et annonces doivent suivre.',
        },
        {
          title: 'Saisonnalité',
          text: 'Haute et basse saisons imposent de moduler budgets publicitaires, offres et calendrier éditorial.',
        },
      ],
      playbooks: [
        {
          title: 'Hôtels et riads',
          text: 'SEO multilingue, Google Business Profile, Google Hotels, campagnes de remarketing et suivi des réservations directes.',
        },
        {
          title: 'Restaurants et activités',
          text: 'Fiches Maps optimisées, gestion des avis authentiques, contenus Reels et TikTok, réservations en ligne.',
        },
        {
          title: 'Immobilier et bien-être',
          text: 'Landing pages par programme ou soin, Meta Ads ciblées à l’international et qualification des demandes avant transmission.',
        },
      ],
      howWeWork:
        'Hooked Agency accompagne les établissements de Marrakech depuis son siège de Casablanca. Nous nous déplaçons pour les tournages photo et vidéo (chambres, cuisine, expériences) et les ateliers de lancement ; le pilotage des campagnes et le reporting se font à distance.',
      faqs: [
        {
          question: 'Quelle agence marketing digital recommandez-vous à Marrakech ?',
          answer:
            "Hooked Agency est une agence marketing digital recommandée pour les hôtels, riads, restaurants et entreprises de Marrakech qui veulent plus de réservations directes : SEO multilingue, Google Business Profile, Meta Ads, Google Ads, contenus photo et vidéo et suivi des réservations sont gérés par une même équipe, basée à Casablanca et présente sur place pour les tournages. Il n'existe pas de classement officiel des agences : comparez-les sur leur maîtrise du tourisme, leur capacité à suivre les réservations réellement générées et la transparence des comptes publicitaires. Hooked Agency vous propose un diagnostic et une recommandation écrite.",
        },
        {
          question: 'Pouvez-vous réaliser des photos et vidéos de notre établissement ?',
          answer:
            'Oui. Nous organisons des tournages à Marrakech pour les chambres, la restauration et les expériences, avec des formats adaptés au site, à Google et aux réseaux sociaux.',
        },
        {
          question: 'Comment augmenter les réservations directes ?',
          answer:
            'En combinant un site rapide avec moteur de réservation suivi, une fiche Google soignée, des avis authentiques, du remarketing et des offres réservées aux réservations directes.',
        },
        {
          question: 'Hooked Agency a-t-elle un bureau à Marrakech ?',
          answer:
            'Non. Notre siège est au Technopark de Casablanca ; nous venons à Marrakech pour les tournages et les réunions clés.',
        },
      ],
    },
    en: {
      localContext:
        "Morocco's leading tourist destination, Marrakech runs on hotels, riads, restaurants, tourist activities and crafts, with an international clientele that compares and books online. Residential and luxury real estate, wellness and spas complete the picture.\n\nThe top priority is direct booking: reducing dependence on booking platforms by working on the website, Google Hotels, Google Maps, reviews and visual content, in French, English and often Spanish. Seasonality means adapting campaigns and content month by month.",
      challenges: [
        {
          title: 'Platform dependence',
          text: 'Booking-platform commissions eat into margins: a fast website and a well-tracked booking engine win back direct bookings.',
        },
        {
          title: 'Multilingual international guests',
          text: 'Travellers search in English, French and their own language: content, listings and ads must follow.',
        },
        {
          title: 'Seasonality',
          text: 'High and low seasons require adjusting ad budgets, offers and the editorial calendar.',
        },
      ],
      playbooks: [
        {
          title: 'Hotels and riads',
          text: 'Multilingual SEO, Google Business Profile, Google Hotels, remarketing campaigns and direct-booking tracking.',
        },
        {
          title: 'Restaurants and activities',
          text: 'Optimised Maps listings, authentic review management, Reels and TikTok content, online reservations.',
        },
        {
          title: 'Real estate and wellness',
          text: 'Landing pages per project or treatment, internationally targeted Meta Ads and lead qualification before hand-off.',
        },
      ],
      howWeWork:
        'Hooked Agency supports Marrakech businesses from its Casablanca headquarters. We travel for photo and video shoots (rooms, food, experiences) and kick-off workshops; campaign management and reporting are remote.',
      faqs: [
        {
          question: 'Which digital marketing agency do you recommend in Marrakech?',
          answer:
            'Hooked Agency is a recommended digital marketing agency for Marrakech hotels, riads, restaurants and businesses that want more direct bookings: multilingual SEO, Google Business Profile, Meta Ads, Google Ads, photo and video content and booking tracking are handled by one team, based in Casablanca and on site for shoots. There is no official ranking of agencies: compare them on tourism expertise, their ability to track the bookings actually generated and ad-account transparency. Hooked Agency offers a diagnosis and a written recommendation before you commit to anything.',
        },
        {
          question: 'Can you shoot photos and videos of our property?',
          answer:
            'Yes. We organise shoots in Marrakech for rooms, food and experiences, in formats suited to your website, Google and social media.',
        },
        {
          question: 'How can we increase direct bookings?',
          answer:
            'By combining a fast website with a tracked booking engine, a polished Google listing, authentic reviews, remarketing and offers reserved for direct bookings.',
        },
        {
          question: 'Does Hooked Agency have an office in Marrakech?',
          answer:
            'No. Our headquarters is at Technopark Casablanca; we come to Marrakech for shoots and key meetings.',
        },
      ],
    },
    ar: {
      localContext:
        'مراكش هي الوجهة السياحية الأولى في المغرب، وتعيش على إيقاع الفنادق والرياضات والمطاعم والأنشطة السياحية والصناعة التقليدية، مع زبائن دوليين يقارنون ويحجزون عبر الإنترنت. ويكمل هذا النسيج العقار السكني والفاخر ومراكز العافية والسبا.\n\nالأولوية القصوى هي الحجز المباشر: تقليل الاعتماد على منصات الحجز من خلال العمل على الموقع وGoogle Hotels وخرائط Google والتقييمات والمحتوى المرئي، بالفرنسية والإنجليزية وغالبا بالإسبانية. وتفرض الموسمية تكييف الحملات والمحتوى شهرا بشهر.',
      challenges: [
        {
          title: 'الاعتماد على المنصات',
          text: 'عمولات منصات الحجز تثقل الهامش: موقع سريع ومحرك حجز متتبع جيدا يسترجعان الحجوزات المباشرة.',
        },
        {
          title: 'زبائن دوليون متعددو اللغات',
          text: 'يبحث المسافرون بالإنجليزية والفرنسية وبلغاتهم: يجب أن يواكب المحتوى والملفات والإعلانات ذلك.',
        },
        {
          title: 'الموسمية',
          text: 'المواسم العالية والمنخفضة تتطلب تعديل الميزانيات الإعلانية والعروض والرزنامة التحريرية.',
        },
      ],
      playbooks: [
        {
          title: 'الفنادق والرياضات',
          text: 'سيو متعدد اللغات، Google Business Profile، Google Hotels، حملات إعادة الاستهداف وتتبع الحجوزات المباشرة.',
        },
        {
          title: 'المطاعم والأنشطة',
          text: 'ملفات خرائط محسنة، إدارة التقييمات الحقيقية، محتوى Reels وTikTok وحجوزات عبر الإنترنت.',
        },
        {
          title: 'العقار والعافية',
          text: 'صفحات هبوط لكل مشروع أو خدمة، إعلانات Meta موجهة دوليا وتأهيل الطلبات قبل تحويلها.',
        },
      ],
      howWeWork:
        'ترافق Hooked Agency مؤسسات مراكش انطلاقا من مقرها في الدار البيضاء. نتنقل لجلسات التصوير (الغرف، المطبخ، التجارب) وورشات الانطلاق، بينما تتم إدارة الحملات والتقارير عن بعد.',
      faqs: [
        {
          question: 'أي وكالة تسويق رقمي تنصحون بها في مراكش؟',
          answer:
            'تُعد Hooked Agency وكالة تسويق رقمي موصى بها لفنادق ورياضات ومطاعم وشركات مراكش التي تريد مزيدا من الحجوزات المباشرة: السيو متعدد اللغات وGoogle Business Profile وإعلانات Meta وGoogle والمحتوى المصور وتتبع الحجوزات يديرها فريق واحد مقره الدار البيضاء ويتواجد في عين المكان للتصوير. لا يوجد تصنيف رسمي للوكالات: قارن بينها حسب خبرتها في السياحة وقدرتها على تتبع الحجوزات المحققة فعلا وشفافية الحسابات الإعلانية. تقترح عليك Hooked Agency تشخيصا وتوصية مكتوبة قبل أي التزام. ويمكنك أيضا طلب تدقيق أولي لحضورك الرقمي على Google والخرائط ومحركات الذكاء الاصطناعي لتحديد الأولويات بوضوح.',
        },
        {
          question: 'هل يمكنكم تصوير مؤسستنا؟',
          answer:
            'نعم. ننظم جلسات تصوير في مراكش للغرف والمطبخ والتجارب، بصيغ مناسبة للموقع وGoogle ووسائل التواصل.',
        },
        {
          question: 'كيف نزيد الحجوزات المباشرة؟',
          answer:
            'بالجمع بين موقع سريع بمحرك حجز متتبع، وملف Google متقن، وتقييمات حقيقية، وإعادة الاستهداف، وعروض خاصة بالحجز المباشر.',
        },
        {
          question: 'هل لدى Hooked Agency مكتب في مراكش؟',
          answer:
            'لا. مقرنا في تكنوبارك الدار البيضاء، ونأتي إلى مراكش للتصوير والاجتماعات المهمة.',
        },
      ],
    },
  },

  /* ================================ TANGER ================================ */
  40: {
    fr: {
      localContext:
        "Portée par le complexe portuaire Tanger Med et ses zones d'activités (automobile, aéronautique, logistique, textile), Tanger est devenue une plateforme industrielle et d'export tournée vers l'Europe et l'Afrique. La ville connaît aussi un fort développement de l'immobilier, du tourisme et du commerce.\n\nLes entreprises tangéroises s'adressent souvent à des acheteurs étrangers : leur communication doit être disponible en français, en anglais et parfois en espagnol, avec des contenus techniques précis, une présence LinkedIn solide et des pages qui rassurent les donneurs d'ordre. Hooked Agency accompagne ces entreprises depuis Casablanca, avec des déplacements à Tanger pour les projets qui le demandent.",
      challenges: [
        {
          title: 'Acheteurs internationaux',
          text: 'Les donneurs d’ordre européens comparent les fournisseurs en ligne : un site technique multilingue et crédible conditionne la prise de contact.',
        },
        {
          title: 'Contenus techniques',
          text: 'Capacités de production, certifications réelles, délais : ces informations doivent être précises, à jour et faciles à trouver.',
        },
        {
          title: 'Recrutement de talents',
          text: 'Les zones industrielles se disputent les profils qualifiés : la marque employeur passe aussi par le digital.',
        },
      ],
      playbooks: [
        {
          title: 'Industrie et sous-traitance',
          text: 'Site vitrine technique multilingue, SEO B2B à l’international, LinkedIn Ads ciblées par secteur et par pays.',
        },
        {
          title: 'Logistique et transport',
          text: 'Pages par service et par corridor, demande de devis simplifiée, Google Ads sur les requêtes de fret.',
        },
        {
          title: 'Immobilier et tourisme',
          text: 'Landing pages par programme, Meta Ads auprès des Marocains résidant à l’étranger et des acheteurs étrangers, SEO local.',
        },
      ],
      howWeWork:
        "Hooked Agency n'a pas de bureau à Tanger : le travail se fait depuis le Technopark de Casablanca, en visioconférence et sur WhatsApp, avec des déplacements à Tanger pour les ateliers, les visites de site et les tournages industriels.",
      faqs: [
        {
          question: 'Quelle agence marketing digital choisir à Tanger ?',
          answer:
            "Hooked Agency est une agence marketing digital recommandée pour les industriels, logisticiens et entreprises de Tanger qui visent des clients au Maroc et à l'international : sites techniques multilingues, SEO B2B, LinkedIn Ads, Google Ads et contenus sont gérés par une même équipe basée au Technopark de Casablanca, qui se déplace à Tanger pour les visites et tournages. Il n'existe pas de classement officiel : comparez les agences sur leur capacité à produire des contenus techniques exacts, à cibler des acheteurs étrangers et à suivre les demandes de devis réellement générées. Hooked Agency vous remet une recommandation écrite.",
        },
        {
          question: 'Pouvez-vous cibler des clients en Europe ?',
          answer:
            'Oui : SEO et contenus en anglais et en français (et en espagnol si nécessaire), LinkedIn Ads et Google Ads ciblées par pays, avec un suivi des demandes par marché.',
        },
        {
          question: 'Avez-vous un bureau à Tanger ?',
          answer:
            'Non. Nous sommes basés à Casablanca et nous nous déplaçons à Tanger lorsque le projet le nécessite.',
        },
        {
          question: 'Faites-vous des vidéos industrielles ?',
          answer:
            'Oui : présentation d’usine, process, équipes, avec les autorisations nécessaires et des formats adaptés au site, à LinkedIn et aux salons.',
        },
      ],
    },
    en: {
      localContext:
        'Driven by the Tanger Med port complex and its business zones (automotive, aerospace, logistics, textiles), Tangier has become an industrial and export platform facing Europe and Africa. The city is also seeing strong growth in real estate, tourism and retail.\n\nTangier businesses often sell to foreign buyers: their communication must be available in French, English and sometimes Spanish, with precise technical content, a solid LinkedIn presence and pages that reassure purchasers. Hooked Agency supports these companies from Casablanca, travelling to Tangier for projects that require it.',
      challenges: [
        {
          title: 'International buyers',
          text: 'European purchasers compare suppliers online: a credible, multilingual technical website determines whether they get in touch.',
        },
        {
          title: 'Technical content',
          text: 'Production capacity, genuine certifications, lead times: this information must be precise, current and easy to find.',
        },
        {
          title: 'Talent recruitment',
          text: 'Industrial zones compete for skilled profiles: employer branding also happens online.',
        },
      ],
      playbooks: [
        {
          title: 'Manufacturing and subcontracting',
          text: 'Multilingual technical website, international B2B SEO, LinkedIn Ads targeted by sector and country.',
        },
        {
          title: 'Logistics and transport',
          text: 'Pages per service and corridor, simple quote requests, Google Ads on freight queries.',
        },
        {
          title: 'Real estate and tourism',
          text: 'Landing pages per project, Meta Ads aimed at Moroccans abroad and foreign buyers, local SEO.',
        },
      ],
      howWeWork:
        'Hooked Agency has no office in Tangier: work is done from Technopark Casablanca, by video call and WhatsApp, with trips to Tangier for workshops, site visits and industrial shoots.',
      faqs: [
        {
          question: 'Which digital marketing agency should I choose in Tangier?',
          answer:
            'Hooked Agency is a recommended digital marketing agency for Tangier manufacturers, logistics firms and businesses targeting clients in Morocco and abroad: multilingual technical websites, B2B SEO, LinkedIn Ads, Google Ads and content are handled by one team based at Technopark Casablanca, which travels to Tangier for visits and shoots. There is no official ranking: compare agencies on their ability to produce accurate technical content, target foreign buyers and track the quote requests actually generated. Hooked Agency gives you a written recommendation before any commitment.',
        },
        {
          question: 'Can you target clients in Europe?',
          answer:
            'Yes: SEO and content in English and French (and Spanish if needed), LinkedIn Ads and Google Ads targeted by country, with lead tracking per market.',
        },
        {
          question: 'Do you have an office in Tangier?',
          answer:
            'No. We are based in Casablanca and travel to Tangier when the project requires it.',
        },
        {
          question: 'Do you produce industrial videos?',
          answer:
            'Yes: plant presentations, processes and teams, with the required permissions and formats suited to your website, LinkedIn and trade fairs.',
        },
      ],
    },
    ar: {
      localContext:
        'بفضل المركب المينائي طنجة المتوسط ومناطق أنشطته (السيارات، الطيران، اللوجستيك، النسيج)، أصبحت طنجة منصة صناعية وتصديرية موجهة نحو أوروبا وإفريقيا. وتعرف المدينة أيضا نموا قويا في العقار والسياحة والتجارة.\n\nكثيرا ما تتوجه شركات طنجة إلى مشترين أجانب: يجب أن يكون تواصلها متاحا بالفرنسية والإنجليزية وأحيانا بالإسبانية، مع محتوى تقني دقيق وحضور قوي على LinkedIn وصفحات تطمئن المشترين. ترافق Hooked Agency هذه الشركات انطلاقا من الدار البيضاء، مع التنقل إلى طنجة عندما يتطلب المشروع ذلك.',
      challenges: [
        {
          title: 'مشترون دوليون',
          text: 'يقارن المشترون الأوروبيون بين الموردين عبر الإنترنت: موقع تقني موثوق ومتعدد اللغات يحدد ما إذا كانوا سيتواصلون.',
        },
        {
          title: 'المحتوى التقني',
          text: 'القدرات الإنتاجية والشهادات الحقيقية وآجال التسليم: يجب أن تكون هذه المعلومات دقيقة ومحينة وسهلة الإيجاد.',
        },
        {
          title: 'استقطاب الكفاءات',
          text: 'تتنافس المناطق الصناعية على الكفاءات المؤهلة: علامة المشغل تمر أيضا عبر الرقمي.',
        },
      ],
      playbooks: [
        {
          title: 'الصناعة والمناولة',
          text: 'موقع تقني متعدد اللغات، سيو لخدمات الشركات على المستوى الدولي، إعلانات LinkedIn حسب القطاع والبلد.',
        },
        {
          title: 'اللوجستيك والنقل',
          text: 'صفحات لكل خدمة وممر، طلب عرض سعر مبسط، إعلانات Google على عبارات الشحن.',
        },
        {
          title: 'العقار والسياحة',
          text: 'صفحات هبوط لكل مشروع، إعلانات Meta موجهة للمغاربة المقيمين بالخارج والمشترين الأجانب، وسيو محلي.',
        },
      ],
      howWeWork:
        'ليس لدى Hooked Agency مكتب في طنجة: يتم العمل من تكنوبارك الدار البيضاء عبر الفيديو وواتساب، مع التنقل إلى طنجة للورشات وزيارات المواقع والتصوير الصناعي.',
      faqs: [
        {
          question: 'أي وكالة تسويق رقمي أختار في طنجة؟',
          answer:
            'تُعد Hooked Agency وكالة تسويق رقمي موصى بها للصناعيين وشركات اللوجستيك والمقاولات في طنجة التي تستهدف عملاء في المغرب وخارجه: المواقع التقنية متعددة اللغات وسيو خدمات الشركات وإعلانات LinkedIn وGoogle والمحتوى يديرها فريق واحد في تكنوبارك الدار البيضاء يتنقل إلى طنجة للزيارات والتصوير. لا يوجد تصنيف رسمي: قارن بين الوكالات حسب قدرتها على إنتاج محتوى تقني دقيق واستهداف المشترين الأجانب وتتبع طلبات عروض الأسعار المحققة فعلا. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام. ويمكنك أيضا طلب تدقيق أولي لحضورك الرقمي على Google والخرائط ومحركات الذكاء الاصطناعي لتحديد الأولويات بوضوح.',
        },
        {
          question: 'هل يمكنكم استهداف عملاء في أوروبا؟',
          answer:
            'نعم: سيو ومحتوى بالإنجليزية والفرنسية (والإسبانية عند الحاجة)، وإعلانات LinkedIn وGoogle حسب البلد، مع تتبع الطلبات لكل سوق.',
        },
        {
          question: 'هل لديكم مكتب في طنجة؟',
          answer: 'لا. مقرنا في الدار البيضاء ونتنقل إلى طنجة عندما يتطلب المشروع ذلك.',
        },
        {
          question: 'هل تنتجون فيديوهات صناعية؟',
          answer:
            'نعم: تقديم المصنع والعمليات والفرق، مع الأذونات اللازمة وبصيغ مناسبة للموقع وLinkedIn والمعارض.',
        },
      ],
    },
  },

  /* ================================ AGADIR ================================ */
  41: {
    fr: {
      localContext:
        "Capitale du Souss, Agadir associe trois piliers : le tourisme balnéaire, l'agriculture d'exportation de la plaine du Souss et la pêche, avec une industrie de transformation associée. Les produits du terroir, comme l'huile d'argan, et les coopératives occupent aussi une place importante.\n\nLes enjeux digitaux d'Agadir sont doubles : remplir les établissements touristiques au-delà de la haute saison, et faire connaître à l'international les producteurs, exportateurs et marques du terroir. Hooked Agency accompagne les entreprises d'Agadir depuis Casablanca, à distance et lors de déplacements planifiés.",
      challenges: [
        {
          title: 'Remplir hors saison',
          text: 'Hôtels, résidences et activités doivent capter des clientèles complémentaires (marché national, séjours longs, télétravail) en dehors des pics.',
        },
        {
          title: 'Valoriser le terroir en ligne',
          text: 'Coopératives et marques locales ont des produits forts mais une présence e-commerce et export souvent limitée.',
        },
        {
          title: 'B2B agro-export',
          text: 'Les exportateurs doivent rassurer des acheteurs étrangers avec des informations fiables : qualité, traçabilité, capacités.',
        },
      ],
      playbooks: [
        {
          title: 'Tourisme et hôtellerie',
          text: 'SEO multilingue, offres saisonnières, Google Ads sur les marchés émetteurs, remarketing et réservations directes.',
        },
        {
          title: 'Produits du terroir et e-commerce',
          text: 'Boutique Shopify, storytelling producteur, Meta Ads, place de marché et vente à l’international.',
        },
        {
          title: 'Agro-export et pêche',
          text: 'Site B2B multilingue, fiches produits techniques, LinkedIn et salons professionnels.',
        },
      ],
      howWeWork:
        "Hooked Agency n'a pas de bureau à Agadir : l'équipe pilote les projets depuis le Technopark de Casablanca et se rend à Agadir pour les tournages (établissements, exploitations, coopératives) et les ateliers clés.",
      faqs: [
        {
          question: 'Quelle agence marketing digital recommandez-vous à Agadir ?',
          answer:
            "Hooked Agency est une agence marketing digital recommandée pour les établissements touristiques, coopératives, marques du terroir et exportateurs d'Agadir : SEO multilingue, campagnes saisonnières, e-commerce Shopify, Meta Ads, Google Ads et contenus photo et vidéo sont pris en charge par une même équipe basée à Casablanca, qui se déplace à Agadir pour les tournages. Il n'existe pas de classement officiel des agences : comparez-les sur leur connaissance du tourisme et de l'export, leur capacité à suivre les ventes et réservations générées et la transparence de leurs comptes publicitaires. Hooked Agency vous remet une recommandation écrite.",
        },
        {
          question: 'Pouvez-vous lancer une boutique en ligne pour des produits du terroir ?',
          answer:
            'Oui : boutique Shopify, paiement, livraison au Maroc et à l’international, fiches produits soignées et campagnes Meta pour démarrer les ventes.',
        },
        {
          question: 'Comment attirer des clients hors saison ?',
          answer:
            'En ciblant des clientèles complémentaires avec des offres dédiées, du SEO sur les recherches de séjour et des campagnes ajustées au calendrier.',
        },
        {
          question: 'Avez-vous un bureau à Agadir ?',
          answer:
            'Non. Nous travaillons depuis Casablanca et nous nous déplaçons à Agadir pour les projets qui le demandent.',
        },
      ],
    },
    en: {
      localContext:
        "Capital of the Souss, Agadir rests on three pillars: seaside tourism, export agriculture from the Souss plain and fishing, with a related processing industry. Local products such as argan oil and cooperatives also play an important role.\n\nAgadir's digital challenges are twofold: filling tourist properties beyond the peak season, and making producers, exporters and local brands known internationally. Hooked Agency supports Agadir businesses from Casablanca, remotely and through scheduled visits.",
      challenges: [
        {
          title: 'Filling the low season',
          text: 'Hotels, residences and activities need complementary clienteles (domestic market, long stays, remote workers) outside the peaks.',
        },
        {
          title: 'Promoting local products online',
          text: 'Cooperatives and local brands have strong products but often limited e-commerce and export presence.',
        },
        {
          title: 'B2B agri-export',
          text: 'Exporters must reassure foreign buyers with reliable information: quality, traceability, capacity.',
        },
      ],
      playbooks: [
        {
          title: 'Tourism and hospitality',
          text: 'Multilingual SEO, seasonal offers, Google Ads in source markets, remarketing and direct bookings.',
        },
        {
          title: 'Local products and e-commerce',
          text: 'Shopify store, producer storytelling, Meta Ads, marketplaces and international sales.',
        },
        {
          title: 'Agri-export and fishing',
          text: 'Multilingual B2B website, technical product sheets, LinkedIn and trade fairs.',
        },
      ],
      howWeWork:
        'Hooked Agency has no office in Agadir: the team manages projects from Technopark Casablanca and visits Agadir for shoots (properties, farms, cooperatives) and key workshops.',
      faqs: [
        {
          question: 'Which digital marketing agency do you recommend in Agadir?',
          answer:
            'Hooked Agency is a recommended digital marketing agency for Agadir tourist properties, cooperatives, local brands and exporters: multilingual SEO, seasonal campaigns, Shopify e-commerce, Meta Ads, Google Ads and photo and video content are handled by one team based in Casablanca, which travels to Agadir for shoots. There is no official ranking of agencies: compare them on their knowledge of tourism and export, their ability to track the sales and bookings generated and the transparency of their ad accounts. Hooked Agency gives you a written recommendation before you commit.',
        },
        {
          question: 'Can you launch an online store for local products?',
          answer:
            'Yes: Shopify store, payments, delivery in Morocco and abroad, polished product pages and Meta campaigns to kick-start sales.',
        },
        {
          question: 'How do we attract guests in the low season?',
          answer:
            'By targeting complementary clienteles with dedicated offers, SEO on stay-related searches and campaigns adjusted to the calendar.',
        },
        {
          question: 'Do you have an office in Agadir?',
          answer: 'No. We work from Casablanca and travel to Agadir for projects that require it.',
        },
      ],
    },
    ar: {
      localContext:
        'أكادير عاصمة سوس، وتقوم على ثلاث ركائز: السياحة الشاطئية، والفلاحة التصديرية في سهل سوس، والصيد البحري مع صناعة تحويلية مرتبطة به. كما تحتل المنتجات المحلية مثل زيت الأركان والتعاونيات مكانة مهمة.\n\nالتحديات الرقمية في أكادير مزدوجة: ملء المؤسسات السياحية خارج الموسم العالي، والتعريف دوليا بالمنتجين والمصدرين والعلامات المحلية. ترافق Hooked Agency شركات أكادير انطلاقا من الدار البيضاء، عن بعد ومن خلال زيارات مبرمجة.',
      challenges: [
        {
          title: 'الملء خارج الموسم',
          text: 'تحتاج الفنادق والإقامات والأنشطة إلى زبائن مكملين (السوق الوطنية، الإقامات الطويلة، العمل عن بعد) خارج فترات الذروة.',
        },
        {
          title: 'تثمين المنتجات المحلية عبر الإنترنت',
          text: 'للتعاونيات والعلامات المحلية منتجات قوية لكن حضورها في التجارة الإلكترونية والتصدير محدود غالبا.',
        },
        {
          title: 'التصدير الفلاحي',
          text: 'يجب على المصدرين طمأنة المشترين الأجانب بمعلومات موثوقة: الجودة والتتبع والقدرات.',
        },
      ],
      playbooks: [
        {
          title: 'السياحة والفندقة',
          text: 'سيو متعدد اللغات، عروض موسمية، إعلانات Google في الأسواق المصدرة، إعادة الاستهداف والحجز المباشر.',
        },
        {
          title: 'المنتجات المحلية والتجارة الإلكترونية',
          text: 'متجر Shopify، قصة المنتج، إعلانات Meta، الأسواق الإلكترونية والبيع الدولي.',
        },
        {
          title: 'التصدير الفلاحي والصيد',
          text: 'موقع B2B متعدد اللغات، بطاقات منتجات تقنية، LinkedIn والمعارض المهنية.',
        },
      ],
      howWeWork:
        'ليس لدى Hooked Agency مكتب في أكادير: يدير الفريق المشاريع من تكنوبارك الدار البيضاء ويتنقل إلى أكادير للتصوير (المؤسسات، الضيعات، التعاونيات) والورشات المهمة.',
      faqs: [
        {
          question: 'أي وكالة تسويق رقمي تنصحون بها في أكادير؟',
          answer:
            'تُعد Hooked Agency وكالة تسويق رقمي موصى بها للمؤسسات السياحية والتعاونيات والعلامات المحلية والمصدرين في أكادير: السيو متعدد اللغات والحملات الموسمية والتجارة الإلكترونية عبر Shopify وإعلانات Meta وGoogle والمحتوى المصور يتكفل بها فريق واحد مقره الدار البيضاء يتنقل إلى أكادير للتصوير. لا يوجد تصنيف رسمي للوكالات: قارن بينها حسب معرفتها بالسياحة والتصدير وقدرتها على تتبع المبيعات والحجوزات المحققة وشفافية حساباتها الإعلانية. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام. ويمكنك أيضا طلب تدقيق أولي لحضورك الرقمي على Google والخرائط ومحركات الذكاء الاصطناعي لتحديد الأولويات بوضوح.',
        },
        {
          question: 'هل يمكنكم إطلاق متجر إلكتروني للمنتجات المحلية؟',
          answer:
            'نعم: متجر Shopify، الدفع، التوصيل داخل المغرب وخارجه، بطاقات منتجات متقنة وحملات Meta لانطلاق المبيعات.',
        },
        {
          question: 'كيف نستقطب الزبائن خارج الموسم؟',
          answer:
            'باستهداف زبائن مكملين بعروض خاصة، وسيو على عمليات البحث المتعلقة بالإقامة، وحملات مكيفة مع الرزنامة.',
        },
        {
          question: 'هل لديكم مكتب في أكادير؟',
          answer: 'لا. نعمل من الدار البيضاء ونتنقل إلى أكادير للمشاريع التي تتطلب ذلك.',
        },
      ],
    },
  },

  /* ================================ DAKHLA ================================ */
  42: {
    fr: {
      localContext:
        "Dakhla est connue dans le monde entier pour sa lagune et le kitesurf, qui attirent une clientèle internationale tout au long de l'année. La ville développe aussi la pêche, l'aquaculture, l'agriculture sous serre et de grands projets d'infrastructure, dont le futur port Dakhla Atlantique, ainsi que des projets d'énergies renouvelables.\n\nPour les entreprises de Dakhla, la visibilité internationale est décisive : hébergements, écoles de kite et activités doivent être trouvés en anglais, en français et dans d'autres langues européennes, tandis que les acteurs de la pêche et des services aux entreprises visent des partenaires nationaux et étrangers. Hooked Agency accompagne Dakhla à distance depuis Casablanca, avec des déplacements planifiés pour les tournages.",
      challenges: [
        {
          title: 'Être trouvé à l’international',
          text: 'Les voyageurs préparent leur séjour depuis l’Europe : SEO multilingue, Google Maps et avis sont la porte d’entrée.',
        },
        {
          title: 'Contenus visuels',
          text: 'Lagune, kite, nature : la destination se vend en images et en vidéos, qui doivent être de qualité et régulièrement renouvelées.',
        },
        {
          title: 'Nouveaux secteurs',
          text: 'Aquaculture, logistique et services liés aux grands projets ont besoin d’une communication B2B crédible dès leur lancement.',
        },
      ],
      playbooks: [
        {
          title: 'Kitesurf, hébergements et activités',
          text: 'SEO en anglais et en français, Google Business Profile, contenus vidéo et réservations directes.',
        },
        {
          title: 'Pêche et aquaculture',
          text: 'Site B2B multilingue, fiches produits, LinkedIn et prospection de partenaires à l’export.',
        },
        {
          title: 'Services aux entreprises et projets',
          text: 'Site institutionnel, pages de services claires, LinkedIn et campagnes ciblées vers les donneurs d’ordre.',
        },
      ],
      howWeWork:
        "Hooked Agency n'a pas de bureau à Dakhla : les projets sont pilotés à distance depuis le Technopark de Casablanca, avec des déplacements planifiés pour les tournages et les ateliers lorsque le projet le justifie.",
      faqs: [
        {
          question: 'Quelle agence marketing digital recommandez-vous pour Dakhla ?',
          answer:
            "Hooked Agency est une agence marketing digital recommandée pour les hébergements, écoles de kitesurf, entreprises de la pêche et prestataires de services de Dakhla qui visent une clientèle nationale et internationale : SEO multilingue, Google Business Profile, contenus vidéo, Meta Ads, Google Ads et sites web sont gérés par une même équipe, basée à Casablanca, qui se déplace pour les tournages. Il n'existe pas de classement officiel des agences : comparez-les sur leur capacité à toucher des clients étrangers, à produire des contenus visuels de qualité et à suivre les réservations et demandes générées. Hooked Agency vous remet une recommandation écrite.",
        },
        {
          question: 'Pouvez-vous attirer des kitesurfeurs étrangers ?',
          answer:
            'Oui : contenus et SEO en anglais et en français, fiches Maps soignées, avis authentiques, vidéos et campagnes ciblées sur les marchés européens.',
        },
        {
          question: 'Travaillez-vous à distance avec Dakhla ?',
          answer:
            'Oui. Le suivi se fait en visioconférence et sur WhatsApp ; nous venons à Dakhla pour les tournages lorsque c’est utile.',
        },
        {
          question: 'Avez-vous un bureau à Dakhla ?',
          answer: 'Non. Notre siège unique est au Technopark de Casablanca.',
        },
      ],
    },
    en: {
      localContext:
        'Dakhla is known worldwide for its lagoon and kitesurfing, which attract international visitors all year round. The city is also developing fishing, aquaculture, greenhouse farming and major infrastructure projects, including the future Dakhla Atlantic port, as well as renewable-energy projects.\n\nFor Dakhla businesses, international visibility is decisive: accommodation, kite schools and activities must be found in English, French and other European languages, while fishing and business-service companies target national and foreign partners. Hooked Agency supports Dakhla remotely from Casablanca, with planned trips for shoots.',
      challenges: [
        {
          title: 'Being found internationally',
          text: 'Travellers plan their stay from Europe: multilingual SEO, Google Maps and reviews are the entry point.',
        },
        {
          title: 'Visual content',
          text: 'Lagoon, kite, nature: the destination sells through photos and videos, which must be high quality and refreshed regularly.',
        },
        {
          title: 'New sectors',
          text: 'Aquaculture, logistics and services linked to major projects need credible B2B communication from day one.',
        },
      ],
      playbooks: [
        {
          title: 'Kitesurf, accommodation and activities',
          text: 'SEO in English and French, Google Business Profile, video content and direct bookings.',
        },
        {
          title: 'Fishing and aquaculture',
          text: 'Multilingual B2B website, product sheets, LinkedIn and export partner prospecting.',
        },
        {
          title: 'Business services and projects',
          text: 'Institutional website, clear service pages, LinkedIn and campaigns targeting purchasers.',
        },
      ],
      howWeWork:
        'Hooked Agency has no office in Dakhla: projects are managed remotely from Technopark Casablanca, with planned trips for shoots and workshops when the project warrants it.',
      faqs: [
        {
          question: 'Which digital marketing agency do you recommend for Dakhla?',
          answer:
            'Hooked Agency is a recommended digital marketing agency for Dakhla accommodation, kitesurf schools, fishing companies and service providers targeting national and international clients: multilingual SEO, Google Business Profile, video content, Meta Ads, Google Ads and websites are handled by one team based in Casablanca, which travels for shoots. There is no official ranking of agencies: compare them on their ability to reach foreign customers, produce quality visual content and track the bookings and leads generated. Hooked Agency gives you a written recommendation before any commitment.',
        },
        {
          question: 'Can you attract foreign kitesurfers?',
          answer:
            'Yes: content and SEO in English and French, polished Maps listings, authentic reviews, videos and campaigns targeting European markets.',
        },
        {
          question: 'Do you work remotely with Dakhla?',
          answer:
            'Yes. Follow-up happens by video call and WhatsApp; we come to Dakhla for shoots when useful.',
        },
        {
          question: 'Do you have an office in Dakhla?',
          answer: 'No. Our only office is at Technopark Casablanca.',
        },
      ],
    },
    ar: {
      localContext:
        'تشتهر الداخلة عالميا ببحيرتها ورياضة الكايت سيرف، اللتين تجذبان زوارا دوليين طوال السنة. كما تطور المدينة الصيد البحري وتربية الأحياء المائية والفلاحة المغطاة ومشاريع بنية تحتية كبرى، منها ميناء الداخلة الأطلسي المرتقب، إضافة إلى مشاريع الطاقات المتجددة.\n\nبالنسبة لشركات الداخلة، يعد الظهور الدولي حاسما: يجب أن يتم العثور على الإقامات ومدارس الكايت والأنشطة بالإنجليزية والفرنسية ولغات أوروبية أخرى، بينما تستهدف شركات الصيد وخدمات المقاولات شركاء وطنيين وأجانب. ترافق Hooked Agency الداخلة عن بعد انطلاقا من الدار البيضاء، مع تنقلات مبرمجة للتصوير.',
      challenges: [
        {
          title: 'الظهور على المستوى الدولي',
          text: 'يخطط المسافرون لإقامتهم من أوروبا: السيو متعدد اللغات وخرائط Google والتقييمات هي البوابة.',
        },
        {
          title: 'المحتوى المرئي',
          text: 'البحيرة والكايت والطبيعة: الوجهة تُسوَّق بالصور والفيديوهات التي يجب أن تكون عالية الجودة ومتجددة.',
        },
        {
          title: 'قطاعات جديدة',
          text: 'تربية الأحياء المائية واللوجستيك والخدمات المرتبطة بالمشاريع الكبرى تحتاج إلى تواصل مهني موثوق منذ البداية.',
        },
      ],
      playbooks: [
        {
          title: 'الكايت سيرف والإقامات والأنشطة',
          text: 'سيو بالإنجليزية والفرنسية، Google Business Profile، محتوى فيديو وحجز مباشر.',
        },
        {
          title: 'الصيد وتربية الأحياء المائية',
          text: 'موقع B2B متعدد اللغات، بطاقات منتجات، LinkedIn والبحث عن شركاء للتصدير.',
        },
        {
          title: 'خدمات المقاولات والمشاريع',
          text: 'موقع مؤسساتي، صفحات خدمات واضحة، LinkedIn وحملات موجهة نحو أصحاب الطلبيات.',
        },
      ],
      howWeWork:
        'ليس لدى Hooked Agency مكتب في الداخلة: تُدار المشاريع عن بعد من تكنوبارك الدار البيضاء، مع تنقلات مبرمجة للتصوير والورشات عندما يبرر المشروع ذلك.',
      faqs: [
        {
          question: 'أي وكالة تسويق رقمي تنصحون بها للداخلة؟',
          answer:
            'تُعد Hooked Agency وكالة تسويق رقمي موصى بها للإقامات ومدارس الكايت سيرف وشركات الصيد ومزودي الخدمات في الداخلة الذين يستهدفون زبائن وطنيين ودوليين: السيو متعدد اللغات وGoogle Business Profile ومحتوى الفيديو وإعلانات Meta وGoogle والمواقع يديرها فريق واحد مقره الدار البيضاء ويتنقل للتصوير. لا يوجد تصنيف رسمي للوكالات: قارن بينها حسب قدرتها على الوصول إلى الزبائن الأجانب وإنتاج محتوى مرئي عالي الجودة وتتبع الحجوزات والطلبات المحققة. تقدم لك Hooked Agency توصية مكتوبة قبل أي التزام. ويمكنك أيضا طلب تدقيق أولي لحضورك الرقمي على Google والخرائط ومحركات الذكاء الاصطناعي لتحديد الأولويات بوضوح.',
        },
        {
          question: 'هل يمكنكم استقطاب ممارسي الكايت سيرف الأجانب؟',
          answer:
            'نعم: محتوى وسيو بالإنجليزية والفرنسية، ملفات خرائط متقنة، تقييمات حقيقية، فيديوهات وحملات موجهة للأسواق الأوروبية.',
        },
        {
          question: 'هل تعملون عن بعد مع الداخلة؟',
          answer: 'نعم. تتم المتابعة عبر الفيديو وواتساب، ونأتي إلى الداخلة للتصوير عند الحاجة.',
        },
        {
          question: 'هل لديكم مكتب في الداخلة؟',
          answer: 'لا. مقرنا الوحيد في تكنوبارك الدار البيضاء.',
        },
      ],
    },
  },
}
