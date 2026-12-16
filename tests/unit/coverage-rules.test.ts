import { test } from 'node:test'
import assert from 'node:assert/strict'
import { AUTO_REASON, DEFAULT_RULES, evaluateCell, INTENT_GROUPS, validateRules, type CellInput } from '../../src/lib/coverageRules'

const cell = (over: Partial<CellInput>): CellInput => ({ service: 'agence-meta-ads', keywords: 0, measured: 0, measuredLow: 0, nationalKeywords: 100, sectorFit: 2, cannibal: { verified: [], suspected: [] }, ...over })

test('couverture : une donnée locale manquante n’est ni une demande ni un zéro (« à mesurer », jamais justifiée)', () => {
  const e = evaluateCell(cell({ keywords: 0 }))
  assert.equal(e.demand, 'manquante')
  assert.equal(e.eligible, false)
  assert.equal(e.measurementNeeded, true)
  assert.equal(e.verdict, 'à mesurer')
  assert.equal(e.criteria.find((c) => c.label === 'demande locale')!.points, 0)
})

test('couverture : un volume non mesuré est une opportunité, pas une demande confirmée (moins de points qu’une demande mesurée)', () => {
  const unmeasured = evaluateCell(cell({ keywords: 5 }))
  const measured = evaluateCell(cell({ keywords: 5, measured: 2 }))
  assert.equal(unmeasured.demand, 'non mesurée')
  assert.equal(unmeasured.confidence, 'moyenne')
  assert.ok(measured.score > unmeasured.score)
  assert.equal(measured.confidence, 'haute')
})

test('couverture : Google Ads et Meta Ads ne sont pas regroupés (intentions distinctes) ; la catégorie seule ne prouve pas une cannibalisation', () => {
  const group = INTENT_GROUPS.find((g) => g.includes('agence-google-ads') || g.includes('agence-meta-ads'))
  assert.ok(!group || !(group.includes('agence-google-ads') && group.includes('agence-meta-ads')))
  assert.equal(evaluateCell(cell({ keywords: 6 })).criteria.find((c) => c.label === 'cannibalisation')!.points, 0)
})

test('couverture : une cannibalisation vérifiée bloque la justification, une suspectée pénalise seulement', () => {
  assert.equal(evaluateCell(cell({ keywords: 6, measured: 3, cannibal: { verified: ['requête x : 2 pages'], suspected: [] } })).eligible, false)
  const s = evaluateCell(cell({ keywords: 6, measured: 3, cannibal: { verified: [], suspected: ['mots-clés communs'] } }))
  assert.equal(s.criteria.find((c) => c.label === 'cannibalisation')!.points, DEFAULT_RULES.weights.cannibalSuspected)
})

test('couverture : règles par défaut valides, bornes contrôlées', () => {
  assert.deepEqual(validateRules(DEFAULT_RULES), [])
  assert.ok(validateRules({ ...DEFAULT_RULES, threshold: 0 }).length > 0)
  assert.ok(validateRules({ ...DEFAULT_RULES, weights: { ...DEFAULT_RULES.weights, cannibalVerified: 2 } }).length > 0)
})

test('couverture : seuls les motifs écrits par les scripts sont automatiques (une décision manuelle n’est jamais réécrite)', () => {
  for (const r of ['Demande locale mesurée. 2 mots-clés', 'Aucune demande locale mesurée à ce jour', 'Réexamen multicritère du 15/12/2026']) assert.ok(AUTO_REASON.test(r))
  assert.ok(!AUTO_REASON.test('Décision du client : page prioritaire pour un salon à Tanger'))
})
