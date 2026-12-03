import { useRef } from 'react'
import { certificates } from '../content.js'
import { useInView } from '../useInView.js'
import { DownloadIcon } from './Icons.jsx'
import './Certificates.css'

export default function Certificates() {
  const ref = useRef(null)
  const inView = useInView(ref, 0.05) // low threshold: the grid grows taller than the screen as certificates are added
  return (
    <section id="certificates" className="section">
      <div className="container">
        <h2 className="section-title">Certificates & letters. <span className="muted">View each one in your browser or download the PDF.</span></h2>
        <ul ref={ref} className="cert-grid" data-in={inView}>
          {certificates.map((c, i) => (
            <li key={c.slug} className="cert card" style={{ '--i': i, '--n': certificates.length }}>
              <img className="cert-logo" src={c.logo} alt={`${c.issuer} logo`} loading="lazy" />
              <h3>{c.title}</h3>
              <p className="cert-date">{c.date ? `${c.issuer} · ${c.date}` : c.issuer}</p>
              <div className="cert-actions">
                <a className="btn btn-ghost" href={c.file} target="_blank" rel="noopener">View<span className="visually-hidden"> {c.title}</span></a>
                <a className="btn btn-ghost" href={c.file} download><DownloadIcon />Download<span className="visually-hidden"> {c.title}</span></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
