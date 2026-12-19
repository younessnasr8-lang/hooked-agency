import type { Loc } from '../types'

/**
 * Profils des huit villes pour les pages service × ville du programme « 32 familles » (décision du 19/12/2026).
 * Uniquement des faits publics sur l'économie locale ; Hooked est basée à Casablanca (Technopark) et n'a aucun bureau
 * ailleurs. Les secteurs sont ceux du tissu économique local, jamais des références clients.
 */
export type Theme = 'b2b' | 'retail' | 'realestate' | 'education' | 'health' | 'tourism' | 'industry' | 'agrifood'
export type CityKey = 'casablanca' | 'rabat' | 'marrakech' | 'tanger' | 'agadir' | 'dakhla' | 'mohammedia' | 'fes'
export type CityProfile = {
  key: CityKey
  /** slug FR de la page ville (collection cities) */
  page: string
  hq: boolean
  slug: Record<Loc, string>
  name: Record<Loc, string>
  /** « à Casablanca » / « in Casablanca » / « في الدار البيضاء » */
  at: Record<Loc, string>
  /** trois secteurs dominants, du plus au moins important, avec leur libellé local */
  themes: { theme: Theme; label: Record<Loc, string> }[]
  /** comment Hooked travaille avec la ville (aucun bureau local hors Casablanca) */
  support: Record<Loc, string>
}

