import { expect, test } from '@playwright/test'

/** Blog Hooked Insights : index, catégories, article publié (BlogPosting, sommaire, FAQ), brouillons invisibles. */
test('blog : brouillon invisible, publication → article complet, retour en brouillon', async ({
  request,
}) => {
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
  expect((await request.get('/fr/blog')).status()).toBe(200)
  const slug = 'comment-choisir-agence-marketing-digital-maroc'
  expect((await request.get(`/fr/blog/${slug}`)).status()).toBe(404)
  const found = await (
    await request.get(`/api/posts?where[slug][equals]=${slug}&locale=fr&draft=true&depth=0`, {
      headers: h,
    })
  ).json()
  const id = found.docs[0].id
  try {
    await request.patch(`/api/posts/${id}?locale=fr`, {
      data: { _status: 'published' },
      headers: h,
    })
    const r = await request.get(`/fr/blog/${slug}`)
    expect(r.status()).toBe(200)
    const html = await r.text()
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
    expect(html).toContain('"@type":"BlogPosting"')
    expect(html).toContain('"@type":"FAQPage"')
    expect(html).toContain('Sommaire')
    expect(html).toContain('href="#1-un-diagnostic-avant-une-proposition"')
    expect(await (await request.get('/sitemaps/blog.xml')).text()).toContain(`/fr/blog/${slug}`)
    // listé sur l'index et dans la catégorie
    expect(await (await request.get('/fr/blog')).text()).toContain(`/fr/blog/${slug}`)
    expect(await (await request.get('/fr/blog/categorie/choisir-une-agence')).text()).toContain(
      `/fr/blog/${slug}`,
    )
  } finally {
    await request.patch(`/api/posts/${id}?locale=fr`, { data: { _status: 'draft' }, headers: h })
  }
  expect((await request.get(`/fr/blog/${slug}`)).status()).toBe(404)
})
