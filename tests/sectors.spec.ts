import { expect, test } from '@playwright/test'

/** Pages secteurs : invisibles tant que « Page secteur en ligne » n'est pas cochée ; activables depuis le CMS. */
test('page secteur : désactivée = 404 et absente du sitemap ; activée = 200 avec H1 unique', async ({
  request,
}) => {
  test.setTimeout(120_000)
  const h = { origin: 'http://localhost:3000' }
  expect(
    (
      await request.post('/api/users/login', {
        data: { email: 'qa@hooked.local', password: 'QaTest-2026!x' },
        headers: h,
      })
    ).ok(),
  ).toBeTruthy()
  const url = '/fr/marketing-digital-services-b2b'
  expect((await request.get(url)).status()).toBe(404)
  expect(await (await request.get('/sitemaps/sectors.xml')).text()).not.toContain(
    'marketing-digital-services-b2b',
  )
  try {
    await request.patch('/api/sectors/54', {
      data: { pageEnabled: true, _status: 'published' },
      headers: h,
    })
    const r = await request.get(url)
    expect(r.status()).toBe(200)
    const html = await r.text()
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
    expect(html).toContain('"@type":"FAQPage"')
  } finally {
    await request.patch('/api/sectors/54', {
      data: { pageEnabled: false, _status: 'published' },
      headers: h,
    })
  }
  expect((await request.get(url)).status()).toBe(404)
})
