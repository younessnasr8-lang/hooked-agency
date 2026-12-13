import { BlockList, isIP } from 'node:net'

/**
 * Vérification des robots par adresse IP, à partir des listes publiées par les éditeurs eux-mêmes.
 * - verified     : l'IP appartient à la liste officielle du robot déclaré ;
 * - spoofed      : une liste officielle existe et l'IP n'y figure pas (user-agent très probablement usurpé) ;
 * - unverifiable : l'éditeur ne publie pas de liste exploitable (ou liste momentanément indisponible).
 * Les listes sont mises en cache 24 h en mémoire ; aucune IP de visiteur n'est stockée.
 */
const LISTS: Record<string, string[]> = {
  GPTBot: ['https://openai.com/gptbot.json'],
  'OAI-SearchBot': ['https://openai.com/searchbot.json'],
  'ChatGPT-User': ['https://openai.com/chatgpt-user.json'],
  PerplexityBot: ['https://www.perplexity.com/perplexitybot.json'],
  'Perplexity-User': ['https://www.perplexity.com/perplexity-user.json'],
  DuckAssistBot: ['https://duckduckgo.com/duckassistbot.json'],
  Googlebot: ['https://developers.google.com/static/search/apis/ipranges/googlebot.json'],
  bingbot: ['https://www.bing.com/toolbox/bingbot.json'],
  Applebot: ['https://search.developer.apple.com/applebot.json'],
}
export type Verification = 'verified' | 'spoofed' | 'unverifiable'

const cache = new Map<string, { at: number; list: BlockList | null }>()
const TTL = 24 * 3600 * 1000

async function load(url: string): Promise<BlockList | null> {
  const hit = cache.get(url)
  if (hit && Date.now() - hit.at < (hit.list ? TTL : 3600 * 1000)) return hit.list
  let list: BlockList | null = null
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(8000), headers: { accept: 'application/json' } })
    if (r.ok) {
      const j = (await r.json()) as { prefixes?: { ipv4Prefix?: string; ipv6Prefix?: string }[] }
      const bl = new BlockList()
      let n = 0
      for (const p of j.prefixes ?? []) {
        const cidr = p.ipv4Prefix ?? p.ipv6Prefix
        if (!cidr) continue
        const [net, bits] = cidr.split('/')
        const type = isIP(net) === 6 ? 'ipv6' : 'ipv4'
        try {
          bl.addSubnet(net, Number(bits), type)
          n++
        } catch {
          /* préfixe invalide ignoré */
        }
      }
      list = n ? bl : null
    }
  } catch {
    list = null
  }
  cache.set(url, { at: Date.now(), list })
  return list
}

export async function verifyBot(token: string, ip: string | null | undefined): Promise<Verification> {
  const urls = LISTS[token]
  if (!urls || !ip || !isIP(ip)) return 'unverifiable'
  const type = isIP(ip) === 6 ? 'ipv6' : 'ipv4'
  let anyList = false
  for (const u of urls) {
    const bl = await load(u)
    if (!bl) continue
    anyList = true
    if (bl.check(ip, type)) return 'verified'
  }
  return anyList ? 'spoofed' : 'unverifiable'
}
export const VERIFIABLE_TOKENS = Object.keys(LISTS)
