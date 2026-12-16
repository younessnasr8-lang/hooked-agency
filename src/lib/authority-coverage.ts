import type { Endpoint, Payload, PayloadRequest } from 'payload'
import { hasRole, type Role } from '../access/roles'
import { isApproved } from '../fields/publication'

/**
 * Matrice de couverture de l'autorité : pour chaque service, secteur et ville, combien de preuves PUBLIABLES
 * (projets et vidéos approuvés, études de cas publiées et vérifiées, références clients vérifiées et autorisées) et
 * combien en attente de droits. Comptes uniquement : aucune donnée inventée, aucun nom de client renvoyé.
 */
export type ProofDoc = { kind: 'project' | 'video' | 'caseStudy' | 'client'; public: boolean; services: number[]; sectors: number[]; cities: number[] }
export type Entity = { id: number; slug: string; title: string }
export type Cell = { public: Record<ProofDoc['kind'], number>; pending: number; total: number }
export type Row = Entity & Cell & { gap: boolean }

const empty = (): Cell => ({ public: { project: 0, video: 0, caseStudy: 0, client: 0 }, pending: 0, total: 0 })

export function buildMatrix(entities: { services: Entity[]; sectors: Entity[]; cities: Entity[] }, docs: ProofDoc[]) {
  const axis = (list: Entity[], key: 'services' | 'sectors' | 'cities'): Row[] =>
    list.map((e) => {
      const c = empty()
      for (const d of docs) {
        if (!d[key].includes(e.id)) continue
        if (d.public) {
          c.public[d.kind]++
          c.total++
        } else c.pending++
      }
      return { ...e, ...c, gap: c.total === 0 }
    })
  const services = axis(entities.services, 'services')
  const sectors = axis(entities.sectors, 'sectors')
  const cities = axis(entities.cities, 'cities')
  const covered = (r: Row[]) => r.filter((x) => !x.gap).length
  return {
    summary: {
      services: { covered: covered(services), total: services.length },
      sectors: { covered: covered(sectors), total: sectors.length },
      cities: { covered: covered(cities), total: cities.length },
      publicProofs: docs.filter((d) => d.public).length,
      pendingProofs: docs.filter((d) => !d.public).length,
    },
    services,
    sectors,
    cities,
  }
}

const ids = (v: unknown): number[] => (Array.isArray(v) ? v : v ? [v] : []).map((x) => (typeof x === 'object' && x ? (x as { id: number }).id : Number(x))).filter(Boolean)

async function all(payload: Payload, collection: string, where?: object) {
  const r = await payload.find({ collection: collection as never, where: where as never, limit: 2000, depth: 0, overrideAccess: true, pagination: false })
  return r.docs as Record<string, any>[]
}

export async function authorityCoverage(payload: Payload) {
  const ent = async (c: string, where?: object) => (await all(payload, c, where)).map((d) => ({ id: d.id, slug: String(d.slug ?? ''), title: String(d.title ?? d.name ?? '') }))
  const [services, sectors, cities] = await Promise.all([ent('services', { _status: { equals: 'published' } }), ent('sectors', { pageEnabled: { equals: true } }), ent('cities')])
  const docs: ProofDoc[] = []
  for (const p of await all(payload, 'portfolio-projects')) docs.push({ kind: 'project', public: isApproved(p) && !p.placement?.exclude, services: ids(p.services), sectors: ids(p.sectors), cities: ids(p.cities) })
  for (const v of await all(payload, 'videos')) docs.push({ kind: 'video', public: isApproved(v), services: ids(v.services), sectors: ids(v.sectors), cities: ids(v.cities) })
  for (const c of await all(payload, 'case-studies')) docs.push({ kind: 'caseStudy', public: c._status === 'published' && Boolean(c.verified), services: ids(c.services), sectors: ids(c.sector), cities: ids(c.cities) })
  for (const c of await all(payload, 'clients')) docs.push({ kind: 'client', public: Boolean(c.verified) && c.permission === 'granted', services: ids(c.services), sectors: ids(c.sector), cities: [] })
  const testimonials = await payload.count({ collection: 'testimonials', where: { verified: { equals: true } }, overrideAccess: true })
  return { ...buildMatrix({ services, sectors, cities }, docs), verifiedTestimonials: testimonials.totalDocs, generatedAt: new Date().toISOString() }
}

export const authorityCoverageEndpoint: Endpoint = {
  path: '/authority/coverage',
  method: 'get',
  handler: async (req: PayloadRequest) => {
    if (!hasRole(req.user as { roles?: Role[] } | null, 'admin', 'seo', 'editor')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
    return Response.json(await authorityCoverage(req.payload), { headers: { 'cache-control': 'no-store' } })
  },
}
