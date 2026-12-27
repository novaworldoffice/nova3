import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/content'
import { useBag } from '../hooks/bag-context'
import { useLanguage } from '../i18n/language-context'
import { useChristmas } from '../hooks/christmas-context'
import { BagIcon, CloseIcon, MenuIcon, SearchIcon, StarMark, TreeIcon } from './icons'
import { novaLogo } from '../assets/nova-logo'

export function AnnouncementBar() {
  const { t } = useLanguage()
  const { christmas } = useChristmas()
  return (
    <div className="announcement">
      <p>
        <span className="nova-lockup" role="img" aria-label={t.common.byNova} title={t.common.byNova}>
          <img src={novaLogo} alt="" width={22} height={22} />
          <span className="nova-wordmark" dir="ltr">NOVA</span>
        </span>
        <span aria-hidden="true">·</span>
        <StarMark size={11} /> {t.announcement.roast} <span aria-hidden="true">·</span>{' '}
        {t.announcement.shipping} <span aria-hidden="true">·</span>{' '}
        {christmas ? t.announcement.christmas : t.announcement.demo}
      </p>
    </div>
  )
}

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()
  return (
    <div className={`language-switcher ${className}`} role="group" aria-label={t.common.languageLabel}>
      <button
        type="button"
        className={lang === 'en' ? 'is-active' : ''}
        aria-pressed={lang === 'en'}
        aria-label={t.common.switchToEn}
        onClick={() => setLang('en')}
      >
        EN
      </button>
      <button
        type="button"
        className={lang === 'fa' ? 'is-active' : ''}
        aria-pressed={lang === 'fa'}
        aria-label={t.common.switchToFa}
        lang="fa"
        onClick={() => setLang('fa')}
      >
        فارسی
      </button>
    </div>
  )
}

export function ChristmasToggle({ className = '' }: { className?: string }) {
  const { t } = useLanguage()
  const { christmas, toggleChristmas } = useChristmas()
  return (
    <button
      type="button"
      className={`christmas-toggle ${christmas ? 'is-on' : ''} ${className}`}
      aria-pressed={christmas}
      aria-label={christmas ? t.header.christmasOff : t.header.christmasOn}
      title={christmas ? t.header.christmasOff : t.header.christmasOn}
      onClick={toggleChristmas}
    >
      <TreeIcon size={19} />
      <span className="christmas-toggle-label">{t.header.christmasLabel}</span>
    </button>
  )
}

/** Festive string lights along the header edge — decoration only. */
function Garland() {
  return (
    <div className="garland" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <span key={i} className={`garland-bulb bulb-${i % 4}`} />
      ))}
    </div>
  )
}

export function Header({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { count, openBag } = useBag()
  const { t, formatNumber, fill } = useLanguage()
  const { christmas } = useChristmas()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    firstLinkRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label={t.common.brandHome}>
          <span className="brand-mark" aria-hidden="true">
            R<StarMark size={10} />
          </span>
          <span className="brand-name" dir="ltr">
            Roast <span className="brand-amp">&amp;</span> Root
          </span>
        </a>

        <nav className="main-nav" aria-label={t.common.primaryNav}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-icon-button"
            onClick={onOpenSearch}
            aria-label={t.header.search}
            title={t.header.search}
          >
            <SearchIcon size={20} />
          </button>
          <ChristmasToggle className="header-christmas" />
          <LanguageSwitcher />
          <button
            type="button"
            className="bag-button"
            onClick={openBag}
            aria-label={fill(t.header.openBag, { count: formatNumber(count) })}
          >
            <BagIcon />
            <span className="bag-label">{t.header.bag}</span>
            {count > 0 && (
              <span className="bag-count" aria-hidden="true">
                {formatNumber(count)}
              </span>
            )}
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {christmas && <Garland />}

      {menuOpen && (
        <nav id="mobile-menu" className="mobile-menu" aria-label={t.common.mobileNav}>
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              ref={i === 0 ? firstLinkRef : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-menu-index" aria-hidden="true">
                {formatNumber(i + 1, { minimumIntegerDigits: 2 })}
              </span>
              {t.nav[link.key]}
            </a>
          ))}
          <div className="mobile-menu-controls">
            <LanguageSwitcher />
            <ChristmasToggle className="mobile-christmas" />
          </div>
          <p className="mobile-menu-note">{t.common.menuNote}</p>
        </nav>
      )}
    </header>
  )
}
