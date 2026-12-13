/**
 * Classement automatique d'un mot-clé importé : service, intention, type, pertinence.
 * Règles transparentes (expressions régulières) : le résultat est une proposition modifiable dans le CMS,
 * jamais une donnée de volume ou de position.
 */

export type Relevance = 'target' | 'secondary' | 'off-target'
export type Intent =
  'local-commercial' | 'commercial' | 'transactional' | 'informational' | 'navigational'
export type KeywordType =
  'primary' | 'secondary' | 'long-tail' | 'question' | 'price' | 'comparison' | 'sector'

export type Classification = {
  /** Slug FR du service (clé stable des services du CMS), null = marketing digital général */
  service: string | null
  cluster: string
  intent: Intent
  keywordType: KeywordType
  relevance: Relevance
  reason?: string
}

export const normalizeKw = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’'`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/** Ordre = priorité : du plus spécifique au plus général. Règles FR + EN (l'arabe est classé par ses propres termes). */
const SERVICE_RULES: { service: string | null; cluster: string; re: RegExp }[] = [
  {
    service: 'agence-geo',
    cluster: 'geo',
    re: /\bgeo\b|chat ?gpt|\bllms?\b|gemini|perplexity|moteurs? (ia|generatif)|referencement (ia|chatgpt)|\baeo\b|generative engine|ai (search|visibility|overviews?)|answer engine|محركات الذكاء|شات جي بي تي/,
  },
  // Logo / شعار d'abord : « logo instagram » est une demande de branding, pas de publicité
  {
    service: 'branding-identite-visuelle',
    cluster: 'branding',
    re: /\blogos?\b|لوجو|اللوجو|شعار|الشعارات/,
  },
  { service: 'agence-tiktok-ads', cluster: 'tiktok-ads', re: /tik ?tok|تيك توك/ },
  { service: 'agence-linkedin-ads', cluster: 'linkedin-ads', re: /linkedin|لينكد/ },
  { service: 'agence-shopify', cluster: 'shopify', re: /shopify|شوبيفاي/ },
  {
    service: 'agence-google-ads',
    cluster: 'google-ads',
    re: /google ads|adwords|\bsea\b|\bsem\b|\bppc\b|pay per click|paid search|search engine marketing|referencement payant|google shopping|campagne google|youtube ads|pub youtube|google display|bing ads|liens sponsorises|google partner|agence google|google agence|اعلانات جوجل|إعلانات جوجل|جوجل ادز/,
  },
  {
    service: 'agence-meta-ads',
    cluster: 'meta-ads',
    re: /\bmeta\b|facebook|instagram|\bfb\b|\binsta\b|messenger|sponsoris|فيسبوك|انستغرام|انستقرام|ميتا/,
  },
  {
    service: 'agence-seo',
    cluster: 'seo',
    re: /\bseo\b|search engine optimi[sz]ation|search optimi[sz]ation|engine optimi[sz]ation|search engine positioning|google maps 3 pack|local search|link ?building|backlinks?|referencement|referencer|netlinking|positionnement (google|web)|1ere page google|premiere page google|mots? cles|keywords? research|سيو|تحسين محركات البحث|الظهور في جوجل/,
  },
  {
    service: 'agence-e-commerce',
    cluster: 'e-commerce',
    re: /e ?-?commerce|ecommerce|online store|magento|bigcommerce|boutiques?( en ligne| internet)?\b|site marchand|marketplace|dropshipping|vente en ligne|magasin en ligne|woocommerce|prestashop|متجر|تجارة الكترونية|التجارة الإلكترونية/,
  },
  { service: 'marketing-influence', cluster: 'influence', re: /influen|مؤثرين|المؤثرين/ },
  {
    service: 'community-management',
    cluster: 'community-management',
    re: /community manag|social media manag|social manager|smm (company|companies|agency|services)|gestion (des |de )?(reseaux|pages?|comptes)|\bcm\b|ادارة حسابات|إدارة حسابات|ادارة صفحات|إدارة صفحات/,
  },
  {
    service: 'branding-identite-visuelle',
    cluster: 'branding',
    re: /logo|branding|brand (agency|identity|design|strategy)|graphic design|identites? visuelles?|charte graphique|graphiste|graphisme|design graphique|infographi|packaging|naming|carte de visite|flyer|شعار|لوجو|اللوجو|بروشور|هوية بصرية|الهوية البصرية|تصميم جرافيك/,
  },
  {
    service: 'production-video-ugc',
    cluster: 'audiovisuel',
    re: /video|audiovisuel|production|photograph|\bphotos?\b|shooting|photoshoot|tournage|drone|motion design|montage|\bugc\b|boites? de prod|studio|spot publicitaire|\bfilm|فيديو|تصوير|مونتاج|انتاج/,
  },
  {
    service: 'agence-intelligence-artificielle',
    cluster: 'ia',
    re: /\bia\b|\bai\b|intelligence artificielle|artificial intelligence|chat ?bots?|agents? (ia|ai)|\bbots?\b|artificielle|الذكاء الاصطناعي|شات بوت/,
  },
  {
    service: 'automatisation-marketing',
    cluster: 'automatisation',
    re: /automati|automation|email marketing|\bcrm\b|e ?-?mailing|newsletter|sms marketing|marketing sms|workflow|scoring|أتمتة|اتمتة/,
  },
  {
    service: 'generation-leads-b2b',
    cluster: 'b2b',
    re: /leads?\b|lead generations?|prospect|appointment setting|\bb2b\b|\bbtob\b|b to b|b 2 b|generation de (clients|contacts)|عملاء محتملين|العملاء المحتملين/,
  },
  {
    service: 'data-analytics-tracking',
    cluster: 'data',
    re: /analytics|tracking|\bga4\b|tag manager|\bgtm\b|\bdata\b|dashboard|reporting|\bkpi\b|تحليل البيانات/,
  },
  {
    service: null,
    cluster: 'marketing-digital',
    re: /web ?marketing|marketing web|internet marketing|online marketing/,
  },
  {
    service: 'creation-site-web',
    cluster: 'site-web',
    re: /\bsites?\b|website|web (design|development|developers?)|web ?dev|\bcms\b|\bphp\b|\breact\b|drupal|\bux\b|ui design|\bhtml\b|agence (de )?web|web agen|developpe|developeur|webmaster|wordpress|landing page|front ?end|back ?end|refonte|web ?design|application (mobile|web)|\bweb\b|موقع|مواقع|تصميم المواقع|برمجة/,
  },
  {
    service: 'gestion-reseaux-sociaux',
    cluster: 'social-media',
    re: /social media|social network|reseaux sociaux|\bsmma\b|contenus?\b|content|social|التواصل الاجتماعي|السوشيال ميديا|سوشيال|صناعة المحتوى|المحتوى/,
  },
  {
    service: 'publicite-digitale',
    cluster: 'publicite',
    re: /publicit|\bpubs?\b|\bads\b|\bad\b|advertis|snapchat|paid (media|social)|programmatic|media buy|mediabuying|achat media|regie|campagne|اعلان|إعلان|اشهار|إشهار/,
  },
  {
    service: 'agence-de-communication',
    cluster: 'communication',
    re: /communication|public relations|\bpr\b|corporate comm|creative agenc|agence de com\b|agence com\b|boite de com\b|relations? (presse|publiques?)|\bprint\b|redaction|copywriting|\bcom\b|تواصل|اتصال|العلاقات العامة/,
  },
  {
    service: 'strategie-digitale',
    cluster: 'strategie',
    re: /strategi|strategy|marketing plan|marketing consult|fractional cmo|plan marketing|conseil (en )?marketing|consultant|audit marketing|growth|استراتيجية/,
  },
  {
    service: null,
    cluster: 'marketing-digital',
    re: /marketing|digital|numerique|\bmktg\b|\bmkt\b|agenc|\bagen\b|adgency|تسويق|التسويق|وكالة|شركة/,
  },
]

