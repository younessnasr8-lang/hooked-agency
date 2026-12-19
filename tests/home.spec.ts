import { expect, test } from '@playwright/test'

/** Page d'accueil : un H1 avec le mot-clé principal, sections stratégiques, FAQ balisée, liens réels, aucune fausse implantation. */
const H1: Record<string, RegExp> = {
  fr: /Agence marketing digital au Maroc/,
  en: /Digital marketing agency in Morocco/,
  ar: /وكالة تسويق رقمي في المغرب/,
}
for (const l of ['fr', 'en', 'ar']) {
  test(`accueil ${l} : structure, FAQ, maillage`, async ({ request }) => {
    const res = await request.get(`/${l}`)
    expect(res.status()).toBe(200)
    const html = await res.text()
    const h1 = html.match(/<h1[\s\S]*?<\/h1>/g) ?? []
    expect(h1.length).toBe(1)
    expect(h1[0]!.replace(/<[^>]+>/g, '')).toMatch(H1[l])
    for (const id of ['home-intro', 'home-leads', 'home-seogeo', 'home-sectors', 'home-tech', 'home-eco'])
      expect(html, id).toContain(`id="${id}"`)
    // Section écosystème : les outils (publiés) sont toujours liés ; Academy, Observatory et Insights seulement
    // s'ils sont publiés et indexables. En production l'Observatory répond 404 : aucun lien vers lui.
    const tools = { fr: '/fr/outils', en: '/en/tools', ar: '/ar/ادوات' }[l]!
    expect(html).toContain(`href="${tools}"`)
    if ((await request.get('/fr/observatoire')).status() === 404)
      expect(html).not.toMatch(/href="\/(fr\/observatoire|en\/observatory|ar\/(المرصد|%D8%A7%D9%84%D9%85%D8%B1%D8%B5%D8%AF))"/)
    expect(html.match(/"@type":"Question"/g)?.length).toBe(6)
    expect(html).toContain('"Organization"')
    expect(html).toContain('Technopark')
    // écosystème : outils + academy en vrais liens
    expect(html).toMatch(new RegExp(`href="/${l}/[^"]+/[^"]+"`))
    expect(html).not.toMatch(/présence locale|A local presence|حضور محلي/)
    expect(html).not.toMatch(
      /Diagnostic gratuit|Free diagnosis|meilleure agence du Maroc|numéro 1|n° ?1 au Maroc/,
    )
  })
}

/** Méga-menu : sur un écran portable (1366 × 768), Services et Secteurs s'ouvrent sans défilement interne, en vrais liens. */
for (const l of ['fr', 'ar']) {
  test(`méga-menu ${l} : sans défilement sur 1366 × 768`, async ({ page, isMobile }) => {
    test.skip(isMobile, 'menu de bureau')
    await page.setViewportSize({ width: 1366, height: 768 })
    await page.goto(`/${l}`)
    const nav = page.getByRole('navigation', { name: 'Navigation principale' })
    const triggers = nav.locator('button[aria-haspopup="true"]')
    const n = await triggers.count()
    expect(n).toBeGreaterThan(1)
    for (let i = 0; i < n; i++) {
      const group = triggers.nth(i).locator('xpath=..')
      await triggers.nth(i).hover()
      const panel = group.locator(':scope > div').last()
      await expect(panel).toBeVisible()
      const m = await panel.evaluate((e) => {
        const all = [e, ...Array.from(e.querySelectorAll('*'))] as HTMLElement[]
        const overflow = Math.max(0, ...all.filter((x) => getComputedStyle(x).overflowY === 'auto').map((x) => x.scrollHeight - x.clientHeight))
        return { overflow, bottom: e.getBoundingClientRect().bottom }
      })
      expect(m.overflow, `menu ${i} : ${m.overflow}px masqués`).toBeLessThanOrEqual(1)
      expect(m.bottom).toBeLessThanOrEqual(768)
      expect(await panel.locator('li > span').count(), 'aucune entrée sans lien').toBe(0)
      await page.mouse.move(5, 700)
    }
  })
}

