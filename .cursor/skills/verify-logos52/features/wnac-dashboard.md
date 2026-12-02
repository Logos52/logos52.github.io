# WNAC dashboard

The WNAC dashboard is a static demo of the finance screen, on demo data. It has its own sidebar. It does not use the Logos52 bar. The WNAC project page embeds it and links here. It is not a card on `/projects/` or on Home.

Source: `public/projects/wnac/dashboard/index.html`. The parent link is `Open it on its own` in `public/projects/wnac/index.html` (`href="/projects/wnac/dashboard/"`). The iframe on that page uses the same src. `designedProjectPages()` in `astro.config.ts` lists `wnac` and does not list this dashboard URL.

## Sub-features

- `dash-shell` is `#app`. There is no `header.ia-bar` and no `input#site-search`. The document title is `WNAC, demo data`.
- `dash-nav` is `.nav a[data-view]`: `dashboard`, `journal`, `transactions`, `accounts`, `categories`, `recurrings`. A click calls `showView`, which sets `display` on `#view-<name>` and class `active` on the matching link. The address does not change.
- `dash-home` is `#view-dashboard`. Its `.topbar h1` is `Dashboard`. That view is the one shown on load, and `.nav a[data-view="dashboard"]` has class `active`.
- `dash-journal` is `#view-journal`. Its `.topbar h1` is `Journal`. The other views start at `display: none`.

## How to get to it (user POV)

From the WNAC page, click `Open it on its own`, or open http://127.0.0.1:4321/projects/wnac/dashboard/.

## Driving it with computerUse

Preconditions:

- Doctor passed.

- **Open the dashboard.** On `npm run preview`, go to `/projects/wnac/dashboard/`. On the dev server `launch.sh` starts, that path is a 404; open `/projects/wnac/dashboard/index.html` (same file).
- **Read it.** `.topbar h1` inside `#view-dashboard` is `Dashboard`. `.nav a[data-view="dashboard"]` has class `active`. `header.ia-bar` is absent.
- **Switch view.** Click `.nav a[data-view="journal"]` (name `Journal`).
- **View state.** That link has class `active`. `.nav a[data-view="dashboard"]` does not. `#view-journal` is displayed and its `h1` is `Journal`. The address stays on the URL you opened.

- **Proof.** Screenshot the dashboard after Journal is the active nav link (the Journal heading visible).

## Product gaps

`GET /projects/wnac/dashboard/` on `npm run dev` is Astro's 404. The WNAC page's iframe and "Open it on its own" link use that href. `npm run preview` returns 200. On dev, `/projects/wnac/dashboard/index.html` is 200. The view switch above was driven on that `index.html` URL.

## Gotchas

- `.nav a` named `Journal` is this demo's money journal. It is not `/journal/` and not the site nav.
- Sidebar account rows and the flex dial are demo figures. Do not require a dollar amount as the proof. The proof is the view switch.
