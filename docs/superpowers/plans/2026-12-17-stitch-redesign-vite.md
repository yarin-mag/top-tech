# Top-Tech Stitch Redesign & Vite Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate `top-tech` from Create React App (`react-scripts`) to Vite + compiled Tailwind CSS v3 + Vitest (eliminating `CVE-2026-76844` in `webpack-dev-middleware`) and implement the responsive Hebrew RTL Stitch redesign while preserving all SEO, accessibility, and navigation capabilities.

**Architecture:** Single-page React 19 + TypeScript app built with Vite (`outDir: 'build'`) and Tailwind CSS v3 configured with Stitch design tokens mapped through CSS custom properties (`:root` light tokens, `html.dark` high-contrast tokens). Static SEO meta tags and JSON-LD structured data live in root `index.html`; responsive components merge Stitch's `390px` mobile and `1280px` desktop layouts.

**Tech Stack:** React 19, TypeScript 5, Vite 6, `@vitejs/plugin-react`, Tailwind CSS 3.4 (`@tailwindcss/forms`), Vitest + React Testing Library (`jsdom`).

**Spec:** `docs/superpowers/specs/2026-12-17-stitch-redesign-vite-design.md`

## Global Constraints
- `webpack-dev-middleware` and `react-scripts` must be completely absent from `package.json` and `package-lock.json`.
- Production output directory must be `build/` (`vite.config.ts` `build.outDir = 'build'`) and `.github/workflows/deploy.yml` must use `node-version: '22'`.
- Root `<html lang="he" dir="rtl">` must retain static SEO meta tags, Open Graph, Twitter Card, Geo tags, and both JSON-LD blocks (`LocalBusiness`/`MedicalOrganization` + `WebSite`) with zero unresolved `%PUBLIC_URL%` strings.
- All phone numbers (`054-493-3286`), hours (`08:00-18:00`), and numeric trust metrics (`40+`, `10,000+`) must render with `dir="ltr"` and `tabular-nums`.
- Interactive controls must meet `48px` minimum touch target height (`min-h-[48px]` or `w-[48px] h-[48px]`) and expose visible focus rings.
- Real business URLs: WhatsApp `https://wa.me/972544933286`, Tel `tel:+972544933286`, Facebook Messenger `https://m.me/elimagdaci`, Waze `https://waze.com/ul/hsv8v2neyu`.

## Review Focus
1. `localStorage` throws `SecurityError` (private browsing / blocked storage) when toggling accessibility controls → toolbar still toggles classes on `document.documentElement` and updates `aria-pressed` without crashing.
2. Submitting empty or whitespace-only message in `WhatsAppWidget` quick-chat form → falls back to encoded default Hebrew greeting `שלום, אשמח לייעוץ לגבי תותבות שיניים` instead of opening `?text=`.
3. Pressing `Escape` while `AccessibilityModal`, `NavigationModal`, or `WhatsAppWidget` drawer is open → closes active overlay and restores focus to its trigger button.
4. RTL bidi rendering of phone numbers (`054-493-3286`) and hours (`08:00-18:00`) → every instance has `dir="ltr"` and `tabular-nums` so numbers never flip direction.
5. Production `build/` artifacts → `build/index.html` contains static JSON-LD + zero `%PUBLIC_URL%` tokens, `build/images/hero-lab.webp` exists (<250 KB), and `build/CNAME`, `build/robots.txt`, `build/sitemap.xml`, `build/llms.txt` are copied intact.

---

### Task 1: Migrate Tooling from `react-scripts` to Vite + Tailwind CSS v3 + Vitest & Optimize Hero Image

**Files:**
- Modify: `package.json`
- Modify: `tsconfig.json`
- Modify: `.github/workflows/deploy.yml`
- Create: `vite.config.ts`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `index.html` (migrated from `public/index.html`, then delete `public/index.html`)
- Create: `src/main.tsx` (migrated from `src/index.tsx`, then delete `src/index.tsx` and `src/react-app-env.d.ts`)
- Create: `src/vite-env.d.ts`
- Create: `src/setupTests.ts`
- Modify: `src/index.css`
- Create: `public/images/hero-lab.webp`
- Test: `src/__tests__/buildAndSeo.test.ts`

