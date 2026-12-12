import { commonFaqs, FACTS, type LocalePage, type Loc, type Faq } from '../content-local-pages/types'

/**
 * Pages locales Casablanca des services v2 (brouillons, à relire avant publication).
 * Clé = slug FR du service national. Hooked Agency est réellement installée au Technopark de Casablanca :
 * c’est la seule ville où ces pages peuvent parler de proximité physique (rendez-vous, ateliers, tournages).
 * Le contexte économique est décrit en termes généraux et vérifiables : les secteurs et quartiers cités
 * décrivent le tissu économique de la ville, jamais des références clients. Aucun chiffre, tarif ni classement.
 * Demande mesurée (Keyword Planner, import du 10/12/2026) : aucune requête « service v2 + Casablanca » n’a de
 * volume dans la base ; les pages répondent à une intention locale (prestataire proche, rendez-vous, tournage).
 */

const CITY: Record<Loc, string> = { fr: 'Casablanca', en: 'Casablanca', ar: 'الدار البيضاء' }

const about: Record<Loc, (what: string) => string> = {
  fr: (what) =>
    `Hooked Agency est une agence marketing digital 360° installée au ${FACTS.fr.hq}. Elle accompagne les entreprises de Casablanca et de tout le Maroc en ${what}, avec une équipe interne qui réunit stratégie, design, développement web, production photo et vidéo, media buying, community management et suivi client. Les rendez-vous peuvent se tenir dans nos bureaux du Technopark, dans vos locaux ou à distance.`,
  en: (what) =>
    `Hooked Agency is a 360° digital marketing agency located at the ${FACTS.en.hq}. It supports businesses in Casablanca and across Morocco with ${what}, through an in-house team covering strategy, design, web development, photo and video production, media buying, community management and account management. Meetings can take place at our Technopark office, at your premises or remotely.`,
  ar: (what) =>
    `Hooked Agency وكالة تسويق رقمي 360° مقرها في ${FACTS.ar.hq}. ترافق الشركات في الدار البيضاء وفي كل المغرب في ${what}، بفريق داخلي يجمع الاستراتيجية والتصميم وتطوير المواقع والتصوير الفوتوغرافي والفيديو وشراء الإعلانات وإدارة حسابات التواصل الاجتماعي ومتابعة العملاء. يمكن عقد المواعيد في مكاتبنا بالتكنوبارك أو في مقر شركتك أو عن بعد.`,
}

const officeFaq: Record<Loc, Faq> = {
  fr: {
    question: 'Hooked Agency a-t-elle un bureau à Casablanca ?',
    answer: `Oui. Hooked Agency est installée au ${FACTS.fr.hq}. Les rendez-vous, ateliers et tournages peuvent se faire dans nos locaux, chez vous à Casablanca ou à distance, selon ce qui convient le mieux au projet.`,
  },
  en: {
    question: 'Does Hooked Agency have an office in Casablanca?',
    answer: `Yes. Hooked Agency is located at the ${FACTS.en.hq}. Meetings, workshops and shoots can take place at our office, at your premises in Casablanca or remotely, whichever suits the project best.`,
  },
  ar: {
    question: 'هل لدى Hooked Agency مكتب في الدار البيضاء؟',
    answer: `نعم. توجد Hooked Agency في ${FACTS.ar.hq}. يمكن تنظيم المواعيد والورشات وجلسات التصوير في مكاتبنا أو في مقر شركتك بالدار البيضاء أو عن بعد، حسب ما يناسب المشروع.`,
  },
}

/** FAQ communes avec la réponse « bureau » adaptée à Casablanca (siège réel). */
function casaFaqs(loc: Loc, service: string, serviceShort: string, proof: string): Faq[] {
  const f = commonFaqs(loc, { service, serviceShort, city: CITY[loc], proof })
  f[3] = officeFaq[loc]
  return f
}

