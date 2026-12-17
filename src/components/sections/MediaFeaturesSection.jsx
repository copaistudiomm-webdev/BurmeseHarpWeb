import { pressFeatures, videoFeatures } from '../../data/mediaFeatures'
import { pageContent } from '../../data/pageContent'
import { SectionContainer } from '../ui/SectionContainer'
import { YouTubeFacade } from '../ui/YouTubeFacade'

const PRESS_LOGO_HEIGHTS = {
  eater: 'h-6 sm:h-10 md:h-12',
  'hell-gate': 'h-8 sm:h-12 md:h-14',
  cititourny: 'h-5 sm:h-8 md:h-10',
}

/**
 * Press Coverage ("As Seen In") and click-to-load YouTube showcase (#press)
 * on Muted Rose Terracotta.
 */
export function MediaFeaturesSection() {
  return (
    <section
      id="press"
      aria-labelledby="press-heading"
      data-surface="light"
      className="border-t border-border-rose bg-rose-tint py-12 md:py-16"
    >
      <SectionContainer width="standard">
        <div className="flex flex-col items-center text-center">
          {/* Hairline-flanked AS SEEN IN heading */}
          <div className="flex w-full max-w-xl items-center justify-center gap-4">
            <div aria-hidden="true" className="h-px flex-1 bg-rule-rose" />
            <h2
              id="press-heading"
              className="font-serif text-xs font-semibold uppercase tracking-[0.22em] text-ink-editorial sm:text-[13px] md:text-sm md:tracking-[0.25em]"
            >
              {pageContent.mediaFeatures.pressHeading}
            </h2>
            <div aria-hidden="true" className="h-px flex-1 bg-rule-rose" />
          </div>

          {/* Three approved press publication links */}
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-10 md:mt-8 md:gap-16">
            {pressFeatures.map((press) => {
              const heightClass = PRESS_LOGO_HEIGHTS[press.id] ?? 'h-6 sm:h-10 md:h-12'

              return (
                <li key={press.id}>
                  <a
                    href={press.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center rounded-md px-2 py-2 transition-opacity duration-200 hover:opacity-80 motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-[1.03]"
                  >
                    <img
                      src={press.logo}
                      alt={press.ariaLabel}
                      loading="lazy"
                      decoding="async"
                      className={`${heightClass} w-auto max-w-full object-contain`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Two click-to-load privacy-enhanced YouTube video facades */}
          <div
            role="group"
            aria-label={pageContent.mediaFeatures.videosAriaLabel}
            className="mt-8 grid w-full grid-cols-1 gap-5 text-left md:mt-12 md:grid-cols-2 md:gap-6 lg:gap-8"
          >
            {videoFeatures.map((video) => (
              <YouTubeFacade
                key={video.id}
                videoId={video.videoId}
                title={video.title}
                channel={video.channel}
                thumbnail={video.thumbnail}
                thumbnailWidth={video.thumbnailWidth}
                thumbnailHeight={video.thumbnailHeight}
                embedUrl={video.embedUrl}
                watchUrl={video.watchUrl}
                watchFallbackLabel={pageContent.mediaFeatures.watchFallbackLabel}
              />
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  )
}
