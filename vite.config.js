import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { siteConfig } from './site.config.js'
import { restaurantInfo } from './src/data/restaurant.js'
import { getConfirmedSocialLinks } from './src/data/socialLinks.js'

const rootDir = dirname(fileURLToPath(import.meta.url))

function formatStructuredTelephone(phoneHref) {
  const digits = String(phoneHref || '').replace(/\D/g, '')
  if (digits.length === 11 && digits.startsWith('1')) {
    return `+1-${digits.slice(1, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`
  }
  return restaurantInfo.phone.display
}

function buildRestaurantJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': siteConfig.urls.restaurantId,
    name: restaurantInfo.name,
    url: siteConfig.urls.home,
    description: siteConfig.pages.home.description,
    servesCuisine: restaurantInfo.cuisine,
    telephone: formatStructuredTelephone(restaurantInfo.phone.href),
    address: {
      '@type': 'PostalAddress',
      streetAddress: restaurantInfo.address.street,
      addressLocality: restaurantInfo.address.city,
      addressRegion: restaurantInfo.address.state,
      postalCode: restaurantInfo.address.postalCode,
      addressCountry: 'US',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '11:30',
        closes: '20:30',
      },
    ],
    hasMenu: siteConfig.urls.menuPdf,
    sameAs: getConfirmedSocialLinks().map((link) => link.url),
  }

  return JSON.stringify(schema, null, 2).replace(/</g, '\\u003c')
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function buildSitemapXml() {
  const urlEntries = siteConfig.sitemapUrls
    .map((loc) => `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`)
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`
}

function buildPageMetadataTags(pageKey) {
  const page = siteConfig.pages[pageKey]
  const tags = [
    {
      tag: 'link',
      attrs: { rel: 'canonical', href: page.canonical },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:title', content: page.title },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:description', content: page.description },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:type', content: 'website' },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:site_name', content: siteConfig.siteName },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:locale', content: siteConfig.locale },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:url', content: page.canonical },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:image', content: siteConfig.ogImage.url },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:image:width', content: siteConfig.ogImage.width },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:image:height', content: siteConfig.ogImage.height },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:image:type', content: siteConfig.ogImage.type },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { property: 'og:image:alt', content: siteConfig.ogImage.alt },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { name: 'twitter:card', content: 'summary_large_image' },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { name: 'twitter:title', content: page.title },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { name: 'twitter:description', content: page.description },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { name: 'twitter:image', content: siteConfig.ogImage.url },
      injectTo: 'head',
    },
    {
      tag: 'meta',
      attrs: { name: 'twitter:image:alt', content: siteConfig.ogImage.alt },
      injectTo: 'head',
    },
  ]

  if (pageKey === 'home') {
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: buildRestaurantJsonLd(),
      injectTo: 'head',
    })
  }

  return tags
}

function burmeseHarpSeoPlugin() {
  return {
    name: 'burmese-harp-seo-and-sitemap',
    transformIndexHtml(html, ctx) {
      const normalizedPath = `${ctx.filename || ''} ${ctx.path || ''}`.replace(/\\/g, '/')
      const isPrivacyPage = normalizedPath.includes('/privacy/')
      const pageKey = isPrivacyPage ? 'privacy' : 'home'

      return {
        html,
        tags: buildPageMetadataTags(pageKey),
      }
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: buildSitemapXml(),
      })
    },
  }
}

export default defineConfig({
  base: siteConfig.basePath,
  plugins: [react(), tailwindcss(), burmeseHarpSeoPlugin()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        privacy: resolve(rootDir, 'privacy/index.html'),
      },
    },
  },
})
