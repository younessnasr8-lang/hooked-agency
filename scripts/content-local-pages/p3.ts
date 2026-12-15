import { commonFaqs, FACTS, type Faq, type LocalePage, type Loc } from './types'

/**
 * Pages locales du lot 6 (phase 2) : combinaisons promues par le réexamen multicritère de la couverture
 * (scripts/reassess-coverage.ts), rédigées avec un contenu local propre. Aucun chiffre de résultat, aucune référence
 * client, aucun prix. Casablanca : bureau réel (Technopark) ; ailleurs : aucun bureau revendiqué.
 * Clé : `${slug FR du service}|${slug FR de la ville}`.
 */
export type LocalDef = { service: string; city: string; kw: Record<Loc, string>; loc: Record<Loc, LocalePage> }

const officeFaq: Record<Loc, Faq> = {
  fr: {
    question: 'Hooked Agency a-t-elle un bureau à Casablanca ?',
    answer: `Oui. Hooked Agency est installée au ${FACTS.fr.hq}. Les rendez-vous, ateliers et séances de production peuvent se faire dans nos locaux, chez vous à Casablanca ou à distance, selon ce qui convient le mieux au projet.`,
  },
  en: {
    question: 'Does Hooked Agency have an office in Casablanca?',
    answer: `Yes. Hooked Agency is based at the ${FACTS.en.hq}. Meetings, workshops and production sessions can take place at our office, at your premises in Casablanca or remotely, whichever suits the project best.`,
  },
  ar: {
    question: 'هل لدى Hooked Agency مكتب في الدار البيضاء؟',
    answer: `نعم. مقر Hooked Agency في ${FACTS.ar.hq}. يمكن عقد اللقاءات والورشات وجلسات الإنتاج في مكاتبنا أو في مقراتكم بالدار البيضاء أو عن بعد، حسب ما يناسب المشروع.`,
  },
}
const casa = (f: Faq[], l: Loc) => {
  f[3] = officeFaq[l]
  return f
}

