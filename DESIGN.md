# Design System: Burmese Harp Website

**Project:** Burmese Harp Website (`BurmeseHarpWeb`)  
**Stitch Project ID:** `6588116518501176849`  
**Approved Desktop Reference:** `Burmese Harp — Desktop` (Screen ID: `1492181418746080884`, Reference Viewport: `1280px`)  
**Approved Mobile Reference:** `Burmese Harp — Mobile` (Screen ID: `db7b0d06a5f94efeb1cdfb32bceb1782`, Reference Viewport: `390px`)  
**Target Implementation Stack:** React (plain JavaScript and JSX), Vite, Tailwind CSS v4 (CSS-first `@theme`), GitHub Pages-compatible static website architecture  
**Document Status:** **Owner-Approved Visual Design System — Asset Preparation and Business Content Verification Pending**

---

## Design Authority, Reference Hierarchy & Evidence Conventions

### 1. Design Authority and Reference Hierarchy

When making visual, layout, or implementation decisions for `BurmeseHarpWeb`, follow this strict order of precedence:

1. **Owner-approved final design decisions** (consolidated as the normative production requirements throughout this document).
2. **`AGENTS.md`** for project-wide technical, business, factual-accuracy, privacy, security, and development governance.
3. **This revised `DESIGN.md`** for approved visual design tokens, typography, component specifications, accessibility guidelines, and responsive behavior.
4. **Approved Desktop Stitch reference** (`Desktop/code.html`, `Desktop/screen.png`) for primary visual identity, color system, editorial polish, and wide-screen composition.
5. **Approved Mobile Stitch reference** (`Mobile/code.html`, `Mobile/screen.png`) for small-screen layout, stacking order, sticky mobile navigation, and compact information hierarchy.
6. **Secondary Stitch-generated design notes** (`Mobile/DESIGN.md`) for supplementary background reference only.

> **Precedence Rule:** Whenever an exported Stitch HTML file, screenshot, or secondary design note conflicts with an owner-approved decision in this document or with `AGENTS.md`, the **owner-approved decision takes precedence**. Historical extracted values are retained in comparison tables solely for traceability and must **never** be treated as alternative production choices.

### 2. Authorized Local Design References

This specification is grounded in the owner-authorized local Stitch exports located at `D:\Burmese Harp Inc\Website Design References`:

- `Desktop/code.html` — Primary source for desktop technical values (colors, typography, spacing, transitions, DOM structure).
- `Desktop/screen.png` — Primary source for desktop visual composition and section rhythm (`1280px`).
- `Mobile/code.html` — Primary source for mobile technical values and small-screen layout (`390px`).
- `Mobile/screen.png` — Primary source for mobile visual composition (`390px`).
- `Mobile/DESIGN.md` — Secondary Stitch-generated design-system notes (cross-checked against actual HTML/CSS; superseded tokens are explicitly flagged).

Use these local exports as the authorized visual and technical reference source. Future implementation does **not** require a live Stitch MCP file download when these local references are sufficient.

**Design Reference Portability:** The absolute Windows path documented above refers to the owner's current development environment. The original Stitch design exports are maintained separately from the Git repository. When developing on another computer or in a different workspace, locate or restore the same approved reference files and update the local reference path as necessary. Preserve the approved project and screen identifiers. Do not regenerate or substitute the approved designs solely because the original local path is unavailable.

> **Important Note on Exported Screenshots:** In both `Desktop/screen.png` and `Mobile/screen.png`, externally hosted Stitch image URLs (`lh3.googleusercontent.com/aida-public/...`) rendered as gray placeholder boxes labeled `img`, and desktop YouTube `<iframe>` elements rendered as diagonal hatched boxes. Layout proportions, background colors, and typography direction are visually confirmed, while **exact photographic crops, ornament silhouettes, final font rendering metrics, and photo-to-text contrast have not yet been verified** and must be validated once local original assets are supplied.

> **Important Note on Leftover Reference-Template Artifacts:** The desktop export contains leftover artifacts from unrelated earlier templates (`ART SPACE TRIDEVYATOE` and `The Local House`), including `<title>ART SPACE TRIDEVYATOE</title>`, unrelated `alt` text (`Meat Up Platter`, `Sunday Roast`, `Kids Eat Free`, `Happy Hour`, `Kokorev Compound`, `Tea ceremony and performance`, `Film screening at the art space`, `Gallery exhibition detail`, `Local House Specials`, etc.), a Russian phone link (`tel:+74951234567`), placeholder YouTube URLs, a cool slate-blue `#A6BCD9` footer sub-label color, malformed HTML (`<table>` inside `<h2>`, prematurely closed `<p>` tags), dead `href="#"` links, and unconfirmed promotional wording (such as *"Burmese Brunch"* in mobile `alt` text). **Every leftover template artifact must be completely stripped before implementation.**

### 3. Provenance Labels

- **[Owner-Approved — Production]**: Finalized, binding design requirement approved by the project owner.
- **[Extracted — Desktop HTML]** / **[Extracted — Mobile HTML]**: Historical value extracted directly from the exported Stitch code (preserved for reference; overridden wherever an owner-approved decision supersedes it).
- **[Visual Estimate]**: Inferred from screenshot composition where source code does not declare a fixed numeric value.
- **[Implementation Guidance]**: Engineering, responsive, or accessibility guideline supporting the approved design and `AGENTS.md`.

---

## A. Brand Identity and Visual Atmosphere

Burmese Harp is a small, family-owned Burmese restaurant in Bay Ridge, Brooklyn, New York. Its website embodies **Warm Heritage Editorial** design—combining the poise of a refined print culinary journal with the genuine warmth, cultural pride, and approachability of a neighborhood family kitchen.

### Overall Atmosphere & Aesthetic Philosophy

- **Warm, Tactile, Never Sterile:** The visual canvas avoids stark pure white and harsh jet black. Instead, it unfolds through layered, organic surfaces—Warm Parchment (`#FAF6F0`), Soft Sand (`#ECE3D2`), Muted Rose Terracotta (`#ECDBD2`), Lacquer Burgundy (`#6E201E`), Deep Wine Burgundy (`#4A0A0D`), Burnished Ochre Gold (`#9B7243`), and Dark Espresso (`#2B110E`).
- **Heritage Meets Modern Hospitality:** Classical, high-contrast serif typography (`Cormorant Garamond`) with generous letter-spacing conveys cultural heritage and craft, while crisp geometric sans-serif body and UI copy (`Montserrat`) keeps descriptions, navigation, opening hours, and contact details welcoming for both newcomers discovering Burmese cuisine and Burmese-American guests seeking familiar flavors.
- **Photography- and Ornament-Led Pacing:** Broad alternating color bands establish a calm, deliberate reading rhythm—opening with a moody full-bleed hero anchored by a static overlapping ornate Burmese emblem, flowing into a bright editorial introduction, rich dual action cards (*Our Menu* and *Order Online*), custom decorative typography, a four-card culinary showcase (*House Specials & Favorites*), soft rose-tinted press and click-to-load video framing, a dramatic deep-mahogany testimonial showcase crowned by a custom Burmese cultural medallion, and a grounded espresso footer capped by a full-bleed Bay Ridge banner.
- **Intentional Light-and-Dark Editorial Rhythm (No Dark Mode Toggle):** The deep burgundy, mahogany, and espresso sections are permanent, intentional elements of the editorial identity. The website does **not** include a separate user-togglable dark mode.
- **Quiet Confidence & Authenticity:** Every visual element should feel handcrafted, culturally respectful, and food-focused—never loud, gimmicky, or generic.

---

## B. Color System

**[Owner-Approved — Production]:** The **Desktop Stitch palette** is the unified production color system across desktop, tablet, and mobile. Mobile's Deep Wine Burgundy (`#4A0A0D`) is explicitly retained for the sticky mobile navbar and related mobile navigation surfaces. Redundant near-duplicate hex variants from the mobile export are consolidated out of production tokens while preserved below for historical reference.

### 1. Approved Production Core Palette

| Semantic Role | Approved Hex / Value | Status | Functional Role |
| :--- | :--- | :--- | :--- |
| **Warm Parchment** | `#FAF6F0` | [Owner-Approved — Production] | Primary light page canvas (About / Intro, Decorative Typography strip, *House Specials & Favorites*). |
| **Soft Sand** | `#ECE3D2` | [Owner-Approved — Production] | Alternate warm neutral section band (*Savor the Tradition*). |
| **Muted Rose Terracotta** | `#ECDBD2` | [Owner-Approved — Production] | Editorial rose-tint band (*As Seen In* publication logos and YouTube video showcase). |
| **Warm Parchment Frame** | `#F5EFE6` | [Owner-Approved — Production] | Elevated neutral frame enclosing YouTube video embeds across desktop, tablet, and mobile. |
| **Cream Pill** | `#E7DEC9` | [Owner-Approved — Production] | Primary light pill CTA fill (*Order Online* in desktop navbar and mobile/tablet hero). |
| **Cream Pill Hover** | `#DED1B5` | [Owner-Approved — Production] | Hover fill for the *Order Online* light pill CTA. |
| **Lacquer Burgundy** | `#6E201E` | [Owner-Approved — Production] | Signature Burmese lacquer red-burgundy for the *Our Menu* feature card and its photo gradient-fade. |
| **Deep Wine Burgundy** | `#4A0A0D` | [Owner-Approved — Production] | Sticky mobile/tablet navbar surface (`#4A0A0D` at ~95% opacity with backdrop blur) and related mobile navigation surfaces. |
| **Burnished Ochre Gold** | `#9B7243` | [Owner-Approved — Production] | Baseline warm spice/ochre surface for the *Order Online* feature card and its photo gradient-fade *(subject to contrast adjustment guidance below)*. |
| **Spiced Terracotta** | `#A2482E` | [Owner-Approved — Production] | Eyebrow accent on light Warm Parchment surfaces (*THE BURMESE HARP EXPERIENCE*). |
| **Warm Candlelight Gold** | `#E8C48E` | [Owner-Approved — Production] | Primary gold accent on dark burgundy/espresso surfaces: eyebrows, star ratings, footer column headings, footer *Address* / *Phone* sub-labels *(replacing `#A6BCD9`)*, medallion inner accents, and focus outlines on dark surfaces. |
| **Soft Champagne** | `#F9E2C0` | [Owner-Approved — Production] | Warm cream-gold display headings (*Loved by Our Community*, footer brand title) and featured opening hours on dark surfaces. |
| **Dark Espresso** | `#2B110E` | [Owner-Approved — Production] | Primary dark footer surface, collapsible mobile drawer dark surface (or `#351411` paired with `#4A0A0D` bar), and dark fallback background behind Hero and Bottom Brand Banner photographs. |
| **Primary Ink** | `#2C2421` | [Owner-Approved — Production] | Primary dark charcoal-espresso ink for headings and body text on Warm Parchment, Soft Sand, and light surfaces. |

### 2. Approved Supporting Colors, Ink Hierarchy, Borders & Gradients

Supporting tokens are retained strictly where they serve a clear functional, structural, or interactive-state purpose, without introducing unnecessary extra brand colors.

#### Ink & Text Tokens

| Semantic Role | Approved Production Value | Provenance | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Ink (Light Surfaces)** | `#2C2421` | [Owner-Approved — Production] | Section headings and primary text on `#FAF6F0` and `#ECE3D2` *(consolidates desktop `#2C2421`, `#2C211D`, `#231A18`)*. |
| **Secondary Body Ink (Light Surfaces)** | `#44403C` | [Extracted — Desktop HTML] | Body paragraphs and italic subtitles on Warm Parchment and Soft Sand. |
| **Editorial Ink (Rose Band)** | `#5A3F33` | [Extracted — Desktop HTML] | *AS SEEN IN* eyebrow label on `#ECDBD2` Muted Rose Terracotta. |
| **Dark CTA Ink (on Cream Pill)** | `#4A1E1A` | [Extracted — Desktop HTML] | *ORDER ONLINE* text label on `#E7DEC9` Cream Pill. |
| **Primary Light Ink (Dark Surfaces)** | `#FDF9F2` | [Extracted — Desktop HTML] | Hero H1, feature card H3 titles, reviewer names, phone number, and primary light labels *(consolidates `#FDF9F2` and `#FAF5EB`)*. |
| **Pure White (Photo Overlays)** | `#FFFFFF` | [Extracted — Both] | Bottom Brand Banner lockup and high-contrast icon hover states over dark photography. |
| **Secondary Light Ink (Dark Surfaces)** | `#E0CEBC` | [Extracted — Both] | Testimonial quotes, footer navigation links, and address copy on dark burgundy/espresso surfaces. |
| **Navbar Overlay Ink** | `#E7E5E4` | [Extracted — Desktop HTML] | Desktop overlay navigation links, social icons, and hero tagline over darkened hero photo. |
| **Muted Light Ink (Footer Notes)** | `#C8B29E` | [Extracted — Desktop HTML] | Italic footer tagline, kitchen-closing note, and copyright text *(verify ≥ 4.5:1 contrast on `#2B110E`; lighten toward `#D8C6B4` if needed during testing)*. |
| **Hero Eyebrow & Card CTA Ink** | `#FEF3C7` | [Extracted — Desktop HTML] | Warm pale-gold eyebrow over Hero photo and default text on *View Menu* / *Order Now* outline pills. |
| **Footer *Address* / *Phone* Sub-Label Ink** | `#E8C48E` | [Owner-Approved — Production] | Warm Candlelight Gold — **replaces desktop export's leftover cool blue `#A6BCD9`**. |

#### Approved Gradients, Borders, Dividers & Interactive States

