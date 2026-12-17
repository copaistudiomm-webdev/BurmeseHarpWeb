/**
 * Shared single-page anchor navigation and legal link configuration.
 *
 * Primary links use native section anchors. Privacy Policy is the only
 * approved legal navigation item for v1 and resolves relative to Vite's
 * configured `BASE_URL` so it works under both GitHub Pages project subpaths
 * and future custom root domains.
 */

const baseUrl = import.meta.env.BASE_URL || '/'

export const logoLink = {
  href: '#top',
  ariaLabel: 'Burmese Harp — Back to top',
}

export const primaryNavLinks = [
  {
    id: 'our-story',
    label: 'Our Story',
    href: '#about',
  },
  {
    id: 'menu',
    label: 'Menu',
    href: '#menu',
  },
  {
    id: 'visit-us',
    label: 'Visit Us',
    href: '#contact',
  },
]

export const orderAction = {
  id: 'order-online',
  label: 'Order Online',
}

export const legalLinks = [
  {
    id: 'privacy-policy',
    label: 'Privacy Policy',
    href: `${baseUrl}privacy/`,
    verified: true,
  },
]

export function getAvailableLegalLinks() {
  return legalLinks.filter((item) => item.verified && Boolean(item.href))
}
