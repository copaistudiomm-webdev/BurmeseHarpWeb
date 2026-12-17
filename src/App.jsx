import { useRef, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AboutSection } from './components/sections/AboutSection'
import { DecorativeTypographySection } from './components/sections/DecorativeTypographySection'
import { HeroSection } from './components/sections/HeroSection'
import { HouseSpecialsSection } from './components/sections/HouseSpecialsSection'
import { MediaFeaturesSection } from './components/sections/MediaFeaturesSection'
import { MenuAndOrderSection } from './components/sections/MenuAndOrderSection'
import { TestimonialsSection } from './components/sections/TestimonialsSection'
import { OrderingModal } from './components/ui/OrderingModal'
import { pageContent } from './data/pageContent'

function App() {
  const [isOrderingModalOpen, setIsOrderingModalOpen] = useState(false)
  const [orderingSessionId, setOrderingSessionId] = useState(0)
  const activeOrderTriggerRef = useRef(null)
  const fallbackFocusRef = useRef(null)

  function handleOpenOrderingModal(event) {
    activeOrderTriggerRef.current = event?.currentTarget ?? null
    setOrderingSessionId((session) => session + 1)
    setIsOrderingModalOpen(true)
  }

  function handleCloseOrderingModal() {
    setIsOrderingModalOpen(false)
  }

  return (
    <>
      <div className="relative min-h-screen bg-parchment text-ink-primary">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-pill-cream focus:px-4 focus:py-2.5 focus:font-sans focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-ink-pill focus:shadow-lg"
        >
          {pageContent.skipToMain}
        </a>

        <Navbar
          onOpenOrderingModal={handleOpenOrderingModal}
          isOrderingModalOpen={isOrderingModalOpen}
          orderingSessionId={orderingSessionId}
          fallbackFocusRef={fallbackFocusRef}
        />

        <main id="main-content" ref={fallbackFocusRef} tabIndex={-1} className="outline-none">
          <HeroSection onOpenOrderingModal={handleOpenOrderingModal} />

          <AboutSection />

          <MenuAndOrderSection onOpenOrderingModal={handleOpenOrderingModal} />

          <DecorativeTypographySection />

          <HouseSpecialsSection />

          <MediaFeaturesSection />

          <TestimonialsSection />
        </main>

        <Footer onOpenOrderingModal={handleOpenOrderingModal} />
      </div>

      <OrderingModal
        isOpen={isOrderingModalOpen}
        onClose={handleCloseOrderingModal}
        triggerRef={activeOrderTriggerRef}
        fallbackFocusRef={fallbackFocusRef}
      />
    </>
  )
}

export default App