| Element | Approved Production Value | Status |
| :--- | :--- | :--- |
| **Testimonials Radial Background** | `radial-gradient(circle at 50% 30%, #54221D 0%, #351411 100%)` | [Owner-Approved — Production] |
| ***Our Menu* Card Photo Gradient-Fade** | `linear-gradient(to top, #6E201E 0%, transparent 55%, rgba(0, 0, 0, 0.30) 100%)` *(applied across desktop, tablet, and mobile)* | [Owner-Approved — Production] |
| ***Order Online* Card Photo Gradient-Fade** | `linear-gradient(to top, #9B7243 0%, transparent 55%, rgba(0, 0, 0, 0.30) 100%)` *(applied across desktop, tablet, and mobile; updates if functional ochre tone is darkened for contrast)* | [Owner-Approved — Production] |
| **Feature Card Borders** | Menu card: `#581715` (`1px`); Order card: `#835F35` (`1px`) | [Extracted — Desktop HTML] |
| **Testimonials Medallion Surface & Rings** | Fill: `#421614`; Outer ring: `#C89B66`; Inner ring & motif: `#E8C48E` | [Extracted — Desktop HTML] |
| **Parchment Hairlines** | `#ECE2D0` (`1px`) | [Extracted — Desktop HTML] |
| **Soft Sand Top Border** | `#DFD3BE` (`1px`) | [Extracted — Desktop HTML] |
| **Rose Band Top Border & Hairlines** | Top border: `#DFCDC4`; *As Seen In* flanking rules: `#C5B0A4` | [Extracted — Desktop HTML] |
| **Video Frame Border** | `#D5C2AA` (`1px`) | [Extracted — Desktop HTML] |
| **Footer Top Border & Internal Dividers** | Top border: `#54221D`; Internal divider: `#401915` | [Extracted — Desktop HTML] |
| **Mobile Sticky Bar & Drawer Border** | `rgba(255, 255, 255, 0.10)` (`border-white/10`) | [Extracted — Mobile HTML] |
| **Hero & Bottom Banner Protective Scrims** | Dark fallback `#2B110E` + protective dark scrim: Hero `--gradient-hero-scrim: linear-gradient(180deg, rgba(43, 17, 14, 0.62) 0%, rgba(43, 17, 14, 0.58) 48%, rgba(43, 17, 14, 0.76) 100%)` *(approved after Step 10.5 visual and contrast verification against `hero-background.webp`)*; Bottom Banner `rgba(43, 17, 14, 0.50)` baseline *(pending tuning against `bottom-banner.webp` in Step 10.12)* | [Owner-Approved — Production] |
| **Nav & Footer Hover Highlights** | Desktop nav hover: `#FDE68A`; Mobile drawer hover: `#E8C48E`; Footer links hover: `#F9E2C0`; Footer phone hover: `#E8C48E` | [Owner-Approved — Production] |
| **Card Outline Pill States** | Default: transparent fill, `1px` `#FDE68A`/60 border, `#FEF3C7` text; Hover: `#FAF6F0` fill with `#6E201E` (Menu) or `#6B4C26`/`#9B7243` (Order) text *(verify contrast)* | [Owner-Approved — Production] |
| **Text Selection Highlight** | Background `#732521` with `#FFFFFF` text | [Extracted — Desktop HTML] |

### 3. Accessibility-Approved Contrast Adjustment Policy

- **[Owner-Approved — Production]:** Preserve Burnished Ochre Gold (`#9B7243`) as the approved baseline brand color. However, both white (`#FFFFFF`) and pale cream (`#FEF3C7`) text on this ochre background fall below the `4.5:1` WCAG 2.2 AA contrast threshold for normal-sized text, while exceeding the `3:1` threshold for qualifying large text. The owner has approved using a **darker functional ochre surface** (for example, deepening the card body/fade slightly), a **subtle dark button backdrop** behind the `ORDER NOW` pill, or an **accessible dark-on-light/inverted text treatment** wherever required to meet contrast thresholds.
- **No Premature Compliance Claim:** Contrast compliance has **not** yet been verified against the final photography, final font rendering, or interactive states. Every foreground/background pair—including muted footer captions, ochre card buttons, Hero text, and Bottom Brand Banner typography—must be contrast-tested during implementation once final assets are supplied.

### 4. Historical Color Reference Comparison (Superseded Mobile & Secondary Variants)

The following extracted mobile and secondary values are preserved **solely for historical provenance** and must **not** be used as alternative production colors:

| Role | Approved Production Token | Superseded Mobile HTML Value | Superseded `Mobile/DESIGN.md` Note |
| :--- | :--- | :--- | :--- |
| Light Canvas | `#FAF6F0` | `#FDF9F3` | `#F2EAE1` / M3 tokens |
| Sand Band | `#ECE3D2` | `#ECE4D6` | — |
| Video Frame | `#F5EFE6` | `#DFDCD7` (placeholder box) | — |
| Cream Pill / Hover | `#E7DEC9` / `#DED1B5` | `#FDF9F3` / `#E8DFD1` | — |
| Menu Card | `#6E201E` + photo fade | `#54221D` → `#3D120F` (no photo fade) | `#390d0a` |
| Order Card | `#9B7243` + photo fade | `#9B7645` → `#846032` (no photo fade) | `#7c5722`, `#B4884E` |
| Spiced Terracotta | `#A2482E` | `#8C4A3E` | — |
| Warm Gold Accents | `#E8C48E` | `#D9B382`, `#E2BE86`, `#C8A26A`, `#D4B475`, `#E6CE9A`, `#D4AF37` | `#ffcb8b` |
| Champagne Headings | `#F9E2C0` | `#E8C99B`, `#F3E7D7` | — |
| Reviews Backdrop | `radial-gradient(circle at 50% 30%, #54221D 0%, #351411 100%)` | `#3B1713` (flat) | — |
| Footer Surface | `#2B110E` | `#200C0A` | — |
| Footer Sub-Labels | `#E8C48E` | `#D4AF37` *(Desktop had leftover `#A6BCD9`)* | — |
| Primary Light-Surface Ink | `#2C2421` | `#4A0A0D`, `#2C1810`, `#231311` | — |

---

## C. Typography System

### 1. Approved Production Font Pairing

**[Owner-Approved — Production]:** Use one consistent, heritage-editorial typography pairing across **desktop, tablet, and mobile**:

- **Display & Serif Typography:** **`Cormorant Garamond`**
  - Approved fallback stack: `"Cormorant Garamond", Georgia, "Times New Roman", serif`
