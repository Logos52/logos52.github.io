# Logos52 design language

Drawn from what is built: `index.html` (Home), `about.html` (article template), and the three index pages. Fable's Home layout is the base; type follows iA's support pages.

## Page kinds
| Kind | File | Structure |
|---|---|---|
| Home | index.html | Wordmark and intro left, "Now" rail right; three columns (Projects, Journal, Explainers); Top of mind as a full-width bulleted band |
| Article | about.html | Title, one grey summary line, optional full-width opener picture, text column with figures, right rail for page facts, captions and side notes. Template for every explainer, journal entry and project page |
| Index | explainers.html, journal.html, projects.html | Title, one grey summary line, one figure, then the listing |

Index figures: Explainers has the link graph, Journal has a month calendar in its rail, Projects has picture cards.

## Top bar
Sticky, 49px, frosted. Left: mark, "Logos52 / Page". Right: Explainers, Projects, Journal, About, search (press / to focus), menu. The menu holds what the bar does not: About, Settings and Tools (see Menu, 29 Nov 2026).

## Colour
| Token | Light | Dark |
|---|---|---|
| Ground | #f6f6f5 | #1f2021 |
| Ink | #1a1a1a | #ececea |
| Surface (menus, search, tiles) | #ffffff | #2c2d2e |
| Accent | #00c3ff | #00c3ff |
| Link | #0090cc | #4cc9f5 |
| Muted text | ink at 70% | ink at 74% |
| Faded text, labels | ink at 46% | ink at 56% |
| Rules | ink at 10 to 14% | white at 12 to 18% |
| Highlighter | #e3f7fe | accent at 24% |

Graph nodes use one lightness and chroma, hue only varies: oklch(0.66 0.13 H) with H = 235, 150, 345, 85, 290, 30, then 192, 117, 57, 262, 317, 7 as more groups appear, plus grey #9a9a9a for a page with no links. Hues are handed out in the order of the groups' names, so a group keeps its colour as it grows or shrinks.

## Type
IBM Plex Sans (variable, embedded) for text; Monaspace Neon for diagram labels only.

Sizes are iA's scale multiplied by 45/43, so Plex's lowercase stands as tall as iA Sans's. Line heights are iA's divided by the same factor.

| Role | Size | Weight | Line height |
|---|---|---|---|
| Page title, wordmark | 29.3 to 35.6px | 700 | 1.05 |
| Section head | 23.0 to 27.2px | 700 | 1.10 |
| Article body | 16.7 to 18.8px | 450 | 1.43 |
| Home intro | 16.7 to 18.2px | 450 | 1.43 |
| List title | 15.7 to 16.7px | 700 | 1.19 |
| List description, rail, bar | 15.7 to 16.7px | 450 | 1.34 to 1.39 |
| Summary line under a title | about 15px, ink at 62% | 450 | 1.5 |
| Dates, rail labels | 12.6 to 13.6px | 450 / 700 caps | 1.2 to 1.39 |

All Plex text: letter-spacing 0.034em, word-spacing 0.064em. Titles: -0.015em. Diagram text: no added spacing. Regular text is never 400; it is 450.

## Layout
- Page width 1024px, 32px side padding, 960px inner.
- 40px under the top bar; 52px between an intro block and what follows; 44px between sections.
- Home columns 17 / 15 / 24 with a 40px gap. Index listings flow in three columns of about 250px.
- Article: text column about 656px, rail 260px, 44px gap.
- Lists: a section head with a hairline under it, then rows separated by hairlines, 11px above and below each row. No cards, borders or shadows around lists.

## Pictures and figures
- Every picture comes from the content it represents.
- Diagrams sit on a dot-paper panel (16px grid of pale dots on a faint tint), labels in Monaspace Neon, ink lines 1.5px, the usual path in blue 2px, return paths dashed.
- One drawing language per figure. Hand-placed figures (Figure 1 on About) use arrows with a slight bow, about 3% of their length. Grid figures (the statechart) use straight arrows. Do not mix.
- The Explainers graph: every wiki page a dot and every link a line, laid out as one linked graph so that groups come from the links (see Explainers graph, 29 Nov 2026). Dot size by link count, colour by group, titles on hover, no legend.
- Journal activity: Home keeps the single row of week dots; the Journal page shows one month calendar at the top of its rail.
- Project cards follow the NDC Whiteboard pattern: one picture in its own shape, a short bold title, one line beneath. A project without a picture gets its name set large on a plain tile.
- Screenshots of money tools use demo data.
- In dark mode diagrams are inverted; photographs and engravings are left as they are.

