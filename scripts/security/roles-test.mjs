/**
 * Test des permissions (moindre privilège) — BASE ISOLÉE UNIQUEMENT (localhost).
 * Crée des comptes de test par rôle (mot de passe aléatoire à chaque exécution), vérifie chaque action et chaque API.
 * Identifiants admin : .secrets/local-accounts.env (rotate-local-accounts.ts). Double authentification gérée.
 * Usage : BASE_URL=http://localhost:3000 node scripts/security/roles-test.mjs
 */
import crypto from 'node:crypto'
import fs from 'node:fs'

const B = process.env.BASE_URL || 'http://localhost:3000'
if (!/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(B)) throw new Error('localhost uniquement')
const SEC = Object.fromEntries(fs.readFileSync('.secrets/local-accounts.env', 'utf8').split('\n').map((l) => l.match(/^([A-Z0-9_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2]]))
const O = { origin: B, 'content-type': 'application/json' }
const totp = (secret, t = Date.now()) => {
  const a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
  let bits = ''
  for (const c of secret) bits += a.indexOf(c).toString(2).padStart(5, '0')
  const key = Buffer.from(bits.match(/.{8}/g).map((b) => parseInt(b, 2)))
  const ctr = Buffer.alloc(8)
  ctr.writeBigUInt64BE(BigInt(Math.floor(t / 30000)))
  const h = crypto.createHmac('sha1', key).update(ctr).digest()
  const o = h[h.length - 1] & 0xf
  return String((h.readUInt32BE(o) & 0x7fffffff) % 1e6).padStart(6, '0')
}
const wait = () => new Promise((r) => setTimeout(r, 30000 - (Date.now() % 30000) + 300))
/** Connexion ; enrôle la 2FA si nécessaire ; renvoie l'en-tête cookie complet. */
async function login(email, password, secret) {
  const r = await fetch(`${B}/api/users/login`, { method: 'POST', headers: O, body: JSON.stringify({ email, password }) })
  const token = (await r.json()).token
  if (!token) throw new Error(`connexion ${email} : ${r.status}`)
  let cookie = `payload-token=${token}`
  const st = await (await fetch(`${B}/api/security/2fa/status`, { headers: { ...O, cookie } })).json()
  if (!st.required || st.verified) return { cookie, secret }
  if (!st.enabled) {
    const s = await (await fetch(`${B}/api/security/2fa/setup`, { method: 'POST', headers: { ...O, cookie } })).json()
    secret = s.secret
  }
  for (let i = 0; i < 3; i++) {
    const v = await fetch(`${B}/api/security/2fa/verify`, { method: 'POST', headers: { ...O, cookie }, body: JSON.stringify({ code: totp(secret) }) })
    const m = (v.headers.get('set-cookie') || '').match(/hooked-2fa=([^;]+)/)
    if (v.ok && m) return { cookie: `${cookie}; hooked-2fa=${m[1]}`, secret }
    await wait()
  }
  throw new Error(`2FA ${email}`)
}

const admin = await login(SEC.QA_EMAIL, SEC.QA_PASSWORD, SEC.QA_TOTP_SECRET)
const superA = await login(SEC.ADMIN_EMAIL, SEC.ADMIN_PASSWORD, process.env.SUPER_TOTP_SECRET || SEC.SUPER_TOTP_SECRET_QA)
const pw = 'Role-' + crypto.randomBytes(12).toString('base64url')
const ROLES = ['editor', 'translator', 'analyst', 'sales', 'seo']
for (const r of ROLES) {
  const email = `role-${r}@hooked.local`
  const f = await (await fetch(`${B}/api/users?where[email][equals]=${email}`, { headers: { ...O, cookie: admin.cookie } })).json()
  const id = f.docs?.[0]?.id
  if (id) await fetch(`${B}/api/users/${id}`, { method: 'PATCH', headers: { ...O, cookie: admin.cookie }, body: JSON.stringify({ password: pw, roles: [r], loginAttempts: 0, lockUntil: null }) })
  else await fetch(`${B}/api/users`, { method: 'POST', headers: { ...O, cookie: admin.cookie }, body: JSON.stringify({ email, password: pw, roles: [r], name: r }) })
}
const ck = { admin: admin.cookie, super: superA.cookie }
for (const r of ROLES) ck[r] = (await login(`role-${r}@hooked.local`, pw)).cookie
const res = []
const check = async (label, role, method, path, body, expectOk) => {
  const r = await fetch(`${B}${path}`, { method, headers: { ...O, cookie: ck[role] }, body: body ? JSON.stringify(body) : undefined })
  const ok = r.status >= 200 && r.status < 300
  res.push({ ok: ok === expectOk, line: `${ok === expectOk ? '✔' : '✘'} ${role.padEnd(10)} ${label.padEnd(56)} → ${r.status} (attendu ${expectOk ? 'autorisé' : 'refusé'})` })
}
const draftSvc = (await (await fetch(`${B}/api/services?where[_status][equals]=draft&draft=true&limit=1&depth=0`, { headers: { ...O, cookie: admin.cookie } })).json()).docs[0].id
const anyLead = (await (await fetch(`${B}/api/leads?limit=1&depth=0`, { headers: { ...O, cookie: admin.cookie } })).json()).docs?.[0]?.id
const qaId = (await (await fetch(`${B}/api/users?where[email][equals]=${SEC.QA_EMAIL}`, { headers: { ...O, cookie: admin.cookie } })).json()).docs[0].id
// Contenus
await check('modifier un service en brouillon', 'translator', 'PATCH', `/api/services/${draftSvc}?draft=true&locale=en`, { cardDescription: 'Draft test translator.', _status: 'draft' }, true)
await check('publier un service', 'translator', 'PATCH', `/api/services/${draftSvc}?locale=en`, { _status: 'published' }, false)
await check('modifier un service', 'analyst', 'PATCH', `/api/services/${draftSvc}?draft=true`, { _status: 'draft' }, false)
await check('modifier un service', 'sales', 'PATCH', `/api/services/${draftSvc}?draft=true`, { _status: 'draft' }, false)
// CRM
await check('lire les leads', 'sales', 'GET', '/api/leads?limit=1', null, true)
await check('lire les leads', 'analyst', 'GET', '/api/leads?limit=1', null, true)
await check('lire les leads', 'editor', 'GET', '/api/leads?limit=1', null, false)
await check('lire les leads', 'translator', 'GET', '/api/leads?limit=1', null, false)
await check('lire les leads', 'seo', 'GET', '/api/leads?limit=1', null, false)
if (anyLead) {
  await check('modifier un lead', 'analyst', 'PATCH', `/api/leads/${anyLead}`, { nextAction: 'test' }, false)
  await check('supprimer un lead', 'sales', 'DELETE', `/api/leads/${anyLead}`, null, false)
}
// Réglages
await check('modifier les menus (brouillon)', 'editor', 'POST', '/api/globals/navigation?draft=true', { _status: 'draft' }, true)
await check('modifier les menus', 'translator', 'POST', '/api/globals/navigation?draft=true', { _status: 'draft' }, false)
await check('modifier les textes du site (brouillon)', 'translator', 'POST', '/api/globals/ui-texts?draft=true&locale=ar', { _status: 'draft' }, true)
await check('modifier les paramètres du site', 'seo', 'POST', '/api/globals/site-settings', {}, false)
await check('modifier les paramètres du site', 'admin', 'POST', '/api/globals/site-settings', {}, true)
await check('créer une redirection', 'translator', 'POST', '/api/redirects', { from: '/fr/zz-role-test', to: '/fr' }, false)
await check('redirection vers un domaine externe', 'admin', 'POST', '/api/redirects', { from: '/fr/zz-role-test-ext', to: 'https://evil.example/x' }, false)
// SEO en masse, traductions, import / export
await check('SEO en masse : simulation', 'analyst', 'POST', '/api/seo-bulk/run', { collection: 'services', ids: [draftSvc], action: 'meta', locales: ['fr'] }, true)
await check('SEO en masse : application', 'editor', 'POST', '/api/seo-bulk/run', { collection: 'services', ids: [draftSvc], action: 'meta', locales: ['fr'], apply: true }, false)
await check('SEO en masse : application', 'translator', 'POST', '/api/seo-bulk/run', { collection: 'services', ids: [draftSvc], action: 'meta', locales: ['fr'], apply: true }, false)
await check('SEO en masse : rapport', 'sales', 'POST', '/api/seo-bulk/run', { collection: 'services', ids: [draftSvc], action: 'audit', locales: ['fr'] }, false)
await check('traductions : état', 'translator', 'GET', '/api/translation/status?collection=service-categories', null, true)
await check('traductions : état', 'sales', 'GET', '/api/translation/status?collection=service-categories', null, false)
await check('traductions : initialisation', 'translator', 'POST', '/api/translation/baseline', {}, false)
await check('import : application', 'translator', 'POST', '/api/content/import', { collection: 'faqs', filename: 'x.csv', data: '', apply: true }, false)
await check('export Excel', 'analyst', 'GET', '/api/content/export?collection=faqs&format=csv', null, true)
await check('export Excel', 'sales', 'GET', '/api/content/export?collection=faqs&format=csv', null, false)
await check('export des mots-clés', 'translator', 'GET', '/api/keywords/export', null, false)
// Utilisateurs et sécurité
await check('créer un utilisateur', 'seo', 'POST', '/api/users', { email: 'x@hooked.local', password: pw, roles: ['admin'] }, false)
await check('lire la liste des utilisateurs', 'editor', 'GET', `/api/users/${qaId}`, null, false)
await check('s\'attribuer le rôle super-admin', 'admin', 'PATCH', `/api/users/${qaId}`, { roles: ['admin', 'super-admin'] }, false)
await check('Security Center (vue d\'ensemble)', 'admin', 'GET', '/api/security/overview', null, false)
await check('Security Center (vue d\'ensemble)', 'super', 'GET', '/api/security/overview', null, true)
await check('journal de sécurité', 'admin', 'GET', '/api/security-events?limit=1', null, false)
await check('journal de sécurité', 'super', 'GET', '/api/security-events?limit=1', null, true)
await check('supprimer un événement du journal', 'super', 'DELETE', '/api/security-events?where[id][exists]=true', null, false)
await check('révoquer les sessions d\'un autre compte', 'admin', 'POST', '/api/security/sessions/revoke', { userId: 1 }, false)
await check('réinitialiser la 2FA d\'un autre compte', 'admin', 'POST', '/api/security/2fa/reset', { userId: qaId }, false)
await check('journal des automatisations', 'analyst', 'GET', '/api/automation-logs?limit=1', null, true)
await check('tâches planifiées', 'sales', 'GET', '/api/payload-jobs?limit=1', null, false)
await check('créer une catégorie de services', 'editor', 'POST', '/api/service-categories', { name: 'Test rôle', key: 'test-role' }, true)
await check('supprimer une catégorie', 'editor', 'DELETE', '/api/service-categories?where[key][equals]=test-role', null, false)
await check('supprimer une catégorie', 'admin', 'DELETE', '/api/service-categories?where[key][equals]=test-role', null, true)
console.log(res.map((r) => r.line).join('\n'))
const pass = res.filter((r) => r.ok).length
console.log(`${pass}/${res.length} conformes`)
fs.mkdirSync('reports/security', { recursive: true })
fs.writeFileSync('reports/security/roles-results.json', JSON.stringify({ date: new Date().toISOString(), pass, total: res.length, results: res }, null, 1))
if (superA.secret && superA.secret !== (process.env.SUPER_TOTP_SECRET || SEC.SUPER_TOTP_SECRET_QA)) fs.appendFileSync('.secrets/local-accounts.env', `# QA uniquement (hooked_qa) — enrôlé par roles-test.mjs\nSUPER_TOTP_SECRET_QA=${superA.secret}\n`)
