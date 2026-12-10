import { expect, test } from '@playwright/test'

/** Internal Linking Engine dans les templates : un lien désactivé disparaît, une ancre manuelle s'affiche. */
test('maillage : désactivation et ancre manuelle répercutées sur la page', async ({ request }) => {
  test.setTimeout(180_000)
  const login = await request.post('/api/users/login', {
    data: { email: 'qa@hooked.local', password: 'QaTest-2026!x' },
    headers: { origin: 'http://localhost:3000' },
  })
  expect(login.ok()).toBeTruthy()
  const h = { origin: 'http://localhost:3000' }
  const page = '/fr/agence-seo-tanger'
  // Liens sortants de la page (source = local-services:19), langue FR
  const res = await (
    await request.get(
      '/api/internal-links?where[sourceKey][equals]=local-services:19&where[language][equals]=fr&where[targetKey][like]=local-services&limit=50',
      { headers: h },
    )
  ).json()
  const link = (
    res.docs as {
      id: number
      targetKey: string
      status: string
      anchor: string
      targetLabel: string
    }[]
  ).find((l) => l.status === 'auto')
  expect(link, 'au moins un lien automatique vers une autre page locale').toBeTruthy()
  const dec = (x: string) =>
    x
      .replace(/&#x27;/g, "'")
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
  const before = dec(await (await request.get(page)).text())
  expect(before).toContain(link!.anchor)
  try {
    await request.patch(`/api/internal-links/${link!.id}`, {
      data: { status: 'manual', anchor: 'zz ancre manuelle' },
      headers: h,
    })
    expect(await (await request.get(page)).text()).toContain('zz ancre manuelle')
    await request.patch(`/api/internal-links/${link!.id}`, {
      data: { status: 'disabled' },
      headers: h,
    })
    const after = dec(await (await request.get(page)).text())
    expect(after).not.toContain('zz ancre manuelle')
    expect(after).not.toContain(`>${link!.anchor}<`)
  } finally {
    await request.patch(`/api/internal-links/${link!.id}`, {
      data: { status: 'auto', anchor: link!.anchor },
      headers: h,
    })
  }
})