**Interfaces:**
- Produces:
  - Tailwind utility classes matching Stitch tokens: `bg-light-primary`, `bg-light-secondary`, `bg-light-surface`, `bg-light-surface-container-lowest`, `bg-light-surface-container-low`, `bg-light-surface-container`, `bg-light-surface-container-high`, `bg-light-surface-variant`, `text-light-on-surface`, `text-light-on-surface-variant`, `text-light-on-primary`, `text-light-on-secondary`, `bg-light-secondary-container`, `text-light-on-secondary-container`, `border-light-outline`, `border-light-outline-variant`, spacing `gutter-xs`..`gutter-xl`, `section`, `section-lg`, `page-margin`, typography `font-display`, `font-headline`, `font-body`, `font-label`, `text-display-lg`, `text-display-lg-mobile`, `text-headline-lg`, `text-headline-lg-mobile`, `text-headline-md`, `text-title-lg`, `text-title-md`, `text-body-lg`, `text-body-md`, `text-label-lg`, `text-label-md`, `text-label-sm`.
  - CSS custom properties on `:root` (Stitch `light-*` hex values) overridden on `html.dark` (Stitch `dark-*` hex values), plus `html.a11y-large-text`, `html.a11y-highlight-links`, and `@media (prefers-reduced-motion: reduce)`.
  - Static asset `/images/hero-lab.webp` (<250 KB) converted from Stitch `desktop/images/image_1.png`.

