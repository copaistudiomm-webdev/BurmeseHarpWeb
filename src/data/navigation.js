/**
 * Shared single-page anchor navigation and legal link configuration.
 *
 * Primary links use native section anchors. Privacy Policy is the only
 * approved legal navigation item for v1 and must be omitted in production
 * until its destination is confirmed.
 */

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
    href: null,
    verified: false,
  },
]

export function getAvailableLegalLinks() {
  return legalLinks.filter((item) => item.verified && Boolean(item.href))
}
