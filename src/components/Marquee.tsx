import { useLanguage } from '../i18n/language-context'

export function Marquee() {
  const { t } = useLanguage()
  const row = [...t.marquee, ...t.marquee]
  return (
    <div className="marquee" aria-hidden="true" dir="ltr">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <span className="marquee-half" key={half}>
            {row.map((word, i) => (
              <span className="marquee-word" key={`${half}-${i}`}>
                <bdi>{word}</bdi> <span className="marquee-star">✳</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
