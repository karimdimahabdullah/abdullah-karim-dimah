import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { projects } from './content.js'
import { projectSlugFromHash } from './route.js'
import About from './components/About.jsx'
import Certificates from './components/Certificates.jsx'
import Courses from './components/Courses.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Nav from './components/Nav.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import SearchDialog from './components/SearchDialog.jsx'

const slugs = projects.map((p) => p.slug)

function readSlug() {
  const slug = projectSlugFromHash(window.location.hash, slugs)
  if (!slug && window.location.hash.startsWith('#/project')) history.replaceState(null, '', window.location.pathname)
  return slug
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [slug, setSlug] = useState(readSlug)
  const openSearch = useCallback(() => setSearchOpen(true), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const onHash = () => {
      const next = readSlug()
      const apply = () => flushSync(() => setSlug(next))
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (document.startViewTransition && !reduce) {
        // a quick second hash change skips the running transition; that rejection is expected, not an error
        const t = document.startViewTransition(apply)
        t.ready.catch(() => {})
        t.finished.catch(() => {})
      }
      else apply()
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const closeProject = useCallback(() => {
    if (window.location.hash.startsWith('#/project/')) history.replaceState(null, '', '#projects')
    setSlug(null)
  }, [])
  const project = projects.find((p) => p.slug === slug) ?? null

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav onSearch={openSearch} />
      <main id="main">
        <Hero onSearch={openSearch} />
        <About />
        <Skills />
        <Experience />
        <Projects openSlug={slug} />
        <Courses />
        <Certificates />
      </main>
      <Footer />
      <ProjectDialog project={project} onClose={closeProject} />
      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </>
  )
}
