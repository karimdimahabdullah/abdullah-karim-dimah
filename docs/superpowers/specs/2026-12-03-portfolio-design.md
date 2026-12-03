# Portfolio Website — Design Spec

Date: 2026-12-03
Owner: Abdullah Karim Dimah
Status: approved 2026-12-03

## 1. Purpose   

One public site that serves two audiences:

- **Admissions panels** for further studies: they look for academic record, course depth, leadership, community impact.
- **Employers**: they look for hands-on experience (Find X Power Systems), technical skills, and proof (photos, certificates, CV).

Success = a reviewer can, within one minute, see who Abdullah is, download the CV, open any project and see what he personally contributed, and find any certificate or course via search.

## 2. Decisions already made

| Decision | Choice |
|---|---|
| Stack | Existing Vite 8 + React 19 project; plain CSS; no UI or animation library |
| Motion | CSS transforms/transitions, IntersectionObserver for scroll reveals, View Transitions API for folder → project open (instant fallback where unsupported) |
| Name on site | **Abdullah Karim Dimah** (first name first) everywhere: hero, nav, title, OG image, footer |
| Accent colour | Blue `#1a4be0` |
| Layout | Single page with anchored sections; project detail as an overlay addressable by URL hash (`#/project/<slug>`) |
| Content source | One file: `src/content.js` |
| Hosting | GitHub repo → Cloudflare Pages (free, auto-deploy on push) |
| Domain | Start on `<name>.pages.dev`; custom domain later (GitHub Student Pack `.me` free for 1 year, then ~$10–15/yr) |
| GPA | Show CWA 80.20 (First Class) on site; CV placeholder is the owner's to fix |

## 3. Visual system

Feel modelled on useclubstack.com (feel only, no copied branding or content).

- Background `#f8fafc`, surface `#ffffff`, ink `#0f172a`, muted `#64748b`, hairline `rgba(15,23,42,.08)`, accent `#1a4be0`, accent ink `#ffffff`.
- Fonts: **Funnel Display** (headings, weight 400, tracking −0.025em) and **Funnel Sans** (body, 16px), loaded from Google Fonts with `display=swap`; system-ui fallback.
- Hero name very large (clamp ~3.5rem → 8rem).
- Cards: radius 12px, `box-shadow: 0 0 0 1px hairline, 0 16px 32px -16px rgba(15,23,42,.3)`.
- Spacing generous; max content width ~1180px.
- All motion disabled or reduced under `prefers-reduced-motion: reduce`.
- Text contrast ≥ 4.5:1; visible focus rings (accent, 2px offset).

## 4. Page structure

Sticky top nav: name/monogram · About · Experience · Projects · Courses · Certificates · Contact · search button (`Ctrl/⌘ K`) · **Download CV** (accent button). On mobile the section links collapse into a menu button.

1. **Hero** — name, "Electrical & Electronic Engineering · UMaT", one-line goal (power systems engineer, protection & relay), profile photo, buttons *Download CV* and *View projects*, search trigger.
2. **About** — short summary (from CV professional summary, tightened) + 4 counters animating up on first view: 250+ students mentored · 1,000+ voters registered · 200+ students taught Arduino · CWA 80.20.
3. **Experience** — vertical timeline, newest first. Find X Power Systems leads. Each entry: role, org, dates, 2–4 bullets, skill chips.
4. **Projects** — horizontally scrollable row of folder cards (scroll-snap; arrow buttons; keyboard accessible). Folder = tab + cover photo peeking out + title + role + year. Hover/focus: folder front lifts (3D rotateX). Click/Enter: opens project overlay.
5. **Courses** — themed groups (§6.3), each course a chip with year tag; "Show all courses" toggle reveals general courses.
6. **Certifications** — cards that fan in on scroll (staggered translate/rotate); each with title, issuer, year, *View* (opens PDF in new tab) and *Download* (`download` attribute).
7. **Contact / footer** — email (mailto), LinkedIn, GitHub (owner to supply URLs; hidden if empty), "Last updated" date.

### Project overlay

Full-screen `<dialog>` (modal: focus contained by the platform, Esc closes; browser Back closes via hash change).
Contents: title, role, dates, organisation · photo gallery (grid; click → larger view; video supported) · **What it was** · **How I contributed** (bullets) · **Impact** (numbers) · skill chips · prev/next project.

