import { test } from 'node:test'
import assert from 'node:assert/strict'

process.env.PAYLOAD_SECRET ||= 'test-secret-for-unit-tests-only'

const { projectHref, linkWithNote } = await import('../../src/components/authority/portfolio-visuals')

test('lien projet : page dans la langue courante si elle existe', () => {
  const p = { slug: 'x', _link: { locale: 'en', slug: 'zrest-visual-identity' } }
  assert.deepEqual(projectHref(p, 'en'), { href: '/en/portfolio/zrest-visual-identity', hrefLang: null })
})

test('lien projet : sans version anglaise ou arabe, renvoie vers la page française, langue indiquée', () => {
  const p = { slug: 'danialand-site-web', _link: { locale: 'fr', slug: 'danialand-site-web' } }
  assert.deepEqual(projectHref(p, 'en'), { href: '/fr/realisations/danialand-site-web', hrefLang: 'fr' })
  assert.equal(linkWithNote(p, 'en').hrefNote, 'in French')
  assert.equal(linkWithNote(p, 'ar').hrefNote, 'بالفرنسية')
  assert.equal(linkWithNote(p, 'fr').hrefNote, null)
})

test('lien projet : jamais d’URL devinée (pas de _link hors français, ou projet sans slug)', () => {
  assert.deepEqual(projectHref({ slug: 'danialand-site-web' }, 'en'), { href: null, hrefLang: null })
  assert.deepEqual(projectHref({ slug: 'danialand-site-web' }, 'fr'), { href: '/fr/realisations/danialand-site-web', hrefLang: null })
  const none = { slug: 'x', _link: null }
  assert.deepEqual(projectHref(none, 'fr'), { href: null, hrefLang: null })
})
