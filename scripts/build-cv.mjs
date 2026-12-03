// Builds public/cv.pdf from cv/cv.html with headless Chrome; the email comes from src/content.js.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { site } from '../src/content.js'

if (!site.email) {
  console.error('Set site.email in src/content.js first.')
  process.exit(1)
}
const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find((p) => p && existsSync(p))
if (!CHROME) {
  console.error('No Chrome or Edge found; set CHROME_PATH.')
  process.exit(1)
}

const root = fileURLToPath(new URL('../', import.meta.url))
const html = readFileSync(join(root, 'cv/cv.html'), 'utf8').replaceAll('{{EMAIL}}', site.email)
const tmp = join(mkdtempSync(join(tmpdir(), 'cv-')), 'cv.html')
writeFileSync(tmp, html)
const out = join(root, 'public/cv.pdf')
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, pathToFileURL(tmp).href], { stdio: 'inherit' })
console.log('wrote public/cv.pdf')
