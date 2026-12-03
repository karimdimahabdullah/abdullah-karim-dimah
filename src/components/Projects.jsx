import { useRef } from 'react'
import { projects } from '../content.js'
import media from '../media.json'
import ProjectFolder from './ProjectFolder.jsx'
import { useMarquee } from '../useMarquee.js'
import './Projects.css'

export default function Projects({ openSlug }) {
  const ref = useRef(null)
  useMarquee(ref)
  const row = (copy) => projects.map((p) => (
    <li key={p.slug}>
      <ProjectFolder project={p} cover={media.projects[p.slug]?.find((m) => m.type === 'image')} isOpen={openSlug === p.slug} copy={copy} />
    </li>
  ))

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects. <span className="muted">Open a folder to see what each one was and what I did.</span></h2>
      </div>
      <div ref={ref} className="marquee folder-strip">
        <div className="marquee-track">
          <ul className="marquee-row" aria-label="Projects">{row(false)}</ul>
          <ul className="marquee-row" aria-hidden="true">{row(true)}</ul>
        </div>
      </div>
    </section>
  )
}
