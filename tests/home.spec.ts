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
