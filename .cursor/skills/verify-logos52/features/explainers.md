# Explainers

Explainers is the index of every wiki note, a linked graph, six topic cards, and a view switcher. It replaces the old Map, Notes, and Vault graph pages. Those URLs redirect here.

Source: `src/pages/explainers.astro` (`section="explainers"`), `src/components/LinkedGraph.astro`, `src/linked-graph/panel.ts` (`widePanel`, `narrowPanel`), `src/linked-graph/groups.ts`, `src/scripts/ndc-graph.ts` (`bindTips`), `src/scripts/ndc-board.ts` (`bindViews`), `src/styles/ndc/part-09.css` (the phone swap), `astro.config.ts` (redirects).

## Sub-features

- `explainers-title` is `header.mast span.title` text `Explainers`. `p.sum` is `Every note on the site, grouped by section.` `span.here` is `Explainers`. The nav link `Explainers` has class `current`.
- `explainers-graph` is two `svg.diagram` copies of `LinkedGraph` (`role="img"`). `.hmap-wide` holds `svg#hmap`. `.hmap-narrow` holds `svg#hmapn`. At laptop width the wide copy is shown and the narrow copy is `display: none`. At `max-width: 45.98rem` that swaps. The `aria-label` on both is `All N wiki pages in G groups, with the links between them`. Dots are `a.node` (`href="#"`, `aria-label` is the note title). Lines are `g.lk path`. Group names are `text.gl`, a folder name for each community. Hover and focus use `g[data-tip]` (`bindTips` in `src/scripts/ndc-graph.ts`). A click on a dot stays on `/explainers/`. A tap focuses the dot, so the tip shows, and the click is cancelled.
- `explainers-hubs` is `.ex-hubs`. Six links. The `Learning systems` card href is `/wiki/Dimensions/Dimensions-of-Learning/`. The `中文` card (`h3[lang="zh-Hant"]`) href is `/wiki/Language/Chinese/How-Chinese-Characters-Work/`.
- `explainers-views` is `div.vsw` (`role="group"`, `aria-label="View"`). Buttons: `Sections` (`data-view="sections"`, default `aria-pressed="true"`), `A to Z` (`az`), `Recently updated` (`recent`). `bindViews` puts class `on` on the matching `div.vw`.
- Section rows are `a.rw`. Hubs sort first inside a section, then title.

## How to get to it (user POV)

Click the nav link `Explainers`, or open http://127.0.0.1:4321/explainers/. Home's `All pages` link also lands here.

## Driving it with computerUse

Preconditions:

- Doctor passed.
- Laptop width, so the nav link `Explainers` is visible.

- **Open Explainers.** Go to `/explainers/`.
- **Read it.** URL stays on `/explainers/`. `header.mast span.title` is `Explainers`. `button[data-view="sections"]` has `aria-pressed="true"`. `.ex-hubs` is present.
- **Read the graph.** At laptop width `.hmap-wide` is shown and `.hmap-narrow` is not. `svg#hmap` `aria-label` matches `All N wiki pages in G groups, with the links between them`. `a.node`, `g.lk path`, and `text.gl` are present. Do not require a fixed count.
- **Hover a dot.** Hover one `svg#hmap a.node`. The svg gains class `is-on`. `#hmap-tip` is `visibility="visible"` and its text is that node's `data-title`.
- **Click a dot.** The URL stays `/explainers/`.
- **Switch view.** Click the button named `A to Z`.
- **View state.** That button has `aria-pressed="true"`. `div.vw[data-view="az"]` has class `on`. `div.vw[data-view="sections"]` does not.
- **Open a topic.** Click the `.ex-hubs a` whose `h3` is `Learning systems`.
- **Resulting state.** The URL is `/wiki/Dimensions/Dimensions-of-Learning/`. `header.mast span.title` is `Dimensions of Learning`.

- **Phone width.** Set the window to `390px` (under `45.98rem`). `.hmap-wide` is hidden and `svg#hmapn` is shown, with the same `aria-label`, dots, lines, and `text.gl`. Tap one `svg#hmapn a.node`. `#hmapn-tip` shows that `data-title`. The URL stays `/explainers/`. `nav.meta-links` is hidden at this width. Set the window back to laptop width before a later nav click.
- **Proof.** Screenshot the wide graph, the wide graph with a tip showing, the narrow graph, and the note mast after the topic click.

## Gotchas

- `/map/`, `/notes/`, and `/graph/` redirect to `/explainers/` (`astro.config.ts`). Do not expect `h1` `The vault`, `h2` `Condensed`, or `h1` `Vault graph`.
- `/domains/learning/` and `/folder/wiki/Story-Craft/` are 301 to `/explainers/`. There is no `.moc__title` folder listing.
- There is no `input[data-map-search]`, no `button[data-map-domain]`, and no `section[data-content-map]`.
- The graph is inline SVG, not a canvas and not `/graph.json`.
- Do not assert a fixed page count. The graph `aria-label` is `All N wiki pages in G groups, with the links between them`. This page has no `p.kicker`. The page-count kicker is on Home, in the Explainers column.
- `bindTips` is not in `src/scripts/ndc-search.ts`. Search only dims `a.node` with `data-search-dim`.
