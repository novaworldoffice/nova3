import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { translations } from '../i18n/translations'
import type { Lang } from '../i18n/translations'
import { LanguageContext } from '../i18n/language-context'
import type { LanguageContextValue } from '../i18n/language-context'

const STORAGE_KEY = 'roast-root-lang'

function initialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'fa' || saved === 'en') return saved
  } catch {
    /* storage unavailable — fall through to default */
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const dir = lang === 'fa' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang === 'fa' ? 'fa' : 'en'
    document.documentElement.dir = dir
    document.title = translations[lang].meta.title
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang, dir])

  const setLang = useCallback((next: Lang) => setLangState(next), [])

  const value = useMemo<LanguageContextValue>(() => {
    const locale = lang === 'fa' ? 'fa-IR' : 'en-US'
    return {
      lang,
      dir,
      t: translations[lang],
      setLang,
      fill: (template, values) =>
        template.replace(/\{(\w+)\}/g, (_, key: string) =>
          key in values ? String(values[key]) : `{${key}}`,
        ),
      formatNumber: (n, options) =>
        new Intl.NumberFormat(locale, { useGrouping: false, ...options }).format(n),
      formatPrice: (n) =>
        lang === 'fa'
          ? `${new Intl.NumberFormat('fa-IR').format(n)} تومان`
          : `${new Intl.NumberFormat('en-US').format(n)} Toman`,
    }
  }, [lang, dir, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
