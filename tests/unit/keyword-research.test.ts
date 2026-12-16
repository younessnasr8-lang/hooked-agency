import { test } from 'node:test'
import assert from 'node:assert/strict'
import { baseTerm, researchCandidates, researchPriority } from '../../src/lib/keywordResearch'

test('recherche : terme de base sans le pays, repli sur le titre', () => {
  assert.equal(baseTerm('agence facebook ads maroc', 'Agence Meta Ads'), 'agence facebook ads')
  assert.equal(baseTerm('AI chatbot development Morocco', ''), 'ai chatbot development')
  assert.equal(baseTerm('وكالة ويب المغرب', ''), 'وكالة ويب')
  assert.equal(baseTerm('', 'Agence web'), 'agence web')
})

test('recherche : candidats FR/EN/AR principaux, secondaires, commerciaux, transactionnels et variantes réelles de ville', () => {
  const c = researchCandidates({ fr: 'agence web', en: 'web agency', ar: 'وكالة ويب' }, { fr: 'Casablanca', en: 'Casablanca', ar: 'الدار البيضاء' }, 'casablanca')
  const k = (l: string) => c.filter((x) => x.language === l).map((x) => x.keyword)
  assert.deepEqual(k('fr'), ['agence web casablanca', 'agence web à casablanca', 'agence web casablanca prix', 'devis agence web casablanca', 'agence web casa'])
  assert.ok(k('en').includes('web agency in casablanca'))
  assert.ok(k('ar').includes('وكالة ويب في الدار البيضاء'))
  assert.equal(c.filter((x) => x.keywordType === 'primary').length, 3)
  assert.ok(c.some((x) => x.intent === 'transactional'))
  // aucune métrique dans un candidat : un candidat n'est jamais une mesure
  for (const x of c) assert.deepEqual(Object.keys(x).sort(), ['intent', 'keyword', 'keywordType', 'language', 'variant'])
})

test('recherche : aucune variante de ville inventée, langue absente ignorée, pas de doublon', () => {
  const c = researchCandidates({ fr: 'agence seo' }, { fr: 'Dakhla' }, 'dakhla')
  assert.equal(c.length, 4)
  assert.equal(new Set(c.map((x) => x.keyword)).size, c.length)
})

test('recherche : priorité aux services stratégiques dans les grandes villes', () => {
  assert.equal(researchPriority(true, 'casablanca', 0), 'P1')
  assert.equal(researchPriority(true, 'dakhla', 0), 'P2')
  assert.equal(researchPriority(false, 'rabat', 2), 'P2')
  assert.equal(researchPriority(false, 'rabat', 0), 'P3')
})
