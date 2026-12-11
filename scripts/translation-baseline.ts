/**
 * Initialise le suivi des traductions humaines existantes (Mémoire de traduction) : à lancer une fois par base
 * (développement, staging, production). N'écrit que dans la collection « translation-memory » ; aucun contenu modifié.
 * Usage : npx tsx scripts/translation-baseline.ts
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { baseline, logAutomation } from '../src/lib/translationMemory'

const payload = await getPayload({ config })
const t0 = Date.now()
const n = await baseline(payload)
await logAutomation(payload, { type: 'translation', action: 'Initialisation du suivi (script)', mode: 'application', status: 'ok', counts: { champs: n } })
console.log(`✔ ${n} champs traduits suivis en ${Math.round((Date.now() - t0) / 1000)} s`)
process.exit(0)
