# Scripts

Utility scripts for indexing, source processing, and wiki maintenance.

## Speed benchmark

`npm run bench:speed -- --runs 5 --out result.json` times the published site in headless Brave (`BRAVE_PATH` overrides the Brave location). It changes nothing on the site.

- **fresh:** each page in a new browser context, with an empty cache and a new connection.
- **repeat:** the same page again in that context, with the cache warm.
- **click:** a new context opens the start page, the pointer rests on a link for 600 ms, then clicks it. The time runs from the click to the first paint the reader sees; a prerendered page counts from the moment it is shown.
- **headers:** the cache headers of the files the home page loads.

`--base <url>` measures another address. Times are in ms, as the median of the runs with the 95th percentile in brackets. KB counts bytes transferred, headers included.
