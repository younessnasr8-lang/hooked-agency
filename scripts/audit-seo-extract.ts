/**
 * Audit SEO/GEO — extraction en lecture seule des champs SEO déclarés (dernière version, brouillons compris)
 * pour chaque document et chaque langue. Sortie : reports/audit/seo-docs.json. N'écrit rien en base.
 * Usage : npx tsx scripts/audit-seo-extract.ts
 */
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const COLLECTIONS = ['pages', 'services', 'cities', 'sectors', 'local-services', 'posts'] as const
const LOCALES = ['fr', 'en', 'ar'] as const

const payload = await getPayload({ config })
const rows: Record<string, unknown>[] = []
for (const collection of COLLECTIONS) {
  for (const locale of LOCALES) {
    const res = await payload.find({
      collection,
      locale,
      fallbackLocale: false,
      draft: true,
      depth: 0,
      limit: 1000,
      pagination: false,
      overrideAccess: true,
    })
    for (const d of res.docs as unknown as Record<string, unknown>[]) {
      const seo = (d.seo || {}) as Record<string, unknown>
      rows.push({
        ref: `${collection}:${d.id}`,
        locale,
        status: d._status,
        primaryKeyword: seo.primaryKeyword || null,
        secondaryKeywords: (seo.secondaryKeywords as string[] | undefined) || [],
        intent: seo.intent || null,
        noindex: !!seo.noindex,
        reviewStatus: d.review || null,
        pageEnabled: d.pageEnabled ?? null,
        qualityChecked: d.qualityChecked ?? null,
        legalReviewed: d.legalReviewed ?? null,
        updatedAt: d.updatedAt,
      })
    }
  }
}
fs.mkdirSync('reports/audit', { recursive: true })
fs.writeFileSync('reports/audit/seo-docs.json', JSON.stringify(rows, null, 1))
console.log(`OK ${rows.length} lignes`)
process.exit(0)
