# Burmese Harp Website (`BurmeseHarpWeb`)

Public-facing static website for **Burmese Harp**, a family-owned Burmese restaurant located in Bay Ridge, Brooklyn, New York.

The website introduces Burmese cuisine and culinary heritage, showcases signature dishes and press features, provides access to the restaurant's menu PDF and official online ordering partners, shares verified location and opening hours, and includes a standalone static Privacy Policy page.

---

## Technology Stack

| Layer | Technology | Installed Version |
| --- | --- | --- |
| UI Library | React (`react`, `react-dom`, plain JavaScript & JSX) | `19.x` (`19.3.1`) |
| Build Tool & Dev Server | Vite (ESM, multi-page `rolldownOptions`) | `8.x` (`8.3.6`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first `@theme`) | `4.x` (`4.3.5`) |
| Linting | ESLint (`@eslint/js`, `react-hooks`, `react-refresh`) | `10.x` (`10.14.0`) |
| Fonts | Self-hosted WOFF2 (`Cormorant Garamond`, `Montserrat`) | Local SIL OFL 1.1 |
| Navigation | Native anchor links + static Vite multi-page HTML | No router dependency |

No TypeScript, CSS-in-JS, animation libraries, UI component libraries, analytics scripts, or backend services are installed.

---

## Website Features

- **Responsive Shared Navigation:** Desktop transparent overlay header (`1024px+`) with independently centered logo, anchor links, Order Online CTA, and outlined social links; sticky Deep Wine Burgundy bar (`< 1024px`) with a React-managed accessible disclosure drawer.
- **Full-Bleed Editorial Hero & Brand Introduction:** High-priority Hero photograph with protective Deep Espresso scrim, static overlapping Burmese cultural emblem, and Warm Parchment introduction section with conditionally mounted desktop side ornaments (`≥ 1024px`).
- **Menu & Online Ordering ("Savor the Tradition"):** Dual feature cards linking to the on-demand Menu PDF (`public/documents/menu.pdf`) and a single shared native `<dialog>` ordering modal offering official Toast and Fantuan ordering destinations (shared across four triggers: Desktop Navbar, Mobile Hero, Menu & Order section, and Footer).
- **Decorative Typography & House Specials:** Original brand SVG typography strip (`Flavors`, `Menu`, `Culture`) and a static responsive 4-card grid (`House Specials & Favorites`) backed by centralized data.
- **Press Coverage & Click-to-Load YouTube Videos ("As Seen In"):** Press links to Eater, Hell Gate, and CitiTourNY plus two locally thumbnailed YouTube facades that mount privacy-enhanced `youtube-nocookie.com` embeds only after explicit user interaction.
- **Customer Testimonials ("Loved by Our Community"):** Deep Mahogany radial-gradient showcase crowned by an original Burmese cultural motif medallion, featuring three owner-confirmed five-star Google Maps reviews.
- **Two-Tier Footer & Bottom Brand Banner:** Four-column Dark Espresso footer (`Brand`, `Explore`, `Opening Hours`, `Find Us`) with confirmed address, telephone link, Google Maps directions link, dynamic copyright bar, same-tab Privacy Policy link, and full-width Bottom Brand Banner.
- **Standalone Static Privacy Policy (`/privacy/`):** Separate static HTML entry sharing the design system and self-hosted fonts, readable without JavaScript.
- **Accessibility & Motion Discipline:** Semantic landmarks, skip links, adaptive light/dark `:focus-visible` outlines, keyboard focus restoration, and global `prefers-reduced-motion` safeguards.

---

## Development Prerequisites

- **Node.js** (current project environment uses Node.js 26.x with `npm` 11.x)
- **Git**

> **Windows PowerShell Note:** If PowerShell restricts running `npm.ps1`, use `npm.cmd` instead of `npm` as shown below.

---

## Installation & Local Commands

Install dependencies from the existing lockfile:

```powershell
npm.cmd ci
```

Run project scripts:

| Command | Purpose |
| --- | --- |
| `npm.cmd run dev` | Start the local Vite development server |
| `npm.cmd run lint` | Run ESLint across project source and config files |
| `npm.cmd run build` | Build the production static site into `dist/` (including `dist/sitemap.xml`) |
| `npm.cmd run preview` | Preview the built production `dist/` output locally |

