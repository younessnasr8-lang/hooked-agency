/**
 * Marketing, Tracking & Scripts — exploitation serveur (conteneur « tools »).
 *   npx tsx scripts/tracking.ts seed       crée les fiches manquantes (n'écrase rien ; sans identifiant = désactivé)
 *   npx tsx scripts/tracking.ts check      teste toutes les intégrations (aucun événement envoyé aux plateformes)
 *   npx tsx scripts/tracking.ts status     état chargé dans cet environnement (balises, scripts, coupure)
 *   npx tsx scripts/tracking.ts selftest   tests fonctionnels et d'intégration — STAGING UNIQUEMENT (données de test
 *                                          créées puis supprimées, rien envoyé aux plateformes)
 */
import { getPayload, type Payload } from 'payload'
import config from '../src/payload.config'
import { trackingEnv } from '../src/lib/tracking/catalog'
import { activeTags, loadTrackingState, publicTracking, servedScripts } from '../src/lib/tracking/config'
import { invalidateTrackingCache } from '../src/lib/tracking/cache'
import { runAll } from '../src/lib/tracking/checks'
import { seedEvents, seedIntegrations } from '../src/lib/tracking/seed'
import { crmStageEvents } from '../src/lib/tracking/server-events'
import { debugToken } from '../src/lib/tracking/endpoints'

