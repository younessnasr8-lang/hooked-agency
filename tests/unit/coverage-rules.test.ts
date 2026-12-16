import { test } from 'node:test'
import assert from 'node:assert/strict'
import { AUTO_REASON, DEFAULT_RULES, evaluateCell, INTENT_GROUPS, validateRules, type CellInput } from '../../src/lib/coverageRules'
import { checkReassessment } from '../../src/lib/coverageGate'

const cell = (over: Partial<CellInput>): CellInput => ({ service: 'agence-meta-ads', keywords: 0, measured: 0, measuredLow: 0, nationalKeywords: 100, sectorFit: 2, cannibal: { signals: [], suspected: [] }, ...over })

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
  assert.equal(evaluateCell(cell({ keywords: 6 })).criteria.find((c) => c.label === 'recouvrement suspecté')!.points, 0)
})

test('couverture : deux URL sur une même requête Search Console sont un signal à examiner, jamais une exclusion automatique', () => {
  const e = evaluateCell(cell({ keywords: 6, measured: 3, cannibal: { signals: ['« agence meta ads » : 2 URL'], suspected: [] } }))
  assert.equal(e.eligible, true)
  assert.equal(e.criteria.find((c) => c.label === 'signal Search Console')!.points, DEFAULT_RULES.weights.cannibalSignal)
  const s = evaluateCell(cell({ keywords: 6, measured: 3, cannibal: { signals: [], suspected: ['mots-clés communs'] } }))
  assert.equal(s.criteria.find((c) => c.label === 'recouvrement suspecté')!.points, DEFAULT_RULES.weights.cannibalSuspected)
})

test('couverture : un service stratégique proche du seuil passe en revue commerciale, jamais en rétrogradation automatique', () => {
  // service à fort potentiel de leads (hors liste stratégique) : volume non mesuré, proche du seuil → revue humaine
  const e = evaluateCell(cell({ service: 'photographie-professionnelle', keywords: 4, sectorFit: 0, cannibal: { signals: [], suspected: ['intention proche'] } }))
  assert.equal(e.eligible, false)
  assert.equal(e.verdict, 'revue commerciale')
  assert.equal(e.strategicReview, true)
  // service de la liste stratégique sans demande mesurée : « à mesurer » (décision inchangée), jamais exclu
  const s = evaluateCell(cell({ service: 'community-management', keywords: 4, sectorFit: 0, cannibal: { signals: [], suspected: ['intention proche'] } }))
  assert.equal(s.verdict, 'à mesurer')
  assert.equal(s.eligible, false)
})

test('couverture : règles par défaut valides, bornes contrôlées', () => {
  assert.deepEqual(validateRules(DEFAULT_RULES), [])
  assert.ok(validateRules({ ...DEFAULT_RULES, threshold: 0 }).length > 0)
  assert.ok(validateRules({ ...DEFAULT_RULES, weights: { ...DEFAULT_RULES.weights, cannibalSignal: 2 } }).length > 0)
})

test('couverture : seuls les motifs écrits par les scripts sont automatiques (une décision manuelle n’est jamais réécrite)', () => {
  for (const r of ['Demande locale mesurée. 2 mots-clés', 'Aucune demande locale mesurée à ce jour', 'Réexamen multicritère du 15/12/2026']) assert.ok(AUTO_REASON.test(r))
  assert.ok(!AUTO_REASON.test('Décision du client : page prioritaire pour un salon à Tanger'))
})

test('couverture : la publication exige un réexamen complet, réussi, récent, même environnement, règles en vigueur', () => {
  const now = Date.parse('2026-12-16T12:00:00Z')
  const ctx = { rulesVersion: null, site: 'https://staging.example', now }
  const ok = { phase: 'completed', runId: 'r1', site: 'https://staging.example', completedAt: '2026-12-16T11:00:00Z', evaluated: 580, decisions: 584, justified: 52, rulesVersion: null }
  const rec = (status: string, m: object | string) => ({ id: 1, status, message: typeof m === 'string' ? m : JSON.stringify(m) })
  assert.equal(checkReassessment(rec('ok', ok), ctx), null)
  assert.match(checkReassessment(undefined, ctx)!, /aucun/)
  assert.match(checkReassessment(rec('skipped', { phase: 'started', runId: 'r2' }), ctx)!, /en cours ou interrompu/)
  assert.match(checkReassessment(rec('error', { ...ok, phase: 'failed', error: 'x' }), ctx)!, /échec/)
  assert.match(checkReassessment(rec('ok', '{pas du json'), ctx)!, /illisible/)
  assert.match(checkReassessment(rec('ok', { ...ok, decisions: undefined }), ctx)!, /incomplet/)
  assert.match(checkReassessment(rec('ok', { ...ok, site: 'https://hookeddigitalagency.com' }), ctx)!, /autre environnement/)
  assert.match(checkReassessment(rec('ok', { ...ok, rulesVersion: 7 }), ctx)!, /autres règles/)
  assert.match(checkReassessment(rec('ok', { ...ok, completedAt: '2026-12-14T11:00:00Z' }), ctx)!, /ancien/)
})

test('couverture : un service stratégique sans donnée de recherche n’est jamais exclu (« à mesurer », même à distance et sans secteur)', () => {
  const e = evaluateCell(cell({ service: 'creation-chatbot-ia', keywords: 0, sectorFit: 0, nationalKeywords: 0 }))
  assert.equal(e.demand, 'manquante')
  assert.equal(e.eligible, false)
  assert.equal(e.verdict, 'à mesurer')
  // une demande réellement mesurée et faible reste une preuve : pas de forçage
  const m = evaluateCell(cell({ service: 'creation-chatbot-ia', keywords: 1, measured: 1, measuredLow: 1, sectorFit: 0, nationalKeywords: 0 }))
  assert.notEqual(m.verdict, 'à mesurer')
  // un service non stratégique dans la même situation n’est pas forcé
  assert.notEqual(evaluateCell(cell({ service: 'sms-marketing', keywords: 0, sectorFit: 0, nationalKeywords: 0 })).verdict, 'à mesurer')
})
