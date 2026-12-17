import { useRef, useState } from 'react'
import {
  CloseIcon,
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  MenuIcon,
  PlayIcon,
  StarIcon,
} from './components/ui/Icons'
import { OrderingModal } from './components/ui/OrderingModal'
import { PillButton } from './components/ui/PillButton'
import { SectionContainer } from './components/ui/SectionContainer'
import { SectionHeading } from './components/ui/SectionHeading'
import { SocialLinks } from './components/ui/SocialLinks'
import { pageContent } from './data/pageContent'
import { restaurantInfo } from './data/restaurant'
import { useMediaQuery } from './hooks/useMediaQuery'

const CORE_SWATCHES = [
  { name: 'Warm Parchment', token: 'bg-parchment', hex: '#FAF6F0', darkText: true },
  { name: 'Soft Sand', token: 'bg-sand', hex: '#ECE3D2', darkText: true },
  { name: 'Muted Rose Terracotta', token: 'bg-rose-tint', hex: '#ECDBD2', darkText: true },
  { name: 'Video Frame', token: 'bg-video-frame', hex: '#F5EFE6', darkText: true },
  { name: 'Cream Pill', token: 'bg-pill-cream', hex: '#E7DEC9', darkText: true },
  { name: 'Cream Pill Hover', token: 'bg-pill-cream-hover', hex: '#DED1B5', darkText: true },
  { name: 'Lacquer Burgundy', token: 'bg-lacquer-burgundy', hex: '#6E201E', darkText: false },
  { name: 'Deep Wine Burgundy', token: 'bg-deep-wine', hex: '#4A0A0D', darkText: false },
  { name: 'Burnished Ochre Gold', token: 'bg-ochre-gold', hex: '#9B7243', darkText: false },
  { name: 'Spiced Terracotta', token: 'bg-terracotta', hex: '#A2482E', darkText: false },
  { name: 'Warm Candlelight Gold', token: 'bg-candlelight-gold', hex: '#E8C48E', darkText: true },
  { name: 'Soft Champagne', token: 'bg-champagne', hex: '#F9E2C0', darkText: true },
  { name: 'Deep Espresso', token: 'bg-espresso', hex: '#2B110E', darkText: false },
  { name: 'Warm Ink', token: 'bg-ink-primary', hex: '#2C2421', darkText: false },
]

const SERIF_WEIGHTS = [
  { label: '400 Regular', className: 'font-serif font-normal' },
  { label: '400 Italic', className: 'font-serif font-normal italic' },
  { label: '500 Medium', className: 'font-serif font-medium' },
  { label: '600 SemiBold', className: 'font-serif font-semibold' },
  { label: '700 Bold', className: 'font-serif font-bold' },
]

const SANS_WEIGHTS = [
  { label: '400 Regular', className: 'font-sans font-normal' },
  { label: '500 Medium', className: 'font-sans font-medium' },
  { label: '600 SemiBold', className: 'font-sans font-semibold' },
  { label: '700 Bold', className: 'font-sans font-bold' },
]

const ICON_SPECIMENS = [
  { name: 'MenuIcon', Icon: MenuIcon },
  { name: 'CloseIcon', Icon: CloseIcon },
  { name: 'FacebookIcon', Icon: FacebookIcon },
  { name: 'InstagramIcon', Icon: InstagramIcon },
  { name: 'StarIcon', Icon: StarIcon },
  { name: 'PlayIcon', Icon: PlayIcon },
  { name: 'ExternalLinkIcon', Icon: ExternalLinkIcon },
]

