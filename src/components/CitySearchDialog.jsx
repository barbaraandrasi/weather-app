import { useEffect, useRef, useState } from 'react'
import { searchCities } from '../services/geocoding.js'

function cityContext(city) {
  return [city.admin1, city.country].filter(Boolean).join(', ')
}

export function CitySearchDialog({ open, onClose, onSelect, city }) {
  const inputRef = useRef(null)
  const [query, setQuery] = useState(city?.name ?? '')
  const [results, setResults] = useState([])
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])
  useEffect(() => {
    if (open) setQuery(city?.name ?? '')
  }, [open, city?.name])
  useEffect(() => {
    if (!open || query.trim().length < 2) {
      setResults([])
      setStatus('idle')
      return undefined
    }
    const controller = new AbortController()
    setStatus('loading')
    searchCities(query, controller.signal)
      .then((cities) => {
        setResults(cities)
        setStatus('success')
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error')
      })
    return () => controller.abort()
  }, [open, query])
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open, onClose])

  if (!open) return null
  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="city-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="city-dialog-title"
      >
        <div className="dialog-heading">
          <h2 id="city-dialog-title">Város kiválasztása</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Bezárás">
            ×
          </button>
        </div>
        <label htmlFor="city-search">Keress várost</label>
        <div className="city-search-field">
          <input
            id="city-search"
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Például: Nagykáta"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="clear-search-button"
              aria-label="Keresés törlése"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
            >
              ×
            </button>
          )}
        </div>
        {query.trim().length > 0 && query.trim().length < 2 && (
          <p className="dialog-note">Írj be legalább két karaktert.</p>
        )}
        {status === 'loading' && <p className="dialog-note">Keresés…</p>}
        {status === 'error' && <p className="dialog-note">A keresés most nem elérhető.</p>}
        {status === 'success' && results.length === 0 && (
          <p className="dialog-note">Nincs találat.</p>
        )}
        <ul className="city-results">
          {results.map((city) => (
            <li key={city.id}>
              <button
                type="button"
                onClick={() => {
                  onSelect(city)
                  onClose()
                }}
              >
                <strong>{city.name}</strong>
                <span>{cityContext(city)}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
