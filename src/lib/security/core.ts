/**
 * Socle de sécurité (sans dépendance externe) : IP client fiable derrière les proxys, limiteur partagé par le processus,
 * TOTP (RFC 6238), chiffrement des secrets au repos, signature des cookies et des webhooks.
 * Importable depuis le proxy Next (runtime Node) comme depuis Payload.
 */
import crypto from 'node:crypto'

// ---------- IP client ----------
/**
 * Ordre de confiance :
 * 1. TRUSTED_IP_HEADER (ex. « cf-connecting-ip » derrière Cloudflare, posé par Nginx après vérification des IP Cloudflare) ;
 * 2. X-Real-IP (posé par Nginx = $remote_addr, non falsifiable par le visiteur) ;
 * 3. dernière valeur de X-Forwarded-For (ajoutée par le dernier proxy) — jamais la première, inventable par le client.
 */
export function clientIp(get: (name: string) => string | null | undefined): string {
  const trusted = process.env.TRUSTED_IP_HEADER?.toLowerCase()
  const t = trusted ? get(trusted) : null
  if (t) return t.split(',')[0].trim()
  const real = get('x-real-ip')
  if (real) return real.trim()
  const xff = (get('x-forwarded-for') || '').split(',').map((x) => x.trim()).filter(Boolean)
  return xff[xff.length - 1] || 'local'
}

// ---------- Limiteur partagé (globalThis : commun au proxy et aux routes du même processus) ----------
type Bucket = number[]
const store = (): Map<string, Bucket> => {
  const g = globalThis as unknown as { __hookedRate?: Map<string, Bucket> }
  g.__hookedRate ??= new Map()
  return g.__hookedRate
}
/** Ajoute un événement et renvoie le nombre d'événements dans la fenêtre. */
export function hit(key: string, windowMs: number): number {
  const now = Date.now()
  const m = store()
  const list = (m.get(key) || []).filter((t) => now - t < windowMs)
  list.push(now)
  m.set(key, list)
  if (m.size > 20000) for (const [k, v] of m) if (!v.some((t) => now - t < windowMs)) m.delete(k)
  return list.length
}
export function count(key: string, windowMs: number): number {
  const now = Date.now()
  return (store().get(key) || []).filter((t) => now - t < windowMs).length
}
export function reset(key: string) {
  store().delete(key)
}

// ---------- Clés dérivées ----------
const master = () => {
  const s = process.env.PAYLOAD_SECRET
  if (!s) throw new Error('PAYLOAD_SECRET manquant')
  return s
}
const derive = (purpose: string) => crypto.createHash('sha256').update(`${master()}::${purpose}`).digest()

// ---------- Chiffrement au repos (AES-256-GCM) ----------
export function encryptSecret(plain: string): string {
  const iv = crypto.randomBytes(12)
  const c = crypto.createCipheriv('aes-256-gcm', derive('totp-at-rest'), iv)
  const enc = Buffer.concat([c.update(plain, 'utf8'), c.final()])
  return ['v1', iv.toString('base64url'), c.getAuthTag().toString('base64url'), enc.toString('base64url')].join('.')
}
export function decryptSecret(blob: string): string | null {
  try {
    const [v, iv, tag, enc] = blob.split('.')
    if (v !== 'v1') return null
    // Longueur d'étiquette imposée (16 octets) : une étiquette tronquée permettrait de forger un message.
    const authTag = Buffer.from(tag, 'base64url')
    if (authTag.length !== 16) return null
    const d = crypto.createDecipheriv('aes-256-gcm', derive('totp-at-rest'), Buffer.from(iv, 'base64url'), { authTagLength: 16 })
    d.setAuthTag(authTag)
    return Buffer.concat([d.update(Buffer.from(enc, 'base64url')), d.final()]).toString('utf8')
  } catch {
    return null
  }
}

/**
 * Chiffrement au repos pour un usage donné (clé dérivée distincte par usage : un secret chiffré pour une intégration
 * ne peut pas être déchiffré avec la clé d'un autre usage). Format « v1.iv.tag.data » (AES-256-GCM, étiquette 16 octets).
 */
