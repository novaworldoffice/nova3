import { useEffect, useMemo } from 'react'
import { products } from '../data/products'
import type { Category } from '../data/products'
import { useLanguage } from '../i18n/language-context'
import { ProductCard } from './ProductCard'
import { Reveal } from './Reveal'
import { ArrowIcon, SearchIcon, StarMark } from './icons'

export type Filter = 'all' | Category
const filters: Filter[] = ['all', 'blends', 'single', 'filter', 'decaf']

type CollectionProps = {
  active: Filter
  onFilterChange: (filter: Filter) => void
  highlightId: string | null
  onHighlightDone: () => void
  onOpenSearch: () => void
}

export function Collection({
  active,
  onFilterChange,
  highlightId,
  onHighlightDone,
  onOpenSearch,
}: CollectionProps) {
  const { t, fill, formatNumber } = useLanguage()

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([['all', products.length]])
    for (const p of products) map.set(p.category, (map.get(p.category) ?? 0) + 1)
    return map
  }, [])

  const visible = active === 'all' ? products : products.filter((p) => p.category === active)

  // Arriving from search: scroll the chosen card into view and ring it briefly.
  useEffect(() => {
    if (!highlightId) return
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`product-${highlightId}`)
      if (el) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
      }
    }, 80)
    const clearTimer = window.setTimeout(onHighlightDone, 3200)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(clearTimer)
    }
  }, [highlightId, onHighlightDone])

  return (
    <section className="collection" id="collection" aria-labelledby="collection-heading">
      <div className="collection-inner">
        <Reveal className="collection-rail">
          <p className="eyebrow">
            <StarMark size={12} /> {t.collection.eyebrow}
          </p>
          <h2 id="collection-heading">
            {t.collection.titleStart} <em>{t.collection.titleEm}</em>
          </h2>
          <p className="section-lede">{t.collection.lede}</p>
          <div className="filter-group" role="group" aria-label={t.collection.filterLabel}>
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={filter === active ? 'filter-pill is-active' : 'filter-pill'}
                aria-pressed={filter === active}
                onClick={() => onFilterChange(filter)}
              >
                {t.categories[filter]}
                <span className="filter-count">{formatNumber(counts.get(filter) ?? 0)}</span>
              </button>
            ))}
          </div>
          <p className="collection-count" aria-live="polite">
            {fill(t.collection.showing, {
              visible: formatNumber(visible.length),
              total: formatNumber(products.length),
            })}
          </p>
          <div className="collection-rail-actions">
            <button type="button" className="text-link collection-search-link" onClick={onOpenSearch}>
              <SearchIcon size={15} /> {t.collection.searchCta}
            </button>
            <a className="text-link" href="#finder">
              {t.collection.finderCta} <ArrowIcon size={14} />
            </a>
          </div>
        </Reveal>

        <div className="product-grid">
          {visible.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 70}>
              <ProductCard product={product} highlighted={product.id === highlightId} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
