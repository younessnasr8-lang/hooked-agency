/** Liste les documents publiés dont la dernière version est un brouillon différent (lecture seule). */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const payload = await getPayload({ config })
const norm = (x: unknown): unknown => {
  if (Array.isArray(x)) return x.map(norm)
  if (x && typeof x === 'object') {
    const o: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(x)) if (!['id', 'updatedAt', 'createdAt', '_status', 'updatedBy'].includes(k)) o[k] = norm(v)
    return o
  }
  return x
}
const diffKeys = (a: any, b: any, p = ''): string[] => {
  if (JSON.stringify(norm(a)) === JSON.stringify(norm(b))) return []
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap((k) => diffKeys(a[k], b[k], p ? `${p}.${k}` : k))
  return [p || '(racine)']
}
for (const collection of ['services', 'cities', 'local-services', 'sectors'] as const) {
  const docs = await payload.find({ collection, limit: 200, depth: 0, overrideAccess: true, where: { _status: { equals: 'published' } } })
  for (const d of docs.docs) {
    const out: string[] = []
    for (const locale of ['fr', 'en', 'ar'] as const) {
      const pub = await payload.findByID({ collection, id: d.id, locale, depth: 0, overrideAccess: true, fallbackLocale: false as never })
      const dr = await payload.findByID({ collection, id: d.id, locale, depth: 0, draft: true, overrideAccess: true, fallbackLocale: false as never })
      const k = diffKeys(pub, dr)
      if (k.length) out.push(`${locale}: ${k.slice(0, 8).join(', ')}${k.length > 8 ? '…' : ''}`)
    }
    if (out.length) console.log(`${collection}/${d.id} (${(d as any).slug ?? ''}) → ${out.join(' | ')}`)
  }
}
process.exit(0)
