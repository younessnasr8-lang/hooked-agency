import { expect, test } from '@playwright/test'
import { locales } from '../src/i18n/config'
import { TOOLS, TOOLS_SECTION, toolPath } from '../src/lib/tools/registry'

/** Outils gratuits : 16 outils × 3 langues, hub, sitemap, calculs côté navigateur. */
test('outils : toutes les pages répondent avec un seul H1, hreflang et JSON-LD', async ({
  request,
}) => {
  test.setTimeout(300_000)
  for (const l of locales) {
    const hub = await request.get(`/${l}/${encodeURI(TOOLS_SECTION[l])}`)
    expect(hub.status()).toBe(200)
    for (const t of TOOLS) {
      const res = await request.get(encodeURI(toolPath(l, t)))
      expect(res.status(), toolPath(l, t)).toBe(200)
      const html = await res.text()
      expect(html.match(/<h1[\s>]/g)?.length, toolPath(l, t)).toBe(1)
      expect(html).toContain('"WebApplication"')
      expect(html).toContain('"FAQPage"')
      expect(html).toContain('hrefLang="ar-MA"')
      // le hub fait un vrai lien HTML vers l'outil
      expect(await hub.text()).toContain(`href="${toolPath(l, t)}"`)
    }
  }
  expect((await request.get('/fr/outils/outil-inexistant')).status()).toBe(404)
  const sm = await (await request.get('/sitemaps/tools.xml')).text()
  expect(sm.match(/<url>/g)?.length).toBe(TOOLS.length * locales.length)
})

test('outils : le calculateur de budget Google Ads calcule à partir des saisies', async ({
  page,
}) => {
  await page.goto('/fr/outils/calculateur-budget-google-ads')
  const tool = page.locator('[data-tool="ads-budget"]')
  await tool.getByLabel('Coût par clic (MAD)').fill('5')
  await tool.getByLabel('Taux de conversion du site (%)').fill('2')
  await tool.getByLabel('Demandes visées par mois').fill('20')
  // 20 / 2 % = 1000 clics × 5 MAD = 5000 MAD
  await expect(tool.locator('dd').nth(0)).toHaveText(/1[\s  ]?000/)
  await expect(tool.locator('dd').nth(1)).toHaveText(/5[\s  ]?000 MAD/)
})

test('outils : générateur UTM et score GEO', async ({ page }) => {
  await page.goto(
    '/en/tools/utm-builder'.replace('utm-builder', TOOLS.find((t) => t.key === 'utm')!.loc.en.slug),
  )
  const utm = page.locator('[data-tool="utm"]')
  await utm.getByLabel('Destination URL').fill('https://example.ma/offre')
  await utm.getByLabel('Source (e.g. facebook)').fill('Facebook')
  await utm.getByLabel('Medium (e.g. paid_social)').fill('paid social')
  await utm.getByLabel('Campaign').fill('Ramadan 2027')
  await expect(utm.locator('pre')).toHaveText(
    'https://example.ma/offre?utm_source=facebook&utm_medium=paid_social&utm_campaign=ramadan_2027',
  )
  await page.goto(
    encodeURI(
      toolPath(
        'fr',
        TOOLS.find((t) => t.key === 'geo-checklist')!,
      ),
    ),
  )
  const geo = page.locator('[data-tool="geo-checklist"]')
  await expect(geo.locator('dd')).toHaveText('0 / 100')
  await geo.getByRole('checkbox').first().check()
  await expect(geo.locator('dd')).toHaveText('10 / 100')
})
