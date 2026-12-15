import assert from 'node:assert/strict'
import test from 'node:test'
import { PRICING, pricingForSlug } from '../../src/content/pricing'

test('tarifs : définitions indexées par slug FR, uniques', () => {
  const keys = PRICING.map((p) => p.service)
  for (const k of keys) assert.match(k, /^[a-z0-9]+(-[a-z0-9]+)*$/, `clé de tarif invalide : ${k}`)
  assert.equal(new Set(keys).size, keys.length, 'service présent deux fois')
  assert.equal(pricingForSlug('agence-seo')?.service, 'agence-seo')
  assert.equal(pricingForSlug(null), undefined)
  assert.equal(pricingForSlug('service-inexistant'), undefined)
})

test('tarifs : services de l’architecture 77 présents dans l’architecture approuvée', async () => {
  const { PRICING_77 } = await import('../../src/content/pricing-77')
  const { NEW_SERVICES } = await import('../../scripts/content-services-77/architecture')
  const keys = new Set(NEW_SERVICES.map((s) => s.key))
  for (const p of PRICING_77) {
    assert.ok(keys.has(p.service), `${p.service} absent de l’architecture`)
    for (const l of ['fr', 'en', 'ar'] as const) {
      assert.ok((p.loc[l].factors?.length ?? 0) >= 4, `${p.service} ${l} : facteurs`)
      assert.ok(p.loc[l].faqs.length >= 2, `${p.service} ${l} : FAQ`)
      assert.doesNotMatch(JSON.stringify(p.loc[l]), /\d+\s?(dh|mad|dirhams?|€|\$)/i, `${p.service} ${l} : montant`)
    }
  }
})
