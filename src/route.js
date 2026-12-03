export function projectSlugFromHash(hash, slugs) {
  const match = /^#\/project\/([a-z0-9-]+)$/.exec(hash ?? '')
  return match && slugs.includes(match[1]) ? match[1] : null
}
