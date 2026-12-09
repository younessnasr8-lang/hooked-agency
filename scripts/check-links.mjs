/**
 * Vérifie l’absence de liens internes cassés et de pages orphelines.
 * Parcourt le site à partir des 3 homepages + du sitemap, contrôle chaque lien interne <a href>
 * et chaque lien hreflang. Usage : BASE_URL=http://localhost:3000 node scripts/check-links.mjs
 */
const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '')
const start = ['/fr', '/en', '/ar']
const seen = new Map() // path -> status
const inbound = new Map() // path -> Set(from)
const queue = [...start]
const SKIP = /^\/(admin|api|_next)|\.(png|svg|jpg|webp|ico|xml|txt)$/

async function sitemapPaths() {
  const idx = await (await fetch(`${BASE}/sitemap.xml`)).text()
  const maps = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  const out = []
  for (const m of maps) {
    const xml = await (await fetch(m.replace(/^https?:\/\/[^/]+/, BASE))).text()
    for (const u of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) out.push(decodeURI(new URL(u[1]).pathname))
  }
  return out
}

const norm = (p) => decodeURI(p.split('#')[0].split('?')[0]).replace(/\/$/, '') || '/'

while (queue.length) {
  const path = queue.shift()
  if (seen.has(path)) continue
  const res = await fetch(BASE + encodeURI(path), { redirect: 'manual' })
  seen.set(path, res.status)
  if (res.status !== 200) continue
  const html = await res.text()
  const hrefs = [
    ...[...html.matchAll(/<a[^>]+href="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/<link[^>]+rel="alternate"[^>]+href="([^"]+)"/g)].map((m) => m[1]),
  ]
  for (let h of hrefs) {
    if (h.startsWith('http')) {
      if (!h.startsWith(BASE) && !/hookeddigitalagency\.com/.test(h)) continue
      h = new URL(h).pathname
    }
    if (!h.startsWith('/') || SKIP.test(h)) continue
    const p = norm(h.replace(/&amp;/g, '&'))
    if (!inbound.has(p)) inbound.set(p, new Set())
    inbound.get(p).add(path)
    if (!seen.has(p)) queue.push(p)
  }
}

const broken = [...seen].filter(([, s]) => s !== 200)
const inSitemap = await sitemapPaths()
const orphans = inSitemap.filter((p) => !inbound.has(norm(p)) && !start.includes(norm(p)))
console.log(`Pages explorées : ${seen.size}`)
console.log(`Liens cassés : ${broken.length}`)
for (const [p, s] of broken) console.log(`  ${s}  ${p}  ← ${[...(inbound.get(p) || [])].slice(0, 3).join(', ')}`)
console.log(`URL du sitemap sans lien entrant (orphelines) : ${orphans.length}`)
for (const p of orphans) console.log(`  ${p}`)
process.exit(broken.length || orphans.length ? 1 : 0)
