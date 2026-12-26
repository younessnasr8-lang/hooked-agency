import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normalize, pageTargets, targeting, targetingFrom, termMatch } from '../../src/lib/keywordTargeting'

test('ciblage : service ET ville dans le title ou le H1 = vérifié ; une simple mention dans le texte ne suffit pas', () => {
  const local = { title: 'Agence Meta Ads à Casablanca | Hooked', h1Text: 'Agence Meta Ads à Casablanca', text: 'Campagnes Facebook et Instagram.' }
  assert.equal(targeting(local, ['agence meta ads'], ['Casablanca', 'casa']), 'vérifié')
  const national = { title: 'Agence Meta Ads au Maroc | Hooked', h1Text: 'Agence Meta Ads au Maroc', text: 'Nous accompagnons des marques à Casablanca et Rabat.' }
  assert.equal(targeting(national, ['agence meta ads'], ['Casablanca']), 'mention')
  assert.equal(targeting(national, ['agence meta ads'], ['Dakhla']), 'absent')
  // page nationale : le service seul dans le title ou le H1
  assert.equal(targeting(national, ['agence meta ads'], []), 'vérifié')
})

test('ciblage : le suffixe de marque du title (« | Hooked Agency — Casablanca ») n’est pas un ciblage de ville', () => {
  const home = { title: 'Agence Marketing Digital au Maroc | Hooked Agency — Casablanca', h1Text: 'Agence marketing digital au Maroc' }
  assert.equal(targeting(home, ['agence marketing digital'], ['Casablanca']), 'absent')
  const home2 = { title: 'Agence Marketing Digital au Maroc | Hooked Digital Agency, Casablanca', h1Text: 'Agence marketing digital au Maroc' }
  assert.equal(targeting(home2, ['agence marketing digital'], ['Casablanca']), 'absent')
})

test('ciblage : accents et arabe normalisés (alef, ta marbouta, article)', () => {
  assert.equal(normalize('Fès'), 'fes')
  assert.ok(termMatch('وكالة إعلانات ميتا في الدار البيضاء', 'إعلانات ميتا'))
  assert.equal(targeting({ title: 'وكالة إعلانات ميتا في الدار البيضاء', h1Text: '' }, ['اعلانات ميتا'], ['الدار البيضاء']), 'vérifié')
  // « stratégie digitale » ne cible pas « agence marketing digital » (intentions distinctes)
  assert.equal(termMatch('Agence de stratégie digitale au Maroc', 'agence marketing digital'), false)
})

test('ciblage : résumé compact enregistré avec le crawl, relu par service et ville', () => {
  const t = pageTargets({ title: 'Agence SEO à Rabat | Hooked', h1Text: 'Agence SEO à Rabat', text: 'Audit SEO pour Rabat et Salé.' }, [{ id: 1, terms: ['agence seo'] }, { id: 2, terms: ['audit seo'] }], [{ key: 'rabat', terms: ['Rabat'] }, { key: 'fes', terms: ['Fès', 'fes'] }])
  assert.deepEqual(t, { s: [1], sb: [2], c: ['rabat'], cb: [] })
  assert.equal(targetingFrom(t, 1, 'rabat'), 'vérifié')
  assert.equal(targetingFrom(t, 2, 'rabat'), 'mention')
  assert.equal(targetingFrom(t, 1, 'fes'), 'absent')
  assert.equal(targetingFrom(undefined, 1, 'rabat'), null)
})
