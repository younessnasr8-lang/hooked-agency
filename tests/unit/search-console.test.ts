import { test } from 'node:test'
import assert from 'node:assert/strict'
import { aggregate, cannibalisation, recommendations } from '../../src/lib/searchconsole/analysis'
import { attribute, docKey, editHref, pathOf, type DocRef } from '../../src/lib/searchconsole/attribution'

test('Search Console : position moyenne pondérée par les impressions', () => {
  const a = aggregate([
    { clicks: 1, impressions: 90, position: 10 },
    { clicks: 1, impressions: 10, position: 1 },
  ])
  assert.equal(a.clicks, 2)
  assert.equal(a.impressions, 100)
  assert.equal(a.ctr, 0.02)
  assert.ok(Math.abs((a.position ?? 0) - 9.1) < 1e-9)
  assert.equal(aggregate([]).position, null)
})

test('Search Console : chemins décodés (arabe), sans slash final ni paramètres', () => {
  assert.equal(pathOf('https://hookeddigitalagency.com/ar/%D8%A7%D8%B9%D9%85%D8%A7%D9%84%D9%86%D8%A7/?x=1'), '/ar/اعمالنا')
  assert.equal(pathOf('https://hookeddigitalagency.com/'), '/')
  assert.equal(pathOf('https://hookeddigitalagency.com/fr/agence-seo/'), '/fr/agence-seo')
})

test('Search Console : attribution langue, service, ville et lien vers l’éditeur', () => {
  const docs = new Map<string, DocRef>([
    [docKey('fr', 'agence-seo-casablanca'), { collection: 'local-services', id: 7, kind: 'local', serviceId: 3, cityId: 1 }],
    [docKey('en', 'blog/seo-guide'), { collection: 'posts', id: 9, kind: 'post' }],
  ])
  const a = attribute('https://hookeddigitalagency.com/fr/agence-seo-casablanca', docs)
  assert.deepEqual([a.locale, a.kind, a.serviceId, a.cityId, a.docCollection, a.docId], ['fr', 'local', 3, 1, 'local-services', 7])
  assert.equal(attribute('https://hookeddigitalagency.com/en/blog/seo-guide', docs).kind, 'post')
  assert.equal(attribute('https://hookeddigitalagency.com/ar', docs).kind, 'home')
  assert.equal(attribute('https://hookeddigitalagency.com/xx/test', docs).locale, null)
  assert.equal(editHref('local-services', 7), '/admin/collections/local-services/7')
  assert.equal(editHref(undefined, undefined), null)
})

test('Search Console : cannibalisation = même requête, deux pages avec une part significative', () => {
  const rows = [
    { query: 'agence seo casablanca', path: '/fr/agence-seo', clicks: 0, impressions: 40, position: 12 },
    { query: 'agence seo casablanca', path: '/fr/agence-seo-casablanca', clicks: 1, impressions: 50, position: 9 },
    { query: 'agence seo casablanca', path: '/fr/blog/x', clicks: 0, impressions: 2, position: 40 },
    { query: 'agence web rabat', path: '/fr/agence-web-rabat', clicks: 2, impressions: 80, position: 5 },
    { query: 'agence web rabat', path: '/fr/agence-web', clicks: 0, impressions: 3, position: 30 },
  ]
  const c = cannibalisation(rows)
  assert.equal(c.length, 1)
  assert.equal(c[0].query, 'agence seo casablanca')
  assert.deepEqual(c[0].pages.map((p) => p.path), ['/fr/agence-seo-casablanca', '/fr/agence-seo'])
})

test('Search Console : recommandations seulement à partir de données suffisantes', () => {
  const pages = [
    { key: '/fr/a', clicks: 0, impressions: 200, ctr: 0, position: 4 },
    { key: '/fr/b', clicks: 0, impressions: 5, ctr: 0, position: 4 },
  ]
  const queries = [{ query: 'agence marketing maroc', path: '/fr/a', clicks: 0, impressions: 30, position: 14 }]
  const r = recommendations(pages, queries, [])
  assert.deepEqual(r.map((x) => x.kind).sort(), ['ctr', 'striking'])
  assert.ok(!r.some((x) => x.path === '/fr/b'))
  assert.deepEqual(recommendations([], [], []), [])
})

test('Search Console OAuth : seule la portée webmasters.readonly est acceptée', async () => {
  const { onlyReadonlyScope, GSC_SCOPE_RO } = await import('../../src/lib/searchconsole/oauth')
  assert.equal(onlyReadonlyScope(GSC_SCOPE_RO), true)
  assert.equal(onlyReadonlyScope('https://www.googleapis.com/auth/webmasters'), false)
  assert.equal(onlyReadonlyScope(`${GSC_SCOPE_RO} https://www.googleapis.com/auth/webmasters`), false)
  assert.equal(onlyReadonlyScope(undefined), false)
})

test('Search Console : propriété verrouillée sur sc-domain:hookeddigitalagency.com', async () => {
  const { gscSite } = await import('../../src/lib/indexation/config')
  const before = process.env.GSC_SITE_URL
  delete process.env.GSC_SITE_URL
  assert.equal(gscSite(), 'sc-domain:hookeddigitalagency.com')
  process.env.GSC_SITE_URL = 'sc-domain:hookeddigital.net'
  assert.equal(gscSite(), null)
  process.env.GSC_SITE_URL = 'https://hookeddigital.net/'
  assert.equal(gscSite(), null)
  if (before === undefined) delete process.env.GSC_SITE_URL
  else process.env.GSC_SITE_URL = before
})
