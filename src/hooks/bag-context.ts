import { createContext, useContext } from 'react'
import type { Product } from '../data/products'

export type BagItem = { id: string; quantity: number }
export type BagLine = { product: Product; quantity: number }

export type BagContextValue = {
  lines: BagLine[]
  count: number
  subtotal: number
  isOpen: boolean
  add: (id: string) => void
  remove: (id: string) => void
  setQuantity: (id: string, quantity: number) => void
  openBag: () => void
  closeBag: () => void
}

export const BagContext = createContext<BagContextValue | null>(null)

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext)
  if (!ctx) throw new Error('useBag must be used within BagProvider')
  return ctx
}