- [ ] **Step 1: Replace `react-scripts` dependencies with Vite, Tailwind v3, and Vitest in `package.json`, add `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `tsconfig.json`, `src/vite-env.d.ts`, `src/setupTests.ts`, and update `.github/workflows/deploy.yml` Node to `'22'`**

Install packages via `npm install` (removing `react-scripts` from `node_modules` and `package-lock.json`). Configure `vite.config.ts` with `build: { outDir: 'build' }` and `test: { environment: 'jsdom', setupFiles: './src/setupTests.ts', globals: true }`.

- [ ] **Step 2: Move `public/index.html` to root `index.html`, convert `src/index.tsx` → `src/main.tsx`, wire Stitch tokens & CSS vars in `src/index.css`, and generate compressed `public/images/hero-lab.webp`**

In root `index.html`: replace `%PUBLIC_URL%/` with `/`, set `<meta name="theme-color" content="#0037B0" />`, load Google Fonts (`Rubik:wght@600;700`, `Noto Sans Hebrew:wght@400;500;600`, `Material Symbols Outlined`), keep all meta/OG/Twitter/Geo/JSON-LD blocks intact, and mount `/src/main.tsx`. Convert Stitch's `image_1.png` to `public/images/hero-lab.webp` (max width `1200px`, quality `82`, <250 KB).

- [ ] **Step 3: Write `src/__tests__/buildAndSeo.test.ts` verifying root `index.html` SEO integrity, zero `%PUBLIC_URL%`, hero image asset size, and zero `webpack-dev-middleware` in `package-lock.json`**

```ts
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Vite migration, security remediation & static SEO', () => {
  const root = process.cwd();

  it('removes react-scripts and webpack-dev-middleware from lockfile', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    const lock = fs.readFileSync(path.join(root, 'package-lock.json'), 'utf8');
    expect(pkg.dependencies?.['react-scripts']).toBeUndefined();
    expect(pkg.devDependencies?.['react-scripts']).toBeUndefined();
    expect(lock).not.toContain('"webpack-dev-middleware"');
  });

  it('preserves Hebrew RTL, static JSON-LD, Fonts, and resolves all %PUBLIC_URL% placeholders in root index.html', () => {
    const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    expect(html).toContain('lang="he" dir="rtl"');
    expect(html).not.toContain('%PUBLIC_URL%');
    expect(html).toContain('"@type": ["LocalBusiness", "MedicalOrganization"]');
    expect(html).toContain('https://www.top-tech-lab.net');
    expect(html).toContain('Rubik');
    expect(html).toContain('Noto+Sans+Hebrew');
    expect(html).toContain('Material+Symbols+Outlined');
  });

  it('includes optimized hero-lab.webp under 250KB and preserves public SEO files', () => {
    const heroStat = fs.statSync(path.join(root, 'public/images/hero-lab.webp'));
    expect(heroStat.size).toBeGreaterThan(5_000);
    expect(heroStat.size).toBeLessThan(250_000);
    for (const file of ['CNAME', 'robots.txt', 'sitemap.xml', 'llms.txt']) {
      expect(fs.existsSync(path.join(root, 'public', file))).toBe(true);
    }
  });
});
```

- [ ] **Step 4: Run tests, security check, and initial Vite production build**

Run: `npm test; npm ls webpack-dev-middleware; npm run build`
Expected: `buildAndSeo.test.ts` PASS, `npm ls webpack-dev-middleware` shows `(empty)`, `npm run build` exits `0` and produces `build/index.html`.

---

### Task 2: Structured Domain Constants, Accessibility Toolbar & Sticky Responsive Header

**Files:**
- Modify: `src/data/constants.ts`
- Create: `src/components/AccessibilityToolbar.tsx`
- Modify: `src/components/Header.tsx`
- Test: `src/__tests__/headerAndA11y.test.tsx`

**Interfaces:**
- Produces:
  - `src/data/constants.ts`:
    - `contactInfo`: `{ phone: '+972544933286', phoneDisplay: '054-493-3286', whatsapp: 'https://wa.me/972544933286', facebook: 'https://m.me/elimagdaci', waze: 'https://waze.com/ul/hsv8v2neyu', address: 'בית הפועלים 6, רחובות', hours: '08:00-18:00', hoursLabel: "א'-ה' 8:00-18:00", coordinates: { lat: 31.89738, lng: 34.81021 } }`
    - `services`: `Array<{ step: number; badge: string; title: string; description: string }>` (3 items matching Stitch copy)
    - `whyUsItems`: `Array<{ icon: string; title: string; description: string }>` (4 items: `workspace_premium`, `bolt`, `precision_manufacturing`, `location_on`)
    - `testimonials`: `Array<{ name: string; initial: string; text: string; rating: number }>` (`פ`, `ע`, `א`)
    - `stats`: `Array<{ number: string; label: string }>` (`40+`, `10,000+`)
    - `whatsappTopics`: `Array<{ label: string; message: string }>` (3 quick chips from Stitch)
    - `companyInfo` & `seoContent` (preserved)
  - `AccessibilityToolbar` props: `{ isOpen: boolean }` — renders skip-link (`#main-content`, `דלג לתוכן המרכזי`) + collapsible `#a11y-panel` (`role="region"`, `aria-label="אפשרויות נגישות"`) with `הגדל טקסט` (`html.a11y-large-text`), `ניגודיות גבוהה` (`html.dark`), `הדגש קישורים` (`html.a11y-highlight-links`), and `איפוס`, safely reading/writing `localStorage` inside `try/catch`.
  - `Header` props: `{ isA11yOpen: boolean; onToggleA11y: () => void }`.

- [ ] **Step 1: Write failing tests in `src/__tests__/headerAndA11y.test.tsx`**

