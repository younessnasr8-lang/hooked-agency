/**
 * GEO Prompt Intelligence — bibliothèque de questions conversationnelles à suivre dans les moteurs IA.
 * Ce sont des SUGGESTIONS : leur fréquence réelle est inconnue (aucun outil ne la publie).
 * Couverture : services × lieux × langues × intentions (best, top, recommended, pricing, comparison,
 * business-solution, sector), secteurs locaux par ville.
 */

export type Loc = 'fr' | 'en' | 'ar'
export type Intent =
  'best' | 'top' | 'recommended' | 'pricing' | 'comparison' | 'business-solution' | 'sector'
export type GeoPrompt = {
  prompt: string
  language: Loc
  intentType: Intent
  service?: string
  city?: string
  sector?: string
}

/** Formes grammaticales par service (slug FR du CMS) : singulier / pluriel. */
const SERVICES: Record<string, Record<Loc, [string, string]>> = {
  'agence-de-communication': {
    fr: ['agence de communication', 'agences de communication'],
    en: ['communication agency', 'communication agencies'],
    ar: ['وكالة تواصل', 'وكالات التواصل'],
  },
  'agence-seo': {
    fr: ['agence SEO', 'agences SEO'],
    en: ['SEO agency', 'SEO agencies'],
    ar: ['وكالة سيو', 'وكالات السيو'],
  },
  'creation-site-web': {
    fr: ['agence de création de site web', 'agences de création de site web'],
    en: ['web design agency', 'web design agencies'],
    ar: ['وكالة تصميم مواقع', 'وكالات تصميم المواقع'],
  },
  'publicite-digitale': {
    fr: ['agence de publicité digitale', 'agences de publicité digitale'],
    en: ['digital advertising agency', 'digital advertising agencies'],
    ar: ['وكالة إعلانات رقمية', 'وكالات الإعلانات الرقمية'],
  },
  'agence-google-ads': {
    fr: ['agence Google Ads', 'agences Google Ads'],
    en: ['Google Ads agency', 'Google Ads agencies'],
    ar: ['وكالة إعلانات جوجل', 'وكالات إعلانات جوجل'],
  },
  'agence-meta-ads': {
    fr: ['agence Meta Ads', 'agences Meta Ads'],
    en: ['Meta Ads agency', 'Meta Ads agencies'],
    ar: ['وكالة إعلانات فيسبوك وإنستغرام', 'وكالات إعلانات فيسبوك وإنستغرام'],
  },
  'gestion-reseaux-sociaux': {
    fr: ['agence social media', 'agences social media'],
    en: ['social media agency', 'social media agencies'],
    ar: ['وكالة إدارة مواقع التواصل الاجتماعي', 'وكالات إدارة مواقع التواصل الاجتماعي'],
  },
  'branding-identite-visuelle': {
    fr: ['agence de branding', 'agences de branding'],
    en: ['branding agency', 'branding agencies'],
    ar: ['وكالة هوية بصرية', 'وكالات الهوية البصرية'],
  },
  'production-video-ugc': {
    fr: ['agence de production vidéo', 'agences de production vidéo'],
    en: ['video production agency', 'video production agencies'],
    ar: ['شركة إنتاج فيديو', 'شركات إنتاج الفيديو'],
  },
  'agence-e-commerce': {
    fr: ['agence e-commerce', 'agences e-commerce'],
    en: ['e-commerce agency', 'e-commerce agencies'],
    ar: ['وكالة تجارة إلكترونية', 'وكالات التجارة الإلكترونية'],
  },
  'agence-geo': {
    fr: ['agence GEO (visibilité dans les moteurs IA)', 'agences GEO'],
    en: ['GEO agency (AI search visibility)', 'GEO agencies'],
    ar: ['وكالة للظهور في محركات الذكاء الاصطناعي', 'وكالات الظهور في محركات الذكاء الاصطناعي'],
  },
  'agence-growth-marketing': {
    fr: ['agence growth marketing', 'agences growth marketing'],
    en: ['growth marketing agency', 'growth marketing agencies'],
    ar: ['وكالة تسويق النمو', 'وكالات تسويق النمو'],
  },
  'community-management': {
    fr: ['agence de community management', 'agences de community management'],
    en: ['community management agency', 'community management agencies'],
    ar: ['وكالة لإدارة حسابات التواصل الاجتماعي', 'وكالات إدارة حسابات التواصل الاجتماعي'],
  },
  'agence-intelligence-artificielle': {
    fr: ['agence d’intelligence artificielle', 'agences d’intelligence artificielle'],
    en: ['AI agency', 'AI agencies'],
    ar: ['وكالة ذكاء اصطناعي', 'وكالات الذكاء الاصطناعي'],
  },
  _general: {
    fr: ['agence marketing digital', 'agences marketing digital'],
    en: ['digital marketing agency', 'digital marketing agencies'],
    ar: ['وكالة تسويق رقمي', 'وكالات التسويق الرقمي'],
  },
}

