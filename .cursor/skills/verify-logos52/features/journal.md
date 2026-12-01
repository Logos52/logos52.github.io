# Journal

The journal is a month board with four views and an AI-news toggle. An entry row opens a journal note. A news row opens off this site in a new tab. A Year row stays on `/journal/` and selects that month.

Source: `src/pages/journal.astro` (`section="journal"`), `src/lib/journal-board.ts`, `src/data/journal-surface.json`, `src/scripts/ndc-board.ts` (`bindViews`, `bindJournal`).

## Sub-features

- `journal-title` is `header.mast span.title` text `Journal`. `span.here` is `Journal`. The nav link `Journal` has class `current`.
- `journal-views` is `div.jr-views` (`role="group"`, `aria-label="View"`). Buttons: `Months` (`data-view="months"`, default `aria-pressed="true"`), `Two tracks` (`tracks`), `Year` (`year`), `Threads` (`threads`). `bindViews` sets `data-view` on `div.jr` and class `on` on the matching `div.jv`.
- `journal-months` lists `a.jr-row` entries (`href` like `/journal/YYYY-MM-DD-…/`) and, when the week has news, external `a.jr-row` with `target="_blank"`.
- `journal-news` is `button.jr-newsbtn` text `AI news`, default `aria-pressed="true"`. A click sets `aria-pressed` to the opposite and toggles class `nonews` on `div.jr`.
- `journal-year` rows are `a.jy-row[data-month]`. The click runs `showMonth` (`preventDefault` in `src/scripts/ndc-board.ts`). The URL stays `/journal/`. `div.jr` gets `data-month`.
- `journal-rail` month links (`a.jr-mn[data-month]`) call `showMonth` and do not leave the page.

## How to get to it (user POV)

Click the nav link `Journal`, or open http://127.0.0.1:4321/journal/. Home's `All journal entries` link lands here.

## Driving it with computerUse

Preconditions:

- Doctor passed.
- Laptop width.

- **Open the board.** Go to `/journal/`.
- **Read it.** `header.mast span.title` is `Journal`. `button[data-view="months"]` has `aria-pressed="true"`. `div.jv[data-view="months"]` has class `on`.
- **Switch view.** Click the button named `Two tracks`.
- **View state.** `div.jr` has `data-view="tracks"`. `div.jv[data-view="tracks"]` has class `on`. `div.jv[data-view="months"]` does not. The `Two tracks` button has `aria-pressed="true"`.
- **Toggle news.** Click `Months` to restore that panel. Click `button.jr-newsbtn`.
- **News state.** The button has `aria-pressed="false"` and `div.jr` has class `nonews`.
- **Year row.** Click `Year`, then one `a.jy-row`. The URL stays `/journal/`. `div.jr` has a non-empty `data-month`.

- **Proof.** Screenshot the Journal mast on Months, and the same page after Two tracks (the tracks panel visible).

## Gotchas

- There is no `/journal/calendar/` link on this page.
- `a.jr-row` is not a search row. Typing in `#site-search` on this page does not hide those rows. Enter leaves for `/?q=`.
- News links use `target="_blank"`. An entry link stays on this origin. A Year row does not open a note. Do not require a particular entry title. A day that matches a `journal-surface.json` row shows that row's title. Other days show the note title. News titles come from the surface file.
