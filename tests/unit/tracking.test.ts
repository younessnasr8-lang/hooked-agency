import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as C from '../../src/lib/tracking/catalog'
import { activeTags, serverMetas, servedScripts, effectiveEvents, type TrackingState } from '../../src/lib/tracking/config'

const base = (over: Partial<TrackingState> = {}): TrackingState => ({
  env: 'production',
  killed: false,
  killedBy: null,
  gtmCentral: true,
  attributionDays: 90,
  clickIdDays: 90,
  integrations: [],
  legacy: false,
  legacySettings: {},
  events: [],
  scripts: [],
  ...over,
})

test('identifiants : formats par fournisseur (GTM de Hooked accepté, valeurs invalides refusées)', () => {
  assert.equal(C.validId('gtm', 'GTM-PQ3D5HD2'), 'GTM-PQ3D5HD2')
  assert.equal(C.validId('gtm', 'G-ABC123'), null)
  assert.equal(C.validId('ga4', 'G-ABCD12345'), 'G-ABCD12345')
  assert.equal(C.validId('google-ads', 'AW-123456789'), 'AW-123456789')
  assert.equal(C.validId('meta', '1234567890123'), '1234567890123')
  assert.equal(C.validId('meta', '12345"><script>'), null)
  assert.equal(C.validId('clarity', 'abcd1234ef'), 'abcd1234ef')
})

test('environnement : seul hookeddigitalagency.com est la production', () => {
  assert.equal(C.trackingEnv('https://hookeddigitalagency.com'), 'production')
  assert.equal(C.trackingEnv('https://staging.hookeddigitalagency.com'), 'staging')
  assert.equal(C.trackingEnv('http://localhost:3000'), 'local')
  assert.equal(C.trackingEnv('https://hookeddigital.net'), 'local')
})

test('événements : un clic de contact ne peut être ni un lead ni une conversion ; QualifiedLead vient du CRM', () => {
  assert.ok(C.eventRuleErrors({ key: 'whatsapp_click', countsAsLead: true }).length > 0)
  assert.ok(C.eventRuleErrors({ key: 'whatsapp_click', isConversion: true }).length > 0)
  assert.ok(C.eventRuleErrors({ key: 'qualified_lead', trigger: 'custom' }).length > 0)
  assert.deepEqual(C.eventRuleErrors({ key: 'qualified_lead', trigger: 'crm_stage', triggerValue: 'qualified' }), [])
  assert.ok(C.eventRuleErrors({ key: 'Bad Key' }).length > 0)
  for (const e of C.DEFAULT_EVENTS) assert.deepEqual(C.eventRuleErrors(e), [], e.key)
  const wa = C.DEFAULT_EVENTS.find((e) => e.key === 'whatsapp_click')!
  assert.equal(wa.countsAsLead, false)
  assert.equal(wa.isConversion, false)
  const lead = C.DEFAULT_EVENTS.find((e) => e.key === 'lead')!
  assert.equal(lead.trigger, 'form_success')
})

test('scripts : contrôles bloquants (eval, domaines hors CSP, HTTP, balises meta)', () => {
  assert.ok(C.validateScript({ kind: 'inline-js', code: 'eval("x")' }).blocking.length)
  assert.ok(C.validateScript({ kind: 'inline-js', code: '<script>alert(1)</script>' }).blocking.length)
  assert.ok(C.validateScript({ kind: 'external-script', src: 'https://evil.example.com/x.js' }).blocking.length)
  assert.ok(C.validateScript({ kind: 'external-script', src: 'http://www.googletagmanager.com/gtm.js' }).blocking.length)
  assert.deepEqual(C.validateScript({ kind: 'external-script', src: 'https://www.clarity.ms/tag/abc' }).blocking, [])
  assert.deepEqual(C.validateScript({ kind: 'meta-tag', metaName: 'facebook-domain-verification', metaContent: 'abcdefghij0123456789ab' }).blocking, [])
  assert.ok(C.validateScript({ kind: 'meta-tag', metaName: 'refresh', metaContent: '0;url=x' }).blocking.length)
  assert.ok(C.validateScript({ kind: 'meta-tag', metaName: 'x', metaContent: '"><script>' }).blocking.length)
  assert.ok(C.validateScript({ kind: 'html', code: '<img src=x onerror=alert(1)>' }).blocking.length)
  assert.ok(C.validateScript({ kind: 'json-ld', code: '{"@context":"https://schema.org"}</script>' }).blocking.length)
  assert.ok(C.validateScript({ kind: 'inline-js', code: 'console.log(document.cookie)' }).warnings.length)
})