## 5. Search

- Trigger: nav button, hero field, `Ctrl/⌘ K`.
- Opens a `<dialog>` with input + results list.
- Index built at load from `content.js`: projects, experience, courses, certificates, CV. Each entry has `type`, `title`, `text`, `target` (section anchor, project hash, or file URL).
- Matching: case-insensitive; every query word must appear in title+text; entries whose title matches rank first. No dependency.
- Keyboard: ↑/↓ moves, Enter opens, Esc closes. Results show a type label.
- Empty query → no results; no matches → "No results for '…'".

## 6. Content

### 6.1 Projects (folder order)

| slug | Title | Role | Source photos (`Desktop/doc/…`) |
|---|---|---|---|
| find-x-power | Find X Power Systems | Electrical installation intern → part-time | none yet (owner may add) |
| era-axis | ERA Axis STEM & Robotics | Instructor; Technician & Training Executive | `WhatsApp Unknown … 12.41.11 AM`, `… 12.41.18 AM` |
| waaw | WAAW Foundation — Women in STEM | Project engineer, Arduino instructor | `Waaw foundation pics` |
| zanne | Zanne Educational Program | Co-founder & base manager | `Zanne_pics…` |
| mastercard | Mastercard Community Development | Instructor (soap & shower-gel production) | `Mastercard_Project_pics…` (incl. `21.mp4`) |
| time-project | TIME Project | Instructor & slide designer | `Some pictures from Time_project…` |
| teaching | Grace Provider Academy & Fountain Gate | Teacher & tutor | `Awards_to_students_pics…` (PNGs only) |
| rentit | RentIt — TechCrush capstone | Backend developer (rental lifecycle) | none |
| unihubs | UNIHUBS (Erasmus+) | Team lead, business proposal | none |
| electoral-2024 | Electoral Commission 2024 | Presiding officer, coalition officer, data clerk | none |

Projects without photos use a typographic cover (title on an accent-tinted folder). Copy comes from `Extra-curricular activities..docx`, `applicationEssay.docx` and the CV, tightened, numbers kept exact.

Per project: at most ~12 photos, chosen for clarity; prefer group/activity shots over close-ups of identifiable minors.

Excluded: `Thermodynamics reference.pdf` and its copy (unrelated, 53 MB each), empty `ERA AXIS PICS`.

### 6.2 Experience entries

Find X Power Systems (Sep 2026 – present) · ERA Axis Technician & Training Executive (Nov 2026 – Jul 2027) · ERA Axis Facilitator (Jun 2026 – Jun 2027) · WAAW Foundation (Jun – Aug 2026) · Electoral Commission (2024) · Zanne Educational Program (2020 – 2023) · Grace Provider / Fountain Gate (2020 – 2023) · Youth Model Parliament (2019 – 2020).

### 6.3 Courses (from UMaT result screenshots, Years 1–3)

- **Power & Machines:** Applied Electricity, Transformers & DC Machines, AC Machines, Power Generation & Supply, Utilisation of Electrical Power, Power Electronics.
- **Electronics & Control:** Basic Electronics, Linear Electronics, Digital Electronics, Industrial Electronics, Control Systems, Microprocessors & Digital Control Systems, Signals & Systems, Electromagnetic Field Theory, Circuit Theory, Instruments & Measurements.
- **Computing:** Introduction to Computing, Introduction to Computer Programming, Object-Oriented Programming, Programming in MATLAB/Simulink, Programming in LabVIEW, AI in Engineering, Data Science & Machine Learning.
- **Mathematics:** Calculus, Linear Algebra, Differential Equations, Numerical Analysis, Probability & Statistics, Mathematical Analysis.
- **Engineering Practice:** Technical Drawing, Electrical Engineering Drawing, Engineering Practice, Workshop Technology & Practice, Basic Mechanics, Strength of Materials, Basic Materials Science, Thermodynamics, Fluid Mechanics, Research Methods & Ethics, Field Trip & Technical Report Writing.
- **General (behind toggle):** Basic French I & II, Communication Skills I & II, General Psychology, Environmental Management, Business Entrepreneurship, Critical Thinking & Integrated Thought, Basic Communication & Systems.

