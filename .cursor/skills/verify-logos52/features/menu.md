# Menu

The menu is the panel behind `summary[aria-label="Menu"]`. It holds Settings and Tools. The four header links stay in `nav.meta-links` at laptop width. This panel is not how you reach Explainers, Projects, Journal, or About on a wide window.

Source: `src/layouts/Shell.astro` (the `details.menu` markup). `Base.astro` wraps Shell and passes `source` through. `public/site/settings.js`, `public/site/menu.js`, `src/styles/ndc/settings.css`, `src/styles/ndc/chrome.css`, `src/pages/site/pages.json.ts`. Static pages copy a panel and load the same two scripts. `menu.js` appends `/site/speed.js` on `window` `load`. While `document.prerendering` is true it pauses CSS animations, and on `prerenderingchange` it removes that pause and reapplies the stored theme, text, notes, and contrast. A normal visit has `document.prerendering` false, so those waits do not run.

## Sub-features

- `menu-open` is `summary[aria-label="Menu"]` on `details.menu`. The panel has an About group (X, GitHub, Instagram), a Settings group (`#mx-h-set`), and a Tools group (`#mx-h-tools`).
- `menu-appearance` is `button[data-theme-set]` for `light`, `dark`, and `auto` (`aria-label="Follow this device"`). The click stores that button's value in `logos52-theme`. `light` and `dark` also set `html[data-theme]` to that value. `auto` stores `auto` and sets `data-theme` to `light` or `dark` from `prefers-color-scheme`. The attribute is never `auto`. The Auto button is `aria-pressed="true"` while the stored value is `auto`.
- `menu-text` is `button[data-text-set]` for `s` (Smaller), `m` (Standard), and `l` (Larger). The click sets `html[data-text]` and `logos52-text`.
- `menu-notes` is `button[data-notes-set]` `on` / `off` (Side comments). The click sets `html[data-notes]` and `logos52-notes`. What Off does to an article is the Article feature.
- `menu-contrast` is `button[data-contrast-set]` `std` (Standard) and `more` (Stronger). The click sets `html[data-contrast]` and `logos52-contrast`.
- `menu-save` is `button[data-act="save"]`. A click stores this page in `localStorage` `logos52-saved` as `{t, u}`, sets `aria-pressed="true"`, and the label becomes `Saved. Remove this page`. The saved list is `[data-box="saved"]`.
- `menu-random` is `a[data-act="random"]`. Opening the menu fetches `/site/pages.json` (`src/pages/site/pages.json.ts`, wiki notes as `{t, u}`). The click goes to a wiki URL other than the current page.
- `menu-tools` also lists Recently read (`logos52-recent`), Report an error, RSS (`/rss.xml`), and Keyboard shortcuts (`/` and Esc). This page on GitHub and History of this page render when the page passes `source` (`Shell.astro`). Home does (`source="index.md"`). `src/pages/personal.astro` and the digital-gardeners pages pass no `source`, so those two links are absent. The static story, core, and story-board pages omit them. The designed Builders' Logs, Tsumugu Encoding Dictionary, and WNAC pages omit them too. About and the Tsumugu hub include them. GitHub, history, and the error report open on `github.com`. RSS is `href="/rss.xml"` with `target="_blank"`, so it stays on this origin and opens a new tab.

## How to get to it (user POV)

The control is on every page that uses the bar. Click the menu button. Do not use it to reach the four nav links at laptop width.

## Driving it with computerUse

Preconditions:

- Doctor passed.
- Laptop width.

- **Open it.** On `/`, click `summary[aria-label="Menu"]`. `details.menu` is open. `#mx-h-set` is `Settings`. `#mx-h-tools` is `Tools`. `button[data-theme-set="auto"]` is present.
- **Set three preferences.** Click `button[data-text-set="l"]`, `button[data-contrast-set="more"]`, and `button[data-theme-set="dark"]`. `html` has `data-text="l"`, `data-contrast="more"`, and `data-theme="dark"`. `localStorage` keys `logos52-text`, `logos52-contrast`, and `logos52-theme` are `l`, `more`, and `dark`. Each of those buttons has `aria-pressed="true"`.
- **Save the page.** Click `button[data-act="save"]`. `aria-pressed` is `true`. The label is `Saved. Remove this page`. `[data-box="saved"]` is not hidden. `logos52-saved` includes `"u":"/"`.
- **Random page.** With the menu open (so `/site/pages.json` has been fetched), click `a[data-act="random"]`. The URL starts with `/wiki/` and is not `/`.

- **Proof.** Screenshot the open menu, and the page the random link opened.

## Gotchas

- `.mx-nav` (Home and the four section links) is `display: none` above `45.98rem`. It appears only when `nav.meta-links` is hidden.
- A direct visit writes this page into `logos52-recent` at once. `public/site/menu.js` calls `visit(HERE)` when `document.prerendering` is false. A prerendered document waits for `prerenderingchange`, so a page that was only prepared in the background is not stored until it is shown. The stored current page is left out of the visible Recently read list.
- A fresh profile has `logos52-notes` unset, and the script treats that as `on`. A later drive of Bear Hunter must turn Side comments back on if this drive left them off.
- Random page does nothing useful until `/site/pages.json` returns. The menu fetches it when `details.menu` opens.