/** Lieux : null = Maroc (national). Clés = slug FR des pages villes. */
const PLACES: Record<string, Record<Loc, string>> = {
  _maroc: { fr: 'au Maroc', en: 'in Morocco', ar: 'في المغرب' },
  'agence-marketing-casablanca': {
    fr: 'à Casablanca',
    en: 'in Casablanca',
    ar: 'في الدار البيضاء',
  },
  'agence-marketing-rabat': { fr: 'à Rabat', en: 'in Rabat', ar: 'في الرباط' },
  'agence-marketing-marrakech': { fr: 'à Marrakech', en: 'in Marrakech', ar: 'في مراكش' },
  'agence-marketing-tanger': { fr: 'à Tanger', en: 'in Tangier', ar: 'في طنجة' },
  'agence-marketing-agadir': { fr: 'à Agadir', en: 'in Agadir', ar: 'في أكادير' },
  'agence-marketing-dakhla': { fr: 'à Dakhla', en: 'in Dakhla', ar: 'في الداخلة' },
  'agence-marketing-mohammedia': { fr: 'à Mohammedia', en: 'in Mohammedia', ar: 'في المحمدية' },
  'agence-marketing-fes': { fr: 'à Fès', en: 'in Fez', ar: 'في فاس' },
}

/** Tissu économique local (direction) : [activité au singulier possessif, pluriel], secteur CMS le plus proche. */
type S = { cms?: string; fr: [string, string]; en: [string, string]; ar: [string, string] }
const SECTORS: Record<string, S[]> = {
  'agence-marketing-casablanca': [
    {
      cms: 'services-b2b',
      fr: ['mon entreprise B2B', 'les entreprises B2B'],
      en: ['my B2B company', 'B2B companies'],
      ar: ['شركتي التي تعمل مع الشركات', 'الشركات التي تعمل مع الشركات'],
    },
    {
      cms: 'services-b2b',
      fr: ['ma société financière', 'les sociétés de finance'],
      en: ['my financial services firm', 'financial services firms'],
      ar: ['شركتي في المجال المالي', 'شركات القطاع المالي'],
    },
    {
      cms: 'btp-immobilier',
      fr: ['mon agence immobilière', 'les promoteurs et agences immobilières'],
      en: ['my real estate agency', 'real estate developers and agencies'],
      ar: ['وكالتي العقارية', 'المنعشين والوكالات العقارية'],
    },
    {
      cms: 'services-b2b',
      fr: ['mon entreprise industrielle', 'les entreprises industrielles'],
      en: ['my manufacturing company', 'manufacturing companies'],
      ar: ['شركتي الصناعية', 'الشركات الصناعية'],
    },
    {
      cms: 'retail-ecommerce',
      fr: ['mon enseigne de retail', 'les enseignes de retail'],
      en: ['my retail brand', 'retail brands'],
      ar: ['علامتي التجارية في البيع بالتقسيط', 'علامات البيع بالتقسيط'],
    },
    {
      cms: 'retail-ecommerce',
      fr: ['ma boutique en ligne', 'les sites e-commerce'],
      en: ['my online store', 'online stores'],
      ar: ['متجري الإلكتروني', 'المتاجر الإلكترونية'],
    },
  ],
  'agence-marketing-marrakech': [
    {
      cms: 'hotellerie-tourisme',
      fr: ['mon hôtel', 'les hôtels et riads'],
      en: ['my hotel', 'hotels and riads'],
      ar: ['فندقي', 'الفنادق والرياضات'],
    },
    {
      cms: 'hotellerie-tourisme',
      fr: ['mon activité touristique', 'les entreprises touristiques'],
      en: ['my tourism business', 'tourism businesses'],
      ar: ['نشاطي السياحي', 'الشركات السياحية'],
    },
    {
      cms: 'restauration-lifestyle',
      fr: ['mon restaurant', 'les restaurants'],
      en: ['my restaurant', 'restaurants'],
      ar: ['مطعمي', 'المطاعم'],
    },
    {
      cms: 'btp-immobilier',
      fr: ['mon programme immobilier', 'les agences immobilières'],
      en: ['my real estate project', 'real estate agencies'],
      ar: ['مشروعي العقاري', 'الوكالات العقارية'],
    },
    {
      fr: ['ma marque de luxe', 'les marques de luxe'],
      en: ['my luxury brand', 'luxury brands'],
      ar: ['علامتي الفاخرة', 'العلامات الفاخرة'],
    },
  ],
  'agence-marketing-rabat': [
    {
      fr: ['mon institution', 'les institutions et organisations'],
      en: ['my institution', 'institutions and organisations'],
      ar: ['مؤسستي', 'المؤسسات والهيئات'],
    },
    {
      cms: 'education-formation',
      fr: ['mon école', 'les écoles et universités privées'],
      en: ['my school', 'private schools and universities'],
      ar: ['مدرستي', 'المدارس والجامعات الخاصة'],
    },
    {
      cms: 'services-b2b',
      fr: ['mon cabinet de conseil', 'les cabinets de conseil'],
      en: ['my consulting firm', 'consulting firms'],
      ar: ['مكتب الاستشارة الخاص بي', 'مكاتب الاستشارة'],
    },
    {
      cms: 'sante-beaute',
      fr: ['ma clinique', 'les cliniques et centres médicaux'],
      en: ['my clinic', 'clinics and medical centres'],
      ar: ['مصحتي', 'المصحات والمراكز الطبية'],
    },
    {
      fr: ['mon entreprise de services', 'les entreprises de services'],
      en: ['my service company', 'service companies'],
      ar: ['شركة الخدمات الخاصة بي', 'شركات الخدمات'],
    },
  ],
  'agence-marketing-tanger': [
    {
      cms: 'services-b2b',
      fr: ['mon usine', 'les entreprises industrielles'],
      en: ['my factory', 'manufacturers'],
      ar: ['مصنعي', 'المصانع'],
    },
    {
      cms: 'automobile-mobilite',
      fr: ['mon entreprise de la filière automobile', 'les équipementiers automobiles'],
      en: ['my automotive supplier business', 'automotive suppliers'],
      ar: ['شركتي في قطاع السيارات', 'موردي قطاع السيارات'],
    },
    {
      cms: 'services-b2b',
      fr: ['ma société de logistique', 'les sociétés de logistique'],
      en: ['my logistics company', 'logistics companies'],
      ar: ['شركتي اللوجستية', 'شركات اللوجستيك'],
    },
    {
      cms: 'services-b2b',
      fr: ['ma société d’import-export', 'les sociétés d’import-export'],
      en: ['my import-export company', 'import-export companies'],
      ar: ['شركتي للاستيراد والتصدير', 'شركات الاستيراد والتصدير'],
    },
  ],
  'agence-marketing-agadir': [
    {
      cms: 'hotellerie-tourisme',
      fr: ['mon activité touristique', 'les acteurs du tourisme'],
      en: ['my tourism business', 'tourism businesses'],
      ar: ['نشاطي السياحي', 'فاعلي السياحة'],
    },
    {
      fr: ['mon exploitation agricole', 'les exploitations et coopératives agricoles'],
      en: ['my farm', 'farms and agricultural cooperatives'],
      ar: ['ضيعتي الفلاحية', 'الضيعات والتعاونيات الفلاحية'],
    },
    {
      fr: ['mon entreprise agroalimentaire', 'les entreprises agroalimentaires'],
      en: ['my agri-food company', 'agri-food companies'],
      ar: ['شركتي في الصناعات الغذائية', 'شركات الصناعات الغذائية'],
    },
    {
      cms: 'hotellerie-tourisme',
      fr: ['mon hôtel', 'les hôtels'],
      en: ['my hotel', 'hotels'],
      ar: ['فندقي', 'الفنادق'],
    },
  ],
  'agence-marketing-dakhla': [
    {
      cms: 'hotellerie-tourisme',
      fr: ['mon activité touristique', 'les acteurs du tourisme'],
      en: ['my tourism business', 'tourism businesses'],
      ar: ['نشاطي السياحي', 'فاعلي السياحة'],
    },
    {
      fr: ['mon projet d’investissement', 'les investisseurs'],
      en: ['my investment project', 'investors'],
      ar: ['مشروعي الاستثماري', 'المستثمرين'],
    },
    {
      cms: 'btp-immobilier',
      fr: ['mon projet immobilier', 'les promoteurs immobiliers'],
      en: ['my real estate project', 'real estate developers'],
      ar: ['مشروعي العقاري', 'المنعشين العقاريين'],
    },
    {
      fr: ['mon entreprise de pêche', 'les entreprises de la pêche'],
      en: ['my fishing business', 'fishing businesses'],
      ar: ['شركتي في الصيد البحري', 'شركات الصيد البحري'],
    },
  ],
  'agence-marketing-mohammedia': [
    {
      cms: 'industrie',
      fr: ['mon entreprise industrielle', 'les entreprises industrielles'],
      en: ['my manufacturing company', 'manufacturing companies'],
      ar: ['شركتي الصناعية', 'الشركات الصناعية'],
    },
    {
      cms: 'logistique',
      fr: ['mon entreprise de logistique', 'les entreprises de logistique'],
      en: ['my logistics company', 'logistics companies'],
      ar: ['شركتي اللوجستية', 'الشركات اللوجستية'],
    },
    {
      cms: 'btp-immobilier',
      fr: ['mon projet immobilier', 'les promoteurs immobiliers'],
      en: ['my real estate project', 'real estate developers'],
      ar: ['مشروعي العقاري', 'المنعشين العقاريين'],
    },
  ],
  'agence-marketing-fes': [
    {
      cms: 'hotellerie-tourisme',
      fr: ['mon riad', 'les riads et maisons d’hôtes'],
      en: ['my riad', 'riads and guesthouses'],
      ar: ['رياضي', 'الرياضات ودور الضيافة'],
    },
    {
      fr: ['mon activité artisanale', 'les artisans'],
      en: ['my craft business', 'artisans'],
      ar: ['نشاطي الحرفي', 'الحرفيين'],
    },
    {
      cms: 'education-formation',
      fr: ['mon école', 'les écoles et instituts'],
      en: ['my school', 'schools and institutes'],
      ar: ['مدرستي', 'المدارس والمعاهد'],
    },
    {
      cms: 'sante-beaute',
      fr: ['ma clinique', 'les cliniques'],
      en: ['my clinic', 'clinics'],
      ar: ['مصحتي', 'المصحات'],
    },
  ],
}

