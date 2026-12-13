import { expect, test, type Page } from '@playwright/test'

/**
 * Marketing, Tracking & Scripts (public, sans compte) : Consent Mode v2, dataLayer central (hooked_event),
 * règles de conversion, aucune balise avant consentement, FR / EN / AR (RTL).
 */
type DL = Record<string, unknown>[]
const dataLayer = (page: Page) => page.evaluate(() => ((window as unknown as { dataLayer?: unknown[] }).dataLayer ?? []).map((x) => (Array.isArray(x) || typeof x !== 'object' ? { args: Array.from(x as ArrayLike<unknown>) } : x)) as DL)
const hooked = async (page: Page, key: string) => (await dataLayer(page)).filter((e) => e.hooked_event === key)

async function setConsent(page: Page, a: boolean, m: boolean) {
  const base = test.info().project.use.baseURL ?? 'http://localhost:3000'
  await page.context().addCookies([{ name: 'hooked_consent', value: encodeURIComponent(JSON.stringify({ v: 1, a, m, t: Date.now() })), url: base }])
}
async function hydrated(page: Page) {
  await page.waitForFunction(() => Boolean((window as unknown as { __hookedTracking?: unknown }).__hookedTracking))
}

test('Consent Mode v2 : « refusé » par défaut, aucune balise marketing avant consentement', async ({ page }) => {
  await page.goto('/fr')
  await expect(page.locator('[data-consent-banner]')).toBeVisible()
  const first = (await dataLayer(page))[0] as { args?: unknown[] }
  expect(JSON.stringify(first)).toContain('"0":"consent","1":"default"')
  expect(JSON.stringify(first)).toContain('"ad_storage":"denied"')
  expect(await page.locator('script[src*="googletagmanager.com/gtm.js"], script[src*="fbevents"], script[src*="analytics.tiktok"], script[src*="snap.licdn"], script[src*="clarity.ms"], script[src*="bat.bing"]').count()).toBe(0)
  // Refus : toujours aucune balise
  await page.locator('[data-consent-banner] button').nth(1).click()
  await page.waitForTimeout(500)
  expect(await page.locator('script[src*="googletagmanager.com/gtm.js"], script[src*="fbevents"]').count()).toBe(0)
})

test('consultation d’un service : service_view poussé une fois dans le dataLayer', async ({ page }) => {
  await setConsent(page, false, false)
  await page.goto('/fr/strategie-digitale')
  await hydrated(page)
  await expect.poll(async () => (await hooked(page, 'service_view')).length).toBe(1)
  const ev = (await hooked(page, 'service_view'))[0]
  expect(ev.event).toBe('view_service')
  expect(ev.page_type).toBe('service')
  expect(ev.page_locale).toBe('fr')
  expect(String(ev.event_id)).toMatch(/.{8,}/)
})

test('clic WhatsApp : événement de contact, jamais une conversion ni un lead', async ({ page }) => {
  await setConsent(page, false, false)
  await page.goto('/fr/contact')
  await hydrated(page)
  await page.route('https://wa.me/**', (r) => r.abort())
  const wa = page.locator('a[href*="wa.me"]:visible').first()
  await wa.evaluate((a) => {
    a.removeAttribute('target')
    a.addEventListener('click', (e) => e.preventDefault())
  })
  await wa.click()
  await expect.poll(async () => (await hooked(page, 'whatsapp_click')).length).toBeGreaterThan(0)
  const ev = (await hooked(page, 'whatsapp_click'))[0]
  expect(ev.is_conversion).toBe(false)
  expect(JSON.stringify(ev)).not.toMatch(/wa\.me|212\d{6,}/) // aucune donnée de contact dans le dataLayer
  expect(await hooked(page, 'lead')).toHaveLength(0)
})

test('formulaire : form_start à la première saisie ; aucune conversion si le formulaire est refusé', async ({ page }) => {
  await setConsent(page, false, false)
  await page.goto('/fr/agence-marketing-casablanca')
  await hydrated(page)
  const form = page.locator('form[data-form]').first()
  await form.locator('input[name=name]').fill('X')
  await expect.poll(async () => (await hooked(page, 'form_start')).length).toBe(1)
  // E-mail invalide : la validation (navigateur ou serveur) refuse → aucun Lead
  await form.locator('input[name=email]').fill('pas-un-email')
  await form.locator('button[type=submit]').click()
  await page.waitForTimeout(1500)
  expect(await hooked(page, 'lead')).toHaveLength(0)
  expect(await hooked(page, 'request_quote')).toHaveLength(0)
})

for (const [path, lang, dir] of [['/fr', 'fr', 'ltr'], ['/en', 'en', 'ltr'], ['/ar', 'ar', 'rtl']] as const)
  test(`${path} : langue ${lang}, sens ${dir}, configuration de tracking sans secret`, async ({ page }) => {
    await setConsent(page, false, false)
    await page.goto(path)
    await hydrated(page)
    await expect(page.locator('html')).toHaveAttribute('lang', new RegExp(`^${lang}`))
    await expect(page.locator('html')).toHaveAttribute('dir', dir)
    const cfg = await page.evaluate(() => JSON.stringify((window as unknown as { __hookedTracking?: unknown }).__hookedTracking))
    expect(cfg).toContain(`"locale":"${lang}"`)
    expect(cfg).not.toMatch(/TOKEN|SECRET|access_token|api_key|PAYLOAD/i)
  })

test('pages privées : aucune configuration de tracking dans Hooked OS', async ({ page }) => {
  await page.goto('/admin/login')
  await page.waitForLoadState('networkidle')
  expect(await page.evaluate(() => Boolean((window as unknown as { __hookedTracking?: unknown }).__hookedTracking))).toBe(false)
  expect(await page.locator('script[src*="googletagmanager"], script[src*="fbevents"]').count()).toBe(0)
})
