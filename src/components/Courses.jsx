import { courseGroups } from '../content.js'
import Reveal from './Reveal.jsx'
import './Courses.css'

function CourseChips({ courses }) {
  return (
    <ul className="chips">
      {courses.map((c) => (
        <li className="chip" key={c.name}>{c.name}<span className="chip-tag">{c.sem}</span></li>
      ))}
    </ul>
  )
}

export default function Courses() {
  const core = courseGroups.filter((g) => !g.general)
  const general = courseGroups.filter((g) => g.general)
  return (
    <section id="courses" className="section">
      <div className="container">
        <h2 className="section-title">What I’ve studied. <span className="muted">BSc Electrical and Electronic Engineering at UMaT, Years 1 to 3, with a CWA of 80.20 (First Class).</span></h2>
        <div className="course-grid">
          {core.map((g, i) => (
            <Reveal key={g.title} className="course-group card" delay={i * 80}>
              <h3>{g.title}</h3>
              <CourseChips courses={g.courses} />
            </Reveal>
          ))}
        </div>
        {general.map((g) => (
          <details key={g.title} className="course-more">
            <summary>Show general courses ({g.courses.length})</summary>
            <CourseChips courses={g.courses} />
          </details>
        ))}
      </div>
    </section>
  )
}
