import { courseGroups, focusCourses } from '../content.js'
import Reveal from './Reveal.jsx'
import './Courses.css'

const allCourses = courseGroups.flatMap((g) => g.courses)
const focus = focusCourses.map((name) => allCourses.find((c) => c.name === name))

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
  return (
    <section id="courses" className="section">
      <div className="container">
        <h2 className="section-title">What I’ve studied. <span className="muted">BSc Electrical and Electronic Engineering at UMaT, now in Year 4, with a CWA of 80.20 (First Class) after Year 3.</span></h2>
        <Reveal className="course-focus card">
          <h3>Courses behind my goal: power systems protection and relays</h3>
          <ul className="focus-grid">
            {focus.map((c) => (
              <li key={c.name} className="focus-item">
                <span className="focus-name">{c.name}</span>
                <span className="focus-sem">{c.sem}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <details className="course-more">
          <summary>All courses ({allCourses.length})</summary>
          <div className="course-grid">
            {courseGroups.map((g) => (
              <div key={g.title} className="course-group card">
                <h3>{g.title}</h3>
                <CourseChips courses={g.courses} />
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  )
}
