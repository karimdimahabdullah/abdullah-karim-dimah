import { test } from 'node:test'
import assert from 'node:assert/strict'
import { wrap } from './useMarquee.js'

test('wrap keeps the strip inside one copy, in both directions', () => {
  assert.equal(wrap(50, 1000), 50)
  assert.equal(wrap(1000, 1000), 0)
  assert.equal(wrap(1030, 1000), 30)
  assert.equal(wrap(-20, 1000), 980)
  assert.equal(wrap(5, 0), 5) // not laid out yet
})
