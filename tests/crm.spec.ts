import { expect, test } from '@playwright/test'
import { apiLogin, uiLogin } from './helpers/auth'

/** CRM : score automatique, historique d'étapes, horodatages, reporting (conversion, CPL), panneau pipeline. */
test('CRM : pipeline, score, historique, reporting', async ({ page, request }) => {
  test.setTimeout(240_000)
  const h = { origin: 'http://localhost:3000' }
  await apiLogin(request)
  const leads = await (
    await request.get('/api/leads?where[email][equals]=e2e@example.com&limit=1&depth=0', {
      headers: h,
    })
  ).json()
  test.skip(!leads.docs.length, 'aucun lead de test (lancer tests/lead.spec.ts)')
  const lead = leads.docs[0]
  let spendId: number | undefined
  try {
    // Changement d'étape → score recalculé, historique, premier contact et qualification horodatés
    const up = await (
      await request.patch(`/api/leads/${lead.id}`, {
        data: { status: 'qualified', dealValue: 30000 },
        headers: h,
      })
    ).json()
    const d = up.doc
    expect(d.score).toBeGreaterThan(0)
    expect(['A', 'B', 'C']).toContain(d.grade)
    expect(d.firstResponseAt).toBeTruthy()
    expect(d.qualifiedAt).toBeTruthy()
    expect(JSON.stringify(d.activity)).toContain('Nouveau → Qualifié')
    // Dépense saisie → CPL et coût par lead qualifié
    const month = new Date().toISOString().slice(0, 7)
    const s = await (
      await request.post('/api/ad-spend', {
        data: { month, channel: 'paid-search', amount: 1000, note: 'zz test' },
        headers: h,
      })
    ).json()
    spendId = s.doc.id
    const rep = await (await request.get('/api/ad-spend/report?months=6', { headers: h })).json()
    expect(rep.qualified).toBeGreaterThanOrEqual(1)
    expect(rep.totalCost).toBeGreaterThanOrEqual(1000)
    expect(rep.cpl).toBeGreaterThan(0)
    expect(rep.byStage.qualified).toBeGreaterThanOrEqual(1)
    // Panneau CRM dans l'admin
    await uiLogin(page)
    await page.waitForURL(/\/admin(?!\/login)/)
    await page.goto('/admin/collections/leads')
    await expect(page.getByText('CRM — pipeline et indicateurs')).toBeVisible({ timeout: 120_000 })
    await expect(page.getByText('coût par lead qualifié')).toBeVisible()
    await page.setViewportSize({ width: 1440, height: 1000 })
    await page.screenshot({ path: 'screenshots/admin-crm.png', fullPage: false })
  } finally {
    await request.patch(`/api/leads/${lead.id}`, {
      data: { status: 'new', dealValue: null },
      headers: h,
    })
    if (spendId) await request.delete(`/api/ad-spend/${spendId}`, { headers: h })
  }
})
