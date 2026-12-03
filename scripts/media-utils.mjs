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