function DevelopmentFoundationPreview() {
  const [isOrderingOpen, setIsOrderingOpen] = useState(false)
  const activeTriggerRef = useRef(null)
  const fallbackFocusRef = useRef(null)

  const isDesktopNav = useMediaQuery('(min-width: 1024px)')
  const isXlDesktop = useMediaQuery('(min-width: 1280px)')

  function openOrderingModal(event) {
    activeTriggerRef.current = event.currentTarget
    setIsOrderingOpen(true)
  }

  function closeOrderingModal() {
    setIsOrderingOpen(false)
  }

  return (
    <main className="min-h-screen bg-parchment py-10 text-ink-primary">
      <div className="space-y-12">
        <SectionContainer width="standard">
          <header className="border-b border-border-parchment pb-6">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-terracotta">
              Steps 10.2 &amp; 10.3 Temporary Development Preview
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium uppercase tracking-[0.08em] text-ink-primary sm:text-5xl">
              Burmese Harp — Design System &amp; Shared UI
            </h1>
            <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-ink-secondary">
              Local development preview verifying approved color tokens, self-hosted WOFF2 fonts,
              shared UI primitives, adaptive focus indicators, media-query detection, and native
              OrderingModal behavior. Excluded from production builds.
            </p>
          </header>
        </SectionContainer>

        {/* Step 10.2 Preserved Foundation Specimens */}
        <SectionContainer width="standard" className="space-y-12">
          <section aria-labelledby="preview-colors-heading" className="space-y-4">
            <h2
              id="preview-colors-heading"
              className="font-serif text-2xl font-medium uppercase tracking-[0.08em] text-ink-primary sm:text-3xl"
            >
              Core Color Tokens
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
              {CORE_SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="overflow-hidden rounded-lg border border-border-parchment bg-video-frame"
                >
                  <div
                    className={`${swatch.token} flex h-16 items-end p-2 text-xs font-medium ${
                      swatch.darkText ? 'text-ink-primary' : 'text-light-primary'
                    }`}
                  >
                    {swatch.hex}
                  </div>
                  <div className="p-2">
                    <p className="font-sans text-xs font-medium text-ink-primary">{swatch.name}</p>
                    <p className="font-sans text-xs text-ink-secondary">{swatch.token}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              <div
                className="rounded-lg border border-mahogany-center p-4 text-champagne"
                style={{ background: 'var(--gradient-reviews-bg)' }}
              >
                <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-candlelight-gold">
                  Testimonials Gradient
                </p>
                <p className="mt-1 font-serif text-lg font-normal">--gradient-reviews-bg</p>
              </div>
              <div
                className="rounded-lg border border-lacquer-border p-4 text-light-primary"
                style={{ background: 'var(--gradient-menu-card-fade)' }}
              >
                <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-cta-cream-ink">
                  Menu Card Fade
                </p>
                <p className="mt-1 font-serif text-lg font-medium">--gradient-menu-card-fade</p>
              </div>
              <div
                className="rounded-lg border border-ochre-border p-4 text-light-primary"
                style={{ background: 'var(--gradient-order-card-fade)' }}
              >
                <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-cta-cream-ink">
                  Order Card Fade
                </p>
                <p className="mt-1 font-serif text-lg font-medium">--gradient-order-card-fade</p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="preview-fonts-heading"
            className="grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            <div className="space-y-4 rounded-xl border border-border-parchment bg-sand p-6">
              <h2
                id="preview-fonts-heading"
                className="font-serif text-2xl font-medium uppercase tracking-[0.08em] text-ink-primary"
              >
                Cormorant Garamond (5 Faces)
              </h2>
              <ul className="space-y-3">
                {SERIF_WEIGHTS.map((item) => (
                  <li key={item.label} className="border-b border-border-sand pb-2 last:border-b-0">
                    <span className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-terracotta">
                      {item.label}
                    </span>
                    <span className={`${item.className} text-2xl tracking-[0.04em] text-ink-primary`}>
                      Burmese Harp — A Taste of Myanmar
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 rounded-xl border border-border-parchment bg-sand p-6">
              <h2 className="font-serif text-2xl font-medium uppercase tracking-[0.08em] text-ink-primary">
                Montserrat (4 Faces)
              </h2>
              <ul className="space-y-3">
                {SANS_WEIGHTS.map((item) => (
                  <li key={item.label} className="border-b border-border-sand pb-2 last:border-b-0">
                    <span className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-terracotta">
                      {item.label}
                    </span>
                    <span className={`${item.className} text-base tracking-[0.02em] text-ink-primary`}>
                      Bay Ridge, Brooklyn — Authentic Burmese Cuisine
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="preview-editorial-heading" className="space-y-4">
            <h2
              id="preview-editorial-heading"
              className="font-serif text-2xl font-medium uppercase tracking-[0.08em] text-ink-primary sm:text-3xl"
            >
              Editorial Specimen &amp; Surface Contrast
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <article
                data-surface="light"
                className="space-y-4 rounded-xl border border-border-parchment bg-parchment p-6"
              >
                <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-terracotta">
                  {pageContent.houseSpecials.eyebrow}
                </p>
                <h3 className="font-serif text-3xl font-medium uppercase tracking-[0.08em] text-ink-primary">
                  {pageContent.about.heading}
                </h3>
                <p className="font-sans text-sm leading-[1.8] text-ink-secondary">
                  {pageContent.about.description}
                </p>
                <div id="focus-demo" className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    className="min-h-11 rounded-full bg-lacquer-burgundy px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-light-primary transition-colors hover:bg-deep-wine"
                  >
                    Light Surface Button
                  </button>
                  <a
                    href="#focus-demo-dark"
                    className="inline-flex min-h-11 items-center rounded-full border border-lacquer-burgundy px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-lacquer-burgundy transition-colors hover:bg-sand"
                  >
                    Jump to Dark Demo
                  </a>
                </div>
              </article>

              <article
                id="focus-demo-dark"
                data-surface="dark"
                className="space-y-4 rounded-xl border border-mahogany-center bg-espresso p-6 text-light-body"
              >
                <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-candlelight-gold">
                  {pageContent.testimonials.eyebrow}
                </p>
                <h3 className="font-serif text-3xl font-medium text-champagne">
                  {pageContent.testimonials.heading}
                </h3>
                <p className="font-serif text-base italic leading-relaxed text-light-muted">
                  {pageContent.hero.subtitle}
                </p>
                <p className="font-sans text-sm leading-[1.8] text-light-body">
                  {pageContent.footer.tagline}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    className="min-h-11 rounded-full bg-pill-cream px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink-pill transition-colors hover:bg-pill-cream-hover"
                  >
                    Dark Surface Pill
                  </button>
                  <a
                    href="#focus-demo"
                    className="inline-flex min-h-11 items-center rounded-full border border-nav-hover/60 px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-cta-cream-ink transition-colors hover:bg-parchment hover:text-lacquer-burgundy"
                  >
                    Jump to Light Demo
                  </a>
                </div>
              </article>
            </div>
          </section>
        </SectionContainer>

        {/* Step 10.3 Shared UI Components Testing Area */}
        <section
          id="shared-ui-preview"
          aria-labelledby="shared-ui-heading"
          className="space-y-10 border-t-2 border-border-sand pt-10"
        >
          <SectionContainer width="standard" className="space-y-6">
            <SectionHeading
              headingId="shared-ui-heading"
              eyebrow="Step 10.3 Shared UI Testing Area"
              heading="Shared Components & Interaction Foundations"
              subtitle="Live development-only tests for SectionContainer, SectionHeading, PillButton, Icons, SocialLinks, OrderingModal, and useMediaQuery."
              align="left"
            />

            {/* 10. Live useMediaQuery Status Indicator */}
            <div className="rounded-xl border border-border-parchment bg-sand p-5">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                Live Media Query Status (useMediaQuery)
              </p>
              <div className="mt-3 flex flex-wrap gap-3 font-sans text-xs">
                <span
                  className={`rounded-full px-3.5 py-1.5 font-medium ${
                    isDesktopNav
                      ? 'bg-lacquer-burgundy text-light-primary'
                      : 'border border-border-sand bg-parchment text-ink-secondary'
                  }`}
                >
                  min-width: 1024px (Desktop Nav): {isDesktopNav ? 'Active' : 'Inactive'}
                </span>
                <span
                  className={`rounded-full px-3.5 py-1.5 font-medium ${
                    isXlDesktop
                      ? 'bg-lacquer-burgundy text-light-primary'
                      : 'border border-border-sand bg-parchment text-ink-secondary'
                  }`}
                >
                  min-width: 1280px (About Ornaments): {isXlDesktop ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </SectionContainer>

          {/* 1. SectionContainer Width Examples */}
          <div className="space-y-3">
            <SectionContainer width="standard">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                SectionContainer Width Presets
              </p>
            </SectionContainer>
            <SectionContainer width="wide">
              <div className="rounded-lg border border-dashed border-ochre-border bg-video-frame px-4 py-3 font-sans text-xs text-ink-secondary">
                <strong className="text-ink-primary">width=&quot;wide&quot;</strong> — max-w-7xl
                (1280px)
              </div>
            </SectionContainer>
            <SectionContainer width="standard">
              <div className="rounded-lg border border-dashed border-ochre-border bg-video-frame px-4 py-3 font-sans text-xs text-ink-secondary">
                <strong className="text-ink-primary">width=&quot;standard&quot;</strong> — max-w-6xl
                (1152px)
              </div>
            </SectionContainer>
            <SectionContainer width="narrow">
              <div className="rounded-lg border border-dashed border-ochre-border bg-video-frame px-4 py-3 font-sans text-xs text-ink-secondary">
                <strong className="text-ink-primary">width=&quot;narrow&quot;</strong> — max-w-3xl
                (768px)
              </div>
            </SectionContainer>
          </div>

          {/* 2. SectionHeading Examples */}
          <SectionContainer width="standard" className="space-y-6">
            <div className="rounded-xl border border-border-parchment bg-sand p-6">
              <SectionHeading
                as="h3"
                heading={pageContent.menuAndOrder.heading}
                subtitle={pageContent.menuAndOrder.subtitle}
                subtitleVariant="italic"
                align="center"
              />
            </div>

            <div className="rounded-xl border border-border-parchment bg-parchment p-6">
              <SectionHeading
                as="h3"
                eyebrow={pageContent.houseSpecials.eyebrow}
                heading={pageContent.houseSpecials.heading}
                subtitle={pageContent.houseSpecials.description}
                align="split"
              />
            </div>

            <div
              data-surface="dark"
              className="rounded-xl border border-mahogany-center p-6"
              style={{ background: 'var(--gradient-reviews-bg)' }}
            >
              <SectionHeading
                as="h3"
                surface="dark"
                eyebrow={pageContent.testimonials.eyebrow}
                heading={pageContent.testimonials.heading}
                uppercase={false}
                align="center"
              />
            </div>
          </SectionContainer>

          {/* 3, 4, 5, 8, 9. PillButton, Light/Dark Focus, Disabled, & Two Shared Modal Triggers */}
          <SectionContainer width="standard" className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div
              data-surface="light"
              className="space-y-4 rounded-xl border border-border-parchment bg-parchment p-6"
            >
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                Light Surface PillButton &amp; Modal Trigger #1
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <PillButton ref={fallbackFocusRef} variant="primary" onClick={openOrderingModal}>
                  Order Online (Trigger 1)
                </PillButton>
                <PillButton variant="outline-light" href="#shared-ui-preview">
                  Anchor Link Pill
                </PillButton>
                <PillButton variant="outline-light" disabled>
                  Disabled Button
                </PillButton>
              </div>
              <p className="font-sans text-xs leading-relaxed text-ink-secondary">
                Tab across controls to verify Lacquer Burgundy (#6E201E) focus outlines on light
                surfaces. Activate Trigger 1 to verify shared OrderingModal and focus restoration.
              </p>
            </div>

            <div
              data-surface="dark"
              className="space-y-4 rounded-xl border border-lacquer-border bg-lacquer-burgundy p-6 text-light-primary"
            >
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-candlelight-gold">
                Dark Surface PillButton &amp; Modal Trigger #2
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <PillButton variant="primary" onClick={openOrderingModal}>
                  Order Now (Trigger 2)
                </PillButton>
                <PillButton variant="outline" href="#preview-colors-heading">
                  Outline Pill
                </PillButton>
              </div>
              <div className="rounded-lg bg-ochre-gold p-4">
                <p className="mb-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-light-primary">
                  Ochre Accessible Outline Treatment
                </p>
                <PillButton variant="outline-ochre" onClick={openOrderingModal}>
                  Order Now (Ochre Surface)
                </PillButton>
              </div>
            </div>
          </SectionContainer>

          {/* 6 & 7. Local SVG Icon Specimens & Dev-Only SocialLinks Placeholders */}
          <SectionContainer width="standard" className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4 rounded-xl border border-border-parchment bg-sand p-6">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                Local Inline SVG Icons (Icons.jsx)
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {ICON_SPECIMENS.map(({ name, Icon }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center gap-2 rounded-lg border border-border-sand bg-parchment p-3 text-ink-primary"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-sans text-xs text-ink-secondary">{name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-xl border border-border-parchment bg-espresso p-6 text-light-body">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-candlelight-gold">
                SocialLinks — Dev-Only Placeholders
              </p>
              <SocialLinks variant="footer" showDevPlaceholders />
              <p className="font-sans text-xs leading-relaxed text-light-muted">
                Facebook and Instagram URLs are currently pending confirmation. In production builds
                (or without dev placeholder opt-in), SocialLinks renders nothing rather than dead
                links.
              </p>
            </div>
          </SectionContainer>
        </section>
      </div>

      <OrderingModal
        isOpen={isOrderingOpen}
        onClose={closeOrderingModal}
        triggerRef={activeTriggerRef}
        fallbackFocusRef={fallbackFocusRef}
        showDevPreviewPlaceholders
      />
    </main>
  )
}

function ProductionFoundationShell() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-parchment px-5 py-12 text-center text-ink-primary">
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
  )
}

function App() {
  if (import.meta.env.DEV) {
    return <DevelopmentFoundationPreview />
  }

  return <ProductionFoundationShell />
}

export default App