const mode = process.argv[2] ?? 'status'
const payload = await getPayload({ config })
let fails = 0
const ok = (cond: boolean, label: string) => {
  console.log(`${cond ? '✔' : '✘'} ${label}`)
  if (!cond) fails++
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const throws = async (fn: () => Promise<unknown>) => {
  try {
    await fn()
    return false
  } catch {
    return true
  }
}

async function status(p: Payload) {
  invalidateTrackingCache()
  const s = await loadTrackingState(p)
  console.log(`environnement : ${s.env} · coupure : ${s.killed ? `OUI (${s.killedBy})` : 'non'} · compatibilité Paramètres du site : ${s.legacy ? 'oui' : 'non'}`)
  console.log(`intégrations : ${s.integrations.map((i) => `${i.key}=${i.enabled ? 'on' : 'off'}`).join(' ')}`)
  console.log(`balises chargées ici : ${activeTags(s).map((t) => `${t.key}:${t.id}${t.direct ? '' : '(via GTM)'}`).join(' ') || 'aucune'}`)
  console.log(`événements : ${s.events.length} en base · scripts actifs : ${s.scripts.length} · servis (fr/home) : ${servedScripts(s, { locale: 'fr', pageType: 'home' }).length}`)
}

if (mode === 'seed') {
  const a = await seedIntegrations(payload)
  const b = await seedEvents(payload)
  console.log(`intégrations créées : ${a.created.join(', ') || 'aucune'} · reprises des Paramètres du site : ${a.legacy.join(', ') || 'aucune'}`)
  console.log(`événements créés : ${b.created.length}/${b.total}`)
  await status(payload)
} else if (mode === 'check') {
  for (const r of await runAll(payload)) console.log(`${r.status.padEnd(15)} ${r.key} — ${r.message.split('\n').join(' | ')}`)
} else if (mode === 'status') {
  await status(payload)
} else if (mode === 'selftest') {
  if (trackingEnv() === 'production') {
    console.error('✘ selftest refusé en production')
    process.exit(2)
  }
  const base = (process.env.INDEXATION_FETCH_BASE || 'http://app:3000').replace(/\/$/, '')
  // 1. Initialisation idempotente
  await seedIntegrations(payload)
  await seedEvents(payload)
  const again = await seedIntegrations(payload)
  ok(again.created.length === 0, 'initialisation idempotente (aucune fiche recréée)')
  const ints = (await payload.find({ collection: 'tracking-integrations' as never, limit: 50, depth: 0, overrideAccess: true })).docs as unknown as { key: string; enabled: boolean; productionId?: string }[]
  ok(ints.length === 13, `13 fiches d'intégration (${ints.length})`)
  ok(ints.filter((i) => ['tiktok', 'linkedin', 'microsoft-uet', 'clarity'].includes(i.key)).every((i) => !i.enabled), 'intégrations sans identifiant désactivées')
  ok(ints.find((i) => i.key === 'gtm')?.productionId === 'GTM-PQ3D5HD2', 'GTM-PQ3D5HD2 renseigné en identifiant production')
  invalidateTrackingCache()
  ok(activeTags(await loadTrackingState(payload)).every((t) => t.key !== 'gtm'), 'staging : GTM de production jamais chargé (pas d’identifiant de test)')

  // 2. Règles de la bibliothèque d'événements
  const wa = (await payload.find({ collection: 'tracking-events' as never, where: { key: { equals: 'whatsapp_click' } } as never, limit: 1, overrideAccess: true })).docs[0] as unknown as { id: number }
  ok(await throws(() => payload.update({ collection: 'tracking-events' as never, id: wa.id, data: { countsAsLead: true } as never, overrideAccess: true })), 'refus : clic WhatsApp compté comme lead')
  ok(await throws(() => payload.update({ collection: 'tracking-events' as never, id: wa.id, data: { isConversion: true } as never, overrideAccess: true })), 'refus : clic WhatsApp en conversion')

  // 3. Cycle de vie d'un script (modèle balise meta) : en attente → validé → servi → modifié → revalidation
  const meta = (await payload.create({ collection: 'tracking-scripts' as never, overrideAccess: true, data: { name: 'SELFTEST meta', kind: 'meta-tag', metaName: 'selftest-verification', metaContent: 'selftest123', position: 'head', consentCategory: 'necessary', environments: ['staging'], active: true } as never })) as unknown as { id: number; reviewStatus: string; fingerprint: string }
  ok(meta.reviewStatus === 'pending', 'script créé : en attente de validation')
  invalidateTrackingCache()
  ok(servedScripts(await loadTrackingState(payload), { locale: 'fr', pageType: 'home' }).length === 0, 'script non validé : non servi')
  await payload.update({ collection: 'tracking-scripts' as never, id: meta.id, overrideAccess: true, context: { trackingInternal: true }, data: { validatedFingerprint: meta.fingerprint, validatedAt: new Date().toISOString() } as never })
  invalidateTrackingCache()
  ok(servedScripts(await loadTrackingState(payload), { locale: 'fr', pageType: 'home' }).length === 1, 'script validé : servi')
  const pt = await publicTracking(payload, { locale: 'fr', pageType: 'home' })
  ok(pt.metas.some((m) => m.name === 'selftest-verification'), 'balise meta validée rendue côté serveur')
  await sleep(31_000)
  const html = await (await fetch(`${base}/fr`)).text()
  ok(html.includes('name="selftest-verification"'), 'balise meta présente dans la page publique (après 30 s de cache)')
  ok(/gtag\('consent','default',\{ad_storage:'denied'/.test(html), 'Consent Mode v2 « refusé » par défaut dans le HTML')
  ok(!/<script[^>]+googletagmanager\.com\/gtm\.js/.test(html), 'aucune balise GTM chargée avant consentement')
  const dup = (await payload.create({ collection: 'tracking-scripts' as never, overrideAccess: true, data: { name: 'SELFTEST copie', kind: 'meta-tag', metaName: 'selftest-verification', metaContent: 'selftest123', position: 'head', consentCategory: 'necessary', environments: ['staging'], active: true, validatedFingerprint: meta.fingerprint } as never })) as unknown as { id: number; reviewStatus: string }
  ok(dup.reviewStatus === 'pending', 'duplication : jamais validée d’office')
  const changed = (await payload.update({ collection: 'tracking-scripts' as never, id: meta.id, overrideAccess: true, data: { metaContent: 'selftest456' } as never })) as unknown as { reviewStatus: string }
  ok(changed.reviewStatus === 'pending', 'modification : revalidation obligatoire')
  ok(await throws(() => payload.create({ collection: 'tracking-scripts' as never, overrideAccess: true, data: { name: 'SELFTEST js', kind: 'inline-js', code: 'console.log(1)', environments: ['staging'] } as never })), 'refus : JavaScript libre sans super-admin + 2FA')
  const versions = await payload.findVersions({ collection: 'tracking-scripts' as never, where: { parent: { equals: meta.id } } as never, overrideAccess: true })
  ok(versions.totalDocs >= 2, `historique des versions (${versions.totalDocs})`)
  for (const id of [meta.id, dup.id]) await payload.delete({ collection: 'tracking-scripts' as never, id, overrideAccess: true })

  // 4. Coupure d'urgence
  await payload.updateGlobal({ slug: 'tracking-control' as never, overrideAccess: true, data: { killSwitch: true, killSwitchReason: 'selftest' } as never })
  invalidateTrackingCache()
  const killed = await loadTrackingState(payload)
  ok(killed.killed && activeTags(killed).length === 0, 'coupure d’urgence : aucune balise')
  await payload.updateGlobal({ slug: 'tracking-control' as never, overrideAccess: true, data: { killSwitch: false, killSwitchReason: null } as never })
  invalidateTrackingCache()
  ok(!(await loadTrackingState(payload)).killed, 'coupure levée')

  // 5. CRM : étapes → événements, déduplication, accord publicité respecté
  const lead = (await payload.create({ collection: 'leads', overrideAccess: true, data: { name: 'SELFTEST tracking', email: 'selftest@example.invalid', phone: '0600000000', message: 'test automatique du module tracking (staging)', consent: true, status: 'new', attribution: { eventId: 'selftest-evt', consentMarketing: false } } as never })) as unknown as { id: number }
  const lp = { id: lead.id, email: 'selftest@example.invalid', phone: '0600000000', attribution: { eventId: 'selftest-evt', consentMarketing: false } }
  await crmStageEvents(payload, lp, 'qualified')
  await crmStageEvents(payload, lp, 'qualified')
  await crmStageEvents(payload, lp, 'contacted')
  // Hook réel du CRM : passage à « Rendez-vous » depuis Hooked OS → Schedule (asynchrone)
  await payload.update({ collection: 'leads', id: lead.id, overrideAccess: true, data: { status: 'meeting' } as never })
  await sleep(3000)
  const logs = (await payload.find({ collection: 'tracking-logs' as never, overrideAccess: true, limit: 20, where: { lead: { equals: lead.id } } as never })).docs as unknown as { eventKey: string; duplicate: boolean; message: string; simulated: boolean }[]
  ok(logs.filter((l) => l.eventKey === 'qualified_lead' && !l.duplicate).length === 1, 'QualifiedLead : une seule fois par lead')
  ok(logs.some((l) => l.eventKey === 'qualified_lead' && l.duplicate), 'second passage : doublon détecté, non renvoyé')
  ok(logs.every((l) => l.simulated), 'rien envoyé aux plateformes (staging / pas d’accord publicité)')
  ok(logs.some((l) => /pas d’accord publicitaire/.test(l.message)), 'Meta : non envoyé sans accord publicité')
  ok(!logs.some((l) => l.eventKey === 'whatsapp_click'), 'aucun clic de contact promu en conversion')
  ok(logs.some((l) => l.eventKey === 'schedule' && !l.duplicate), 'étape CRM « Rendez-vous » (hook) → Schedule journalisé')
  await payload.delete({ collection: 'tracking-logs' as never, where: { lead: { equals: lead.id } } as never, overrideAccess: true })
  await payload.delete({ collection: 'leads', id: lead.id, overrideAccess: true })

  // 6. Session de test du navigateur
  const r1 = await fetch(`${base}/api/tracking-logs/debug`, { method: 'POST', body: JSON.stringify({ key: 'selftest', eventId: 'x' }), headers: { 'content-type': 'application/json' } })
  ok(r1.status === 204, 'événement de test sans session : ignoré (204)')
  const r2 = await fetch(`${base}/api/tracking-logs/debug`, { method: 'POST', body: JSON.stringify({ key: 'selftest_evt', name: 'selftest_evt', eventId: 'selftest-1', path: '/fr' }), headers: { 'content-type': 'application/json', cookie: `hooked_tdbg=${debugToken()}` } })
  await sleep(500)
  const got = await payload.count({ collection: 'tracking-logs' as never, overrideAccess: true, where: { eventKey: { equals: 'selftest_evt' } } as never })
  ok(r2.status === 204 && got.totalDocs === 1, 'session de test : événement reçu et journalisé')
  await payload.delete({ collection: 'tracking-logs' as never, where: { eventKey: { in: ['selftest_evt', 'selftest'] } } as never, overrideAccess: true })

  // 7. Accès sans session
  for (const [m, u] of [['GET', '/api/tracking-integrations'], ['GET', '/api/tracking-scripts'], ['GET', '/api/tracking-events'], ['GET', '/api/tracking-logs'], ['GET', '/api/tracking-logs/dashboard'], ['POST', '/api/tracking-logs/kill-switch'], ['POST', '/api/tracking-integrations/seed'], ['POST', '/api/tracking-integrations/test-all'], ['GET', '/api/tracking-logs/ads-offline.csv'], ['GET', '/api/globals/tracking-control']] as const) {
    const r = await fetch(`${base}${u}`, { method: m, headers: { 'content-type': 'application/json' }, body: m === 'POST' ? '{}' : undefined })
    const txt = await r.text()
    ok(r.status === 403 || r.status === 401, `${m} ${u} sans session → ${r.status}${r.status < 400 ? ` ${txt.slice(0, 80)}` : ''}`)
  }
  console.log(fails ? `\n✘ ${fails} échec(s)` : '\n✔ selftest : tous les contrôles passent')
} else {
  console.error('mode inconnu')
  process.exit(1)
}
process.exit(fails ? 1 : 0)
