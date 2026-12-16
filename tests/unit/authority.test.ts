import { test } from 'node:test'
import assert from 'node:assert/strict'

process.env.PAYLOAD_SECRET ||= 'test-secret-for-unit-tests-only'

const { parseYouTube, embedUrl, watchUrl } = await import('../../src/lib/youtube')
const { classify, seoFilename, suggestProject } = await import('../../src/lib/drive/classify')
const { driveRootId, driveConfigured } = await import('../../src/lib/drive/client')
const { contextWhere, rank } = await import('../../src/lib/authority')
const { isApproved } = await import('../../src/fields/publication')
const { publicationFields } = await import('../../src/fields/publication')
const { syncInventory } = await import('../../src/lib/drive/sync')

test('YouTube : vidéos, Shorts, playlists reconnus ; autres domaines refusés', () => {
  assert.deepEqual(parseYouTube('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10'), { kind: 'video', id: 'dQw4w9WgXcQ' })
  assert.deepEqual(parseYouTube('https://youtu.be/dQw4w9WgXcQ'), { kind: 'video', id: 'dQw4w9WgXcQ' })
  assert.deepEqual(parseYouTube('https://youtube.com/shorts/dQw4w9WgXcQ?feature=share'), { kind: 'short', id: 'dQw4w9WgXcQ' })
  assert.deepEqual(parseYouTube('https://www.youtube.com/playlist?list=PLabcdefghijkl12'), { kind: 'playlist', id: 'PLabcdefghijkl12' })
  assert.equal(parseYouTube('https://evil.example/watch?v=dQw4w9WgXcQ'), null)
  assert.equal(parseYouTube('https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ'), null)
  assert.equal(parseYouTube('javascript:alert(1)'), null)
  assert.equal(parseYouTube('https://www.youtube.com/watch?v=short'), null)
  assert.match(embedUrl({ kind: 'video', id: 'dQw4w9WgXcQ' }), /^https:\/\/www\.youtube-nocookie\.com\/embed\/dQw4w9WgXcQ\?/)
  assert.equal(watchUrl({ kind: 'short', id: 'dQw4w9WgXcQ' }), 'https://www.youtube.com/shorts/dQw4w9WgXcQ')
})

test('Drive : classement par faits observables, santé détectée, vidéos jamais importées', () => {
  assert.equal(classify({ name: 'a.mp4', mimeType: 'video/mp4', folderPath: '/LES VIDEOS' }).importable, 'none')
  const health = classify({ name: 'reel dr alami clinique.mp4', mimeType: 'video/mp4', folderPath: '/VIDEOS REELS' })
  assert.equal(health.sensitive, true)
  assert.equal(classify({ name: 'IMG_1.jpg', mimeType: 'image/jpeg', folderPath: '/LES PHOTOS/Padel' }).sensitive, false)
  assert.equal(classify({ name: 'charte.pdf', mimeType: 'application/pdf', folderPath: '/Branding / Identité Visuelle' }).kind, 'branding')
  assert.equal(classify({ name: 'rapport google ads.png', mimeType: 'image/png', folderPath: '/' }).kind, 'performance')
  assert.equal(classify({ name: 'IMG_1.jpg', mimeType: 'image/jpeg', folderPath: '/LES PHOTOS/Padel' }).kind, 'photo')
  assert.equal(classify({ name: 'x.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', folderPath: '/' }).importable, 'none')
  assert.equal(suggestProject('/LES PHOTOS/Padel', 'IMG_2.jpg'), 'Padel')
  assert.equal(suggestProject('/LES PHOTOS', 'IMG_2.jpg'), null)
  const name = seoFilename(classify({ name: 'IMG_1.jpg', mimeType: 'image/jpeg', folderPath: '/LES PHOTOS/Padel Club' }), '/LES PHOTOS/Padel Club', 3)
  assert.match(name, /^photo-padel-club-hooked-agency-3\.webp$/)
})

test('Drive : configuration absente ou identifiant invalide → désactivé', () => {
  assert.equal(driveRootId({} as NodeJS.ProcessEnv), null)
  assert.equal(driveRootId({ DRIVE_ROOT_FOLDER_ID: "x' or 1=1" } as never), null)
  assert.equal(driveRootId({ DRIVE_ROOT_FOLDER_ID: 'abcDEF123_-xyz' } as never), 'abcDEF123_-xyz')
  delete process.env.DRIVE_SERVICE_ACCOUNT_JSON
  delete process.env.DRIVE_SERVICE_ACCOUNT_FILE
  assert.equal(driveConfigured(), false)
})

test('publication : approuvé seulement si autorisé, travail confirmé et consentements pour le sensible', () => {
  assert.equal(isApproved({ publication: 'pending', ownershipConfirmed: true }), false)
  assert.equal(isApproved({ publication: 'authorized', ownershipConfirmed: false }), false)
  assert.equal(isApproved({ publication: 'authorized', ownershipConfirmed: true }), true)
  assert.equal(isApproved({ publication: 'authorized', ownershipConfirmed: true, sensitive: true }), false)
  assert.equal(isApproved({ publication: 'authorized', ownershipConfirmed: true, sensitive: true, consentConfirmed: true }), true)
  const field = publicationFields()[0] as { validate: (v: unknown, o: { siblingData: Record<string, unknown> }) => unknown; defaultValue: string }
  assert.equal(field.defaultValue, 'pending')
  assert.notEqual(field.validate('authorized', { siblingData: { ownershipConfirmed: false } }), true)
  assert.notEqual(field.validate('authorized', { siblingData: { ownershipConfirmed: true, sensitive: true } }), true)
  assert.equal(field.validate('restricted', { siblingData: {} }), true)
})

