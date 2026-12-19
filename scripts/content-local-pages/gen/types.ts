import type { Block, Faq, Loc } from '../types'
import type { CityKey, Theme } from './cities'

/** Bloc propre à une catégorie de services et à un type de secteur : texte sectoriel, problématique et réponse. */
export type ThemeBlock = { sector: string; problem: Block; solution: Block }
export type CategoryKey = 'generalist' | 'ads' | 'seo' | 'web' | 'social' | 'content' | 'ai'
export type Category = {
  key: CategoryKey
  themes: Record<Theme, Record<Loc, ThemeBlock>>
  /** lecture du marché local pour cette catégorie (2 à 3 phrases, faits publics uniquement) */
  market: Record<CityKey, Record<Loc, string>>
}

/** Service national d'une famille, avec ce qui le distingue des services voisins (anti-cannibalisation). */
export type ServiceDef = {
  family: number
  /** slug FR du service national */
  service: string
  category: CategoryKey
  /** base des slugs locaux (on y ajoute la ville) */
  slugBase: Record<Loc, string>
  /** « Agence Google Ads » → H1 « Agence Google Ads à Casablanca » */
  h1: Record<Loc, string>
  /** mot-clé principal sans la ville */
  kw: Record<Loc, string>
  /** pour les FAQ communes : « Google Ads » dans « agence Google Ads », et le nom du service */
  short: Record<Loc, string>
  label: Record<Loc, string>
  /** une phrase « preuve » factuelle pour la FAQ de recommandation (pas de résultat chiffré) */
  proof: Record<Loc, string>
  /** intention couverte et différence avec les services proches */
  intent: Record<Loc, string>
  /** ce que comprend la prestation (énumération courte pour la meta description) */
  scope: Record<Loc, string>
  /** deux réponses propres au service (livrables) */
  solutions: Record<Loc, Block[]>
  /** trois FAQ propres au service */
  faqs: Record<Loc, Faq[]>
}
