# Search

The header field filters the rows already on the page. It does not open a results dropdown and it does not navigate to a hit.

Source: `src/layouts/Shell.astro` (`input#site-search`). Home imports Shell directly. Other Astro pages reach that field through `Base.astro`, which only wraps Shell. `src/scripts/ndc-ui.ts`, `src/scripts/ndc-search.ts` (`bindSearch`). Hide rule: `[data-search-hide]` in `src/styles/ndc/extras.css`. Static HTML copies the field and an inline filter.

## Sub-features

- `search-field` is `input#site-search` with `aria-label="Search this page"` and placeholder `Search`. A `kbd` shows `/`.
- `search-rows` are `.works > a`, `.journal > a`, `.pages > a`, `.pl-list > a`, `a.rw`, `.ex-hubs > a`, and `.archived a`. A non-match gets `data-search-hide`. `svg.diagram a.node` uses `data-title` and `data-search-dim`.
- `search-keys`: `/` focuses the field unless focus is already in an input or textarea. Escape clears the field, re-runs the filter, and blurs. Enter goes to `/?q=…` only when the page has no search rows. On a page that has rows, Enter does not navigate.
- A `?q=` on a page that has rows prefills the field and runs the filter.

## How to get to it (user POV)

The field is in the bar on every Shell page and on the static About and `public/projects/*/index.html` pages. Click it, or press `/`. Type. Matching rows stay. The rest get `data-search-hide`. Sitemap `customPages` still lists the three designed project URLs (`builders-logs-2026`, `tsumugu-ed`, `wnac`) from `designedProjectPages()` in `astro.config.ts`. The WNAC dashboard is not in that list.

## Driving it with computerUse

Preconditions:

- Doctor passed.
- Laptop width.

- **Focus the field.** On `/`, click `input#site-search` (or `input[aria-label="Search this page"]`).
- **Query.** Type `Tsumugu`.
- **Read the filter.** The URL stays `/`. `section#work .works a[href="/projects/tsumugu/"]` does not have `data-search-hide`. A `.journal > a` whose text does not contain `Tsumugu` has `data-search-hide`. Nested links under `.journal` are not search rows.
- **Clear.** Press Escape. The input value is empty and that journal row no longer has `data-search-hide`.

The field filters DOM rows. It does not load a search index. `src/islands/search-inline.ts` is not imported.

## Gotchas

- There is no `input[aria-label="Search notes"]`, no `[data-search-results]`, no `a.kb-ac-row`, and no `button#kb-search-btn`. Control/Meta+K does not focus this field. `/` does.
- Journal board rows are `a.jr-row`. They are not in `searchRows()`, so `/journal/` has nothing to filter. Enter there navigates to `/?q=`.
- The Projects whiteboard uses `a.wb-card`, which is not in `searchRows()`. The List view's `.pl-list > a` is. Drive the filter on `/`, where `.works > a` and `.journal > a` exist on load.
- The field stays in the bar at phone width. It is not behind a magnifier.
