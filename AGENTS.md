# Architecture rules

- Keep case-study Sankey datasets separate from the reusable d3-sankey SVG renderer so customer counts can be tested without rendering a page.
- Keep confirmed full-research summary totals separate from the partial research matrix and representative rows so presentation changes cannot alter reported totals.
- Keep PR count provenance in the PR dataset (illustrative flags) without inventing GitHub identifiers; identifiers and counts come from the user's research screenshot.
- Homepage case-study features reuse existing case-study screenshots rather than duplicate media, keeping previews consistent with the linked work.
- Keep optional homepage section dates separate from heading text and allow their shared heading row to wrap, preserving semantic hierarchy on narrow screens.
- Experience, Books and Records keep the original max-w-6xl detail layout; only case studies and essays opt into `DetailLayout editorial` (≈640px prose, `.full-bleed` media at the original expanded width), because different content types share foundations, not layouts.
- Design and AI essays are routed pages from `src/data/writing.ts` (`/writing/:slug`), so the homepage only lists them.
- Homepage is a ~640px column with muted section labels; dividers only on tabular content (Books, Records).
