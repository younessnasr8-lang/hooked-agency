import { test } from 'node:test'
import assert from 'node:assert/strict'

process.env.PAYLOAD_SECRET ||= 'test-secret-for-unit-tests-only'

const { parsePage, detach } = await import('../../src/lib/indexation/analyze')

test('parsePage : faits identiques, renvoyés en copie détachée du HTML', () => {
  const pad = 'x'.repeat(200_000)
  const html = `<html><head><title>Agence SEO</title><meta name="description" content="Description de test"><link rel="canonical" href="https://ex.ma/fr/a"></head><body><h1>T</h1><a href="/fr/b">b</a><p>${pad}</p></body></html>`
  const f = parsePage(html, 'https://ex.ma')
  assert.equal(f.title, 'Agence SEO')
  assert.equal(f.description, 'Description de test')
  assert.equal(f.canonical, 'https://ex.ma/fr/a')
  assert.equal(f.h1Count, 1)
  assert.deepEqual(f.internalLinks, ['https://ex.ma/fr/b'])
})

test('detach : copie profonde égale, objets distincts', () => {
  const src = { a: 'abc', b: ['x'], c: { d: 'y' } }
  const c = detach(src)
  assert.deepEqual(c, src)
  assert.notEqual(c.b, src.b)
  assert.notEqual(c.c, src.c)
})
