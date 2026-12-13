import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as A from '../../src/lib/indexation/analyze'

const ORIGIN = 'https://hookeddigitalagency.com'

test('sitemap : index et urlset (lastmod, hreflang, entités XML)', () => {
  assert.deepEqual(
    A.parseSitemapIndex('<sitemapindex><sitemap><loc>https://x.com/sitemaps/pages.xml</loc></sitemap><sitemap><loc>https://x.com/sitemaps/services.xml</loc></sitemap></sitemapindex>'),
    ['https://x.com/sitemaps/pages.xml', 'https://x.com/sitemaps/services.xml'],
  )
  const u = A.parseUrlset(
    `<urlset><url><loc>${ORIGIN}/fr/agence-seo</loc><lastmod>2026-12-13</lastmod><xhtml:link rel="alternate" hreflang="fr-MA" href="${ORIGIN}/fr/agence-seo"/><xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}/en/seo-agency"/></url><url><loc>${ORIGIN}/fr/a?b=1&amp;c=2</loc></url></urlset>`,
  )
  assert.equal(u.length, 2)
  assert.equal(u[0].lastmod, '2026-12-13')
  assert.equal(u[0].alternates.en, `${ORIGIN}/en/seo-agency`)
  assert.equal(u[1].url, `${ORIGIN}/fr/a?b=1&c=2`)
  assert.equal(u[1].lastmod, null)
})

test('URL : comparaison insensible à l’encodage arabe et au slash final', () => {
  const enc = `${ORIGIN}${encodeURI('/ar/وكالة-سيو')}`
  assert.ok(A.sameUrl(enc, `${ORIGIN}/ar/وكالة-سيو/`))
  assert.ok(!A.sameUrl(`${ORIGIN}/fr/a`, `${ORIGIN}/fr/b`))
  assert.equal(A.pathOf(enc), '/ar/وكالة-سيو')
  assert.equal(A.localeOf('/ar/x'), 'ar')
  assert.equal(A.localeOf('/admin'), null)
  assert.equal(A.sectionOf(`${ORIGIN}/sitemaps/local-services.xml`, '/fr/x'), 'local-services')
  assert.equal(A.sectionOf(`${ORIGIN}/sitemaps/pages.xml`, '/en'), 'home')
})

const PAGE = `<!doctype html><html lang="fr"><head><title>Agence SEO à Casablanca | Hooked Agency</title>
<meta name="description" content="Agence SEO et GEO à Casablanca : audit, contenus, netlinking et visibilité dans les moteurs IA, en français, anglais et arabe."/>
<link rel="canonical" href="${ORIGIN}/fr/agence-seo"/>
<link rel="alternate" hrefLang="fr-MA" href="${ORIGIN}/fr/agence-seo"/><link rel="alternate" hrefLang="en" href="${ORIGIN}/en/seo-agency"/>
<meta name="robots" content="index, follow"/></head><body><h1>Agence SEO</h1>
<script>var x = "<h1>pas un titre</h1>"</script>
<a href="/fr/agence-marketing-casablanca">a</a><a href="${ORIGIN}/en/seo-agency">b</a><a href="https://autre.com/fr/x">c</a><a href="#top">d</a>
<p>${'mot '.repeat(200)}</p></body></html>`

test('page : éléments SEO et liens internes', () => {
  const f = A.parsePage(PAGE, ORIGIN)
  assert.equal(f.title, 'Agence SEO à Casablanca | Hooked Agency')
  assert.equal(f.canonical, `${ORIGIN}/fr/agence-seo`)
  assert.equal(f.hreflang.en, `${ORIGIN}/en/seo-agency`)
  assert.equal(f.h1Count, 1, 'un H1 dans un script ne compte pas')
  assert.ok(f.words > 200)
  assert.deepEqual(f.internalLinks.sort(), [`${ORIGIN}/en/seo-agency`, `${ORIGIN}/fr/agence-marketing-casablanca`])
  assert.ok(f.robotsMeta.includes('index'))
})

test('robots.txt : groupe *, règle la plus longue, Allow prioritaire à égalité', () => {
  const r = A.parseRobots('User-agent: GPTBot\nAllow: /\n\nUser-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /preview\n')
  assert.ok(A.robotsAllows(r, '/fr/agence-seo'))
  assert.ok(!A.robotsAllows(r, '/admin/geo'))
  assert.ok(!A.robotsAllows(r, '/api/leads'))
  assert.ok(A.robotsAllows(r, '/apiculture'))
  assert.ok(!A.robotsAllows(A.parseRobots('User-agent: *\nDisallow: /\n'), '/fr'))
})

