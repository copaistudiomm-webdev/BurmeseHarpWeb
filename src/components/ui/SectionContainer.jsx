const WIDTH_CLASSES = {
  wide: 'max-w-7xl',
  standard: 'max-w-6xl',
  narrow: 'max-w-3xl',
}

/**
 * Reusable centered responsive container providing approved horizontal gutters
 * and max-width constraints while letting parent sections own their semantic
 * landmark element, background color, and vertical rhythm.
 */
export function SectionContainer({
  width = 'standard',
  padded = true,
  className = '',
  children,
  ...props
}) {
  const maxWidthClass = WIDTH_CLASSES[width] ?? WIDTH_CLASSES.standard
  const paddingClass = padded ? 'px-5 sm:px-6 lg:px-12' : ''

  return (
    <div className={`mx-auto w-full ${maxWidthClass} ${paddingClass} ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}
