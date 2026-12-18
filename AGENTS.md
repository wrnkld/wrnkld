# Architecture rules

- Keep the transparent browser favicon separate from the transparent 180px Apple touch icon, with inset artwork so iOS corner masking cannot crop it.

- Load the site's variable typeface through a Google Fonts head stylesheet and shared CSS font roles with inherited automatic optical sizing; keep sizes and layout independent so font experiments remain typography-only.
- Keep case-study Sankey datasets separate from the reusable d3-sankey SVG renderer so customer counts can be tested without rendering a page.
- Keep confirmed full-research summary totals separate from the partial research matrix and representative rows so presentation changes cannot alter reported totals.
- Keep PR count provenance in the PR dataset (illustrative flags) without inventing GitHub identifiers; identifiers and counts come from the user's research screenshot.
- Serve all four homepage hover previews as unmodified PNGs from public/hover-previews via direct absolute URLs; do not use bundled imports, hosted pointers, or image-processing services.
- Keep optional homepage section dates separate from heading text and allow their shared heading row to wrap, preserving semantic hierarchy on narrow screens.
- Typography roles (page title 500, section heading muted, `.text-body`, `.text-meta`) plus sizes come from shared `.heading-title`, `.heading-intro`, `.heading-section`, `.heading-project`, and `.company-name` classes in index.css, keeping the hierarchy changeable in one place.
- Detail-page prose uses the full standard container (no extra max-width); `DetailLayout caseStudy` only widens xl media bleed; Experience/Books/Records keep the default layout.
- Floating hover previews use `HoverPreview` rows inside one `HoverPreviewProvider`, with one mounted image swapping instantly between rows in either direction; animate only entry/exit. Keep existing screenshots, mouse-only and off for reduced motion, portaled beside the cursor and flipped left near the right viewport edge, with fixed positioning so they never shift the layout.
- Every homepage list section (Selected work, Things I've built, Experience, Books, Records) renders its rows on the shared `.home-grid` three-column layout, with fixed outer columns (`--home-col-1`/`--home-col-3`) and a flexible middle column so column edges never depend on content length; table rows line up on the same x positions through the `home-list-col-*` column widths. Section rhythm itself comes from `--home-section-gap`/`--home-heading-gap` tokens in index.css; all list sections, projects included, use the same row dividers, and projects keep floating previews only.
- Essays live as data in src/content/words/index.ts (slug, title, date, body); old /designai/* slugs redirect via OLD_SLUGS so LinkedIn links keep working.
- Slacker's GIF gallery keeps verified channel media and dimensions in separate data, reverses channel order, and copies original GIF URLs; display verified original-resolution WebP when available or original GIF otherwise, capped at native width. Its viewport breakout excludes scrollbar width and leaves shared essay layouts unchanged.
- Use the unstyled shared Button for new controls so semantic button behavior and presentation remain separate.
- Records use explicit optional vinyl ownership flags and a tested selection helper; CollectionTable accepts a highlight predicate so ownership never reuses book recommendation metadata.
- CollectionTable uses fixed table layout and explicit responsive column widths, so Books and Records columns never shift when filtering or searching.
- Use the shared sorting hook and tested pure sorting helpers for all sortable tables, with caller-specific comparators to preserve collection and case-study ordering differences.
- Homepage collection previews and the default Books/Records ordering share `src/lib/collectionRecency.ts`, so recency stays consistent across both views.
- Colour themes are `:root[data-theme]` token overrides in index.css with ids listed in src/lib/theme.ts; components use semantic tokens only and copy never names a theme colour, so every page follows the selected theme. An inline head script applies the saved theme before paint to avoid a flash.
- Inline links in essay prose and sidenotes get their colour from the shared `.essay-prose a` / `.essay-notes a` rule in index.css; links there carry no colour classes, so one rule keeps every theme consistent.
