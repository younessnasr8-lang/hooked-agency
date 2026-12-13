import type { Endpoint } from 'payload'
import { hasRole, type Role } from '@/access/roles'
import { coverageCsv, coverageMatrix } from './coverage'

/** GET /api/coverage-csv : export de la matrice de couverture (équipe connectée uniquement). */
export const coverageEndpoint: Endpoint = {
  path: '/coverage-csv',
  method: 'get',
  handler: async (req) => {
    if (!hasRole(req.user as { roles?: Role[] }, 'admin', 'seo', 'editor')) return Response.json({ error: 'Accès refusé' }, { status: 403 })
    const csv = coverageCsv(await coverageMatrix(req.payload))
    return new Response(csv, { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="couverture-${new Date().toISOString().slice(0, 10)}.csv"` } })
  },
}
