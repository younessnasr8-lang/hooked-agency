import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as C from '../../src/lib/tools/calc'

const close = (a: number | null, b: number, eps = 1e-9) => {
  assert.notEqual(a, null)
  assert.ok(Math.abs((a as number) - b) < eps, `${a} ≠ ${b}`)
}

test('budget Google Ads : cas nominal', () => {
  const r = C.adsBudget(5, 2, 20)
  close(r.clicks, 1000)
  close(r.monthly, 5000)
  close(r.daily, 5000 / 30.4)
})
test('budget Google Ads : division par zéro et entrées invalides', () => {
  assert.deepEqual(C.adsBudget(5, 0, 20), { clicks: null, monthly: null, daily: null })
  assert.equal(C.adsBudget(-1, 2, 20).monthly, null)
  assert.equal(C.adsBudget(NaN, 2, 20).monthly, null)
  assert.equal(C.adsBudget(5, 150, 20).monthly, null)
  close(C.adsBudget(5, 2, 0).monthly, 0)
})
test('ROAS / ROI', () => {
  const r = C.roas(10000, 40000, 35)
  close(r.roas, 4)
  close(r.roiPct, 40) // 40000×0,35 − 10000 = 4000 → 40 %
  close(r.breakEven, 1 / 0.35)
  close(C.roas(10000, 20000, 35).roiPct, -30) // perte
  assert.equal(C.roas(0, 40000, 35).roas, null)
  assert.equal(C.roas(0, 40000, 35).roiPct, null)
  assert.equal(C.roas(10000, 40000, 0).breakEven, null)
})
test('coût par lead cible', () => {
  const r = C.cpaTarget(20000, 40, 15)
  close(r.maxCac, 8000)
  close(r.maxCpl, 1200)
  close(C.cpaTarget(20000, 40, 0).maxCpl, 0)
  assert.equal(C.cpaTarget(20000, 140, 15).maxCac, null)
})
test('taux de conversion', () => {
  const r = C.conversion(5000, 60, 2)
  close(r.ratePct, 1.2)
  close(r.gain, 40)
  close(C.conversion(5000, 200, 2).gain, 0) // déjà au-dessus de la cible
  assert.deepEqual(C.conversion(0, 0, 2), { ratePct: null, gain: null })
})
test('engagement', () => {
  const r = C.engagement(120, 15, 8, 10, 4000, 8000)
  close(r.total, 153)
  close(r.byReachPct, 3.825)
  close(r.byFollowersPct, 1.9125)
  const z = C.engagement(1, 1, 1, 1, 0, 0)
  assert.equal(z.byReachPct, null)
  assert.equal(z.byFollowersPct, null)
})
test('valeur vie client', () => {
  close(C.clv(450, 3, 2, 30), 810)
  close(C.clv(450, 0, 2, 30), 0)
  assert.equal(C.clv(450, 3, -2, 30), null)
})
test('score GEO', () => {
  assert.equal(C.geoScore(0, 10), 0)
  assert.equal(C.geoScore(10, 10), 100)
  assert.equal(C.geoScore(1, 3), 33)
  assert.equal(C.geoScore(1, 0), null)
  assert.equal(C.geoScore(11, 10), null)
})
test('UTM', () => {
  assert.equal(
    C.buildUtm('https://example.ma/offre', {
      source: 'Facebook',
      medium: 'paid social',
      campaign: 'Ramadan 2027',
    }),
    'https://example.ma/offre?utm_source=facebook&utm_medium=paid_social&utm_campaign=ramadan_2027',
  )
  assert.equal(
    C.buildUtm('https://example.ma/?a=1', { source: 'x' }),
    'https://example.ma/?a=1&utm_source=x',
  )
  assert.equal(C.buildUtm('https://', { source: 'x' }), null)
  assert.equal(C.buildUtm('javascript:alert(1)', { source: 'x' }), null)
  assert.equal(C.buildUtm('https://example.ma', {}), 'https://example.ma/')
})
test('lien WhatsApp', () => {
  assert.equal(C.whatsappLink('+212 666 755 105'), 'https://wa.me/212666755105')
  assert.equal(
    C.whatsappLink('00212666755105', 'Bonjour & merci'),
    'https://wa.me/212666755105?text=Bonjour%20%26%20merci',
  )
  assert.equal(C.whatsappLink('212'), null)
})
test('densité de mots-clés', () => {
  const d = C.density(
    'Agence SEO à Casablanca. Notre agence SEO accompagne les entreprises.',
    'agence seo',
  )
  assert.equal(d.words, 10)
  assert.equal(d.occurrences, 2)
  close(d.densityPct, 20)
  assert.equal(d.top[0][0], 'agence')
  const e = C.density('', 'seo')
  assert.equal(e.words, 0)
  assert.equal(e.readingMin, 0)
  assert.equal(e.densityPct, null)
  assert.equal(C.density('تحسين محركات البحث في المغرب').words, 5)
})
test('longueurs SERP', () => {
  assert.equal(C.lengthStatus(10, C.SERP_LIMITS.title), 'short')
  assert.equal(C.lengthStatus(55, C.SERP_LIMITS.title), 'ok')
  assert.equal(C.lengthStatus(61, C.SERP_LIMITS.title), 'long')
})
