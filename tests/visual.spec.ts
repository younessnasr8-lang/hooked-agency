import { test } from '@playwright/test'

/**
 * Captures des templates aux 3 résolutions du brief (1440 / 768 / 390),
 * à comparer aux maquettes (dossier design/maquettes).
 */
const PAGES = [
  { name: 'home-fr', path: '/fr' },
  { name: 'home-ar', path: '/ar' },
  { name: 'city-casablanca-fr', path: '/fr/agence-marketing-casablanca' },
  { name: 'city-marrakech-fr', path: '/fr/agence-marketing-marrakech' },
  { name: 'service-seo-fr', path: '/fr/agence-seo' },
  { name: 'quote-fr', path: '/fr/devis' },
]
const VIEWPORTS = [
  { label: '1440', width: 1440, height: 900 },
  { label: '768', width: 768, height: 1024 },
  { label: '390', width: 390, height: 844 },
]

for (const p of PAGES) {
  for (const v of VIEWPORTS) {
    test(`${p.name} @${v.label}`, async ({ page }) => {
      await page.setViewportSize({ width: v.width, height: v.height })
      await page.goto(p.path, { waitUntil: 'networkidle' })
      await page.screenshot({ path: `screenshots/${p.name}-${v.label}.png`, fullPage: true })
    })
  }
}
