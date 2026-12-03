import { skills } from '../content.js'
import media from '../media.json'
import { ArrowIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import './Skills.css'

const photo = (src) => Object.values(media.projects).flat().find((m) => m.src === src)

export default function Skills() {
  return (
    <section id="skills" className="section band">
      <div className="container">
        <h2 className="section-title">What I can do. <span className="muted">Each skill links to the work behind it.</span></h2>
        <ul className="bento">
          {skills.map((s, i) => {
            const img = s.image && photo(s.image)
            return (
              <Reveal as="li" key={s.title} className={`bento-card card bento-${s.size}${img ? ' has-img' : ''}`} delay={i * 60}>
                {img && <img className="bento-img" src={img.src} width={img.w} height={img.h} alt="" loading="lazy" />}
                <div className="bento-body">
                  <h3>{s.title}</h3>
                  <p className="bento-summary">{s.summary}</p>
                  {s.points && <ul className="bento-points">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                  {s.tools && <ul className="chips">{s.tools.map((t) => <li className="chip" key={t}>{t}</li>)}</ul>}
                  <a className="bento-link" href={s.evidence.href ?? `#/project/${s.evidence.project}`}>
                    {s.evidence.text} <ArrowIcon />
                  </a>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
