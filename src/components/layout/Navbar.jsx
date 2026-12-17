import { useEffect, useRef, useState } from 'react'
import burmeseHarpLogo from '../../assets/logos/burmese-harp-logo.png'
import { logoLink, orderAction, primaryNavLinks } from '../../data/navigation'
import { getConfirmedOrderingPlatforms } from '../../data/ordering'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { CloseIcon, MenuIcon } from '../ui/Icons'
import { PillButton } from '../ui/PillButton'
import { SectionContainer } from '../ui/SectionContainer'
import { SocialLinks } from '../ui/SocialLinks'
import { MobileMenu } from './MobileMenu'

const MOBILE_DRAWER_ID = 'mobile-navigation-drawer'
const DESKTOP_NAV_QUERY = '(min-width: 1024px)'

function focusAnchorTarget(href) {
  if (typeof href !== 'string' || !href.startsWith('#')) {
    return
  }

  const targetId = href.slice(1)
  if (!targetId) {
    return
  }

  const targetElement = document.getElementById(targetId)
  if (!targetElement) {
    return
  }

  if (!targetElement.hasAttribute('tabindex')) {
    targetElement.setAttribute('tabindex', '-1')
  }

  targetElement.focus()
}

/**
 * Shared responsive navigation bar for BurmeseHarpWeb.
 *
 * - Below 1024px: sticky Deep Wine Burgundy bar with hamburger disclosure toggle,
 *   viewport-centered Burmese Harp logo, outlined social icons, and collapsible
 *   MobileMenu (no mobile navbar Order Online CTA).
 * - 1024px and above: transparent absolute overlay for the Hero section with left
 *   anchor links, independently centered logo, and right Order Online CTA + socials.
 */
