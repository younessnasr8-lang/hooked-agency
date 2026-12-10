import { test, expect } from '@playwright/test'
const pages = [
  '/fr/agence-de-communication-rabat',
  '/en/seo-agency-tangier',
  '/ar/تصميم-المواقع-مراكش',
]
test('aperçu des brouillons locaux', async ({ page, browser }) => {
  test.setTimeout(300_000)
  await page.goto('/admin/login')
  await page.fill('input[name=email]', 'qa@hooked.local')
  await page.fill('input[name=password]', 'QaTest-2026!x')
  await page.click('button[type=submit]')
  await page.waitForURL(/\/admin(?!\/login)/)
  for (const u of pages) {
    await page.goto(`/preview?url=${encodeURIComponent(u)}`)
    await expect(page.getByRole('status').filter({ hasText: 'non indexé' })).toBeVisible({
      timeout: 90_000,
    })
    await expect(page.locator('h1')).toHaveCount(1)
    const robots = await page.locator('meta[name=robots]').getAttribute('content')
    expect(robots).toContain('noindex')
    const faq = await page.locator('details, [data-faq-item]').count()
    console.log(
      u,
      'h1:',
      await page.locator('h1').innerText(),
      'robots:',
      robots,
      'faq items:',
      faq,
    )
    const slug = u.split('/').pop()
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.screenshot({
      path: `screenshots/preview-${u.split('/')[1]}-desktop.png`,
      fullPage: true,
    })
    await page.setViewportSize({ width: 390, height: 844 })
    await page.screenshot({
      path: `screenshots/preview-${u.split('/')[1]}-mobile.png`,
      fullPage: true,
    })
  }
  // Les 7 pages locales sont publiées en staging (validation direction du 10/12) : visibles sans connexion.
  // Un brouillon (page Tarifs du Page Builder) reste invisible sans connexion et l'aperçu est refusé.
  const anon = await browser.newContext()
  const p2 = await anon.newPage()
  expect((await p2.goto('/fr/agence-de-communication-rabat'))?.status()).toBe(200)
  expect((await p2.goto('/fr/grille-tarifaire'))?.status()).toBe(404)
  const r2 = await p2.goto('/preview?url=/fr/grille-tarifaire')
  expect(r2?.status()).toBe(401)
  // Connecté : le brouillon Tarifs s'affiche en aperçu (Page Builder), avec « Sur devis »
  await page.goto(`/preview?url=${encodeURIComponent('/fr/grille-tarifaire')}`)
  await expect(page.getByRole('status').filter({ hasText: 'non indexé' })).toBeVisible({
    timeout: 90_000,
  })
  await expect(page.locator('h1')).toHaveCount(1)
})
