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
    url: 'https://toast.app/r/burmese-harp-8510-4th-avenue/order?utm_medium=redirect',
    verified: true,
  },
  {
    id: 'fantuan',
    name: 'Fantuan',
    url: 'https://www.fantuanorder.com/store/burmese-harp/us-4857269',
    verified: true,
  },
]

export function getConfirmedOrderingPlatforms() {
  return orderingPlatforms.filter((platform) => platform.verified && Boolean(platform.url))
}

export function hasConfirmedOrderingPlatforms() {
  return getConfirmedOrderingPlatforms().length > 0
}
