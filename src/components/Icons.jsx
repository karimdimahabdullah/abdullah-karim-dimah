const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export function SearchIcon() {
  return <svg {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
}
export function ArrowIcon({ dir = 'right' }) {
  return <svg {...base} style={dir === 'left' ? { transform: 'scaleX(-1)' } : undefined}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}
export function MenuIcon() {
  return <svg {...base}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
}
export function CloseIcon() {
  return <svg {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>
}
export function DownloadIcon() {
  return <svg {...base}><path d="M12 4v12M6 10l6 6 6-6M5 20h14" /></svg>
}
