import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLanguage } from '../i18n/language-context'
import { Reveal } from './Reveal'
import { ArrowIcon, CheckIcon, StarMark } from './icons'

export const CONTACT_EMAIL = 'novaworld.office@gmail.com'
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`

type Topic = 'general' | 'coffee' | 'order' | 'wholesale' | 'other'
type Errors = Partial<Record<'name' | 'email' | 'message', boolean>>

export function Contact() {
  const { t } = useLanguage()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState<Topic>('general')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [mailto, setMailto] = useState('')

  const clearError = (field: keyof Errors) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: false } : prev))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {
      name: name.trim().length < 2,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()),
      message: message.trim().length < 10,
    }
    setErrors(next)
    if (next.name || next.email || next.message) {
      setMailto('')
      const first = next.name ? 'contact-name' : next.email ? 'contact-email' : 'contact-message'
      document.getElementById(first)?.focus()
      return
    }
    const topicLabel = t.contact.topics[topic]
    const subject = `[ROAST & ROOT] ${topicLabel} — ${name.trim()}`
    const body = [
      `${t.contact.nameLabel}: ${name.trim()}`,
      `${t.contact.emailLabel}: ${email.trim()}`,
      `${t.contact.topicLabel}: ${topicLabel}`,
      '',
      message.trim(),
    ].join('\n')
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setMailto(href)
    // No backend: hand the prepared message to the visitor's mail app.
    window.location.href = href
  }

  const fieldError = (field: keyof Errors, text: string) =>
    errors[field] ? (
      <p className="contact-error" id={`contact-${field}-error`}>
        {text}
      </p>
    ) : null

  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="contact-inner">
        <Reveal className="contact-copy">
          <p className="eyebrow">
            <StarMark size={12} /> {t.contact.eyebrow}
          </p>
          <h2 id="contact-heading">
            {t.contact.titleStart} <em>{t.contact.titleEm}</em>
          </h2>
          <p className="section-lede">{t.contact.lede}</p>

          <div className="contact-email-card">
            <p className="contact-email-label">{t.contact.writeToUs}</p>
            <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`} dir="ltr">
              {CONTACT_EMAIL}
            </a>
            <p className="contact-email-note">{t.contact.replyNote}</p>
            <a
              className="contact-gmail"
              href={GMAIL_COMPOSE}
              target="_blank"
              rel="noreferrer"
              aria-label={t.contact.gmailAria}
            >
              {t.contact.gmail} <ArrowIcon size={14} />
            </a>
          </div>

          <p className="contact-visit">
            {t.footer.address} · {t.footer.hours}
          </p>
        </Reveal>

        <Reveal className="contact-panel">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-row">
              <div className="contact-field">
                <label htmlFor="contact-name">{t.contact.nameLabel}</label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder={t.contact.namePlaceholder}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    clearError('name')
                  }}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {fieldError('name', t.contact.nameError)}
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">{t.contact.emailLabel}</label>
                <input
                  id="contact-email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  placeholder={t.contact.emailPlaceholder}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    clearError('email')
                  }}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {fieldError('email', t.contact.emailError)}
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-topic">{t.contact.topicLabel}</label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as Topic)}
              >
                {(Object.keys(t.contact.topics) as Topic[]).map((key) => (
                  <option key={key} value={key}>
                    {t.contact.topics[key]}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">{t.contact.messageLabel}</label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder={t.contact.messagePlaceholder}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  clearError('message')
                }}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {fieldError('message', t.contact.messageError)}
            </div>

            <button type="submit" className="btn btn-primary contact-submit">
              {t.contact.submit} <ArrowIcon />
            </button>
            <p className="contact-fineprint">{t.contact.fineprint}</p>

            <div aria-live="polite">
              {mailto && (
                <p className="contact-notice">
                  <CheckIcon size={16} />
                  <span>
                    {t.contact.notice}{' '}
                    <a href={mailto}>{t.contact.noticeLink}</a>
                  </span>
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
