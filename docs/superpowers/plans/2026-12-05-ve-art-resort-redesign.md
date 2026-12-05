# VE art resort Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a responsive static prototype that modernizes the existing VE art resort presentation while preserving its structure, copy, section order, and booking path.

**Architecture:** A dependency-free static page split into semantic HTML, a single stylesheet, and a small JavaScript layer. Seasonal hero content is represented by a data object so summer remains default and winter can be previewed without changing layout.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, remote image URLs temporarily sourced from the current site until the user supplies final assets.

**Spec:** `docs/superpowers/specs/2026-12-05-ve-art-resort-redesign.md`

## Global Constraints

- Preserve the current structure, texts, placement, and booking path.
- Summer imagery is the default; winter imagery is an alternate visual state.
- Do not add a booking backend or change TravelLine integration.
- Keep the prototype dependency-free and runnable by opening `index.html`.
- Use Russian copy from the existing site; do not invent replacement marketing text.

## Review Focus

- The booking form remains the strongest action on desktop and mobile.
- Seasonal switching changes imagery and accent treatment without moving content blocks.
- Long Russian headings wrap cleanly at mobile widths.
- Remote or missing images retain readable overlays and layout dimensions.
- Keyboard users can reach the booking CTA and season controls.

### Task 1: Create the preserved page structure

**Files:**
- Create: `index.html`

**Interfaces:**
- Produces semantic sections and stable hooks used by `styles.css` and `script.js`: `#booking`, `[data-season]`, `[data-hero-image]`, `[data-season-label]`, `.booking-form`, `.room-card`, `.benefits-grid`.

- [ ] Add the header, hero, booking form, value proposition, rooms, benefits, territory, and footer sections in the same content order as the current site.
- [ ] Keep existing Russian text and add prominent links to the current booking URL.
- [ ] Add summer/winter season controls with accessible labels and `aria-pressed` state.
- [ ] Verify the document opens without console errors and every main section is present.

### Task 2: Implement the visual redesign

**Files:**
- Create: `styles.css`

**Interfaces:**
- Consumes the semantic hooks from `index.html`; exposes visual states `.season-summer`, `.season-winter`, `.is-active`, and responsive layout rules.

- [ ] Define the modern type scale, neutral natural palette, spacing tokens, rounded surfaces, and high-contrast booking CTA.
- [ ] Build the hero overlay, booking card, room cards, benefits grid, and image-led content sections without changing their order.
- [ ] Add responsive rules for mobile widths, long headings, form stacking, and touch targets.
- [ ] Verify desktop and mobile layouts visually in a browser.

### Task 3: Add seasonal presentation behavior

**Files:**
- Create: `script.js`

**Interfaces:**
- Initializes `season = 'summer'` and updates `[data-hero-image]`, `[data-season-label]`, `document.body` season class, and season button `aria-pressed` values.

- [ ] Add the summer and winter asset configuration, using temporary site-hosted images until final user assets are supplied.
- [ ] Implement click and keyboard activation for season controls.
- [ ] Preserve the current booking URL regardless of selected season.
- [ ] Verify switching seasons changes only the intended visual state and does not alter text or section order.

### Task 4: Browser smoke verification

**Files:**
- Verify: `index.html`, `styles.css`, `script.js`

- [ ] Open `index.html` in a browser at desktop width and confirm the hero, booking CTA, cards, and footer render.
- [ ] Repeat at a narrow mobile width and confirm no horizontal overflow.
- [ ] Switch summer/winter states and confirm both remain readable.
- [ ] Use keyboard navigation to reach the booking CTA and season controls.

