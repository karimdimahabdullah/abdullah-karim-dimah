const normalise = (s) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')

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
