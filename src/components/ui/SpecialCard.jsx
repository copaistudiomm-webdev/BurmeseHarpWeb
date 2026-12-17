/**
 * Static 4:5 promotional artwork card for House Specials & Favorites.
 *
 * Preserves the complete original graphic without text overlays, prices,
 * extra captions, links, buttons, or hover enlargement.
 */
export function SpecialCard({
  image,
  alt,
  width = 2160,
  height = 2700,
  className = '',
}) {
  return (
    <div
      className={`aspect-[4/5] w-full overflow-hidden rounded-xl bg-video-frame shadow-md ${className}`.trim()}
    >
      <img
        src={image}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  )
}
