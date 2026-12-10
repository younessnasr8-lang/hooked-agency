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
    for (const id of [
      'home-intro',
      'home-leads',
      'home-seogeo',
      'home-sectors',
      'home-tech',
      'home-eco',
    ])
      expect(html, id).toContain(`id="${id}"`)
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