/** Secteurs Hooked (slugs du CMS). */
const SECTOR_RULES: { sector: string; re: RegExp }[] = [
  {
    sector: 'hotellerie-tourisme',
    re: /hotel|riad|tourism|touris|travel|voyage|hospitality|سياحة|فندق|فنادق/,
  },
  {
    sector: 'automobile-mobilite',
    re: /auto(mobile|motive)?\b|voiture|car dealer|concession|garage|سيارات/,
  },
  {
    sector: 'sante-beaute',
    re: /sante|health|healthcare|medical|medecin|clinique|clinic|\bdent(al|aire|iste|ist|ists|istes)?\b|dermato|pharma|beaute|beauty|\bspa\b|cosmet|عيادة|طبي|تجميل/,
  },
  {
    sector: 'btp-immobilier',
    re: /immobili|real estate|estate agents?|realtor|\bproperty\b|construction (company|companies)|entreprise de construction|\bbtp\b|batiment|promoteur|عقار/,
  },
  {
    sector: 'retail-ecommerce',
    re: /retail|commerce de detail|fashion|\bmode\b|اسواق|متاجر/,
  },
  {
    sector: 'services-b2b',
    re: /\bb2b\b|\bbtob\b|\bsaas\b|industri|accountants?|comptab|lawyers?|avocats?|law firm|attorneys?/,
  },
  {
    sector: 'restauration-lifestyle',
    re: /restaurant|\bfood\b|\bcafe\b|\bbar\b|traiteur|lifestyle|مطعم|مطاعم/,
  },
  {
    sector: 'education-formation',
    re: /\becoles?\b|\bschools?\b|universit|education|training centre|centre de formation|مدرسة|تعليم/,
  },
]
export function detectSector(keyword: string): string | null {
  const k = normalizeKw(keyword)
  return SECTOR_RULES.find((r) => r.re.test(k))?.sector ?? null
}

