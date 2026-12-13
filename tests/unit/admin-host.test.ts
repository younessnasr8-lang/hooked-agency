import { test } from 'node:test'
import assert from 'node:assert/strict'
import { adminHostRoute, hostOf, isAdminHost, knownOrigin, legacyAdminTarget, trustedOrigins } from '../../src/lib/admin-host'

test('hôte Hooked OS reconnu (port, casse), domaine public et inconnus refusés', () => {
  assert.equal(isAdminHost('os.hookeddigitalagency.com'), true)
  assert.equal(isAdminHost('OS.HookedDigitalAgency.com:443'), true)
  assert.equal(isAdminHost('os-staging.hookeddigitalagency.com'), true)
  assert.equal(isAdminHost('hookeddigitalagency.com'), false)
  assert.equal(isAdminHost('os.hookeddigitalagency.com.evil.test'), false)
  assert.equal(isAdminHost(null), false)
  assert.equal(hostOf('a.b:3000'), 'a.b')
})

test('routage sur os.… : tableau de bord, connexion, API, 2FA ; le reste renvoie au site', () => {
  assert.equal(adminHostRoute('/', false), '/admin')
  assert.equal(adminHostRoute('/login', false), '/admin/login')
  assert.equal(adminHostRoute('/admin/collections/leads', false), '/admin/collections/leads')
  assert.equal(adminHostRoute('/api/users/me', false), '/api/users/me')
  assert.equal(adminHostRoute('/securite/2fa', false), '/securite/2fa')
  assert.equal(adminHostRoute('/preview', false), '/preview')
  // Pages publiques : seulement en aperçu de brouillon
  assert.equal(adminHostRoute('/fr/contact', false), null)
  assert.equal(adminHostRoute('/fr/contact', true), '/fr/contact')
  assert.equal(adminHostRoute('/sitemap.xml', true), null)
  assert.equal(adminHostRoute('/llms.txt', false), null)
  assert.equal(adminHostRoute('/administrateur', false), null)
})

test('anciennes URL d’administration → sous-domaine', () => {
  assert.equal(legacyAdminTarget('/admin'), '/')
  assert.equal(legacyAdminTarget('/admin/login'), '/login')
  assert.equal(legacyAdminTarget('/admin/tracking'), '/admin/tracking')
  assert.equal(legacyAdminTarget('/securite/2fa'), '/securite/2fa')
  assert.equal(legacyAdminTarget('/preview'), '/preview')
  assert.equal(legacyAdminTarget('/fr'), null)
  assert.equal(legacyAdminTarget('/api/leads'), null)
  assert.equal(legacyAdminTarget('/administration-du-site'), null)
})

test('origines de confiance (CSRF) et origine connue (aperçu)', () => {
  const o = trustedOrigins('https://hookeddigitalagency.com')
  assert.ok(o.includes('https://hookeddigitalagency.com'))
  assert.ok(o.includes('https://www.hookeddigitalagency.com'))
  assert.ok(o.includes('https://os.hookeddigitalagency.com'))
  assert.ok(!o.some((x) => x.includes('evil')))
  assert.deepEqual(trustedOrigins('https://staging.hookeddigitalagency.com').filter((x) => x.includes('www')), [])
  assert.equal(knownOrigin('os.hookeddigitalagency.com', 'https://hookeddigitalagency.com'), 'https://os.hookeddigitalagency.com')
  assert.equal(knownOrigin('hookeddigitalagency.com', 'https://hookeddigitalagency.com'), 'https://hookeddigitalagency.com')
  assert.equal(knownOrigin('evil.test', 'https://hookeddigitalagency.com'), null)
})