### Current Local URLs

Because the project is currently configured with Vite `base: '/BurmeseHarpWeb/'`, local servers serve pages under the `/BurmeseHarpWeb/` subpath:

- **Development homepage:** `http://localhost:5173/BurmeseHarpWeb/`
- **Development Privacy Policy:** `http://localhost:5173/BurmeseHarpWeb/privacy/`
- **Production preview homepage:** `http://localhost:4173/BurmeseHarpWeb/`
- **Production preview Privacy Policy:** `http://localhost:4173/BurmeseHarpWeb/privacy/`

*(If port `5173` or `4173` is already in use, Vite automatically selects the next available port and prints the active URL in the terminal.)*

---

## Project Directory Structure

```text
BurmeseHarpWeb/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # GitHub Actions workflow for GitHub Pages deployment
├── index.html                          # Homepage Vite HTML entry
├── privacy/
│   └── index.html                      # Standalone static Privacy Policy HTML entry
├── site.config.js                      # Centralized public URL, base path, and SEO metadata
├── vite.config.js                      # Vite 8 multi-page config, SEO/JSON-LD injection, sitemap emission
├── eslint.config.js                    # ESLint flat config
├── package.json                        # Dependencies and npm scripts
├── AGENTS.md                           # Project governance, business rules, and workflow standards
├── DESIGN.md                           # Owner-approved visual design system and responsive specs
├── ASSETS.md                           # Production asset inventory, dimensions, and loading rules
├── public/
│   ├── apple-touch-icon.png            # iOS Home Screen icon
│   ├── favicon.png                     # Browser favicon
│   ├── og-image.jpg                    # Open Graph / social sharing image
│   ├── documents/
│   │   └── menu.pdf                    # On-demand 14-page restaurant menu PDF (never preloaded)
│   └── licenses/
│       ├── cormorant-garamond/OFL.txt  # SIL OFL 1.1 license
│       └── montserrat/OFL.txt          # SIL OFL 1.1 license
└── src/
    ├── main.jsx                        # React entry point
    ├── App.jsx                         # Unified homepage composition & shared OrderingModal state
    ├── index.css                       # Tailwind CSS v4 @theme tokens, @font-face rules, focus & motion
    ├── assets/                         # Bundled fonts, images, logos, ornaments, and SVG typography
    ├── components/
    │   ├── layout/                     # Navbar, MobileMenu, Footer, BottomBrandBanner
    │   ├── sections/                   # Hero, About, MenuAndOrder, DecorativeTypography, HouseSpecials, MediaFeatures, Testimonials
    │   └── ui/                         # SectionContainer, SectionHeading, PillButton, Icons, SocialLinks, OrderingModal, SavorFeatureCard, SpecialCard, TestimonialCard, YouTubeFacade
    ├── data/                           # Centralized plain-JS business, menu, media, nav, social, testimonial & copy modules
    └── hooks/
        └── useMediaQuery.js            # Responsive conditional mounting hook
```

---

## Centralized Business & Content Data

Business facts and editorial copy are kept separate from React presentation inside `src/data/`:

- `src/data/restaurant.js` — owner-confirmed restaurant address, telephone, daily opening hours, kitchen closing time, walk-in policy, Google Maps directions URL, and copyright helper.
- `src/data/navigation.js` — primary anchor links, logo target, ordering label, and base-aware Privacy Policy link.
- `src/data/ordering.js` — base-aware Menu PDF metadata and confirmed Toast & Fantuan URLs.
- `src/data/socialLinks.js` — confirmed Facebook and Instagram profile URLs.
- `src/data/pageContent.js` — approved homepage headings, subtitles, and editorial copy.
- `src/data/houseSpecials.js` — four featured promotional artworks in display order.
- `src/data/mediaFeatures.js` — press links and click-to-load YouTube facade records.
- `src/data/testimonials.js` — three owner-confirmed five-star Google Maps customer reviews.

---

## Production Asset Management

All **36 verified production assets** are cataloged in [ASSETS.md](./ASSETS.md).

