import { PillButton } from './PillButton'

const CARD_THEMES = {
  menu: {
    surface: 'bg-lacquer-burgundy border-lacquer-border',
    gradient: 'var(--gradient-menu-card-fade)',
    defaultCtaVariant: 'outline',
  },
  order: {
    surface: 'bg-ochre-gold border-ochre-border',
    gradient: 'var(--gradient-order-card-fade)',
    defaultCtaVariant: 'outline-ochre',
  },
}

/**
 * Reusable feature card for the "Savor the Tradition" section (Our Menu and
 * Order Online). Applies the approved photographic bottom gradient fade across
 * all viewports and delegates interactive behavior solely to its PillButton CTA.
 */
export function SavorFeatureCard({
  image,
  imageWidth = 1920,
  imageHeight = 1280,
  imageAlt = '',
  imagePosition = 'object-center',
  heading,
  ctaLabel,
  ctaAriaLabel,
  ctaHref,
  ctaExternal = false,
  onCtaClick,
  showCta = true,
  theme = 'menu',
  ctaVariant,
  className = '',
}) {
  const palette = CARD_THEMES[theme] ?? CARD_THEMES.menu
  const resolvedCtaVariant = ctaVariant ?? palette.defaultCtaVariant
  const isDecorativeImage = imageAlt === ''

  return (
    <article
      data-surface="dark"
      className={`group flex flex-col overflow-hidden rounded-none border shadow-xl ${palette.surface} ${className}`.trim()}
    >
      {/* Clipped photographic header with unified bottom color gradient fade */}
      <div className="relative aspect-[3/2] w-full overflow-hidden md:aspect-auto md:h-64 lg:h-72">
        <img
          src={image}
          alt={imageAlt}
          aria-hidden={isDecorativeImage ? 'true' : undefined}
          width={imageWidth}
          height={imageHeight}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${imagePosition} brightness-95 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: palette.gradient }}
        />
      </div>

      {/* Foreground heading and semantic CTA */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-9 text-center sm:px-9 sm:py-12">
        <h3 className="font-serif text-[26px] font-medium uppercase leading-[1.2] tracking-[0.14em] text-light-primary sm:text-3xl lg:text-4xl lg:tracking-[0.16em]">
          {heading}
        </h3>

        {showCta && (
          <div className="mt-6">
            <PillButton
              variant={resolvedCtaVariant}
              href={ctaHref}
              external={ctaExternal}
              onClick={onCtaClick}
              aria-label={ctaAriaLabel}
            >
              {ctaLabel}
            </PillButton>
          </div>
        )}
      </div>
    </article>
  )
}
