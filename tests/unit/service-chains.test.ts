import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CHAINS, chainNeighbours } from '../../src/lib/serviceChains'

test('étapes voisines des chaînes commerciales, dans les deux sens et sans doublon', () => {
  assert.deepEqual(chainNeighbours('creation-landing-page'), ['agence-google-ads', 'optimisation-conversions-cro'])
  // agence-seo est dans deux chaînes (SEO et GEO, Web)
  assert.deepEqual(chainNeighbours('agence-seo'), ['agence-geo', 'agence-wordpress', 'maintenance-site-web'])
  assert.deepEqual(chainNeighbours('integration-crm'), ['data-analytics-tracking', 'agence-whatsapp-marketing', 'automatisation-n8n'])
  assert.deepEqual(chainNeighbours('inconnu'), [])
  assert.deepEqual(chainNeighbours(null), [])
  for (const [, slugs] of CHAINS) assert.equal(new Set(slugs).size, slugs.length)
})
