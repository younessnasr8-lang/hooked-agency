import { test } from 'node:test'
import assert from 'node:assert/strict'

process.env.PAYLOAD_SECRET ||= 'test-secret-for-unit-tests-only'
process.env.GBP_CLIENT_ID = 'client-id.apps.googleusercontent.com'
process.env.GBP_CLIENT_SECRET = 'not-a-real-secret'
process.env.GBP_REDIRECT_URI = 'https://os-staging.hookeddigitalagency.com/api/reviews/google/callback'
process.env.GBP_LOCATION_ID = '17282436318256157372'
delete process.env.GBP_ACCOUNT_ID
process.env.GBP_SYNC_ENABLED = 'true'

const { belongsToLocation, missingEnv, normalizeLocationId, gbpEnv, RETENTION_MS } = await import('../../src/lib/gbp/config')
const { createState, verifyState } = await import('../../src/lib/gbp/state')
const { encryptFor, decryptFor } = await import('../../src/lib/security/core')
const client = await import('../../src/lib/gbp/client')
const { originalText, syncReviews, purgeExpired } = await import('../../src/lib/gbp/sync')

const LOC = '17282436318256157372'

test('configuration : identifiants normalisés, variables manquantes nommées sans valeurs', () => {
  assert.equal(normalizeLocationId('locations/123456789'), '123456789')
  assert.equal(normalizeLocationId('123456789'), '123456789')
  assert.equal(normalizeLocationId('locations/123;DROP'), null)
  assert.deepEqual(missingEnv({} as NodeJS.ProcessEnv), ['GBP_CLIENT_ID', 'GBP_CLIENT_SECRET', 'GBP_REDIRECT_URI', 'GBP_LOCATION_ID'])
  assert.deepEqual(missingEnv({ GBP_REDIRECT_URI: 'http://evil.example/cb' } as never).includes('GBP_REDIRECT_URI'), true)
  assert.equal(gbpEnv()?.locationId, LOC)
})

test('restriction : seules les ressources de la fiche autorisée sont acceptées', () => {
  assert.equal(belongsToLocation(`accounts/1/locations/${LOC}/reviews/abc`, LOC), true)
  assert.equal(belongsToLocation('accounts/1/locations/999/reviews/abc', LOC), false)
  assert.equal(belongsToLocation(`accounts/1/locations/${LOC}0/reviews/abc`, LOC), false)
  assert.equal(belongsToLocation(undefined, LOC), false)
})

test('state OAuth : signé, lié à l’utilisateur, à usage court, comparé au cookie', () => {
  const s = createState(7)
  assert.deepEqual(verifyState(s, s, 7), { ok: true })
  assert.equal(verifyState(s, null, 7).ok, false)
  assert.deepEqual(verifyState(s, s + 'x', 7), { ok: false, reason: 'mismatch' })
  assert.deepEqual(verifyState(s, s, 8), { ok: false, reason: 'user' })
  assert.deepEqual(verifyState(s, s, 7, Date.now() + 11 * 60 * 1000), { ok: false, reason: 'expired' })
  const [b] = s.split('.')
  const forged = `${b}.AAAA`
  assert.deepEqual(verifyState(forged, forged, 7), { ok: false, reason: 'signature' })
})

test('chiffrement au repos : aller-retour, clé propre à chaque usage, altération détectée', () => {
  const blob = encryptFor('gbp-refresh-token', '1//refresh-token')
  assert.notEqual(blob.includes('refresh-token'), true)
  assert.equal(decryptFor('gbp-refresh-token', blob), '1//refresh-token')
  assert.equal(decryptFor('autre-usage', blob), null)
  const parts = blob.split('.')
  parts[3] = parts[3].slice(0, -2) + (parts[3].endsWith('A') ? 'BB' : 'AA')
  assert.equal(decryptFor('gbp-refresh-token', parts.join('.')), null)
})

