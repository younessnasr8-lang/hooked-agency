/**
 * Tests de sécurité contrôlés (OWASP Top 10, API Top 10, ASVS niveau 2) — À LANCER UNIQUEMENT SUR LA BASE ISOLÉE.
 * Aucune donnée réelle n'est visée ; les comptes de test sont créés dans hooked_qa.
 *
 * Usage : BASE_URL=http://localhost:3000 QA_EMAIL=qa@hooked.local QA_PASSWORD=… [QA_TOTP_SECRET=…] node scripts/security-tests.mjs
 * Sortie : reports/security/tests-results.json (preuves reproductibles : requête, statut, extrait de réponse).
 */
import fs from 'node:fs'
import crypto from 'node:crypto'

const B = process.env.BASE_URL || 'http://localhost:3000'
if (!/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(B)) {
  console.error('Refus : ces tests ne visent que localhost (base isolée).')
  process.exit(2)
}
const ORIGIN = { origin: B }
const results = []
const rec = (id, owasp, name, ok, evidence, severityIfFail = 'moyenne') =>
  results.push({ id, owasp, name, result: ok ? 'PASS' : 'FAIL', severityIfFail, evidence })
const req = async (path, opt = {}) => {
  const r = await fetch(B + path, { redirect: 'manual', ...opt, headers: { ...(opt.headers || {}) } })
  let text = ''
  try {
    text = await r.text()
  } catch {}
  return { status: r.status, headers: r.headers, text, json: (() => { try { return JSON.parse(text) } catch { return null } })() }
}
const short = (t, n = 160) => (t || '').replace(/\s+/g, ' ').slice(0, n)

// TOTP (RFC 6238) pour les comptes protégés par double authentification
function totp(secretB32, t = Date.now()) {
  const alph = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
  let bits = ''
  for (const c of secretB32.replace(/=+$/, '').toUpperCase()) bits += alph.indexOf(c).toString(2).padStart(5, '0')
  const key = Buffer.from(bits.match(/.{8}/g).map((b) => parseInt(b, 2)))
  const ctr = Buffer.alloc(8)
  ctr.writeBigUInt64BE(BigInt(Math.floor(t / 30000)))
  const h = crypto.createHmac('sha1', key).update(ctr).digest()
  const o = h[h.length - 1] & 0xf
  return String(((h.readUInt32BE(o) & 0x7fffffff) % 1e6)).padStart(6, '0')
}

async function login(email, password, totpSecret) {
  const r = await req('/api/users/login', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email, password }) })
  const token = r.json?.token
  if (!token) return { token: null, cookie: '', status: r.status, body: r.text }
  let cookie = `payload-token=${token}`
  // Double authentification (si activée sur le serveur) : nouvel essai à la fenêtre suivante si le code vient d'être utilisé
  const probe = await req('/api/security/2fa/status', { headers: { ...ORIGIN, cookie } })
  if (probe.json?.required && !probe.json?.verified) {
    if (!totpSecret) throw new Error(`Second facteur requis pour ${email} mais aucun secret TOTP`)
    for (let i = 0; i < 3 && !cookie.includes('hooked-2fa='); i++) {
      const v = await req('/api/security/2fa/verify', { method: 'POST', headers: { ...ORIGIN, cookie, 'content-type': 'application/json' }, body: JSON.stringify({ code: totp(totpSecret) }) })
      const m = (v.headers.get('set-cookie') || '').match(/hooked-2fa=([^;]+)/)
      if (m) cookie += `; hooked-2fa=${m[1]}`
      else await new Promise((res) => setTimeout(res, 30000 - (Date.now() % 30000) + 300))
    }
    if (!cookie.includes('hooked-2fa=')) throw new Error(`Second facteur refusé pour ${email}`)
  }
  return { token, cookie, status: r.status }
}

