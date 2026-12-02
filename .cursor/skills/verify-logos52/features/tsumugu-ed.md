# Tsumugu Encoding Dictionary

Tsumugu Encoding Dictionary is a static project page. Seven sample entries sit in a switcher. The Projects whiteboard, list, and activity views, and the Home Projects column, link here. The pieces band on Home still sends the words "a dictionary" to `https://tsumugu-ed.com`.

Source: `public/projects/tsumugu-ed/index.html`. The card href is `/projects/tsumugu-ed/` in `src/data/projects-views.html` and `src/data/home-works.html`. `[...slug].astro` lists `projects/tsumugu-ed` in `designed`, so the vault note is not this URL.

## Sub-features

- `ed-title` is `header.mast span.title` text `Tsumugu Encoding Dictionary`. The page is `div#page-project`. `span.here` is `Projects`.
- `ed-switch` is `div.ed-row` (`role="group"`, `aria-label="Seven entries"`). Buttons are `button.ed-b` with `data-h`. On load the script calls `open` on the first sample, `很`, so that button is `aria-pressed="true"` and `.ed-p[data-h="很"]` has class `on`. Other `.ed-p` stay `display: none`.
- A click on `button.ed-b[data-h="好"]` presses that button and puts class `on` on `.ed-p[data-h="好"]`. The address does not change. The open entry's definition line is `p.ed-df`.
- `ed-out` is `a` text `Full entry` inside the open panel. Those hrefs are `https://tsumugu-ed.com/c/…` and leave the origin. The switcher itself does not.

## How to get to it (user POV)

From Projects or Home, click `Tsumugu Encoding Dictionary`. Or open http://127.0.0.1:4321/projects/tsumugu-ed/.

## Driving it with computerUse

Preconditions:

- Doctor passed.

- **Open the page.** On `npm run preview`, go to `/projects/tsumugu-ed/`. On the dev server `launch.sh` starts, that path is a 404; open `/projects/tsumugu-ed/index.html` (same file).
- **Read it.** `header.mast span.title` is `Tsumugu Encoding Dictionary`. `button.ed-b[data-h="很"]` has `aria-pressed="true"`. `.ed-p[data-h="很"]` has class `on`.
- **Switch entry.** Click `button.ed-b[data-h="好"]` (accessible name starts with `好`).
- **Entry state.** That button has `aria-pressed="true"`. `button.ed-b[data-h="很"]` has `aria-pressed="false"`. `.ed-p[data-h="好"]` has class `on` and its `p.ed-df` includes `good`. The address stays on the URL you opened.

- **Proof.** Screenshot the entry row with `好` pressed and the open panel visible.

## Product gaps

`GET /projects/tsumugu-ed/` on `npm run dev` is Astro's 404. The Home card and the Projects whiteboard, list, and activity row use that href. `npm run preview` returns 200 and the mast is `Tsumugu Encoding Dictionary`. On dev, `/projects/tsumugu-ed/index.html` is 200.

## Gotchas

- Do not follow `Full entry` or a family link (`a.ed-t`). Those open `tsumugu-ed.com`.
- The menu on this file omits This page on GitHub and History of this page.