## Copy
- Keep the owner's wording. New copy is flagged.
- Never say what is not on the site. This is the one hard rule.
- Preference: reader-facing text usually leaves out production notes (how a picture or page was made) and tooling names.
- `tools/copy-lint.mjs` holds these as patterns with an allow list.
- One short summary line under a title, grey and smaller than the body. No bullets there, no label.

## Index pages (revised)
- Each section: a head with a hairline, one list of rows beneath, and a rail note beside it (count, plus the section hub's own description where one exists).
- Figures are quiet: small, mostly grey, accent used sparingly. The Journal month calendar sits at the top of the rail and is green.
- The Explainers graph is one linked graph of all the pages, in the Quartz and Obsidian manner (owner, 28 Nov). Groups show because of the links, each with its name beside it; dots are sized by the square root of link count; lines are faint and thin; titles show on hover. It replaced the five domain lobes on 29 Nov.
- Chinese text is Traditional only, set in a Traditional font.

## Home page
- The layout stays: an intro band with the wordmark and intro on the left and the "Now" rail on the right, a band of three columns, then Top of mind. The intro leads. A trial with the intro in a left rail was rejected: prose does not belong in a rail.
- Nothing on Home is typed in by hand if another page holds it. Updated is the date of the newest journal entry. The Journal column shows the four newest entries and the week dots. The Explainers count is the number of pages on the Explainers page. These are marked in the markup with `data-from` and `data-count`.
- Projects lists every project, in the order of the Projects page, with no "All projects" link.
- The page count appears once, beside the Explainers heading.
- The "Now" rail holds Updated and Underway. It sits at the far right; the intro runs wide to meet it with a 48px gap.
- 84px between the intro band and the three columns.
- Project rows have the icon on the right. In dark mode the icon tiles are inverted so they are not white.
- Top of mind highlights are quieter than the highlighter elsewhere: #edf9fe in light mode, accent at 9% in dark mode.
- Journal activity is green on every page: the week dots here and the calendar on the Journal page.
- On a phone the top bar shows the brand, the search box and the menu; the section links are in the menu.

## Journal page
- A rail on the left (220px) leads; the body is on the right, with a 44px gap. The rail stays in place while the body scrolls.
- Rail: the calendar of the month in view, the year, then the months, newest first. The month in view is bold and opens into its four weeks.
- Weeks are W1 to W4 (days 1–7, 8–14, 15–21, 22 to the end of the month), always shown with their days: "W4 22–30" in the rail, "W4 · 22–30 November" as a heading.
- Newest first at every level: months, weeks within a month, and days within a week.
- A view switcher sits above the month heading. Months is the default.
  - Months: one month at a time. Month summary, then each week: its summary, the entries with the day number to their left, then AI news under a dashed line.
  - Two tracks: one month at a time. Each week shows entries on the left and AI news on the right.
  - Year: one row per month with its calendar and the first sentence of its summary. A row opens that month in Months.
  - Threads: entries grouped by subject. The rail lists the threads.
- AI news rows are fainter than entries. Each links to its source and names the source after the headline. A toggle beside the switcher hides them in Months.
- On a phone the rail becomes one wrapping row of month names above the body.
- The thread of each entry is assigned by keywords in its title for now. It should come from a tag on the entry.

## Projects page
- In use now: a standard full-width list (name left, one sentence right) under "Current" and "Archived".
- Saved for later in `projects-cards.html`: the packed-column card layout below. It waits on real pictures.
- Packed columns after the NDC Whiteboard: three columns of fixed width (two on a tablet, one on a phone), each card placed in the shortest column, the same gap under every card.
- A card is one picture in its own proportion, a bold title, and one line of description. The picture alone dims on hover.
- Every picture is a different kind of image made from its project: a set character, a small linked graph, rows, a cell grid, a screenshot, writing that appears stroke by column.
- Retired projects sit under "Archived" as outlined name tiles, quieter than the rest.

## Open items
- The article template still needs its heading levels (h2, h3) styled; About has none.
- Index rows and constellation dots do not link to article pages yet.
- Dark-mode treatment for thumbnails and photographs.

## Tsumugu Story board and binder (27 Nov 2026)
- Two tool pages hang off the Tsumugu Story project page: `project-tsumugu-story-board.html` (Lanes, Grid, Wall) and `project-tsumugu-story-binder.html` (a tree, with index cards, an outline and one reading scroll). They are full-window tools, so they do not follow the about.html article template. Each links back to the project page and to the other.
- Both are generated. One script reads the story files in tsumugu-core and writes the pages. Per the owner (27 Nov), the copies here hold Books 1 and 2. Do not hand-edit them: change the template or the story files and rebuild.
- The project page carries a small lanes figure under the heading "Story board", with two rows that open the tools.
- Books 3, 4 and 5 are on the book lists by name and question only, per the owner (27 Nov). Lessons, thirds, cards and plant links stop at the end of Book 2.
- Status words on these pages are "drafted" and "outlined".
- Copy that is mine and not the owner's: the figure caption and the two row blurbs on the project page.

## Tsumugu Core page (28 Nov 2026)
- `project-tsumugu-core.html` follows the Story page's shell: up-link, title, the opening paragraph, then the page's own parts. The owner approved a mockup first (27 Nov).
- The reader is a working copy of the one on tsumugu.cc, cut down to four lines of podcast episode 1 (rows 24 to 27 of the episode). Each line has play, a wave (click plays from that point, drag loops a part), loop, speed (1×, .9×, .85×) and 譯. Clips sit in `media/core/`.
- Every word is a button that opens a card: reading, translation, one chip per character, the 形 line of components, and a link to the entry on tsumugu-ed.com. A chip turns the card to that character, with a way back.
- Reader level (A1 to B2) tints the words above the level and prints percent known with the labels stretch, in range and outgrown at 80 and 95, as `coverage.ts` in tsumugu-core does. A reader at a level is taken to know every word the dictionary bands at that level or lower.
- The page is generated. One script cuts the lines, clips and dictionary entries from tsumugu-core, and a second builds the page. Do not hand-edit the reader: change the cut or the scripts and rebuild.
- The second sentence of the opening does not mention AI, per the owner (27 Nov).
- Foundation figure, per the owner (27 Nov): Story, Podcast and Speak sit on Core; the Encoding Dictionary is part of Core, under every word and character.
- Copy that is mine and not the owner's: the reader's caption, the three small labels inside the Core box, the headings "Foundation" and "Links", the row names Reader, Episode 1 and Code, and the label "Reader level".
- Speakers are a colour dot plus the name, because the cast colours fail contrast behind small text. The card's link is ink with an underline for the same reason.
- The Tsumugu Core card on the Tsumugu page and the three Tsumugu Core entries on Projects open this page.

## Article format (28 Nov 2026)
- `article-template.html` is now a real page, Bear Hunter System, set the way About is set. The owner approved the mock, ruled on six suggestions and said proceed on the revision (28 Nov). The placeholder page it replaces is in the canvas history.
- Per the owner: an article mixes its text with diagrams, pictures, highlighted phrases, side comments and links, as About does. A page of prose alone asks for too much focus. Statecharts are planned heavily, perhaps one a page.
- Per the owner: the sidebar on an article holds added context, which is a quick TLDR of a paragraph, context, a comment, or a figure's caption. Comments are used sparingly and attach to important paragraphs and to figures, statecharts and images. Blank sidebar beside a paragraph that needs no comment is intended. Section lists and other ways of organising belong on hub pages.
- Kind and Updated sit at the top of the sidebar. On a phone they are one line under the summary line.
- One TLDR at the top: the grey summary line. The text starts at its first real paragraph or figure. 21 of the 121 pages on main open with a summary quote; here the grey line carries it and the quote is left out.
- About's diagram style is the standard for figures (owner, 28 Nov). 31 pages on main carry 48 figures drawn in another style.
- A figure opens larger on click or tap, in the lightbox the pictures use. On a phone it opens at full size to pan and pinch. The owner turned down a second, tall drawing for phones, because each chart would be drawn twice.
- Default for comments: about one a section, on the paragraph that carries the point, plus a caption on every figure. Test: the summary line, the figures and the comments alone give the page's point.
- The page ends with Related pages, Sources and Linked from. Every link there carries its sentence.
- Mine and not the owner's on this page: the three side comments, the figure caption, the redrawn statechart (its two return paths and the hand-off come from "Running the full system"), and the four sentences under Related pages. The page's own text is as it is on main.
- h2 is styled on this page, which covers part of the first open item above. h3 is not styled yet; 21 of the 121 pages use it.
- Not decided: who writes the side comments on the other pages; whether pictures go only where one fits (no page on main has a picture, 31 have drawn figures).
- About's own two diagrams are as they were and do not open larger.
- Contrast: the blue note text inside figures (#0094d0 at 12px, About's style) measures 3.2:1 on the dot paper.

## Menu (29 Nov 2026)
- Per the owner (28 Nov): the top bar stays as it is, and the menu shows other things than the bar. He asked for an About group holding his outside links, and for settings and features. He said to do all of it in one go and, after the working demo, that the rest was good to proceed (28 to 29 Nov).
- Three groups, in this order: About, Settings, Tools. On a phone the five section links come first, since the bar leaves them to the menu there.
- About: X (x.com/webigis), GitHub (github.com/logos52) and Instagram (instagram.com/wabi.logos, given by the owner on 29 Nov), each opening in a new tab.
- Settings: Appearance (light, dark, and Auto to follow the device). Text size (smaller, standard, larger): the text of the body scales (see the Text size line below); the bar, the menu and the layout keep their sizes. Side comments (on, off). Contrast (standard, stronger): it follows a device that asks for more contrast until the reader chooses.
- Side comments off, per the owner (29 Nov): the page is full width, which he put as "just the same page but without the sidebar". On About and on articles the numbered comments go, with the highlight each one hangs on, and the sidebar goes with them. Text, tables and figures run the whole 960px. Kind and Updated become one line under the summary line and each caption sits under its figure, as both already do on a phone. Pages with no sidebar stay as they are, and so do highlights with no comment, such as Top of mind on Home.
- Measured at full width: a line of body text holds about 100 characters, against 68 with the sidebar, and about 88 with larger text. Figures grow with the column, so About's Figure 1 goes from 656 by 397 to 960 by 580. About's two pictures are files 800 and 846px wide, drawn there at 960 and 928.
- When a setting re-wraps the page, the block at the top of the window stays where it is.
- Tools: Random page; Save this page; Saved pages (appears once one is saved, each with Remove); Recently read (the last five); This page on GitHub and History of this page (on the nine pages with a file or folder in the repo); Report an error (a new issue with the page named); RSS; Keyboard shortcuts (/ and Esc).
- A reader's choices are kept in their own browser under `logos52-theme`, `logos52-text`, `logos52-notes`, `logos52-contrast`, `logos52-saved` and `logos52-recent`.
- Stronger contrast: links #006a9c (5.5:1) and underlined in text, muted text at 86% ink, faded labels at 72%, rules darker. The standard palette is as it was (links 3.3:1, small labels 2.9:1).
- The same menu is on eleven pages: Home, About, Explainers, the Explainers hub, the article page, Journal, Projects, Projects cards, Tsumugu, Tsumugu Story and Tsumugu Core. About's content is byte for byte as it was. The Story board and binder are full-window tools with no bar and are unchanged.
- Mine and not the owner's: the group name Tools, every row name under Settings and Tools, and the button labels. About and Settings are his words.
- In this canvas Random page opens the one article page.
- Text size, per the owner (29 Nov): "just the text of the body." On About and on articles that is the text column and what hangs on it: headings, tables, captions, side comments, the summary line, Kind and Updated. On Home, Explainers and the three Tsumugu pages it is the opening paragraphs. Lists, cards, rails and section heads keep their sizes (his go, 29 Nov), so on the Explainers hub, Journal and Projects the setting changes nothing. Before this, lists and cards followed the setting and the opening paragraphs did not; lists and cards share the body's type sizes.
- Tsumugu and Tsumugu Story had Journal marked as their section in the bar; it is Projects now, as on Tsumugu Core (his go, 29 Nov). The mark shows as the highlight in the phone menu's list of sections.
- About on a phone, fixed per the owner (29 Nov) with one added block of styles and no change to its content. Kind and Updated are one line under the summary line, as on the article page; they had come at the foot of the page. The numbered dots on the WNAC screenshot sit on their spots again; they had landed a quarter to a third of the picture too low, over the bar and the dial. The opening picture has no panel colour behind it in dark mode; it had shown as a band behind the caption on a phone and as a thin strip above the picture on a desktop.
- On a phone the numbered dots are smaller (16px, and 14px on the narrowest phones, against 20px), so they clear what they point at on a picture that small. That part is mine.

## Explainers graph (29 Nov 2026)
- Built on Explainers and on the Explainers hub after the owner signed off the PRD ("yes proceed", 29 Nov). The five domain lobes are in the canvas history.
- Per the owner (28 Nov): the graph should follow a Quartz or Obsidian graph, with clusters that "occur naturally" from the links: one graph, with heavily linked groups sitting together. A first mock that set each group apart was turned down as artificial. He wants a general solution that grows and shrinks with the notes.
- Per the owner: the layout called C in the mocks (every link pulls alike, and each page also leans slightly toward its own group). Lines: faint, thin, with bigger dots, and "slightly" fewer lines, reduced by a rule and not by a fixed cap.
- The rule for fewer lines: a page with d links draws d to a power of them and gives up first the lines whose two pages share the most other pages. A line shows if either end keeps it. Every link still shapes the layout, and a line that is not drawn shows when its page is pointed at.
- Power 0.85 draws 356 of 394 lines at 121 pages and 1,474 of 1,784 at 359. Power 0.7 draws 301 and 1,145. Both keep the drawing in one piece. The owner recalled 0.7 as fine, saw the two side by side, and chose 0.7 (29 Nov).
- As built: 121 dots and 394 lines, of which 301 are drawn. The panel is 960 by 389, and 326 by 540 in the phone column. Lines are 0.6px, at a strength set by how much line the figure carries (0.223 today, falling as the wiki grows). Dots are 1.25 times their old size (2.75 to 5.5px).
- Pointing at a dot, tabbing to it or tapping it lights its links and its linked pages and shows its title. A clicked or tapped dot stays lit until the focus moves on. The page search dims the dots that do not match.
- The figure is drawn ahead of time by one script from the wiki folder; nothing is placed by hand. On a 359-page copy of the wiki no dots touch and all stay inside the panel, with two group names left out for want of room.
- Three things were open questions in the PRD and were built the way the mocks showed them, so they are defaults and not his rulings: eight group colours (the other choice was grey with the accent on hover), group names taken from folders ("Systems" for Builders' Logs, "Dimensions" for the learning group), and the height the layout gives (389 against 264 before).
- Out of scope, per the PRD: zoom, pan and drag; dots opening pages; the live site.

## Tsumugu Story Board page (29 Nov 2026)
- Per the owner (29 Nov): "a new project page that talks about the layout of the underlying software", for the Tsumugu Story Board, "based off of Arc Studio, Aeon Timeline, Scrivener" and others. The sources are in the research file he supplied on 26 Nov, "How professionals lay out story arcs".
- His answers (29 Nov): the page covers the screens first and then, briefly, how the tool is built. Each screen is shown as a drawn map in About's style, small and mostly grey, and each map opens the real board or binder at that view. The page is a fourth part of Tsumugu, with its own card beside Story, Core and the Encoding Dictionary; the Story page's Story board section links to it.
- Screens and what each follows, checked against the makers' own pages: Lanes (Aeon Timeline's tracks through time, one per character), Grid (a plot grid: a row a lesson, a column a thread), Wall (the writers' room corkboard and Arc Studio's Plot Board: a column of beat cards), and the binder's tree, Cards, Outline, Read and Inspector (Scrivener's Binder, Corkboard, Outliner, Scrivenings and Inspector).
- The PRD was signed off ("yes proceed", 29 Nov) with its five open questions unanswered. Built the same day after his go on the mockup ("the mockup is a go").
- The page: an up-link to Tsumugu, the title, two opening paragraphs, Board (Lanes, Grid, Wall), Binder (Cards, Outline, Read), How it is built (one flow figure with its caption), Links. Each map is a link that opens the real tool at that view.
- Every sentence on the page, the card line on Tsumugu and the new row on Tsumugu Story are drafts by Claude, waiting for the owner's wording. They use the tools' own terms (marquee, cards, plants). The credit lines read "Based on" and follow his research file: Aeon Timeline's character lanes; Rowling's plot grid and Plottr's timeline; the writers' room corkboard and Arc Studio's Plot Board; Scrivener's Corkboard, Outliner and Scrivenings.
- Defaults taken where the PRD's questions stayed open (defaults, not rulings): sources beyond his three are named where his research file has them; the binder counts as half of the Story Board; no statechart on the page; no link to a public home for the kit.
- Tsumugu page: four parts in one row on a desktop, two on a tablet, one on a phone. The fourth card's picture steps through Lanes, Grid and Wall, drawn from the Books 1 and 2 data in the cast's colours, and holds on Lanes when the reader asks for less motion.
- Text in the maps is Monaspace Neon at 9.5 px or more; the blue notes are #006fa6 so they pass 4.5:1. On a phone the wide build figure keeps its size and scrolls inside its own box, as on Tsumugu Core.

## Three project pages (1 Dec 2026)
- Per the owner (30 Nov): Builders' Logs 2026, the Tsumugu Encoding Dictionary and WNAC get their own designed pages, like the Tsumugu ones. He saw the mockups and the PRD and said "good good. proceed all" (1 Dec).
- All three follow the Story page's shell: up-link, title, the opening paragraph, then the page's own parts, then Links. The page's own part is a working miniature made from the project's own content.
- `project-builders-logs-2026.html`. Opening: the hub page's first two sentences, cut before "with no trust grading" (listed for the owner under the not-on-the-site rule). The year: one lane for each of the thirteen builders in the hub's order and groups, and one dot for each of the 185 dated lines (7 Jan to 18 Nov). A dot, a name, a line in the list or a use case picks a builder and a line, and each line carries its source links. A ringed dot is one of the four releases the hub calls out. There is a wide drawing and a tall one for phones, both generated. Use cases: the ten from the Use Cases page, in its two groups.
- `project-tsumugu-ed.html`. Opening: the first sentence of the project note and the paragraph from the dictionary's front page. An entry: the seven entries the dictionary's front page offers, each with reading, level, definition, Form (its parts and their roles, in the dictionary's own four colours) and Story, word for word from tsumugu-ed.com and checked against the live pages on 1 Dec. Picking a part lists every character that uses it, each a link to its entry on the dictionary. Coverage: characters and words by TOCFL band and parts by role, counted from the dictionary data the reader ships. How an entry is built: the front page's five parts and marks, word for word.
- `project-wnac.html` and `project-wnac-dashboard.html`. The dashboard is the page WNAC's own public code writes (`analyze.py` and `render.py` at bd24015), run on invented demo files. It sits in a frame on the project page and is also a page of its own; only its browser title was changed, to say demo data. Its headline numbers repeat the demo picture already on About. Five numbered dots as on About's screenshot; they step aside when the reader changes view inside the frame. How a payee gets its category: a chart of `overrides.json`, `brain.py` and the 0.8 threshold, with five payees and a text box. The rules are read from `brain.py` and give the same answers as the Python for 58 payees. How it is built: the three steps and the flex formula.
- The pages are generated: one script cuts each page's data and one build script writes the pages. Do not hand-edit the lanes, the entries or the dashboard: change the cut or the scripts and rebuild. The dashboard is rebuilt by running WNAC's code on the demo files.
- Mine and not the owner's. Builders' Logs: the heading "The year", the figure caption, "The full log". Dictionary: the heading "An entry" and its line, "Coverage" and its caption, the two lines over a part's characters. WNAC: captions 3 to 5 and the line under them, both headings and the line under the first, the result sentences around the tool's own reason strings, both figures' labels and captions, "Design notes". Everything else is the owner's or his sites' wording.
- Found and not reconciled (told to the owner). The WNAC note says the brain switches between rules and an LLM, that WNAC is three plain files and that import dedupes bank exports; the public code has the rules brain only, five scripts, and reads the wnab database. The dictionary note gives 515 and then 303 grammar patterns; the data has 597. The dictionary's front page says bands A1 to C1; the data has 48 characters and 529 words at C2. The hub says "through 19 November"; the newest line is 18 Nov. The dictionary's own sentence "Parts that aren't finished yet are marked." is on the page for the owner's ruling.
- Links: the three Projects entries (cards, list, timeline), the dictionary card on Tsumugu and the three rows on Home open these pages. `projects-cards.html` is as it was. On this canvas a wiki link from the Builders' Logs page opens the one article page.
- Small text written for these pages uses the muted colour, not the faded one, so it passes 4.5:1. The dots in the lanes are links, so the keyboard reaches them.
