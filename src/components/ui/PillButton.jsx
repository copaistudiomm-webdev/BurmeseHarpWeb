const VARIANT_CLASSES = {
  primary:
    'bg-pill-cream text-ink-pill shadow-sm hover:bg-pill-cream-hover hover:shadow',
  outline:
    'border border-champagne/70 bg-transparent text-cta-cream-ink shadow-sm hover:bg-parchment hover:text-lacquer-burgundy',
  'outline-ochre':
    'border border-champagne/80 bg-espresso/45 text-light-primary shadow-sm hover:bg-parchment hover:text-ochre-accessible',
  'outline-light':
    'border border-lacquer-burgundy bg-transparent text-lacquer-burgundy hover:bg-lacquer-burgundy hover:text-light-primary',
}

const BASE_CLASSES =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ease-out motion-safe:transition-[color,background-color,border-color,box-shadow,transform,scale] motion-safe:active:scale-[0.98]'

const DISABLED_CLASSES =
  'disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:shadow-none disabled:motion-safe:active:scale-100'

function isValidHref(href) {
  if (typeof href !== 'string') {
    return false
  }

  const trimmed = href.trim()
  return trimmed.length > 0 && trimmed !== '#'
}

/**
 * Shared pill-style call-to-action primitive.
 * Renders a semantic <a> only when given a valid, non-placeholder href and not
 * disabled; otherwise renders a semantic native <button>.
 */
export function PillButton({
  children,
  variant = 'primary',
  href,
  external = false,
  type = 'button',
  disabled = false,
  className = '',
  ref,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary

  if (isValidHref(href) && !disabled) {
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {}

    return (
      <a
        ref={ref}
        href={href.trim()}
        className={`${BASE_CLASSES} ${variantClass} ${className}`.trim()}
        {...externalProps}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || (href !== undefined && !isValidHref(href))}
      className={`${BASE_CLASSES} ${variantClass} ${DISABLED_CLASSES} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
