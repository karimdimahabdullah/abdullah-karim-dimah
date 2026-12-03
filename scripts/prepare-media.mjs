import sharp from 'sharp'
import { copyFile, mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { existsSync } from 'node:fs'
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
  'era-axis': { dirs: ['WhatsApp Unknown 2026-12-03 at 12.41.11 AM', 'WhatsApp Unknown 2026-12-03 at 12.41.18 AM'], pick: ['WhatsApp Image 2026-12-02 at 7.38.35 PM.jpeg', 'WhatsApp Image 2026-12-02 at 10.26.39 PM.jpeg', 'WhatsApp Image 2026-12-02 at 10.26.30 PM.jpeg', 'WhatsApp Image 2026-12-02 at 10.26.35 PM.jpeg', 'WhatsApp Image 2026-12-02 at 10.26.38 PM.jpeg', 'WhatsApp Image 2026-12-02 at 10.26.40 PM.jpeg', 'WhatsApp Image 2026-12-02 at 7.38.36 PM.jpeg', 'WhatsApp Image 2026-12-02 at 10.26.37 PM.jpeg'] },
  waaw: { dirs: ['Waaw foundation pics'], pick: ['5947257299883724673.jpg', '5915537196876238532.jpg', '5915537196876238549.jpg', '5915537196876238563.jpg', '5915537196876238570.jpg', '5947257299883724748.jpg', '5915537196876238512.jpg', '5915537196876238536.jpg', '5915537196876238567.jpg', '5915537196876238574.jpg', '5915537196876238552.jpg', '5947257299883724809.jpg'] },
  zanne: { dirs: ['Zanne_pics-20261203T000442Z-1-001/Zanne_pics'], pick: ['Copy of IMG_20230604_161837_480.jpg', 'Copy of IMG_3996.jpeg', 'Copy of IMG_20230624_150832_560.jpg', 'Copy of IMG_4778.jpeg', 'Copy of IMG_20230624_154551_955.jpg', 'Copy of IMG_4328.jpeg', 'Copy of DOC-20230513-WA0034_.jpg', 'Copy of IMG_5048.jpeg', 'Copy of IMG_20230507_161320_989.jpg', 'Copy of IMG_4782.jpeg', 'Copy of DOC-20230513-WA0042_.jpg', 'Screenshot_20230330-195508~2.png'] },
  mastercard: { dirs: ['Mastercard_Project_pics-20261203T000524Z-1-001/Mastercard_Project_pics'], pick: ['2.png', '12.png', '11.png', '3.png', '15.png', '16.png', '18.png', '7.png', '8.png', '1.png', '13.png', '4.png'] },
  'time-project': { dirs: ['Some pictures from Time_project-20261203T000529Z-1-001/Some pictures from Time_project'], pick: ['IMG_20230612_121055_397.jpg', 'IMG_20230612_121055_203.jpg', 'IMG_20230612_121055_745.jpg', 'IMG_20230612_121055_754.jpg', 'IMG_20230612_121055_880.jpg', 'IMG_20230612_121055_482.jpg', 'IMG_20230612_121104_722.jpg', 'IMG_20230612_121103_929.jpg', 'IMG_20230612_143509_335.jpg', 'IMG_20230612_143500_444.jpg', 'IMG_20230612_143519_847.jpg', 'IMG_20230612_121055_122.jpg'] },
  teaching: { dirs: ['Awards_to_students_pics-20261203T000520Z-1-001/Awards_to_students_pics'], pick: ['1.png', '3.png', '5.png'] },
}
const PROFILE = 'IMG_0060.PNG'
const CERTIFICATES = {
  'era-axis-software-development.pdf': 'certificates/ERA-AXIS-Certificate-frontend dev.pdf',
  'techcrush-backend-development.pdf': 'certificates/Tech-Crush Backend Dev.pdf',
  'youth-model-parliament-appointment.pdf': 'certificates/YMC CONFIRMATION LETTER.pdf',
  'unicef-engaged-and-heard.pdf': 'certificates/New folder/Engaged and Heard_Course certificate.pdf',
  'science-maths-club-honour.pdf': 'certificates/New folder/SCIENCE AND MATHS CERT.pdf',
  'yel-citation.jpg': 'certificates/New folder/Citation.jpeg',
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
// copy only missing files: public/ may hold hand-optimised versions (techcrush PDF was flattened from 4.8 MB to 391 KB)
for (const [out, src] of Object.entries(CERTIFICATES)) {
  const dest = join(PUBLIC, 'certificates', out)
  if (!existsSync(dest)) await copyFile(join(SRC, src), dest)
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log('wrote src/media.json')
