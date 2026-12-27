import { createContext, useContext } from 'react'
import type { Dictionary, Lang } from './translations'

export type LanguageContextValue = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  t: Dictionary
  setLang: (lang: Lang) => void
  /** Replace {placeholder} tokens in a dictionary string. */
  fill: (template: string, values: Record<string, string | number>) => string
  /** Locale-aware number (Persian digits in fa). */
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string
  /** Locale-aware Toman price, e.g. 900,000 Toman / ۹۰۰٬۰۰۰ تومان. */
  formatPrice: (value: number) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
