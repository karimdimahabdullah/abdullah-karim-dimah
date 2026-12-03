import { useRef } from 'react'
import { projects } from '../content.js'
import media from '../media.json'
import { useInView } from '../useInView.js'
import { ArrowIcon } from './Icons.jsx'
import ProjectFolder from './ProjectFolder.jsx'
import './Projects.css'

export default function Projects({ openSlug }) {
  const rowRef = useRef(null)
  const inView = useInView(rowRef)
  const scroll = (dir) => rowRef.current.scrollBy({ left: dir * rowRef.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <section id="projects" className="section">
      <div className="container section-head">
        <div>
          <p className="eyebrow">Projects</p>
          <h2>Projects I’ve worked on</h2>
          <p className="lead projects-lead">Open a folder to see what each project was and what I did.</p>
        </div>
        <div className="row-arrows">
          <button onClick={() => scroll(-1)} aria-label="Scroll projects left"><ArrowIcon dir="left" /></button>
          <button onClick={() => scroll(1)} aria-label="Scroll projects right"><ArrowIcon /></button>
        </div>
      </div>
      <ul ref={rowRef} className="folder-row" data-in={inView} aria-label="Projects">
        {projects.map((p, i) => (
          <li key={p.slug} style={{ '--i': i }}>
            <ProjectFolder project={p} cover={media.projects[p.slug]?.find((m) => m.type === 'image')} isOpen={openSlug === p.slug} />
          </li>
        ))}
      </ul>
    </section>
  )
}
