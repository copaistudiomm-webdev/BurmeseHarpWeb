import { primaryNavLinks } from '../../data/navigation'
import { SectionContainer } from '../ui/SectionContainer'

/**
 * Collapsible mobile and tablet navigation disclosure panel controlled by Navbar.
 *
 * Intentionally excludes social icons and the Order Online CTA per DESIGN.md
 * (social icons live in the sticky bar and Footer; mobile Order Online lives
 * in the Hero section). Returns null when closed so hidden links are never
 * keyboard-focusable.
 */
export function MobileMenu({
  id = 'mobile-navigation-drawer',
  isOpen,
  links = primaryNavLinks,
  onNavigate,
}) {
  if (!isOpen) {
    return null
  }

  return (
    <div
      id={id}
      data-surface="dark"
      className="border-t border-white/10 bg-espresso text-light-primary shadow-lg lg:hidden"
    >
      <SectionContainer width="wide" padded={false} className="px-5 py-4 sm:px-6">
        <nav aria-label="Primary navigation">
          <ul className="flex flex-col divide-y divide-border-espresso">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => onNavigate?.(link.href)}
                  className="flex min-h-11 items-center py-2.5 font-sans text-[15px] font-medium tracking-[0.04em] text-light-primary transition-colors duration-200 hover:text-candlelight-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </SectionContainer>
    </div>
  )
}
