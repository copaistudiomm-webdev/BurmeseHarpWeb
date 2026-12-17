import testimonialsBurmeseMotif from '../../assets/ornaments/testimonials-burmese-motif.svg'
import { pageContent } from '../../data/pageContent'
import { getVerifiedTestimonials } from '../../data/testimonials'
import { SectionContainer } from '../ui/SectionContainer'
import { SectionHeading } from '../ui/SectionHeading'
import { TestimonialCard } from '../ui/TestimonialCard'

/**
 * Customer Testimonials ("Loved by Our Community" / #reviews) section on Deep
 * Mahogany radial gradient crowned by the custom Burmese cultural medallion.
 *
 * Consumes only verified testimonial entries and returns null when none are
 * available.
 */
export function TestimonialsSection() {
  const verifiedList = getVerifiedTestimonials()

  if (verifiedList.length === 0) {
    return null
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      data-surface="dark"
      className="relative w-full pb-16 pt-14 text-light-primary md:pt-16 lg:pb-24"
      style={{ background: 'var(--gradient-reviews-bg)' }}
    >
      {/* Overlapping double-ringed Burmese cultural motif medallion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-medallion-ring bg-medallion-bg p-1.5 shadow-2xl md:h-20 md:w-20 lg:h-24 lg:w-24 lg:border-4 lg:p-2">
          <div className="flex h-full w-full items-center justify-center rounded-full border border-candlelight-gold/70 p-2 lg:border-2 lg:p-2.5">
            <img
              src={testimonialsBurmeseMotif}
              alt=""
              width={256}
              height={256}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      <SectionContainer width="standard" className="pt-4 md:pt-6 lg:pt-8">
        <SectionHeading
          headingId="reviews-heading"
          eyebrow={pageContent.testimonials.eyebrow}
          heading={pageContent.testimonials.heading}
          surface="dark"
          align="center"
          uppercase={false}
          headingClassName="text-[34px] font-normal leading-[1.08] sm:text-5xl lg:text-6xl xl:text-7xl"
          className="mb-10 lg:mb-14"
        />

        <ul className="mx-auto grid max-w-xl grid-cols-1 gap-10 lg:max-w-none lg:grid-cols-3 lg:items-stretch lg:gap-12 xl:gap-16">
          {verifiedList.map((review) => (
            <li key={review.id}>
              <TestimonialCard
                author={review.author}
                paragraphs={review.paragraphs}
                rating={review.rating}
                source={review.source}
                sourceUrl={review.sourceUrl}
              />
            </li>
          ))}
        </ul>
      </SectionContainer>
    </section>
  )
}
