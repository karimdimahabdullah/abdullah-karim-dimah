import { experience } from '../content.js'
import { ArrowIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Where I’ve worked. <span className="muted">Site work, teaching and community leadership, newest first.</span></h2>
        <ol className="timeline">
          {experience.map((e) => (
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
      </div>
    </section>
  )
}
