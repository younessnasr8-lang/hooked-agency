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

test('tarifs et demande d’audit : événements secondaires, jamais comptés comme lead', () => {
  const pricing = C.DEFAULT_EVENTS.find((e) => e.key === 'pricing_view')!
  const audit = C.DEFAULT_EVENTS.find((e) => e.key === 'audit_request')!
  assert.equal(pricing.trigger, 'page_type')
  assert.equal(pricing.triggerValue, 'pricing')
  assert.equal(audit.trigger, 'form_success')
  for (const e of [pricing, audit]) {
    assert.equal(e.isConversion, false)
    assert.equal(e.countsAsLead, false)
  }
  // generate_lead reste la seule conversion principale côté formulaire
  const formConversions = C.DEFAULT_EVENTS.filter((e) => e.trigger === 'form_success' && e.isConversion).map((e) => e.key)
  assert.deepEqual(formConversions, ['lead'])
})

test('export hors ligne : GCLID / GBRAID / WBRAID, hachage, consentement', async () => {
  const O = await import('../../src/lib/tracking/offline')
  const base = { leadId: 7, eventKey: 'qualified_lead', conversionName: 'QualifiedLead', at: '2026-12-22T21:05:00.000Z', consentMarketing: true }
  // Normalisation
  assert.equal(O.normalizeEmail('  John.Doe@Gmail.com '), 'johndoe@gmail.com')
  assert.equal(O.normalizeEmail('a.b@hooked.ma'), 'a.b@hooked.ma')
  assert.equal(O.normalizeEmail('pas-un-email'), '')
  assert.equal(O.normalizePhone('06 66 75 51 05'), '+212666755105')
  assert.equal(O.normalizePhone('+212 666-755-105'), '+212666755105')
  assert.equal(O.normalizePhone('00212666755105'), '+212666755105')
  assert.equal(O.normalizePhone('123'), '')
  assert.equal(O.sha256('johndoe@gmail.com').length, 64)
  // Sans accord publicité : rien ne sort
  assert.deepEqual(O.dataManagerRow({ ...base, consentMarketing: false, gclid: 'Cj0KCQiAxxxxxxxx' }), { skip: 'no-consent' })
  assert.deepEqual(O.legacyRow({ ...base, consentMarketing: false, gclid: 'Cj0KCQiAxxxxxxxx' }), { skip: 'no-consent' })
  // Legacy : GCLID obligatoire
  assert.deepEqual(O.legacyRow({ ...base, gbraid: '0AAAAAxxxxxxxxxx' }), { skip: 'no-gclid' })
  const leg = O.legacyRow({ ...base, gclid: 'Cj0KCQiAxxxxxxxx' })
  assert.ok('row' in leg && leg.row[0] === 'Cj0KCQiAxxxxxxxx' && leg.row[2] === '2026-12-22 21:05:00+00:00')
  // Data Manager : un seul identifiant de clic, priorité GCLID > GBRAID > WBRAID, casse conservée
  const g = O.dataManagerRow({ ...base, gclid: 'Cj0KCQiAxxxxxxxx', gbraid: '0AAAAAxxxxxxxxxx', wbraid: 'WbRaIdxxxxxxxxxx' })
  assert.ok('row' in g && g.row[1] === 'Cj0KCQiAxxxxxxxx' && g.row[2] === '' && g.row[3] === '')
  const gb = O.dataManagerRow({ ...base, gbraid: '0AAAAAxxxxxxxxxx', wbraid: 'WbRaIdxxxxxxxxxx' })
  assert.ok('row' in gb && gb.row[1] === '' && gb.row[2] === '0AAAAAxxxxxxxxxx' && gb.row[3] === '')
  const wb = O.dataManagerRow({ ...base, wbraid: 'WbRaIdxxxxxxxxxx' })
  assert.ok('row' in wb && wb.row[3] === 'WbRaIdxxxxxxxxxx')
  // Enhanced Conversions for Leads : e-mail seul suffit, jamais en clair, Order ID stable
  const ec = O.dataManagerRow({ ...base, email: 'Contact@HookedDigitalAgency.com', phone: '0666755105' })
  assert.ok('row' in ec)
  if ('row' in ec) {
    assert.equal(ec.row[4], O.sha256('contact@hookeddigitalagency.com'))
    assert.equal(ec.row[5], O.sha256('+212666755105'))
    assert.ok(!ec.row.join(',').includes('@'))
    assert.equal(ec.row[6], '2026-12-22T21:05:00+00:00')
    assert.equal(ec.row[9], 'lead-7-qualified_lead')
    assert.equal(ec.row.length, O.DATA_MANAGER_HEADER.length)
  }
  assert.deepEqual(O.dataManagerRow({ ...base, gclid: 'bad id!' }), { skip: 'no-identifier' })
})

test('valeur de conversion : contrat signé seulement, montant CRM réel', async () => {
  const O = await import('../../src/lib/tracking/offline')
  assert.equal(O.conversionValue('converted_lead', 25000), 25000)
  assert.equal(O.conversionValue('converted_lead', 0), null)
  assert.equal(O.conversionValue('converted_lead', null), null)
  assert.equal(O.conversionValue('qualified_lead', 25000), null)
  const r = O.dataManagerRow({ leadId: 3, eventKey: 'converted_lead', conversionName: 'ConvertedLead', at: '2026-12-22T10:00:00Z', consentMarketing: true, gclid: 'Cj0KCQiAxxxxxxxx', value: O.conversionValue('converted_lead', 18000) })
  assert.ok('row' in r && r.row[7] === '18000' && r.row[8] === 'MAD')
})
