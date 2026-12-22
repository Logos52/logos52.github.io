# Projects

The projects page is a whiteboard of eight cards, a List view of the same eight, and an Activity view of six of them. A tail under the board lists other vault project notes. `projects/tsumugu` is not in that tail.

Source: `src/pages/projects.astro` (`section="projects"`), `src/data/projects-views.html`, `src/styles/ndc/page-projects-1.css`, `src/styles/ndc/page-projects-2.css`, `src/scripts/ndc-board.ts` (`bindViews`, `bindPacked`, `bindWrite`).

## Sub-features

- `projects-title` is `header.mast span.title` text `Projects`. `span.here` is `Projects`. The nav link `Projects` has class `current`.
- `projects-views` is `div.vsw` (`role="group"`, `aria-label="View"`). Buttons: `Whiteboard` (`data-view="whiteboard"`, default `aria-pressed="true"`), `List` (`list`), `Activity` (`activity`). The matching `div.vw` gets class `on`.
- `projects-board` is `div.cards.wb[data-wb]`. Cards are `a.wb-card`, eight of them, each with a `.wb-pic`. In this order: `Tsumugu Story` (`/projects/tsumugu-story/`), `Tsumugu Core` (`/projects/tsumugu-core/`, the Tsumugu Core feature), `Tsumugu Encoding Dictionary` (`/projects/tsumugu-ed/`, the Tsumugu Encoding Dictionary feature), `Tsumugu Story Board` (`/projects/tsumugu-story-board/`, the Tsumugu Story Board feature), `Tsumugu Webapplets` (`/projects/tsumugu-webapplets/`, the Tsumugu Webapplets feature), `llm-knowledge-base` (`/about/`), `Builders' Logs 2026` (`/projects/builders-logs-2026/`, the Builders' Logs feature), `WNAC / Wedge Needs A Copilot` (`/projects/wnac/`, the WNAC feature). None of those eight leave the origin. The WNAC dashboard is not a card on this page.
- `projects-write` is `svg.tw[data-write]` on the Tsumugu Core card (`bindWrite` in `src/scripts/ndc-board.ts`). On a normal visit `document.prerendering` is false, and the glyph loop starts after 500ms. Each `text` gains class `on`, one every 420ms, until the line clears and repeats. `prefers-reduced-motion: reduce` marks every glyph `on` at once and does not loop. While the document is prerendered, the loop waits for `prerenderingchange`, then plays as on a normal visit.
- `projects-list` is `div.pl-list` of the same eight links. Each row has an `h3` and a thumb (`img.thumb` or `svg.thumb`). `projects-activity` is `a.ac-row` rows with six of those hrefs. The Tsumugu Story Board and Tsumugu Webapplets have no activity row.
- `projects-tail` is `div.page.archived` when either bucket has rows. `src/pages/projects.astro` drops `projects/tsumugu` before the tail. That page is the static hub. The tail's "on the board" set is the four slugs `projects/tsumugu-ed`, `projects/llm-knowledge-base`, `projects/builders-logs-2026`, and `projects/wnac`, not the eight whiteboard cards. `h2` `Current` is status `current` or `active` outside that set. `h2` `Archived` is every other status, including a note that is also one of those four. Each heading is omitted when its bucket is empty. Rows are `a.rw`. Do not look for a tail row titled `Tsumugu`.

## How to get to it (user POV)

Click the nav link `Projects`, or open http://127.0.0.1:4321/projects/. `/archive/` redirects here.

## Driving it with computerUse

Preconditions:

- Doctor passed.
- Laptop width.

- **Open Projects.** Go to `/projects/`.
- **Read it.** `header.mast span.title` is `Projects`. `button[data-view="whiteboard"]` has `aria-pressed="true"`. Eight `a.wb-card` cards are on the board, each with a `.wb-pic`. The dictionary card href is `/projects/tsumugu-ed/`. The Story Board card href is `/projects/tsumugu-story-board/`. The Webapplets card href is `/projects/tsumugu-webapplets/`. The Builders' Logs card href is `/projects/builders-logs-2026/`. The WNAC card href is `/projects/wnac/`. Stop before opening those pages. Each is its own feature.
- **Writing card.** On that same load, `document.prerendering` is not true. Wait until at least two `svg[data-write] text` elements have class `on`. That is past the 500ms start. A prerendered document that has not been shown yet has not failed this check.
- **Switch view.** Click the button named `List`.
- **View state.** `button[data-view="list"]` has `aria-pressed="true"`. `div.vw[data-view="list"]` has class `on`. `div.pl-list a[href="/projects/tsumugu-story/"]` is present (`h3` `Tsumugu Story`) and that row has a thumb. `div.pl-list a[href="/projects/tsumugu-ed/"]` is present. Stop on this page. The student switcher is the Tsumugu Story feature.

- **Proof.** Screenshot the Projects mast on Whiteboard, with the view buttons visible, and the Tsumugu Core card once at least two glyphs have class `on`.

## Product gaps

On `npm run dev`, clicking a whiteboard card lands on Astro's 404 for that directory (`/projects/tsumugu-story/`, `/projects/tsumugu-core/`, `/projects/tsumugu-ed/`, `/projects/tsumugu-story-board/`, `/projects/tsumugu-webapplets/`, `/about/`, `/projects/builders-logs-2026/`, `/projects/wnac/`). `npm run preview` returns 200 for those paths. On dev the file is the same path plus `index.html`. The four designed slugs are omitted from `[...slug].astro`, so the vault notes are not these pages.

## Gotchas

- Whiteboard cards are `a.wb-card`. `#site-search` does not filter them. List rows (`.pl-list > a`) are search rows.
- `bindPacked` absolutely positions the whiteboard cards. Click the card's `h3`, not a coordinate.
- The eight board hrefs stay on this origin. `https://tsumugu-ed.com` is no longer a card target. Full-entry links on the dictionary page still leave the origin. That page is its own feature.
- The student switcher is the Tsumugu Story feature. This feature stops when List is the pressed view.
