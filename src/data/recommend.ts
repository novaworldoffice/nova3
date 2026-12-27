import { products } from './products'
import type { Product } from './products'

/** Closest bitterness matches first; catalogue order breaks ties deterministically. */
export function recommend(level: number, count = 3): Product[] {
  return products
    .map((product, index) => ({ product, index, diff: Math.abs(product.bitterness - level) }))
    .sort((a, b) => a.diff - b.diff || a.index - b.index)
    .slice(0, count)
    .map((entry) => entry.product)
}
