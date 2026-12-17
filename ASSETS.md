# Production Assets: Burmese Harp Website

**Project:** Burmese Harp Website (`BurmeseHarpWeb`)  
**Target Implementation Stack:** React (JavaScript and JSX), Vite, Tailwind CSS v4, GitHub Pages (initial static hosting)  
**Companion Documentation:** `AGENTS.md` (project governance and technical rules) and `DESIGN.md` (owner-approved visual design system)  
**Document Status:** **Implementation Version 1.0 Accepted by Project Owner (Step 10.15 Accepted with Known Limitations — Public Deployment Pending)**

---

## A. Document Purpose and Status

`ASSETS.md` is the authoritative catalog and implementation guide for all **36 verified production assets** imported into `BurmeseHarpWeb`. It complements—and does not replace or override—`AGENTS.md` and `DESIGN.md`.

### Verification & Readiness Boundaries

To prevent ambiguity during future implementation, asset readiness is separated into completed verification versus pending checks:

- **Completed — Asset Preparation:** All 36 production files have been sourced, named, organized into `src/assets/` and `public/`, and approved for production use.
- **Completed — SHA-256 Import Verification (Prior Phase):** All 36 imported files were previously verified against their external master sources via SHA-256 checksum comparison.
- **Completed — Owner Visual Quality Approval:** Visual quality, lossless/high-resolution retention, and the Quality-First Optimization Policy have been approved by the project owner.
- **Completed — Current Filesystem Verification:** File existence, directory layout, exact byte sizes, category subtotals, total storage (`54,551,938` bytes / ~`52.02 MiB`), raster image pixel dimensions, and SVG `viewBox` attributes were verified directly from the local project filesystem via read-only inspection.
- **Completed (Local Development & Production Preview) — Steps 10.2–10.14B Integration & Browser Checks:** All 36 approved production assets are integrated across the unified homepage (`src/App.jsx`, `ProductionFoundationShell` removed) and the standalone static Privacy Policy page (`privacy/index.html`) under Vite `base: '/BurmeseHarpWeb/'`, with consolidated local browser verification checks passed for Navbar, Hero, About conditional ornaments (`≥ 1024px`), Menu & Order cards, Decorative Typography SVGs, House Specials grid, Press & YouTube click-to-load facades, Testimonials medallion, Footer & Bottom Brand Banner, motion refinements, and static Privacy Policy / SEO build integration.
- **Completed — Owner Content & Asset Retention Confirmations (Step 10.15A.5):** Following the Step 10.15A.1 audit, the project owner confirmed retention of all four House Specials promotional graphics (with `$11.99` noodle prices, `$4` Burmese Tea, and Burmese Brunch wording reflected in `src/data/houseSpecials.js` `alt` text), `menu-feature.webp`, `hero-background.webp`, `public/og-image.jpg` (acknowledging the legacy `"Burmese & Japanese Cuisine"` storefront awning signage as historical branding rather than a replacement requirement), `public/documents/menu.pdf` accuracy (independent automated PDF inspection was unavailable), Privacy Policy wording (effective date pending launch), and required third-party content permissions (recorded as owner confirmation, not independent legal verification).
- **Accepted — Step 10.15 Implementation Version 1.0 (Accepted with Known Limitations):** Officially accepted by the project owner with all 36 original assets and approved functionality preserved untouched (public deployment pending). Lighthouse baseline (Mobile / Desktop): Performance `74 / 76`, Accessibility `100 / 100`, Best Practices `100 / 100`, SEO `100 / 100`; simulated LCP `38.26s` (Mobile) / `6.24s` (Desktop). The owner explicitly deferred Hero preloading, logo optimization, responsive image derivatives, artwork compression, and minor contrast refinements until after launch. Full manual WCAG 2.2 AA accessibility compliance and Menu PDF accessibility have not been established.
- **Prepared for GitHub Pages Deployment (Step 11 — Not Yet Deployed):** Added Privacy Policy effective date (`December 17, 2026`) and created `.github/workflows/deploy.yml` (Node.js `26.13.0`). The project owner authorized proceeding directly to GitHub Pages deployment while commercial hosting eligibility remains unconfirmed. Live deployment and post-deployment asset verification remain pending.

> **Documentation Alignment Note:** `DESIGN.md` §C.3 originally proposed storing font license files under `src/assets/fonts/licenses/`. During asset import, the verified license files were placed in `public/licenses/cormorant-garamond/OFL.txt` and `public/licenses/montserrat/OFL.txt` so they are served predictably alongside the built static site. Keep `public/licenses/` as the actual production path without silently altering `DESIGN.md`.

---

## B. Final Asset Inventory Summary

All counts and byte totals below were verified directly against the local filesystem:

| Category | Verified Files | Verified Size (Bytes) | Approx. Size |
| :--- | ---: | ---: | ---: |
| Brand identity assets | 8 | 5,967,420 | 5.69 MiB |
| Website photography | 4 | 1,353,726 | 1.29 MiB |
| House Specials & Favorites graphics | 4 | 18,555,446 | 17.70 MiB |
| Self-hosted fonts and licenses | 11 | 945,666 | 0.90 MiB |
| Press and media assets | 5 | 586,202 | 0.56 MiB |
| Metadata assets and documents | 4 | 27,143,478 | 25.89 MiB |
| **Total Verified Production Assets** | **36** | **54,551,938** | **52.02 MiB** |