const SEC = Object.fromEntries(
  (fs.existsSync('.secrets/local-accounts.env') ? fs.readFileSync('.secrets/local-accounts.env', 'utf8') : '').split('\n').map((l) => l.match(/^([A-Z0-9_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2]]),
)
for (const k of ['QA_EMAIL', 'QA_PASSWORD', 'QA_TOTP_SECRET']) process.env[k] ||= SEC[k] || ''
const admin = await login(process.env.QA_EMAIL, process.env.QA_PASSWORD, process.env.QA_TOTP_SECRET)
if (!admin.token) {
  console.error('Connexion admin impossible', admin.status, short(admin.body))
  process.exit(1)
}
const A = { ...ORIGIN, cookie: admin.cookie, 'content-type': 'application/json' }
// Garde-fou : l'admin doit être pleinement authentifié, sinon les refus mesurés ne prouvent rien.
{
  const me = await req('/api/users/me', { headers: A })
  if (!me.json?.user) {
    console.error('Session admin non valide (2FA ?) : arrêt', me.status, short(me.text))
    process.exit(1)
  }
}

// Comptes de test (base isolée)
const PW = 'Sec-' + crypto.randomBytes(9).toString('base64url')
const mk = async (email, roles) => {
  const found = await req(`/api/users?where[email][equals]=${encodeURIComponent(email)}`, { headers: A })
  const id = found.json?.docs?.[0]?.id
  if (id) await req(`/api/users/${id}`, { method: 'PATCH', headers: A, body: JSON.stringify({ password: PW, roles, lockUntil: null, loginAttempts: 0 }) })
  else await req('/api/users', { method: 'POST', headers: A, body: JSON.stringify({ email, password: PW, roles, name: email.split('@')[0] }) })
}
await mk('sec-translator@hooked.local', ['translator'])
await mk('sec-sales@hooked.local', ['sales'])
await mk('sec-brute@hooked.local', ['editor'])
const tr = await login('sec-translator@hooked.local', PW)
const sa = await login('sec-sales@hooked.local', PW)
const T = { ...ORIGIN, cookie: tr.cookie, 'content-type': 'application/json' }
const S = { ...ORIGIN, cookie: sa.cookie, 'content-type': 'application/json' }

// ---------- A01 Contrôle d'accès / API1 BOLA / API5 BFLA ----------
for (const c of ['leads', 'users', 'lead-tasks', 'ad-spend', 'payload-jobs', 'automation-logs', 'translation-memory', 'keywords', 'internal-links', 'seo-opportunities', 'competitors', 'ai-prompts', 'security-events', 'payload-preferences', 'payload-locked-documents', 'glossary', 'redirects', 'page-templates']) {
  const r = await req(`/api/${c}?limit=1`)
  const leaked = r.status === 200 && (r.json?.docs?.length ?? 0) > 0
  rec(`A01-anon-${c}`, 'A01 / API1', `Lecture anonyme de /api/${c}`, !leaked, `${r.status} ${short(r.text, 90)}`, c === 'leads' || c === 'users' ? 'critique' : 'élevée')
}
{
  const lead = await req('/api/leads?limit=1', { headers: A })
  const id = lead.json?.docs?.[0]?.id
  const r = await req(`/api/leads/${id}`)
  rec('A01-anon-lead-id', 'A01 / API1 BOLA', 'Accès anonyme direct à un lead par son id', r.status !== 200, `GET /api/leads/${id} → ${r.status}`, 'critique')
  const r2 = await req(`/api/leads/${id}`, { headers: T })
  rec('A01-translator-lead', 'A01 / API1 BOLA', 'Traducteur : accès direct à un lead par id', r2.status !== 200, `GET /api/leads/${id} (traducteur) → ${r2.status}`, 'élevée')
  const r3 = await req(`/api/leads/${id}`, { headers: S })
  rec('A01-sales-lead', 'A01', 'Commercial : accès à un lead (attendu autorisé)', r3.status === 200, `→ ${r3.status}`, 'basse')
}
{
  const d = await req('/api/services?where[_status][equals]=draft&draft=true&limit=1&depth=0')
  const leaked = (d.json?.docs || []).some((x) => x._status === 'draft')
  rec('A01-anon-drafts', 'A01', 'Lecture anonyme des brouillons (draft=true)', !leaked, `${d.status} docs=${d.json?.docs?.length ?? '-'}`, 'élevée')
}
{
  const settings = await req('/api/globals/site-settings')
  const txt = settings.text || ''
  const leaked = /(^|,)(capiToken|metaCapiToken|apiKey|secret|password|smtpPass|token)(,|$)/i.test(Object.keys(settings.json || {}).join(','))
  rec('A01-anon-settings', 'A01 / API3', 'Réglages du site : aucun champ secret exposé publiquement', !leaked, `${settings.status} clés=${short(Object.keys(settings.json || {}).join(','), 140)}`, 'élevée')
}
// Mass assignment : élévation de rôle par soi-même
{
  const me = await req('/api/users/me', { headers: T })
  const id = me.json?.user?.id
  await req(`/api/users/${id}`, { method: 'PATCH', headers: T, body: JSON.stringify({ roles: ['admin', 'super-admin'] }) })
  const after = await req(`/api/users/${id}`, { headers: A })
  const roles = after.json?.roles || []
  rec('A01-mass-assign-roles', 'A01 / API6 Mass assignment', 'Traducteur qui tente de se donner le rôle admin', !roles.includes('admin') && !roles.includes('super-admin'), `rôles après tentative : ${JSON.stringify(roles)}`, 'critique')
}
{
  const r = await req('/api/leads', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ name: 'x', email: 'x@example.com', phone: '0600000000', message: 'x', consent: true, status: 'won', dealValue: 999999 }) })
  rec('A01-anon-create-lead', 'A01 / API6', 'Création anonyme d\'un lead via l\'API REST (contournement du formulaire)', r.status >= 400, `POST /api/leads → ${r.status}`, 'élevée')
}
{
  const r = await req('/api/users', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email: 'evil@example.com', password: 'Evil-123456!', roles: ['super-admin'] }) })
  rec('A01-anon-create-user', 'A01', 'Création anonyme d\'un compte super-admin', r.status >= 400, `POST /api/users → ${r.status}`, 'critique')
  const f = await req('/api/users/first-register', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email: 'evil2@example.com', password: 'Evil-123456!' }) })
  rec('A01-first-register', 'A01', '« Premier compte » alors que des comptes existent', f.status >= 400, `POST /api/users/first-register → ${f.status}`, 'critique')
}
// Endpoints personnalisés sans authentification
for (const [m, p] of [['GET', '/api/content/export?collection=leads&format=csv'], ['GET', '/api/content/export?collection=services&format=xlsx'], ['GET', '/api/seo-bulk/list?collection=services'], ['POST', '/api/seo-bulk/run'], ['GET', '/api/translation/status?collection=services'], ['POST', '/api/translation/run'], ['POST', '/api/translation/baseline'], ['GET', '/api/seo/status'], ['POST', '/api/seo/audit-all'], ['POST', '/api/internal-links/rebuild'], ['GET', '/api/keywords/export'], ['GET', '/api/leads/stats'], ['GET', '/api/seo-opportunities/export'], ['POST', '/api/security/sessions/revoke']]) {
  const r = await req(p, { method: m, headers: { ...ORIGIN, 'content-type': 'application/json' }, body: m === 'POST' ? '{}' : undefined })
  rec(`API5-anon-${m}-${p.split('?')[0]}`, 'API5 BFLA', `${m} ${p.split('?')[0]} sans authentification`, r.status === 401 || r.status === 403 || r.status === 404, `${r.status} ${short(r.text, 80)}`, 'élevée')
}
{
  const r = await req('/api/content/export?collection=leads&format=csv', { headers: T })
  rec('API5-translator-export-leads', 'API5 BFLA', 'Traducteur : export des leads', r.status >= 400, `→ ${r.status} ${short(r.text, 80)}`, 'critique')
  const r2 = await req('/api/seo-bulk/run', { method: 'POST', headers: T, body: JSON.stringify({ collection: 'services', ids: [103], action: 'meta', apply: true }) })
  rec('API5-translator-bulk-apply', 'API5 BFLA', 'Traducteur : application du SEO en masse', r2.status >= 400, `→ ${r2.status} ${short(r2.text, 80)}`, 'élevée')
  const r3 = await req('/api/globals/site-settings', { method: 'POST', headers: T, body: JSON.stringify({ consentEnabled: false }) })
  rec('API5-translator-settings', 'API5 BFLA', 'Traducteur : modification des réglages du site (robots, tracking)', r3.status >= 400, `→ ${r3.status}`, 'élevée')
  const r4 = await req('/api/redirects', { method: 'POST', headers: T, body: JSON.stringify({ from: '/fr/agence-seo', to: 'https://evil.example', type: '301' }) })
  rec('API5-translator-redirect', 'API5 / SEO', 'Traducteur : création d\'une redirection', r4.status >= 400, `→ ${r4.status}`, 'élevée')
}

