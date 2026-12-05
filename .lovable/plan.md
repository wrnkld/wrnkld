# Codebase cleanup

Keep every page, style, content item, route, and interaction unchanged. Remove confirmed dead code and reduce duplication in small, verifiable steps.

## 1. Delete unused code and dependencies

- Remove the unused `input` and `select` UI components.
- Remove unused packages: both Fontsource font packages, Radix Select and Slot, `class-variance-authority`, `zod`, and Tailwind Typography.
- Remove the unused reading-width CSS and surface-tint style, unused homepage feature alt text and heading-size prop, and the stale case-study layout comment.
- Leave platform-managed files, content datasets, media, and current dependency versions alone.

This reduces install weight and makes searches refocus on code the site actually uses.

**Check:** lint, all 18 existing data tests, and the homepage plus Books, Records, and both case studies in the preview.

## 2. Consolidate repeated logic

- Replace Monte Carlo's two copied sorting implementations and two header components with one shared implementation, preserving each table's initial order, sort direction, labels, and responsive columns.
- Move the repeated essay footnote-marker component beside `EssayLayout`, so the marker and right-rail positioning share one contract.
- Simplify the homepage section API with an explicit intro flag while retaining optional section dates and existing markup.

This gives future sorting and footnote fixes one place to land instead of several.

**Check:** click every sortable Monte Carlo column, expand an agent document, confirm Books/Records sorting and filtering still work, and check essay footnotes remain aligned at desktop width and stacked on mobile.

## 3. Fix the existing lint failure

Replace the Tailwind config's CommonJS `require()` with an ES module import.

**Check:** `bun run lint` finishes cleanly, all tests still pass, the build log is clean, and final desktop/mobile preview checks show no visual or behavioral changes.
