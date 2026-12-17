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
import { restaurantInfo } from './data/restaurant'

function DevelopmentHomepagePreview({
  onOpenOrderingModal,
  isOrderingModalOpen,
  orderingSessionId,
  fallbackFocusRef,
}) {
  return (
    <div className="relative min-h-screen bg-parchment text-ink-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-pill-cream focus:px-4 focus:py-2.5 focus:font-sans focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-ink-pill focus:shadow-lg"
      >
        {pageContent.skipToMain}
      </a>

      <Navbar
        onOpenOrderingModal={onOpenOrderingModal}
        isOrderingModalOpen={isOrderingModalOpen}
        orderingSessionId={orderingSessionId}
        showDevPlaceholders
        fallbackFocusRef={fallbackFocusRef}
      />

      <main id="main-content" ref={fallbackFocusRef} tabIndex={-1} className="outline-none">
        <HeroSection onOpenOrderingModal={onOpenOrderingModal} showDevPlaceholders />

        <AboutSection />

        <MenuAndOrderSection onOpenOrderingModal={onOpenOrderingModal} showDevPlaceholders />

        <DecorativeTypographySection />

        <HouseSpecialsSection />

        <MediaFeaturesSection />

        <TestimonialsSection />
      </main>

      <Footer onOpenOrderingModal={onOpenOrderingModal} />
    </div>
  )
}

function ProductionFoundationShell({ fallbackFocusRef }) {
  return (
    <div id="top" className="min-h-screen bg-parchment text-ink-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-pill-cream focus:px-4 focus:py-2.5 focus:font-sans focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-ink-pill focus:shadow-lg"
      >
        {pageContent.skipToMain}
      </a>

      <main
        id="main-content"
        ref={fallbackFocusRef}
        tabIndex={-1}
        className="flex min-h-screen items-center justify-center px-5 py-12 text-center outline-none"
      >
        <div className="mx-auto max-w-xl space-y-4">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-terracotta">
            {pageContent.hero.eyebrow}
          </p>
          <h1 className="font-serif text-4xl font-medium uppercase tracking-[0.12em] text-ink-primary sm:text-5xl">
            {restaurantInfo.name}
          </h1>
          <p className="font-serif text-lg italic text-ink-secondary">
            {pageContent.hero.subtitle}
          </p>
          <p className="font-sans text-sm text-ink-secondary">{restaurantInfo.neighborhood}</p>
        </div>
      </main>
    </div>
  )
}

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
      {import.meta.env.DEV ? (
        <DevelopmentHomepagePreview
          onOpenOrderingModal={handleOpenOrderingModal}
          isOrderingModalOpen={isOrderingModalOpen}
          orderingSessionId={orderingSessionId}
          fallbackFocusRef={fallbackFocusRef}
        />
      ) : (
        <ProductionFoundationShell fallbackFocusRef={fallbackFocusRef} />
      )}

      <OrderingModal
        isOpen={isOrderingModalOpen}
        onClose={handleCloseOrderingModal}
        triggerRef={activeOrderTriggerRef}
        fallbackFocusRef={fallbackFocusRef}
        showDevPreviewPlaceholders={import.meta.env.DEV}
      />
    </>
  )
}

export default App