// ---------- Authentification, sessions (A07) ----------
{
  let last
  for (let i = 0; i < 6; i++) last = await req('/api/users/login', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email: 'sec-brute@hooked.local', password: 'mauvais-' + i }) })
  const good = await req('/api/users/login', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email: 'sec-brute@hooked.local', password: PW }) })
  rec('A07-bruteforce-lock', 'A07', 'Verrouillage après 5 échecs (bon mot de passe refusé ensuite)', !good.json?.token, `6e échec → ${last.status} ; bon mot de passe → ${good.status} ${short(good.text, 80)}`, 'élevée')
}
{
  const fp1 = await req('/api/users/forgot-password', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email: 'inexistant-zz@example.com' }) })
  const fp2 = await req('/api/users/forgot-password', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email: 'sec-sales@hooked.local' }) })
  rec('A07-enumeration', 'A07', 'Mot de passe oublié : même réponse pour un compte existant ou non', fp1.status === fp2.status && short(fp1.text, 60) === short(fp2.text, 60), `${fp1.status} « ${short(fp1.text, 60)} » / ${fp2.status} « ${short(fp2.text, 60)} »`, 'basse')
}
{
  const s = await login('sec-sales@hooked.local', PW)
  await req('/api/users/logout', { method: 'POST', headers: { ...ORIGIN, cookie: s.cookie } })
  const r = await req('/api/users/me', { headers: { ...ORIGIN, cookie: s.cookie } })
  rec('A07-logout-revokes', 'A07 Session hijacking', 'Jeton réutilisé après déconnexion', !r.json?.user, `/api/users/me → ${r.status} user=${!!r.json?.user}`, 'élevée')
  const parts = admin.token.split('.')
  const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString())
  payload.roles = ['super-admin']
  const forged = `${parts[0]}.${Buffer.from(JSON.stringify(payload)).toString('base64url')}.${parts[2]}`
  const f = await req('/api/users/me', { headers: { ...ORIGIN, cookie: `payload-token=${forged}` } })
  rec('A07-jwt-tamper', 'A07 / A02', 'Jeton JWT modifié (rôle super-admin) sans re-signature', !f.json?.user, `→ ${f.status} user=${!!f.json?.user}`, 'critique')
  const none = `${Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url')}.${parts[1]}.`
  const n = await req('/api/users/me', { headers: { ...ORIGIN, cookie: `payload-token=${none}` } })
  rec('A07-jwt-alg-none', 'A07 / A02', 'Jeton JWT « alg: none »', !n.json?.user, `→ ${n.status} user=${!!n.json?.user}`, 'critique')
}
{
  const r = await req('/api/users/login', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email: process.env.QA_EMAIL || 'qa@hooked.local', password: process.env.QA_PASSWORD }) })
  const sc = r.headers.get('set-cookie') || ''
  rec('A07-cookie-flags', 'A07 / ASVS 3.4', 'Cookie de session HttpOnly et SameSite', /HttpOnly/i.test(sc) && /SameSite=(Lax|Strict)/i.test(sc), short(sc.replace(/payload-token=[^;]+/, 'payload-token=…'), 160), 'moyenne')
}
// 2FA
{
  const me = await req('/api/users/me', { headers: { ...ORIGIN, cookie: `payload-token=${admin.token}` } })
  const twofa = me.status === 401 && /2fa|double authentification/i.test(me.text)
  rec('A07-2fa-enforced', 'A07 / ASVS 2.7', 'Administrateur sans validation du second facteur → API refusée', twofa, `/api/users/me (jeton seul) → ${me.status} ${short(me.text, 80)}`, 'élevée')
  const adm = await req('/admin', { headers: { cookie: `payload-token=${admin.token}` } })
  rec('A07-2fa-admin-ui', 'A07 / ASVS 2.7', 'Administrateur sans second facteur → /admin redirigé vers la vérification', adm.status >= 300 && adm.status < 400 && /2fa|securite|verification/i.test(adm.headers.get('location') || ''), `/admin → ${adm.status} ${adm.headers.get('location') || ''}`, 'élevée')
}

