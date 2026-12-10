import { expect, test } from '@playwright/test'
test('admin : dashboard d’avancement, Keyword Intelligence, import, export, brief', async ({ page }) => {
  test.setTimeout(240_000)
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/admin/login')
  await page.fill('input[name=email]', 'qa@hooked.local')
  await page.fill('input[name=password]', 'QaTest-2026!x')
  await page.click('button[type=submit]')
  await expect(page.getByText('Avancement avant mise en ligne')).toBeVisible({ timeout: 90_000 })
  await page.screenshot({ path: 'screenshots/admin-dashboard.png', fullPage: true })
  await page.goto('/admin/collections/keywords')
  await expect(page.getByText('Keyword Intelligence')).toBeVisible({ timeout: 90_000 })
  await expect(page.getByText(/^\d{3,}\s*mots-clés$/)).toBeVisible({ timeout: 30_000 })
  await page.screenshot({ path: 'screenshots/admin-keywords.png', fullPage: false })
  // import d’un CSV type Ahrefs
  const csv = 'Keyword,Volume,KD,CPC\nagence SEO Casablanca,320,24,2.10\nagence seo maroc,590,31,1.80\n'
  await page.setInputFiles('input[name=file]', { name: 'ahrefs.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) })
  await page.selectOption('select[name=source]', 'ahrefs')
  await page.click('form button[type=submit]:has-text("Importer")')
  await expect(page.getByText(/2 lignes lues/)).toBeVisible({ timeout: 60_000 })
  const exp = await page.evaluate(async () => {
    const r = await fetch('/api/keywords/export', { credentials: 'include' })
    return { status: r.status, lines: (await r.text()).split('\n').length }
  })
  console.log('export', exp)
  expect(exp.status).toBe(200)
  const brief = await page.evaluate(async () => (await fetch('/api/keywords/brief?language=fr&cluster=seo-casablanca', { credentials: 'include' })).text())
  console.log(brief.slice(0, 700))
  expect(brief).toContain('Brief SEO')
  await page.goto('/admin/collections/ai-prompts')
  await expect(page.getByText('GEO Intelligence')).toBeVisible({ timeout: 60_000 })
  await page.screenshot({ path: 'screenshots/admin-geo.png' })
})
