import { test } from 'node:test'
import assert from 'node:assert/strict'
import { allDefs, check, hasOwnAngle, MAX_SIMILARITY, similarities } from '../../scripts/content-local-pages/gen/check'
import { CITIES } from '../../scripts/content-local-pages/gen/cities'

const all = allDefs()
const own = all.filter(hasOwnAngle)

test('32 familles : 31 services × 8 villes, une seule définition par combinaison', () => {
  assert.equal(all.length, 31 * 8)
  assert.equal(new Set(all.map((d) => `${d.service}|${d.city}`)).size, all.length)
})

test('32 familles : contrôle qualité sans anomalie (longueurs, unicité, allégations, bureaux)', () => {
  assert.deepEqual(check(all), [])
})

test('32 familles : aucune page trop proche d’une autre une fois les villes retirées', () => {
  const worst = similarities(own)[0]
  assert.ok(worst.v <= MAX_SIMILARITY, `${worst.v} ${worst.a} ~ ${worst.b}`)
})

test('32 familles : hors Casablanca, la FAQ répond qu’il n’y a pas de bureau local', () => {
  for (const d of own.filter((x) => x.city !== CITIES.find((c) => c.hq)!.page)) assert.match(d.loc.fr.faqs[3].answer, /^Non\./)
})
