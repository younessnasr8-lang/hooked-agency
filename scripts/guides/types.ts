import type { ToolKey } from '../../src/lib/tools/registry'

export type Loc = 'fr' | 'en' | 'ar'
export type GuideLoc = {
  title: string
  slug: string
  excerpt: string
  seoTitle: string // ≤ 65 caractères
  seoDescription: string // 110–165 caractères
  keyword: string // mot-clé principal (issu du Keyword Planner quand il existe dans cette langue)
  body: string // Markdown minimal : ## / ### / - / 1. / **gras** / [lien](url)
  faqs: { question: string; answer: string }[]
}
export type Guide = {
  key: string
  /** Opportunités Keyword Planner fusionnées (la première est le document conservé). */
  opps: number[]
  category: string
  services: number[]
  tools: ToolKey[]
  /** Motif SQL (regex Postgres) pour afficher les recherches associées issues du Keyword Planner. */
  kp: string
  sources: { title: string; url: string }[]
  loc: Record<Loc, GuideLoc>
}
