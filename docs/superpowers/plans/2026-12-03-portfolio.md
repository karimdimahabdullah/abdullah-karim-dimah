# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the untouched Vite + React starter into Abdullah Karim Dimah's one-page portfolio: hero, about, experience timeline, animated project folders that open into project pages, themed courses, animated certificates, site search and CV download.

**Architecture:** A single React page. All content lives in `src/content.js`; photos are compressed once by a Node script into `public/media/` and described in `src/media.json`. Project pages are a `<dialog>` addressed by the URL hash `#/project/<slug>`. Motion is plain CSS plus IntersectionObserver and the View Transitions API. Search is a small pure module over the content.

**Tech Stack:** Vite 8, React 19, plain CSS, `sharp` (dev-only, image script), Node 26 built-in test runner (`node --test`).

**Spec:** `docs/superpowers/specs/2026-12-03-portfolio-design.md`

## Global Constraints

- Name everywhere on the site: **Abdullah Karim Dimah** (first name first).
- Colours: background `#f8fafc`, surface `#ffffff`, ink `#0f172a`, muted `#64748b`, hairline `rgba(15,23,42,.08)`, accent `#1a4be0`, accent ink `#ffffff`.
- Fonts: Funnel Display (headings, weight 400, letter-spacing −0.025em), Funnel Sans (body 16px), system-ui fallback.
- Cards: radius 12px; shadow `0 0 0 1px <hairline>, 0 16px 32px -16px rgba(15,23,42,.3)`. Max content width 1180px.
- No runtime dependencies beyond `react` and `react-dom`. Only dev dependency added: `sharp`.
- Every animation is disabled or reduced under `prefers-reduced-motion: reduce`.
- Text contrast ≥ 4.5:1; visible focus ring (accent, 2px, offset 2px); every control usable by keyboard.
- Project URL format: `#/project/<slug>`; slugs: `find-x-power, era-axis, waaw, zanne, mastercard, time-project, teaching, rentit, unihubs, electoral-2024`.
- `site.cv` stays `null` until the owner supplies a public CV (no home address/phone). With `null`, every "Download CV" control is hidden.
- `site.email` stays `''` in code written by the agent; the owner types their own contact address in (Task 11, Step 1). With `''`, the email link is hidden.
- `npm run lint`, `npm test` and `npm run build` must pass at the end of every task (Task 1: lint and build only).
- Commit messages end with the line `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **A shared link to a project, good or bad.** Opening `/#/project/zanne` directly shows that project; `/#/project/nope` or `/#/project/` shows the normal page with the hash cleared and no error. → pinned in Task 4 (`route.test.js`) and checked by hand in Task 7.
2. **Search input with punctuation or stray spaces.** `"  arduino  "`, `"C++"`, `"node.js"` never throw and return sensible results. → pinned in Task 4 (`search.test.js`).
3. **Projects with no photos, no CV file, no email yet.** `find-x-power`, `rentit`, `unihubs`, `electoral-2024` have no media; `site.cv` is `null`; `site.email` is `''`. These must render a text cover, no empty gallery, no broken CV or mail link. → pinned in Task 3 (`check-content.test.mjs`) and checked by hand in Tasks 5 and 7.
4. **A 360px-wide phone.** The folder row scrolls sideways inside itself, the page never scrolls sideways, the project dialog fits the screen. → checked by hand in Task 10.
5. **Escape and Back inside a project.** Esc while a photo is enlarged closes only the photo; Esc again closes the project; the browser Back button closes the project. → checked by hand in Task 7.

---

## File map

| File | Responsibility |
|---|---|
| `index.html` | Meta, fonts, `<noscript>` fallback |
| `public/favicon.svg`, `public/robots.txt` | Icon, crawler rules |
| `scripts/media-utils.mjs` (+ `.test.mjs`) | Pure helpers: de-duplicate copies, even sampling |
| `scripts/prepare-media.mjs` | One-off: compress photos, copy video and certificates, write `src/media.json` |
| `scripts/check-content.test.mjs` | Every file the site links to exists; content shape is valid |
| `src/content.js` | All words on the site |
| `src/media.json` | Generated list of photos per project + profile |
| `src/search.js` (+ `.test.js`) | `buildIndex(content)`, `search(index, query)` |
| `src/route.js` (+ `.test.js`) | `projectSlugFromHash(hash, slugs)` |
| `src/useInView.js` | IntersectionObserver hook |
| `src/index.css` | Tokens, base, shared utilities |
| `src/App.jsx` | Page composition, hash routing, `Ctrl/⌘ K` |
| `src/components/*.jsx` + `.css` | One component per section/widget |

---

### Task 1: Clean starter, git, base styles

**Files:**
- Delete: `src/App.css`, `src/assets/` (all), `public/icons.svg`, `src/layouts/`, `src/pages/`, `src/routes/`
- Modify: `.gitignore`, `eslint.config.js`, `package.json` (scripts), `index.html`, `public/favicon.svg`, `src/index.css`, `src/App.jsx`
- Create: `public/robots.txt`

**Interfaces:**
- Produces: CSS classes used by every later task: `.container .section .section-head .eyebrow .lead .btn .btn-primary .btn-ghost .chip .chips .card .reveal .is-in .visually-hidden .skip-link`; CSS variables `--bg --surface --ink --muted --line --accent --accent-ink --accent-soft --radius --shadow --font-display --font-text --max --nav-h --ease`; keyframes `rise`; npm scripts `test`, `media`.

- [ ] **Step 1: Initialise git and ignore local tooling**

```bash
cd C:/Users/karim/portfolio
git init -b main
```

Append to `.gitignore`:

```
# local tooling
.venv
.agents/
.codex/
.claude/settings.local.json
skills-lock.json
```

- [ ] **Step 2: Remove starter files**

```bash
rm -rf src/App.css src/assets public/icons.svg src/layouts src/pages src/routes
```

- [ ] **Step 3: Update `eslint.config.js`** (ignore tool folders, lint `.mjs`, Node globals for scripts/tests)

```js
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', '.venv', '.agents', '.codex', '.claude']),
  {
    files: ['**/*.{js,jsx,mjs}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    files: ['scripts/**/*.mjs', '**/*.test.{js,mjs}'],
    languageOptions: { globals: globals.node },
  },
])
```

- [ ] **Step 4: Add scripts to `package.json`** (inside `"scripts"`, keep existing ones)

```json
"test": "node --test \"src/**/*.test.js\" \"scripts/**/*.test.mjs\"",
"media": "node scripts/prepare-media.mjs"
```

- [ ] **Step 5: Replace `index.html`**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Abdullah Karim Dimah — Electrical &amp; Electronic Engineering</title>
    <meta name="description" content="Portfolio of Abdullah Karim Dimah, final-year Electrical and Electronic Engineering student at UMaT, Ghana: projects, experience, courses, certificates and CV." />
    <meta name="theme-color" content="#f8fafc" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Abdullah Karim Dimah — Electrical &amp; Electronic Engineering" />
    <meta property="og:description" content="Projects, experience, courses and certificates." />
    <meta property="og:image" content="/og.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Funnel+Sans:wght@300..800&display=swap" />
  </head>
  <body>
    <noscript>
      <p style="font-family:system-ui;padding:24px">Abdullah Karim Dimah's portfolio needs JavaScript to display. Please enable it and reload.</p>
    </noscript>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 6: Replace `public/favicon.svg` and create `public/robots.txt`**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1a4be0"/><text x="32" y="44" font-family="system-ui,sans-serif" font-size="34" font-weight="600" text-anchor="middle" fill="#fff">A</text></svg>
```

```
User-agent: *
Allow: /
```

- [ ] **Step 7: Replace `src/index.css`**

```css
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --ink: #0f172a;
  --muted: #64748b;
  --line: rgba(15, 23, 42, 0.08);
  --accent: #1a4be0;
  --accent-ink: #ffffff;
  --accent-soft: rgba(26, 75, 224, 0.08);
  --radius: 12px;
  --shadow: 0 0 0 1px var(--line), 0 16px 32px -16px rgba(15, 23, 42, 0.3);
  --font-display: 'Funnel Display', system-ui, sans-serif;
  --font-text: 'Funnel Sans', system-ui, sans-serif;
  --max: 1180px;
  --nav-h: 68px;
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  color-scheme: light;
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: calc(var(--nav-h) + 16px); }
body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.6 var(--font-text); -webkit-font-smoothing: antialiased; }
h1, h2, h3 { font-family: var(--font-display); font-weight: 400; letter-spacing: -0.025em; line-height: 1.05; margin: 0; }
h2 { font-size: clamp(2.25rem, 5vw, 3.75rem); }
h3 { font-size: 1.35rem; letter-spacing: -0.01em; line-height: 1.2; }
p { margin: 0; }
a { color: inherit; }
img, video { max-width: 100%; display: block; }
button { font: inherit; color: inherit; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 4px; }

.container { width: min(100% - 40px, var(--max)); margin-inline: auto; }
.section { padding-block: clamp(72px, 10vw, 128px); }
.section-head { display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 24px; margin-bottom: 48px; }
.eyebrow { font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-bottom: 16px; }
.lead { color: var(--muted); font-size: 1.125rem; max-width: 60ch; }

.btn { display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 18px; border: 0; border-radius: 8px; text-decoration: none; font-weight: 500; cursor: pointer; transition: transform 0.2s var(--ease), background 0.2s; }
.btn-primary { background: var(--accent); color: var(--accent-ink); }
.btn-primary:hover { background: #163fc0; }
.btn-ghost { background: transparent; box-shadow: inset 0 0 0 1px var(--line); }
.btn-ghost:hover { background: var(--surface); }
.btn:active { transform: translateY(1px); }

.chips { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 0; padding: 0; }
.chip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: var(--surface); box-shadow: inset 0 0 0 1px var(--line); font-size: 0.85rem; }
.card { background: var(--surface); border-radius: var(--radius); box-shadow: var(--shadow); }

.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.skip-link { position: absolute; left: 12px; top: -60px; z-index: 50; padding: 10px 14px; border-radius: 8px; background: var(--accent); color: var(--accent-ink); }
.skip-link:focus { top: 12px; }

.reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s var(--ease), transform 0.7s var(--ease); }
.reveal.is-in { opacity: 1; transform: none; }

