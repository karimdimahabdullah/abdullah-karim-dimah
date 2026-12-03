import { useRef } from 'react'
import { certificates } from '../content.js'
import { DownloadIcon } from './Icons.jsx'
import { useMarquee } from '../useMarquee.js'
import './Certificates.css'

function Cert({ c, copy }) {
  const tab = copy ? -1 : undefined // the duplicate exists only to close the loop; keep it out of tab order
  return (
    <li className="cert card">
      <img className="cert-logo" src={c.logo} alt={copy ? '' : `${c.issuer} logo`} loading="lazy" />
      <h3>{c.title}</h3>
      <p className="cert-date">{c.date ? `${c.issuer} · ${c.date}` : c.issuer}</p>
      <div className="cert-actions">
        <a className="btn btn-ghost" href={c.file} target="_blank" rel="noopener" tabIndex={tab}>View<span className="visually-hidden"> {c.title}</span></a>
        <a className="btn btn-ghost" href={c.file} download tabIndex={tab}><DownloadIcon />Download<span className="visually-hidden"> {c.title}</span></a>
      </div>
    </li>
  )
}

export default function Certificates() {
  const ref = useRef(null)
  useMarquee(ref)
  return (
    <section id="certificates" className="section">
      <div className="container">
        <h2 className="section-title">Certificates & letters. <span className="muted">View each one in your browser or download the PDF.</span></h2>
      </div>
      <div ref={ref} className="marquee">
        <div className="marquee-track">
          <ul className="marquee-row">{certificates.map((c) => <Cert key={c.slug} c={c} />)}</ul>
          <ul className="marquee-row" aria-hidden="true">{certificates.map((c) => <Cert key={c.slug} c={c} copy />)}</ul>
        </div>
      </div>
    </section>
  )
}