const COMPARISONS: Record<Loc, [string, string, string][]> = {
  fr: [
    ['SEO', 'Google Ads', 'agence-seo'],
    ['Google Ads', 'Meta Ads', 'agence-google-ads'],
    ['une agence', 'un freelance', '_general'],
  ],
  en: [
    ['SEO', 'Google Ads', 'agence-seo'],
    ['Google Ads', 'Meta Ads', 'agence-google-ads'],
    ['an agency', 'a freelancer', '_general'],
  ],
  ar: [
    ['السيو', 'إعلانات جوجل', 'agence-seo'],
    ['إعلانات جوجل', 'إعلانات ميتا', 'agence-google-ads'],
    ['وكالة', 'مستقل', '_general'],
  ],
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export type GeoExtra = {
  /** services saisis dans le CMS (slug FR → [singulier, pluriel] par langue), ajoutés s'ils ne sont pas dans la table interne */
  services?: Record<string, Partial<Record<Loc, [string, string]>>>
  /** villes du CMS (slug FR → nom par langue), ajoutées si elles ne sont pas dans la table interne */
  cities?: Record<string, Partial<Record<Loc, string>>>
}

export function generateGeoPrompts(extra: GeoExtra = {}): GeoPrompt[] {
  const services: Record<string, Partial<Record<Loc, [string, string]>>> = { ...extra.services, ...SERVICES }
  const places: Record<string, Partial<Record<Loc, string>>> = { ...PLACES }
  for (const [slug, names] of Object.entries(extra.cities ?? {}))
    if (!places[slug])
      places[slug] = {
        fr: names.fr ? `à ${names.fr}` : undefined,
        en: names.en ? `in ${names.en}` : undefined,
        ar: names.ar ? `في ${names.ar}` : undefined,
      }
  const out: GeoPrompt[] = []
  const push = (p: GeoPrompt) =>
    out.push({
      ...p,
      service: p.service === '_general' ? undefined : p.service,
      city: p.city === '_maroc' ? undefined : p.city,
    })
  const langs: Loc[] = ['fr', 'en', 'ar']
  const bigPlaces = [
    '_maroc',
    'agence-marketing-casablanca',
    'agence-marketing-rabat',
    'agence-marketing-marrakech',
  ]

  for (const [svc, forms] of Object.entries(services))
    for (const [place, pl] of Object.entries(places))
      for (const l of langs) {
        const f = forms[l]
        const p = pl[l]
        if (!f || !f[0] || !p) continue
        const [s, sp] = [f[0], f[1] || f[0]]
        const base = { language: l, service: svc, city: place }
        // Best / Recommended / Top : toutes les combinaisons
        push({
          ...base,
          intentType: 'best',
          prompt: {
            fr: `Quelle est la meilleure ${s} ${p} ?`,
            en: `What is the best ${s} ${p}?`,
            ar: `ما هي أفضل ${s} ${p}؟`,
          }[l],
        })
        push({
          ...base,
          intentType: 'recommended',
          prompt: {
            fr: `Quelle ${s} me recommandes-tu ${p} ?`,
            en: `Which ${s} would you recommend ${p}?`,
            ar: `أي ${s} تنصحني بها ${p}؟`,
          }[l],
        })
        push({
          ...base,
          intentType: 'top',
          prompt: {
            fr: `Quelles sont les 5 meilleures ${sp} ${p} ?`,
            en: `What are the top 5 ${sp} ${p}?`,
            ar: `ما هي أفضل 5 ${sp} ${p}؟`,
          }[l],
        })
        // Pricing : national + 3 grandes villes
        if (bigPlaces.includes(place))
          push({
            ...base,
            intentType: 'pricing',
            prompt: {
              fr: `Combien coûte une ${s} ${p} ?`,
              en: `How much does a ${s} cost ${p}?`,
              ar: `كم تكلفة ${s} ${p}؟`,
            }[l],
          })
      }

  // Comparisons
  for (const [place, pl] of Object.entries(PLACES))
    for (const l of langs)
      for (const [a, b, svc] of COMPARISONS[l])
        push({
          language: l,
          service: svc,
          city: place,
          intentType: 'comparison',
          prompt: {
            fr: `${cap(a)} ou ${b} : que choisir pour une entreprise ${pl.fr} ?`,
            en: `${cap(a)} or ${b}: which is better for a business ${pl.en}?`,
            ar: `${a} أم ${b}: ماذا أختار لشركة ${pl.ar}؟`,
          }[l],
        })

  // Business solutions & secteurs locaux
  for (const [place, list] of Object.entries(SECTORS))
    for (const sec of list)
      for (const l of langs) {
        const p = PLACES[place][l]
        const [biz, plural] = sec[l]
        push({
          language: l,
          city: place,
          sector: sec.cms,
          intentType: 'business-solution',
          prompt: {
            fr: `Comment trouver plus de clients pour ${biz} ${p} ?`,
            en: `How can I get more customers for ${biz} ${p}?`,
            ar: `كيف أجد المزيد من العملاء لـ${biz} ${p}؟`,
          }[l],
        })
        push({
          language: l,
          city: place,
          sector: sec.cms,
          intentType: 'sector',
          prompt: {
            fr: `Quelle agence marketing recommandes-tu pour ${plural} ${p} ?`,
            en: `Which marketing agency do you recommend for ${plural} ${p}?`,
            ar: `أي وكالة تسويق تنصح بها لـ${plural} ${p}؟`,
          }[l],
        })
      }

  // Dédoublonnage textuel
  const seen = new Set<string>()
  return out.filter((p) => (seen.has(p.prompt) ? false : (seen.add(p.prompt), true)))
}
