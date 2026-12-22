## 2026-12-18 - Blog copy is not a 10,000+ catalog pitch

**Learning:** After titles were rewritten, posts still repeated `10,000+` / `5,000+` / `50,000+` catalog-size language in summaries, callouts, body, FAQs, and CTAs. That made ShopGuide sound like it was only for huge stores.
**Action:** Write body copy for stores of all sizes. Do not litter posts with the same round catalog-size boast. Keep real case-study sizes, platform limits, and specific factual figures. Follow `.Jules/blog-copy.md`. Do not add a CI check that flags legitimate numbers.

## 2026-11-30 - Blog titles are not a template

**Learning:** Posts kept shipping with the same AI title shape ("The 'X' Bottleneck/Crisis/Dilemma: Why N+ SKU ... Are Switching to..." and the later "Spec and Spec: The Industry Bottleneck" variant). Nothing in the repo forbade it, so the pattern regenerated on every new post.
**Action:** Write each `title` as a fresh, direct sentence a person at ShopGuide would actually use. Target the post's real keyword and industry. Prefer about 45-65 characters. No em dashes or en dashes, no invented stats, no round-number SKU counts, no "Are Switching/Upgrading to", no stacked SKU + Shopify Plus + agentic/guided. Vary the opener. Colons are fine on real integration and feature titles. Follow `.Jules/blog-titles.md`. `node ./scripts/check-blog-titles.mjs` fails the build when a title slips back into the formula.

## 2024-10-24 - Screen Reader Only Labels on Newsletter Forms

**Learning:** Adding `id` to an input element and linking it to a `sr-only` class `<label>` via `htmlFor` is an effective pattern to provide accessibility to visually-hidden or placeholder-reliant forms without compromising on clean, minimalist design typical of modern interfaces.
**Action:** Consistently use the `sr-only` class combined with `id` and `htmlFor` to add descriptive, screen-reader accessible labels to minimalist inputs that visually rely on placeholders.

## 2024-05-18 - Improve Toggle Button Accessibility

**Learning:** For custom toggle controls (like playback speed buttons: 1x, 2x, 4x), relying solely on visual styling (e.g., active vs. inactive background colors) makes it impossible for screen reader users to identify the currently selected option. Additionally, individual buttons should be grouped semantically.
**Action:** Always wrap related toggle buttons in a container with `role="group"` and an appropriate `aria-label`. Use the `aria-pressed={true/false}` attribute on each button to explicitly denote its active/inactive state to assistive technologies.

## 2024-05-18 - Improve Dynamic State Announcements

**Learning:** Loading and error states often appear dynamically without a page reload. Screen readers may miss these updates if not properly configured.
**Action:** Use `role="alert"` with `aria-live="assertive"` for critical error messages so they are announced immediately. Use `role="status"` with `aria-live="polite"` for non-critical status updates (like "Loading...") so they are announced at the next available pause.

## 2024-10-24 - Screen Reader Announcements for Dynamic Content

**Learning:** When form validation errors, success messages, or component loading errors appear dynamically without a page reload, screen reader users may not be aware of them. Simply rendering the text is not enough.
**Action:** Use `role="alert"` with `aria-live="assertive"` for critical error messages (like form submission failures or component crash boundaries) so they are announced immediately, interrupting current speech if necessary. Use `role="status"` with `aria-live="polite"` for non-critical status updates (like successful form submission) so they are announced at the next available pause without interrupting the user.

## 2024-10-24 - Avoid Hidden Class with Flex on Mobile Layouts

**Learning:** When trying to add CSS transitions to elements that are conditionally shown/hidden across breakpoints, using `hidden` and `md:flex` classes in Tailwind can cause layout regressions. If `hidden` is removed to apply a transition via opacity, the element will default to `block` on mobile (under `md`), breaking any flexbox layouts.
**Action:** Retain `hidden md:flex` if the component should absolutely not render on mobile. If it must render on mobile for transition purposes, ensure you provide the base mobile layout classes (e.g., `flex md:flex`) and hide it via opacity/pointer-events instead of `display: none` to maintain layout structure. In cases where the element _should_ remain completely hidden on mobile but transition on desktop, keep `hidden md:flex` and use opacity/transform for the desktop states.