test('contrôles techniques : page saine, noindex, canonical, HTTP, orpheline', () => {
  const facts = A.parsePage(PAGE, ORIGIN)
  const base = { url: `${ORIGIN}/fr/agence-seo`, status: 200, xRobots: null, facts, sitemapAlternates: { 'fr-MA': `${ORIGIN}/fr/agence-seo`, en: `${ORIGIN}/en/seo-agency` }, robotsAllowed: true, expectIndexable: true, internalLinksIn: 12, section: 'services', inLlms: true }
  assert.deepEqual(A.techIssues(base), [])
  assert.ok(A.techIssues({ ...base, xRobots: 'noindex' }).some((i) => i.code === 'noindex' && i.severity === 'blocking'))
  assert.equal(A.techIssues({ ...base, xRobots: 'noindex', expectIndexable: false }).length, 0, 'staging : noindex attendu')
  assert.ok(A.techIssues({ ...base, url: `${ORIGIN}/fr/autre` }).some((i) => i.code === 'canonical-other'))
  assert.deepEqual(A.techIssues({ ...base, status: 404 }).map((i) => i.code), ['http'])
  assert.ok(A.techIssues({ ...base, internalLinksIn: 0 }).some((i) => i.code === 'orphan'))
  assert.ok(A.techIssues({ ...base, internalLinksIn: 1 }).some((i) => i.code === 'weak-links'))
  assert.ok(A.techIssues({ ...base, sitemapAlternates: { ...base.sitemapAlternates, 'ar-MA': `${ORIGIN}/ar/x` } }).some((i) => i.code === 'hreflang'))
  assert.ok(A.techIssues({ ...base, inLlms: false }).some((i) => i.code === 'llms'))
})

test('empreinte : stable pour une page identique, change si le title change', () => {
  const f = A.parsePage(PAGE, ORIGIN)
  const h = A.contentHash(f, '2026-12-13', 200)
  assert.equal(A.contentHash(A.parsePage(PAGE, ORIGIN), '2026-12-13', 200), h)
  assert.notEqual(A.contentHash({ ...f, title: 'Autre' }, '2026-12-13', 200), h)
  assert.notEqual(A.contentHash(f, '2026-12-14', 200), h)
})

test('classement Google : « indexed » seulement si Google le confirme', () => {
  assert.equal(A.classify({ verdict: 'PASS', coverageState: 'Submitted and indexed' }), 'indexed')
  assert.equal(A.classify({ verdict: 'PASS', coverageState: 'Indexed, not submitted in sitemap' }), 'indexed')
  assert.equal(A.classify({ verdict: 'NEUTRAL', coverageState: 'Discovered - currently not indexed' }), 'discovered')
  assert.equal(A.classify({ verdict: 'NEUTRAL', coverageState: 'Crawled - currently not indexed' }), 'crawled')
  assert.equal(A.classify({ verdict: 'NEUTRAL', coverageState: 'URL is unknown to Google' }), 'not-indexed')
  assert.equal(A.classify({ verdict: 'FAIL', coverageState: 'Server error (5xx)' }), 'error')
  assert.equal(A.classify({ verdict: 'FAIL', coverageState: 'Blocked by robots.txt' }), 'error')
  assert.equal(A.classify({}), 'not-indexed')
})

test('diagnostic et priorité des demandes manuelles', () => {
  const blocking: A.TechIssue[] = [{ code: 'noindex', label: 'Balise ou en-tête noindex', severity: 'blocking' }]
  assert.match(A.diagnose('crawled', { coverageState: 'Crawled - currently not indexed' }, [], 'u'), /Enrichir/)
  assert.match(A.diagnose('not-indexed', { coverageState: 'URL is unknown to Google' }, [], 'u'), /Inconnue/)
  assert.match(A.diagnose('discovered', {}, blocking, 'u'), /Anomalie technique/)
  assert.equal(A.manualPriority('services', 'fr', 'discovered', blocking), 0, 'anomalie bloquante : pas de demande')
  assert.equal(A.manualPriority('services', 'fr', 'indexed', []), 0)
  assert.equal(A.manualPriority('services', 'fr', 'pending', []), 0)
  const svcFr = A.manualPriority('services', 'fr', 'not-indexed', [], 'URL is unknown to Google')
  assert.ok(svcFr > A.manualPriority('services', 'en', 'not-indexed', [], 'URL is unknown to Google'))
  assert.ok(svcFr > A.manualPriority('tools', 'fr', 'not-indexed', [], 'URL is unknown to Google'))
  assert.ok(A.manualPriority('services', 'fr', 'discovered', []) > A.manualPriority('services', 'fr', 'crawled', []))
  const now = new Date('2026-12-13T00:00:00Z')
  assert.equal(A.nextInspection('indexed', now).toISOString().slice(0, 10), '2026-12-27')
  assert.equal(A.nextInspection('crawled', now).toISOString().slice(0, 10), '2026-12-16')
})
