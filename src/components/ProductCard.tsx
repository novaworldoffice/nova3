import { useState } from 'react'
import { imgSrcSet, imgUrl } from '../data/products'
import type { Product } from '../data/products'
import { useBag } from '../hooks/bag-context'
import { useLanguage } from '../i18n/language-context'
import { CheckIcon, PlusIcon } from './icons'

function MeterDots({ level, label, tone = 'caramel' }: { level: number; label: string; tone?: string }) {
  return (
    <span className={`roast-dots dots-${tone}`} role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= level ? 'dot dot-filled' : 'dot'} aria-hidden="true" />
      ))}
    </span>
  )
}

export function ProductCard({
  product,
  highlighted = false,
}: {
  product: Product
  highlighted?: boolean
}) {
  const { add } = useBag()
  const { lang, t, fill, formatNumber, formatPrice } = useLanguage()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    add(product.id)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article
      id={`product-${product.id}`}
      className={highlighted ? 'product-card is-highlighted' : 'product-card'}
    >
      <div className="product-media">
        <img
          src={imgUrl(product.imageId, 720)}
          srcSet={imgSrcSet(product.imageId, [440, 720, 960])}
          sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 300px"
          alt={product.alt[lang]}
          width={720}
          height={720}
          loading="lazy"
          decoding="async"
        />
        {product.tag && <span className="product-tag">{product.tag[lang]}</span>}
      </div>
      <div className="product-body">
        <p className="product-category">
          {t.categories[product.category]} <span aria-hidden="true">·</span> {product.origin[lang]}
        </p>
        <h3 className="product-name">{product.name[lang]}</h3>
        <p className="product-promise">{product.promise[lang]}</p>
        <p className="product-description">{product.description[lang]}</p>
        <p className="product-notes">{product.notes[lang].join(' · ')}</p>
        <div className="product-specs">
          <div className="product-meta">
            <MeterDots
              level={product.roast}
              label={fill(t.product.roastLevel, { level: formatNumber(product.roast) })}
            />
            <span className="product-roast-label">
              {fill(t.product.roastSuffix, { name: t.product.roastNames[product.roast] })}
            </span>
          </div>
          <div className="product-meta">
            <MeterDots
              level={product.bitterness}
              tone="coffee"
              label={fill(t.product.bitternessLevel, { level: formatNumber(product.bitterness) })}
            />
            <span className="product-roast-label">
              {t.product.bitternessLabel} {formatNumber(product.bitterness)}/{formatNumber(5)} ·{' '}
              {t.product.bodyNames[product.body]}
            </span>
          </div>
        </div>
        <div className="product-footer">
          <p className="product-price">
            {formatPrice(product.price)} <span>{t.common.per250g}</span>
          </p>
          <button
            type="button"
            className={added ? 'add-button is-added' : 'add-button'}
            onClick={handleAdd}
            aria-label={fill(t.product.addAria, { name: product.name[lang] })}
            aria-live="polite"
          >
            {added ? (
              <>
                <CheckIcon size={15} /> {t.product.added}
              </>
            ) : (
              <>
                <PlusIcon size={15} /> {t.product.add}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
