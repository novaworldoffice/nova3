import { useState } from 'react'
import type { FormEvent } from 'react'
import { imgSrcSet, imgUrl } from '../data/products'
import { useLanguage } from '../i18n/language-context'
import { Reveal } from './Reveal'
import { ArrowIcon, CheckIcon, StarMark } from './icons'

type Status = 'idle' | 'error' | 'success'

export function Newsletter() {
  const { t, fill } = useLanguage()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [submittedEmail, setSubmittedEmail] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const value = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setStatus('error')
      return
    }
    setStatus('success')
    setSubmittedEmail(value)
    setEmail('')
  }

  const message =
    status === 'error'
      ? t.newsletter.error
      : status === 'success'
        ? fill(t.newsletter.success, { email: submittedEmail })
        : ''

  return (
    <section className="newsletter" id="newsletter" aria-labelledby="newsletter-heading">
      <div className="newsletter-inner">
        <Reveal className="newsletter-panel">
          <div className="newsletter-copy">
            <p className="eyebrow">
              <StarMark size={12} /> {t.newsletter.eyebrow}
            </p>
            <h2 id="newsletter-heading">
              {t.newsletter.titleStart} <em>{t.newsletter.titleEm}</em>
            </h2>
            <p className="section-lede">{t.newsletter.lede}</p>
            <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
              <label className="visually-hidden" htmlFor="newsletter-email">
                {t.newsletter.emailLabel}
              </label>
              <input
                id="newsletter-email"
                type="email"
                dir="ltr"
                autoComplete="email"
                placeholder={t.newsletter.placeholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status !== 'idle') setStatus('idle')
                }}
                aria-invalid={status === 'error'}
                aria-describedby="newsletter-message"
              />
              <button type="submit" className="btn btn-primary">
                {t.newsletter.submit} <ArrowIcon />
              </button>
            </form>
            <p
              id="newsletter-message"
              className={`newsletter-message ${status === 'error' ? 'is-error' : ''} ${status === 'success' ? 'is-success' : ''}`}
              aria-live="polite"
            >
              {status === 'success' && <CheckIcon size={16} />}
              <bdi>{message}</bdi>
            </p>
            <p className="newsletter-fineprint">{t.newsletter.fineprint}</p>
          </div>
          <figure className="newsletter-media" aria-hidden="true">
            <img
              src={imgUrl('1497935586351-b67a49e012bf', 760)}
              srcSet={imgSrcSet('1497935586351-b67a49e012bf', [480, 760, 1000])}
              sizes="(max-width: 900px) 88vw, 34vw"
              alt=""
              width={760}
              height={950}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
