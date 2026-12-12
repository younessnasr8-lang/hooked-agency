/**
 * Rotation des identifiants exposés : comptes locaux (@hooked.local) dont le mot de passe figure dans l'historique Git
 * (tests E2E) ou dans des journaux. Pour chaque compte : nouveau mot de passe aléatoire, sessions révoquées, verrou levé.
 * Le compte de test (QA_EMAIL, défaut qa@hooked.local) reçoit aussi un secret TOTP (double authentification active).
 * Les nouveaux identifiants sont écrits dans .secrets/local-accounts.env (hors Git, chmod 600) — jamais affichés.
 *
 * Simulation par défaut : npx tsx scripts/security/rotate-local-accounts.ts
 * Application        : npx tsx scripts/security/rotate-local-accounts.ts --apply
 * Ne supprime aucun compte.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { encryptSecret, newTotpSecret } from '../../src/lib/security/core'
import { logSecurityEvent } from '../../src/lib/security/events'

const apply = process.argv.includes('--apply')
const qaEmail = process.env.QA_EMAIL || 'qa@hooked.local'
const payload = await getPayload({ config })
const users = (await payload.find({ collection: 'users', where: { email: { like: '@hooked.local' } }, limit: 200, depth: 0, overrideAccess: true })).docs as unknown as { id: number; email: string; roles?: string[] }[]
const targets = users.filter((u) => u.email.endsWith('@hooked.local'))
console.log(`${targets.length} compte(s) local(aux) : ${targets.map((u) => `${u.email} [${(u.roles ?? []).join(',')}]`).join(' · ')}`)
if (!apply) {
  console.log('Simulation : rien n\'a été modifié. Relancer avec --apply.')
  process.exit(0)
}
const lines = [`# Généré le ${new Date().toISOString()} par scripts/security/rotate-local-accounts.ts — NE PAS COMMITER`, `# Base : ${(process.env.DATABASE_URL || '').replace(/\/\/[^@]*@/, '//***@')}`]
for (const u of targets) {
  const password = crypto.randomBytes(18).toString('base64url')
  const data: Record<string, unknown> = { password, loginAttempts: 0, lockUntil: null }
  let totp: string | undefined
  if (u.email === qaEmail) {
    totp = newTotpSecret()
    Object.assign(data, { twoFactorSecret: encryptSecret(totp), twoFactorPending: null, twoFactorEnabled: true, twoFactorRecovery: [], twoFactorLastStep: null })
  }
  await payload.update({ collection: 'users', id: u.id, data: data as never, overrideAccess: true })
  const full = (await payload.db.findOne({ collection: 'users', where: { id: { equals: u.id } } })) as Record<string, unknown>
  await payload.db.updateOne({ collection: 'users', id: u.id, data: { ...full, sessions: [], updatedAt: null } as never, returning: false })
  await logSecurityEvent(payload, { type: 'session-revoked', severity: 'warning', summary: `Rotation : mot de passe changé et sessions révoquées pour ${u.email}`, email: u.email, sync: true })
  const key = u.email.split('@')[0].replace(/[^a-z0-9]/gi, '_').toUpperCase()
  lines.push(`${key}_EMAIL=${u.email}`, `${key}_PASSWORD=${password}`)
  if (u.email === qaEmail) lines.push(`QA_EMAIL=${u.email}`, `QA_PASSWORD=${password}`, `QA_TOTP_SECRET=${totp}`)
  console.log(`✔ ${u.email} : mot de passe changé, sessions révoquées${totp ? ', double authentification active' : ''}`)
}
fs.mkdirSync('.secrets', { recursive: true, mode: 0o700 })
fs.writeFileSync('.secrets/local-accounts.env', lines.join('\n') + '\n', { mode: 0o600 })
console.log('Identifiants écrits dans .secrets/local-accounts.env (chmod 600, ignoré par Git).')
process.exit(0)