test('empreinte : toute modification du code change l’empreinte (revalidation obligatoire)', () => {
  const a = C.scriptFingerprint({ kind: 'inline-js', code: 'a()', position: 'head' })
  assert.equal(a, C.scriptFingerprint({ kind: 'inline-js', code: 'a()', position: 'head' }))
  assert.notEqual(a, C.scriptFingerprint({ kind: 'inline-js', code: 'b()', position: 'head' }))
  assert.notEqual(a, C.scriptFingerprint({ kind: 'inline-js', code: 'a()', position: 'body-end' }))
})

test('ciblage : langues, types de pages, chemins inclus / exclus', () => {
  const s = { locales: ['fr'], pageTypes: ['service'], pathInclude: '/fr/agence-*\n/fr/devis', pathExclude: '/fr/agence-x' }
  assert.equal(C.scriptMatches(s, { locale: 'fr', pageType: 'service', path: '/fr/agence-seo' }), true)
  assert.equal(C.scriptMatches(s, { locale: 'en', pageType: 'service', path: '/fr/agence-seo' }), false)
  assert.equal(C.scriptMatches(s, { locale: 'fr', pageType: 'post', path: '/fr/agence-seo' }), false)
  assert.equal(C.scriptMatches(s, { locale: 'fr', pageType: 'service', path: '/fr/agence-x' }), false)
  assert.equal(C.scriptMatches({}, { locale: 'ar', pageType: 'home', path: '/ar' }), true)
  assert.ok(C.PRIVATE_PATH_RE.test('/admin/tracking'))
  assert.ok(C.PRIVATE_PATH_RE.test('/api/leads'))
  assert.ok(!C.PRIVATE_PATH_RE.test('/fr/administration-reseaux'))
})

test('balises : GTM central (pas de double installation), staging isolé, coupure d’urgence', () => {
  const integrations = [
    { key: 'gtm', enabled: true, productionId: 'GTM-PQ3D5HD2', stagingId: null, loadVia: null },
    { key: 'ga4', enabled: true, productionId: 'G-ABCD12345', stagingId: 'G-TEST12345', loadVia: 'gtm' },
    { key: 'meta', enabled: true, productionId: '1234567890123', loadVia: 'direct' },
    { key: 'clarity', enabled: false, productionId: 'abcd1234ef' },
  ] as TrackingState['integrations']
  const prod = activeTags(base({ integrations }))
  assert.deepEqual(prod.map((t) => [t.key, t.direct]), [['gtm', true], ['ga4', false], ['meta', true]])
  const staging = activeTags(base({ env: 'staging', integrations }))
  // GTM de production jamais chargé sur le staging sans identifiant de test ; GA4 de test chargé directement
  assert.deepEqual(staging.map((t) => [t.key, t.id, t.direct]), [['ga4', 'G-TEST12345', true]])
  assert.deepEqual(activeTags(base({ integrations, killed: true })), [])
})

test('compatibilité : sans fiche d’intégration, les Paramètres du site s’appliquent comme avant', () => {
  const s = base({ legacy: true, legacySettings: { gtmId: 'GTM-PQ3D5HD2', metaPixelId: '1234567890123', googleSiteVerification: 'abcdefghijklmnopqrstuvwxyz0123' } })
  assert.deepEqual(activeTags(s).map((t) => t.key), ['gtm', 'meta'])
  assert.deepEqual(serverMetas(s, { locale: 'fr', pageType: 'home', path: '' }), [{ name: 'google-site-verification', content: 'abcdefghijklmnopqrstuvwxyz0123' }])
  assert.deepEqual(activeTags(base({ legacy: true, legacySettings: { consentEnabled: false, gtmId: 'GTM-PQ3D5HD2' } })), [])
})

test('scripts servis : actifs, validés (empreinte identique), bon environnement', () => {
  const ok = { id: 1, kind: 'json-ld', code: '{}', active: true, environments: ['staging'], fingerprint: 'a', validatedFingerprint: 'a', consentCategory: 'necessary' as const }
  const scripts = [ok, { ...ok, id: 2, validatedFingerprint: 'b' }, { ...ok, id: 3, environments: ['production'] }, { ...ok, id: 4, active: false }]
  assert.deepEqual(servedScripts(base({ env: 'staging', scripts }), { locale: 'fr', pageType: 'home' }).map((s) => s.id), [1])
  assert.deepEqual(servedScripts(base({ env: 'production', scripts }), { locale: 'fr', pageType: 'home' }).map((s) => s.id), [3])
  assert.deepEqual(servedScripts(base({ env: 'staging', scripts, killed: true }), { locale: 'fr', pageType: 'home' }), [])
})

test('bibliothèque par défaut utilisée tant qu’elle n’est pas initialisée', () => {
  const ev = effectiveEvents(base())
  assert.equal(ev.find((e) => e.key === 'lead')?.name, 'generate_lead')
  assert.equal(ev.find((e) => e.key === 'qualified_lead')?.value, 'qualified')
  assert.equal(C.LEGACY_EVENT_ALIASES.generate_lead, 'lead')
})
