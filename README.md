# Abdullah Karim Dimah — Portfolio

Personal portfolio of Abdullah Karim Dimah, final-year Electrical & Electronic Engineering student at the University of Mines and Technology (UMaT), Ghana.

**Live site:** https://abdullah-karim-dimah.pages.dev/

Projects, experience, courses, certificates and a downloadable CV, with site-wide search (`Ctrl K`).

## Built with

React 19 and Vite, plain CSS, no UI or animation library. Hosted on Cloudflare Pages, which rebuilds the site on every push to `main`.

## Updating the content

| To change | Edit | Then run |
|---|---|---|
| Any text (projects, experience, courses, certificates) | `src/content.js` | — |
| The CV | `cv/cv.html` | `node scripts/build-cv.mjs` |
| Project photos | `pick` lists in `scripts/prepare-media.mjs` | `npm run media -- "<path to source photos>"` |

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # content and search tests
npm run build    # production build in dist/
```