export function encryptFor(purpose: string, plain: string): string {
  const iv = crypto.randomBytes(12)
  const c = crypto.createCipheriv('aes-256-gcm', derive(`at-rest::${purpose}`), iv)
  const enc = Buffer.concat([c.update(plain, 'utf8'), c.final()])
  return ['v1', iv.toString('base64url'), c.getAuthTag().toString('base64url'), enc.toString('base64url')].join('.')
}
export function decryptFor(purpose: string, blob: string | null | undefined): string | null {
  if (!blob) return null
  try {
    const [v, iv, tag, enc] = blob.split('.')
    if (v !== 'v1') return null
    const authTag = Buffer.from(tag, 'base64url')
    if (authTag.length !== 16) return null
    const d = crypto.createDecipheriv('aes-256-gcm', derive(`at-rest::${purpose}`), Buffer.from(iv, 'base64url'), { authTagLength: 16 })
    d.setAuthTag(authTag)
    return Buffer.concat([d.update(Buffer.from(enc, 'base64url')), d.final()]).toString('utf8')
  } catch {
    return null
  }
}
/** Signature HMAC-SHA256 (base64url) avec une clé dérivée propre à l'usage. */
export function signFor(purpose: string, value: string): string {
  return crypto.createHmac('sha256', derive(`hmac::${purpose}`)).update(value).digest('base64url')
}
export function safeEqual(a: string, b: string): boolean {
  const A = Buffer.from(a)
  const B = Buffer.from(b)
  return A.length === B.length && crypto.timingSafeEqual(A, B)
}

// ---------- TOTP ----------
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
export function newTotpSecret(): string {
  const bytes = crypto.randomBytes(20)
  let bits = ''
  for (const b of bytes) bits += b.toString(2).padStart(8, '0')
  return (bits.match(/.{1,5}/g) || []).map((c) => B32[parseInt(c.padEnd(5, '0'), 2)]).join('')
}
function b32decode(s: string): Buffer {
  let bits = ''
  for (const c of s.replace(/=+$/, '').toUpperCase()) {
    const i = B32.indexOf(c)
    if (i < 0) continue
    bits += i.toString(2).padStart(5, '0')
  }
  return Buffer.from((bits.match(/.{8}/g) || []).map((b) => parseInt(b, 2)))
}
export function totpAt(secret: string, step: number): string {
  const ctr = Buffer.alloc(8)
  ctr.writeBigUInt64BE(BigInt(step))
  const h = crypto.createHmac('sha1', b32decode(secret)).update(ctr).digest()
  const o = h[h.length - 1] & 0xf
  return String((h.readUInt32BE(o) & 0x7fffffff) % 1_000_000).padStart(6, '0')
}
/** Vérifie un code (fenêtre ±1 pas de 30 s). Renvoie le pas utilisé (anti-rejeu) ou null. */
export function verifyTotp(secret: string, code: string, now = Date.now()): number | null {
  const c = (code || '').replace(/\s+/g, '')
  if (!/^\d{6}$/.test(c)) return null
  const step = Math.floor(now / 30000)
  for (const s of [step, step - 1, step + 1]) {
    const exp = totpAt(secret, s)
    if (crypto.timingSafeEqual(Buffer.from(exp), Buffer.from(c))) return s
  }
  return null
}
export const otpauthUri = (secret: string, account: string) =>
  `otpauth://totp/${encodeURIComponent(`Hooked OS:${account}`)}?secret=${secret}&issuer=${encodeURIComponent('Hooked OS')}&algorithm=SHA1&digits=6&period=30`

export const hashRecovery = (code: string) =>
  crypto.createHmac('sha256', derive('recovery')).update(code.replace(/[\s-]/g, '').toUpperCase()).digest('hex')
export const newRecoveryCodes = () =>
  Array.from({ length: 8 }, () => {
    const r = crypto.randomBytes(5).toString('hex').toUpperCase()
    return `${r.slice(0, 5)}-${r.slice(5)}`
  })

// ---------- Cookie « second facteur validé » (lié à la session Payload) ----------
export const TFA_COOKIE = 'hooked-2fa'
export const TFA_TTL_S = 12 * 60 * 60
export function signTfa(userId: string | number, sid: string, exp = Math.floor(Date.now() / 1000) + TFA_TTL_S): string {
  const body = `${userId}.${sid}.${exp}`
  const mac = crypto.createHmac('sha256', derive('2fa-cookie')).update(body).digest('base64url')
  return `${Buffer.from(body).toString('base64url')}.${mac}`
}
export function verifyTfa(cookie: string | undefined, userId: string | number, sid: string): boolean {
  if (!cookie) return false
  const [b, mac] = cookie.split('.')
  if (!b || !mac) return false
  const body = Buffer.from(b, 'base64url').toString()
  const exp = crypto.createHmac('sha256', derive('2fa-cookie')).update(body).digest('base64url')
  if (exp.length !== mac.length || !crypto.timingSafeEqual(Buffer.from(exp), Buffer.from(mac))) return false
  const [u, s, e] = body.split('.')
  return u === String(userId) && s === sid && Number(e) > Date.now() / 1000
}

