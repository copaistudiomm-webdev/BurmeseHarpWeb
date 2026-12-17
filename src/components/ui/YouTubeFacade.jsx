import { useEffect, useRef, useState } from 'react'
import { ExternalLinkIcon, PlayIcon } from './Icons'

/**
 * Click-to-load privacy-enhanced YouTube video facade.
 *
 * Before explicit user activation, renders only the locally bundled WebP
 * thumbnail and a native Play button — initiating zero YouTube network
 * requests. Upon activation, mounts the `youtube-nocookie.com` iframe for this
 * instance only and transfers keyboard focus to the player frame.
 */
export function YouTubeFacade({
  videoId,
  title,
  channel,
  thumbnail,
  thumbnailWidth = 1280,
  thumbnailHeight = 720,
  embedUrl,
  watchUrl,
  watchFallbackLabel = 'Watch on YouTube',
  className = '',
}) {
  const [isActivated, setIsActivated] = useState(false)
  const iframeRef = useRef(null)

  const resolvedEmbedUrl =
    embedUrl || `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`
  const resolvedWatchUrl = watchUrl || `https://www.youtube.com/watch?v=${videoId}`

  useEffect(() => {
    if (isActivated) {
      iframeRef.current?.focus()
    }
  }, [isActivated])

  function handleActivate() {
    setIsActivated(true)
  }

  return (
    <article
      data-surface="light"
      className={`flex flex-col overflow-hidden border border-border-video bg-video-frame shadow-lg ${className}`.trim()}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-espresso">
        {isActivated ? (
          <iframe
            ref={iframeRef}
            tabIndex={0}
            src={resolvedEmbedUrl}
            title={title}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={handleActivate}
            aria-label={`Play video: ${title}`}
            data-surface="dark"
            className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-offset-[-2px]"
          >
            <img
              src={thumbnail}
              alt=""
              aria-hidden="true"
              width={thumbnailWidth}
              height={thumbnailHeight}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-espresso/35 transition-colors duration-200 group-hover:bg-espresso/20"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-candlelight-gold bg-espresso/85 text-light-primary shadow-lg transition-colors duration-200 ease-out group-hover:bg-lacquer-burgundy motion-safe:transition-[color,background-color,border-color,transform,scale] motion-safe:group-hover:scale-105 sm:h-16 sm:w-16">
                <PlayIcon className="ml-0.5 h-6 w-6 sm:h-7 sm:w-7" />
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border-video/70 px-4 py-1.5">
        <p className="truncate font-sans text-xs font-medium text-ink-editorial" title={title}>
          {channel}
        </p>

        <a
          href={resolvedWatchUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${watchFallbackLabel}: ${title} (opens in a new tab)`}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-sans text-xs font-medium text-lacquer-burgundy underline-offset-4 transition-colors duration-200 hover:text-deep-wine hover:underline"
        >
          <span>{watchFallbackLabel}</span>
          <ExternalLinkIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  )
}
