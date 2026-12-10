import { expect, test } from '@playwright/test'

test('formulaire de devis : création d’un lead', async ({ page }) => {
  await page.goto('/fr/agence-marketing-casablanca?utm_source=test&utm_campaign=e2e')
  const form = page.locator('#devis form')
  await form.locator('input[name=name]').fill('Test E2E')
  await form.locator('input[name=email]').fill('e2e@example.com')
  await form.locator('input[name=phone]').fill('+212 600 000 000')
  await form.locator('textarea[name=message]').fill('Besoin d’un accompagnement SEO à Casablanca.')
  await form.locator('input[name=consent]').check()
  await page.waitForTimeout(3500) // anti-robot : délai minimum
  await form.locator('button[type=submit]').click()
  await expect(page.getByRole('status').filter({ hasText: 'Merci' })).toBeVisible({
    timeout: 15000,
  })
})

test('SEO : canonical, hreflang réciproque, un seul H1, JSON-LD', async ({ page }) => {
  await page.goto('/fr/agence-marketing-casablanca')
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
    'href',
    /\/fr\/agence-marketing-casablanca$/,
  )
  for (const hl of ['fr-MA', 'en', 'ar-MA', 'x-default']) {
    await expect(page.locator(`link[rel=alternate][hreflang="${hl}"]`)).toHaveCount(1)
  }
  const types = await page.locator('script[type="application/ld+json"]').allTextContents()
  expect(types.join(' ')).toContain('BreadcrumbList')
  expect(types.join(' ')).toContain('FAQPage')
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/) // staging
})