/** Requêtes à ne pas cibler : on les garde pour l'historique, mais hors plan de contenu. */
const OFF_TARGET: { re: RegExp; reason: string }[] = [
  {
    re: /\b(corse|waterloo|974|reunion|guadeloupe|martinique|bretagne|normandie|alsace|annecy|grenoble|montpellier|toulon|rouen|reims|dijon|liege|namur|charleroi|luxembourg|monaco|quimper|vendee|oise|isere|gironde|var|nord pas de calais|ile de france|idf|lorraine|savoie)\b/,
    reason: 'Autre pays ou autre langue',
  },
  {
    re: /\b(oujda|fes|fez|meknes|tetouan|kenitra|el jadida|safi|nador|beni mellal|laayoune|mohammedia|sale|temara|khouribga|settat|errachidia|ouarzazate|essaouira|ifrane|berrechid|taza|guelmim|al hoceima|larache)\b/,
    reason: 'Ville marocaine hors architecture actuelle (à réévaluer)',
  },
  {
    re: /\b(uplix|optimize360|nike|adidas|apple|amazon|zara|coca|jumia|avito|inwi|orange|maroc telecom|iam)\b/,
    reason: 'Marque ou outil tiers (navigationnel)',
  },
  {
    re: /\b(eclairage|cadeau|mini studio|appareil photo|objectif|trepied|camera|imprimante|logiciel de montage|application de montage)\b/,
    reason: 'Matériel ou outil (pas une demande de service)',
  },
  {
    re: /\b(france|paris|lyon|marseille|lille|bordeaux|toulouse|nantes|nice|rennes|strasbourg|suisse|geneve|lausanne|belgique|bruxelles|canada|montreal|quebec|tunisie|tunis|algerie|alger|senegal|dakar|abidjan|cote d ivoire|nord|espagne|madrid|usa|us|dubai|uk|london|manchester|birmingham|nyc|new york|long island|los angeles|chicago|texas|florida|california|houston|dallas|miami|atlanta|boston|seattle|denver|phoenix|toronto|vancouver|sydney|melbourne|australia|india|delhi|mumbai|bangalore|pakistan|karachi|lagos|nigeria|kenya|south africa|south african|philippines|singapore|malaysia|ireland|scotland|nj|bay area|world|worldwide|global)\b|\bpara\b|\by ventas\b|\btecnica\b|estrategias|empresas|plataforma|مصر|السعودية|الرياض|دبي|الامارات|الإمارات|الكويت|قطر|الجزائر|تونس/,
    reason: 'Autre pays ou autre langue',
  },
  {
    re: /gratuit|gratuitement|\bfree\b|\bapk\b|telecharg|download|adblock|sans pub|sans publicite|\bcanva\b|soi meme|pour les nuls|for dummies|\bpdf\b|templates?|\bfigma\b|\bdiy\b|مجانا|مجاني|مجانيه|مجانية|تحميل|مفرغ|png|فوتوشوب|بنفسك|الربح منه/,
    reason: 'Requête gratuite / DIY',
  },
  {
    re: /\b(emploi|stage|stagiaire|recrutement|recrute|salaire|offre d emploi|jobs?|cv|formation|cours|ecole|master|licence|memoire|careers?|hiring|salary|salaries|intern|internship|course|courses|certification|certificate|udemy|coursera|degree|resume|remote)\b|وظائف|وظيفة|تدريب|دورة|كورس|راتب/,
    reason: 'Emploi / formation',
  },
  {
    re: /salesforce|hubspot|mautic|sendinblue|brevo|mailjet|mailchimp|pipedrive|\bodoo\b|zapier|webmecanik|plezi|marketo|ilovelead|digimood|divalto|ringover|salesmanago|activetrail|clickdimension|connectif|\bapsis\b|weshore|weweb|engagia|innogroup|smarktic|taktil|wikreate|pixalione|ben and vic|good buy media|\bwix\b|godaddy|hostinger|o2switch|microsoft|\bsas\b|hootsuite|semrush|ahrefs|\bmoz\b|sprout social|\bbuffer\b|\bddb\b|ogilvy|publicis|\bwpp\b|havas|saatchi|leo burnett|akqa|criteo|lighthouse|\bharo\b|ubersuggest|yoast|rank math|screaming frog|neil patel|webfx|pixated|chromatix|skyline|klaviyo|squarespace|weebly|webflow|fiverr|upwork|powersuite|link assistant|merkle|dentsu|isobar|reech|w3schools|tbwa|mccann|bbdo|\bjwt\b|\bfcb\b|wunderman|accenture|deloitte|\bgrey\b|havas|omnicom|\bipg\b/,
    reason: 'Marque ou outil tiers (navigationnel)',
  },
  {
    re: /\bpublications?\b|antidater|\bstor(y|ies)\b|\breels?\b|carrousel|carousel|\bvues\b|\baime\b|\blike\b|post (automatique|sponsorise)|compte publicitaire|gestionnaire de publicit|business manager|ads? manager|not posting|\blogin\b|log in|approval workflow|syndicator|non (approuvee|diffusee)|rejetee|en pause|historique|politique|electoral|paiement|alliance/,
    reason: 'Usage de la plateforme (pas une demande de service)',
  },
  {
    re: /\b(evenementiel(le)?|evenements?|mariages?|imprimerie|impression|velo|chaussures?|vetements?|montres?|billboard|black hat|hvac|plumbers?|roofers?|roofing|contractors?|chiropractors?|dermatologists?)\b/,
    reason: 'Hors offre Hooked',
  },
]