- **Body, Navigation, Labels, Buttons & UI Typography:** **`Montserrat`**
  - Approved fallback stack: `"Montserrat", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

> **Unapproved Fonts:** `Playfair Display`, `Inter`, and `Plus Jakarta Sans` are **not** approved production fonts and must not be loaded or treated as implementation alternatives.

#### Historical Font Reference Comparison (Provenance Only)

| Source | Serif / Display Font | Body / UI Sans Font | Status |
| :--- | :--- | :--- | :--- |
| **Approved Production System** | **`Cormorant Garamond`** | **`Montserrat`** | **[Owner-Approved — Production]** |
| `Desktop/code.html` | `Cormorant Garamond` | `Montserrat` | [Extracted — Desktop HTML] *(matches approved pairing)* |
| `Mobile/code.html` | `Playfair Display` | `Inter` | [Extracted — Mobile HTML] *(superseded — historical reference only)* |
| `Mobile/DESIGN.md` | `Playfair Display` | `Plus Jakarta Sans` | [Secondary Notes] *(superseded — historical reference only)* |

### 2. Metric Adaptation & Weight Discipline Rules

- **Do Not Mechanically Transfer `Playfair Display` Measurements to `Cormorant Garamond`:** Compared to `Playfair Display`, `Cormorant Garamond` has a noticeably smaller x-height, finer hairline strokes, and narrower letterforms. On smaller viewports (`320px–639px`), headings set in `Cormorant Garamond` must be tuned intentionally—typically slightly larger in pixel size (e.g., `26px–32px` instead of `20px–24px`), weighted at **Medium (`500`)** rather than thin `300` or light `400` where hairlines would break down on lower-DPI screens, and paired with calibrated letter-spacing and line-height so copy stays crisp and dignified.
- **No Unsupported Weights or Faux Synthesis:** Load and invoke **only** real font weights/styles included in the self-hosted WOFF2 inventory.
  - Specifically, cap the Bottom Brand Banner `BURMESE HARP` display title at **`700` (Bold)** instead of the desktop export's `font-extrabold` (`800`), which `Cormorant Garamond` does not provide.
  - Apply italic styling (`font-style: italic`) only on weights that ship a true italic WOFF2 face (e.g., `Cormorant Garamond 400 Italic`; avoid `300 Italic` unless that exact italic file is intentionally bundled, and confirm whether `Montserrat 400 Italic` is bundled for footer notes or if italic notes should use `Cormorant Garamond 400 Italic`).

### 3. Self-Hosted WOFF2 Font Hosting Strategy

**[Owner-Approved — Production]:** Production must serve **self-hosted WOFF2 font files** rather than relying on Google Fonts CDN requests.

- **Zero Google Fonts CDN Dependency:** Do not include `<link href="https://fonts.googleapis.com/...">` or `fonts.gstatic.com` preconnect tags in production HTML.
- **License Verification & Retention:** Verify the SIL Open Font License (OFL 1.1) terms for both `Cormorant Garamond` and `Montserrat` before bundling and commit the applicable `OFL.txt` / license files alongside the font documentation or font directory.
- **Minimal Weight Inventory:** Bundle **only** the weights and styles genuinely required by the approved design to avoid unnecessary downloads. Proposed candidate inventory to finalize during asset preparation:
  - `Cormorant Garamond`: Regular (`400`), Regular Italic (`400i`), Medium (`500`), SemiBold (`600`), Bold (`700`) *(evaluate whether `600` can be consolidated into `500`/`700` to save bytes)*.
  - `Montserrat`: Regular (`400`), Medium (`500`), SemiBold (`600`), Bold (`700`), plus `400 Italic` only if sans-serif italics are retained in footer notes *(evaluate replacing desktop nav `300` Light with `400` Regular for crisper readability over photography and one fewer font file)*.
- **Loading Strategy:** Declare `font-display: swap;` in `@font-face` rules so text remains immediately readable using fallback fonts without invisible text flashes (FOIT).
- **Selective Preloading:** Preload **only** genuinely critical above-the-fold font resources when appropriate (for example, `Cormorant Garamond 500` for the Hero H1 and `Montserrat 400` or `500` for navigation/eyebrow copy)—never preload every weight.
- **Proposed Asset Organization & GitHub Pages Compatibility:**
  - Store verified WOFF2 files in `src/assets/fonts/cormorant-garamond/` and `src/assets/fonts/montserrat/` (with license files in `src/assets/fonts/licenses/`), imported via relative paths inside CSS `@font-face` declarations.
  - Because Vite processes CSS `url(...)` imports from `src/assets/`, Vite automatically hashes filenames and prefixes them with the configured `base` path—ensuring zero broken font URLs under GitHub Pages repository subpaths (e.g., `/<repo-name>/`).
  - *(Alternative: `public/fonts/` may only be used if URLs are carefully resolved relative to Vite's `base` path; `src/assets/fonts/` is preferred for automatic Vite path rewriting.)*
- **Phase Boundary:** Do **not** download, install, or create font files during this documentation phase. Actual WOFF2 files, exact filenames, and the final pruned weight inventory will be prepared during the dedicated asset preparation phase.

### 4. Unified Responsive Typography Scale (Production Specification)

The table below reconciles the Desktop reference (`Desktop/code.html`) with mobile readability guidelines (`12px` minimum project floor for micro-labels/CTAs; `14px–16px` for body text) and `Cormorant Garamond` + `Montserrat` font metrics:

| Element | Approved Family | Mobile (`320px–639px`) [Owner-Approved — Production] | Desktop (`1024px+`) [Extracted Desktop / Approved] | Weight | Line Height | Letter Spacing | Case / Style |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop Header Nav Links** | `Montserrat` | *(in drawer)* | `13px`–`14px` | `400` *(preferred over `300` over photo)* | `1.5` | `0.1em` | Title Case |
| **Mobile Drawer Nav Links** | `Montserrat` | `15px`–`16px` | *(desktop bar)* | `500` | `1.5` | `0.04em` | Title Case |
| **Order Online CTA Pill** | `Montserrat` | `12px` *(raised from mobile `10px`)* | `12px` *(raised from desktop `11px`)* | `600` (mobile) / `500`–`600` (desktop) | `1.2` | `0.14em`–`0.16em` | Uppercase |
| **Hero Eyebrow** | `Montserrat` | `12px` *(raised from `11px`)* | `13px` | `500` | `1.4` | `0.2em` | Uppercase |
| **Hero H1 (`BURMESE HARP`)** | `Cormorant Garamond` | `clamp(2.5rem, 11vw, 3.25rem)` (`40px`–`52px`) | `clamp(3.25rem, 7vw, 6.5rem)` (`52px`–`104px`) | `500` | `0.98`–`1.05` | `0.12em` | Uppercase |
| **Hero Tagline** | `Cormorant Garamond` | `16px`–`18px` | `18px`–`20px` | `400` Italic | `1.6` | `0.025em` | Sentence case, Italic |
| **About Section H2** | `Cormorant Garamond` | `28px`–`30px` | `36px`–`42px` (`2.6rem`) | `500` | `1.22` | `0.08em` | Uppercase |
| **About Body Copy** | `Montserrat` | `14px`–`15px` | `14.5px`–`15px` | `400` | `1.8`–`1.85` | `0.02em` | Sentence case |
| **Savor the Tradition H2** | `Cormorant Garamond` | `28px`–`32px` | `38px`–`46px` (`2.85rem`) | `500` | `1.2` | `0.12em`–`0.14em` | Uppercase |
| **Savor Subtitle** | `Cormorant Garamond` | `16px`–`17px` | `18px` | `400` Italic | `1.5` | `0.025em` | Sentence case, Italic |
| **Feature Card H3 (`OUR MENU` / `ORDER ONLINE`)** | `Cormorant Garamond` | `26px`–`28px` | `32px`–`36px` | `500` | `1.2` | `0.14em`–`0.16em` | Uppercase |
| **Feature Card CTA Pill** | `Montserrat` | `12px` *(raised from `10px`)* | `12px` | `500`–`600` | `1.2` | `0.18em`–`0.2em` | Uppercase |
| **House Specials Eyebrow** | `Montserrat` | `12px` *(raised from `10px`)* | `12px` | `500` | `1.4` | `0.18em`–`0.2em` | Uppercase |
| **House Specials H2 (`HOUSE SPECIALS & FAVORITES`)** | `Cormorant Garamond` | `28px`–`32px` | `40px`–`48px` | `500` | `1.2` | `0.08em` | Uppercase |
| **House Specials Intro Copy** | `Montserrat` | `14px` *(raised from `12px`)* | `14px`–`15px` | `400` | `1.65` | `0.02em` | Sentence case |
| **As Seen In Label** | `Cormorant Garamond` | `12px`–`13px` *(raised from `11px`)* | `13px`–`14px` | `600` | `1.3` | `0.22em`–`0.25em` | Uppercase |
| **Testimonials Eyebrow** | `Montserrat` | `12px` *(raised from `10px`)* | `12px`–`13px` | `500` | `1.4` | `0.22em`–`0.25em` | Uppercase |
| **Testimonials H2 (`Loved by Our Community`)** | `Cormorant Garamond` | `34px`–`40px` | `56px`–`72px` | `400`–`500` | `1.05`–`1.15` | `0` | Title Case |
| **Testimonial Quote** | `Montserrat` | `14px`–`15px` *(raised from `13px`)* | `14px`–`15px` | `400` | `1.75`–`1.8` | `0.02em` | Sentence case |
| **Reviewer Name** | `Montserrat` | `14px`–`15px` | `15px`–`16px` | `600` | `1.4` | `0.025em` | Title Case |
| **Footer Brand Heading** | `Cormorant Garamond` | `28px`–`30px` | `32px`–`36px` | `500` | `1.2` | `0.16em` | Uppercase |
| **Footer Tagline** | `Cormorant Garamond` | `15px` *(raised from `12px`)* | `15px`–`16px` | `400` Italic | `1.6` | `0.01em` | Sentence case, Italic |
| **Footer Column Headings** | `Montserrat` | `12px` *(raised from `10px`)* | `12px` | `600` | `1.4` | `0.2em`–`0.22em` | Uppercase |
| **Footer Links / Address / Phone** | `Montserrat` | `14px` *(raised from `13px`)* | `14px` | `400`–`500` | `1.6` | `0` | Title / Sentence case |
| **Footer Hours Time** | `Cormorant Garamond` | `18px`–`20px` | `20px`–`22px` | `500` | `1.3` | `0.025em` | Uppercase AM/PM |
| **Footer Sub-Labels (`ADDRESS` / `PHONE`)** | `Montserrat` | `12px` *(raised from `10px`)* | `12px` | `500` | `1.4` | `0.08em`–`0.12em` | Uppercase |
| **Footer Notes & Copyright** | `Montserrat` or `Cormorant Garamond` Italic | `12px`–`13px` *(raised from `11px`)* | `12px`–`14px` | `400` | `1.6` | `0.01em` | Sentence case |
| **Bottom Banner (`BAY RIDGE` / `BURMESE HARP` / `AUTHENTIC BURMESE CUISINE`)** | `Montserrat` / `Cormorant Garamond` / `Montserrat` | `12px` / `32px`–`36px` / `12px` *(raised from `9px` / `26px` / `8.5px`)* | `14px` / `48px`–`60px` / `12px` | `700` / `700`*(capped from `800`)* / `600` | `1.05`–`1.3` | `0.3em`–`0.4em` / `0.14em`–`0.16em` / `0.25em`–`0.35em` | Uppercase |

> **Historical Mobile Reference Note:** `Mobile/code.html` originally used `Playfair Display` + `Inter` with sub-`12px` labels (`8.5px`, `9px`, `10px`, `11px`) and `12px–13.5px` body copy. Those values are superseded by the approved `Cormorant Garamond` + `Montserrat` scale above.

---

## D. Layout and Spacing

### 1. Container Widths & Horizontal Padding

| Scope | Historical Desktop (`Desktop/code.html`) | Historical Mobile (`Mobile/code.html`) | Approved Fluid Production Rule [Implementation Guidance] |
| :--- | :--- | :--- | :--- |
| **Outer Page Wrapper** | Full viewport width (`w-full`) | Demo shell locked to `max-w-[390px] mx-auto` *(preview artifact)* | Remove fixed `390px` demo wrapper; use fluid `w-full overflow-x-clip`. |
| **Wide Content Containers** (Header, *House Specials & Favorites*, Footer) | `max-w-7xl` (`1280px`) | `max-w-[350px]` / `max-w-[340px]` | `max-w-7xl` (`80rem` / `1280px`) centered with `px-5 sm:px-6 lg:px-12`. |
| **Editorial Content Containers** (*Savor the Tradition*, Typography Strip, Press/Videos, Testimonials) | `max-w-6xl` (`1152px`) | `max-w-[350px]` / `max-w-[330px]` | `max-w-6xl` (`72rem` / `1152px`) centered with `px-5 sm:px-6 lg:px-12`. |
| **Narrow Reading Containers** (Hero Text, About Copy) | Hero: `max-w-4xl` (`896px`); About: `max-w-3xl` (`768px`) / body `max-w-2xl` (`672px`) | Hero subtitle: `max-w-[280px]`; About H2: `max-w-[310px]`; body: `max-w-[330px]` | `max-w-3xl` centered for About section with responsive horizontal padding `px-5 sm:px-6 lg:px-16 xl:px-12` (maintaining desktop ornament clearance); `max-w-[65ch]` / `max-w-2xl` for comfortable body measure. |
| **Section Horizontal Padding** | `px-6 lg:px-12` (`24px` → `48px`); Specials used `px-4 sm:px-6 lg:px-8` | `px-5` (`20px`) or `px-6` (`24px`); Header `px-4` (`16px`) | Standardize on `px-5 sm:px-6 lg:px-12` (Header `px-4 sm:px-6 lg:px-12`) for consistent edge alignment down to `320px`. |

### 2. Section Vertical Spacing & Rhythm

| Section | Desktop Vertical Padding [Extracted — Desktop HTML] | Mobile Vertical Padding [Extracted — Mobile HTML] | Approved Production Notes |
| :--- | :--- | :--- | :--- |
| **Header** | `py-5` (`20px`) | `py-3` (`12px`) | Ensure vertical centering of logo and `44×44px` control clearance. |
| **Hero** | `min-h-[640px] lg:min-h-[700px]`, inner `pt-12 pb-14` | `min-h-[500px]`, `pt-16 pb-24` | Maintain generous bottom padding (`pb-24`+) so tagline / mobile CTA never collides with overlapping Burmese emblem. |
| **About / Intro** | `pt-28 pb-24` (`112px` top for emblem clearance, `96px` bottom) | `pt-24 pb-16` (`96px` top, `64px` bottom) | Preserve ample whitespace around centered copy and desktop (`lg+` / `≥ 1024px`) side ornaments; approved responsive clearance `pt-24 pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 xl:pt-40`. |
| **Savor the Tradition** | `py-20` (`80px`), header `mb-14` (`56px`) | `py-12` (`48px`), cards `mt-8` (`32px`) | Smooth transition via `py-12 md:py-16 lg:py-20`. |
| **Decorative Typography Strip** | `py-16` (`64px`) | `py-12` (`48px`) | Clean visual pause on Warm Parchment (`#FAF6F0`). |
| **House Specials & Favorites** | `pb-24` (`96px`; flows from Typography strip), header `pb-10 mb-8` | `py-10` (`40px`), divider `my-6` (`24px`) | Consistent visual separation with `#ECE2D0` hairline divider. |
| **As Seen In + Videos** | `py-16` (`64px`), logos `mb-8` / videos `mt-12` | `py-12` (`48px`), logos `mt-7` / videos `mt-8` | Single Muted Rose Terracotta (`#ECDBD2`) band. |
| **Customer Testimonials** | `pt-16 pb-24` + inner `pt-8` (medallion clearance), heading `mb-14` | `pt-14 pb-16`, list `mt-10` | Guarantee clear clearance below the overlapping custom Burmese medallion at all widths. |
| **Footer Info Grid** | `py-16` (`64px`) | `py-12` (`48px`) | Unified Dark Espresso (`#2B110E`) surface. |
| **Bottom Brand Banner** | `py-16` (`64px`), `min-h-[200px]` | `py-8` (`32px`), `min-h-[130px]` | Tablet intermediate `min-h-[170px]`; dark fallback + scrim on all widths. |

### 3. Grid Arrangements & Image Aspect Ratios (Approved Production)

| Band | Mobile (`< 640px`) | Tablet (`640px–1023px`) | Desktop (`1024px+`) | Image Aspect / Framing |
| :--- | :--- | :--- | :--- | :--- |
| **Savor the Tradition Cards** | 1-column stack (`gap-6`) | 2 columns at `md` (`gap-6`–`gap-8`) | 2 columns (`gap-8 lg:gap-10`) | `aspect-[3/2]` on mobile, `h-64 sm:h-72` on desktop, `object-cover` with desktop photo gradient-fade across all sizes. |
| **Decorative Typography Strip** | 1-column centered stack (`gap-8`) | 3-column horizontal row at `md` (`gap-6`) | 3-column horizontal row (`gap-8 lg:gap-12`) | `object-contain`, center artwork emphasized on desktop (`h-20 sm:h-24` vs. outer `h-14 sm:h-16`). |
| **House Specials & Favorites** | 2×2 static grid (`grid-cols-2 gap-3`) | 2-column static grid (`sm:grid-cols-2 gap-5`) | 4-column static grid (`lg:grid-cols-4 gap-6`) | `aspect-[4/5]` (`0.8` portrait), `rounded-xl` (`12px`), `object-cover`, `shadow-md`. |
| **Publication Logos** | Centered wrapping flex row (`gap-6`) | Centered wrapping flex row (`gap-10`) | Centered wrapping flex row (`gap-10 md:gap-16`) | Proportional heights (`object-contain`), never stretched, `flex-wrap` prevents narrow-screen overflow. |
| **YouTube Videos** | 1-column stack (`gap-5`) | 2 columns at `md` (`gap-6`) | 2 columns (`gap-6 lg:gap-8`) | `aspect-video` (`16:9`) inside `#F5EFE6` bordered Warm Parchment Frame. |
| **Customer Testimonials** | 1-column stack (`gap-10`) | 1-column centered (`max-w-xl`) until `lg` *(prevents cramped narrow columns at `768px`)* | 3 columns (`lg:grid-cols-3 gap-12 lg:gap-16`) | N/A (5-star rating + quote + attribution). |
| **Footer Columns** | Brand block top → 2-col (`Navigation` / `Opening Hours`) → full-width `Reach Out` (2-col `Address` / `Phone`) + social icons | 2×2 grid (`md:grid-cols-2`) | 4-column grid (`lg:grid-cols-4 gap-8 lg:gap-12`) | N/A. |

---

## E. Brand Assets and Imagery

All image URLs in the Stitch exports point to expiring external `https://lh3.googleusercontent.com/aida-public/...` addresses (which rendered as gray boxes in `screen.png`). **None of those external URLs may be used in production**, and **no original Burmese Harp logo, Burmese emblem, ornament, custom decorative typography, restaurant premises, or genuine food photography may be fabricated or replaced with AI-generated substitutes** (`AGENTS.md` §5).

### Complete Asset Inventory for Upcoming Asset Preparation Phase