/**
 * Le contenu est servi directement dans le HTML, jamais dans un bloc masqué en attente de JavaScript
 * (régression du 16/12 : un loading.tsx global plaçait tout le contenu dans <div hidden id="S:…">,
 * y compris pour les robots qui n'exécutent pas JavaScript).
 */
test('HTML initial : H1 et contenu visibles sans JavaScript (aucun bloc Suspense masqué)', async ({ request }) => {
  for (const u of ['/fr', '/en/seo-agency', '/fr/agence-seo', `/ar/${encodeURI('الاكاديمية')}`]) {
    const res = await request.get(u, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)' } })
    if (res.status() === 404) continue
    const html = await res.text()
    const h1 = html.indexOf('<h1')
    const hidden = html.indexOf('<div hidden id="S:')
    expect(h1, u).toBeGreaterThan(-1)
    expect(hidden === -1 || h1 < hidden, `${u} : H1 servi dans un bloc masqué`).toBe(true)
  }
})

test('blog : « مدونة هوكد » en arabe, « Hooked Insights » en français et en anglais', async ({ request }) => {
  const ar = await request.get('/ar/blog')
  test.skip(ar.status() === 404, 'aucun article publié')
  const t = (h: string) => h.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''
  expect(t(await ar.text())).toContain('مدونة هوكد')
  expect(t(await ar.text())).not.toContain('Hooked Insights')
  for (const l of ['fr', 'en']) expect(t(await (await request.get(`/${l}/blog`)).text()), l).toContain('Hooked Insights')
})

test('arabe : typographie sans espacement de lettres ni capitales forcées', async ({ page }) => {
  await page.goto('/ar')
  const s = await page.evaluate(() => {
    const el = document.querySelector('.eyebrow, .uppercase') as HTMLElement | null
    const h1 = document.querySelector('h1') as HTMLElement
    return {
      ls: el ? getComputedStyle(el).letterSpacing : 'normal',
      tt: el ? getComputedStyle(el).textTransform : 'none',
      lh: parseFloat(getComputedStyle(h1).lineHeight) / parseFloat(getComputedStyle(h1).fontSize),
    }
  })
  expect(['0px', 'normal']).toContain(s.ls)
  expect(s.tt).toBe('none')
  expect(s.lh).toBeGreaterThanOrEqual(1.4)
})

/**
 * Pages locales : les quatre carrousels de l'accueil sur les pages ville (agence marketing digital × ville) et agence de
 * communication × ville, jamais sur les autres pages service × ville ; un seul H1 ; aucun projet répété dans la section
 * « Réalisations liées ». Sans carrousel publié sur l'accueil (réglage Hooked OS), rien n'est exigé.
 */
