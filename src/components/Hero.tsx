import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { imgSrcSet, imgUrl } from '../data/products'
import { useLanguage } from '../i18n/language-context'
import { ArrowIcon, StarMark } from './icons'

const HERO_ID = '1442512595331-e89e73853f31' // barista pouring, warm café light
const HERO_SMALL_ID = '1501339847302-ac426a4a7cbb' // café interior

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export function Hero() {
  const { t } = useLanguage()
  const mediaRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number | null>(null)
  const pointRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(
    () => () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current)
    },
    [],
  )

  /**
   * Subtle premium parallax: the arch photo tilts a few degrees toward the
   * cursor while the small photo and card drift at different rates for
   * depth. Fine-pointer devices only; touch and reduced-motion keep the
   * calm static composition. Movement is transform-only, so the hero
   * layout never shifts.
   */
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    const media = mediaRef.current
    if (!media) return
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    pointRef.current = { x: event.clientX, y: event.clientY }
    if (frameRef.current !== null) return
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null
      const point = pointRef.current
      const photo = media.querySelector<HTMLElement>('.hero-photo')
      if (!point || !photo) return
      const rect = photo.getBoundingClientRect()
      const px = clamp((point.x - rect.left) / rect.width - 0.5, -0.65, 0.65)
      const py = clamp((point.y - rect.top) / rect.height - 0.5, -0.65, 0.65)
      media.style.setProperty('--tilt-y', `${(px * 7).toFixed(2)}deg`)
      media.style.setProperty('--tilt-x', `${(-py * 6).toFixed(2)}deg`)
      media.style.setProperty('--shift-x', `${(px * 11).toFixed(1)}px`)
      media.style.setProperty('--shift-y', `${(py * 9).toFixed(1)}px`)
      media.style.setProperty('--glare-x', `${((px + 0.5) * 100).toFixed(1)}%`)
      media.style.setProperty('--glare-y', `${((py + 0.5) * 100).toFixed(1)}%`)
      media.classList.add('is-tilting')
    })
  }

  const handlePointerLeave = () => {
    const media = mediaRef.current
    if (!media) return
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }
    pointRef.current = null
    media.classList.remove('is-tilting')
    media.style.setProperty('--tilt-x', '0deg')
    media.style.setProperty('--tilt-y', '0deg')
    media.style.setProperty('--shift-x', '0px')
    media.style.setProperty('--shift-y', '0px')
  }

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <StarMark size={12} /> {t.hero.eyebrow}
          </p>
          <h1 id="hero-heading">
            {t.hero.titleStart} <em>{t.hero.titleEm}</em>
          </h1>
          <p className="hero-lede">{t.hero.lede}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#collection">
              {t.hero.ctaCollection} <ArrowIcon />
            </a>
            <a className="btn btn-ghost" href="#story">
              {t.hero.ctaStory}
            </a>
          </div>
          <dl className="hero-stats">
            {t.hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="hero-media"
          ref={mediaRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <figure className="hero-photo">
            <img
              src={imgUrl(HERO_ID, 1100)}
              srcSet={imgSrcSet(HERO_ID, [640, 900, 1100, 1400])}
              sizes="(max-width: 900px) 92vw, 46vw"
              alt={t.hero.photoAlt}
              width={1100}
              height={1375}
              fetchPriority="high"
              decoding="async"
            />
            {/* The single small glass detail on the page — a whisper, not a style. */}
            <figcaption className="hero-photo-label">{t.hero.photoLabel}</figcaption>
          </figure>

          <figure className="hero-photo-small" aria-hidden="true">
            <img
              src={imgUrl(HERO_SMALL_ID, 520)}
              srcSet={imgSrcSet(HERO_SMALL_ID, [360, 520, 720])}
              sizes="(max-width: 900px) 44vw, 20vw"
              alt=""
              width={520}
              height={390}
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="hero-card">
            <p className="hero-card-title">
              <StarMark size={12} /> {t.hero.cardTitle}
            </p>
            <p className="hero-card-name">{t.hero.cardName}</p>
            <p className="hero-card-notes">{t.hero.cardNotes}</p>
            <a className="text-link" href="#collection">
              {t.hero.cardLink} <ArrowIcon size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
