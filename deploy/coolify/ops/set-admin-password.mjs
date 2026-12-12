// Définit le mot de passe d'un compte Hooked OS DEPUIS LE CONTENEUR de l'application (image de production).
// Saisie masquée ; rien n'est affiché ni enregistré. Sessions révoquées, verrou levé, 2FA à réenrôler.
// Même format que Payload : pbkdf2-sha256 600 000 itérations, clé 32 octets, sel de 32 octets en hexadécimal.
//   docker exec -it <conteneur-app> node /app/ops/set-admin-password.mjs      (ou : hooked admin-password <env>)
import crypto from 'node:crypto'
import readline from 'node:readline'
import { createRequire } from 'node:module'

const require = createRequire('/app/package.json')
const { Client } = require('pg')

function ask(q, hidden = false) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true })
    if (hidden) rl._writeToOutput = (s) => { if (s.startsWith(q)) process.stdout.write(q) }
    rl.question(q, (a) => {
      rl.close()
      if (hidden) process.stdout.write('\n')
      resolve(a.trim())
    })
  })
}
if (!process.stdin.isTTY) {
  console.error('Terminal interactif requis : docker exec -it …')
  process.exit(1)
}
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL absent du conteneur.')
  process.exit(1)
}
const db = new Client({ connectionString: process.env.DATABASE_URL })
await db.connect()
const email = (await ask('E-mail du compte : ')).toLowerCase()
const u = await db.query('select id, email from users where lower(email) = $1', [email])
if (!u.rowCount) {
  console.error('Compte introuvable.')
  process.exit(1)
}
const pw = await ask('Nouveau mot de passe (14 caractères minimum, non affiché) : ', true)
const pw2 = await ask('Confirmer : ', true)
if (pw !== pw2) {
  console.error('Les mots de passe diffèrent.')
  process.exit(1)
}
if (pw.length < 14 || !/[a-z]/.test(pw) || !/[A-Z]/.test(pw) || !/\d/.test(pw)) {
  console.error('Mot de passe trop faible : 14 caractères minimum, majuscule, minuscule et chiffre.')
  process.exit(1)
}
const salt = crypto.randomBytes(32).toString('hex')
const hash = 'pbkdf2-sha256-v1:' + crypto.pbkdf2Sync(pw, salt, 600000, 32, 'sha256').toString('hex')
const id = u.rows[0].id
await db.query('begin')
await db.query(
  `update users set hash = $1, salt = $2, login_attempts = 0, lock_until = null, two_factor_enabled = false,
   two_factor_secret = null, two_factor_pending = null, two_factor_recovery = '[]'::jsonb, two_factor_last_step = null,
   updated_at = now() where id = $3`,
  [hash, salt, id],
)
await db.query('delete from users_sessions where _parent_id = $1', [id])
await db.query(
  `insert into security_events (type, severity, summary, user_id, email, updated_at, created_at)
   values ('password-changed', 'warning', $1, $2, $3, now(), now())`,
  [`Mot de passe défini sur le serveur pour ${u.rows[0].email} (2FA à réenrôler)`, id, u.rows[0].email],
)
await db.query('commit')
await db.end()
console.log(`Mot de passe défini pour ${u.rows[0].email}. Sessions révoquées. Double authentification à configurer à la prochaine connexion.`)
