/** Charge les premières données Competitor Intelligence (idempotent : nom + requête + moteur). */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { COMPETITORS, OBSERVATIONS } from './content-competitors'

async function main() {
  const payload = await getPayload({ config })
  const [cities, svcs] = await Promise.all([
    payload.find({
      collection: 'cities',
      locale: 'fr',
      limit: 50,
      depth: 0,
      overrideAccess: true,
      pagination: false,
      select: { slug: true },
    }),
    payload.find({
      collection: 'services',
      locale: 'fr',
      limit: 200,
      depth: 0,
      draft: true,
      overrideAccess: true,
      pagination: false,
      select: { slug: true },
    }),
  ])
  const cid = (s?: string) =>
    cities.docs.find((d) => (d as { slug?: string }).slug === s)?.id as number | undefined
  const sid = (s?: string) =>
    svcs.docs.find((d) => (d as { slug?: string }).slug === s)?.id as number | undefined
  const ids = new Map<string, number>()
  for (const c of COMPETITORS) {
    const ex = await payload.find({
      collection: 'competitors',
      where: { name: { equals: c.name } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    const data = {
      name: c.name,
      domain: c.domain,
      kind: c.kind,
      cities: (c.cities ?? []).map(cid).filter(Boolean),
      services: (c.services ?? []).map(sid).filter(Boolean),
      domainRating: c.domainRating,
      domainRatingAt: c.domainRating != null ? '2026-12-10T00:00:00.000Z' : undefined,
      strengths: c.strengths,
      contentGaps: c.contentGaps,
      differentiation: c.differentiation,
      actions: c.actions,
    }
    const doc = ex.docs[0]
      ? await payload.update({
          collection: 'competitors',
          id: ex.docs[0].id,
          data: data as never,
          overrideAccess: true,
        })
      : await payload.create({
          collection: 'competitors',
          data: data as never,
          overrideAccess: true,
        })
    ids.set(c.name, doc.id as number)
  }
  let n = 0
  for (const o of OBSERVATIONS) {
    const competitor = ids.get(o.competitor)
    const ex = await payload.find({
      collection: 'competitor-observations',
      where: {
        and: [
          { query: { equals: o.query } },
          { competitor: { equals: competitor } },
          { engine: { equals: o.engine } },
        ],
      },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    if (ex.docs[0]) continue
    await payload.create({
      collection: 'competitor-observations',
      overrideAccess: true,
      data: {
        ...o,
        competitor,
        city: cid(o.city),
        service: sid(o.service),
        observedAt: '2026-12-10T00:00:00.000Z',
      } as never,
    })
    n++
  }
  console.log(`concurrents ${ids.size}, observations créées ${n}`)
  process.exit(0)
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})
