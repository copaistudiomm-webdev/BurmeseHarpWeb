/**
 * Social media profile destinations for Burmese Harp.
 *
 * Official Facebook and Instagram URLs remain pending owner confirmation.
 * Components must omit unavailable social links in production rather than
 * rendering dead `#` anchors or non-functional links.
 */

export const socialLinks = [
  {
    id: 'facebook',
    name: 'Facebook',
    ariaLabel: 'Burmese Harp on Facebook',
    url: null,
    verified: false,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    ariaLabel: 'Burmese Harp on Instagram',
    url: null,
    verified: false,
  },
]

export function getConfirmedSocialLinks() {
  return socialLinks.filter((link) => link.verified && Boolean(link.url))
}

export function hasConfirmedSocialLinks() {
  return getConfirmedSocialLinks().length > 0
}