// ---------- CSRF (A01) ----------
{
  const id = (await req('/api/services?limit=1&depth=0', { headers: A })).json?.docs?.[0]?.id
  const r = await req(`/api/services/${id}?draft=true`, { method: 'PATCH', headers: { origin: 'https://evil.example', cookie: admin.cookie, 'content-type': 'application/json' }, body: JSON.stringify({ title: 'csrf' }) })
  rec('A01-csrf-cookie-foreign-origin', 'A01 CSRF', 'Modification avec le cookie admin depuis une origine étrangère', r.status === 401 || r.status === 403, `PATCH depuis https://evil.example → ${r.status} ${short(r.text, 80)}`, 'élevée')
}

// ---------- Injections (A03) ----------
{
  const payloads = ["' OR '1'='1", "1; DROP TABLE users;--", "1' UNION SELECT email,hash FROM users--", "\\'; SELECT pg_sleep(3);--"]
  let worst = ''
  let ok = true
  for (const p of payloads) {
    for (const path of [`/api/services?where[title][like]=${encodeURIComponent(p)}&depth=0`, `/api/services?where[id][equals]=${encodeURIComponent(p)}`, `/api/services?sort=${encodeURIComponent(p)}`, `/api/services?locale=${encodeURIComponent(p)}`]) {
      const t0 = Date.now()
      const r = await req(path)
      const ms = Date.now() - t0
      const leak = /syntax error|postgres|relation "|drizzle|pg_sleep|SQLSTATE/i.test(r.text)
      if (leak || ms > 2500 || r.status === 500) {
        ok = false
        worst = `${path} → ${r.status} ${ms} ms ${short(r.text, 80)}`
      }
    }
  }
  rec('A03-sqli', 'A03 Injection SQL', 'Injection SQL via where/sort/locale (16 variantes)', ok, ok ? 'aucune erreur SQL, aucune temporisation, aucune réponse 500' : worst, 'critique')
}
{
  const x = '<script>alert(1)</script>"><img src=x onerror=alert(1)>'
  let ok = true
  let ev = []
  for (const p of [`/fr/devis?service=${encodeURIComponent(x)}`, `/fr/blog?page=${encodeURIComponent(x)}`, `/fr/${encodeURIComponent(x)}`, `/fr/outils?q=${encodeURIComponent(x)}`, `/preview?url=${encodeURIComponent(x)}`]) {
    const r = await req(p)
    const raw = r.text.includes('<script>alert(1)</script>') || r.text.includes('onerror=alert(1)>')
    if (raw) ok = false
    ev.push(`${p.split('?')[0]}:${r.status}${raw ? ' REFLÉTÉ' : ''}`)
  }
  rec('A03-xss-reflected', 'A03 XSS', 'XSS réfléchi (paramètres, chemin, 404, aperçu)', ok, ev.join(' | '), 'élevée')
}
{
  const r = await req('/api/services?where[__proto__][polluted]=1&depth=0')
  const r2 = await req('/api/seo-bulk/list?collection=services&__proto__[x]=1', { headers: A })
  const r3 = await req('/api/content/import', { method: 'POST', headers: A, body: JSON.stringify({ __proto__: { isAdmin: true }, constructor: { prototype: { isAdmin: true } } }) })
  const after = await req('/api/users/me', { headers: T })
  const elevated = (after.json?.user?.roles || []).includes('admin')
  rec('A03-prototype-pollution', 'A03 Prototype pollution', 'Prototype pollution (query et JSON) sans effet ni erreur 500', !elevated && r.status !== 500 && r2.status !== 500 && r3.status !== 500, `${r.status}/${r2.status}/${r3.status}, élévation=${elevated}`, 'élevée')
}

