import type { Category } from './types'

/** Acquisition payante : publicité digitale, Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, leads, performance, media buying, SEA. */
export const ADS: Category = {
  key: 'ads',
  themes: {
    b2b: {
      fr: {
        sector: 'En B2B, le cycle de vente est long et le volume de recherche limité : chaque clic coûte cher et seul compte le contact qualifié qui devient un rendez-vous commercial.',
        problem: { title: 'Des formulaires remplis par les mauvais profils', text: 'Les campagnes génèrent des demandes d’étudiants, de concurrents ou de particuliers : le commercial perd son temps et le coût réel par opportunité explose.' },
        solution: { title: 'Un ciblage et une qualification B2B', text: 'Mots-clés à intention professionnelle, audiences par fonction et par secteur, formulaires qualifiants et suivi des demandes jusqu’au rendez-vous.' },
      },
      en: {
        sector: 'In B2B, the sales cycle is long and search volume limited: every click is expensive and only the qualified contact that becomes a sales meeting counts.',
        problem: { title: 'Forms filled in by the wrong profiles', text: 'Campaigns bring enquiries from students, competitors or consumers: sales teams waste time and the real cost per opportunity soars.' },
        solution: { title: 'B2B targeting and qualification', text: 'Professional-intent keywords, audiences by job function and industry, qualifying forms and tracking from enquiry to meeting.' },
      },
      ar: {
        sector: 'في مجال الخدمات بين الشركات، تكون دورة البيع طويلة وحجم البحث محدودا: كل نقرة مكلفة، ولا يهم إلا الاتصال المؤهل الذي يتحول إلى موعد تجاري.',
        problem: { title: 'استمارات يملؤها أشخاص غير مستهدفين', text: 'تجلب الحملات طلبات من طلبة أو منافسين أو أفراد: يضيع وقت فريق البيع وترتفع التكلفة الحقيقية لكل فرصة.' },
        solution: { title: 'استهداف وتأهيل موجهان للشركات', text: 'كلمات مفتاحية بنية مهنية، وجماهير حسب الوظيفة والقطاع، واستمارات مؤهِّلة، وتتبع الطلب حتى الموعد.' },
      },
    },
    retail: {
      fr: {
        sector: 'Pour le commerce et l’e-commerce, la publicité doit suivre le stock, les marges et le calendrier : soldes, fêtes, rentrée, Ramadan, lancements de produits.',
        problem: { title: 'Des ventes impossibles à attribuer', text: 'Le budget est dépensé sur plusieurs plateformes sans savoir lesquelles vendent vraiment, surtout quand une partie des commandes se fait par téléphone ou WhatsApp.' },
        solution: { title: 'Des campagnes pilotées par la marge', text: 'Catalogues produits, audiences de relance, suivi des commandes y compris WhatsApp, et arbitrage du budget selon les produits qui rapportent réellement.' },
      },
      en: {
        sector: 'For retail and e-commerce, advertising has to follow stock, margins and the calendar: sales, holidays, back-to-school, Ramadan, product launches.',
        problem: { title: 'Sales that cannot be attributed', text: 'Budget is spent across several platforms without knowing which ones really sell, especially when part of the orders come by phone or WhatsApp.' },
        solution: { title: 'Margin-driven campaigns', text: 'Product catalogues, retargeting audiences, order tracking including WhatsApp, and budget allocation based on the products that actually make money.' },
      },
      ar: {
        sector: 'بالنسبة للتجارة والتجارة الإلكترونية، يجب أن يتبع الإعلان المخزون والهوامش والروزنامة: التخفيضات والأعياد والدخول المدرسي ورمضان وإطلاق المنتجات.',
        problem: { title: 'مبيعات يصعب نسبها إلى مصدرها', text: 'تصرف الميزانية على عدة منصات دون معرفة أيها يبيع فعلا، خاصة عندما يتم جزء من الطلبات عبر الهاتف أو واتساب.' },
        solution: { title: 'حملات موجهة بالهامش', text: 'كتالوجات منتجات وجماهير لإعادة الاستهداف وتتبع الطلبات بما فيها واتساب، وتوزيع الميزانية حسب المنتجات المربحة فعلا.' },
      },
    },
    realestate: {
      fr: {
        sector: 'En immobilier, un contact a une forte valeur mais la décision prend des semaines : la publicité doit filtrer les budgets et accompagner l’acheteur jusqu’à la visite.',
        problem: { title: 'Beaucoup de contacts, peu de visites', text: 'Les campagnes larges remplissent le CRM de numéros injoignables ou hors budget, et l’équipe commerciale se décourage.' },
        solution: { title: 'Des campagnes par programme et par budget', text: 'Une campagne par programme, des formulaires qui précisent budget et délai, un rappel rapide et des relances pour les prospects encore indécis.' },
      },
      en: {
        sector: 'In real estate, a lead is worth a lot but the decision takes weeks: advertising must filter budgets and guide the buyer all the way to a visit.',
        problem: { title: 'Plenty of leads, few visits', text: 'Broad campaigns fill the CRM with unreachable or out-of-budget numbers, and the sales team loses motivation.' },
        solution: { title: 'Campaigns by programme and budget', text: 'One campaign per programme, forms that capture budget and timing, fast call-backs and retargeting for prospects who are still undecided.' },
      },
      ar: {
        sector: 'في العقار، للاتصال قيمة كبيرة لكن القرار يستغرق أسابيع: يجب أن يصفي الإعلان الميزانيات وأن يرافق المشتري حتى الزيارة.',
        problem: { title: 'اتصالات كثيرة وزيارات قليلة', text: 'تملأ الحملات الواسعة نظام إدارة العملاء بأرقام لا يمكن الوصول إليها أو خارج الميزانية، فيفقد فريق البيع حماسه.' },
        solution: { title: 'حملات حسب المشروع والميزانية', text: 'حملة لكل مشروع، واستمارات تحدد الميزانية والأجل، واتصال سريع، وإعادة استهداف للمترددين.' },
      },
    },
    education: {
      fr: {
        sector: 'Écoles et centres de formation recrutent sur quelques mois par an : la publicité doit démarrer tôt et parler séparément aux parents et aux étudiants.',
        problem: { title: 'Un budget concentré au dernier moment', text: 'Les campagnes démarrent tard, quand le coût par inscription est le plus élevé et que les familles ont déjà visité les concurrents.' },
        solution: { title: 'Une campagne d’inscriptions en trois temps', text: 'Notoriété avant l’ouverture des inscriptions, demandes d’information et portes ouvertes ensuite, relance des dossiers incomplets enfin.' },
      },
      en: {
        sector: 'Schools and training centres recruit over a few months each year: advertising must start early and speak separately to parents and to students.',
        problem: { title: 'Budget concentrated at the last minute', text: 'Campaigns start late, when the cost per enrolment is highest and families have already visited competitors.' },
        solution: { title: 'A three-stage enrolment campaign', text: 'Awareness before enrolment opens, information requests and open days next, then follow-up of incomplete applications.' },
      },
      ar: {
        sector: 'تستقطب المدارس ومراكز التكوين طلبتها خلال أشهر قليلة في السنة: يجب أن يبدأ الإعلان مبكرا وأن يخاطب الآباء والطلبة كلا على حدة.',
        problem: { title: 'ميزانية مركزة في آخر لحظة', text: 'تنطلق الحملات متأخرة، حين تكون تكلفة التسجيل في أعلى مستوياتها وتكون الأسر قد زارت المنافسين.' },
        solution: { title: 'حملة تسجيلات على ثلاث مراحل', text: 'التعريف قبل فتح التسجيلات، ثم طلبات المعلومات والأيام المفتوحة، ثم تذكير أصحاب الملفات غير المكتملة.' },
      },
    },
    health: {
      fr: {
        sector: 'Pour les cliniques et cabinets, la publicité santé est encadrée par les règles des plateformes et par la déontologie : informer, faciliter la prise de rendez-vous, ne rien promettre.',
        problem: { title: 'Des annonces refusées ou risquées', text: 'Promesses de résultats, avant-après ou ciblage sensible : les annonces sont rejetées par les plateformes ou exposent l’établissement.' },
        solution: { title: 'Des annonces santé conformes', text: 'Annonces factuelles sur les spécialités et l’accès, ciblage géographique et linguistique, suivi des appels et des rendez-vous sans donnée médicale.' },
      },
      en: {
        sector: 'For clinics and practices, healthcare advertising is governed by platform policies and professional ethics: inform, make booking easy, promise nothing.',
        problem: { title: 'Ads rejected or risky', text: 'Promised results, before-and-after images or sensitive targeting: ads get rejected by the platforms or expose the facility.' },
        solution: { title: 'Compliant healthcare ads', text: 'Factual ads on specialties and access, geographic and language targeting, call and appointment tracking without any medical data.' },
      },
      ar: {
        sector: 'بالنسبة للمصحات والعيادات، يخضع الإعلان الصحي لقواعد المنصات ولأخلاقيات المهنة: الإخبار وتسهيل أخذ المواعيد دون أي وعد.',
        problem: { title: 'إعلانات مرفوضة أو محفوفة بالمخاطر', text: 'وعود بنتائج أو صور قبل وبعد أو استهداف حساس: ترفض المنصات الإعلانات أو تعرض المؤسسة للمساءلة.' },
        solution: { title: 'إعلانات صحية مطابقة للقواعد', text: 'إعلانات دقيقة حول التخصصات والوصول، واستهداف جغرافي ولغوي، وتتبع المكالمات والمواعيد دون أي بيانات طبية.' },
      },
    },
    tourism: {
      fr: {
        sector: 'Pour l’hôtellerie et les activités touristiques, la publicité vise des voyageurs à l’étranger et au Maroc, dans plusieurs langues, à des moments de réservation différents selon les marchés.',
        problem: { title: 'Des commissions qui pèsent sur la marge', text: 'Les plateformes de réservation apportent du volume mais prélèvent une commission sur chaque nuit : la réservation directe reste faible.' },
        solution: { title: 'Des campagnes de réservation directe', text: 'Annonces sur le nom de l’établissement et sur la destination, par marché et par langue, avec suivi des réservations sur votre propre moteur.' },
      },
      en: {
        sector: 'For hotels and tourist activities, advertising targets travellers abroad and in Morocco, in several languages, with booking windows that differ from one market to another.',
        problem: { title: 'Commissions eating into margins', text: 'Booking platforms bring volume but take a commission on every night: direct bookings remain low.' },
        solution: { title: 'Direct-booking campaigns', text: 'Ads on the property name and on the destination, by market and language, with booking tracking on your own engine.' },
      },
      ar: {
        sector: 'بالنسبة للفندقة والأنشطة السياحية، يستهدف الإعلان مسافرين من الخارج ومن المغرب، بعدة لغات، وفي فترات حجز تختلف حسب الأسواق.',
        problem: { title: 'عمولات تثقل الهامش', text: 'تجلب منصات الحجز حجما من الطلبات لكنها تقتطع عمولة على كل ليلة: تبقى الحجوزات المباشرة ضعيفة.' },
        solution: { title: 'حملات للحجز المباشر', text: 'إعلانات على اسم المؤسسة وعلى الوجهة، حسب السوق واللغة، مع تتبع الحجوزات على محرك الحجز الخاص بكم.' },
      },
    },
    industry: {
      fr: {
        sector: 'Pour l’industrie et la logistique, la cible est étroite : acheteurs, directeurs d’usine, responsables supply chain, au Maroc et à l’étranger. La publicité doit viser juste plutôt que large.',
        problem: { title: 'Une cible trop étroite pour les campagnes classiques', text: 'Les campagnes grand public dépensent sur des audiences sans pouvoir d’achat ; les vrais décideurs ne voient jamais les annonces.' },
        solution: { title: 'Des campagnes de comptes ciblés', text: 'Listes d’entreprises cibles, ciblage par fonction et par secteur, annonces en français, anglais ou espagnol et suivi des demandes de devis.' },
      },
      en: {
        sector: 'For manufacturing and logistics, the audience is narrow: buyers, plant managers and supply chain leads, in Morocco and abroad. Advertising must aim precisely rather than broadly.',
        problem: { title: 'An audience too narrow for standard campaigns', text: 'Consumer-style campaigns spend on audiences with no buying power; the real decision-makers never see the ads.' },
        solution: { title: 'Account-based campaigns', text: 'Target company lists, targeting by job function and industry, ads in French, English or Spanish, and quote-request tracking.' },
      },
      ar: {
        sector: 'بالنسبة للصناعة واللوجستيك، الجمهور ضيق: مشترون ومديرو مصانع ومسؤولو سلاسل الإمداد، في المغرب والخارج. يجب أن يصيب الإعلان الهدف بدقة بدل الانتشار الواسع.',
        problem: { title: 'جمهور أضيق من الحملات التقليدية', text: 'تصرف الحملات الموجهة للعموم على جماهير بلا قدرة شرائية، ولا يرى أصحاب القرار الحقيقيون الإعلانات أبدا.' },
        solution: { title: 'حملات موجهة لحسابات محددة', text: 'قوائم شركات مستهدفة، واستهداف حسب الوظيفة والقطاع، وإعلانات بالفرنسية أو الإنجليزية أو الإسبانية، وتتبع طلبات عروض الأسعار.' },
      },
    },
    agrifood: {
      fr: {
        sector: 'Pour l’agroalimentaire et les produits de la mer, la publicité sert deux objectifs différents : trouver des distributeurs et acheteurs professionnels, et faire connaître la marque auprès des consommateurs.',
        problem: { title: 'Deux cibles mélangées', text: 'Une même campagne essaie de toucher acheteurs et consommateurs : le message est flou et aucun des deux publics n’est convaincu.' },
        solution: { title: 'Des campagnes séparées par cible', text: 'Campagnes B2B pour les distributeurs et importateurs, campagnes grand public pour la marque, chacune avec ses messages, ses pages et ses indicateurs.' },
      },
      en: {
        sector: 'For agri-food and seafood, advertising serves two different goals: finding distributors and trade buyers, and building the brand with consumers.',
        problem: { title: 'Two audiences mixed together', text: 'One campaign tries to reach both buyers and consumers: the message is blurred and neither audience is convinced.' },
        solution: { title: 'Separate campaigns per audience', text: 'B2B campaigns for distributors and importers, consumer campaigns for the brand, each with its own messages, pages and KPIs.' },
      },
      ar: {
        sector: 'بالنسبة للصناعات الغذائية ومنتجات البحر، يخدم الإعلان هدفين مختلفين: إيجاد موزعين ومشترين مهنيين، والتعريف بالعلامة لدى المستهلكين.',
        problem: { title: 'جمهوران مختلطان', text: 'تحاول الحملة نفسها الوصول إلى المشترين والمستهلكين معا: تصبح الرسالة غامضة ولا يقتنع أي من الجمهورين.' },
        solution: { title: 'حملات منفصلة حسب الجمهور', text: 'حملات مهنية للموزعين والمستوردين، وحملات للعموم لفائدة العلامة، لكل منها رسائلها وصفحاتها ومؤشراتها.' },
      },
    },
  },
  market: {
    casablanca: {
      fr: 'À Casablanca, la concurrence publicitaire est parmi les plus denses du pays : de nombreux annonceurs enchérissent sur les mêmes requêtes et les mêmes audiences, ce qui fait monter le coût par clic. La différence se joue sur la précision du ciblage, la qualité des pages d’arrivée et la rapidité de rappel des prospects.',
      en: 'In Casablanca, advertising competition is among the densest in the country: many advertisers bid on the same queries and audiences, which drives up cost per click. The difference comes from precise targeting, strong landing pages and how fast leads are called back.',
      ar: 'في الدار البيضاء، المنافسة الإعلانية من بين الأكثر كثافة في البلاد: يزايد معلنون كثيرون على نفس عمليات البحث ونفس الجماهير، مما يرفع تكلفة النقرة. يصنع الفرق دقة الاستهداف وجودة صفحات الوصول وسرعة الاتصال بالعملاء المحتملين.',
    },
    rabat: {
      fr: 'À Rabat, une part importante des annonceurs vise des publics institutionnels, des étudiants ou des patients, avec des contraintes de forme et de conformité. Les campagnes doivent rester sobres, très ciblées géographiquement sur Rabat, Salé et Témara, et mesurées jusqu’au contact réel.',
      en: 'In Rabat, a significant share of advertisers target institutional audiences, students or patients, with constraints on tone and compliance. Campaigns must stay sober, tightly geo-targeted on Rabat, Salé and Témara, and measured through to the real contact.',
      ar: 'في الرباط، يستهدف جزء مهم من المعلنين جماهير مؤسساتية أو طلبة أو مرضى، مع قيود في الشكل والمطابقة. يجب أن تبقى الحملات رصينة ومستهدفة جغرافيا بدقة على الرباط وسلا وتمارة، وأن تقاس حتى الاتصال الفعلي.',
    },
    marrakech: {
      fr: 'À Marrakech, une grande partie des recherches et des réservations vient de l’étranger : la publicité doit être pensée par marché et par langue, avec des fenêtres de réservation qui varient selon la saison et la provenance des visiteurs.',
      en: 'In Marrakech, a large share of searches and bookings comes from abroad: advertising must be planned by market and language, with booking windows that vary by season and by visitors’ country of origin.',
      ar: 'في مراكش، يأتي جزء كبير من عمليات البحث والحجوزات من الخارج: يجب التفكير في الإعلان حسب السوق واللغة، مع فترات حجز تختلف حسب الموسم وبلد الزوار.',
    },
    tanger: {
      fr: 'À Tanger, les annonceurs visent à la fois le marché local, les donneurs d’ordre des zones industrielles et une clientèle européenne proche. Les campagnes gagnent à être segmentées par langue — français, espagnol, anglais, arabe — et par type d’acheteur.',
      en: 'In Tangier, advertisers target the local market, buyers from the industrial zones and nearby European customers at the same time. Campaigns benefit from segmentation by language — French, Spanish, English, Arabic — and by buyer type.',
      ar: 'في طنجة، يستهدف المعلنون في الوقت نفسه السوق المحلية وزبناء المناطق الصناعية وزبناء أوروبيين قريبين. تستفيد الحملات من التقسيم حسب اللغة — الفرنسية والإسبانية والإنجليزية والعربية — وحسب نوع المشتري.',
    },
    agadir: {
      fr: 'À Agadir, la demande publicitaire suit la saison touristique d’un côté et les cycles de production et d’export agricoles de l’autre. Un budget fixe toute l’année gaspille de l’argent en basse saison et en manque au moment où la demande est forte.',
      en: 'In Agadir, advertising demand follows the tourist season on one side and agricultural production and export cycles on the other. A flat budget all year wastes money in the low season and runs short when demand peaks.',
      ar: 'في أكادير، يتبع الطلب الإعلاني الموسم السياحي من جهة ودورات الإنتاج والتصدير الفلاحي من جهة أخرى. الميزانية الثابتة طوال السنة تهدر المال في الموسم المنخفض وتنقص حين يرتفع الطلب.',
    },
    dakhla: {
      fr: 'À Dakhla, la population locale est réduite et la plupart des clients viennent d’ailleurs : voyageurs étrangers, sportifs, professionnels de la pêche et des grands projets. La publicité doit donc cibler l’origine des clients plutôt que la ville elle-même.',
      en: 'In Dakhla, the local population is small and most customers come from elsewhere: foreign travellers, sports enthusiasts, fishing and major-project professionals. Advertising must therefore target where customers come from rather than the city itself.',
      ar: 'في الداخلة، عدد السكان المحليين محدود وأغلب الزبناء يأتون من خارجها: مسافرون أجانب ورياضيون ومهنيو الصيد والمشاريع الكبرى. لذلك يجب أن يستهدف الإعلان أماكن قدوم الزبناء بدل المدينة نفسها.',
    },
    mohammedia: {
      fr: 'À Mohammedia, la zone de chalandise se confond en partie avec celle de Casablanca : un ciblage trop large paie des clics casablancais qui ne se déplaceront pas, un ciblage trop étroit rate les clients de la région qui comparent les deux villes.',
      en: 'In Mohammedia, the catchment area partly overlaps with Casablanca’s: targeting that is too broad pays for Casablanca clicks that will never travel, targeting that is too narrow misses regional customers comparing both cities.',
      ar: 'في المحمدية، تتداخل منطقة الجذب جزئيا مع منطقة الدار البيضاء: الاستهداف الواسع جدا يدفع ثمن نقرات من الدار البيضاء لن تتنقل، والاستهداف الضيق جدا يفوت زبناء الجهة الذين يقارنون بين المدينتين.',
    },
    fes: {
      fr: 'À Fès, la concurrence publicitaire en ligne reste plus modérée que dans les grandes métropoles, mais les publics sont très différents : voyageurs étrangers, familles, étudiants, patients de la région et acheteurs d’artisanat à l’export.',
      en: 'In Fez, online advertising competition remains more moderate than in the largest metropolises, but audiences are very different: foreign travellers, families, students, patients from the region and export buyers of crafts.',
      ar: 'في فاس، تبقى المنافسة الإعلانية على الإنترنت أكثر اعتدالا من المدن الكبرى، لكن الجماهير مختلفة جدا: مسافرون أجانب وأسر وطلبة ومرضى من الجهة ومشترون للصناعة التقليدية من أجل التصدير.',
    },
  },
}
