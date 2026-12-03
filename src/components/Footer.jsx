import { site } from '../content.js'
import './Footer.css'

const updated = new Date(site.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Footer() {
  const links = [
    site.linkedin && ['LinkedIn', site.linkedin],
    site.github && ['GitHub', site.github],
    site.cv && ['Download CV', site.cv],
  ].filter(Boolean)

  return (
    <footer id="contact" className="footer section">
      <div className="container">
        <p className="eyebrow">Contact</p>
        <h2>Get in touch.</h2>
        <p className="lead">Open to graduate study, internships and engineering roles. Based in {site.location}.</p>
        {site.email && <a className="footer-email" href={`mailto:${site.email}`}>{site.email}</a>}
        {links.length > 0 && (
          <ul className="footer-links">
            {links.map(([label, href]) => (
              <li key={label}>
                <a className="btn btn-ghost" href={href} {...(href === site.cv ? { download: true } : { target: '_blank', rel: 'noopener' })}>{label}</a>
              </li>
            ))}
          </ul>
        )}
        <p className="footer-meta">© {new Date(site.updated).getFullYear()} {site.name} · Last updated {updated}</p>
      </div>
    </footer>
  )
}
