import { useEffect, useRef } from 'react'
import { imgUrl } from '../data/products'
import { useBag } from '../hooks/bag-context'
import { useLanguage } from '../i18n/language-context'
import { ArrowIcon, BagIcon, CloseIcon, MinusIcon, PlusIcon } from './icons'

export function BagDrawer() {
  const { lines, count, subtotal, isOpen, remove, setQuantity, closeBag } = useBag()
  const { lang, t, fill, formatNumber, formatPrice } = useLanguage()
  const closeRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const previouslyFocused = useRef<Element | null>(null)

  useEffect(() => {
    if (!isOpen) return
    previouslyFocused.current = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeBag()
        return
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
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
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (previouslyFocused.current instanceof HTMLElement) previouslyFocused.current.focus()
    }
  }, [isOpen, closeBag])

  if (!isOpen) return null

  return (
    <div className="drawer-root">
      <button type="button" className="drawer-overlay" aria-label={t.bag.close} onClick={closeBag} />
      <aside ref={drawerRef} className="bag-drawer" role="dialog" aria-modal="true" aria-labelledby="bag-heading">
        <div className="bag-head">
          <h2 id="bag-heading">
            {t.bag.title}{' '}
            {count > 0 && <span className="bag-head-count">({formatNumber(count)})</span>}
          </h2>
          <button ref={closeRef} type="button" className="icon-button" onClick={closeBag} aria-label={t.bag.close}>
            <CloseIcon />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="bag-empty">
            <BagIcon size={40} />
            <p className="bag-empty-title">{t.bag.emptyTitle}</p>
            <p>{t.bag.emptyText}</p>
            <a className="btn btn-primary" href="#collection" onClick={closeBag}>
              {t.bag.browse} <ArrowIcon />
            </a>
          </div>
        ) : (
          <>
            <ul className="bag-lines">
              {lines.map(({ product, quantity }) => (
                <li key={product.id} className="bag-line">
                  <img
                    src={imgUrl(product.imageId, 200)}
                    alt=""
                    width={72}
                    height={72}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="bag-line-info">
                    <p className="bag-line-name">{product.name[lang]}</p>
                    <p className="bag-line-meta">
                      {fill(t.bag.meta, {
                        category: t.categories[product.category],
                        price: formatPrice(product.price),
                      })}
                    </p>
                    <div className="quantity-stepper">
                      <button
                        type="button"
                        onClick={() => setQuantity(product.id, quantity - 1)}
                        aria-label={fill(t.bag.decrease, { name: product.name[lang] })}
                      >
                        <MinusIcon size={14} />
                      </button>
                      <span aria-label={fill(t.bag.quantity, { count: formatNumber(quantity) })}>
                        {formatNumber(quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(product.id, quantity + 1)}
                        aria-label={fill(t.bag.increase, { name: product.name[lang] })}
                      >
                        <PlusIcon size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="bag-line-side">
                    <p className="bag-line-total">{formatPrice(product.price * quantity)}</p>
                    <button type="button" className="bag-remove" onClick={() => remove(product.id)}>
                      {t.bag.remove}
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="bag-foot">
              <p className="bag-subtotal">
                <span>{t.bag.subtotal}</span>
                <strong>{formatPrice(subtotal)}</strong>
              </p>
              <p className="bag-shipping">
                {subtotal >= 2_000_000
                  ? t.bag.freeShipping
                  : fill(t.bag.awayFromFree, { amount: formatPrice(2_000_000 - subtotal) })}
              </p>
              <button type="button" className="btn btn-primary btn-block" disabled aria-describedby="bag-demo-note">
                {t.bag.checkout}
              </button>
              <p id="bag-demo-note" className="bag-demo-note">
                {t.bag.demoNote}
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
