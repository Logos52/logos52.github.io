# Tsumugu Webapplets

Tsumugu Webapplets is a static project page for the exercises at `https://logos52.github.io/tsumugu-webapplets/`. The applets that are ready run inside the page. The plan lists all 114. The Projects whiteboard and list, and the Tsumugu project page, link here.

Source: `public/projects/tsumugu-webapplets/index.html`, with pictures in `public/media/tsumugu-webapplets/`. The card href is in `src/data/projects-views.html` and `public/projects/tsumugu/index.html`. A program writes the page, its pictures and its two cards from the README and the catalogue of `Logos52/tsumugu-webapplets`. It is in the owner's work repository, under `handoffs/tsumugu-webapplets-2026-12-21/kit/`. When an applet becomes ready, run it again. A change made in the HTML by hand is lost at the next run. No vault note has this slug.

## Sub-features

- `applets-title` is `header.mast span.title` text `Tsumugu Webapplets`. The page is `div#page-project`. `span.here` is `Projects`. `nav.meta-links a[href="/projects/"]` has class `current`.
- `applets-pick` is `#tw-now button[data-pick]`, one for each applet that is ready: `listen-and-pick` and `write-from-memory`. The pressed one shows its `[data-panel]`. The other panel is `hidden`.
- `applets-run` is `button[data-run]`, the picture with `Run it here` on it. A press adds an `iframe` to `.tw-stage` and says `Loading`. When the applet reports that it is ready, `.tw-stage` gets class `on` and the frame takes the place of the picture. Before a press the page asks nothing of the applets' site. Picking the other applet takes the frame away. The frame follows the light or dark setting of the page.
- `applets-plan` is four `details.tw-group` (Vocabulary, Exercises, Grammar, Handwriting), closed on load. Each summary shows one `.tw-marks span[data-no]` for each applet. A click on a mark opens its group and gives `#applet-{no}` class `hit`. The address `#applet-97` does the same on load.

## How to get to it (user POV)

From Projects or the Tsumugu project page, click `Tsumugu Webapplets`. Or open http://127.0.0.1:4321/projects/tsumugu-webapplets/.

## Driving it with computerUse

Preconditions:

- Doctor passed.
- Laptop width.
- The machine can reach `https://logos52.github.io/tsumugu-webapplets/`. The frame loads the published applet, also when this site runs on localhost.

- **Open the page.** On `npm run preview`, go to `/projects/tsumugu-webapplets/`. On the dev server `launch.sh` starts, that path is a 404; open `/projects/tsumugu-webapplets/index.html` (same file).
- **Read it.** `header.mast span.title` is `Tsumugu Webapplets`. `button[data-pick="listen-and-pick"]` has `aria-pressed="true"`. There is no `iframe` on the page. `.tw-marks span` count is 114.
- **Run an applet.** Click `button[data-run]` in the visible panel. Wait for `.tw-stage.on`. The frame shows a `Start` button.
- **Pick the other one.** Click `button[data-pick="write-from-memory"]`. It has `aria-pressed="true"`, and the page has no `iframe` again.
- **Open the plan.** Click `.tw-marks [data-no="97"]`. The Handwriting `details` is open and `#applet-97` has class `hit`.

- **Proof.** Screenshot the running applet, and the plan with `#applet-97` in view.

## Product gaps

`GET /projects/tsumugu-webapplets/` on `npm run dev` is Astro's 404. The cards use that href. `npm run preview` returns 200 and the mast is `Tsumugu Webapplets`. On dev, `/projects/tsumugu-webapplets/index.html` is 200.

## Gotchas

- The applet is another site in a frame. Its controls are not in this document. Reach them through the frame.
- If the applet does not load in 30 seconds, the button says `It did not load. Try again`. Report the address that failed, not a fault of this page.
- An applet keeps its progress in the browser under the applets' own address. A second drive can start in the middle of a round.
- Each picture is there twice, light and dark. The hidden one is not loaded.
