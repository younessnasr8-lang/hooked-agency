/**
 * Robots IA et plateformes IA — référentiel unique (robots.txt, suivi des visites, attribution des leads, tableau de bord).
 * Sources : documentation des éditeurs (OpenAI, Anthropic, Google, Apple, Perplexity, Mistral, Meta, Amazon, DuckDuckGo,
 * Common Crawl), vérifiée le 13/12/2026. Un user-agent se copie : un hit est « déclaré » par le robot, pas prouvé.
 */
export type BotCategory = 'search' | 'user' | 'training'

export const AI_AGENTS = [
  // Recherche / indexation : le contenu peut être cité, avec lien, dans les réponses.
  { token: 'OAI-SearchBot', vendor: 'OpenAI', engine: 'chatgpt', category: 'search' },
  { token: 'Claude-SearchBot', vendor: 'Anthropic', engine: 'claude', category: 'search' },
  { token: 'PerplexityBot', vendor: 'Perplexity', engine: 'perplexity', category: 'search' },
  { token: 'MistralAI-Index', vendor: 'Mistral AI', engine: 'mistral', category: 'search' },
  { token: 'DuckAssistBot', vendor: 'DuckDuckGo', engine: 'duckassist', category: 'search' },
  { token: 'Meta-WebIndexer', vendor: 'Meta', engine: 'meta', category: 'search' },
  // Récupération à la demande d'un utilisateur.
  { token: 'ChatGPT-User', vendor: 'OpenAI', engine: 'chatgpt', category: 'user' },
  { token: 'Claude-User', vendor: 'Anthropic', engine: 'claude', category: 'user' },
  { token: 'Perplexity-User', vendor: 'Perplexity', engine: 'perplexity', category: 'user' },
  { token: 'MistralAI-User', vendor: 'Mistral AI', engine: 'mistral', category: 'user' },
  { token: 'Meta-ExternalFetcher', vendor: 'Meta', engine: 'meta', category: 'user' },
  // Entraînement des modèles (connaissance de l'entité à long terme, sans citation directe).
  { token: 'GPTBot', vendor: 'OpenAI', engine: 'chatgpt', category: 'training' },
  { token: 'ClaudeBot', vendor: 'Anthropic', engine: 'claude', category: 'training' },
  { token: 'Google-Extended', vendor: 'Google', engine: 'gemini', category: 'training', tokenOnly: true },
  { token: 'Applebot-Extended', vendor: 'Apple', engine: 'apple', category: 'training', tokenOnly: true },
  { token: 'MistralAI-Training', vendor: 'Mistral AI', engine: 'mistral', category: 'training' },
  { token: 'Meta-ExternalAgent', vendor: 'Meta', engine: 'meta', category: 'training' },
  { token: 'CCBot', vendor: 'Common Crawl', engine: 'commoncrawl', category: 'training' },
  { token: 'Amazonbot', vendor: 'Amazon', engine: 'amazon', category: 'training' },
] as const satisfies readonly { token: string; vendor: string; engine: string; category: BotCategory; tokenOnly?: boolean }[]

export type AiAgentToken = (typeof AI_AGENTS)[number]['token']
export const ALL_AI_TOKENS = AI_AGENTS.map((a) => a.token) as AiAgentToken[]

const CATEGORY_LABEL: Record<BotCategory, string> = { search: 'Recherche', user: 'À la demande', training: 'Entraînement' }
export const aiAgentLabel = (a: (typeof AI_AGENTS)[number]) =>
  `${CATEGORY_LABEL[a.category]} — ${a.token} (${a.vendor})${'tokenOnly' in a && a.tokenOnly ? ', jeton sans robot propre' : ''}`

/** Robots d'exploration classiques (référence dans le tableau de bord, jamais bloqués). */
const SEARCH_ENGINE_BOTS = [
  { token: 'Googlebot', vendor: 'Google' },
  { token: 'bingbot', vendor: 'Microsoft' },
  { token: 'Applebot', vendor: 'Apple' },
] as const

/** Robot IA déclaré par le user-agent (les jetons sans robot propre ne peuvent pas apparaître). */
export function detectAiBot(ua: string | null | undefined): { token: string; vendor: string; category: BotCategory | 'search-engine' } | null {
  if (!ua) return null
  const low = ua.toLowerCase()
  for (const a of AI_AGENTS) {
    if ('tokenOnly' in a && a.tokenOnly) continue
    if (low.includes(a.token.toLowerCase())) return { token: a.token, vendor: a.vendor, category: a.category }
  }
  for (const b of SEARCH_ENGINE_BOTS) {
    // Applebot-Extended n'envoie pas de requête : « applebot » seul = Applebot (Siri, Spotlight, Safari).
    if (low.includes(b.token.toLowerCase())) return { token: b.token, vendor: b.vendor, category: 'search-engine' }
  }
  return null
}

/** Plateformes d'IA conversationnelle qui envoient des visiteurs (referrer ou utm_source ajouté par la plateforme). */
export const AI_PLATFORMS = [
  { key: 'chatgpt', label: 'ChatGPT', re: /(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$|^chatgpt/ },
  { key: 'perplexity', label: 'Perplexity', re: /(^|\.)perplexity\.ai$|^perplexity/ },
  { key: 'gemini', label: 'Gemini', re: /(^|\.)(gemini\.google\.com|bard\.google\.com)$|^gemini/ },
  { key: 'copilot', label: 'Copilot', re: /(^|\.)(copilot\.microsoft\.com|copilot\.cloud\.microsoft)$|^copilot/ },
  { key: 'claude', label: 'Claude', re: /(^|\.)claude\.ai$|^claude/ },
  { key: 'mistral', label: 'Le Chat (Mistral)', re: /(^|\.)(chat\.mistral\.ai|mistral\.ai)$|^mistral/ },
  { key: 'meta', label: 'Meta AI', re: /(^|\.)meta\.ai$|^meta\.ai/ },
  { key: 'deepseek', label: 'DeepSeek', re: /(^|\.)(chat\.deepseek\.com|deepseek\.com)$|^deepseek/ },
  { key: 'grok', label: 'Grok', re: /(^|\.)grok\.com$|^grok/ },
] as const
export type AiPlatformKey = (typeof AI_PLATFORMS)[number]['key']

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase()
  } catch {
    return url.toLowerCase()
  }
}

/** Plateforme IA d'origine d'une visite ou d'un lead (referrer, sinon utm_source). */
export function detectAiPlatform(referrer?: string | null, utmSource?: string | null): AiPlatformKey | null {
  const host = referrer ? hostOf(referrer) : ''
  const utm = (utmSource ?? '').toLowerCase()
  for (const p of AI_PLATFORMS) {
    if (host && p.re.test(host)) return p.key
    if (utm && p.re.test(utm)) return p.key
  }
  return null
}

export const aiPlatformLabel = (k: string) => AI_PLATFORMS.find((p) => p.key === k)?.label ?? k
