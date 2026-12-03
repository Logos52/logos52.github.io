# Scripts

Utility scripts for indexing, source processing, and wiki maintenance.

## Speed benchmark

`npm run bench:speed -- --runs 5 --out result.json` times the published site in headless Brave (`BRAVE_PATH` overrides the Brave location). It changes nothing on the site.

- **fresh:** each page in a new browser context, with an empty cache and a new connection.
- **repeat:** the same page again in that context, with the cache warm.
- **click:** a new context opens the start page, the pointer rests on a link for 600 ms, then clicks it. The time runs from the click to the first paint the reader sees; a prerendered page counts from the moment it is shown.
- **headers:** the cache headers of the files the home page loads.

`--base <url>` measures another address. Times are in ms, as the median of the runs with the 95th percentile in brackets. KB counts bytes transferred, headers included.

## Pixel check

`node tools/scripts/pixel-check.mjs --before <dist> --after <dist> --changed` serves two built sites the way GitHub Pages does and compares full-page screenshots in headless Brave. It exits with 1 if any capture differs.

- **Pages:** home, Journal, Explainers, Projects, About, a wiki page and the Tsumugu story page, plus with `--changed` every page whose HTML differs between the two builds. `--pages /,/about/` sets the list.
- **Variants:** desktop 1440 × 900 and phone 390 × 844, each in light and dark, with reduced motion on.
- **Before each capture:** the page is scrolled through so every image loads, and animations are paused at their start.
- **Moving pages:** a page that does not give the same screenshot twice is captured up to three times on each side and passes when any capture matches.
- `--out <dir>` keeps the two screenshots of each capture that differs.
