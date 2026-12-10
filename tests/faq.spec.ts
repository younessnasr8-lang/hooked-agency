import { expect, test } from '@playwright/test'

/** Moteur FAQ central : FAQ visibles en HTML, balisées FAQPage, jamais dupliquées entre page service et page locale. */
const faqOf = (html: string) => {
  const out: string[] = []
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) {
    try {
      const d = JSON.parse(m[1])
      if (d['@type'] === 'FAQPage') for (const q of d.mainEntity) out.push(q.name)
    } catch {}
  }
  return out
}
test('FAQ centrales : intention « meilleure agence » sur la page service uniquement, visible en HTML', async ({
  request,
}) => {
  const national = await (await request.get('/fr/agence-seo')).text()
  const local = await (await request.get('/fr/agence-seo-casablanca')).text()
  const qn = faqOf(national)
  expect(qn).toContain('Quelle est la meilleure agence SEO au Maroc ?')
  expect(national).toContain(
    'Quelle est la meilleure agence SEO au Maroc ?'.replace(/'/g, '&#x27;'),
  )
  const ql = faqOf(local)
  expect(ql.filter((q) => qn.includes(q))).toEqual([])
  for (const p of ['/en/seo-agency', '/ar/وكالة-سيو'])
    expect(faqOf(await (await request.get(encodeURI(p))).text()).length).toBeGreaterThanOrEqual(3)
})
