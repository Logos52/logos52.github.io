# WNAC

WNAC is a static project page for Wedge Needs A Copilot. It embeds the demo dashboard and links to that dashboard on its own URL. The Projects whiteboard, list, and activity views, and the Home Projects column, link here. The vault note `projects/wnac.md` is not this page.

Source: `public/projects/wnac/index.html`. The card href is `/projects/wnac/` in `src/data/projects-views.html` and `src/data/home-works.html`. `[...slug].astro` lists `projects/wnac` in `designed`, so the catch-all does not emit this URL.

## Sub-features

- `wnac-title` is `header.mast span.title` text `WNAC / Wedge Needs A Copilot`. The page is `div#page-project`. `span.here` is `Projects`. `nav.meta-links a[href="/projects/"]` has class `current`.
- `wnac-frame` is `iframe[title="The WNAC dashboard, running on demo data"]`. Its `src` is `/projects/wnac/dashboard/`.
- `wnac-open` is the figcaption link `Open it on its own` (`href="/projects/wnac/dashboard/"`). That destination is the WNAC dashboard feature.
- `wnac-links` includes `a.rw` text `Code` to `https://github.com/Logos52/wnac`. That leaves the origin. The mapped control is the on-site dashboard link.

## How to get to it (user POV)

From Projects or Home, click `WNAC` or `WNAC / Wedge Needs A Copilot`. Or open http://127.0.0.1:4321/projects/wnac/.

## Driving it with computerUse

Preconditions:

- Doctor passed.
- Laptop width.

- **Open the page.** On `npm run preview`, go to `/projects/wnac/`. On the dev server `launch.sh` starts, that path is a 404; open `/projects/wnac/index.html` (same file).
- **Read it.** `header.mast span.title` is `WNAC / Wedge Needs A Copilot`. The iframe title is `The WNAC dashboard, running on demo data` and its `src` is `/projects/wnac/dashboard/`. The link `Open it on its own` has that same href.
- **Stop.** Do not follow the directory href on dev. The dashboard feature opens `/projects/wnac/dashboard/index.html`.

- **Proof.** Screenshot the mast with the dashboard figure.

## Product gaps

`GET /projects/wnac/` on `npm run dev` is Astro's 404. The Home card and the Projects rows use that href. `npm run preview` returns 200 and the mast is `WNAC / Wedge Needs A Copilot`. On dev, `/projects/wnac/index.html` is 200. The embedded iframe `src` is the directory URL, so on dev the frame is the same Astro 404 until preview.

## Gotchas

- This page is not `#page-article`. Do not look for Kind or Updated.
- The menu on this file omits This page on GitHub and History of this page. The Links row `Code` is a different control.
