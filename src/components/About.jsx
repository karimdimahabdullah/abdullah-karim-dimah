import { useEffect, useRef, useState } from 'react'
import { education, site, stats } from '../content.js'
import { useInView } from '../useInView.js'
import Reveal from './Reveal.jsx'
import './About.css'

const format = (n, decimals = 0) => n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, 0.5)
  const [n, setN] = useState(0)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!inView || reduce) return
    let raf
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min((t - start) / 1400, 1)
      setN(value * (1 - (1 - p) ** 3))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, value])

  return (
    <span ref={ref} className="stat-value">
      <span aria-hidden="true">{format(reduce ? value : n, decimals)}{suffix}</span>
      <span className="visually-hidden">{format(value, decimals)}{suffix}</span>
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <h2 className="section-title">Final-year engineering student. <span className="muted">I wire houses, build prototypes and teach Arduino.</span></h2>
          <div className="about-text">
            {site.summary.map((p) => <p key={p} className="lead">{p}</p>)}
          </div>
          <ul className="about-edu">
            {education.map((e) => (
              <li key={e.school} className="card">
                {e.logo && <img className="about-edu-logo" src={e.logo} alt="" width="40" height="50" loading="lazy" />}
                <div><strong>{e.school}</strong><span>{e.detail}</span></div>
              </li>
            ))}
          </ul>
        </Reveal>
        <ul className="stats">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} className="stat card" delay={i * 90}>
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
              <span className="stat-label">{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
