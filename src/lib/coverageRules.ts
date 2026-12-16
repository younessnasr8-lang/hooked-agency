import type { Payload } from 'payload'

/**
 * Règles de couverture locale : source unique pour le réexamen (scripts/reassess-coverage.ts), l'audit des 693
 * combinaisons (src/lib/coverageAudit.ts), le contrôle avant publication (scripts/apply-phase2-local.ts) et le
 * Coverage Manager de Hooked OS. Pondérations et seuil modifiables dans Hooked OS (chaque version est conservée dans le
 * journal des intégrations, intégration « coverage-rules ») ; valeurs par défaut ci-dessous.
 *
 * Principes : une donnée absente n'est jamais un zéro (demande « manquante » : aucun point, aucune pénalité, confiance
 * basse) ; un volume non mesuré est une opportunité, jamais une demande confirmée ; la prestation à distance ou
 * l'absence de données concurrentielles n'excluent pas une page ; la cannibalisation se démontre (recouvrement de
 * mots-clés, intention déclarée proche, Search Console), jamais par la seule catégorie du service.
 */

/** Services dont la prestation est identique quelle que soit la ville (pilotage et livraison à distance). */
export const REMOTE = new Set([
  'agence-google-ads', 'agence-meta-ads', 'agence-tiktok-ads', 'agence-linkedin-ads', 'generation-leads-b2b',
  'agence-inbound-marketing', 'data-analytics-tracking', 'agence-intelligence-artificielle', 'agence-agents-ia',
  'creation-chatbot-ia', 'automatisation-marketing', 'agence-email-marketing', 'agence-whatsapp-marketing',
  'integration-crm', 'agence-geo', 'agence-shopify', 'agence-e-commerce', 'developpement-application-mobile',
  'optimisation-conversions-cro', 'accompagnement-marketing-360', 'agence-growth-marketing',
  // architecture 77 (15/12/2026) : prestations livrées à distance ; tournages, photo, contenus et ateliers restent
  // hors de cette liste (rendus en partie sur place)
  'agence-digitale', 'audit-marketing-digital', 'agence-youtube-ads', 'remarketing-retargeting', 'audit-seo', 'seo-technique',
  'seo-e-commerce', 'referencement-international', 'netlinking-backlinks', 'redaction-web-copywriting',
  'social-listening-veille-digitale', 'agence-web', 'agence-wordpress', 'creation-site-e-commerce', 'creation-site-vitrine',
  'refonte-site-web', 'maintenance-site-web', 'creation-landing-page', 'ux-ui-design', 'creation-logo',
  'creation-charte-graphique', 'design-graphique', 'motion-design', 'sms-marketing', 'automatisation-commerciale',
  'automatisation-n8n', 'integration-api', 'ai-community-manager', 'automatisation-ia', 'business-intelligence',
  'tracking-server-side',
])

/**
 * Services à fort potentiel de leads pour une entreprise locale (achat souvent décidé avec un prestataire proche,
 * recherches « service + ville » fréquentes) : site, SEO local, publicité, réseaux sociaux, communication, production.
 */
/**
 * Services commerciaux stratégiques désignés par la direction (16/12/2026). Une donnée de recherche manquante ne les
 * exclut jamais : sans demande mesurée, la combinaison reste « à mesurer » (décision inchangée, aucune publication).
 * La liste fixe une priorité, pas le périmètre : les 77 services × 8 villes ont tous une stratégie de ciblage vérifiée.
 * « Agence marketing digital » n'est pas strategie-digitale (intention « stratégie digitale ») : la requête est ciblée par
 * l'accueil (title, H1 et description vérifiés en FR, EN et AR le 16/12/2026) et, en local, par les hubs de ville.
 */
export const STRATEGIC = new Set([
  'agence-de-communication', 'agence-digitale', 'agence-web', 'creation-site-web', 'creation-site-e-commerce',
  'agence-seo', 'agence-geo', 'agence-google-ads', 'agence-meta-ads', 'community-management', 'gestion-reseaux-sociaux',
  'marketing-influence', 'branding-identite-visuelle', 'production-audiovisuelle', 'production-video',
  'agence-intelligence-artificielle', 'agence-agents-ia', 'creation-chatbot-ia', 'automatisation-marketing', 'integration-crm',
  'agence-generation-leads',
])
export const HIGH_LEAD = new Set([
  'creation-site-web', 'agence-web', 'creation-site-vitrine', 'creation-site-e-commerce', 'agence-wordpress', 'refonte-site-web',
  'agence-seo', 'agence-referencement-local', 'publicite-digitale', 'agence-google-ads', 'agence-meta-ads',
  'gestion-reseaux-sociaux', 'community-management', 'agence-de-communication', 'agence-digitale',
  'branding-identite-visuelle', 'creation-logo', 'production-video', 'production-audiovisuelle', 'production-video-ugc',
  'photographie-professionnelle', 'film-institutionnel', 'agence-e-reputation', 'marketing-influence',
])

