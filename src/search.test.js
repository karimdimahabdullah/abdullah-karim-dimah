import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildIndex, search } from './search.js'

const content = {
  site: { cv: '/cv.pdf' },
  projects: [
    { slug: 'waaw', title: 'WAAW Foundation', org: 'WAAW', role: 'Arduino instructor', period: '2026', summary: 'Sonar prototype', contributions: ['Taught Arduino'], impact: [], skills: ['Arduino'] },
    { slug: 'rentit', title: 'RentIt', org: 'TechCrush', role: 'Backend developer', period: '2026', summary: 'Rental app', contributions: ['Built APIs'], impact: [], skills: ['Node.js', 'C++'] },
  ],
  experience: [{ id: 'x', role: 'Facilitator', org: 'ERA Axis', period: '2026', bullets: ['Teach Arduino weekly'], skills: [], project: null }],
  courseGroups: [{ title: 'Power & Machines', courses: [{ name: 'AC Machines', sem: 'Y3 S1' }] }],
  certificates: [{ title: 'Backend Development', issuer: 'TechCrush', date: '2026', file: '/certificates/t.pdf' }],
}
const index = buildIndex(content)

test('empty or blank query returns nothing', () => {
  assert.deepEqual(search(index, ''), [])
  assert.deepEqual(search(index, '   '), [])
})

test('is case-insensitive and trims stray spaces', () => {
  assert.equal(search(index, '  ARDUINO  ').length, 2)
})

test('every word must match', () => {
  assert.deepEqual(search(index, 'arduino sonar').map((r) => r.title), ['WAAW Foundation'])
})

test('title matches rank before body matches', () => {
  assert.equal(search(index, 'backend')[0].type, 'Certificate')
})

test('punctuation in the query does not throw', () => {
  assert.equal(search(index, 'C++')[0].title, 'RentIt')
  assert.equal(search(index, 'node.js')[0].title, 'RentIt')
  assert.doesNotThrow(() => search(index, '(*[?'))
})

test('links point where the UI expects', () => {
  assert.equal(search(index, 'rentit')[0].href, '#/project/rentit')
  assert.equal(search(index, 'ac machines')[0].href, '#courses')
  assert.equal(search(index, 'cv')[0].href, '/cv.pdf')
})
