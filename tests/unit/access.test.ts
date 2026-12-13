import { test } from 'node:test'
import assert from 'node:assert/strict'
import { publicPublished, publicVerified } from '../../src/access/roles'

const anon = { req: { user: null } } as never
const staff = { req: { user: { id: 1, roles: ['editor'] } } } as never

test('API publique : brouillons et preuves non vérifiées invisibles pour un visiteur anonyme', () => {
  assert.deepEqual(publicPublished(anon), { _status: { equals: 'published' } })
  assert.equal(publicPublished(staff), true)
  assert.deepEqual(publicVerified({ permission: true })(anon), { and: [{ verified: { equals: true } }, { permission: { equals: 'granted' } }] })
  assert.deepEqual(publicVerified({ drafts: true })(anon), { and: [{ verified: { equals: true } }, { _status: { equals: 'published' } }] })
  assert.equal(publicVerified({ drafts: true })(staff), true)
})