/**
 * Intentions de recherche déclarées proches (règle explicite, révisable) : deux pages locales de ces services dans la
 * même ville répondraient à la même requête. Google Ads et Meta Ads ne sont pas regroupés : intentions distinctes.
 */
export const INTENT_GROUPS: string[][] = [
  ['gestion-reseaux-sociaux', 'community-management', 'ai-community-manager'],
  ['publicite-digitale', 'agence-media-buying', 'agence-performance-marketing'],
  ['production-audiovisuelle', 'production-video', 'film-institutionnel'],
  ['creation-site-web', 'agence-web', 'creation-site-vitrine', 'developpement-web-sur-mesure'],
  ['agence-seo', 'agence-referencement-local'],
  ['branding-identite-visuelle', 'creation-logo', 'creation-charte-graphique'],
  ['agence-generation-leads', 'generation-leads-b2b'],
  ['agence-intelligence-artificielle', 'conseil-intelligence-artificielle', 'automatisation-ia'],
]

/** Motifs écrits par les scripts (seed-coverage-decisions, reassess-coverage). Tout autre motif est une décision
 * manuelle (saisie dans Hooked OS) que les scripts ne modifient jamais. */
export const AUTO_REASON = /^(Demande locale mesurée|Aucune demande locale mesurée|Réexamen multicritère)/

export type CoverageRules = {
  weights: {
    demandMeasured: number
    demandUnmeasured: number
    intent: number
    sectorStrong: number
    sectorWeak: number
    onSite: number
    nationalDemand: number
    differentiation: number
    cannibalSuspected: number
    cannibalSignal: number
  }
  threshold: number
  /** Service stratégique (fort potentiel de leads) sous le seuil d'au plus cette marge : revue commerciale humaine, jamais de rétrogradation automatique. */
  strategicReviewMargin: number
  nationalDemandMin: number
  overlapMin: number
}
export const DEFAULT_RULES: CoverageRules = {
  weights: {
    demandMeasured: 3,
    demandUnmeasured: 1,
    intent: 2,
    sectorStrong: 2,
    sectorWeak: 1,
    onSite: 1,
    nationalDemand: 1,
    differentiation: 1,
    cannibalSuspected: -1,
    cannibalSignal: -1,
  },
  threshold: 6,
  strategicReviewMargin: 2,
  nationalDemandMin: 20,
  overlapMin: 0.5,
}
export const RULE_LABELS: Record<keyof CoverageRules['weights'], string> = {
  demandMeasured: 'Demande mesurée (volume ≥ 10)',
  demandUnmeasured: 'Mots-clés locaux sans volume mesuré (opportunité)',
  intent: 'Intention commerciale forte (potentiel de leads)',
  sectorStrong: 'Au moins 2 secteurs du service prioritaires dans la ville',
  sectorWeak: '1 secteur du service prioritaire dans la ville',
  onSite: 'Prestation en partie sur place',
  nationalDemand: 'Demande nationale du service (registre)',
  differentiation: 'Différenciation locale possible',
  cannibalSuspected: 'Recouvrement suspecté avec une page publiée de la ville (mots-clés communs ou intention déclarée proche)',
  cannibalSignal: 'Signal Search Console à examiner (deux de nos URL sur une même requête ; pas une preuve)',
}

/** Règles en vigueur : dernière version enregistrée dans Hooked OS, sinon valeurs par défaut. */
export async function loadRules(payload: Payload): Promise<{ rules: CoverageRules; source: string; versionId: number | null }> {
  const r = await payload.find({ collection: 'integration-runs', where: { and: [{ integration: { equals: 'coverage-rules' } }, { status: { equals: 'ok' } }] }, sort: '-createdAt', limit: 1, overrideAccess: true, depth: 0 })
  const doc = r.docs[0] as { id: number; message?: string; createdAt?: string } | undefined
  if (!doc?.message) return { rules: DEFAULT_RULES, source: 'valeurs par défaut', versionId: null }
  try {
    const saved = JSON.parse(doc.message) as Partial<CoverageRules>
    return {
      rules: { ...DEFAULT_RULES, ...saved, weights: { ...DEFAULT_RULES.weights, ...(saved.weights ?? {}) } },
      source: `version #${doc.id} du ${String(doc.createdAt).slice(0, 16).replace('T', ' ')}`,
      versionId: doc.id,
    }
  } catch {
    return { rules: DEFAULT_RULES, source: 'valeurs par défaut (version enregistrée illisible)', versionId: null }
  }
}

