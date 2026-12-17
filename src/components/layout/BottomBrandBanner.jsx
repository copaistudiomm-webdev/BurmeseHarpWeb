import bottomBannerImage from '../../assets/images/bottom-banner.webp'
import { pageContent } from '../../data/pageContent'

/**
 * Full-width Bottom Brand Banner rendered as the final visual tier inside
 * Footer. Uses the original steaming Burmese milk tea photograph (which has no
 * embedded text) paired with the approved Deep Espresso protective scrim and
 * centered brand lockup (Cormorant Garamond capped at 700 Bold).
 */
export function BottomBrandBanner() {
  return (
    <div className="relative flex min-h-[130px] w-full items-center justify-center overflow-hidden bg-espresso px-5 py-8 text-center md:min-h-[170px] md:py-12 lg:min-h-[200px] lg:py-16">
      <img
        src={bottomBannerImage}
        alt=""
        aria-hidden="true"
        width={3840}
        height={1280}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--gradient-banner-scrim)' }}
      />

      <div className="relative z-10 flex flex-col items-center text-white">
        <p className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-white/95 drop-shadow-sm sm:text-sm sm:tracking-[0.4em]">
          {pageContent.bottomBanner.eyebrow}
        </p>
        <p className="my-1 font-serif text-[32px] font-bold uppercase leading-[1.05] tracking-[0.14em] text-white drop-shadow-md sm:text-5xl md:text-6xl sm:tracking-[0.16em]">
          {pageContent.bottomBanner.heading}
        </p>
        <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-white/95 drop-shadow-sm sm:tracking-[0.35em]">
          {pageContent.bottomBanner.subline}
        </p>
      </div>
    </div>
  )
}