const INFO =
  /c est quoi|definition|signification|\bdef\b|qu est ce|comment|pourquoi|exemples?|guide|tuto|tutorial|\bwhat\b|\bhow\b|\bwhy\b|meaning|tips|ideas|\btrends?\b|\blatest\b|\bin marketing\b|\bas marketing\b|\bin management\b|\bstrategies\b|\btools?\b|\bsoftware\b|\bchecker\b|\bcheck(ing)?\b|\bon page\b|\boff page\b|\btechnical\b|\b20(1|2)\d\b|\bou\b (b2b|btob)|types? de|benchmark|\bmix\b|\b4p\b|\brgpd\b|ما هو|ما هي|كيف|لماذا|تعريف|كيفية|طريقة|طرق|خطوات|اصنع|برنامج|تعليم|افكار|أفكار|أشكال|اشكال|شروط|للمبتدئين|شرح/
const PRICE =
  /\b(prix|tarifs?|cout|couts|combien|devis|budget|price|prices|pricing|cost|costs|packages?|affordable|cheap|quote|rates?)\b|سعر|اسعار|أسعار|ثمن|تكلفة/
const COMMERCIAL =
  /\b(audit|analyse|media buying|agences?|agency|agencies|societes?|boites?|entreprises?|cabinets?|prestataires?|experts?|consultants?|consulting|specialistes?|specialists?|freelances?|services?|gestion|management|creation|realisation|developpement|production|company|companies|firms?|providers?|outsourc\w*|developers?|designers?|vendors?|solutions?|studio|partenaires?|integrateurs?)\b|وكالة|شركة|شركات|خدمات|مكتب/
const COMPARISON =
  /\b(meilleure?s?|top|classement|best|vs|comparatif|liste des|les agences|leading|award winning)\b|أفضل|افضل/
const LOCAL = /pres de moi|proche de moi|near me|autour de moi|بالقرب مني/
/** Démarche « je le fais moi-même » : contenu de blog, pas une demande de prestataire. */
const DIY =
  /^(how to|create|make|build|creer|creez|creat|faire|mettre|publier|ouvrir|inventer|lancer|referencer)\b|\b(creer|faire|referencer) (un|une|son|sa|ses|mon|ma|des|le|la)\b|^(انشاء|إنشاء|عمل|كيفية)/
const MARKET = /\b(maroc|morocco|moroccan|marocaine?s?)\b|المغرب|مغربية|بالمغرب/

