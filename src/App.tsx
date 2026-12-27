import { useCallback, useState } from 'react'
import { AnnouncementBar, Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Collection } from './components/Collection'
import type { Filter } from './components/Collection'
import { Finder } from './components/Finder'
import { Story } from './components/Story'
import { Ritual } from './components/Ritual'
import { Newsletter } from './components/Newsletter'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { BagDrawer } from './components/BagDrawer'
import { BagProvider } from './components/BagProvider'
import { LanguageProvider } from './components/LanguageProvider'
import { ChristmasProvider } from './components/ChristmasProvider'
import { ChristmasDecor } from './components/ChristmasDecor'
import { SearchOverlay } from './components/SearchOverlay'
import { useLanguage } from './i18n/language-context'

function Site() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<Filter>('all')
  const [highlightId, setHighlightId] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)

  const openSearch = useCallback(() => setSearchOpen(true), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])
  const clearHighlight = useCallback(() => setHighlightId(null), [])

  const handleSearchSelect = useCallback((productId: string) => {
    setSearchOpen(false)
    setFilter('all')
    // Re-trigger the highlight even if the same product is chosen twice.
    setHighlightId(null)
    window.requestAnimationFrame(() => setHighlightId(productId))
  }, [])

  return (
    <>
      <a className="skip-link" href="#collection">
        {t.common.skipToCollection}
      </a>
      <AnnouncementBar />
      <Header onOpenSearch={openSearch} />
      <main>
        <Hero />
        <Marquee />
        <Collection
          active={filter}
          onFilterChange={setFilter}
          highlightId={highlightId}
          onHighlightDone={clearHighlight}
          onOpenSearch={openSearch}
        />
        <Finder />
        <Story />
        <Ritual />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
      <BagDrawer />
      {searchOpen && <SearchOverlay open={searchOpen} onClose={closeSearch} onSelect={handleSearchSelect} />}
      <ChristmasDecor />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <ChristmasProvider>
        <BagProvider>
          <Site />
        </BagProvider>
      </ChristmasProvider>
    </LanguageProvider>
  )
}
