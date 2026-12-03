import { experience } from '../content.js'
import { ArrowIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import './Experience.css'

const current = experience.filter((e) => !e.earlier)
const earlier = experience.filter((e) => e.earlier)

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Where I’ve worked. <span className="muted">Site work, teaching and community leadership, newest first.</span></h2>
        <ol className="timeline">
          {current.map((e) => (
            <Reveal as="li" key={e.id} className="timeline-item">
              <p className="timeline-period">{e.period}</p>
              <div className="card timeline-card">
                <h3>{e.role}</h3>
                <p className="timeline-org">{e.org}</p>
                <ul className="timeline-bullets">
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <ul className="chips">
                  {e.skills.map((s) => <li className="chip" key={s}>{s}</li>)}
                </ul>
                {e.project && (
                  <a className="timeline-link" href={`#/project/${e.project}`}>See the project <ArrowIcon /></a>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
        {earlier.length > 0 && (
          <details className="timeline-earlier">
            <summary>Earlier roles, before university ({earlier.length})</summary>
            <ul className="earlier-list">
              {earlier.map((e) => (
                <li key={e.id} className="earlier-item">
                  <div>
                    <p className="earlier-role">{e.role}</p>
                    <p className="earlier-org">{e.org} · {e.period}</p>
                  </div>
                  {e.project && <a className="timeline-link" href={`#/project/${e.project}`} aria-label={`See the project: ${e.org}`}>Project <ArrowIcon /></a>}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </section>
  )
}