@keyframes rise { from { opacity: 0; transform: translateY(20px); } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; transition-delay: 0s !important; scroll-behavior: auto !important; }
  .reveal { opacity: 1; transform: none; }
}
```

- [ ] **Step 8: Replace `src/App.jsx` with a placeholder** (replaced in Task 5)

```jsx
export default function App() {
  return (
    <main className="container section">
      <h1>Abdullah Karim Dimah</h1>
    </main>
  )
}
```

- [ ] **Step 9: Verify**

Run: `npm run lint && npm run build`
Expected: both succeed; `dist/` created. (`npm test` has no test files yet; skip it in this task only.)

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "chore: replace Vite starter with portfolio base styles

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Media pipeline

**Files:**
- Create: `scripts/media-utils.mjs`, `scripts/media-utils.test.mjs`, `scripts/prepare-media.mjs`
- Generated: `public/media/**`, `public/certificates/*.pdf`, `public/og.jpg`, `src/media.json`

**Interfaces:**
- Produces `src/media.json` with this exact shape (later tasks read it):

```json
{
  "profile": { "src": "/media/profile.webp", "w": 900, "h": 1182 },
  "projects": {
    "zanne": [
      { "type": "image", "src": "/media/zanne/01.webp", "w": 1600, "h": 1200, "source": "Copy of IMG_1234.jpeg" }
    ],
    "mastercard": [
      { "type": "video", "src": "/media/mastercard/21.mp4", "source": "21.mp4" }
    ]
  }
}
```

- Produces certificate files: `/certificates/era-axis-software-development.pdf`, `/certificates/techcrush-backend-development.pdf`, `/certificates/youth-model-parliament-appointment.pdf`.

- [ ] **Step 1: Write the failing test** `scripts/media-utils.test.mjs`

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test scripts/media-utils.test.mjs`
Expected: FAIL — `Cannot find module ... media-utils.mjs`

- [ ] **Step 3: Write `scripts/media-utils.mjs`**

```js
// Evenly spaced picks so a long folder is represented start to finish.
export function pickEvenly(list, n) {
  if (list.length <= n) return list
  return Array.from({ length: n }, (_, i) => list[Math.floor((i * list.length) / n)])
}

// shortcut: identical byte size is treated as a duplicate ("Copy of …" files); upgrade to a content hash if two different photos ever collide
export function dedupeBySize(files) {
  const seen = new Set()
  return files.filter((f) => (seen.has(f.size) ? false : seen.add(f.size)))
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test scripts/media-utils.test.mjs`
Expected: 3 passing.

- [ ] **Step 5: Install sharp**

Run: `npm install --save-dev sharp`
Expected: installs `sharp` and its Windows x64 binary. If install fails, stop and report the error to the owner.

- [ ] **Step 6: Write `scripts/prepare-media.mjs`**

```js
import sharp from 'sharp'
import { copyFile, mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dedupeBySize, pickEvenly } from './media-utils.mjs'

const SRC = process.argv[2]
if (!SRC) {
  console.error('Usage: npm run media -- "C:/Users/karim/Desktop/doc"')
  process.exit(1)
}

const PUBLIC = fileURLToPath(new URL('../public/', import.meta.url))
const MANIFEST = fileURLToPath(new URL('../src/media.json', import.meta.url))
const MAX_PHOTOS = 12
const IMAGE = new Set(['.jpg', '.jpeg', '.png', '.webp'])
const VIDEO = new Set(['.mp4'])

// pick: exact source file names to use, in display order (first = folder cover). Empty = sample evenly.
const PROJECTS = {
  'era-axis': { dirs: ['WhatsApp Unknown 2026-12-03 at 12.41.11 AM', 'WhatsApp Unknown 2026-12-03 at 12.41.18 AM'], pick: [] },
  waaw: { dirs: ['Waaw foundation pics'], pick: [] },
  zanne: { dirs: ['Zanne_pics-20261203T000442Z-1-001/Zanne_pics'], pick: [] },
  mastercard: { dirs: ['Mastercard_Project_pics-20261203T000524Z-1-001/Mastercard_Project_pics'], pick: [] },
  'time-project': { dirs: ['Some pictures from Time_project-20261203T000529Z-1-001/Some pictures from Time_project'], pick: [] },
  teaching: { dirs: ['Awards_to_students_pics-20261203T000520Z-1-001/Awards_to_students_pics'], pick: [] },
}
const PROFILE = 'IMG_0060.PNG'
const CERTIFICATES = {
  'era-axis-software-development.pdf': 'certificates/ERA-AXIS-Certificate-frontend dev.pdf',
  'techcrush-backend-development.pdf': 'certificates/Tech-Crush Backend Dev.pdf',
  'youth-model-parliament-appointment.pdf': 'certificates/YMC CONFIRMATION LETTER.pdf',
}

async function listFiles(dirs) {
  const out = []
  for (const dir of dirs) {
    for (const name of (await readdir(join(SRC, dir))).sort()) {
      const path = join(SRC, dir, name)
      const info = await stat(path)
      if (info.isFile()) out.push({ name, path, size: info.size, ext: extname(name).toLowerCase() })
    }
  }
  return out
}

async function toWebp(input, output, width) {
  const { width: w, height: h } = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toFile(output)
  return { w, h }
}

await rm(join(PUBLIC, 'media'), { recursive: true, force: true })
await rm(join(PUBLIC, 'certificates'), { recursive: true, force: true })
await mkdir(join(PUBLIC, 'media'), { recursive: true })

const manifest = { profile: null, projects: {} }
const profileSrc = join(SRC, PROFILE)
manifest.profile = { src: '/media/profile.webp', ...(await toWebp(profileSrc, join(PUBLIC, 'media', 'profile.webp'), 900)) }
await sharp(profileSrc)
  .rotate()
  .resize(1200, 630, { fit: 'contain', background: '#f8fafc' })
  .jpeg({ quality: 80 })
  .toFile(join(PUBLIC, 'og.jpg'))

for (const [slug, { dirs, pick }] of Object.entries(PROJECTS)) {
  const files = await listFiles(dirs)
  const images = dedupeBySize(files.filter((f) => IMAGE.has(f.ext)))
  const chosen = pick.length
    ? pick.map((name) => {
        const found = images.find((f) => f.name === name)
        if (!found) throw new Error(`${slug}: picked file "${name}" not found`)
        return found
      })
    : pickEvenly(images, MAX_PHOTOS)

  const outDir = join(PUBLIC, 'media', slug)
  await mkdir(outDir, { recursive: true })
  const items = []
  for (const [i, f] of chosen.entries()) {
    const file = `${String(i + 1).padStart(2, '0')}.webp`
    try {
      items.push({ type: 'image', src: `/media/${slug}/${file}`, ...(await toWebp(f.path, join(outDir, file), 1600)), source: f.name })
    } catch (err) {
      console.warn(`skip ${slug}/${f.name}: ${err.message}`)
    }
  }
  for (const f of files.filter((f) => VIDEO.has(f.ext))) {
    const file = f.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')
    await copyFile(f.path, join(outDir, file))
    items.push({ type: 'video', src: `/media/${slug}/${file}`, source: f.name })
  }
  manifest.projects[slug] = items
  console.log(`${slug}: ${items.length} files (from ${images.length} unique images)`)
}

await mkdir(join(PUBLIC, 'certificates'), { recursive: true })
for (const [out, src] of Object.entries(CERTIFICATES)) await copyFile(join(SRC, src), join(PUBLIC, 'certificates', out))

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log('wrote src/media.json')
```

- [ ] **Step 7: Run it**

Run: `npm run media -- "C:/Users/karim/Desktop/doc"`
Expected: one line per project (e.g. `zanne: 12 files …`, `mastercard: 13 files …` including the video), then `wrote src/media.json`. Then `du -sh public/media` should be roughly 15 MB or less.

- [ ] **Step 8: Curate the photos**

Look at every file in `public/media/<slug>/` (the Read tool shows images). For each project, replace weak picks: blurry shots, chat screenshots, near-duplicates, and close-ups where a child is the main subject. To replace, put the `source` names of the photos you want (from `src/media.json`, or from the source folder listing) into that project's `pick` array in `scripts/prepare-media.mjs`, best photo first (it becomes the folder cover), at most 12. Re-run Step 7. Repeat until each project's first photo is a strong cover.

- [ ] **Step 9: Verify and commit**

Run: `npm test && npm run lint && npm run build`
Expected: all pass.

```bash
git add -A
git commit -m "feat: add media pipeline with compressed project photos and certificates

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Site content + content check

**Files:**
- Create: `src/content.js`, `scripts/check-content.test.mjs`

**Interfaces:**
- Consumes: `src/media.json` (Task 2), files under `public/`.
- Produces named exports from `src/content.js`:
  - `site: { name, title, tagline, summary: string[], email: string, location, cv: string|null, linkedin: string, github: string, updated: 'YYYY-MM-DD' }`
  - `education: { school, detail }[]`
  - `stats: { value: number, decimals?: number, suffix?: string, label: string }[]`
  - `experience: { id, role, org, period, bullets: string[], skills: string[], project: string|null }[]`
  - `projects: { slug, title, org, role, period, year, summary, contributions: string[], impact: string[], skills: string[] }[]`
  - `courseGroups: { title, general?: true, courses: { name, sem }[] }[]`
  - `certificates: { slug, title, issuer, date, file }[]`

- [ ] **Step 1: Write the failing test** `scripts/check-content.test.mjs`

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test scripts/check-content.test.mjs`
Expected: FAIL — `Cannot find module ... src/content.js`

- [ ] **Step 3: Write `src/content.js`**

```js
// All words on the site. Edit here; components only read these exports.

export const site = {
  name: 'Abdullah Karim Dimah',
  title: 'Electrical & Electronic Engineering · UMaT',
  tagline:
    'Final-year Electrical and Electronic Engineering student. I install and test electrical systems, teach Arduino and electronics, and lead community education projects. My goal is power systems engineering in protection and relays.',
  summary: [
    'I am a final-year engineering student at the University of Mines and Technology, Tarkwa, and I like turning problems people face into practical solutions.',
    'I have wired houses with Find X Power Systems, taught Arduino to hundreds of students, built backend systems, and co-founded an education program in my home district. I want to become a power systems engineer in protection and relays, with my theory backed by real site experience.',
  ],
  email: '', // owner types their public contact address here (Task 11, Step 1); empty hides the link
  location: 'Tarkwa, Ghana',
  cv: null, // set to '/cv.pdf' once a public CV (no home address or phone numbers) is in public/
  linkedin: '',
  github: '',
  updated: '2026-12-03',
}

export const education = [
  { school: 'University of Mines and Technology (UMaT), Tarkwa', detail: 'BSc Electrical and Electronic Engineering · 2023 – 2027 (expected) · CWA 80.20, First Class' },
  { school: 'Nandom Senior High School, Nandom', detail: 'General Science · 2017 – 2020' },
]

export const stats = [
  { value: 250, suffix: '+', label: 'basic school students mentored through the Zanne program' },
  { value: 1000, suffix: '+', label: 'voters registered by our team in 2024' },
  { value: 200, suffix: '+', label: 'senior high students taught Arduino with WAAW' },
  { value: 80.2, decimals: 2, label: 'cumulative weighted average after Year 3 (First Class)' },
]

export const experience = [
  {
    id: 'find-x',
    role: 'Electrical Installation Intern, now part-time',
    org: 'Find X Power Systems',
    period: 'Sep 2026 – present',
    bullets: [
      'Wired sockets, lighting, water heaters, and fan and AC switches on a guest-house project, then finished most of the remaining rooms on my own.',
      'Installed a distribution board, earthed a full house, ran continuity and earth tests, and helped install two supply poles.',
    ],
    skills: ['Domestic wiring', 'Earthing', 'Testing', 'Pole installation'],
    project: 'find-x-power',
  },
  {
    id: 'era-tech',
    role: 'Technician & Training Executive',
    org: 'ERA Axis',
    period: 'Nov 2026 – Jul 2027',
    bullets: [
      'Inspect and troubleshoot Arduino kits and ERA dev boards before and after every session.',
      'Prepare session guides and projects, brief tutors, and run a feedback process for facilitators and students.',
    ],
    skills: ['Hardware troubleshooting', 'Session planning'],
    project: 'era-axis',
  },
  {
    id: 'era-facilitator',
    role: 'STEM/Robotics Facilitator',
    org: 'ERA Axis',
    period: 'Jun 2026 – Jun 2027',
    bullets: [
      'Teach Arduino to 50+ students from Years 1 to 4 in two 2-hour sessions every week.',
      'Mentor two student teams; led a 4-member team that built an automatic irrigation system for dry-season crops.',
    ],
    skills: ['Arduino', 'Teaching', 'Mentoring'],
    project: 'era-axis',
  },
  {
    id: 'waaw',
    role: 'Project Engineer & Arduino Instructor',
    org: 'WAAW Foundation',
    period: 'Jun – Aug 2026',
    bullets: [
      'Taught Arduino to 200+ senior high students, over 60% of them female, using a sonar prototype our team built.',
      'Ran light-sensing and automatic-dustbin sessions at one junior high and three basic schools.',
    ],
    skills: ['Arduino', 'Prototyping', 'STEM outreach'],
    project: 'waaw',
  },
  {
    id: 'electoral',
    role: 'Presiding Officer · Coalition Officer · Data Entry Clerk',
    org: 'Electoral Commission of Ghana',
    period: '2024',
    bullets: [
      'Led a 4-member polling station team in the 2024 presidential and parliamentary elections.',
      'Our registration team registered 1,000+ voters across Sissala East and the Tumu area, 30% more than in previous registration years.',
    ],
    skills: ['Team leadership', 'Data entry', 'Community outreach'],
    project: 'electoral-2024',
  },
  {
    id: 'zanne',
    role: 'Co-Founder & Base Manager',
    org: 'Zanne Educational Program',
    period: '2020 – 2023',
    bullets: ['Co-founded and ran an initiative in Tumu that mentored 250+ final-year basic school students.'],
    skills: ['Leadership', 'Program management'],
    project: 'zanne',
  },
  {
    id: 'teaching',
    role: 'Teacher & Tutor',
    org: 'Grace Provider Academy · Fountain Gate International School',
    period: '2020 – 2023',
    bullets: [
      'Taught Integrated Science to 200+ JHS students and launched a schoolwide quiz competition.',
      'Taught 50+ Basic 6 learners and typed, formatted and proofread all of the school’s examination papers.',
    ],
    skills: ['Science teaching', 'Classroom management'],
    project: 'teaching',
  },
  {
    id: 'ymp',
    role: 'Member of Parliament · Club General Secretary',
    org: 'Youth Model Parliament, Nandom SHS',
    period: '2019 – 2020',
    bullets: [
      'Reviewed national policies and reported back to authorities at Sissala East district level.',
      'Wrote to the school administration to organise mathematics and science competitions.',
    ],
    skills: ['Policy review', 'Public speaking'],
    project: null,
  },
]

export const projects = [
  {
    slug: 'find-x-power',
    title: 'Find X Power Systems',
    org: 'Find X Power Systems',
    role: 'Electrical installation intern, now part-time',
    period: 'Sep 2026 – present',
    year: '2026',
    summary:
      'Find X Power Systems is a start-up electrical installation company. I joined as an intern on 1 September 2026 and stayed on part-time after the internship ended on 9 October. Most of my work has been on a guest-house project and on new houses.',
    contributions: [
      'Learned by watching a technician, then took my own share of the wiring on the guest-house project. I was later trusted to finish almost all of the remaining rooms on my own.',
      'Wired and installed power sockets, lighting, water heaters, and fan and air-conditioner switches; fitted fans and light fittings, including chandeliers.',
      'Installed and connected a consumer distribution board and completed the earthing of a full house.',
      'Ran continuity and earth tests on the installed wiring.',
      'Chiselled for conduit on new houses and on changes customers asked for.',
      'Helped install two poles to supply a consumer’s home: dug the holes, raised the poles, fixed the cross-arms, ran the conductors and, under supervision, connected them to the line.',
    ],
    impact: [
      'Most of the guest house’s final rooms wired on my own',
      'A full-house earthing system completed',
      'Two poles installed for a new consumer connection',
    ],
    skills: ['Domestic wiring', 'Distribution boards', 'Earthing', 'Continuity & earth testing', 'Conduit chiselling', 'Pole installation', 'Reading electrical drawings'],
  },
  {
    slug: 'era-axis',
    title: 'ERA Axis STEM & Robotics',
    org: 'ERA Axis',
    role: 'STEM/Robotics facilitator; Technician & Training Executive',
    period: 'Jun 2026 – Jul 2027',
    year: '2026',
    summary:
      'ERA Axis is an ed-tech company that partners with Mastercard to teach STEM to more than 8,000 learners at universities including KNUST and UMaT. I run Arduino sessions at UMaT and look after the kits and session plans the other facilitators use.',
    contributions: [
      'Teach Arduino to 50+ students from Years 1 to 4 in two 2-hour sessions every week, from the fundamentals up to projects that solve real problems.',
      'Mentor two teams of five students through the courses they find difficult.',
      'Led a 4-member team that built an automatic irrigation system for dry-season crops.',
      'Inspect ERA dev boards and Arduino kits before they go out and when they come back, and troubleshoot faulty kits before sessions.',
      'Prepare the teaching guide and project for each session and brief tutors beforehand.',
      'Set up a feedback process for facilitators and students to improve the sessions.',
    ],
    impact: ['50+ students taught every week', '2 student teams mentored', 'Commended by ERA Axis for keeping the club and its sessions running'],
    skills: ['Arduino', 'Teaching & facilitation', 'Mentoring', 'Hardware troubleshooting', 'Session planning'],
  },
  {
    slug: 'waaw',
    title: 'WAAW Foundation: Women in STEM',
    org: 'WAAW Foundation',
    role: 'Project engineer & Arduino instructor',
    period: 'Jun – Aug 2026',
    year: '2026',
    summary:
      'WAAW Foundation works to bring more girls and young women into STEM. Our university team built working prototypes and took them into senior high, junior high and basic schools to teach the electronics and code behind them.',
    contributions: [
      'As the Arduino programmer on a team of 11, built a sonar prototype and taught Arduino fundamentals to over 200 students at FIASEC Senior High School, over 60% of them female, walking them through the sonar code.',
      'At the science tutor’s request, explained the project on video to the school’s two senior prefects and answered their questions.',
      'Taught 40+ junior high students at UBAS, Tarkwa, to build an LDR circuit that switches a light on at night and off in the day, and linked it to automatic street lighting.',
      'Built an automatic dustbin prototype with my team and demonstrated it to 40+ students at each of three basic schools in Bogoso, leading the full session at Bogoso Islamic Basic School.',
    ],
    impact: ['200+ SHS students taught Arduino, over 60% female', '40+ JHS students built a light-sensing circuit', 'Invited back by the schools to teach STEM'],
    skills: ['Arduino programming', 'Circuit wiring & simulation', 'Prototype development', 'STEM teaching', 'Public demonstration'],
  },
  {
    slug: 'zanne',
    title: 'Zanne Educational Program',
    org: 'Zanne Educational Program, Tumu',
    role: 'Co-founder & base manager',
    period: '2020 – 2023',
    year: '2020',
    summary: 'A community education initiative in Tumu that I co-founded to mentor final-year basic school students preparing for the BECE.',
    contributions: [
      'Co-founded the program and managed its base in Tumu for three years.',
      'Mentored 250+ final-year basic school students.',
      'Taught practical science to 60+ BECE candidates.',
      'Organised the supply of sanitary pads to 30+ girls.',
    ],
    impact: ['250+ students mentored', '60+ BECE candidates taught practical science', '30+ girls supplied with sanitary pads'],
    skills: ['Leadership', 'Program management', 'Science teaching', 'Mentoring', 'Community outreach'],
  },
  {
    slug: 'mastercard',
    title: 'Mastercard Community Development Project',
    org: 'Mastercard community development project',
    role: 'Instructor',
    period: '2021 – 2022',
    year: '2021',
    summary: 'A community development project for women and teenagers that taught practical production skills.',
    contributions: ['Trained 12+ women to produce liquid soap and shower gel.'],
    impact: ['12+ women trained in liquid soap and shower-gel production'],
    skills: ['Practical training', 'Community development'],
  },
  {
    slug: 'time-project',
    title: 'TIME Project',
    org: 'TIME Project',
    role: 'Instructor & slide designer',
    period: '2021 – 2022',
    year: '2021',
    summary: 'A project that prepared final-year WASSCE candidates to use their CASIO calculators well in the mathematics exam.',
    contributions: [
      'Taught WASSCE candidates to use CASIO calculators effectively in mathematics examinations.',
      'Designed the slide decks used in the lessons, built around the Calmatics calculator textbook.',
    ],
    impact: ['Final-year WASSCE candidates trained in exam calculator technique'],
    skills: ['Teaching', 'Slide design', 'Mathematics'],
  },
  {
    slug: 'teaching',
    title: 'Grace Provider Academy & Fountain Gate',
    org: 'Grace Provider Academy · Fountain Gate International School',
    role: 'Teacher & tutor',
    period: '2020 – 2023',
    year: '2020',
    summary: 'Before university I taught at two schools: Integrated Science at Grace Provider Academy and Basic 6 at Fountain Gate International School.',
    contributions: [
      'Taught Integrated Science to 200+ JHS students and served as Form Master for 50+.',
      'Ran extra classes so final-year students finished the syllabus before their exams.',
      'Started a schoolwide quiz competition between classes at different levels.',
      'Taught 50+ Basic 6 learners at Fountain Gate and typed, formatted and proofread all of the school’s examination papers.',
    ],
    impact: ['200+ JHS students taught Integrated Science', '50+ Basic 6 learners taught', 'Schoolwide quiz competition launched'],
    skills: ['Science teaching', 'Classroom management', 'Event organisation', 'Exam preparation'],
  },
  {
    slug: 'rentit',
    title: 'RentIt: TechCrush capstone',
    org: 'TechCrush Scholars Program',
    role: 'Backend developer',
    period: '2026',
    year: '2026',
    summary:
      'RentIt is an equipment rental web app built by a team of 60+ TechCrush scholars. Users list items for rent and rent from each other, with separate renter, owner and admin roles.',
    contributions: [
      'Built the rental lifecycle logic that moves a rental through its stages, such as a request being approved or a return being confirmed, and checks each step.',
      'Designed REST endpoints and tested them in Postman.',
      'Worked in Git alongside a team of 60+.',
    ],
    impact: ['Graded and ranked among the cohort’s capstone projects', 'Completed the 15-week backend development bootcamp with a certificate'],
    skills: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Git', 'Postman'],
  },
  {
    slug: 'unihubs',
    title: 'UNIHUBS (Erasmus+)',
    org: 'UNIHUBS Project, EU-funded Erasmus+',
    role: 'Team lead, business development',
    period: 'Aug – Sep 2026',
    year: '2026',
    summary:
      'UNIHUBS is an EU-funded Erasmus+ project linking universities with industry on digital skills, entrepreneurship and job readiness. It ran a brokerage event and a five-week innovation program.',
    contributions: [
      'Engaged with 30+ industry mentors on digital skills, virtual mobility and the gig economy at the brokerage event.',
      'Led a team of 5 through the five-week innovation program to propose an auto-rickshaw ride service for students on campus.',
      'Used the Business Model Canvas to define customer segments, revenue streams and costs, and presented the proposal to the international UNIHUBS panel.',
    ],
    impact: ['Pitched to an international panel', 'Earned the program completion certificate'],
    skills: ['Business Model Canvas', 'Pitch development', 'Digital marketing strategy', 'Team leadership'],
  },
  {
    slug: 'electoral-2024',
    title: 'Electoral Commission of Ghana, 2024',
    org: 'Electoral Commission of Ghana',
    role: 'Presiding officer, coalition officer, data entry clerk',
    period: '2024',
    year: '2024',
    summary: 'During the 2024 voter registration and general election I worked with the Electoral Commission in the Sissala East district of the Upper West Region.',
    contributions: [
      'As a data entry clerk in voter registration, entered voter details and generated voter ID cards. I was kept on as the sole clerk for the final phase because of my daily registration records.',
      'As coalition officer and co-lead for the Bujan and Challu electoral areas, organised a candidates’ forum observed by a chief and an assembly member, and interpreted between English and the local dialect.',
      'Served on a five-person panel verifying applications for assembly member and unit committee posts, and caught an error the rest of the team had missed.',
      'As presiding officer for a polling station, led a team of 4 and secured furniture from a nearby school when none had arrived on election morning.',
      'Finished collation first at my station, then helped the district collate results from other presiding officers.',
    ],
    impact: ['1,000+ voters registered by our team, 30% more than previous registration years (per the Commission’s supervisor)', 'Polling station results submitted first', 'Retained as sole clerk for the final registration phase'],
    skills: ['Team leadership', 'Electoral procedures', 'Data entry & verification', 'Community outreach', 'Interpretation'],
  },
]

const c = (name, sem) => ({ name, sem })

export const courseGroups = [
  {
    title: 'Power & Machines',
    courses: [
      c('Applied Electricity', 'Y1 S1'), c('Transformers & DC Machines', 'Y2 S1'), c('AC Machines', 'Y3 S1'),
      c('Power Generation & Supply', 'Y3 S1'), c('Power Electronics', 'Y3 S1'), c('Utilisation of Electrical Power', 'Y3 S2'),
    ],
  },
  {
    title: 'Electronics & Control',
    courses: [
      c('Basic Electronics', 'Y1 S2'), c('Instruments & Measurements', 'Y1 S2'), c('Linear Electronics', 'Y2 S1'),
      c('Circuit Theory', 'Y2 S2'), c('Digital Electronics', 'Y2 S2'), c('Industrial Electronics', 'Y2 S2'),
      c('Electromagnetic Field Theory', 'Y2 S2'), c('Control Systems', 'Y3 S1'), c('Signals & Systems', 'Y3 S2'),
      c('Microprocessors & Digital Control Systems', 'Y3 S2'),
    ],
  },
  {
    title: 'Computing',
    courses: [
      c('Introduction to Computing', 'Y1 S1'), c('Introduction to Computer Programming', 'Y1 S1'), c('Object-Oriented Programming', 'Y1 S2'),
      c('Programming in MATLAB/Simulink', 'Y2 S1'), c('Programming in LabVIEW', 'Y2 S1'), c('AI in Engineering', 'Y3 S1'),
      c('Data Science & Machine Learning', 'Y3 S2'),
    ],
  },
  {
    title: 'Mathematics',
    courses: [
      c('Linear Algebra', 'Y1 S1'), c('Calculus', 'Y1 S2'), c('Differential Equations', 'Y2 S1'),
      c('Mathematical Analysis', 'Y2 S2'), c('Numerical Analysis', 'Y3 S1'), c('Probability & Statistics', 'Y3 S1'),
    ],
  },
  {
    title: 'Engineering Practice',
    courses: [
      c('Technical Drawing', 'Y1 S1'), c('Electrical Engineering Drawing', 'Y1 S1'), c('Basic Mechanics', 'Y1 S1'),
      c('Engineering Drawing', 'Y1 S2'), c('Strength of Materials', 'Y1 S2'), c('Basic Materials Science', 'Y1 S2'),
      c('Thermodynamics', 'Y2 S1'), c('Workshop Technology & Practice', 'Y2 S1'), c('Fluid Mechanics', 'Y2 S2'),
      c('Engineering Practice', 'Y2 S2'), c('Research Methods & Ethics', 'Y3 S2'), c('Field Trip & Technical Report Writing', 'Y3 S2'),
    ],
  },
  {
    title: 'General',
    general: true,
    courses: [
      c('Basic French I', 'Y1 S1'), c('Communication Skills I', 'Y1 S1'), c('Basic French II', 'Y1 S2'),
      c('Communication Skills II', 'Y1 S2'), c('General Psychology', 'Y2 S1'), c('Critical Thinking & Integrated Thought', 'Y2 S2'),
      c('Environmental Management', 'Y3 S1'), c('Basic Communication & Systems', 'Y3 S2'), c('Business Entrepreneurship', 'Y3 S2'),
    ],
  },
]

export const certificates = [
  { slug: 'era-axis', title: 'Software Development Bootcamp', issuer: 'ERA Axis', date: '13 Oct 2026', file: '/certificates/era-axis-software-development.pdf' },
  { slug: 'techcrush', title: 'Backend Development (15-week bootcamp)', issuer: 'TechCrush', date: '22 Oct 2026', file: '/certificates/techcrush-backend-development.pdf' },
  { slug: 'ymp', title: 'Member of Parliament, Sissala East (appointment)', issuer: 'Youth Model Parliament', date: '27 Sep 2022', file: '/certificates/youth-model-parliament-appointment.pdf' },
]
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: all media-utils and check-content tests pass.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add site content and content integrity tests

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Search and route modules

**Files:**
- Create: `src/search.js`, `src/search.test.js`, `src/route.js`, `src/route.test.js`

**Interfaces:**
- Consumes: exports of `src/content.js` (Task 3).
- Produces:
  - `buildIndex(content) → Entry[]` where `Entry = { type: 'Project'|'Experience'|'Course'|'Certificate'|'Document', title: string, text: string, href: string }` (plus private `_title`, `_all`).
  - `search(index, query, limit = 8) → Entry[]`
  - `projectSlugFromHash(hash: string, slugs: string[]) → string | null`

- [ ] **Step 1: Write the failing tests**

`src/route.test.js`:

```js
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
```

`src/search.test.js`:

```js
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
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL — cannot find `./route.js` and `./search.js`.

- [ ] **Step 3: Write `src/route.js`**

```js
export function projectSlugFromHash(hash, slugs) {
  const match = /^#\/project\/([a-z0-9-]+)$/.exec(hash ?? '')
  return match && slugs.includes(match[1]) ? match[1] : null
}
```

- [ ] **Step 4: Write `src/search.js`**

```js
const normalise = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')

export function buildIndex({ site, projects, experience, courseGroups, certificates }) {
  const entries = []
  for (const p of projects) {
    entries.push({
      type: 'Project',
      title: p.title,
      text: [p.org, p.role, p.period, p.summary, ...p.contributions, ...p.impact, ...p.skills].join(' '),
      href: `#/project/${p.slug}`,
    })
  }
  for (const e of experience) {
    entries.push({
      type: 'Experience',
      title: `${e.role}, ${e.org}`,
      text: [e.period, ...e.bullets, ...e.skills].join(' '),
      href: e.project ? `#/project/${e.project}` : '#experience',
    })
  }
  for (const g of courseGroups) {
    for (const course of g.courses) entries.push({ type: 'Course', title: course.name, text: `${g.title} ${course.sem}`, href: '#courses' })
  }
  for (const cert of certificates) {
    entries.push({ type: 'Certificate', title: cert.title, text: `${cert.issuer} ${cert.date}`, href: cert.file })
  }
  if (site.cv) entries.push({ type: 'Document', title: 'Curriculum Vitae (CV)', text: 'cv resume download', href: site.cv })
  return entries.map((e) => ({ ...e, _title: normalise(e.title), _all: normalise(`${e.title} ${e.text}`) }))
}

export function search(index, query, limit = 8) {
  const words = normalise(query).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  const rank = (e) => (words.every((w) => e._title.includes(w)) ? 0 : words.some((w) => e._title.includes(w)) ? 1 : 2)
  return index
    .filter((e) => words.every((w) => e._all.includes(w)))
    .map((e, i) => ({ e, r: rank(e), i }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .slice(0, limit)
    .map(({ e }) => e)
}
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `npm test`
Expected: all pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add site search index and project hash routing

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Page shell: nav, hero, about, footer

**Files:**
- Create: `src/useInView.js`, `src/components/Icons.jsx`, `src/components/Reveal.jsx`, `src/components/Nav.jsx`, `src/components/Nav.css`, `src/components/Hero.jsx`, `src/components/Hero.css`, `src/components/About.jsx`, `src/components/About.css`, `src/components/Footer.jsx`, `src/components/Footer.css`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `site, education, stats` from `content.js`; `media.profile` from `media.json`.
- Produces:
  - `useInView(ref, threshold = 0.15) → boolean` (true once, never resets)
  - `<Reveal as="div" className delay>` fades children up when scrolled into view
  - Icons: `SearchIcon`, `ArrowIcon({ dir: 'left'|'right' })`, `CloseIcon`, `DownloadIcon`
  - `<Nav onSearch={fn} />`, `<Hero onSearch={fn} />`, `<About />`, `<Footer />`
  - `App` holds `searchOpen` state (used by Task 9).

- [ ] **Step 1: Write `src/useInView.js`**

```js
import { useEffect, useState } from 'react'

export function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold])
  return inView
}
```

- [ ] **Step 2: Write `src/components/Icons.jsx`**

```jsx
const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export function SearchIcon() {
  return <svg {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
}
export function ArrowIcon({ dir = 'right' }) {
  return <svg {...base} style={dir === 'left' ? { transform: 'scaleX(-1)' } : undefined}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}
export function CloseIcon() {
  return <svg {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>
}
export function DownloadIcon() {
  return <svg {...base}><path d="M12 4v12M6 10l6 6 6-6M5 20h14" /></svg>
}
```

- [ ] **Step 3: Write `src/components/Reveal.jsx`**

```jsx
import { useRef } from 'react'
import { useInView } from '../useInView.js'

export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  return (
    <Tag ref={ref} className={`reveal${inView ? ' is-in' : ''} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  )
}
```

- [ ] **Step 4: Write `src/components/Nav.jsx` and `Nav.css`**

```jsx
import { useState } from 'react'
import { site } from '../content.js'
import { DownloadIcon, SearchIcon } from './Icons.jsx'
import './Nav.css'

const links = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Courses', '#courses'],
  ['Certificates', '#certificates'],
  ['Contact', '#contact'],
]

export default function Nav({ onSearch }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand">{site.name}</a>
        <nav aria-label="Sections">
          <button className="btn btn-ghost nav-menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((o) => !o)}>
            Menu
          </button>
          <ul id="nav-links" className="nav-links" data-open={open}>
            {links.map(([label, href]) => (
              <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <button className="btn btn-ghost nav-search" onClick={onSearch} aria-label="Search the site">
            <SearchIcon /><span className="nav-search-label">Search</span><kbd>Ctrl K</kbd>
          </button>
          {site.cv && <a className="btn btn-primary" href={site.cv} download><DownloadIcon />CV</a>}
        </div>
      </div>
    </header>
  )
}
```

```css
.nav { position: sticky; top: 0; z-index: 20; height: var(--nav-h); background: rgba(248, 250, 252, 0.85); backdrop-filter: saturate(1.4) blur(12px); border-bottom: 1px solid var(--line); }
.nav-inner { height: 100%; display: flex; align-items: center; gap: 24px; }
.nav-brand { font-family: var(--font-display); font-size: 1.2rem; text-decoration: none; white-space: nowrap; }
.nav nav { margin-inline: auto; }
.nav-links { display: flex; gap: 4px; list-style: none; margin: 0; padding: 0; }
.nav-links a { display: block; padding: 8px 10px; border-radius: 6px; text-decoration: none; color: var(--muted); font-size: 0.95rem; }
.nav-links a:hover { color: var(--ink); background: var(--accent-soft); }
.nav-menu { display: none; }
.nav-actions { display: flex; align-items: center; gap: 8px; }
.nav-search kbd { font: inherit; font-size: 0.75rem; color: var(--muted); padding: 2px 6px; border-radius: 4px; box-shadow: inset 0 0 0 1px var(--line); }

@media (max-width: 960px) {
  .nav-menu { display: inline-flex; }
  .nav nav { margin-inline: auto 0; }
  .nav-links { display: none; position: absolute; top: var(--nav-h); left: 0; right: 0; flex-direction: column; padding: 12px 20px 20px; background: var(--bg); border-bottom: 1px solid var(--line); }
  .nav-links[data-open='true'] { display: flex; }
  .nav-search-label, .nav-search kbd { display: none; }
}
@media (max-width: 520px) {
  .nav-inner { gap: 12px; }
  .nav-brand { font-size: 1rem; }
  .nav-actions .btn-primary { display: none; }
}
```

- [ ] **Step 5: Write `src/components/Hero.jsx` and `Hero.css`**

```jsx
import { site } from '../content.js'
import media from '../media.json'
import { DownloadIcon, SearchIcon } from './Icons.jsx'
import './Hero.css'

export default function Hero({ onSearch }) {
  const photo = media.profile
  return (
    <section id="top" className="hero container">
      <div className="hero-text">
        <p className="eyebrow">{site.title}</p>
        <h1 className="hero-name">{site.name}</h1>
        <p className="lead">{site.tagline}</p>
        <div className="hero-actions">
          {site.cv && <a className="btn btn-primary" href={site.cv} download><DownloadIcon />Download CV</a>}
          <a className="btn btn-ghost" href="#projects">View projects</a>
        </div>
        <button className="hero-search" onClick={onSearch}>
          <SearchIcon /><span>Search projects, courses, certificates…</span><kbd>Ctrl K</kbd>
        </button>
      </div>
      <figure className="hero-photo card">
        <img src={photo.src} width={photo.w} height={photo.h} alt={`Portrait of ${site.name}`} fetchPriority="high" />
      </figure>
    </section>
  )
}
```

```css
.hero { display: grid; grid-template-columns: 1.5fr 1fr; gap: clamp(32px, 6vw, 80px); align-items: center; padding-block: clamp(56px, 9vw, 120px); }
.hero-text > * { animation: rise 0.8s var(--ease) both; }
.hero-text > :nth-child(2) { animation-delay: 0.08s; }
.hero-text > :nth-child(3) { animation-delay: 0.16s; }
.hero-text > :nth-child(4) { animation-delay: 0.24s; }
.hero-text > :nth-child(5) { animation-delay: 0.32s; }
.hero-name { font-size: clamp(3.25rem, 8.5vw, 7.5rem); line-height: 0.95; letter-spacing: -0.04em; margin-bottom: 24px; }
.hero .lead { margin-bottom: 32px; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 28px; }
.hero-search { display: flex; align-items: center; gap: 10px; width: min(100%, 460px); height: 48px; padding: 0 14px; border: 0; border-radius: 10px; background: var(--surface); box-shadow: var(--shadow); color: var(--muted); cursor: text; text-align: left; }
.hero-search span { flex: 1; }
.hero-search kbd { font: inherit; font-size: 0.75rem; padding: 2px 6px; border-radius: 4px; box-shadow: inset 0 0 0 1px var(--line); }
.hero-photo { margin: 0; overflow: hidden; aspect-ratio: 4 / 5; width: 100%; max-width: 420px; justify-self: end; animation: rise 1s var(--ease) 0.2s both; }
.hero-photo img { width: 100%; height: 100%; object-fit: cover; }

@media (max-width: 820px) {
  .hero { grid-template-columns: 1fr; }
  .hero-photo { order: -1; justify-self: start; max-width: 280px; }
}
```

- [ ] **Step 6: Write `src/components/About.jsx` and `About.css`**

```jsx
import { useEffect, useRef, useState } from 'react'
import { education, site, stats } from '../content.js'
import { useInView } from '../useInView.js'
import Reveal from './Reveal.jsx'
import './About.css'

const format = (n, decimals = 0) => n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, 0.5)
  const [n, setN] = useState(0)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!inView || reduce) return
    let raf
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min((t - start) / 1400, 1)
      setN(value * (1 - (1 - p) ** 3))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, value])

  return (
    <span ref={ref} className="stat-value">
      <span aria-hidden="true">{format(reduce ? value : n, decimals)}{suffix}</span>
      <span className="visually-hidden">{format(value, decimals)}{suffix}</span>
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2>Engineer in training, teacher by habit.</h2>
          <div className="about-text">
            {site.summary.map((p) => <p key={p} className="lead">{p}</p>)}
          </div>
          <ul className="about-edu">
            {education.map((e) => (
              <li key={e.school} className="card"><strong>{e.school}</strong><span>{e.detail}</span></li>
            ))}
          </ul>
        </Reveal>
        <ul className="stats">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} className="stat card" delay={i * 90}>
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
              <span className="stat-label">{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
```

```css
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 6vw, 80px); align-items: start; }
.about-grid h2 { margin-bottom: 24px; }
.about-text { display: grid; gap: 16px; }
.about-edu { display: grid; gap: 12px; list-style: none; padding: 0; margin: 32px 0 0; }
.about-edu li { padding: 16px 18px; }
.about-edu strong { display: block; font-weight: 500; }
.about-edu span { color: var(--muted); font-size: 0.95rem; }
.stats { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; list-style: none; margin: 0; padding: 0; }
.stat { padding: 24px; display: flex; flex-direction: column; gap: 8px; }
.stat-value { font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 3.5rem); letter-spacing: -0.03em; line-height: 1; color: var(--accent); font-variant-numeric: tabular-nums; }
.stat-label { color: var(--muted); font-size: 0.95rem; }

@media (max-width: 820px) { .about-grid { grid-template-columns: 1fr; } }
@media (max-width: 420px) { .stats { grid-template-columns: 1fr; } }
```

- [ ] **Step 7: Write `src/components/Footer.jsx` and `Footer.css`**

```jsx
import { site } from '../content.js'
import './Footer.css'

const updated = new Date(site.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Footer() {
  const links = [
    site.linkedin && ['LinkedIn', site.linkedin],
    site.github && ['GitHub', site.github],
    site.cv && ['Download CV', site.cv],
  ].filter(Boolean)

  return (
    <footer id="contact" className="footer section">
      <div className="container">
        <p className="eyebrow">Contact</p>
        <h2>Get in touch.</h2>
        <p className="lead">Open to graduate study, internships and engineering roles. Based in {site.location}.</p>
        {site.email && <a className="footer-email" href={`mailto:${site.email}`}>{site.email}</a>}
        {links.length > 0 && (
          <ul className="footer-links">
            {links.map(([label, href]) => (
              <li key={label}>
                <a className="btn btn-ghost" href={href} {...(href === site.cv ? { download: true } : { target: '_blank', rel: 'noopener' })}>{label}</a>
              </li>
            ))}
          </ul>
        )}
        <p className="footer-meta">© {new Date(site.updated).getFullYear()} {site.name} · Last updated {updated}</p>
      </div>
    </footer>
  )
}
```

```css
.footer { border-top: 1px solid var(--line); }
.footer h2 { margin-bottom: 16px; }
.footer-email { display: inline-block; margin-top: 28px; font-family: var(--font-display); font-size: clamp(1.4rem, 4vw, 2.75rem); letter-spacing: -0.02em; color: var(--accent); text-decoration: none; overflow-wrap: anywhere; }
.footer-email:hover { text-decoration: underline; text-underline-offset: 6px; }
.footer-links { display: flex; flex-wrap: wrap; gap: 12px; list-style: none; padding: 0; margin: 32px 0 0; }
.footer-meta { margin-top: 56px; color: var(--muted); font-size: 0.9rem; }
```

- [ ] **Step 8: Replace `src/App.jsx`** (Tasks 6–9 add the remaining sections)

```jsx
import { useCallback, useEffect, useState } from 'react'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Nav from './components/Nav.jsx'

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  const openSearch = useCallback(() => setSearchOpen(true), [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav onSearch={openSearch} />
      <main id="main">
        <Hero onSearch={openSearch} />
        <About />
      </main>
      <Footer />
      <div hidden data-search-open={searchOpen} />
    </>
  )
}
```

(The hidden `div` keeps `searchOpen` used until Task 9 mounts `SearchDialog`; Task 9 removes it.)

- [ ] **Step 9: Verify in the browser**

Run: `npm run dev`, open `http://localhost:5173`.
Expected: name in very large Funnel Display type, photo on the right (above the text under 820px), counters count up once when scrolled into view, no "Download CV" button and no email link anywhere (both unset), footer shows "Get in touch." and the location. In DevTools → Rendering → Emulate `prefers-reduced-motion: reduce`, reload: content appears without animation and counters show final values.

- [ ] **Step 10: Verify and commit**

Run: `npm run lint && npm test && npm run build`
Expected: all pass.

```bash
git add -A
git commit -m "feat: add nav, hero, about with counters, and contact footer

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Experience timeline and courses

**Files:**
- Create: `src/components/Experience.jsx`, `Experience.css`, `src/components/Courses.jsx`, `Courses.css`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `experience`, `courseGroups` from `content.js`; `Reveal`, `ArrowIcon`.
- Produces: `<Experience />` (section `#experience`), `<Courses />` (section `#courses`).

- [ ] **Step 1: Write `src/components/Experience.jsx` and `Experience.css`**

```jsx
import { experience } from '../content.js'
import { ArrowIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow">Experience</p>
            <h2>Where I’ve worked</h2>
          </div>
          <p className="lead">Site work, teaching and community leadership, newest first.</p>
        </header>
        <ol className="timeline">
          {experience.map((e) => (
            <Reveal as="li" key={e.id} className="timeline-item">
              <p className="timeline-period">{e.period}</p>
              <div className="card timeline-card">
                <h3>{e.role}</h3>
                <p className="timeline-org">{e.org}</p>
                <ul className="timeline-bullets">
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <ul className="chips">
                  {e.skills.map((s) => <li className="chip" key={s}>{s}</li>)}
                </ul>
                {e.project && (
                  <a className="timeline-link" href={`#/project/${e.project}`}>See the project <ArrowIcon /></a>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
```

```css
.timeline { position: relative; display: grid; gap: 24px; list-style: none; margin: 0; padding: 0; }
.timeline::before { content: ''; position: absolute; left: 200px; top: 8px; bottom: 8px; width: 1px; background: var(--line); }
.timeline-item { position: relative; display: grid; grid-template-columns: 180px 1fr; gap: 40px; }
.timeline-item::before { content: ''; position: absolute; left: 196px; top: 26px; width: 9px; height: 9px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px var(--bg); }
.timeline-period { padding-top: 18px; color: var(--muted); font-size: 0.9rem; text-align: right; }
.timeline-card { padding: 22px 24px; }
.timeline-card h3 { margin-bottom: 4px; }
.timeline-org { color: var(--muted); margin-bottom: 12px; }
.timeline-bullets { display: grid; gap: 6px; margin: 0 0 16px; padding-left: 18px; }
.timeline-link { display: inline-flex; align-items: center; gap: 6px; margin-top: 16px; color: var(--accent); font-weight: 500; text-decoration: none; }
.timeline-link:hover { text-decoration: underline; }

@media (max-width: 720px) {
  .timeline::before { left: 4px; }
  .timeline-item { grid-template-columns: 1fr; gap: 8px; padding-left: 28px; }
  .timeline-item::before { left: 0; top: 6px; }
  .timeline-period { padding-top: 0; text-align: left; }
}
```

- [ ] **Step 2: Write `src/components/Courses.jsx` and `Courses.css`**

```jsx
import { courseGroups } from '../content.js'
import Reveal from './Reveal.jsx'
import './Courses.css'

function CourseChips({ courses }) {
  return (
    <ul className="chips">
      {courses.map((c) => (
        <li className="chip" key={c.name}>{c.name}<span className="chip-tag">{c.sem}</span></li>
      ))}
    </ul>
  )
}

export default function Courses() {
  const core = courseGroups.filter((g) => !g.general)
  const general = courseGroups.filter((g) => g.general)
  return (
    <section id="courses" className="section">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow">Courses</p>
            <h2>What I’ve studied</h2>
          </div>
          <p className="lead">BSc Electrical and Electronic Engineering at UMaT, Years 1 to 3. Cumulative weighted average 80.20 (First Class).</p>
        </header>
        <div className="course-grid">
          {core.map((g, i) => (
            <Reveal key={g.title} className="course-group card" delay={i * 80}>
              <h3>{g.title}</h3>
              <CourseChips courses={g.courses} />
            </Reveal>
          ))}
        </div>
        {general.map((g) => (
          <details key={g.title} className="course-more">
            <summary>Show general courses ({g.courses.length})</summary>
            <CourseChips courses={g.courses} />
          </details>
        ))}
      </div>
    </section>
  )
}
```

```css
.course-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 20px; }
.course-group { padding: 24px; }
.course-group h3 { margin-bottom: 16px; }
.chip-tag { font-size: 0.72rem; font-weight: 500; color: var(--accent); }
.course-more { margin-top: 28px; }
.course-more summary { cursor: pointer; padding: 8px 0; color: var(--accent); font-weight: 500; }
.course-more .chips { margin-top: 12px; }
```

- [ ] **Step 3: Mount in `src/App.jsx`**

Add imports:

```jsx
import Courses from './components/Courses.jsx'
import Experience from './components/Experience.jsx'
```

Replace the `<main>` block with:

```jsx
      <main id="main">
        <Hero onSearch={openSearch} />
        <About />
        <Experience />
        <Courses />
      </main>
```

- [ ] **Step 4: Verify in the browser**

Run: `npm run dev`.
Expected: timeline with blue dots on one vertical line, Find X Power Systems first; cards fade up while scrolling; 5 course cards plus a "Show general courses (9)" toggle that expands. At 360px wide the timeline line moves to the left edge.

- [ ] **Step 5: Verify and commit**

Run: `npm run lint && npm test && npm run build`

```bash
git add -A
git commit -m "feat: add experience timeline and themed courses

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Project folders and project dialog

**Files:**
- Create: `src/components/Projects.jsx`, `Projects.css`, `src/components/ProjectFolder.jsx`, `src/components/ProjectDialog.jsx`, `ProjectDialog.css`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `projects` (content), `media.projects` (media.json), `projectSlugFromHash` (Task 4), `useInView`, icons.
- Produces: `<Projects openSlug={string|null} />` (section `#projects`); `<ProjectDialog project={Project|null} onClose={fn} />`. View-transition name for a project's cover: `cover-<slug>`.

- [ ] **Step 1: Write `src/components/ProjectFolder.jsx`**

```jsx
export default function ProjectFolder({ project, cover, isOpen }) {
  return (
    <a className="folder" href={`#/project/${project.slug}`}>
      <span className="folder-back" aria-hidden="true"><span className="folder-tab">{project.year}</span></span>
      {cover ? (
        <img
          className="folder-paper"
          src={cover.src}
          width={cover.w}
          height={cover.h}
          alt=""
          loading="lazy"
          style={{ viewTransitionName: isOpen ? 'none' : `cover-${project.slug}` }}
        />
      ) : (
        <span className="folder-paper folder-paper--text" aria-hidden="true">{project.org}</span>
      )}
      <span className="folder-front">
        <span className="folder-title">{project.title}</span>
        <span className="folder-role">{project.role}</span>
      </span>
    </a>
  )
}
```

- [ ] **Step 2: Write `src/components/Projects.jsx` and `Projects.css`**

```jsx
import { useRef } from 'react'
import { projects } from '../content.js'
import media from '../media.json'
import { useInView } from '../useInView.js'
import { ArrowIcon } from './Icons.jsx'
import ProjectFolder from './ProjectFolder.jsx'
import './Projects.css'

export default function Projects({ openSlug }) {
  const rowRef = useRef(null)
  const inView = useInView(rowRef)
  const scroll = (dir) => rowRef.current.scrollBy({ left: dir * rowRef.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <section id="projects" className="section">
      <div className="container section-head">
        <div>
          <p className="eyebrow">Projects</p>
          <h2>Projects I’ve worked on</h2>
          <p className="lead projects-lead">Open a folder to see what each project was and what I did.</p>
        </div>
        <div className="row-arrows">
          <button onClick={() => scroll(-1)} aria-label="Scroll projects left"><ArrowIcon dir="left" /></button>
          <button onClick={() => scroll(1)} aria-label="Scroll projects right"><ArrowIcon /></button>
        </div>
      </div>
      <ul ref={rowRef} className="folder-row" data-in={inView} aria-label="Projects">
        {projects.map((p, i) => (
          <li key={p.slug} style={{ '--i': i }}>
            <ProjectFolder project={p} cover={media.projects[p.slug]?.find((m) => m.type === 'image')} isOpen={openSlug === p.slug} />
          </li>
        ))}
      </ul>
    </section>
  )
}
```

```css
.projects-lead { margin-top: 16px; }
.row-arrows { display: flex; gap: 8px; }
.row-arrows button { display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 50%; background: var(--surface); box-shadow: var(--shadow); cursor: pointer; }

.folder-row { display: flex; gap: 24px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; list-style: none; margin: 0; padding: 40px max(20px, calc((100% - var(--max)) / 2)) 32px; scroll-padding-inline: max(20px, calc((100% - var(--max)) / 2)); scrollbar-width: thin; }
.folder-row > li { flex: 0 0 clamp(260px, 30vw, 340px); scroll-snap-align: start; opacity: 0; transform: translateX(48px); transition: opacity 0.6s var(--ease), transform 0.6s var(--ease); transition-delay: calc(var(--i) * 70ms); }
.folder-row[data-in='true'] > li { opacity: 1; transform: none; }

.folder { position: relative; display: block; aspect-ratio: 4 / 3.4; perspective: 900px; color: var(--ink); text-decoration: none; }
.folder:focus-visible { outline-offset: 6px; }
.folder-back { position: absolute; inset: 14% 0 0; border-radius: 4px 12px 12px 12px; background: #dbe4fb; }
.folder-tab { position: absolute; bottom: 100%; left: 0; height: 28px; padding: 4px 14px; border-radius: 10px 10px 0 0; background: #dbe4fb; color: #334155; font-size: 0.8rem; }
.folder-paper { position: absolute; top: 20%; left: 7%; width: 86%; height: 58%; object-fit: cover; border-radius: 8px; box-shadow: 0 6px 16px -8px rgba(15, 23, 42, 0.4); transition: transform 0.5s var(--ease); }
.folder-paper--text { display: grid; place-items: center; padding: 16px; background: var(--surface); color: var(--accent); font-family: var(--font-display); font-size: 1.3rem; text-align: center; }
.folder-front { position: absolute; inset: auto 0 0; height: 58%; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px; padding: 18px; border-radius: 12px; background: linear-gradient(#ffffff, #eef2fe); box-shadow: var(--shadow); transform-origin: bottom center; transition: transform 0.5s var(--ease); }
.folder:hover .folder-front, .folder:focus-visible .folder-front { transform: rotateX(-22deg); }
.folder:hover .folder-paper, .folder:focus-visible .folder-paper { transform: translateY(-18px); }
.folder-title { font-family: var(--font-display); font-size: 1.35rem; line-height: 1.1; letter-spacing: -0.01em; }
.folder-role { color: var(--muted); font-size: 0.9rem; }
```

- [ ] **Step 3: Write `src/components/ProjectDialog.jsx`**

```jsx
import { useEffect, useRef, useState } from 'react'
import { projects } from '../content.js'
import media from '../media.json'
import { ArrowIcon, CloseIcon } from './Icons.jsx'
import './ProjectDialog.css'

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)
  const [lightbox, setLightbox] = useState(null) // { slug, index }

  useEffect(() => {
    const dialog = ref.current
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
    if (project) dialog.scrollTop = 0
  }, [project])

  const items = project ? media.projects[project.slug] ?? [] : []
  const images = items.filter((m) => m.type === 'image')
  const shown = project && lightbox?.slug === project.slug ? images[lightbox.index] : null
  const step = (d) => setLightbox((lb) => ({ ...lb, index: (lb.index + d + images.length) % images.length }))
  const at = projects.indexOf(project)
  const prev = projects[(at - 1 + projects.length) % projects.length]
  const next = projects[(at + 1) % projects.length]

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-title"
      onClose={onClose}
      onCancel={(e) => {
        if (shown) {
          e.preventDefault()
          setLightbox(null)
        }
      }}
    >
      {project && (
        <article>
          <button className="pd-close" onClick={onClose} aria-label="Close project"><CloseIcon /></button>
          <header className="pd-head">
            <p className="eyebrow">{project.org} · {project.period}</p>
            <h2 id="project-title">{project.title}</h2>
            <p className="pd-role">{project.role}</p>
          </header>

          {images[0] && (
            <img className="pd-cover" src={images[0].src} width={images[0].w} height={images[0].h} alt="" style={{ viewTransitionName: `cover-${project.slug}` }} />
          )}

          <div className="pd-body">
            <section>
              <h3>What it was</h3>
              <p>{project.summary}</p>
            </section>
            <section>
              <h3>How I contributed</h3>
              <ul className="pd-list">{project.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
            </section>
            {project.impact.length > 0 && (
              <section>
                <h3>Impact</h3>
                <ul className="pd-impact">{project.impact.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            )}
            <section>
              <h3>Skills</h3>
              <ul className="chips">{project.skills.map((s) => <li className="chip" key={s}>{s}</li>)}</ul>
            </section>
          </div>

          {items.length > 0 && (
            <section className="pd-gallery" aria-label="Photos and video">
              <h3>Photos</h3>
              <ul>
                {items.map((m) => (
                  <li key={m.src}>
                    {m.type === 'video' ? (
                      <video src={m.src} controls preload="metadata" />
                    ) : (
                      <button className="pd-thumb" onClick={() => setLightbox({ slug: project.slug, index: images.indexOf(m) })}>
                        <img src={m.src} width={m.w} height={m.h} alt={`${project.title}, photo ${images.indexOf(m) + 1} of ${images.length}`} loading="lazy" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav className="pd-nav" aria-label="Other projects">
            <a href={`#/project/${prev.slug}`}><ArrowIcon dir="left" />{prev.title}</a>
            <a href={`#/project/${next.slug}`}>{next.title}<ArrowIcon /></a>
          </nav>

          {shown && (
            <div className="lightbox" role="group" aria-label="Photo viewer">
              <img src={shown.src} width={shown.w} height={shown.h} alt={`${project.title}, photo ${lightbox.index + 1} of ${images.length}`} />
              <button className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous photo"><ArrowIcon dir="left" /></button>
              <button className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next photo"><ArrowIcon /></button>
              <button className="lb-btn lb-close" onClick={() => setLightbox(null)} aria-label="Close photo" autoFocus><CloseIcon /></button>
            </div>
          )}
        </article>
      )}
    </dialog>
  )
}
```

- [ ] **Step 4: Write `src/components/ProjectDialog.css`**

```css
html:has(dialog[open]) { overflow: hidden; }

.project-dialog { width: min(100% - 24px, 1040px); max-width: none; max-height: calc(100dvh - 24px); padding: 0; border: 0; border-radius: 16px; background: var(--bg); color: var(--ink); box-shadow: 0 40px 80px -20px rgba(15, 23, 42, 0.5); overflow-y: auto; overscroll-behavior: contain; }
.project-dialog[open] { animation: dialog-in 0.4s var(--ease); }
.project-dialog::backdrop { background: rgba(15, 23, 42, 0.55); backdrop-filter: blur(4px); }
@keyframes dialog-in { from { opacity: 0; transform: translateY(24px) scale(0.98); } }

.pd-close { position: sticky; top: 16px; z-index: 3; float: right; display: grid; place-items: center; width: 44px; height: 44px; margin: 16px 16px 0 0; border: 0; border-radius: 50%; background: var(--surface); box-shadow: var(--shadow); cursor: pointer; }
.pd-head { padding: 32px 32px 24px; }
.pd-head h2 { font-size: clamp(2rem, 4vw, 3rem); }
.pd-role { margin-top: 8px; color: var(--muted); }
.pd-cover { width: calc(100% - 64px); margin: 0 32px; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 12px; }

.pd-body { display: grid; gap: 28px; max-width: 760px; padding: 32px; }
.pd-body h3, .pd-gallery h3 { margin-bottom: 10px; }
.pd-list { display: grid; gap: 8px; margin: 0; padding-left: 18px; }
.pd-impact { display: grid; gap: 8px; list-style: none; margin: 0; padding: 0; }
.pd-impact li { padding: 12px 16px; border-radius: 10px; background: var(--accent-soft); color: #1e3a8a; }

.pd-gallery { padding: 0 32px 32px; }
.pd-gallery ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px; list-style: none; margin: 0; padding: 0; }
.pd-thumb { display: block; width: 100%; padding: 0; border: 0; border-radius: 10px; overflow: hidden; background: var(--line); cursor: zoom-in; }
.pd-thumb img, .pd-gallery video { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 10px; transition: transform 0.4s var(--ease); }
.pd-thumb:hover img { transform: scale(1.04); }

.pd-nav { display: flex; justify-content: space-between; gap: 16px; padding: 20px 32px 32px; border-top: 1px solid var(--line); }
.pd-nav a { display: inline-flex; align-items: center; gap: 8px; color: var(--accent); font-weight: 500; text-decoration: none; }
.pd-nav a:hover { text-decoration: underline; }

.lightbox { position: fixed; inset: 0; z-index: 5; display: grid; place-items: center; padding: 56px 64px; background: rgba(15, 23, 42, 0.92); }
.lightbox img { max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; border-radius: 8px; }
.lb-btn { position: absolute; display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 50%; background: rgba(255, 255, 255, 0.14); color: #fff; cursor: pointer; }
.lb-prev { left: 12px; top: 50%; translate: 0 -50%; }
.lb-next { right: 12px; top: 50%; translate: 0 -50%; }
.lb-close { right: 12px; top: 12px; }

::view-transition-group(*) { animation-duration: 0.45s; animation-timing-function: cubic-bezier(0.2, 0.7, 0.2, 1); }

@media (max-width: 640px) {
  .pd-head, .pd-body { padding-inline: 20px; }
  .pd-cover { width: calc(100% - 40px); margin-inline: 20px; }
  .pd-gallery, .pd-nav { padding-inline: 20px; }
  .pd-nav { flex-direction: column; }
  .lightbox { padding: 64px 8px; }
}
```

- [ ] **Step 5: Wire hash routing into `src/App.jsx`**

Add imports:

```jsx
import { flushSync } from 'react-dom'
import { projects } from './content.js'
import { projectSlugFromHash } from './route.js'
import ProjectDialog from './components/ProjectDialog.jsx'
import Projects from './components/Projects.jsx'
```

Add above `export default function App()`:

```jsx
const slugs = projects.map((p) => p.slug)

function readSlug() {
  const slug = projectSlugFromHash(window.location.hash, slugs)
  if (!slug && window.location.hash.startsWith('#/project')) history.replaceState(null, '', window.location.pathname)
  return slug
}
```

Inside `App`, add state, the listener and the close handler:

```jsx
  const [slug, setSlug] = useState(readSlug)

  useEffect(() => {
    const onHash = () => {
      const next = readSlug()
      const apply = () => flushSync(() => setSlug(next))
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (document.startViewTransition && !reduce) document.startViewTransition(apply)
      else apply()
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const closeProject = useCallback(() => {
    if (window.location.hash.startsWith('#/project/')) history.replaceState(null, '', '#projects')
    setSlug(null)
  }, [])
  const project = projects.find((p) => p.slug === slug) ?? null
```

Update the JSX: put `<Projects openSlug={slug} />` between `<Experience />` and `<Courses />`, and after `<Footer />` add:

```jsx
      <ProjectDialog project={project} onClose={closeProject} />
```

- [ ] **Step 6: Verify by hand (Review Focus 1, 3, 5)**

Run: `npm run dev`. Fix anything that fails before moving on:
1. Folders slide in one after another; hovering a folder tips the front down and lifts the photo; Tab reaches each folder and Enter opens it.
2. Clicking a folder opens the project; in Chrome the cover photo morphs from the folder into the dialog.
3. Open `http://localhost:5173/#/project/zanne` in a new tab: Zanne opens directly. Open `/#/project/nope`: normal page, hash cleared, no console error.
4. `find-x-power`, `rentit`, `unihubs`, `electoral-2024` show a text cover on the folder and no "Photos" section in the dialog.
5. In a project with photos: click a photo → enlarged; arrow buttons cycle; Esc closes only the photo; Esc again closes the project.
6. Open a project by clicking, then press the browser Back button: the project closes.
7. Prev/next links at the bottom switch projects and the dialog scrolls back to the top.
8. Mastercard shows the video with controls.

- [ ] **Step 7: Verify and commit**

Run: `npm run lint && npm test && npm run build`

```bash
git add -A
git commit -m "feat: add animated project folders and project dialog with gallery

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Certificates

**Files:**
- Create: `src/components/Certificates.jsx`, `Certificates.css`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `certificates` (content), `useInView`, `DownloadIcon`.
- Produces: `<Certificates />` (section `#certificates`).

- [ ] **Step 1: Write `src/components/Certificates.jsx`**

```jsx
import { useRef } from 'react'
import { certificates } from '../content.js'
import { useInView } from '../useInView.js'
import { DownloadIcon } from './Icons.jsx'
import './Certificates.css'

const initials = (s) => s.split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase()

export default function Certificates() {
  const ref = useRef(null)
  const inView = useInView(ref, 0.2)
  return (
    <section id="certificates" className="section">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow">Certificates</p>
            <h2>Certificates & letters</h2>
          </div>
          <p className="lead">View any certificate in your browser or download the PDF.</p>
        </header>
        <ul ref={ref} className="cert-grid" data-in={inView}>
          {certificates.map((c, i) => (
            <li key={c.slug} className="cert card" style={{ '--i': i, '--n': certificates.length }}>
              <span className="cert-seal" aria-hidden="true">{initials(c.issuer)}</span>
              <p className="cert-issuer">{c.issuer}</p>
              <h3>{c.title}</h3>
              <p className="cert-date">{c.date}</p>
              <div className="cert-actions">
                <a className="btn btn-ghost" href={c.file} target="_blank" rel="noopener">View<span className="visually-hidden"> {c.title}</span></a>
                <a className="btn btn-primary" href={c.file} download><DownloadIcon />Download<span className="visually-hidden"> {c.title}</span></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Write `src/components/Certificates.css`**

```css
.cert-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 24px; list-style: none; margin: 0; padding: 0; }
.cert { position: relative; display: flex; flex-direction: column; gap: 6px; min-height: 260px; padding: 28px; opacity: 0; transform: translateY(60px) rotate(calc((var(--i) - (var(--n) - 1) / 2) * 7deg)); transition: transform 0.9s var(--ease), opacity 0.6s var(--ease); transition-delay: calc(var(--i) * 110ms); }
.cert-grid[data-in='true'] .cert { opacity: 1; transform: none; }
.cert::before { content: ''; position: absolute; inset: 10px; border: 1px solid var(--line); border-radius: 8px; pointer-events: none; }
.cert-issuer { padding-right: 64px; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
.cert h3 { padding-right: 64px; margin: 4px 0; font-size: 1.5rem; }
.cert-date { color: var(--muted); font-size: 0.95rem; }
.cert-seal { position: absolute; top: 24px; right: 24px; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: var(--accent); color: var(--accent-ink); font-family: var(--font-display); font-size: 0.95rem; box-shadow: 0 0 0 4px var(--surface), 0 0 0 5px var(--accent); }
.cert-actions { position: relative; display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 20px; }
```

- [ ] **Step 3: Mount in `src/App.jsx`**

Add `import Certificates from './components/Certificates.jsx'` and place `<Certificates />` after `<Courses />` inside `<main>`.

- [ ] **Step 4: Verify by hand**

Run: `npm run dev`. Scroll to Certificates: the three cards fan in from a tilted stack into the grid. "View" opens the PDF in a new tab; "Download" saves it. With reduced motion on, the cards are simply in place.

- [ ] **Step 5: Verify and commit**

Run: `npm run lint && npm test && npm run build`

```bash
git add -A
git commit -m "feat: add animated certificates with view and download

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: Search dialog

**Files:**
- Create: `src/components/SearchDialog.jsx`, `SearchDialog.css`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `buildIndex`, `search` (Task 4); all `content.js` exports; `SearchIcon`.
- Produces: `<SearchDialog open={boolean} onClose={fn} />`.

- [ ] **Step 1: Write `src/components/SearchDialog.jsx`**

```jsx
import { useEffect, useMemo, useRef, useState } from 'react'
import * as content from '../content.js'
import { buildIndex, search } from '../search.js'
import { SearchIcon } from './Icons.jsx'
import './SearchDialog.css'

const index = buildIndex(content)

export default function SearchDialog({ open, onClose }) {
  const ref = useRef(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = useMemo(() => search(index, query), [query])

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) {
      dialog.showModal()
      dialog.querySelector('input').focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  const close = () => {
    setQuery('')
    setActive(0)
    onClose()
  }

  const go = (r) => {
    close()
    if (r.href.startsWith('#/')) window.location.hash = r.href
    else if (r.href.startsWith('#')) {
      history.replaceState(null, '', r.href)
      requestAnimationFrame(() => document.querySelector(r.href)?.scrollIntoView())
    } else window.open(r.href, '_blank', 'noopener')
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault()
      go(results[active])
    }
  }

  return (
    <dialog ref={ref} className="search-dialog" aria-label="Search the site" onClose={close}>
      <div className="search-field">
        <SearchIcon />
        <input
          type="search"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls="search-results"
          aria-autocomplete="list"
          aria-activedescendant={results[active] ? `sr-${active}` : undefined}
          placeholder="Search projects, courses, certificates…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
        />
        <kbd>Esc</kbd>
      </div>
      {query.trim() && results.length === 0 && <p className="search-empty" role="status">No results for “{query.trim()}”</p>}
      <ul id="search-results" role="listbox" className="search-results">
        {results.map((r, i) => (
          <li key={`${r.href}-${i}`} id={`sr-${i}`} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)} onClick={() => go(r)}>
            <span className="sr-type">{r.type}</span>
            <span className="sr-title">{r.title}</span>
          </li>
        ))}
      </ul>
    </dialog>
  )
}
```

- [ ] **Step 2: Write `src/components/SearchDialog.css`**

```css
.search-dialog { width: min(100% - 24px, 600px); margin-top: 12vh; padding: 0; border: 0; border-radius: 14px; background: var(--surface); color: var(--ink); box-shadow: 0 30px 60px -20px rgba(15, 23, 42, 0.45); }
.search-dialog[open] { animation: rise 0.25s var(--ease); }
.search-dialog::backdrop { background: rgba(15, 23, 42, 0.4); backdrop-filter: blur(3px); }
.search-field { display: flex; align-items: center; gap: 10px; padding: 0 16px; border-bottom: 1px solid var(--line); color: var(--muted); }
.search-field:focus-within { box-shadow: inset 0 -2px 0 var(--accent); }
.search-field input { flex: 1; min-width: 0; height: 56px; border: 0; outline: 0; background: transparent; color: var(--ink); font: inherit; font-size: 1.05rem; }
.search-field input::-webkit-search-cancel-button { display: none; }
.search-field kbd { font: inherit; font-size: 0.75rem; padding: 2px 6px; border-radius: 4px; box-shadow: inset 0 0 0 1px var(--line); }
.search-results { max-height: min(60vh, 420px); overflow-y: auto; list-style: none; margin: 0; padding: 8px; }
.search-results:empty { display: none; }
.search-results li { display: flex; align-items: baseline; gap: 12px; padding: 10px 12px; border-radius: 8px; cursor: pointer; }
.search-results li[aria-selected='true'] { background: var(--accent-soft); }
.sr-type { flex: 0 0 88px; font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.search-empty { padding: 20px 16px; color: var(--muted); }
```

- [ ] **Step 3: Mount in `src/App.jsx`**

Add `import SearchDialog from './components/SearchDialog.jsx'`, add `const closeSearch = useCallback(() => setSearchOpen(false), [])`, and replace `<div hidden data-search-open={searchOpen} />` with:

```jsx
      <SearchDialog open={searchOpen} onClose={closeSearch} />
```

- [ ] **Step 4: Verify by hand (Review Focus 2)**

Run: `npm run dev`.
1. `Ctrl K` (and the nav and hero buttons) opens search with the cursor in the field.
2. Type `arduino`: projects and experience appear; ↑/↓ moves the highlight; Enter on a project opens its dialog.
3. Type `power electronics` → Enter scrolls to Courses. Type `techcrush` → certificate first; Enter opens the PDF in a new tab.
4. Type `C++` and `zzz`: no error; `zzz` shows "No results for “zzz”".
5. Esc closes; reopening starts with an empty field.

- [ ] **Step 5: Verify and commit**

Run: `npm run lint && npm test && npm run build`

```bash
git add -A
git commit -m "feat: add site-wide search dialog with keyboard navigation

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Quality pass

**Files:**
- Modify: only files where a check below fails.

- [ ] **Step 1: Production build preview**

Run: `npm run build && npm run preview` (serves `http://localhost:4173`).

- [ ] **Step 2: Lighthouse (mobile)**

Run Lighthouse on `http://localhost:4173` (Chrome DevTools → Lighthouse → Mobile, or the chrome-devtools `lighthouse_audit` tool).
Expected: Performance, Accessibility, Best Practices, SEO each ≥ 90. Fix any flagged item (common ones: image sizes, contrast, missing labels) and re-run.

- [ ] **Step 3: 360px phone pass (Review Focus 4)**

DevTools device toolbar at 360×740. Check: no sideways page scroll (`document.documentElement.scrollWidth === 360` in the console), folder row scrolls inside itself, the Menu button opens the section links, project dialog and lightbox fit, search dialog fits.

- [ ] **Step 4: Keyboard-only pass**

Tab from the top without the mouse. The skip link appears first; every link, button, folder, certificate action and course toggle is reachable with a visible focus ring; Enter/Space activate; Esc closes dialogs and focus returns to the page.

- [ ] **Step 5: Reduced motion pass**

DevTools → Rendering → `prefers-reduced-motion: reduce`. Reload: all content visible immediately, counters show final values, folder/dialog/certificate animations off.

- [ ] **Step 6: Size check**

Run: `du -sh dist dist/assets dist/media` and `ls -la dist/assets`.
Expected: app JS under ~250 KB raw (React + app); `dist` total dominated by `media/` and under ~25 MB. Record the numbers in the commit message.

- [ ] **Step 7: Commit fixes**

```bash
git add -A
git commit -m "fix: quality pass (Lighthouse, mobile, keyboard, reduced motion)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 11: Publish (owner + agent together)

These steps need the owner's own accounts and personal details. The agent prepares and verifies; the owner signs in, types personal details and clicks.

- [ ] **Step 1: Owner adds their contact email**

The owner opens `src/content.js` and types their public contact address into `email: ''` (a privacy guard stops the agent writing it). Agent then runs `npm test` (the content test checks it looks like an address) and confirms the email appears in the Contact section.

- [ ] **Step 2: Owner supplies the public CV**

Owner exports a CV PDF with the name "Abdullah Karim Dimah", email and city only (no house address, no phone numbers), GPA line fixed, and saves it as `public/cv.pdf`. Agent sets `cv: '/cv.pdf'` in `src/content.js`, runs `npm test` (the content test checks the file exists), and confirms the CV buttons appear in nav, hero, footer and search (`cv`).

- [ ] **Step 3: Owner adds profile links (optional)**

Fill `site.linkedin` / `site.github` in `src/content.js` if the owner wants them shown.

- [ ] **Step 4: Push to GitHub**

Owner creates an empty GitHub repository (e.g. `portfolio`) on their account. Then:

```bash
git remote add origin https://github.com/<owner-username>/portfolio.git
git push -u origin main
```

If `git push` asks for credentials, the owner runs `! gh auth login` (or signs in through the Git Credential Manager prompt).

- [ ] **Step 5: Cloudflare Pages**

Owner: Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo. Build command `npm run build`, output directory `dist`. Deploy. The site gets `https://<project-name>.pages.dev`.

- [ ] **Step 6: Absolute share image**

Replace `content="/og.jpg"` in `index.html` with `content="https://<project-name>.pages.dev/og.jpg"`, commit and push (Cloudflare redeploys automatically). Check the link preview in a WhatsApp or LinkedIn draft.

- [ ] **Step 7: Final live check**

On the live URL: open a project link directly (`/#/project/era-axis`), run a search, download a certificate, and run Lighthouse once more.

- [ ] **Step 8 (later): Custom domain**

When the owner has a domain (e.g. GitHub Student Pack `.me`): Cloudflare Pages → project → Custom domains → add it, follow the DNS instructions, then update the `og:image` URL to the new domain.
