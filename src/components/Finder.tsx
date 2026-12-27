import { useMemo, useState } from 'react'
import { imgSrcSet, imgUrl } from '../data/products'
import type { Product } from '../data/products'
import { recommend } from '../data/recommend'
import { useLanguage } from '../i18n/language-context'
import { useBag } from '../hooks/bag-context'
import { Reveal } from './Reveal'
import { CheckIcon, PlusIcon, StarMark } from './icons'

function BitternessDots({ level, label }: { level: number; label: string }) {
  return (
    <span className="roast-dots" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= level ? 'dot dot-filled' : 'dot'} aria-hidden="true" />
      ))}
    </span>
  )
}

function RecommendationCard({ product, level }: { product: Product; level: number }) {
  const { lang, t, fill, formatNumber, formatPrice } = useLanguage()
  const { add } = useBag()
  const [added, setAdded] = useState(false)

  const diff = Math.abs(product.bitterness - level)
  const template = diff === 0 ? t.finder.matchExact : diff === 1 ? t.finder.matchNear : t.finder.matchClosest
  const explanation = fill(template, {
    promise: product.promise[lang].toLowerCase(),
    notes: product.notes[lang].join(lang === 'fa' ? '، ' : ', ').toLowerCase(),
  })

  const handleAdd = () => {
    add(product.id)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="finder-card">
      <img
        src={imgUrl(product.imageId, 320)}
        srcSet={imgSrcSet(product.imageId, [220, 320, 440])}
        sizes="120px"
        alt={product.alt[lang]}
        width={320}
        height={320}
        loading="lazy"
        decoding="async"
      />
      <div className="finder-card-body">
        <p className="product-category">{t.categories[product.category]}</p>
        <h3 className="finder-card-name">{product.name[lang]}</h3>
        <p className="finder-card-why">{explanation}</p>
        <div className="finder-card-meta">
          <BitternessDots
            level={product.bitterness}
            label={fill(t.product.bitternessLevel, { level: formatNumber(product.bitterness) })}
          />
          <span>{fill(t.finder.bitternessOf, { level: formatNumber(product.bitterness) })}</span>
          <span aria-hidden="true">·</span>
          <span>{t.product.bodyNames[product.body]}</span>
        </div>
        <div className="finder-card-foot">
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

export function Finder() {
  const { t, formatNumber } = useLanguage()
  const [level, setLevel] = useState(3)
  const recommendations = useMemo(() => recommend(level), [level])
  const current = t.finder.levels[level - 1]

  return (
    <section className="finder" id="finder" aria-labelledby="finder-heading">
      <div className="finder-inner">
        <Reveal className="finder-copy">
          <p className="eyebrow">
            <StarMark size={12} /> {t.finder.eyebrow}
          </p>
          <h2 id="finder-heading">
            {t.finder.titleStart} <em>{t.finder.titleEm}</em>
          </h2>
          <p className="section-lede">{t.finder.lede}</p>

          <div className="finder-control">
            <label className="finder-slider-label" htmlFor="bitterness-slider">
              {t.finder.sliderLabel}
            </label>
            <input
              id="bitterness-slider"
              className="finder-slider"
              type="range"
              min={1}
              max={5}
              step={1}
              value={level}
              aria-valuetext={`${formatNumber(level)} — ${current.name}`}
              onChange={(e) => setLevel(Number(e.target.value))}
            />
            <div className="finder-levels" role="group" aria-label={t.finder.sliderLabel}>
              {t.finder.levels.map((entry, i) => (
                <button
                  key={entry.name}
                  type="button"
                  className={level === i + 1 ? 'finder-level is-active' : 'finder-level'}
                  aria-pressed={level === i + 1}
                  onClick={() => setLevel(i + 1)}
                >
                  {entry.name}
                </button>
              ))}
            </div>
            <div className="finder-taste" aria-live="polite">
              <p className="finder-taste-label">
                {t.finder.yourTaste}: <strong>{current.name}</strong>
              </p>
              <p>{current.text}</p>
            </div>
          </div>
        </Reveal>

        <div className="finder-results">
          <Reveal>
            <p className="finder-results-label">{t.finder.recommendations}</p>
          </Reveal>
          {recommendations.map((product, i) => (
            <Reveal key={`${level}-${product.id}`} delay={i * 70}>
              <RecommendationCard product={product} level={level} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
