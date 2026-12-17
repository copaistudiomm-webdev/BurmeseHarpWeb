const SURFACE_STYLES = {
  light: {
    eyebrow: 'text-terracotta',
    heading: 'text-ink-primary',
    subtitle: 'text-ink-secondary',
  },
  dark: {
    eyebrow: 'text-candlelight-gold',
    heading: 'text-champagne',
    subtitle: 'text-light-body',
  },
}

const HEADING_TAGS = {
  h2: 'h2',
  h3: 'h3',
}

/**
 * Reusable editorial section heading pairing Cormorant Garamond headings with
 * optional Montserrat eyebrows and either Montserrat body descriptions or
 * Cormorant Garamond 400 Italic subtitles.
 */
export function SectionHeading({
  eyebrow,
  heading,
  subtitle,
  subtitleVariant = 'body',
  align = 'center',
  surface = 'light',
  as = 'h2',
  uppercase = true,
  headingId,
  headingClassName = '',
  className = '',
}) {
  const HeadingTag = HEADING_TAGS[as] ?? 'h2'
  const palette = SURFACE_STYLES[surface] ?? SURFACE_STYLES.light

  const hasEyebrow = Boolean(eyebrow)
  const hasSubtitle = Boolean(subtitle)
  const isSplit = align === 'split'
  const isLeft = align === 'left'

  const headingCaseClass = uppercase ? 'uppercase tracking-[0.08em]' : 'tracking-normal'
  const defaultHeadingSize =
    HeadingTag === 'h3'
      ? 'text-2xl sm:text-3xl leading-tight'
      : 'text-[28px] sm:text-4xl lg:text-[2.75rem] leading-[1.18]'

  const subtitleTypography =
    subtitleVariant === 'italic'
      ? 'font-serif italic text-base sm:text-lg leading-relaxed tracking-[0.025em]'
      : 'font-sans text-sm sm:text-[15px] leading-[1.7] tracking-[0.02em]'

  if (isSplit) {
    return (
      <div
        className={`flex flex-col items-center gap-4 text-center md:flex-row md:items-end md:justify-between md:gap-8 md:text-left ${className}`.trim()}
      >
        <div className="max-w-xl">
          {hasEyebrow && (
            <p
              className={`mb-2.5 font-sans text-xs font-medium uppercase tracking-[0.2em] ${palette.eyebrow}`}
            >
              {eyebrow}
            </p>
          )}
          <HeadingTag
            id={headingId}
            className={`font-serif font-medium ${defaultHeadingSize} ${headingCaseClass} ${palette.heading} ${headingClassName}`.trim()}
          >
            {heading}
          </HeadingTag>
        </div>

        {hasSubtitle && (
          <p className={`max-w-md ${subtitleTypography} ${palette.subtitle}`}>{subtitle}</p>
        )}
      </div>
    )
  }

  const alignmentClass = isLeft ? 'text-left' : 'text-center'
  const subtitleContainerClass = isLeft ? 'max-w-2xl' : 'mx-auto max-w-2xl'

  return (
    <div className={`${alignmentClass} ${className}`.trim()}>
      {hasEyebrow && (
        <p
          className={`mb-2.5 font-sans text-xs font-medium uppercase tracking-[0.2em] ${palette.eyebrow}`}
        >
          {eyebrow}
        </p>
      )}
      <HeadingTag
        id={headingId}
        className={`font-serif font-medium ${defaultHeadingSize} ${headingCaseClass} ${palette.heading} ${headingClassName}`.trim()}
      >
        {heading}
      </HeadingTag>
      {hasSubtitle && (
        <p className={`mt-3 ${subtitleContainerClass} ${subtitleTypography} ${palette.subtitle}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
