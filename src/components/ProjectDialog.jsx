import { useEffect, useRef, useState } from 'react'
import { projects } from '../content.js'
import media from '../media.json'
import { ArrowIcon, CloseIcon } from './Icons.jsx'
import './ProjectDialog.css'

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)
  const galleryRef = useRef(null)
  const [lightbox, setLightbox] = useState(null) // { slug, index }

  useEffect(() => {
    const dialog = ref.current
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
    if (project) dialog.scrollTop = 0
  }, [project])

  const items = project ? media.projects[project.slug] ?? [] : []
  const images = items.filter((m) => m.type === 'image')
  const shown = project && lightbox?.slug === project.slug ? images[lightbox.index] : null
  const step = (d) => setLightbox((lb) => ({ ...lb, index: (lb.index + d + images.length) % images.length }))
  const closePhoto = () => {
    const i = lightbox.index
    setLightbox(null)
    // focus goes back to the thumbnail that opened the viewer
    setTimeout(() => galleryRef.current?.querySelectorAll('.pd-thumb')[i]?.focus())
  }
  // replace (not push) so Back after browsing projects closes the dialog instead of revisiting each one
  const goReplace = (e) => {
    e.preventDefault()
    window.location.replace(e.currentTarget.href)
  }
  const at = projects.indexOf(project)
  const prev = projects[(at - 1 + projects.length) % projects.length]
  const next = projects[(at + 1) % projects.length]

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-title"
      onClose={() => {
        setLightbox(null)
        onClose()
      }}
      onCancel={(e) => {
        if (shown) {
          e.preventDefault()
          closePhoto()
        }
      }}
    >
      {project && (
        <article>
          <div className="pd-content" inert={Boolean(shown)}>
          <button className="pd-close" onClick={onClose} aria-label="Close project"><CloseIcon /></button>
          <header className="pd-head">
            <h2 id="project-title">{project.title}</h2>
            <p className="pd-role">{project.role}</p>
            <p className="pd-meta">{project.org} · {project.period}</p>
          </header>

          {images[0] && (
            <img className="pd-cover" src={images[0].src} width={images[0].w} height={images[0].h} alt="" style={{ viewTransitionName: `cover-${project.slug}` }} />
          )}

          <div className="pd-body">
            <div className="pd-main">
            <section>
              <h3>What it was</h3>
              <p>{project.summary}</p>
            </section>
            <section>
              <h3>How I contributed</h3>
              <ul className="pd-list">{project.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
            </section>
            </div>
            <aside className="pd-side">
            {project.impact.length > 0 && (
              <section>
                <h3>Impact</h3>
                <ul className="pd-impact">{project.impact.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            )}
            <section>
              <h3>Skills</h3>
              <ul className="chips">{project.skills.map((s) => <li className="chip" key={s}>{s}</li>)}</ul>
            </section>
            </aside>
          </div>

          {items.length > 0 && (
            <section className="pd-gallery" aria-label="Photos and video">
              <h3>Photos</h3>
              <ul ref={galleryRef}>
                {items.map((m) => (
                  <li key={m.src}>
                    {m.type === 'video' ? (
                      <video src={m.src} controls preload="metadata" />
                    ) : (
                      <button className="pd-thumb" onClick={() => setLightbox({ slug: project.slug, index: images.indexOf(m) })}>
                        <img src={m.src} width={m.w} height={m.h} alt={`${project.title}, photo ${images.indexOf(m) + 1} of ${images.length}`} loading="lazy" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav className="pd-nav" aria-label="Other projects">
            <a href={`#/project/${prev.slug}`} onClick={goReplace}><ArrowIcon dir="left" />{prev.title}</a>
            <a href={`#/project/${next.slug}`} onClick={goReplace}>{next.title}<ArrowIcon /></a>
          </nav>
          </div>

          {shown && (
            <div
              className="lightbox"
              role="group"
              aria-label="Photo viewer"
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') step(-1)
                if (e.key === 'ArrowRight') step(1)
              }}
            >
              <img src={shown.src} width={shown.w} height={shown.h} alt={`${project.title}, photo ${lightbox.index + 1} of ${images.length}`} />
              <button className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous photo"><ArrowIcon dir="left" /></button>
              <button className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next photo"><ArrowIcon /></button>
              <button className="lb-btn lb-close" onClick={closePhoto} aria-label="Close photo" autoFocus><CloseIcon /></button>
            </div>
          )}
        </article>
      )}
    </dialog>
  )
}
