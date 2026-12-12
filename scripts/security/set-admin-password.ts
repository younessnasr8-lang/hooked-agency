/**
 * Définit le mot de passe d'un compte Hooked OS SUR LE SERVEUR (saisie masquée, rien n'est affiché ni enregistré).
 * Révoque les sessions, lève le verrou et réinitialise la 2FA (réenrôlement obligatoire à la connexion suivante).
 * Usage (VPS) :
 *   docker compose --env-file .env.production --profile tools run --rm -it seed npx tsx scripts/security/set-admin-password.ts
 */
import readline from 'node:readline'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { logSecurityEvent } from '../../src/lib/security/events'

function ask(q: string, hidden = false): Promise<string> {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true })
    if (hidden) {
      const w = (rl as unknown as { _writeToOutput: (s: string) => void })
      w._writeToOutput = (s: string) => {
        if (s.startsWith(q)) process.stdout.write(q)
      }
    }
    rl.question(q, (a) => {
      rl.close()
      if (hidden) process.stdout.write('\n')
      resolve(a.trim())
    })
  })
}

if (!process.stdin.isTTY) {
  console.error('Terminal interactif requis (docker compose run --rm -it …).')
  process.exit(1)
}
const payload = await getPayload({ config })
const email = (await ask('E-mail du compte : ')).toLowerCase()
const found = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1, overrideAccess: true, depth: 0 })
const user = found.docs[0] as unknown as { id: number; email: string; roles?: string[] } | undefined
if (!user) {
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
await payload.update({
  collection: 'users',
  id: user.id,
  overrideAccess: true,
  data: { password: pw, loginAttempts: 0, lockUntil: null, twoFactorEnabled: false, twoFactorSecret: null, twoFactorPending: null, twoFactorRecovery: [], twoFactorLastStep: null } as never,
})
// Révocation des sessions (même méthode que rotate-local-accounts.ts)
const full = (await payload.db.findOne({ collection: 'users', where: { id: { equals: user.id } } })) as Record<string, unknown>
await payload.db.updateOne({ collection: 'users', id: user.id, data: { ...full, sessions: [], updatedAt: null } as never, returning: false })
await logSecurityEvent(payload, { type: 'password-changed', severity: 'warning', summary: `Mot de passe défini sur le serveur pour ${user.email} (2FA à réenrôler)`, user: user.id, email: user.email, sync: true })
console.log(`Mot de passe défini pour ${user.email}. Sessions révoquées. Double authentification à configurer à la prochaine connexion.`)
process.exit(0)