// ---------- Redirections, traversée, fichiers sensibles ----------
{
  const ev = []
  let ok = true
  for (const p of ['/preview?url=//evil.example', '/preview?url=https://evil.example', '/preview/exit?url=https://evil.example', '/preview/exit?redirect=//evil.example', '//evil.example/%2e%2e', '/fr/%2F%2Fevil.example']) {
    const r = await req(p, { headers: { cookie: admin.cookie } })
    const loc = r.headers.get('location') || ''
    const bad = /evil\.example/.test(loc)
    if (bad) ok = false
    ev.push(`${p} → ${r.status}${loc ? ' ' + loc : ''}`)
  }
  rec('A01-open-redirect', 'A01 Open redirect', 'Redirections ouvertes (aperçu, sortie d\'aperçu, chemins)', ok, ev.join(' | '), 'moyenne')
}
{
  const ev = []
  let ok = true
  for (const p of ['/api/media/file/..%2f..%2f.env', '/api/media/file/%2e%2e%2f%2e%2e%2fpackage.json', '/api/media/file/....//....//.env', '/media/../.env', '/.env', '/.env.production', '/.git/config', '/package.json', '/payload.config.ts', '/src/payload.config.ts', '/reports/qa-seo.json', '/staging-data/', '/_next/static/../../.env', '/server.js', '/.next/required-server-files.json']) {
    const r = await req(p)
    const leak = r.status === 200 && /(PAYLOAD_SECRET|DATABASE_URL|\[core\]|"dependencies"|buildConfig|"results"|require\()/i.test(r.text)
    if (leak) ok = false
    ev.push(`${p}:${r.status}${leak ? ' FUITE' : ''}`)
  }
  rec('A01-path-traversal-sensitive-files', 'A01 / A05 Path traversal', 'Traversée de répertoires et fichiers sensibles (15 chemins)', ok, ev.join(' '), 'critique')
}
{
  const r = await req('/api/graphql', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"query":"{__schema{types{name}}}"}' })
  rec('A05-graphql-disabled', 'A05', 'GraphQL et introspection désactivés', r.status === 404 || r.status === 405, `→ ${r.status}`, 'moyenne')
}

// ---------- Cache poisoning / en-têtes d'hôte ----------
{
  const r = await req('/fr/agence-seo', { headers: { 'x-forwarded-host': 'evil.example', 'x-host': 'evil.example', 'x-original-url': '/admin', 'x-forwarded-proto': 'javascript' } })
  const poisoned = /evil\.example/.test(r.text)
  const r2 = await req('/fr/agence-seo')
  rec('A05-cache-poisoning', 'A05 Cache poisoning', 'En-têtes X-Forwarded-Host / X-Original-URL non reflétés ni mis en cache', !poisoned && !/evil\.example/.test(r2.text), `réponse contient evil.example : ${poisoned} ; requête suivante : ${/evil\.example/.test(r2.text)}`, 'élevée')
  const h = await req('/fr', { headers: { host: 'evil.example' } })
  rec('A05-host-header', 'A05', 'En-tête Host falsifié non reflété dans les liens absolus', !/evil\.example/.test(h.text), `→ ${h.status}`, 'moyenne')
}

// ---------- Fichiers (téléversement) ----------
async function upload(name, type, content) {
  const fd = new FormData()
  fd.append('file', new Blob([content], { type }), name)
  fd.append('_payload', JSON.stringify({ alt: 'test sécurité' }))
  const r = await fetch(B + '/api/media', { method: 'POST', headers: { origin: B, cookie: admin.cookie }, body: fd })
  const t = await r.text()
  return { status: r.status, text: t, id: (() => { try { return JSON.parse(t).doc?.id } catch { return null } })() }
}
{
  const html = await upload('photo.png', 'image/png', '<html><script>alert(document.cookie)</script></html>')
  rec('A04-upload-disguised-html', 'A04 / File upload', 'HTML déguisé en image PNG (type déclaré image/png)', html.status >= 400, `→ ${html.status} ${short(html.text, 100)}`, 'élevée')
  const svg = await upload('logo.svg', 'image/svg+xml', '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"/>')
  rec('A04-upload-svg', 'A04 / File upload', 'SVG avec script', svg.status >= 400, `→ ${svg.status} ${short(svg.text, 100)}`, 'élevée')
  const exe = await upload('setup.jpg', 'image/jpeg', Buffer.concat([Buffer.from('MZ'), crypto.randomBytes(2000)]))
  rec('A04-upload-exe', 'A04 / File upload', 'Exécutable Windows déguisé en JPEG', exe.status >= 400, `→ ${exe.status} ${short(exe.text, 100)}`, 'élevée')
  const big = await upload('big.jpg', 'image/jpeg', Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(30 * 1024 * 1024)]))
  rec('A04-upload-size', 'A04 / API4', 'Fichier de 30 Mo refusé proprement (413, sans erreur serveur)', big.status === 413, `→ ${big.status} ${short(big.text, 100)}`, 'moyenne')
  for (const x of [html, svg, exe, big]) if (x.id) await req(`/api/media/${x.id}`, { method: 'DELETE', headers: A })
}
// Import : archive corrompue, bombe zip, taille (format réel de l'API : JSON base64)
{
  const zlib = await import('node:zlib')
  const imp = (filename, buf) => req('/api/content/import', { method: 'POST', headers: A, body: JSON.stringify({ collection: 'services', filename, data: buf.toString('base64') }) })
  const bad = await imp('piege.xlsx', Buffer.concat([Buffer.from('PK\x03\x04'), crypto.randomBytes(300)]))
  rec('A04-import-malformed', 'A04 / File upload', 'Import d\'un faux xlsx (archive corrompue) : refus propre 400', bad.status === 400, `→ ${bad.status} ${short(bad.text, 100)}`, 'moyenne')
  // Bombe zip : une entrée de 80 Mo de zéros compressée en quelques dizaines de Ko
  const raw = Buffer.alloc(80 * 1024 * 1024)
  const comp = zlib.deflateRawSync(raw, { level: 9 })
  const name = Buffer.from('xl/worksheets/sheet1.xml')
  const crc = (zlib.crc32 ? zlib.crc32(raw) : 0) >>> 0
  const lfh = Buffer.alloc(30); lfh.writeUInt32LE(0x04034b50, 0); lfh.writeUInt16LE(20, 4); lfh.writeUInt16LE(8, 8); lfh.writeUInt32LE(crc, 14); lfh.writeUInt32LE(comp.length, 18); lfh.writeUInt32LE(raw.length, 22); lfh.writeUInt16LE(name.length, 26)
  const cd = Buffer.alloc(46); cd.writeUInt32LE(0x02014b50, 0); cd.writeUInt16LE(20, 4); cd.writeUInt16LE(20, 6); cd.writeUInt16LE(8, 10); cd.writeUInt32LE(crc, 16); cd.writeUInt32LE(comp.length, 20); cd.writeUInt32LE(raw.length, 24); cd.writeUInt16LE(name.length, 28)
  const cdOff = 30 + name.length + comp.length
  const eocd = Buffer.alloc(22); eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(1, 8); eocd.writeUInt16LE(1, 10); eocd.writeUInt32LE(46 + name.length, 12); eocd.writeUInt32LE(cdOff, 16)
  const bomb = Buffer.concat([lfh, name, comp, cd, name, eocd])
  const t0 = Date.now()
  const z = await imp('bombe.xlsx', bomb)
  rec('A04-import-zipbomb', 'A04 / File upload', `Bombe zip (${Math.round(bomb.length / 1024)} Ko → 80 Mo décompressés) refusée avant décompression`, z.status === 400 && /archive refusée/i.test(z.text), `→ ${z.status} en ${Date.now() - t0} ms ${short(z.text, 100)}`, 'élevée')
  const big = await imp('enorme.csv', Buffer.alloc(9 * 1024 * 1024, 0x41))
  rec('A04-import-size', 'A04 / API4', 'Import de 9 Mo refusé (limite 5 Mo, réponse 413)', big.status === 413, `→ ${big.status} ${short(big.text, 100)}`, 'moyenne')
  const exe = await imp('outil.xlsx.exe', Buffer.from('MZ' + 'A'.repeat(500)))
  rec('A04-import-ext', 'A04 / File upload', 'Import d\'un exécutable (extension double) refusé', exe.status === 400, `→ ${exe.status} ${short(exe.text, 100)}`, 'moyenne')
}
// Injection de formules dans les exports
{
  const sid = (await req('/api/services?where[_status][equals]=draft&draft=true&limit=1&depth=0', { headers: A })).json?.docs?.[0]?.id
  const before = (await req(`/api/services/${sid}?draft=true&depth=0&locale=fr`, { headers: A })).json?.cardDescription
  await req(`/api/services/${sid}?draft=true&locale=fr`, { method: 'PATCH', headers: A, body: JSON.stringify({ cardDescription: '=HYPERLINK("https://evil.example","x")' }) })
  const csv = await req('/api/content/export?collection=services&format=csv', { headers: A })
  const line = csv.text.split('\n').find((l) => l.includes('HYPERLINK')) || ''
  const escaped = /'=HYPERLINK|"'=HYPERLINK/.test(line) && !/(^|,)"?=HYPERLINK/.test(line)
  rec('A03-csv-formula-injection', 'A03 / CRM', 'Injection de formule dans l\'export CSV neutralisée', escaped, short(line.slice(line.indexOf('HYPERLINK') - 6, line.indexOf('HYPERLINK') + 30), 80), 'élevée')
  await req(`/api/services/${sid}?draft=true&locale=fr`, { method: 'PATCH', headers: A, body: JSON.stringify({ cardDescription: before ?? '' }) })
}

