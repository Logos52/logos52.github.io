# Feature map

Visitor surfaces on the published Astro wiki after the NDC rebuild (`71839401`). Drive these in Chrome against the instance `helpers/launch.sh` started. A web page does not get a parallel CLI check.

| Feature | User entry | File |
|---|---|---|
| Home | `/` | [home.md](home.md) |
| Explainers | Nav `Explainers`, or `/explainers/` | [explainers.md](explainers.md) |
| Article | a home card, an explainers row, or a project link → `[...slug].astro` | [wiki-page.md](wiki-page.md) |
| Search | `input#site-search` (`aria-label="Search this page"`); `/` focuses it | [search.md](search.md) |
| Journal | Nav `Journal`, or `/journal/` | [journal.md](journal.md) |
| Projects | Nav `Projects`, or `/projects/` | [projects.md](projects.md) |
| About | Nav `About`, or `/about/` | [about.md](about.md) |
| Tsumugu Story switcher | a Projects card `Tsumugu Story` → `/projects/tsumugu-story/` | [tsumugu-story.md](tsumugu-story.md) |
| Tsumugu Core reader | a Projects card `Tsumugu Core` → `/projects/tsumugu-core/` | [tsumugu-core.md](tsumugu-core.md) |
| Menu | `summary[aria-label="Menu"]` on any page | [menu.md](menu.md) |
| Tsumugu Story Board | a Projects card, the Tsumugu project card, or the story page's board row | [tsumugu-story-board.md](tsumugu-story-board.md) |
| Tsumugu Webapplets | a Projects card, or the Tsumugu project card → `/projects/tsumugu-webapplets/` | [tsumugu-webapplets.md](tsumugu-webapplets.md) |
| Builders' Logs 2026 | a Projects or Home card → `/projects/builders-logs-2026/` | [builders-logs-2026.md](builders-logs-2026.md) |
| Tsumugu Encoding Dictionary | a Projects or Home card → `/projects/tsumugu-ed/` | [tsumugu-ed.md](tsumugu-ed.md) |
| WNAC | a Projects or Home card → `/projects/wnac/` | [wnac.md](wnac.md) |
| WNAC dashboard | the WNAC page's "Open it on its own" link → `/projects/wnac/dashboard/` | [wnac-dashboard.md](wnac-dashboard.md) |

## What this map leaves out

The header is `header.ia-bar` in `src/layouts/Shell.astro`. Home imports Shell directly. Other Astro pages use `Base.astro`, which wraps Shell. The four nav links are Explainers, Projects, Journal, About. `src/components/Chrome.astro` is not imported by any page. The WNAC dashboard has no bar.

These routes are not their own features:

- `/map/`, `/notes/`, and `/graph/` are Astro redirects to `/explainers/` (`astro.config.ts`). There is no `src/pages/map.astro`, `notes.astro`, or `graph.astro`.
- `/domains/{d}/`, `/folder/…/`, and `/tags/…/` answer 301 to `/explainers/` (`src/pages/domains/[domain].astro`, `src/pages/folder/[...folder].astro`, `src/pages/tags/[tag].astro`).
- `/archive/` redirects to `/projects/` (`astro.config.ts`). There is no `src/pages/archive.astro`.
- `/llm-knowledge-base/` is 301 to `/` (`src/pages/llm-knowledge-base.astro`).
- `/personal/` (`src/pages/personal.astro`) is a list of personal notes. It is not in the header nav.
- `/projects/digital-gardeners/` (`src/pages/projects/digital-gardeners/`).
- The binder (`public/projects/tsumugu-story/binder/`) is a separate tool. The mapped board control is the Story Board feature. The student switcher stays on the Tsumugu Story feature.

The home Explainers figure is `src/components/HomeMap.astro` (`svg#hmap`, the dots stored in `src/data/home-hmap.json`). The linked graph (`src/components/LinkedGraph.astro`) is on Explainers (`svg#hmap` at laptop width, `svg#hmapn` under `45.98rem`). It is not a `/graph/` page. `FlatGraph.astro` is not on either page.

`/organic-graph` is registered only when `ORGANIC_GRAPH` is `1` or `true` (`src/organic-graph/flag.ts`). A normal build does not serve it. `src/organic-graph/page.astro` loads `/site/settings.js`. It does not load `menu.js` or `speed.js`.

`public/site/speed.js` gets the next page ready before the click. It is not its own feature. `src/layouts/Shell.astro` and the static pages that copy the bar, including `public/about/index.html`, load `/site/menu.js`. That script appends `/site/speed.js` on `window` `load`, so the first HTML has no speed tag. In Chromium, once it runs, it prerenders a same-origin trailing-slash link when the pointer rests on it, except `/about/`, `/projects/tsumugu-story/`, and `/projects/tsumugu-core/`, which are only fetched once the press begins. Elsewhere it prefetches the HTML. Nothing is fetched ahead when the connection asks to save data. While a document is prerendered, `menu.js` pauses CSS animations until `prerenderingchange`, then reapplies the stored theme, text, notes, and contrast. The writing-card loop and the recent-list write wait for that same moment. Those checks stay on Projects and Menu. Nothing in the site calls `navigator.serviceWorker.register`. `public/sw.js` deletes every `logos52-*` cache and unregisters itself when an older worker updates to this file. A drive of `http://127.0.0.1:4321` sees `navigator.serviceWorker.getRegistrations()` empty. The page is not served from a worker cache. The WNAC dashboard loads neither `menu.js` nor `speed.js`.

## Driving conventions

- Start from the instance `launch.sh` started. Doctor before the first drive.
- Prefer ARIA names, `data-*` attributes, and route paths.
- One serial Chrome session for the whole pass.
- Laptop width (wider than `45.98rem`) so `nav.meta-links` is visible. At `max-width: 45.98rem` those links hide and the same destinations are in `details.menu`.
- Capture the action and the resulting state.
- Report an unreachable path with the URL you opened and the precondition that failed.
- Cleanup removes the server. It leaves the evidence directory in place.
- `launch.sh` starts `npm run dev`. On that server, `/about/`, `/projects/tsumugu/`, `/projects/tsumugu-story/`, `/projects/tsumugu-core/`, `/projects/tsumugu-story-board/`, `/projects/tsumugu-story/board/`, `/projects/tsumugu-webapplets/`, `/projects/builders-logs-2026/`, `/projects/tsumugu-ed/`, `/projects/wnac/`, and `/projects/wnac/dashboard/` are 404s. The HTML is at `index.html` on the same path. `npm run preview` returns 200 for the directory URLs. The feature files call that a product gap.
