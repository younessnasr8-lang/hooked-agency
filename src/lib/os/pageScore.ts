/**
 * Scores internes SEO et GEO (sur 100) d'une page dans une langue. Indicateurs internes de Hooked OS : ce ne sont
 * pas des notes de Google ni d'un moteur IA. Fonctions pures (aucun accès base) : utilisées par le Page Manager
 * (liste) et par l'éditeur de page, qui y ajoute l'audit complet `auditDoc` (unicité d'URL, autres langues).
 * Pas de densité de mots-clés ni de longueur imposée de contenu : seulement des critères vérifiables.
 */

export type Priority = 'haute' | 'moyenne' | 'basse'
export type Reco = {
  id: string
  ok: boolean
  label: string
  /** Pourquoi ce point compte */
  why: string
  priority: Priority
  /** Correction proposée */
  fix: string
  weight: number
}
export type ScoreResult = { score: number; level: 'green' | 'orange' | 'red'; recos: Reco[] }

export type PageFields = {
  collection: string
  /** Titre interne (title / name) */
  title?: string | null
  h1?: string | null
  slug?: string | null
  seoTitle?: string | null
  seoDescription?: string | null
  primaryKeyword?: string | null
  secondaryKeywords?: string[] | null
  noindex?: boolean | null
  hasImage?: boolean
  intro?: string | null
  directAnswer?: string | null
  faqCount?: number
  /** Éléments locaux propres (problèmes, solutions, secteurs) — pages service × ville */
  localUnits?: number
  localChars?: number
  geo?: {
    summary?: string | null
    targetQuestions?: string[] | null
    entities?: string[] | null
    secondaryEntities?: string[] | null
    geoArea?: string | null
    sources?: { verified?: boolean | null }[] | null
    proofs?: string | null
    trustSignals?: string | null
  } | null
  /** Langues où la page existe (alias renseigné) */
  locales?: string[]
  /** Pages qui partagent le même title ou la même description (détection de doublons, calculée par l'appelant) */
  duplicateTitle?: boolean
  duplicateDescription?: boolean
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064B-\u0652]/g, '')
const STOP = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'a', 'au', 'aux', 'en', 'et', 'pour', 'the', 'of', 'in', 'for', 'and', 'to', 'في', 'و', 'من', 'على', 'ب'])
export const tokens = (s: string) =>
  norm(s)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t.length > 1 && !STOP.has(t))
/** Part des mots du mot-clé présents dans le texte (racine commune de 5 lettres : « dentaire » ~ « dentaires »). */
export function keywordCoverage(keyword: string, text: string): number {
  const k = tokens(keyword)
  if (!k.length) return 0
  const t = tokens(text)
  const hit = k.filter((w) => t.some((x) => x === w || (w.length >= 5 && x.startsWith(w.slice(0, 5))) || (x.length >= 5 && w.startsWith(x.slice(0, 5))))).length
  return hit / k.length
}

function finish(recos: Reco[]): ScoreResult {
  const total = recos.reduce((a, r) => a + r.weight, 0)
  const got = recos.reduce((a, r) => a + (r.ok ? r.weight : 0), 0)
  const score = total ? Math.round((got / total) * 100) : 0
  const blocking = recos.some((r) => !r.ok && r.priority === 'haute')
  return { score, level: score >= 80 && !blocking ? 'green' : score >= 50 ? 'orange' : 'red', recos }
}