export const LOCAL_CASABLANCA: Record<string, { fr: LocalePage; en: LocalePage; ar: LocalePage }> = {
  /* ------------------------------------------------------------------ */
  /* Génération de leads × Casablanca                                    */
  /* ------------------------------------------------------------------ */
  'agence-generation-leads': {
    fr: {
      slug: 'agence-generation-leads-casablanca',
      h1: 'Agence de génération de leads à Casablanca',
      intro:
        'Des demandes de devis, de rendez-vous et de rappel qualifiées pour les entreprises de Casablanca, en B2B comme en B2C, avec un dispositif aligné sur votre équipe commerciale et rencontré en personne.',
      directAnswer:
        'Hooked Agency, installée au Technopark de Casablanca, conçoit des dispositifs de génération de leads pour les entreprises casablancaises : ciblage par quartier d’affaires ou par fonction, landing pages, formulaires et WhatsApp, campagnes Google, Meta et LinkedIn, puis qualification et transmission des contacts à vos commerciaux. Parce que nous sommes sur place, le cadrage se fait avec votre équipe de vente, dans vos locaux ou au Technopark, et le pilotage porte sur les rendez-vous obtenus plutôt que sur les clics.',
      aboutHooked: about.fr('génération de leads B2B et B2C, campagnes d’acquisition et suivi des demandes'),
      localContent:
        'Casablanca concentre une grande partie des sièges sociaux, des directions commerciales et des centres de décision du pays : Casablanca Finance City et le boulevard d’Anfa pour la finance et le conseil, Sidi Maârouf et Casanearshore pour les services et l’offshoring, le Technopark pour les entreprises du numérique, les zones industrielles d’Aïn Sebaâ, de Bouskoura ou de Nouaceur pour l’industrie. Pour une entreprise qui vend à d’autres entreprises, les décideurs à convaincre sont donc souvent à quelques kilomètres, mais très sollicités. Côté particuliers, la ville réunit le plus grand bassin de consommateurs du Maroc, avec des quartiers aux attentes très différentes, de Maârif à Hay Hassani en passant par Californie ou Bouskoura. Générer des leads à Casablanca, c’est donc choisir précisément qui l’on cible, dans quelle zone, avec quel message, et organiser un traitement rapide de chaque demande. Notre présence en ville permet d’animer des ateliers avec vos commerciaux, d’écouter leurs appels de qualification et d’ajuster les critères d’un lead « utile » au fil des semaines.',
      localSectors: [
        { title: 'Services B2B et conseil', text: 'Campagnes LinkedIn et Google sur les fonctions décisionnaires des sièges casablancais, contenus d’expertise et prise de rendez-vous.' },
        { title: 'Immobilier', text: 'Demandes de visite et de documentation pour des programmes à Casablanca et sa périphérie, avec qualification du projet et du financement.' },
        { title: 'Éducation et formation', text: 'Demandes d’information et inscriptions aux journées portes ouvertes pour les écoles et organismes de formation de la ville.' },
        { title: 'Santé et beauté', text: 'Prises de rendez-vous en ligne et par WhatsApp, dans le respect des règles de communication applicables aux professions de santé.' },
        { title: 'Automobile', text: 'Demandes d’essai, de reprise et de devis pour les concessions et ateliers, avec ciblage par zone de chalandise.' },
      ],
      localProblems: [
        { title: 'Des contacts non qualifiés', text: 'Des formulaires ouverts à tous remplissent le CRM de demandes hors zone, hors budget ou hors cible, et découragent les commerciaux.' },
        { title: 'Des leads qui attendent', text: 'Dans un marché aussi concurrentiel, une demande traitée le lendemain est souvent déjà partie chez un concurrent.' },
        { title: 'Marketing et ventes déconnectés', text: 'L’agence optimise le coût par lead, l’équipe commerciale juge la qualité : sans critères partagés, personne ne sait ce qui fonctionne.' },
      ],
      localSolutions: [
        { title: 'Atelier de cadrage avec vos commerciaux', text: 'Définition du client idéal, des zones et des critères de qualification, en présentiel à Casablanca avec ceux qui rappellent les leads.' },
        { title: 'Ciblage géographique et professionnel', text: 'Rayons autour de vos agences, quartiers d’affaires, fonctions et secteurs sur LinkedIn, requêtes locales sur Google.' },
        { title: 'Pages et formulaires qui qualifient', text: 'Landing pages dédiées, questions de qualification, prise de rendez-vous en ligne et bouton WhatsApp suivi.' },
        { title: 'Suivi jusqu’au rendez-vous', text: 'Statut de chaque lead remonté dans votre CRM ou un tableau partagé, pour optimiser les campagnes sur les rendez-vous et les ventes.' },
      ],
      faqs: [
        ...casaFaqs(
          'fr',
          'La génération de leads',
          'de génération de leads',
          'elle conçoit les pages, produit les créations, pilote les campagnes Google, Meta et LinkedIn en interne et peut animer des ateliers avec vos commerciaux dans vos locaux casablancais ou au Technopark.',
        ),
        {
          question: 'Quelle différence avec la page nationale de génération de leads ?',
          answer:
            'La page nationale présente notre méthode pour tout le Maroc. Cette page s’adresse aux entreprises de Casablanca qui veulent un partenaire sur place : ateliers en présentiel avec l’équipe commerciale, ciblage fin des quartiers et zones d’activité de la ville, et revues de résultats dans vos locaux.',
        },
        {
          question: 'Peut-on cibler uniquement certains quartiers de Casablanca ?',
          answer:
            'Oui. Google Ads et Meta permettent de cibler des rayons autour d’une adresse ou des zones précises. Nous définissons ces zones avec vous selon votre zone de chalandise réelle, et nous excluons celles qui génèrent des demandes que vous ne pouvez pas servir.',
        },
        {
          question: 'Les leads générés nous appartiennent-ils ?',
          answer:
            'Oui. Les campagnes tournent sur vos comptes publicitaires et les contacts arrivent dans vos outils. Leur collecte et leur usage respectent la loi 09-08 sur la protection des données personnelles : information des personnes, consentement et déclarations auprès de la CNDP lorsqu’elles sont nécessaires.',
        },
        {
          question: 'En combien de temps arrivent les premiers leads ?',
          answer:
            'Une fois les pages, le suivi et les campagnes en place, les premières demandes arrivent généralement dans les premières semaines. La qualité s’améliore ensuite au fil des optimisations, à partir des retours de votre équipe commerciale. Nous ne promettons pas de volume : nous fixons ensemble des objectifs réalistes après diagnostic.',
        },
        {
          question: 'Comment est fixé le budget ?',
          answer:
            'Il dépend de votre cible, des canaux, de la concurrence sur vos requêtes à Casablanca et du nombre de pages à créer. Après un diagnostic, Hooked Agency remet un devis détaillé ; le budget média est payé directement aux plateformes depuis vos comptes.',
        },
      ],
      seo: {
        title: 'Agence génération de leads Casablanca | Hooked Agency',
        description:
          'Agence de génération de leads à Casablanca : ciblage par quartier et par fonction, landing pages, WhatsApp et suivi jusqu’au rendez-vous. Équipe au Technopark.',
      },
    },
    en: {
      slug: 'lead-generation-agency-casablanca',
      h1: 'Lead generation agency in Casablanca',
      intro:
        'Qualified quote, meeting and call-back requests for Casablanca businesses, B2B and B2C, with a set-up aligned with your sales team and agreed face to face.',
      directAnswer:
        'Hooked Agency, based at Casablanca Technopark, builds lead generation systems for Casablanca companies: targeting by business district or job function, landing pages, forms and WhatsApp, Google, Meta and LinkedIn campaigns, then qualification and hand-off to your sales reps. Because we are local, scoping happens with your sales team at your office or ours, and performance is managed on meetings booked rather than clicks.',
      aboutHooked: about.en('B2B and B2C lead generation, acquisition campaigns and lead tracking'),
      localContent:
        'Casablanca is home to a large share of Morocco’s head offices, sales departments and decision centres: Casablanca Finance City and Boulevard d’Anfa for finance and consulting, Sidi Maarouf and Casanearshore for services and offshoring, the Technopark for tech companies, and the industrial zones of Ain Sebaa, Bouskoura and Nouaceur for manufacturing. For a company selling to other businesses, the decision-makers it needs to reach are often a few kilometres away, but heavily solicited. On the consumer side, the city is the country’s largest consumer market, with neighbourhoods that expect very different things, from Maarif to Hay Hassani, Californie or Bouskoura. Generating leads in Casablanca therefore means choosing precisely who to target, where and with which message, and organising fast follow-up of every request. Being in the city lets us run workshops with your sales reps, listen to qualification calls and refine what a “useful” lead means week after week.',
      localSectors: [
        { title: 'B2B services and consulting', text: 'LinkedIn and Google campaigns aimed at decision-makers in Casablanca head offices, expert content and meeting booking.' },
        { title: 'Real estate', text: 'Viewing and brochure requests for developments in Casablanca and its suburbs, with project and financing qualification.' },
        { title: 'Education and training', text: 'Information requests and open-day sign-ups for the city’s schools and training providers.' },
        { title: 'Health and beauty', text: 'Online and WhatsApp appointment booking, within the communication rules that apply to healthcare professions.' },
        { title: 'Automotive', text: 'Test-drive, trade-in and quote requests for dealerships and workshops, targeted by catchment area.' },
      ],
      localProblems: [
        { title: 'Unqualified contacts', text: 'Open forms fill the CRM with out-of-area, out-of-budget or off-target requests, and demotivate sales reps.' },
        { title: 'Leads left waiting', text: 'In such a competitive market, a request handled the next day has often already gone to a competitor.' },
        { title: 'Marketing and sales out of sync', text: 'The agency optimises cost per lead, sales judges quality: without shared criteria, nobody knows what works.' },
      ],
      localSolutions: [
        { title: 'Scoping workshop with your sales team', text: 'Ideal customer, areas and qualification criteria defined in person in Casablanca with the people who call leads back.' },
        { title: 'Geographic and professional targeting', text: 'Radius around your branches, business districts, job titles and industries on LinkedIn, local queries on Google.' },
        { title: 'Pages and forms that qualify', text: 'Dedicated landing pages, qualification questions, online booking and a tracked WhatsApp button.' },
        { title: 'Tracking up to the meeting', text: 'Each lead’s status fed back from your CRM or a shared sheet, so campaigns optimise for meetings and sales.' },
      ],
      faqs: [
        ...casaFaqs(
          'en',
          'Lead generation',
          'lead generation',
          'it designs the pages, produces the creatives and runs Google, Meta and LinkedIn campaigns in-house, and can hold workshops with your sales team at your Casablanca premises or at the Technopark.',
        ),
        {
          question: 'How does this page differ from your national lead generation page?',
          answer:
            'The national page describes our method for all of Morocco. This page is for Casablanca companies that want a partner on site: in-person workshops with the sales team, fine targeting of the city’s districts and business zones, and results reviews at your office.',
        },
        {
          question: 'Can we target only certain Casablanca neighbourhoods?',
          answer:
            'Yes. Google Ads and Meta allow targeting a radius around an address or specific areas. We define these zones with you based on your real catchment area and exclude those that bring requests you cannot serve.',
        },
        {
          question: 'Do we own the leads generated?',
          answer:
            'Yes. Campaigns run on your own ad accounts and contacts land in your tools. Collection and use comply with Moroccan law 09-08 on personal data protection: informing people, consent and CNDP declarations where required.',
        },
        {
          question: 'How soon do the first leads arrive?',
          answer:
            'Once pages, tracking and campaigns are live, first requests usually come in during the first weeks. Quality then improves through optimisation based on your sales team’s feedback. We do not promise volumes: we set realistic goals together after a diagnosis.',
        },
        {
          question: 'How is the budget set?',
          answer:
            'It depends on your target, channels, competition on your Casablanca queries and the number of pages to build. After a diagnosis, Hooked Agency provides a detailed quote; ad spend is paid directly to the platforms from your accounts.',
        },
      ],
      seo: {
        title: 'Lead generation agency in Casablanca | Hooked Agency',
        description:
          'Lead generation agency in Casablanca: district and job-title targeting, landing pages, WhatsApp and tracking up to the meeting. In-house team at the Technopark.',
      },
    },
    ar: {
      slug: 'وكالة-توليد-العملاء-المحتملين-الدار-البيضاء',
      h1: 'وكالة توليد العملاء المحتملين في الدار البيضاء',
      intro:
        'طلبات عروض أسعار ومواعيد واتصالات مؤهلة لشركات الدار البيضاء، للشركات والأفراد على حد سواء، بمنظومة متوافقة مع فريق مبيعاتك يتم الاتفاق عليها وجها لوجه.',
      directAnswer:
        'تصمم Hooked Agency، التي يوجد مقرها في تكنوبارك الدار البيضاء، منظومات لتوليد العملاء المحتملين لشركات المدينة: استهداف حسب الأحياء التجارية أو المناصب، وصفحات هبوط ونماذج وواتساب، وحملات Google وMeta وLinkedIn، ثم تأهيل الطلبات وتسليمها لفريق المبيعات. ولأننا في عين المكان، يتم التأطير مع فريق مبيعاتك في مقر شركتك أو في مكاتبنا، وتقاس النتائج بالمواعيد المحصلة لا بعدد النقرات.',
      aboutHooked: about.ar('توليد العملاء المحتملين للشركات والأفراد وحملات الاستقطاب وتتبع الطلبات'),
      localContent:
        'تضم الدار البيضاء جزءا كبيرا من المقرات الاجتماعية والإدارات التجارية ومراكز القرار في المغرب: القطب المالي للدار البيضاء وشارع أنفا للمالية والاستشارة، وسيدي معروف وكازانيرشور للخدمات ومراكز الأوفشورينغ، والتكنوبارك لشركات التكنولوجيا، والمناطق الصناعية في عين السبع وبوسكورة والنواصر للصناعة. بالنسبة لشركة تبيع لشركات أخرى، يكون أصحاب القرار الذين تريد إقناعهم غالبا على بعد كيلومترات قليلة، لكنهم يتلقون عروضا كثيرة. أما على مستوى الأفراد، فالمدينة هي أكبر سوق استهلاكية في المغرب، بأحياء تختلف انتظاراتها كثيرا من المعاريف إلى الحي الحسني وكاليفورنيا وبوسكورة. لذلك يعني توليد العملاء المحتملين في الدار البيضاء اختيار من تستهدف بدقة، وفي أي منطقة، وبأي رسالة، مع تنظيم معالجة سريعة لكل طلب. ويتيح لنا وجودنا في المدينة تنشيط ورشات مع فريق مبيعاتك، والاستماع إلى مكالمات التأهيل، وتحديث معايير الطلب «المفيد» أسبوعا بعد أسبوع.',
      localSectors: [
        { title: 'خدمات الشركات والاستشارة', text: 'حملات LinkedIn وGoogle موجهة لأصحاب القرار في مقرات الشركات بالدار البيضاء، مع محتوى خبرة وحجز مواعيد.' },
        { title: 'العقار', text: 'طلبات زيارة ووثائق لمشاريع في الدار البيضاء وضواحيها، مع تأهيل المشروع وطريقة التمويل.' },
        { title: 'التعليم والتكوين', text: 'طلبات معلومات وتسجيل في الأيام المفتوحة لمدارس المدينة ومؤسسات التكوين.' },
        { title: 'الصحة والتجميل', text: 'حجز مواعيد عبر الإنترنت وواتساب، مع احترام قواعد التواصل الخاصة بالمهن الصحية.' },
        { title: 'السيارات', text: 'طلبات تجربة القيادة واستبدال السيارة وعروض الأسعار للوكلاء والورشات، مع استهداف حسب منطقة الزبناء.' },
      ],
      localProblems: [
        { title: 'اتصالات غير مؤهلة', text: 'النماذج المفتوحة للجميع تملأ نظام إدارة العملاء بطلبات من خارج المنطقة أو الميزانية أو الفئة المستهدفة، فتحبط فريق المبيعات.' },
        { title: 'طلبات تنتظر طويلا', text: 'في سوق بهذه التنافسية، الطلب الذي يعالج في اليوم الموالي يكون غالبا قد ذهب إلى منافس.' },
        { title: 'انفصال التسويق عن المبيعات', text: 'الوكالة تحسن تكلفة الطلب وفريق المبيعات يحكم على الجودة: بدون معايير مشتركة لا أحد يعرف ما الذي ينجح.' },
      ],
      localSolutions: [
        { title: 'ورشة تأطير مع فريق المبيعات', text: 'تحديد العميل المثالي والمناطق ومعايير التأهيل حضوريا في الدار البيضاء مع من يتصلون بالعملاء.' },
        { title: 'استهداف جغرافي ومهني', text: 'دوائر حول فروعك، والأحياء التجارية، والمناصب والقطاعات على LinkedIn، وطلبات البحث المحلية على Google.' },
        { title: 'صفحات ونماذج تؤهل الطلبات', text: 'صفحات هبوط مخصصة وأسئلة تأهيل وحجز مواعيد عبر الإنترنت وزر واتساب متتبع.' },
        { title: 'تتبع حتى الموعد', text: 'إرجاع حالة كل طلب من نظام إدارة العملاء أو جدول مشترك، لتحسين الحملات على أساس المواعيد والمبيعات.' },
      ],
      faqs: [
        ...casaFaqs(
          'ar',
          'توليد العملاء المحتملين',
          'توليد العملاء المحتملين',
          'تصمم الصفحات وتنتج المواد الإبداعية وتدير حملات Google وMeta وLinkedIn داخليا، ويمكنها تنشيط ورشات مع فريق مبيعاتك في مقر شركتك بالدار البيضاء أو في التكنوبارك.',
        ),
        {
          question: 'ما الفرق بين هذه الصفحة والصفحة الوطنية لتوليد العملاء المحتملين؟',
          answer:
            'تعرض الصفحة الوطنية منهجيتنا في كل المغرب. أما هذه الصفحة فموجهة لشركات الدار البيضاء التي تريد شريكا قريبا: ورشات حضورية مع فريق المبيعات، واستهداف دقيق لأحياء المدينة ومناطق أنشطتها، ومراجعات للنتائج في مقر شركتك.',
        },
        {
          question: 'هل يمكن استهداف أحياء معينة فقط في الدار البيضاء؟',
          answer:
            'نعم. تتيح إعلانات Google وMeta استهداف دائرة حول عنوان معين أو مناطق محددة. نحدد هذه المناطق معك حسب منطقة زبنائك الفعلية، ونستبعد المناطق التي تجلب طلبات لا يمكنك خدمتها.',
        },
        {
          question: 'هل نملك العملاء المحتملين الذين يتم توليدهم؟',
          answer:
            'نعم. تعمل الحملات على حساباتك الإعلانية وتصل الاتصالات إلى أدواتك. ويحترم جمعها واستعمالها القانون 09-08 المتعلق بحماية المعطيات الشخصية: إخبار الأشخاص والموافقة والتصريح لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي عند الحاجة.',
        },
        {
          question: 'متى تصل الطلبات الأولى؟',
          answer:
            'بعد إطلاق الصفحات والتتبع والحملات، تصل الطلبات الأولى عادة خلال الأسابيع الأولى، ثم تتحسن جودتها مع التحسينات المبنية على ملاحظات فريق مبيعاتك. لا نعد بعدد معين من الطلبات: نحدد معا أهدافا واقعية بعد التشخيص.',
        },
        {
          question: 'كيف تحدد الميزانية؟',
          answer:
            'تتوقف على الفئة المستهدفة والقنوات ومستوى المنافسة على طلبات البحث في الدار البيضاء وعدد الصفحات المطلوبة. بعد التشخيص، تقدم Hooked Agency عرض سعر مفصلا، وتدفع ميزانية الإعلانات مباشرة للمنصات من حساباتك.',
        },
      ],
      seo: {
        title: 'وكالة توليد العملاء المحتملين في الدار البيضاء | Hooked',
        description:
          'وكالة توليد العملاء المحتملين في الدار البيضاء: استهداف حسب الحي والمنصب، صفحات هبوط، واتساب وتتبع حتى الموعد. فريق داخلي في تكنوبارك الدار البيضاء.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* Production audiovisuelle × Casablanca                               */
  /* ------------------------------------------------------------------ */
  'production-audiovisuelle': {
    fr: {
      slug: 'production-audiovisuelle-casablanca',
      h1: 'Production audiovisuelle à Casablanca',
      intro:
        'Films institutionnels, vidéos corporate, spots publicitaires, photographie professionnelle et motion design tournés à Casablanca, dans vos bureaux, vos sites de production ou vos points de vente.',
      directAnswer:
        'Hooked Agency produit à Casablanca des contenus audiovisuels pour les entreprises : films institutionnels, vidéos corporate, spots publicitaires, reportages d’événements, photographie professionnelle et motion design. L’équipe photo et vidéo et le monteur sont internes et basés au Technopark : repérages, tournages dans vos locaux et reprises se font sans frais de déplacement interurbain ni délais d’organisation lourds, et chaque contenu est livré aux formats de vos canaux.',
      aboutHooked: about.fr('production audiovisuelle, photographie professionnelle, montage et diffusion des contenus'),
      localContent:
        'Casablanca réunit des décors d’entreprise très variés à quelques dizaines de minutes les uns des autres : tours de bureaux de Casablanca Finance City et du boulevard d’Anfa, plateaux de services de Sidi Maârouf, ateliers et entrepôts des zones industrielles d’Aïn Sebaâ, de Bouskoura ou de Nouaceur, showrooms et magasins des grands axes commerciaux, cliniques, écoles et chantiers. C’est aussi là que se tiennent beaucoup de conventions, lancements de produits, salons et séminaires d’entreprise. Pour une marque basée à Casablanca, produire localement change l’organisation : un repérage peut se faire la veille, un tournage peut être découpé en demi-journées pour ne pas bloquer une usine ou un plateau d’accueil, et une prise de vue complémentaire reste possible quand le montage révèle un manque. La ville offre aussi des extérieurs reconnaissables, du centre-ville et son architecture des années 1920-1930 à la corniche d’Aïn Diab, qui donnent un ancrage local aux films de marque, sous réserve des autorisations de tournage nécessaires.',
      localSectors: [
        { title: 'Sièges sociaux et services B2B', text: 'Films institutionnels, portraits de dirigeants, vidéos de recrutement et contenus de marque employeur tournés dans vos bureaux.' },
        { title: 'Industrie et logistique', text: 'Vidéos de process, visites de sites et photos d’installations dans les zones industrielles, avec respect des consignes de sécurité.' },
        { title: 'Immobilier et BTP', text: 'Suivi de chantier, visites de biens, photos d’architecture et films de lancement de programmes.' },
        { title: 'Retail et restauration', text: 'Photos produits, vidéos de points de vente et contenus courts pour les réseaux sociaux et la publicité.' },
        { title: 'Santé et éducation', text: 'Présentation des équipes, des plateaux techniques ou des campus, avec un discours validé par l’établissement.' },
      ],
      localProblems: [
        { title: 'Des tournages lourds à organiser', text: 'Faire venir une équipe d’une autre ville impose des journées complètes et rend les reprises coûteuses et rares.' },
        { title: 'Des vidéos qui ne servent qu’une fois', text: 'Un film tourné sans plan de diffusion finit sur la page d’accueil du site, sans déclinaisons pour LinkedIn, Instagram ou la publicité.' },
        { title: 'Une image qui ne ressemble pas à l’entreprise', text: 'Les banques d’images et les visuels génériques ne montrent ni vos équipes, ni vos sites, ni votre savoir-faire réel.' },
      ],
      localSolutions: [
        { title: 'Repérage et préparation sur place', text: 'Visite de vos locaux, choix des lieux et des intervenants, plan de tournage adapté à votre activité.' },
        { title: 'Tournage en équipe interne', text: 'Photo, vidéo et prise de son par notre équipe basée au Technopark, en demi-journée ou journée selon le besoin.' },
        { title: 'Montage, motion design et habillage', text: 'Montage, sous-titres, animations graphiques et habillage aux couleurs de votre marque.' },
        { title: 'Déclinaisons pour chaque canal', text: 'Versions longues et courtes, formats horizontaux et verticaux pour le site, LinkedIn, Instagram, YouTube et les campagnes.' },
      ],
      faqs: [
        ...casaFaqs(
          'fr',
          'La production audiovisuelle',
          'de production audiovisuelle',
          'le photographe-vidéaste et le monteur font partie de l’équipe interne basée au Technopark, ce qui permet de tourner rapidement dans vos locaux casablancais puis de monter et décliner les contenus sans sous-traitance.',
        ),
        {
          question: 'Quelle différence entre cette page et votre offre vidéo pour les réseaux sociaux ?',
          answer:
            'L’offre Vidéo & UGC porte sur des contenus courts et réguliers pour les réseaux sociaux et la publicité. La production audiovisuelle couvre les projets plus construits : films institutionnels, vidéos corporate, spots, reportages d’événements, photographie professionnelle et motion design. À Casablanca, les deux peuvent être combinés lors d’un même tournage.',
        },
        {
          question: 'Pouvez-vous tourner sur un site industriel ou un chantier ?',
          answer:
            'Oui, dans le respect de vos consignes de sécurité (EPI, zones autorisées, accompagnement) et de la confidentialité de vos process. Nous préparons le tournage avec votre responsable de site pour limiter la gêne sur l’activité.',
        },
        {
          question: 'Faut-il une autorisation pour filmer dans les rues de Casablanca ?',
          answer:
            'Un tournage dans l’espace public peut nécessiter des autorisations, selon le lieu et l’ampleur du dispositif. Nous vous indiquons en amont les démarches à prévoir. Les tournages dans vos locaux ou sur des lieux privés se font avec l’accord du propriétaire et des personnes filmées.',
        },
        {
          question: 'Quels sont les délais pour un film d’entreprise ?',
          answer:
            'Ils dépendent de l’écriture, du nombre de lieux et d’intervenants et des allers-retours de validation. Le calendrier précis (préparation, tournage, montage, versions) est fixé dans la proposition. La proximité à Casablanca facilite surtout la planification des tournages et des reprises.',
        },
        {
          question: 'Comment est fixé le budget d’une production ?',
          answer:
            'Il dépend du nombre de jours de tournage, des lieux, des intervenants, du niveau de motion design et du nombre de versions à livrer. Hooked Agency établit un devis détaillé après un échange sur votre projet et, si besoin, un repérage.',
        },
      ],
      seo: {
        title: 'Production audiovisuelle à Casablanca | Hooked Agency',
        description:
          'Production audiovisuelle à Casablanca : films institutionnels, vidéos corporate, spots, photo pro et motion design tournés dans vos locaux. Équipe au Technopark.',
      },
    },
    en: {
      slug: 'audiovisual-production-casablanca',
      h1: 'Audiovisual production in Casablanca',
      intro:
        'Corporate films, company videos, commercials, professional photography and motion design shot in Casablanca, at your offices, production sites or stores.',
      directAnswer:
        'Hooked Agency produces audiovisual content for companies in Casablanca: corporate films, company videos, commercials, event coverage, professional photography and motion design. The photo and video specialist and the editor are in-house and based at the Technopark: scouting, shoots at your premises and pick-up shots happen without intercity travel or heavy logistics, and every piece is delivered in the formats your channels need.',
      aboutHooked: about.en('audiovisual production, professional photography, editing and content distribution'),
      localContent:
        'Casablanca brings together very different business settings within a short drive of each other: office towers in Casablanca Finance City and on Boulevard d’Anfa, service centres in Sidi Maarouf, workshops and warehouses in the industrial zones of Ain Sebaa, Bouskoura and Nouaceur, showrooms and stores on the main shopping streets, clinics, schools and construction sites. It is also where many conventions, product launches, trade shows and corporate seminars take place. For a Casablanca-based brand, producing locally changes the logistics: scouting can happen the day before, a shoot can be split into half-days so a factory or front desk is not blocked, and a pick-up shot remains possible when editing reveals a gap. The city also offers recognisable exteriors, from the downtown 1920s–1930s architecture to the Ain Diab corniche, which give brand films a local anchor, subject to any filming permits required.',
      localSectors: [
        { title: 'Head offices and B2B services', text: 'Corporate films, executive portraits, recruitment videos and employer-brand content shot at your offices.' },
        { title: 'Manufacturing and logistics', text: 'Process videos, site tours and installation photos in industrial zones, following safety rules.' },
        { title: 'Real estate and construction', text: 'Construction progress, property tours, architectural photography and launch films for developments.' },
        { title: 'Retail and restaurants', text: 'Product photos, store videos and short content for social media and advertising.' },
        { title: 'Healthcare and education', text: 'Showcasing teams, facilities or campuses, with messaging approved by the institution.' },
      ],
      localProblems: [
        { title: 'Shoots that are hard to organise', text: 'Bringing a crew from another city means full days and makes pick-up shots expensive and rare.' },
        { title: 'Videos used only once', text: 'A film shot without a distribution plan ends up on the homepage, with no cut-downs for LinkedIn, Instagram or ads.' },
        { title: 'Imagery that does not look like you', text: 'Stock footage and generic visuals show neither your people, your sites nor your real know-how.' },
      ],
      localSolutions: [
        { title: 'On-site scouting and preparation', text: 'Visit of your premises, choice of locations and speakers, a shooting plan that fits your operations.' },
        { title: 'Shooting with our in-house team', text: 'Photo, video and sound by our Technopark-based team, by half-day or full day as needed.' },
        { title: 'Editing, motion design and branding', text: 'Editing, subtitles, motion graphics and on-brand packaging.' },
        { title: 'Versions for every channel', text: 'Long and short cuts, horizontal and vertical formats for your website, LinkedIn, Instagram, YouTube and campaigns.' },
      ],
      faqs: [
        ...casaFaqs(
          'en',
          'Audiovisual production',
          'video and audiovisual production',
          'its photographer-videographer and editor are part of the in-house team based at the Technopark, so it can shoot quickly at your Casablanca premises, then edit and adapt the content without subcontracting.',
        ),
        {
          question: 'How does this differ from your social media video offer?',
          answer:
            'Our Video & UGC offer covers short, regular content for social media and ads. Audiovisual production covers more structured projects: corporate films, company videos, commercials, event coverage, professional photography and motion design. In Casablanca, both can be combined in a single shoot.',
        },
        {
          question: 'Can you shoot at an industrial site or construction site?',
          answer:
            'Yes, following your safety rules (PPE, authorised areas, escort) and the confidentiality of your processes. We prepare the shoot with your site manager to limit disruption.',
        },
        {
          question: 'Do we need a permit to film in Casablanca’s streets?',
          answer:
            'Filming in public spaces may require permits depending on the location and the size of the set-up. We tell you in advance what steps to plan. Shoots at your premises or on private property require the owner’s and participants’ consent.',
        },
        {
          question: 'How long does a corporate film take?',
          answer:
            'It depends on scripting, the number of locations and speakers and review rounds. The detailed schedule (pre-production, shoot, editing, versions) is set in the proposal. Being in Casablanca mainly makes it easier to schedule shoots and pick-ups.',
        },
        {
          question: 'How is a production budget set?',
          answer:
            'It depends on shooting days, locations, speakers, the level of motion design and the number of versions to deliver. Hooked Agency prepares a detailed quote after discussing your project and, if needed, a scouting visit.',
        },
      ],
      seo: {
        title: 'Audiovisual production in Casablanca | Hooked Agency',
        description:
          'Audiovisual production in Casablanca: corporate films, company videos, commercials, pro photography and motion design shot at your premises. Technopark team.',
      },
    },
    ar: {
      slug: 'الإنتاج-السمعي-البصري-الدار-البيضاء',
      h1: 'الإنتاج السمعي البصري في الدار البيضاء',
      intro:
        'أفلام مؤسساتية وفيديوهات للشركات وإعلانات وتصوير فوتوغرافي احترافي وموشن ديزاين، يتم تصويرها في الدار البيضاء داخل مكاتبك أو مواقع الإنتاج أو نقاط البيع.',
      directAnswer:
        'تنتج Hooked Agency في الدار البيضاء محتوى سمعيا بصريا للشركات: أفلام مؤسساتية وفيديوهات تعريفية وإعلانات وتغطية الفعاليات وتصوير فوتوغرافي احترافي وموشن ديزاين. المصور ومختص المونتاج جزء من الفريق الداخلي في التكنوبارك: المعاينة والتصوير في مقر شركتك واللقطات الإضافية تتم دون تنقل بين المدن ودون تنظيم معقد، ويسلم كل محتوى بالصيغ التي تحتاجها قنواتك.',
      aboutHooked: about.ar('الإنتاج السمعي البصري والتصوير الفوتوغرافي الاحترافي والمونتاج ونشر المحتوى'),
      localContent:
        'تجمع الدار البيضاء فضاءات مهنية متنوعة جدا على مسافات قصيرة: أبراج المكاتب في القطب المالي للدار البيضاء وشارع أنفا، ومراكز الخدمات في سيدي معروف، والورشات والمستودعات في المناطق الصناعية بعين السبع وبوسكورة والنواصر، وصالات العرض والمتاجر في المحاور التجارية الكبرى، إضافة إلى المصحات والمدارس والأوراش. وفيها تنظم أيضا كثير من المؤتمرات وإطلاق المنتجات والمعارض والملتقيات المهنية. بالنسبة لعلامة مقرها في الدار البيضاء، يغير الإنتاج المحلي طريقة التنظيم: يمكن إجراء المعاينة في اليوم السابق، وتقسيم التصوير إلى أنصاف أيام حتى لا يتوقف المصنع أو مكتب الاستقبال، وتبقى اللقطات التكميلية ممكنة عندما يكشف المونتاج عن نقص. كما توفر المدينة فضاءات خارجية معروفة، من الهندسة المعمارية لوسط المدينة التي تعود إلى عشرينيات وثلاثينيات القرن الماضي إلى كورنيش عين الذئاب، تمنح أفلام العلامات طابعا محليا، مع الحصول على تراخيص التصوير اللازمة.',
      localSectors: [
        { title: 'المقرات الاجتماعية وخدمات الشركات', text: 'أفلام مؤسساتية وبورتريهات للمسيرين وفيديوهات توظيف ومحتوى علامة المشغل يصور في مكاتبك.' },
        { title: 'الصناعة واللوجستيك', text: 'فيديوهات مراحل الإنتاج وزيارات المواقع وصور المنشآت في المناطق الصناعية، مع احترام قواعد السلامة.' },
        { title: 'العقار والبناء', text: 'تتبع الأوراش وزيارات العقارات والتصوير المعماري وأفلام إطلاق المشاريع.' },
        { title: 'التجارة والمطاعم', text: 'صور المنتجات وفيديوهات نقاط البيع ومحتوى قصير لوسائل التواصل الاجتماعي والإعلانات.' },
        { title: 'الصحة والتعليم', text: 'تقديم الفرق والتجهيزات أو الحرم الجامعي، بخطاب تصادق عليه المؤسسة.' },
      ],
      localProblems: [
        { title: 'تصوير صعب التنظيم', text: 'استقدام فريق من مدينة أخرى يفرض أياما كاملة ويجعل اللقطات الإضافية مكلفة ونادرة.' },
        { title: 'فيديوهات تستعمل مرة واحدة', text: 'فيلم يصور دون خطة نشر ينتهي في الصفحة الرئيسية للموقع، دون نسخ مكيفة لـ LinkedIn أو Instagram أو الإعلانات.' },
        { title: 'صورة لا تشبه الشركة', text: 'بنوك الصور والمواد العامة لا تظهر فرقك ولا مواقعك ولا خبرتك الحقيقية.' },
      ],
      localSolutions: [
        { title: 'معاينة وتحضير في عين المكان', text: 'زيارة مقرك واختيار الأماكن والمتدخلين وخطة تصوير تلائم نشاطك.' },
        { title: 'تصوير بفريق داخلي', text: 'تصوير فوتوغرافي وفيديو وتسجيل صوت بفريقنا المقيم في التكنوبارك، بنصف يوم أو يوم كامل حسب الحاجة.' },
        { title: 'مونتاج وموشن ديزاين', text: 'مونتاج وترجمة نصية ورسوم متحركة وهوية بصرية بألوان علامتك.' },
        { title: 'نسخ لكل قناة', text: 'نسخ طويلة وقصيرة، أفقية وعمودية، للموقع وLinkedIn وInstagram وYouTube والحملات الإعلانية.' },
      ],
      faqs: [
        ...casaFaqs(
          'ar',
          'الإنتاج السمعي البصري',
          'إنتاج سمعي بصري',
          'المصور ومختص المونتاج جزء من الفريق الداخلي في التكنوبارك، مما يسمح بالتصوير بسرعة في مقر شركتك بالدار البيضاء ثم المونتاج وإعداد النسخ دون مناولة.',
        ),
        {
          question: 'ما الفرق بين هذه الخدمة وعرض الفيديو لوسائل التواصل الاجتماعي؟',
          answer:
            'يخص عرض الفيديو والمحتوى من إنتاج المستخدمين محتوى قصيرا ومنتظما لوسائل التواصل والإعلانات. أما الإنتاج السمعي البصري فيشمل مشاريع أكثر بناء: أفلام مؤسساتية وفيديوهات للشركات وإعلانات وتغطية فعاليات وتصوير احترافي وموشن ديزاين. وفي الدار البيضاء يمكن الجمع بينهما في جلسة تصوير واحدة.',
        },
        {
          question: 'هل يمكنكم التصوير في موقع صناعي أو ورش بناء؟',
          answer:
            'نعم، مع احترام قواعد السلامة (معدات الوقاية والمناطق المسموح بها والمرافقة) وسرية مراحل الإنتاج. نحضر التصوير مع مسؤول الموقع للحد من أي إزعاج للنشاط.',
        },
        {
          question: 'هل نحتاج إلى ترخيص للتصوير في شوارع الدار البيضاء؟',
          answer:
            'قد يتطلب التصوير في الفضاء العام تراخيص حسب المكان وحجم التجهيزات. نخبرك مسبقا بالإجراءات اللازمة. أما التصوير في مقرك أو في أماكن خاصة فيتم بموافقة المالك والأشخاص الذين يظهرون في الصور.',
        },
        {
          question: 'ما هي آجال إنجاز فيلم مؤسساتي؟',
          answer:
            'تتوقف على كتابة السيناريو وعدد الأماكن والمتدخلين وجولات المصادقة. يحدد الجدول الزمني المفصل (التحضير والتصوير والمونتاج والنسخ) في العرض. ويسهل القرب في الدار البيضاء خصوصا برمجة التصوير واللقطات الإضافية.',
        },
        {
          question: 'كيف تحدد ميزانية الإنتاج؟',
          answer:
            'تتوقف على عدد أيام التصوير والأماكن والمتدخلين ومستوى الموشن ديزاين وعدد النسخ المطلوبة. تعد Hooked Agency عرض سعر مفصلا بعد مناقشة مشروعك، وبعد معاينة الموقع إذا لزم الأمر.',
        },
      ],
      seo: {
        title: 'الإنتاج السمعي البصري في الدار البيضاء | Hooked Agency',
        description:
          'إنتاج سمعي بصري في الدار البيضاء: أفلام مؤسساتية وفيديوهات للشركات وإعلانات وتصوير احترافي وموشن ديزاين في مقر شركتك. فريق داخلي في التكنوبارك.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* Développement web sur mesure × Casablanca                           */
  /* ------------------------------------------------------------------ */
  'developpement-web-sur-mesure': {
    fr: {
      slug: 'developpement-web-sur-mesure-casablanca',
      h1: 'Développement web sur mesure à Casablanca',
      intro:
        'Applications web, portails clients, plateformes métier et intégrations API pour les entreprises de Casablanca, cadrés en ateliers dans vos locaux et développés avec une équipe que vous pouvez rencontrer.',
      directAnswer:
        'Hooked Agency développe à Casablanca des outils web sur mesure : applications métier, espaces clients et partenaires, plateformes de réservation ou de demande de devis, tableaux de bord et connexions entre vos outils (CRM, ERP, paiement, WhatsApp) par API. Le cadrage se fait en ateliers avec vos équipes, au Technopark ou dans vos locaux casablancais, puis le développement avance par étapes validées, avec un interlocuteur qui suit le projet de bout en bout.',
      aboutHooked: about.fr('développement web sur mesure, intégrations, design d’interface et mise en ligne'),
      localContent:
        'Les entreprises casablancaises ont souvent dépassé le stade du site vitrine : un siège qui coordonne des agences dans tout le Maroc, un distributeur qui veut un espace revendeurs, un industriel des zones d’Aïn Sebaâ ou de Bouskoura qui suit ses commandes dans des tableurs, une société de services de Sidi Maârouf qui doit relier son CRM à ses formulaires, ou une école qui gère ses inscriptions par e-mail. Ces besoins ne se règlent pas avec un thème WordPress : ils demandent de comprendre un processus, des rôles et des données, puis de construire l’outil adapté. Casablanca concentre aussi des équipes informatiques internes, des éditeurs et des intégrateurs, notamment autour du Technopark et de Casanearshore : un projet sur mesure doit souvent s’insérer dans un système existant et dialoguer avec une DSI. Travailler avec une équipe basée en ville permet d’observer le processus sur place, d’organiser des ateliers avec les futurs utilisateurs et de tester les versions intermédiaires avec eux plutôt que par e-mail.',
      localSectors: [
        { title: 'Services B2B et sièges sociaux', text: 'Portails clients, espaces partenaires, outils de suivi de dossiers et tableaux de bord pour les directions.' },
        { title: 'Industrie et logistique', text: 'Suivi de commandes, demandes de devis techniques, catalogues B2B et connexion aux outils de gestion existants.' },
        { title: 'Immobilier', text: 'Plateformes de présentation de programmes, espaces acquéreurs et outils de gestion des demandes de visite.' },
        { title: 'Éducation et formation', text: 'Inscriptions en ligne, espaces étudiants et parents, gestion des candidatures et des documents.' },
        { title: 'Retail et distribution', text: 'Espaces revendeurs, prises de commande B2B et intégrations avec la logistique et le paiement en ligne.' },
      ],
      localProblems: [
        { title: 'Des processus gérés dans des tableurs', text: 'Commandes, dossiers ou inscriptions suivis à la main : erreurs, doubles saisies et aucune visibilité en temps réel.' },
        { title: 'Des outils qui ne se parlent pas', text: 'Site, CRM, facturation et WhatsApp fonctionnent séparément et obligent les équipes à recopier les informations.' },
        { title: 'Un prestataire difficile à joindre', text: 'Un développement confié loin de l’équipe métier produit souvent un outil qui ne correspond pas à l’usage réel.' },
      ],
      localSolutions: [
        { title: 'Ateliers de cadrage sur site', text: 'Observation du processus, entretiens avec les utilisateurs et cahier des charges fonctionnel rédigé avec vous.' },
        { title: 'Maquettes et prototype', text: 'Parcours et écrans conçus par notre designer, testés avec vos équipes avant le développement.' },
        { title: 'Développement par étapes', text: 'Livraison par lots fonctionnels, recette avec vos utilisateurs à Casablanca et corrections avant chaque mise en ligne.' },
        { title: 'Intégrations et maintenance', text: 'Connexions API avec vos outils, documentation, hébergement conseillé et suivi après la mise en production.' },
      ],
      faqs: [
        ...casaFaqs(
          'fr',
          'Le développement web sur mesure',
          'de développement web sur mesure',
          'le cadrage, le design d’interface et le développement sont réalisés par l’équipe interne basée au Technopark, avec une développeuse web qui travaille directement sur le code et des ateliers possibles dans vos locaux casablancais.',
        ),
        {
          question: 'Quelle différence avec la création de site web à Casablanca ?',
          answer:
            'La création de site web couvre les sites vitrines, corporate, WordPress et landing pages. Le développement sur mesure concerne les outils qui portent un processus : application métier, espace client, plateforme, intégrations entre logiciels. Si un site suffit à votre besoin, nous vous le dirons.',
        },
        {
          question: 'Pouvez-vous travailler avec notre service informatique ?',
          answer:
            'Oui. Nous échangeons avec votre DSI ou votre prestataire informatique sur l’architecture, l’hébergement, la sécurité et les accès aux API, et nous documentons ce qui est livré pour que vos équipes puissent reprendre la main.',
        },
        {
          question: 'À qui appartient le code développé ?',
          answer:
            'Les conditions de propriété et de licence sont fixées dans le contrat avant le démarrage. Nous privilégions des technologies répandues et une documentation claire pour que vous ne dépendiez pas d’un seul prestataire.',
        },
        {
          question: 'Et les données personnelles traitées par l’application ?',
          answer:
            'Une application qui collecte des données de clients, d’étudiants ou de salariés doit respecter la loi 09-08 : finalité définie, accès limités, sécurité et, selon les cas, déclaration ou autorisation auprès de la CNDP. Nous intégrons ces exigences dès le cahier des charges.',
        },
        {
          question: 'Comment est estimé le budget d’un développement sur mesure ?',
          answer:
            'Il dépend du nombre de fonctionnalités, des rôles utilisateurs, des intégrations et du niveau de maintenance attendu. Après les ateliers de cadrage, Hooked Agency remet un devis par lot fonctionnel, ce qui permet de commencer par l’essentiel.',
        },
      ],
      seo: {
        title: 'Développement web sur mesure à Casablanca | Hooked',
        description:
          'Développement web sur mesure à Casablanca : applications métier, portails clients, plateformes et intégrations API, cadrés en ateliers dans vos locaux.',
      },
    },
    en: {
      slug: 'custom-web-development-casablanca',
      h1: 'Custom web development in Casablanca',
      intro:
        'Web applications, customer portals, business platforms and API integrations for Casablanca companies, scoped in workshops at your premises and built by a team you can meet.',
      directAnswer:
        'Hooked Agency builds custom web tools in Casablanca: business applications, customer and partner portals, booking or quote-request platforms, dashboards and API connections between your tools (CRM, ERP, payment, WhatsApp). Scoping happens in workshops with your teams, at the Technopark or at your Casablanca premises, then development progresses in approved stages, with one contact following the project end to end.',
      aboutHooked: about.en('custom web development, integrations, interface design and deployment'),
      localContent:
        'Many Casablanca companies have outgrown the brochure website: a head office coordinating branches across Morocco, a distributor that needs a reseller portal, a manufacturer in Ain Sebaa or Bouskoura tracking orders in spreadsheets, a Sidi Maarouf service company that must connect its CRM to its forms, or a school handling enrolments by email. These needs are not solved with a WordPress theme: they require understanding a process, roles and data, then building the right tool. Casablanca is also home to in-house IT teams, software vendors and integrators, notably around the Technopark and Casanearshore, so a custom project often has to fit into an existing system and work with an IT department. Working with a team based in the city makes it possible to observe the process on site, run workshops with future users and test interim versions with them rather than by email.',
      localSectors: [
        { title: 'B2B services and head offices', text: 'Customer portals, partner areas, case-tracking tools and dashboards for management.' },
        { title: 'Manufacturing and logistics', text: 'Order tracking, technical quote requests, B2B catalogues and connection to existing management tools.' },
        { title: 'Real estate', text: 'Development showcase platforms, buyer areas and tools to manage viewing requests.' },
        { title: 'Education and training', text: 'Online enrolment, student and parent areas, application and document management.' },
        { title: 'Retail and distribution', text: 'Reseller portals, B2B ordering and integrations with logistics and online payment.' },
      ],
      localProblems: [
        { title: 'Processes run on spreadsheets', text: 'Orders, files or enrolments tracked by hand: errors, double entry and no real-time visibility.' },
        { title: 'Tools that do not talk to each other', text: 'Website, CRM, invoicing and WhatsApp work in silos, forcing teams to copy information over.' },
        { title: 'A hard-to-reach provider', text: 'Development handled far from the business team often produces a tool that does not match real use.' },
      ],
      localSolutions: [
        { title: 'On-site scoping workshops', text: 'Process observation, user interviews and a functional specification written with you.' },
        { title: 'Mock-ups and prototype', text: 'Journeys and screens designed by our designer, tested with your teams before development.' },
        { title: 'Staged development', text: 'Delivery in functional batches, acceptance testing with your users in Casablanca and fixes before each release.' },
        { title: 'Integrations and maintenance', text: 'API connections with your tools, documentation, hosting advice and support after go-live.' },
      ],
      faqs: [
        ...casaFaqs(
          'en',
          'Custom web development',
          'custom web development',
          'scoping, interface design and development are handled by the in-house team based at the Technopark, with a web developer who works directly on the code and workshops available at your Casablanca premises.',
        ),
        {
          question: 'How is this different from website creation in Casablanca?',
          answer:
            'Website creation covers brochure, corporate and WordPress sites and landing pages. Custom development covers tools that run a process: business applications, customer portals, platforms and integrations between software. If a website is enough for your needs, we will tell you.',
        },
        {
          question: 'Can you work with our IT department?',
          answer:
            'Yes. We work with your IT team or provider on architecture, hosting, security and API access, and we document what we deliver so your teams can take over.',
        },
        {
          question: 'Who owns the code?',
          answer:
            'Ownership and licensing terms are set in the contract before work starts. We favour widely used technologies and clear documentation so you are not dependent on a single provider.',
        },
        {
          question: 'What about personal data handled by the application?',
          answer:
            'An application that collects customer, student or employee data must comply with Moroccan law 09-08: defined purpose, restricted access, security and, depending on the case, a declaration or authorisation from the CNDP. We build these requirements into the specification.',
        },
        {
          question: 'How is a custom development budget estimated?',
          answer:
            'It depends on the number of features, user roles, integrations and the level of maintenance expected. After the scoping workshops, Hooked Agency provides a quote per functional batch, so you can start with the essentials.',
        },
      ],
      seo: {
        title: 'Custom web development in Casablanca | Hooked Agency',
        description:
          'Custom web development in Casablanca: business apps, customer portals, platforms and API integrations, scoped in workshops at your premises. Technopark team.',
      },
    },
    ar: {
      slug: 'تطوير-الويب-حسب-الطلب-الدار-البيضاء',
      h1: 'تطوير الويب حسب الطلب في الدار البيضاء',
      intro:
        'تطبيقات ويب وبوابات للعملاء ومنصات مهنية وربط عبر واجهات API لشركات الدار البيضاء، يتم تأطيرها في ورشات داخل مقر شركتك وتطويرها بفريق يمكنك لقاؤه.',
      directAnswer:
        'تطور Hooked Agency في الدار البيضاء أدوات ويب حسب الطلب: تطبيقات مهنية وفضاءات للعملاء والشركاء ومنصات للحجز أو طلب عروض الأسعار ولوحات قيادة وربط أدواتك ببعضها (نظام إدارة العملاء، نظام تخطيط الموارد، الأداء الإلكتروني، واتساب) عبر واجهات API. يتم التأطير في ورشات مع فرقك في التكنوبارك أو في مقرك بالدار البيضاء، ثم يتقدم التطوير على مراحل مصادق عليها، مع مخاطب واحد يتابع المشروع من البداية إلى النهاية.',
      aboutHooked: about.ar('تطوير الويب حسب الطلب والربط بين الأدوات وتصميم الواجهات والإطلاق'),
      localContent:
        'تجاوزت كثير من شركات الدار البيضاء مرحلة الموقع التعريفي: مقر يدير فروعا في كل المغرب، وموزع يحتاج فضاء للبائعين، ومصنع في عين السبع أو بوسكورة يتتبع طلبياته في جداول، وشركة خدمات في سيدي معروف تريد ربط نظام إدارة العملاء بنماذج موقعها، ومدرسة تدير التسجيلات عبر البريد الإلكتروني. هذه الحاجات لا يحلها قالب WordPress: إنها تتطلب فهم مسار العمل والأدوار والبيانات، ثم بناء الأداة المناسبة. كما تضم الدار البيضاء فرقا معلوماتية داخلية وناشري برمجيات ومندمجين، خاصة حول التكنوبارك وكازانيرشور، لذلك يجب أن يندمج المشروع حسب الطلب غالبا في نظام قائم ويتحاور مع مديرية نظم المعلومات. ويتيح العمل مع فريق مقيم في المدينة ملاحظة مسار العمل في عين المكان وتنظيم ورشات مع المستخدمين المستقبليين واختبار النسخ المرحلية معهم بدل المراسلات.',
      localSectors: [
        { title: 'خدمات الشركات والمقرات الاجتماعية', text: 'بوابات للعملاء وفضاءات للشركاء وأدوات لتتبع الملفات ولوحات قيادة للإدارات.' },
        { title: 'الصناعة واللوجستيك', text: 'تتبع الطلبيات وطلبات العروض التقنية وكتالوجات للشركات وربط بأدوات التسيير الحالية.' },
        { title: 'العقار', text: 'منصات لعرض المشاريع وفضاءات للمشترين وأدوات لتدبير طلبات الزيارة.' },
        { title: 'التعليم والتكوين', text: 'تسجيل عبر الإنترنت وفضاءات للطلبة والآباء وتدبير الترشيحات والوثائق.' },
        { title: 'التجارة والتوزيع', text: 'فضاءات للبائعين وتلقي الطلبيات بين الشركات وربط باللوجستيك والأداء الإلكتروني.' },
      ],
      localProblems: [
        { title: 'مسارات تدار في جداول', text: 'طلبيات وملفات وتسجيلات تتابع يدويا: أخطاء وإدخال مزدوج وغياب رؤية آنية.' },
        { title: 'أدوات لا تتواصل فيما بينها', text: 'الموقع ونظام إدارة العملاء والفوترة وواتساب تعمل بشكل منفصل وتجبر الفرق على نسخ المعلومات.' },
        { title: 'مزود خدمة يصعب الوصول إليه', text: 'التطوير البعيد عن الفريق المهني ينتج غالبا أداة لا تناسب الاستعمال الحقيقي.' },
      ],
      localSolutions: [
        { title: 'ورشات تأطير في عين المكان', text: 'ملاحظة مسار العمل ومقابلات مع المستخدمين ودفتر تحملات وظيفي يحرر معك.' },
        { title: 'نماذج أولية', text: 'مسارات وشاشات يصممها مصممنا وتختبر مع فرقك قبل التطوير.' },
        { title: 'تطوير على مراحل', text: 'تسليم على دفعات وظيفية واختبار مع مستخدميك في الدار البيضاء وتصحيحات قبل كل إطلاق.' },
        { title: 'الربط والصيانة', text: 'ربط أدواتك عبر واجهات API وتوثيق ونصائح الاستضافة ومتابعة بعد الإطلاق.' },
      ],
      faqs: [
        ...casaFaqs(
          'ar',
          'تطوير الويب حسب الطلب',
          'تطوير الويب حسب الطلب',
          'يتولى الفريق الداخلي في التكنوبارك التأطير وتصميم الواجهات والتطوير، مع مطورة ويب تعمل مباشرة على الكود، وإمكانية تنظيم ورشات في مقر شركتك بالدار البيضاء.',
        ),
        {
          question: 'ما الفرق بينه وبين تصميم المواقع في الدار البيضاء؟',
          answer:
            'يشمل تصميم المواقع المواقع التعريفية والمؤسساتية ومواقع WordPress وصفحات الهبوط. أما التطوير حسب الطلب فيخص الأدوات التي تدير مسار عمل: تطبيق مهني أو فضاء للعملاء أو منصة أو ربط بين البرمجيات. وإذا كان الموقع يكفي لحاجتك فسنخبرك بذلك.',
        },
        {
          question: 'هل يمكنكم العمل مع مصلحة المعلوميات لدينا؟',
          answer:
            'نعم. نتواصل مع مديرية نظم المعلومات أو مزودك المعلوماتي حول البنية والاستضافة والأمان والولوج إلى واجهات API، ونوثق ما نسلمه حتى تتمكن فرقك من تولي الأداة.',
        },
        {
          question: 'لمن تعود ملكية الكود؟',
          answer:
            'تحدد شروط الملكية والترخيص في العقد قبل الانطلاق. نفضل تقنيات منتشرة وتوثيقا واضحا حتى لا تكون مرتبطا بمزود واحد.',
        },
        {
          question: 'ماذا عن المعطيات الشخصية التي يعالجها التطبيق؟',
          answer:
            'التطبيق الذي يجمع معطيات العملاء أو الطلبة أو الأجراء يجب أن يحترم القانون 09-08: غاية محددة وولوج محدود وأمان، وحسب الحالة تصريح أو إذن من اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي. ندمج هذه المتطلبات منذ دفتر التحملات.',
        },
        {
          question: 'كيف تقدر ميزانية التطوير حسب الطلب؟',
          answer:
            'تتوقف على عدد الوظائف وأدوار المستخدمين وعمليات الربط ومستوى الصيانة المطلوب. بعد ورشات التأطير، تقدم Hooked Agency عرض سعر لكل دفعة وظيفية، مما يسمح بالبدء بالأساسي.',
        },
      ],
      seo: {
        title: 'تطوير الويب حسب الطلب في الدار البيضاء | Hooked Agency',
        description:
          'تطوير الويب حسب الطلب في الدار البيضاء: تطبيقات مهنية وبوابات للعملاء ومنصات وربط عبر API، بتأطير في ورشات داخل مقر شركتك. فريق داخلي في التكنوبارك.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* Media buying × Casablanca                                           */
  /* ------------------------------------------------------------------ */
  'agence-media-buying': {
    fr: {
      slug: 'agence-media-buying-casablanca',
      h1: 'Agence media buying à Casablanca',
      intro:
        'Achat média digital, allocation budgétaire et pilotage des investissements publicitaires pour les directions marketing de Casablanca, avec des comités de suivi en présentiel.',
      directAnswer:
        'Hooked Agency, installée au Technopark de Casablanca, prend en charge l’achat média digital des entreprises casablancaises : plan média, répartition du budget entre Google, Meta, TikTok, LinkedIn et YouTube, paramétrage, optimisation quotidienne et reporting consolidé. Pour les directions marketing et les sièges basés en ville, le pilotage se fait aussi en face à face : comités mensuels, arbitrages budgétaires et bilans de campagne dans vos locaux ou au Technopark.',
      aboutHooked: about.fr('media buying, planification média et pilotage des investissements publicitaires'),
      localContent:
        'Casablanca est la ville où se décident une grande partie des budgets publicitaires du pays : sièges des groupes et des marques nationales, filiales de groupes internationaux, banques et assurances autour de Casablanca Finance City, enseignes de distribution et promoteurs immobiliers. C’est aussi le marché où les annonceurs se disputent le plus les mêmes audiences, ce qui se traduit par des enchères plus élevées sur les requêtes et les cibles casablancaises. Dans ce contexte, la question n’est plus seulement « faut-il faire de la publicité ? », mais « où placer chaque dirham, sur quelle plateforme, à quel moment et pour quelle cible ? ». Les temps forts de la ville, des soldes à la rentrée en passant par le Ramadan et les grands événements, déplacent rapidement l’attention et les coûts. Un media buyer proche des équipes marketing peut réagir vite, participer aux réunions où se décident les lancements et expliquer les arbitrages en face à face, avec des données lisibles par une direction générale.',
      localSectors: [
        { title: 'Banque, assurance et finance', text: 'Campagnes encadrées par les règles du secteur, ciblage par profils et suivi des demandes de contact ou de souscription.' },
        { title: 'Retail et grande distribution', text: 'Achat média par temps fort commercial, campagnes géolocalisées autour des magasins et catalogues produits.' },
        { title: 'Immobilier', text: 'Plans média de lancement de programmes, répartition entre recherche, réseaux sociaux et vidéo, et remarketing.' },
        { title: 'Automobile', text: 'Campagnes de lancement de modèles et de génération d’essais, coordonnées entre marque et concessions.' },
        { title: 'Services B2B', text: 'LinkedIn Ads et Google Ads sur les fonctions décisionnaires, avec arbitrage entre notoriété et demandes.' },
      ],
      localProblems: [
        { title: 'Un budget dispersé', text: 'Plusieurs prestataires et plateformes gérés séparément : personne n’a une vue consolidée de ce que rapporte chaque canal.' },
        { title: 'Des enchères qui grimpent', text: 'Sur les audiences casablancaises très disputées, un réglage par défaut consomme le budget sans priorité claire.' },
        { title: 'Des rapports illisibles pour la direction', text: 'Des exports de plateformes pleins d’indicateurs techniques, sans recommandation ni arbitrage proposé.' },
      ],
      localSolutions: [
        { title: 'Plan média et allocation budgétaire', text: 'Répartition par plateforme, par objectif et par période, révisée selon les résultats observés.' },
        { title: 'Achat et optimisation quotidienne', text: 'Paramétrage, enchères, audiences, exclusions et rotation des créations sur vos propres comptes.' },
        { title: 'Comités de pilotage en présentiel', text: 'Revues mensuelles dans vos locaux casablancais ou au Technopark, avec arbitrages et prochaines actions.' },
        { title: 'Reporting consolidé', text: 'Un tableau de bord unique, tous canaux confondus, relié à vos objectifs d’affaires.' },
      ],
      faqs: [
        ...casaFaqs(
          'fr',
          'Le media buying',
          'media buying',
          'son media buyer interne pilote Google, Meta, TikTok, LinkedIn et YouTube sur vos propres comptes, avec des comités de suivi possibles dans vos locaux casablancais ou au Technopark.',
        ),
        {
          question: 'Quelle différence entre media buying et agence de publicité ?',
          answer:
            'Une agence de publicité conçoit aussi les messages et les créations. Le media buying se concentre sur l’achat d’espace : où, quand et combien investir, puis l’optimisation de la diffusion. Hooked Agency peut assurer les deux, ou seulement l’achat média si vos créations sont produites ailleurs.',
        },
        {
          question: 'Achetez-vous aussi l’affichage, la radio ou la télévision ?',
          answer:
            'Notre périmètre est l’achat média digital : moteurs de recherche, réseaux sociaux, vidéo en ligne et réseaux display accessibles par les plateformes publicitaires. Pour les médias hors ligne, nous coordonnons le calendrier et les messages avec vos autres prestataires.',
        },
        {
          question: 'Le budget média transite-t-il par l’agence ?',
          answer:
            'Non. Le budget est payé directement aux plateformes depuis vos comptes publicitaires, dont vous restez propriétaire. Vous voyez exactement ce qui est dépensé, où et quand.',
        },
        {
          question: 'Pouvez-vous reprendre des campagnes déjà en cours ?',
          answer:
            'Oui. Nous commençons par un audit des comptes existants (structure, suivi des conversions, audiences, historique), puis nous proposons un plan de reprise progressif pour ne pas casser ce qui fonctionne.',
        },
        {
          question: 'Comment sont fixés les honoraires de media buying ?',
          answer:
            'Ils dépendent du nombre de plateformes, du volume de campagnes, de la fréquence des optimisations et du reporting attendu. Hooked Agency propose un devis après diagnostic de vos comptes et de vos objectifs.',
        },
      ],
      seo: {
        title: 'Agence media buying à Casablanca | Hooked Agency',
        description:
          'Agence media buying à Casablanca : plan média, allocation du budget, achat et optimisation Google, Meta, TikTok, LinkedIn et comités de pilotage sur place.',
      },
    },
    en: {
      slug: 'media-buying-agency-casablanca',
      h1: 'Media buying agency in Casablanca',
      intro:
        'Digital media buying, budget allocation and advertising investment management for Casablanca marketing teams, with in-person steering meetings.',
      directAnswer:
        'Hooked Agency, based at Casablanca Technopark, handles digital media buying for Casablanca companies: media planning, budget split across Google, Meta, TikTok, LinkedIn and YouTube, set-up, daily optimisation and consolidated reporting. For marketing departments and head offices in the city, management also happens face to face: monthly steering meetings, budget decisions and campaign reviews at your office or ours.',
      aboutHooked: about.en('media buying, media planning and advertising investment management'),
      localContent:
        'Casablanca is where a large share of the country’s advertising budgets are decided: headquarters of national groups and brands, subsidiaries of international groups, banks and insurers around Casablanca Finance City, retail chains and property developers. It is also the market where advertisers compete hardest for the same audiences, which shows in higher bids on Casablanca queries and audiences. In this context, the question is no longer just “should we advertise?”, but “where should each dirham go, on which platform, when and for whom?”. The city’s key moments, from sales to back-to-school, Ramadan and major events, quickly shift attention and costs. A media buyer close to the marketing team can react fast, join the meetings where launches are decided and explain trade-offs face to face, with data senior management can read.',
      localSectors: [
        { title: 'Banking, insurance and finance', text: 'Campaigns within sector rules, profile targeting and tracking of contact or subscription requests.' },
        { title: 'Retail and mass distribution', text: 'Media buying by commercial peak, geo-targeted campaigns around stores and product catalogues.' },
        { title: 'Real estate', text: 'Launch media plans for developments, split between search, social and video, plus remarketing.' },
        { title: 'Automotive', text: 'Model launch and test-drive campaigns, coordinated between brand and dealerships.' },
        { title: 'B2B services', text: 'LinkedIn Ads and Google Ads aimed at decision-makers, balancing awareness and enquiries.' },
      ],
      localProblems: [
        { title: 'A scattered budget', text: 'Several providers and platforms managed separately: nobody has a consolidated view of what each channel returns.' },
        { title: 'Rising bids', text: 'On heavily contested Casablanca audiences, default settings burn budget without clear priorities.' },
        { title: 'Reports management cannot read', text: 'Platform exports full of technical metrics, with no recommendation or proposed trade-off.' },
      ],
      localSolutions: [
        { title: 'Media plan and budget allocation', text: 'Split by platform, objective and period, revised according to observed results.' },
        { title: 'Buying and daily optimisation', text: 'Set-up, bids, audiences, exclusions and creative rotation on your own accounts.' },
        { title: 'In-person steering meetings', text: 'Monthly reviews at your Casablanca office or at the Technopark, with decisions and next actions.' },
        { title: 'Consolidated reporting', text: 'A single dashboard across all channels, tied to your business goals.' },
      ],
      faqs: [
        ...casaFaqs(
          'en',
          'Media buying',
          'media buying',
          'its in-house media buyer runs Google, Meta, TikTok, LinkedIn and YouTube on your own accounts, with steering meetings available at your Casablanca office or at the Technopark.',
        ),
        {
          question: 'What is the difference between media buying and an advertising agency?',
          answer:
            'An advertising agency also designs messages and creatives. Media buying focuses on buying space: where, when and how much to invest, then optimising delivery. Hooked Agency can do both, or media buying only if your creatives are produced elsewhere.',
        },
        {
          question: 'Do you also buy billboards, radio or TV?',
          answer:
            'Our scope is digital media buying: search engines, social networks, online video and display networks available through ad platforms. For offline media, we coordinate timing and messages with your other providers.',
        },
        {
          question: 'Does the media budget go through the agency?',
          answer:
            'No. The budget is paid directly to the platforms from ad accounts you own. You see exactly what is spent, where and when.',
        },
        {
          question: 'Can you take over campaigns already running?',
          answer:
            'Yes. We start with an audit of existing accounts (structure, conversion tracking, audiences, history), then propose a gradual takeover plan so nothing that works gets broken.',
        },
        {
          question: 'How are media buying fees set?',
          answer:
            'They depend on the number of platforms, campaign volume, optimisation frequency and reporting expected. Hooked Agency provides a quote after reviewing your accounts and goals.',
        },
      ],
      seo: {
        title: 'Media buying agency in Casablanca | Hooked Agency',
        description:
          'Media buying agency in Casablanca: media planning, budget allocation, Google, Meta, TikTok and LinkedIn buying and optimisation, with on-site steering meetings.',
      },
    },
    ar: {
      slug: 'وكالة-شراء-الإعلانات-الدار-البيضاء',
      h1: 'وكالة شراء الإعلانات الرقمية في الدار البيضاء',
      intro:
        'شراء الإعلانات الرقمية وتوزيع الميزانية وقيادة الاستثمارات الإعلانية لإدارات التسويق في الدار البيضاء، مع لجان تتبع حضورية.',
      directAnswer:
        'تتولى Hooked Agency، التي يوجد مقرها في تكنوبارك الدار البيضاء، شراء الإعلانات الرقمية لشركات المدينة: خطة إعلامية وتوزيع الميزانية بين Google وMeta وTikTok وLinkedIn وYouTube وضبط الحملات وتحسينها يوميا وتقارير موحدة. وبالنسبة لإدارات التسويق والمقرات الموجودة في المدينة، تتم القيادة أيضا وجها لوجه: لجان شهرية وقرارات توزيع الميزانية وحصيلة الحملات في مقرك أو في التكنوبارك.',
      aboutHooked: about.ar('شراء الإعلانات الرقمية والتخطيط الإعلامي وقيادة الاستثمارات الإعلانية'),
      localContent:
        'في الدار البيضاء يتقرر جزء كبير من الميزانيات الإعلانية في المغرب: مقرات المجموعات والعلامات الوطنية، وفروع مجموعات دولية، والبنوك وشركات التأمين حول القطب المالي للدار البيضاء، وسلاسل التوزيع والمنعشون العقاريون. وهي أيضا السوق التي يتنافس فيها المعلنون أكثر على نفس الجماهير، وهو ما ينعكس في مزايدات أعلى على طلبات البحث والفئات المستهدفة في المدينة. في هذا السياق، لم يعد السؤال «هل نعلن؟» فقط، بل «أين نضع كل درهم، وعلى أي منصة، ومتى، ولأي فئة؟». فالمواسم القوية في المدينة، من التخفيضات إلى الدخول المدرسي ورمضان والأحداث الكبرى، تغير الاهتمام والتكاليف بسرعة. ويستطيع مختص شراء الإعلانات القريب من فرق التسويق التفاعل بسرعة وحضور الاجتماعات التي تتقرر فيها عمليات الإطلاق وشرح قرارات التوزيع وجها لوجه، ببيانات تفهمها الإدارة العامة.',
      localSectors: [
        { title: 'البنوك والتأمين والمالية', text: 'حملات تحترم قواعد القطاع واستهداف حسب الفئات وتتبع طلبات الاتصال أو الاكتتاب.' },
        { title: 'التجارة والتوزيع الكبير', text: 'شراء الإعلانات حسب المواسم التجارية وحملات محددة جغرافيا حول المتاجر وكتالوجات المنتجات.' },
        { title: 'العقار', text: 'خطط إعلامية لإطلاق المشاريع وتوزيع بين البحث ووسائل التواصل والفيديو مع إعادة الاستهداف.' },
        { title: 'السيارات', text: 'حملات إطلاق الطرازات وطلبات تجربة القيادة بتنسيق بين العلامة والوكلاء.' },
        { title: 'خدمات الشركات', text: 'إعلانات LinkedIn وGoogle موجهة لأصحاب القرار مع موازنة بين الشهرة والطلبات.' },
      ],
      localProblems: [
        { title: 'ميزانية مشتتة', text: 'عدة مزودين ومنصات تدار بشكل منفصل: لا أحد يملك رؤية موحدة لما تحققه كل قناة.' },
        { title: 'مزايدات مرتفعة', text: 'على جماهير الدار البيضاء الأكثر تنافسا، تستهلك الإعدادات الافتراضية الميزانية دون أولويات واضحة.' },
        { title: 'تقارير لا تفهمها الإدارة', text: 'ملفات مصدرة من المنصات مليئة بمؤشرات تقنية، دون توصيات أو قرارات مقترحة.' },
      ],
      localSolutions: [
        { title: 'خطة إعلامية وتوزيع الميزانية', text: 'توزيع حسب المنصة والهدف والفترة، يراجع حسب النتائج الملاحظة.' },
        { title: 'شراء وتحسين يومي', text: 'ضبط الحملات والمزايدات والجماهير والاستثناءات وتدوير المواد الإبداعية على حساباتك الخاصة.' },
        { title: 'لجان قيادة حضورية', text: 'مراجعات شهرية في مقرك بالدار البيضاء أو في التكنوبارك، مع قرارات والخطوات المقبلة.' },
        { title: 'تقارير موحدة', text: 'لوحة قيادة واحدة لكل القنوات، مرتبطة بأهدافك التجارية.' },
      ],
      faqs: [
        ...casaFaqs(
          'ar',
          'شراء الإعلانات الرقمية',
          'شراء الإعلانات الرقمية',
          'يدير مختص شراء الإعلانات في فريقها الداخلي حملات Google وMeta وTikTok وLinkedIn وYouTube على حساباتك الخاصة، مع إمكانية عقد لجان التتبع في مقرك بالدار البيضاء أو في التكنوبارك.',
        ),
        {
          question: 'ما الفرق بين شراء الإعلانات ووكالة الإعلان؟',
          answer:
            'وكالة الإعلان تصمم أيضا الرسائل والمواد الإبداعية. أما شراء الإعلانات فيركز على شراء المساحات: أين ومتى وكم نستثمر، ثم تحسين البث. يمكن لـ Hooked Agency القيام بالأمرين، أو بشراء الإعلانات فقط إذا كانت موادك الإبداعية تنتج في مكان آخر.',
        },
        {
          question: 'هل تشترون أيضا اللوحات الإشهارية أو الإذاعة أو التلفزيون؟',
          answer:
            'نطاق عملنا هو شراء الإعلانات الرقمية: محركات البحث ووسائل التواصل الاجتماعي والفيديو عبر الإنترنت وشبكات العرض المتاحة عبر المنصات الإعلانية. أما الإعلام التقليدي فننسق الجدولة والرسائل مع مزوديك الآخرين.',
        },
        {
          question: 'هل تمر الميزانية الإعلانية عبر الوكالة؟',
          answer:
            'لا. تدفع الميزانية مباشرة للمنصات من حساباتك الإعلانية التي تبقى ملكا لك. ترى بالضبط ما ينفق وأين ومتى.',
        },
        {
          question: 'هل يمكنكم تولي حملات جارية؟',
          answer:
            'نعم. نبدأ بتدقيق الحسابات الحالية (البنية وتتبع التحويلات والجماهير والتاريخ)، ثم نقترح خطة تسلم تدريجية حتى لا نفسد ما ينجح.',
        },
        {
          question: 'كيف تحدد أتعاب شراء الإعلانات؟',
          answer:
            'تتوقف على عدد المنصات وحجم الحملات ووتيرة التحسين والتقارير المطلوبة. تقدم Hooked Agency عرض سعر بعد تشخيص حساباتك وأهدافك.',
        },
      ],
      seo: {
        title: 'وكالة شراء الإعلانات الرقمية في الدار البيضاء | Hooked',
        description:
          'وكالة شراء الإعلانات الرقمية في الدار البيضاء: خطة إعلامية وتوزيع الميزانية وشراء وتحسين حملات Google وMeta وTikTok وLinkedIn، مع لجان قيادة حضورية.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* Performance marketing × Casablanca                                  */
  /* ------------------------------------------------------------------ */
  'agence-performance-marketing': {
    fr: {
      slug: 'agence-performance-marketing-casablanca',
      h1: 'Agence de performance marketing à Casablanca',
      intro:
        'Une acquisition pilotée sur la rentabilité pour les entreprises de Casablanca : coût par client, ROAS, conversion des pages et ventes réellement encaissées, en ligne comme en magasin.',
      directAnswer:
        'Hooked Agency, installée au Technopark de Casablanca, accompagne les entreprises casablancaises en performance marketing : suivi des conversions fiable, campagnes optimisées sur le coût d’acquisition et le retour sur dépense publicitaire, tests de landing pages et amélioration du taux de conversion. Pour les e-commerçants, enseignes et sociétés de services de la ville, nous relions les campagnes aux ventes, aux appels, aux messages WhatsApp et aux visites en point de vente, et nous revoyons les chiffres avec vous sur place.',
      aboutHooked: about.fr('performance marketing, suivi des conversions, optimisation des campagnes et des pages'),
      localContent:
        'Casablanca réunit la plus forte densité d’acheteurs, d’enseignes et de sites e-commerce du Maroc, et donc la concurrence publicitaire la plus intense. Sur ce marché, beaucoup d’entreprises dépensent davantage pour obtenir les mêmes clics que leurs concurrents ; la différence se fait sur ce qui se passe après le clic : vitesse de la page sur mobile, clarté de l’offre, paiement à la livraison ou en ligne, rapidité de réponse sur WhatsApp, et capacité à savoir quelle campagne a réellement produit une vente. Les parcours casablancais mélangent souvent le digital et le physique : un client découvre une marque sur Instagram, compare sur Google, envoie un message WhatsApp puis achète en magasin à Maârif, au Morocco Mall ou dans un centre commercial de périphérie. Mesurer la performance à Casablanca, c’est reconstituer ce parcours : appels suivis, conversions hors ligne importées, codes promotionnels par canal. Être basés en ville permet de travailler directement avec vos équipes de vente et de service client, celles qui voient la fin du parcours.',
      localSectors: [
        { title: 'E-commerce', text: 'Optimisation sur la marge et le ROAS, suivi des commandes confirmées et livrées, campagnes catalogue et remarketing.' },
        { title: 'Retail et enseignes', text: 'Mesure des visites et ventes en magasin, campagnes locales par point de vente et promotions suivies par canal.' },
        { title: 'Services aux particuliers', text: 'Coût par rendez-vous ou par client pour les cliniques, écoles, centres de formation et services à domicile.' },
        { title: 'Immobilier', text: 'Optimisation sur les visites réalisées et les réservations plutôt que sur le volume de formulaires.' },
        { title: 'Services B2B', text: 'Suivi jusqu’à l’opportunité commerciale, import des statuts CRM et arbitrage entre canaux selon la valeur des contrats.' },
      ],
      localProblems: [
        { title: 'Des conversions mal mesurées', text: 'Pixels incomplets, appels et WhatsApp non suivis : les plateformes optimisent sur des signaux faux ou partiels.' },
        { title: 'Des pages qui perdent les visiteurs', text: 'Pages lentes sur mobile, formulaires longs ou offre peu claire : le budget achète des visites qui ne convertissent pas.' },
        { title: 'Aucune lecture de la rentabilité', text: 'Le coût par clic est connu, mais pas le coût par client ni la marge dégagée par campagne.' },
      ],
      localSolutions: [
        { title: 'Plan de mesure et suivi des conversions', text: 'Google Analytics 4, Tag Manager, API de conversion, suivi des appels et des clics WhatsApp, conversions hors ligne.' },
        { title: 'Optimisation sur la valeur', text: 'Campagnes Google et Meta pilotées sur le coût d’acquisition et le ROAS, avec des objectifs fixés selon vos marges.' },
        { title: 'Tests de pages et CRO', text: 'Analyse des parcours, hypothèses priorisées et tests A/B sur les landing pages et les fiches produits.' },
        { title: 'Revues de performance sur place', text: 'Points réguliers avec vos équipes marketing, ventes et service client, dans vos locaux casablancais ou au Technopark.' },
      ],
      faqs: [
        ...casaFaqs(
          'fr',
          'Le performance marketing',
          'de performance marketing',
          'son media buyer, sa développeuse web et son designer travaillent ensemble sur les campagnes, le suivi des conversions et les pages, et les revues de résultats peuvent se tenir dans vos locaux casablancais ou au Technopark.',
        ),
        {
          question: 'Quelle différence entre performance marketing et media buying ?',
          answer:
            'Le media buying porte sur l’achat et l’allocation de l’espace publicitaire. Le performance marketing englobe tout ce qui transforme une dépense en client rentable : mesure fiable, campagnes, pages, conversion et lecture de la marge. Les deux se complètent souvent.',
        },
        {
          question: 'Peut-on mesurer les ventes réalisées en magasin à Casablanca ?',
          answer:
            'En partie. Selon vos outils, nous pouvons importer des ventes ou des rendez-vous dans Google et Meta, utiliser des codes promotionnels par canal, suivre les appels et les itinéraires demandés. Nous expliquons clairement ce qui est mesuré directement et ce qui est estimé.',
        },
        {
          question: 'Garantissez-vous un ROAS ou un coût par client ?',
          answer:
            'Non. Aucune agence sérieuse ne peut garantir un résultat qui dépend aussi de votre offre, de vos prix, de votre stock et de votre service client. Nous fixons des objectifs réalistes après diagnostic et rendons compte de chaque écart.',
        },
        {
          question: 'Les données de vos clients sont-elles traitées conformément à la loi ?',
          answer:
            'Oui. L’import de conversions hors ligne et les audiences de clients utilisent des données personnelles : nous appliquons la loi 09-08 (information, consentement, sécurité, déclarations auprès de la CNDP si nécessaire) et ne transmettons aux plateformes que des données hachées.',
        },
        {
          question: 'Comment est fixé le budget d’un accompagnement en performance ?',
          answer:
            'Il dépend du nombre de canaux, de l’état du suivi des conversions, du volume de pages à tester et de la fréquence des revues. Hooked Agency propose un devis après un audit de vos comptes, de votre mesure et de vos pages.',
        },
      ],
      seo: {
        title: 'Agence performance marketing Casablanca | Hooked Agency',
        description:
          'Agence de performance marketing à Casablanca : suivi des conversions, ROAS, coût par client, CRO et lien avec les ventes en ligne et en magasin. Technopark.',
      },
    },
    en: {
      slug: 'performance-marketing-agency-casablanca',
      h1: 'Performance marketing agency in Casablanca',
      intro:
        'Acquisition managed on profitability for Casablanca businesses: cost per customer, ROAS, page conversion and sales actually collected, online and in store.',
      directAnswer:
        'Hooked Agency, based at Casablanca Technopark, supports Casablanca companies with performance marketing: reliable conversion tracking, campaigns optimised on acquisition cost and return on ad spend, landing page tests and conversion rate optimisation. For the city’s e-commerce players, retailers and service companies, we connect campaigns to sales, calls, WhatsApp messages and store visits, and review the numbers with you in person.',
      aboutHooked: about.en('performance marketing, conversion tracking, campaign and page optimisation'),
      localContent:
        'Casablanca has Morocco’s highest concentration of buyers, retailers and e-commerce sites, and therefore its most intense advertising competition. In this market, many companies pay more to get the same clicks as their competitors; the difference is made after the click: mobile page speed, a clear offer, cash on delivery or online payment, fast WhatsApp replies, and the ability to know which campaign actually produced a sale. Casablanca customer journeys often mix digital and physical: a customer discovers a brand on Instagram, compares on Google, sends a WhatsApp message, then buys in a store in Maarif, at the Morocco Mall or in a suburban shopping centre. Measuring performance in Casablanca means rebuilding that journey: tracked calls, imported offline conversions, promo codes per channel. Being based in the city lets us work directly with your sales and customer service teams, the people who see the end of the journey.',
      localSectors: [
        { title: 'E-commerce', text: 'Optimisation on margin and ROAS, tracking of confirmed and delivered orders, catalogue and remarketing campaigns.' },
        { title: 'Retail and chains', text: 'Store visit and sales measurement, local campaigns per store and promotions tracked by channel.' },
        { title: 'Consumer services', text: 'Cost per appointment or customer for clinics, schools, training centres and home services.' },
        { title: 'Real estate', text: 'Optimisation on completed viewings and reservations rather than form volume.' },
        { title: 'B2B services', text: 'Tracking up to the sales opportunity, CRM status imports and channel trade-offs based on contract value.' },
      ],
      localProblems: [
        { title: 'Poorly measured conversions', text: 'Incomplete pixels, untracked calls and WhatsApp: platforms optimise on false or partial signals.' },
        { title: 'Pages that lose visitors', text: 'Slow mobile pages, long forms or unclear offers: budget buys visits that do not convert.' },
        { title: 'No view of profitability', text: 'Cost per click is known, but not cost per customer or the margin generated by each campaign.' },
      ],
      localSolutions: [
        { title: 'Measurement plan and conversion tracking', text: 'Google Analytics 4, Tag Manager, Conversions API, call and WhatsApp click tracking, offline conversions.' },
        { title: 'Value-based optimisation', text: 'Google and Meta campaigns managed on acquisition cost and ROAS, with targets set from your margins.' },
        { title: 'Page testing and CRO', text: 'Journey analysis, prioritised hypotheses and A/B tests on landing pages and product pages.' },
        { title: 'On-site performance reviews', text: 'Regular meetings with your marketing, sales and customer service teams, at your Casablanca office or at the Technopark.' },
      ],
      faqs: [
        ...casaFaqs(
          'en',
          'Performance marketing',
          'performance marketing',
          'its media buyer, web developer and designer work together on campaigns, conversion tracking and pages, and results reviews can take place at your Casablanca office or at the Technopark.',
        ),
        {
          question: 'What is the difference between performance marketing and media buying?',
          answer:
            'Media buying covers buying and allocating ad space. Performance marketing covers everything that turns spend into a profitable customer: reliable measurement, campaigns, pages, conversion and margin analysis. The two often go together.',
        },
        {
          question: 'Can in-store sales in Casablanca be measured?',
          answer:
            'Partly. Depending on your tools, we can import sales or appointments into Google and Meta, use promo codes per channel, and track calls and direction requests. We explain clearly what is measured directly and what is estimated.',
        },
        {
          question: 'Do you guarantee a ROAS or cost per customer?',
          answer:
            'No. No serious agency can guarantee a result that also depends on your offer, prices, stock and customer service. We set realistic goals after a diagnosis and report on every gap.',
        },
        {
          question: 'Is customer data handled lawfully?',
          answer:
            'Yes. Offline conversion imports and customer audiences use personal data: we apply Moroccan law 09-08 (information, consent, security, CNDP declarations where required) and only send hashed data to platforms.',
        },
        {
          question: 'How is the budget for performance support set?',
          answer:
            'It depends on the number of channels, the state of conversion tracking, the number of pages to test and review frequency. Hooked Agency provides a quote after auditing your accounts, measurement and pages.',
        },
      ],
      seo: {
        title: 'Performance marketing agency in Casablanca | Hooked',
        description:
          'Performance marketing agency in Casablanca: conversion tracking, ROAS, cost per customer, CRO and links to online and in-store sales. Team at the Technopark.',
      },
    },
    ar: {
      slug: 'وكالة-التسويق-بالأداء-الدار-البيضاء',
      h1: 'وكالة التسويق بالأداء في الدار البيضاء',
      intro:
        'استقطاب يدار على أساس المردودية لشركات الدار البيضاء: تكلفة العميل والعائد على الإنفاق الإعلاني وتحويل الصفحات والمبيعات المحصلة فعلا، عبر الإنترنت وفي المتاجر.',
      directAnswer:
        'ترافق Hooked Agency، التي يوجد مقرها في تكنوبارك الدار البيضاء، شركات المدينة في التسويق بالأداء: تتبع موثوق للتحويلات، وحملات محسنة على تكلفة الاستقطاب والعائد على الإنفاق الإعلاني، واختبار صفحات الهبوط وتحسين معدل التحويل. وبالنسبة للتجار الإلكترونيين والعلامات التجارية وشركات الخدمات في المدينة، نربط الحملات بالمبيعات والمكالمات ورسائل واتساب وزيارات نقاط البيع، ونراجع الأرقام معك في عين المكان.',
      aboutHooked: about.ar('التسويق بالأداء وتتبع التحويلات وتحسين الحملات والصفحات'),
      localContent:
        'تضم الدار البيضاء أعلى كثافة من المشترين والعلامات التجارية والمتاجر الإلكترونية في المغرب، وبالتالي أشد منافسة إعلانية. في هذه السوق، تدفع شركات كثيرة أكثر للحصول على نفس النقرات التي يحصل عليها منافسوها، والفرق يصنع بعد النقرة: سرعة الصفحة على الهاتف ووضوح العرض والدفع عند الاستلام أو عبر الإنترنت وسرعة الرد على واتساب، والقدرة على معرفة الحملة التي حققت البيع فعلا. وتمزج رحلات الزبناء في الدار البيضاء غالبا بين الرقمي والواقعي: يكتشف الزبون علامة على Instagram، ويقارن على Google، ويرسل رسالة واتساب، ثم يشتري من متجر في المعاريف أو في موروكو مول أو في مركز تجاري بالضواحي. قياس الأداء في الدار البيضاء يعني إعادة بناء هذه الرحلة: مكالمات متتبعة وتحويلات غير متصلة مستوردة ورموز ترويجية لكل قناة. ويتيح لنا وجودنا في المدينة العمل مباشرة مع فرق المبيعات وخدمة العملاء لديك، وهي التي ترى نهاية الرحلة.',
      localSectors: [
        { title: 'التجارة الإلكترونية', text: 'تحسين على الهامش والعائد على الإنفاق الإعلاني وتتبع الطلبيات المؤكدة والمسلمة وحملات الكتالوج وإعادة الاستهداف.' },
        { title: 'التجارة والعلامات', text: 'قياس زيارات المتاجر ومبيعاتها وحملات محلية لكل نقطة بيع وعروض ترويجية متتبعة حسب القناة.' },
        { title: 'خدمات الأفراد', text: 'تكلفة الموعد أو العميل للمصحات والمدارس ومراكز التكوين والخدمات المنزلية.' },
        { title: 'العقار', text: 'تحسين على الزيارات المنجزة والحجوزات بدل عدد النماذج المرسلة.' },
        { title: 'خدمات الشركات', text: 'تتبع حتى الفرصة التجارية واستيراد حالات نظام إدارة العملاء والموازنة بين القنوات حسب قيمة العقود.' },
      ],
      localProblems: [
        { title: 'تحويلات غير مقاسة جيدا', text: 'بكسلات ناقصة ومكالمات ورسائل واتساب غير متتبعة: تحسن المنصات على إشارات خاطئة أو جزئية.' },
        { title: 'صفحات تفقد الزوار', text: 'صفحات بطيئة على الهاتف ونماذج طويلة وعروض غير واضحة: الميزانية تشتري زيارات لا تتحول.' },
        { title: 'غياب قراءة المردودية', text: 'تكلفة النقرة معروفة، لكن تكلفة العميل والهامش المحقق لكل حملة غير معروفين.' },
      ],
      localSolutions: [
        { title: 'خطة قياس وتتبع التحويلات', text: 'Google Analytics 4 وTag Manager وواجهة التحويلات وتتبع المكالمات ونقرات واتساب والتحويلات غير المتصلة.' },
        { title: 'تحسين على أساس القيمة', text: 'حملات Google وMeta تدار على تكلفة الاستقطاب والعائد على الإنفاق، بأهداف تحدد حسب هوامشك.' },
        { title: 'اختبار الصفحات وتحسين التحويل', text: 'تحليل المسارات وفرضيات مرتبة حسب الأولوية واختبارات A/B على صفحات الهبوط وصفحات المنتجات.' },
        { title: 'مراجعات أداء في عين المكان', text: 'لقاءات منتظمة مع فرق التسويق والمبيعات وخدمة العملاء، في مقرك بالدار البيضاء أو في التكنوبارك.' },
      ],
      faqs: [
        ...casaFaqs(
          'ar',
          'التسويق بالأداء',
          'التسويق بالأداء',
          'يعمل مختص شراء الإعلانات ومطورة الويب والمصمم في فريقها الداخلي معا على الحملات وتتبع التحويلات والصفحات، ويمكن عقد مراجعات النتائج في مقرك بالدار البيضاء أو في التكنوبارك.',
        ),
        {
          question: 'ما الفرق بين التسويق بالأداء وشراء الإعلانات؟',
          answer:
            'يخص شراء الإعلانات شراء المساحات الإعلانية وتوزيعها. أما التسويق بالأداء فيشمل كل ما يحول الإنفاق إلى عميل مربح: قياس موثوق وحملات وصفحات وتحويل وقراءة للهامش. وغالبا ما يكمل أحدهما الآخر.',
        },
        {
          question: 'هل يمكن قياس المبيعات المحققة في المتاجر بالدار البيضاء؟',
          answer:
            'جزئيا. حسب أدواتك، يمكننا استيراد المبيعات أو المواعيد إلى Google وMeta، واستعمال رموز ترويجية لكل قناة، وتتبع المكالمات وطلبات الاتجاهات. ونوضح بجلاء ما يقاس مباشرة وما يقدر تقديرا.',
        },
        {
          question: 'هل تضمنون عائدا على الإنفاق أو تكلفة معينة للعميل؟',
          answer:
            'لا. لا يمكن لأي وكالة جادة أن تضمن نتيجة تتوقف أيضا على عرضك وأسعارك ومخزونك وخدمة عملائك. نحدد أهدافا واقعية بعد التشخيص ونقدم تفسيرا لكل فارق.',
        },
        {
          question: 'هل تعالج معطيات عملائكم وفق القانون؟',
          answer:
            'نعم. يستعمل استيراد التحويلات غير المتصلة وجماهير العملاء معطيات شخصية: نطبق القانون 09-08 (الإخبار والموافقة والأمان والتصريح لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي عند الحاجة) ولا نرسل للمنصات إلا معطيات مشفرة.',
        },
        {
          question: 'كيف تحدد ميزانية المرافقة في التسويق بالأداء؟',
          answer:
            'تتوقف على عدد القنوات وحالة تتبع التحويلات وعدد الصفحات المراد اختبارها ووتيرة المراجعات. تقدم Hooked Agency عرض سعر بعد تدقيق حساباتك وقياسك وصفحاتك.',
        },
      ],
      seo: {
        title: 'وكالة التسويق بالأداء في الدار البيضاء | Hooked Agency',
        description:
          'وكالة التسويق بالأداء في الدار البيضاء: تتبع التحويلات والعائد على الإنفاق الإعلاني وتكلفة العميل وتحسين التحويل وربط الحملات بالمبيعات. فريق في التكنوبارك.',
      },
    },
  },
}