const LOCAL_WITH = ['/fr/agence-marketing-casablanca', '/en/marketing-agency-rabat', '/fr/agence-de-communication-casablanca', '/en/communication-agency-casablanca']
for (const path of LOCAL_WITH) {
  test(`carrousels sur la page locale ${path}`, async ({ request }) => {
    const home = await (await request.get(`/${path.split('/')[1]}`)).text()
    test.skip(!home.includes('data-home-expertise'), 'aucun carrousel publié sur l’accueil')
    const res = await request.get(path)
    expect(res.status()).toBe(200)
    const html = await res.text()
    expect(html.match(/<h1[\s\S]*?<\/h1>/g)?.length).toBe(1)
    expect(html).toContain('data-home-expertise="local"')
    const [, rest = ''] = html.split('data-home-expertise="local"')
    const [sliders, after = ''] = rest.split('data-authority-section')
    const shown = new Set([...sliders.matchAll(/aria-roledescription="slide" aria-label="[^"]*: ([^"]+)"/g)].map((m) => m[1]!.trim()))
    expect(shown.size).toBeGreaterThan(0)
    const related = after.split('</section>')[0]!
    for (const title of shown) expect(related, `projet répété : ${title}`).not.toContain(`>${title}<`)
  })
}
test('pas de carrousels sur une autre page service × ville (agence SEO Casablanca)', async ({ request }) => {
  const res = await request.get('/fr/agence-seo-casablanca')
  expect(res.status()).toBe(200)
  expect(await res.text()).not.toContain('data-home-expertise="local"')
})

/** LCP : la piste du carrousel ne défile pas toute seule au premier affichage (sinon Chrome arrête la mesure du LCP). */
test('carrousel : aucun décalage d’aimantation au chargement', async ({ page }) => {
  await page.goto('/fr')
  const track = page.locator('[aria-roledescription="carousel"]').first()
  test.skip((await track.count()) === 0, 'aucun carrousel publié')
  await page.waitForLoadState('load')
  expect(await track.evaluate((e) => Math.abs(e.scrollLeft))).toBe(0)
})

/**
 * Insights, guides et actualités : jusqu'à 3 articles publiés dans la langue, chaque carte entière cliquable par un
 * vrai lien vers l'article (200), CTA « Voir tous les articles » vers le blog (200).
 */
for (const l of ['fr', 'en', 'ar']) {
  test(`accueil ${l} : articles cliquables et CTA vers le blog`, async ({ request }) => {
    const html = await (await request.get(`/${l}`)).text()
    const links = [...new Set([...html.matchAll(new RegExp(`href="(/${l}/blog/[^"/#?]+)"`, 'g'))].map((m) => m[1]!))]
    test.skip(links.length === 0, 'aucun article publié dans cette langue')
    expect(links.length).toBeLessThanOrEqual(3)
    expect(html).toContain(`href="/${l}/blog"`)
    for (const u of [...links, `/${l}/blog`]) expect((await request.get(u)).status(), u).toBe(200)
  })
}
test('accueil : un clic sur l’image d’une carte article ouvre l’article', async ({ page }) => {
  await page.goto('/fr')
  const card = page.locator('li.card', { has: page.locator('a[href^="/fr/blog/"]') }).first()
  test.skip((await card.count()) === 0, 'aucun article publié')
  const href = (await card.locator('a[href^="/fr/blog/"]').getAttribute('href'))!
  await card.scrollIntoViewIfNeeded()
  const box = (await card.locator('> *').first().boundingBox())!
  // L'image n'est pas un lien : c'est le lien du titre, étendu à toute la carte, qui reçoit le clic.
  expect(await page.evaluate(([x, y]) => document.elementFromPoint(x!, y!)?.closest('a')?.getAttribute('href') ?? null, [box.x + box.width / 2, box.y + box.height / 2])).toBe(href)
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  await page.waitForURL((u) => decodeURI(u.pathname) === decodeURI(href), { timeout: 30_000 })
})

/** Programme « 32 familles » : la page ville liste ses prestations par catégorie ; chaque lien est local, direct et en 200. */
for (const path of ['/fr/agence-marketing-agadir', '/en/marketing-agency-rabat']) {
  test(`prestations locales par catégorie ${path}`, async ({ request }) => {
    const html = await (await request.get(path)).text()
    const block = html.match(/<nav[^>]*data-local-services[\s\S]*?<\/nav>/)?.[0] ?? ''
    const hrefs = [...block.matchAll(/href="([^"]+)"/g)].map((m) => m[1]!)
    expect(hrefs.length).toBeGreaterThan(0)
    expect(new Set(hrefs).size).toBe(hrefs.length)
    for (const h of hrefs.slice(0, 8)) {
      expect(h.startsWith(`/${path.split('/')[1]}/`)).toBe(true)
      const r = await request.get(h, { maxRedirects: 0 })
      expect(r.status(), h).toBe(200)
      const page = await r.text()
      expect(page.match(/<h1/g)?.length, h).toBe(1)
      expect(page, `${h} → page ville`).toContain(`href="${path}"`)
    }
  })
}
