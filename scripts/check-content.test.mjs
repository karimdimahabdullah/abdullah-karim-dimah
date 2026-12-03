import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import * as content from '../src/content.js'

const media = JSON.parse(readFileSync(new URL('../src/media.json', import.meta.url), 'utf8'))
const inPublic = (p) => existsSync(new URL(`../public${p}`, import.meta.url))
const slugs = content.projects.map((p) => p.slug)

test('project slugs are unique and URL-safe', () => {
  assert.equal(new Set(slugs).size, slugs.length)
  for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/)
})

test('every project has the fields the pages read', () => {
  for (const p of content.projects) {
    for (const key of ['title', 'org', 'role', 'period', 'year', 'summary']) assert.ok(p[key], `${p.slug}.${key}`)
    assert.ok(p.contributions.length > 0, `${p.slug}.contributions`)
    assert.ok(Array.isArray(p.impact) && Array.isArray(p.skills), `${p.slug} impact/skills`)
  }
})

test('experience links point at real projects', () => {
  for (const e of content.experience) if (e.project) assert.ok(slugs.includes(e.project), `${e.id} -> ${e.project}`)
})

test('every file the site links to exists in public/', () => {
  if (content.site.cv) assert.ok(inPublic(content.site.cv), content.site.cv)
  for (const c of content.certificates) assert.ok(inPublic(c.file), c.file)
  for (const c of content.certificates) assert.ok(c.logo && inPublic(c.logo), `${c.slug} logo: ${c.logo}`)
  for (const e of content.education) if (e.logo) assert.ok(inPublic(e.logo), e.logo)
  assert.ok(content.education.find((e) => e.school.includes('UMaT'))?.logo, 'UMaT education entry has a logo')
  assert.ok(inPublic(media.profile.src), media.profile.src)
  for (const items of Object.values(media.projects)) for (const m of items) assert.ok(inPublic(m.src), m.src)
})

test('media only belongs to known projects; projects without media are allowed', () => {
  for (const slug of Object.keys(media.projects)) assert.ok(slugs.includes(slug), slug)
  assert.ok(slugs.some((s) => !media.projects[s]?.length), 'expected at least one project without photos')
})

test('CV may be absent (hidden) but never an empty string; email is empty or looks like an address', () => {
  assert.ok(content.site.cv === null || content.site.cv.startsWith('/'))
  assert.ok(content.site.email === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.site.email))
})

test('skills: two large and four small, each with content and a real evidence link', () => {
  const sizes = content.skills.map((s) => s.size)
  assert.equal(sizes.filter((s) => s === 'large').length, 2)
  assert.equal(sizes.filter((s) => s === 'small').length, 4)
  for (const s of content.skills) {
    assert.ok(s.title && s.summary, `${s.title} title/summary`)
    assert.ok((s.points?.length || 0) + (s.tools?.length || 0) > 0, `${s.title} has points or tools`)
    assert.ok(slugs.includes(s.evidence.project) || /^#[a-z]+$/.test(s.evidence.href ?? ''), `${s.title} evidence link`)
    if (s.image) assert.ok(inPublic(s.image), s.image)
  }
})

test('pre-university roles fold into an Earlier group; the main timeline opens with Find X', () => {
  const earlier = content.experience.filter((e) => e.earlier).map((e) => e.id)
  assert.deepEqual(earlier, ['zanne', 'teaching', 'ymp'])
  assert.equal(content.experience.find((e) => !e.earlier).id, 'find-x')
})

test('focus courses all exist in the course list, led by the Year 4 protection courses', () => {
  const all = content.courseGroups.flatMap((g) => g.courses.map((c) => c.name))
  for (const name of content.focusCourses) assert.ok(all.includes(name), name)
  assert.deepEqual(content.focusCourses.slice(0, 2), ['Power System Protection & Control', 'High Voltage Engineering'])
  assert.ok(content.focusCourses.length >= 6 && content.focusCourses.length <= 8)
})
