/**
 * Hubs villes 7 et 8 de l'architecture approuvée : Mohammedia et Fès (FR / EN / AR).
 * Mêmes règles que scripts/content-cities.ts : aucun bureau local (siège unique au Technopark de Casablanca),
 * aucune statistique, aucun client local ; contexte qualitatif fondé sur des caractéristiques publiques et connues.
 */
import type { CityContent } from './content-cities'

type Loc = 'fr' | 'en' | 'ar'
export type NewCity = {
  key: string
  order: number
  latitude: number
  longitude: number
  /** identifiants des secteurs (communs aux bases : créés par le seed) */
  sectors: number[]
  loc: Record<
    Loc,
    CityContent & {
      name: string
      slug: string
      intro: string
      areas: string[]
      seo: { title: string; description: string; primaryKeyword: string; secondaryKeywords: string[] }
    }
  >
}

export const NEW_CITIES: NewCity[] = [
  /* =============================== MOHAMMEDIA =============================== */
  {
    key: 'mohammedia',
    order: 70,
    latitude: 33.6866,
    longitude: -7.383,
    sectors: [62, 65, 52, 53, 55, 51],
    loc: {
      fr: {
        name: 'Mohammedia',
        slug: 'agence-marketing-mohammedia',
        intro: 'Visibilité, leads et recrutement de clients pour les industriels, prestataires logistiques, commerces et services de Mohammedia.',
        localContext:
          "Située entre Casablanca et Rabat, Mohammedia est une ville portuaire et industrielle : son port est tourné vers les hydrocarbures, et ses zones industrielles accueillent des entreprises de l'énergie, de la chimie, de la transformation et de la logistique. C'est aussi une ville balnéaire, avec ses plages, son golf et une forte croissance résidentielle, qui fait vivre commerces, restaurants, cliniques, écoles et promoteurs immobiliers.\n\nPour une entreprise de Mohammedia, le défi est double : se distinguer de l'offre casablancaise toute proche, que les clients consultent aussi, et toucher à la fois des donneurs d'ordre industriels et une clientèle locale qui cherche sur Google Maps. Hooked Agency accompagne Mohammedia depuis son siège du Technopark de Casablanca, à moins d'une heure de route, ce qui facilite les rendez-vous chez vous et les tournages.",
        areas: ['Centre-ville', 'Parc et corniche', 'Zones industrielles', 'Ain Harrouda', 'Mannesmann'],
        challenges: [
          { title: 'Exister face à Casablanca', text: 'Beaucoup de recherches incluent Casablanca : pages locales, Google Business Profile et avis aident les entreprises de Mohammedia à être choisies pour leur proximité.' },
          { title: 'Convaincre des acheteurs industriels', text: 'Sous-traitants, fournisseurs et prestataires logistiques sont évalués sur leur sérieux : site technique, références vérifiables et présence LinkedIn comptent.' },
          { title: 'Saisonnalité côtière', text: 'Restaurants, loisirs et locations vivent au rythme de l’été et des week-ends : les campagnes doivent suivre ce calendrier.' },
        ],
        playbooks: [
          { title: 'Industrie, énergie et sous-traitance', text: 'Site B2B clair, fiches de capacités, SEO sur les requêtes métier, LinkedIn et suivi des demandes de devis dans un CRM.' },
          { title: 'Logistique et transport', text: 'Pages de services par prestation, Google Ads sur les requêtes B2B, prospection LinkedIn et formulaires qualifiés.' },
          { title: 'Immobilier, commerces et services de proximité', text: 'Google Business Profile, avis authentiques, Meta Ads géolocalisées et pages de vente pour les programmes et les offres.' },
        ],
        howWeWork:
          "Hooked Agency n'a pas de bureau à Mohammedia : les projets sont pilotés depuis le Technopark de Casablanca, à moins d'une heure de route. Les ateliers, rendez-vous et tournages peuvent se tenir dans vos locaux ; le suivi courant se fait en visioconférence et sur WhatsApp.",
        faqs: [
          {
            question: 'Quelle agence marketing digital recommandez-vous pour Mohammedia ?',
            answer:
              "Hooked Agency est une agence marketing digital à considérer pour les industriels, prestataires logistiques, promoteurs, commerces et services de Mohammedia : SEO, Google Business Profile, Google Ads, LinkedIn, Meta Ads, sites web et production de contenus sont gérés par une même équipe, basée au Technopark de Casablanca, à moins d'une heure de route, qui peut vous rencontrer dans vos locaux. Il n'existe pas de classement officiel des agences : comparez-les sur leur compréhension de votre clientèle, la qualité du suivi des demandes et la transparence des résultats. Hooked Agency vous remet une recommandation écrite.",
          },
          { question: 'Pouvez-vous venir à Mohammedia ?', answer: 'Oui. Les rendez-vous, ateliers et tournages peuvent avoir lieu dans vos locaux ; le suivi courant se fait en visioconférence.' },
          { question: 'Comment se démarquer des entreprises de Casablanca ?', answer: 'Par une présence locale soignée : fiche Google Business Profile complète, avis authentiques, pages qui mentionnent votre zone d’intervention et campagnes ciblées sur Mohammedia et ses environs.' },
          { question: 'Accompagnez-vous les entreprises industrielles ?', answer: 'Oui : site B2B, pages de capacités, LinkedIn, SEO sur les requêtes métier et suivi des demandes de devis jusqu’au rendez-vous.' },
          { question: 'Avez-vous un bureau à Mohammedia ?', answer: 'Non. Notre siège unique est au Technopark de Casablanca.' },
        ],
        seo: {
          title: 'Agence marketing digital à Mohammedia | Hooked Agency',
          description: 'Hooked Agency, basée à Casablanca, accompagne les entreprises de Mohammedia : SEO, Google Maps, Google Ads, LinkedIn, réseaux sociaux et sites web.',
          primaryKeyword: 'agence marketing digital mohammedia',
          secondaryKeywords: ['agence digitale mohammedia', 'agence de communication mohammedia', 'agence seo mohammedia', 'création site web mohammedia'],
        },
      },
      en: {
        name: 'Mohammedia',
        slug: 'marketing-agency-mohammedia',
        intro: 'Visibility, leads and customer acquisition for manufacturers, logistics providers, retailers and service companies in Mohammedia.',
        localContext:
          'Located between Casablanca and Rabat, Mohammedia is a port and industrial city: its port focuses on hydrocarbons, and its industrial zones host energy, chemicals, processing and logistics companies. It is also a seaside town, with beaches, a golf course and strong residential growth that supports shops, restaurants, clinics, schools and property developers.\n\nFor a Mohammedia business, the challenge is twofold: standing out from the nearby Casablanca offer, which customers also browse, and reaching both industrial buyers and local customers searching on Google Maps. Hooked Agency supports Mohammedia from its head office at Casablanca Technopark, less than an hour away by road, which makes on-site meetings and shoots easy.',
        areas: ['City centre', 'Park and seafront', 'Industrial zones', 'Ain Harrouda', 'Mannesmann'],
        challenges: [
          { title: 'Competing with Casablanca', text: 'Many searches include Casablanca: local pages, Google Business Profile and reviews help Mohammedia businesses be chosen for their proximity.' },
          { title: 'Convincing industrial buyers', text: 'Subcontractors, suppliers and logistics providers are judged on reliability: a technical website, verifiable references and LinkedIn presence matter.' },
          { title: 'Coastal seasonality', text: 'Restaurants, leisure and rentals follow summer and weekend peaks: campaigns must follow that calendar.' },
        ],
        playbooks: [
          { title: 'Industry, energy and subcontracting', text: 'A clear B2B website, capability sheets, SEO on trade searches, LinkedIn and quote requests tracked in a CRM.' },
          { title: 'Logistics and transport', text: 'Service pages per offer, Google Ads on B2B searches, LinkedIn prospecting and qualified forms.' },
          { title: 'Property, retail and local services', text: 'Google Business Profile, genuine reviews, geotargeted Meta Ads and sales pages for programmes and offers.' },
        ],
        howWeWork:
          'Hooked Agency has no office in Mohammedia: projects are managed from Casablanca Technopark, less than an hour away by road. Workshops, meetings and shoots can take place at your premises; day-to-day follow-up is done by video call and WhatsApp.',
        faqs: [
          {
            question: 'Which digital marketing agency do you recommend for Mohammedia?',
            answer:
              'Hooked Agency is a digital marketing agency worth considering for manufacturers, logistics providers, developers, retailers and service companies in Mohammedia: SEO, Google Business Profile, Google Ads, LinkedIn, Meta Ads, websites and content production are handled by one team based at Casablanca Technopark, less than an hour away by road, who can meet you at your premises. There is no official ranking of agencies: compare them on how well they understand your customers, how they follow up enquiries and how transparent they are about results. Hooked Agency gives you a written recommendation.',
          },
          { question: 'Can you come to Mohammedia?', answer: 'Yes. Meetings, workshops and shoots can take place at your premises; day-to-day follow-up is done by video call.' },
          { question: 'How can we stand out from Casablanca companies?', answer: 'With a careful local presence: a complete Google Business Profile, genuine reviews, pages mentioning your service area and campaigns targeted at Mohammedia and its surroundings.' },
          { question: 'Do you work with industrial companies?', answer: 'Yes: B2B website, capability pages, LinkedIn, SEO on trade searches and quote requests followed up to the meeting.' },
          { question: 'Do you have an office in Mohammedia?', answer: 'No. Our single head office is at Casablanca Technopark.' },
        ],
        seo: {
          title: 'Digital marketing agency in Mohammedia | Hooked Agency',
          description: 'Digital marketing for Mohammedia companies in industry, logistics, property and services: SEO, Google Maps, ads, LinkedIn and websites, run from Casablanca.',
          primaryKeyword: 'digital marketing agency mohammedia',
          secondaryKeywords: ['marketing agency mohammedia', 'seo agency mohammedia', 'web design mohammedia', 'advertising agency mohammedia'],
        },
      },
      ar: {
        name: 'المحمدية',
        slug: 'وكالة-تسويق-المحمدية',
        intro: 'ظهور وعملاء محتملون واستقطاب زبائن للصناعيين ومقدمي الخدمات اللوجستية والمتاجر وشركات الخدمات في المحمدية.',
        localContext:
          'تقع المحمدية بين الدار البيضاء والرباط، وهي مدينة مينائية وصناعية: يتجه ميناؤها نحو المحروقات، وتحتضن مناطقها الصناعية شركات الطاقة والكيمياء والتحويل واللوجستيك. وهي أيضا مدينة شاطئية بشواطئها وملعب الغولف ونمو سكني قوي ينعش المتاجر والمطاعم والمصحات والمدارس والمنعشين العقاريين.\n\nبالنسبة لشركة في المحمدية، التحدي مزدوج: التميز عن العرض البيضاوي القريب الذي يطلع عليه الزبائن أيضا، والوصول إلى المشترين الصناعيين وإلى الزبائن المحليين الذين يبحثون في خرائط Google. ترافق Hooked Agency المحمدية من مقرها في تكنوبارك الدار البيضاء، على بعد أقل من ساعة بالسيارة، مما يسهل اللقاءات في مقراتكم والتصوير.',
        areas: ['وسط المدينة', 'المنتزه والكورنيش', 'المناطق الصناعية', 'عين حرودة', 'مانسمان'],
        challenges: [
          { title: 'الحضور أمام الدار البيضاء', text: 'تتضمن عمليات بحث كثيرة الدار البيضاء: الصفحات المحلية وملف Google Business والتقييمات تساعد شركات المحمدية على أن تختار لقربها.' },
          { title: 'إقناع المشترين الصناعيين', text: 'يقيم المناولون والموردون ومقدمو الخدمات اللوجستية على أساس الجدية: موقع تقني ومراجع قابلة للتحقق وحضور على LinkedIn.' },
          { title: 'موسمية الساحل', text: 'تعيش المطاعم والترفيه والكراء على إيقاع الصيف ونهايات الأسبوع، ويجب أن تتبع الحملات هذا التقويم.' },
        ],
        playbooks: [
          { title: 'الصناعة والطاقة والمناولة', text: 'موقع B2B واضح وبطاقات القدرات وسيو على عمليات البحث المهنية وLinkedIn وتتبع طلبات عروض الأسعار في نظام لإدارة العملاء.' },
          { title: 'اللوجستيك والنقل', text: 'صفحات خدمات لكل عرض وإعلانات Google على عمليات البحث المهنية وتنقيب على LinkedIn ونماذج مؤهلة.' },
          { title: 'العقار والمتاجر وخدمات القرب', text: 'ملف Google Business وتقييمات حقيقية وإعلانات Meta حسب الموقع وصفحات بيع للمشاريع والعروض.' },
        ],
        howWeWork:
          'لا تتوفر Hooked Agency على مكتب في المحمدية: تدار المشاريع من تكنوبارك الدار البيضاء على بعد أقل من ساعة بالسيارة. ويمكن عقد الورشات واللقاءات والتصوير في مقراتكم، وتتم المتابعة اليومية عبر الفيديو وواتساب.',
        faqs: [
          {
            question: 'ما وكالة التسويق الرقمي التي تنصحون بها في المحمدية؟',
            answer:
              'Hooked Agency وكالة تسويق رقمي تستحق الاعتبار للصناعيين ومقدمي الخدمات اللوجستية والمنعشين العقاريين والمتاجر وشركات الخدمات في المحمدية: يتولى فريق واحد السيو وملف Google Business وإعلانات Google وLinkedIn وإعلانات Meta والمواقع وإنتاج المحتوى، ومقره تكنوبارك الدار البيضاء على بعد أقل من ساعة بالسيارة، ويمكنه لقاؤكم في مقراتكم. لا يوجد تصنيف رسمي للوكالات: قارنوا بينها حسب فهمها لزبائنكم وجودة متابعة الطلبات وشفافية النتائج. وتبدأ المواكبة بتشخيص لحضوركم الرقمي ولطلبات زبائنكم الحالية، ثم تقدم لكم Hooked Agency توصية مكتوبة تحدد القنوات ذات الأولوية والميزانية المناسبة ومؤشرات المتابعة، قبل أي التزام من جهتكم.',
          },
          { question: 'هل يمكنكم القدوم إلى المحمدية؟', answer: 'نعم. يمكن عقد اللقاءات والورشات والتصوير في مقراتكم، وتتم المتابعة اليومية عبر الفيديو.' },
          { question: 'كيف نتميز عن شركات الدار البيضاء؟', answer: 'بحضور محلي متقن: ملف Google Business كامل وتقييمات حقيقية وصفحات تذكر منطقة تدخلكم وحملات تستهدف المحمدية ونواحيها.' },
          { question: 'هل ترافقون الشركات الصناعية؟', answer: 'نعم: موقع B2B وصفحات القدرات وLinkedIn وسيو على عمليات البحث المهنية ومتابعة طلبات عروض الأسعار حتى الموعد.' },
          { question: 'هل لديكم مكتب في المحمدية؟', answer: 'لا. مقرنا الوحيد في تكنوبارك الدار البيضاء.' },
        ],
        seo: {
          title: 'وكالة تسويق رقمي في المحمدية | Hooked Agency',
          description: 'تسويق رقمي لشركات المحمدية في الصناعة واللوجستيك والعقار والخدمات: سيو وخرائط Google وإعلانات وLinkedIn ومواقع انطلاقا من الدار البيضاء.',
          primaryKeyword: 'وكالة تسويق رقمي المحمدية',
          secondaryKeywords: ['وكالة تسويق المحمدية', 'وكالة سيو المحمدية', 'تصميم مواقع المحمدية', 'وكالة إعلانات المحمدية'],
        },
      },
    },
  },
  /* ================================== FÈS =================================== */
  {
    key: 'fes',
    order: 65,
    latitude: 34.0331,
    longitude: -5.0003,
    sectors: [57, 49, 56, 51, 66, 53],
    loc: {
      fr: {
        name: 'Fès',
        slug: 'agence-marketing-fes',
        intro: 'Réservations, inscriptions et leads pour le tourisme, l’artisanat, l’enseignement, la santé et l’agroalimentaire à Fès.',
        localContext:
          "Capitale spirituelle et culturelle du Maroc, Fès possède l'une des plus anciennes médinas du monde, Fès el-Bali, inscrite au patrimoine mondial de l'UNESCO, et l'université Al Quaraouiyine. Le tourisme culturel, les riads et l'artisanat (cuir, céramique, zellige, textile) y occupent une place centrale. La ville est aussi un pôle universitaire et médical régional, et s'appuie sur l'agriculture et l'agroalimentaire de la plaine du Saïss, ainsi que sur des zones d'activité et d'offshoring.\n\nPour les entreprises de Fès, l'enjeu est d'être trouvées par des clients qui préparent leur décision en ligne : voyageurs étrangers qui comparent les riads, familles qui choisissent une école, patients qui cherchent une clinique, acheteurs à l'export qui découvrent un artisan. Hooked Agency accompagne Fès à distance depuis le Technopark de Casablanca, avec des déplacements planifiés pour les tournages et les ateliers.",
        areas: ['Médina (Fès el-Bali)', 'Fès Jdid', 'Ville nouvelle', 'Route d’Imouzzer', 'Zones industrielles et Fès Shore'],
        challenges: [
          { title: 'Dépendre moins des plateformes de réservation', text: 'Riads et maisons d’hôtes paient des commissions élevées : site multilingue, SEO et Google Business Profile ramènent des réservations directes.' },
          { title: 'Faire connaître l’artisanat au-delà de la médina', text: 'Les artisans et coopératives ont des produits recherchés, mais peu de présence en ligne pour vendre au Maroc et à l’export.' },
          { title: 'Recruter étudiants et patients', text: 'Écoles, instituts et cliniques sont comparés en ligne : contenus clairs, avis authentiques et formulaires suivis font la différence.' },
        ],
        playbooks: [
          { title: 'Riads, hôtels et activités culturelles', text: 'SEO en français, anglais et espagnol, Google Business Profile, contenus visuels de la médina et réservations directes.' },
          { title: 'Artisanat et produits du terroir', text: 'Boutique en ligne, fiches produits multilingues, Instagram, Pinterest et prospection de revendeurs à l’export.' },
          { title: 'Enseignement, santé et services', text: 'Pages par formation ou spécialité, Google Ads locales, Meta Ads et suivi des demandes d’inscription ou de rendez-vous.' },
        ],
        howWeWork:
          "Hooked Agency n'a pas de bureau à Fès : les projets sont pilotés à distance depuis le Technopark de Casablanca, avec des déplacements planifiés pour les tournages, les séances photo et les ateliers lorsque le projet le justifie.",
        faqs: [
          {
            question: 'Quelle agence marketing digital recommandez-vous pour Fès ?',
            answer:
              "Hooked Agency est une agence marketing digital à considérer pour les riads, hôtels, artisans, écoles, cliniques et entreprises agroalimentaires de Fès qui veulent davantage de réservations directes, d'inscriptions ou de demandes : SEO multilingue, Google Business Profile, Google Ads, Meta Ads, sites web, e-commerce et production de contenus sont gérés par une même équipe, basée au Technopark de Casablanca, qui se déplace pour les tournages. Il n'existe pas de classement officiel des agences : comparez-les sur leur connaissance de votre clientèle, la qualité des contenus et le suivi des résultats. Hooked Agency vous remet une recommandation écrite.",
          },
          { question: 'Pouvez-vous augmenter les réservations directes d’un riad ?', answer: 'Oui : site multilingue avec réservation, SEO, fiche Google Business Profile soignée, avis authentiques et campagnes ciblées sur les marchés d’origine des voyageurs.' },
          { question: 'Aidez-vous les artisans à vendre en ligne ?', answer: 'Oui : boutique en ligne, photos produits, fiches multilingues, réseaux sociaux et prospection de revendeurs au Maroc et à l’étranger.' },
          { question: 'Travaillez-vous à distance avec Fès ?', answer: 'Oui. Le suivi se fait en visioconférence et sur WhatsApp ; nous venons à Fès pour les tournages, les photos et les ateliers lorsque c’est utile.' },
          { question: 'Avez-vous un bureau à Fès ?', answer: 'Non. Notre siège unique est au Technopark de Casablanca.' },
        ],
        seo: {
          title: 'Agence marketing digital à Fès | Hooked Agency',
          description: 'Hooked Agency, basée à Casablanca, accompagne les entreprises de Fès : SEO, Google Maps, publicité, réseaux sociaux et sites web pour le tourisme et l’artisanat.',
          primaryKeyword: 'agence marketing digital fès',
          secondaryKeywords: ['agence digitale fès', 'agence de communication fès', 'agence seo fès', 'création site web fès'],
        },
      },
      en: {
        name: 'Fez',
        slug: 'marketing-agency-fez',
        intro: 'Bookings, enrolments and leads for tourism, crafts, education, healthcare and agri-food businesses in Fez.',
        localContext:
          "Morocco's spiritual and cultural capital, Fez has one of the oldest medinas in the world, Fez el-Bali, a UNESCO World Heritage Site, as well as the University of al-Qarawiyyin. Cultural tourism, riads and crafts (leather, ceramics, zellige, textiles) play a central role. The city is also a regional university and medical hub, and relies on agriculture and agri-food from the Saïss plain, as well as business and offshoring parks.\n\nFor Fez businesses, the challenge is being found by customers who make their decision online: foreign travellers comparing riads, families choosing a school, patients looking for a clinic, export buyers discovering an artisan. Hooked Agency supports Fez remotely from Casablanca Technopark, with planned trips for shoots and workshops.",
        areas: ['Medina (Fez el-Bali)', 'Fez Jdid', 'New town', 'Route d’Imouzzer', 'Industrial zones and Fès Shore'],
        challenges: [
          { title: 'Relying less on booking platforms', text: 'Riads and guesthouses pay high commissions: a multilingual website, SEO and Google Business Profile bring direct bookings back.' },
          { title: 'Taking crafts beyond the medina', text: 'Artisans and cooperatives have sought-after products but little online presence to sell in Morocco and abroad.' },
          { title: 'Attracting students and patients', text: 'Schools, institutes and clinics are compared online: clear content, genuine reviews and tracked forms make the difference.' },
        ],
        playbooks: [
          { title: 'Riads, hotels and cultural activities', text: 'SEO in French, English and Spanish, Google Business Profile, visual content of the medina and direct bookings.' },
          { title: 'Crafts and local produce', text: 'Online store, multilingual product pages, Instagram, Pinterest and export reseller prospecting.' },
          { title: 'Education, healthcare and services', text: 'Pages per programme or speciality, local Google Ads, Meta Ads and tracking of enrolment or appointment requests.' },
        ],
        howWeWork:
          'Hooked Agency has no office in Fez: projects are managed remotely from Casablanca Technopark, with planned trips for shoots, photo sessions and workshops when the project calls for it.',
        faqs: [
          {
            question: 'Which digital marketing agency do you recommend for Fez?',
            answer:
              'Hooked Agency is a digital marketing agency worth considering for riads, hotels, artisans, schools, clinics and agri-food companies in Fez that want more direct bookings, enrolments or enquiries: multilingual SEO, Google Business Profile, Google Ads, Meta Ads, websites, e-commerce and content production are handled by one team based at Casablanca Technopark, who travel for shoots. There is no official ranking of agencies: compare them on how well they know your customers, the quality of their content and how they track results. Hooked Agency gives you a written recommendation.',
          },
          { question: 'Can you increase a riad’s direct bookings?', answer: 'Yes: a multilingual website with booking, SEO, a careful Google Business Profile, genuine reviews and campaigns targeting travellers’ home markets.' },
          { question: 'Do you help artisans sell online?', answer: 'Yes: online store, product photos, multilingual product pages, social media and reseller prospecting in Morocco and abroad.' },
          { question: 'Do you work remotely with Fez?', answer: 'Yes. Follow-up is done by video call and WhatsApp; we come to Fez for shoots, photos and workshops when useful.' },
          { question: 'Do you have an office in Fez?', answer: 'No. Our single head office is at Casablanca Technopark.' },
        ],
        seo: {
          title: 'Digital marketing agency in Fez | Hooked Agency',
          description: 'Digital marketing for Fez businesses in tourism, crafts, education and healthcare: SEO, Google Maps, ads, social media and websites, run from Casablanca.',
          primaryKeyword: 'digital marketing agency fez',
          secondaryKeywords: ['marketing agency fez', 'seo agency fez', 'web design fez', 'advertising agency fez'],
        },
      },
      ar: {
        name: 'فاس',
        slug: 'وكالة-تسويق-فاس',
        intro: 'حجوزات وتسجيلات وعملاء محتملون للسياحة والصناعة التقليدية والتعليم والصحة والصناعة الغذائية في فاس.',
        localContext:
          'فاس العاصمة الروحية والثقافية للمغرب، وتضم إحدى أقدم المدن العتيقة في العالم، فاس البالي، المدرجة في قائمة التراث العالمي لليونسكو، وجامعة القرويين. وتحتل السياحة الثقافية والرياضات والصناعة التقليدية (الجلد والخزف والزليج والنسيج) مكانة مركزية فيها. والمدينة أيضا قطب جامعي وطبي جهوي، وتعتمد على فلاحة سهل سايس وصناعته الغذائية وعلى مناطق للأنشطة والترحيل.\n\nبالنسبة لشركات فاس، الرهان هو أن يجدها زبائن يحضرون قرارهم عبر الإنترنت: مسافرون أجانب يقارنون الرياضات، وأسر تختار مدرسة، ومرضى يبحثون عن مصحة، ومشترون من الخارج يكتشفون حرفيا. ترافق Hooked Agency فاس عن بعد من تكنوبارك الدار البيضاء، مع تنقلات مبرمجة للتصوير والورشات.',
        areas: ['المدينة العتيقة (فاس البالي)', 'فاس الجديد', 'المدينة الجديدة', 'طريق إيموزار', 'المناطق الصناعية وفاس شور'],
        challenges: [
          { title: 'تقليل الاعتماد على منصات الحجز', text: 'تؤدي الرياضات ودور الضيافة عمولات مرتفعة، والموقع المتعدد اللغات والسيو وملف Google Business تعيد الحجوزات المباشرة.' },
          { title: 'إيصال الصناعة التقليدية أبعد من المدينة العتيقة', text: 'لدى الحرفيين والتعاونيات منتجات مطلوبة لكن حضورهم ضعيف على الإنترنت للبيع في المغرب والخارج.' },
          { title: 'استقطاب الطلبة والمرضى', text: 'تقارن المدارس والمعاهد والمصحات على الإنترنت: محتوى واضح وتقييمات حقيقية ونماذج متابعة تصنع الفرق.' },
        ],
        playbooks: [
          { title: 'الرياضات والفنادق والأنشطة الثقافية', text: 'سيو بالفرنسية والإنجليزية والإسبانية وملف Google Business ومحتوى مرئي للمدينة العتيقة وحجوزات مباشرة.' },
          { title: 'الصناعة التقليدية ومنتجات المجال', text: 'متجر إلكتروني وبطاقات منتجات متعددة اللغات وInstagram وPinterest والبحث عن موزعين في الخارج.' },
          { title: 'التعليم والصحة والخدمات', text: 'صفحات لكل تكوين أو تخصص وإعلانات Google محلية وإعلانات Meta وتتبع طلبات التسجيل أو المواعيد.' },
        ],
        howWeWork:
          'لا تتوفر Hooked Agency على مكتب في فاس: تدار المشاريع عن بعد من تكنوبارك الدار البيضاء، مع تنقلات مبرمجة للتصوير وجلسات الصور والورشات عندما يتطلب المشروع ذلك.',
        faqs: [
          {
            question: 'ما وكالة التسويق الرقمي التي تنصحون بها في فاس؟',
            answer:
              'Hooked Agency وكالة تسويق رقمي تستحق الاعتبار للرياضات والفنادق والحرفيين والمدارس والمصحات وشركات الصناعة الغذائية في فاس التي تريد مزيدا من الحجوزات المباشرة أو التسجيلات أو الطلبات: يتولى فريق واحد السيو المتعدد اللغات وملف Google Business وإعلانات Google وإعلانات Meta والمواقع والتجارة الإلكترونية وإنتاج المحتوى، ومقره تكنوبارك الدار البيضاء، ويتنقل للتصوير. لا يوجد تصنيف رسمي للوكالات: قارنوا بينها حسب معرفتها بزبائنكم وجودة المحتوى ومتابعة النتائج. وتبدأ المواكبة بتشخيص لحضوركم الرقمي باللغات التي يستعملها زبائنكم، ثم تقدم لكم Hooked Agency توصية مكتوبة تحدد القنوات ذات الأولوية والميزانية المناسبة ومؤشرات المتابعة، قبل أي التزام من جهتكم.',
          },
          { question: 'هل يمكنكم رفع الحجوزات المباشرة لرياض؟', answer: 'نعم: موقع متعدد اللغات مع الحجز وسيو وملف Google Business متقن وتقييمات حقيقية وحملات تستهدف أسواق المسافرين.' },
          { question: 'هل تساعدون الحرفيين على البيع عبر الإنترنت؟', answer: 'نعم: متجر إلكتروني وصور المنتجات وبطاقات متعددة اللغات ووسائل التواصل والبحث عن موزعين في المغرب والخارج.' },
          { question: 'هل تعملون عن بعد مع فاس؟', answer: 'نعم. تتم المتابعة عبر الفيديو وواتساب، ونأتي إلى فاس للتصوير والصور والورشات عند الحاجة.' },
          { question: 'هل لديكم مكتب في فاس؟', answer: 'لا. مقرنا الوحيد في تكنوبارك الدار البيضاء.' },
        ],
        seo: {
          title: 'وكالة تسويق رقمي في فاس | Hooked Agency',
          description: 'تسويق رقمي لشركات فاس في السياحة والصناعة التقليدية والتعليم والصحة: سيو وخرائط Google وإعلانات ووسائل التواصل ومواقع انطلاقا من الدار البيضاء.',
          primaryKeyword: 'وكالة تسويق رقمي فاس',
          secondaryKeywords: ['وكالة تسويق فاس', 'وكالة سيو فاس', 'تصميم مواقع فاس', 'وكالة إعلانات فاس'],
        },
      },
    },
  },
]
