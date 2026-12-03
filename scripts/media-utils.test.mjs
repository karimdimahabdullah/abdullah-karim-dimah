import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pickEvenly, dedupeBySize } from './media-utils.mjs'

test('pickEvenly returns everything when the list is short', () => {
  assert.deepEqual(pickEvenly([1, 2, 3], 5), [1, 2, 3])
})

test('pickEvenly spreads picks across the whole list', () => {
  const list = Array.from({ length: 100 }, (_, i) => i)
  assert.deepEqual(pickEvenly(list, 4), [0, 25, 50, 75])
})

test('dedupeBySize drops later files with an identical byte size', () => {
  const files = [
    { name: 'a.jpg', size: 10 },
    { name: 'Copy of a.jpg', size: 10 },
    { name: 'b.jpg', size: 11 },
  ]
  assert.deepEqual(dedupeBySize(files).map((f) => f.name), ['a.jpg', 'b.jpg'])
})
