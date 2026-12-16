import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CRAWL_PART_CHARS, splitCrawl, type CrawlPage, type CrawlSnapshot } from '../../src/lib/coverageAudit'

test('crawl : découpé en parties de moins de 40 000 caractères, sans page perdue ni dupliquée, environnement conservé', () => {
  const pages: Record<string, CrawlPage> = {}
  for (let i = 0; i < 900; i++) pages[`/fr/une-page-de-service-assez-longue-${i}`] = [200, 1, 1, 3, 1, 12, 40, 18, 1, 1, 1, 2]
  const snap: CrawlSnapshot = { date: '2026-12-16T00:00:00Z', base: 'http://127.0.0.1:3010', site: 'https://staging.example', pages }
  const parts = splitCrawl(snap, 'c1').map((m) => JSON.parse(m) as CrawlSnapshot & { part: number; parts: number; crawlId: string })
  assert.ok(parts.length > 1)
  for (const p of parts) {
    assert.ok(JSON.stringify(p).length < 40000)
    assert.ok(JSON.stringify(p).length <= CRAWL_PART_CHARS)
    assert.equal(p.parts, parts.length)
    assert.equal(p.site, 'https://staging.example')
    assert.equal(p.crawlId, 'c1')
  }
  const merged = Object.assign({}, ...parts.map((p) => p.pages))
  assert.equal(Object.keys(merged).length, 900)
  assert.equal(parts.reduce((n, p) => n + Object.keys(p.pages).length, 0), 900)
})
