import { footerLinks } from '../data/content'
import { useLanguage } from '../i18n/language-context'
import { ArrowIcon } from './icons'
import { novaLogo } from '../assets/nova-logo'

export function Footer() {
  const { t, fill, formatNumber } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-logo" dir="ltr">
            <img className="brand-logo" src={novaLogo} alt="" width={40} height={40} />
            <span className="brand-name">NOVA</span>
          </p>
          <p className="footer-tagline">{t.footer.tagline}</p>
        </div>

        <nav className="footer-col" aria-label={t.footer.footerNav}>
          <h3>{t.footer.explore}</h3>
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="footer-col">
          <h3>{t.footer.visit}</h3>
          <p>{t.footer.address}</p>
          <p>{t.footer.hours}</p>
          <p dir="ltr" className="footer-email">
            <a href="mailto:novaworld.office@gmail.com">novaworld.office@gmail.com</a>
          </p>
        </div>

        <div className="footer-col">
          <h3>{t.footer.follow}</h3>
          <a href="#top" aria-label={fill(t.footer.demoLink, { name: t.footer.instagram })}>
            {t.footer.instagram}
          </a>
          <a href="#top" aria-label={fill(t.footer.demoLink, { name: t.footer.pinterest })}>
            {t.footer.pinterest}
          </a>
          <a href="#newsletter">{t.footer.sundayLetter}</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{fill(t.footer.copyright, { year: formatNumber(new Date().getFullYear()) })}</p>
        <a className="back-to-top" href="#top">
          {t.footer.backToTop} <ArrowIcon size={14} />
        </a>
      </div>
    </footer>
  )
}