test('URL d’autorisation : scope unique business.manage, accès hors ligne, state transmis', () => {
  const u = new URL(client.authUrl(gbpEnv()!, 'STATE123'))
  assert.equal(u.origin + u.pathname, 'https://accounts.google.com/o/oauth2/v2/auth')
  assert.equal(u.searchParams.get('scope'), 'https://www.googleapis.com/auth/business.manage')
  assert.equal(u.searchParams.get('access_type'), 'offline')
  assert.equal(u.searchParams.get('state'), 'STATE123')
  assert.equal(u.searchParams.get('redirect_uri'), process.env.GBP_REDIRECT_URI)
  assert.equal(u.searchParams.has('client_secret'), false)
})

test('jeton : invalid_grant → reconnexion nécessaire', async () => {
  const f = (async () => new Response(JSON.stringify({ error: 'invalid_grant' }), { status: 400 })) as typeof fetch
  await assert.rejects(client.exchangeCode(gbpEnv()!, 'code', f), (e: unknown) => (e as { code?: string }).code === 'reauth')
})

test('texte d’origine : la traduction automatique de Google est retirée', () => {
  assert.equal(originalText('Très bon travail'), 'Très bon travail')
  assert.equal(originalText('Great job\n\n(Translated by Google)\nTrès bon travail'), 'Great job')
  assert.equal(originalText('(Translated by Google) Great job\n\n(Original)\nTrès bon travail'), 'Très bon travail')
  assert.equal(originalText(undefined), '')
})

// ---------- Payload en mémoire (synchronisation, conservation) ----------
type Doc = Record<string, unknown> & { id: number }
function fakePayload(initialGlobal: Record<string, unknown>) {
  const reviews: Doc[] = []
  const runs: Doc[] = []
  let g: Record<string, unknown> = { ...initialGlobal }
  let id = 1
  const match = (d: Doc, w: Record<string, unknown>): boolean => {
    if (!w) return true
    if ('and' in w) return (w.and as Record<string, unknown>[]).every((x) => match(d, x))
    if ('or' in w) return (w.or as Record<string, unknown>[]).some((x) => match(d, x))
    const [k, cond] = Object.entries(w)[0] as [string, Record<string, unknown>]
    const v = d[k]
    if ('equals' in cond) return v === cond.equals
    if ('less_than' in cond) return v != null && String(v) < String(cond.less_than)
    if ('exists' in cond) return cond.exists ? v != null : v == null
    return true
  }
  const payload = {
    reviews,
    runs,
    get global() {
      return g
    },
    findGlobal: async ({ slug }: { slug: string }) => (slug === 'google-business' ? g : { googleMapsUrl: 'https://maps.google.com/?cid=1' }),
    updateGlobal: async ({ data }: { data: Record<string, unknown> }) => (g = { ...g, ...data }),
    find: async ({ collection, where }: { collection: string; where: Record<string, unknown> }) => ({ docs: (collection === 'reviews' ? reviews : runs).filter((d) => match(d, where)) }),
    create: async ({ collection, data }: { collection: string; data: Record<string, unknown> }) => {
      const d = { ...data, id: id++ } as Doc
      ;(collection === 'reviews' ? reviews : runs).push(d)
      return d
    },
    update: async ({ id: i, data }: { id: number; data: Record<string, unknown> }) => Object.assign(reviews.find((d) => d.id === i)!, data),
    delete: async ({ id: i }: { id: number }) => reviews.splice(reviews.findIndex((d) => d.id === i), 1),
  }
  return payload
}

const review = (rid: string, loc = LOC, extra: Record<string, unknown> = {}) => ({
  name: `accounts/42/locations/${loc}/reviews/${rid}`,
  reviewId: rid,
  reviewer: { displayName: `Client ${rid}` },
  starRating: 'FIVE',
  comment: `Avis ${rid}`,
  createTime: '2026-11-01T10:00:00Z',
  updateTime: '2026-11-02T10:00:00Z',
  ...extra,
})

function googleApi(pages: Record<string, unknown>[]) {
  const calls: string[] = []
  const f = (async (input: RequestInfo | URL) => {
    const url = String(input)
    calls.push(url)
    if (url.startsWith('https://oauth2.googleapis.com/token')) return Response.json({ access_token: 'ya29.test', expires_in: 3600 })
    if (url.includes(`/locations/${LOC}?readMask`)) return Response.json({ name: `locations/${LOC}`, title: 'Hooked Digital', metadata: { mapsUri: 'https://maps.google.com/?cid=9' } })
    if (url.includes('/reviews?')) {
      const tok = new URL(url).searchParams.get('pageToken')
      return Response.json(pages[tok ? Number(tok) : 0])
    }
    return new Response('{}', { status: 404 })
  }) as typeof fetch
  return { f, calls }
}

