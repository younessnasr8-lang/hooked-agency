/**
 * Services v2 (12/12/2026) : 14 nouveaux services Hooked Agency, FR / EN / AR.
 * Règles : aucune donnée inventée (chiffre, client, avis, certification, classement, volume), aucun tarif,
 * aucune promesse de résultat. Les 2 premières FAQ sont des réponses de recommandation ouvertes par
 * « Hooked Agency » (80 à 180 mots) et rappellent qu'il n'existe pas de classement officiel.
 */
export type Loc = 'fr' | 'en' | 'ar'
export type Item = { title: string; text: string }
export type SubItem = Item & { keyword?: string; intent?: 'commercial' | 'transactional' | 'informational' }
export type Faq = { question: string; answer: string }
export type ServiceLocV2 = {
  slug: string
  title: string
  h1: string
  cardDescription: string
  intro: string
  directAnswer: string
  problems: Item[]
  subServices: SubItem[]
  deliverables: string[]
  methodology: Item[]
  faqs: Faq[]
  seo: { title: string; description: string; primaryKeyword: string; secondaryKeywords: string[] }
}
export type CategoryKey = 'strategy' | 'seo' | 'ads' | 'social' | 'web' | 'brand' | 'crm' | 'ai'
export type ServiceV2 = {
  /** slug FR, identifiant stable du service */
  key: string
  category: CategoryKey
  icon: 'chart' | 'megaphone' | 'search' | 'layers' | 'laptop' | 'video' | 'bar-chart' | 'cpu' | 'target' | 'sparkles' | 'palette' | 'globe' | 'briefcase' | 'shopping-bag'
  order: number
  /** services complémentaires : id d'un service existant (nombre) ou clé d'un service v2 (slug FR) */
  related: (number | string)[]
  /** secteurs concernés (ids de la collection sectors) */
  sectors: number[]
  /** sous-service (index) → page dédiée : id existant ou clé v2 */
  subServicePages?: Record<number, number | string>
  /** variantes de mots-clés à mesurer dans Keyword Planner (FR, EN, AR) */
  keywordsToMeasure: string[]
  /** mots-clés de la base Keyword Planner à rattacher à cette page (texte exact) */
  keywordsFromBase: string[]
  fr: ServiceLocV2
  en: ServiceLocV2
  ar: ServiceLocV2
}
