# Architecture rules

- Load the site's variable typeface through a Google Fonts head stylesheet and shared CSS font roles with inherited automatic optical sizing; keep sizes and layout independent so font experiments remain typography-only.
- Keep case-study Sankey datasets separate from the reusable d3-sankey SVG renderer so customer counts can be tested without rendering a page.
- Keep confirmed full-research summary totals separate from the partial research matrix and representative rows so presentation changes cannot alter reported totals.
- Keep PR count provenance in the PR dataset (illustrative flags) without inventing GitHub identifiers; identifiers and counts come from the user's research screenshot.
- Homepage case-study features reuse existing case-study screenshots rather than duplicate media, keeping previews consistent with the linked work.
- Import standalone project preview PNGs from src/assets/projects so they ship on any deployment; do not retain unused hosted pointers.
- Keep optional homepage section dates separate from heading text and allow their shared heading row to wrap, preserving semantic hierarchy on narrow screens.
- Typography roles (page title 500, section heading muted, `.text-body`, `.text-meta`) plus sizes come from shared `.heading-title`, `.heading-intro`, `.heading-section`, `.heading-project`, and `.company-name` classes in index.css, keeping the hierarchy changeable in one place.
- Detail-page prose uses the full standard container (no extra max-width); `DetailLayout caseStudy` only widens xl media bleed; Experience/Books/Records keep the default layout.
- Floating hover previews use the shared `HoverPreview` component with existing screenshots, mouse-only and off for reduced motion; portal them beside the cursor and flip to its left near the right viewport edge, with fixed positioning so they never shift the layout.
- Every homepage list section (Selected work, Things I've built, Experience, Books, Records) renders its rows on the shared `.home-grid` three-column layout, with fixed outer columns (`--home-col-1`/`--home-col-3`) and a flexible middle column so column edges never depend on content length; table rows line up on the same x positions through the `home-list-col-*` column widths. Section rhythm itself comes from `--home-section-gap`/`--home-heading-gap` tokens in index.css; all list sections, projects included, use the same row dividers, and projects keep floating previews only.
- Essays live as data in src/content/words/index.ts (slug, title, date, body); old /designai/* slugs redirect via OLD_SLUGS so LinkedIn links keep working.
- Records use explicit optional vinyl ownership flags and a tested selection helper; CollectionTable accepts a highlight predicate so ownership never reuses book recommendation metadata.
- Use the shared sorting hook and tested pure sorting helpers for all sortable tables, with caller-specific comparators to preserve collection and case-study ordering differences.
- Keep the NYRB sample shelf in local JSON and its ordering, year markers and spine lettering tone in tested pure helpers; the self-contained SwatchDeck derives card positions from the resting layout (never from moved cards) so pointer picking stays stable, and can be reused without a page or backend.
- Use DetailLayout's optional fullBleed slot for viewport-wide graphics below the standard introduction; with it the page is a 100dvh flex column so the graphic can flex to fill the leftover height, and existing page gutters remain unchanged.
