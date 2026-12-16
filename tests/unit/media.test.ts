import { test } from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { sanitizeSvg } from '../../src/lib/media/svg'
import { normalizeSettings, optimizeUpload, sha256, MEDIA_DEFAULTS } from '../../src/lib/media/optimize'
import { autoAlt, contextAlt } from '../../src/lib/media/metadata'

test('SVG : logo sain conservé en vectoriel, code et ressources externes refusés', () => {
  const ok = sanitizeSvg('<?xml version="1.0"?><!-- c --><svg viewBox="0 0 10 10"><metadata>x</metadata><path d="M0 0h10"/></svg>')
  assert.equal(ok.ok, true)
  if (ok.ok) {
    assert.ok(ok.svg.startsWith('<svg'))
    assert.ok(!ok.svg.includes('metadata') && !ok.svg.includes('<!--'))
  }
  for (const bad of [
    '<svg><script>alert(1)</script></svg>',
    '<svg onload="x()"></svg>',
    '<svg><a href="javascript:x()">a</a></svg>',
    '<svg><image href="https://evil.example/x.png"/></svg>',
    '<svg><foreignObject></foreignObject></svg>',
    '<!DOCTYPE svg [<!ENTITY x "y">]><svg></svg>',
    '<html></html>',
  ])
    assert.equal(sanitizeSvg(bad).ok, false, bad)
})

test('réglages bornés, valeurs par défaut sûres', () => {
  assert.deepEqual(normalizeSettings(null), MEDIA_DEFAULTS)
  assert.deepEqual(normalizeSettings({ quality: 200, maxWidth: 10, autoMetadata: false }), { quality: 95, maxWidth: 640, autoMetadata: false })
})

test('JPEG et PNG → WebP réduit ; WebP à la bonne taille non recompressé ; échec = original conservé', async () => {
  const jpg = await sharp({ create: { width: 3000, height: 1500, channels: 3, background: '#6236F5' } }).jpeg({ quality: 95 }).toBuffer()
  const r = await optimizeUpload({ data: jpg, mimetype: 'image/jpeg', name: 'photo.JPG' }, { quality: 80, maxWidth: 1600, autoMetadata: true })
  assert.equal(r.status, 'done')
  assert.equal(r.mimetype, 'image/webp')
  assert.equal(r.name, 'photo.webp')
  assert.equal((await sharp(r.data).metadata()).width, 1600)

  const webp = await sharp({ create: { width: 800, height: 400, channels: 3, background: '#333498' } }).webp().toBuffer()
  const w = await optimizeUpload({ data: webp, mimetype: 'image/webp', name: 'a.webp' }, MEDIA_DEFAULTS)
  assert.equal(w.status, 'skipped')
  assert.equal(sha256(w.data), sha256(webp))

  // Fichier corrompu : refus explicite avant tout traitement (aucune erreur serveur)
  await assert.rejects(optimizeUpload({ data: Buffer.from('pas une image'), mimetype: 'image/png', name: 'x.png' }, MEDIA_DEFAULTS), /illisible/)
  // Échec de conversion d'un fichier lisible (largeur hors limites du format WebP) : original conservé, état consigné
  const huge = await sharp({ create: { width: 17000, height: 10, channels: 3, background: '#000' } }).png().toBuffer()
  const f = await optimizeUpload({ data: huge, mimetype: 'image/png', name: 'x.png' }, { quality: 80, maxWidth: 20000, autoMetadata: true })
  assert.equal(f.status, 'failed')
  assert.equal(f.data, huge)
  assert.equal(f.mimetype, 'image/png')

  await assert.rejects(optimizeUpload({ data: Buffer.from('<svg onload="x()"/>'), mimetype: 'image/svg+xml', name: 'x.svg' }, MEDIA_DEFAULTS))
})

test('texte alternatif factuel en FR, EN, AR ; manuel jamais remplacé ; contexte de page pour une image réutilisée', () => {
  const f = { category: 'service-illustration', services: ['Agence SEO'], sectors: [], cities: ['Casablanca'] }
  assert.equal(autoAlt('fr', f), 'Illustration du service — Agence SEO à Casablanca')
  assert.equal(autoAlt('en', { ...f, services: ['SEO agency'] }), 'Service illustration — SEO agency in Casablanca')
  assert.ok(autoAlt('ar', { ...f, services: ['وكالة السيو'], cities: ['الدار البيضاء'] }).includes('في الدار البيضاء'))
  assert.equal(autoAlt('fr', { category: 'team', services: [], sectors: [], cities: [] }), 'Équipe Hooked Agency')
  assert.equal(autoAlt('fr', { category: 'other', services: [], sectors: [], cities: [] }), 'Image — Hooked Agency')
  assert.equal(contextAlt({ alt: 'Photo prise au bureau', altOrigin: 'manual' }, 'Agence SEO'), 'Photo prise au bureau')
  assert.equal(contextAlt({ alt: 'Image', altOrigin: 'auto' }, 'Agence SEO à Rabat'), 'Agence SEO à Rabat')
  assert.equal(contextAlt({ alt: '', altOrigin: 'auto' }, null), '')
})