export function Navbar({
  onOpenOrderingModal,
  isOrderingModalOpen = false,
  orderingSessionId = 0,
  navLinks = primaryNavLinks,
  showDevPlaceholders = false,
  fallbackFocusRef,
}) {
  const isDesktop = useMediaQuery(DESKTOP_NAV_QUERY)
  const [menuOpenForSession, setMenuOpenForSession] = useState(null)

  const headerRef = useRef(null)
  const toggleButtonRef = useRef(null)
  const logoLinkRef = useRef(null)

  const isMobileMenuOpen =
    menuOpenForSession === orderingSessionId && !isDesktop && !isOrderingModalOpen

  const confirmedPlatforms = getConfirmedOrderingPlatforms()
  const hasSingleConfirmedPlatform = confirmedPlatforms.length === 1
  const hasMultipleConfirmedPlatforms = confirmedPlatforms.length >= 2
  const showDevOrderingAction =
    import.meta.env.DEV && showDevPlaceholders && confirmedPlatforms.length === 0

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpenForSession(null)
        toggleButtonRef.current?.focus()
      }
    }

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpenForSession(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    if (menuOpenForSession === null) {
      return undefined
    }

    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const mediaQueryList = window.matchMedia(DESKTOP_NAV_QUERY)

    function handleDesktopTransition(event) {
      if (!event.matches) {
        return
      }

      const activeElement = document.activeElement
      const focusWasInMobileMenu =
        Boolean(activeElement) &&
        Boolean(headerRef.current?.contains(activeElement)) &&
        activeElement !== logoLinkRef.current

      setMenuOpenForSession(null)

      if (focusWasInMobileMenu) {
        const visibleFallback = logoLinkRef.current ?? fallbackFocusRef?.current
        visibleFallback?.focus()
      }
    }

    if (typeof mediaQueryList.addEventListener === 'function') {
      mediaQueryList.addEventListener('change', handleDesktopTransition)
      return () => mediaQueryList.removeEventListener('change', handleDesktopTransition)
    }

    mediaQueryList.addListener(handleDesktopTransition)
    return () => mediaQueryList.removeListener(handleDesktopTransition)
  }, [menuOpenForSession, fallbackFocusRef])

  function handleToggleMobileMenu() {
    setMenuOpenForSession((current) => (current === orderingSessionId ? null : orderingSessionId))
  }

  function handleMobileNavigate(href) {
    setMenuOpenForSession(null)
    window.requestAnimationFrame(() => {
      focusAnchorTarget(href)
    })
  }

  function handleLogoClick() {
    if (isMobileMenuOpen) {
      setMenuOpenForSession(null)
    }
  }

  function renderDesktopOrderAction() {
    if (hasMultipleConfirmedPlatforms || showDevOrderingAction) {
      return (
        <PillButton
          variant="primary"
          className="whitespace-nowrap px-5"
          onClick={onOpenOrderingModal}
        >
          {orderAction.label}
        </PillButton>
      )
    }

    if (hasSingleConfirmedPlatform) {
      return (
        <PillButton
          variant="primary"
          className="whitespace-nowrap px-5"
          href={confirmedPlatforms[0].url}
          external
        >
          {orderAction.label}
        </PillButton>
      )
    }

    return null
  }

  return (
    <header
      ref={headerRef}
      data-surface="dark"
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-deep-wine/95 text-light-primary backdrop-blur-sm lg:absolute lg:left-0 lg:top-0 lg:z-40 lg:border-b-0 lg:bg-transparent lg:backdrop-blur-none"
    >
      <SectionContainer width="wide" padded={false} className="px-4 sm:px-6 lg:px-12">
        <div className="relative flex min-h-16 items-center justify-between py-2.5 lg:min-h-[84px] lg:py-5">
          {/* Left zone: mobile hamburger toggle (< 1024px) / desktop links (1024px+) */}
          <div className="flex items-center">
            <button
              ref={toggleButtonRef}
              type="button"
              onClick={handleToggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls={MOBILE_DRAWER_ID}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-light-primary transition-colors duration-200 hover:bg-white/10 lg:hidden"
            >
              {isMobileMenuOpen ? (
                <CloseIcon className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>

            <nav aria-label="Primary navigation" className="hidden lg:block">
              <ul className="flex items-center gap-6 xl:gap-8">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="whitespace-nowrap py-1.5 font-sans text-[13px] font-normal tracking-[0.1em] text-light-nav transition-colors duration-200 hover:text-nav-hover xl:text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Center zone: Burmese Harp logo independently centered relative to header */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 flex -translate-x-1/2 items-center">
            <a
              ref={logoLinkRef}
              href={logoLink.href}
              aria-label={logoLink.ariaLabel}
              onClick={handleLogoClick}
              className="pointer-events-auto inline-flex items-center justify-center rounded-sm p-1 transition-opacity duration-200 hover:opacity-90"
            >
              <img
                src={burmeseHarpLogo}
                alt="Burmese Harp"
                width={1175}
                height={1512}
                loading="eager"
                decoding="async"
                className="h-10 w-auto object-contain sm:h-11 lg:h-12"
              />
            </a>
          </div>

          {/* Right zone: mobile socials (< 1024px) / desktop Order Online CTA + socials (1024px+) */}
          <div className="flex items-center gap-3 xl:gap-4">
            <div className="hidden lg:flex lg:items-center lg:gap-3 xl:gap-4">
              {renderDesktopOrderAction()}
              <SocialLinks
                variant="navbar"
                align="end"
                gap="tight"
                showDevPlaceholders={showDevPlaceholders}
                className="navbar-social-compact"
              />
            </div>

            <div className="flex items-center lg:hidden">
              <SocialLinks
                variant="navbar"
                align="end"
                gap="tight"
                showDevPlaceholders={showDevPlaceholders}
                className="navbar-social-compact"
              />
            </div>
          </div>
        </div>
      </SectionContainer>

      <MobileMenu
        id={MOBILE_DRAWER_ID}
        isOpen={isMobileMenuOpen}
        links={navLinks}
        onNavigate={handleMobileNavigate}
      />
    </header>
  )
}
