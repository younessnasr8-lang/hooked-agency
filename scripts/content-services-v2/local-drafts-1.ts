import { commonFaqs, FACTS, type LocalePage, type Loc, type Faq } from '../content-local-pages/types'

/**
 * Pages locales « service v2 × ville », vague 1 (BROUILLONS, à relire avant publication, qualityChecked = false).
 * Source de la sélection et des justifications : scripts/content-services-v2/cities-analysis.md, section 3.
 * Hooked Agency n’a qu’un seul bureau, au Technopark de Casablanca : ces pages ne prétendent jamais à une
 * implantation locale. L’équipe travaille à distance et se déplace depuis Casablanca quand le projet le demande.
 * Le tissu économique est décrit en termes généraux et vérifiables : les secteurs cités ne sont pas des clients.
 * Aucun chiffre, tarif, avis, client, partenariat ni classement. Aucune de ces pages n’a de volume local mesuré
 * (Keyword Planner, import du 10/12/2026) : publication seulement après mesure des mots-clés et relecture.
 * Langues de l’équipe (FACTS) : français, arabe, darija, anglais. Toute autre langue (espagnol…) passe par une
 * traduction professionnelle validée par le client : les textes ne promettent jamais l’inverse.
 */

type CityKey = 'marrakech' | 'rabat' | 'tanger'
type CitySlug = 'agence-marketing-rabat' | 'agence-marketing-marrakech' | 'agence-marketing-tanger' | 'agence-marketing-agadir' | 'agence-marketing-dakhla'

const CITY: Record<CityKey, Record<Loc, string>> = {
  marrakech: { fr: 'Marrakech', en: 'Marrakech', ar: 'مراكش' },
  rabat: { fr: 'Rabat', en: 'Rabat', ar: 'الرباط' },
  tanger: { fr: 'Tanger', en: 'Tangier', ar: 'طنجة' },
}

/** Présentation de Hooked : siège unique au Technopark, pas de bureau dans la ville, travail à distance et déplacements. */
function about(loc: Loc, city: CityKey, what: string): string {
  const c = CITY[city][loc]
  if (loc === 'fr')
    return `Hooked Agency est une agence marketing digital 360° basée au ${FACTS.fr.hq}. Elle n’a pas de bureau à ${c} : elle accompagne les entreprises de ${c} et de tout le Maroc en ${what}, avec une équipe interne qui réunit stratégie, design, développement web, production photo et vidéo, media buying, community management et suivi client. Le travail se fait à distance et en visioconférence au quotidien, et l’équipe se déplace depuis Casablanca jusqu’à ${c} quand le projet le demande : atelier de lancement, tournage, présentation.`
  if (loc === 'en')
    return `Hooked Agency is a 360° digital marketing agency based at the ${FACTS.en.hq}. It has no office in ${c}: it supports businesses in ${c} and across Morocco with ${what}, through an in-house team covering strategy, design, web development, photo and video production, media buying, community management and account management. Day-to-day work happens remotely and by video call, and the team travels from Casablanca to ${c} when the project requires it: kick-off workshop, shoot, presentation.`
  return `Hooked Agency وكالة تسويق رقمي 360° مقرها في ${FACTS.ar.hq}. ليس لها مكتب في ${c}: ترافق الشركات في ${c} وفي كل المغرب في ${what}، بفريق داخلي يجمع الاستراتيجية والتصميم وتطوير المواقع والتصوير الفوتوغرافي والفيديو وشراء الإعلانات وإدارة حسابات التواصل الاجتماعي ومتابعة العملاء. يتم العمل اليومي عن بعد وعبر مكالمات الفيديو، ويتنقل الفريق من الدار البيضاء إلى ${c} عندما يتطلب المشروع ذلك: ورشة انطلاق أو تصوير أو عرض.`
}

/** FAQ communes : la réponse « bureau » de commonFaqs est déjà honnête (Non, siège au Technopark de Casablanca). */
function faqs(loc: Loc, city: CityKey, service: string, serviceShort: string, proof: string): Faq[] {
  return commonFaqs(loc, { service, serviceShort, city: CITY[city][loc], proof })
}