/** Valide une proposition de règles (bornes) ; renvoie les erreurs. */
export function validateRules(r: CoverageRules): string[] {
  const e: string[] = []
  for (const [k, v] of Object.entries(r.weights)) {
    const neg = k.startsWith('cannibal')
    if (!Number.isFinite(v) || (neg ? v > 0 || v < -5 : v < 0 || v > 5)) e.push(`${RULE_LABELS[k as keyof CoverageRules['weights']]} : ${v} hors bornes (${neg ? '−5 à 0' : '0 à 5'})`)
  }
  if (!Number.isFinite(r.threshold) || r.threshold < 1 || r.threshold > 15) e.push(`seuil ${r.threshold} hors bornes (1 à 15)`)
  if (!Number.isFinite(r.nationalDemandMin) || r.nationalDemandMin < 0) e.push('demande nationale minimale invalide')
  if (!Number.isFinite(r.strategicReviewMargin) || r.strategicReviewMargin < 0 || r.strategicReviewMargin > 5) e.push('marge de revue stratégique hors bornes (0 à 5)')
  if (!Number.isFinite(r.overlapMin) || r.overlapMin <= 0 || r.overlapMin > 1) e.push('recouvrement minimal hors bornes (0 à 1)')
  return e
}

export type DemandState = 'mesurée' | 'mesurée très faible' | 'non mesurée' | 'manquante'
export type CellInput = {
  service: string
  /** mots-clés service × ville du registre */
  keywords: number
  /** dont volume ≥ 10 (mesuré) */
  measured: number
  /** dont volume mesuré 0 – 10 */
  measuredLow: number
  /** mots-clés du service au niveau national */
  nationalKeywords: number
  /** secteurs du service prioritaires dans la ville */
  sectorFit: number
  /** recouvrements : suspectés (mots-clés, intention déclarée) et signaux Search Console à examiner. Une cannibalisation
   * nuisible n'est confirmée que par une décision humaine (décision manuelle verrouillée). */
  cannibal: { signals: string[]; suspected: string[] }
}
export type CellEval = {
  score: number
  max: number
  demand: DemandState
  confidence: 'haute' | 'moyenne' | 'basse'
  criteria: { label: string; points: number; evidence: string }[]
  eligible: boolean
  /** Données locales manquantes alors que le score pourrait franchir le seuil avec une demande mesurée : ni promotion
   * ni rétrogradation, mesure des mots-clés locaux requise (une donnée manquante n'est ni une preuve ni un zéro). */
  measurementNeeded: boolean
  /** Service stratégique sous le seuil d'au plus la marge de revue : décision humaine, pas de rétrogradation automatique. */
  strategicReview: boolean
  verdict: 'justifiée' | 'à mesurer' | 'revue commerciale' | 'non justifiée'
  basis: string
}

