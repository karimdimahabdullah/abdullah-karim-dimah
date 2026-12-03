import { site } from '../content.js'
import media from '../media.json'
import { DownloadIcon, SearchIcon } from './Icons.jsx'
import './Hero.css'

export default function Hero({ onSearch }) {
  const photo = media.profile
  return (
    <section id="top" className="hero container">
      <div className="hero-text">
        <h1 className="hero-name">{site.name}</h1>
        <p className="hero-role">{site.title} · CWA 80.20, First Class</p>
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
