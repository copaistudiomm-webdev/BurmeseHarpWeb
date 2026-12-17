import { useRef, useState } from 'react'
import { Navbar } from './components/layout/Navbar'
import { AboutSection } from './components/sections/AboutSection'
import { HeroSection } from './components/sections/HeroSection'
import { OrderingModal } from './components/ui/OrderingModal'
import { SectionContainer } from './components/ui/SectionContainer'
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

        {/* Temporary dev-only anchor targets for #menu and #contact */}

        <section
          id="menu"
          aria-labelledby="dev-menu-target"
          className="scroll-mt-20 border-t border-border-sand bg-sand py-24 lg:scroll-mt-0"
        >
          <SectionContainer width="narrow" className="text-center">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-terracotta">
              Dev Anchor Target — #menu
            </p>
            <h2
              id="dev-menu-target"
              className="mt-2 font-serif text-3xl font-medium uppercase tracking-[0.08em] text-ink-primary"
            >
              Menu (Implemented in Step 10.7)
            </h2>
            <p className="mt-3 font-sans text-sm text-ink-secondary">
              Temporary scroll and focus verification target for the &ldquo;Menu&rdquo; navigation
              link.
            </p>
          </SectionContainer>
        </section>

        <section
          id="contact"
          aria-labelledby="dev-contact-target"
          data-surface="dark"
          className="scroll-mt-20 border-t border-mahogany-center bg-espresso py-24 text-light-body lg:scroll-mt-0"
        >
          <SectionContainer width="narrow" className="text-center">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-candlelight-gold">
              Dev Anchor Target — #contact
            </p>
            <h2
              id="dev-contact-target"
              className="mt-2 font-serif text-3xl font-medium uppercase tracking-[0.08em] text-champagne"
            >
              Visit Us (Implemented in Step 10.12)
            </h2>
            <p className="mt-3 font-sans text-sm text-light-body">
              Temporary scroll and focus verification target for the &ldquo;Visit Us&rdquo;
              navigation link.
            </p>
          </SectionContainer>
        </section>
      </main>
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