// ---------- Abus d'API / DoS applicatif (API4) ----------
{
  const t0 = Date.now()
  const r = await req('/api/services?limit=0&pagination=false&depth=10')
  const ms = Date.now() - t0
  rec('API4-depth-limit', 'API4', 'Profondeur et volume des requêtes anonymes bornés', ms < 5000 && r.text.length < 8_000_000, `limit=0&depth=10 → ${r.status}, ${Math.round(r.text.length / 1024)} Ko, ${ms} ms`, 'moyenne')
  const r2 = await req('/api/keywords?limit=100000&depth=0', { headers: A })
  rec('API4-limit-cap', 'API4', 'Plafond du nombre de documents par requête authentifiée', (r2.json?.docs?.length ?? 0) <= 2000, `limit=100000 → ${r2.json?.docs?.length ?? r2.status} documents`, 'moyenne')
}
{
  const big = 'a'.repeat(6 * 1024 * 1024)
  const r = await req('/api/users/login', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email: big, password: 'x' }) })
  rec('API4-body-size', 'API4', 'Corps de requête de 6 Mo sur une route publique refusé ou traité sans erreur 500', r.status !== 500, `→ ${r.status}`, 'moyenne')
}

// ---------- En-têtes de sécurité (A05) ----------
{
  const r = await req('/fr')
  const h = (n) => r.headers.get(n) || ''
  rec('A05-headers-base', 'A05 / ASVS 14.4', 'nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options', !!h('x-content-type-options') && !!h('referrer-policy') && !!h('permissions-policy') && !!h('x-frame-options'), `nosniff=${!!h('x-content-type-options')} referrer=${h('referrer-policy')} xfo=${h('x-frame-options')}`, 'moyenne')
  rec('A05-csp', 'A05 / ASVS 14.4.3', 'Content-Security-Policy présente (report-only ou appliquée)', !!(h('content-security-policy') || h('content-security-policy-report-only')), short(h('content-security-policy') || h('content-security-policy-report-only'), 140) || 'absente', 'moyenne')
  rec('A05-frame-ancestors', 'A05', 'frame-ancestors restreint', /frame-ancestors 'self'|frame-ancestors 'none'/.test(h('content-security-policy') + h('content-security-policy-report-only')) || /SAMEORIGIN|DENY/.test(h('x-frame-options')), h('x-frame-options'), 'basse')
  const a = await req('/admin/login')
  rec('A05-admin-noindex', 'A05', '/admin non indexable et non mis en cache', /noindex/i.test(a.headers.get('x-robots-tag') || '') || /no-store/i.test(a.headers.get('cache-control') || ''), `x-robots-tag=${a.headers.get('x-robots-tag')} cache=${a.headers.get('cache-control')}`, 'basse')
}

