import { useCallback, useMemo, useReducer, useState } from 'react'
import type { ReactNode } from 'react'
import { products } from '../data/products'
import { BagContext } from '../hooks/bag-context'
import type { BagContextValue, BagItem, BagLine } from '../hooks/bag-context'

type Action =
  | { type: 'add'; id: string }
  | { type: 'remove'; id: string }
  | { type: 'setQuantity'; id: string; quantity: number }

function reducer(state: BagItem[], action: Action): BagItem[] {
  switch (action.type) {
    case 'add': {
      const existing = state.find((i) => i.id === action.id)
      if (existing) return state.map((i) => (i.id === action.id ? { ...i, quantity: i.quantity + 1 } : i))
      return [...state, { id: action.id, quantity: 1 }]
    }
    case 'remove':
      return state.filter((i) => i.id !== action.id)
    case 'setQuantity':
      if (action.quantity <= 0) return state.filter((i) => i.id !== action.id)
      return state.map((i) => (i.id === action.id ? { ...i, quantity: action.quantity } : i))
  }
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, [])
  const [isOpen, setIsOpen] = useState(false)

  const add = useCallback((id: string) => dispatch({ type: 'add', id }), [])
  const remove = useCallback((id: string) => dispatch({ type: 'remove', id }), [])
  const setQuantity = useCallback(
    (id: string, quantity: number) => dispatch({ type: 'setQuantity', id, quantity }),
    [],
  )
  const openBag = useCallback(() => setIsOpen(true), [])
  const closeBag = useCallback(() => setIsOpen(false), [])

  const value = useMemo<BagContextValue>(() => {
    const lines = items
      .map((item) => {
        const product = products.find((p) => p.id === item.id)
        return product ? { product, quantity: item.quantity } : null
      })
      .filter((l): l is BagLine => l !== null)
    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal: lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0),
      isOpen,
      add,
      remove,
      setQuantity,
      openBag,
      closeBag,
    }
  }, [items, isOpen, add, remove, setQuantity, openBag, closeBag])

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}
