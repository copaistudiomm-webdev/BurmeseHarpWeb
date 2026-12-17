import heroBackground from '../../assets/images/hero-background.webp'
import heroBurmeseEmblem from '../../assets/ornaments/hero-burmese-emblem.svg'
import { orderAction } from '../../data/navigation'
import { getConfirmedOrderingPlatforms } from '../../data/ordering'
import { pageContent } from '../../data/pageContent'
import { PillButton } from '../ui/PillButton'
import { SectionContainer } from '../ui/SectionContainer'

/**
 * Full-bleed editorial Hero section for Burmese Harp.
 *
 * - Renders the approved storefront background photograph with protective
 *   Deep Espresso scrim.
 * - Displays the sole homepage <h1>, eyebrow, and Cormorant Garamond italic subtitle.
 * - Renders the mobile/tablet Order Online CTA below 1024px (hidden on desktop
 *   where the CTA lives in the overlay Navbar).
 * - Anchors the static decorative Burmese emblem across the lower Hero seam.
 */
export function HeroSection({ onOpenOrderingModal, showDevPlaceholders = false }) {
  const confirmedPlatforms = getConfirmedOrderingPlatforms()
  const hasSingleConfirmedPlatform = confirmedPlatforms.length === 1
  const hasMultipleConfirmedPlatforms = confirmedPlatforms.length >= 2
  const showDevOrderingAction =
    import.meta.env.DEV && showDevPlaceholders && confirmedPlatforms.length === 0

  function renderMobileOrderAction() {
    if (hasMultipleConfirmedPlatforms || showDevOrderingAction) {
      return (
        <div className="mt-6 flex justify-center lg:hidden">
          <PillButton variant="primary" className="px-6" onClick={onOpenOrderingModal}>
            {orderAction.label}
          </PillButton>
        </div>
      )
    }

    if (hasSingleConfirmedPlatform) {
      return (
        <div className="mt-6 flex justify-center lg:hidden">
          <PillButton
            variant="primary"
            className="px-6"
            href={confirmedPlatforms[0].url}
            external
          >
            {orderAction.label}
          </PillButton>
        </div>
      )
    }

    return null
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      data-surface="dark"
      className="relative flex min-h-[500px] w-full items-center justify-center bg-espresso text-light-primary md:min-h-[580px] lg:min-h-[640px] xl:min-h-[700px]"
    >
      {/* Clipped photographic backdrop and protective scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={heroBackground}
          alt=""
          width={3840}
          height={2160}
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />

        <div
          className="absolute inset-0"
          style={{ background: 'var(--gradient-hero-scrim)' }}
        />
      </div>

      {/* Foreground editorial content */}
      <SectionContainer
        width="standard"
        className="relative z-20 pb-24 pt-16 text-center md:pb-28 md:pt-20 lg:pb-28 lg:pt-32"
      >
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-cta-cream-ink/95 drop-shadow-sm sm:text-[13px] lg:mb-4">
            {pageContent.hero.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="font-serif text-[clamp(2.5rem,10.5vw,3.25rem)] font-medium uppercase leading-[1.02] tracking-[0.12em] text-light-primary drop-shadow-sm lg:text-[clamp(3.25rem,7vw,6.5rem)] lg:leading-[0.98]"
          >
            {pageContent.hero.heading}
          </h1>

          <p className="mx-auto mt-4 max-w-[280px] font-serif text-base italic leading-relaxed tracking-[0.025em] text-light-nav/95 drop-shadow-sm sm:max-w-xl sm:text-lg lg:mt-5 lg:max-w-2xl lg:text-xl">
            {pageContent.hero.subtitle}
          </p>

          {renderMobileOrderAction()}
        </div>
      </SectionContainer>

      {/* Static decorative Burmese emblem straddling the Hero / About seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 z-30 -translate-x-1/2 translate-y-1/2"
      >
        <img
          src={heroBurmeseEmblem}
          alt=""
          width={512}
          height={512}
          loading="eager"
          decoding="async"
          className="h-auto w-32 object-contain md:w-44 lg:w-48 xl:w-56"
          style={{ filter: 'drop-shadow(var(--shadow-cartouche))' }}
        />
      </div>
    </section>
  )
}
