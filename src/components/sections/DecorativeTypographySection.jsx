import typographyCulture from '../../assets/typography/typography-culture.svg'
import typographyFlavors from '../../assets/typography/typography-flavors.svg'
import typographyMenu from '../../assets/typography/typography-menu.svg'
import { SectionContainer } from '../ui/SectionContainer'

const TYPOGRAPHY_ARTWORKS = [
  {
    id: 'flavors',
    src: typographyFlavors,
    alt: 'Authentic Burmese Flavors',
    width: 1000,
    height: 280,
    sizeClassName: 'h-auto w-full max-w-[260px] sm:max-w-[280px] md:h-14 md:w-auto md:max-w-full lg:h-16',
  },
  {
    id: 'menu',
    src: typographyMenu,
    alt: 'Discover Your Favorites Menu',
    width: 1000,
    height: 441,
    sizeClassName: 'h-auto w-full max-w-[280px] sm:max-w-[300px] md:h-20 md:w-auto md:max-w-full lg:h-24',
  },
  {
    id: 'culture',
    src: typographyCulture,
    alt: 'A Taste of Myanmar Culture',
    width: 1000,
    height: 266,
    sizeClassName: 'h-auto w-full max-w-[260px] sm:max-w-[280px] md:h-14 md:w-auto md:max-w-full lg:h-16',
  },
]

/**
 * Static Decorative Typography strip on Warm Parchment presenting the three
 * approved brand SVG artworks (Flavors, Menu, Culture) in exact order with
 * center MENU emphasis and zero interactive links or animations.
 */
export function DecorativeTypographySection() {
  return (
    <div
      data-surface="light"
      className="border-t border-border-parchment bg-parchment py-12 md:py-16"
    >
      <SectionContainer width="standard">
        <ul className="grid grid-cols-1 items-center justify-items-center gap-8 md:grid-cols-3 md:gap-6 lg:gap-12">
          {TYPOGRAPHY_ARTWORKS.map((artwork) => (
            <li key={artwork.id} className="flex w-full items-center justify-center py-2">
              <img
                src={artwork.src}
                alt={artwork.alt}
                width={artwork.width}
                height={artwork.height}
                loading="lazy"
                decoding="async"
                className={`${artwork.sizeClassName} object-contain`}
              />
            </li>
          ))}
        </ul>
      </SectionContainer>
    </div>
  )
}