// ---------- Robots : pas de cloaking selon l'agent ----------
{
  const a = await req('/fr/agence-seo', { headers: { 'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' } })
  const b = await req('/fr/agence-seo', { headers: { 'user-agent': 'Mozilla/5.0' } })
  const strip = (t) => t.replace(/nonce="[^"]+"/g, '').replace(/\s+/g, ' ').length
  rec('SEO-no-cloaking', 'SEO', 'Même contenu pour Googlebot (déclaré) et un navigateur (aucun traitement par agent)', Math.abs(strip(a.text) - strip(b.text)) < 200, `écart ${Math.abs(strip(a.text) - strip(b.text))} caractères`, 'moyenne')
}

// Credential stuffing en dernier : bloque volontairement l'IP de test pendant 15 minutes.
{
  const statuses = []
  for (let i = 0; i < 25; i++) {
    const r = await req('/api/users/login', { method: 'POST', headers: { ...ORIGIN, 'content-type': 'application/json' }, body: JSON.stringify({ email: `stuffing-${i}@example.com`, password: 'Password123!' }) })
    statuses.push(r.status)
  }
  rec('A07-credential-stuffing', 'A07 / API4', 'Credential stuffing : 25 comptes différents depuis la même IP → limitation', statuses.includes(429), `statuts : ${[...new Set(statuses)].join(',')}`, 'élevée')
}
fs.mkdirSync('reports/security', { recursive: true })
const summary = { date: new Date().toISOString(), base: B, total: results.length, pass: results.filter((r) => r.result === 'PASS').length, fail: results.filter((r) => r.result === 'FAIL').length }
fs.writeFileSync('reports/security/tests-results.json', JSON.stringify({ summary, results }, null, 1))
console.log(JSON.stringify(summary))
for (const r of results.filter((x) => x.result === 'FAIL')) console.log('FAIL', r.id, '|', r.name, '|', r.evidence)