Test:
1. Clicking header accessibility toggle (`פתח תפריט נגישות`) updates `aria-expanded` and reveals `#a11y-panel`.
2. Toggling `הגדל טקסט`, `ניגודיות גבוהה`, `הדגש קישורים`, and `איפוס` toggles `a11y-large-text`, `dark`, and `a11y-highlight-links` on `document.documentElement` and updates `aria-pressed`.
3. When `localStorage.setItem` / `getItem` throws `SecurityError`, toggling controls still mutates `document.documentElement.classList` without throwing (Review Focus #1).
4. Header phone display `054-493-3286` renders with `dir="ltr"` and `tabular-nums` (Review Focus #4).

- [ ] **Step 2: Run `npm test` to verify failure**

Run: `npx vitest run src/__tests__/headerAndA11y.test.tsx`
Expected: FAIL (`AccessibilityToolbar` missing / old `Header` signature).

- [ ] **Step 3: Implement `src/data/constants.ts`, `src/components/AccessibilityToolbar.tsx`, and responsive Stitch `src/components/Header.tsx`**

Match Stitch mobile slim header (`<lg`: dentistry icon, `טופ-טק מעבדת שיניים` / `מעבדת שיניים טופ-טק`, `בית הפועלים 6, רחובות`, `48x48` a11y button + `48x48` call button) and desktop header (`lg:`: nav links `#services`, `#why-us`, `#testimonials`, `#contact`, `48x48` a11y button, WhatsApp pill, `054-493-3286` call pill).

- [ ] **Step 4: Run `npx vitest run src/__tests__/headerAndA11y.test.tsx` to verify PASS**

Run: `npx vitest run src/__tests__/headerAndA11y.test.tsx`
Expected: PASS.

---

### Task 3: Responsive Stitch Sections (`HeroSection`, `ServicesSection`, `WhyUsSection`, `TestimonialsSection`, `ContactSection`) & Restyled `NavigationModal`

**Files:**
- Modify: `src/components/HeroSection.tsx`
- Modify: `src/components/ServicesSection.tsx`
- Create: `src/components/WhyUsSection.tsx` (delete obsolete `src/components/SEOContent.tsx` and `src/components/StatsSection.tsx`)
- Modify: `src/components/TestimonialsSection.tsx`
- Modify: `src/components/ContactSection.tsx`
- Modify: `src/components/NavigationModal.tsx`
- Test: `src/__tests__/sectionsAndNavigation.test.tsx`

**Interfaces:**
- Consumes: `contactInfo`, `services`, `whyUsItems`, `testimonials`, `stats` from `src/data/constants.ts`; `getNavigationOptions`, `openSmartNavigation` from `src/utils/navigation.ts`.
- Produces:
  - `HeroSection` props: `{ onOpenLocation: () => void }` — renders Stitch photo (`/images/hero-lab.webp`), location badge button (`בית הפועלים 6, רחובות`), H1 `החיוך שלך הוא המומחיות שלנו`, WhatsApp + Call + mobile `ניווט למעבדה` CTAs, and trust metrics (`40+`, `10,000+`, desktop `08:00-18:00`) all with `dir="ltr"` + `tabular-nums`.
  - `ServicesSection`, `WhyUsSection`, `TestimonialsSection`: stateless responsive Stitch sections (`#services`, `#why-us`, `#testimonials`).
  - `ContactSection` props: `{ onOpenLocation: () => void }` — 4 interactive Stitch cards: Tel (`054-493-3286`), WhatsApp, Facebook Messenger (`https://m.me/elimagdaci`), and Location (`בית הפועלים 6, רחובות`, triggers `onOpenLocation`).
  - `NavigationModal` props: `{ isOpen: boolean; onClose: () => void; address: string }` — Stitch-styled dialog (`role="dialog"`, `aria-modal="true"`) with Waze, Google Maps, Apple Maps, Moovit options, `Escape` handler, backdrop close, and focus restoration to opener.

- [ ] **Step 1: Write failing tests in `src/__tests__/sectionsAndNavigation.test.tsx`**

Test:
1. Hero renders `/images/hero-lab.webp`, headline `החיוך שלך הוא המומחיות שלנו`, and `dir="ltr"` on `40+`, `10,000+`, `08:00-18:00` (Review Focus #4).
2. Services renders numbered badges `1`, `2`, `3` and turnaround badges `באותו היום`, `תוך חצי שעה`, `במקום`.
3. Contact renders real Messenger URL `https://m.me/elimagdaci` (not placeholder `https://m.me/`), WhatsApp `https://wa.me/972544933286`, and `dir="ltr"` phone `054-493-3286`.
4. Clicking location badge / `מיקום` opens `NavigationModal` containing `Waze`, `Google Maps`, `Apple Maps`, `Moovit`, and pressing `Escape` closes it and restores focus (Review Focus #3).

- [ ] **Step 2: Run `npx vitest run src/__tests__/sectionsAndNavigation.test.tsx` to verify failure**

Run: `npx vitest run src/__tests__/sectionsAndNavigation.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `HeroSection`, `ServicesSection`, `WhyUsSection`, `TestimonialsSection`, `ContactSection`, and Stitch-styled `NavigationModal`; remove `SEOContent.tsx` and `StatsSection.tsx`**

Follow Stitch layout tokens (`rounded-xl` hero image card, `rounded-full` pill buttons with `min-h-[48px]`, `rounded-lg` elevated surface cards, `Material Symbols Outlined` icons).

- [ ] **Step 4: Run `npx vitest run src/__tests__/sectionsAndNavigation.test.tsx` to verify PASS**

Run: `npx vitest run src/__tests__/sectionsAndNavigation.test.tsx`
Expected: PASS.

---

### Task 4: Footer, Restyled `AccessibilityModal`, Floating `WhatsAppWidget`, Page Assembly (`Home.tsx`) & End-to-End Verification

**Files:**
- Modify: `src/components/Footer.tsx`
- Modify: `src/components/AccessibilityModal.tsx`
- Create: `src/components/WhatsAppWidget.tsx`
- Modify: `src/pages/Home.tsx`
- Modify: `src/App.tsx`
- Test: `src/__tests__/homeIntegration.test.tsx`

**Interfaces:**
- Consumes: Task 2 & Task 3 components + `whatsappTopics`, `contactInfo`, `companyInfo` from `src/data/constants.ts`.
- Produces:
  - `WhatsAppWidget`: floating bottom-left (`fixed bottom-4 left-4 lg:bottom-6 lg:left-6 z-40`) quick-chat toggle (`צ'אט מהיר` on desktop, `56x56` icon circle on mobile) + dialog with 3 topic chips, text input, `Escape` close + focus return, opening `https://wa.me/972544933286?text=<encoded>`.
  - `AccessibilityModal`: `{ onClose: () => void; returnFocusRef?: React.RefObject<HTMLElement | null> }` — Stitch-styled `ת"י 5568 ברמת AA` + WCAG 2.1 AA dialog with `Escape` close and focus restoration.
  - `Home`: orchestrates `SEOHead`, `AccessibilityToolbar`, `Header`, `<main id="main-content">` (`HeroSection`, `ServicesSection`, `WhyUsSection`, `TestimonialsSection`, `ContactSection`), `Footer`, `NavigationModal`, and `WhatsAppWidget`.

- [ ] **Step 1: Write failing integration tests in `src/__tests__/homeIntegration.test.tsx`**

Test:
1. Full `<App />` renders skip link, header, main landmarks, all 5 sections, footer, and floating WhatsApp widget.
2. Opening `WhatsAppWidget`, clicking quick topic chip `תיקון תותבת` populates input with `שלום, אשמח לברר לגבי תיקון תותבת תוך חצי שעה` and submitting calls `window.open` with encoded URL.
3. Submitting `WhatsAppWidget` with empty or `"   "` whitespace input falls back to encoded `שלום, אשמח לייעוץ לגבי תותבות שיניים` (Review Focus #2).
4. Pressing `Escape` inside `WhatsAppWidget` and `AccessibilityModal` (`הצהרת נגישות`) closes each dialog and restores focus to its trigger button (Review Focus #3).

- [ ] **Step 2: Run `npx vitest run src/__tests__/homeIntegration.test.tsx` to verify failure**

Run: `npx vitest run src/__tests__/homeIntegration.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `Footer.tsx`, `AccessibilityModal.tsx`, `WhatsAppWidget.tsx`, `Home.tsx`, and `App.tsx`**

Wire shared `handleOpenLocation` in `Home.tsx` (uses `openSmartNavigation` on real mobile devices and opens `NavigationModal` on desktop/localhost).

- [ ] **Step 4: Run full test suite, production Vite build, output verification, and `npm audit`**

Run: `npm test; npm run build; npm audit; npm ls webpack-dev-middleware`
Expected:
- All Vitest suites PASS (`0` failures).
- `npm run build` exits `0`; `build/index.html`, `build/images/hero-lab.webp`, `build/CNAME`, `build/robots.txt`, `build/sitemap.xml`, `build/llms.txt` verified present with `0` occurrences of `%PUBLIC_URL%` (Review Focus #5).
- `npm audit` reports `0` vulnerabilities and `npm ls webpack-dev-middleware` is empty.
