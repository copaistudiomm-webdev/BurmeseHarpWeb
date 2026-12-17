/**
 * Centralized public site URL, deployment base path, and SEO metadata
 * configuration for BurmeseHarpWeb.
 *
 * Future custom root-domain migration:
 * Update `PUBLIC_SITE_URL` below (for example, `'https://burmeseharp.com/'`).
 * `basePath`, canonical URLs, social sharing URLs, structured-data URLs, and
 * `dist/sitemap.xml` are all derived automatically from this single value.
 */

export const PUBLIC_SITE_URL = 'https://copaistudiomm-webdev.github.io/BurmeseHarpWeb/'

function normalizeSiteUrl(rawUrl) {
  const parsed = new URL(rawUrl)
  if (!parsed.pathname.endsWith('/')) {
    parsed.pathname = `${parsed.pathname}/`
  }
  parsed.search = ''
  parsed.hash = ''
  return parsed
}

const siteUrlObject = normalizeSiteUrl(PUBLIC_SITE_URL)
const siteUrl = siteUrlObject.href
const basePath = siteUrlObject.pathname

export function toAbsoluteUrl(relativePath = '') {
  const cleanedPath = String(relativePath).replace(/^\/+/, '')
  return new URL(cleanedPath, siteUrl).href
}

const homeUrl = toAbsoluteUrl('')
const privacyUrl = toAbsoluteUrl('privacy/')
const ogImageUrl = toAbsoluteUrl('og-image.jpg')
const menuPdfUrl = toAbsoluteUrl('documents/menu.pdf')

export const siteConfig = {
  siteUrl,
  basePath,
  siteName: 'Burmese Harp',
  lang: 'en',
  locale: 'en_US',
  urls: {
    home: homeUrl,
    privacy: privacyUrl,
    ogImage: ogImageUrl,
    menuPdf: menuPdfUrl,
    restaurantId: `${homeUrl}#restaurant`,
  },
  ogImage: {
    url: ogImageUrl,
    width: '1200',
    height: '630',
    type: 'image/jpeg',
    alt: 'Burmese Harp storefront in Bay Ridge, Brooklyn with Authentic Burmese Cuisines branding',
  },
  pages: {
    home: {
      title: 'Burmese Harp — Authentic Burmese Cuisine in Bay Ridge, Brooklyn',
      description:
        'Discover authentic Burmese cuisine at Burmese Harp, a family-owned restaurant in Bay Ridge, Brooklyn. Explore our menu, order online, or visit us on 4th Avenue.',
      canonical: homeUrl,
    },
    privacy: {
      title: 'Privacy Policy | Burmese Harp',
      description:
        'Learn how the Burmese Harp website handles visitor information, third-party services and privacy.',
      canonical: privacyUrl,
    },
  },
  sitemapUrls: [homeUrl, privacyUrl],
}
