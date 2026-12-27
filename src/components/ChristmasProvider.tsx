import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { ChristmasContext } from '../hooks/christmas-context'
import type { ChristmasContextValue } from '../hooks/christmas-context'

const STORAGE_KEY = 'roast-root-christmas'

function initialChristmas(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

export function ChristmasProvider({ children }: { children: ReactNode }) {
  const [christmas, setChristmas] = useState<boolean>(initialChristmas)

  useEffect(() => {
    document.documentElement.dataset.christmas = christmas ? 'on' : 'off'
    try {
      window.localStorage.setItem(STORAGE_KEY, christmas ? 'on' : 'off')
    } catch {
      /* ignore */
    }
  }, [christmas])

  const toggleChristmas = useCallback(() => setChristmas((v) => !v), [])

  const value = useMemo<ChristmasContextValue>(
    () => ({ christmas, toggleChristmas }),
    [christmas, toggleChristmas],
  )

  return <ChristmasContext.Provider value={value}>{children}</ChristmasContext.Provider>
}
