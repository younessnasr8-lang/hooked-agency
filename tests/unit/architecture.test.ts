import assert from 'node:assert/strict'
import test from 'node:test'
import { CATEGORIES, EXISTING_COUNT, EXISTING_OFF_MENU, NEW_SERVICES, TARGET } from '../../scripts/content-services-77/architecture'

test('architecture approuvée : 39 services à créer, 77 au total, 8 au menu', () => {
  assert.equal(NEW_SERVICES.length, 39)
  assert.equal(EXISTING_COUNT + NEW_SERVICES.length, TARGET.total)
  assert.equal(NEW_SERVICES.filter((s) => s.menu).length, 8)
  assert.deepEqual([...EXISTING_OFF_MENU].sort(), ['accompagnement-marketing-360', 'generation-leads-b2b', 'publicite-digitale'])
  assert.equal(EXISTING_COUNT - EXISTING_OFF_MENU.length + NEW_SERVICES.filter((s) => s.menu).length, TARGET.menu)
  assert.equal(EXISTING_OFF_MENU.length + NEW_SERVICES.filter((s) => !s.menu).length, TARGET.offMenu)
})

test('architecture : 8 catégories, clés et slugs uniques et valides', () => {
  assert.equal(Object.keys(CATEGORIES).length, 8)
  for (const s of NEW_SERVICES) assert.ok(s.category in CATEGORIES, `${s.key} : catégorie ${s.category}`)
  const all = NEW_SERVICES.flatMap((s) => [`fr|${s.key}`, `en|${s.slugs.en}`, `ar|${s.slugs.ar}`])
  assert.equal(new Set(all).size, all.length, 'slugs en double')
  for (const s of NEW_SERVICES) {
    assert.match(s.key, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.match(s.slugs.en, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.match(s.slugs.ar, /^[؀-ۿa-z0-9]+(-[؀-ۿa-z0-9]+)*$/)
  }
  // répartition par catégorie approuvée le 15/12/2026
  const n = (c: string) => NEW_SERVICES.filter((s) => s.category === c).length
  assert.deepEqual([n('strategy'), n('ads'), n('seo'), n('social'), n('web'), n('brand'), n('crm'), n('ai')], [3, 2, 5, 3, 8, 9, 4, 5])
})
