# Journal

The journal is a month board with four views and an AI-news toggle. A linked row opens a journal note. A surface slot with no note is a `div.jr-row` and does not navigate. A Year row stays on `/journal/` and selects that month. Threads groups entries by thread. Only the Tsumugu thread drops a leading `Tsumugu` when a colon or dash follows it.

Source: `src/pages/journal.astro` (`section="journal"`, `threadTitle`), `src/components/JournalRow.astro`, `src/lib/journal-board.ts`, `src/lib/journal.ts` (frontmatter `thread`), `src/lib/journal-match.ts` (`threadOf`), `src/data/journal-surface.json`, `src/scripts/ndc-board.ts` (`bindViews`, `bindJournal`), `src/styles/ndc/part-08.css` (news button, `nonews`, thread rail).

## Sub-features

- `journal-title` is `header.mast span.title` text `Journal`. `span.here` is `Journal`. The nav link `Journal` has class `current`.
- `journal-views` is `div.jr-views` (`role="group"`, `aria-label="View"`). Buttons: `Months` (`data-view="months"`, default `aria-pressed="true"`), `Two tracks` (`tracks`), `Year` (`year`), `Threads` (`threads`). `bindViews` sets `data-view` on `div.jr` and class `on` on the matching `div.jv`.
- `journal-months` lists entry rows and, when the week has news, external `a.jr-row` with `target="_blank"`. A note is `a.jr-row` (`href` like `/journal/YYYY-MM-DD-…/`). A surface row with an empty href is `div.jr-row` (`JournalRow.astro`).
- `journal-news` is `button.jr-newsbtn` text `AI news`, default `aria-pressed="true"`. The button is visible only while `div.jr` is `data-view="months"`. A click sets `aria-pressed` to the opposite and toggles class `nonews` on `div.jr`. `nonews` hides `.jr-news` in the Months panel. The Two tracks news column stays.
- `journal-year` rows are `a.jy-row[data-month]`. The click runs `showMonth` (`preventDefault` in `src/scripts/ndc-board.ts`). The URL stays `/journal/`. `div.jr` gets `data-month`. The Year panel stays visible; `showMonth` does not switch the view to Months.
- `journal-threads` is `div.jv[data-view="threads"]`. Sections are `h2.sec-h` thread names (`Tsumugu`, `Language study`, `Worldviews`, `Models and agents`, `Writing`, `Wiki and site`, `Other`). An entry uses its frontmatter `thread` when that is set, otherwise `threadOf(title)`. In the Tsumugu section only, `threadTitle` drops a leading `Tsumugu` when the next mark is `:`, an em dash, an en dash, or `-`. `Tsumugu: authoring opens…` shows as `authoring opens (53 entries), encoding review reshapes the entry contract`. `Tsumugu PRD set authored (core + ed)` keeps the word, because a letter follows it. The same prefix in another thread is not stripped. `div.jr-thnav` (the thread names) shows only in this view. The month rail is hidden.
- `journal-rail` month links (`a.jr-mn[data-month]`) call `showMonth` and do not leave the page. On Months, the rail is the calendars and month abbreviations. On Threads, that rail is replaced by `div.jr-thnav`.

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
- **Toggle news.** The news button is not visible on Two tracks. Click `Months` to restore that panel. Click `button.jr-newsbtn`.
- **News state.** The button has `aria-pressed="false"` and `div.jr` has class `nonews`. The Months `.jr-news` blocks are hidden. Click the button again to restore them.
- **Year row.** Click `Year`, then one `a.jy-row` (the month name is a `b`, not a heading). The URL stays `/journal/`. `div.jr` has a non-empty `data-month`. The Year panel is still the visible view.
- **Threads.** Click `Threads`. `div.jr` has `data-view="threads"`. `div.jv[data-view="threads"]` has class `on`. `button.jr-newsbtn` is not visible. An `h2.sec-h` reads `Tsumugu`, and `div.jr-thnav` is visible. In that section, the authoring row does not start with `Tsumugu:`, and `Tsumugu PRD set authored (core + ed)` still does.

- **Proof.** Screenshot the Journal mast on Months, the Two tracks panel, Threads with the Tsumugu section in view, and Months after AI news is off.

## Gotchas

- There is no `/journal/calendar/` link on this page.
- `a.jr-row` is not a search row. Typing in `#site-search` on this page does not hide those rows. Enter leaves for `/?q=`.
- News links use `target="_blank"`. Their hrefs are the external URLs in `journal-surface.json` (the maker's own post). An entry link stays on this origin. Do not require a particular entry title outside the Threads examples above. The note supplies the title. A matching row in `journal-surface.json` can replace it. News titles come from the surface file.