Year tags: Y1 S1 = French I, Applied Electricity, Technical Drawing, Communication Skills I, Intro to Computing, Intro to Computer Programming, Basic Mechanics, Linear Algebra, Electrical Engineering Drawing. Y1 S2 = French II, Strength of Materials, Engineering Drawing, Communication Skills II, OOP, Basic Electronics, Calculus, Basic Materials Science, Instruments & Measurements. Y2 S1 = MATLAB/Simulink, Thermodynamics, Transformers & DC Machines, Differential Equations, General Psychology, Linear Electronics, Workshop Technology, LabVIEW. Y2 S2 = Fluid Mechanics, Engineering Practice, Mathematical Analysis, Circuit Theory, Industrial Electronics, Digital Electronics, EM Field Theory, Critical Thinking. Y3 S1 = Control Systems, Probability & Statistics, Numerical Analysis, Power Electronics, Environmental Management, AI in Engineering, AC Machines, Power Generation & Supply. Y3 S2 = Signals & Systems, Research Methods & Ethics, Field Trip & Technical Report Writing, Basic Communication & Systems, Microprocessors & Digital Control, Data Science & ML, Business Entrepreneurship, Utilisation of Electrical Power.

### 6.4 Certificates

Available files: ERA Axis Frontend Development, TechCrush Backend Development, YMC Confirmation Letter. Listed in documents but no file yet: WAAW, UNIHUBS completion, best JHS student citation (Sissala East), science & maths certificate. Entries without a file are not shown until the owner supplies one.

## 7. Code structure

```
public/
  cv.pdf                        public CV (owner supplies version without home address)
  certificates/*.pdf
  media/<project-slug>/*.webp   compressed photos (+ .mp4)
  profile.webp
src/
  content.js                    all site content (single source of truth)
  search.js                     buildIndex(content), search(index, query)
  main.jsx, App.jsx             page composition, hash routing for overlay
  index.css                     tokens, base styles
  components/
    Nav  Hero  About  Experience  Projects  ProjectFolder  ProjectDialog
    Courses  Certificates  SearchDialog  Footer  Reveal   (.jsx + .css each)
scripts/
  prepare-media.mjs             one-off: resize to max 1600px, WebP q≈75, copy into public/media
```

Starter files (`App.css`, `assets/hero.png`, `react.svg`, `vite.svg`, `public/icons.svg`) are removed. Empty `layouts/ pages/ routes/` folders are removed (single page doesn't need them).

Dev dependency added: `sharp` (image script only). Tests use Node's built-in `node --test` (no dependency).

## 8. Error handling & edge cases

- Unknown project hash → overlay stays closed, hash cleared.
- Missing image → `alt` text shown; the content-check test catches it before deploy.
- JavaScript disabled → `<noscript>` message with email and CV link.
- View Transitions unsupported → overlay opens without the morph.
- Galleries lazy-load (`loading="lazy"`, explicit width/height to avoid layout shift).

## 9. Testing

- `src/search.test.js`: multi-word match, title-first ranking, empty query → no results, case-insensitivity.
- `scripts/check-content.test.mjs`: every file path in `content.js` exists under `public/`; project slugs unique.
- Manual: Lighthouse on mobile (performance, accessibility, SEO ≥ 90), keyboard-only pass, 360px-wide pass.

## 10. SEO & sharing

Title "Abdullah Karim Dimah — Electrical & Electronic Engineering", meta description, Open Graph image (profile + name), monogram favicon, `robots.txt`.

## 11. Deployment

1. `git init`, push to a new GitHub repo on the owner's account.
2. Cloudflare Pages: connect repo, build command `npm run build`, output `dist`.
3. Later: custom domain via Cloudflare DNS.

## 12. Out of scope

Blog, CMS/admin panel, contact-form backend, dark mode, multiple languages, analytics.

## 13. Open items (owner)

- Public CV PDF without home address/phone numbers; GPA placeholder fixed.
- Find X Power Systems photos (optional).
- LinkedIn / GitHub URLs.
- Missing certificate files (§6.4).
- TechCrush programme dates; guest-house name (optional).
