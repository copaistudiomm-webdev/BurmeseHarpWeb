import { houseSpecials } from '../../data/houseSpecials'
import { pageContent } from '../../data/pageContent'
import { SectionContainer } from '../ui/SectionContainer'
import { SectionHeading } from '../ui/SectionHeading'
import { SpecialCard } from '../ui/SpecialCard'

/**
 * House Specials & Favorites (#specials) editorial showcase on Warm Parchment.
 *
 * Renders the four owner-approved 4:5 promotional dish graphics in exact order
 * inside a static responsive grid (2x2 below 1024px, 4 columns at 1024px+)
 * with zero carousel behavior.
 */
export function HouseSpecialsSection() {
  return (
    <section
      id="specials"
      aria-labelledby="specials-heading"
      data-surface="light"
      className="bg-parchment pb-16 pt-2 md:pb-20 md:pt-4 lg:pb-24"
    >
      <SectionContainer width="wide">
        <SectionHeading
          headingId="specials-heading"
          eyebrow={pageContent.houseSpecials.eyebrow}
          heading={pageContent.houseSpecials.heading}
          subtitle={pageContent.houseSpecials.description}
          align="split"
          surface="light"
          headingClassName="text-[28px] leading-[1.2] sm:text-4xl lg:text-5xl"
          className="mb-6 border-b border-border-parchment pb-6 md:mb-8 md:pb-10"
        />

        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-6 lg:grid-cols-4">
          {houseSpecials.map((special) => (
            <li key={special.id}>
              <SpecialCard
                image={special.image}
                alt={special.alt}
                width={special.width}
                height={special.height}
              />
            </li>
          ))}
        </ul>
      </SectionContainer>
    </section>
  )
}
