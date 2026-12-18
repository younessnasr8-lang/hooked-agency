import { expect, test } from '@playwright/test'

/** Page Builder : pages institutionnelles et légales, pied de page, consentement cookies et suivi. */
const PUBLISHED = [
  '/fr/a-propos',
  '/en/about',
  '/ar/من-نحن',
  '/fr/notre-agence',
  '/fr/expertises',
  '/fr/contact',
  '/en/contact',
  '/ar/اتصل-بنا',
  '/fr/mentions-legales',
  '/en/legal-notice',
  '/ar/الإشعار-القانوني',
  '/fr/politique-de-confidentialite',
  '/fr/politique-cookies',
  '/fr/gestion-du-consentement',
]
const DRAFTS = [
  '/fr/equipe',
  '/fr/references',
  // '/fr/realisations' : publiée le 18/12/2026 (14 projets autorisés par décision écrite de la direction)
  // '/fr/etudes-de-cas' : publiée depuis la vérification de l'étude de cas Galaxy Voyage (v0.19)
  '/fr/grille-tarifaire',
]

for (const path of PUBLISHED)
  test(`page publiée ${path} : 200, un seul H1, canonical, hreflang`, async ({ request }) => {
    const r = await request.get(encodeURI(path))
    expect(r.status()).toBe(200)
    const html = await r.text()
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
    expect(html).toContain('rel="canonical"')
    expect(html.match(/hrefLang="(fr-MA|en|ar-MA|x-default)"/g)?.length).toBeGreaterThanOrEqual(4)
    expect(html).toMatch(/"@type":"(AboutPage|ContactPage|CollectionPage|WebPage)"/)
    expect(html).toContain('"@type":"BreadcrumbList"')
  })

for (const path of DRAFTS)
  test(`brouillon ${path} : non public (404)`, async ({ request }) => {
    expect((await request.get(path)).status()).toBe(404)
  })

test('mentions légales : informations officielles', async ({ request }) => {
  const html = await (await request.get('/fr/mentions-legales')).text()
  for (const s of [
    'HOOKED DIGITAL SARL',
    '620129',
    '003479646000072',
    '60291632',
    'Youness NASR',
    'bureau 462',
    'Hostinger',
  ])
    expect(html).toContain(s)
})

test('consentement : aucune balise avant accord, chargement après « Tout accepter »', async ({
  page,
  context,
}) => {
  await context.clearCookies()
  await page.goto('/fr/contact')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  // Consent Mode v2 : défaut « denied » posé, aucun script Google / Meta chargé
  const defaults = await page.evaluate(() =>
    JSON.stringify((window as unknown as { dataLayer: unknown[] }).dataLayer?.[0]),
  )
  expect(defaults).toContain('"analytics_storage":"denied"')
  expect(
    await page.locator('script[src*="googletagmanager"], script[src*="fbevents"]').count(),
  ).toBe(0)
  // Refuser = même niveau de visibilité qu'accepter
  await expect(dialog.getByRole('button', { name: 'Tout refuser' })).toBeVisible()
  await dialog.getByRole('button', { name: 'Tout accepter' }).click()
  await expect(dialog).toBeHidden()
  const cookie = (await context.cookies()).find((c) => c.name === 'hooked_consent')
  expect(decodeURIComponent(cookie!.value)).toContain('"a":true')
  const update = await page.evaluate(() =>
    JSON.stringify((window as unknown as { dataLayer: unknown[] }).dataLayer),
  )
  expect(update).toContain('consent_update')
  // Rouvrir depuis le pied de page
  await page.getByRole('link', { name: 'Gestion des cookies' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Tout refuser' }).click()
  const c2 = (await context.cookies()).find((c) => c.name === 'hooked_consent')
  expect(decodeURIComponent(c2!.value)).toContain('"m":false')
})

test('suivi des clics WhatsApp / téléphone dans le dataLayer', async ({ page, context }) => {
  await context.addCookies([
    {
      name: 'hooked_consent',
      value: encodeURIComponent(JSON.stringify({ v: 1, a: false, m: false, t: Date.now() })),
      url: test.info().project.use.baseURL ?? 'http://localhost:3000',
    },
  ])
  await page.goto('/fr/contact')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  // Attendre l'hydratation (le gestionnaire de clics est posé avec la mise à jour du consentement)
  await page.waitForFunction(() => JSON.stringify((window as unknown as { dataLayer?: unknown[] }).dataLayer ?? []).includes('"update"'))
  await page.evaluate(() =>
    document
      .querySelectorAll('a[href^="https://wa.me"]')
      .forEach((a) => a.removeAttribute('target')),
  )
  await page.route('https://wa.me/**', (r) => r.abort())
  await page
    .locator('a[data-track="phone_click"]')
    .first()
    .evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()))
  await page.locator('a[data-track="phone_click"]').first().click()
  const dl = await page.evaluate(() =>
    JSON.stringify((window as unknown as { dataLayer: unknown[] }).dataLayer),
  )
  expect(dl).toContain('"event":"phone_click"')
})

test('pied de page : liens légaux réels et bouton WhatsApp', async ({ request }) => {
  const html = await (await request.get('/en')).text()
  for (const href of [
    '/en/legal-notice',
    '/en/privacy-policy',
    '/en/cookie-policy',
    '/en/about',
    '/en/contact',
  ])
    expect(html).toContain(`href="${href}"`)
  expect(html).toContain('href="https://wa.me/212666755105"')
})

test('sitemap : pages publiées incluses, brouillons exclus', async ({ request }) => {
  const xml = await (await request.get('/sitemaps/pages.xml')).text()
  expect(xml).toContain('/fr/mentions-legales')
  expect(xml).toContain('/en/about')
  expect(xml).not.toContain('/fr/grille-tarifaire')
  expect(xml).not.toContain('/fr/equipe')
})
