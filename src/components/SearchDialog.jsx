import { useEffect, useMemo, useRef, useState } from 'react'
import * as content from '../content.js'
import { buildIndex, search } from '../search.js'
import { SearchIcon } from './Icons.jsx'
import './SearchDialog.css'

const index = buildIndex(content)

export default function SearchDialog({ open, onClose }) {
  const ref = useRef(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = useMemo(() => search(index, query), [query])

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) {
      dialog.showModal()
      dialog.querySelector('input').focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  const close = () => {
    setQuery('')
    setActive(0)
    onClose()
  }

  const go = (r) => {
    close()
    if (r.href.startsWith('#/')) window.location.hash = r.href
    else if (r.href.startsWith('#')) {
      history.replaceState(null, '', r.href)
      requestAnimationFrame(() => document.querySelector(r.href)?.scrollIntoView())
    } else window.open(r.href, '_blank', 'noopener')
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault()
      go(results[active])
    }
  }

  return (
    <dialog
      ref={ref}
      className="search-dialog"
      aria-label="Search the site"
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) close() // click on the backdrop, outside the box
      }}
    >
      <div className="search-field">
        <SearchIcon />
        <input
          type="search"
          name="q"
          aria-label="Search projects, courses and certificates"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls="search-results"
          aria-autocomplete="list"
          aria-activedescendant={results[active] ? `sr-${active}` : undefined}
          placeholder="Search projects, courses, certificates…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
        />
        <kbd>Esc</kbd>
      </div>
      <p className="search-empty" role="status">{query.trim() && results.length === 0 ? `No results for “${query.trim()}”` : ''}</p>
      <ul id="search-results" role="listbox" className="search-results">
        {results.map((r, i) => (
          <li key={`${r.href}-${i}`} id={`sr-${i}`} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)} onClick={() => go(r)}>
            <span className="sr-type">{r.type}</span>
            <span className="sr-title">{r.title}</span>
          </li>
        ))}
      </ul>
    </dialog>
  )
}