export function seoScore(p: PageFields): ScoreResult {
  const r: Reco[] = []
  const add = (id: string, ok: boolean, label: string, why: string, priority: Priority, fix: string, weight = 1) => r.push({ id, ok, label, why, priority, fix, weight })
  const h1 = p.h1 || p.title || ''
  const t = p.seoTitle ?? ''
  const d = p.seoDescription ?? ''
  const kw = p.primaryKeyword ?? ''
  add('slug', !!p.slug, 'Alias (URL) renseigné', 'Sans alias, la page n’a pas d’URL dans cette langue.', 'haute', 'Renseigner l’alias (minuscules, tirets).', 3)
  add('h1', !!h1, 'H1 renseigné', 'Le H1 annonce le sujet de la page aux lecteurs et aux moteurs.', 'haute', 'Renseigner un H1 unique et explicite.', 2)
  add('noindex', !p.noindex, 'Page indexable', 'Une page commerciale en noindex ne peut pas apparaître dans Google.', 'haute', 'Retirer « Ne pas indexer » si l’exclusion n’est pas voulue (sinon, garder l’exclusion).', 2)
  add('title', !!t && t.length >= 25 && t.length <= 65, t ? `Balise title : ${t.length} caractères` : 'Balise title générée automatiquement', 'Un title rédigé (25 à 65 caractères) est mieux affiché et plus cliqué.', t ? 'moyenne' : 'basse', t ? 'Ajuster entre 25 et 65 caractères.' : 'Rédiger un title propre à la page.', 2)
  add('description', !!d && d.length >= 110 && d.length <= 165, d ? `Meta description : ${d.length} caractères` : 'Meta description générée automatiquement', 'Une description rédigée (110 à 165 caractères) améliore l’extrait affiché.', d ? 'moyenne' : 'basse', d ? 'Ajuster entre 110 et 165 caractères.' : 'Rédiger une meta description propre à la page.', 2)
  add('keyword', !!kw, 'Mot-clé principal défini', 'Le mot-clé principal oriente le title, le H1 et l’analyse de cannibalisation.', 'moyenne', 'Choisir la requête principale (Recherche de mots-clés).', 2)
  if (kw) {
    const inH1 = keywordCoverage(kw, h1)
    add('kw-h1', inH1 >= 0.99, inH1 >= 0.99 ? 'Mot-clé présent dans le H1' : `Mot-clé partiellement dans le H1 (${Math.round(inH1 * 100)} %)`, 'Le H1 doit répondre à l’intention de la requête principale.', 'moyenne', 'Reformuler le H1 pour inclure naturellement la requête.', 2)
    const inTitle = keywordCoverage(kw, t || h1)
    add('kw-title', inTitle >= 0.99, inTitle >= 0.99 ? 'Mot-clé présent dans le title' : `Mot-clé partiellement dans le title (${Math.round(inTitle * 100)} %)`, 'Le title est le premier signal de pertinence affiché dans Google.', 'moyenne', 'Placer la requête principale au début du title.', 2)
  }
  if (p.duplicateTitle != null) add('dup-title', !p.duplicateTitle, p.duplicateTitle ? 'Title identique à une autre page' : 'Title unique', 'Deux pages au même title se concurrencent (cannibalisation).', 'haute', 'Différencier le title (ville, service, angle).', 2)
  if (p.duplicateDescription != null) add('dup-desc', !p.duplicateDescription, p.duplicateDescription ? 'Meta description identique à une autre page' : 'Meta description unique', 'Des descriptions dupliquées réduisent la pertinence perçue.', 'moyenne', 'Réécrire la description propre à la page.', 1)
  add('image', !!p.hasImage, 'Illustration ou image de partage', 'L’image sert au partage social et aux résultats enrichis.', 'basse', 'Ajouter une image (avec texte alternatif) ou une image de partage.', 1)
  if (p.faqCount != null) add('faq', p.faqCount >= 2, `FAQ : ${p.faqCount} question(s)`, 'Une FAQ propre répond aux questions réelles et alimente les données structurées FAQPage.', 'basse', 'Ajouter des questions réellement posées (Recherche de mots-clés, prospects).', 1)
  if (p.locales) add('locales', p.locales.length === 3, `Langues : ${p.locales.map((l) => l.toUpperCase()).join(', ') || 'aucune'}`, 'Les trois langues sont nécessaires au hreflang réciproque.', 'moyenne', 'Créer les versions manquantes (onglet Traductions).', 1)
  if (p.collection === 'local-services' && p.localChars != null)
    add('local', p.localChars >= 1500 && (p.localUnits ?? 0) >= 6, `Contenu local propre : ${p.localChars} caractères, ${p.localUnits ?? 0} éléments`, 'Les pages ville d’un même service partagent beaucoup de blocs : le contenu propre à la ville fait la différence (plan d’enrichissement).', 'moyenne', 'Ajouter des problèmes, solutions et FAQ propres à la ville, avec des faits vérifiés.', 2)
  return finish(r)
}

