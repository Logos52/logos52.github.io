# Tsumugu Story Board

Tsumugu Story Board is a static landing page for the planning tool. Three maps describe Lanes, Grid, and Wall. Those maps, and a Board row, open the tool. The tool's own view buttons switch among the same three views.

Source: `public/projects/tsumugu-story-board/index.html` (the landing). The tool is `public/projects/tsumugu-story/board/index.html` (view buttons are written by its inline script). The Tsumugu project page links here (`public/projects/tsumugu/index.html`, card `h3` `Tsumugu Story Board`, `href="/projects/tsumugu-story-board/"`), and so does the same card on the Projects whiteboard and its row in the list (`src/data/projects-views.html`). The story page also has a row to this URL.

## Sub-features

- `board-title` is `header.mast span.title` text `Tsumugu Story Board`. The page is `div#page-project`.
- `board-maps` are the three `a.sbp-map` links under the `Board` heading. Their hrefs are `/projects/tsumugu-story/board/#view=lanes&book=1`, `/projects/tsumugu-story/board/#view=grid&book=1`, and `/projects/tsumugu-story/board/#view=wall&book=1`. The visible names are `Lanes`, `Grid`, and `Wall`. The Binder heading uses the same class for three other links. Count the Board three, not every `a.sbp-map` on the page.
- `board-views` live on the tool page, not the landing. After that page's script runs, `#views` holds `button[data-view="lanes"]`, `button[data-view="grid"]`, and `button[data-view="wall"]`. Lanes starts `aria-pressed="true"` when the URL has no hash, or `#view=lanes`. The Grid and Wall map links open with that view pressed and Lanes `aria-pressed="false"`. A click moves `aria-pressed="true"` onto the chosen button.

## How to get to it (user POV)

From Projects or the Tsumugu project page, click the card `Tsumugu Story Board`. Or open http://127.0.0.1:4321/projects/tsumugu-story-board/.

## Driving it with computerUse

Preconditions:

- Doctor passed.

- **Open the landing.** On `npm run preview`, go to `/projects/tsumugu-story-board/`. On the dev server `launch.sh` starts, that path is a 404; open `/projects/tsumugu-story-board/index.html`.
- **Read it.** `header.mast span.title` is `Tsumugu Story Board`. The three map hrefs point at `/projects/tsumugu-story/board/`.
- **Open the tool.** On dev, go to `/projects/tsumugu-story/board/index.html` with no hash. The directory URL is a 404 on that server. The document title is `Tsumugu Story board`. A `#view=grid` or `#view=wall` URL starts on that view, so Lanes is not pressed.
- **Switch view.** Wait for `button[data-view="lanes"]` with `aria-pressed="true"`. Click `button[data-view="grid"]`.
- **View state.** That button has `aria-pressed="true"`. `button[data-view="lanes"]` has `aria-pressed="false"`.

- **Proof.** Screenshot the landing mast with the three maps, and the tool after Grid is pressed.

## Product gaps

`GET /projects/tsumugu-story-board/` and `GET /projects/tsumugu-story/board/` on `npm run dev` are Astro's 404s. The landing's map links and the story page's board link use the directory URL, so those clicks 404 on dev. `index.html` on each path is 200. `npm run preview` returns 200 for the directory URLs.

## Gotchas

- The binder (`/projects/tsumugu-story/binder/`) is on this landing and is not this feature.
- Do not require a particular lesson card. The proof is the view button.
