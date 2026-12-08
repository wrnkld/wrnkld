# Small code sweep

Keep the site's appearance, content, routes, previews, and interactions exactly as they are. No redesign or dependency upgrades.

## Confirmed findings

- **Unused leftovers:** the old console styling and metadata-label style have no consumers. The tooltip wrapper is still mounted, but the site renders no tooltips. These add code and a dependency without providing anything visitors use.
- **Sorting duplication:** Books/Records and Monte Carlo maintain separate sorting implementations. Their text comparisons intentionally differ; future fixes currently need to be made twice.
- **Sorting lacks tests:** all 21 current tests pass, but none covers table sorting. Cleanup could otherwise change ordering unnoticed.

## Proposed cleanup

1. **Remove unused leftovers.** Delete only the confirmed unused console/label styles and tooltip wrapper/component/dependency; preserve active animations, table exports, media, fonts, and platform-managed files.
   - Check lint and all 21 tests; check the homepage, a collection page, and Monte Carlo in the preview before continuing.
2. **Share sorting without changing ordering.** Extend the existing sorting helper to accept an optional initial sort and caller-specific comparison, then use it for Books and Records too. Keep Monte Carlo's curated PR order, existing first-click/repeat-click behavior, collection case-insensitive comparison, and all header indicators.
   - Add focused tests for numeric/text ordering and direction changes. Click sortable columns on Books, Records, and Monte Carlo; check search and All/Recs/Vinyl still work.
3. **Final verification.** Run lint and tests, check the preview's build log, and compare desktop/mobile pages plus all four hover previews. Update the architecture note that still says to retain the already-deleted hosted screenshot pointers.

## Review limits

Lint passes, all 21 existing tests pass, and Project monitoring has no pending findings. Existing security results contain no findings, but there is no recent deep scan; run one from the Security tab for a current assessment. No security review or package upgrades are included.