- **Files exceeding 100 MiB (GitHub file-size limit):** `0`
- **Missing expected production assets:** `0`
- **Unexpected production asset categories:** `0`
- **Removed Vite Starter Template Files:** The five obsolete Vite starter files (`public/favicon.svg`, `public/icons.svg`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`) were removed during Step 10.2 (commit `715c473`). All 36 approved production assets remain preserved unmodified.
- **Storage vs. Initial Page Transfer:** Total repository asset storage (`~52.02 MiB`) is **not** the initial homepage download size. Nearly half of that storage (`25.79 MB` / `47.3%`) is `public/documents/menu.pdf`, which is requested only when a visitor explicitly opens or downloads the menu, and additional assets (`specials/*.webp`, `about-ornament-*.webp`, `bottom-banner.webp`, `youtube-feature-*.webp`) are lazy-loaded or conditionally loaded by viewport.

---

## C. Production Asset Directory Structure

Component-imported assets live in `src/assets/` so Vite bundles, fingerprints (content-hashes), and automatically resolves paths under GitHub Pages subpath deployments. Static metadata, public license files, and user-requested documents live in `public/` for predictable URLs.

```text
public/
├── apple-touch-icon.png
├── favicon.png
├── og-image.jpg
├── documents/
│   └── menu.pdf
└── licenses/
    ├── cormorant-garamond/
    │   └── OFL.txt
    └── montserrat/
        └── OFL.txt

src/assets/
├── fonts/
│   ├── cormorant-garamond/
│   │   ├── CormorantGaramond-Bold.woff2
│   │   ├── CormorantGaramond-Italic.woff2
│   │   ├── CormorantGaramond-Medium.woff2
│   │   ├── CormorantGaramond-Regular.woff2
│   │   └── CormorantGaramond-SemiBold.woff2
│   └── montserrat/
│       ├── Montserrat-Bold.woff2
│       ├── Montserrat-Medium.woff2
│       ├── Montserrat-Regular.woff2
│       └── Montserrat-SemiBold.woff2
├── images/
│   ├── bottom-banner.webp
│   ├── hero-background.webp
│   ├── menu-feature.webp
│   ├── order-online-feature.webp
│   ├── media/
│   │   ├── youtube-feature-01.webp
│   │   └── youtube-feature-02.webp
│   └── specials/
│       ├── special-coconut-noodle-soup.webp
│       ├── special-mohinga.webp
│       ├── special-nan-gyi-thoke.webp
│       └── special-rainbow-noodle-salad.webp
├── logos/
│   ├── burmese-harp-logo.png
│   └── press/
│       ├── press-cititourny.svg
│       ├── press-eater.svg
│       └── press-hell-gate.svg
├── ornaments/
│   ├── about-ornament-left.webp
│   ├── about-ornament-right.webp
│   ├── hero-burmese-emblem.svg
│   └── testimonials-burmese-motif.svg
└── typography/
    ├── typography-culture.svg
    ├── typography-flavors.svg
    └── typography-menu.svg
```

---

## D. Brand Identity Assets

**Category Total:** 8 files — `5,967,420` bytes (~`5.69 MiB`)

| Filename | Project-Relative Path | Format | Verified Size | Verified Dimensions / `viewBox` | Intended Section | Implementation Instructions |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| `burmese-harp-logo.png` | `src/assets/logos/burmese-harp-logo.png` | PNG | 1,593,383 bytes | `1175 × 1512 px` *(header-verified)* | Shared Responsive Navbar (centered) | Import via ES module. Load eagerly (`loading="eager"`). Render with `object-contain` and explicit `width`/`height` or aspect ratio (`h-10 sm:h-11 lg:h-12 w-auto`) so centered placement never shifts or collides with mobile controls down to `320px`. Provide informative `alt="Burmese Harp"`. |
| `hero-burmese-emblem.svg` | `src/assets/ornaments/hero-burmese-emblem.svg` | SVG | 55,194 bytes | `viewBox="0 0 512 512"` *(root-tag verified)* | Hero / About Seam (overlapping decorative seal) | Import via ES module. Static decorative image only (`alt=""`, `aria-hidden="true"`). **No link, button, or hover scale** (strip exported `#events` behavior per `DESIGN.md` §F.3). Preserve centered seam overlap and responsive width (`128px` → `192–224px`). |
| `about-ornament-left.webp` | `src/assets/ornaments/about-ornament-left.webp` | WebP | 2,494,784 bytes | `1400 × 2800 px` *(header-verified)* | Restaurant Introduction (`#about`), left edge | **Desktop (`lg+` / `≥ 1024px`) only.** Conditionally mount/load via `useMediaQuery('(min-width: 1024px)')` so mobile and tablet browsers (`< 1024px`) incur zero ornament requests on fresh loads (do not rely on CSS-only hiding). Responsive display box: `w-32 h-64` (`128 × 256 CSS px`) at `1024px–1279px` and `xl:w-48 xl:h-80` (`192 × 320 CSS px`, contained artwork ~`160 × 320 CSS px`) at `≥ 1280px` (distinct from `1400 × 2800` source dimensions). Decorative (`alt=""`, `aria-hidden="true"`, `pointer-events-none`), `object-contain object-left`, explicit `width="1400" height="2800"`, `loading="lazy"`, `decoding="async"`, no preload/prefetch or high fetch priority. |
| `about-ornament-right.webp` | `src/assets/ornaments/about-ornament-right.webp` | WebP | 1,799,194 bytes | `1400 × 2800 px` *(header-verified)* | Restaurant Introduction (`#about`), right edge | **Desktop (`lg+` / `≥ 1024px`) only.** Conditionally mount/load via `useMediaQuery('(min-width: 1024px)')` so mobile and tablet browsers (`< 1024px`) incur zero ornament requests on fresh loads (do not rely on CSS-only hiding). Responsive display box: `w-32 h-64` (`128 × 256 CSS px`) at `1024px–1279px` and `xl:w-48 xl:h-80` (`192 × 320 CSS px`, contained artwork ~`160 × 320 CSS px`) at `≥ 1280px` (distinct from `1400 × 2800` source dimensions). Decorative (`alt=""`, `aria-hidden="true"`, `pointer-events-none`), `object-contain object-right`, explicit `width="1400" height="2800"`, `loading="lazy"`, `decoding="async"`, no preload/prefetch or high fetch priority. |
| `testimonials-burmese-motif.svg` | `src/assets/ornaments/testimonials-burmese-motif.svg` | SVG | 1,709 bytes | `viewBox="0 0 256 256"` *(root-tag verified)* | Customer Testimonials (`Loved by Our Community`), overlapping top medallion | Import via ES module. Replaces both exported house and temple SVGs (`DESIGN.md` §F.10). Render centered inside the double gold-ringed medallion (`64px` → `80px` → `96px`). Purely decorative (`alt=""`, `aria-hidden="true"`). |
| `typography-flavors.svg` | `src/assets/typography/typography-flavors.svg` | SVG | 7,917 bytes | `viewBox="0 0 1000 280.085"` *(root-tag verified)* | Decorative Typography Strip (left / item 1) | Import via ES module. Render with `object-contain`, `loading="lazy"`, `decoding="async"`. Provide concise `alt` text matching the visible graphic wording (never leftover desktop *Local House* text). |
| `typography-menu.svg` | `src/assets/typography/typography-menu.svg` | SVG | 8,233 bytes | `viewBox="0 0 1000 441.479"` *(root-tag verified)* | Decorative Typography Strip (center / item 2) | Import via ES module. Visually emphasized center piece on `md+` (`object-contain`, `loading="lazy"`, `decoding="async"`). Provide concise `alt` text matching visible graphic wording. |
| `typography-culture.svg` | `src/assets/typography/typography-culture.svg` | SVG | 7,006 bytes | `viewBox="0 0 1000 265.667"` *(root-tag verified)* | Decorative Typography Strip (right / item 3) | Import via ES module. Render with `object-contain`, `loading="lazy"`, `decoding="async"`. Provide concise `alt` text matching visible graphic wording. |

---

## E. Website Photography

**Category Total:** 4 files — `1,353,726` bytes (~`1.29 MiB`)

| Filename | Project-Relative Path | Format | Verified Size | Verified Dimensions | Intended Section | Implementation Instructions |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| `hero-background.webp` | `src/assets/images/hero-background.webp` | WebP | 274,284 bytes | `3840 × 2160 px` *(16:9, header-verified)* | Hero Section backdrop | Import via ES module (keep original file unmodified). Primary above-the-fold LCP candidate: load eagerly (`loading="eager"`, `fetchPriority="high"`), `alt=""`, explicit `width="3840" height="2160"`. Already contains the intended baked-in decorative background typography—do **not** layer an additional decorative HTML `BURMESE` text element over it (Step 10.5.7.5). Render `object-cover object-center` over `#2B110E` Dark Espresso fallback with the approved CSS `--gradient-hero-scrim`. |
| `menu-feature.webp` | `src/assets/images/menu-feature.webp` | WebP | 360,132 bytes | `1920 × 1280 px` *(3:2, header-verified)* | *Savor the Tradition* — `OUR MENU` card | Import via ES module. Below the fold: `loading="lazy"`, `decoding="async"`. Preserve `aspect-[3/2]` on mobile and `h-64 sm:h-72` on desktop with `object-cover` and the approved Lacquer Burgundy (`#6E201E`) bottom gradient-fade across all viewports. Provide accurate food `alt` text. |
| `order-online-feature.webp` | `src/assets/images/order-online-feature.webp` | WebP | 44,692 bytes | `1920 × 1280 px` *(3:2, header-verified)* | *Savor the Tradition* — `ORDER ONLINE` card | Import via ES module. Below the fold: `loading="lazy"`, `decoding="async"`. Preserve `aspect-[3/2]` on mobile and `h-64 sm:h-72` on desktop with `object-cover` and the approved Burnished Ochre Gold (`#9B7243`) bottom gradient-fade across all viewports. Provide accurate food `alt` text. |
| `bottom-banner.webp` | `src/assets/images/bottom-banner.webp` | WebP | 674,618 bytes | `3840 × 1280 px` *(3:1, header-verified)* | Footer Tier 2 — Full-Width Bottom Brand Banner | Import via ES module. Below the fold: `loading="lazy"`, `decoding="async"` (prefer an `<img>` element with `object-cover` over CSS `background-image` so native lazy loading works cleanly). Pair with `#2B110E` dark fallback and protective dark scrim across desktop, tablet, and mobile; tune scrim opacity against this image during implementation. Decorative background (`alt=""`, `aria-hidden="true"`). |

---

## F. House Specials & Favorites Graphics

**Category Total:** 4 files — `18,555,446` bytes (~`17.70 MiB`)

### Approved Display Order & Layout Rules

1. **Mohinga** — `special-mohinga.webp`
2. **Nan Gyi Thoke** — `special-nan-gyi-thoke.webp`
3. **Rainbow Noodle Salad** — `special-rainbow-noodle-salad.webp`
4. **Coconut Noodle Soup** — `special-coconut-noodle-soup.webp`

- **Static Responsive Grid Only (No Carousel):** Render in a data-driven reusable React component (`4-column` desktop, `2-column` tablet, `2×2` mobile) per `DESIGN.md` §F.7. Do **not** implement a carousel, slider, or autoplay in version one.
- **Aspect Ratio & Framing:** All four files are verified `2160 × 2700 px` (`4:5` portrait). Reserve `aspect-[4/5]` and `rounded-xl` (`12px`) with `object-cover` to prevent CLS.
- **Factual Accuracy (`AGENTS.md` §4):** Do **not** invent promotional prices, discount offers, dietary/allergen claims, brunch labels, or availability guarantees.

| Order | Dish | Filename | Project-Relative Path | Format | Verified Size | Verified Dimensions | Intended Section | Implementation Instructions |
| :---: | :--- | :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| 1 | Mohinga | `special-mohinga.webp` | `src/assets/images/specials/special-mohinga.webp` | WebP | 4,802,406 bytes | `2160 × 2700 px` *(4:5, header-verified)* | `HOUSE SPECIALS & FAVORITES` (Card 1) | Import via centralized JS data module. Below the fold: `loading="lazy"`, `decoding="async"`, `aspect-[4/5]`, `width="2160" height="2700"`. Retain lossless quality per Section K; evaluate responsive variants only if testing shows an issue. |
| 2 | Nan Gyi Thoke | `special-nan-gyi-thoke.webp` | `src/assets/images/specials/special-nan-gyi-thoke.webp` | WebP | 4,605,774 bytes | `2160 × 2700 px` *(4:5, header-verified)* | `HOUSE SPECIALS & FAVORITES` (Card 2) | Import via centralized JS data module. `loading="lazy"`, `decoding="async"`, `aspect-[4/5]`, `width="2160" height="2700"`. Do not attach unconfirmed *"Burmese Brunch"* `alt` text. |
| 3 | Rainbow Noodle Salad | `special-rainbow-noodle-salad.webp` | `src/assets/images/specials/special-rainbow-noodle-salad.webp` | WebP | 4,331,956 bytes | `2160 × 2700 px` *(4:5, header-verified)* | `HOUSE SPECIALS & FAVORITES` (Card 3) | Import via centralized JS data module. `loading="lazy"`, `decoding="async"`, `aspect-[4/5]`, `width="2160" height="2700"`. |
| 4 | Coconut Noodle Soup | `special-coconut-noodle-soup.webp` | `src/assets/images/specials/special-coconut-noodle-soup.webp` | WebP | 4,815,310 bytes | `2160 × 2700 px` *(4:5, header-verified)* | `HOUSE SPECIALS & FAVORITES` (Card 4) | Import via centralized JS data module. `loading="lazy"`, `decoding="async"`, `aspect-[4/5]`, `width="2160" height="2700"`. Do not attach unconfirmed *"Burmese Brunch"* `alt` text. |

---

## G. Self-Hosted Fonts and Licenses

**Category Total:** 11 files (9 WOFF2 font files + 2 SIL OFL 1.1 license files) — `945,666` bytes (~`0.90 MiB`)

### Font Hosting & Weight Rules

- **100% Self-Hosted WOFF2:** Load fonts exclusively via local CSS `@font-face` declarations pointing to `src/assets/fonts/...` with `font-display: swap;`. Vite resolves and rewrites these URLs automatically for GitHub Pages subpath builds.
- **Zero External Font Providers:** Do **not** include Google Fonts `<link>` tags, `fonts.googleapis.com`, `fonts.gstatic.com`, or any third-party font CDN.
- **Strict Weight & Style Discipline (No Faux Bold / Faux Italic):**
  - Only invoke weights and styles present in the table below (`400`, `500`, `600`, `700` for both families; `400 italic` for `Cormorant Garamond` only).
  - Cap display bold headings (such as the Bottom Brand Banner `BURMESE HARP`) at `700` Bold.
  - Because `Montserrat` does **not** include an italic WOFF2 file in the approved inventory, set editorial italics (Hero tagline, *Savor* subtitle, Footer tagline, and italic footer notes) in `Cormorant Garamond` `400 Italic`—never rely on browser-synthesized faux italic Montserrat.
- **License Preservation:** Retain both original SIL Open Font License 1.1 (`OFL.txt`) files intact in `public/licenses/`.

| Filename | Project-Relative Path | Format | Verified Size | Font Family & Exact Weight / Style | Intended Usage & Implementation Instructions |
| :--- | :--- | :--- | ---: | :--- | :--- |
| `CormorantGaramond-Regular.woff2` | `src/assets/fonts/cormorant-garamond/CormorantGaramond-Regular.woff2` | WOFF2 | 114,944 bytes | `Cormorant Garamond` — `400` (`normal`) | Editorial serif display (e.g., *Loved by Our Community* H2). Declare via `@font-face` with `font-display: swap`. |
| `CormorantGaramond-Medium.woff2` | `src/assets/fonts/cormorant-garamond/CormorantGaramond-Medium.woff2` | WOFF2 | 116,184 bytes | `Cormorant Garamond` — `500` (`normal`) | Primary Hero H1, section H2s, feature card H3s, footer hours/brand heading. Candidate for selective critical above-the-fold preload (verify benefit during testing). |
| `CormorantGaramond-SemiBold.woff2` | `src/assets/fonts/cormorant-garamond/CormorantGaramond-SemiBold.woff2` | WOFF2 | 116,612 bytes | `Cormorant Garamond` — `600` (`normal`) | *As Seen In* serif label and emphasized editorial headings. Load on demand via `@font-face` (`font-display: swap`). |
| `CormorantGaramond-Bold.woff2` | `src/assets/fonts/cormorant-garamond/CormorantGaramond-Bold.woff2` | WOFF2 | 110,600 bytes | `Cormorant Garamond` — `700` (`normal`) | Bottom Brand Banner display lockup (`BURMESE HARP`, capped at `700`). Load via `@font-face` (`font-display: swap`). |
| `CormorantGaramond-Italic.woff2` | `src/assets/fonts/cormorant-garamond/CormorantGaramond-Italic.woff2` | WOFF2 | 80,484 bytes | `Cormorant Garamond` — `400` (`italic`) | Hero tagline, *Savor the Tradition* subtitle, footer italic tagline and notes. Load via `@font-face` (`font-display: swap`). |
| `Montserrat-Regular.woff2` | `src/assets/fonts/montserrat/Montserrat-Regular.woff2` | WOFF2 | 98,020 bytes | `Montserrat` — `400` (`normal`) | Body copy, desktop navigation links, review quotes, footer links/address. Candidate for selective critical preload. |
| `Montserrat-Medium.woff2` | `src/assets/fonts/montserrat/Montserrat-Medium.woff2` | WOFF2 | 98,676 bytes | `Montserrat` — `500` (`normal`) | Eyebrow labels, mobile drawer links, CTA pills, footer sub-labels. Load via `@font-face` (`font-display: swap`). |
| `Montserrat-SemiBold.woff2` | `src/assets/fonts/montserrat/Montserrat-SemiBold.woff2` | WOFF2 | 99,952 bytes | `Montserrat` — `600` (`normal`) | Reviewer names, footer column headings, mobile/card CTA emphasis, banner subline. Load via `@font-face` (`font-display: swap`). |
| `Montserrat-Bold.woff2` | `src/assets/fonts/montserrat/Montserrat-Bold.woff2` | WOFF2 | 101,220 bytes | `Montserrat` — `700` (`normal`) | Bottom Brand Banner `BAY RIDGE` eyebrow and strong UI emphasis. Load via `@font-face` (`font-display: swap`). |
| `OFL.txt` | `public/licenses/cormorant-garamond/OFL.txt` | Text (SIL OFL 1.1) | 4,480 bytes | Cormorant Garamond License | Preserve unmodified. Published at `${BASE_URL}licenses/cormorant-garamond/OFL.txt`. |
| `OFL.txt` | `public/licenses/montserrat/OFL.txt` | Text (SIL OFL 1.1) | 4,494 bytes | Montserrat License | Preserve unmodified. Published at `${BASE_URL}licenses/montserrat/OFL.txt`. |

---

## H. Press and YouTube Media Assets

**Category Total:** 5 files (3 SVG press logos + 2 WebP YouTube thumbnails) — `586,202` bytes (~`0.56 MiB`)

### 1. Press Publication Logos (*As Seen In*)

| Filename | Project-Relative Path | Format | Verified Size | Verified `viewBox` | Publication & Approved Article Link | Implementation Instructions |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| `press-eater.svg` | `src/assets/logos/press/press-eater.svg` | SVG | 1,249 bytes | `viewBox="0 0 1000 341.772"` *(root-tag verified)* | **Eater** — `https://ny.eater.com/2024/10/8/24265163/burmese-harp-mohinga-opening-bay-ridge` | Import locally via ES module. Render `object-contain` (`h-6 sm:h-10 md:h-12 w-auto`), `loading="lazy"`. External links use `target="_blank" rel="noopener noreferrer"` and accessible link text. |
| `press-hell-gate.svg` | `src/assets/logos/press/press-hell-gate.svg` | SVG | 6,933 bytes | `viewBox="0 0 600 650.229"` *(root-tag verified)* | **Hell Gate** — `https://hellgatenyc.com/burmese-harp-bay-ridge/` | Import locally via ES module. Render `object-contain` (`h-8 sm:h-12 md:h-14 w-auto`), `loading="lazy"`. External links use `target="_blank" rel="noopener noreferrer"`. |
| `press-cititourny.svg` | `src/assets/logos/press/press-cititourny.svg` | SVG | 2,612 bytes | `viewBox="0 0 1000 182.139"` *(root-tag verified)* | **CitiTourNY** — `https://cititour.com/NYC_News/A-Taste-of-Burma-Arrives-at-Burmese-Harp-in-Brooklyn/8713` | Import locally via ES module. Render `object-contain` (`h-5 sm:h-8 md:h-10 w-auto`), `loading="lazy"`. External links use `target="_blank" rel="noopener noreferrer"`. |

### 2. YouTube Feature Thumbnails & Click-to-Load Metadata

| Filename | Project-Relative Path | Format | Verified Size | Verified Dimensions | Video Metadata & URLs | Implementation Instructions |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| `youtube-feature-01.webp` | `src/assets/images/media/youtube-feature-01.webp` | WebP | 221,922 bytes | `1280 × 720 px` *(16:9, header-verified)* | **Title:** *The Most Underrated Asian Cuisine in the U.S. \| The Story of Burmese Food*<br>**Channel:** Shiyu Savors<br>**Video ID:** `Ui9sT4Ol5NU`<br>**Watch URL:** `https://www.youtube.com/watch?v=Ui9sT4Ol5NU`<br>**Candidate Embed URL:** `https://www.youtube-nocookie.com/embed/Ui9sT4Ol5NU` | Import locally via ES module (`loading="lazy"`, `decoding="async"`, `aspect-video`). Render inside the `#F5EFE6` Warm Parchment Frame behind an accessible play `<button type="button">` (`aria-label="Play video: ..."`). Mount the `youtube-nocookie.com` `<iframe>` **only after intentional user interaction**. Provide a clean watch-URL fallback if embedding is blocked. |
| `youtube-feature-02.webp` | `src/assets/images/media/youtube-feature-02.webp` | WebP | 353,486 bytes | `1280 × 720 px` *(16:9, header-verified)* | **Title:** *UFC 328 Fight Feasts: Burmese Food \| The Boys in the Back*<br>**Channel:** The Ariel Helwani Show<br>**Video ID:** `xua5pfF_Ln8`<br>**Watch URL:** `https://www.youtube.com/watch?v=xua5pfF_Ln8`<br>**Candidate Embed URL:** `https://www.youtube-nocookie.com/embed/xua5pfF_Ln8` | Import locally via ES module (`loading="lazy"`, `decoding="async"`, `aspect-video`). Render inside `#F5EFE6` Warm Parchment Frame behind an accessible play button. Mount the `youtube-nocookie.com` `<iframe>` **only after intentional user interaction**. Provide a clean watch-URL fallback if embedding is blocked. |

### Third-Party Media & Privacy Rules

- **Zero Pre-Interaction YouTube Requests:** Use local WebP thumbnails and do not initialize YouTube iframes, external thumbnails, player scripts, preconnect, DNS-prefetch, preload, or prefetch directives for YouTube-related services before intentional user interaction. Verify zero pre-interaction YouTube-related network requests using browser developer tools during implementation testing.
- **No Claim of Zero Tracking Post-Playback:** Privacy-enhanced embeds (`youtube-nocookie.com`) reduce pre-playback and cookie tracking compared to standard embeds, but must not be represented as completely tracking-free once played (`DESIGN.md` §F.9).
- **Pending Permissions & Non-Endorsement:** Verify third-party publication logo usage permissions, YouTube thumbnail/artwork usage permissions, and iframe embeddability before public launch. Present press mentions and video features strictly as coverage—never imply endorsement by Eater, Hell Gate, CitiTourNY, Shiyu Savors, or The Ariel Helwani Show.

---

## I. Metadata Assets and Menu PDF

**Category Total:** 4 files — `27,143,478` bytes (~`25.89 MiB`)

| Filename | Project-Relative Path | Format | Verified Size | Verified Technical Specifications | Intended Placement / Usage | Implementation Instructions |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| `favicon.png` | `public/favicon.png` | PNG | 553,364 bytes | `1024 × 1024 px` *(owner-verified & header-verified)*, RGB PNG, embedded sRGB profile *(owner-provided)* | Browser tab icon (`index.html`) | Retain the approved high-resolution `1024 × 1024` favicon. Reference using a Vite/GitHub Pages base-path-compatible URL (e.g., `%BASE_URL%favicon.png` in `index.html`). Smaller external favicon compatibility candidates were **not** approved for production import; test real cross-browser icon rendering during implementation. |
| `apple-touch-icon.png` | `public/apple-touch-icon.png` | PNG | 553,364 bytes | `1024 × 1024 px` *(owner-verified & header-verified)*, RGB PNG, embedded sRGB profile *(owner-provided)* | iOS / Safari Home Screen icon (`index.html`) | Reference via `<link rel="apple-touch-icon" href="%BASE_URL%apple-touch-icon.png" />` (base-path-compatible). Test actual iOS/Safari Home Screen icon compatibility during implementation. |
| `og-image.jpg` | `public/og-image.jpg` | JPEG | 246,360 bytes | `1200 × 630 px` *(owner-verified & header-verified)*, JPEG | Open Graph (`og:image`) and Twitter Card (`twitter:image`) metadata | Wired via `site.config.js` and `vite.config.js` to `https://copaistudiomm-webdev.github.io/BurmeseHarpWeb/og-image.jpg` with `og:image:width="1200"`, `og:image:height="630"`, and `og:image:type="image/jpeg"`. **Owner-retained historical signage (Step 10.15A.5):** The photographed storefront awning displays legacy `"Burmese & Japanese Cuisine"` signage alongside promotional overlays. The project owner explicitly decided to retain `og-image.jpg` as-is (accepting the legacy signage as an acknowledged historical branding issue rather than an unresolved replacement requirement). The optional Restaurant JSON-LD `image` field remains omitted as an optional future improvement. |
| `menu.pdf` | `public/documents/menu.pdf` | PDF | 25,790,390 bytes | `14 pages`, web-optimized *(owner-provided)* | Menu CTA (`Menu` nav link / `View Menu` button) | Link using a base-path-compatible URL (`${import.meta.env.BASE_URL}documents/menu.pdf`). **Never preload, prefetch, or embed eagerly.** Fetch `menu.pdf` strictly when a visitor explicitly chooses to view or download the menu. Clearly indicate PDF format/size where helpful for mobile visitors. |

---

## J. Asset Loading and Performance Strategy

### 1. Critical Above-the-Fold Assets

- **Eager Loading:** Load `burmese-harp-logo.png` and `hero-background.webp` eagerly (`loading="eager"`).
- **Hero LCP Priority:** Apply `fetchPriority="high"` to `hero-background.webp` so the browser prioritizes the primary Hero Largest Contentful Paint image.
- **Selective Font Loading & Minimal Preloading:** Load only the 9 self-hosted WOFF2 faces declared via `@font-face` with `font-display: swap`. Avoid excessive `<link rel="preload">` directives; preload at most 1–2 genuinely critical above-the-fold font faces (e.g., `CormorantGaramond-Medium.woff2` and `Montserrat-Regular.woff2`) only if measured testing confirms faster text paint without competing with the Hero LCP image.

### 2. Responsive Decorative Assets (Preventing Wasted Mobile & Tablet Downloads)

- Display `about-ornament-left.webp` (`2,494,784` bytes, `1400 × 2800 px`) and `about-ornament-right.webp` (`1,799,194` bytes, `1400 × 2800 px`; combined ~`4.09 MiB`) **only** on desktop viewports (**`lg+` / `≥ 1024px`**), revised in Step 10.6.7.5 to supersede the earlier `1280px`-only visibility rule.
- **Responsive Display Dimensions vs. Source Artwork:** Render inside `w-32 h-64` (`128 × 256 CSS px`) at `1024px–1279px` and `xl:w-48 xl:h-80` (`192 × 320 CSS px`; contained `1:2` artwork ~`160 × 320 CSS px`) at `≥ 1280px` using `object-contain` (`object-left` / `object-right`), preserving original `1400 × 2800` source files unmodified with explicit `width="1400" height="2800"`, `loading="lazy"`, `decoding="async"`, `alt=""`, `aria-hidden="true"`, and zero preload/prefetch or high fetch priority.
- **Do Not Rely on CSS-Only Hiding:** Browsers often still download `<img src="...">` elements hidden with `display: none`. Conditionally mount both ornament `<img>` elements in React strictly when `useMediaQuery('(min-width: 1024px)')` matches so **fresh page loads below `1024px` incur zero ornament network requests**.
- **Runtime vs. Build & Caching Behavior:** Vite emits the imported ornament files into `dist/assets/` during builds, which is distinct from runtime browser network requests. On desktop (`≥ 1024px`), browsers may fetch lazy-loaded ornaments before they enter the visible viewport; when resizing back below `1024px`, both DOM elements unmount cleanly while previously cached resources do not need to be evicted from browser memory or cache.

### 3. Below-the-Fold Photographs & Promotional Graphics

- Apply `loading="lazy"` and `decoding="async"` to `menu-feature.webp`, `order-online-feature.webp`, all four `specials/*.webp` cards, `youtube-feature-01.webp`, `youtube-feature-02.webp`, `bottom-banner.webp`, and below-the-fold SVG graphics where appropriate.
- Always declare explicit `width` and `height` HTML attributes and/or CSS aspect-ratio containers (`aspect-[3/2]`, `aspect-[4/5]`, `aspect-video`) to prevent Cumulative Layout Shift (CLS).
- Preserve original proportions (`object-cover` or `object-contain`) and approved crop framing—never stretch or distort artwork (`AGENTS.md` §5).

### 4. On-Demand Media and Documents

- Render local press SVGs (`src/assets/logos/press/`) and local YouTube thumbnails (`src/assets/images/media/`) directly from the project bundle.
- Instantiate YouTube `<iframe>` players (`youtube-nocookie.com`) **only** after a visitor clicks or keyboard-activates a video facade.
- Request `public/documents/menu.pdf` **only** when a visitor explicitly activates a View Menu / Download Menu link. Never add `<link rel="preload">` or `<link rel="prefetch">` for `menu.pdf`.

### 5. Vite & GitHub Pages Asset Path Handling

- **Component Assets (`src/assets/`):** Import via static ES imports (`import heroBg from '../assets/images/hero-background.webp'`) or CSS `url(...)` rules in `src/index.css` so Vite emits content-hashed production filenames and automatically prepends Vite's configured `base` path.
- **Public Metadata & Documents (`public/`):** Reference via `%BASE_URL%` in `index.html` and `${import.meta.env.BASE_URL}` in JSX so every static URL resolves cleanly on both root domains and GitHub Pages repository subpaths (e.g., `/BurmeseHarpWeb/`). Never hardcode leading-slash `/documents/...` paths that break under a subpath `base`.

### 6. Future Performance & Implementation Validation Targets

> **Important:** The metrics below are **future implementation targets**, not achieved results. Actual website performance has **not yet been tested**.

| Metric / Check | Target | Measurement Context |
| :--- | :--- | :--- |
| **Largest Contentful Paint (LCP)** | `≤ 2.5 s` | Evaluated separately in **laboratory testing** (e.g., Lighthouse / Chrome DevTools throttling) and **real-user field data** (CrUX / RUM, once live traffic exists). |
| **Interaction to Next Paint (INP)** | `≤ 200 ms` | Measured in lab interaction traces and real-user field telemetry. |
| **Cumulative Layout Shift (CLS)** | `≤ 0.1` | Measured across mobile (`320px`, `390px`), tablet (`768px`), and desktop (`1280px+`) in lab and field. |
| **Unnecessary mobile/tablet ornament requests** | `0` | Verified via Chrome DevTools Network panel on fresh loads at mobile/tablet widths (`< 1024px`). |
| **YouTube requests before user interaction** | `0` | Verified via Network panel on initial page load and scroll before clicking Play. |
| **Menu PDF requests before user interaction** | `0` | Verified via Network panel on initial page load and scroll before clicking View Menu. |
| **Broken asset URLs (404 / failed loads)** | `0` | Verified locally (`vite preview`) and on the deployed GitHub Pages URL (including subpath `base`). |

*Note on Lab vs. Field Testing:* Synthetic laboratory audits (Lighthouse, DevTools network/CPU throttling) are reproducible diagnostics used before launch, whereas real-user field measurements reflect actual visitor devices, cellular connections, and caching conditions after deployment. Both must be kept distinct in testing reports.
*Core Web Vitals Assessment:* Field performance targets should be evaluated at the 75th percentile of real-user page visits when sufficient data becomes available, separately for mobile and desktop where applicable. Laboratory testing is diagnostic only. Lighthouse Total Blocking Time (TBT) and DevTools interaction traces can help identify responsiveness problems, but they do not independently establish real-user INP compliance.

---

## K. Asset Preservation and Replacement Rules

### Approved Quality-First Optimization Policy

The project owner has approved the following **seven standing decisions**:

1. **Retain all 36 imported production assets.**
2. **Preserve the existing asset directory structure** (`src/assets/` and `public/`).
3. **Keep the approved high-resolution and lossless artwork** without preemptive downscaling or quality loss.
4. **Use appropriate eager, lazy, and conditional asset loading** (Section J).
5. **Load `menu.pdf` and YouTube players strictly on user interaction.**
6. **Defer any additional image optimization until actual implementation performance testing.**
7. **Preserve all original external master files** untouched outside this repository.

### Modification & Replacement Rules

- **No Automatic Recompression:** Do **not** silently recompress, resize, convert, strip color profiles from, rename, move, or delete any of the 36 approved files—including larger lossless graphics (`specials/*.webp`, `about-ornament-*.webp`, `burmese-harp-logo.png`, `favicon.png`) or `menu.pdf`.
- **Evidence-Based Optimization Process:** If actual browser/network testing during implementation identifies a concrete performance bottleneck (for example, mobile transfer weight for the four `4:5` `specials/*.webp` cards or desktop logo decode cost), document the measured impact and propose targeted responsive variants (such as `<picture>` / `srcset` derivatives) or compression options for **explicit owner approval** before changing or adding any asset files.
- **No Fabricated Substitutes:** Never replace owner-supplied photography, brand marks, ornaments, or typography artworks with AI-generated substitutes (`AGENTS.md` §5, `DESIGN.md` §J.4).

---

## L. Verification Status and Pending Implementation Checks

### 1. Completed Verifications

- [x] **Asset Preparation:** All 36 production files organized into `src/assets/` and `public/`.
- [x] **Prior SHA-256 Import Verification:** Completed prior to this step against external master files.
- [x] **Owner Visual Quality & Policy Approval:** All 7 Quality-First Optimization Policy decisions approved.
- [x] **Filesystem & Cleanup Verification:** Confirmed all 36 approved production files exist unmodified with exact category totals and overall total (`54,551,938` bytes / ~`52.02 MiB`), `0` files exceed `100 MiB`, raster pixel dimensions and SVG `viewBox` attributes verified read-only, SIL OFL 1.1 headers verified in both `OFL.txt` files, and the 5 obsolete Vite starter files were removed in Step 10.2.
- [x] **Local Integration & Browser Verification (Steps 10.2–10.14B):** All 36 approved assets are integrated across the unified production homepage (`src/App.jsx`) and standalone static Privacy Policy (`privacy/index.html`) under Vite `base: '/BurmeseHarpWeb/'`, preserving self-hosted WOFF2 fonts, eager high-priority Hero loading, conditional About ornament mounting at `≥ 1024px`, below-the-fold lazy loading, user-initiated `menu.pdf` access (never preloaded), click-to-load `youtube-nocookie.com` facades, and lossless promotional artwork untouched. Consolidated local dev and production preview checks passed through Step 10.14B. *(Local integration verification only; the website is not yet deployed or certified for public launch.)*

- [x] **Owner Content & Asset Retention Confirmations (Step 10.15A.5):** Owner confirmed `$11.99` noodle prices, `$4` Burmese Tea, Burmese Brunch wording, retention of all four `specials/*.webp` cards (with updated accessible `alt` text in `src/data/houseSpecials.js`), `menu-feature.webp`, `hero-background.webp`, `public/og-image.jpg` (accepting legacy storefront signage), `public/documents/menu.pdf` accuracy (independent automated PDF inspection was unavailable), Privacy Policy wording, and required third-party content permissions (recorded as owner confirmation, not independent verification).

- [x] **Step 10.15 Final Implementation Acceptance (Version 1.0 Accepted with Known Limitations):** Officially accepted by the project owner with all 36 original assets and approved functionality preserved untouched (public deployment pending).
  - **Lighthouse Baseline (Mobile / Desktop):** Performance `74 / 76`, Accessibility `100 / 100`, Best Practices `100 / 100`, SEO `100 / 100`.
  - **Simulated LCP Limitations:** `38.26s` (Mobile) and `6.24s` (Desktop).
  - **Known Accessibility Scope:** Automated Lighthouse Accessibility `100 / 100` does not establish full manual WCAG 2.2 AA compliance or Menu PDF accessibility.

- [x] **Step 11 Deployment Preparation:** Added Privacy Policy effective date (`December 17, 2026`) to `privacy/index.html` and created `.github/workflows/deploy.yml` (Node.js `26.13.0`) for GitHub Pages deployment; the project owner authorized proceeding directly while commercial hosting eligibility remains unconfirmed. *(Not yet deployed.)*

### 2. Outstanding Deployment Verification

- [ ] **Live Deployment Verification:** After pushing and deploying to GitHub Pages (`https://copaistudiomm-webdev.github.io/BurmeseHarpWeb/`), verify all bundled `src/assets/` URLs, `public/documents/menu.pdf`, `public/licenses/...`, `public/favicon.png`, `public/apple-touch-icon.png`, and `public/og-image.jpg` resolve with `0` broken requests on the live public URL. *(GitHub Pages commercial hosting eligibility remains unconfirmed by owner decision; `robots.txt` remains deferred until host-root control exists.)*

### 3. Post-Launch Deferred Optimizations & Refinements (Owner Decision)

- [ ] **Deferred Asset & Performance Optimizations:** Hero preloading, `burmese-harp-logo.png` optimization, responsive image derivatives, and lossless artwork compression (`specials/*.webp`, `about-ornament-*.webp`) are deferred until after launch.
- [ ] **Deferred Minor Refinements & Future Improvements:** Minor contrast refinements (`Order Now` focus outline and `BottomBrandBanner`), optional `Restaurant` JSON-LD `image` selection, and any future manual accessibility / Menu PDF accessibility work remain deferred post-launch.
