/**
 * Owner-confirmed social media profile destinations for Burmese Harp.
 *
 * Consumed centrally by SocialLinks in both Navbar and Footer.
 */

export const socialLinks = [
  {
    id: 'facebook',
    name: 'Facebook',
    ariaLabel: 'Burmese Harp on Facebook',
    url: 'https://www.facebook.com/profile.php?id=61562890561327',
    verified: true,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    ariaLabel: 'Burmese Harp on Instagram',
    url: 'https://www.instagram.com/burmese.harp.brooklyn/',
    verified: true,
  },
]

export function getConfirmedSocialLinks() {
  return socialLinks.filter((link) => link.verified && Boolean(link.url))
}

export function hasConfirmedSocialLinks() {
  return getConfirmedSocialLinks().length > 0
}
