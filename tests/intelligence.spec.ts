import { expect, test } from '@playwright/test'

/** SEO & GEO Intelligence : tableau de bord, import CSV Search Console, synchronisations sans identifiants. */
test('intelligence : import GSC CSV, synchros journalisées, tableau de bord', async ({
  page,
  request,
}) => {
  test.setTimeout(240_000)
  const h = { origin: 'http://localhost:3000' }
  expect(
    (
      await request.post('/api/users/login', {
        data: { email: 'qa@hooked.local', password: 'QaTest-2026!x' },
        headers: h,
      })
    ).ok(),
  ).toBeTruthy()
  // Import CSV au format d'export GSC (FR) — données de test « zz », supprimées à la fin
  const csv =
    'Requêtes les plus fréquentes,Clics,Impressions,CTR,Position\nzz test agence seo,3,120,"2,5 %",8.4\nzz test hooked,1,15,"6,67 %",3.1\n'
  const r = await request.post('/api/search-performance/import', {
    headers: h,
    multipart: {
      source: 'gsc',
      file: { name: 'Requêtes.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) },
    },
  })
  expect(r.ok()).toBeTruthy()
  const j = await r.json()
  expect(j.imported).toBe(2)
  try {
    const rows = await (
      await request.get(`/api/search-performance?where[batch][equals]=${j.batch}&depth=0`, {
        headers: h,
      })
    ).json()
    const row = rows.docs.find((x: { query: string }) => x.query === 'zz test agence seo')
    expect(row.clicks).toBe(3)
    expect(row.ctr).toBeCloseTo(0.025)
    // Synchros sans identifiants : jamais d'appel payant, statut « skipped » journalisé
    for (const key of ['gsc', 'openai']) {
      const s = await (
        await request.post(`/api/integration-runs/sync?key=${key}`, { headers: h })
      ).json()
      expect(s.status).toBe('skipped')
    }
    // Tableau de bord
    await page.goto('/admin/login')
    await page.fill('input[name=email]', 'qa@hooked.local')
    await page.fill('input[name=password]', 'QaTest-2026!x')
    await page.click('button[type=submit]')
    await page.waitForURL(/\/admin(?!\/login)/)
    await page.goto('/admin/intelligence')
    await expect(page.getByRole('heading', { name: 'SEO & GEO Intelligence' })).toBeVisible({
      timeout: 120_000,
    })
    await expect(page.getByText('zz test agence seo')).toBeVisible()
    await expect(
      page
        .getByText('Payant — en attente d’autorisation')
        .or(page.getByText('Non configuré'))
        .first(),
    ).toBeVisible()
    await page.setViewportSize({ width: 1440, height: 1000 })
    await page.screenshot({ path: 'screenshots/admin-intelligence.png', fullPage: true })
  } finally {
    const rows = await (
      await request.get(
        `/api/search-performance?where[batch][equals]=${j.batch}&depth=0&limit=10`,
        { headers: h },
      )
    ).json()
    for (const x of rows.docs)
      await request.delete(`/api/search-performance/${x.id}`, { headers: h })
    const runs = await (
      await request.get('/api/integration-runs?limit=50&depth=0', { headers: h })
    ).json()
    for (const x of runs.docs) await request.delete(`/api/integration-runs/${x.id}`, { headers: h })
  }
})
