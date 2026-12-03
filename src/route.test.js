import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projectSlugFromHash } from './route.js'

const slugs = ['zanne', 'era-axis']

test('reads a known project slug', () => {
  assert.equal(projectSlugFromHash('#/project/zanne', slugs), 'zanne')
  assert.equal(projectSlugFromHash('#/project/era-axis', slugs), 'era-axis')
})

test('returns null for unknown, empty or unrelated hashes', () => {
  for (const h of ['#/project/nope', '#/project/', '#projects', '', undefined, '#/project/zanne/extra']) {
    assert.equal(projectSlugFromHash(h, slugs), null, String(h))
  }
})
