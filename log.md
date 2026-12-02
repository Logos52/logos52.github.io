---
type: log
created: 2026-05-02
updated: 2026-06-15
tags:
  - system
---

# Log

Append-only operational history. Entries should start with `## [YYYY-MM-DD] operation | Title`.

## [2026-12-02] compile | Official designs, journal wired to the vault

- The December design export is the spec. `design/ndc-export/DESIGN-LANGUAGE.md` is that export's design note. The root vault `CLAUDE.md` stays the writing instruction set; the export's `CLAUDE.md` and `tools/copy-lint.mjs` were already the same text.
- Journal: twelve October and November entries written from the commit record, titles cut the way the journal page already showed them, and a `thread` tag on each dated entry. AI news rows link to the maker's announcement. The seven Worldviews group hubs are dated 11 November, the day they were added.

## [2026-11-28] compile | NDC redesign becomes the site

- The NDC export is the page design. Wiki, journal, and project notes pour into its templates.
- Working export files are kept under `design/ndc-export/` and stay off the published site.
- Backup ref, already on the remote: `backup/pre-ndc-rebuild-20261128` at `e1ebf77`.

## [2026-11-22] compile | Money and craft door cut

- Kept 22 wiki pages; merged 29 into targets; unpublished-archive 10 design/research catalogs under `archive/unpublished/` (denylist: `archive/unpublished/**`).
- Door redirects: `src/redirects/doors/craft.json` (29 paths).
- Rewrote kept pages to stable ~1k-word schema with Sources sections.

## [2026-11-22] compile | Making sense of the world wiki cut

- Door cut: 15 kept, 36 merged into group hubs and book/concept targets, 5 research banks to `archive/unpublished/`.
- `src/redirects/doors/world.json` (36 redirects). White Guilt and DEI as Anti-Discrimination bodies unchanged from `main`.
- Merged into sprint trunk `cursor/llm-wiki-redesign-squash-df63` at `a8f9e66`.

## [2026-11-22] compile | Working well with AI wiki rewrite

- Collapsed six folded merge targets to single pages (~1k–1.7k words each). Trimmed `Working With a Model That Cannot Remember` to concept length. Practice/hub types on kept door pages.

## [2026-11-22] compile | Working well with AI wiki cut

- Door cut: 18 kept, 28 merged into six targets, 5 unpublished research banks moved to `archive/unpublished/`.
- Added `wiki/Planning and Automation.md` and `src/redirects/doors/ai.json` (28 redirects); shared loader `src/redirects/load-redirects.mjs`.

## [2026-11-19] maintenance | Index backlinks and the blog redirect

- Backlinks use the public folder URL, so `notes/index`, `journal/index`, and `personal/index` point at `/notes/`, `/journal/`, and `/personal/`.
- `/blog/` redirects to `/journal/`. The alias generator strips a trailing `index` the same way.
- `[[README]]` on About no longer resolves into `.cursor/`. The walker skips a directory whose name starts with `.` (`isPublishedDir`), because the notes glob never publishes those files. The name stays on the page, the same way `[[AGENTS]]` does.
- `slugToUrl` in the alias generator strips a trailing `index`, the same rule as `src/lib/slug.ts`, so a note id is the folder URL.

## [2026-11-10] maintenance | Dead wikilinks and Astro setup docs

- Repointed three targets (six link lines) whose pages live elsewhere, and turned five missing targets into the same visible words as plain text.
- `tools/publish-snapshots.md` and `tools/scripts/setup-site.sh` now describe the Astro build (`npm ci`, `npm run build`).
- The project page, the publish-guard header, and the backup exclude comment name Astro. `tools/ledger.mjs` still writes its old output path.

## [2026-10-23] lint | Replace deprecated content-schema calls and test agent folder domains

- `src/content.config.ts` takes `z` from `astro/zod` and uses `.loose()` where it used `.passthrough()`. The parse result is the same.
- The 19 R21 baseline rows for those calls are removed. `npx kit baseline --prune` could not run in this environment: the lint-kit repo is private to the deploy key.
- A behaviour test covers `resolveDomain` for `wiki/Working-with-Agents/`.

## [2026-10-18] maintenance | Delete 21 approved AI and agent pages

- Removed the 21 pages Wedge approved, and the inbound links on staying pages that pointed at them.

## [2026-10-16] maintenance | Cloud Agent environment landed; agents may merge

- Brought `.cursor/environment.json` and `npm run verify` onto current main. The September branch conflicted only in this log.
- Owner ruling 2026-10-16: squash-merge when the checks are green. The line that agents do not merge is not carried forward. Do not force-push main.

## [2026-09-18] compile | Grok Bot Galaxy rebuilt, and the rules as a journal entry

- `wiki/Systems/AI & Agentic Systems/Grok Bot Galaxy.md` rebuilt through Explain First. Owner's ruling: keep the first day's talks and the advice repeated across talks; drop the sales, support and marketing talks of the second and third days; state advice as general rules with sources only in Sources.
- New: `journal/2026-09-18-grok-bot-galaxy-rules.md`, the rules in short form on one page.
- Link clauses updated on Agentic Engineering and Using Grok Bot. The page before the rebuild is in `01 - Workbench/galaxy-rebuild-2026-09-18/`.
- Not done: the new rules are not yet on Using Grok Bot. Not committed. The owner has not read the finished page.

## [2026-09-17] compile | Grok Bot usability guides and pstack

- New pages under Agentic: `wiki/Systems/AI & Agentic Systems/Using Grok Bot.md`, `pstack.md`, `Grok Bot Galaxy.md` (Day 1 + Day 2 findings).
- Wired from Agentic Engineering, Grok Bot Primer, Grok Bot Condensed, and `notes/index.md`.
- Day 1 field notes copied to `raw/sources/2026-09-15-day-1-grok-bot-galaxy.md`.
- pstack not installed. Not a stack change.

## [2026-09-16] setup | Cloud Agent environment for the Astro wiki site

- Confirmed the published site is Astro (not Jekyll), Node 22, `npm ci` + `astro build`, GitHub Pages via `.github/workflows/deploy.yml`.
- Added `.cursor/environment.json` (`npm ci`, optional Astro preview on :4321) so Cloud Agents can install and preview without a custom Dockerfile.
- Added `npm run verify` as the existing PR CI sequence: frontmatter lint, source guard, build, publish guard, leak tests.
- Pointers: `.github/CONTRIBUTING.md`, plus short notes in `README.md` and `AGENTS.md`.

## [2026-09-16] maintenance | Site audit cuts and deploy hardening

- Deploy workflow: PR CI (lint-frontmatter, guard:source, build, guard, leak.test); deploy only from `main`; `cancel-in-progress: true`; `fetch-depth: 1`; npm cache. Catalog/journal scripts print the filename on YAML failure.
- Ghost Pages: `/llm-knowledge-base/` redirects to `/` on the user site. Archived `Logos52/llm-knowledge-base` Pages to be disabled.
- Untracked: `outputs/L3/`, `_archive/wiki-pre-*` and `wiki-cut-*`, `assets/*-diagrams/`, duplicate `public/projects` PNGs, `.obsidian/themes/`, `00 Command Center/Finances.md`.
- Site denylist: `wiki/Research/**`, five Design extraction catalogs, `cos/**`.
- Dead Astro graph/search leftovers removed. `d3-drag` and unused mdast deps dropped.
- Local disk: closed workbench regen/plain/merge/mannered waves deleted.

## [2026-09-01] lint | Wiki health check after Grok Bot guides ingest

- Report: `/Users/n1/Projects/llm-knowledge-base/01 - Workbench/GPT - 2026-09-01 Wiki Health Check.md` (gitignored workbench).
- 370 wiki pages. Grok Bot cluster has Sources. 29 pages elsewhere still lack a Sources heading (banks, some condensed, some hubs) — flagged, not repaired.
- Cluster wikilink misses were table-pipe false positives. Killed per-helper-computer claim stays dead on operating pages; first-party playbook language is named as the contradiction.
- Condensed stays `draft: true`. Home page not edited. Field not created in the product.

## [2026-09-01] compile | Close Grok Bot ingest map onto the wiki

- Remaining 13 Aug / 31 Aug ingest-map rows written onto the compiled pages: Standing Research Agents (Palmer Sources line; grocery as refused usage; sweep-and-file as Watch/Brief shape); Bot Operating Rules (catch-all anti-pattern, first-task template, prepare-before-execute); Fleet Structures (50-bot / 50-routine caps, pause-after-absence, rent-report row, Sources); Agentic Engineering hub (Primer + Grok 4.6 links).
- Packet [[wiki/Research/Grok Bot Field Packet 2026-08-31|Grok Bot Field Packet 2026-08-31]] and bank lane `field-2026-08-31` already on disk from 31 Aug.
- Field tracker status 2026-09-01: second packet exists; Field still not a product bot.
- Does not change the stack. Does not undraft Condensed.

## [2026-08-31] ingest | x.ai/bot/guides → Field packet 2026-08-31

