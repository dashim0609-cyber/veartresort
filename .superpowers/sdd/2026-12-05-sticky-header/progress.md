# SDD ledger — plan: docs/superpowers/plans/2026-12-05-sticky-header.md

Ruling: use `position: sticky` with a negative bottom margin — it preserves the hero's original starting position while keeping the header in the document flow; cost if wrong is a layout adjustment on very unusual viewport sizes.

Task 1: complete — added a failing CSS-token smoke assertion, implemented sticky positioning with a readable translucent backdrop, ran the smoke test successfully, and verified at scrollY 1200 that the header bounding-box top is 0, computed position is sticky, and there is no horizontal overflow.

Follow-up UI changes: made the header full viewport width with `100vw` and centered inner padding, reduced the hero title to 70% of its previous scale, and removed the requested intro sentence. Verified at 320px that the header width equals the viewport, the title is 41px, the removed copy is absent, and there is no horizontal overflow.

Carousel update: copied seven local screenshots into `assets/reasons-01.png` through `assets/reasons-07.png`, replaced the old reasons cards with an accessible image carousel, and verified next-slide navigation, seven dots, image loading, and no horizontal overflow in the browser.

Territory map update: used local `схема.png` and `схема2.png` as references for a generated modern map with preserved numbered markers, copied the generated map and original legend into `assets/territory-map-generated.png` and `assets/territory-legend.png`, and replaced the old included-section photo with the map-plus-legend card. Browser verified both images loaded and mobile overflow stayed false.

Territory map refinement: generated a single unified composition from the redesigned map and `схема2` legend, saved it as `assets/territory-scheme-generated.png`, and replaced the separate map/legend pair in the page. Browser verified the single 1774×887 asset loaded and mobile overflow stayed false.
