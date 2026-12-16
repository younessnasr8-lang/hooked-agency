import { expect, test } from '@playwright/test'

/** Hooked Academy et Hooked Observatory : rendu, données réelles uniquement, existant et prévu distingués. */
test('academy : présentation indexable, 5 parcours, FAQ et organisation balisées, liens vers les outils', async ({
  request,
}) => {
  // le staging est en noindex sur tout le site : on ne vérifie l'indexabilité que là où l'accueil est indexable
  const siteNoindex = (await (await request.get('/fr')).text()).includes('content="noindex')
  for (const u of ['/fr/academie', '/en/academy', `/ar/${encodeURI('الاكاديمية')}`]) {
    const res = await request.get(u)
    expect(res.status(), u).toBe(200)
    const html = await res.text()
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
    expect(html.match(/id="track-/g)?.length).toBe(5)
    if (!siteNoindex) expect(html, u).not.toContain('content="noindex')
    expect(html).toContain('"EducationalOrganization"')
    expect(html).toContain('"FAQPage"')
    expect(html).toContain('Learn. Build. Grow.')
    // aucune formation présentée comme disponible : pas de balisage Course
    expect(html).not.toContain('"@type":"Course"')
  }
  const fr = await (await request.get('/fr/academie')).text()
  expect(fr).toContain('href="/fr/outils/calculateur-budget-google-ads"')
  // aucun brouillon de guide listé : chaque guide lié est publié (un brouillon répond 404)
  const guides = [...new Set([...fr.matchAll(/href="(\/fr\/blog\/[^"#?]+)"/g)].map((m) => m[1]))]
  for (const g of guides) expect((await request.get(g)).status(), g).toBe(200)
})

test('observatory : agrégats Keyword Planner, méthodologie, hors sitemap avant validation', async ({
  request,
}) => {
  const res = await request.get('/fr/observatoire')
  // Production : Observatory non validé (404) ; staging : CONTENT_PREVIEW=true (200)
  test.skip(res.status() === 404, 'Observatory non publié dans cet environnement')
  expect(res.status()).toBe(200)
  const html = await res.text()
  expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
  expect(html).toContain('Méthodologie')
  expect(html).toContain('Keyword Planner')
  expect(html).toContain('"Dataset"')
  expect(html).toContain('noindex')
  // fourchettes uniquement, pas de volume exact inventé
  expect(html).toMatch(/1 000 – 10 000|100 – 1 000/)
  const sm = await (await request.get('/sitemaps/pages.xml')).text()
  expect(sm).not.toContain('/fr/observatoire')
  expect(sm).toContain('/fr/outils')
})

test('écosystème : une page outil relie Observatory (staging) et parcours Academy', async ({
  request,
}) => {
  const html = await (await request.get('/fr/outils/calculateur-budget-google-ads')).text()
  const preview = (await request.get('/fr/observatoire')).status() === 200
  if (preview) {
    expect(html).toContain('id="eco-block"')
    expect(html).toContain('href="/fr/academie#publicite"')
    expect(html).toContain('href="/fr/observatoire"')
  } else {
    // Production : Observatory en 404, jamais lié ; Academy (page de présentation indexable) liée seulement si elle répond 200
    expect(html).not.toContain('href="/fr/observatoire"')
    if (html.includes('href="/fr/academie')) expect((await request.get('/fr/academie')).status()).toBe(200)
  }
})

test('ressources : chaque rubrique du méga-menu mène à une page publiée (200)', async ({ request }) => {
  for (const l of ['fr', 'en', 'ar']) {
    const html = await (await request.get(`/${l}`)).text()
    const hrefs = [...html.matchAll(/<a [^>]*class="group\/res[^"]*"[^>]*>/g)].map((m) => m[0].match(/href="(\/[^"#]+)/)?.[1]).filter((h): h is string => !!h)
    expect(hrefs.length, l).toBeGreaterThan(0)
    for (const h of new Set(hrefs)) expect((await request.get(h)).status(), h).toBe(200)
  }
})

test('maillage service ↔ secteur : les secteurs d’une page service sont des liens, et la page secteur renvoie au service', async ({
  page,
}) => {
  await page.goto('/fr/agence-seo')
  const chips = page.locator('a[data-sector-chip]')
  const n = await chips.count()
  expect(n).toBeGreaterThan(0)
  const href = await chips.first().getAttribute('href')
  expect(href).toMatch(/^\/fr\//)
  const res = await page.goto(href!)
  expect(res?.status()).toBe(200)
  await expect(page.locator(`main a[href="/fr/agence-seo"]`).first()).toBeAttached()
})

test('tablette : aucun débordement horizontal (portrait et paysage, FR et AR)', async ({ page }) => {
  for (const vp of [{ width: 820, height: 1180 }, { width: 1024, height: 768 }, { width: 1180, height: 820 }]) {
    await page.setViewportSize(vp)
    for (const url of ['/fr', '/ar', '/fr/agence-seo']) {
      await page.goto(url)
      const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, h1: document.querySelectorAll('h1').length }))
      expect(m.sw, `${url} à ${vp.width} px`).toBeLessThanOrEqual(m.iw)
      expect(m.h1).toBe(1)
    }
  }
})

test('portfolio : jamais de page vide (404 et hors sitemap tant qu’aucun projet n’est approuvé)', async ({ page, request }) => {
  const res = await request.get('/fr/realisations')
  const sitemap = await (await request.get('/sitemaps/pages.xml')).text()
  if (res.status() === 404) {
    expect(sitemap).not.toContain('/fr/realisations')
    return
  }
  expect(res.status()).toBe(200)
  expect(sitemap).toContain('/fr/realisations')
  await page.goto('/fr/realisations')
  await expect(page.locator('h1')).toHaveCount(1)
  expect(await page.locator('[data-portfolio-project]').count()).toBeGreaterThan(0)
})
