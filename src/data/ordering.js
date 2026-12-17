/**
 * Menu PDF document and online ordering partner configuration.
 *
 * `menuDocument.url` uses `import.meta.env.BASE_URL` so it resolves cleanly
 * under both root-domain hosting and GitHub Pages repository subpaths.
 * Never preload or prefetch `menu.pdf`.
 */

const baseUrl = import.meta.env.BASE_URL || '/'

export const menuDocument = {
  label: 'View Full Menu',
  url: `${baseUrl}documents/menu.pdf`,
  format: 'PDF',
  pages: 14,
  opensInNewTab: true,
  verified: true,
}

export const orderingModalContent = {
  title: 'Order Online',
  description: 'Choose an official online ordering partner for Burmese Harp.',
  closeLabel: 'Close ordering options',
}

export const orderingPlatforms = [
  {
    id: 'toast',
    name: 'Toast',
    url: null,
    verified: false,
  },
  {
    id: 'fantuan',
    name: 'Fantuan',
    url: null,
    verified: false,
  },
]

export function getConfirmedOrderingPlatforms() {
  return orderingPlatforms.filter((platform) => platform.verified && Boolean(platform.url))
}

export function hasConfirmedOrderingPlatforms() {
  return getConfirmedOrderingPlatforms().length > 0
}
