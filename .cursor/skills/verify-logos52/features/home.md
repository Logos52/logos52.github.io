# Home

The home page is the visitor's first door. The mast wordmark, the Now rail, and three columns (Projects, Journal, Explainers) are real links. A linked graph of the most-linked wiki pages sits in the Explainers column.

Source: `src/pages/index.astro`, `src/layouts/Base.astro`, `src/data/home-intro.html`, `src/data/home-pieces.html`, `src/data/home-works.html`, `src/data/home-mind.html`, `src/components/LinkedGraph.astro`, `src/linked-graph/panel.ts` (`homePanel`), `src/scripts/ndc-graph.ts` (`bindTips`).

## Sub-features

- `home-shell` is `div#page-home` inside `Base` with `section="home"`. The bar breadcrumb `nav.crumb span.here` is `Home`. `a.brand` (name `Logos52`) returns to `/`.
- `home-mast` is `a.wordmark` text `Logos52` and `#intro` (the lede paragraph from `home-intro.html`). There is no `h1.hero__title`.
- `home-pieces` is the band under the lede. `p.pieces-lead` introduces it. Four `.pc-row` blocks follow, from `home-pieces.html`: deep processing and retrieval, Tsumugu at `/projects/tsumugu/` plus the external dictionary, working with agents at `/explainers/#working-with-agents`, and the journal.
- `home-now` is `aside.org.now` (`aria-label="Now"`). `Updated` is the newest journal date. `Underway` links to `#work` with text `Tsumugu`.
- `home-projects` is `section#work` with `h1` `Projects` and `.works a` from `home-works.html`. The card title is `Tsumugu` and the href is `/projects/tsumugu/`.
- `home-journal` is `section#journal` with `h1` `Journal`, `svg.weeks`, `.journal a` rows, and `p.more a` text `All journal entries` to `/journal/`.
- `home-explainers` is `section#explainers` with `h1` `Explainers`, `p.kicker` linking to `/explainers/` whose text is the wiki length plus `pages`, `figure.home-map > svg#hmap.diagram` (`LinkedGraph`, `homePanel`: `labels: false`, `limit: 44`), and `p.more a` text `All pages` to `/explainers/`. The `aria-label` is `The N most linked of M wiki pages, as a graph coloured by group`. Dots are `a.node` (`href="#"`, `aria-label` and `data-title` are the note title). Lines are `g.lk path`. There is no `text.gl`. Do not require a fixed page count or a fixed node name. The kicker is this column, not a kicker on `/explainers/`.
- `home-mind` is `section.mind-wide` (`aria-label="Top of mind"`) and `h1` `Top of mind`.

## How to get to it (user POV)

Open http://127.0.0.1:4321/. On `/`, `span.here` is `Home` and no `nav.meta-links a` has class `current`.

## Driving it with computerUse

Preconditions:

- Doctor passed against the instance `launch.sh` started.
- The window is laptop width, so `nav.meta-links` is visible.

- **Open home.** Go to `/`. Wait for `div#page-home`, `span.here` text `Home`, and `section#work h1` text `Projects`. `p.pieces-lead` is present and `.pc-row` count is 4. `section#explainers p.kicker` links to `/explainers/` and its text ends with `pages`. Do not require a fixed count.
- **Read the graph.** `figure.home-map > svg#hmap` is present. Its `aria-label` matches `The N most linked of M wiki pages, as a graph coloured by group`. `a.node` and `g.lk path` are present. `text.gl` is absent.
- **Hover a dot.** Hover one `svg#hmap a.node`. The svg gains class `is-on`. `#hmap-tip` is `visibility="visible"` and its text is that node's `data-title`. The URL stays `/`.
- **Click a dot.** The URL stays `/`. A dot does not open a note.
- **Open Explainers from the column.** Click `section#explainers p.more a` whose text is `All pages`.
- **Resulting state.** The URL is `/explainers/`. `header.mast span.title` is `Explainers`. `span.here` is `Explainers`. `nav.meta-links a[href="/explainers/"]` has class `current`.

- **Proof.** Screenshot the home graph, the home graph with a tip showing, and the Explainers mast after All pages. The frames show the Logos52 bar.

## Product gaps

`npm run dev` (what `launch.sh` starts) returns Astro's 404 for `/projects/tsumugu/`. The home card `Tsumugu` uses that href. `npm run preview` returns 200 for the same path and the mast title is `Tsumugu` (`public/projects/tsumugu/index.html` is in `dist/`). On dev the file is served at `/projects/tsumugu/index.html`. `projects/tsumugu` is in the owned set in `[...slug].astro`, and that set is excluded from `getStaticPaths`, so the catch-all does not emit this URL and the vault note is not the page. Dev still 404s the directory because it does not fall through to `public/index.html`. Do not patch the route from this skill.

## Gotchas

- Do not wait for `h1.hero__title`, `h2` `Start here`, `a.door`, domain chips, or `[data-constellation-root]`. Those are gone. Copy is the HTML fragments in `src/data/home-*.html`, not `kb-astro/site-data/home.json`.
- `/projects/tsumugu/` is the static file `public/projects/tsumugu/index.html` (`id="page-project"`). `projects/tsumugu` is in the owned set in `[...slug].astro`, so the vault note is not the page. See Product gaps for the dev 404.
- The home graph does not fetch `/graph.json`. A dot is `a.node` with `href="#"`. `bindTips` in `src/scripts/ndc-graph.ts` cancels that click. Node titles depend on link rank at build time. Do not require a fixed node name on `/`.
- At `max-width: 45.98rem` Home keeps this same `svg#hmap`. It does not swap in a second svg. `nav.meta-links` hides. The wide/narrow swap is on Explainers.
- `button#theme-toggle` is not on this page. Appearance is `button[data-theme-set]` inside `details.menu`, including `auto`. Text size, side comments, contrast, and the tool links are the Menu feature.