| # | Asset | Approved Usage & Visual Treatment | Requirement Status | Pending Details / Action Before Implementation |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Original Burmese Harp Logo** | Independently centered in shared navbar (`h-11` mobile / `h-12` desktop, `object-contain`, light-on-dark treatment). | **Confirmed Requirement** | Owner to supply original transparent SVG or high-resolution PNG file. |
| 2 | **Approved Hero Background Photograph** | Full-bleed Hero backdrop (`object-cover object-center`) over `#2B110E` fallback with approved `--gradient-hero-scrim`. Already contains the intended baked-in decorative background typography (no additional HTML `BURMESE` typography layer). | **Confirmed Requirement** | Imported as `src/assets/images/hero-background.webp` (`3840 × 2160`); visual crop and scrim verified in Step 10.5 dev preview. |
| 3 | **Original Decorative Burmese Emblem** | Static decorative seal straddling Hero bottom & About top (`128px` mobile → `192–224px` desktop, soft drop shadow, `alt=""`). | **Confirmed Requirement** | Owner to supply original transparent SVG or high-resolution PNG artwork. |
| 4 | **Two About Section Side Ornaments** | Desktop-only (`≥ 1024px` via conditional React mounting with `useMediaQuery('(min-width: 1024px)')`): `w-32 h-64` (`128 × 256px`) at `1024px–1279px` and `xl:w-48 xl:h-80` (`192 × 320px`) at `≥ 1280px`, `object-contain` (`object-left` / `object-right`); unmounted below `1024px`. | **Confirmed Requirement** | Imported as `about-ornament-left.webp` and `about-ornament-right.webp` (`1400 × 2800`); conditional mounting and clearance verified in Step 10.6 dev preview. |
| 5 | ***Our Menu* Card Photograph** | Full-bleed top image inside Lacquer Burgundy (`#6E201E`) card with bottom burgundy gradient-fade across all viewports. | **Confirmed Requirement** | Owner to supply approved food/menu photograph (replace leftover desktop `alt`). |
| 6 | ***Order Online* Card Photograph** | Full-bleed top image inside Burnished Ochre Gold (`#9B7243`) card with bottom ochre gradient-fade across all viewports. | **Confirmed Requirement** | Owner to supply approved food/takeout photograph (replace leftover desktop `alt`). |
| 7 | **Three Decorative Typography Artworks** | *"Authentic Burmese Flavors"*, *"Discover Your Favorites Menu"*, *"A Taste of Myanmar Culture"* (`object-contain` on `#FAF6F0`). | **Confirmed Requirement** | Owner to supply original transparent SVG or high-resolution PNG files and confirm exact visible wording for `alt` text. |
| 8 | **Four Initial `4:5` Promotional Graphics (*House Specials & Favorites*)** | Portrait `4:5` cards with `rounded-xl` (`12px`) corners and `shadow-md`, managed via centralized data file. | **Confirmed Requirement** | Owner to supply 4 approved `4:5` graphics/photos and confirm final dish selection (strip leftover desktop `alt` text and unconfirmed *"Burmese Brunch"* wording). |
| 9 | **Three Publication Logos** | Monochrome/brand press marks in *As Seen In* strip (Eater, Hell Gate, CitiTour NY; `object-contain`, proportional heights). | **Pending Content Confirmation** | Owner to confirm authorization to display each publication logo, supply clean SVG/PNG files, and confirm optional article URLs. |
| 10 | **Custom Burmese Cultural Motif (Testimonials Medallion)** | Centered motif inside double gold-ringed dark medallion straddling the top seam of *Loved by Our Community*. Replaces both exported template icons (house & temple). | **Confirmed Requirement** | Owner to supply original custom Burmese cultural motif (transparent SVG preferred). |
| 11 | **Bottom Brand Banner Background Photograph** | Full-bleed atmospheric backdrop behind `BAY RIDGE / BURMESE HARP / AUTHENTIC BURMESE CUISINE` with `#2B110E` fallback and dark scrim. | **Confirmed Requirement** | Owner to supply approved high-resolution photograph/texture; scrim opacity tuned after receipt. |
| 12 | **Self-Hosted WOFF2 Fonts & License Files** | Self-hosted `Cormorant Garamond` and `Montserrat` `.woff2` files + SIL OFL license files; no Google Fonts CDN requests. | **Confirmed Requirement** | Prepare WOFF2 subset/weight inventory and verify license files during asset preparation phase. |
| 13 | **Menu PDF** | Official downloadable/viewable Burmese Harp menu PDF *(if linked from Menu / View Menu CTA)*. | **Pending Content Confirmation** | Owner to confirm whether v1 links to a Menu PDF and supply the finalized, price-verified PDF file. |
| 14 | **Favicon & Website Metadata Imagery** | Browser favicon (`favicon.svg` / `favicon.ico`, PNG icons, `apple-touch-icon`) derived from the approved brand mark. | **Confirmed Requirement** | Generate from the owner-supplied original brand mark during asset preparation. |
| 15 | **Social Sharing Image (`og:image`)** | Open Graph / social preview image (`1200×630` recommended) for link sharing (`AGENTS.md` §9). | **Confirmed Requirement** | Prepare from approved Burmese Harp brand/food photography once primary assets are supplied. |
| 16 | **Approved Video Thumbnail Assets (Optional / If Needed)** | Lightweight local `16:9` poster thumbnails for the two click-to-load YouTube embeds (avoids external image requests before click). | **Pending Video Confirmation** | Confirm final 2 YouTube videos first; prepare optimized local poster thumbnails (`webp`/`jpg`) if local facades are used. |

---

## F. Component Design Specifications

### 1. Shared Responsive Navigation Bar

**[Owner-Approved — Production]:** Implement a **single shared responsive `<Navbar />` component** backed by centralized navigation data rather than unrelated desktop and mobile implementations.

- **Desktop (`lg` / `1024px+`):**
  - **Position & Surface:** `absolute top-0 left-0 w-full z-40` transparent overlay positioned directly over the Hero photograph; inner container `max-w-7xl mx-auto px-6 lg:px-12 py-5`.
  - **Layout:** Three-zone bar with independent logo centering:
    - **Left:** Horizontal navigation links (`space-x-6`, `Montserrat`, `13px–14px`, `tracking-widest`, `#E7E5E4`, hover `#FDE68A`). *(Exact final navigation labels and destinations remain pending owner confirmation.)*
    - **Center:** Burmese Harp logo (`h-12 w-auto object-contain`) positioned via `absolute left-1/2 -translate-x-1/2` so it remains optically centered regardless of left/right content width.
    - **Right:** *Order Online* Cream Pill CTA (`#E7DEC9`, hover `#DED1B5`, text `#4A1E1A`) paired with outlined Facebook and Instagram icons.
- **Mobile & Intermediate Tablet (`< 1024px`):**
  - **Position & Surface:** `sticky top-0 z-50 bg-[#4A0A0D]/95 backdrop-blur-sm border-b border-white/10`, `px-4 sm:px-6 py-3`.
  - **Layout:** Three-zone bar:
    - **Left:** Accessible hamburger toggle `<button type="button">` (`44×44px` hit target, `aria-expanded`, `aria-controls="mobile-drawer"`, `aria-label="Open navigation menu"` / `"Close navigation menu"`).
    - **Center:** Independently centered Burmese Harp logo (`h-10 sm:h-11 w-auto object-contain`), sized so left and right controls never overlap the logo even at `320px` width.
    - **Right:** Outlined Facebook and Instagram icons (`18×18px` visible stroke glyph inside accessible touch targets).
    - **No Mobile Navbar CTA Pill:** Do **not** place an additional *Order Online* button inside the mobile/tablet navbar; on viewports below `lg`, the *Order Online* CTA lives inside the Hero section.
  - **Collapsible Navigation Drawer:** Controlled by React state (`isMenuOpen`). Dark surface (`#2B110E` or `#351411`, `border-t border-white/10`, `px-5 py-4`), vertical list of navigation links (`Montserrat`, `15px–16px`, `min-h-[44px]` tap rows, `#FDF9F2`, hover `#E8C48E`). Closes on `Escape`, link activation, or viewport resize to `lg+`. **Does not duplicate social media icons** inside the drawer.

### 2. Hero Section

- **Visual Appearance:** Full-bleed atmospheric photograph (`src/assets/images/hero-background.webp`) over Dark Espresso (`#2B110E`) fallback with the finalized protective scrim **`--gradient-hero-scrim: linear-gradient(180deg, rgba(43, 17, 14, 0.62) 0%, rgba(43, 17, 14, 0.58) 48%, rgba(43, 17, 14, 0.76) 100%)`** (approved after Step 10.5 visual and contrast verification against the actual Hero photograph, superseding the initial `0.56 / 0.48 / 0.72` baseline) so cream-white display typography commands immediate attention.
- **Hero Decorative Background Typography [Owner-Approved — Production, Reconciled Step 10.5.7.5]:** The approved `src/assets/images/hero-background.webp` already contains the intended baked-in decorative background typography. Do **not** render an additional decorative HTML/CSS `BURMESE` typography layer over the photograph (intentionally removed during Step 10.5.7.5 because it created duplicate background text). Keep the original photograph unmodified, keep the semantic foreground `<h1>` as `BURMESE HARP`, keep the approved eyebrow and italic subtitle unchanged, and preserve the static overlapping Burmese emblem. *(Note: This does not affect the separate future Decorative Typography section containing the Flavors, Menu, and Culture SVGs.)*
- **Desktop (`lg+`):** `min-h-[640px] lg:min-h-[700px]`, `max-w-4xl mx-auto px-6 pt-12 pb-20`. Centered editorial stack: `AUTHENTIC BURMESE CUISINE` eyebrow (`Montserrat`, `13px`, uppercase, `tracking-[0.2em]`, `#FEF3C7/90`) → `BURMESE HARP` display `<h1>` (`Cormorant Garamond`, `clamp(3.25rem, 7vw, 6.5rem)`, `500`, `#FDF9F2`, `tracking-[0.12em]`) → italic tagline *"A taste of Myanmar, a little closer to home."* (`Cormorant Garamond 400 Italic`, `18px–20px`, `#E7E5E4/90`). No CTA button inside desktop Hero (CTA resides in desktop overlay navbar).
- **Mobile & Tablet (`< 1024px`):** `min-h-[500px] md:min-h-[580px]`, `px-5 pt-16 pb-24`. Same centered 3-line editorial stack scaled for `Cormorant Garamond` + `Montserrat` legibility (`12px` eyebrow, `40px–52px` H1, `16px–18px` italic tagline), **plus** the centered Cream Pill `ORDER ONLINE` CTA (`mt-6`, `#E7DEC9` fill, `#4A1E1A` text, `min-h-[44px]`, `12px` uppercase `tracking-[0.14em]`).
- **Clearance:** Always reserve sufficient bottom padding (`pb-24`+) so the Hero text and mobile CTA never collide with the overlapping Burmese emblem below.

### 3. Hero Decorative Burmese Emblem

**[Owner-Approved — Production]:** Static decorative visual seal bridging the Hero section and Restaurant Introduction.

- **Position & Visual Treatment:** Horizontally centered (`left-1/2 -translate-x-1/2`) and vertically straddling the Hero bottom edge (`bottom-0 translate-y-1/2`), elevated at `z-20`/`z-30` with warm ambient drop shadow (`drop-shadow(0 8px 18px rgba(35, 10, 10, 0.16))`).
- **Responsive Sizing:** `128×128px` on mobile → `176×176px` on tablet → `192×192px` on desktop → `224×224px` on wide desktop (`w-32 md:w-44 lg:w-48 xl:w-56`).
- **Non-Interactive Requirement:** Render as a static non-interactive `<img>` using the original owner-approved artwork. **Remove the desktop export's unrelated `<a href="#events">` wrapper and `hover:scale-105` animation.** Do not assign button-like, link, or cursor-pointer behavior.
- **Accessibility Semantics:** Purely decorative (`alt=""`, `aria-hidden="true"`).

### 4. Restaurant Introduction (`#about`) and Side Ornaments

- **Visual Appearance:** Warm Parchment (`#FAF6F0`) editorial section below the Burmese emblem with a subtle `#ECE2D0` bottom hairline.
- **Layout:** Centered single-column container (`max-w-3xl mx-auto text-center relative z-20`) with explicit responsive horizontal padding **`px-5 sm:px-6 lg:px-16 xl:px-12`** (`SectionContainer width="narrow" padded={false}`), and responsive vertical padding **`pt-24 pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 xl:pt-40`** providing clean Hero emblem clearance across all widths.
- **Side Ornaments (Desktop Only — `≥ 1024px`) [Owner-Approved — Production, Revised Step 10.6.7.5]:**
  - **Supersedes Prior `1280px`-Only Rule:** Both distinct cultural side ornaments (`about-ornament-left.webp` and `about-ornament-right.webp`, original `1400 × 2800 px`, `1:2` aspect ratio) appear on **all desktop viewport widths starting at `lg` (`≥ 1024px`)** and remain absent on mobile and tablet widths (`< 1024px`).
  - **Mandatory Conditional React Mounting:** Implement with **`useMediaQuery('(min-width: 1024px)')`** rather than CSS-only hiding (`hidden lg:block`). Below `1024px`, neither ornament `<img>` element is mounted in the DOM and no ornament columns consume layout space. Crossing `1024px` in either direction mounts or unmounts both elements without a page reload.
  - **Approved Responsive Dimensions & Edge Alignment:**
    - **Mobile & Tablet (`< 1024px`):** Both ornaments unmounted; centered editorial copy.
    - **Desktop (`1024px–1279px`):** `w-32 h-64` (`128 × 256 CSS px`, preserving exact `1:2` aspect ratio), anchored vertically centered (`top-1/2 -translate-y-1/2`) flush to left and right viewport edges (`object-contain object-left` / `object-right`). Combined with `lg:px-16` on the `max-w-3xl` (`768px`) container, this guarantees at least `64px` of clean horizontal separation on each side at `1024px`.
    - **Large Desktop (`≥ 1280px`):** `xl:w-48 xl:h-80` (`192 × 320 CSS px`; contained `1:2` artwork renders at approximately `160 × 320 CSS px` flush to viewport edges), with `xl:px-12`, preserving the approved large-desktop editorial balance.
  - **Local Clipping & Stacking:** Constrain ornament overflow locally inside a `pointer-events-none absolute inset-0 z-10 overflow-hidden` decorative wrapper so the overlapping Hero Burmese emblem (`z-30`) and centered foreground text (`z-20`) are never clipped.
  - **Static Decorative Accessibility:** Purely decorative (`alt=""`, `aria-hidden="true"`, `pointer-events-none`, `loading="lazy"`, `decoding="async"`, explicit `width="1400" height="2800"`, zero hover/scroll motion).
- **Content & Typography (Confirmed Step 10.6):** Two-line uppercase `Cormorant Garamond 500` `<h2>` (`ROOTED IN MYANMAR, / AT HOME IN BROOKLYN`) in **Warm Ink / Primary Ink (`#2C2421`, `text-ink-primary`)** *(explicitly confirmed by the owner during Step 10.6 visual verification; do not replace with Lacquer Burgundy)*, followed by the calm, centered `Montserrat 400` introductory paragraph in **Ink Secondary (`#44403C`)** (`max-w-2xl`, `leading-[1.85]`) on **Warm Parchment (`#FAF6F0`)**.

