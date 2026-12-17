import aboutOrnamentLeft from '../../assets/ornaments/about-ornament-left.webp'
import aboutOrnamentRight from '../../assets/ornaments/about-ornament-right.webp'
import { pageContent } from '../../data/pageContent'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { SectionContainer } from '../ui/SectionContainer'
import { SectionHeading } from '../ui/SectionHeading'

const DESKTOP_ORNAMENT_QUERY = '(min-width: 1024px)'

/**
 * Restaurant Introduction ("Our Story" / #about) section on Warm Parchment.
 *
 * - Provides responsive top padding beneath the overlapping Hero Burmese emblem.
 * - Renders the approved two-line editorial heading and introduction paragraph.
 * - Conditionally mounts the two decorative cultural side ornaments strictly at
 *   desktop widths (1024px and above) via useMediaQuery so mobile and tablet
 *   browsers incur zero ornament image requests.
 */
export function AboutSection() {
  const isDesktopViewport = useMediaQuery(DESKTOP_ORNAMENT_QUERY)

  const headingContent = (
    <>
      <span className="block">{pageContent.about.headingLines[0]}</span>
      <span className="block">{pageContent.about.headingLines[1]}</span>
    </>
  )

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      data-surface="light"
      className="relative scroll-mt-20 border-b border-border-parchment bg-parchment pb-16 pt-24 md:pb-20 md:pt-32 lg:scroll-mt-0 lg:pb-24 lg:pt-36 xl:pt-40"
    >
      {/* Desktop (1024px+) cultural side ornaments — unmounted on mobile & tablet */}
      {isDesktopViewport && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <div className="absolute left-0 top-1/2 h-64 w-32 -translate-y-1/2 xl:h-80 xl:w-48">
            <img
              src={aboutOrnamentLeft}
              alt=""
              width={1400}
              height={2800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain object-left"
            />
          </div>

          <div className="absolute right-0 top-1/2 h-64 w-32 -translate-y-1/2 xl:h-80 xl:w-48">
            <img
              src={aboutOrnamentRight}
              alt=""
              width={1400}
              height={2800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain object-right"
            />
          </div>
        </div>
      )}

      {/* Centered editorial content */}
      <SectionContainer
        width="narrow"
        padded={false}
        className="relative z-20 px-5 text-center sm:px-6 lg:px-16 xl:px-12"
      >
        <SectionHeading
          headingId="about-heading"
          heading={headingContent}
          align="center"
          surface="light"
          headingClassName="text-[28px] leading-[1.22] sm:text-3xl lg:text-[2.6rem]"
        />

        <p className="mx-auto mt-6 max-w-2xl font-sans text-sm font-normal leading-[1.85] tracking-[0.02em] text-ink-secondary sm:text-[15px] lg:mt-8">
          {pageContent.about.description}
        </p>
      </SectionContainer>
    </section>
  )
}
