import { expect, test } from '@playwright/test'

/** Page Builder : création depuis un modèle, duplication, enregistrement comme modèle. Tout est nettoyé. */
test('Page Builder : modèles et duplication', async ({ request }) => {
  test.setTimeout(180_000)
  const h = { origin: 'http://localhost:3000' }
  expect(
    (
      await request.post('/api/users/login', {
        data: { email: 'qa@hooked.local', password: 'QaTest-2026!x' },
        headers: h,
      })
    ).ok(),
  ).toBeTruthy()
  const tpls = await (
    await request.get('/api/page-templates?where[name][equals]=Page secteur', { headers: h })
  ).json()
  const tplId = tpls.docs[0]?.id
  expect(tplId).toBeTruthy()
  const created: number[] = []
  const tplCreated: number[] = []
  try {
    // 1. depuis un modèle → brouillon FR/EN/AR
    const r = await request.post('/api/pages/from-template', {
      data: { templateId: tplId, title: 'zz Test secteur', slug: 'zz-test-secteur' },
      headers: h,
    })
    expect(r.ok()).toBeTruthy()
    const { id } = await r.json()
    created.push(id)
    const fr = await (
      await request.get(`/api/pages/${id}?locale=fr&draft=true&depth=0`, { headers: h })
    ).json()
    expect(fr._status).toBe('draft')
    expect(fr.layout.length).toBeGreaterThan(5)
    expect(fr.layout[0].blockType).toBe('hero')
    const ar = await (
      await request.get(`/api/pages/${id}?locale=ar&draft=true&depth=0&fallback-locale=none`, {
        headers: h,
      })
    ).json()
    expect(ar.layout[0].title).toContain('التسويق الرقمي')
    // brouillon jamais public
    expect((await request.get('/fr/zz-test-secteur')).status()).toBe(404)
    // 2. duplication (bouton « Dupliquer ») : slug unique, copie en brouillon, rôle retiré
    const d = await request.post(`/api/pages/${id}/duplicate?locale=fr`, { headers: h, data: {} })
    expect(d.ok()).toBeTruthy()
    const dup = (await d.json()).doc
    created.push(dup.id)
    expect(dup.slug).toMatch(/^zz-test-secteur-copie-/)
    expect(dup.title).toContain('(copie)')
    // 3. enregistrer comme modèle
    const s = await request.post(`/api/pages/${id}/save-as-template`, {
      data: { name: 'zz modèle test' },
      headers: h,
    })
    expect(s.ok()).toBeTruthy()
    tplCreated.push((await s.json()).id)
  } finally {
    for (const id of created) await request.delete(`/api/pages/${id}`, { headers: h })
    for (const id of tplCreated) await request.delete(`/api/page-templates/${id}`, { headers: h })
  }
})
