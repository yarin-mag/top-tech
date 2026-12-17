# Top-Tech Dental Lab — Stitch Redesign & CRA-to-Vite Migration Design

## Intent & Why
Redesign `top-tech` (`https://www.top-tech-lab.net`) using the approved Google Stitch design system (`stitch_modern_tech_lab_redesign.zip`) to present a warm, accessible, clinical-grade Hebrew RTL experience for patients and dental clinics in Rehovot, while migrating off deprecated `react-scripts` (Create React App) to Vite to permanently eliminate `webpack-dev-middleware` (`CVE-2026-76844` / `GHSA-g84c-rxfj-3j2c`).

## Goals
- Eliminate `react-scripts` and `webpack-dev-middleware` (`CVE-2026-76844`) by migrating build/dev/test tooling to **Vite + TypeScript + compiled Tailwind CSS v3 + Vitest**.
- Implement the complete Stitch **Top-Tech Dental Lab** design system (`#0037B0` cobalt primary, `#006A61` clinical teal secondary, porcelain surface tiers, `Rubik` + `Noto Sans Hebrew` + `Material Symbols Outlined`, `48px` min touch targets, `dir="rtl"`).
- Merge Stitch's Desktop (`1280px`) and Mobile (`390px`) screens into a single responsive React component tree.
- Preserve all real business links (`https://wa.me/972544933286`, `tel:+972544933286`, `https://m.me/elimagdaci`, `https://waze.com/ul/hsv8v2neyu`), multi-app navigation modal (Waze, Google Maps, Apple Maps, Moovit), static SEO (`LocalBusiness` + `MedicalOrganization` + `WebSite` JSON-LD, OG/Twitter/Geo tags, `CNAME`, `robots.txt`, `sitemap.xml`, `llms.txt`), and GitHub Pages `build/` deployment.

## Non-Goals & Anti-Goals
- Multi-page routing or backend server dependencies (site remains a fast static SPA deployed to GitHub Pages).
- Runtime Tailwind CDN (`cdn.tailwindcss.com`) — anti-goal due to FOUC and Core Web Vitals degradation.
- Bidi reversal of phone numbers, hours, or metrics (`054-493-3286` and `08:00-18:00` must always render `dir="ltr"` + `tabular-nums`).

## Constraints
- Build output directory must remain `./build` so `gh-pages -d build` and `.github/workflows/deploy.yml` (`publish_dir: ./build`, Node bumped `18` → `22`) work seamlessly.
- Static SEO tags and JSON-LD must live directly in root `index.html` (no `%PUBLIC_URL%` placeholders left unresolved).
- Hero lab photo (`image_1.png`, 1.4 MB) must be compressed/converted to WebP (`public/images/hero-lab.webp`) for fast mobile LCP.

## Approaches Considered
1. **Vite + React 19 + TypeScript + compiled Tailwind CSS v3 (Approved):** Compiles Stitch tokens into purged static CSS, unifies mobile + desktop layouts responsively, maps `light-*` tokens via CSS variables so the accessibility high-contrast toggle switches cleanly to Stitch's `dark-*` palette, and removes `webpack-dev-middleware` completely.
2. **Keep `react-scripts` + npm `overrides` for `webpack-dev-middleware@^7.4.6`:** Rejected — forces incompatible major middleware version into `webpack-dev-server@4` and leaves ~1,300 deprecated CRA packages.
3. **Use Stitch's raw static HTML + `cdn.tailwindcss.com`:** Rejected — ships unpurged runtime JS Tailwind compiler, causes layout flash, and loses React component modularity/modals.

## Decisions & Builder Calls
- **Real Facebook & Waze Links:** Replace Stitch's `https://m.me/` placeholder with `https://m.me/elimagdaci` and wire all location/directions triggers (`בית הפועלים 6, רחובות` hero badge, mobile `ניווט למעבדה` CTA, contact `מיקום` card) to smart mobile navigation / restyled `NavigationModal` (Waze, Google Maps, Apple Maps, Moovit).
- **Working High-Contrast Toggle:** Wire `ניגודיות גבוהה` in `AccessibilityToolbar` to toggle `html.dark`, backed by CSS custom properties using Stitch's `dark-*` color tokens (`#111415` surface, `#B7C4FF` primary, `#6BD8CB` secondary, `#E1E2E4` text).
- **Accessibility Statement (`הצהרת נגישות`):** Combine Stitch's `ת"י 5568 ברמת AA` copy with the detailed WCAG 2.1 AA sections from existing `AccessibilityModal.tsx`, with full keyboard `Escape` handling and focus restoration.
