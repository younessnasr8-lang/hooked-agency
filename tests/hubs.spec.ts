import { expect, test } from '@playwright/test'

/** Hooked Academy et Hooked Observatory : rendu, noindex tant que non validés, données réelles uniquement. */
test('academy : 5 parcours, liens vers les outils, noindex tant que peu de guides publiés', async ({
  request,
}) => {
  for (const u of ['/fr/academie', '/en/academy', `/ar/${encodeURI('الاكاديمية')}`]) {
    const res = await request.get(u)
    expect(res.status(), u).toBe(200)
    const html = await res.text()
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
    expect(html.match(/id="track-/g)?.length).toBe(5)
    expect(html).toContain('noindex')
  }
  const fr = await (await request.get('/fr/academie')).text()
  expect(fr).toContain('href="/fr/outils/calculateur-budget-google-ads"')
  // aucun brouillon de guide listé
  expect(fr).not.toContain('/fr/blog/comment-choisir-agence-marketing-digital-maroc')
})

test('observatory : agrégats Keyword Planner, méthodologie, hors sitemap avant validation', async ({
  request,
}) => {
  const res = await request.get('/fr/observatoire')
  expect(res.status()).toBe(200) // staging : CONTENT_PREVIEW=true
  const html = await res.text()
  expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
  expect(html).toContain('Méthodologie')
  expect(html).toContain('Keyword Planner')
  expect(html).toContain('"Dataset"')
  expect(html).toContain('noindex')
  // fourchettes uniquement, pas de volume exact inventé
  expect(html).toMatch(/1 000 – 10 000|100 – 1 000/)
  const sm = await (await request.get('/sitemaps/pages.xml')).text()
  expect(sm).not.toContain('/fr/observatoire')
  expect(sm).toContain('/fr/outils')
})

test('écosystème : une page outil relie Observatory (staging) et parcours Academy', async ({
  request,
}) => {
  const html = await (await request.get('/fr/outils/calculateur-budget-google-ads')).text()
  expect(html).toContain('id="eco-block"')
  expect(html).toContain('href="/fr/academie#publicite"')
  expect(html).toContain('href="/fr/observatoire"')
})
