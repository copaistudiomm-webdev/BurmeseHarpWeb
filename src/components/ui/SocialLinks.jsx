import { getConfirmedSocialLinks, socialLinks } from '../../data/socialLinks'
import { FacebookIcon, InstagramIcon } from './Icons'

const PLATFORM_ICONS = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
}

const VARIANT_CLASSES = {
  navbar: 'text-light-nav hover:text-white',
  footer: 'text-light-body hover:text-candlelight-gold',
  light: 'text-ink-primary hover:text-lacquer-burgundy',
}

const ALIGN_CLASSES = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
}

const GAP_CLASSES = {
  tight: 'gap-1',
  default: 'gap-2',
}

/**
 * Reusable outlined social-link row (Facebook and Instagram) for Navbar and Footer.
 *
 * Production behavior: renders only confirmed links with valid URLs, and returns
 * null when none are confirmed (no dead links or clickable placeholders).
 * Development preview: optionally renders clearly labeled, non-interactive
 * placeholders when `showDevPlaceholders` is true in dev mode.
 */
export function SocialLinks({
  variant = 'navbar',
  align = 'start',
  gap = 'default',
  showDevPlaceholders = false,
  className = '',
}) {
  const confirmedLinks = getConfirmedSocialLinks()
  const alignClass = ALIGN_CLASSES[align] ?? ALIGN_CLASSES.start
  const gapClass = GAP_CLASSES[gap] ?? GAP_CLASSES.default
  const colorClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.navbar

  if (confirmedLinks.length > 0) {
    return (
      <div className={`flex items-center ${alignClass} ${gapClass} ${className}`.trim()}>
        {confirmedLinks.map((item) => {
          const IconComponent = PLATFORM_ICONS[item.id]

          if (!IconComponent) {
            return null
          }

          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 ${colorClass}`}
            >
              <IconComponent className="h-[18px] w-[18px]" />
            </a>
          )
        })}
      </div>
    )
  }

  if (import.meta.env.DEV && showDevPlaceholders) {
    const placeholderTone =
      variant === 'light'
        ? 'border-border-parchment bg-video-frame text-ink-secondary'
        : 'border-white/20 bg-white/5 text-light-muted'

    return (
      <div
        className={`flex flex-wrap items-center ${alignClass} gap-2 ${className}`.trim()}
        aria-label="Pending social links preview"
      >
        {socialLinks.map((item) => {
          const IconComponent = PLATFORM_ICONS[item.id]

          if (!IconComponent) {
            return null
          }

          return (
            <span
              key={item.id}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-dashed px-3.5 py-2 font-sans text-xs ${placeholderTone}`}
              title={`${item.name} URL pending confirmation (dev preview)`}
            >
              <IconComponent className="h-[18px] w-[18px]" />
              <span>{item.name} (Pending)</span>
            </span>
          )
        })}
      </div>
    )
  }

  return null
}
