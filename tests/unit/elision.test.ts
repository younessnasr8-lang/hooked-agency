import assert from 'node:assert/strict'
import test from 'node:test'
import { deVille } from '../../src/i18n/elision'
import { defaultDictionary } from '../../src/i18n/dictionaries'

test('« de » + ville : élision devant une voyelle uniquement', () => {
  assert.equal(deVille('Agadir'), 'd’Agadir')
  assert.equal(deVille('Essaouira'), 'd’Essaouira')
  assert.equal(deVille('Oujda'), 'd’Oujda')
  assert.equal(deVille('Rabat'), 'de Rabat')
  assert.equal(deVille('Casablanca'), 'de Casablanca')
  assert.equal(deVille('Mohammedia'), 'de Mohammedia')
})

test('les titres des pages villes utilisent l’élision', () => {
  const s = JSON.stringify(defaultDictionary, (_k, v) => (typeof v === 'function' ? v('Agadir') : v))
  assert.ok(!/\bde Agadir\b/.test(s), 'aucun « de Agadir » dans le dictionnaire FR')
})
