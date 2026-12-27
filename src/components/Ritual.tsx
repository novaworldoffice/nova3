import { brewMethods } from '../data/content'
import { imgSrcSet, imgUrl } from '../data/products'
import { useLanguage } from '../i18n/language-context'
import { Reveal } from './Reveal'
import { StarMark } from './icons'

export function Ritual() {
  const { lang, t, fill } = useLanguage()
  return (
    <section className="ritual" id="ritual" aria-labelledby="ritual-heading">
      <div className="ritual-inner">
        <Reveal className="ritual-head">
          <p className="eyebrow eyebrow-light">
            <StarMark size={12} /> {t.ritual.eyebrow}
          </p>
          <h2 id="ritual-heading">
            {t.ritual.titleStart} <em>{t.ritual.titleEm}</em>
          </h2>
          <p className="section-lede section-lede-light">{t.ritual.lede}</p>
        </Reveal>

        <div className="brew-grid">
          {brewMethods.map((brew, i) => (
            <Reveal key={brew.id} delay={i * 90}>
              <article className="brew-card">
                <div className="brew-media">
                  <img
                    src={imgUrl(brew.imageId, 720)}
                    srcSet={imgSrcSet(brew.imageId, [440, 720, 960])}
                    sizes="(max-width: 760px) 88vw, (max-width: 1100px) 44vw, 360px"
                    alt={brew.alt[lang]}
                    width={720}
                    height={540}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="brew-body">
                  <div className="brew-title-row">
                    <h3>{brew.method[lang]}</h3>
                    <p className="brew-time">{brew.time[lang]}</p>
                  </div>
                  <p className="brew-ratio">
                    <bdi>{fill(t.ritual.ratio, { ratio: brew.ratio })}</bdi>
                  </p>
                  <p className="brew-text">{brew.text[lang]}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
