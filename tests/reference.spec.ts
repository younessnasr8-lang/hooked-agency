import { expect, test } from '@playwright/test'

/** Les 10 pages de référence du master prompt (§20), aux 3 formats, + versions EN/AR de SEO Casablanca. */
const PAGES: [string, string][] = [
  ['01-marketing-maroc', '/fr'],
  ['02-marketing-casablanca', '/fr/agence-marketing-casablanca'],
  ['03-marketing-marrakech', '/fr/agence-marketing-marrakech'],
  ['04-seo-maroc', '/fr/agence-seo'],
  ['05-seo-casablanca', '/fr/agence-seo-casablanca'],
  ['06-geo-maroc', '/fr/agence-geo'],
  ['07-google-ads-casablanca', '/fr/agence-google-ads-casablanca'],
  ['08-site-web-casablanca', '/fr/creation-site-web-casablanca'],
  ['09-ecommerce-maroc', '/fr/agence-e-commerce'],
  ['10-ia-maroc', '/fr/agence-intelligence-artificielle'],
  ['05-seo-casablanca-en', '/en/seo-agency-casablanca'],
  ['05-seo-casablanca-ar', '/ar/' + encodeURIComponent('وكالة-سيو-الدار-البيضاء')],
]
const VIEWPORTS = [
  { label: '1440', width: 1440, height: 900 },
  { label: '768', width: 768, height: 1024 },
  { label: '390', width: 390, height: 844 },
]

for (const [name, path] of PAGES) {
  for (const v of VIEWPORTS) {
    if (name.endsWith('-en') || name.endsWith('-ar')) if (v.label !== '1440') continue
    test(`${name} @${v.label}`, async ({ page }) => {
      await page.setViewportSize({ width: v.width, height: v.height })
      const res = await page.goto(path, { waitUntil: 'networkidle' })
      expect(res?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect(overflow, 'pas de débordement horizontal').toBeLessThanOrEqual(1)
      await page.screenshot({ path: `screenshots/ref/${name}-${v.label}.png`, fullPage: true })
    })
  }
}
