import { products } from './products'
import type { Product } from './products'
import { translations } from '../i18n/translations'

/**
 * Normalize text for search in both languages:
 * lowercase, strip Latin diacritics, unify Arabic/Persian letter variants
 * (ي/ی, ك/ک, ة/ه), drop ZWNJ and vowel marks, unify digits.
 */
export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/[\u064b-\u065f\u0670]/g, '')
    .replace(/‌/g, ' ')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/\s+/g, ' ')
    .trim()
}

function searchableText(product: Product): string {
  const parts: string[] = [
    product.name.en,
    product.name.fa,
    product.promise.en,
    product.promise.fa,
    product.description.en,
    product.description.fa,
    product.notes.en.join(' '),
    product.notes.fa.join(' '),
    product.origin.en,
    product.origin.fa,
    product.tag?.en ?? '',
    product.tag?.fa ?? '',
    translations.en.categories[product.category],
    translations.fa.categories[product.category],
    translations.en.product.roastNames[product.roast],
    translations.fa.product.roastNames[product.roast],
    translations.en.product.bodyNames[product.body],
    translations.fa.product.bodyNames[product.body],
    product.keywords,
  ]
  return normalizeSearchText(parts.join(' '))
}

const index = new Map(products.map((p) => [p.id, searchableText(p)]))

/** Every query token must appear somewhere in the product's bilingual fields. */
export function searchProducts(query: string): Product[] {
  const tokens = normalizeSearchText(query).split(' ').filter(Boolean)
  if (tokens.length === 0) return []
  return products.filter((product) => {
    const haystack = index.get(product.id) ?? ''
    return tokens.every((token) => haystack.includes(token))
  })
}