export const CITIES: CityProfile[] = [
  {
    key: 'casablanca',
    page: 'agence-marketing-casablanca',
    hq: true,
    slug: { fr: 'casablanca', en: 'casablanca', ar: 'الدار-البيضاء' },
    name: { fr: 'Casablanca', en: 'Casablanca', ar: 'الدار البيضاء' },
    at: { fr: 'à Casablanca', en: 'in Casablanca', ar: 'في الدار البيضاء' },
    themes: [
      { theme: 'b2b', label: { fr: 'Sièges sociaux et services B2B', en: 'Head offices and B2B services', ar: 'المقرات الاجتماعية وخدمات الشركات' } },
      { theme: 'retail', label: { fr: 'Commerce, enseignes et e-commerce', en: 'Retail chains and e-commerce', ar: 'التجارة والعلامات والتجارة الإلكترونية' } },
      { theme: 'realestate', label: { fr: 'Promotion immobilière', en: 'Real estate development', ar: 'الإنعاش العقاري' } },
    ],
    support: {
      fr: 'Hooked Agency est installée au Technopark de Casablanca : les ateliers, les tournages et les points de suivi peuvent se tenir dans nos locaux, chez vous ou à distance.',
      en: 'Hooked Agency is based at the Casablanca Technopark: workshops, shoots and progress meetings can take place at our office, at your premises or remotely.',
      ar: 'يوجد مقر Hooked Agency في تكنوبارك الدار البيضاء: يمكن عقد الورشات وجلسات التصوير واجتماعات المتابعة في مكاتبنا أو في مقركم أو عن بعد.',
    },
  },
  {
    key: 'rabat',
    page: 'agence-marketing-rabat',
    hq: false,
    slug: { fr: 'rabat', en: 'rabat', ar: 'الرباط' },
    name: { fr: 'Rabat', en: 'Rabat', ar: 'الرباط' },
    at: { fr: 'à Rabat', en: 'in Rabat', ar: 'في الرباط' },
    themes: [
      { theme: 'b2b', label: { fr: 'Institutions, fédérations et conseil', en: 'Institutions, federations and consulting', ar: 'المؤسسات والجامعات المهنية والاستشارة' } },
      { theme: 'education', label: { fr: 'Enseignement supérieur et formation', en: 'Higher education and training', ar: 'التعليم العالي والتكوين' } },
      { theme: 'health', label: { fr: 'Cliniques et santé', en: 'Clinics and healthcare', ar: 'المصحات والصحة' } },
    ],
    support: {
      fr: 'Hooked Agency accompagne Rabat depuis le Technopark de Casablanca, à environ une heure de route : réunions en visioconférence au quotidien et déplacements pour les ateliers et les tournages.',
      en: 'Hooked Agency works with Rabat from the Casablanca Technopark, about an hour away by road: video calls day to day and trips for workshops and shoots.',
      ar: 'ترافق Hooked Agency الشركات في الرباط انطلاقا من تكنوبارك الدار البيضاء، على بعد ساعة تقريبا: اجتماعات يومية عبر الفيديو وتنقلات للورشات والتصوير.',
    },
  },
  {
    key: 'marrakech',
    page: 'agence-marketing-marrakech',
    hq: false,
    slug: { fr: 'marrakech', en: 'marrakech', ar: 'مراكش' },
    name: { fr: 'Marrakech', en: 'Marrakech', ar: 'مراكش' },
    at: { fr: 'à Marrakech', en: 'in Marrakech', ar: 'في مراكش' },
    themes: [
      { theme: 'tourism', label: { fr: 'Hôtels, riads et activités touristiques', en: 'Hotels, riads and tourist activities', ar: 'الفنادق والرياضات والأنشطة السياحية' } },
      { theme: 'realestate', label: { fr: 'Immobilier résidentiel et de loisirs', en: 'Residential and leisure real estate', ar: 'العقار السكني والترفيهي' } },
      { theme: 'retail', label: { fr: 'Artisanat, mode et boutiques', en: 'Crafts, fashion and boutiques', ar: 'الصناعة التقليدية والأزياء والمتاجر' } },
    ],
    support: {
      fr: 'Hooked Agency accompagne Marrakech depuis Casablanca : le suivi se fait à distance et l’équipe se déplace pour les tournages, les séances photo et les ateliers de lancement.',
      en: 'Hooked Agency works with Marrakech from Casablanca: follow-up happens remotely and the team travels for shoots, photo sessions and kick-off workshops.',
      ar: 'ترافق Hooked Agency الشركات في مراكش انطلاقا من الدار البيضاء: تتم المتابعة عن بعد ويتنقل الفريق للتصوير وجلسات الصور وورشات الانطلاق.',
    },
  },
  {
    key: 'tanger',
    page: 'agence-marketing-tanger',
    hq: false,
    slug: { fr: 'tanger', en: 'tangier', ar: 'طنجة' },
    name: { fr: 'Tanger', en: 'Tangier', ar: 'طنجة' },
    at: { fr: 'à Tanger', en: 'in Tangier', ar: 'في طنجة' },
    themes: [
      { theme: 'industry', label: { fr: 'Industrie, zones franches et logistique', en: 'Industry, free zones and logistics', ar: 'الصناعة والمناطق الحرة واللوجستيك' } },
      { theme: 'tourism', label: { fr: 'Tourisme et hôtellerie du détroit', en: 'Tourism and hospitality on the Strait', ar: 'السياحة والفندقة على المضيق' } },
      { theme: 'b2b', label: { fr: 'Services aux entreprises et offshoring', en: 'Business services and offshoring', ar: 'خدمات الشركات والأوفشورينغ' } },
    ],
    support: {
      fr: 'Hooked Agency accompagne Tanger depuis Casablanca : échanges en visioconférence, documents partagés et déplacements planifiés pour les tournages et les ateliers.',
      en: 'Hooked Agency works with Tangier from Casablanca: video calls, shared documents and planned trips for shoots and workshops.',
      ar: 'ترافق Hooked Agency الشركات في طنجة انطلاقا من الدار البيضاء: اجتماعات عبر الفيديو ووثائق مشتركة وتنقلات مبرمجة للتصوير والورشات.',
    },
  },
  {
    key: 'agadir',
    page: 'agence-marketing-agadir',
    hq: false,
    slug: { fr: 'agadir', en: 'agadir', ar: 'أكادير' },
    name: { fr: 'Agadir', en: 'Agadir', ar: 'أكادير' },
    at: { fr: 'à Agadir', en: 'in Agadir', ar: 'في أكادير' },
    themes: [
      { theme: 'tourism', label: { fr: 'Tourisme balnéaire et hôtellerie', en: 'Seaside tourism and hotels', ar: 'السياحة الشاطئية والفندقة' } },
      { theme: 'agrifood', label: { fr: 'Agriculture et agroalimentaire du Souss', en: 'Souss agriculture and agri-food', ar: 'الفلاحة والصناعات الغذائية بسوس' } },
      { theme: 'realestate', label: { fr: 'Immobilier et résidences', en: 'Real estate and residences', ar: 'العقار والإقامات' } },
    ],
    support: {
      fr: 'Hooked Agency accompagne Agadir à distance depuis Casablanca, avec des déplacements planifiés pour les tournages, les visites de sites et les ateliers.',
      en: 'Hooked Agency works with Agadir remotely from Casablanca, with planned trips for shoots, site visits and workshops.',
      ar: 'ترافق Hooked Agency الشركات في أكادير عن بعد انطلاقا من الدار البيضاء، مع تنقلات مبرمجة للتصوير وزيارة المواقع والورشات.',
    },
  },
  {
    key: 'dakhla',
    page: 'agence-marketing-dakhla',
    hq: false,
    slug: { fr: 'dakhla', en: 'dakhla', ar: 'الداخلة' },
    name: { fr: 'Dakhla', en: 'Dakhla', ar: 'الداخلة' },
    at: { fr: 'à Dakhla', en: 'in Dakhla', ar: 'في الداخلة' },
    themes: [
      { theme: 'tourism', label: { fr: 'Kitesurf, écotourisme et hébergements', en: 'Kitesurfing, ecotourism and lodging', ar: 'رياضة الكايت سيرف والسياحة البيئية والإيواء' } },
      { theme: 'agrifood', label: { fr: 'Pêche, aquaculture et produits de la mer', en: 'Fishing, aquaculture and seafood', ar: 'الصيد البحري وتربية الأحياء المائية' } },
      { theme: 'b2b', label: { fr: 'Énergies renouvelables et grands projets', en: 'Renewable energy and major projects', ar: 'الطاقات المتجددة والمشاريع الكبرى' } },
    ],
    support: {
      fr: 'Hooked Agency accompagne Dakhla à distance depuis Casablanca : le travail quotidien se fait en ligne et les tournages sont organisés lors de déplacements planifiés.',
      en: 'Hooked Agency works with Dakhla remotely from Casablanca: day-to-day work happens online and shoots are organised during planned trips.',
      ar: 'ترافق Hooked Agency الشركات في الداخلة عن بعد انطلاقا من الدار البيضاء: يتم العمل اليومي عبر الإنترنت وينظم التصوير خلال تنقلات مبرمجة.',
    },
  },
  {
    key: 'mohammedia',
    page: 'agence-marketing-mohammedia',
    hq: false,
    slug: { fr: 'mohammedia', en: 'mohammedia', ar: 'المحمدية' },
    name: { fr: 'Mohammedia', en: 'Mohammedia', ar: 'المحمدية' },
    at: { fr: 'à Mohammedia', en: 'in Mohammedia', ar: 'في المحمدية' },
    themes: [
      { theme: 'industry', label: { fr: 'Industrie, énergie et logistique portuaire', en: 'Industry, energy and port logistics', ar: 'الصناعة والطاقة واللوجستيك المينائي' } },
      { theme: 'realestate', label: { fr: 'Immobilier résidentiel en croissance', en: 'Growing residential real estate', ar: 'العقار السكني المتنامي' } },
      { theme: 'retail', label: { fr: 'Commerces, restaurants et loisirs', en: 'Shops, restaurants and leisure', ar: 'المتاجر والمطاعم والترفيه' } },
    ],
    support: {
      fr: 'Hooked Agency accompagne Mohammedia depuis le Technopark de Casablanca, à moins d’une heure : rendez-vous chez vous, tournages sur place et suivi à distance.',
      en: 'Hooked Agency works with Mohammedia from the Casablanca Technopark, less than an hour away: meetings at your premises, on-site shoots and remote follow-up.',
      ar: 'ترافق Hooked Agency الشركات في المحمدية انطلاقا من تكنوبارك الدار البيضاء، على بعد أقل من ساعة: لقاءات في مقركم وتصوير في عين المكان ومتابعة عن بعد.',
    },
  },
  {
    key: 'fes',
    page: 'agence-marketing-fes',
    hq: false,
    slug: { fr: 'fes', en: 'fez', ar: 'فاس' },
    name: { fr: 'Fès', en: 'Fez', ar: 'فاس' },
    at: { fr: 'à Fès', en: 'in Fez', ar: 'في فاس' },
    themes: [
      { theme: 'tourism', label: { fr: 'Tourisme culturel et riads', en: 'Cultural tourism and riads', ar: 'السياحة الثقافية والرياضات' } },
      { theme: 'retail', label: { fr: 'Artisanat et vente à l’export', en: 'Crafts and export sales', ar: 'الصناعة التقليدية والتصدير' } },
      { theme: 'education', label: { fr: 'Universités, écoles et formation', en: 'Universities, schools and training', ar: 'الجامعات والمدارس والتكوين' } },
    ],
    support: {
      fr: 'Hooked Agency accompagne Fès à distance depuis le Technopark de Casablanca, avec des déplacements planifiés pour les tournages et les ateliers.',
      en: 'Hooked Agency works with Fez remotely from the Casablanca Technopark, with planned trips for shoots and workshops.',
      ar: 'ترافق Hooked Agency الشركات في فاس عن بعد انطلاقا من تكنوبارك الدار البيضاء، مع تنقلات مبرمجة للتصوير والورشات.',
    },
  },
]
