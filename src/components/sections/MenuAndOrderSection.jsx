import menuFeatureImage from '../../assets/images/menu-feature.webp'
import orderOnlineFeatureImage from '../../assets/images/order-online-feature.webp'
import { getConfirmedOrderingPlatforms, menuDocument } from '../../data/ordering'
import { pageContent } from '../../data/pageContent'
import { SavorFeatureCard } from '../ui/SavorFeatureCard'
import { SectionContainer } from '../ui/SectionContainer'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * "Savor the Tradition" (#menu) section presenting the dual Our Menu (PDF) and
 * Order Online (shared OrderingModal / confirmed platform) feature cards.
 */
export function MenuAndOrderSection({ onOpenOrderingModal, showDevPlaceholders = false }) {
  const confirmedPlatforms = getConfirmedOrderingPlatforms()
  const hasSingleConfirmedPlatform = confirmedPlatforms.length === 1
  const hasMultipleConfirmedPlatforms = confirmedPlatforms.length >= 2
  const showDevOrderingAction =
    import.meta.env.DEV && showDevPlaceholders && confirmedPlatforms.length === 0

  const showOrderCta =
    hasMultipleConfirmedPlatforms || hasSingleConfirmedPlatform || showDevOrderingAction

  const orderCtaHref = hasSingleConfirmedPlatform ? confirmedPlatforms[0].url : undefined
  const orderCtaClick =
    hasMultipleConfirmedPlatforms || showDevOrderingAction ? onOpenOrderingModal : undefined

  const menuCtaLabel = `${menuDocument.label} ${menuDocument.format}`

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      data-surface="light"
      className="scroll-mt-20 border-t border-border-sand bg-sand py-12 md:py-16 lg:scroll-mt-0 lg:py-20"
    >
      <SectionContainer width="standard">
        <SectionHeading
          headingId="menu-heading"
          heading={pageContent.menuAndOrder.heading}
          subtitle={pageContent.menuAndOrder.subtitle}
          subtitleVariant="italic"
          align="center"
          surface="light"
          headingClassName="text-[28px] leading-[1.2] tracking-[0.12em] sm:text-4xl lg:text-[2.85rem] lg:tracking-[0.14em]"
          className="mb-8 md:mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
          <SavorFeatureCard
            theme="menu"
            image={menuFeatureImage}
            imageWidth={1920}
            imageHeight={1280}
            imageAlt="Burmese Harp printed menu spread featuring classic Burmese noodle soups"
            heading={pageContent.menuAndOrder.menuCard.heading}
            ctaLabel={menuCtaLabel}
            ctaAriaLabel="View Full Menu PDF (opens in a new tab)"
            ctaHref={menuDocument.url}
            ctaExternal={menuDocument.opensInNewTab}
          />

          <SavorFeatureCard
            theme="order"
            image={orderOnlineFeatureImage}
            imageWidth={1920}
            imageHeight={1280}
            imageAlt="Smartphone screen displaying Toast and Fantuan online ordering apps"
            heading={pageContent.menuAndOrder.orderCard.heading}
            ctaLabel={pageContent.menuAndOrder.orderCard.ctaLabel}
            ctaHref={orderCtaHref}
            ctaExternal={hasSingleConfirmedPlatform}
            onCtaClick={orderCtaClick}
            showCta={showOrderCta}
          />
        </div>
      </SectionContainer>
    </section>
  )
}
