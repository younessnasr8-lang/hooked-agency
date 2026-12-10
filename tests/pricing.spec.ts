import { expect, test } from '@playwright/test'

/** Pages tarifs : « Sur devis » uniquement (aucun montant), un H1, FAQ, hreflang ; services en brouillon invisibles. */
test('tarifs : hub, pages service, aucun prix publié', async ({ request }) => {
  test.setTimeout(180_000)
  for (const u of ['/fr/tarifs', '/en/pricing', `/ar/${encodeURI('الاسعار')}`])
    expect((await request.get(u)).status(), u).toBe(200)
  const hub = await (await request.get('/fr/tarifs')).text()
  const links = [...new Set([...hub.matchAll(/href="(\/fr\/tarifs\/[^"]+)"/g)].map((m) => m[1]))]
  expect(links.length).toBeGreaterThanOrEqual(14)
  for (const l of links) {
    const html = await (await request.get(encodeURI(l))).text()
    expect(html.match(/<h1[\s>]/g)?.length, l).toBe(1)
    expect(html, l).toContain('data-pricing="on-quote"')
    expect(html, l).toContain('Sur devis')
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'))
    expect(main, l).not.toMatch(/\d[\d\s.]*\s?(MAD|DH|dirhams)\b/i)
    expect(html, l).toContain('"FAQPage"')
    expect(html, l).toContain('hrefLang="ar-MA"')
  }
  // service en brouillon et offre parapluie sans page tarifs
  expect((await request.get('/fr/tarifs/agence-tiktok-ads')).status()).toBe(404)
  expect((await request.get('/fr/tarifs/publicite-digitale')).status()).toBe(404)
  const sm = await (await request.get('/sitemaps/pricing.xml')).text()
  expect(sm.match(/<url>/g)?.length).toBe(links.length * 3)
})

test('comparatifs : brouillons non publiés (404 public)', async ({ request }) => {
  for (const u of ['/fr/seo-vs-geo', '/fr/shopify-ou-woocommerce', '/en/google-ads-vs-meta-ads'])
    expect((await request.get(u)).status(), u).toBe(404)
})
