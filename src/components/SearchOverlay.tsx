import { useEffect, useMemo, useRef, useState } from 'react'
import { imgUrl, products } from '../data/products'
import { searchProducts } from '../data/search'
import { useLanguage } from '../i18n/language-context'
import { CloseIcon, SearchIcon, StarMark } from './icons'

type SearchOverlayProps = {
  open: boolean
  onClose: () => void
  onSelect: (productId: string) => void
}

const SUGGESTION_IDS = ['house-blend', 'ethiopia-guji', 'midnight-decaf', 'ember-espresso']

export function SearchOverlay({ open, onClose, onSelect }: SearchOverlayProps) {
  const { lang, t, fill, formatNumber, formatPrice } = useLanguage()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const previouslyFocused = useRef<Element | null>(null)

  const results = useMemo(() => searchProducts(query), [query])
  const suggestions = useMemo(
    () => SUGGESTION_IDS.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined),
    [],
  )
  const trimmed = query.trim()

  useEffect(() => {
    if (!open) return
    previouslyFocused.current = document.activeElement
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40)
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], input, [tabindex]:not([tabindex="-1"])',
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (previouslyFocused.current instanceof HTMLElement) previouslyFocused.current.focus()
    }
  }, [open, onClose])

  if (!open) return null

  const renderResult = (product: (typeof products)[number]) => (
    <li key={product.id}>
      <button
        type="button"
        className="search-result"
        onClick={() => onSelect(product.id)}
        aria-label={fill(t.search.viewProduct, { name: product.name[lang] })}
      >
        <img src={imgUrl(product.imageId, 160)} alt="" width={56} height={56} loading="lazy" decoding="async" />
        <span className="search-result-info">
          <span className="search-result-name">{product.name[lang]}</span>
          <span className="search-result-meta">
            {t.categories[product.category]} · {product.notes[lang].join(' · ')}
          </span>
        </span>
        <span className="search-result-price">{formatPrice(product.price)}</span>
      </button>
    </li>
  )

  return (
    <div className="search-root">
      <button type="button" className="drawer-overlay" aria-label={t.search.close} onClick={onClose} />
      <div
        ref={panelRef}
        className="search-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-heading"
      >
        <div className="search-head">
          <h2 id="search-heading">
            <StarMark size={13} /> {t.search.title}
          </h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label={t.search.close}>
            <CloseIcon />
          </button>
        </div>

        <form
          className="search-form"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            if (results.length > 0) onSelect(results[0].id)
          }}
        >
          <SearchIcon size={20} />
          <label className="visually-hidden" htmlFor="coffee-search">
            {t.search.label}
          </label>
          <input
            ref={inputRef}
            id="coffee-search"
            type="search"
            autoComplete="off"
            placeholder={t.search.placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-describedby="search-hint"
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              aria-label={t.search.clear}
            >
              <CloseIcon size={16} />
            </button>
          )}
        </form>
        <p id="search-hint" className="search-hint">
          {t.search.hint}
        </p>

        <div className="search-body" aria-live="polite">
          {trimmed === '' ? (
            <>
              <p className="search-section-label">{t.search.suggestionsTitle}</p>
              <ul className="search-results">{suggestions.map(renderResult)}</ul>
            </>
          ) : results.length > 0 ? (
            <>
              <p className="search-section-label">
                {fill(t.search.resultsCount, { count: formatNumber(results.length) })}
              </p>
              <ul className="search-results">{results.map(renderResult)}</ul>
            </>
          ) : (
            <div className="search-empty">
              <p className="search-empty-title">{fill(t.search.noResultsTitle, { query: trimmed })}</p>
              <p>{t.search.noResultsText}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
