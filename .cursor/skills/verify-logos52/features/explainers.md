# Explainers

Explainers is the index of every wiki note, a linked graph, six topic cards, and a view switcher. It replaces the old Map, Notes, and Vault graph pages. Those URLs redirect here.

Source: `src/pages/explainers.astro` (`section="explainers"`), `src/components/LinkedGraph.astro`, `src/scripts/ndc-graph.ts` (`bindTips`), `src/scripts/ndc-board.ts` (`bindViews`), `astro.config.ts` (redirects).

## Sub-features

- `explainers-title` is `header.mast span.title` text `Explainers`. `p.sum` is `Every note on the site, grouped by section.` `span.here` is `Explainers`. The nav link `Explainers` has class `current`.
- `explainers-graph` is two inline SVGs from `LinkedGraph`. At laptop width `div.hmap-wide` shows `svg#hmap` (960×389). At `max-width: 45.98rem` that pane hides and `div.hmap-narrow` shows `svg#hmapn` (326×540). Both are `svg.diagram` (`role="img"`). The `aria-label` is `All N wiki pages in G groups, with the links between them`. Group names are `text.gl`. Links are `g.lk path`. A hidden cut is `path.cut`. Nodes are `a.node` with `href` from `slugToUrl` (`src/components/LinkedGraph.astro`) and `aria-label` set to the note title. A click opens that note. Hover uses `g[data-tip]` (`bindTips` in `src/scripts/ndc-graph.ts`) and adds class `is-on` on the svg. `bindTips` calls `preventDefault` only when `href` is `#`. Do not require a fixed page count or a fixed group count.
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
- **Read it.** URL stays on `/explainers/`. `header.mast span.title` is `Explainers`. `button[data-view="sections"]` has `aria-pressed="true"`. `svg.diagram` is present. `.ex-hubs` is present.
- **Switch view.** Click the button named `A to Z`.
- **View state.** That button has `aria-pressed="true"`. `div.vw[data-view="az"]` has class `on`. `div.vw[data-view="sections"]` does not.
- **Open a graph node.** Click one `svg#hmap a.node`. The URL is that node's `href` (a wiki path, not `/explainers/` and not `#`). `div#page-article` is present.
- **Open a topic.** Go back to `/explainers/`. Click the `.ex-hubs a` whose `h3` is `Learning systems`.
- **Resulting state.** The URL is `/wiki/Dimensions/Dimensions-of-Learning/`. `header.mast span.title` is `Dimensions of Learning`.

- **Proof.** Screenshot the Explainers mast with the view switcher, and the note mast after the topic click.

## Gotchas

- `/map/`, `/notes/`, and `/graph/` redirect to `/explainers/` (`astro.config.ts`). Do not expect `h1` `The vault`, `h2` `Condensed`, or `h1` `Vault graph`.
- `/domains/learning/` and `/folder/wiki/Story-Craft/` are 301 to `/explainers/`. There is no `.moc__title` folder listing.
- There is no `input[data-map-search]`, no `button[data-map-domain]`, and no `section[data-content-map]`.
- The graph is inline SVG, not a canvas and not `/graph.json`.
- Do not assert a fixed page count or a fixed group count. The graph `aria-label` is `All N wiki pages in G groups, with the links between them`. This page has no `p.kicker`. The page-count kicker is on Home, in the Explainers column.