export function geoScore(p: PageFields): ScoreResult {
  const r: Reco[] = []
  const add = (id: string, ok: boolean, label: string, why: string, priority: Priority, fix: string, weight = 1) => r.push({ id, ok, label, why, priority, fix, weight })
  const g = p.geo ?? {}
  const da = p.directAnswer ?? ''
  const commercial = ['services', 'local-services', 'cities', 'sectors'].includes(p.collection)
  if (commercial || da) add('direct', da.length >= 80, da ? `Réponse directe : ${da.length} caractères` : 'Réponse directe absente', 'Les moteurs génératifs citent des réponses courtes et autonomes en tête de page.', 'haute', 'Rédiger 2 à 3 phrases qui répondent seules à la question principale.', 3)
  add('summary', !!g.summary && g.summary.length >= 80, g.summary ? 'Résumé de la page renseigné' : 'Résumé de la page absent', 'Un résumé factuel aide à décrire la page sans ambiguïté.', 'moyenne', 'Écrire un résumé factuel (qui, quoi, où, pour qui).', 2)
  add('questions', (g.targetQuestions?.length ?? 0) >= 3, `Questions ciblées : ${g.targetQuestions?.length ?? 0}`, 'Les questions ciblées relient la page aux prompts suivis.', 'moyenne', 'Lister au moins 3 questions réelles auxquelles la page répond.', 2)
  add('faq', (p.faqCount ?? 0) >= 3, `FAQ publiée : ${p.faqCount ?? 0} question(s)`, 'La FAQ publiée est le format le plus repris par les moteurs de réponse.', 'moyenne', 'Ajouter des questions-réponses courtes et précises.', 2)
  add('entities', (g.entities?.length ?? 0) >= 2, `Entités principales : ${g.entities?.length ?? 0}`, 'Les entités (marque, service, ville, secteur) rendent la page non ambiguë.', 'basse', 'Lister Hooked Agency, le service, la zone et les secteurs traités.', 1)
  if (commercial) add('area', !!g.geoArea, g.geoArea ? 'Zone géographique précisée' : 'Zone géographique non précisée', 'Hooked est basée à Casablanca et accompagne tout le Maroc : la zone doit être exacte (aucune fausse implantation).', 'moyenne', 'Préciser la zone réellement servie (ex. « Rabat, depuis Casablanca »).', 1)
  const verified = (g.sources ?? []).filter((s) => s.verified).length
  add('sources', verified >= 1, `Sources vérifiées : ${verified}`, 'Une affirmation chiffrée doit pouvoir être sourcée.', 'basse', 'Ajouter les sources vérifiées des chiffres cités (sinon, ne pas citer de chiffre).', 1)
  add('proofs', !!g.proofs || !!g.trustSignals, g.proofs || g.trustSignals ? 'Preuves ou signaux de confiance renseignés' : 'Aucune preuve d’expertise renseignée', 'Les preuves vérifiées (réalisations autorisées, méthodes) renforcent la confiance.', 'basse', 'Citer uniquement des réalisations et références autorisées et vérifiées.', 1)
  return finish(r)
}

export const LEVEL_LABEL: Record<ScoreResult['level'], string> = { green: 'Optimisé', orange: 'À améliorer', red: 'Problèmes détectés' }