export const P3: LocalDef[] = [
  // Réseaux sociaux × Casablanca
  {
    service: 'gestion-reseaux-sociaux',
    city: 'agence-marketing-casablanca',
    kw: { fr: 'gestion réseaux sociaux casablanca', en: 'social media management casablanca', ar: 'إدارة وسائل التواصل الدار البيضاء' },
    loc: {
      fr: {
        slug: 'gestion-reseaux-sociaux-casablanca',
        h1: 'Gestion des réseaux sociaux à Casablanca',
        intro:
          'Stratégie éditoriale, production de contenus, publication et animation d’Instagram, Facebook, TikTok et LinkedIn pour les entreprises de Casablanca, avec une équipe de production installée au Technopark.',
        directAnswer:
          'Hooked Agency gère les réseaux sociaux des entreprises de Casablanca depuis le Technopark : ligne éditoriale, calendrier de publication, photos et vidéos tournées sur place, rédaction en français, en arabe et en darija, modération et rapport mensuel. Les contenus sont reliés à un objectif mesurable : visites en magasin, demandes de devis, réservations ou ventes en ligne, et pas seulement au nombre d’abonnés.',
        aboutHooked:
          'Hooked Agency est une agence marketing digital installée au Technopark de Casablanca. La même équipe interne réunit la stratégie, le community management, la photo, la vidéo, le montage et la publicité : les contenus sont produits et publiés sans sous-traitance, et les campagnes payantes peuvent prolonger les meilleures publications.',
        localContent:
          'À Casablanca, une marque partage le fil de ses clients avec des centaines d’enseignes, de restaurants, de promoteurs et de marques nationales : les contenus génériques passent inaperçus. Les comptes qui progressent montrent des lieux et des visages reconnaissables, publient au rythme de la ville (rentrée, Ramadan, soldes, fêtes de fin d’année) et répondent vite aux messages, car beaucoup de demandes de prix arrivent en message privé ou sur WhatsApp. Les publics diffèrent aussi d’un quartier et d’un réseau à l’autre : LinkedIn pour les décideurs de Sidi Maârouf ou de Casanearshore, Instagram et TikTok pour la consommation à Maârif, Anfa ou Bouskoura. Être au Technopark nous permet de tourner chez vous en quelques jours, de photographier un nouvel arrivage ou un événement et d’organiser les ateliers éditoriaux en présentiel.',
        localSectors: [
          { title: 'Restauration et cafés', text: 'Plats, coulisses, événements et avis clients mis en scène pour remplir les réservations de la semaine.' },
          { title: 'Retail et mode', text: 'Nouveautés, essayages, collections et promotions saisonnières, reliés à la boutique physique et en ligne.' },
          { title: 'Immobilier', text: 'Avancement des chantiers, visites vidéo et contenus de quartier pour nourrir les demandes de visite.' },
          { title: 'Santé et beauté', text: 'Contenus pédagogiques et coulisses de cliniques, centres esthétiques et salons, dans le respect des règles de la profession.' },
          { title: 'Services B2B', text: 'Ligne éditoriale LinkedIn pour dirigeants et équipes commerciales, études de cas autorisées, recrutement.' },
        ],
        localProblems: [
          { title: 'Des publications sans régularité', text: 'Les comptes alimentés « quand on a le temps » perdent leur portée et ne génèrent pas de demandes.' },
          { title: 'Des visuels de banque d’images', text: 'Les contenus génériques ne montrent ni le lieu, ni l’équipe, ni le produit réel, et ne se distinguent pas.' },
          { title: 'Des messages sans réponse', text: 'Les demandes de prix envoyées en message privé restent sans suite, et le client part chez un concurrent.' },
          { title: 'Aucun lien avec les ventes', text: 'Les rapports parlent de mentions « J’aime » sans dire quelles publications ont apporté des clients.' },
        ],
        localSolutions: [
          { title: 'Ligne éditoriale et calendrier', text: 'Piliers de contenu, formats par réseau et calendrier mensuel validé avec vous avant publication.' },
          { title: 'Production sur place', text: 'Séances photo et vidéo dans vos locaux à Casablanca, montage de Reels et de vidéos courtes par notre équipe.' },
          { title: 'Animation et modération', text: 'Réponses aux commentaires et messages selon des règles convenues, avec transmission des demandes commerciales.' },
          { title: 'Mesure et ajustement', text: 'Rapport mensuel relié à vos objectifs : demandes, réservations, visites, ventes, et plan du mois suivant.' },
        ],
        faqs: [
          ...casa(commonFaqs('fr', { service: 'La gestion des réseaux sociaux', serviceShort: 'de gestion des réseaux sociaux', city: 'Casablanca', proof: 'elle définit la ligne éditoriale, tourne les photos et vidéos chez ses clients casablancais, publie, modère et relie chaque mois les contenus aux demandes reçues.' }), 'fr'),
          { question: 'Sur quels réseaux faut-il être présent à Casablanca ?', answer: 'Cela dépend de votre clientèle : Instagram et TikTok pour la consommation, Facebook pour un public plus large, LinkedIn pour le B2B. Nous recommandons peu de réseaux bien tenus plutôt que tous les réseaux à moitié.' },
          { question: 'Combien de publications par mois prévoir ?', answer: 'Le rythme dépend de vos moyens de production et de votre secteur. Il est fixé dans la proposition, avec le nombre de séances de tournage, et ajusté après les premiers mois selon les résultats.' },
          { question: 'Qui valide les contenus avant publication ?', answer: 'Vous. Le calendrier et les contenus sont soumis à validation ; rien n’est publié sans votre accord, et les comptes restent à votre nom.' },
        ],
        seo: {
          title: 'Gestion des réseaux sociaux à Casablanca | Hooked Agency',
          description: 'Gestion d’Instagram, TikTok, Facebook et LinkedIn à Casablanca : ligne éditoriale, photos et vidéos tournées sur place, modération et rapports.',
        },
      },
      en: {
        slug: 'social-media-management-casablanca',
        h1: 'Social media management in Casablanca',
        intro:
          'Editorial strategy, content production, publishing and community management on Instagram, Facebook, TikTok and LinkedIn for Casablanca businesses, with a production team based at Casablanca Technopark.',
        directAnswer:
          'Hooked Agency manages social media for Casablanca businesses from the Technopark: editorial line, publishing calendar, photos and videos shot on site, copy in French, Arabic and Darija, moderation and a monthly report. Content is tied to a measurable goal such as store visits, quote requests, bookings or online sales, not just follower counts.',
        aboutHooked:
          'Hooked Agency is a digital marketing agency based at Casablanca Technopark. One in-house team covers strategy, community management, photography, video, editing and advertising: content is produced and published without subcontracting, and paid campaigns can extend the best posts.',
        localContent:
          'In Casablanca, a brand shares its customers’ feeds with hundreds of retailers, restaurants, developers and national brands, so generic content goes unnoticed. Accounts that grow show recognisable places and faces, post to the city’s rhythm (back to school, Ramadan, sales, year-end holidays) and reply fast, because many price requests arrive by direct message or WhatsApp. Audiences also differ by district and network: LinkedIn for decision-makers in Sidi Maarouf or Casanearshore, Instagram and TikTok for consumers in Maarif, Anfa or Bouskoura. Being at the Technopark lets us shoot at your premises within days, photograph a new arrival or an event and run editorial workshops in person.',
        localSectors: [
          { title: 'Restaurants and cafés', text: 'Dishes, behind the scenes, events and customer reviews presented to fill the week’s bookings.' },
          { title: 'Retail and fashion', text: 'New arrivals, try-ons, collections and seasonal offers, linked to the physical and online store.' },
          { title: 'Real estate', text: 'Construction progress, video tours and neighbourhood content to drive viewing requests.' },
          { title: 'Health and beauty', text: 'Educational and behind-the-scenes content for clinics, aesthetic centres and salons, within professional rules.' },
          { title: 'B2B services', text: 'LinkedIn editorial line for executives and sales teams, approved case studies, recruitment.' },
        ],
        localProblems: [
          { title: 'Irregular posting', text: 'Accounts fed “when there is time” lose reach and do not generate enquiries.' },
          { title: 'Stock-photo visuals', text: 'Generic content shows neither the place, nor the team, nor the real product, and does not stand out.' },
          { title: 'Unanswered messages', text: 'Price requests sent by direct message go unanswered, and the customer moves to a competitor.' },
          { title: 'No link to sales', text: 'Reports talk about likes without saying which posts brought customers.' },
        ],
        localSolutions: [
          { title: 'Editorial line and calendar', text: 'Content pillars, formats per network and a monthly calendar approved with you before publishing.' },
          { title: 'On-site production', text: 'Photo and video sessions at your Casablanca premises, Reels and short videos edited by our team.' },
          { title: 'Community management', text: 'Replies to comments and messages under agreed rules, with sales enquiries passed on to you.' },
          { title: 'Measurement and adjustment', text: 'Monthly report tied to your goals: enquiries, bookings, visits, sales, and next month’s plan.' },
        ],
        faqs: [
          ...casa(commonFaqs('en', { service: 'Social media management', serviceShort: 'social media management', city: 'Casablanca', proof: 'it sets the editorial line, shoots photos and videos at its Casablanca clients’ premises, publishes, moderates and links content to the enquiries received each month.' }), 'en'),
          { question: 'Which networks should a Casablanca business use?', answer: 'It depends on your customers: Instagram and TikTok for consumers, Facebook for a broader audience, LinkedIn for B2B. We recommend a few well-run networks rather than every network half-managed.' },
          { question: 'How many posts per month should we plan?', answer: 'The pace depends on your production resources and sector. It is set in the proposal, together with the number of shooting sessions, and adjusted after the first months based on results.' },
          { question: 'Who approves content before publishing?', answer: 'You do. The calendar and content are submitted for approval; nothing is published without your agreement, and the accounts stay in your name.' },
        ],
        seo: {
          title: 'Social media management in Casablanca | Hooked Agency',
          description: 'Instagram, TikTok, Facebook and LinkedIn management in Casablanca: editorial line, photos and videos shot on site, moderation and reporting.',
        },
      },
      ar: {
        slug: 'إدارة-وسائل-التواصل-الدار-البيضاء',
        h1: 'إدارة وسائل التواصل الاجتماعي في الدار البيضاء',
        intro:
          'استراتيجية تحريرية وإنتاج المحتوى والنشر وتنشيط حسابات Instagram وFacebook وTikTok وLinkedIn لشركات الدار البيضاء، مع فريق إنتاج مقره تكنوبارك الدار البيضاء.',
        directAnswer:
          'تدير Hooked Agency وسائل التواصل الاجتماعي لشركات الدار البيضاء انطلاقا من التكنوبارك: خط تحريري وجدول نشر وصور وفيديوهات تصور في عين المكان وكتابة بالفرنسية والعربية والدارجة وإشراف على التعليقات وتقرير شهري. ويرتبط المحتوى بهدف قابل للقياس مثل زيارات المتجر وطلبات عروض الأسعار والحجوزات والمبيعات عبر الإنترنت، وليس بعدد المتابعين فقط.',
        aboutHooked:
          'Hooked Agency وكالة تسويق رقمي مقرها تكنوبارك الدار البيضاء. يجمع فريق داخلي واحد الاستراتيجية وإدارة المجتمعات والتصوير والفيديو والمونتاج والإعلانات: ينتج المحتوى وينشر دون مناولة، ويمكن للحملات المدفوعة أن تمدد أفضل المنشورات.',
        localContent:
          'في الدار البيضاء تتقاسم العلامة التجارية صفحات زبائنها مع مئات المتاجر والمطاعم والمنعشين العقاريين والعلامات الوطنية، فيمر المحتوى العام دون أن يلاحظه أحد. الحسابات التي تتقدم تُظهر أماكن ووجوها معروفة، وتنشر على إيقاع المدينة (الدخول المدرسي ورمضان والتخفيضات وأعياد نهاية السنة)، وترد بسرعة لأن كثيرا من طلبات الأسعار تصل عبر الرسائل الخاصة أو WhatsApp. كما يختلف الجمهور حسب الحي والشبكة: LinkedIn لصناع القرار في سيدي معروف وكازانيرشور، وInstagram وTikTok للمستهلكين في المعاريف وأنفا وبوسكورة. ويتيح لنا وجودنا في التكنوبارك التصوير في مقراتكم خلال أيام، وتصوير وصول منتجات جديدة أو حدث، وتنظيم الورشات التحريرية حضوريا.',
        localSectors: [
          { title: 'المطاعم والمقاهي', text: 'الأطباق وكواليس العمل والأحداث وآراء الزبائن، لملء حجوزات الأسبوع.' },
          { title: 'التجارة والموضة', text: 'المستجدات والتجارب والتشكيلات والعروض الموسمية، مرتبطة بالمتجر الفعلي والإلكتروني.' },
          { title: 'العقار', text: 'تقدم الأشغال والزيارات المصورة ومحتوى الأحياء لتغذية طلبات الزيارة.' },
          { title: 'الصحة والتجميل', text: 'محتوى توعوي وكواليس المصحات ومراكز التجميل والصالونات، مع احترام قواعد المهنة.' },
          { title: 'خدمات الشركات', text: 'خط تحريري على LinkedIn للمسيرين والفرق التجارية، ودراسات حالة مرخص بها، والتوظيف.' },
        ],
        localProblems: [
          { title: 'نشر غير منتظم', text: 'الحسابات التي تُغذى «عند توفر الوقت» تفقد انتشارها ولا تجلب طلبات.' },
          { title: 'صور من بنوك الصور', text: 'المحتوى العام لا يُظهر المكان ولا الفريق ولا المنتج الحقيقي ولا يتميز.' },
          { title: 'رسائل دون رد', text: 'تبقى طلبات الأسعار المرسلة في الرسائل الخاصة دون متابعة فيذهب الزبون إلى منافس.' },
          { title: 'لا صلة بالمبيعات', text: 'تتحدث التقارير عن الإعجابات دون أن تحدد المنشورات التي جلبت زبائن.' },
        ],
        localSolutions: [
          { title: 'خط تحريري وجدول نشر', text: 'محاور المحتوى والصيغ حسب كل شبكة وجدول شهري يصادق عليه معكم قبل النشر.' },
          { title: 'إنتاج في عين المكان', text: 'جلسات تصوير فوتوغرافي وفيديو في مقراتكم بالدار البيضاء، ومونتاج Reels والفيديوهات القصيرة من طرف فريقنا.' },
          { title: 'التنشيط والإشراف', text: 'الرد على التعليقات والرسائل وفق قواعد متفق عليها، مع تحويل الطلبات التجارية إليكم.' },
          { title: 'القياس والتعديل', text: 'تقرير شهري مرتبط بأهدافكم: الطلبات والحجوزات والزيارات والمبيعات، وخطة الشهر الموالي.' },
        ],
        faqs: [
          ...casa(commonFaqs('ar', { service: 'إدارة وسائل التواصل الاجتماعي', serviceShort: 'لإدارة وسائل التواصل الاجتماعي', city: 'الدار البيضاء', proof: 'تحدد الخط التحريري، وتصور الصور والفيديوهات في مقرات زبائنها بالدار البيضاء، وتنشر وتشرف على التعليقات، وتربط المحتوى كل شهر بالطلبات المتوصل بها.' }), 'ar'),
          { question: 'على أي شبكات يجب أن تكون الشركة حاضرة في الدار البيضاء؟', answer: 'حسب زبائنكم: Instagram وTikTok للمستهلكين، وFacebook لجمهور أوسع، وLinkedIn للشركات. ننصح بعدد قليل من الشبكات المدارة جيدا بدل الحضور في كل الشبكات بشكل ناقص.' },
          { question: 'كم منشورا في الشهر يجب توقعه؟', answer: 'يرتبط الإيقاع بإمكانيات الإنتاج وبقطاعكم. يحدد في العرض مع عدد جلسات التصوير، ويعدل بعد الأشهر الأولى حسب النتائج.' },
          { question: 'من يصادق على المحتوى قبل النشر؟', answer: 'أنتم. يعرض الجدول والمحتوى للمصادقة، ولا ينشر أي شيء دون موافقتكم، وتبقى الحسابات باسمكم.' },
        ],
        seo: {
          title: 'إدارة وسائل التواصل في الدار البيضاء | Hooked Agency',
          description: 'إدارة Instagram وTikTok وFacebook وLinkedIn في الدار البيضاء: خط تحريري وصور وفيديوهات تصور في عين المكان وإشراف على التعليقات وتقارير شهرية.',
        },
      },
    },
  },
  // Meta Ads × Casablanca
  {
    service: 'agence-meta-ads',
    city: 'agence-marketing-casablanca',
    kw: { fr: 'agence meta ads casablanca', en: 'meta ads agency casablanca', ar: 'وكالة إعلانات ميتا الدار البيضاء' },
    loc: {
      fr: {
        slug: 'agence-meta-ads-casablanca',
        h1: 'Agence Meta Ads à Casablanca',
        intro:
          'Campagnes Facebook et Instagram pour les entreprises de Casablanca : ciblage par zone et par profil, créations produites en interne, formulaires de contact et WhatsApp, suivi du coût par demande.',
        directAnswer:
          'Hooked Agency pilote les campagnes Meta Ads (Facebook, Instagram, Messenger, WhatsApp) des entreprises de Casablanca depuis le Technopark. L’équipe produit les visuels et les vidéos, paramètre le pixel et l’API Conversions, cible par quartier, centre d’intérêt ou audience de clients, et optimise sur les demandes, les messages WhatsApp ou les ventes réellement mesurés.',
        aboutHooked:
          'Hooked Agency est une agence marketing digital installée au Technopark de Casablanca. Media buyers, créatifs, vidéastes et développeurs travaillent dans la même équipe : les annonces, les pages d’arrivée et le suivi des conversions sont conçus ensemble, sans intermédiaire.',
        localContent:
          'Casablanca est le marché publicitaire le plus disputé du pays : enseignes, promoteurs, cliniques, écoles et marques nationales y achètent les mêmes audiences sur Facebook et Instagram. Le coût d’une campagne dépend donc surtout de la qualité des créations et de la précision du ciblage : un rayon autour d’un point de vente à Ain Diab ou à Derb Sultan, les habitants de Californie ou de Bouskoura pour un projet immobilier, les visiteurs d’un site ou les clients existants pour le remarketing. Beaucoup d’acheteurs casablancais préfèrent écrire sur WhatsApp plutôt que remplir un formulaire : les campagnes « clic vers WhatsApp » et le traitement rapide des conversations comptent autant que l’annonce. Notre présence sur place permet de tourner rapidement de nouvelles créations quand les premières s’usent.',
        localSectors: [
          { title: 'Immobilier', text: 'Demandes de visite qualifiées pour les programmes neufs, formulaires instantanés et remarketing des visiteurs.' },
          { title: 'Retail et e-commerce', text: 'Catalogue produits, campagnes Advantage+, paiement à la livraison et suivi des commandes confirmées.' },
          { title: 'Santé et esthétique', text: 'Prise de rendez-vous et messages WhatsApp, dans le respect des règles publicitaires de Meta et de la profession.' },
          { title: 'Éducation et formation', text: 'Campagnes d’inscription aux périodes clés, journées portes ouvertes et relance des prospects.' },
          { title: 'Restauration et loisirs', text: 'Campagnes géociblées autour de l’établissement pour les réservations et les événements.' },
        ],
        localProblems: [
          { title: 'Des boutons « Booster » sans stratégie', text: 'Les publications boostées touchent des audiences larges et ne produisent ni demandes ni ventes mesurables.' },
          { title: 'Un suivi des conversions absent', text: 'Sans pixel ni API Conversions bien paramétrés, l’algorithme optimise sur des clics, pas sur des clients.' },
          { title: 'Des créations fatiguées', text: 'Les mêmes visuels tournent des semaines : le coût par demande augmente pendant que la portée baisse.' },
          { title: 'Des prospects non traités', text: 'Les messages WhatsApp et les formulaires arrivent sans être rappelés à temps.' },
        ],
        localSolutions: [
          { title: 'Structure et ciblage', text: 'Campagnes séparées par objectif et par cible, audiences locales, audiences de clients et remarketing.' },
          { title: 'Créations produites en interne', text: 'Vidéos courtes, carrousels et visuels tournés à Casablanca, renouvelés selon les résultats.' },
          { title: 'Mesure fiable', text: 'Pixel, API Conversions, événements WhatsApp et formulaires reliés à votre CRM ou à un tableau de suivi.' },
          { title: 'Optimisation continue', text: 'Tests d’annonces, ajustement des budgets et rapport relié au coût par demande et aux ventes.' },
        ],
        faqs: [
          ...casa(commonFaqs('fr', { service: 'La publicité Meta Ads', serviceShort: 'Meta Ads', city: 'Casablanca', proof: 'elle structure les campagnes Facebook et Instagram, produit les créations au Technopark, paramètre le suivi des conversions et optimise sur les demandes et les ventes mesurées.' }), 'fr'),
          { question: 'Quel budget publicitaire prévoir sur Meta à Casablanca ?', answer: 'Il dépend de votre objectif, de votre secteur et de la concurrence. Nous proposons un budget de test, puis l’ajustons selon le coût par demande constaté ; le budget média est payé directement à Meta.' },
          { question: 'Faut-il un site web pour faire de la publicité Meta ?', answer: 'Non : les formulaires instantanés et les campagnes vers WhatsApp ou Messenger fonctionnent sans site. Un site ou une page d’arrivée reste utile pour le e-commerce et pour mieux mesurer.' },
          { question: 'Gardons-nous l’accès à nos comptes publicitaires ?', answer: 'Oui. Le compte publicitaire, le Business Manager et le pixel restent à votre nom ; Hooked Agency y accède comme partenaire.' },
        ],
        seo: {
          title: 'Agence Meta Ads à Casablanca | Hooked Agency',
          description: 'Campagnes Facebook et Instagram à Casablanca : ciblage local, créations produites en interne, WhatsApp, suivi des conversions et coût par demande.',
        },
      },
      en: {
        slug: 'meta-ads-agency-casablanca',
        h1: 'Meta Ads agency in Casablanca',
        intro:
          'Facebook and Instagram campaigns for Casablanca businesses: targeting by area and profile, creatives produced in-house, lead forms and WhatsApp, cost-per-lead tracking.',
        directAnswer:
          'Hooked Agency runs Meta Ads campaigns (Facebook, Instagram, Messenger, WhatsApp) for Casablanca businesses from the Technopark. The team produces visuals and videos, sets up the pixel and Conversions API, targets by district, interest or customer audience, and optimises for enquiries, WhatsApp messages or sales that are actually measured.',
        aboutHooked:
          'Hooked Agency is a digital marketing agency based at Casablanca Technopark. Media buyers, creatives, videographers and developers work in the same team: ads, landing pages and conversion tracking are designed together, without intermediaries.',
        localContent:
          'Casablanca is the most contested advertising market in the country: retailers, developers, clinics, schools and national brands buy the same audiences on Facebook and Instagram. Campaign cost therefore depends mostly on creative quality and targeting precision: a radius around a store in Ain Diab or Derb Sultan, residents of Californie or Bouskoura for a real-estate project, website visitors or existing customers for remarketing. Many Casablanca buyers prefer to write on WhatsApp rather than fill in a form, so click-to-WhatsApp campaigns and fast handling of conversations matter as much as the ad itself. Being on site lets us quickly shoot new creatives when the first ones wear out.',
        localSectors: [
          { title: 'Real estate', text: 'Qualified viewing requests for new developments, instant forms and remarketing to site visitors.' },
          { title: 'Retail and e-commerce', text: 'Product catalogue, Advantage+ campaigns, cash on delivery and tracking of confirmed orders.' },
          { title: 'Health and aesthetics', text: 'Appointment booking and WhatsApp messages, within Meta’s advertising rules and professional standards.' },
          { title: 'Education and training', text: 'Enrolment campaigns at key periods, open days and prospect follow-up.' },
          { title: 'Restaurants and leisure', text: 'Geo-targeted campaigns around the venue for bookings and events.' },
        ],
        localProblems: [
          { title: '“Boost” buttons without strategy', text: 'Boosted posts reach broad audiences and produce no measurable enquiries or sales.' },
          { title: 'Missing conversion tracking', text: 'Without a properly set up pixel and Conversions API, the algorithm optimises for clicks, not customers.' },
          { title: 'Tired creatives', text: 'The same visuals run for weeks: cost per lead rises while reach falls.' },
          { title: 'Leads not followed up', text: 'WhatsApp messages and forms arrive without being called back in time.' },
        ],
        localSolutions: [
          { title: 'Structure and targeting', text: 'Campaigns split by goal and audience, local audiences, customer audiences and remarketing.' },
          { title: 'In-house creatives', text: 'Short videos, carousels and visuals shot in Casablanca, refreshed based on results.' },
          { title: 'Reliable measurement', text: 'Pixel, Conversions API, WhatsApp events and forms connected to your CRM or a tracking sheet.' },
          { title: 'Continuous optimisation', text: 'Ad testing, budget adjustments and reporting tied to cost per lead and sales.' },
        ],
        faqs: [
          ...casa(commonFaqs('en', { service: 'Meta advertising', serviceShort: 'Meta Ads', city: 'Casablanca', proof: 'it structures Facebook and Instagram campaigns, produces creatives at the Technopark, sets up conversion tracking and optimises for measured enquiries and sales.' }), 'en'),
          { question: 'What ad budget should we plan on Meta in Casablanca?', answer: 'It depends on your goal, sector and competition. We propose a test budget, then adjust it based on the observed cost per lead; the media budget is paid directly to Meta.' },
          { question: 'Do we need a website to advertise on Meta?', answer: 'No: instant forms and campaigns to WhatsApp or Messenger work without a website. A website or landing page is still useful for e-commerce and better measurement.' },
          { question: 'Do we keep access to our ad accounts?', answer: 'Yes. The ad account, Business Manager and pixel stay in your name; Hooked Agency accesses them as a partner.' },
        ],
        seo: {
          title: 'Meta Ads agency in Casablanca | Hooked Agency',
          description: 'Facebook and Instagram campaigns in Casablanca: local targeting, in-house creatives, WhatsApp, conversion tracking and cost-per-lead reporting.',
        },
      },
      ar: {
        slug: 'وكالة-إعلانات-ميتا-الدار-البيضاء',
        h1: 'وكالة إعلانات Meta في الدار البيضاء',
        intro:
          'حملات Facebook وInstagram لشركات الدار البيضاء: استهداف حسب المنطقة والفئة، وإبداعات تنتج داخليا، واستمارات تواصل وWhatsApp، وتتبع تكلفة الطلب.',
        directAnswer:
          'تدير Hooked Agency حملات Meta Ads (Facebook وInstagram وMessenger وWhatsApp) لشركات الدار البيضاء انطلاقا من التكنوبارك. يُنتج الفريق التصاميم والفيديوهات، ويضبط البكسل وواجهة التحويلات، ويستهدف حسب الحي أو الاهتمام أو جمهور الزبائن، ويحسّن الحملات على أساس الطلبات ورسائل WhatsApp والمبيعات المقاسة فعلا.',
        aboutHooked:
          'Hooked Agency وكالة تسويق رقمي مقرها تكنوبارك الدار البيضاء. يعمل مشترو الإعلانات والمبدعون والمصورون والمطورون في فريق واحد: تصمم الإعلانات وصفحات الهبوط وتتبع التحويلات معا، دون وسيط.',
        localContent:
          'الدار البيضاء أكثر الأسواق الإعلانية تنافسا في البلاد: المتاجر والمنعشون العقاريون والمصحات والمدارس والعلامات الوطنية يشترون الجماهير نفسها على Facebook وInstagram. لذلك ترتبط تكلفة الحملة أساسا بجودة الإبداعات ودقة الاستهداف: دائرة حول متجر في عين الذياب أو درب السلطان، وسكان كاليفورنيا أو بوسكورة لمشروع عقاري، وزوار الموقع أو الزبائن الحاليون لإعادة الاستهداف. ويفضل كثير من المشترين في الدار البيضاء الكتابة على WhatsApp بدل ملء استمارة، لذلك تكتسي حملات «النقر نحو WhatsApp» وسرعة معالجة المحادثات أهمية الإعلان نفسه. ويتيح لنا وجودنا في المدينة تصوير إبداعات جديدة بسرعة عندما تستهلك الأولى.',
        localSectors: [
          { title: 'العقار', text: 'طلبات زيارة مؤهلة للمشاريع الجديدة واستمارات فورية وإعادة استهداف زوار الموقع.' },
          { title: 'التجارة والتجارة الإلكترونية', text: 'كتالوج المنتجات وحملات Advantage+ والدفع عند الاستلام وتتبع الطلبيات المؤكدة.' },
          { title: 'الصحة والتجميل', text: 'حجز المواعيد ورسائل WhatsApp مع احترام قواعد Meta الإعلانية وقواعد المهنة.' },
          { title: 'التعليم والتكوين', text: 'حملات التسجيل في الفترات الأساسية والأيام المفتوحة ومتابعة المهتمين.' },
          { title: 'المطاعم والترفيه', text: 'حملات موجهة جغرافيا حول المؤسسة للحجوزات والأحداث.' },
        ],
        localProblems: [
          { title: 'زر «الترويج» دون استراتيجية', text: 'تصل المنشورات المروجة إلى جماهير واسعة دون طلبات أو مبيعات قابلة للقياس.' },
          { title: 'غياب تتبع التحويلات', text: 'دون بكسل وواجهة تحويلات مضبوطين، تحسّن الخوارزمية النقرات وليس الزبائن.' },
          { title: 'إبداعات مستهلكة', text: 'تدور التصاميم نفسها لأسابيع فترتفع تكلفة الطلب وينخفض الانتشار.' },
          { title: 'طلبات دون متابعة', text: 'تصل رسائل WhatsApp والاستمارات دون أن يعاد الاتصال بأصحابها في الوقت المناسب.' },
        ],
        localSolutions: [
          { title: 'البنية والاستهداف', text: 'حملات منفصلة حسب الهدف والفئة، وجماهير محلية، وجماهير الزبائن، وإعادة الاستهداف.' },
          { title: 'إبداعات تنتج داخليا', text: 'فيديوهات قصيرة ودوارات وتصاميم تصور في الدار البيضاء وتجدد حسب النتائج.' },
          { title: 'قياس موثوق', text: 'البكسل وواجهة التحويلات وأحداث WhatsApp والاستمارات مربوطة بنظام إدارة العملاء أو بجدول متابعة.' },
          { title: 'تحسين مستمر', text: 'اختبار الإعلانات وتعديل الميزانيات وتقارير مرتبطة بتكلفة الطلب والمبيعات.' },
        ],
        faqs: [
          ...casa(commonFaqs('ar', { service: 'إعلانات Meta', serviceShort: 'لإعلانات Meta', city: 'الدار البيضاء', proof: 'تبني حملات Facebook وInstagram، وتنتج الإبداعات في التكنوبارك، وتضبط تتبع التحويلات، وتحسن الحملات على أساس الطلبات والمبيعات المقاسة.' }), 'ar'),
          { question: 'ما الميزانية الإعلانية المطلوبة على Meta في الدار البيضاء؟', answer: 'ترتبط بهدفكم وقطاعكم والمنافسة. نقترح ميزانية اختبار ثم نعدلها حسب تكلفة الطلب الملاحظة، وتدفع الميزانية الإعلانية مباشرة إلى Meta.' },
          { question: 'هل يلزم موقع إلكتروني للإعلان على Meta؟', answer: 'لا: تعمل الاستمارات الفورية والحملات نحو WhatsApp أو Messenger دون موقع. ويظل الموقع أو صفحة الهبوط مفيدا للتجارة الإلكترونية ولقياس أفضل.' },
          { question: 'هل نحتفظ بالوصول إلى حساباتنا الإعلانية؟', answer: 'نعم. يبقى الحساب الإعلاني ومدير الأعمال والبكسل باسمكم، وتدخل إليها Hooked Agency بصفة شريك.' },
        ],
        seo: {
          title: 'وكالة إعلانات Meta في الدار البيضاء | Hooked Agency',
          description: 'حملات Facebook وInstagram في الدار البيضاء: استهداف محلي وإبداعات تنتج داخليا وWhatsApp وتتبع التحويلات وتقارير حول تكلفة الطلب.',
        },
      },
    },
  },
  // Branding × Casablanca
  {
    service: 'branding-identite-visuelle',
    city: 'agence-marketing-casablanca',
    kw: { fr: 'agence branding casablanca', en: 'branding agency casablanca', ar: 'وكالة الهوية البصرية الدار البيضاء' },
    loc: {
      fr: {
        slug: 'agence-branding-casablanca',
        h1: 'Agence de branding à Casablanca',
        intro:
          'Plateforme de marque, nom, logo, charte graphique et déclinaisons pour les entreprises de Casablanca, conçus au Technopark avec des ateliers en présentiel.',
        directAnswer:
          'Hooked Agency conçoit l’identité des entreprises de Casablanca depuis le Technopark : atelier de positionnement, plateforme de marque, logo, palette, typographies, charte graphique et déclinaisons (site, réseaux sociaux, signalétique, packaging). La marque est pensée en français, en arabe et en anglais dès le départ, pour rester lisible sur tous les supports et dans les deux sens d’écriture.',
        aboutHooked:
          'Hooked Agency est une agence marketing digital installée au Technopark de Casablanca. Le directeur artistique, les designers, les vidéastes et les développeurs travaillent ensemble : l’identité est livrée avec ses applications concrètes, du site web aux contenus des réseaux sociaux.',
        localContent:
          'À Casablanca, les entreprises qui lancent une marque, ouvrent une nouvelle adresse ou se préparent à lever des fonds doivent se distinguer dans un marché très dense : centres commerciaux, zones d’affaires de Sidi Maârouf et de Casa Finance City, rues commerçantes du Maârif et de Gauthier. Une identité efficace doit fonctionner en français et en arabe, sur une enseigne comme sur un avatar Instagram, et rester cohérente quand l’entreprise ouvre à Rabat, à Marrakech ou à l’export. Nous travaillons beaucoup avec des fondateurs qui refondent une marque créée dans l’urgence : la refonte conserve ce que les clients reconnaissent déjà et corrige ce qui freine la croissance. Les ateliers se tiennent au Technopark ou dans vos locaux, avec les décideurs autour de la table.',
        localSectors: [
          { title: 'Startups et scale-ups', text: 'Nom, plateforme de marque et identité prêtes pour le site, la levée de fonds et le recrutement.' },
          { title: 'Restauration et hôtellerie', text: 'Identité, menus, signalétique et univers visuel pensés pour l’expérience sur place et Instagram.' },
          { title: 'Immobilier', text: 'Identité de promoteur et de programmes, brochures, palissades de chantier et supports de vente.' },
          { title: 'Santé et beauté', text: 'Identité rassurante et cohérente pour cliniques, centres et marques de cosmétiques.' },
          { title: 'Industrie et B2B', text: 'Refonte d’identité, plaquettes commerciales, salons professionnels et présence LinkedIn.' },
        ],
        localProblems: [
          { title: 'Un logo sans système', text: 'Un logo seul ne suffit pas : sans charte, chaque support est réinventé et la marque devient incohérente.' },
          { title: 'Une marque illisible en arabe', text: 'Les identités pensées uniquement en caractères latins se déclinent mal sur les supports arabes.' },
          { title: 'Une image en retard sur l’entreprise', text: 'L’entreprise a grandi, mais son image donne encore l’impression d’une petite structure.' },
          { title: 'Des fichiers introuvables', text: 'Les sources du logo et des visuels manquent, et chaque prestataire repart de zéro.' },
        ],
        localSolutions: [
          { title: 'Atelier de positionnement', text: 'Cible, promesse, valeurs et ton définis avec les décideurs, au Technopark ou chez vous.' },
          { title: 'Identité bilingue', text: 'Logo, typographies latines et arabes, palette et éléments graphiques testés sur les supports réels.' },
          { title: 'Charte et déclinaisons', text: 'Règles d’usage, modèles pour les réseaux sociaux, papeterie, signalétique et présentations.' },
          { title: 'Livraison des sources', text: 'Fichiers sources et formats d’export remis à votre entreprise, droits précisés au contrat.' },
        ],
        faqs: [
          ...casa(commonFaqs('fr', { service: 'Le branding et l’identité visuelle', serviceShort: 'de branding', city: 'Casablanca', proof: 'elle anime les ateliers de positionnement au Technopark, crée des identités bilingues français-arabe et livre la charte avec ses déclinaisons concrètes.' }), 'fr'),
          { question: 'Combien de temps dure une création d’identité ?', answer: 'Le calendrier dépend du périmètre (logo seul, identité complète, plateforme de marque) et du nombre d’intervenants à consulter. Il est fixé dans la proposition, étape par étape.' },
          { question: 'Pouvez-vous moderniser notre logo sans tout changer ?', answer: 'Oui. Une évolution conserve les éléments reconnus par vos clients (forme, couleur, nom) et corrige la lisibilité, la cohérence et les déclinaisons.' },
          { question: 'Le dépôt de marque est-il inclus ?', answer: 'Non. Nous vous conseillons de vérifier la disponibilité et de déposer la marque auprès de l’OMPIC, avec un conseil juridique si nécessaire.' },
        ],
        seo: {
          title: 'Agence de branding à Casablanca | Hooked Agency',
          description: 'Branding à Casablanca : plateforme de marque, logo, identité visuelle bilingue français-arabe, charte graphique et déclinaisons, ateliers au Technopark.',
        },
      },
      en: {
        slug: 'branding-agency-casablanca',
        h1: 'Branding agency in Casablanca',
        intro:
          'Brand platform, naming, logo, brand guidelines and applications for Casablanca businesses, designed at Casablanca Technopark with in-person workshops.',
        directAnswer:
          'Hooked Agency designs brand identities for Casablanca businesses from the Technopark: positioning workshop, brand platform, logo, colour palette, typography, brand guidelines and applications (website, social media, signage, packaging). The brand is designed in French, Arabic and English from the outset, so it stays legible on every medium and in both writing directions.',
        aboutHooked:
          'Hooked Agency is a digital marketing agency based at Casablanca Technopark. The art director, designers, videographers and developers work together: the identity is delivered with its practical applications, from the website to social media content.',
        localContent:
          'In Casablanca, companies launching a brand, opening a new location or preparing to raise funds must stand out in a very dense market: shopping malls, the business districts of Sidi Maarouf and Casa Finance City, the shopping streets of Maarif and Gauthier. An effective identity must work in French and Arabic, on a shop sign as well as an Instagram avatar, and stay consistent when the company opens in Rabat, Marrakech or abroad. We often work with founders redesigning a brand created in a hurry: the redesign keeps what customers already recognise and fixes what holds growth back. Workshops take place at the Technopark or at your premises, with decision-makers at the table.',
        localSectors: [
          { title: 'Startups and scale-ups', text: 'Name, brand platform and identity ready for the website, fundraising and recruitment.' },
          { title: 'Restaurants and hospitality', text: 'Identity, menus, signage and visual world designed for the on-site experience and Instagram.' },
          { title: 'Real estate', text: 'Developer and project identities, brochures, site hoardings and sales materials.' },
          { title: 'Health and beauty', text: 'Reassuring, consistent identities for clinics, centres and cosmetics brands.' },
          { title: 'Industry and B2B', text: 'Identity redesign, sales brochures, trade shows and LinkedIn presence.' },
        ],
        localProblems: [
          { title: 'A logo without a system', text: 'A logo alone is not enough: without guidelines, every medium is reinvented and the brand becomes inconsistent.' },
          { title: 'A brand that fails in Arabic', text: 'Identities designed only in Latin script adapt poorly to Arabic materials.' },
          { title: 'An image behind the business', text: 'The company has grown, but its image still looks like a small business.' },
          { title: 'Missing files', text: 'Logo and visual source files are missing, and every supplier starts from scratch.' },
        ],
        localSolutions: [
          { title: 'Positioning workshop', text: 'Audience, promise, values and tone defined with decision-makers, at the Technopark or your premises.' },
          { title: 'Bilingual identity', text: 'Logo, Latin and Arabic typefaces, palette and graphic elements tested on real materials.' },
          { title: 'Guidelines and applications', text: 'Usage rules, templates for social media, stationery, signage and presentations.' },
          { title: 'Source files delivered', text: 'Source files and export formats handed over to your company, rights specified in the contract.' },
        ],
        faqs: [
          ...casa(commonFaqs('en', { service: 'Branding and visual identity', serviceShort: 'branding', city: 'Casablanca', proof: 'it runs positioning workshops at the Technopark, creates bilingual French-Arabic identities and delivers guidelines with practical applications.' }), 'en'),
          { question: 'How long does an identity project take?', answer: 'The timeline depends on scope (logo only, full identity, brand platform) and the number of stakeholders to consult. It is set in the proposal, step by step.' },
          { question: 'Can you modernise our logo without changing everything?', answer: 'Yes. An evolution keeps the elements your customers recognise (shape, colour, name) and fixes legibility, consistency and applications.' },
          { question: 'Is trademark registration included?', answer: 'No. We advise you to check availability and register the trademark with OMPIC, with legal advice if needed.' },
        ],
        seo: {
          title: 'Branding agency in Casablanca | Hooked Agency',
          description: 'Branding in Casablanca: brand platform, logo, bilingual French-Arabic visual identity, brand guidelines and applications, workshops at the Technopark.',
        },
      },
      ar: {
        slug: 'وكالة-الهوية-البصرية-الدار-البيضاء',
        h1: 'وكالة الهوية البصرية في الدار البيضاء',
        intro:
          'منصة العلامة والاسم والشعار ودليل الهوية والتطبيقات لشركات الدار البيضاء، تُصمم في تكنوبارك الدار البيضاء مع ورشات حضورية.',
        directAnswer:
          'تصمم Hooked Agency هوية شركات الدار البيضاء انطلاقا من التكنوبارك: ورشة تموضع ومنصة العلامة والشعار والألوان والخطوط ودليل الهوية البصرية وتطبيقاتها (الموقع ووسائل التواصل واللوحات والتغليف). وتصمم العلامة بالفرنسية والعربية والإنجليزية منذ البداية لتبقى مقروءة على كل الوسائط وفي اتجاهي الكتابة.',
        aboutHooked:
          'Hooked Agency وكالة تسويق رقمي مقرها تكنوبارك الدار البيضاء. يعمل المدير الفني والمصممون والمصورون والمطورون معا: تسلم الهوية مع تطبيقاتها العملية، من الموقع الإلكتروني إلى محتوى وسائل التواصل.',
        localContent:
          'في الدار البيضاء، على الشركات التي تطلق علامة أو تفتح عنوانا جديدا أو تستعد لجمع التمويل أن تتميز في سوق كثيف جدا: المراكز التجارية ومناطق الأعمال في سيدي معروف والدار البيضاء المالية والشوارع التجارية في المعاريف وغوتييه. يجب أن تعمل الهوية الفعالة بالفرنسية والعربية، على لافتة المتجر كما على صورة حساب Instagram، وأن تبقى منسجمة حين تفتح الشركة في الرباط أو مراكش أو تتجه إلى التصدير. ونعمل كثيرا مع مؤسسين يعيدون تصميم علامة أنشئت على عجل: تحافظ إعادة التصميم على ما يعرفه الزبائن وتصحح ما يعيق النمو. وتعقد الورشات في التكنوبارك أو في مقراتكم بحضور أصحاب القرار.',
        localSectors: [
          { title: 'الشركات الناشئة', text: 'اسم ومنصة علامة وهوية جاهزة للموقع وجمع التمويل والتوظيف.' },
          { title: 'المطاعم والفنادق', text: 'هوية وقوائم ولوحات وعالم بصري مصمم لتجربة المكان ولـInstagram.' },
          { title: 'العقار', text: 'هوية المنعش والمشاريع والكتيبات وحواجز الأوراش ووسائل البيع.' },
          { title: 'الصحة والتجميل', text: 'هوية مطمئنة ومنسجمة للمصحات والمراكز وعلامات مستحضرات التجميل.' },
          { title: 'الصناعة وخدمات الشركات', text: 'إعادة تصميم الهوية والكتيبات التجارية والمعارض المهنية والحضور على LinkedIn.' },
        ],
        localProblems: [
          { title: 'شعار دون نظام', text: 'الشعار وحده لا يكفي: دون دليل هوية يعاد اختراع كل وسيط فتفقد العلامة انسجامها.' },
          { title: 'علامة غير مقروءة بالعربية', text: 'الهويات المصممة بالحروف اللاتينية فقط تتكيف بصعوبة مع الوسائط العربية.' },
          { title: 'صورة متأخرة عن الشركة', text: 'كبرت الشركة لكن صورتها ما تزال توحي بمؤسسة صغيرة.' },
          { title: 'ملفات مفقودة', text: 'تغيب الملفات المصدرية للشعار والتصاميم فيبدأ كل مزود من الصفر.' },
        ],
        localSolutions: [
          { title: 'ورشة التموضع', text: 'الفئة المستهدفة والوعد والقيم والنبرة تحدد مع أصحاب القرار في التكنوبارك أو في مقراتكم.' },
          { title: 'هوية بلغتين', text: 'شعار وخطوط لاتينية وعربية وألوان وعناصر بصرية تختبر على الوسائط الحقيقية.' },
          { title: 'دليل الهوية وتطبيقاتها', text: 'قواعد الاستعمال ونماذج لوسائل التواصل والمطبوعات واللوحات والعروض.' },
          { title: 'تسليم الملفات المصدرية', text: 'تسلم الملفات المصدرية وصيغ التصدير لشركتكم، وتحدد الحقوق في العقد.' },
        ],
        faqs: [
          ...casa(commonFaqs('ar', { service: 'الهوية البصرية', serviceShort: 'للهوية البصرية', city: 'الدار البيضاء', proof: 'تنشط ورشات التموضع في التكنوبارك، وتصمم هويات بالفرنسية والعربية، وتسلم دليل الهوية مع تطبيقاته العملية.' }), 'ar'),
          { question: 'كم تستغرق صناعة الهوية؟', answer: 'يرتبط الجدول الزمني بنطاق العمل (شعار فقط أو هوية كاملة أو منصة علامة) وبعدد المتدخلين. ويحدد في العرض مرحلة بمرحلة.' },
          { question: 'هل يمكن تحديث شعارنا دون تغيير كل شيء؟', answer: 'نعم. يحافظ التطوير على العناصر التي يعرفها زبائنكم (الشكل واللون والاسم) ويصحح المقروئية والانسجام والتطبيقات.' },
          { question: 'هل يشمل العمل تسجيل العلامة؟', answer: 'لا. ننصحكم بالتحقق من توفر العلامة وتسجيلها لدى المكتب المغربي للملكية الصناعية والتجارية، مع استشارة قانونية عند الحاجة.' },
        ],
        seo: {
          title: 'وكالة الهوية البصرية في الدار البيضاء | Hooked Agency',
          description: 'الهوية البصرية في الدار البيضاء: منصة العلامة والشعار وهوية بالفرنسية والعربية ودليل الهوية وتطبيقاته، مع ورشات في تكنوبارك الدار البيضاء.',
        },
      },
    },
  },
  // Google Ads × Rabat
  {
    service: 'agence-google-ads',
    city: 'agence-marketing-rabat',
    kw: { fr: 'agence google ads rabat', en: 'google ads agency rabat', ar: 'وكالة إعلانات جوجل الرباط' },
    loc: {
      fr: {
        slug: 'agence-google-ads-rabat',
        h1: 'Agence Google Ads à Rabat',
        intro:
          'Campagnes Google Ads (Search, Performance Max, YouTube) pour les entreprises de Rabat, Salé et Témara : mots-clés locaux, annonces en français et en arabe, suivi des appels et des demandes.',
        directAnswer:
          'Hooked Agency gère les campagnes Google Ads des entreprises de Rabat depuis Casablanca, à une heure de route : recherche des mots-clés locaux, structure des campagnes, annonces en français et en arabe, extensions d’appel et de lieu, suivi des conversions et des appels. Les campagnes sont optimisées sur les demandes qualifiées et non sur le volume de clics.',
        aboutHooked:
          'Hooked Agency est une agence marketing digital basée au Technopark de Casablanca. Elle accompagne les entreprises de Rabat et de tout le Maroc en Google Ads, avec une équipe interne qui réunit media buying, création des annonces, pages d’arrivée et suivi des données. Pas de bureau à Rabat : un interlocuteur dédié, un travail à distance au quotidien et des déplacements quand le projet le demande.',
        localContent:
          'Rabat est une capitale administrative et universitaire : ministères, ambassades, organismes internationaux, sièges d’établissements publics, écoles et universités privées, cliniques et cabinets libéraux, avec une agglomération qui s’étend à Salé et à Témara. Les recherches commerciales y sont souvent très ciblées (« clinique dentaire Agdal », « école privée Hay Riad », « cabinet d’avocats Rabat ») et se font sur mobile, avec un appel à la clé. Une campagne efficace sépare donc les zones (Agdal, Hay Riad, Souissi, Hassan, Salé, Témara), mesure les appels et les itinéraires, et prévoit des annonces en arabe quand la clientèle les attend. Les entreprises B2B de Technopolis Rabat-Salé et les prestataires qui répondent à des appels d’offres ont, elles, besoin de campagnes de recherche resserrées sur des requêtes professionnelles à faible volume mais à forte valeur.',
        localSectors: [
          { title: 'Santé et cabinets', text: 'Prise de rendez-vous pour cliniques, dentistes et cabinets, avec suivi des appels et respect des règles de la profession.' },
          { title: 'Éducation privée', text: 'Campagnes d’inscription pour écoles, universités privées et centres de formation aux périodes clés.' },
          { title: 'Services professionnels', text: 'Avocats, experts-comptables, bureaux d’études : requêtes précises et demandes qualifiées.' },
          { title: 'Immobilier', text: 'Programmes à Hay Riad, Souissi ou Témara : demandes de visite et remarketing.' },
          { title: 'B2B et technologies', text: 'Entreprises de Technopolis et prestataires des institutions : recherche professionnelle et LinkedIn en complément.' },
        ],
        localProblems: [
          { title: 'Un ciblage trop large', text: 'Une campagne qui couvre tout le Maroc ou toute l’agglomération dépense sur des clics qui ne viendront jamais.' },
          { title: 'Des appels non mesurés', text: 'Beaucoup de clients appellent directement : sans suivi des appels, la campagne semble ne rien produire.' },
          { title: 'Des mots-clés trop génériques', text: 'Les requêtes larges attirent des chercheurs d’emploi, des étudiants ou des curieux plutôt que des clients.' },
          { title: 'Des annonces uniquement en français', text: 'Une partie de la clientèle cherche en arabe et ne voit pas d’annonce qui lui parle.' },
        ],
        localSolutions: [
          { title: 'Recherche de mots-clés locaux', text: 'Requêtes par quartier, par service et par langue, mots-clés négatifs pour écarter les clics inutiles.' },
          { title: 'Campagnes et annonces', text: 'Campagnes Search et Performance Max structurées, annonces en français et en arabe, extensions d’appel et de lieu.' },
          { title: 'Suivi des conversions', text: 'Formulaires, appels, clics WhatsApp et itinéraires mesurés dans Google Ads et GA4.' },
          { title: 'Pilotage et rapport', text: 'Optimisation des enchères et des requêtes, rapport mensuel relié au coût par demande qualifiée.' },
        ],
        faqs: [
          ...commonFaqs('fr', { service: 'La publicité Google Ads', serviceShort: 'Google Ads', city: 'Rabat', proof: 'elle structure les campagnes par zone de l’agglomération, rédige les annonces en français et en arabe, mesure les appels et les demandes, et optimise sur le coût par demande qualifiée.' }),
          { question: 'Quel budget Google Ads prévoir à Rabat ?', answer: 'Il dépend de vos services, des zones visées et de la concurrence sur vos mots-clés. Nous estimons un budget de départ à partir des données de Google, puis l’ajustons selon le coût par demande constaté ; le budget média est payé directement à Google.' },
          { question: 'Peut-on cibler seulement Rabat, Salé ou Témara ?', answer: 'Oui. Le ciblage géographique peut se limiter à une ville, à un rayon autour de votre adresse ou à plusieurs zones avec des annonces et des enchères différentes.' },
          { question: 'Faut-il venir à Casablanca pour travailler avec vous ?', answer: 'Non. Le suivi se fait en visioconférence ; nous venons à Rabat pour le lancement ou une présentation quand c’est utile.' },
        ],
        seo: {
          title: 'Agence Google Ads à Rabat | Hooked Agency',
          description: 'Campagnes Google Ads à Rabat, Salé et Témara : mots-clés locaux, annonces en français et en arabe, suivi des appels et des demandes qualifiées.',
        },
      },
      en: {
        slug: 'google-ads-agency-rabat',
        h1: 'Google Ads agency in Rabat',
        intro:
          'Google Ads campaigns (Search, Performance Max, YouTube) for businesses in Rabat, Salé and Temara: local keywords, ads in French and Arabic, call and enquiry tracking.',
        directAnswer:
          'Hooked Agency manages Google Ads campaigns for Rabat businesses from Casablanca, one hour away by road: local keyword research, campaign structure, ads in French and Arabic, call and location extensions, conversion and call tracking. Campaigns are optimised for qualified enquiries, not click volume.',
        aboutHooked:
          'Hooked Agency is a digital marketing agency based at Casablanca Technopark. It works with businesses in Rabat and across Morocco on Google Ads, with an in-house team covering media buying, ad copy, landing pages and data tracking. No office in Rabat: a dedicated contact, remote day-to-day work and trips when the project requires it.',
        localContent:
          'Rabat is an administrative and university capital: ministries, embassies, international organisations, public institutions, private schools and universities, clinics and professional practices, in a metropolitan area that extends to Salé and Temara. Commercial searches there are often very specific (“dental clinic Agdal”, “private school Hay Riad”, “law firm Rabat”) and happen on mobile, ending in a phone call. An effective campaign therefore separates areas (Agdal, Hay Riad, Souissi, Hassan, Salé, Temara), tracks calls and directions, and includes Arabic ads when customers expect them. B2B companies at Technopolis Rabat-Salé and suppliers responding to tenders need tight search campaigns on low-volume, high-value professional queries.',
        localSectors: [
          { title: 'Health and practices', text: 'Appointment booking for clinics, dentists and practices, with call tracking and professional rules respected.' },
          { title: 'Private education', text: 'Enrolment campaigns for schools, private universities and training centres at key periods.' },
          { title: 'Professional services', text: 'Lawyers, accountants, engineering firms: precise queries and qualified enquiries.' },
          { title: 'Real estate', text: 'Projects in Hay Riad, Souissi or Temara: viewing requests and remarketing.' },
          { title: 'B2B and technology', text: 'Technopolis companies and suppliers to institutions: professional search, with LinkedIn alongside.' },
        ],
        localProblems: [
          { title: 'Targeting too broad', text: 'A campaign covering all of Morocco or the whole metropolitan area spends on clicks that will never convert.' },
          { title: 'Untracked calls', text: 'Many customers call directly: without call tracking, the campaign seems to produce nothing.' },
          { title: 'Keywords too generic', text: 'Broad queries attract job seekers, students or the curious rather than customers.' },
          { title: 'French-only ads', text: 'Part of the audience searches in Arabic and sees no ad that speaks to them.' },
        ],
        localSolutions: [
          { title: 'Local keyword research', text: 'Queries by district, service and language, with negative keywords to exclude wasted clicks.' },
          { title: 'Campaigns and ads', text: 'Structured Search and Performance Max campaigns, ads in French and Arabic, call and location extensions.' },
          { title: 'Conversion tracking', text: 'Forms, calls, WhatsApp clicks and directions measured in Google Ads and GA4.' },
          { title: 'Management and reporting', text: 'Bid and query optimisation, monthly report tied to cost per qualified enquiry.' },
        ],
        faqs: [
          ...commonFaqs('en', { service: 'Google Ads advertising', serviceShort: 'Google Ads', city: 'Rabat', proof: 'it structures campaigns by area of the metropolitan region, writes ads in French and Arabic, tracks calls and enquiries, and optimises for cost per qualified enquiry.' }),
          { question: 'What Google Ads budget should we plan in Rabat?', answer: 'It depends on your services, target areas and competition on your keywords. We estimate a starting budget from Google data, then adjust it based on the observed cost per enquiry; the media budget is paid directly to Google.' },
          { question: 'Can we target only Rabat, Salé or Temara?', answer: 'Yes. Geographic targeting can be limited to one city, a radius around your address or several areas with different ads and bids.' },
          { question: 'Do we need to come to Casablanca to work with you?', answer: 'No. Follow-up happens by video call; we come to Rabat for the kick-off or a presentation when useful.' },
        ],
        seo: {
          title: 'Google Ads agency in Rabat | Hooked Agency',
          description: 'Google Ads campaigns in Rabat, Salé and Temara: local keywords, ads in French and Arabic, call tracking and qualified enquiry reporting.',
        },
      },
      ar: {
        slug: 'وكالة-إعلانات-جوجل-الرباط',
        h1: 'وكالة إعلانات Google في الرباط',
        intro:
          'حملات Google Ads (البحث وPerformance Max وYouTube) لشركات الرباط وسلا وتمارة: كلمات مفتاحية محلية وإعلانات بالفرنسية والعربية وتتبع المكالمات والطلبات.',
        directAnswer:
          'تدير Hooked Agency حملات Google Ads لشركات الرباط انطلاقا من الدار البيضاء على بعد ساعة بالسيارة: البحث عن الكلمات المفتاحية المحلية وبنية الحملات والإعلانات بالفرنسية والعربية وإضافات الاتصال والموقع وتتبع التحويلات والمكالمات. وتحسن الحملات على أساس الطلبات المؤهلة وليس عدد النقرات.',
        aboutHooked:
          'Hooked Agency وكالة تسويق رقمي مقرها تكنوبارك الدار البيضاء. ترافق الشركات في الرباط وفي كل المغرب في Google Ads، مع فريق داخلي يجمع شراء الإعلانات وكتابتها وصفحات الهبوط وتتبع البيانات. لا مكتب لها في الرباط: محاور مخصص وعمل يومي عن بعد وتنقلات عندما يتطلب المشروع ذلك.',
        localContent:
          'الرباط عاصمة إدارية وجامعية: وزارات وسفارات ومنظمات دولية ومقرات مؤسسات عمومية ومدارس وجامعات خاصة ومصحات ومكاتب المهن الحرة، ضمن تجمع حضري يمتد إلى سلا وتمارة. وغالبا ما تكون عمليات البحث التجارية فيها دقيقة جدا («مصحة أسنان أكدال» و«مدرسة خاصة حي الرياض» و«مكتب محاماة الرباط») وتتم عبر الهاتف وتنتهي بمكالمة. لذلك تفصل الحملة الفعالة بين المناطق (أكدال وحي الرياض والسويسي وحسان وسلا وتمارة)، وتقيس المكالمات وطلبات الاتجاهات، وتتضمن إعلانات بالعربية عندما ينتظرها الزبائن. أما شركات تكنوبوليس الرباط سلا والمزودون الذين يجيبون على طلبات العروض فيحتاجون حملات بحث مركزة على استعلامات مهنية قليلة الحجم وعالية القيمة.',
        localSectors: [
          { title: 'الصحة والعيادات', text: 'حجز المواعيد للمصحات وأطباء الأسنان والعيادات مع تتبع المكالمات واحترام قواعد المهنة.' },
          { title: 'التعليم الخاص', text: 'حملات التسجيل للمدارس والجامعات الخاصة ومراكز التكوين في الفترات الأساسية.' },
          { title: 'الخدمات المهنية', text: 'المحامون والمحاسبون ومكاتب الدراسات: استعلامات دقيقة وطلبات مؤهلة.' },
          { title: 'العقار', text: 'مشاريع في حي الرياض والسويسي وتمارة: طلبات الزيارة وإعادة الاستهداف.' },
          { title: 'خدمات الشركات والتكنولوجيا', text: 'شركات تكنوبوليس ومزودو المؤسسات: بحث مهني مع LinkedIn كمكمل.' },
        ],
        localProblems: [
          { title: 'استهداف واسع جدا', text: 'الحملة التي تغطي كل المغرب أو كل التجمع الحضري تنفق على نقرات لن تتحول أبدا.' },
          { title: 'مكالمات غير مقاسة', text: 'كثير من الزبائن يتصلون مباشرة، ودون تتبع المكالمات تبدو الحملة بلا نتيجة.' },
          { title: 'كلمات مفتاحية عامة جدا', text: 'تجلب الاستعلامات الواسعة الباحثين عن عمل والطلبة والفضوليين بدل الزبائن.' },
          { title: 'إعلانات بالفرنسية فقط', text: 'يبحث جزء من الزبائن بالعربية ولا يرى إعلانا يخاطبه.' },
        ],
        localSolutions: [
          { title: 'بحث الكلمات المفتاحية المحلية', text: 'استعلامات حسب الحي والخدمة واللغة، وكلمات سلبية لاستبعاد النقرات غير المفيدة.' },
          { title: 'الحملات والإعلانات', text: 'حملات بحث وPerformance Max منظمة، وإعلانات بالفرنسية والعربية، وإضافات الاتصال والموقع.' },
          { title: 'تتبع التحويلات', text: 'الاستمارات والمكالمات ونقرات WhatsApp وطلبات الاتجاهات تقاس في Google Ads وGA4.' },
          { title: 'التدبير والتقارير', text: 'تحسين المزايدات والاستعلامات وتقرير شهري مرتبط بتكلفة الطلب المؤهل.' },
        ],
        faqs: [
          ...commonFaqs('ar', { service: 'إعلانات Google', serviceShort: 'لإعلانات Google', city: 'الرباط', proof: 'تبني الحملات حسب مناطق التجمع الحضري، وتكتب الإعلانات بالفرنسية والعربية، وتقيس المكالمات والطلبات، وتحسن الحملات على أساس تكلفة الطلب المؤهل.' }),
          { question: 'ما ميزانية Google Ads المطلوبة في الرباط؟', answer: 'ترتبط بخدماتكم والمناطق المستهدفة والمنافسة على كلماتكم المفتاحية. نقدر ميزانية انطلاق من بيانات Google ثم نعدلها حسب تكلفة الطلب الملاحظة، وتدفع الميزانية الإعلانية مباشرة إلى Google.' },
          { question: 'هل يمكن استهداف الرباط أو سلا أو تمارة فقط؟', answer: 'نعم. يمكن حصر الاستهداف الجغرافي في مدينة واحدة أو في دائرة حول عنوانكم أو في عدة مناطق بإعلانات ومزايدات مختلفة.' },
          { question: 'هل يجب التنقل إلى الدار البيضاء للعمل معكم؟', answer: 'لا. تتم المتابعة عبر مكالمات الفيديو، ونأتي إلى الرباط للانطلاق أو لعرض عندما يكون ذلك مفيدا.' },
        ],
        seo: {
          title: 'وكالة إعلانات Google في الرباط | Hooked Agency',
          description: 'حملات Google Ads في الرباط وسلا وتمارة: كلمات مفتاحية محلية وإعلانات بالفرنسية والعربية وتتبع المكالمات وتقارير حول الطلبات المؤهلة.',
        },
      },
    },
  },
]