- Hub: [x.ai/bot/guides](https://x.ai/bot/guides). Five first-party playbooks, captured 2026-08-31. Authors: Eric Zakariasson (27 Aug), Ryan Perry (25 Aug), John Bai (24 Aug), Krista Letz (16 Aug), Kevin Niparko (15 Aug).
- Raw: [[raw/sources/2026-08-31-xai-bot-guides|hub]] plus five deposits under `raw/sources/2026-08-2{7,5,4,16,15}-*`.
- Packet: [[wiki/Research/Grok Bot Field Packet 2026-08-31|Grok Bot Field Packet 2026-08-31]]. Absorbed into [[wiki/Research/Grok Bot Practitioner Bank|Practitioner Bank]] as lane `field-2026-08-31`.
- FAQ re-fetched: one computer per user, not per Bot. First-party playbooks now write "own computer" language; killed claim restated against those pages, not only press.
- Wiki absorb: Primer (empty middle is a choice against the company's how-to pages); Bot Operating Rules (one-finder, finding-as-spec); Grok 4.6 and Grok Bot (playbook language + packet pointer); Standing Research Agents (source + related); Fleet Structures (sketch D, not a roster); Condensed (two stolen mechanisms).
- Portable: one-finder; finding-as-spec; reuse-first + create-after-yes. Refused: CoS on mail, Gmail, Salesforce, Gong, Meta Ads, Amazon, store listings, helper-to-helper overnight without a file.
- Does not change the stack. Field not created in the product. Grok 4.6 ranking not reopened.

## [2026-08-28] compile | glossary theming/OTEL + API-meter ruling

- Theming, custom-model endpoints, OpenTelemetry added as glossary headings.
- Desk ruling: no pay-per-token / session-hour API (Managed Agents, Agent SDK, Messages API). Owner: "i don't like anything with API."
- Push to logos52.github.io (main → GitHub Pages).

## [2026-08-28] compile | glossary next moves

- Remaining Grok seat-pick terms: permission modes, MCP config, dashboard vs `/agents`, `/goal`, `/fork`, `/deep-research`, `/workflow` vs `/workflows`, MCP tunnels.
- Collisions: Grok `/goal` vs Cursor `/goal`; `/agents` vs `/dashboard` vs `/resume` vs `/workflows`.
- Claude-side skill: symlink `~/.claude/skills/agent-glossary` → `~/.grok/skills/agent-glossary`. Vault copies under `.claude/skills/` and `.grok/skills/`.
- Audit reminder: Tasks.md 📅 2026-09-28. Still not a live Managed Agents seat.

## [2026-08-28] compile | glossary expansions

- Grok Build grain from `~/.grok/docs/user-guide/`; Codex CLI vs cloud; Copilot cloud agent (rename); Devin surfaces; surface/harness/hands diagram; split rule; `next-audit: 2026-09-28`.
- Wrong-door log: `/Users/n1/Projects/llm-knowledge-base/wiki/Systems/AI & Agentic Systems/Agent Wrong-Door Log.md`
- Skill (pointer only): `/Users/n1/.grok/skills/agent-glossary/SKILL.md` — `/agent-glossary`
- Session start: vault `AGENTS.md`; n1 `~/.grok/AGENTS.md`
- How to Use the Claude Tools: Agent SDK + Managed Agents as doors, not a live seat.
- Did not split Managed Agents / Cloud Agents into own pages (desk does not run them). Did not add Active Questions (cap 5).

## [2026-08-28] compile | glossary page

- Home: next to How to Use the Claude Tools, not `wiki/Glossary.md` (that file is learning-system terms).
- Pointers: learning Glossary, How to Use the Claude Tools, Agentic Engineering hub, Grok 4.6 and Grok Bot.
- Scope: primitives, Anthropic, Cursor, Grok, Chat SDK, name collisions, two-question chooser. Expansion left as open questions.

## [2026-08-22] compile | Context Problem wiki page and Claude generator handoff

- Wiki: `/Users/n1/Projects/llm-knowledge-base/wiki/Writing Craft/The Context Problem.md`
- Handoff for Claude: `/Users/n1/Projects/llm-knowledge-base/01 - Workbench/HANDOFF-Claude-context-generator-2026-08-22.md`
- Sister links on The Prohibition Loop and Opening Doors.
- Attempt catalog updated. Generator file itself not written.

## [2026-08-22] research | Context problem — outside lane

- Bank: `/Users/n1/Projects/llm-knowledge-base/wiki/Research/Context Problem Research Bank.md`
- Attempt catalog: `/Users/n1/Projects/llm-knowledge-base/wiki/Research/ATTEMPT-CATALOG-context-problem.md`
- Pointer added on the journal instruments list. Research Pipeline §5 updated.
- Scope: X, papers, Wikipedia MOS, documentation style guides, LLM-wiki systems, tools. Not a rerun of the 218-instance audit.
- Not a production change. The 2026-08-22 reader file / holdings / cold read stays the live instruments.

## [2026-08-20] ingest | Liberalism as Liberation — Fable bank (fertility page unshipped)

- Owner ruling: ask was liberalism, not fertility; title terrible; draft directed toward women. Wiki page deleted. Sister/hub links reverted.
- Fable bank: `/Users/n1/Projects/llm-knowledge-base/01 - Workbench/regen-2026-08/banks/Liberalism as Liberation-bank.md`
- Superseded: Fertility Collapse S0 and research bank (numbers reusable; title and women-as-subject not).

## [2026-08-20] ingest | Fertility Collapse — independence channel

- S0: `/Users/n1/Projects/llm-knowledge-base/01 - Workbench/Fertility Collapse - S0 Scope.md`
- Bank: `/Users/n1/Projects/llm-knowledge-base/01 - Workbench/Fertility Collapse - Research Bank.md` — four-inference split, named-source claim graph (Musk, Kirk, Walsh, Whatever, Myron, Asmongold null, Wade/Triggernometry, Basic Logic), East Asia / class inversion as falsifiers of liberalism-as-US-left.
- Wiki: `/Users/n1/Projects/llm-knowledge-base/wiki/Worldviews & the Political Order/Fertility Collapse - The Independence Channel.md`
- Hub Sex and family cluster updated; sister links on Suffrage, Schooling, Mass Immigration, LGBT.
- Not a positions update. Owner has no natalism stand on the positions note. Abortion remains not a page.

## [2026-05-24] maintenance | Workbench loop and taxonomy cleanup

- Updated the active synthesis loop from `raw -> outputs/L3 -> outputs/L2 -> wiki` to `raw -> workbench -> workbench -> wiki`.
- Marked `outputs/` as legacy/archive space rather than the default active workspace.
- Normalized major stale wiki links from old `wiki/Techniques/` and `wiki/Concepts/` paths into the current dimension-based taxonomy.
- Moved `Hermes Agent` into `wiki/Systems/AI & Agentic Systems/`.
- Added missing frontmatter to wiki pages that lacked it.

## [2026-05-21] maintenance | Folder structure cleanup

- Retired the old top-level clipping inbox and moved incoming source material to `raw/inbox/`.
- Added `raw/processed/` as the processed-source lifecycle folder while keeping `raw/private/` and `raw/sessions/` for local-only source material and agent activity.

## [2026-05-29] compile | L3 synthesis from inbox (2 sources)

- Created `01 - Workbench/Grok - Updated Essential AI Skills for 2026.md` (L3 first-pass from Tina Huang YouTube transcript). Structured as leveled AI fluency progression with operating implications for Agentic Engineering.
- Created `01 - Workbench/Grok - Live Clinic 73 - Chunking as a Technique.md` (L3 first-pass from iCanStudy Live Clinic 73 transcript). Extracted core principles around meaningful schemas, derivability, levels of chunking competence, and pre-study vs. main-event chunking.
- Both placed in the active `01 - Workbench/` folder. Sources remain in `raw/inbox/`.

## [2026-05-29] ingest | Two new raw sources processed into L3

- `raw/inbox/Updated Essential AI Skills For 2026.md` (Tina Huang, 2026-05-24)
- `raw/inbox/Live Clinic 73- Chunking as a technique.md` (iCanStudy Live Clinic 73, 2026-05-27)
- Reorganized L3 model drafts into `outputs/L3/GPT/`, `outputs/L3/Grok/`, `outputs/L3/Opus/`, and `outputs/L3/Hermes/`; Sonnet-style drafts were folded into `Opus/`.
- Reorganized L2 curated synthesis into `outputs/L2/ready/`, `outputs/L2/revise/`, and `outputs/L2/processed/`.
- Updated README, AGENTS, the Home command center, Quartz ignore rules, the maintenance tool, and pipeline docs to reflect the L4 -> L3 -> L2 -> L1 structure.

## [2026-05-15] output | Live Clinic 61 synthesis + file moves

- Created Grok - Live Clinic 61: Opening the Black Box of Learning in closer alignment with GPT style for this brief: clean process diagrams, weak-vs-better contrasts, minimal narrative, full removal of attribution language ("Justin outlines...", "actually", etc.), while preserving the neutral black box framing.
- Moved both Live Clinic 44 and Live Clinic 61 source files into local-only source storage to mark them as processed.
- Updated [[raw/Source Index|Source Index]] with the processed status and synthesis targets.

## [2026-05-15] compile | Opening the Black Box of Learning technique page

- Created [[wiki/Dimensions/Self-Regulation/The Technique Is Only as Good as the Thinking It Produces\|Opening the Black Box of Learning]] as a new technique page distilled from Live Clinic 61.
- Used neutral framing (black box as unseen processes, not something you are "inside").
- Strong diagnostic sequence with process questions, input/output separation, and stress-testing guidance.
- Added the page to [[notes/index|notes/index.md]].

## [2026-05-15] output | Watch This To Force Your Brain To Study FASTER brief

- Created Grok - Watch This To Force Your Brain To Study FASTER as a new output brief.
- Focused on the Three Cognitive Pillars for efficient knowledge schema formation (Construction, Assimilation, Reorganization).
- Added the source to [[raw/Source Index|Source Index]] as output synthesized.

## [2026-05-15] compile | Schema Construction, Assimilation, and Reorganization technique page

- Created [[wiki/Dimensions/Deep Processing/Schema\|Schema Construction, Assimilation, and Reorganization]] in `wiki/Techniques/`.
- Used an action-oriented Core Thesis focused on building and refining connected mental models.
- Broke down the three cognitive pillars with practical guidance for each.
- Added the page to [[notes/index|notes/index.md]].

## [2026-05-15] output | Live Clinic 44 syntopical reading synthesis

- Added Grok - Live Clinic 44: Syntopical Reading - Learning from Multiple, Dense Resources as a new brief.

## [2026-05-15] maintenance | Refined brief writing standards

- Updated [[00 Command Center/Writing Standards|Writing Standards]] based on direct comparison of Grok, GPT, and Sonnet versions of Live Clinic 44.
- Formalized hybrid preference: Grok-style Core Thesis (direct bolded insight, no session summary), GPT-style Compressed/Key Takeaways + body structure + process flows, Sonnet-style short functional blurbs ("what it is + why it matters") under layers and steps.
- Added guidance on using concrete arrow diagrams / process flows and requiring short "why this step matters" descriptions.
- Kept standards intentionally flexible — these are observed patterns, not rigid templates.

## [2026-05-15] compile | Syntopical Reading technique page

- Created [[wiki/Techniques/Syntopical Reading\|Syntopical Reading - Learning from Multiple Dense Resources]] as a new technique page.
- Positioned it as an advanced extension of Prestudy for multi-source dense material (research articles in particular).
- Used the updated hybrid brief standards: direct Grok-style Core Thesis, clean takeaways, layering table with functional blurbs, process flow diagram, and strong links into Prestudy + BHS.
- Added the page to [[notes/index|notes/index.md]].
- Source: new Clippings transcript of Justin Sung live clinic with Andrew on syntopical reading from multiple dense research articles (kinesiology domain).
- Key extracted operating model: deliberate layering by cognitive accessibility (images → structure → prose), cross-source relationship mapping from the start, working hypotheses, avoidance of segmental mapping, and prestudy as readiness-building rather than early content coverage.
- Updated [[raw/Source Index|Source Index]] to mark the Clippings item as output synthesized.
- Connected the synthesis to [[wiki/Techniques/Prestudy|Prestudy]], [[wiki/Techniques/Bear Hunter System|Bear Hunter System]], [[wiki/Dimensions/Deep Processing|Deep Processing]], [[wiki/Syntheses/First Principles of ICS|First Principles of ICS]], and related pages.

## [2026-05-13] output | NX synthesis and writing-style refinement

- Added NX output syntheses for the old Emacs/Org-mode corpus:
  - GPT - NX 2022 Knowledge System
  - GPT - NX Anti-Marketing
  - GPT - NX Style
  - GPT - NX Minimalism
  - GPT - NX Meiwaku
  - GPT - NX Enabling Environment and Scenius
  - GPT - NX Evergreen Notes
- Updated [[00 Command Center/Writing Standards|Writing Standards]] to avoid ranking voice, source-evaluation residue, rigid template headings, and label-first first sentences.
- Ran a wiki-wide intro pass to make first sentences start from mechanism, pressure, action, or context instead of defaulting to glossary-style definitions.

## [2026-05-12] compile | Minimalism section

- Added [[wiki/Minimalism/Minimalism as Systems Design|Minimalism as Systems Design]] as an environmental systems-design frame for reducing ownership cost, preserving slack, and making physical space support the life being built.
- Added [[wiki/Minimalism/Minimalism as Systems Design|Environment Design]], [[wiki/Minimalism/Minimalism as Systems Design|Ownership Cost]], [[wiki/Minimalism/Minimalism as Systems Design|Product Reduction]], and [[wiki/Minimalism/Minimalism as Systems Design|Exit Strategy For Objects]].
- Connected the section to [[wiki/Self Management/Time Management, Attention & Scheduling|Self-Management]], [[wiki/Self Management/Flow State|Attention Management: Preserving Flow]], [[wiki/Self Management/Flow State|Focus Management: How to Enter & Recover Inside a Work Block]], and [[wiki/Razors|Decision Making]].

## [2026-05-12] maintenance | Simplify homepage orientation

- Removed the long project explanation from [[index|Home]] so the page opens with the knowledge graph and Current Focus.
- Moved the explanation of the LLM-maintained knowledge-base pattern into [[about|About]] above the personal bio.
- Kept [[notes/index|Knowledge Base Index]] focused on the full catalog.

## [2026-05-12] compile | Minimally viable learning system

- Added [[wiki/Syntheses/Prestudy, BHS, and SIR - Turning Information into Usable Structure|Minimally Viable Learning System]] as the current minimum learning system: [[wiki/Techniques/Bear Hunter System|BHS]] for encoding and [[wiki/Techniques/Spaced Interleaved Retrieval|SIR]] for retrieval.
- Framed Agentic Engineering and the knowledge base as possible extensions being tested, not as confirmed parts of the minimum.
- Connected the page to [[wiki/Dimensions/Dimensions of Learning|Dimensions of Learning]], [[wiki/Syntheses/First Principles of ICS|First Principles of ICS]], [[wiki/Syntheses/Prestudy, BHS, and SIR - Turning Information into Usable Structure|Prestudy, BHS, and SIR: Turning Information into Usable Structure]], [[wiki/Techniques/Kolbs Experiential Cycle|Kolbs Experiential Cycle]], [[wiki/Techniques/Marginal Gains|Marginal Gains]], and [[private/Goals/Priority 0|Priority 0]].

## [2026-05-12] output | How to Force Your Brain To Be Motivated

## [2026-05-25] maintenance | Wiki Status + Lightweight Health Check pass

- Performed requested wiki status check + lightweight health check (following documented workflows in `wiki/Workflows/`).
- Produced concrete report at `workbench/2026-05-25 Wiki Status + Health Check Report.md`.
- Identified dormant maintenance rituals, stale central Open Questions queue, lingering old path references, thin seed pages (especially 30-Day Challenges and Domains/), and 13 uncompiled high-signal items in raw/inbox (heavy on Claude Cowork + LLM-wiki patterns).
- Appended new sections to `00 Command Center/Open Questions.md`:
  - Wiki Maintenance & Self-Updating
  - Agentic Engineering + Wiki Interaction
  - Specific Content & Practice Gaps (including 30-Day Challenges reality vs. placeholders, Focus/Social Media fragmentation, Red Teaming integration).
- No pages created, edited, or moved during the analysis pass itself.
- Report includes prioritized next actions and specific page examples.

- Added GPT - How to Force Your Brain To Be Motivated as an output synthesis.
- Positioned motivation dependence as a self-management failure mode where action depends on emotional readiness.
- Extracted the DFUZ operating model: distinguish feeling from action, act before motivation changes, expand uptime, and build a focus zone.

## [2026-05-12] compile | The Age Of Nonlinear Returns

- Split [[wiki/Razors|The Age Of Nonlinear Returns]] into its own concept page from [[wiki/Razors|How to Communicate Truth Into Someone Else's Frame]].
- Added the scaling problem, position-vs-transaction framing, small-pie conflict, and practical decision filters.
- Connected it to [[wiki/Razors|Positional Decisions and Expected Value]], [[wiki/Concepts/Agentic Engineering|Agentic Engineering]], [[wiki/Syntheses/First Principles of ICS|First Principles of ICS]], and [[private/Goals/Priority 0|Priority 0]].

## [2026-05-12] compile | Sell the Truth

- Added [[wiki/Razors|How to Communicate Truth Into Someone Else's Frame]] as a credibility-first model of persuasion, leadership, deal-making, and rational empathy.
- Connected the page to [[wiki/Red Team/Red Teaming|Applied Critical Thinking: Testing Frames]], [[wiki/Books/Suicidal Empathy|Suicidal Empathy]], [[wiki/Concepts/Agentic Engineering|Agentic Engineering]], [[wiki/Razors|Balancing Multiple Interests: Breadth v Focus]], and [[private/Goals/Priority 0|Priority 0]].
- Reworked [[wiki/Books/Suicidal Empathy|Suicidal Empathy]] to reduce attribution language and sharpen the distinction between empathy as perception and empathy as judgment replacement.

## [2026-05-12] compile | How to Unlearn Old or Bad Habits Efficiently

- Added [[wiki/Concepts/How to Unlearn Old or Bad Habits Efficiently|How to Unlearn Old or Bad Habits Efficiently]] from the Live Clinic 69 output synthesis.
- Positioned unlearning as cue-response surgery: isolate the old trigger, script the replacement response, rehearse judgment separately, and use Kolbs to calibrate.
- Connected the page to [[wiki/Concepts/The Shortcut Problem|The Shortcut Problem]], [[wiki/Techniques/Kolbs Experiential Cycle|Kolbs Experiential Cycle]], [[wiki/Techniques/Marginal Gains|Marginal Gains]], [[wiki/Self Management/Flow State|Attention Management: Preserving Flow]], and [[wiki/Self Management/Flow State|Focus Management: How to Enter & Recover Inside a Work Block]].

## [2026-05-11] compile | Interleaving for complex problem solving

- Added [[wiki/Techniques/Interleaving for Complex Problem Solving|Interleaving for Complex Problem Solving]] as a wiki page for interleaving as reconstruction practice.
- Connected it to [[wiki/Techniques/Spaced Interleaved Retrieval|Spaced Interleaved Retrieval]], [[wiki/Syntheses/Prestudy, BHS, and SIR - Turning Information into Usable Structure|Prestudy, BHS, and SIR: Turning Information into Usable Structure]], [[wiki/Concepts/Agentic Engineering|Agentic Engineering]], [[wiki/Language/Refold Language Learning System|Refold Language Learning System]], [[wiki/Techniques/Kolbs Experiential Cycle|Kolbs Experiential Cycle]], and [[wiki/Techniques/Marginal Gains|Marginal Gains]].

## [2026-05-11] compile | Prestudy layer

- Added [[wiki/Techniques/Prestudy|Prestudy]] as the setup layer before main learning events.
- Updated [[wiki/Syntheses/Prestudy, BHS, and SIR - Turning Information into Usable Structure|Prestudy, BHS, and SIR: Turning Information into Usable Structure]] from a two-engine loop into a Prestudy -> BHS -> SIR loop.
- Linked Prestudy into [[wiki/Techniques/Bear Hunter System|Bear Hunter System]], [[wiki/Techniques/Aim|Aim]], [[wiki/Syntheses/ICS System|ICS System]], and [[notes/index|Knowledge Base Index]].

## [2026-05-11] compile | Priority 0 focus primer and balancing rewrite

- Rewrote [[wiki/Razors|Balancing Multiple Interests: Breadth v Focus]] around the operating model of active loops, controlled rotation, failure modes, practical feel, and implications for the Journal / Goals / Skills workflow.
- Added public [[private/Goals/Priority 0|Priority 0]] as a focus-primer page for Agentic Engineering, Learning Systems, Vietnamese, Fitness, Relationships, and parked-but-alive Chinese.
- Added a local-only private Skills area for future skill-index work while keeping the detailed Skills Index out of the public site.
- Updated Git and Quartz visibility rules so [[private/Goals/Priority 0|Priority 0]] publishes, while private skill work stays local.

## [2026-05-11] compile | First principles and technique-use synthesis

- Added [[wiki/Syntheses/First Principles of ICS|First Principles of ICS]] as a synthesis page for processing quality, strategies, meta-strategies, overwhelm, layered learning, and problem maps.
- Added [[wiki/Razors|Are You Learning, or Just Using Techniques]] as a synthesis page for technique-triggered thinking, shortcut detection, higher-order goals, and organized usability.
- Integrated both pages into [[wiki/Syntheses/ICS System|ICS System]], [[wiki/Concepts/The Technique Is Only as Good as the Thinking It Produces|The Technique Is Only as Good as the Thinking It Produces]], [[wiki/Concepts/The Shortcut Problem|The Shortcut Problem]], [[wiki/Concepts/Cognitive Load & What Mental Effort Is Trying to Cue|Cognitive Load & What Mental Effort Is Trying to Cue]], and [[wiki/Dimensions/Self-Regulation|Self-Regulation]].

## [2026-05-08] compile | ICS decision-making section

- Added an ICS-sourced decision-making section:
  - [[wiki/Razors|Decision Making]]
  - [[wiki/Razors|Decisional Delays]]
  - [[wiki/Razors|Choice Throttling]]
  - [[wiki/Razors|Good Decisions]]
  - [[wiki/Razors|Positional Decisions and Expected Value]]
  - [[wiki/Razors|Changing Decisions]]
- Connected the section to [[wiki/Dimensions/Self-Regulation|Self-Regulation]], [[wiki/Self Management/Time Management, Attention & Scheduling|Self-Management]], [[wiki/Techniques/Kolbs Experiential Cycle|Kolbs Experiential Cycle]], [[wiki/Techniques/Marginal Gains|Marginal Gains]], and selected Red Team pages.
- Added Decision Making to the homepage, public index, command center, and graph color rules.

## [2026-05-08] compile | ICS focus and procrastination pages

- Added ICS-sourced self-management pages:
  - [[wiki/Self Management/Flow State|Flow State]]
  - [[wiki/Self Management/Flow State|Focus Management: How to Enter & Recover Inside a Work Block]]
  - [[wiki/Self Management/Time Management, Attention & Scheduling|Procrastination: a System Problem]]
- Updated [[wiki/Razors|Decisional Delays]] so flow-related disruption links directly to [[wiki/Self Management/Flow State|Flow State]].
- Connected the new pages to [[wiki/Razors|Decision Making]], [[wiki/Self Management/Time Management, Attention & Scheduling|Self-Management]], and the public knowledge-base index.

## [2026-05-08] compile | Attention Management

- Added [[wiki/Self Management/Flow State|Attention Management: Preserving Flow]] from the ICS attention-management source.
- Positioned it as the day-level system for preserving [[wiki/Self Management/Flow State|Flow State]] across task transitions, distinct from [[wiki/Self Management/Flow State|Focus Management: How to Enter & Recover Inside a Work Block]] as the block-level setup.
- Connected it to [[wiki/Razors|Decisional Delays]], [[wiki/Self Management/Time Management, Attention & Scheduling|Procrastination: a System Problem]], and [[wiki/Self Management/Time Management, Attention & Scheduling|Self-Management]].

## [2026-05-08] maintenance | Rename homepage to LLM Knowledge Base

- Renamed public-facing homepage and navigation labels from "LLM Wiki" to "LLM Knowledge Base."
- Renamed [[notes/index|LLM Wiki Index]] to [[notes/index|Knowledge Base Index]].
- Kept URLs and file paths stable.

## [2026-05-08] maintenance | Make LLM Wiki the homepage

- Moved the personal bio from [[index|LLM Wiki]] into [[about|About]].
- Changed the root homepage to a public LLM Wiki landing page with the wiki graph.
- Changed top navigation to Blog / LLM Wiki / About.
- Renamed the old Notes page to [[notes/index|LLM Wiki Index]] for the full catalog.
- Updated layout rules so the large wiki graph appears on the root homepage.

## [2026-05-08] maintenance | Simplify writing standards

- Replaced rigid style guidance in [[AGENTS|AGENTS]] and [[00 Command Center/Writing Standards|Writing Standards]] with a lighter "useful operating notes" standard.
- Removed phrase lists and type-specific structure rules that were making drafts feel templated.
- Added guidance to preserve strong existing language unless there is a clear reason to change it.

## [2026-05-08] maintenance | Field-manual writing style

- Updated [[AGENTS|AGENTS]] and [[00 Command Center/Writing Standards|Writing Standards]] to favor practical field-manual prose over sterile encyclopedia prose.
- Clarified that role-before-theory should explain when to use an idea, what it replaces or improves, what it produces, and what it connects to next.
- Added preferred and weak phrase patterns for future wiki pages.

## [2026-05-08] maintenance | Writing standards and wiki expansion workflows

- Added [[00 Command Center/Writing Standards|Writing Standards]] for future page quality, neutral article voice, practical role-first writing, hub/detail discipline, and integration rules.
- Added [[templates/Writing Standard|Writing Standard]] as a reusable drafting template.
- Updated [[AGENTS|AGENTS]] with status, breakdown, article-development, anti-cramming, and type-specific page rules.
- Updated [[notes/index|notes/index]] and [[00 Command Center/Index|Command Center Index]].

## [2026-05-02] setup | Phase 1 vault scaffold

- Created separate Obsidian/Git vault for the LLM knowledge base.
- Added `raw/`, `wiki/`, `outputs/`, `templates/`, and `tools/`.
- Added `README.md`, `.gitignore`, `.obsidian` basics, and initial `AGENTS.md`.

## [2026-05-02] compile | Initial metacognition wiki pass

- Indexed raw YouTube transcript sources in [[raw/Source Index|Source Index]].
- Compiled initial metacognition-focused pages:
  - [[wiki/Concepts/Metacognition - The Control Layer|Metacognition: The Control Layer]]
  - [[wiki/Dimensions/Self-Regulation/Metacognition - The Control Layer|Building the Radar]]
  - [[wiki/Razors|Are You Thinking, or Just Consuming?]]
  - [[wiki/Concepts/Cognitive Load & What Mental Effort Is Trying to Cue|Cognitive Load & What Mental Effort Is Trying to Cue]]
  - [[wiki/Concepts/How to Unlearn Old or Bad Habits Efficiently|How to Unlearn Old or Bad Habits Efficiently]]
  - [[wiki/Dimensions/Deep Processing/Higher-Order Learning|Deep Processing Practice]]
  - [[wiki/Concepts/Memory Handling|Memory Handling]]
  - [[wiki/Dimensions/Deep Processing/Thinking on Paper - Mindmaps and Other Techniques|Thinking on Paper]]
- Updated glossary, bibliography, command center, and open questions.

## [2026-05-02] maintenance | Align schema with Karpathy LLM-wiki pattern

- Added [[notes/index|notes/index]] as the content-oriented wiki catalog.
- Added root [[log|log]] as the append-only operation history.
- Expanded [[AGENTS|AGENTS]] with explicit architecture, ingest, query, lint, index, and logging workflows.
- Added [[00 Command Center/Implementation Plan|Implementation Plan]] to make the build phases durable in the vault.

## [2026-05-02] compile | Karpathy LLM use and agentic engineering sources

- Partially compiled [[How I use LLMs|How I use LLMs]].
- Partially compiled [[Andrej Karpathy From Vibe Coding to Agentic Engineering|Andrej Karpathy: From Vibe Coding to Agentic Engineering]].
- Added agentic engineering cluster:
  - [[wiki/Concepts/Agentic Engineering|Agentic Engineering]]
  - [[wiki/Systems/AI & Agentic Systems/Context Engineering|Software 3.0]]
  - [[wiki/Concepts/Agent-Native Infrastructure|Agent-Native Infrastructure]]
  - [[wiki/Concepts/Understanding Bottleneck|Understanding Bottleneck]]
  - [[wiki/Systems/AI & Agentic Systems/Automatic and Deliberate Work with AI|Thinking Models]]
- Updated [[notes/index|notes/index]], [[raw/Source Index|Source Index]], bibliography, command center, and open questions.
## [2026-05-04] compile | Study-system cluster

- Added study-system cluster:
  - [[wiki/Syntheses/Prestudy, BHS, and SIR - Turning Information into Usable Structure|Prestudy, BHS, and SIR: Turning Information into Usable Structure]]
  - [[wiki/Techniques/Bear Hunter System|Bear Hunter System]]
  - [[wiki/Techniques/Spaced Interleaved Retrieval|Spaced Interleaved Retrieval]]
  - [[wiki/Concepts/Importance-Based Chunking|Importance-Based Chunking]]
  - [[wiki/Concepts/Knowledge Mastery - From Recognition to Usable Knowledge|Knowledge Mastery: From Recognition to Usable Knowledge]]
- Updated [[notes/index|notes/index]], [[raw/Source Index|Source Index]], command center, glossary, bibliography, metacognition pages, and open questions.

## [2026-05-04] compile | Dimensions of Learning hub layer

- Added the Dimensions of Learning hub model:
  - [[wiki/Dimensions/Dimensions of Learning|Dimensions of Learning]]
  - [[wiki/Dimensions/Deep Processing|Deep Processing]]
  - [[wiki/Self Management/Time Management, Attention & Scheduling|Self-Management]]
  - [[wiki/Dimensions/Self-Regulation|Self-Regulation]]
  - [[wiki/Dimensions/Mindset|Mindset]]
  - [[wiki/Dimensions/Retrieval|Retrieval]]
- Split BHS steps into dedicated pages:
  - [[wiki/Techniques/Aim|Aim]]
  - [[wiki/Techniques/Shoot|Shoot]]
  - [[wiki/Techniques/Skin|Skin]]
- Rewired [[wiki/Techniques/Bear Hunter System|Bear Hunter System]] under Deep Processing and Self-Regulation.
- Rewired [[wiki/Techniques/Spaced Interleaved Retrieval|Spaced Interleaved Retrieval]] under Retrieval and Self-Regulation.
- Updated [[notes/index|notes/index]], command center, source index, glossary, open questions, and supporting learning pages.

## [2026-05-06] compile | High-value learning system pages

- Renamed the central hub to [[wiki/Dimensions/Dimensions of Learning|Dimensions of Learning]].
- Expanded [[wiki/Techniques/Spaced Interleaved Retrieval|Spaced Interleaved Retrieval]] with a SIR method menu.
- Added high-value study-system pages:
  - [[wiki/Techniques/WPW|WPW]]
  - [[wiki/Techniques/Kolbs Experiential Cycle|Kolbs Experiential Cycle]]
  - [[templates/Kolbs Template|Kolbs Template]]
  - [[wiki/Techniques/Marginal Gains|Marginal Gains]]
  - [[wiki/Dimensions/30-Day Challenges|Dimension Practice Tracks]]
  - [[wiki/Dimensions/Dimensions of Learning|Upgrading Your Dimensions]]
- Rewired related dimension pages, command-center navigation, glossary, source index, and open questions.

## [2026-05-06] compile | Refold language resource catalogs

- Added:
  - [[wiki/Resources/Vietnamese Language Learning Resources|Vietnamese Language Learning Resources]]
  - [[wiki/Resources/Mandarin Chinese Language Learning Resources|Mandarin Chinese Language Learning Resources]]
- Preserved resource names, links, resource types, and brief notes while avoiding reproduction of the course as an instructional sequence.
- Updated [[notes/index|notes/index]], command-center navigation, and [[raw/Source Index|Source Index]].

## [2026-05-06] compile | Refold course concept pages

- Added language-learning concept pages:
  - [[wiki/Language/Refold Language Learning System|Refold Language Learning System]]
  - [[wiki/Language/Attention is Important|Attention is Important]]
  - [[wiki/Language/Noticing Game|Noticing Game]]
  - [[wiki/Language/YouTube Immersion Account|YouTube Immersion Account]]
  - [[wiki/Language/Three Pillars of Language Learning|Three Pillars of Language Learning]]
  - [[wiki/Language/Preparation|Preparation]]
  - [[wiki/Language/Interactive Immersion|Interactive Immersion]]
  - [[wiki/Language/Freeflow Immersion|Freeflow Immersion]]
  - [[wiki/Language/Immersion Metalayers|Immersion Metalayers]]
  - [[wiki/Language/Hacking Comprehension Menu|Hacking Comprehension Menu]]
  - [[wiki/Language/Character Primer|Character Primer]]
  - [[wiki/Language/Refold Grammar Primers|Refold Grammar Primers]]
  - [[wiki/Language/Vietnamese Grammar Primer|Vietnamese Grammar Primer]]
- Added user-specific Migaku notes to [[wiki/Language/Immersion Metalayers|Immersion Metalayers]].
- Drafted [[wiki/Language/Vietnamese Grammar Primer|Vietnamese Grammar Primer]] as an original primer based on the grammar-primer workflow, with a note that it needs Vietnamese-specific verification.
- Updated [[notes/index|notes/index]], command-center navigation, and [[raw/Source Index|Source Index]].

## [2026-05-06] compile | Language Isn't Math

- Added [[wiki/Language/Language Isn't Math|Language Isn't Math]] from [[raw/sources/Language Isn't Math|Language Isn't Math]].
- Synthesized the source into agnostic rules for grammar mindset, phrase learning, native-like expression, and input-first acquisition.
- Updated [[notes/index|notes/index]], command-center navigation, and [[raw/Source Index|Source Index]].

## [2026-05-06] compile | Naval AI sources and book summaries

- Added public AI-era concept notes:
  - [[wiki/Concepts/A Motorcycle for the Mind|A Motorcycle for the Mind]]
  - [[wiki/Concepts/A Return to Code|A Return to Code]]
  - [[wiki/Concepts/Nothing Ever Happens Is Over|Nothing Ever Happens Is Over]]
- Added longform book notes:
  - [[wiki/Books/The Parasitic Mind|The Parasitic Mind]]
  - [[wiki/Books/The Book of Elon|The Book of Elon]]
- Updated [[wiki/Concepts/Agentic Engineering|Agentic Engineering]], [[wiki/Techniques/Marginal Gains|Marginal Gains]], and [[wiki/Dimensions/Mindset|Mindset]] with backlinks and synthesis.
- Updated [[notes/index|notes/index]], [[raw/Source Index|Source Index]], bibliography, command center, and open questions.

## [2026-05-06] compile | Red Team Handbook section

- Added a dedicated Red Teaming section from TRADOC G-2 / UFMCS, *The Red Team Handbook*, Version 9.0:
  - [[wiki/Red Team/Red Teaming|Red Teaming]]
  - *Four Principles of Red Teaming*
  - *Self-Awareness and Reflection*
  - *Groupthink Mitigation and Decision Support*
  - *Fostering Cultural Empathy*
  - *Applied Critical Thinking*
  - *Creative Thinking*
  - *Assumption Tools*
  - *Perspective-Shifting Tools*
  - *Group Process Tools*
  - *Failure Analysis Tools*
  - *Communication Tools*
  - *Four Ways of Seeing*
  - *Analysis of Competing Hypotheses*
  - *Key Assumptions Check*
  - *Premortem Analysis*
  - *Stakeholder Mapping*
  - *String of Pearls*
  - *SEE-I*
  - *Five Whys*
  - *Devils Advocacy*
  - *Team A Team B Analysis*
- Connected Red Teaming to [[wiki/Concepts/Metacognition - The Control Layer|Metacognition: The Control Layer]], [[wiki/Dimensions/Self-Regulation|Self-Regulation]], and [[wiki/Techniques/Bear Hunter System|Bear Hunter System]].
- Updated command-center navigation, [[raw/Source Index|Source Index]], bibliography, open questions, and public index.

## [2026-05-06] maintenance | Red Team directory rename and takeaways

- Renamed the section directory from `wiki/Red Teaming` to `wiki/Red Team`.
- Updated internal links to the new directory path.
- Added concise key takeaways to [[wiki/Red Team/Red Teaming|Red Teaming]].

## [2026-05-07] compile | ICS System synthesis

- Added [[wiki/Syntheses/ICS System|ICS System]] as a high-level synthesis of Justin Sung's learning framework.
- Connected the page to [[wiki/Syntheses/Prestudy, BHS, and SIR - Turning Information into Usable Structure|Prestudy, BHS, and SIR: Turning Information into Usable Structure]], [[wiki/Dimensions/Dimensions of Learning|Dimensions of Learning]], [[wiki/Techniques/Bear Hunter System|Bear Hunter System]], [[wiki/Techniques/Spaced Interleaved Retrieval|Spaced Interleaved Retrieval]], [[wiki/Techniques/Kolbs Experiential Cycle|Kolbs Experiential Cycle]], and [[wiki/Red Team/Red Teaming|Red Teaming]].
- Updated command-center navigation, public index, open questions, and log.

## [2026-05-07] compile | ICS System source rebuild

- Rebuilt [[wiki/Syntheses/ICS System|ICS System]] directly from the Justin Sung / iCanStudy source corpus.
- Added the actual course architecture: skill spheres, Kickstart, High-Yield, Growth, Growth climb, TLS, BHS, retrieval, WPW, multipass, learning efficiency, self-management, mindset, and decision-making.
- Preserved public-safe paraphrasing and avoided exposing source paths.

## [2026-05-07] compile | Refold system source rebuild

- Rebuilt [[wiki/Language/Refold Language Learning System|Refold Language Learning System]] from the full Refold language-learning source corpus.
- Added the acquisition model, course phases, three pillars, attention/noticing, comprehension hacking, writing systems, characters, grammar priming, vocabulary review, tracking, and Vietnamese/Mandarin translation.
- Preserved public-safe paraphrasing and avoided exposing source paths.

## [2026-05-07] compile | Agentic Engineering hub rebuild

- Rebuilt [[wiki/Concepts/Agentic Engineering|Agentic Engineering]] as a high-level hub.
- Integrated local Karpathy/Naval wiki sources with external public sources from Anthropic, OpenAI, and HumanLayer.
- Refined the page into a best-practices note focused on building with agents: quality bar, specs, one-layer-below understanding, verifiability, context, agent-native infrastructure, review, and bounded delegation.

## [2026-05-07] compile | Reverse Goal Setting

- Added [[wiki/Techniques/Reverse Goal Setting|Reverse Goal Setting]] from Justin Sung's 2026 goal-setting source.
- Connected the method to [[wiki/Self Management/Time Management, Attention & Scheduling|Self-Management]], [[wiki/Dimensions/Self-Regulation|Self-Regulation]], [[wiki/Techniques/Marginal Gains|Marginal Gains]], and [[wiki/Techniques/Kolbs Experiential Cycle|Kolbs Experiential Cycle]].
- Updated the public index, command center, source index, bibliography, open questions, and log.

## [2026-05-07] compile | Neuroticism and mindset pages

- Added [[wiki/Concepts/Neuroticism|Neuroticism]] from the learning-system source material, with public-safe synthesis around threat sensitivity, distorted thinking, prevention, planning, measurement, focus training, and chain analysis.
- Added [[wiki/Concepts/Fixed vs Growth Mindset|Fixed vs Growth Mindset]] from the learning-system source material, with emphasis on identity, mistakes, feedback, chain of performance, CPJ reframing, and safe experimentation.
- Connected both pages to [[wiki/Dimensions/Mindset|Mindset]], [[wiki/Dimensions/Self-Regulation|Self-Regulation]], and [[wiki/Syntheses/ICS System|ICS System]].

## [2026-05-07] compile | Practical BHS expansion

- Expanded [[wiki/Techniques/Bear Hunter System|Bear Hunter System]], [[wiki/Techniques/Aim|Aim]], [[wiki/Techniques/Shoot|Shoot]], and [[wiki/Techniques/Skin|Skin]] from the learning-system source material.
- Reoriented the pages toward practical use: when to do each step, what to write, what the artifact should look like, quality checks, failure modes, and retrieval handoff.
- Renamed the mindset concept page to [[wiki/Concepts/Fixed vs Growth Mindset|Fixed vs Growth Mindset]].

## [2026-05-16] compile | Suicidal Empathy fold-in

- Created dedicated book page [[wiki/Books/Suicidal Empathy|Suicidal Empathy]] (high-signal operating synthesis: Core Thesis on decoupled empathy, chapter operating models, inoculation protocol from Chapter 8).
- Updated [[wiki/Books/The Parasitic Mind|The Parasitic Mind]] with a short successor note positioning *Suicidal Empathy* as the emotional counterpart.
- The existing [[wiki/Books/Suicidal Empathy|Suicidal Empathy]] concept page was already rewritten in the preferred high-signal style (operating models with `->` flows, sharp mechanisms, repair protocol, minimal throat-clearing).
- Added the new book page to [[notes/index|Notes Index]].
- Strengthened cross-links across Red Teaming, Decision Making, and communication pages (many already referenced the concept).

## [2026-05-07] maintenance | Personal site homepage

- Replaced the root homepage with a short personal landing page.
- Moved the knowledge-base catalog to [[notes/index|Notes]].
- Added [[blog/index|Blog]] as an empty blog landing page.
- Added global Home / Blog / Notes navigation.
- Updated Quartz configuration for the root `logos52.github.io` site URL.

## [2026-05-10] compile | Applied Critical Thinking

- Regenerated [[wiki/Red Team/Red Teaming|Applied Critical Thinking: Testing Frames]] as a practical Red Team principle page focused on application, mindset, decision quality, AI review, and avoiding tool bloat.
- Updated [[wiki/Red Team/Red Teaming|Red Teaming]], [[notes/index|notes/index]], [[raw/Source Index|Source Index]], and [[00 Command Center/Home|Command Center Home]].

## [2026-05-10] compile | Applied Critical Thinking speed pass

- Rebalanced [[wiki/Red Team/Red Teaming|Applied Critical Thinking: Testing Frames]] toward speed plus accuracy.
- Added dedicated media/public narrative and LLM/AI output sections while keeping a focused Red Teaming application section.

## [2026-05-16] compile | NX folder integration - Meiwaku and Style

- Created [[wiki/Concepts/Selfhood|Meiwaku]] as a core concept page (social cost accounting and minimization of unnecessary burden). Strong connection to Minimalism and communication restraint.
- Created [[wiki/Concepts/Style|Style]] as a concept page (recognizable execution as brain priming, with emphasis on recessive/mature style). Leveraged the high-quality GPT - NX Style synthesis.
- Both pages link into the existing Minimalism cluster and communication-related pages.
- Existing GPT - NX syntheses (especially Style and Meiwaku) were used as high-signal base material.

## [2026-05-16] compile | NX folder integration - Experiences section + more concepts

- Set up **Experiences** as a top-level wiki category with hub page [[wiki/Experiences/Experiences|Experiences]].
- Added to top navigation (after Journal).
- Created Experiences section. Initially created separate pages for Taiwan 2020 and Japan 2020 based on original NX atomic notes.
- Merged Japan 2020 content into [[wiki/Experiences/Taiwan 2020|Taiwan 2020]] (as requested — Japan was only an 8-day side trip during the Taiwan period). The Japan 2020 page now points to the merged version.
- Created additional concept pages:
  - [[wiki/Concepts/Shoshin|Shoshin]] (beginner's mind)
  - [[wiki/Concepts/Mimetic Theory|Mimetic Theory]] (Girard)
  - [[wiki/Concepts/Schelling Point|Schelling Point]]
  - [[wiki/Concepts/Cognitive Scaffolding|Cognitive Scaffolding]]

- Created [[wiki/Red Team/Red Teaming|Red Team Training]] (UFMCS) under Experiences. Strong personal reflection on the value of cultural empathy and assumption-challenging from Army Red Team training.

## [2026-05-16] compile | NX folder - Large batch integration

- Created multiple new concept pages from NX Capture notes, leveraging existing GPT - NX syntheses where available:
  - [[wiki/Concepts/Enabling Environment|Enabling Environment]] + Scenius
  - [[wiki/Concepts/Evergreen Notes|Evergreen Notes]]
  - [[wiki/Concepts/Signalling Theory|Signalling Theory]]
  - [[wiki/Concepts/Norman Doors|Norman Doors]]
  - [[wiki/Design/Design, Condensed|Design of Everyday Things]]
  - [[wiki/Concepts/Four Stages of Competence|Four Stages of Competence]]
  - [[wiki/Concepts/Learning Plateau|Learning Plateau]]
  - [[wiki/Concepts/Good Faith|Anti-Marketing]]
  - [[wiki/Concepts/Zettelkasten|Zettelkasten]]
  - [[wiki/Concepts/Mental Models|Mental Models]] (hub)
  - [[wiki/Concepts/Game Theory|Game Theory]]
- Updated related pages, indexes, and cross-links.
- Many pages now cross-link into existing Red Teaming, Minimalism, Learning, and Communication sections.
- Updated Command Center, Notes Index, and cross-links.

- Created Grok - What Unifies the Enemies of Civilization — high-signal operating synthesis identifying that socialism, degrowth, scientism, relativism, dogmatism, and doomerism are unified by one mechanism: they all slow the growth of knowledge. Includes diagnostic test for evaluating ideas.
- Created Grok - Why Ali Abdaal's YouTube Channel is Dying — mechanism-dense breakdown of the five interlocking mistakes (authority signal removal, wrong rung on novelty ladder, expectation misalignment, non-extending thumbnails, warm-audience strategy) and the root cause (outdated audience model on a cold-traffic platform). Includes diagnostic filter for future videos.

## [2026-05-16] compile | Rest and recovery clipping

- Created GPT - How to Rest So Well You Never Feel Exhausted Again from the rest/recovery clipping.
- Moved the current public clipping inbox files into `raw/sources/`, including the MG and Kolbs template tour set under `raw/sources/MG and Kolbs/`.
- Updated [[raw/Source Index|Source Index]] and output source references so the moved clippings now point to their raw source paths.

## [2026-05-16] wiki | Recovery page integrated

## [2026-05-16] wiki | Bias and Framing merged

## [2026-05-16] refactor | Self-Regulation dimension

- Updated the main [[wiki/Dimensions/Self-Regulation|Self-Regulation]] hub page to be a proper overview with links to supporting pages.
- Moved the following pages into `wiki/Dimensions/Self-Regulation/`:
  - Recovery
  - How to Shift Your Brain to Be Motivated (when you don’t feel like it)
  - How to Maintain Sustainable Energy Under Pressure
  - Marginal Gains
  - Metacognition - The Control Layer
  - The Technique Is Only as Good as the Thinking It Produces
- Fixed internal links in the moved pages.
- Updated the Notes Index with new locations (all four pages now correctly listed under Self-Regulation).

## [2026-05-16] refactor | Full migration execution (no phases)

- Created new folder structure:
  - wiki/Systems/ (with MG & Kolbs/ and AI & Agentic Systems/)
  - wiki/Domains/ (with Red Team, Language, Minimalism, Decision Making, AI & Tooling, Miscellaneous)
  - Subfolders under Dimensions/ for Mindset, Self-Management, Self-Regulation, Deep Processing, Retrieval
- Moved major content:
  - Full Bear Hunter System (including Aim, Shoot, Skin) into Dimensions/Deep Processing
  - Kolbs Experiential Cycle, Reverse Goal Setting, Skills Audit into Dimensions/Self-Management
  - Marginal Gains into Dimensions/Mindset
  - Agentic Engineering, Software 3.0, LLM Knowledge Systems, Context Engineering, Thinking Models into Systems/AI & Agentic Systems
  - MG & Kolbs into Systems/MG & Kolbs
  - Exam-specific pages into Domains/Miscellaneous
- Updated Notes Index for moved pages
- Began link cleanup in affected folders

## [2026-05-16] refactor | Deep Processing dimension - file moves

- Moved 14 pages into `wiki/Dimensions/Deep Processing/`:
  - Bear Hunter System (full system)
  - Syntopical Reading
  - Thinking on Paper
  - Prestudy
  - Schema Construction, Assimilation, and Reorganization
  - Interleaving for Complex Problem Solving
  - Schema
  - Best-attempt Encoding
  - Deep Processing for Research
  - Deep Processing Practice
  - Higher-Order Learning
  - Importance-Based Chunking
  - Knowledge Mastery
  - Layers of Learning
- Added "Part of Deep Processing" header to all pages in the folder.
- Updated several entries in the Notes Index.

- Merged the separate [[wiki/Concepts/Bias|Bias]] and [[wiki/Concepts/Framing|Framing]] pages into a single stronger page: [[wiki/Razors|Bias and Framing]].
- Deleted the two old pages and updated the Notes Index.

- Moved the hybrid (GPT + Sonnet) synthesis of Justin Sung's "How to Rest So Well You Never Feel Exhausted Again" into the wiki as [[wiki/Dimensions/Self-Regulation/How to Maintain Sustainable Energy Under Pressure|Recovery]].
- Added to Notes Index.
- Linked to Self-Regulation, Bear Hunter System, Marginal Gains, and Priority 0.
- The hybrid brief remains in outputs as reference.

## [2026-05-16] refine | Dimension hubs and hybrid model workflow

- Refined the post-migration wiki structure across the Five Dimensions, AI systems, workflows, books, Red Team, language resources, and supporting concept pages.
- Added [[wiki/Syntheses/ICS System|How Top Performers Learn]] as a synthesis page connecting top-performer learning, learning assets, and the Five Dimensions.
- Added Hybrid Model Workflows, Grok + Hermes to document the current multi-model workflow: Grok for high-level framing, Hermes/Aider for local execution and structural cleanup.
- Strengthened [[wiki/Dimensions/Dimensions of Learning|Dimensions of Learning]], [[wiki/Dimensions/Retrieval|Retrieval]], [[wiki/Dimensions/Self-Regulation|Self-Regulation]], [[wiki/Self Management/Time Management, Attention & Scheduling|Self-Management]], and [[wiki/Dimensions/Mindset|Mindset]] so the hubs function more like diagnostic control surfaces.
- Repaired many internal links left over from the `wiki/Techniques/` and broad `wiki/Concepts/` migration into `wiki/Dimensions/`, `wiki/Systems/`, and `wiki/Domains/`.

## [2026-05-17] develop | Agent workflow, 30-day challenges, and session memory

- Documented Grok, Hermes 3, Ollama, Aider, and the current local/remote division of labor.
- Refined Hybrid Model Workflows, Grok + Hermes around Hermes as the local agent and Grok as the high-level reasoning layer.
- Expanded [[AGENTS]] with model-specific guidance, Hermes access boundaries, and the `raw/sessions/` session-summary habit for reviewable agent memory.
- Added [[wiki/Dimensions/30-Day Challenges|30-Day Challenges]] plus dimension-specific challenge pages for Mindset, Self-Management, Self-Regulation, Deep Processing, and Retrieval.
- Refined [[wiki/Syntheses/ICS System|How Top Performers Learn]] around learning assets and the understand / remember / apply / perform model.
- Added new clippings for future processing: Hermes Agent Masterclass, How to Build Your Second Brain, and the r0b0tlab filesystem-first LLM-wiki / Obsidian / Hermes memory system.

## [2026-05-18] maintenance | L3→L2 skill evolution + cleanup

- Ran full evolution cycle on l3-to-l2-voice-converter (4 variants evaluated).
- Applied Variant D as active prompt (v0.5).
- Removed Python helper script to keep skill pure.
- Created journal entry and updated calendar.

## [2026-05-18] maintenance | Hermes Kanban synthesis board setup

- Designed and documented full L4→L1 Kanban board (`kb-synthesis`)
- Created orchestrator prompt and setup guide
- Updated l3-to-l2-voice-converter (v0.6) with Kanban support
- Everything built in one pass as requested

## [2026-05-21] compile | Focus Management return mechanism

- Created GPT - How To Improve Your Focus Permanently as the working output brief.
- Promoted the synthesis into [[wiki/Self Management/Flow State|Focus Management: Training the Return Mechanism]].
- Reframed Focus Management around distraction threshold, environmental and interactive forces, the distraction cheat sheet, FIT training, neural entrainment, and return speed.
- Updated [[notes/index|Notes Index]] with the new page title and summary.

## [2026-05-21] compile | Curvilinear design and time theft

- Reworked GPT - Social Media - Curvilinear Design & the Theft of Time around the transferable concept of curvilinear design.
- Created [[wiki/Self Management/Flow State|Social Media - Curvilinear Design & the Theft of Time]].
- Integrated the source with attention management, flow preservation, decisional delays, digital minimalism, chatbot design risks, and knowledge-base browsing risks.
- Updated [[notes/index|Notes Index]].

## [2026-05-21] maintenance | Front-facing page cleanup

- Cleaned up [[index|Home]], [[notes/index|Index]], [[journal/index|Journal]], [[journal/calendar|Journal Calendar]], [[blog/index|Blog]], and [[about|About]] so each front-facing page has a clearer job.
- Added [[journal/2026-05-21-front-facing-pages-cleanup|Front-Facing Pages Cleanup]] as a short public journal entry.
- Moved today's strongest pages closer to the entrance of the site: [[wiki/Self Management/Flow State|Focus Management: Training the Return Mechanism]] and [[wiki/Self Management/Flow State|Social Media - Curvilinear Design & the Theft of Time]].

## [2026-05-23] compile | Focus block split into three GPT workbench briefs

- Removed the broad `GPT - Focus and AI-Assisted Learning` workbench draft.
- Created `GPT - Attention Span as a Trainable Capacity`, `GPT - Deep Processing Tanking`, and `GPT - AI-Assisted Learning Workflow` as separate L3 workbench drafts.
- Split the source cluster into attention capacity, deep-processing strategy, and AI-assisted learning workflow so each can be promoted or merged independently.
- Rewrote the three drafts independently from the original source clusters and added source-boundary sections to prevent the source material from being diluted by the prior combined synthesis.

## [2026-05-23] compile | Deep Processing L2 comparison

- Compared the GPT, Opus, and Grok Deep Processing workbench drafts.
- Rewrote `L2 - Deep Processing Tanking` from scratch in the same brief pattern as `L2 - AI-Assisted Learning Workflow`, absorbing the model comparison into one clean L2 rather than leaving a comparison report in the file.
- Updated the Deep Processing core thesis to use the stronger diagnostic arc from the Opus draft while preserving the trainable-skill repair frame.
- Created `L2 - Attention Span and Focus Training` and `L2 - AI-Assisted Learning Workflow` in `workbench/`, using the same L2 brief pattern and avoiding comparison-report sections inside the files.

## [2026-05-23] maintenance | Brief style rule update

- Updated `CLAUDE.md` with model-agnostic Core Thesis guidance: use a sharp causal/diagnostic arc instead of a flat summary.
- Added body-section guidance for structured operational coverage after the thesis chooses the frame.
- Revised the Core Thesis guidance to avoid "misdiagnosis vs actual mechanism" framing and use constructive surface-experience versus underlying-process language instead.

## [2026-05-23] compile | Promote focus block L2s to wiki

- Promoted `L2 - Deep Processing Tanking` to [[wiki/Dimensions/Deep Processing/Deep Processing Tanking|Deep Processing Tanking]].
- Promoted `L2 - Attention Span and Focus Training` to [[wiki/Self Management/Attention Span and Focus Training|Attention Span and Focus Training]].
- Promoted `L2 - AI-Assisted Learning Workflow` to [[wiki/Learning Craft/AI-Assisted Learning Workflow|AI-Assisted Learning Workflow]].
- Added backlinks from Deep Processing, Attention Management, Focus Management, AI tooling guardrails, Don't Outsource the Learning, How Top Performers Learn, and `notes/index.md`.
- Archived the three promoted L2 workbench drafts under `outputs/L2/processed/`.
- Archived the related GPT, Grok, and Opus L3 workbench drafts under their model-specific `outputs/L3/` folders.

## [2026-05-23] maintenance | Focus block inbox cleanup

- Moved the seven source clips used for today's Attention Span, Deep Processing Tanking, and AI-Assisted Learning Workflow pages from `raw/inbox/` to `raw/processed/`.

## [2026-05-24] maintenance | cos dashboard design session

- Named the personal workflow OS `cos` (root: `/Users/N1/Projects/cos`).
- Decided main surface: Textual (Python TUI) — proper terminal app, not HTML skin.
- Confirmed dashboard sections: Research brief, Tasks, Important dates, Production block, End of session wrap-up, Budget (graphs-only default), Quick capture, Active focus, Yesterday's focus, AI link.
- Deferred: Skills & experiments, Weekly refinement, Wiki health pulse, Habit/health signals.
- Decided autonomy boundary: `cos` is independent of `llm-knowledge-base`; reads vault at most, never writes. No L3/L2 pipeline in scope. Inbox handled by Obsidian Web Clipper.
- Updated `journal/2026-05-24-Fresh-Start-Personal-Workflow-OS-Checklist.md` with all decisions.

## 2026-05-29 — ICS program map + gap-fill compile
- Created [[wiki/ICS Program Map]] — stage-ordered MOC over the wiki (Kickstart → High-yield → Growth), links wiki notes only (no raw/private links, per Writing Standards Sources policy).
- Stage→wiki mappings confirmed against ICS stage pages; corrected Fundamentals (SIR + Marginal Gains), Briefing (Kolb + Skills Audit), Technique Training (inquiry-based / unlearning / memory).
- Gap-filled 7 distilled wiki pages from raw/private/ICS: Camp I — [[wiki/Dimensions/Retrieval/Rote Learning and Memorisation|Method of Loci]], [[wiki/Dimensions/Retrieval/Rote Learning and Memorisation|Flashcards]], [[wiki/Dimensions/Retrieval/Rote Learning and Memorisation|Rote Learning and Memorisation]]; Fundamentals 2 — [[wiki/Dimensions/Deep Processing/Mindmaps|Non-Linear Note-Making]], [[wiki/Dimensions/Retrieval/Revision|Revision]], [[wiki/Self Management/Time Management, Attention & Scheduling|Study Scheduling]]; Summit — [[wiki/Dimensions/Retrieval/Multipass System|Cramming]].
- Remaining synthesis backlog flagged in the map (Exam technique, Live learning events, Cave theory, Order control, Survive-and-thrive, Loss aversion, Exam execution, Learning Support library).

## 2026-05-29 — Exam Execution wiki cluster (Summit)
- Synthesized the Summit "Exam execution" gap into the wiki: [[wiki/Domains/Miscellaneous/Exam Execution|Exam Execution]] (hub) + [[wiki/Dimensions/Retrieval/Breaching Questions|Breaching Questions]], [[wiki/Dimensions/Deep Processing/ReCOVer System|ReCOVer System]], [[wiki/Dimensions/Self-Regulation/Silly Mistake Syndrome|Silly Mistake Syndrome]] (MR FIG).
- Source: the Exam execution sublessons already in raw/private/ICS (Stress/application, Essay writing, Silly mistake, Sleep & diet, Back-to-back, Group study).
- Finding: 5 of 6 sublesson raw files already existed and were populated; "Stress and application adjustment - Exam execution.md" is a broken stub (frontmatter + stray line) — flagged, repair pending Wedge's ok. Group study sublesson not yet synthesized.
- Updated [[wiki/ICS Program Map]] Summit section + coverage notes.

## 2026-05-29 — Exam Execution: stub repair + Group Study
- Repaired broken raw clip `raw/private/ICS/Stress and application adjustment - Exam execution.md` (was frontmatter + stray line; refilled from Wedge's paste — permission given).
- Synthesized [[wiki/Dimensions/Retrieval/Group Study|Group Study]] (role-based: leader/timekeeper/fact-checker); added to the [[wiki/Domains/Miscellaneous/Exam Execution|Exam Execution]] hub + ICS map. Exam Execution cluster now complete.
- Found another blank clip: `raw/private/ICS/Live Clinic 44-.md` (0 bytes) — empty duplicate of the real "Live Clinic 44- Syntopical reading" file. Flagged for delete/recapture, pending Wedge.

## 2026-05-29 — ICS gap-fill round 2 (Technique Training, Fundamentals 2, Briefing)
- Deleted empty dup raw/private/ICS/Live Clinic 44-.md (0 bytes; real Syntopical Reading clip retained).
- Technique Training synthesized: [[wiki/Dimensions/Deep Processing/Inquiry-Based Learning|Inquiry-Based Learning]] (Traffic Light System), [[wiki/Dimensions/Deep Processing/Order Control|Order Control]], [[wiki/Dimensions/Deep Processing/Schema|Survive and Thrive]], [[wiki/Concepts/Cave Theory|Cave Theory]], [[wiki/Dimensions/Mindset/Loss Aversion|Loss Aversion]].
- Fundamentals 2 remainder: [[wiki/Domains/Miscellaneous/Exam Technique|Exam Technique]], [[wiki/Dimensions/Deep Processing/Mindmaps|Live Learning Events]].
- Briefing (mostly recap): [[wiki/Dimensions/Self-Regulation/Common Traps|Common Traps]], [[wiki/Self Management/Techniques in School|Techniques in School]] (time-boxing). Focus/Prestudy/Kolb/skills-audit already covered.
- ICS Program Map: all four stages updated; full linear path now covered. Only the 32-file Learning Support Q&A library remains as backlog.

## 2026-05-29 — Learning Support library synthesized (bulk)
- Consolidated 36 Learning Support clips into 6 pages (grouped by concept, per Writing Standards): [[wiki/Dimensions/Self-Regulation/Measuring Learning|Measuring Learning]], [[wiki/Dimensions/Mindset/Marginal Gains|Marginal Gains in Practice]], [[wiki/Dimensions/Retrieval/Encoding and Retrieval|Encoding and Retrieval]], [[wiki/Dimensions/Deep Processing/Mindmaps|Non-Linear Note-Making]], [[wiki/Dimensions/Self-Regulation/How to shift your brain to be motivated (when you don't feel like it)|Motivation]], [[wiki/Dimensions/Mindset/Marginal Gains|Pacing Skill Development]].
- Clips already covered by existing pages were linked, not duplicated (higher-order learning, prestudy, inquiry, skills audit, feedback, interleaving table, silly mistakes, Kolb). "Recommended apps" (affiliate list) intentionally not synthesized.
- ICS Program Map: Support library + coverage notes updated. Full program path + Learning Support now covered.
- Total ICS wiki pages created this session: 22.

## [2026-06-11] ingest | Outlier Character Masterclass → Chinese cluster + memorization meta page
- Synthesized the 11 Outlier Masterclass lesson PDFs (source: `~/Projects/tsumugu/personal/references/outlier/pdfs/`, private) into a new cluster: [[wiki/Language/Chinese/How Chinese Characters Work|How Chinese Characters Work]] (hub) + 10 detail pages under `wiki/Language/Chinese/`, one page per usable piece (three attributes, surface/deep structure, form/meaning/sound/empty components, sound series, meaning trees, IME method, pipelining).
- Meta page: [[wiki/Learning Craft/Rules of Effective Memorization|Rules of Effective Memorization]] — the seven memory rules generalized beyond characters, linked into Memory Handling, Deep Processing, Retrieval, SIR.
- Method: multi-agent build — full-PDF extraction with fidelity cross-check against the owner's condensed notes, page writers bound to Writing Standards, adversarial verify+fix per page (62 issues found and fixed), hub pass, cross-page coherence pass (12 fixes; [[wiki/Language/Character Primer|Character Primer]] terminology aligned + linked to hub).
- Glossary: 12 character-system terms added. Bibliography: Outlier course + Higbee added. Source Index: new Private Course Sources section (Outlier PDFs, OUTLIER-CONDENSED, ICS course-text, ICS-CONDENSED).
- Fidelity audit: OUTLIER-CONDENSED.md contains extrapolations beyond the PDFs (logged in session report; file left untouched — raw sources immutable).
- Known follow-ups: notes/index.md is missing ~50 pages from the 2026-05-29 ICS sessions (index rebuild pending); ICS course-text delta audit running.

## [2026-06-11] ingest | ICS course-text delta -> 29 new pages (one per usable piece)
- Gap-map over all 19 course modules (218 units surveyed against the true on-disk inventory): 29 genuinely unowned topics -> new pages; 57 covered topics skipped with reasons; 69 enrichment updates planned but NOT applied (owner instruction: write-only pass) -> backlog at raw/private/ICS/UPDATE-BACKLOG-2026-06-11.md.
- New pages: 5 Mindset (Locus of Control, Learning Zone & Reversion Response, Confidence Calibration, Compounding vs Additive Gains, Perfectionism and Overthinking), 4 concept owners (Knowledge Types, Four Stages of Competence, Accuracy Before Speed, Learning Styles Myth), 6 Self-Management (Performance Goals, Priority 0+1, Task Management, Building a Schedule That Survives, OFF-Rest Timing, Hyper-Focus), 4 Retrieval (Interleaving Session Design, Opportunistic Retrieval, Reconstruction, Reverse Explanation), 2 Deep Processing (Hipshot, Problem-First Learning), 3 Learning Craft (Theme-First Text Analysis, Microlearning System, Clinical Learning System), 2 Decision Making (Uncertainty-Opportunity Tradeoff, Expectancy in Wicked Environments), The 30-Day Plan (Syntheses), The Twitter Test (Red Team), Aim-Shoot-Skin for Language Learning (Language).
- notes/index.md: rows added for all 29. The 82 legacy unindexed pages from the 2026-05-29 sessions remain a backlog item.
- Method note: multi-agent writes landed in a session worktree due to background isolation; shipped to the main checkout in one pass. Two pages written directly (Clinical Learning System, Perfectionism and Overthinking).

## [2026-06-15] ingest | Naval industrial transcript → agentic cluster fusion
- Source: Naval Ravikant et al., "The AI Industrial Revolution" ([nav.al/industrial](https://nav.al/industrial), 2026-06-02), transcript in `raw/inbox`. Scope per Wedge: agentic core + light adjacent; fold into existing pages (no new standalone concept pages beyond the anchor); fuse direct to wiki.
- New page (anchor) — software factories, waste-tokens-save-time, models planning unprompted, humans as verifiers, train-the-agent, intelligence vs agency, small teams, model tiering, out-of-distribution creativity, and the planning-as-spec vs planning-as-ritual split. Carries its own Case Against (founders talking their book).
- Fused (integration rule, frontmatter bumped): [[wiki/Systems/AI & Agentic Systems/Agentic Engineering|Agentic Engineering]] (verifier role + factory framing + train-the-agent; src 9→10), [[wiki/Systems/AI & Agentic Systems/Agentic Engineering, Condensed|Agentic Engineering, Condensed]] (spec-not-plan invariant + two dated tactics: waste-tokens, stop-hand-writing-the-plan), [[wiki/Systems/AI & Agentic Systems/Context Engineering|Software 3.0]] (models speak English / instruct humans; src 1→2), [[wiki/Systems/AI & Agentic Systems/Automatic and Deliberate Work with AI|Thinking Models]] (always-want-smartest + tiering caveat; src 1→2).
- Light adjacent: [[wiki/Razors|The Age Of Nonlinear Returns]] (100x factory leverage; src 1→2), [[wiki/Concepts/Higher-Order Generativity vs Higher-Order Judgment|Higher-Order Generativity vs Higher-Order Judgment]] (out-of-distribution ceiling on generativity).
- System: Source Index row added; notes/index.md row for the anchor page (also indexed Higher-Order Generativity, previously missing); 4 open questions appended to outputs/generated-questions.md; journal entry 2026-06-15.
- Flagged, not actioned: (1) about.md line "n=1 learning + encoding solutions" conflicts with the High-Signal Front-Facing standard (no workshop words on the door) — translation options pending Wedge's pick; (2) the PRD-relaxation idea encoded as an open question / invariant-vs-tactic split, NOT a change to the operating doc (Wedge confirmed PRDs stay).

## [2026-06-19] compile | Maxinomics diptych → Money cluster
- Sources: Maxinomics, "Americans Are About to Get a Lot Richer" (2026-05-30) and "Is SpaceX About to Rule the World?" (2026-06-11), transcripts in `raw/inbox`. Per Wedge: L3 Opus drafts first, then fold to wiki; SpaceX under Money; both pages get three perspectives (investor / everyday-American / Earth); expand the productivity-curve takeaway into its own researched page.
- L3 drafts: `01 - Workbench/Opus - Americans Are About to Get a Lot Richer.md`, `01 - Workbench/Opus - Is SpaceX About to Rule the World.md`.
- New pages: [[wiki/Worldviews & the Political Order/Group 3 - Markets, states and prosperity|America's Industrial Revival — The Freight Signal]], [[wiki/Concepts/Nothing Ever Happens Is Over|SpaceX & the Frontier Event]] (both with the three-perspective treatment; SpaceX links the private journal [[journal/2026-06-12-SpaceX-IPO-Stock-Craze-Future-Vision|SpaceX IPO]] and keeps the personal holding off the public page).
- Productivity page is web-researched, not restated: macro data (~3.0% 2024, ~2.1% 2025) at/above the late-90s internet pace (~2.5%), but firm-level evidence inverts it (Feb 2026 NBER survey ~6,000 execs → ~90% no measurable gain; Solow paradox redux). Verdict: J-curve, attribution unproven. Sourced to BLS, Chicago Fed/CBO, McKinsey/NBER, AEI.
- Backlinks: Americans page (bidirectional); Source Index two rows added (status compiled); notes/index.md rows added.
- Parked, awaiting Wedge: inbox cleanup (delete junk `Give me 28 Minutes`; move 4 finished + 3 Hermes/Cowork sources to `raw/processed/`; archive 4 stale workbench L3s). CONTRADICTION surfaced: Wedge said "everything else has already been done" but ~10 inbox files have no synthesis output / Source Index entry — not actioned pending his call.

## [2026-06-19] ingest | All-In episode → split by half-life (concepts to wiki, world-state to journal)
- Source: All-In Podcast, "World's First Trillionaire, Anthropic Fable Banned, The New Oligarchs, Iran Peace Deal" (2026-06-20), transcript in `raw/inbox`. Mined to L3: `01 - Workbench/Opus - All-In - Trillionaire, Fable Ban, Oligarchs, Iran.md` (attributed by host; rewritten to High-Signal Wiki standard — no-scaffolding, thesis-first, delete-list; Sacks' account treated as the firsthand account per Wedge, bias-flagging removed).
- Architecture decision (Wedge): mixed sources get split by half-life at ingest — evergreen concepts → wiki concept pages; dated world-state → journal/ snapshots (reuse existing dated layer, no new structure); concept pages cite the dated source as worked example so they survive snapshot decay. This generalizes the Condensed-Pages invariants-vs-dated-tactics split to ingestion.
- New evergreen pages (scope: the two clear ones): [[wiki/Red Team/Red Teaming|Epistemic Exceptionalism]], [[wiki/Concepts/Regulatory Capture via Doom-Marketing|Regulatory Capture via Doom-Marketing]] — anonymized worked examples (Anthropic/Fable as the public case), High-Signal standard, cross-linked to each other and to Red Teaming.
- System: Source Index row added (status partially compiled); notes/index.md two rows. Deferred per scope: 4 more candidate concepts (wealth-as-machine, learned helplessness, frontier events, AI-diffusion fold-in) and the dated journal snapshots (Fable ban, Iran MOU, IPO/Cursor) — offered, not yet built.

## [2026-06-19] compile | Paper-vs-Screen + Chamath-on-focus → wiki, then workbench cleaned
- Sources: Justin Sung, "Why Your Brain Learns Better From Paper" (2026-06-20); Chamath Palihapitiya, "It took me 30+ years…" (2026-06-19). Both evergreen (no dated world-state), so straight to wiki concept pages.
- New pages: [[wiki/Concepts/The Screen Inferiority Effect|The Screen Inferiority Effect]] (medium is downstream of deep processing; four frictions; fluency vs performance) and [[wiki/Self Management/Flow State|The Energize Test]] (attention as the lever; energize litmus; failure architected in success; success as lagging indicator). High-Signal standard.
- Backlinks: Thinking on Paper → Screen Inferiority; Ownership Cost → Energize Test (bidirectional). Source Index two rows (compiled); notes/index.md two rows (Metacognition/learning + Self-management).
- Workbench cleaned per Wedge: promoted/stale L3 drafts archived to outputs/L3/{Opus,Grok}/ (Americans, SpaceX, Paper, Chamath, Live Clinic 73 ×2, Essential AI Skills 2026 ×2); 2026-05-25 health-check report → outputs/audits/. Kept active: the All-In draft (deferred concepts + journal snapshots pending) and How To Learn So Fast (in pipeline), plus README/Workbench.
- Still parked (untouched): raw/inbox cleanup (junk delete + moves to raw/processed/) and the "everything else is done" contradiction — separate from the workbench, awaiting Wedge.

## [2026-06-23] capture+compile | ICS Live Clinic 74 (Metacognition) → audio capture, raw page, wiki
- Source: iCanStudy, "Live Clinic 74: Metacognition as a skill" (`supplementary-learning/.../ls-lc74/pg-lc74`). DRM video captured via the analog-hole pipeline (`~/.cache/ics_transcribe/`, BlackHole 2x → mlx-whisper, 10,594 words), folded into new raw page `raw/private/ICS/course-text/18 Live clinics/237 Live Clinic 74- ...` (seq 237) with the official timestamp index + Usable Takeaways. Raw stays gitignored.
- L3 brief: `01 - Workbench/Opus - Metacognition as a Skill.md` (High-Signal Wiki kit inside the brief structure).
- New wiki page: [[wiki/Dimensions/Self-Regulation/Metacognition - The Control Layer|Metacognition as a Skill]] — cue utilisation framework (cue→monitoring→response, Koriat 2006), prediction error as the engine, the guided Kolb's loop as the develop/track/calibrate surface; full honesty kit (case against, quit signals, checkable expectations). Synthetic only, no raw link (raw/private gitignored).
- Backlinks: Metacognition - The Control Layer, Building the Radar, The Technique Is Only as Good as the Thinking It Produces, Four Stages of Competence → all now link the new page. Source Index: row added under Private Course Sources.
- Note (not fixed): Source Index "Public Raw Sources" rows still cite stale paths `wiki/Concepts/Metacognition - The Control Layer` and `wiki/Techniques/Building the Radar`; the live pages are under `wiki/Dimensions/Self-Regulation/`. Pre-existing, left untouched.

## [2026-06-30] ingest | The Design of Everyday Things (Don Norman) → new Design corpus
- Source: Don Norman, *The Design of Everyday Things*, revised & expanded ed. (Basic Books, 2013), personal copy at `~/Documents/Library/Books/` — copyrighted, NOT copied into the repo. Deep-read via a verified fan-out workflow: 8 chapter extractions, each adversarially checked against the source text, plus a survey of the real tsumugu front-ends.
- New folder `wiki/Design/`, registered as the `gen` domain in `src/lib/domain.ts`.
- New page: [[wiki/Design/Design, Condensed|Design, Condensed]] — Norman's doctrine as one rule per line (Condensed genre). Leans on the enriched concept hub plus the applied page; future per-concept owner pages (Affordances, Signifiers, Forcing Functions, …) flagged in the omissions note, not yet written.
- New page: [[wiki/Design/Front-End Web Design|Front-End Web Design]] — DOET mapped onto web UI and onto the real tsumugu-core (Silk-Seam reader) and tsumugu-ed (Paper & Ink dictionary) surfaces, with the full honesty kit (case against, price, quit signals, checkable expectations). Grounded in concrete files: `_shell.html`, `reader.html`, `site.css`, `search.js`, `DECISIONS.md`.
- Enriched: [[wiki/Design/Design, Condensed|Design of Everyday Things]] from a 5-concept stub into the comprehensive book-grounded owner hub (two-question frame, seven stages / two gulfs, knowledge in world vs head, constraints + forcing functions, human error, slips vs mistakes, HCD / double diamond, featuritis). Honored verify-pass attribution caveats: root-cause "five whys" is Toyota's term not Norman's; four design-relevant slip mechanisms (not five); Swiss-cheese third lever is "alert when holes align."
- Index: `notes/index.md` Hubs & Condensed updated (the Full Catalog regenerates from frontmatter on build). Source Index: row added under Book Sources.
- Left untouched: Wedge's pre-existing uncommitted WIP (journal entries, prior `notes/index.md` edits, etc.). Not committed or pushed.

## 2026-07-09 — KB hygiene (agent paths, Astro supersede, front door, links)

- Superseded Quartz engine decision; Astro is live law.
- Agent draft path: `workbench/` → `01 - Workbench/` (AGENTS, workflows, README/CLAUDE as needed).
- Story Craft on `notes/index.md`; journal top-of-mind refreshed.
- Open Questions system file archived (live queue = journal + generated-questions).
- Broken links: money hub path, Rapid Skill bare link, raw/sources apostrophe match, Wabi-Sabi seed.
- `decisions/index.md` added for agent-readable status.
- mg-kolbs dual trees **not** merged (Wedge decision pending).

## 2026-07-09 — mg-kolbs canonical; archive dual home

- Kept `mg-kolbs/` as sole root home (Command Center already pointed here).
- Moved `MG & Kolbs/` → `_archive/MG-Kolbs-template-2026-06-01/` (June template relocate, incomplete retire).
- Cherry-picked into mg-kolbs: `scripts/`, Kolbs Template + example SIR/Sleep cycles.
- Retargeted [[MG & Kolbs]] hub links → `mg-kolbs/index`; denylist drops dead root path.

## [2026-07-09] maintenance | Audit cleanup pass (truth surfaces, dedupe, empty taxonomy)

Structural cleanup only — no new doctrine or condensed pages. Wedge deferred Decision Making Condensed; declined Red Team Condensed; preferred maintenance over agent-authored prose.

- **Active Questions** synced to journal `openQuestions` (Tsumugu craft, ed features, generativity vs judgment, planning-as-spec). Cap convention now points at `outputs/generated-questions.md`, not the archived Open Questions sink.
- **generated-questions.md** pruned: dropped Quartz/COS ownership and self-updating thrash; kept agent-workflow + a few content gaps; logged resolved/dropped. Promoted Industrial-Revolution threads already live in journal/Active Questions.
- **Obsidian Dashboard** deduped: canonical at `wiki/Self Management/Obsidian Dashboard.md`; `wiki/Systems/Obsidian Dashboard.md` is a `type: redirect` stub.
- **Empty taxonomy removed:** `wiki/Domains/{Decision Making,Language,Minimalism,Red Team}/` (empty); `wiki/Systems/MG & Kolbs/` (empty). Kept Domains AI & Tooling + Miscellaneous (have pages).
- **Ritual/schema paths:** `tools/wiki-cleanup-ritual.md` retargeted to `01 - Workbench/`, orientation-drift check, Open Questions archive rules. `AGENTS.md` step 7 Open Questions wording corrected.
- **Home ops nav:** Active Questions + explicit archived Open Questions link.
- **Journal finance seed:** Finance MOC / Domains finance hub language → Money cluster links only.
- Not done (by design): status graduation sprint, inbox drain, Decision Making Condensed, homepage Health relabel, Story Craft homepage hub feature, bulk link-report regen.

## [2026-07-11] compile | Status, Vulnerability, and the Three Conversations (three-book synthesis)

- Sources: Will Storr *The Status Game*, Mark Manson *Models*, Charles Duhigg *Supercommunicators* — personal copies at `~/Documents/Library/Books/`, copyrighted, NOT copied into the repo. Deep-read via fan-out (one scout per book, quotes verified against PDF pages) plus a vault-wide overlap check: zero prior mentions of any of the three books or their core frameworks.
- New page: [[wiki/Razors|Status, Vulnerability, and the Three Conversations]] — the three models converge on the same prescribed conduct (drop dominance, give status freely, genuine over performed); the escape-vs-play-well dispute survives only as a choice of framing.
- Naming collision handled in-page: "status game" zero-sum sense (The Energize Test, Naval/Chamath briefs) vs the descriptive Storr sense, reconciled in a boundary section so neither set of notes goes stale.
- Related-links added (one line each): [[wiki/Concepts/Charisma|Charisma]], [[wiki/Concepts/Good Faith|Anti-Marketing]], [[wiki/Concepts/Good Faith|Good Faith]]. [[wiki/Razors|How to Communicate Truth Into Someone Else's Frame]] left untouched — it has no Related Pages section; build backlinks cover it.
- Source rows added: `wiki/Bibliography.md` (three entries) and `raw/Source Index.md` Book Sources (three rows).
- `notes/index.md` untouched (leaf synthesis, no hub yet); `notes/catalog.md` regenerates on build.

## [2026-07-26] ingest | All-In ep. 282 → three new concept pages, five strengthened

- Source: All-In Podcast ep. 282, *The Fight Over Open Source AI, Anthropic's $1.5B Payout, NYC Socialists: Evictions = Violence?* (2026-07-25). Read by five parallel chapter agents plus a vault-cluster mapper; every page fact-checked against transcript lines and audited against the High-Signal Wiki Pages bar before promotion.
- Strengthened: [[wiki/Concepts/Regulatory Capture via Doom-Marketing|Regulatory Capture via Doom-Marketing]] gains a fourth check (is the cheaper remedy unpursued?). [[wiki/Razors|Bias and Framing]] gains its first worked case (moral-predicate framing). Also [[wiki/Red Team/Red Teaming|Epistemic Exceptionalism]], [[wiki/Worldviews & the Political Order/Group 3 - Markets, states and prosperity|The Freight Signal]].
- Journal: [[journal/2026-07-26-the-margin-and-the-corpus|The Margin and the Corpus]].
- **Not folded, by design (14 threads):** ARR/forecast state, the model leaderboard, policy and Polymarket state, the stock moves, the Apple buyback counterfactual, eviction economics, luxury beliefs, the Netscape/Apache chain, the 10%-of-revenue licensing pool, the IPO-derailment call, depreciation (never mentioned on air), and the segment's invented book titles and ad reads. Two errors recorded rather than repeated: a "95%" figure asserted as capability parity, silently converted to task coverage, then repeated as settled; and a housing segment that misstates the bill it read out ten minutes earlier and misattributes a John Adams quotation.

## [2026-07-26] maintenance | raw/inbox drained (49 → 1)

- **Compiled → `raw/processed/` (23):** the AI/economics set (AI Industrial Revolution, Riding AGI, SpaceX, Americans Richer, Chamath, Essential AI Skills, Social Media, Paper-vs-Screen, Learn So Fast, All-In June), the five *Kiki's Delivery Service* essays behind [[wiki/Story Craft/Story Craft|The Burnout Arc]], the six MCU essays behind [[wiki/Story Craft/Premise and Controlling Idea|The Moral Core]] and the `tsumugu-core` 金多恩/沈文 derivations, the Jack Sparrow essay behind `CHARACTER-INTRO-PRINCIPLES.md`, and Live Clinic 73.
- **Uncompiled but in-domain → `raw/sources/` (14):** six Justin Sung learning-craft, seven agentic-engineering (Hermes ×2, Cowork, second brain, r0b0tlab, Obsidian research stack, Grok x_search), one Outlier chorusing. Each got a `queued` row in `raw/Source Index.md` with a likely compile target, so the backlog stays findable.
- **Gaming → `~/Research/wow/raw/inbox/` (10):** six new-player WoW runs, two WoW histories, one lore primer, one Warcraft III playthrough. Per the standing rule that gaming research lives outside this vault; moved, not destroyed.
- **Left in the inbox (1):** *Give me 28 Minutes, And I'll Reprogram You To Learn Anything FASTER* — a broken clip. Justin Sung frontmatter, body is one line of an unrelated Wizard101 video. Needs re-clipping; not processed.
- **Pointers repaired** so nothing dangles: `[[raw/inbox/...]]` → `raw/processed` in Software 3.0, Thinking Models, The Age Of Nonlinear Returns, The Burnout Arc and six Source Index rows; cross-repo in `tsumugu-core` (CHARACTER-INTRO-PRINCIPLES, B5-PHASE2-MINING, SHENWEN-DEEPENING, JINDUOEN-DEEPENING → `raw/processed`; WOW-GROUNDING, laneD-newplayer-insights → `~/Research/wow/raw/inbox/`).
- **Flagged, not silently fixed:** the All-In June row cited `01 - Workbench/Opus - All-In - Trillionaire, Fable Ban, Oligarchs, Iran.md`, which no longer exists anywhere and was never archived to `outputs/`. Row now says so; the two concept pages are the surviving record.

## [2026-08-06] wiki | Least-Cost Interpretation promoted to the agentic-AI wing

- New: [[wiki/Systems/AI & Agentic Systems/Working With a Model That Cannot Remember|Least-Cost Interpretation]] — the cost-function mechanism behind minimal compliant readings; two documented cases (the redo spiral, 2026-07-25; the label case, 2026-08-06); the three-lever repair, widened from revision orders to every ask; the case against, with the flip condition on record.
- Wired: inline backlink from [[wiki/Systems/AI & Agentic Systems/Working With a Model That Cannot Remember|Working With a Model That Cannot Remember]]; home Top of Mind rotation (new question in, lowest entry archived per the 2026-07-17 rule); source journal [[journal/2026-07-25-the-least-cost-interpretation|2026-07-25]].

## [2026-08-13] compile | Grok Bot practitioner essay → research bank

- Source: Matt Palmer (@mattyp), *Intro to Grok Bot*, X article 2026-08-11 (`https://x.com/mattyp/status/2087252657589412119`). Raw deposit: `raw/sources/2026-08-11-mattyp-intro-to-grok-bot.md`.
- Bank: [[wiki/Research/Grok Bot Practitioner Bank|Grok Bot Practitioner Bank]] — four lanes (practitioner-claims, architecture-verified, trust-and-safety, vault-friction). Official check against docs.x.ai/grok-bot (overview, bots, computer-and-apps, skills-routines, approvals-security) fetched 2026-08-13.
- Killed: "each bot gets its own computer" (press); "recent research says trust agents more than ourselves" (unsourced; adjacent evidence runs the other way, including the Operator Instacart purchase).
- Wiki pages not updated. Ingest map is in the bank: strengthen architecture + name grocery/DoorDash as the usage the public-only line refuses; do not import the trusting-agents-era mood.

## [2026-08-13] compile | Journal: A Field Tracker

- New: [[journal/2026-08-13-a-field-tracker|A Field Tracker]] — Field bot assigned as a specialist (named setups, gates, failures; public posts only; packet only). Not created in product. Gold file and manual packet still owed.
- Nav: journal/index.md recent + top of mind; journal/calendar.md (five-most-recent window).
- Related: [[wiki/Research/Grok Bot Practitioner Bank|Grok Bot Practitioner Bank]] remains the seed bank this lane would feed.

## [2026-08-19] compile | Intro QA cut + Grok intro-convergence run

- New: [[02 - System/Intro QA|Intro QA]] — five judgment tests (who-cares, transition, stacking, pillow, selfhood) plus `scripts/intro_qa.py`. Nineteen-test battery cut. On-ramp killed as a named test.
- Journal: [[journal/2026-08-19-intro-qa-cut|Intro QA cut]].
- Script validated: live Positions opener FAIL (100% American, rather than, I treat, smoothed pair); Two Egos and What a Label Does PASS.
- Run in progress: `01 - Workbench/regen-2026-08/INTRO-CONVERGENCE-GROK-RUN.md`. Live Positions.md not overwritten; owner eye is the quality gate.

## [2026-08-19] compile | Claude intro-convergence intake + Grok findings for Claude

- Claude grind (`wf_d38ec1ad-6c6`) killed: 16 critic rounds, no descent (17 → 24 → 13). Transition and referent 24 each. Durable intake: `01 - Workbench/INTAKE-Claude-intro-convergence-2026-08-19.md` (copied out of `/tmp`).
- Derive (`w3pfvvoea`): announcement vs instrument. Three unaccepted specimens in the intake.
- Grok packet for Claude: `01 - Workbench/HANDOFF-Grok-findings-for-Claude-2026-08-19.md`. Grind not rerun. Five-test cut stands. Instrument test not run. Positions.md not overwritten.

## [2026-08-19] experiment | Five-test intro loop — no CLEAN

- `01 - Workbench/regen-2026-08/INTRO-CONVERGENCE-FIVE-TEST.md`. Four rounds, three lanes. Script always PASS. Trace moved (creed → dump → one stretch / pillow PASS → forced S1 / pillow FAIL). No lane CLEAN.
- Bind: his sentence in slot one fails pillow; dropping it for the Army stretch fails who-cares and selfhood. Positions.md not overwritten.

## [2026-08-13] compile | Journal: One month of Cursor Ultra, not a stack change

- New: [[journal/2026-08-13-cursor-ultra-month|One month of Cursor Ultra, not a stack change]] — SuperGrok Heavy linked offer is one free month of Cursor Ultra at $0, no auto-renew. Cursor.app not installed on this Mac.
- Workbench: `01 - Workbench/regen-2026-08/abc-test/RUN-CURSOR-ARM.md` (Fable 5 pinned, fourth writing arm) and `01 - Workbench/regen-2026-08/RUN-CURSOR-BANK-LANE.md` (one Grok 4.6 bank, not a mill). Pointer added on `RUN-RESEARCH-LANE.md`.
- Stack page not updated. Dual-use evidence: this desk's 2026-06-12 tsumugu crib cross-check, Morgan Linton, Palmer's Bot→Cloud Agent pairing.

## [2026-08-13] compile | Journal: Grok 4.6 on the frontier, not the lead

- New: [[journal/2026-08-13-grok-4-6-on-the-frontier|Grok 4.6 on the frontier, not the lead]] — day-after-launch briefing vs Claude Opus 5 and Fable 5. AA Intelligence Index 61, tied Sol, one to two behind Anthropic. Not a stack change.
- Contradiction surfaced, not reconciled: [[wiki/Concepts/Human vs AI Capability Lens|Human vs AI Capability Lens]] still grades Grok 4.3 (2026-07 snapshot). Re-grade is its own pass.
- Nav: `journal/index.md` top of mind + Recent entries; `journal/calendar.md` regenerated via `scripts/update-journal-surfaces.mjs` (also picked up Yuedu, which had been missing from the five-window).

## [2026-08-15] compile | Field paste + first packet

- Pinned list dropped at `/Users/n1/Downloads/grok-guides-2026-08-15.md`. Filed as [[raw/sources/2026-08-15-grok-guides|raw/sources/2026-08-15-grok-guides]] — the paste [[journal/2026-08-13-a-field-tracker|A Field Tracker]] owed.
- Packet: [[wiki/Research/Grok Bot Field Packet 2026-08-15|Grok Bot Field Packet 2026-08-15]]. Absorbed into [[wiki/Research/Grok Bot Practitioner Bank|Practitioner Bank]] as lane `field-2026-08-15`.
- New deposits: [[raw/sources/2026-08-11-mattyp-content-bot-overnight|Palmer overnight]], [[raw/sources/2026-08-11-zakariasson-100-use-cases|Zakariasson 100]].
- Official re-fetch (get-started + FAQ, 2026-08-15): first-task template (outcome / sources / constraints / deliverable / review point); one computer per user restated; Linux/Android/iPad unsupported.
- Bank-candidates: first-task template; Nate theme-not-task (body paywalled, watch vs General Helper); Zakariasson #50 fleet-spend canary; Teach-a-task short-vs-long (second-hand).
- Unfetched: Nate body, both LinkedIn posts, HN 49261514, VentureBeat (Vercel checkpoint).
- Wiki ingest map still not written. Field not created in product. Grok 4.6 half of the list does not reopen the 13 Aug frontier journal.

## [2026-08-15] compile | New wiki page: Grok 4.6 and Grok Bot

- New — one page for the name collision. Model vs teammate vs Grok Build. Inherits the 13 Aug ranking (frontier, not lead; not a stack change) and the public-only trust line.
- Wired from Standing Research Agents, What the Model Names Signal, Bot Operating Rules.
- Does not ingest the Field packet into doctrine. Does not re-grade the capability lens.

## [2026-08-15] compile | Journal: What works, Grok 4.6 and Grok Bot

- New: [[journal/2026-08-15-what-works-grok-46-and-grok-bot|What works: Grok 4.6 and Grok Bot]] — rank the jobs. Fable writes; Grok 4.6 banks and executes; Grok Bot stands a public, packet-only duty. Field catalog is not a roster.
- Evidence: A/B/C 13 Aug; 52 Grok openers 14 Aug; 281 banks; AA-Briefcase turn counts; Field packet 15 Aug.
- Nav: journal surfaces regenerated.

## [2026-08-15] compile | Grok Build vs Cursor IDE lane + page addendum

- Bank: [[wiki/Research/Grok Build and Cursor Bank|Grok Build and Cursor Bank]] — Build is the TUI/CLI the agent drives; Cursor is the IDE you sit in (Tab, diffs, debugger, Agent as a pane). Composer is a model, not the comparison. SuperGrok Heavy unlocks both.
- Contradiction surfaced: Cursor help 15 Aug says Ultra lasts while Heavy renews; 13 Aug fetch of the same page said one month, no repeat. Named on the bank, the Ultra journal, and the wiki addendum. Not reconciled.
- Cursor.app still not on this Mac.
- Routing: Build when the agent drives; Cursor IDE when the hands are in the files; one writer per tree.

## [2026-08-26] compile | Claude/Grok tools lane: fold pass

- New workbench draft `01 - Workbench/Fable - How to Use the Claude Tools.md` (beginner door; cold-read pass done, 8 stops fixed). Awaiting owner cut before promotion to wiki.
- Surgical updates: `wiki/Systems/AI & Agentic Systems/Grok 4.6 and Grok Bot.md` (Bot access widening 08-21, Ultra grant change, Cursor.app installed).
- Research bank `01 - Workbench/Fable - Research Bank - Claude and Grok Tools.md` extended by Grok/X fill + Cursor Ultra lane.

## [2026-08-26] compile | How to Use the Claude Tools promoted; vague-gesture rule added to Rewrite Prompt

- Promoted workbench draft to `wiki/Systems/AI & Agentic Systems/How to Use the Claude Tools.md` with all 23 vague-gesture replacements applied (owner-ruled pattern: name the things, no shape-of-information sentences, door image removed).
- `02 - System/Rewrite Prompt.md`: rule added to the block, ruling logged in Record (rewrite head replaces autonomously).
- Same-fault sweep of the other lane deliverables: 2 fixes (`02 - System/Writing Pipeline.md` opening, AGENTS.md generator-files naming); Grok and Stack additions clean.

## [2026-08-26] maintenance | Ideal-week rules signed; Ultra confirmed; combined commit

- Owner signed all four ideal-week rules (Cursor month scope, clean-context passes in Claude Code subagents, effort per job, run-or-drop by 09-12).
- Ultra confirmed active, expires 2026-09-12 (owner statement); bank and Grok page updated.
- Writing Standards §1/§6 rerouted to Selfhood v2.

## [2026-11-22] tool | NDC visual system replaces the old site chrome

- One shell (`src/layouts/Shell.astro`) and one stylesheet (`src/styles/site.css`) hold the type, colour, spacing, radius, and the shared header, menu, footer, card, list row, and article.
- Page files add no stylesheet. Old layouts and CSS are deleted.
- `tools/scripts/design-guard.mjs` fails the build on an old design marker, a colour or font outside the tokens, a page file that restyles a shared component, or an import of `design-archive/`.
- The retired design is kept at `design-archive/old-design/` and is not loaded by the build. The map graph is the one carry-over.

## [2026-11-22] tool | Article links use the text colour

- Links inside an article are the text colour with a gray underline. The accent stays on the graph, the current menu item, and the filter that is on.

## [2026-11-25] maintenance | Restore the October site design

- Styles, layouts, header, nav, footer, home, wiki article, and the Map graph and six-domain list are back from the 15 Oct design (`57b368e`). The home is the last pre-redesign page: the two doors for deleted pages stay gone, and the same-day follow-up leaves those links without an underline.
- Wiki, journal, and the Lessons learned pages stay as they are on main. Cut pages stay cut. The Red Team row stays off the Notes index.
- The Map page keeps the collapsible content map, drawn with the October tokens. Folder listings stay hub-first.
- The replacement stylesheet, shell, and the marker list that blocked this design are deleted. `design-archive/old-design/` is unchanged and still unpublished.

## [2026-12-02] maintenance | Retired site designs deleted

- Wedge retired the earlier site designs on 2 December 2026: Lora and the Living Atlas, Hanken Grotesk and the October design, and the Source Serif stylesheet of 22 November. The record is `decisions/2026-12-02-site-looks-like-ia-writer-support.md`.
- Deleted: `design-archive/`, `src/styles/ds/`, four style files in `src/styles/` that nothing loaded, the Living Atlas and May refresh decision notes, `PRDs/PRD-Site-Aesthetic-Refresh.md`, and `_archive/PRDs-atlas-quartz-handoff-2026-06/`. They stay in git history.
- Two entries just above describe designs that are retired: "NDC visual system replaces the old site chrome" (22 November) and "Restore the October site design" (25 November). The site has been built from the NDC export since 28 November; that entry is near the top of this file, and the styles are in `src/styles/ndc/`.
- The site is meant to look like iA Writer's support site. The typeface for it is Wedge's to decide and is open.
