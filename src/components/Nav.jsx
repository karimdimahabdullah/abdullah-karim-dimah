import { useState } from 'react'
import { site } from '../content.js'
import { CloseIcon, DownloadIcon, MenuIcon, SearchIcon } from './Icons.jsx'
import './Nav.css'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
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
          <button className="btn btn-ghost nav-menu" aria-expanded={open} aria-controls="nav-links" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            {open ? <CloseIcon /> : <MenuIcon />}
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
