import { site } from '../content.js'
import { DownloadIcon } from './Icons.jsx'
import './Footer.css'

const updated = new Date(site.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Footer() {
  const profiles = [site.linkedin && ['LinkedIn', site.linkedin], site.github && ['GitHub', site.github]].filter(Boolean)

  return (
    <footer id="contact" className="footer section">
      <div className="container">
        <div className="contact-panel">
          <h2 className="section-title">Let’s work together. <span className="muted">Open to graduate study, internships and engineering roles.</span></h2>
          {site.email && <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>}
          <div className="contact-actions">
            {site.cv && <a className="btn btn-primary" href={site.cv} download><DownloadIcon />Download CV</a>}
            {profiles.map(([label, href]) => (
              <a key={label} className="btn btn-on-dark" href={href} target="_blank" rel="noopener">{label}</a>
            ))}
          </div>
        </div>
        <p className="footer-meta">© {new Date(site.updated).getFullYear()} {site.name} · Last updated {updated}</p>
      </div>
    </footer>
  )
}
