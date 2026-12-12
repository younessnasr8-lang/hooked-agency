/**
 * Connexion des tests E2E au compte de test, avec double authentification.
 * Identifiants : variables QA_EMAIL / QA_PASSWORD / QA_TOTP_SECRET, sinon .secrets/local-accounts.env (hors Git,
 * généré par scripts/security/rotate-local-accounts.ts). Aucun mot de passe dans le code.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import type { APIRequestContext, Page } from '@playwright/test'

function secrets() {
  const env: Record<string, string> = {}
  try {
    for (const l of fs.readFileSync('.secrets/local-accounts.env', 'utf8').split('\n')) {
      const m = l.match(/^([A-Z0-9_]+)=(.*)$/)
      if (m) env[m[1]] = m[2]
    }
  } catch {
    /* fichier absent : variables d'environnement */
  }
  const email = process.env.QA_EMAIL || env.QA_EMAIL
  const password = process.env.QA_PASSWORD || env.QA_PASSWORD
  const totpSecret = process.env.QA_TOTP_SECRET || env.QA_TOTP_SECRET
  if (!email || !password) throw new Error('Identifiants de test absents : QA_EMAIL / QA_PASSWORD ou .secrets/local-accounts.env')
  return { email, password, totpSecret }
}
export const QA = secrets()

export function totp(secret: string, t = Date.now()): string {
  const alph = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
  let bits = ''
  for (const c of secret.toUpperCase()) bits += alph.indexOf(c).toString(2).padStart(5, '0')
  const key = Buffer.from((bits.match(/.{8}/g) ?? []).map((b) => parseInt(b, 2)))
  const ctr = Buffer.alloc(8)
  ctr.writeBigUInt64BE(BigInt(Math.floor(t / 30000)))
  const h = crypto.createHmac('sha1', key).update(ctr).digest()
  const o = h[h.length - 1] & 0xf
  return String((h.readUInt32BE(o) & 0x7fffffff) % 1e6).padStart(6, '0')
}
const nextWindow = () => new Promise((r) => setTimeout(r, 30000 - (Date.now() % 30000) + 300))

const H = (base: string) => ({ origin: base })

/** Connexion API (le contexte conserve les cookies payload-token et hooked-2fa). */
export async function apiLogin(request: APIRequestContext, base = 'http://localhost:3000') {
  const r = await request.post('/api/users/login', { data: { email: QA.email, password: QA.password }, headers: H(base) })
  if (!r.ok()) throw new Error(`Connexion refusée : ${r.status()}`)
  if (!QA.totpSecret) return r
  for (let i = 0; i < 3; i++) {
    const v = await request.post('/api/security/2fa/verify', { data: { code: totp(QA.totpSecret) }, headers: H(base) })
    if (v.ok()) return r
    await nextWindow() // code déjà utilisé dans cette fenêtre de 30 s (anti-rejeu)
  }
  throw new Error('Second facteur refusé')
}

/** Connexion par l'interface (écran de connexion puis écran de double authentification). */
export async function uiLogin(page: Page) {
  await page.goto('/admin/login')
  await page.fill('input[name=email]', QA.email)
  await page.fill('input[name=password]', QA.password)
  await page.click('button[type=submit]')
  if (!QA.totpSecret) return
  await page.waitForURL(/\/securite\/2fa/, { timeout: 60_000 })
  for (let i = 0; i < 3; i++) {
    await page.fill('#code', totp(QA.totpSecret))
    await page.click('button[type=submit]')
    const ok = await page.waitForURL(/\/admin(?!\/login)/, { timeout: 8_000 }).then(() => true).catch(() => false)
    if (ok) return
    await nextWindow()
  }
  throw new Error('Second facteur refusé (interface)')
}