test('distribution : filtre par contexte et classement par pertinence', () => {
  assert.equal(contextWhere({}), null)
  assert.deepEqual(contextWhere({ service: 3 }), { or: [{ services: { contains: 3 } }] })
  const docs = [
    { id: 1, services: [], sectors: [7], order: 1 },
    { id: 2, services: [{ id: 3 }], sectors: [7], order: 50 },
    { id: 3, services: [3], sectors: [], featured: true, order: 100 },
  ]
  assert.deepEqual(rank(docs, { service: 3, sector: 7 }).map((d) => d.id), [2, 3, 1])
})

test('synchronisation incrémentale : nouveaux, modifiés, disparus ; décisions humaines conservées', async () => {
  const db = new Map<number, Record<string, any>>()
  let seq = 0
  const match = (d: Record<string, any>, w: any): boolean =>
    !w ? true : w.driveId ? d.driveId === w.driveId.equals : w.state ? d.state !== w.state.not_equals : true
  const payload = {
    find: async ({ where, limit }: any) => {
      const docs = [...db.values()].filter((d) => match(d, where)).slice(0, limit)
      return { docs, hasNextPage: false }
    },
    create: async ({ data }: any) => {
      const d = { id: ++seq, ...data }
      db.set(d.id, d)
      return d
    },
    update: async ({ id, data }: any) => Object.assign(db.get(id)!, data),
  } as never
  let files = [
    { id: 'f1', name: 'IMG_1.jpg', mimeType: 'image/jpeg', md5Checksum: 'a', modifiedTime: '2026-01-01T00:00:00Z', folderPath: '/LES PHOTOS/Padel' },
    { id: 'f2', name: 'clip.mp4', mimeType: 'video/mp4', md5Checksum: 'b', modifiedTime: '2026-01-01T00:00:00Z', folderPath: '/LES VIDEOS' },
  ]
  const source = { walk: async () => files, download: async () => Buffer.alloc(0), preview: async () => null }
  const s1 = await syncInventory(payload, source, 'root')
  assert.deepEqual([s1.created, s1.missing], [2, 0])
  assert.equal(db.get(2)!.importStatus, 'skipped')
  assert.equal(db.get(1)!.publication, 'pending')
  db.get(1)!.kind = 'branding' // décision humaine
  files = [{ ...files[0], md5Checksum: 'c' }]
  const s2 = await syncInventory(payload, source, 'root')
  assert.deepEqual([s2.created, s2.changed, s2.missing], [0, 1, 1])
  assert.equal(db.get(1)!.state, 'changed')
  assert.equal(db.get(1)!.kind, 'branding')
  assert.equal(db.get(2)!.state, 'missing')
  assert.equal(db.size, 2)
})

test('matrice de couverture : seules les preuves publiables comptent, les manques sont signalés', async () => {
  const { buildMatrix } = await import('../../src/lib/authority-coverage')
  const e = (id: number) => ({ id, slug: `s${id}`, title: `S${id}` })
  const m = buildMatrix({ services: [e(1), e(2)], sectors: [e(10)], cities: [e(20)] }, [
    { kind: 'project', public: true, services: [1], sectors: [10], cities: [] },
    { kind: 'video', public: false, services: [2], sectors: [], cities: [20] },
    { kind: 'caseStudy', public: true, services: [1], sectors: [], cities: [20] },
  ])
  assert.deepEqual(m.summary.services, { covered: 1, total: 2 })
  assert.equal(m.services[0].public.project + m.services[0].public.caseStudy, 2)
  assert.equal(m.services[1].gap, true)
  assert.equal(m.services[1].pending, 1)
  assert.equal(m.cities[0].gap, false)
  assert.equal(m.summary.pendingProofs, 1)
})

test('distribution : accueil et articles à plusieurs services', () => {
  assert.deepEqual(contextWhere({ home: true }), { or: [{ 'placement.onHome': { equals: true } }, { featured: { equals: true } }] })
  assert.deepEqual(contextWhere({ services: [4, 5] }), { or: [{ services: { contains: 4 } }, { services: { contains: 5 } }] })
  const ranked = rank([{ id: 1, services: [4] }, { id: 2, services: [4, 5] }], { services: [4, 5] })
  assert.equal(ranked[0].id, 2)
})

test('portfolio : 8 catégories publiques, catégories vides masquées, un projet dans plusieurs catégories', async () => {
  const { usedCategories } = await import('../../src/lib/authority')
  const { CATEGORY_ORDER, CATEGORY_LABELS, portfolioPath } = await import('../../src/components/authority/portfolio-i18n')
  assert.equal(CATEGORY_ORDER.length, 8)
  for (const l of ['fr', 'en', 'ar'] as const) assert.equal(Object.keys(CATEGORY_LABELS[l]).length, 8)
  const projects = [{ categories: ['web', 'seo-geo'] }, { categories: ['web'] }, { categories: [] }]
  assert.deepEqual(usedCategories(projects, [...CATEGORY_ORDER]), ['web', 'seo-geo'])
  assert.equal(portfolioPath('fr'), '/fr/realisations')
  assert.equal(portfolioPath('en', 'site-x'), '/en/portfolio/site-x')
})