### 5. Menu and Online Ordering Cards (*Savor the Tradition*)

- **Section Container:** Soft Sand (`#ECE3D2`) band with `#DFD3BE` top hairline (`py-12 md:py-16 lg:py-20`), centered `Cormorant Garamond` `<h2>` (`SAVOR THE TRADITION`) and italic serif subtitle (*"Discover the flavors of Myanmar, at our table or yours."*).
- **Grid:** 1 column on mobile (`gap-6`), 2 equal columns at `md+` (`md:grid-cols-2 gap-8 lg:gap-10`).
- **Unified Desktop Photographic Gradient-Fade Across All Devices [Owner-Approved — Production]:** Both cards use sharp squared corners (`rounded-none`), `shadow-xl`, and the desktop photographic bottom-to-card-color gradient fade on **desktop, tablet, and mobile** (superseding mobile export's hard photo seam and gradient card fill):
  - **Card 1 — `OUR MENU`:** Lacquer Burgundy (`#6E201E`, `1px` `#581715` border), top food photo (`aspect-[3/2]` mobile, `h-64 sm:h-72` desktop, `object-cover`, restrained `group-hover:scale-105 duration-700`) blended into `#6E201E` via `linear-gradient(to top, #6E201E 0%, transparent 55%, rgba(0, 0, 0, 0.30) 100%)`, centered uppercase serif `OUR MENU` (`#FDF9F2`) + ghost outline pill `VIEW MENU` (`min-h-[44px]`).
  - **Card 2 — `ORDER ONLINE`:** Burnished Ochre Gold (`#9B7243` baseline, `1px` `#835F35` border), top food/takeout photo blended into the ochre card via `linear-gradient(to top, #9B7243 0%, transparent 55%, rgba(0, 0, 0, 0.30) 100%)`, centered uppercase serif `ORDER ONLINE` (`#FDF9F2`) + ghost outline pill `ORDER NOW` (`min-h-[44px]`). *Note: Apply approved contrast adjustment (slightly darker ochre tone or subtle dark button fill) if needed to clear WCAG 2.2 AA `4.5:1` for `ORDER NOW` text during verification.*

### 6. Decorative Typography Strip (Flavors, Menu, Culture)

- **Visual Appearance:** Three owner-supplied custom display-typography artworks presented on Warm Parchment (`#FAF6F0`) with `#ECE2D0` top hairline.
- **Layout:** Vertical stack on mobile (`gap-8`, `object-contain`, `max-w-[330px]`), transitioning at `md+` to a 3-column centered horizontal row (`md:grid-cols-3 gap-6 lg:gap-12`, outer artworks `h-14 sm:h-16`, center artwork emphasized at `h-20 sm:h-24`).
- **Accessibility:** Provide concise, accurate `alt` text matching the actual visible wording in each artwork (never the leftover *Local House* `alt` text from desktop export).

### 7. House Specials & Favorites (`HOUSE SPECIALS & FAVORITES`)

**[Owner-Approved — Production]:** The standardized section heading is **`HOUSE SPECIALS & FAVORITES`** (replacing historical extracted source terminology `BURMESE CLASSICS & SPECIALS`).

- **Visual Appearance:** Warm Parchment (`#FAF6F0`) editorial food showcase with a subtle `#ECE2D0` divider separating the section header from four `4:5` portrait promotional cards.
- **Header Layout:**
  - **Mobile (`< 768px`):** Centered stack — Spiced Terracotta (`#A2482E`) eyebrow (`THE BURMESE HARP EXPERIENCE`, `12px`), `Cormorant Garamond` `<h2>` (`HOUSE SPECIALS & FAVORITES`), short `Montserrat` intro paragraph (`14px`, `#44403C`), followed by `#ECE2D0` horizontal divider.
  - **Tablet & Desktop (`md+`):** Split horizontal alignment (`md:flex-row md:items-end justify-between gap-6 pb-10 mb-8 border-b border-[#ECE2D0]`) with eyebrow + `<h2>` on the left and `max-w-md` intro paragraph on the right.
- **Approved Static Card Grid (No Carousel in Version One):**
  - **Desktop (`lg+`):** 4-column static grid (`lg:grid-cols-4 gap-6`).
  - **Tablet (`sm`–`md`):** 2-column static grid (`sm:grid-cols-2 gap-5 md:gap-6`).
  - **Mobile (`< 640px`):** 2-column, 2-row static grid (`grid-cols-2 gap-3`) for the initial 4 cards.
  - **Card Styling:** `aspect-[4/5]` portrait framing, generously rounded corners (`rounded-xl` / `12px`), `object-cover`, `shadow-md`, cleanly bounded so narrow `320px` viewports stay readable with zero horizontal overflow.
- **Reusable, Data-Driven React Architecture:**
  - Build as a reusable React component (e.g., `<HouseSpecialsSection />` + `<SpecialCard />`) driven by a centralized plain-JavaScript data module (e.g., `src/data/houseSpecials.js`) rather than hardcoded JSX cards.
  - Future promotional graphics can be added, swapped, or removed by updating the data array without rewriting component markup.
  - **No Carousel in Version One:** Do **not** add carousel libraries, autoplay, pagination dots, or slider controls for v1. The data-driven architecture may later support an optional carousel only if explicitly approved by the owner.
  - **Content Rule:** Do not invent dish names, prices, brunch claims, or special offers; final 4 cards await owner confirmation.

### 8. Publication Logos (*As Seen In*)

- **Visual Appearance:** Muted Rose Terracotta (`#ECDBD2`) editorial press band (`border-t border-[#DFCDC4]`) opening with a hairline-flanked centered heading (`— AS SEEN IN —`, `#C5B0A4` hairlines, `Cormorant Garamond` `600`, `#5A3F33`) above 3 publication logos (**Eater**, **Hell Gate**, **CitiTour NY** — subject to owner confirmation).
- **Layout:** Centered wrapping flex row (`flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-16`) with proportional heights (`object-contain`, never stretched). Wrapping guarantees zero horizontal overflow on `320px` screens.

### 9. YouTube Video Section (Click-to-Load Privacy-Enhanced Embeds)

**[Owner-Approved — Production]:** Positioned directly below the publication logos inside the `#ECDBD2` press band (`mt-8 md:mt-12`), featuring **two click-to-load, privacy-enhanced YouTube video embeds** (subject to owner confirmation of the actual videos).

- **Layout & Framing:**
  - **Tablet & Desktop (`md+`):** Side-by-side 2-column grid (`md:grid-cols-2 gap-6 lg:gap-8`).
  - **Mobile (`< 768px`):** Stacked 1-column layout (`grid-cols-1 gap-5`).
  - **Frame Treatment (Unified Across All Devices):** Preserve the desktop Warm Parchment Frame (`bg-[#F5EFE6] border border-[#D5C2AA] shadow-lg overflow-hidden`) with an inner `aspect-video` (`16:9`) stage across desktop, tablet, and mobile (superseding mobile export's gray placeholder boxes).
- **Click-to-Load Facade Pattern:**
  - Before user interaction, render a lightweight thumbnail facade (poster image over `#2B110E` fallback with a protective dark scrim) and a centered accessible play `<button type="button">` (`min-w-[56px] min-h-[56px]` or ≥ `44×44px`, clear `aria-label="Play video: <Confirmed Video Title>"`, visible `:focus-visible` ring).
  - Do **not** mount the YouTube `<iframe>` on initial page load; this avoids unsolicited third-party network requests and keeps initial page load fast.
  - Only after intentional user click or keyboard activation (`Enter` / `Space`), replace the facade with an `<iframe>` pointing to `https://www.youtube-nocookie.com/embed/<CONFIRMED_VIDEO_ID>?rel=0&autoplay=1` with a descriptive `title` attribute.
- **Privacy Accuracy Note:** Privacy-enhanced embeds (`youtube-nocookie.com`) combined with a click-to-load facade prevent third-party YouTube requests before playback and limit cookies compared to standard embeds, but **must not be described as completely tracking-free** once a visitor chooses to play a video.
- **Content Rule:** Do not invent video IDs, URLs, titles, thumbnails, or channel names.

### 10. Customer Testimonials (*Loved by Our Community*)

- **Visual Appearance:** High-impact dark mahogany editorial band using the approved radial gradient **`radial-gradient(circle at 50% 30%, #54221D 0%, #351411 100%)`** consistently across desktop, tablet, and mobile.
- **Top Overlapping Medallion — Custom Burmese Cultural Motif [Owner-Approved — Production]:**
  - Horizontally centered and straddling the top seam (`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20`).
  - Double-ringed circular badge (`#421614` fill, `#C89B66` outer ring, `#E8C48E/70` inner ring, soft shadow), scaling responsively (`64×64px` mobile → `80×80px` tablet → `96×96px` desktop).
  - **Artwork Rule:** Must display an **owner-supplied custom Burmese cultural motif** prepared during asset preparation. **Do not use** the generic house icon (`Desktop/code.html`) or classical temple icon (`Mobile/code.html`) in production.
  - **Accessibility:** Decorative (`alt=""`, `aria-hidden="true"`).
- **Header:** Centered uppercase Warm Candlelight Gold (`#E8C48E`) eyebrow (`KIND WORDS FROM OUR GUESTS`) + Title Case `Cormorant Garamond` `<h2>` **`Loved by Our Community`** in Soft Champagne (`#F9E2C0`).
- **Review Layout:** Stacked single column on mobile and narrow tablets (`gap-10`), expanding to a 3-column grid on desktop (`lg:grid-cols-3 gap-12 lg:gap-16`). Each borderless centered testimonial uses clean semantic markup (`<figure>`, accessible star rating with `aria-label="5 out of 5 stars"` and `aria-hidden="true"` stars in `#E8C48E`, `<blockquote>` in `#E0CEBC` with `max-w-sm`, `<figcaption>` reviewer name in `#FDF9F2`).
- **Markup & Content Rules:** Strip desktop export's malformed `<table>` inside `<h2>` and broken `<p></p><div>` wrappers. Do not fabricate reviews, reviewer names, ratings, or review permissions (all pending owner confirmation).

### 11. Social Media Icons (Facebook & Instagram)

**[Owner-Approved — Production]:**

- **Unified Style:** Consistent **outlined (stroke)** inline SVGs for Facebook and Instagram across desktop, tablet, and mobile (`18×18px` visible icon, `strokeWidth="1.75"`, `strokeLinecap="round"`, `strokeLinejoin="round"`, `fill="none"`). Supersedes mobile export's `16px` solid filled icons.
- **Approved Placement:**
  1. **Navbar** (right zone next to *Order Online* on desktop; right zone on sticky mobile/tablet bar).
  2. **Footer** (placed cleanly in the Espresso Footer—e.g., within the *Reach Out* or Brand column—using the same outlined icon component).
- **No Mobile Drawer Duplication:** Remove the duplicate `Follow Us` social icon row from inside the collapsible mobile navigation drawer.
- **Accessibility & Touch Targets:** Each link wraps the `18×18px` icon in a generous interactive hit area (targeting `~44×44px` via padding / `min-w-[44px] min-h-[44px]`, tuned carefully on `320px` screens so icons remain tappable without crowding the centered logo), with clear `aria-label` attributes (`"Burmese Harp on Facebook"`, `"Burmese Harp on Instagram"`), `aria-hidden="true"` on the SVG, consistent hover transitions (`#FFFFFF` / `#E8C48E`), and visible `:focus-visible` outlines.
- **URL Rule:** Do not invent social media URLs (pending owner confirmation).

### 12. Footer (Two-Tier Structure) & Bottom Brand Banner

Wrap both tiers inside a single semantic `<footer>` landmark:

- **Tier 1 — Dark Espresso Information Footer (`#2B110E`):**
  - Top border `#54221D`, internal dividers `#401915`, body ink `#E0CEBC`.
  - **Desktop (`lg+`):** `max-w-7xl`, 4 equal columns (`lg:grid-cols-4 gap-8 lg:gap-12`):
    1. *Brand & Copyright:* `BURMESE HARP` (`Cormorant Garamond`, `#F9E2C0`), italic tagline (`#C8B29E`), copyright notice pinned to bottom.
    2. *Navigation:* Warm Candlelight Gold (`#E8C48E`) heading `NAVIGATION` + vertical links (`#E0CEBC`, hover `#F9E2C0`). *(Final links and inclusion of Privacy Policy / Terms & Conditions pending owner confirmation; no dead `href="#"` links.)*
    3. *Opening Hours:* `#E8C48E` heading `OPENING HOURS`, days (`#FDF9F2`), large serif hours (`#F9E2C0`), top-bordered italic kitchen-closing & walk-in/reservation note (`#C8B29E`). *(All hours & policy text pending owner confirmation.)*
    4. *Reach Out:* `#E8C48E` heading `REACH OUT`, `ADDRESS` and `PHONE` micro-labels in **`#E8C48E`** *(replacing `#A6BCD9`)*, confirmed address/phone, plus the outlined Facebook and Instagram social links. *(Never copy desktop's leftover Russian `tel:+74951234567` href.)*
  - **Tablet (`md`):** 2×2 grid (`md:grid-cols-2 gap-10`).
  - **Mobile (`< 768px`):** Full-width Brand block on top → 2-column row (`Navigation` | `Opening Hours`) → top-bordered full-width `Reach Out` split into 2 side-by-side sub-columns (`Address` | `Phone`) + outlined social links.
- **Tier 2 — Full-Width Bottom Brand Banner [Owner-Approved — Production]:**
  - Full-width photographic band (`min-h-[130px] md:min-h-[170px] lg:min-h-[200px]`, `py-8 md:py-12 lg:py-16`, `px-5`) with **`#2B110E` Dark Espresso fallback background** so white text stays readable even while the image loads or if an image fails.
  - **Protective Dark Scrim (Desktop & Mobile):** Apply an explicit protective dark overlay across **all** viewports (baseline `bg-[#2B110E]/50` or a vertical/radial dark scrim, tuned to the final supplied photograph during implementation) to ensure WCAG 2.2 AA contrast.
  - **Centered Brand Lockup:** `BAY RIDGE` (`Montserrat` `700`, `12px–14px`, uppercase, `tracking-[0.3em]–[0.4em]`) → `BURMESE HARP` (`Cormorant Garamond` **`700`**, `32px–60px`, uppercase, `tracking-[0.14em]–[0.16em]`, `#FFFFFF`) → `AUTHENTIC BURMESE CUISINE` (`Montserrat` `600`, `12px`, uppercase, `tracking-[0.25em]–[0.35em]`). Do not invent or generate the background photo.

### 13. Buttons and Interactive Elements

| Button / Control Variant | Shape & Hit Area | Approved Visual Style | States |
| :--- | :--- | :--- | :--- |
| **Primary Light Pill (*Order Online*)** | Pill-shaped (`rounded-full`); `min-h-[44px] px-5 py-2.5` (mobile hero & desktop bar) | Bg `#E7DEC9`, text `#4A1E1A`, `Montserrat` `12px` uppercase `500–600`, `tracking-[0.14em]–[0.16em]`, `shadow-sm` | Hover: `#DED1B5`, soft shadow lift; Active: subtle `scale-[0.98]`; Focus: `2px` `#E8C48E` ring (`offset-2`). |
| **Ghost Outline Pill (*View Menu* / *Order Now*)** | Pill-shaped (`rounded-full`); `min-h-[44px] px-7 py-2.5` | Transparent fill *(or subtle dark scrim on Ochre card if needed for contrast)*, `1px` border `#FDE68A`/60, text `#FEF3C7`, `Montserrat` `12px` uppercase `500–600`, `tracking-[0.18em]–[0.2em]` | Hover: `#FAF6F0` fill with high-contrast dark burgundy/ochre ink; Focus: `2px` `#E8C48E` ring (`offset-2`). |
| **Hamburger Menu Toggle** | Subtly rounded (`rounded-md`); `44×44px` minimum hit area (`min-h-[44px] min-w-[44px]`) | Transparent fill, `#FDF9F2` stroke icon (`24×24px`) | Hover: `bg-white/10`; Focus: `2px` `#E8C48E` ring. |
| **Social Icon Links (Navbar & Footer)** | Circular/square hit area targeting `~44×44px` (padded around `18×18px` visible outlined SVG) | Stroke `1.75px`, `#E7E5E4` / `#E0CEBC` | Hover: `#FFFFFF` (navbar) / `#E8C48E` (footer); Focus: `2px` `#E8C48E` ring. |
| **YouTube Facade Play Button** | Pill/circular control (`≥ 56×56px` / `≥ 44×44px`) centered over `16:9` poster | Dark translucent fill (`#2B110E`/80) with `#E8C48E` border and `#FDF9F2` play triangle | Hover: `#6E201E` fill + crisp scale (disabled under reduced motion); Focus: `2px` `#E8C48E` ring. |
| **Navigation & Footer Links** | Comfortable tap padding (`py-2` in mobile drawer / footer lists; desktop inline `py-1`) | Light-on-dark (`#E7E5E4` / `#E0CEBC`) | Smooth `200ms` color transition to `#FDE68A` / `#F9E2C0` / `#E8C48E`; visible `:focus-visible` outline. |

---

## G. Responsive Design Rules

### 1. Breakpoint Strategy (`320px` → `1280px+`)

- **`320px–639px` (Mobile):** Sticky Deep Wine Burgundy navbar (`#4A0A0D`/95) + collapsible React drawer (no drawer social duplication); *Order Online* CTA inside Hero; single-column sections except 2×2 *House Specials & Favorites* grid and mobile 2-column footer sub-grid; `px-5` outer padding; fluid `clamp()` display typography; tested down to `320px` with zero horizontal scrolling or logo overlap.
- **`640px–767px` (`sm` Large Mobile):** Retains sticky mobile navbar + Hero *Order Online* CTA; *House Specials & Favorites* stays 2-column with wider `gap-5`; `px-6` outer padding.
- **`768px–1023px` (`md` Tablet):** Retains sticky burgundy navbar + collapsible drawer + Hero *Order Online* CTA so navigation links never collide with the centered logo; *Savor the Tradition* cards and YouTube videos shift to 2 columns; Decorative Typography shifts to 3 columns; *House Specials & Favorites* header shifts to split horizontal layout above a 2-column card grid; Footer shifts to 2×2 grid; *Customer Testimonials* remains 1-column centered (`max-w-xl`) to prevent cramped quotes at `768px`.
- **`1024px–1279px` (`lg` Desktop):** Transitions to transparent overlay navbar over Hero with left links, independently centered logo, and right *Order Online* CTA + outlined social icons; Hero *Order Online* CTA hidden; About section cultural side ornaments conditionally mount at `w-32 h-64` (`128 × 256px`) via `useMediaQuery('(min-width: 1024px)')` with `lg:px-16` content clearance; 4-column *House Specials & Favorites* grid; 3-column *Customer Testimonials*; 4-column *Footer*; `px-12` outer padding for standard/wide containers.
- **`1280px+` (`xl` Wide Desktop):** Full `max-w-7xl` editorial composition with the two About section decorative side ornaments expanding to their larger `xl:w-48 xl:h-80` (`192 × 320px`) dimensions and `xl:px-12` About container padding.

### 2. Section-by-Section Responsive Matrix (Approved Production)

| Section | Mobile (`320px–639px`) | Tablet (`768px–1023px`) | Desktop (`1024px–1279px` / `1280px+`) |
| :--- | :--- | :--- | :--- |
| **Navbar** | Sticky `#4A0A0D`/95 bar, hamburger left, centered logo, outlined socials right, React drawer (no duplicate socials) | Same sticky bar + drawer (switches to full desktop overlay at `lg:1024px`) | Transparent overlay over Hero; links left, centered logo, *Order Online* CTA + outlined socials right |
| **Hero** | `min-h-[500px]`, includes *Order Online* Cream Pill CTA | `min-h-[580px]`, includes *Order Online* Cream Pill CTA | `min-h-[640px] lg:min-h-[700px]`, *Order Online* CTA in navbar only |
| **Burmese Emblem** | Static `128×128px` decorative seal on seam | Static `160px–180px` decorative seal on seam | Static `192px–224px` decorative seal on seam |
| **About / Intro** | Centered text, no side ornaments | Centered `max-w-2xl`, no side ornaments | Centered `max-w-3xl`; side ornaments conditionally mounted at `lg+` (`1024px–1279px`: `w-32 h-64`, `lg:px-16`; `1280px+`: `xl:w-48 xl:h-80`, `xl:px-12`) |
| **Savor the Tradition** | Stacked 1-col cards (`aspect-[3/2]`) + desktop gradient-fade | 2-col cards (`gap-6`–`gap-8`) + desktop gradient-fade | 2-col cards (`gap-8 lg:gap-10`, `h-64 sm:h-72`) + desktop gradient-fade |
| **Decorative Typography** | Vertical stack (3 centered artworks) | 3-col horizontal row (`gap-6`) | 3-col horizontal row (`gap-8 lg:gap-12`, larger center piece) |
| **House Specials & Favorites** | Centered header + 2×2 static `4:5` grid (`gap-3`) | Split header + 2-col static `4:5` grid (`gap-5`–`gap-6`) | Split header + 4-col static `4:5` grid (`gap-6`) |
| **As Seen In + Videos** | Wrapping logo row + 2 stacked `16:9` `#F5EFE6` click-to-load facades | Wrapping logo row + 2-col `16:9` `#F5EFE6` click-to-load facades | Full logo row + 2-col `16:9` `#F5EFE6` click-to-load facades |
| **Customer Testimonials** | Mahogany radial gradient + `64px` custom Burmese medallion + stacked quotes | Radial gradient + `80px` custom medallion + centered stacked quotes | Radial gradient + `96px` custom medallion + 3-col quotes |
| **Footer Info** | `#2B110E` Brand top → 2-col (Nav/Hours) → 2-col (Address/Phone) + outlined socials | `#2B110E` 2×2 grid + outlined socials | `#2B110E` 4-col grid + outlined socials |
| **Bottom Brand Banner** | `min-h-[130px]`, `#2B110E` fallback + dark scrim, `12px+` lockup | `min-h-[170px]`, `#2B110E` fallback + dark scrim | `min-h-[200px]`, `#2B110E` fallback + dark scrim, `700` Bold display |

### 3. Resolved Desktop vs. Mobile Inconsistencies

Every historical discrepancy between the exported Desktop and Mobile Stitch references has been formally resolved by the owner:

| # | Area | Historical Desktop Export | Historical Mobile Export | Final Owner-Approved Production Resolution |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Typography** | `Cormorant Garamond` + `Montserrat` (Google Fonts CDN) | `Playfair Display` + `Inter` (`Mobile/DESIGN.md`: `Plus Jakarta Sans`) | **Unified `Cormorant Garamond` + `Montserrat`** across all devices, **self-hosted as WOFF2** with no Google Fonts CDN requests. |
| 2 | **Navbar & *Order Online* CTA** | Transparent overlay over Hero; CTA pill in header | Sticky `#4A0A0D`/95 bar + drawer; CTA pill in Hero | **Shared responsive `<Navbar />`**: desktop transparent overlay with header CTA (`lg+`); mobile/tablet sticky `#4A0A0D` bar + drawer with Hero CTA only (no CTA in mobile navbar). |
| 3 | **Social Media Icons** | `18px` outlined stroke icons in header | `16px` filled icons in header AND duplicated in drawer | **Consistent outlined (stroke) icons** in **Navbar and Footer only**; remove duplicate drawer social row. |
| 4 | **Color Palette & Surface Drift** | `#FAF6F0`, `#ECE3D2`, `#6E201E` + fade, `#9B7243` + fade, radial mahogany reviews, `#2B110E` footer, `#2C2421` ink | Shifted creams/browns, flat `#3B1713` reviews, no photo fade on Savor cards, `#200C0A` footer | **Unified Desktop palette across all devices**, preserving desktop Savor photo gradient-fade and radial reviews gradient, while retaining `#4A0A0D` for sticky mobile nav. |
| 5 | **Footer Sub-Label Color** | `#A6BCD9` (leftover slate-blue) | `#D4AF37` (metallic gold) | **Warm Candlelight Gold (`#E8C48E`)** across all devices. |
| 6 | **Hero Burmese Emblem** | Clickable `<a href="#events">` with `hover:scale-105` | Static non-interactive image | **Static decorative element** (`alt=""`, `aria-hidden="true"`); remove `#events` link and hover zoom. |
| 7 | **About Side Ornaments** | Present at `xl` (`1280px+`) | Absent | **Conditionally mount on all desktop viewports (`lg+` / `≥ 1024px`) via `useMediaQuery('(min-width: 1024px)')`**: `w-32 h-64` at `1024px–1279px` (`lg:px-16`), `xl:w-48 xl:h-80` at `≥ 1280px` (`xl:px-12`); unmounted on mobile/tablet (`< 1024px`) *(revised Step 10.6.7.5)*. |
| 8 | **Specials Section Name & Grid** | `BURMESE CLASSICS & SPECIALS`, 4-col static grid | `BURMESE CLASSICS & SPECIALS`, 2×2 static grid (`Mobile/DESIGN.md` mentioned carousel) | Standardized heading **`HOUSE SPECIALS & FAVORITES`**; **static grid** (4-col desktop / 2-col tablet / 2×2 mobile), **no v1 carousel**, built as a reusable data-driven React component. |
| 9 | **Testimonials Medallion Icon** | `96px` badge with generic house SVG | `64px` badge with classical temple SVG | **Custom owner-supplied Burmese cultural motif** inside responsive double-ringed medallion (`64px` → `80px` → `96px`). |
| 10 | **YouTube Video Section** | Live `<iframe>` in `#F5EFE6` bordered frame | Flat `#DFDCD7` gray placeholder boxes | **Click-to-load `youtube-nocookie.com` facade** inside `#F5EFE6` bordered Warm Parchment Frame across desktop, tablet, and mobile. |
| 11 | **Bottom Brand Banner Scrim** | No dark scrim over photo | `bg-[#2C1810]/20` overlay | **`#2B110E` dark fallback + protective dark scrim** across desktop, tablet, and mobile, tuned to final photo brightness. |
| 12 | **Mobile Text Sizes & Touch Targets** | `11px` header CTA; `800` faux-bold banner | `8.5px–11px` micro-text; `36px` hamburger; `16px` icon targets | **`12px` minimum project floor** for mobile micro-labels/CTAs, `14px–16px` body, `~44×44px` preferred touch targets, and `700` max serif weight. |

---

## H. Motion and Interaction Principles

**[Owner-Approved — Production]:**

- **Subtle, Editorial Interactions Only:**
  - Gentle color and opacity transitions (`150ms–250ms`, `ease-out`) on navigation links, footer links, and social icons.
  - Refined button hover and `:focus-visible` states (`200ms–300ms`), with subtle tactile feedback (`motion-safe:active:scale-[0.98]`) on CTA pills.
  - Restrained photographic hover zoom (`motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-700` inside `overflow-hidden`) on *Savor the Tradition* card photos and subtle hover elevation on interactive video facades/clickable publication links.
  - **No interactive hover motion on purely static decorative assets** (specifically removing hover scale from the static Hero Burmese emblem).
  - Smooth React-managed mobile navigation drawer open/close interaction (replacing raw DOM scripts from `Mobile/code.html`), supporting `Escape` dismissal, route/anchor dismissal, and automatic closure when resizing to `lg+`.
- **Strict Motion Boundaries (`AGENTS.md` §6):**
  - Do **not** introduce parallax scrolling, scroll-hijacking, autoplay video/carousels, intrusive pop-ups/modals, or gratuitous entrance bounce animations.
  - Do **not** add a separate dark mode theme toggle.
- **Reduced Motion Support (`prefers-reduced-motion`):**
  - Respect `@media (prefers-reduced-motion: reduce)` globally: disable smooth scrolling (`scroll-behavior: auto`), suppress hover scaling transforms, and collapse transition durations so motion-sensitive visitors experience clean, instant state changes.

---

## I. Accessibility and Usability

**Target Standard:** **WCAG 2.2 AA** (`AGENTS.md` §9).

> **Important Compliance Note:** This document defines accessibility design requirements and implementation targets. **The website is not yet WCAG 2.2 AA compliant**—formal contrast, keyboard, screen-reader, and responsive audits must be executed during implementation against the final supplied photographs, self-hosted fonts, and rendered DOM.

### 1. Approved Project Usability Guidelines vs. Formal WCAG 2.2 AA Requirements

| Area | Approved Project Guideline | Formal WCAG 2.2 AA Baseline & Distinction |
| :--- | :--- | :--- |
| **Mobile Text Size Floor** | Minimum **`12px` (`0.75rem`)** for mobile micro-labels, eyebrows, footer sub-labels, and CTAs; **`14px–16px`** (`0.875rem–1rem`) for mobile body copy, larger where appropriate. | **Project design guideline** (per `AGENTS.md` §6 to prevent tiny unreadable text), **not** a universal WCAG 2.2 AA minimum font-size rule. (WCAG 2.2 AA instead requires text resize up to 200% without loss of content/functionality and reflow at `320px` CSS width.) |
| **Interactive Touch Targets** | Target approximately **`44×44px`** interactive hit areas (via padding / `min-w-[44px] min-h-[44px]`) for the mobile hamburger button, CTA pills, drawer links, video play buttons, and social icons where practical without crowding narrow headers. | **Preferred usability target** (aligning with mobile platform ergonomics and WCAG AAA SC 2.5.5). **WCAG 2.2 AA SC 2.5.8 Target Size (Minimum)** requires at least **`24×24` CSS px** (with defined spacing, inline, and essential exceptions). Aiming for `~44×44px` exceeds the AA floor while keeping touch controls comfortable. |
| **Color & Non-Text Contrast** | Preserve `#9B7243` ochre baseline while permitting a darker functional surface/backdrop on `ORDER NOW`; enforce `#2B110E` fallbacks + protective dark scrims behind all Hero and Bottom Banner text; verify muted footer captions (`#C8B29E`). | **WCAG 2.2 AA SC 1.4.3 & SC 1.4.11:** ≥ **`4.5:1`** for normal text, ≥ **`3:1`** for large text (`≥ 24px` regular or `≥ 18.66px` bold), and ≥ **`3:1`** for relevant non-text UI components, borders, and focus indicators. Must be verified against final assets. |

### 2. Mandatory Implementation Accessibility Checklist

- **Keyboard Navigation & Focus Visibility:** Every interactive control (skip link, nav links, hamburger button, drawer links, CTA pills, social icons, YouTube play facade, footer links) must be keyboard operable with a clear `:focus-visible` indicator (`2px solid #E8C48E` with `2px` offset on dark surfaces; `2px solid #6E201E` with `2px` offset on light surfaces). Include a visually hidden **"Skip to main content"** link as the first focusable element.
- **Accessible Drawer & ARIA Semantics:** Use `<button type="button">` with `aria-expanded`, `aria-controls`, and descriptive `aria-label` for the mobile drawer toggle; manage focus cleanly when opening/closing and dismiss on `Escape`. Apply `aria-label` on `<nav>` landmarks and icon-only links, and `aria-labelledby` on major `<section>` landmarks.
- **Semantic HTML & Heading Hierarchy:** Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>` / `<blockquote>` / `<figcaption>`, and a single `<footer>` wrapping both footer tiers. Maintain a logical heading tree (`<h1>` → `<h2>` → `<h3>`, never skipping levels for styling). Remove all malformed export markup (`<table>` inside `<h2>`, empty `<p>` tags).
- **Image Accessibility:**
  - Informative food photos, logo, decorative typography graphics, and publication marks: concise, accurate `alt` text describing the actual content.
  - Purely decorative assets (Hero Burmese emblem, About side ornaments, Testimonials medallion motif, decorative star glyphs with accessible rating text, icon SVGs inside labeled links): `alt=""` and/or `aria-hidden="true"`.
- **Responsive Reflow & Overflow Prevention:** Verify all layouts down to **`320px`** viewport width with zero unintended horizontal scrolling (`overflow-x-clip`) and zero overlap between navbar controls and the centered logo.
- **Reduced Motion:** Honor `prefers-reduced-motion: reduce` across CSS transitions, hover transforms, and scrolling.

---

## J. Design Restrictions

1. **Preserve Approved Warm Heritage Editorial Identity:** Maintain the approved Warm Parchment, Soft Sand, Muted Rose Terracotta, Lacquer Burgundy, Deep Wine Burgundy, Burnished Ochre Gold, Warm Candlelight Gold, Soft Champagne, and Dark Espresso palette. Do not introduce unnecessary extra brand colors or drift into a generic restaurant template.
2. **No Dark Mode Toggle:** Do not add a user-togglable dark theme or `dark:` Tailwind utility variants; dark burgundy and espresso bands are permanent editorial sections.
3. **Approved Fonts Only, Self-Hosted:** Use only self-hosted WOFF2 `Cormorant Garamond` and `Montserrat`. Do not load `Playfair Display`, `Inter`, `Plus Jakarta Sans`, or Google Fonts CDN stylesheets in production.
4. **No Fabricated Brand Assets or Photography:** Never generate AI substitutes for the Burmese Harp logo, Burmese emblem, About ornaments, custom Burmese medallion motif, decorative typography artworks, restaurant premises, or actual dishes (`AGENTS.md` §5).
5. **Zero Leftover Template Artifacts:** Strip all remnants of `ART SPACE TRIDEVYATOE`, `The Local House`, Russian phone links (`+74951234567`), `#A6BCD9`, unrelated `alt` text, placeholder YouTube videos, malformed HTML, dead `href="#"` links, and unconfirmed *"Burmese Brunch"* phrasing.
6. **Zero Invented Business Facts (`AGENTS.md` §2 & §4):** Never publish unconfirmed address, phone number, hours, kitchen closing time, reservation policy, online ordering platforms/URLs, social URLs, press links, customer testimonials, menu PDF, dish prices, lunch special terms, or brunch claims without explicit owner confirmation.
7. **Stack & Scope Compliance:** Build with React (plain `.js`/`.jsx`), Vite, and Tailwind CSS v4 (`@theme` in CSS). Do not introduce TypeScript, Tailwind CSS v3 config files, carousel libraries, analytics/tracking scripts, or backend services without explicit owner approval.

---

## K. Implementation Architecture: Tailwind CSS v4 Mapping & Stitch Workflow

> **Documentation-Only Boundary:** This section defines the finalized CSS-first theme mapping and authorized development workflow for future implementation. **`src/index.css` and all source files remain untouched until implementation is authorized.**

### 1. Approved Tailwind CSS v4 Theme Mapping (`src/index.css` Blueprint)

```css
/* ==========================================================================
   Burmese Harp Website — Approved Tailwind CSS v4 Theme Mapping
   DOCUMENTATION ONLY: Do not apply until Asset Preparation & Implementation
   are authorized. Compatible with React (JS/JSX), Vite, and GitHub Pages.
   ========================================================================== */

@import "tailwindcss";

/* --------------------------------------------------------------------------
   Self-Hosted WOFF2 Font Declarations (Schematic — Populate After Asset Prep)
   Place verified .woff2 files in src/assets/fonts/ so Vite resolves and
   prefixes URLs automatically with the GitHub Pages `base` path.
   Load ONLY weights/styles required by the final typography audit.
   -------------------------------------------------------------------------- */
/*
@font-face {
  font-family: "Cormorant Garamond";
  src: url("./assets/fonts/cormorant-garamond/<regular-400>.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Cormorant Garamond";
  src: url("./assets/fonts/cormorant-garamond/<regular-400-italic>.woff2") format("woff2");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "Cormorant Garamond";
  src: url("./assets/fonts/cormorant-garamond/<medium-500>.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Cormorant Garamond";
  src: url("./assets/fonts/cormorant-garamond/<semibold-600>.woff2") format("woff2");
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Cormorant Garamond";
  src: url("./assets/fonts/cormorant-garamond/<bold-700>.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Montserrat";
  src: url("./assets/fonts/montserrat/<regular-400>.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Montserrat";
  src: url("./assets/fonts/montserrat/<medium-500>.woff2") format("woff2");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Montserrat";
  src: url("./assets/fonts/montserrat/<semibold-600>.woff2") format("woff2");
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Montserrat";
  src: url("./assets/fonts/montserrat/<bold-700>.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
*/

@theme {
  /* === Approved Core Surface Colors === */
  --color-parchment: #faf6f0;            /* Warm Parchment — primary light canvas */
  --color-sand: #ece3d2;                 /* Soft Sand — Savor the Tradition band */
  --color-rose-tint: #ecdbd2;            /* Muted Rose Terracotta — As Seen In & Videos */
  --color-video-frame: #f5efe6;          /* Warm Parchment Frame — video card enclosure */
  --color-pill-cream: #e7dec9;           /* Cream Pill — Order Online CTA default */
  --color-pill-cream-hover: #ded1b5;     /* Cream Pill Hover — Order Online CTA hover */
  --color-espresso: #2b110e;             /* Dark Espresso — footer, drawer, photo fallback */

  /* === Approved Core Brand & Accent Colors === */
  --color-lacquer-burgundy: #6e201e;     /* Lacquer Burgundy — Our Menu card & fade */
  --color-deep-wine: #4a0a0d;            /* Deep Wine Burgundy — sticky mobile navbar */
  --color-ochre-gold: #9b7243;           /* Burnished Ochre Gold — Order Online baseline (verify CTA contrast) */
  --color-terracotta: #a2482e;           /* Spiced Terracotta — light-surface eyebrows */
  --color-candlelight-gold: #e8c48e;     /* Warm Candlelight Gold — dark-surface accents, stars, footer sub-labels */
  --color-champagne: #f9e2c0;            /* Soft Champagne — dark-surface serif headings & hours */

  /* === Supporting Structural & Interactive Colors === */
  --color-lacquer-border: #581715;       /* Menu card border */
  --color-ochre-border: #835f35;         /* Order card border */
  --color-mahogany-center: #54221d;      /* Testimonials radial center & footer top border */
  --color-mahogany-outer: #351411;       /* Testimonials radial outer stop */
  --color-medallion-bg: #421614;         /* Testimonials medallion fill */
  --color-medallion-ring: #c89b66;       /* Testimonials medallion outer ring */
  --color-selection-bg: #732521;         /* Text selection highlight */
  --color-nav-hover: #fde68a;            /* Desktop overlay nav link hover & outline pill border tint */
  --color-cta-cream-ink: #fef3c7;        /* Hero eyebrow & outline pill default text */

  /* === Consolidated Ink / Text Colors === */
  --color-ink-primary: #2c2421;          /* Primary Ink — headings & primary copy on light surfaces */
  --color-ink-secondary: #44403c;        /* Body paragraphs & italic subtitles on light surfaces */
  --color-ink-editorial: #5a3f33;        /* As Seen In label on Muted Rose Terracotta */
  --color-ink-pill: #4a1e1a;             /* Dark CTA ink on Cream Pill */

  --color-light-primary: #fdf9f2;        /* Primary light headings, reviewer names, phone */
  --color-light-nav: #e7e5e4;            /* Desktop overlay nav links & social icons */
  --color-light-body: #e0cebc;           /* Testimonial quotes & footer body/links */
  --color-light-muted: #c8b29e;          /* Footer italic notes & copyright (verify contrast) */

  /* === Border & Hairline Colors === */
  --color-border-parchment: #ece2d0;     /* Parchment section & header hairlines */
  --color-border-sand: #dfd3be;          /* Soft Sand section top border */
  --color-border-rose: #dfcdc4;          /* Rose band top border */
  --color-rule-rose: #c5b0a4;            /* As Seen In flanking horizontal rules */
  --color-border-video: #d5c2aa;         /* Warm Parchment Frame border */
  --color-border-espresso: #401915;      /* Footer internal divider */

  /* === Approved Production Typography === */
  --font-serif: "Cormorant Garamond", Georgia, "Times New Roman", serif;
  --font-sans: "Montserrat", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

  /* === Approved Radii === */
  --radius-card-poster: 0.75rem;         /* 12px (rounded-xl) for House Specials & Favorites 4:5 cards */
  --radius-pill: 9999px;                 /* Pill CTAs */

  /* === Approved Shadows === */
  --shadow-cartouche: 0 8px 18px rgba(35, 10, 10, 0.16);
}

/* Non-theme composite gradients & accessibility baseline (reconciled through Step 10.6) */
:root {
  --gradient-reviews-bg: radial-gradient(circle at 50% 30%, #54221d 0%, #351411 100%);
  --gradient-hero-scrim: linear-gradient(180deg, rgba(43, 17, 14, 0.62) 0%, rgba(43, 17, 14, 0.58) 48%, rgba(43, 17, 14, 0.76) 100%);
  --gradient-menu-card-fade: linear-gradient(to top, #6e201e 0%, transparent 55%, rgba(0, 0, 0, 0.3) 100%);
  --gradient-order-card-fade: linear-gradient(to top, #9b7243 0%, transparent 55%, rgba(0, 0, 0, 0.3) 100%);
  --gradient-banner-scrim: linear-gradient(to bottom, rgba(43, 17, 14, 0.48), rgba(43, 17, 14, 0.62));
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Reduced-Motion Implementation Requirement:**

Reducing animation and transition durations alone does not prevent transform-based movement. Apply Tailwind CSS v4 `motion-safe:` variants to non-essential hover scaling and transform-based animations.

Recommended utility classes:

`motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-700`

Avoid unconditional hover scaling where reduced-motion support is required. Visitors who enable `prefers-reduced-motion: reduce` must not experience non-essential image scaling, decorative movement, or transform-based animations. Preserve accessible focus indicators and essential interaction feedback.


### 2. Authorized Stitch Skills & Implementation Workflow

When website implementation is authorized, follow this workflow:

1. **Reference Inputs:**
   - Treat this finalized **`DESIGN.md`** as the authoritative visual and responsive specification.
   - Follow **`AGENTS.md`** for project-wide stack, content accuracy, accessibility, security, and beginner-friendly workflow rules.
   - Use the authorized local Desktop and Mobile Stitch exports in `D:\Burmese Harp Inc\Website Design References` as visual and structural references. **Do not require live Stitch MCP downloads** when the local exports are sufficient.
2. **Using Installed Stitch Skills Appropriately:**
   - Relevant installed skills (such as `design-md` and `stitch::react-components`) may be consulted for modular component decomposition, data decoupling, and semantic design organization.
   - **Mandatory Project Adaptations:** Where a generic Stitch skill template prescribes TypeScript (`.tsx` / `Props` interfaces), React Router multi-page wiring, mandatory `dark:` classes, or mandatory live MCP downloads, **override those conventions** to match `AGENTS.md` and this `DESIGN.md`:
     - Write clean **plain JavaScript and JSX** (`.js` / `.jsx`)—do **not** introduce TypeScript solely because a skill example uses it.
     - Do **not** add `dark:` mode variants.
     - Do **not** blindly copy exported Stitch HTML into JSX; rebuild every band using small, clean, reusable, semantic React components with centralized data modules (`src/data/`).
3. **Asset & Hosting Discipline:**
   - Never reference temporary external Stitch image URLs (`lh3.googleusercontent.com/aida-public/...`) in production code.
   - Preserve original owner-approved brand assets and optimize photography appropriately during asset preparation.
   - Ensure all local asset paths (images, self-hosted WOFF2 fonts, optional Menu PDF) work cleanly with Vite builds and GitHub Pages subpath deployment (`base` configuration).

---

## L. Final Design Status, Asset Requirements, Content Verification & Validation

### 1. Approved Design Decisions (Finalized & Locked)

All 13 visual and UX design decisions have been approved by the project owner and are no longer open questions:

- [x] **1. Typography Pairing & Self-Hosted WOFF2 Font Hosting:** Unified `Cormorant Garamond` (display/serif) + `Montserrat` (body/UI) across all devices, served via self-hosted WOFF2 files with verified licenses, `font-display: swap`, minimal weight inventory, and zero Google Fonts CDN dependency. (`Playfair Display`, `Inter`, and `Plus Jakarta Sans` excluded from production.)
- [x] **2. Unified Color System & Contrast Policy:** Desktop Stitch palette unified across desktop, tablet, and mobile; desktop photo gradient-fade applied to *Our Menu* and *Order Online* cards on all viewports; radial gradient preserved on Testimonials; `#E8C48E` replaces `#A6BCD9` for footer sub-labels; `#4A0A0D` retained for sticky mobile navbar; accessibility-related contrast adjustments approved for the ochre card where needed.
- [x] **3. Desktop Overlay Navbar & Shared Architecture:** Transparent overlay navbar over Hero (`lg+`) with left links, independently centered logo, and right *Order Online* CTA + outlined social icons, built in one shared responsive navigation component.
- [x] **4. Mobile Sticky Navbar, Drawer & Hero CTA:** Sticky `#4A0A0D` navbar below `lg` with left hamburger toggle, centered logo, right outlined social icons, React collapsible drawer, and *Order Online* CTA inside the Hero only (no extra CTA pill inside the mobile navbar).
- [x] **5. Social Media Icons:** Consistent outlined (stroke) Facebook and Instagram icons placed in the **Navbar** and **Footer** only; duplicate social row removed from the mobile navigation drawer.
- [x] **6. Hero Decorative Burmese Emblem:** Static decorative element (`alt=""`, `aria-hidden="true"`) preserving overlapping position and original artwork; `#events` link and interactive hover zoom removed.
- [x] **7. Restaurant Introduction & Side Ornaments (Reconciled Step 10.6.7.5):** About section side ornaments conditionally mounted on all desktop viewports (`≥ 1024px`) via `useMediaQuery('(min-width: 1024px)')` (`w-32 h-64` at `1024px–1279px` with `lg:px-16`; `xl:w-48 xl:h-80` at `≥ 1280px` with `xl:px-12`) and unmounted below `1024px`; Warm Ink (`#2C2421`) heading confirmed. *(Also reconciled in Step 10.5.7.5: finalized Hero `--gradient-hero-scrim` `0.62 / 0.58 / 0.76` and removed redundant HTML `BURMESE` background typography since `hero-background.webp` already contains it.)*
- [x] **8. House Specials & Favorites:** Standardized heading `HOUSE SPECIALS & FAVORITES`; static grid (4-col desktop, 2-col tablet, 2×2 mobile) with `4:5` rounded cards; **no v1 carousel**; built as a reusable, data-driven React component.
- [x] **9. Customer Testimonials & Custom Burmese Medallion:** Deep mahogany radial gradient, `Loved by Our Community` heading, 3-col desktop / stacked mobile layout, and a **custom owner-supplied Burmese cultural motif** medallion (replacing exported house/temple SVGs).
- [x] **10. Accessibility & Usability Standards:** WCAG 2.2 AA target; approved `12px` mobile micro-label/CTA project floor and `14px–16px` mobile body sizing; `~44×44px` preferred touch targets (distinguished from WCAG 2.2 AA `24×24px` minimum); keyboard focus visibility, ARIA, semantic HTML, `320px` reflow, and reduced motion.
- [x] **11. Bottom Brand Banner:** Full-width photographic banner with `#2B110E` dark fallback and protective dark scrim across desktop, tablet, and mobile, using `700` max serif weight.
- [x] **12. YouTube Video Integration:** Two `16:9` click-to-load `youtube-nocookie.com` embeds inside Warm Parchment Frames (`#F5EFE6`), rendering lightweight thumbnail facades with accessible play buttons before user interaction.
- [x] **13. Motion, Interaction & No Dark Mode:** Subtle editorial hover/focus transitions, `prefers-reduced-motion` support, no parallax/scroll hijacking/autoplay/pop-ups, and no separate dark mode toggle.

### 2. Outstanding Asset Requirements (Asset Preparation Phase)

Do not begin full implementation until required local assets are prepared and verified (Section E tracks full usage details):

- [ ] **Original Burmese Harp logo** *(confirmed requirement — transparent SVG or high-res PNG for dark backgrounds)*.
- [ ] **Approved Hero background photograph** *(confirmed requirement — high-res; confirm subject & mobile crop)*.
- [ ] **Original decorative Burmese emblem** *(confirmed requirement — transparent SVG/PNG)*.
- [ ] **Two About section side ornaments** *(confirmed requirement — original artwork; verify dimensions & crop on receipt)*.
- [ ] ***Our Menu* card photograph** *(confirmed requirement — approved food/menu photo)*.
- [ ] ***Order Online* card photograph** *(confirmed requirement — approved food/takeout photo)*.
- [ ] **Three decorative typography artworks** *(confirmed requirement — original transparent SVG/PNG files)*.
- [ ] **Four initial `4:5` promotional graphics** for *House Specials & Favorites* *(confirmed requirement — exact dish selection pending content confirmation)*.
- [ ] **Three publication logos** (Eater, Hell Gate, CitiTour NY) *(pending press/logo usage confirmation)*.
- [ ] **Custom Burmese cultural motif** for the Testimonials medallion *(confirmed requirement — original artwork to be supplied)*.
- [ ] **Bottom banner background photograph** *(confirmed requirement — high-res atmospheric photo/texture)*.
- [ ] **Self-hosted WOFF2 font files & SIL OFL license files** for `Cormorant Garamond` and `Montserrat` *(confirmed requirement — finalize exact weight inventory during asset prep)*.
- [ ] **Menu PDF** *(pending confirmation of Menu PDF workflow and finalized prices)*.
- [ ] **Favicon & website metadata imagery** *(confirmed requirement — derived from original brand mark)*.
- [ ] **Social sharing image (`og:image`)** *(confirmed requirement — derived from approved photography/branding)*.
- [ ] **Approved video thumbnail assets, if needed** *(pending confirmation of the 2 YouTube videos)*.

### 3. Pending Business and Content Verification (`AGENTS.md` §2, §3, §4, §10)

Approval of the visual design system does **not** confirm any of the following business facts. Every item below remains pending explicit owner confirmation before publication:

- [ ] **Official restaurant address** *(verify whether `8510 4th Avenue, Brooklyn, NY 11209` from exports is exact)*.
- [ ] **Official phone number** *(verify whether `(347) 517-4225` is exact; never use export's Russian `tel:+74951234567`)*.
- [ ] **Current opening hours** *(verify `Monday – Sunday, 11:30 AM – 8:30 PM` from exports)*.
- [ ] **Kitchen closing time** *(verify `Kitchen closes at 8:00 PM` from exports)*.
- [ ] **Walk-in and reservation policy wording** *(verify `Walk-ins & reservations welcome.` from exports)*.
- [ ] **Exact online ordering platforms and URLs** *(verify whether Toast, Fantuan, or other providers are active and supply exact URLs)*.
- [ ] **Official Facebook and Instagram URLs**.
- [ ] **Final navigation link labels and destinations** *(confirm exact top-nav and footer-nav labels and anchor/page targets)*.
- [ ] **Final Menu PDF** *(confirm current dishes, spelling, descriptions, dietary/allergen status, and prices)*.
- [ ] **Actual YouTube video URLs and titles** *(confirm the 2 videos to embed, or confirm if video count changes)*.
- [ ] **Publication article URLs and logo usage** *(confirm authorization for Eater, Hell Gate, and CitiTour NY logos and whether they link to articles)*.
- [ ] **Customer testimonial accuracy and permission** *(confirm permission to publish Sandy Dai, Yan Aung, and Israel Santana reviews and verify spelling such as `Falooda` vs. `Faluda`)*.
- [ ] **Final promotional dish selection** for the 4 *House Specials & Favorites* cards.
- [ ] **Current lunch special availability and pricing** *(reconfirm the previously supplied `$13.99`, `11:30 AM–4:00 PM` daily Lunch Special eligibility and wording from `AGENTS.md` §4 before displaying)*.
- [ ] **Burmese Brunch availability** *(confirm whether brunch is offered; remove unconfirmed *"Burmese Brunch"* wording unless explicitly approved)*.
- [ ] **Final Privacy Policy requirements** *(confirm whether a Privacy Policy page/link is needed for v1)*.
- [ ] **Whether Terms & Conditions are necessary for version one** *(do not publish dead `href="#"` legal links)*.

### 4. Implementation-Stage Visual and Accessibility Validation

Owner-confirmed **development preview** browser checks have been completed for **Steps 10.4–10.6** (Navbar, Hero photograph/scrim/emblem, and About conditional ornaments/typography). However, the production build currently renders the neutral `ProductionFoundationShell`, and **the complete website has not yet achieved WCAG 2.2 AA compliance or finished integrated production testing**. The following checks remain pending across remaining sections (Steps 10.7–10.12) and full integrated production validation:

- [ ] **Photographic Crops & Focal Points:** Verify remaining sections' crops (*Our Menu* card, *Order Online* card, *House Specials & Favorites* `4:5` cards, and Bottom Brand Banner) and re-verify integrated Hero crops across `320px`, `390px`, `768px`, `1024px`, and `1280px+` in production integration.
- [ ] **Ornament Silhouettes & Text Clearance:** Verify the custom Burmese testimonials medallion (Step 10.11) and re-verify Hero emblem and desktop (`1024px+` / `1280px+`) About side ornament clearance in the integrated production homepage.
- [ ] **Self-Hosted Font Metrics & Loading:** Verify rendered `Cormorant Garamond` and `Montserrat` line breaks across remaining sections and verify GitHub Pages subpath asset loading in final production builds with zero external font requests.
- [ ] **WCAG 2.2 AA Contrast Verification:** Complete rendered contrast verification across all remaining sections and the integrated production homepage—especially Burnished Ochre Gold (`#9B7243`) with `ORDER NOW` text, Bottom Brand Banner scrim, muted footer captions (`#C8B29E` on `#2B110E`), and all `:focus-visible` states. *(Hero scrim contrast was checked in Step 10.5 dev preview; full site compliance remains pending.)*
- [ ] **Keyboard, Screen-Reader & Mobile Reflow Testing:** Complete end-to-end keyboard traversal, screen-reader audit, click-to-load YouTube facade activation, `prefers-reduced-motion`, touch target spacing, and `320px` reflow on the fully integrated production homepage and target browsers/devices.
