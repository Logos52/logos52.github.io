# Builders' Logs 2026

Builders' Logs 2026 is a static project page. A year chart and a use-case list select one of thirteen builders. The Projects whiteboard, list, and activity views, and the Home Projects column, link here. The wiki note of the same name is a different page.

Source: `public/projects/builders-logs-2026/index.html`. The card href is `/projects/builders-logs-2026/` in `src/data/projects-views.html` and `src/data/home-works.html`. `[...slug].astro` lists `projects/builders-logs-2026` in `designed`, so the vault note is not this URL.

## Sub-features

- `logs-title` is `header.mast span.title` text `Builders' Logs 2026`. The page is `div#page-project`. `span.here` is `Projects`. `nav.meta-links a[href="/projects/"]` has class `current`.
- `logs-year` is `svg#lgw` (`aria-label` starts with `13 builders`). The detail panel is `#lg-who`. On load the script calls `pick(0, …)`, so the heading is `Lauren Tan`.
- `logs-usecase` is `button.uc`. `Email and inbox triage bots` has `data-p="10"`. A click runs `pick` and `#lg-who h3` becomes `Sam Sokolin`.
- `logs-wiki` is the Links row `a.rw` to `/wiki/Systems/AI--and--Agentic-Systems/Builders'-Logs-2026/`. That row opens the article feature, not this page.

## How to get to it (user POV)

From Projects or Home, click `Builders' Logs 2026`. Or open http://127.0.0.1:4321/projects/builders-logs-2026/.

## Driving it with computerUse

Preconditions:

- Doctor passed.
- Laptop width.

- **Open the page.** On `npm run preview`, go to `/projects/builders-logs-2026/`. On the dev server `launch.sh` starts, that path is a 404; open `/projects/builders-logs-2026/index.html` (same file).
- **Read it.** `header.mast span.title` is `Builders' Logs 2026`. `svg#lgw` is present. `#lg-who h3` text includes `Lauren Tan`.
- **Pick a use case.** Click `button.uc` named `Email and inbox triage bots`.
- **Resulting state.** The address stays on the URL you opened. `#lg-who h3` text includes `Sam Sokolin`.

- **Proof.** Screenshot the mast and the `#lg-who` heading after the click.

## Product gaps

`GET /projects/builders-logs-2026/` on `npm run dev` is Astro's 404. The Home card and the Projects whiteboard, list, and activity row use that href. `npm run preview` returns 200 and the mast is `Builders' Logs 2026`. On dev, `/projects/builders-logs-2026/index.html` is 200.

## Gotchas

- Do not treat `/wiki/Systems/AI--and--Agentic-Systems/Builders'-Logs-2026/` as this page. That URL is the article feature. This page has no `#page-article` and no `#article-facts`.
- The menu on this file omits This page on GitHub and History of this page.