export function evaluateCell(c: CellInput, rules: CoverageRules = DEFAULT_RULES): CellEval {
  const w = rules.weights
  const demand: DemandState = c.measured > 0 ? 'mesurée' : c.measuredLow > 0 && c.measuredLow === c.keywords ? 'mesurée très faible' : c.keywords > 0 ? 'non mesurée' : 'manquante'
  const onSite = !REMOTE.has(c.service)
  const diff = c.sectorFit >= 1 || onSite
  const criteria = [
    {
      label: 'demande locale',
      points: demand === 'mesurée' ? w.demandMeasured : demand === 'non mesurée' ? w.demandUnmeasured : 0,
      evidence:
        demand === 'mesurée' ? `${c.measured} mot(s)-clé(s) avec volume ≥ 10 (Keyword Planner)`
        : demand === 'mesurée très faible' ? `${c.measuredLow} mot(s)-clé(s) mesurés à 0 – 10 : demande faible mesurée`
        : demand === 'non mesurée' ? `${c.keywords} mot(s)-clé(s) sans volume mesuré : opportunité, pas une demande confirmée`
        : 'aucune requête service × ville observée (candidats générés exclus) : donnée manquante, ni point ni pénalité',
    },
    { label: 'intention commerciale', points: HIGH_LEAD.has(c.service) ? w.intent : 0, evidence: HIGH_LEAD.has(c.service) ? 'service à fort potentiel de leads locaux' : 'service à potentiel de leads local moyen' },
    { label: 'secteurs', points: c.sectorFit >= 2 ? w.sectorStrong : c.sectorFit === 1 ? w.sectorWeak : 0, evidence: `${c.sectorFit} secteur(s) du service parmi les secteurs prioritaires de la ville` },
    { label: 'prestation sur place', points: onSite ? w.onSite : 0, evidence: onSite ? 'tournage, ateliers ou rendez-vous sur place' : 'prestation à distance (n’exclut pas la page)' },
    { label: 'demande nationale', points: c.nationalKeywords >= rules.nationalDemandMin ? w.nationalDemand : 0, evidence: `${c.nationalKeywords} mot(s)-clé(s) au niveau national` },
    { label: 'différenciation', points: diff ? w.differentiation : 0, evidence: diff ? 'contenu local différenciable (secteur local ou prestation sur place)' : 'peu d’éléments locaux propres' },
    {
      label: 'recouvrement suspecté',
      points: c.cannibal.suspected.length ? w.cannibalSuspected : 0,
      evidence: c.cannibal.suspected.length ? c.cannibal.suspected.join(' ; ') : 'aucun recouvrement démontré avec une page publiée de la ville',
    },
    {
      label: 'signal Search Console',
      points: c.cannibal.signals.length ? w.cannibalSignal : 0,
      evidence: c.cannibal.signals.length ? `à examiner, pas une preuve : ${c.cannibal.signals.join(' ; ')}` : 'aucun (Search Console : pas de requête partagée par deux de nos URL, ou pas de données)',
    },
  ]
  const score = criteria.reduce((n, x) => n + x.points, 0)
  const max = w.demandMeasured + w.intent + w.sectorStrong + w.onSite + w.nationalDemand + w.differentiation
  const confidence = demand === 'mesurée' || demand === 'mesurée très faible' ? 'haute' : demand === 'non mesurée' ? 'moyenne' : 'basse'
  // Une combinaison sans aucune donnée locale n'est jamais justifiée sur les seuls critères estimés. Un recouvrement
  // (suspecté ou signalé) pénalise sans exclure : seule une décision humaine confirme une cannibalisation nuisible.
  const eligible = score >= rules.threshold && diff && demand !== 'manquante'
  const measurementNeeded =
    !eligible && ((demand === 'manquante' && diff && score + w.demandMeasured >= rules.threshold) || (STRATEGIC.has(c.service) && demand !== 'mesurée'))
  // Service stratégique proche du seuil : une revue commerciale humaine tranche, jamais une rétrogradation automatique.
  const strategicReview = !eligible && !measurementNeeded && (HIGH_LEAD.has(c.service) || STRATEGIC.has(c.service)) && score >= rules.threshold - rules.strategicReviewMargin
  const verdict = eligible ? 'justifiée' : measurementNeeded ? 'à mesurer' : strategicReview ? 'revue commerciale' : 'non justifiée'
  return {
    score,
    max,
    demand,
    confidence,
    criteria,
    eligible,
    measurementNeeded,
    strategicReview,
    verdict,
    basis: `${verdict}${measurementNeeded ? STRATEGIC.has(c.service) && !(demand === 'manquante' && diff && score + w.demandMeasured >= rules.threshold) ? ' (service stratégique : donnée manquante, jamais une exclusion ; mots-clés locaux à mesurer avant décision)' : ' (mots-clés locaux à collecter avant décision)' : strategicReview ? ' (service stratégique proche du seuil : décision humaine requise, aucune rétrogradation automatique)' : ''} ; score ${score}/${max}, seuil ${rules.threshold}, confiance ${confidence} : ${criteria.map((x) => `${x.label} ${x.points >= 0 ? '+' : ''}${x.points} (${x.evidence})`).join(' ; ')} ; concurrence locale non mesurée`,
  }
}

/** Normalise un mot-clé pour comparer deux services dans une même ville (ville, mots génériques et accents retirés). */
export function normalizeKeyword(k: string, cityWords: string[]) {
  const stop = new Set(['agence', 'agency', 'company', 'societe', 'entreprise', 'de', 'des', 'du', 'la', 'le', 'les', 'a', 'au', 'en', 'in', 'the', 'et', 'and', 'maroc', 'morocco', 'وكالة', 'شركة', 'في', 'المغرب', ...cityWords.flatMap((w) => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[\s-]+/))])
  return k
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t && !stop.has(t))
    .join(' ')
}