test('synchronisation (lecture seule) : note officielle, avis de la fiche autorisée seulement, notes sans texte non stockées, choix humains conservés', async () => {
  client.clearTokenCache()
  const p = fakePayload({ status: 'connected', accountId: '42', refreshTokenEnc: client.encryptRefreshToken('1//r') })
  const { f, calls } = googleApi([
    { reviews: [review('a'), review('b', '999'), review('c', LOC, { comment: '' })], averageRating: 4.94, totalReviewCount: 81, nextPageToken: '1' },
    { reviews: [review('d')] },
  ])
  const now = Date.parse('2026-12-16T05:20:00Z')
  const r1 = await syncReviews(p as never, { trigger: 'manual', fetchImpl: f, now })
  assert.equal(r1.status, 'ok')
  assert.deepEqual(p.reviews.map((d) => d.googleReviewId).sort(), ['a', 'd'])
  assert.equal(r1.skippedNoText, 1)
  assert.equal(p.global.averageRating, 4.9)
  assert.equal(p.global.totalReviewCount, 81)
  assert.equal(p.global.locationId, LOC)
  assert.ok(calls.every((u) => !u.includes('/locations/999')), 'aucune requête vers une autre fiche')
  // Choix humain conservé au passage suivant ; avis supprimé chez Google retiré.
  p.reviews.find((d) => d.googleReviewId === 'a')!.published = true
  const { f: f2 } = googleApi([{ reviews: [review('a')], averageRating: 5, totalReviewCount: 80 }])
  const r2 = await syncReviews(p as never, { trigger: 'daily', fetchImpl: f2, now: now + 60_000 })
  assert.equal(r2.deleted, 1)
  assert.deepEqual(p.reviews.map((d) => [d.googleReviewId, d.published]), [['a', true]])
  assert.equal(p.runs.length, 2)
  // Lecture seule : uniquement des requêtes GET vers les API Google (hors jeton OAuth)
  assert.ok(calls.every((u) => u.startsWith('https://oauth2.googleapis.com/token') || !/reply/.test(u)))
})

test('activation : sans GBP_SYNC_ENABLED=true, aucune requête Google (purge seulement)', async () => {
  process.env.GBP_SYNC_ENABLED = 'false'
  let called = 0
  const f = (async () => {
    called++
    return new Response('{}')
  }) as typeof fetch
  const p = fakePayload({ status: 'connected', accountId: '42', refreshTokenEnc: client.encryptRefreshToken('1//r') })
  const r = await syncReviews(p as never, { trigger: 'daily', fetchImpl: f })
  assert.equal(r.status, 'skipped')
  assert.match(r.message, /approbation/)
  assert.equal(called, 0)
  process.env.GBP_SYNC_ENABLED = 'true'
})

test('conservation : avis non rafraîchi depuis plus de 29 jours et note périmée supprimés, même sans connexion', async () => {
  const now = Date.parse('2026-12-16T05:20:00Z')
  const old = new Date(now - RETENTION_MS - 1000).toISOString()
  const p = fakePayload({ status: 'disconnected', averageRating: 5, totalReviewCount: 81, ratingFetchedAt: old })
  p.reviews.push({ id: 1, source: 'google-api', googleReviewId: 'x', syncedAt: old }, { id: 2, source: 'manual', syncedAt: null }, { id: 3, source: 'google-api', googleReviewId: 'y', syncedAt: new Date(now).toISOString() })
  const n = await purgeExpired(p as never, now)
  assert.equal(n, 1)
  assert.deepEqual(p.reviews.map((d) => d.id), [2, 3])
  assert.equal(p.global.averageRating, null)
  const r = await syncReviews(p as never, { trigger: 'daily', now })
  assert.equal(r.status, 'skipped')
})
