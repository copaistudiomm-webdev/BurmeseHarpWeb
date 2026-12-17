import burmeseHarpLogo from '../../assets/logos/burmese-harp-logo.png'
import { getAvailableLegalLinks, orderAction, primaryNavLinks } from '../../data/navigation'
import { getConfirmedOrderingPlatforms } from '../../data/ordering'
import { pageContent } from '../../data/pageContent'
import {
  getCopyrightText,
  hasConfirmedAddress,
  hasConfirmedDirections,
  hasConfirmedHours,
  hasConfirmedPhone,
  restaurantInfo,
} from '../../data/restaurant'
import { ExternalLinkIcon } from '../ui/Icons'
import { SectionContainer } from '../ui/SectionContainer'
import { SocialLinks } from '../ui/SocialLinks'
import { BottomBrandBanner } from './BottomBrandBanner'

/**
 * Semantic single-landmark Footer (#contact) containing:
 * - Tier 1: Dark Espresso information grid (Brand, Explore, Opening Hours,
 *   Find Us) + dynamic copyright bar.
 * - Tier 2: Full-width BottomBrandBanner.
 */
export function Footer({ onOpenOrderingModal }) {
  const confirmedPlatforms = getConfirmedOrderingPlatforms()
  const hasSingleConfirmedPlatform = confirmedPlatforms.length === 1
  const hasMultipleConfirmedPlatforms = confirmedPlatforms.length >= 2
  const availableLegalLinks = getAvailableLegalLinks()

  function renderOrderNavItem() {
    if (hasMultipleConfirmedPlatforms) {
      return (
        <li>
          <button
            type="button"
            onClick={onOpenOrderingModal}
            className="inline-flex min-h-11 cursor-pointer items-center py-1 text-left font-sans text-sm text-light-body transition-colors duration-200 hover:text-champagne"
          >
            {orderAction.label}
          </button>
        </li>
      )
    }

    if (hasSingleConfirmedPlatform) {
      return (
        <li>
          <a
            href={confirmedPlatforms[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center py-1 font-sans text-sm text-light-body transition-colors duration-200 hover:text-champagne"
          >
            {orderAction.label}
          </a>
        </li>
      )
    }

    return null
  }

  return (
    <footer
      id="contact"
      data-surface="dark"
      className="scroll-mt-20 border-t border-mahogany-center bg-espresso text-light-body lg:scroll-mt-0"
    >
      {/* Tier 1: Dark Espresso Information Grid */}
      <SectionContainer width="wide" className="py-12 md:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 text-left md:grid-cols-2 md:gap-10 lg:grid-cols-4 lg:gap-8 xl:gap-12">
          {/* 1. Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src={burmeseHarpLogo}
                alt="Burmese Harp"
                width={1175}
                height={1512}
                loading="lazy"
                decoding="async"
                className="h-12 w-auto shrink-0 object-contain"
              />
              <h2 className="font-serif text-[28px] font-medium uppercase leading-tight tracking-[0.16em] text-champagne sm:text-3xl">
                {pageContent.footer.brandHeading}
              </h2>
            </div>

            <p className="mt-4 max-w-xs font-serif text-[15px] italic leading-relaxed text-light-muted">
              {pageContent.footer.tagline}
            </p>

            <SocialLinks variant="footer" align="start" gap="tight" className="-ml-2.5 mt-4" />
          </div>

          {/* 2. Explore */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-candlelight-gold">
              Explore
            </h3>
            <nav aria-label="Footer navigation" className="mt-4">
              <ul className="space-y-0.5">
                {primaryNavLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center py-1 font-sans text-sm text-light-body transition-colors duration-200 hover:text-champagne"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}

                {renderOrderNavItem()}

                {availableLegalLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-11 items-center py-1 font-sans text-sm text-light-body transition-colors duration-200 hover:text-champagne"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* 3. Opening Hours */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-candlelight-gold">
              Opening Hours
            </h3>

            {hasConfirmedHours() && (
              <div className="mt-4 space-y-3">
                {restaurantInfo.hours.schedule.map((entry) => (
                  <div key={entry.id}>
                    <p className="font-sans text-sm font-medium text-light-primary">{entry.days}</p>
                    <p className="mt-1 font-serif text-lg font-medium tracking-[0.025em] text-champagne sm:text-xl">
                      {entry.timeRange}
                    </p>
                  </div>
                ))}

                {(restaurantInfo.hours.kitchenNote || restaurantInfo.hours.walkInPolicy) && (
                  <div className="border-t border-border-espresso pt-3 font-serif text-[15px] italic leading-relaxed text-light-muted">
                    {restaurantInfo.hours.kitchenNote && <p>{restaurantInfo.hours.kitchenNote}</p>}
                    {restaurantInfo.hours.walkInPolicy && <p>{restaurantInfo.hours.walkInPolicy}</p>}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 4. Find Us */}
          <div className="col-span-2 border-t border-border-espresso pt-6 md:col-span-1 md:border-t-0 md:pt-0">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-candlelight-gold">
              Find Us
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-1">
              {hasConfirmedAddress() && (
                <div>
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-candlelight-gold">
                    {pageContent.footer.columns.addressLabel}
                  </p>
                  <address className="mt-1.5 not-italic font-sans text-sm leading-relaxed text-light-body">
                    {restaurantInfo.address.formattedLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>

                  {hasConfirmedDirections() && (
                    <a
                      href={restaurantInfo.directions.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Get directions to Burmese Harp on Google Maps (opens in a new tab)"
                      className="mt-1.5 inline-flex min-h-11 items-center gap-1.5 font-sans text-sm font-medium text-candlelight-gold underline-offset-4 transition-colors duration-200 hover:text-champagne hover:underline"
                    >
                      <span>{restaurantInfo.directions.label}</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}

              {hasConfirmedPhone() && (
                <div>
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-candlelight-gold">
                    {pageContent.footer.columns.phoneLabel}
                  </p>
                  <a
                    href={restaurantInfo.phone.href}
                    aria-label={`Call Burmese Harp at ${restaurantInfo.phone.display}`}
                    className="mt-1 inline-flex min-h-11 items-center font-sans text-sm font-medium text-light-primary transition-colors duration-200 hover:text-candlelight-gold"
                  >
                    {restaurantInfo.phone.display}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Copyright Bar */}
        <div className="mt-10 border-t border-border-espresso pt-6 md:mt-12">
          <p className="font-sans text-xs tracking-[0.02em] text-light-muted">
            {getCopyrightText()}
          </p>
        </div>
      </SectionContainer>

      {/* Tier 2: Full-Width Bottom Brand Banner */}
      <BottomBrandBanner />
    </footer>
  )
}