// ---------- Jeton Payload (HS256) : vérification sans base de données ----------
export type TokenClaims = { id: number | string; sid?: string; roles?: string[]; twoFactorEnabled?: boolean; exp?: number; collection?: string; email?: string }
export function verifyPayloadToken(token: string | undefined): TokenClaims | null {
  if (!token) return null
  const parts = token.split('.')
  if (parts.length !== 3) return null
  try {
    const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString())
    if (header.alg !== 'HS256') return null
    const key = crypto.createHash('sha256').update(master()).digest('hex').slice(0, 32)
    const mac = crypto.createHmac('sha256', key).update(`${parts[0]}.${parts[1]}`).digest()
    const sig = Buffer.from(parts[2], 'base64url')
    if (sig.length !== mac.length || !crypto.timingSafeEqual(sig, mac)) return null
    const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString()) as TokenClaims
    if (claims.exp && claims.exp < Date.now() / 1000) return null
    return claims
  } catch {
    return null
  }
}

/** Rôles pour lesquels la double authentification est obligatoire. */
export const TFA_REQUIRED_ROLES = ['super-admin', 'admin']
export const tfaEnforced = () => process.env.ADMIN_2FA_REQUIRED !== 'false'
export const tfaRequiredFor = (c: TokenClaims) =>
  tfaEnforced() && (c.twoFactorEnabled === true || (c.roles || []).some((r) => TFA_REQUIRED_ROLES.includes(r)))

// ---------- Signature des webhooks sortants ----------
/** En-têtes à joindre : X-Hooked-Timestamp, X-Hooked-Signature = HMAC-SHA256(secret, `${ts}.${corps}`). */
export function signWebhook(body: string): Record<string, string> {
  const secret = process.env.WEBHOOK_SIGNING_SECRET
  if (!secret) return {}
  const ts = String(Math.floor(Date.now() / 1000))
  const sig = crypto.createHmac('sha256', secret).update(`${ts}.${body}`).digest('hex')
  return { 'x-hooked-timestamp': ts, 'x-hooked-signature': `sha256=${sig}` }
}
/** Vérification côté récepteur (fenêtre de 5 min contre le rejeu). */
export function verifyWebhook(body: string, ts: string, signature: string, secret: string, now = Date.now()): boolean {
  if (!ts || !signature || Math.abs(now / 1000 - Number(ts)) > 300) return false
  const exp = `sha256=${crypto.createHmac('sha256', secret).update(`${ts}.${body}`).digest('hex')}`
  return exp.length === signature.length && crypto.timingSafeEqual(Buffer.from(exp), Buffer.from(signature))
}

// ---------- Neutralisation des formules (exports CSV / Excel) ----------
/** OWASP CSV injection : préfixe « ' » devant = + - @ tabulation retour chariot. */
export const neutralizeFormula = (v: unknown): unknown =>
  typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? `'${v}` : v
/** Inverse à l'import : retire le préfixe ajouté à l'export. */
export const unneutralizeFormula = (v: unknown): unknown =>
  typeof v === 'string' && /^'[=+\-@\t\r]/.test(v) ? v.slice(1) : v

// ---------- Archives .xlsx : inspection avant décompression ----------
const ZIP_MAX_ENTRIES = 2000
const ZIP_MAX_UNCOMPRESSED = 60 * 1024 * 1024
const ZIP_MAX_RATIO = 150

/** Lit le répertoire central d'une archive .xlsx (sans la décompresser) et refuse les archives dangereuses. */
export function inspectZip(buf: Buffer) {
  if (buf.length < 22 || buf.readUInt32LE(0) !== 0x04034b50) throw new Error('Fichier Excel invalide (archive .xlsx attendue)')
  let eocd = -1
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break }
  if (eocd < 0) throw new Error('Fichier Excel invalide ou corrompu')
  const entries = buf.readUInt16LE(eocd + 10)
  let off = buf.readUInt32LE(eocd + 16)
  if (entries > ZIP_MAX_ENTRIES) throw new Error('Archive refusée : trop de fichiers internes')
  let total = 0
  for (let n = 0; n < entries; n++) {
    if (off + 46 > buf.length || buf.readUInt32LE(off) !== 0x02014b50) throw new Error('Fichier Excel invalide ou corrompu')
    const comp = buf.readUInt32LE(off + 20)
    const size = buf.readUInt32LE(off + 24)
    const nameLen = buf.readUInt16LE(off + 28)
    const name = buf.subarray(off + 46, off + 46 + nameLen).toString()
    if (name.includes('..') || name.startsWith('/')) throw new Error('Archive refusée : chemin interne suspect')
    if (size === 0xffffffff || comp === 0xffffffff) throw new Error('Archive refusée : format ZIP64 non accepté')
    if (comp > 0 && size / comp > ZIP_MAX_RATIO && size > 1024 * 1024) throw new Error('Archive refusée : taux de compression anormal')
    total += size
    off += 46 + nameLen + buf.readUInt16LE(off + 30) + buf.readUInt16LE(off + 32)
  }
  if (total > ZIP_MAX_UNCOMPRESSED) throw new Error('Archive refusée : contenu décompressé trop volumineux')
}

