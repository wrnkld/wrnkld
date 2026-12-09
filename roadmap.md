# NYRB color shelf
- [x] Remove All/Recs and simplify obsolete multi-row shelf code without changing the interaction.
- [x] Audit the actual NYRB JSON and verify sorting, previews, and scrolling on desktop/mobile.
- [x] Replace the color grid with an overlapping swatch-card deck, ordered by year or color.
- [x] Swap the grid to the 216 web-safe colors, 18 × 12.
- [x] Move the page to /words/nyrb and replace the gradient with a 16 × 16 standard 256-color grid, books mapped to the nearest cell.
- [x] Add an unlisted /nyrb page with the standard introduction and a viewport-wide color field.
- [x] Populate 50 local sample books, color-derived positions, hover/click previews, and copyable spine colors.
- [x] Verify color mapping, overlapping dots, interaction, and desktop/mobile layout.

# Codebase cleanup
- [x] Small sweep: remove unused console styles and tooltip support, share sorting with regression tests, and verify unchanged pages.
- [x] Remove unused components, packages, styles, and homepage props.
- [x] Consolidate Monte Carlo sorting and essay footnote markers without behavior changes.
- [x] Fix the Tailwind lint error and verify tests, desktop/mobile pages, and interactions.

# Records toggle
- [x] Match Books with All / Vinyl and raspberry ownership highlighting.
- [x] Populate vinyl ownership flags from the owner's list of 60 records.
- [x] Verify filtering, search, and desktop/mobile controls.

# Monte Carlo updates
- [x] Replace Shipping copy and show ten PRs with clear count provenance.
- [x] Update adoption description and verify the page.

# Homepage updates
- [x] Switch site typography to Bricolage Grotesque with automatic optical sizing while preserving existing sizes, spacing, layout, and colors.
- [x] Explore editorial typography and a paper/near-black/raspberry palette using shared tokens only; verify existing layout, links, and mobile rendering.
- [x] Refine shared typography and section spacing, separate Books and Records, and verify whitespace-only hover previews across viewport sizes.
- [x] Simplify section headings and retain January 2026 on the writing heading; verify desktop/mobile.
- [x] Match detail-page desktop insets and separate homepage heading sizes; verify alignment and mobile overflow.
- [x] Pair featured case studies with full-width screenshots and rename Independent projects; verify desktop/mobile and links.
- [x] Add the Tanium Assurance preview and verify playback and mobile layout.
- [x] Show only the three most recent jobs, without education; retain Full experience.
- [x] Remove the featured descriptions' narrow width cap and verify desktop/mobile layout.
- [x] Refine homepage intro/title hierarchy and strengthen shared hovers; preserve body size and background.