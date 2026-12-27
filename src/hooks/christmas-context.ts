import { createContext, useContext } from 'react'

export type ChristmasContextValue = {
  christmas: boolean
  toggleChristmas: () => void
}

export const ChristmasContext = createContext<ChristmasContextValue | null>(null)

export function useChristmas(): ChristmasContextValue {
  const ctx = useContext(ChristmasContext)
  if (!ctx) throw new Error('useChristmas must be used within ChristmasProvider')
  return ctx
}
