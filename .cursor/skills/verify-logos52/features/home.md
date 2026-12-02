# Home

The home page is the visitor's first door. The mast wordmark, the Now rail, and three columns (Projects, Journal, Explainers) are real links. A linked graph of the most-linked wiki pages sits in the Explainers column.

Source: `src/pages/index.astro` (imports `Shell` directly), `src/layouts/Shell.astro`, `src/data/home-intro.html`, `src/data/home-pieces.html`, `src/data/home-works.html`, `src/data/home-pages.html`, `src/data/home-mind.html`, `src/components/LinkedGraph.astro`, `src/scripts/ndc-graph.ts` (`bindTips`).

## Sub-features

- `home-shell` is `div#page-home` inside `Shell` with `section="home"`. The bar breadcrumb `nav.crumb span.here` is `Home`. `a.brand` (name `Logos52`) returns to `/`.
- `home-mast` is `a.wordmark` text `Logos52` and `#intro` (the lede paragraph from `home-intro.html`). There is no `h1.hero__title`.
- `home-pieces` is the band under the lede. `p.pieces-lead` introduces it. Four `.pc-row` blocks follow, from `home-pieces.html`: deep processing and retrieval, Tsumugu at `/projects/tsumugu/` plus the external dictionary, working with agents at `/explainers/#working-with-agents`, and the journal.
- `home-now` is `aside.org.now` (`aria-label="Now"`). `Updated` is the newest journal date. `Underway` links to `#work` with text `Tsumugu`.
- `home-projects` is `section#work` with `h1` `Projects` and five `.works a` cards from `home-works.html`, each closed and each with an `h3`. In order: `Tsumugu` (`/projects/tsumugu/`), `Tsumugu Encoding Dictionary` (`/projects/tsumugu-ed/`), `llm-knowledge-base` (`/about/`), `Builders’ Logs 2026` (curly apostrophe, `home-works.html`; `/projects/builders-logs-2026/`), `WNAC` (`/projects/wnac/`). The dictionary card stays on this origin. The pieces band still links the word "a dictionary" to `https://tsumugu-ed.com`.
- `home-journal` is `section#journal` with `h1` `Journal`, `svg.weeks`, `.journal a` rows, and `p.more a` text `All journal entries` to `/journal/`.
- `home-explainers` is `section#explainers` with `h1` `Explainers`, `p.kicker` linking to `/explainers/` whose text is the wiki length plus `pages`, `figure.home-map` `svg#hmap.diagram` (`LinkedGraph`, `homePanel`: 414×124, `labels: false`, the top 44 pages by link degree), `div.pages` from `home-pages.html` (four wiki links, including `h3` `Deep Processing`), and `p.more a` text `All pages` to `/explainers/`. Nodes are `a.node` with `href` from `slugToUrl` and `aria-label` set to the note title. A click opens that note. The svg `aria-label` says `The N most linked of M wiki pages, as a graph coloured by group`. Hover shows `g[data-tip]` (`bindTips` in `src/scripts/ndc-graph.ts`) and does not by itself open the note. `bindTips` calls `preventDefault` only when `href` is `#`. Do not require a fixed page count or a fixed node name. The kicker is this column, not a kicker on `/explainers/`. Home has one graph. It does not swap in `svg#hmapn`.
- `home-mind` is `section.mind-wide` (`aria-label="Top of mind"`) and `h1` `Top of mind`.

## How to get to it (user POV)

Open http://127.0.0.1:4321/. On `/`, `span.here` is `Home` and no `nav.meta-links a` has class `current`.

## Driving it with computerUse

Preconditions:

- Doctor passed against the instance `launch.sh` started.
- The window is laptop width, so `nav.meta-links` is visible.

- **Open home.** Go to `/`. Wait for `div#page-home`, `span.here` text `Home`, and `section#work h1` text `Projects`. `p.pieces-lead` is present and `.pc-row` count is 4. `section#explainers p.kicker` links to `/explainers/` and its text ends with `pages`. Do not require a fixed count.
- **Read the project cards.** `.works a` count is 5. Each has a non-empty `h3`. None is an empty link. The first href is `/projects/tsumugu/` and its `h3` is `Tsumugu`. `a[href="/projects/tsumugu-ed/"]` `h3` is `Tsumugu Encoding Dictionary`. `svg#hmap a.node` hrefs are wiki paths, not `#`.
- **Open Explainers from the column.** Click `section#explainers p.more a` whose text is `All pages`.
- **Resulting state.** The URL is `/explainers/`. `header.mast span.title` is `Explainers`. `span.here` is `Explainers`. `nav.meta-links a[href="/explainers/"]` has class `current`.

- **Proof.** Screenshot the home columns before the click, and the Explainers mast after it. Both frames show the Logos52 bar.

## Product gaps

`npm run dev` (what `launch.sh` starts) returns Astro's 404 for the directory URLs the five cards use: `/projects/tsumugu/`, `/projects/tsumugu-ed/`, `/about/`, `/projects/builders-logs-2026/`, and `/projects/wnac/`. `npm run preview` returns 200 for those paths. On dev each file is the same path plus `index.html`. Those four project slugs are in the `designed` set in `[...slug].astro`, so the catch-all does not emit them and the vault notes are not the pages. Dev still 404s the directory because it does not fall through to `public/index.html`. Do not patch the route from this skill. The Dec 1 empty `/projects/tsumugu/` link (an unclosed `<a>` in `home-works.html`) is closed in this file: five anchors, each with an `h3`.

## Gotchas

- Do not wait for `h1.hero__title`, `h2` `Start here`, `a.door`, domain chips, or `[data-constellation-root]`. Those are gone. Copy is the HTML fragments in `src/data/home-*.html`, not `kb-astro/site-data/home.json`.
- `/projects/tsumugu/` is the static file `public/projects/tsumugu/index.html` (`id="page-project"`). `projects/tsumugu` is in the owned set in `[...slug].astro`, so the vault note is not the page. See Product gaps for the dev 404.
- The home graph does not fetch `/graph.json`. A node is an `a.node` whose `href` is the note URL. Clicking it leaves `/`. Node titles depend on link rank at build time. Do not require a fixed node name on `/`.
- `button#theme-toggle` is not on this page. Appearance is `button[data-theme-set]` inside `details.menu`, including `auto`. Text size, side comments, contrast, and the tool links are the Menu feature.