- **Quality-First Policy:** Original high-resolution and lossless production assets are preserved without automatic recompression or downscaling; any future optimization requires measured evidence and explicit owner approval.
- **Loading Discipline:** `hero-background.webp` loads eagerly with high fetch priority; About section side ornaments mount conditionally only at `≥ 1024px`; below-the-fold images use `loading="lazy"`; `menu.pdf` is never preloaded; and YouTube players load only after explicit user activation.
- **Self-Hosted Fonts:** All 9 WOFF2 files are served locally with `font-display: swap` and SIL OFL 1.1 license files retained in `public/licenses/`.

---

## Privacy Policy & Multi-Page Architecture

- The website uses Vite 8's native multi-page build (`build.rolldownOptions.input` in `vite.config.js`) to emit both `dist/index.html` and `dist/privacy/index.html`.
- This makes `/privacy/` directly accessible, refreshable, and bookmarkable on static hosting without adding React Router or SPA 404 redirect workarounds.
- `privacy/index.html` reuses `src/index.css` and ships zero JavaScript.
- The Footer links to `${import.meta.env.BASE_URL}privacy/`, and the Privacy Policy links back via `%BASE_URL%`.

---

## SEO, Centralized Site Configuration & Planned Hosting

- `site.config.js` defines the single authoritative `PUBLIC_SITE_URL` (`https://copaistudiomm-webdev.github.io/BurmeseHarpWeb/` — **planned initial GitHub Pages URL; not yet deployed**).
- During builds, `vite.config.js` automatically derives:
  - Vite's `base` path (`/BurmeseHarpWeb/`)
  - Static `<link rel="canonical">`, Open Graph (`og:*`), and Twitter Card (`twitter:*`) tags for both `dist/index.html` and `dist/privacy/index.html`
  - Homepage `Restaurant` JSON-LD structured data built from confirmed `src/data/restaurant.js` and `src/data/socialLinks.js` records (with the optional `image` field intentionally omitted until a clean representative photo is selected)
  - `dist/sitemap.xml` listing both HTML entry points
- Authoritative `robots.txt` is intentionally deferred until host-root control exists (a project-subdirectory `robots.txt` does not control host-level crawling).

### Future Custom Domain Migration

1. Update `PUBLIC_SITE_URL` in `site.config.js` to the final custom root domain (for example, `https://example.com/`).
2. Run `npm.cmd run build` to regenerate all `base`-aware asset paths, canonical URLs, social sharing URLs, Restaurant JSON-LD URLs, and `dist/sitemap.xml`.
3. Separately configure the chosen static hosting provider, custom domain settings, DNS records, HTTPS certificate, and host-root `robots.txt`. Updating `site.config.js` alone does not complete domain migration or deployment.

---

## Project Documentation

- [AGENTS.md](./AGENTS.md) — standing governance rules, factual accuracy rules, stack constraints, and workflow standards.
- [DESIGN.md](./DESIGN.md) — approved visual design system, tokens, typography, responsive rules, motion treatments, and implementation status.
- [ASSETS.md](./ASSETS.md) — complete 36-file production asset catalog, loading rules, and asset readiness checklist.

---

## Current Status & Pre-Deployment Checklist

**Implementation Version 1.0 Accepted (Step 10.15 — Accepted with Known Limitations; Public Deployment Pending).** All 36 original assets and approved website features are preserved untouched.

- **Lighthouse Automated Baseline (Mobile / Desktop):** Performance `74 / 76`, Accessibility `100 / 100`, Best Practices `100 / 100`, SEO `100 / 100`.
- **Known Limitations:** Simulated Largest Contentful Paint (LCP) measured at `38.26s` (Mobile) and `6.24s` (Desktop); automated Lighthouse accessibility results do not establish full manual WCAG 2.2 AA compliance or Menu PDF accessibility.
- **Outstanding Before Public Deployment:** Enabling GitHub Pages (`GitHub Actions` source) in repository settings, pushing/running `.github/workflows/deploy.yml` (Node.js `26.13.0`), and completing live deployment verification. *(The website has not been deployed yet; the Privacy Policy effective date `December 17, 2026` is in place, and the project owner has authorized proceeding directly to GitHub Pages deployment while commercial hosting eligibility remains unconfirmed; `robots.txt` remains deferred until host-root control exists.)*
- **Deferred Until After Launch (Owner Decision):** Hero preloading, logo optimization, responsive image derivatives, artwork compression, minor contrast refinements (`Order Now` focus outline and `BottomBrandBanner`), and optional `Restaurant` JSON-LD `image` selection.
