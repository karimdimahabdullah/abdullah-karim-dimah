import { useRef } from 'react'
import { certificates } from '../content.js'
import { useInView } from '../useInView.js'
import { DownloadIcon } from './Icons.jsx'
import './Certificates.css'

const initials = (s) => s.split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase()

export default function Certificates() {
  const ref = useRef(null)
  const inView = useInView(ref, 0.2)
  return (
    <section id="certificates" className="section">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow">Certificates</p>
            <h2>Certificates & letters</h2>
          </div>
          <p className="lead">View any certificate in your browser or download the PDF.</p>
        </header>
        <ul ref={ref} className="cert-grid" data-in={inView}>
          {certificates.map((c, i) => (
            <li key={c.slug} className="cert card" style={{ '--i': i, '--n': certificates.length }}>
              <span className="cert-seal" aria-hidden="true">{initials(c.issuer)}</span>
              <p className="cert-issuer">{c.issuer}</p>
              <h3>{c.title}</h3>
              <p className="cert-date">{c.date}</p>
              <div className="cert-actions">
                <a className="btn btn-ghost" href={c.file} target="_blank" rel="noopener">View<span className="visually-hidden"> {c.title}</span></a>
                <a className="btn btn-primary" href={c.file} download><DownloadIcon />Download<span className="visually-hidden"> {c.title}</span></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