export const LOCAL_DRAFTS_1: {
  service: string
  city: CitySlug
  justification: string
  fr: LocalePage
  en: LocalePage
  ar: LocalePage
}[] = [
  /* ------------------------------------------------------------------ */
  /* 1. Production audiovisuelle × Marrakech                             */
  /* ------------------------------------------------------------------ */
  {
    service: 'production-audiovisuelle',
    city: 'agence-marketing-marrakech',
    justification:
      'Un hôtel, un riad, un organisateur d’événements ou un promoteur de Marrakech cherche une équipe pour tourner sur place (film d’établissement, photos hôtelières, captation de congrès ou de séminaire) : intention distincte de la page nationale. La base montre la demande « agence + ville » la plus forte pour Marrakech, et « production audiovisuelle » comme « photographe professionnel » sont en tranche 100 – 1 000 au niveau national, avec un événementiel mesuré. Restent à mesurer : « production audiovisuelle Marrakech », « video production agency Marrakech », « photographe professionnel Marrakech ».',
    fr: {
      slug: 'production-audiovisuelle-marrakech',
      h1: 'Production audiovisuelle à Marrakech',
      intro:
        'Films de présentation d’hôtels et de riads, photographie hôtelière et culinaire, captation de congrès et de séminaires, films de programmes immobiliers : une équipe photo et vidéo interne qui se déplace depuis Casablanca pour tourner sur place à Marrakech.',
      directAnswer:
        'Hooked Agency, agence basée au Technopark de Casablanca, réalise à Marrakech des films d’établissement, des photos d’hôtels, de riads et de restaurants, des captations d’événements professionnels et des films de programmes immobiliers. Le photographe-vidéaste et le monteur font partie de l’équipe interne : le tournage est préparé à distance, l’équipe se déplace à Marrakech pour les prises de vue, puis les contenus sont montés et déclinés en plusieurs langues et formats pour votre site, vos pages de réservation, vos réseaux sociaux et vos campagnes.',
      aboutHooked: about('fr', 'marrakech', 'production audiovisuelle, photographie professionnelle, montage et diffusion des contenus'),
      localContent:
        'Marrakech est l’une des principales destinations touristiques du Maroc, pour le tourisme de loisirs comme pour le tourisme d’affaires. La ville réunit des hôtels, des riads et maisons d’hôtes dans la médina, des établissements dans la Palmeraie, l’Hivernage ou Guéliz, des restaurants et lieux de réception, et accueille de nombreux congrès, séminaires et événements d’entreprise. S’y ajoutent l’immobilier résidentiel et les résidences secondaires, ainsi que l’artisanat. Pour ces activités, l’image fait souvent la décision : un voyageur choisit un riad sur ses photos, un organisateur de séminaire compare des salles et des terrasses en vidéo, un acheteur étranger découvre un programme immobilier à distance. Tourner à Marrakech demande une préparation particulière : composer avec la lumière, filmer des espaces occupés sans déranger les clients, respecter l’intimité des patios et des chambres, et prévoir des versions pour une clientèle internationale. Comme Hooked n’a pas d’équipe sur place, nous préparons tout en amont à distance (liste de plans, horaires, personnes à filmer, autorisations), puis l’équipe vient de Casablanca pour un tournage concentré sur les journées prévues.',
      localSectors: [
        { title: 'Hôtels, riads et maisons d’hôtes', text: 'Film de présentation, visite des chambres et des espaces communs, photos pour le site et les pages de réservation, contenus courts pour les réseaux sociaux.' },
        { title: 'Restaurants et lieux de réception', text: 'Photos culinaires, ambiance de salle et de terrasse, vidéos courtes de l’équipe en cuisine et présentation des espaces privatisables.' },
        { title: 'Congrès, séminaires et événements', text: 'Captation multicaméra, interviews d’intervenants, photos de reportage et film récapitulatif pour les organisateurs et les entreprises.' },
        { title: 'Immobilier résidentiel', text: 'Films et photos de programmes, de villas et de résidences, pour présenter un bien à des acquéreurs marocains et étrangers qui ne peuvent pas toujours visiter.' },
        { title: 'Artisanat et boutiques', text: 'Portraits d’artisans, gestes de fabrication et photos de produits pour un site, un catalogue ou une boutique en ligne.' },
      ],
      localProblems: [
        { title: 'Des photos qui ne rendent pas justice à l’établissement', text: 'Des visuels anciens ou pris au téléphone sur les pages de réservation donnent une image en dessous de la réalité et pèsent sur le choix des voyageurs.' },
        { title: 'Un événement sans images exploitables', text: 'Un congrès ou un séminaire se termine sans film ni photos de qualité, alors que l’organisateur en a besoin pour sa communication et sa prochaine édition.' },
        { title: 'Tourner sans gêner les clients', text: 'Un hôtel ou un riad en activité ne peut pas fermer ses espaces : il faut planifier chaque prise de vue autour de l’occupation et du calme des lieux.' },
      ],
      localSolutions: [
        { title: 'Préparation à distance', text: 'Échange en visioconférence, photos et plans des lieux, liste de plans validée et planning heure par heure avant le déplacement de l’équipe.' },
        { title: 'Tournage concentré sur place', text: 'L’équipe interne se déplace depuis Casablanca pour les journées prévues, aux heures de lumière choisies et selon l’occupation de l’établissement.' },
        { title: 'Captation d’événements', text: 'Vidéo, photo et prise de son pendant l’événement, interviews à chaud, puis film récapitulatif et sélection de photos.' },
        { title: 'Montage et déclinaisons multilingues', text: 'Montage, sous-titres en français, en anglais et en arabe, formats horizontaux et verticaux pour le site, les réseaux sociaux et la publicité.' },
      ],
      faqs: [
        ...faqs(
          'fr',
          'marrakech',
          'La production audiovisuelle',
          'de production audiovisuelle',
          'le photographe-vidéaste et le monteur font partie de son équipe interne, qui prépare les tournages à distance puis se déplace depuis Casablanca pour filmer hôtels, riads, restaurants, événements et biens immobiliers, avant de monter et décliner les contenus sans sous-traitance.',
        ),
        {
          question: 'Quelle différence avec votre page nationale de production audiovisuelle ?',
          answer:
            'La page nationale présente l’ensemble de l’offre : films institutionnels, vidéos corporate, spots, photographie et motion design. Cette page répond aux besoins propres à Marrakech : établissements touristiques, lieux de réception, événements professionnels et immobilier, avec une organisation pensée pour une équipe qui vient de Casablanca.',
        },
        {
          question: 'Comment organisez-vous un tournage à Marrakech sans équipe sur place ?',
          answer:
            'Tout est préparé à distance : échange sur vos objectifs, photos et plans des lieux, liste de plans, horaires et personnes à filmer. Une fois ce plan validé par écrit, l’équipe se déplace depuis Casablanca pour les journées de tournage prévues. Si un repérage physique est nécessaire, il est prévu dans la proposition.',
        },
        {
          question: 'Pouvez-vous tourner dans un hôtel ou un riad en activité ?',
          answer:
            'Oui. Nous planifions les prises de vue avec vous selon l’occupation, en privilégiant les chambres libres et les moments calmes. Les clients ou employés qui apparaissent à l’image donnent leur accord, et les espaces privés ne sont filmés qu’avec votre autorisation.',
        },
        {
          question: 'Pouvez-vous couvrir un congrès ou un séminaire à Marrakech ?',
          answer:
            'Oui, à condition de réserver les dates suffisamment tôt pour organiser le déplacement de l’équipe. Nous préparons avec l’organisateur le déroulé, les moments clés et les interviews, puis livrons photos et film récapitulatif selon le calendrier fixé dans la proposition.',
        },
        {
          question: 'Les prises de vue par drone sont-elles possibles à Marrakech ?',
          answer:
            'Elles sont soumises aux autorisations requises au Maroc, qui dépendent notamment du lieu de tournage. Nous n’intégrons le drone au planning qu’une fois ces autorisations obtenues ; à défaut, nous proposons d’autres prises de vue, comme des plans depuis une terrasse.',
        },
        {
          question: 'Comment est fixé le budget d’une production à Marrakech ?',
          answer:
            'Il dépend du nombre de jours de tournage, des lieux, des intervenants, du nombre de versions à livrer et des frais de déplacement de l’équipe depuis Casablanca, qui sont indiqués clairement. Hooked Agency établit un devis détaillé après un échange sur votre projet.',
        },
      ],
      seo: {
        title: 'Production audiovisuelle à Marrakech | Hooked Agency',
        description:
          'Production audiovisuelle à Marrakech : films d’hôtels et de riads, photos, captation de congrès et immobilier. Équipe interne qui se déplace depuis Casablanca.',
      },
    },
    en: {
      slug: 'audiovisual-production-marrakech',
      h1: 'Audiovisual production in Marrakech',
      intro:
        'Hotel and riad presentation films, hospitality and food photography, conference and seminar coverage, real estate films: an in-house photo and video team that travels from Casablanca to shoot on location in Marrakech.',
      directAnswer:
        'Hooked Agency, an agency based at Casablanca Technopark, produces property films, hotel, riad and restaurant photography, business event coverage and real estate development films in Marrakech. The photo and video specialist and the editor are part of the in-house team: the shoot is prepared remotely, the team travels to Marrakech for filming, then the content is edited and adapted into several languages and formats for your website, booking pages, social media and campaigns.',
      aboutHooked: about('en', 'marrakech', 'audiovisual production, professional photography, editing and content distribution'),
      localContent:
        'Marrakech is one of Morocco’s main tourist destinations, for leisure and business travel alike. The city is home to hotels, riads and guesthouses in the medina, properties in the Palmeraie, Hivernage and Gueliz, restaurants and event venues, and it hosts many conferences, seminars and corporate events. Add to this residential real estate and second homes, as well as crafts. In these businesses, images often drive the decision: a traveller picks a riad from its photos, a seminar organiser compares rooms and terraces on video, an overseas buyer discovers a development remotely. Shooting in Marrakech requires specific preparation: working with the light, filming occupied spaces without disturbing guests, respecting the privacy of patios and rooms, and planning versions for an international clientele. Since Hooked has no team on site, we prepare everything remotely beforehand (shot list, timing, people to film, permits), then the team comes from Casablanca for a focused shoot on the planned days.',
      localSectors: [
        { title: 'Hotels, riads and guesthouses', text: 'Presentation film, room and common area tours, photos for your website and booking pages, short content for social media.' },
        { title: 'Restaurants and event venues', text: 'Food photography, dining room and terrace atmosphere, short videos of the kitchen team and presentation of private-hire spaces.' },
        { title: 'Conferences, seminars and events', text: 'Multi-camera coverage, speaker interviews, reportage photos and a recap film for organisers and companies.' },
        { title: 'Residential real estate', text: 'Films and photos of developments, villas and residences, to present a property to Moroccan and overseas buyers who cannot always visit.' },
        { title: 'Crafts and boutiques', text: 'Portraits of artisans, making-of footage and product photos for a website, catalogue or online store.' },
      ],
      localProblems: [
        { title: 'Photos that do not do the property justice', text: 'Old or phone-shot visuals on booking pages present the property below its real standard and weigh on travellers’ choices.' },
        { title: 'An event with no usable footage', text: 'A conference or seminar ends without quality film or photos, while the organiser needs them for communication and the next edition.' },
        { title: 'Shooting without disturbing guests', text: 'A hotel or riad in operation cannot close its spaces: every shot must be planned around occupancy and the calm of the place.' },
      ],
      localSolutions: [
        { title: 'Remote preparation', text: 'Video call, photos and floor plans of the venue, approved shot list and an hour-by-hour schedule before the team travels.' },
        { title: 'Focused on-location shoot', text: 'The in-house team travels from Casablanca for the planned days, at the chosen light and around the property’s occupancy.' },
        { title: 'Event coverage', text: 'Video, photo and sound recording during the event, on-the-spot interviews, then a recap film and a photo selection.' },
        { title: 'Editing and multilingual versions', text: 'Editing, subtitles in French, English and Arabic, horizontal and vertical formats for the website, social media and advertising.' },
      ],
      faqs: [
        ...faqs(
          'en',
          'marrakech',
          'Audiovisual production',
          'audiovisual production',
          'the photo and video specialist and the editor are part of its in-house team, which prepares shoots remotely, then travels from Casablanca to film hotels, riads, restaurants, events and properties, before editing and adapting the content without subcontracting.',
        ),
        {
          question: 'How does this page differ from your national audiovisual production page?',
          answer:
            'The national page presents the full offer: corporate films, company videos, commercials, photography and motion design. This page addresses needs specific to Marrakech: hospitality businesses, event venues, business events and real estate, with an organisation designed for a team coming from Casablanca.',
        },
        {
          question: 'How do you organise a shoot in Marrakech without a local team?',
          answer:
            'Everything is prepared remotely: a discussion of your goals, photos and floor plans of the venue, a shot list, timing and people to film. Once this plan is approved in writing, the team travels from Casablanca for the planned shooting days. If a physical scouting visit is needed, it is included in the proposal.',
        },
        {
          question: 'Can you shoot in a hotel or riad that is open to guests?',
          answer:
            'Yes. We plan shots with you around occupancy, favouring unoccupied rooms and quiet moments. Guests or staff who appear on camera give their consent, and private spaces are only filmed with your permission.',
        },
        {
          question: 'Can you cover a conference or seminar in Marrakech?',
          answer:
            'Yes, provided the dates are booked early enough to organise the team’s travel. We prepare the running order, key moments and interviews with the organiser, then deliver photos and a recap film according to the schedule set in the proposal.',
        },
        {
          question: 'Is drone footage possible in Marrakech?',
          answer:
            'It is subject to the permits required in Morocco, which depend in particular on the location. We only add the drone to the schedule once those permits are obtained; otherwise, we suggest alternative shots, such as views from a rooftop terrace.',
        },
        {
          question: 'How is the budget for a production in Marrakech set?',
          answer:
            'It depends on the number of shooting days, locations, participants, the number of versions to deliver and the team’s travel costs from Casablanca, which are stated clearly. Hooked Agency provides a detailed quote after discussing your project.',
        },
      ],
      seo: {
        title: 'Audiovisual production in Marrakech | Hooked Agency',
        description:
          'Audiovisual production in Marrakech: hotel and riad films, photography, conference coverage and real estate. In-house team travelling from Casablanca.',
      },
    },
    ar: {
      slug: 'الإنتاج-السمعي-البصري-مراكش',
      h1: 'الإنتاج السمعي البصري في مراكش',
      intro:
        'أفلام تعريفية بالفنادق والرياضات، وتصوير فندقي وتصوير للأطباق، وتغطية المؤتمرات والملتقيات، وأفلام المشاريع العقارية: فريق داخلي للتصوير الفوتوغرافي والفيديو يتنقل من الدار البيضاء للتصوير في عين المكان بمراكش.',
      directAnswer:
        'تنجز Hooked Agency، الوكالة التي يوجد مقرها في تكنوبارك الدار البيضاء، في مراكش أفلاما تعريفية بالمؤسسات، وصورا للفنادق والرياضات والمطاعم، وتغطية للفعاليات المهنية، وأفلاما للمشاريع العقارية. المصور ومختص المونتاج جزء من الفريق الداخلي: يحضر التصوير عن بعد، ثم يتنقل الفريق إلى مراكش للتصوير، وبعدها يتم المونتاج وإعداد نسخ بعدة لغات وصيغ لموقعك وصفحات الحجز ووسائل التواصل الاجتماعي وحملاتك الإعلانية.',
      aboutHooked: about('ar', 'marrakech', 'الإنتاج السمعي البصري والتصوير الفوتوغرافي الاحترافي والمونتاج ونشر المحتوى'),
      localContent:
        'مراكش من أبرز الوجهات السياحية في المغرب، سواء للسياحة الترفيهية أو لسياحة الأعمال. تضم المدينة فنادق ورياضات ودور ضيافة في المدينة العتيقة، ومؤسسات في النخيل والحي الشتوي وجليز، ومطاعم وفضاءات استقبال، وتحتضن كثيرا من المؤتمرات والملتقيات والفعاليات المهنية. ويضاف إلى ذلك العقار السكني والإقامات الثانوية والصناعة التقليدية. في هذه الأنشطة تصنع الصورة القرار في كثير من الأحيان: يختار المسافر رياضا من صوره، ويقارن منظم الملتقى بين القاعات والشرفات عبر الفيديو، ويكتشف المشتري الأجنبي المشروع العقاري عن بعد. ويتطلب التصوير في مراكش تحضيرا خاصا: التعامل مع الضوء، وتصوير فضاءات مشغولة دون إزعاج النزلاء، واحترام خصوصية الأفنية والغرف، وإعداد نسخ لزبناء دوليين. ولأن Hooked لا تتوفر على فريق في المدينة، نحضر كل شيء مسبقا عن بعد (قائمة اللقطات والتوقيت والأشخاص الذين سيتم تصويرهم والتراخيص)، ثم يأتي الفريق من الدار البيضاء لتصوير مركز في الأيام المحددة.',
      localSectors: [
        { title: 'الفنادق والرياضات ودور الضيافة', text: 'فيلم تعريفي وجولة في الغرف والفضاءات المشتركة وصور للموقع وصفحات الحجز ومحتوى قصير لوسائل التواصل الاجتماعي.' },
        { title: 'المطاعم وفضاءات الاستقبال', text: 'تصوير الأطباق وأجواء القاعة والشرفة وفيديوهات قصيرة لفريق المطبخ وتقديم الفضاءات المتاحة للحجز الخاص.' },
        { title: 'المؤتمرات والملتقيات والفعاليات', text: 'تغطية بعدة كاميرات ومقابلات مع المتدخلين وصور ريبورتاج وفيلم ملخص للمنظمين والشركات.' },
        { title: 'العقار السكني', text: 'أفلام وصور للمشاريع والفيلات والإقامات لتقديم العقار لمشترين مغاربة وأجانب لا يستطيعون الزيارة دائما.' },
        { title: 'الصناعة التقليدية والمتاجر', text: 'بورتريهات للحرفيين ومراحل الصنع وصور المنتجات لموقع أو كتالوج أو متجر إلكتروني.' },
      ],
      localProblems: [
        { title: 'صور لا تنصف المؤسسة', text: 'صور قديمة أو ملتقطة بالهاتف على صفحات الحجز تعطي صورة أقل من الواقع وتؤثر على اختيار المسافرين.' },
        { title: 'فعالية بدون صور قابلة للاستعمال', text: 'ينتهي المؤتمر أو الملتقى دون فيلم أو صور جيدة، بينما يحتاجها المنظم لتواصله وللدورة المقبلة.' },
        { title: 'التصوير دون إزعاج النزلاء', text: 'لا يستطيع فندق أو رياض مفتوح للنزلاء إغلاق فضاءاته: يجب برمجة كل لقطة حسب نسبة الإشغال وهدوء المكان.' },
      ],
      localSolutions: [
        { title: 'تحضير عن بعد', text: 'مكالمة فيديو وصور ومخططات للمكان وقائمة لقطات مصادق عليها وبرنامج مفصل بالساعة قبل تنقل الفريق.' },
        { title: 'تصوير مركز في عين المكان', text: 'يتنقل الفريق الداخلي من الدار البيضاء في الأيام المحددة، في أوقات الضوء المختارة وحسب إشغال المؤسسة.' },
        { title: 'تغطية الفعاليات', text: 'تصوير بالفيديو والصور وتسجيل الصوت خلال الفعالية ومقابلات فورية، ثم فيلم ملخص ومجموعة صور مختارة.' },
        { title: 'مونتاج ونسخ متعددة اللغات', text: 'مونتاج وترجمة نصية بالفرنسية والإنجليزية والعربية، وصيغ أفقية وعمودية للموقع ووسائل التواصل والإعلانات.' },
      ],
      faqs: [
        ...faqs(
          'ar',
          'marrakech',
          'الإنتاج السمعي البصري',
          'إنتاج سمعي بصري',
          'المصور ومختص المونتاج جزء من فريقها الداخلي الذي يحضر التصوير عن بعد ثم يتنقل من الدار البيضاء لتصوير الفنادق والرياضات والمطاعم والفعاليات والعقارات، قبل المونتاج وإعداد النسخ دون مناولة.',
        ),
        {
          question: 'ما الفرق بين هذه الصفحة والصفحة الوطنية للإنتاج السمعي البصري؟',
          answer:
            'تعرض الصفحة الوطنية العرض الكامل: أفلام مؤسساتية وفيديوهات للشركات وإعلانات وتصوير فوتوغرافي وموشن ديزاين. أما هذه الصفحة فتجيب عن حاجيات خاصة بمراكش: المؤسسات السياحية وفضاءات الاستقبال والفعاليات المهنية والعقار، بتنظيم يناسب فريقا قادما من الدار البيضاء.',
        },
        {
          question: 'كيف تنظمون التصوير في مراكش دون فريق في المدينة؟',
          answer:
            'يحضر كل شيء عن بعد: مناقشة أهدافك وصور ومخططات المكان وقائمة اللقطات والتوقيت والأشخاص الذين سيظهرون. بعد المصادقة الكتابية على هذه الخطة، يتنقل الفريق من الدار البيضاء في أيام التصوير المحددة. وإذا كانت المعاينة الميدانية ضرورية، يتم التنصيص عليها في العرض.',
        },
        {
          question: 'هل يمكنكم التصوير في فندق أو رياض مفتوح للنزلاء؟',
          answer:
            'نعم. نبرمج اللقطات معك حسب نسبة الإشغال، مع تفضيل الغرف الشاغرة وأوقات الهدوء. يوافق النزلاء أو المستخدمون الذين يظهرون في الصور مسبقا، ولا يتم تصوير الفضاءات الخاصة إلا بإذنك.',
        },
        {
          question: 'هل يمكنكم تغطية مؤتمر أو ملتقى في مراكش؟',
          answer:
            'نعم، بشرط حجز التواريخ مبكرا بما يكفي لتنظيم تنقل الفريق. نحضر مع المنظم البرنامج واللحظات الأساسية والمقابلات، ثم نسلم الصور والفيلم الملخص حسب الجدول الزمني المحدد في العرض.',
        },
        {
          question: 'هل التصوير بالطائرة المسيرة ممكن في مراكش؟',
          answer:
            'يخضع للتراخيص المطلوبة في المغرب، والتي تتوقف خصوصا على مكان التصوير. لا ندرج الطائرة المسيرة في البرنامج إلا بعد الحصول على هذه التراخيص، وإلا نقترح لقطات بديلة مثل التصوير من سطح أو شرفة.',
        },
        {
          question: 'كيف تحدد ميزانية الإنتاج في مراكش؟',
          answer:
            'تتوقف على عدد أيام التصوير والأماكن والمتدخلين وعدد النسخ المطلوبة ومصاريف تنقل الفريق من الدار البيضاء، والتي تذكر بوضوح. تعد Hooked Agency عرض سعر مفصلا بعد مناقشة مشروعك.',
        },
      ],
      seo: {
        title: 'الإنتاج السمعي البصري في مراكش | Hooked Agency',
        description:
          'إنتاج سمعي بصري في مراكش: أفلام الفنادق والرياضات وتصوير احترافي وتغطية المؤتمرات والعقار، بفريق داخلي يتنقل من الدار البيضاء للتصوير في عين المكان.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 2. Génération de leads × Rabat                                      */
  /* ------------------------------------------------------------------ */
  {
    service: 'agence-generation-leads',
    city: 'agence-marketing-rabat',
    justification:
      'Écoles supérieures, cliniques, cabinets de conseil et promoteurs de Rabat veulent des demandes qualifiées (inscriptions, rendez-vous, rendez-vous B2B) en français et en arabe : intention différente de la page SEO Rabat (visibilité) et de la page nationale (méthode générale). La base compte 7 requêtes Rabat en tranche 100 – 1 000 et « génération leads » est en 100 – 1 000 au niveau national. Restent à mesurer : « génération de leads Rabat », « lead generation agency Rabat ».',
    fr: {
      slug: 'agence-generation-leads-rabat',
      h1: 'Agence de génération de leads à Rabat',
      intro:
        'Des demandes d’inscription, de rendez-vous et de devis qualifiées pour les écoles, cliniques, cabinets de conseil et promoteurs de Rabat, avec des campagnes en français et en arabe pensées pour un public exigeant et des décisions souvent longues.',
      directAnswer:
        'Hooked Agency, agence basée au Technopark de Casablanca, conçoit des dispositifs de génération de leads pour les organisations de Rabat et de son agglomération : écoles et organismes de formation, établissements de santé, cabinets de conseil et prestataires B2B, promoteurs immobiliers. Campagnes Google, Meta et LinkedIn en français et en arabe, landing pages, formulaires et WhatsApp, puis qualification et transmission des demandes à vos équipes. Le pilotage se fait à distance, avec des ateliers à Rabat quand ils sont utiles.',
      aboutHooked: about('fr', 'rabat', 'génération de leads B2B et B2C, campagnes d’acquisition et suivi des demandes'),
      localContent:
        'Rabat est la capitale administrative du Maroc : ministères, établissements publics, représentations diplomatiques et organisations internationales y sont installés, avec autour d’eux un tissu de cabinets de conseil, de bureaux d’études et de prestataires, notamment à Agdal, Hay Riad et Souissi. La ville compte aussi des universités et des écoles supérieures, des cliniques et un pôle d’offshoring et de services du côté de la Technopolis de Rabat-Salé. Le public de l’agglomération, de Rabat à Salé et Témara, est très souvent bilingue, parfois trilingue, et compare longuement avant de s’engager. Cela change la façon de générer des leads : une école prépare ses inscriptions des mois à l’avance, une clinique doit communiquer dans le respect des règles déontologiques des professions de santé, un cabinet vend à des décideurs qui consultent plusieurs prestataires. Précision importante : les achats publics passent par des procédures d’appel d’offres, et la génération de leads n’est pas le bon levier pour y accéder. Elle sert en revanche les organisations qui s’adressent aux étudiants, aux patients, aux particuliers et aux entreprises privées de la ville.',
      localSectors: [
        { title: 'Enseignement supérieur', text: 'Demandes d’information, inscriptions aux journées portes ouvertes et candidatures pour les écoles et établissements privés, en français et en arabe.' },
        { title: 'Formation continue des cadres', text: 'Demandes de programme et rendez-vous de conseil pour les formations certifiantes et les cycles destinés aux cadres et professionnels.' },
        { title: 'Santé', text: 'Prises de rendez-vous en ligne et par WhatsApp pour cliniques et centres, dans le respect des règles de communication applicables aux professions de santé.' },
        { title: 'Conseil et services B2B', text: 'Campagnes LinkedIn et Google vers les décideurs d’entreprises privées, contenus d’expertise et prise de rendez-vous qualifiés.' },
        { title: 'Immobilier', text: 'Demandes de visite et de documentation pour des programmes à Rabat, Salé ou Témara, avec qualification du projet et du financement.' },
      ],
      localProblems: [
        { title: 'Un public bilingue et exigeant', text: 'Des campagnes en une seule langue laissent de côté une partie de la cible, et un message trop commercial fait fuir un public habitué à comparer.' },
        { title: 'Des décisions longues', text: 'Inscriptions préparées des mois à l’avance, décisions B2B à plusieurs : sans relance ni contenu utile, la demande se perd avant la décision.' },
        { title: 'Des demandes dispersées', text: 'Formulaires, appels, e-mails et messages WhatsApp arrivent par des canaux différents, sans suivi commun ni délai de rappel maîtrisé.' },
      ],
      localSolutions: [
        { title: 'Campagnes en français et en arabe', text: 'Messages, annonces et landing pages rédigés pour chaque langue et chaque cible, plutôt que traduits mot à mot.' },
        { title: 'Calendrier aligné sur vos décisions', text: 'Campagnes programmées selon les périodes d’inscription, les cycles budgétaires de vos clients B2B ou le lancement de vos programmes.' },
        { title: 'Qualification et prise de rendez-vous', text: 'Questions de qualification, agenda en ligne, bouton WhatsApp suivi et transmission immédiate à la bonne personne.' },
        { title: 'Suivi jusqu’à l’inscription ou au rendez-vous', text: 'Statut de chaque demande remonté depuis votre CRM ou un tableau partagé, pour optimiser les campagnes sur les résultats réels.' },
      ],
      faqs: [
        ...faqs(
          'fr',
          'rabat',
          'La génération de leads',
          'de génération de leads',
          'elle conçoit les pages, produit les créations et pilote en interne des campagnes Google, Meta et LinkedIn en français et en arabe, avec des ateliers à Rabat quand le projet le demande et un suivi à distance au quotidien.',
        ),
        {
          question: 'Quelle différence avec votre page nationale et votre page SEO à Rabat ?',
          answer:
            'La page nationale décrit notre méthode pour tout le Maroc. Le SEO à Rabat travaille la visibilité sur Google dans la durée. Cette page porte sur la production de demandes qualifiées (inscriptions, rendez-vous, devis) pour les organisations de Rabat, avec des campagnes bilingues et un suivi jusqu’au résultat.',
        },
        {
          question: 'Peut-on cibler Rabat, Salé et Témara séparément ?',
          answer:
            'Oui. Google Ads et Meta permettent de cibler des zones précises ou un rayon autour d’une adresse. Nous définissons les zones avec vous selon le public que vous pouvez réellement servir, et adaptons les messages si nécessaire.',
        },
        {
          question: 'Quand lancer les campagnes d’une école ou d’un organisme de formation ?',
          answer:
            'Bien avant les périodes d’inscription, car les familles et les étudiants comparent pendant plusieurs mois. Nous construisons un calendrier avec une phase d’information (journées portes ouvertes, brochures, rendez-vous), puis une phase de candidature, et suivons chaque demande jusqu’à l’inscription.',
        },
        {
          question: 'Une clinique peut-elle faire de la génération de leads ?',
          answer:
            'Oui, pour faciliter la prise de rendez-vous et l’information des patients, mais dans le respect des règles déontologiques applicables aux professions de santé et des politiques publicitaires des plateformes. Nous validons avec l’établissement chaque message, sans promesse de résultat médical.',
        },
        {
          question: 'Les données des prospects sont-elles protégées ?',
          answer:
            'Les campagnes tournent sur vos comptes et les contacts arrivent dans vos outils. Leur collecte et leur usage respectent la loi 09-08 sur la protection des données personnelles : information des personnes, consentement et déclarations auprès de la CNDP lorsqu’elles sont nécessaires.',
        },
        {
          question: 'Comment est fixé le budget ?',
          answer:
            'Il dépend de votre cible, des langues, des canaux, de la concurrence sur vos requêtes et du nombre de pages à créer. Après un diagnostic, Hooked Agency remet un devis détaillé ; le budget média est payé directement aux plateformes depuis vos comptes.',
        },
      ],
      seo: {
        title: 'Agence génération de leads à Rabat | Hooked Agency',
        description:
          'Génération de leads à Rabat pour écoles, cliniques, conseil et immobilier : campagnes en français et en arabe, qualification et suivi jusqu’au rendez-vous.',
      },
    },
    en: {
      slug: 'lead-generation-agency-rabat',
      h1: 'Lead generation agency in Rabat',
      intro:
        'Qualified enrolment, appointment and quote requests for schools, clinics, consulting firms and property developers in Rabat, with French and Arabic campaigns built for a demanding audience and often long decisions.',
      directAnswer:
        'Hooked Agency, an agency based at Casablanca Technopark, builds lead generation systems for organisations in Rabat and its metropolitan area: schools and training providers, healthcare facilities, consulting firms and B2B service providers, property developers. Google, Meta and LinkedIn campaigns in French and Arabic, landing pages, forms and WhatsApp, then qualification and hand-off of requests to your teams. Management happens remotely, with workshops in Rabat when they are useful.',
      aboutHooked: about('en', 'rabat', 'B2B and B2C lead generation, acquisition campaigns and lead tracking'),
      localContent:
        'Rabat is Morocco’s administrative capital: ministries, public institutions, embassies and international organisations are based there, surrounded by consulting firms, engineering offices and service providers, particularly in Agdal, Hay Riad and Souissi. The city also has universities and higher education schools, clinics, and an offshoring and services hub around Technopolis Rabat-Salé. The audience across the metropolitan area, from Rabat to Salé and Temara, is very often bilingual, sometimes trilingual, and compares carefully before committing. This changes how leads are generated: a school prepares its enrolment months in advance, a clinic must communicate within the ethical rules of the healthcare professions, a consulting firm sells to decision-makers who consult several providers. One important point: public purchasing goes through tender procedures, and lead generation is not the right lever to access it. It does serve organisations that address students, patients, individuals and private companies in the city.',
      localSectors: [
        { title: 'Higher education', text: 'Information requests, open-day sign-ups and applications for private schools and institutions, in French and Arabic.' },
        { title: 'Executive education', text: 'Programme requests and advisory meetings for certifying courses and programmes aimed at managers and professionals.' },
        { title: 'Healthcare', text: 'Online and WhatsApp appointment booking for clinics and centres, within the communication rules that apply to healthcare professions.' },
        { title: 'Consulting and B2B services', text: 'LinkedIn and Google campaigns aimed at private-sector decision-makers, expert content and qualified meeting booking.' },
        { title: 'Real estate', text: 'Viewing and brochure requests for developments in Rabat, Salé or Temara, with project and financing qualification.' },
      ],
      localProblems: [
        { title: 'A bilingual, demanding audience', text: 'Single-language campaigns leave part of the target out, and an overly salesy message puts off an audience used to comparing.' },
        { title: 'Long decisions', text: 'Enrolment prepared months ahead, B2B decisions made by several people: without follow-up and useful content, the request is lost before the decision.' },
        { title: 'Scattered requests', text: 'Forms, calls, emails and WhatsApp messages arrive through different channels, with no shared tracking or controlled call-back time.' },
      ],
      localSolutions: [
        { title: 'Campaigns in French and Arabic', text: 'Messages, ads and landing pages written for each language and audience, rather than translated word for word.' },
        { title: 'A calendar aligned with your decisions', text: 'Campaigns scheduled around enrolment periods, your B2B clients’ budget cycles or the launch of your programmes.' },
        { title: 'Qualification and booking', text: 'Qualification questions, online booking, a tracked WhatsApp button and immediate hand-off to the right person.' },
        { title: 'Tracking up to enrolment or meeting', text: 'Each request’s status fed back from your CRM or a shared sheet, so campaigns optimise on real outcomes.' },
      ],
      faqs: [
        ...faqs(
          'en',
          'rabat',
          'Lead generation',
          'lead generation',
          'it designs the pages, produces the creatives and runs Google, Meta and LinkedIn campaigns in French and Arabic in-house, with workshops in Rabat when the project requires it and remote day-to-day management.',
        ),
        {
          question: 'How does this page differ from your national page and your SEO page for Rabat?',
          answer:
            'The national page describes our method for all of Morocco. SEO in Rabat builds visibility on Google over time. This page is about generating qualified requests (enrolments, appointments, quotes) for Rabat organisations, with bilingual campaigns and tracking up to the outcome.',
        },
        {
          question: 'Can we target Rabat, Salé and Temara separately?',
          answer:
            'Yes. Google Ads and Meta allow targeting specific areas or a radius around an address. We define the areas with you based on the audience you can actually serve, and adapt the messages where needed.',
        },
        {
          question: 'When should a school or training provider launch its campaigns?',
          answer:
            'Well before enrolment periods, because families and students compare for several months. We build a calendar with an information phase (open days, brochures, meetings), then an application phase, and track each request through to enrolment.',
        },
        {
          question: 'Can a clinic use lead generation?',
          answer:
            'Yes, to make appointment booking and patient information easier, but within the ethical rules that apply to healthcare professions and the platforms’ advertising policies. We approve every message with the facility, with no promise of medical outcome.',
        },
        {
          question: 'Is prospects’ data protected?',
          answer:
            'Campaigns run on your accounts and contacts land in your tools. Collection and use comply with Moroccan law 09-08 on personal data protection: informing people, consent and CNDP declarations where required.',
        },
        {
          question: 'How is the budget set?',
          answer:
            'It depends on your target, languages, channels, competition on your queries and the number of pages to build. After a diagnosis, Hooked Agency provides a detailed quote; ad spend is paid directly to the platforms from your accounts.',
        },
      ],
      seo: {
        title: 'Lead generation agency in Rabat | Hooked Agency',
        description:
          'Lead generation in Rabat for schools, clinics, consulting and real estate: French and Arabic campaigns, qualification and tracking up to the appointment.',
      },
    },
    ar: {
      slug: 'وكالة-توليد-العملاء-المحتملين-الرباط',
      h1: 'وكالة توليد العملاء المحتملين في الرباط',
      intro:
        'طلبات تسجيل ومواعيد وعروض أسعار مؤهلة للمدارس والمصحات ومكاتب الاستشارة والمنعشين العقاريين في الرباط، بحملات بالفرنسية والعربية مصممة لجمهور متطلب وقرارات تأخذ وقتا في الغالب.',
      directAnswer:
        'تصمم Hooked Agency، الوكالة التي يوجد مقرها في تكنوبارك الدار البيضاء، منظومات لتوليد العملاء المحتملين للمؤسسات في الرباط وضواحيها: المدارس ومؤسسات التكوين، والمؤسسات الصحية، ومكاتب الاستشارة ومقدمي الخدمات للشركات، والمنعشين العقاريين. حملات Google وMeta وLinkedIn بالفرنسية والعربية، وصفحات هبوط ونماذج وواتساب، ثم تأهيل الطلبات وتسليمها لفرقك. تتم المتابعة عن بعد، مع ورشات في الرباط عندما تكون مفيدة.',
      aboutHooked: about('ar', 'rabat', 'توليد العملاء المحتملين للشركات والأفراد وحملات الاستقطاب وتتبع الطلبات'),
      localContent:
        'الرباط هي العاصمة الإدارية للمغرب: توجد فيها الوزارات والمؤسسات العمومية والتمثيليات الدبلوماسية والمنظمات الدولية، ومن حولها نسيج من مكاتب الاستشارة ومكاتب الدراسات ومقدمي الخدمات، خصوصا في أكدال وحي الرياض والسويسي. وتضم المدينة أيضا جامعات ومدارس عليا ومصحات، وقطبا للأوفشورينغ والخدمات في تكنوبوليس الرباط سلا. جمهور المنطقة، من الرباط إلى سلا وتمارة، مزدوج اللغة في الغالب وأحيانا ثلاثي اللغة، ويقارن طويلا قبل أن يلتزم. وهذا يغير طريقة توليد العملاء المحتملين: تحضر المدرسة للتسجيلات قبل أشهر، وعلى المصحة أن تتواصل في احترام القواعد الأخلاقية للمهن الصحية، ويبيع مكتب الاستشارة لأصحاب قرار يستشيرون عدة مقدمي خدمات. ملاحظة مهمة: تمر المشتريات العمومية عبر مساطر طلبات العروض، وتوليد العملاء المحتملين ليس الوسيلة المناسبة للوصول إليها. لكنه يخدم المؤسسات التي تتوجه إلى الطلبة والمرضى والأفراد والشركات الخاصة في المدينة.',
      localSectors: [
        { title: 'التعليم العالي', text: 'طلبات معلومات وتسجيل في الأيام المفتوحة وترشيحات للمدارس والمؤسسات الخاصة، بالفرنسية والعربية.' },
        { title: 'التكوين المستمر للأطر', text: 'طلبات برامج ومواعيد استشارة للتكوينات المعتمدة والبرامج الموجهة للأطر والمهنيين.' },
        { title: 'الصحة', text: 'حجز مواعيد عبر الإنترنت وواتساب للمصحات والمراكز، مع احترام قواعد التواصل الخاصة بالمهن الصحية.' },
        { title: 'الاستشارة وخدمات الشركات', text: 'حملات LinkedIn وGoogle موجهة لأصحاب القرار في الشركات الخاصة، مع محتوى خبرة وحجز مواعيد مؤهلة.' },
        { title: 'العقار', text: 'طلبات زيارة ووثائق لمشاريع في الرباط أو سلا أو تمارة، مع تأهيل المشروع وطريقة التمويل.' },
      ],
      localProblems: [
        { title: 'جمهور مزدوج اللغة ومتطلب', text: 'الحملات بلغة واحدة تستبعد جزءا من الفئة المستهدفة، والرسالة التجارية المبالغ فيها تنفر جمهورا معتادا على المقارنة.' },
        { title: 'قرارات تأخذ وقتا', text: 'تسجيلات تحضر قبل أشهر وقرارات لدى الشركات يتخذها عدة أشخاص: بدون متابعة ومحتوى مفيد يضيع الطلب قبل القرار.' },
        { title: 'طلبات متفرقة', text: 'تصل النماذج والمكالمات والرسائل الإلكترونية ورسائل واتساب عبر قنوات مختلفة، دون تتبع مشترك أو أجل محدد لإعادة الاتصال.' },
      ],
      localSolutions: [
        { title: 'حملات بالفرنسية والعربية', text: 'رسائل وإعلانات وصفحات هبوط مكتوبة لكل لغة ولكل فئة، بدل الترجمة الحرفية.' },
        { title: 'جدول زمني يوافق قراراتك', text: 'حملات مبرمجة حسب فترات التسجيل أو الدورات الميزانياتية لعملائك من الشركات أو إطلاق برامجك.' },
        { title: 'التأهيل وحجز المواعيد', text: 'أسئلة تأهيل وحجز مواعيد عبر الإنترنت وزر واتساب متتبع وتسليم فوري للشخص المناسب.' },
        { title: 'تتبع حتى التسجيل أو الموعد', text: 'إرجاع حالة كل طلب من نظام إدارة العملاء أو جدول مشترك، لتحسين الحملات على أساس النتائج الفعلية.' },
      ],
      faqs: [
        ...faqs(
          'ar',
          'rabat',
          'توليد العملاء المحتملين',
          'توليد العملاء المحتملين',
          'تصمم الصفحات وتنتج المواد الإبداعية وتدير داخليا حملات Google وMeta وLinkedIn بالفرنسية والعربية، مع ورشات في الرباط عندما يتطلب المشروع ذلك ومتابعة يومية عن بعد.',
        ),
        {
          question: 'ما الفرق بين هذه الصفحة والصفحة الوطنية وصفحة السيو في الرباط؟',
          answer:
            'تعرض الصفحة الوطنية منهجيتنا في كل المغرب. ويعمل السيو في الرباط على الظهور في Google على المدى الطويل. أما هذه الصفحة فتخص توليد طلبات مؤهلة (تسجيلات ومواعيد وعروض أسعار) لمؤسسات الرباط، بحملات مزدوجة اللغة وتتبع حتى النتيجة.',
        },
        {
          question: 'هل يمكن استهداف الرباط وسلا وتمارة بشكل منفصل؟',
          answer:
            'نعم. تتيح إعلانات Google وMeta استهداف مناطق محددة أو دائرة حول عنوان معين. نحدد المناطق معك حسب الجمهور الذي يمكنك خدمته فعلا، ونكيف الرسائل عند الحاجة.',
        },
        {
          question: 'متى يجب أن تطلق مدرسة أو مؤسسة تكوين حملاتها؟',
          answer:
            'قبل فترات التسجيل بوقت كاف، لأن الأسر والطلبة يقارنون لعدة أشهر. نبني جدولا زمنيا بمرحلة إخبار (أيام مفتوحة وكتيبات ومواعيد)، ثم مرحلة ترشيح، ونتتبع كل طلب حتى التسجيل.',
        },
        {
          question: 'هل يمكن لمصحة أن تعتمد توليد العملاء المحتملين؟',
          answer:
            'نعم، لتسهيل حجز المواعيد وإخبار المرضى، لكن في احترام القواعد الأخلاقية الخاصة بالمهن الصحية وسياسات الإعلان لدى المنصات. نصادق مع المؤسسة على كل رسالة، دون أي وعد بنتيجة طبية.',
        },
        {
          question: 'هل معطيات العملاء المحتملين محمية؟',
          answer:
            'تعمل الحملات على حساباتك وتصل الاتصالات إلى أدواتك. ويحترم جمعها واستعمالها القانون 09-08 المتعلق بحماية المعطيات الشخصية: إخبار الأشخاص والموافقة والتصريح لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي عند الحاجة.',
        },
        {
          question: 'كيف تحدد الميزانية؟',
          answer:
            'تتوقف على الفئة المستهدفة واللغات والقنوات ومستوى المنافسة على طلبات البحث وعدد الصفحات المطلوبة. بعد التشخيص، تقدم Hooked Agency عرض سعر مفصلا، وتدفع ميزانية الإعلانات مباشرة للمنصات من حساباتك.',
        },
      ],
      seo: {
        title: 'وكالة توليد العملاء المحتملين في الرباط | Hooked',
        description:
          'توليد العملاء المحتملين في الرباط للمدارس والمصحات ومكاتب الاستشارة والعقار: حملات بالفرنسية والعربية وتأهيل الطلبات وتتبعها حتى الموعد أو التسجيل.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 3. Production audiovisuelle × Tanger                                */
  /* ------------------------------------------------------------------ */
  {
    service: 'production-audiovisuelle',
    city: 'agence-marketing-tanger',
    justification:
      'Un industriel ou un logisticien de Tanger doit montrer son site à des donneurs d’ordre étrangers (visite d’usine filmée, vidéos de process, photos d’installations, versions en langues étrangères) : intention « vidéo de présentation industrielle pour l’export », distincte de Marrakech et de la page nationale. Dans la base, « agence marketing digital Tanger » et « agence SEO Tanger » sont en tranche 100 – 1 000 et la demande nationale audiovisuelle en 100 – 1 000. Restent à mesurer : « production audiovisuelle Tanger », « video production agency Tangier ».',
    fr: {
      slug: 'production-audiovisuelle-tanger',
      h1: 'Production audiovisuelle à Tanger',
      intro:
        'Visites d’usine filmées, vidéos de process, photos d’installations et films de présentation pour convaincre des donneurs d’ordre étrangers : une équipe photo et vidéo interne qui se déplace depuis Casablanca pour tourner sur vos sites de Tanger et de sa région.',
      directAnswer:
        'Hooked Agency, agence basée au Technopark de Casablanca, réalise pour les industriels, sous-traitants et logisticiens de la région de Tanger des films de présentation de site, des vidéos de process, des photos d’installations et des portraits d’équipes. Le tournage est préparé à distance avec vos responsables qualité et sécurité, l’équipe interne se déplace sur vos sites, puis les contenus sont montés en versions française, anglaise et arabe, aux formats de vos présentations commerciales, salons, site et LinkedIn.',
      aboutHooked: about('fr', 'tanger', 'production audiovisuelle, photographie professionnelle, montage et diffusion des contenus'),
      localContent:
        'Tanger et sa région forment une plateforme industrielle et logistique tournée vers l’export, autour du port de Tanger Med et de zones d’activités qui accueillent notamment la filière automobile, le textile et la sous-traitance, le transport et le transit. La proximité de l’Europe fait que beaucoup d’entreprises de la région vendent à des clients étrangers, souvent des donneurs d’ordre qui veulent voir un site, ses équipements et son organisation avant même un premier audit. Une vidéo de visite d’usine, des images de process et des photos d’installations soignées servent alors de premier contact : dans une réponse à une consultation, sur un stand de salon, sur LinkedIn ou sur le site. Filmer ces sites demande de la méthode : consignes de sécurité, équipements de protection, zones interdites, confidentialité des process et parfois des pièces de vos clients, bruit et lumière d’atelier. La ville connaît aussi une croissance du tourisme et du commerce urbain, qui ont leurs propres besoins d’images. Hooked n’ayant pas d’équipe sur place, la préparation se fait à distance avec vos responsables, puis l’équipe vient de Casablanca pour des journées de tournage planifiées.',
      localSectors: [
        { title: 'Automobile et équipementiers', text: 'Visites de lignes, vidéos de process, photos de contrôle qualité et d’équipes, dans le respect des règles de confidentialité de vos donneurs d’ordre.' },
        { title: 'Logistique, transport et transit', text: 'Films de présentation d’entrepôts, de flottes et d’organisation, pour montrer capacités et fiabilité à des clients à l’étranger.' },
        { title: 'Textile et sous-traitance', text: 'Images d’ateliers, de savoir-faire et de contrôle, utiles pour des acheteurs qui sélectionnent leurs fournisseurs à distance.' },
        { title: 'Industrie et zones d’activités', text: 'Vidéos de marque employeur et de recrutement, photos d’installations et films institutionnels pour les sites industriels de la région.' },
        { title: 'Tourisme et commerce urbain', text: 'Photos et vidéos d’hôtels, de restaurants et de commerces, pour une ville dont l’offre touristique se développe.' },
      ],
      localProblems: [
        { title: 'Des acheteurs étrangers qui ne viennent pas', text: 'Avant de se déplacer, un donneur d’ordre veut voir le site, les machines et l’organisation : sans images fiables, l’entreprise reste sur le papier.' },
        { title: 'Des sites difficiles à filmer', text: 'Sécurité, zones restreintes, confidentialité des process et des pièces clients, bruit et éclairage d’atelier compliquent un tournage improvisé.' },
        { title: 'Des contenus en une seule langue', text: 'Un film uniquement en français ne sert ni aux acheteurs anglophones ni aux salons internationaux, et se démode avec la première modification du site.' },
      ],
      localSolutions: [
        { title: 'Préparation avec vos responsables', text: 'Plan de tournage, zones autorisées, consignes de sécurité et règles de confidentialité définis à distance avec vos équipes qualité, sécurité et communication.' },
        { title: 'Visite d’usine filmée et vidéos de process', text: 'Parcours filmé du site, étapes clés de production, contrôle qualité et interviews de responsables, tournés par l’équipe interne venue de Casablanca.' },
        { title: 'Photos d’installations et d’équipes', text: 'Photos de bâtiments, de lignes, d’entrepôts et de portraits, retouchées et livrées en haute définition pour vos supports commerciaux.' },
        { title: 'Versions linguistiques et formats', text: 'Montage en français, anglais et arabe, sous-titres dans d’autres langues sur traduction professionnelle validée, formats pour salons, site et LinkedIn.' },
      ],
      faqs: [
        ...faqs(
          'fr',
          'tanger',
          'La production audiovisuelle',
          'de production audiovisuelle',
          'le photographe-vidéaste et le monteur font partie de son équipe interne, qui prépare les tournages à distance avec vos responsables puis se déplace depuis Casablanca pour filmer usines, entrepôts et équipes, avant de monter les versions française, anglaise et arabe sans sous-traitance.',
        ),
        {
          question: 'Quelle différence avec votre page nationale de production audiovisuelle ?',
          answer:
            'La page nationale présente toute l’offre, des spots publicitaires au motion design. Cette page se concentre sur un besoin fréquent dans la région de Tanger : montrer un site industriel ou logistique à des clients étrangers, avec les contraintes de sécurité, de confidentialité et de langues que cela implique.',
        },
        {
          question: 'Comment protégez-vous la confidentialité de nos process ?',
          answer:
            'Les zones et machines filmables sont définies avec vous avant le tournage, et nous pouvons signer un accord de confidentialité. Les éléments sensibles (pièces de vos clients, écrans, documents) sont évités ou floutés, et aucune image n’est diffusée sans votre validation écrite.',
        },
        {
          question: 'Pouvez-vous tourner dans une usine en production ?',
          answer:
            'Oui, en appliquant vos consignes : équipements de protection, accompagnement, circulation dans les zones autorisées. Nous organisons le planning avec votre responsable de site pour limiter la gêne sur l’activité.',
        },
        {
          question: 'Dans quelles langues livrez-vous les vidéos ?',
          answer:
            'L’équipe travaille en français, en arabe, en darija et en anglais : voix off, interviews et sous-titres peuvent être produits dans ces langues. Pour l’espagnol ou d’autres langues, les textes sont traduits par un traducteur professionnel et validés par vos équipes avant intégration.',
        },
        {
          question: 'Peut-on filmer au drone un site proche du port ou d’une zone industrielle ?',
          answer:
            'Les vols de drone sont soumis aux autorisations requises au Maroc, et certaines zones, notamment portuaires ou aéroportuaires, peuvent être plus encadrées. Nous ne programmons un vol qu’une fois les autorisations obtenues ; sinon, nous privilégions d’autres prises de vue.',
        },
        {
          question: 'Comment est fixé le budget d’une production à Tanger ?',
          answer:
            'Il dépend du nombre de jours de tournage et de sites, du nombre de versions linguistiques, du niveau de montage et des frais de déplacement de l’équipe depuis Casablanca, indiqués clairement. Hooked Agency établit un devis détaillé après un échange sur votre projet.',
        },
      ],
      seo: {
        title: 'Production audiovisuelle à Tanger | Hooked Agency',
        description:
          'Production audiovisuelle à Tanger : visites d’usine filmées, vidéos de process et photos industrielles pour l’export. Équipe interne venue de Casablanca.',
      },
    },
    en: {
      slug: 'audiovisual-production-tangier',
      h1: 'Audiovisual production in Tangier',
      intro:
        'Filmed factory tours, process videos, facility photography and presentation films to convince overseas customers: an in-house photo and video team that travels from Casablanca to shoot at your sites in Tangier and the surrounding region.',
      directAnswer:
        'Hooked Agency, an agency based at Casablanca Technopark, produces site presentation films, process videos, facility photography and team portraits for manufacturers, subcontractors and logistics companies in the Tangier region. The shoot is prepared remotely with your quality and safety managers, the in-house team travels to your sites, then the content is edited in French, English and Arabic versions, in the formats needed for your sales presentations, trade shows, website and LinkedIn.',
      aboutHooked: about('en', 'tanger', 'audiovisual production, professional photography, editing and content distribution'),
      localContent:
        'Tangier and its region form an export-oriented industrial and logistics platform, built around the port of Tanger Med and business zones that host the automotive industry, textiles and subcontracting, transport and freight forwarding. Because Europe is so close, many companies in the region sell to overseas customers, often buyers who want to see a site, its equipment and its organisation before a first audit. A factory tour video, process footage and well-crafted facility photos then serve as a first contact: in a response to a request for proposal, on a trade show stand, on LinkedIn or on the website. Filming these sites requires method: safety instructions, protective equipment, restricted areas, confidentiality of processes and sometimes of your customers’ parts, workshop noise and lighting. The city is also seeing growth in tourism and urban retail, which have their own imagery needs. As Hooked has no team on site, preparation is done remotely with your managers, then the team comes from Casablanca for scheduled shooting days.',
      localSectors: [
        { title: 'Automotive and suppliers', text: 'Line tours, process videos, quality control and team photos, in line with your customers’ confidentiality rules.' },
        { title: 'Logistics, transport and freight forwarding', text: 'Presentation films of warehouses, fleets and organisation, to show capacity and reliability to customers abroad.' },
        { title: 'Textiles and subcontracting', text: 'Footage of workshops, know-how and inspection, useful for buyers who select suppliers remotely.' },
        { title: 'Industry and business zones', text: 'Employer branding and recruitment videos, facility photos and corporate films for the region’s industrial sites.' },
        { title: 'Tourism and urban retail', text: 'Photos and videos of hotels, restaurants and shops, for a city whose tourism offer is developing.' },
      ],
      localProblems: [
        { title: 'Overseas buyers who do not visit', text: 'Before travelling, a buyer wants to see the site, machines and organisation: without reliable footage, the company stays on paper.' },
        { title: 'Sites that are hard to film', text: 'Safety, restricted areas, confidential processes and customer parts, workshop noise and lighting make an improvised shoot difficult.' },
        { title: 'Single-language content', text: 'A French-only film is of no use to English-speaking buyers or international trade shows, and dates with the first change on site.' },
      ],
      localSolutions: [
        { title: 'Preparation with your managers', text: 'Shooting plan, authorised areas, safety instructions and confidentiality rules defined remotely with your quality, safety and communication teams.' },
        { title: 'Filmed factory tour and process videos', text: 'Filmed walkthrough of the site, key production stages, quality control and manager interviews, shot by the in-house team coming from Casablanca.' },
        { title: 'Facility and team photography', text: 'Photos of buildings, lines, warehouses and portraits, retouched and delivered in high definition for your sales materials.' },
        { title: 'Language versions and formats', text: 'Editing in French, English and Arabic, subtitles in other languages from validated professional translation, formats for trade shows, website and LinkedIn.' },
      ],
      faqs: [
        ...faqs(
          'en',
          'tanger',
          'Audiovisual production',
          'audiovisual production',
          'the photo and video specialist and the editor are part of its in-house team, which prepares shoots remotely with your managers, then travels from Casablanca to film factories, warehouses and teams, before editing French, English and Arabic versions without subcontracting.',
        ),
        {
          question: 'How does this page differ from your national audiovisual production page?',
          answer:
            'The national page presents the whole offer, from commercials to motion design. This page focuses on a frequent need in the Tangier region: showing an industrial or logistics site to overseas customers, with the safety, confidentiality and language constraints that come with it.',
        },
        {
          question: 'How do you protect the confidentiality of our processes?',
          answer:
            'The areas and machines that can be filmed are agreed with you before the shoot, and we can sign a non-disclosure agreement. Sensitive elements (customer parts, screens, documents) are avoided or blurred, and no footage is released without your written approval.',
        },
        {
          question: 'Can you shoot in a factory while production is running?',
          answer:
            'Yes, following your instructions: protective equipment, escort, movement only within authorised areas. We plan the schedule with your site manager to limit disruption to operations.',
        },
        {
          question: 'In which languages do you deliver the videos?',
          answer:
            'The team works in French, Arabic, Darija and English: voice-over, interviews and subtitles can be produced in these languages. For Spanish or other languages, texts are translated by a professional translator and approved by your teams before being added.',
        },
        {
          question: 'Can a site near the port or an industrial zone be filmed by drone?',
          answer:
            'Drone flights are subject to the permits required in Morocco, and some areas, particularly around ports and airports, may be more restricted. We only schedule a flight once permits are obtained; otherwise, we use other types of shots.',
        },
        {
          question: 'How is the budget for a production in Tangier set?',
          answer:
            'It depends on the number of shooting days and sites, the number of language versions, the level of editing and the team’s travel costs from Casablanca, which are stated clearly. Hooked Agency provides a detailed quote after discussing your project.',
        },
      ],
      seo: {
        title: 'Audiovisual production in Tangier | Hooked Agency',
        description:
          'Audiovisual production in Tangier: filmed factory tours, process videos and industrial photography for export. In-house team travelling from Casablanca.',
      },
    },
    ar: {
      slug: 'الإنتاج-السمعي-البصري-طنجة',
      h1: 'الإنتاج السمعي البصري في طنجة',
      intro:
        'زيارات مصانع مصورة وفيديوهات لمراحل الإنتاج وصور للمنشآت وأفلام تعريفية لإقناع الزبناء الأجانب: فريق داخلي للتصوير الفوتوغرافي والفيديو يتنقل من الدار البيضاء للتصوير في مواقعك بطنجة وجهتها.',
      directAnswer:
        'تنجز Hooked Agency، الوكالة التي يوجد مقرها في تكنوبارك الدار البيضاء، للمصنعين والمناولين وشركات اللوجستيك في جهة طنجة أفلاما تعريفية بالمواقع، وفيديوهات لمراحل الإنتاج، وصورا للمنشآت، وبورتريهات للفرق. يحضر التصوير عن بعد مع مسؤولي الجودة والسلامة لديك، ويتنقل الفريق الداخلي إلى مواقعك، ثم يتم المونتاج بنسخ فرنسية وإنجليزية وعربية، بالصيغ التي تحتاجها عروضك التجارية ومعارضك وموقعك وLinkedIn.',
      aboutHooked: about('ar', 'tanger', 'الإنتاج السمعي البصري والتصوير الفوتوغرافي الاحترافي والمونتاج ونشر المحتوى'),
      localContent:
        'تشكل طنجة وجهتها منصة صناعية ولوجستية موجهة نحو التصدير، حول ميناء طنجة المتوسط ومناطق أنشطة تحتضن خصوصا صناعة السيارات والنسيج والمناولة والنقل والعبور. وبسبب القرب من أوروبا، تبيع شركات كثيرة في الجهة لزبناء أجانب، غالبا ما يكونون آمرين بالشغل يريدون رؤية الموقع وتجهيزاته وتنظيمه حتى قبل أول افتحاص. يصبح فيديو زيارة المصنع وصور مراحل الإنتاج والمنشآت أول تواصل: في الرد على طلب عروض، وفي رواق معرض، وعلى LinkedIn أو في الموقع الإلكتروني. ويتطلب تصوير هذه المواقع منهجية: تعليمات السلامة ومعدات الوقاية والمناطق الممنوعة وسرية مراحل الإنتاج وأحيانا قطع زبنائك، إضافة إلى ضجيج الورشات وإضاءتها. وتعرف المدينة أيضا نموا في السياحة والتجارة الحضرية، ولهما حاجياتهما الخاصة من الصور. ولأن Hooked لا تتوفر على فريق في المدينة، يتم التحضير عن بعد مع مسؤوليك، ثم يأتي الفريق من الدار البيضاء في أيام تصوير مبرمجة.',
      localSectors: [
        { title: 'السيارات والمجهزون', text: 'جولات في خطوط الإنتاج وفيديوهات للمراحل وصور لمراقبة الجودة والفرق، مع احترام قواعد السرية لدى الآمرين بالشغل.' },
        { title: 'اللوجستيك والنقل والعبور', text: 'أفلام تعريفية بالمستودعات والأساطيل والتنظيم، لإظهار القدرات والموثوقية لزبناء في الخارج.' },
        { title: 'النسيج والمناولة', text: 'صور للورشات والخبرة والمراقبة، مفيدة للمشترين الذين يختارون مورديهم عن بعد.' },
        { title: 'الصناعة ومناطق الأنشطة', text: 'فيديوهات علامة المشغل والتوظيف وصور المنشآت وأفلام مؤسساتية للمواقع الصناعية في الجهة.' },
        { title: 'السياحة والتجارة الحضرية', text: 'صور وفيديوهات للفنادق والمطاعم والمتاجر، في مدينة يتطور عرضها السياحي.' },
      ],
      localProblems: [
        { title: 'مشترون أجانب لا يزورون الموقع', text: 'قبل التنقل يريد الآمر بالشغل رؤية الموقع والآلات والتنظيم: بدون صور موثوقة تبقى الشركة مجرد وثائق.' },
        { title: 'مواقع صعبة التصوير', text: 'السلامة والمناطق المحظورة وسرية المراحل وقطع الزبناء وضجيج الورشات وإضاءتها تجعل التصوير المرتجل صعبا.' },
        { title: 'محتوى بلغة واحدة', text: 'فيلم بالفرنسية فقط لا يفيد المشترين الناطقين بالإنجليزية ولا المعارض الدولية، ويتقادم مع أول تغيير في الموقع.' },
      ],
      localSolutions: [
        { title: 'تحضير مع مسؤوليك', text: 'خطة تصوير ومناطق مسموح بها وتعليمات سلامة وقواعد سرية تحدد عن بعد مع فرق الجودة والسلامة والتواصل لديك.' },
        { title: 'زيارة مصنع مصورة وفيديوهات المراحل', text: 'جولة مصورة في الموقع ومراحل الإنتاج الأساسية ومراقبة الجودة ومقابلات مع المسؤولين، يصورها الفريق الداخلي القادم من الدار البيضاء.' },
        { title: 'صور المنشآت والفرق', text: 'صور للمباني وخطوط الإنتاج والمستودعات وبورتريهات، معالجة ومسلمة بدقة عالية لموادك التجارية.' },
        { title: 'نسخ لغوية وصيغ متعددة', text: 'مونتاج بالفرنسية والإنجليزية والعربية، وترجمة نصية بلغات أخرى انطلاقا من ترجمة احترافية مصادق عليها، وصيغ للمعارض والموقع وLinkedIn.' },
      ],
      faqs: [
        ...faqs(
          'ar',
          'tanger',
          'الإنتاج السمعي البصري',
          'إنتاج سمعي بصري',
          'المصور ومختص المونتاج جزء من فريقها الداخلي الذي يحضر التصوير عن بعد مع مسؤوليك ثم يتنقل من الدار البيضاء لتصوير المصانع والمستودعات والفرق، قبل مونتاج النسخ الفرنسية والإنجليزية والعربية دون مناولة.',
        ),
        {
          question: 'ما الفرق بين هذه الصفحة والصفحة الوطنية للإنتاج السمعي البصري؟',
          answer:
            'تعرض الصفحة الوطنية العرض كاملا، من الإعلانات إلى الموشن ديزاين. أما هذه الصفحة فتركز على حاجة متكررة في جهة طنجة: تقديم موقع صناعي أو لوجستي لزبناء أجانب، مع ما يرافق ذلك من قيود السلامة والسرية واللغات.',
        },
        {
          question: 'كيف تحمون سرية مراحل الإنتاج لدينا؟',
          answer:
            'تحدد معك المناطق والآلات القابلة للتصوير قبل التصوير، ويمكننا توقيع اتفاقية سرية. يتم تفادي العناصر الحساسة (قطع الزبناء والشاشات والوثائق) أو إخفاؤها، ولا ينشر أي مشهد دون مصادقتك الكتابية.',
        },
        {
          question: 'هل يمكنكم التصوير في مصنع أثناء الإنتاج؟',
          answer:
            'نعم، مع تطبيق تعليماتك: معدات الوقاية والمرافقة والتنقل داخل المناطق المسموح بها فقط. ننظم البرنامج مع مسؤول الموقع للحد من أي إزعاج للنشاط.',
        },
        {
          question: 'بأي لغات تسلمون الفيديوهات؟',
          answer:
            'يعمل الفريق بالفرنسية والعربية والدارجة والإنجليزية: يمكن إنتاج التعليق الصوتي والمقابلات والترجمة النصية بهذه اللغات. أما الإسبانية أو لغات أخرى فتترجم نصوصها من طرف مترجم محترف وتصادق عليها فرقك قبل إدراجها.',
        },
        {
          question: 'هل يمكن تصوير موقع قريب من الميناء أو منطقة صناعية بالطائرة المسيرة؟',
          answer:
            'تخضع رحلات الطائرة المسيرة للتراخيص المطلوبة في المغرب، وقد تكون بعض المناطق، خصوصا قرب الموانئ والمطارات، أكثر تقييدا. لا نبرمج أي رحلة إلا بعد الحصول على التراخيص، وإلا نعتمد أنواعا أخرى من اللقطات.',
        },
        {
          question: 'كيف تحدد ميزانية الإنتاج في طنجة؟',
          answer:
            'تتوقف على عدد أيام التصوير والمواقع وعدد النسخ اللغوية ومستوى المونتاج ومصاريف تنقل الفريق من الدار البيضاء، والتي تذكر بوضوح. تعد Hooked Agency عرض سعر مفصلا بعد مناقشة مشروعك.',
        },
      ],
      seo: {
        title: 'الإنتاج السمعي البصري في طنجة | Hooked Agency',
        description:
          'إنتاج سمعي بصري في طنجة: زيارات مصانع مصورة وفيديوهات مراحل الإنتاج وصور صناعية موجهة للتصدير، بفريق داخلي يتنقل من الدار البيضاء إلى مواقعكم.',
      },
    },
  },
  /* ------------------------------------------------------------------ */
  /* 4. E-réputation × Marrakech                                         */
  /* ------------------------------------------------------------------ */
  {
    service: 'agence-e-reputation',
    city: 'agence-marketing-marrakech',
    justification:
      'Hôtels, riads et restaurants de Marrakech dont les réservations dépendent des avis Google, des plateformes de réservation et des sites d’avis de voyageurs ont besoin de collecte d’avis authentiques, de réponses multilingues et de gestion des avis négatifs : fort ancrage sectoriel, intention propre à la ville. La base ne contient aucune donnée mesurée pour ce service (e-réputation non mesurée en FR et AR au niveau national, aucune requête avec ville). Les mots-clés (« agence e-réputation Marrakech », « gestion des avis Marrakech », équivalents EN et AR) doivent être créés et mesurés avant toute publication.',
    fr: {
      slug: 'agence-e-reputation-marrakech',
      h1: 'Agence e-réputation à Marrakech',
      intro:
        'Avis Google, plateformes de réservation et sites d’avis de voyageurs : pour les hôtels, riads et restaurants de Marrakech, nous organisons la veille, les réponses multilingues et la collecte d’avis authentiques, et faisons remonter à vos équipes ce que disent vos clients.',
      directAnswer:
        'Hooked Agency, agence basée au Technopark de Casablanca, gère l’e-réputation des établissements touristiques et de restauration de Marrakech : suivi centralisé des avis sur Google et sur les plateformes où vos clients s’expriment, réponses personnalisées en français, en anglais et en arabe, traitement des avis négatifs, collecte d’avis authentiques après le séjour ou le repas, et synthèse des sujets récurrents pour vos équipes. Le travail se fait à distance, avec des points réguliers en visioconférence et des déplacements à Marrakech quand c’est utile.',
      aboutHooked: about('fr', 'marrakech', 'e-réputation, gestion des avis clients, veille et communication de crise'),
      localContent:
        'Marrakech vit en grande partie du tourisme de loisirs et d’affaires : hôtels, riads, maisons d’hôtes, restaurants, spas, activités et excursions. Sa clientèle est largement internationale et multilingue, et elle choisit souvent sans connaître la ville, en lisant les avis : la note d’un riad, la réponse d’un hôtel à une critique ou les commentaires récents d’un restaurant pèsent directement sur les réservations. Ces avis sont dispersés entre la fiche Google, les plateformes de réservation et les sites d’avis de voyageurs, et ils arrivent en français, en anglais, en espagnol, en arabe et dans d’autres langues. Beaucoup d’établissements n’ont ni le temps ni la personne pour y répondre avec soin, surtout en haute saison. Une bonne gestion de l’e-réputation ne consiste pas à effacer les critiques : il s’agit de répondre à chacun avec respect, d’inviter tous les clients à donner leur avis sans filtre ni contrepartie, conformément aux règles des plateformes, et de transformer les reproches récurrents (bruit, accueil, propreté, attente) en actions concrètes pour vos équipes. Ce travail se mène très bien à distance : les accès aux plateformes, la charte de réponse et les alertes sont partagés, et les bilans se font en visioconférence.',
      localSectors: [
        { title: 'Hôtels et riads', text: 'Veille des avis sur la fiche Google et les plateformes de réservation, réponses dans la langue du client et suivi des points soulevés avec la réception.' },
        { title: 'Restaurants et cafés', text: 'Réponses rapides aux avis Google, gestion des critiques sur l’attente ou le service, et invitation des clients satisfaits à laisser un avis.' },
        { title: 'Spas et bien-être', text: 'Réponses discrètes et respectueuses de la vie privée, sans divulguer d’informations sur les soins ni sur les clients.' },
        { title: 'Activités et excursions', text: 'Suivi des avis laissés après une sortie, réponses aux voyageurs et remontée des problèmes de ponctualité, de transport ou de guidage.' },
        { title: 'Locations saisonnières et résidences', text: 'Harmonisation des réponses sur les différentes annonces et procédures pour traiter rapidement une plainte pendant un séjour.' },
      ],
      localProblems: [
        { title: 'Des avis multilingues sans réponse', text: 'Des commentaires en plusieurs langues restent sans réponse pendant des semaines, ce qui donne l’impression d’un établissement qui n’écoute pas.' },
        { title: 'Un avis négatif en première ligne', text: 'Une critique récente, parfois injuste, s’affiche en tête de la fiche et décourage des voyageurs qui hésitaient entre plusieurs établissements.' },
        { title: 'Des avis dispersés sur plusieurs plateformes', text: 'Google, plateformes de réservation et sites d’avis : personne n’a de vue d’ensemble ni ne repère les reproches qui reviennent.' },
      ],
      localSolutions: [
        { title: 'Veille centralisée', text: 'Suivi des avis et mentions sur Google et les plateformes utilisées par votre clientèle, avec alertes sur les avis négatifs.' },
        { title: 'Charte et réponses multilingues', text: 'Ton, formules et circuit de validation définis avec vous, puis réponses personnalisées en français, en anglais et en arabe.' },
        { title: 'Collecte d’avis authentiques', text: 'Message après le séjour ou le repas, QR code en réception ou en salle : tous les clients sont invités, sans filtrage ni contrepartie.' },
        { title: 'Synthèse pour vos équipes', text: 'Bilan régulier des sujets de satisfaction et de mécontentement, pour agir sur les causes (accueil, ménage, bruit, attente).' },
      ],
      faqs: [
        ...faqs(
          'fr',
          'marrakech',
          'La gestion de l’e-réputation',
          'd’e-réputation',
          'elle centralise la veille des avis, rédige des réponses personnalisées en français, en anglais et en arabe, organise la collecte d’avis authentiques et fait remonter les sujets récurrents à vos équipes, le tout piloté à distance depuis Casablanca avec des bilans réguliers.',
        ),
        {
          question: 'Quelle différence avec votre page nationale d’e-réputation ?',
          answer:
            'La page nationale couvre l’ensemble de l’offre : avis, veille, gestion de crise, image du dirigeant et SEO de réputation. Cette page se concentre sur les besoins des établissements touristiques et de restauration de Marrakech : avis de voyageurs multilingues, plateformes de réservation et saisonnalité.',
        },
        {
          question: 'Pouvez-vous faire supprimer un avis négatif ?',
          answer:
            'Non, pas un avis authentique : un client a le droit de donner son avis. Nous pouvons signaler aux plateformes les avis qui enfreignent leurs règles (propos injurieux, faux avis, contenu hors sujet), mais la décision leur appartient. Pour les autres, une réponse calme et précise est la meilleure option.',
        },
        {
          question: 'Dans quelles langues répondez-vous aux avis ?',
          answer:
            'L’équipe rédige en français, en arabe et en anglais, les langues les plus fréquentes dans les avis. Pour les avis en espagnol ou dans d’autres langues, nous pouvons répondre à partir d’une traduction professionnelle validée, ou dans une langue commune comme l’anglais, selon votre préférence.',
        },
        {
          question: 'Peut-on offrir une réduction ou un cadeau contre un avis ?',
          answer:
            'Non. Les règles de Google et de la plupart des plateformes interdisent les avis obtenus contre une contrepartie, tout comme le fait de ne solliciter que les clients satisfaits. Nous invitons tous les clients à s’exprimer, de façon simple et au bon moment, et nous ne publions jamais de faux avis.',
        },
        {
          question: 'Les coordonnées de nos clients sont-elles protégées ?',
          answer:
            'Les messages de collecte d’avis utilisent vos propres outils et listes. Leur usage respecte la loi 09-08 sur la protection des données personnelles : information des clients, possibilité de refuser les messages et déclarations auprès de la CNDP lorsqu’elles sont nécessaires.',
        },
        {
          question: 'Comment est fixé le budget ?',
          answer:
            'Il dépend du nombre d’établissements et de plateformes à suivre, du volume d’avis, des langues de réponse et du niveau de reporting souhaité. Hooked Agency établit un devis détaillé après un audit de votre réputation en ligne.',
        },
      ],
      seo: {
        title: 'Agence e-réputation à Marrakech | Hooked Agency',
        description:
          'E-réputation à Marrakech pour hôtels, riads et restaurants : veille des avis, réponses multilingues, collecte d’avis authentiques et synthèse pour vos équipes.',
      },
    },
    en: {
      slug: 'online-reputation-management-marrakech',
      h1: 'Online reputation management in Marrakech',
      intro:
        'Google reviews, booking platforms and traveller review sites: for hotels, riads and restaurants in Marrakech, we organise monitoring, multilingual responses and the collection of genuine reviews, and report back to your teams what your guests are saying.',
      directAnswer:
        'Hooked Agency, an agency based at Casablanca Technopark, manages the online reputation of hospitality and restaurant businesses in Marrakech: centralised monitoring of reviews on Google and on the platforms where your guests speak up, personalised responses in French, English and Arabic, handling of negative reviews, collection of genuine reviews after a stay or a meal, and a summary of recurring topics for your teams. Work is done remotely, with regular video calls and trips to Marrakech when useful.',
      aboutHooked: about('en', 'marrakech', 'online reputation, customer review management, monitoring and crisis communication'),
      localContent:
        'Marrakech lives largely from leisure and business tourism: hotels, riads, guesthouses, restaurants, spas, activities and excursions. Its clientele is largely international and multilingual, and often chooses without knowing the city, by reading reviews: a riad’s rating, a hotel’s response to a complaint or a restaurant’s recent comments weigh directly on bookings. These reviews are scattered across the Google profile, booking platforms and traveller review sites, and they come in French, English, Spanish, Arabic and other languages. Many properties have neither the time nor the staff to answer them carefully, especially in high season. Good reputation management is not about erasing criticism: it means responding to everyone respectfully, inviting all guests to leave a review without filtering or incentives, in line with platform rules, and turning recurring complaints (noise, welcome, cleanliness, waiting) into concrete actions for your teams. This work is very well suited to remote management: platform access, the response guidelines and alerts are shared, and reviews of results happen by video call.',
      localSectors: [
        { title: 'Hotels and riads', text: 'Monitoring of reviews on the Google profile and booking platforms, responses in the guest’s language and follow-up of issues raised with the front desk.' },
        { title: 'Restaurants and cafés', text: 'Fast responses to Google reviews, handling of complaints about waiting or service, and inviting satisfied guests to leave a review.' },
        { title: 'Spas and wellness', text: 'Discreet responses that respect privacy, without disclosing any information about treatments or clients.' },
        { title: 'Activities and excursions', text: 'Monitoring of reviews left after a trip, responses to travellers and reporting of punctuality, transport or guiding issues.' },
        { title: 'Holiday rentals and residences', text: 'Consistent responses across listings and procedures to handle a complaint quickly during a stay.' },
      ],
      localProblems: [
        { title: 'Unanswered multilingual reviews', text: 'Comments in several languages remain unanswered for weeks, giving the impression of a property that does not listen.' },
        { title: 'A negative review at the top', text: 'A recent, sometimes unfair, complaint appears first on the profile and puts off travellers who were hesitating between several properties.' },
        { title: 'Reviews scattered across platforms', text: 'Google, booking platforms and review sites: nobody has an overview or spots the complaints that keep coming back.' },
      ],
      localSolutions: [
        { title: 'Centralised monitoring', text: 'Tracking of reviews and mentions on Google and the platforms your guests use, with alerts on negative reviews.' },
        { title: 'Guidelines and multilingual responses', text: 'Tone, wording and approval workflow agreed with you, then personalised responses in French, English and Arabic.' },
        { title: 'Collecting genuine reviews', text: 'A message after the stay or meal, a QR code at reception or in the dining room: every guest is invited, without filtering or incentives.' },
        { title: 'Summaries for your teams', text: 'Regular reports on what guests praise and criticise, so you can act on the causes (welcome, housekeeping, noise, waiting).' },
      ],
      faqs: [
        ...faqs(
          'en',
          'marrakech',
          'Online reputation management',
          'online reputation management',
          'it centralises review monitoring, writes personalised responses in French, English and Arabic, organises the collection of genuine reviews and reports recurring topics to your teams, all managed remotely from Casablanca with regular reviews of results.',
        ),
        {
          question: 'How does this page differ from your national online reputation page?',
          answer:
            'The national page covers the whole offer: reviews, monitoring, crisis management, executive image and reputation SEO. This page focuses on the needs of hospitality and restaurant businesses in Marrakech: multilingual traveller reviews, booking platforms and seasonality.',
        },
        {
          question: 'Can you get a negative review removed?',
          answer:
            'No, not a genuine one: a customer has the right to share their opinion. We can report to the platforms reviews that break their rules (abusive language, fake reviews, off-topic content), but the decision is theirs. For the others, a calm and precise response is the best option.',
        },
        {
          question: 'In which languages do you respond to reviews?',
          answer:
            'The team writes in French, Arabic and English, the most frequent languages in reviews. For reviews in Spanish or other languages, we can respond based on a validated professional translation, or in a shared language such as English, as you prefer.',
        },
        {
          question: 'Can we offer a discount or a gift in exchange for a review?',
          answer:
            'No. Google’s rules and those of most platforms prohibit reviews obtained in exchange for an incentive, as well as only asking satisfied customers. We invite every guest to share their opinion, simply and at the right moment, and we never publish fake reviews.',
        },
        {
          question: 'Are our guests’ contact details protected?',
          answer:
            'Review requests use your own tools and lists. Their use complies with Moroccan law 09-08 on personal data protection: informing guests, the option to refuse messages and CNDP declarations where required.',
        },
        {
          question: 'How is the budget set?',
          answer:
            'It depends on the number of properties and platforms to monitor, the volume of reviews, the response languages and the level of reporting you need. Hooked Agency provides a detailed quote after an audit of your online reputation.',
        },
      ],
      seo: {
        title: 'Online reputation management in Marrakech | Hooked',
        description:
          'Online reputation management in Marrakech for hotels, riads and restaurants: review monitoring, multilingual responses and genuine review collection.',
      },
    },
    ar: {
      slug: 'إدارة-السمعة-الرقمية-مراكش',
      h1: 'إدارة السمعة الرقمية في مراكش',
      intro:
        'تقييمات Google ومنصات الحجز ومواقع آراء المسافرين: لفنادق ورياضات ومطاعم مراكش، ننظم الرصد والردود بعدة لغات وجمع التقييمات الحقيقية، وننقل إلى فرقك ما يقوله زبناؤك.',
      directAnswer:
        'تدير Hooked Agency، الوكالة التي يوجد مقرها في تكنوبارك الدار البيضاء، السمعة الرقمية للمؤسسات السياحية والمطاعم في مراكش: رصد مركزي للتقييمات على Google وعلى المنصات التي يعبر فيها زبناؤك، وردود شخصية بالفرنسية والإنجليزية والعربية، ومعالجة التقييمات السلبية، وجمع تقييمات حقيقية بعد الإقامة أو الوجبة، وملخص للمواضيع المتكررة لفرقك. يتم العمل عن بعد، مع لقاءات منتظمة عبر الفيديو وتنقلات إلى مراكش عند الحاجة.',
      aboutHooked: about('ar', 'marrakech', 'السمعة الرقمية وإدارة تقييمات العملاء والرصد والتواصل في الأزمات'),
      localContent:
        'تعيش مراكش في جزء كبير منها من السياحة الترفيهية وسياحة الأعمال: فنادق ورياضات ودور ضيافة ومطاعم ومراكز سبا وأنشطة ورحلات. زبناؤها دوليون ومتعددو اللغات إلى حد كبير، وكثيرا ما يختارون دون معرفة المدينة، بقراءة التقييمات: تقييم رياض أو رد فندق على انتقاد أو التعليقات الأخيرة على مطعم تؤثر مباشرة على الحجوزات. وهذه التقييمات موزعة بين بطاقة Google ومنصات الحجز ومواقع آراء المسافرين، وتصل بالفرنسية والإنجليزية والإسبانية والعربية ولغات أخرى. ولا تتوفر مؤسسات كثيرة على الوقت أو الشخص المناسب للرد عليها بعناية، خصوصا في ذروة الموسم. الإدارة الجيدة للسمعة الرقمية لا تعني محو الانتقادات: بل الرد على الجميع باحترام، ودعوة كل الزبناء إلى إبداء رأيهم دون انتقاء ولا مقابل، وفقا لقواعد المنصات، وتحويل المؤاخذات المتكررة (الضجيج والاستقبال والنظافة والانتظار) إلى إجراءات ملموسة لفرقك. ويناسب هذا العمل الإدارة عن بعد: تتم مشاركة الوصول إلى المنصات وميثاق الردود والتنبيهات، وتجرى الحصيلات عبر مكالمات الفيديو.',
      localSectors: [
        { title: 'الفنادق والرياضات', text: 'رصد التقييمات على بطاقة Google ومنصات الحجز، والرد بلغة الزبون، وتتبع النقاط المثارة مع الاستقبال.' },
        { title: 'المطاعم والمقاهي', text: 'ردود سريعة على تقييمات Google، ومعالجة الانتقادات حول الانتظار أو الخدمة، ودعوة الزبناء الراضين إلى ترك تقييم.' },
        { title: 'السبا والعناية', text: 'ردود متحفظة تحترم الخصوصية، دون الإفصاح عن أي معلومة حول العلاجات أو الزبناء.' },
        { title: 'الأنشطة والرحلات', text: 'تتبع التقييمات بعد الرحلة، والرد على المسافرين، ونقل مشاكل المواعيد أو النقل أو المرافقة.' },
        { title: 'الكراء الموسمي والإقامات', text: 'ردود منسجمة على مختلف الإعلانات، ومساطر لمعالجة الشكاوى بسرعة أثناء الإقامة.' },
      ],
      localProblems: [
        { title: 'تقييمات بعدة لغات دون رد', text: 'تبقى تعليقات بعدة لغات دون رد لأسابيع، مما يعطي انطباعا بمؤسسة لا تصغي.' },
        { title: 'تقييم سلبي في الواجهة', text: 'انتقاد حديث، وأحيانا غير منصف، يظهر في أعلى البطاقة وينفر مسافرين كانوا مترددين بين عدة مؤسسات.' },
        { title: 'تقييمات موزعة على عدة منصات', text: 'Google ومنصات الحجز ومواقع الآراء: لا أحد يملك رؤية شاملة أو يرصد المؤاخذات التي تتكرر.' },
      ],
      localSolutions: [
        { title: 'رصد مركزي', text: 'تتبع التقييمات والإشارات على Google والمنصات التي يستعملها زبناؤك، مع تنبيهات عند التقييمات السلبية.' },
        { title: 'ميثاق وردود بعدة لغات', text: 'نبرة وصيغ ومسار مصادقة يحدد معك، ثم ردود شخصية بالفرنسية والإنجليزية والعربية.' },
        { title: 'جمع تقييمات حقيقية', text: 'رسالة بعد الإقامة أو الوجبة ورمز QR في الاستقبال أو القاعة: تتم دعوة كل الزبناء دون انتقاء ولا مقابل.' },
        { title: 'ملخص لفرقك', text: 'حصيلة منتظمة لمواضيع الرضا وعدم الرضا، للتدخل في الأسباب (الاستقبال والتنظيف والضجيج والانتظار).' },
      ],
      faqs: [
        ...faqs(
          'ar',
          'marrakech',
          'إدارة السمعة الرقمية',
          'إدارة السمعة الرقمية',
          'تركز رصد التقييمات وتكتب ردودا شخصية بالفرنسية والإنجليزية والعربية وتنظم جمع التقييمات الحقيقية وتنقل المواضيع المتكررة إلى فرقك، مع إدارة كل ذلك عن بعد من الدار البيضاء وحصيلات منتظمة.',
        ),
        {
          question: 'ما الفرق بين هذه الصفحة والصفحة الوطنية لإدارة السمعة الرقمية؟',
          answer:
            'تغطي الصفحة الوطنية العرض كاملا: التقييمات والرصد وتدبير الأزمات وصورة المسير والسيو الخاص بالسمعة. أما هذه الصفحة فتركز على حاجيات المؤسسات السياحية والمطاعم في مراكش: تقييمات المسافرين بعدة لغات ومنصات الحجز والموسمية.',
        },
        {
          question: 'هل يمكنكم حذف تقييم سلبي؟',
          answer:
            'لا، ليس إذا كان تقييما حقيقيا: من حق الزبون أن يعبر عن رأيه. يمكننا التبليغ لدى المنصات عن التقييمات التي تخالف قواعدها (ألفاظ مسيئة أو تقييمات مزيفة أو محتوى خارج الموضوع)، لكن القرار يعود إليها. أما الباقي فأفضل خيار له رد هادئ ودقيق.',
        },
        {
          question: 'بأي لغات تردون على التقييمات؟',
          answer:
            'يكتب الفريق بالفرنسية والعربية والإنجليزية، وهي اللغات الأكثر حضورا في التقييمات. أما التقييمات بالإسبانية أو بلغات أخرى فيمكننا الرد عليها انطلاقا من ترجمة احترافية مصادق عليها، أو بلغة مشتركة مثل الإنجليزية، حسب اختيارك.',
        },
        {
          question: 'هل يمكن تقديم تخفيض أو هدية مقابل تقييم؟',
          answer:
            'لا. تمنع قواعد Google ومعظم المنصات التقييمات المحصلة مقابل منفعة، كما تمنع الاقتصار على دعوة الزبناء الراضين. ندعو كل الزبناء إلى إبداء رأيهم بطريقة بسيطة وفي الوقت المناسب، ولا ننشر أبدا تقييمات مزيفة.',
        },
        {
          question: 'هل معطيات الاتصال الخاصة بزبنائنا محمية؟',
          answer:
            'تستعمل رسائل جمع التقييمات أدواتك ولوائحك الخاصة. ويحترم استعمالها القانون 09-08 المتعلق بحماية المعطيات الشخصية: إخبار الزبناء وإمكانية رفض الرسائل والتصريح لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي عند الحاجة.',
        },
        {
          question: 'كيف تحدد الميزانية؟',
          answer:
            'تتوقف على عدد المؤسسات والمنصات المراد رصدها وحجم التقييمات ولغات الرد ومستوى التقارير المطلوب. تعد Hooked Agency عرض سعر مفصلا بعد تدقيق سمعتك الرقمية.',
        },
      ],
      seo: {
        title: 'إدارة السمعة الرقمية في مراكش | Hooked Agency',
        description:
          'إدارة السمعة الرقمية في مراكش للفنادق والرياضات والمطاعم: رصد التقييمات وردود بعدة لغات وجمع تقييمات حقيقية وملخصات منتظمة لفرق العمل لديكم.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 5. Développement web sur mesure × Rabat                             */
  /* ------------------------------------------------------------------ */
  {
    service: 'developpement-web-sur-mesure',
    city: 'agence-marketing-rabat',
    justification:
      'Organisations, écoles et prestataires du secteur public de Rabat ont besoin de plateformes (inscriptions, candidatures, portail usagers ou adhérents) bilingues français-arabe et accessibles : intention distincte de creation-site-web-rabat, qui couvre les sites vitrines. Dans la base, « agence web Rabat » est en tranche 100 – 1 000 et « développement web » en 100 – 1 000 au niveau national, mais il n’existe aucune requête « développement sur mesure + Rabat ». Restent à créer et mesurer : « développement web sur mesure Rabat », « développeur web Rabat », « تطوير تطبيقات الويب في الرباط ».',
    fr: {
      slug: 'developpement-web-sur-mesure-rabat',
      h1: 'Développement web sur mesure à Rabat',
      intro:
        'Plateformes d’inscription et de candidature, portails usagers ou adhérents, espaces documentaires et outils internes : des applications web bilingues français-arabe, sécurisées et accessibles, conçues pour les écoles, organisations et prestataires de Rabat.',
      directAnswer:
        'Hooked Agency, agence basée au Technopark de Casablanca, développe des applications web sur mesure pour les organisations de Rabat : écoles et établissements d’enseignement, associations, fédérations et ordres professionnels, cabinets et prestataires du secteur public, établissements de santé. Plateformes d’inscription, de candidature ou de dépôt de dossiers, portails usagers et adhérents, avec une interface arabe de droite à gauche pensée dès la conception, des rôles et circuits de validation, et une attention à la sécurité, à l’accessibilité et à la loi 09-08. Le projet est piloté à distance, avec des ateliers à Rabat quand ils sont utiles.',
      aboutHooked: about('fr', 'rabat', 'développement web sur mesure, plateformes, portails et intégrations'),
      localContent:
        'Rabat concentre des ministères, des établissements publics, des représentations diplomatiques et des organisations internationales, et autour d’eux des cabinets, bureaux d’études, associations et fédérations, notamment à Agdal, Hay Riad et Souissi. La ville compte aussi des universités, des écoles supérieures, des cliniques et un pôle de services du côté de la Technopolis de Rabat-Salé. Beaucoup de ces organisations gèrent des flux de demandes : candidatures, inscriptions, adhésions, dépôts de dossiers, demandes de rendez-vous ou de documents. Quand ces flux passent par des formulaires papier, des e-mails et des tableurs, les dossiers se perdent, les relances se multiplient et personne n’a de vision claire de l’avancement. Une plateforme sur mesure répond à ces besoins précis, mais elle doit respecter les attentes d’un public bilingue et souvent exigeant : interface arabe aussi soignée que la version française, accessibilité, traçabilité des décisions, sécurité des données personnelles et respect de la loi 09-08. Ce besoin est différent de celui d’un site vitrine, que traite notre page création de sites web à Rabat. Le cadrage, les démonstrations et les recettes se font à distance, avec des ateliers en présentiel à Rabat aux étapes clés si vous le souhaitez.',
      localSectors: [
        { title: 'Enseignement supérieur et écoles', text: 'Plateformes de candidature et d’inscription, espaces étudiants, dépôt de documents et suivi des dossiers par les équipes pédagogiques.' },
        { title: 'Associations, fédérations et ordres professionnels', text: 'Portails adhérents, cotisations, annuaires, espaces documentaires et inscriptions aux événements.' },
        { title: 'Cabinets et prestataires du secteur public', text: 'Outils de gestion de projets, espaces d’échange sécurisés avec les clients et suivi des livrables.' },
        { title: 'Santé', text: 'Prise de rendez-vous et espaces d’information, avec des précautions renforcées pour les données de santé, qui sont des données sensibles.' },
        { title: 'Organisations internationales et ONG', text: 'Plateformes multilingues de candidature, de gestion de programmes et de remontée d’informations de terrain.' },
      ],
      localProblems: [
        { title: 'Des dossiers gérés par e-mail et sur papier', text: 'Candidatures, adhésions ou demandes arrivent par des canaux multiples : pièces manquantes, doublons et aucune vue fiable de l’avancement.' },
        { title: 'Une interface arabe négligée', text: 'Beaucoup d’outils traitent l’arabe comme une traduction ajoutée après coup : mise en page cassée, textes tronqués, usagers arabophones mal servis.' },
        { title: 'Des exigences de sécurité et de traçabilité', text: 'Données personnelles, décisions à justifier, accès à restreindre : un outil générique ne répond pas toujours à ces contraintes.' },
      ],
      localSolutions: [
        { title: 'Cadrage avec les métiers et les usagers', text: 'Ateliers à distance ou à Rabat pour comprendre les processus, les rôles et les priorités, puis définition d’une première version réaliste.' },
        { title: 'Plateforme bilingue native', text: 'Interface français et arabe conçue dès le départ, avec mise en page de droite à gauche, et anglais si nécessaire.' },
        { title: 'Rôles, circuits de validation et traçabilité', text: 'Droits d’accès par profil, étapes de validation, historique des actions et notifications aux usagers.' },
        { title: 'Sécurité, conformité et maintenance', text: 'Bonnes pratiques de sécurité, hébergement choisi avec vous, respect de la loi 09-08, sauvegardes et évolutions planifiées.' },
      ],
      faqs: [
        ...faqs(
          'fr',
          'rabat',
          'Le développement web sur mesure',
          'de développement web sur mesure',
          'elle cadre, conçoit et développe en interne des plateformes bilingues français-arabe avec rôles, circuits de validation et intégrations, pilotées à distance depuis Casablanca, avec des ateliers à Rabat aux étapes clés si le projet le demande.',
        ),
        {
          question: 'Quelle différence avec la création de site web à Rabat ?',
          answer:
            'La création de site web porte sur les sites vitrines, institutionnels et les landing pages. Le développement sur mesure concerne des applications avec des utilisateurs, des données et des règles métier : inscriptions, candidatures, portails, espaces sécurisés et outils internes. La page nationale présente la méthode complète.',
        },
        {
          question: 'Comment se déroule un projet si votre équipe est à Casablanca ?',
          answer:
            'Le cadrage, les démonstrations et la recette se font en visioconférence, avec un environnement de test accessible à vos équipes. Pour les étapes où le présentiel apporte vraiment quelque chose, comme l’atelier de lancement ou la formation des utilisateurs, l’équipe se déplace à Rabat.',
        },
        {
          question: 'Comment respectez-vous la loi 09-08 et la sécurité des données ?',
          answer:
            'Nous limitons les données collectées au nécessaire, prévoyons l’information des personnes, des accès par rôle, le chiffrement des échanges et des sauvegardes. L’hébergement est choisi avec vous selon vos contraintes, et nous vous indiquons les déclarations ou autorisations à demander auprès de la CNDP.',
        },
        {
          question: 'La plateforme peut-elle être accessible aux personnes en situation de handicap ?',
          answer:
            'Oui, c’est à prévoir dès la conception : contrastes, navigation au clavier, textes alternatifs, formulaires lisibles et compatibles avec les lecteurs d’écran, en français comme en arabe. Nous nous appuyons sur les recommandations internationales d’accessibilité du web et testons les parcours principaux.',
        },
        {
          question: 'À qui appartient le code et peut-on connecter nos outils existants ?',
          answer:
            'Les conditions de propriété et de transfert du code sont précisées dans le contrat. La plateforme peut être reliée à vos outils (ERP, CRM, paiement en ligne, messagerie) par des API, pour éviter les ressaisies, après étude de ce que ces outils permettent.',
        },
        {
          question: 'Comment est fixé le budget ?',
          answer:
            'Il dépend du périmètre fonctionnel, du nombre de profils d’utilisateurs, des langues, des intégrations et des exigences de sécurité. Après un cadrage, Hooked Agency remet un devis détaillé par lots, en commençant par une première version exploitable.',
        },
      ],
      seo: {
        title: 'Développement web sur mesure à Rabat | Hooked Agency',
        description:
          'Développement web sur mesure à Rabat : plateformes d’inscription, portails usagers et outils métier bilingues français-arabe, sécurisés et accessibles.',
      },
    },
    en: {
      slug: 'custom-web-development-rabat',
      h1: 'Custom web development in Rabat',
      intro:
        'Enrolment and application platforms, user or member portals, document spaces and internal tools: bilingual French-Arabic web applications, secure and accessible, designed for schools, organisations and service providers in Rabat.',
      directAnswer:
        'Hooked Agency, an agency based at Casablanca Technopark, builds custom web applications for organisations in Rabat: schools and educational institutions, associations, federations and professional bodies, consultancies and public sector service providers, healthcare facilities. Enrolment, application or file submission platforms, user and member portals, with a right-to-left Arabic interface planned from the design stage, roles and approval workflows, and attention to security, accessibility and Moroccan law 09-08. The project is managed remotely, with workshops in Rabat when useful.',
      aboutHooked: about('en', 'rabat', 'custom web development, platforms, portals and integrations'),
      localContent:
        'Rabat is home to ministries, public institutions, embassies and international organisations, surrounded by consultancies, engineering offices, associations and federations, particularly in Agdal, Hay Riad and Souissi. The city also has universities, higher education schools, clinics and a services hub around Technopolis Rabat-Salé. Many of these organisations manage flows of requests: applications, enrolments, memberships, file submissions, appointment or document requests. When these flows go through paper forms, emails and spreadsheets, files get lost, reminders pile up and nobody has a clear view of progress. A custom platform meets these specific needs, but it must live up to the expectations of a bilingual and often demanding audience: an Arabic interface as polished as the French version, accessibility, traceable decisions, personal data security and compliance with law 09-08. This need is different from that of a showcase website, covered by our website creation page for Rabat. Scoping, demos and acceptance testing happen remotely, with in-person workshops in Rabat at key stages if you wish.',
      localSectors: [
        { title: 'Higher education and schools', text: 'Application and enrolment platforms, student spaces, document upload and file tracking by academic teams.' },
        { title: 'Associations, federations and professional bodies', text: 'Member portals, membership fees, directories, document libraries and event registration.' },
        { title: 'Consultancies and public sector providers', text: 'Project management tools, secure client exchange spaces and deliverable tracking.' },
        { title: 'Healthcare', text: 'Appointment booking and information spaces, with reinforced precautions for health data, which is sensitive data.' },
        { title: 'International organisations and NGOs', text: 'Multilingual platforms for applications, programme management and field reporting.' },
      ],
      localProblems: [
        { title: 'Files handled by email and on paper', text: 'Applications, memberships or requests arrive through multiple channels: missing documents, duplicates and no reliable view of progress.' },
        { title: 'A neglected Arabic interface', text: 'Many tools treat Arabic as an afterthought translation: broken layout, truncated text, Arabic-speaking users poorly served.' },
        { title: 'Security and traceability requirements', text: 'Personal data, decisions to justify, restricted access: a generic tool does not always meet these constraints.' },
      ],
      localSolutions: [
        { title: 'Scoping with business teams and users', text: 'Remote or in-person workshops in Rabat to understand processes, roles and priorities, then definition of a realistic first version.' },
        { title: 'Natively bilingual platform', text: 'French and Arabic interface designed from the start, with right-to-left layout, and English if needed.' },
        { title: 'Roles, approval workflows and traceability', text: 'Access rights by profile, approval steps, action history and notifications to users.' },
        { title: 'Security, compliance and maintenance', text: 'Security best practices, hosting chosen with you, compliance with law 09-08, backups and planned updates.' },
      ],
      faqs: [
        ...faqs(
          'en',
          'rabat',
          'Custom web development',
          'custom web development',
          'it scopes, designs and builds bilingual French-Arabic platforms in-house, with roles, approval workflows and integrations, managed remotely from Casablanca with workshops in Rabat at key stages when the project requires it.',
        ),
        {
          question: 'How does this differ from website creation in Rabat?',
          answer:
            'Website creation covers showcase and corporate websites and landing pages. Custom development is about applications with users, data and business rules: enrolments, applications, portals, secure spaces and internal tools. The national page presents the full method.',
        },
        {
          question: 'How does a project work if your team is in Casablanca?',
          answer:
            'Scoping, demos and acceptance testing take place by video call, with a test environment accessible to your teams. For stages where being in the room really helps, such as the kick-off workshop or user training, the team travels to Rabat.',
        },
        {
          question: 'How do you comply with law 09-08 and keep data secure?',
          answer:
            'We limit the data collected to what is necessary and plan for informing people, role-based access, encrypted exchanges and backups. Hosting is chosen with you according to your constraints, and we tell you which declarations or authorisations to request from the CNDP.',
        },
        {
          question: 'Can the platform be accessible to people with disabilities?',
          answer:
            'Yes, it must be planned from the design stage: contrast, keyboard navigation, alternative text, readable forms compatible with screen readers, in French and in Arabic. We follow international web accessibility guidelines and test the main user journeys.',
        },
        {
          question: 'Who owns the code, and can we connect our existing tools?',
          answer:
            'Code ownership and transfer terms are set out in the contract. The platform can be connected to your tools (ERP, CRM, online payment, messaging) through APIs to avoid re-entering data, after studying what those tools allow.',
        },
        {
          question: 'How is the budget set?',
          answer:
            'It depends on the functional scope, the number of user profiles, languages, integrations and security requirements. After scoping, Hooked Agency provides a detailed quote in phases, starting with a usable first version.',
        },
      ],
      seo: {
        title: 'Custom web development in Rabat | Hooked Agency',
        description:
          'Custom web development in Rabat: enrolment platforms, user portals and business tools in French and Arabic, secure and accessible, built by an in-house team.',
      },
    },
    ar: {
      slug: 'تطوير-الويب-حسب-الطلب-الرباط',
      h1: 'تطوير الويب حسب الطلب في الرباط',
      intro:
        'منصات للتسجيل والترشيح وبوابات للمرتفقين أو المنخرطين وفضاءات للوثائق وأدوات داخلية: تطبيقات ويب ثنائية اللغة بالفرنسية والعربية، آمنة وسهلة الولوج، مصممة للمدارس والمؤسسات ومقدمي الخدمات في الرباط.',
      directAnswer:
        'تطور Hooked Agency، الوكالة التي يوجد مقرها في تكنوبارك الدار البيضاء، تطبيقات ويب حسب الطلب للمؤسسات في الرباط: المدارس ومؤسسات التعليم، والجمعيات والجامعات والهيئات المهنية، ومكاتب الاستشارة ومقدمي الخدمات للقطاع العام، والمؤسسات الصحية. منصات للتسجيل أو الترشيح أو إيداع الملفات، وبوابات للمرتفقين والمنخرطين، بواجهة عربية من اليمين إلى اليسار مدروسة منذ التصميم، وأدوار ومسارات مصادقة، مع عناية بالأمن وسهولة الولوج والقانون 09-08. تتم إدارة المشروع عن بعد، مع ورشات في الرباط عندما تكون مفيدة.',
      aboutHooked: about('ar', 'rabat', 'تطوير الويب حسب الطلب والمنصات والبوابات والربط بين الأنظمة'),
      localContent:
        'تضم الرباط الوزارات والمؤسسات العمومية والتمثيليات الدبلوماسية والمنظمات الدولية، ومن حولها مكاتب استشارة ومكاتب دراسات وجمعيات وجامعات رياضية ومهنية، خصوصا في أكدال وحي الرياض والسويسي. وتضم المدينة أيضا جامعات ومدارس عليا ومصحات وقطبا للخدمات في تكنوبوليس الرباط سلا. وتدير كثير من هذه المؤسسات تدفقات من الطلبات: ترشيحات وتسجيلات وانخراطات وإيداع ملفات وطلبات مواعيد أو وثائق. وعندما تمر هذه التدفقات عبر استمارات ورقية ورسائل إلكترونية وجداول، تضيع الملفات وتتكاثر التذكيرات ولا يملك أحد رؤية واضحة للتقدم. تجيب المنصة المطورة حسب الطلب عن هذه الحاجيات الدقيقة، لكن عليها أن ترقى إلى انتظارات جمهور مزدوج اللغة ومتطلب في الغالب: واجهة عربية بنفس عناية النسخة الفرنسية، وسهولة الولوج، وتتبع القرارات، وأمن المعطيات الشخصية، واحترام القانون 09-08. وهذه الحاجة تختلف عن حاجة الموقع التعريفي، الذي تتناوله صفحتنا الخاصة بتصميم المواقع في الرباط. يتم التأطير والعروض التوضيحية والاختبارات عن بعد، مع ورشات حضورية في الرباط في المراحل الأساسية إذا رغبت في ذلك.',
      localSectors: [
        { title: 'التعليم العالي والمدارس', text: 'منصات للترشيح والتسجيل وفضاءات للطلبة وإيداع الوثائق وتتبع الملفات من طرف الفرق البيداغوجية.' },
        { title: 'الجمعيات والجامعات والهيئات المهنية', text: 'بوابات للمنخرطين والاشتراكات والأدلة وفضاءات الوثائق والتسجيل في الفعاليات.' },
        { title: 'مكاتب الاستشارة ومقدمو الخدمات للقطاع العام', text: 'أدوات لإدارة المشاريع وفضاءات آمنة لتبادل الوثائق مع العملاء وتتبع المخرجات.' },
        { title: 'الصحة', text: 'حجز المواعيد وفضاءات المعلومات، مع احتياطات معززة للمعطيات الصحية التي تعد معطيات حساسة.' },
        { title: 'المنظمات الدولية والمنظمات غير الحكومية', text: 'منصات متعددة اللغات للترشيح وإدارة البرامج وجمع المعلومات الميدانية.' },
      ],
      localProblems: [
        { title: 'ملفات تدار بالبريد الإلكتروني والورق', text: 'تصل الترشيحات أو الانخراطات أو الطلبات عبر قنوات متعددة: وثائق ناقصة وتكرار وغياب رؤية موثوقة للتقدم.' },
        { title: 'واجهة عربية مهملة', text: 'كثير من الأدوات تعامل العربية كترجمة مضافة لاحقا: تصميم مختل ونصوص مبتورة ومرتفقون ناطقون بالعربية لا يجدون خدمة جيدة.' },
        { title: 'متطلبات الأمن والتتبع', text: 'معطيات شخصية وقرارات يجب تبريرها وولوج يجب تقييده: الأداة العامة لا تستجيب دائما لهذه القيود.' },
      ],
      localSolutions: [
        { title: 'تأطير مع الفرق والمستعملين', text: 'ورشات عن بعد أو حضوريا في الرباط لفهم المساطر والأدوار والأولويات، ثم تحديد نسخة أولى واقعية.' },
        { title: 'منصة ثنائية اللغة منذ البداية', text: 'واجهة بالفرنسية والعربية مصممة منذ الانطلاق، بتصميم من اليمين إلى اليسار، والإنجليزية عند الحاجة.' },
        { title: 'أدوار ومسارات مصادقة وتتبع', text: 'صلاحيات حسب الملف الشخصي ومراحل مصادقة وسجل للإجراءات وإشعارات للمرتفقين.' },
        { title: 'الأمن والمطابقة والصيانة', text: 'ممارسات أمنية جيدة واستضافة تختار معك واحترام القانون 09-08 ونسخ احتياطية وتطويرات مبرمجة.' },
      ],
      faqs: [
        ...faqs(
          'ar',
          'rabat',
          'تطوير الويب حسب الطلب',
          'تطوير الويب حسب الطلب',
          'تؤطر وتصمم وتطور داخليا منصات ثنائية اللغة بالفرنسية والعربية بأدوار ومسارات مصادقة وربط مع الأنظمة، وتديرها عن بعد من الدار البيضاء مع ورشات في الرباط في المراحل الأساسية عندما يتطلب المشروع ذلك.',
        ),
        {
          question: 'ما الفرق بين هذه الخدمة وتصميم المواقع في الرباط؟',
          answer:
            'يخص تصميم المواقع المواقع التعريفية والمؤسساتية وصفحات الهبوط. أما التطوير حسب الطلب فيتعلق بتطبيقات لها مستعملون ومعطيات وقواعد عمل: التسجيلات والترشيحات والبوابات والفضاءات الآمنة والأدوات الداخلية. وتعرض الصفحة الوطنية المنهجية كاملة.',
        },
        {
          question: 'كيف يسير المشروع إذا كان فريقكم في الدار البيضاء؟',
          answer:
            'يتم التأطير والعروض التوضيحية والاختبارات عبر مكالمات الفيديو، مع بيئة اختبار متاحة لفرقك. وفي المراحل التي يضيف فيها الحضور قيمة حقيقية، مثل ورشة الانطلاق أو تكوين المستعملين، يتنقل الفريق إلى الرباط.',
        },
        {
          question: 'كيف تحترمون القانون 09-08 وأمن المعطيات؟',
          answer:
            'نحصر المعطيات المجمعة في الضروري، ونخطط لإخبار الأشخاص والولوج حسب الأدوار وتشفير التبادلات والنسخ الاحتياطية. تختار الاستضافة معك حسب قيودك، ونوضح لك التصريحات أو الأذونات الواجب طلبها لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي.',
        },
        {
          question: 'هل يمكن أن تكون المنصة في متناول الأشخاص في وضعية إعاقة؟',
          answer:
            'نعم، ويجب التخطيط لذلك منذ التصميم: التباين والتنقل بلوحة المفاتيح والنصوص البديلة واستمارات واضحة ومتوافقة مع قارئات الشاشة، بالفرنسية والعربية. نعتمد التوصيات الدولية لسهولة الولوج إلى الويب ونختبر المسارات الأساسية.',
        },
        {
          question: 'لمن تعود ملكية الشيفرة وهل يمكن ربط أدواتنا الحالية؟',
          answer:
            'تحدد شروط ملكية الشيفرة ونقلها في العقد. ويمكن ربط المنصة بأدواتك (نظام تخطيط الموارد ونظام إدارة العملاء والأداء الإلكتروني والمراسلة) عبر واجهات برمجية لتفادي إعادة إدخال المعطيات، بعد دراسة ما تسمح به هذه الأدوات.',
        },
        {
          question: 'كيف تحدد الميزانية؟',
          answer:
            'تتوقف على النطاق الوظيفي وعدد ملفات المستعملين واللغات وعمليات الربط ومتطلبات الأمن. بعد التأطير، تقدم Hooked Agency عرض سعر مفصلا على مراحل، بدءا بنسخة أولى قابلة للاستعمال.',
        },
      ],
      seo: {
        title: 'تطوير الويب حسب الطلب في الرباط | Hooked Agency',
        description:
          'تطوير الويب حسب الطلب في الرباط: منصات تسجيل وبوابات للمرتفقين وأدوات عمل ثنائية اللغة بالفرنسية والعربية، آمنة وسهلة الولوج، بفريق داخلي متكامل.',
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 6. Génération de leads × Tanger                                     */
  /* ------------------------------------------------------------------ */
  {
    service: 'agence-generation-leads',
    city: 'agence-marketing-tanger',
    justification:
      'Sous-traitants, transitaires et industriels de Tanger cherchent des acheteurs en Europe (campagnes LinkedIn et Google en langues étrangères, pages par capacité ou certification, qualification des demandes de devis) : intention internationale B2B, absente des autres villes. La demande mesurée pour Tanger ne porte que sur les requêtes génériques (« agence marketing digital Tanger », « agence SEO Tanger » en 100 – 1 000). Restent à mesurer « génération de leads Tanger » et « lead generation agency Tangier » ; risque de recouvrement avec le service 121 (leads B2B), d’où le rattachement au service v2 principal et le renvoi vers la page 121 dans la FAQ.',
    fr: {
      slug: 'agence-generation-leads-tanger',
      h1: 'Agence de génération de leads à Tanger',
      intro:
        'Des demandes de devis et de rendez-vous qualifiées auprès d’acheteurs étrangers pour les sous-traitants, industriels et transitaires de Tanger : campagnes LinkedIn et Google à l’international, pages qui présentent vos capacités, et qualification de chaque demande.',
      directAnswer:
        'Hooked Agency, agence basée au Technopark de Casablanca, conçoit des dispositifs de génération de leads pour les entreprises de la région de Tanger qui vendent à l’export : équipementiers et sous-traitants industriels, textile, transport, transit et logistique. Ciblage des acheteurs et décideurs par pays, secteur et fonction sur LinkedIn et Google, pages en anglais et en français qui présentent vos capacités, process et certifications réelles, formulaires de demande de cotation qui qualifient le besoin, puis transmission à vos commerciaux. Le travail se fait à distance, avec des déplacements à Tanger aux étapes clés.',
      aboutHooked: about('fr', 'tanger', 'génération de leads B2B, campagnes d’acquisition internationales et suivi des demandes'),
      localContent:
        'Tanger et sa région se sont développées comme une plateforme industrielle et logistique tournée vers l’export, autour du port de Tanger Med et de zones d’activités où sont installées notamment la filière automobile, le textile et la sous-traitance, ainsi que le transport et le transit. La proximité de l’Europe fait que les clients de ces entreprises sont souvent à l’étranger : acheteurs industriels, responsables achats ou supply chain, chargeurs à la recherche d’un partenaire logistique. Ces décideurs ne cherchent pas « une entreprise à Tanger » : ils cherchent une capacité (un procédé, une certification, un délai, une capacité de stockage) et comparent des fournisseurs de plusieurs pays. Générer des leads depuis Tanger, c’est donc parler leur langue, cibler les bons pays et les bonnes fonctions, et présenter des preuves vérifiables de ce que l’entreprise sait faire. C’est aussi qualifier finement les demandes de cotation, pour que vos équipes commerciales consacrent leur temps aux projets compatibles avec vos volumes et vos délais. Cette page s’inscrit dans notre service de génération de leads, et rejoint notre page spécialisée Génération de leads B2B pour la méthode commune.',
      localSectors: [
        { title: 'Équipementiers et sous-traitance industrielle', text: 'Campagnes vers les acheteurs et ingénieurs achats à l’étranger, pages par procédé et par certification détenue, demandes de cotation qualifiées.' },
        { title: 'Transport, transit et logistique', text: 'Ciblage des chargeurs et responsables supply chain, présentation des flux traités et des services, prise de rendez-vous commerciaux.' },
        { title: 'Textile et confection', text: 'Contact avec des marques et donneurs d’ordre étrangers, présentation des capacités, des délais et du contrôle qualité.' },
        { title: 'Services aux zones industrielles', text: 'Maintenance, sécurité, recrutement ou ingénierie : demandes de devis auprès des entreprises installées dans les zones d’activités de la région.' },
        { title: 'Immobilier d’entreprise et entrepôts', text: 'Demandes de visite et d’information pour des locaux, entrepôts ou terrains destinés aux entreprises.' },
      ],
      localProblems: [
        { title: 'Des acheteurs étrangers difficiles à atteindre', text: 'Les salons et le réseau ne suffisent plus, et les décideurs ciblés reçoivent déjà de nombreuses sollicitations de fournisseurs d’autres pays.' },
        { title: 'Des demandes de cotation mal qualifiées', text: 'Volumes, normes, matières ou délais incompatibles : les commerciaux passent du temps sur des demandes qui n’aboutiront jamais.' },
        { title: 'Un site qui ne montre pas vos capacités', text: 'Pas de version anglaise soignée, pas de pages par procédé ou par certification : l’acheteur ne trouve pas ce qu’il cherche et passe à un autre fournisseur.' },
      ],
      localSolutions: [
        { title: 'Ciblage international par fonction et secteur', text: 'LinkedIn Ads et Google Ads dans les pays visés, sur les fonctions achats, supply chain et ingénierie, avec exclusion des cibles inutiles.' },
        { title: 'Pages par capacité et par certification', text: 'Pages en anglais et en français par procédé, service ou certification réellement détenue, avec photos et vidéos de vos sites.' },
        { title: 'Formulaire de demande de cotation qualifiant', text: 'Questions sur les volumes, normes, matières et délais, pour orienter chaque demande vers le bon interlocuteur.' },
        { title: 'Suivi dans votre CRM et relances', text: 'Statut de chaque demande, séquences de relance avec consentement et optimisation des campagnes sur les rendez-vous obtenus.' },
      ],
      faqs: [
        ...faqs(
          'fr',
          'tanger',
          'La génération de leads',
          'de génération de leads',
          'elle conçoit les pages en anglais et en français, produit les créations et pilote en interne des campagnes LinkedIn et Google vers des acheteurs étrangers, avec un suivi à distance au quotidien et des déplacements à Tanger aux étapes clés.',
        ),
        {
          question: 'Quelle différence avec votre page nationale et votre service Génération de leads B2B ?',
          answer:
            'La page nationale présente notre service de génération de leads B2B et B2C pour tout le Maroc. Notre page Génération de leads B2B détaille la méthode commune aux entreprises qui vendent à d’autres entreprises. Cette page l’applique au cas des entreprises de Tanger qui cherchent des acheteurs à l’étranger.',
        },
        {
          question: 'Peut-on cibler des acheteurs en Europe depuis Tanger ?',
          answer:
            'Oui. LinkedIn Ads et Google Ads permettent de cibler des pays, des secteurs et des fonctions précises. Nous choisissons avec vous les marchés prioritaires selon vos clients actuels et votre capacité à servir chaque pays, puis nous adaptons les messages et les pages à chaque langue.',
        },
        {
          question: 'Dans quelles langues sont rédigées les campagnes ?',
          answer:
            'L’équipe rédige en français, en anglais et en arabe. Pour l’espagnol ou d’autres langues, les textes sont confiés à un traducteur professionnel et validés par vos équipes avant diffusion, afin que les termes techniques soient exacts.',
        },
        {
          question: 'Quelles règles de protection des données s’appliquent ?',
          answer:
            'La loi 09-08 encadre la collecte et l’usage des données personnelles au Maroc, avec les déclarations auprès de la CNDP lorsqu’elles sont nécessaires. Quand les campagnes visent des personnes situées dans l’Union européenne, le RGPD peut aussi s’appliquer : nous prévoyons information, consentement et désinscription simple.',
        },
        {
          question: 'Combien de temps faut-il pour obtenir des rendez-vous avec des acheteurs ?',
          answer:
            'Les cycles d’achat industriels et logistiques sont souvent longs : une demande peut précéder la commande de plusieurs mois. Les premières demandes arrivent une fois les pages et les campagnes en place, puis la qualité s’améliore avec les retours de vos commerciaux. Nous ne promettons pas de volume.',
        },
        {
          question: 'Comment est fixé le budget ?',
          answer:
            'Il dépend des pays visés, des canaux, des langues, de la concurrence sur vos requêtes et du nombre de pages à créer. Après un diagnostic, Hooked Agency remet un devis détaillé ; le budget média est payé directement aux plateformes depuis vos comptes.',
        },
      ],
      seo: {
        title: 'Agence génération de leads à Tanger | Hooked Agency',
        description:
          'Génération de leads à Tanger pour l’industrie, le transit et la logistique : campagnes LinkedIn et Google vers des acheteurs étrangers et cotations qualifiées.',
      },
    },
    en: {
      slug: 'lead-generation-agency-tangier',
      h1: 'Lead generation agency in Tangier',
      intro:
        'Qualified quote and meeting requests from overseas buyers for subcontractors, manufacturers and freight forwarders in Tangier: international LinkedIn and Google campaigns, pages that showcase your capabilities, and qualification of every request.',
      directAnswer:
        'Hooked Agency, an agency based at Casablanca Technopark, builds lead generation systems for export-oriented companies in the Tangier region: automotive suppliers and industrial subcontractors, textiles, transport, freight forwarding and logistics. Targeting of buyers and decision-makers by country, industry and job function on LinkedIn and Google, English and French pages presenting your real capabilities, processes and certifications, quote request forms that qualify the need, then hand-off to your sales team. Work is done remotely, with trips to Tangier at key stages.',
      aboutHooked: about('en', 'tanger', 'B2B lead generation, international acquisition campaigns and lead tracking'),
      localContent:
        'Tangier and its region have developed into an export-oriented industrial and logistics platform, built around the port of Tanger Med and business zones that host the automotive industry, textiles and subcontracting, as well as transport and freight forwarding. Because Europe is so close, these companies’ customers are often abroad: industrial buyers, purchasing or supply chain managers, shippers looking for a logistics partner. These decision-makers are not searching for “a company in Tangier”: they are looking for a capability (a process, a certification, a lead time, storage capacity) and compare suppliers from several countries. Generating leads from Tangier therefore means speaking their language, targeting the right countries and job functions, and presenting verifiable evidence of what the company can do. It also means qualifying quote requests carefully, so your sales teams spend their time on projects that match your volumes and lead times. This page is part of our lead generation service and connects to our dedicated B2B Lead Generation page for the shared method.',
      localSectors: [
        { title: 'Automotive suppliers and industrial subcontracting', text: 'Campaigns aimed at buyers and purchasing engineers abroad, pages by process and by certification held, qualified quote requests.' },
        { title: 'Transport, freight forwarding and logistics', text: 'Targeting shippers and supply chain managers, presenting the flows handled and services, booking sales meetings.' },
        { title: 'Textiles and garment manufacturing', text: 'Reaching overseas brands and buyers, presenting capacity, lead times and quality control.' },
        { title: 'Services to industrial zones', text: 'Maintenance, security, recruitment or engineering: quote requests from companies based in the region’s business zones.' },
        { title: 'Commercial real estate and warehouses', text: 'Viewing and information requests for premises, warehouses or land intended for businesses.' },
      ],
      localProblems: [
        { title: 'Overseas buyers who are hard to reach', text: 'Trade shows and networking are no longer enough, and the targeted decision-makers already receive many approaches from suppliers in other countries.' },
        { title: 'Poorly qualified quote requests', text: 'Incompatible volumes, standards, materials or lead times: sales reps spend time on requests that will never close.' },
        { title: 'A website that does not show your capabilities', text: 'No polished English version, no pages by process or certification: buyers cannot find what they need and move on to another supplier.' },
      ],
      localSolutions: [
        { title: 'International targeting by function and industry', text: 'LinkedIn Ads and Google Ads in the target countries, aimed at purchasing, supply chain and engineering roles, excluding irrelevant audiences.' },
        { title: 'Pages by capability and certification', text: 'English and French pages by process, service or certification actually held, with photos and videos of your sites.' },
        { title: 'A qualifying quote request form', text: 'Questions on volumes, standards, materials and lead times, to route each request to the right contact.' },
        { title: 'CRM tracking and follow-up', text: 'Status of each request, follow-up sequences with consent and campaign optimisation on meetings booked.' },
      ],
      faqs: [
        ...faqs(
          'en',
          'tanger',
          'Lead generation',
          'lead generation',
          'it designs the English and French pages, produces the creatives and runs LinkedIn and Google campaigns aimed at overseas buyers in-house, with remote day-to-day management and trips to Tangier at key stages.',
        ),
        {
          question: 'How does this page differ from your national page and your B2B Lead Generation service?',
          answer:
            'The national page presents our B2B and B2C lead generation service for all of Morocco. Our B2B Lead Generation page details the method shared by companies that sell to other businesses. This page applies it to Tangier companies looking for buyers abroad.',
        },
        {
          question: 'Can we target buyers in Europe from Tangier?',
          answer:
            'Yes. LinkedIn Ads and Google Ads allow targeting specific countries, industries and job functions. We choose priority markets with you based on your current customers and your ability to serve each country, then adapt messages and pages to each language.',
        },
        {
          question: 'In which languages are the campaigns written?',
          answer:
            'The team writes in French, English and Arabic. For Spanish or other languages, texts are handed to a professional translator and approved by your teams before going live, so that technical terms are accurate.',
        },
        {
          question: 'Which data protection rules apply?',
          answer:
            'Moroccan law 09-08 governs the collection and use of personal data, with CNDP declarations where required. When campaigns target people located in the European Union, the GDPR may also apply: we plan for clear information, consent and easy unsubscription.',
        },
        {
          question: 'How long does it take to get meetings with buyers?',
          answer:
            'Industrial and logistics buying cycles are often long: a request can come months before an order. First requests arrive once pages and campaigns are live, then quality improves with your sales team’s feedback. We do not promise volumes.',
        },
        {
          question: 'How is the budget set?',
          answer:
            'It depends on the target countries, channels, languages, competition on your queries and the number of pages to build. After a diagnosis, Hooked Agency provides a detailed quote; ad spend is paid directly to the platforms from your accounts.',
        },
      ],
      seo: {
        title: 'Lead generation agency in Tangier | Hooked Agency',
        description:
          'Lead generation in Tangier for industry, freight forwarding and logistics: LinkedIn and Google campaigns aimed at overseas buyers, qualified quote requests.',
      },
    },
    ar: {
      slug: 'وكالة-توليد-العملاء-المحتملين-طنجة',
      h1: 'وكالة توليد العملاء المحتملين في طنجة',
      intro:
        'طلبات عروض أسعار ومواعيد مؤهلة من مشترين أجانب للمناولين والمصنعين ووكلاء العبور في طنجة: حملات LinkedIn وGoogle على المستوى الدولي، وصفحات تعرض قدراتك، وتأهيل كل طلب.',
      directAnswer:
        'تصمم Hooked Agency، الوكالة التي يوجد مقرها في تكنوبارك الدار البيضاء، منظومات لتوليد العملاء المحتملين لشركات جهة طنجة الموجهة نحو التصدير: مجهزو السيارات والمناولون الصناعيون والنسيج والنقل والعبور واللوجستيك. استهداف المشترين وأصحاب القرار حسب البلد والقطاع والمنصب على LinkedIn وGoogle، وصفحات بالإنجليزية والفرنسية تعرض قدراتك ومراحلك وشواهدك الحقيقية، ونماذج لطلب عروض الأسعار تؤهل الحاجة، ثم التسليم لفريق مبيعاتك. يتم العمل عن بعد، مع تنقلات إلى طنجة في المراحل الأساسية.',
      aboutHooked: about('ar', 'tanger', 'توليد العملاء المحتملين للشركات وحملات الاستقطاب الدولية وتتبع الطلبات'),
      localContent:
        'تطورت طنجة وجهتها لتصبح منصة صناعية ولوجستية موجهة نحو التصدير، حول ميناء طنجة المتوسط ومناطق أنشطة تحتضن خصوصا صناعة السيارات والنسيج والمناولة، إضافة إلى النقل والعبور. وبسبب القرب من أوروبا، يوجد زبناء هذه الشركات في الخارج غالبا: مشترون صناعيون ومسؤولو مشتريات أو سلاسل إمداد وشاحنون يبحثون عن شريك لوجستي. لا يبحث هؤلاء عن «شركة في طنجة»، بل عن قدرة معينة (مسطرة صناعية أو شهادة أو أجل تسليم أو طاقة تخزين)، ويقارنون بين موردين من عدة بلدان. لذلك يعني توليد العملاء المحتملين انطلاقا من طنجة التحدث بلغتهم، واستهداف البلدان والمناصب المناسبة، وتقديم أدلة قابلة للتحقق على ما تتقنه الشركة. ويعني أيضا تأهيل طلبات عروض الأسعار بدقة، حتى يخصص فريق مبيعاتك وقته للمشاريع التي تناسب كمياتك وآجالك. وتندرج هذه الصفحة ضمن خدمتنا لتوليد العملاء المحتملين، وترتبط بصفحتنا المتخصصة في توليد العملاء للشركات للاطلاع على المنهجية المشتركة.',
      localSectors: [
        { title: 'مجهزو السيارات والمناولة الصناعية', text: 'حملات موجهة للمشترين ومهندسي المشتريات في الخارج، وصفحات حسب المسطرة الصناعية والشهادة المحصل عليها، وطلبات عروض أسعار مؤهلة.' },
        { title: 'النقل والعبور واللوجستيك', text: 'استهداف الشاحنين ومسؤولي سلاسل الإمداد، وعرض التدفقات المعالجة والخدمات، وحجز مواعيد تجارية.' },
        { title: 'النسيج والألبسة', text: 'التواصل مع علامات وآمرين بالشغل أجانب، وعرض القدرات والآجال ومراقبة الجودة.' },
        { title: 'الخدمات الموجهة للمناطق الصناعية', text: 'الصيانة أو الحراسة أو التوظيف أو الهندسة: طلبات عروض أسعار من الشركات الموجودة في مناطق الأنشطة بالجهة.' },
        { title: 'العقار المهني والمستودعات', text: 'طلبات زيارة ومعلومات لمحلات أو مستودعات أو أراض موجهة للشركات.' },
      ],
      localProblems: [
        { title: 'مشترون أجانب يصعب الوصول إليهم', text: 'لم تعد المعارض والعلاقات كافية، وأصحاب القرار المستهدفون يتلقون أصلا عروضا كثيرة من موردين في بلدان أخرى.' },
        { title: 'طلبات عروض أسعار غير مؤهلة', text: 'كميات أو معايير أو مواد أو آجال غير ملائمة: يقضي فريق المبيعات وقته في طلبات لن تتحول أبدا إلى صفقات.' },
        { title: 'موقع لا يظهر قدراتك', text: 'لا نسخة إنجليزية متقنة ولا صفحات حسب المسطرة أو الشهادة: لا يجد المشتري ما يبحث عنه فينتقل إلى مورد آخر.' },
      ],
      localSolutions: [
        { title: 'استهداف دولي حسب المنصب والقطاع', text: 'إعلانات LinkedIn وGoogle في البلدان المستهدفة، موجهة لمناصب المشتريات وسلاسل الإمداد والهندسة، مع استبعاد الفئات غير المفيدة.' },
        { title: 'صفحات حسب القدرة والشهادة', text: 'صفحات بالإنجليزية والفرنسية حسب المسطرة أو الخدمة أو الشهادة المحصل عليها فعلا، مع صور وفيديوهات لمواقعك.' },
        { title: 'نموذج طلب عرض سعر يؤهل الحاجة', text: 'أسئلة حول الكميات والمعايير والمواد والآجال، لتوجيه كل طلب إلى المخاطب المناسب.' },
        { title: 'تتبع في نظام إدارة العملاء وتذكيرات', text: 'حالة كل طلب، وسلاسل تذكير بموافقة الأشخاص، وتحسين الحملات على أساس المواعيد المحصلة.' },
      ],
      faqs: [
        ...faqs(
          'ar',
          'tanger',
          'توليد العملاء المحتملين',
          'توليد العملاء المحتملين',
          'تصمم الصفحات بالإنجليزية والفرنسية وتنتج المواد الإبداعية وتدير داخليا حملات LinkedIn وGoogle موجهة لمشترين أجانب، مع متابعة يومية عن بعد وتنقلات إلى طنجة في المراحل الأساسية.',
        ),
        {
          question: 'ما الفرق بين هذه الصفحة والصفحة الوطنية وخدمة توليد العملاء للشركات؟',
          answer:
            'تعرض الصفحة الوطنية خدمتنا لتوليد العملاء المحتملين للشركات والأفراد في كل المغرب. وتفصل صفحة توليد العملاء للشركات المنهجية المشتركة بين الشركات التي تبيع لشركات أخرى. أما هذه الصفحة فتطبقها على شركات طنجة التي تبحث عن مشترين في الخارج.',
        },
        {
          question: 'هل يمكن استهداف مشترين في أوروبا انطلاقا من طنجة؟',
          answer:
            'نعم. تتيح إعلانات LinkedIn وGoogle استهداف بلدان وقطاعات ومناصب محددة. نختار معك الأسواق ذات الأولوية حسب زبنائك الحاليين وقدرتك على خدمة كل بلد، ثم نكيف الرسائل والصفحات مع كل لغة.',
        },
        {
          question: 'بأي لغات تكتب الحملات؟',
          answer:
            'يكتب الفريق بالفرنسية والإنجليزية والعربية. أما الإسبانية أو اللغات الأخرى فتسند نصوصها إلى مترجم محترف وتصادق عليها فرقك قبل النشر، حتى تكون المصطلحات التقنية دقيقة.',
        },
        {
          question: 'ما هي قواعد حماية المعطيات المطبقة؟',
          answer:
            'يؤطر القانون 09-08 جمع المعطيات الشخصية واستعمالها في المغرب، مع التصريح لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي عند الحاجة. وعندما تستهدف الحملات أشخاصا مقيمين في الاتحاد الأوروبي، قد تنطبق أيضا اللائحة العامة لحماية البيانات: نخطط للإخبار والموافقة وإلغاء الاشتراك بسهولة.',
        },
        {
          question: 'كم من الوقت يلزم للحصول على مواعيد مع المشترين؟',
          answer:
            'غالبا ما تكون دورات الشراء الصناعية واللوجستية طويلة: قد يسبق الطلب الصفقة بعدة أشهر. تصل الطلبات الأولى بعد إطلاق الصفحات والحملات، ثم تتحسن الجودة مع ملاحظات فريق مبيعاتك. لا نعد بعدد معين من الطلبات.',
        },
        {
          question: 'كيف تحدد الميزانية؟',
          answer:
            'تتوقف على البلدان المستهدفة والقنوات واللغات ومستوى المنافسة على طلبات البحث وعدد الصفحات المطلوبة. بعد التشخيص، تقدم Hooked Agency عرض سعر مفصلا، وتدفع ميزانية الإعلانات مباشرة للمنصات من حساباتك.',
        },
      ],
      seo: {
        title: 'وكالة توليد العملاء المحتملين في طنجة | Hooked',
        description:
          'توليد العملاء المحتملين في طنجة للصناعة والعبور واللوجستيك: حملات LinkedIn وGoogle موجهة لمشترين أجانب وطلبات عروض أسعار مؤهلة لفريق مبيعاتكم.',
      },
    },
  },
]
