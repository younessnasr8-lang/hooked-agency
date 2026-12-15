import assert from 'node:assert/strict'
import test from 'node:test'
import { defaultDictionary } from '../../src/i18n/dictionaries'
import { UI_TEXT_BUCKETS, localizedColumns } from '../../src/globals/UiTexts'

/**
 * PostgreSQL refuse une fonction à plus de 100 arguments : au-delà d'environ 95 colonnes localisées dans un même
 * formulaire « Textes du site », la lecture échoue (page 404 dans Hooked OS, API 500). Marge de sécurité : 90.
 */
test('chaque formulaire « Textes du site » reste sous la limite de colonnes de PostgreSQL', () => {
  for (const b of UI_TEXT_BUCKETS) {
    const n = localizedColumns(b.groups)
    assert.ok(n <= 90, `${b.slug} : ${n} colonnes localisées (maximum 90) — répartir ses groupes dans un autre formulaire`)
  }
})

test('chaque groupe du dictionnaire appartient à un seul formulaire', () => {
  const groups = Object.keys(defaultDictionary('fr'))
  for (const g of groups) assert.equal(UI_TEXT_BUCKETS.filter((b) => b.groups.includes(g)).length, 1, `groupe ${g}`)
})
