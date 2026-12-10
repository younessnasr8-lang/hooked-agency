/** Test unitaire de l'analyse des réponses IA (mention, citation, rang). Usage : npx tsx scripts/test-geo-analyse.ts */
import assert from 'node:assert/strict'
import { analyseAnswer } from '../src/lib/intelligence/geo'

const a = analyseAnswer(
  'Voici des agences :\n1. Agence A\n2. Hooked Agency — Casablanca\n3. Agence C',
  ['https://example.com'],
)
assert.deepEqual(a, { mentioned: true, cited: false, rank: 2 })
const b = analyseAnswer('Je recommande Agence A et Agence B.', [
  'https://hookeddigitalagency.com/fr/agence-seo',
])
assert.deepEqual(b, { mentioned: false, cited: true, rank: undefined })
const c = analyseAnswer('- Agence X\n- Agence Y', [])
assert.equal(c.mentioned, false)
console.log('✔ analyse des réponses IA : 3 cas OK')
