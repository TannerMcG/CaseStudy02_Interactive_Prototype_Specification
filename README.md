# Phase 3 Implementation Plan: High-Fidelity Prototype & Accessibility Verification

**Repository:** `TannerMcG/CaseStudy02_Interactive_Prototype_Specification`  
**Target Directory:** `phase3_prototype/`  
**Tech Stack:** Vue 3 + TypeScript + Vite (External CSS Design Tokens)  
**Hosting:** Vercel (Root Directory set to `phase3_prototype`)  
**Live Prototype:** [https://cs3650phase3.vercel.app](https://cs3650phase3.vercel.app)  
**Due Date:** Friday, December 4, 2026

---

## 1. Visual Design System & Dark Mode Tokens (`phase3_prototype/src/assets/tokens.css`)
Establish a cohesive dark-mode visual language with high-contrast text and vibrant accented controls so interactive elements stand out clearly:

* **Surface & Background Palette:**
  * `--bg-canvas`: `#0F172A` (Deep slate main canvas)
  * `--bg-surface`: `#1E293B` (Component cards, filter bar, cart drawer)
  * `--bg-elevated`: `#334155` (Hover surfaces & active dropdowns)
* **Typography & Contrast (`WCAG SC 1.4.3` $\ge 4.5:1$):**
  * `--text-primary`: `#F8FAFC` (15.8:1 contrast on canvas)
  * `--text-secondary`: `#CBD5E1` (10.4:1 contrast for specs & metadata)
  * Defined fluid type scale (`--font-xs` through `--font-2xl`) and 8px spacing grid (`--space-1` through `--space-8`).
* **Interactive Accents & Focus States:**
  * `--accent-primary`: `#38BDF8` (Vibrant sky blue for primary CTAs; `#0F172A` button text yields 9.6:1 contrast)
  * `--accent-hover`: `#7DD3FC` (Explicit hover highlight)
  * `--accent-active`: `#0284C7` (Active/pressed state)
  * `--focus-ring`: `#FACC15` (High-visibility 3px amber `:focus-visible` ring, 13.1:1 contrast)
  * `--status-success`: `#4ADE80` | `--status-error`: `#F87171` (Dynamic inline validation alerts)
  * `--target-min`: `44px` (Enforces `WCAG SC 2.5.5` $44\times44\text{px}$ minimum touch target sizing)

---

## 2. Project Architecture & Component Structure
Scaffold a clean Vite + Vue 3 + TypeScript project inside `phase3_prototype/`:

```text
phase3_prototype/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── assets/
    │   ├── tokens.css         # CSS variables (colors, typography, spacing, targets)
    │   └── main.css           # Global reset, semantic landmark layout, :focus-visible
    ├── types/
    │   └── hardware.ts        # TypeScript interfaces (PartItem, FilterState, CartItem, ProfileForm)
    ├── data/
    │   └── components.ts      # PC parts catalog from Phase 2 IA Blueprint
    ├── components/
    │   ├── AppHeader.vue      # Semantic <header> + <nav> with live search & cart badge
    │   ├── FilterBar.vue      # <section> with category select, max-price budget filter, sort & reset
    │   ├── PartCard.vue       # Semantic <article> card with specs, price & Add to Cart button
    │   ├── EmptyState.vue     # Helpful empty-result feedback + one-click "Reset Filters" CTA
    │   ├── CartDrawer.vue     # Slide-over <aside> cart with quantity controls, clear cart & checkout
    │   └── ProfileModal.vue   # Validated user shipping/billing profile update form
    ├── App.vue
    └── main.ts
```

---

## 3. Interactive Fidelity & Core User Flow
Implement end-to-end interactivity for both core flows from phase 2 with interactive states:

* **Flow 1: Search, Budget Filtering & PC Build Assembly:**
  * *Live Keyword Search & Category/Budget Filtering:*
    Filter components (CPUs, GPUs, Motherboards, RAM, Storage, Power Supplies, Coolers) in real time and filter by maximum price.
  * *No/Empty Results Handling:* 
    Display a clear, accessible empty state with a 44px+ (`--target-min`) "Reset All Filters" action when zero components match.
  * *Micro-Interactive Feedback:*
    "Add to Cart" triggers an immediate inline confirmation (aria-live="polite") and updates the header build total calculator.
* **Flow 2: Cart Management & Validated Profile / Checkout Update:**
  * *Cart Drawer Controls:*
    Increment/decrement item quantities, remove individual items, or clear the entire cart with live subtotal calculation.
  * *Validated Profile & Shipping Form:*
    Allow users to update their billing/shipping information (Name, Email, Phone, Address, Zip) with:
      * Real Time inline error validation messages (role="alert").
      * Disabled submit button state while invalid or submitting.
      * Simulated async loading spinner during save (1.2s) followed by and accessible inline success banner.

---

## 4. Semantic Markup & WCAG 2.1 AA Verification Audit

* **Semantic HTML5 Landmarks:**
  User `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` rather than generic `<div>` wrappers.
* **W3C Markup Validation:**
  Run the production build output (`dist/index.html` / rendered DOM) through the W3C Markup Validation Service and fix any syntax or nesting warnings.
* **WCAG 2.1 AA Audit (axe DevTools / WAVE / LightHouse + Manual Testing):**
  * *Contrast (`SC 1.4.3`):* Confirm >= 4.5 : 1 normal text contrast and >= 3 : 1 UI component/focus-ring contrast.
  * *Touch Targets (`SC 2.5.5`):* Inspect all buttons, inputs, selects, and links to guarantee >= 44 x 44px dimensions.
  * *Keyboard Operability (`SC 2.1.1` & `2.4.7`):* Complete both user flows using only `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape` (for closing the cart drawer) with visible focus rings and proper focus trapping.
  * *Screen Reader Support:* Explicit `<label for="...">` associations on every input/filter and `aria-live="polite"` announcements for filter counts, cart updates, and validation errors.

---

## 5. Deployment, Testing & Final Packaging

1. ### Deploy to Vercel (Complete):
  * Deployed at [https://cs3650phase3.vercel.app](https://cs3650phase3.vercel.app).
  * Vercel **Root Directory**: `phase3_prototype`.
  * Add the live URL prominently at the top of the repository's root `README.md`.
2. ### Summative Usability Study (Results and Limitations):
  * **Task logging:** The results sheet contains 3 task attempts. Task 1 (filter and purchase under $500) was completed twice (11 and 19 seconds; mean 15 seconds; 2 total errors (not finding the cart button, and adding a item that wasn't CPU); mean SEQ 6.5/7). Task 2 (update profile address) was completed once (33 seconds; 0 errors; SEQ 7/7). Across these attempts, completion was 3/3, mean time was 42 seconds, total errors were 2, and mean SEQ was 6.67/7.
  * **SUS:** Three responses contain all 9 ratings included in the exported form. The missing standard SUS item 3 was not present in the export; a rating of 5 was supplied for each of these responses based on researcher recollection. The resulting scores are 100, 95, and 97.5 (mean 97.5). Five additional response rows contain only one rating each, and one row is blank; these were excluded.
  * **Phase 1 comparison:** When comparing to the phase 1 scores things are very different. In my phase 1 I just did a audit of the Intermountain MyChart page filtering. In it the users were able to understand the filtering pretty easily so I made my filtering easy like that. But where things changed was I used other names that people would understand rather than just the scientific names like A1C. This is where I grew from to help users understand just what they are looking for. 
  * The standard SUS formula is: SUS = [$\sum$(Odd Item Score - 1) + $\sum$(5 - Even Item Scores)] x 2.5
3. ### Final Repository Deliverables:
  * `phase3_prototype/` (Complete Vue 3 + TypeScript source code)
  * `Phase3_Verification_Report.pdf` (or comprehensive `README.md` covering design tokens, audit screenshots, SUS benchmark comparison, and two Post-Mortem Reflection answers)

### Phase 3 Screenshots

**Prototype states**

* [Homepage (desktop)](./phase3_prototype/screenshots/homepage_top_desktop.png)
* [Browse parts (desktop)](./phase3_prototype/screenshots/Browse_parts_desktop.png)
* [Filtered results (desktop)](./phase3_prototype/screenshots/filtered_view_desktop.png)
* [Empty filter results (desktop)](./phase3_prototype/screenshots/empty_state_filter_desktop.png)
* [Cart view (desktop)](./phase3_prototype/screenshots/cart_view_desktop.png)
* [Profile settings (desktop)](./phase3_prototype/screenshots/profile_settings_desktop.png)
* [Homepage (mobile)](./phase3_prototype/screenshots/top_homepage_mobile.png)
* [Filtered results (mobile)](./phase3_prototype/screenshots/filtered_view_mobile.png)

**Accessibility verification**

* [Lighthouse report (desktop)](./phase3_prototype/screenshots/Desktop_Lighthouse_report.png)
* [axe DevTools scan (desktop)](./phase3_prototype/screenshots/axe_devtools_scan_desktop.png)
* [W3C validation check](./phase3_prototype/screenshots/W3C_check.png)

### Post-Mortem Reflections

1. When comparing your Phase 3 Summative SUS score against your Phase 1 diagnostic baseline, what specific interactive or visual changes contributed most directly to the shift in user perception, and why?

   **Response:** What helped users the most from my phase 1 to phase 3 was having users understand the exact things there were filtering. In phase 1 they didn't understand the names of A1C in the MyChart audit so for my page I made it so users could search for the regular terms of computer parts so that they new what they were trying to find. Then in those parts it had the description of them so if there was stuff the user didn't understand it didn't bog them down in the filtering.

2. During your WCAG 2.1 AA audit, what unexpected accessibility barrier emerged when transitioning from static wireframes to dynamic states (such as focus indicators, modals, or form validation), and how did you resolve it programmatically or structurally?

   **Response:** The biggest thing for me was making sure that everything was properly labeled in the html so that focus indicators were able to jump from each thing that it needed to so users could properly access the page if they were not using a mouse. By adding in all the proper labeling it allowed me to easily access the whole page just by tabbing through.