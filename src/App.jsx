import { useCallback, useEffect, useState } from 'react'
import About from './components/About.jsx'
import Courses from './components/Courses.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Nav from './components/Nav.jsx'

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  const openSearch = useCallback(() => setSearchOpen(true), [])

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

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav onSearch={openSearch} />
      <main id="main">
        <Hero onSearch={openSearch} />
        <About />
        <Experience />
        <Courses />
      </main>
      <Footer />
      <div hidden data-search-open={searchOpen} />
    </>
  )
}
