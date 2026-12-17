import { StarIcon } from './Icons'

function isValidExternalUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim())
}

/**
 * Borderless editorial testimonial presentation card integrated directly over
 * the Deep Mahogany radial-gradient section surface.
 *
 * Renders star ratings ONLY when an actual verified numeric rating (1–5) is
 * provided — never defaults to 5 stars or displays empty star placeholders.
 */
export function TestimonialCard({
  author,
  paragraphs = [],
  rating = null,
  source = null,
  sourceUrl = null,
  className = '',
}) {
  const hasVerifiedRating =
    typeof rating === 'number' && Number.isFinite(rating) && rating >= 1 && rating <= 5
  const starCount = hasVerifiedRating ? Math.round(rating) : 0
  const hasVerifiedSourceUrl = Boolean(source) && isValidExternalUrl(sourceUrl)

  return (
    <figure className={`flex h-full flex-col items-center text-center ${className}`.trim()}>
      {hasVerifiedRating && (
        <div
          role="img"
          aria-label={`${starCount} out of 5 stars`}
          className="mb-5 flex items-center justify-center gap-1.5 text-candlelight-gold"
        >
          {Array.from({ length: starCount }, (_, index) => (
            <StarIcon key={index} className="h-4 w-4" />
          ))}
        </div>
      )}

      <span
        aria-hidden="true"
        className="mb-3 select-none font-serif text-4xl leading-none text-candlelight-gold/75"
      >
        &ldquo;
      </span>

      <blockquote className="max-w-sm space-y-4 font-sans text-sm font-normal leading-[1.8] tracking-[0.02em] text-light-body sm:text-[15px]">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </blockquote>

      <figcaption className="mt-auto pt-6 font-sans text-sm font-semibold tracking-[0.025em] text-light-primary sm:text-base">
        <span>{author}</span>

        {hasVerifiedSourceUrl && (
          <span className="mt-1 block text-xs font-normal text-light-muted">
            <a
              href={sourceUrl.trim()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read ${author}'s review on ${source} (opens in a new tab)`}
              className="underline-offset-4 transition-colors duration-200 hover:text-candlelight-gold hover:underline"
            >
              {source}
            </a>
          </span>
        )}

        {Boolean(source) && !hasVerifiedSourceUrl && (
          <span className="mt-1 block text-xs font-normal text-light-muted">{source}</span>
        )}
      </figcaption>
    </figure>
  )
}
