import { imgSrcSet, imgUrl } from '../data/products'
import { useLanguage } from '../i18n/language-context'
import { Reveal } from './Reveal'
import { SpilledJar } from './SpilledJar'
import { StarMark } from './icons'

export function Story() {
  const { t } = useLanguage()
  return (
    <section className="story" id="story" aria-labelledby="story-heading">
      <div className="story-inner">
        <Reveal className="story-media">
          <figure className="story-photo-main">
            <img
              src={imgUrl('1521017432531-fbd92d768814', 1100)}
              srcSet={imgSrcSet('1521017432531-fbd92d768814', [640, 900, 1100])}
              sizes="(max-width: 900px) 92vw, 44vw"
              alt={t.story.photoAlt}
              width={1100}
              height={825}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className="story-photo-small" aria-hidden="true">
            <img
              src={imgUrl('1521302080334-4bebac2763a6', 560)}
              srcSet={imgSrcSet('1521302080334-4bebac2763a6', [380, 560, 760])}
              sizes="(max-width: 900px) 46vw, 22vw"
              alt=""
              width={560}
              height={700}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <p className="story-media-caption">{t.story.caption}</p>
        </Reveal>

        <div className="story-copy">
          <Reveal>
            <p className="eyebrow">
              <StarMark size={12} /> {t.story.eyebrow}
            </p>
            <h2 id="story-heading">
              {t.story.titleStart} <em>{t.story.titleEm}</em>
            </h2>
            <p className="story-lead">{t.story.lead}</p>
            {t.story.paragraphs.map((paragraph) => (
              <p className="story-paragraph" key={paragraph.slice(0, 24)}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          {t.story.chapters.map((chapter, i) => (
            <Reveal key={chapter.number} delay={80 + i * 60}>
              <article className="chapter">
                <p className="chapter-number" aria-hidden="true">
                  {chapter.number}
                </p>
                <div>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.text}</p>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={200}>
            <blockquote className="story-quote">
              {t.story.quote}
              <footer className="story-quote-by">{t.story.quoteBy}</footer>
            </blockquote>
          </Reveal>

          {/* Decorative still life closing the story: the spilled bean jar. */}
          <Reveal delay={120}>
            <SpilledJar />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