/**
 * @param hasCity un nom de ville marocaine a été détecté dans le mot-clé
 */
export type DynamicRule = { service: string; cluster: string; re: RegExp }

/** Règles saisies dans le CMS (onglet « Intelligence » d'un service) : un terme par ligne, normalisé. */
export function rulesFromTerms(service: string, terms: string | null | undefined): DynamicRule | null {
  const list = (terms ?? '')
    .split(/\r?\n|,/)
    .map((t) => normalizeKw(t))
    .filter((t) => t.length >= 2)
  if (!list.length) return null
  const esc = list.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  return { service, cluster: service, re: new RegExp(`(^|[^\\p{L}\\p{N}])(${esc.join('|')})($|[^\\p{L}\\p{N}])`, 'u') }
}

export function classifyKeyword(keyword: string, hasCity: boolean, dynamic: DynamicRule[] = []): Classification {
  const k = normalizeKw(keyword)
  const rule = dynamic.find((r) => r.re.test(k)) ?? SERVICE_RULES.find((r) => r.re.test(k))
  const service = rule ? rule.service : null
  const cluster = rule ? rule.cluster : 'marketing-digital'
  const off = OFF_TARGET.find((o) => o.re.test(k))
  // « agence de communication marrakech » contient « communication » : la marque tierce l'emporte seulement si c'est une marque
  const isQuestion = INFO.test(k)
  const isPrice = PRICE.test(k)
  const isCommercial = COMMERCIAL.test(k)
  const isComparison = COMPARISON.test(k)
  const words = k.split(' ').length

  let intent: Intent
  if (off?.reason.startsWith('Marque')) intent = 'navigational'
  else if (isQuestion) intent = 'informational'
  else if (isPrice) intent = 'transactional'
  else if (
    (hasCity || LOCAL.test(k)) &&
    (isCommercial || /marketing|digital|web|seo|communication|publicit/.test(k))
  )
    intent = 'local-commercial'
  else if (DIY.test(k)) intent = 'informational'
  else if (isCommercial || isComparison || MARKET.test(k)) intent = 'commercial'
  // Nom de prestation seul (« audit seo », « media buying », « photographe professionnel ») : demande de service
  else if (rule && words <= 4) intent = 'commercial'
  else intent = 'informational'

  const keywordType: KeywordType = isPrice
    ? 'price'
    : isQuestion
      ? 'question'
      : isComparison
        ? 'comparison'
        : words >= 4
          ? 'long-tail'
          : isCommercial && words <= 3
            ? 'primary'
            : 'secondary'

  let relevance: Relevance
  let reason: string | undefined
  if (off) {
    relevance = 'off-target'
    reason = off.reason
  } else if (!rule) {
    relevance = 'off-target'
    reason = 'Aucun service Hooked correspondant'
  } else if (
    intent === 'local-commercial' ||
    intent === 'commercial' ||
    intent === 'transactional'
  ) {
    relevance = 'target'
  } else {
    relevance = 'secondary'
    reason = 'Intention informationnelle : contenu de blog / FAQ'
  }
  return { service, cluster, intent, keywordType, relevance, reason }
}

/** Langue probable : arabe (écriture), anglais (mots-outils), sinon langue par défaut de l'import. */
export function guessLanguage(keyword: string, fallback: 'fr' | 'en' | 'ar'): 'fr' | 'en' | 'ar' {
  if (/[؀-ۿ]/.test(keyword)) return 'ar'
  const k = normalizeKw(keyword)
  if (
    /\b(agency|company|companies|near me|best|services in|in morocco|morocco|advertising|website development|web design company|marketing agency)\b/.test(
      k,
    ) &&
    !/\b(agence|de|des|du|le|la|les|site)\b/.test(k)
  )
    return 'en'
  return fallback
}

/**
 * Keyword Planner (compte sans dépense active) arrondit les volumes par tranche.
 * Valeurs exportées : 0, 50, 500, 5 000, 50 000… → tranche affichée dans l'interface Google.
 */
const BUCKETS: Record<number, string> = {
  0: '0 – 10',
  50: '10 – 100',
  500: '100 – 1 000',
  5000: '1 000 – 10 000',
  50000: '10 000 – 100 000',
  500000: '100 000 – 1 M',
}
export function isBucketed(volumes: number[]): boolean {
  return volumes.length > 20 && volumes.every((v) => v in BUCKETS)
}
export const bucketLabel = (v: number) => BUCKETS[v]
