# Refusals, warnings and plain status take three looks (full form, draft)

- **Authority:** piece 11 and decision H2 of the study of 2026-12-27; ADV-2026-12-27-59 item 5; ADV-2026-12-27-61 items 1, 4 and 5; ADV-2026-12-27-71 item 5. Node: `finishing-pass-the-shell-brought-to-the-reference-look`, until it has one of its own.
- **Drafted by** the custodian, 2026-12-27, by reading alone, at f646f76c1, the head of pull request 474 then; drafted again on 2026-12-28 after the ruling, with section 2.4 read at 5448f47b0. The build comes after that pull request.
- **Not in force.** Three waits: the human's word on the colours, filed (they are the study's here, as placeholders); the merge of pull request 474; the two gates of this form.
- Committed before any code, append-only once committed. An amendment made after an outcome was seen says so in its first line.

## 0. Disclosure

No run and no pilot. The ratios are computed from the colours. The names of classes, functions and constants are read at f646f76c1; the worker reads them again at its own base. No fixture is measured.

## 1. What this form may and may not claim

- No figure of speed, no row of docs/08, no wire change, no ADR amended. ADR-018 is cited: no look stands for a duration or a share.
- **No word changes,** and none is the piece's to change. When each message stands, and in which order, stays as it is.
- It does not say that every message now has the right look. Section 2.4 names those that keep a look which does not fit them.

## 2. The change

### 2.1 The three looks

| Look | Ground | Text | Edge |
|---|---|---|---|
| Refusal | `#3b1f22` | `#f7dedb`, 11.69 to 1 | `#d9736b`, 4.71 to 1 on its own ground, 5.28 on the panel |
| Warning | `#33291a` | `#f5bd75`, 8.43 to 1 | none |
| Plain | none | `#a8b2c0`, 8.14 to 1 on the status bar | none |

They are the same under both system themes. An edge is an inset shadow where no border stands today, so that no box changes.

### 2.2 Which status sentence is plain

One function beside `residencyStatusText`, over the same type, with a `switch` that names every kind and no default: a new kind does not compile until its look is decided. **Plain exactly where `residencyStatusText` returns the sentence that begins "Showing all features in view."; a warning everywhere else.** `App.tsx` adds one class to the element for "plain". `residency-status` stays on it.

### 2.3 Every sentence that changes its look

"Red" stands for today's one look of the strip and of the status items: pink under the light theme, dark red under the dark one.

**The status item** (`.residency-status`)

| Sentence, by its opening | Today | Then |
|---|---|---|
| "Showing all features in view. …" | red | **plain** |
| "Filling has finished for this view. … features loaded …", then "… could not be read …" or "More rows with a missing or broken bounding box …" | red | warning |
| "Filling has finished for this view — some areas were not loaded; …" | red | warning |
| "Filling has finished for this view, but part of this view failed to load; …" | red | warning |
| "Showing … of ~… features — areas farthest from view are not drawn, …" | red | warning |
| "Showing … features — parts of this view are not drawn, …", alone, with "Filling is paused …", or with "Filling has finished for this view — the render budget is full; …" | red | warning |
| "Filling stopped — showing … features already loaded; …" | red | warning |
| "Tile filling stopped — showing … features already loaded; …" | red | warning |
| "The map couldn’t load data for this view. …" | red | warning |
| "The map couldn’t load data from this file. …", in both its forms | red | warning |
| "… features rendered — declared ceiling reached …", on the baseline arm alone | red | warning |

**The other items of the status bar and the Inspector**

| Sentence | Where | Today | Then |
|---|---|---|---|
| "The selection ended: …" | `.selection-ended`; `.feature-notice` in the Feature tab | red | warning |
| "The selection holds at most … features: this one was not added." | `.feature-notice` | red | warning; section 2.4 |
| "Since this dataset was opened, the app reached its memory limit for attributes …" | `.attributes-not-held` | red | warning |
| "Filtered view incomplete — scan cancelled at … rows" | `.scan-incomplete` | red | warning |
| "This export uses the map extent, not your filter. …", before the summary and in it | `.publish-filter-scope-sentence` | a faint red ground, ink | warning |

**The attention strip, and the same conditions in Problems** (`.canvas-refusal`, `.canvas-session-ended`)

| Message | Today | Then |
|---|---|---|
| the session has ended: code and message | red | refusal |
| "A load of the map’s data stopped, …" and "A load of the map’s data stopped. The app could not tell …", with code and message | red | refusal |
| "stream …: …"; a view that was refused; the declared ceiling | red | refusal |
| "Filter applied. …" or "Style change applied. …", with what the session history did not keep | red | refusal |
| **"The project was saved."** and the lines after it: no mark in the history, no canonical spelling, opened through a link, a selection by clicking is not saved | red | refusal; section 2.4 |
| "The project was not saved: …", "This folder already contains a project." | red | refusal |
| after a reopen: "The project opened with …", a history file refused or not kept, the view, the colouring or the style not restored, saved text with invisible characters | red | refusal |

**The other refusals**

| Element | Today | Then |
|---|---|---|
| `.admission-refusal`, wherever a refusal's code and message stand: Layers, the recovery offer, the filter cards and panel, Export, the table, the command bar, the Console | a red edge, no ground | refusal; its edge stays a border |
| `.publish-notice`: the name is taken, the summary changed, an export is running, the name is refused | a faint red ground, ink | refusal |
| `.error-banner`: "Unhandled error: …", "Unhandled promise rejection: …" | dark red, white text, in both themes | refusal |
| `.origin-mismatch-state`, its three forms | dark red, white text, an amber line below | refusal; the amber line stays |
| `.console-entry-unclassified`: "UNCLASSIFIED — this is a defect, …" | a faint red ground and edge, bold | refusal, bold |

### 2.4 What keeps a look that does not fit it

**The Feature tab.** Both sentences of `.feature-notice` take the look of a warning (ADV-2026-12-27-71 item 5). One of them refuses something: "The selection holds at most … features: this one was not added."

**The strip.** By ADV-2026-12-27-61 item 4 it keeps one look, the refusal's, until its lines have kinds of their own: node `the-lines-of-the-attention-strip-have-kinds-of-their-own`, after this piece. Until then these lines, none of which refuses what the user asked for, stand in the look of a refusal, in the strip and in Problems:

| Route | Lines, by their openings |
|---|---|
| `record-notice` | "Filter applied. …"; "Style change applied. …" |
| `save-notice`, after a save that was made | "The project was saved."; "The session history holds no saved-here mark …"; "The data is inside the project folder, but its path has no canonical spelling …"; "The data file is inside the project folder, but it was opened through a link. …"; "A selection made by clicking is not saved." |
| `reopen-notice`, after a project that did open | "The project opened with the current data. …"; "The project opened with the file you chose, …"; "A history file was found … it was not read as this project’s history."; "This version cannot preserve the history …"; "A history file of this project was refused: …"; "The saved view was not restored …"; "Saved text in … contains invisible characters …"; "Colour by was not restored …"; "This version cannot display the saved style. …" |
| `reopen-notice`, after changes were recovered | "[P6 placeholder] … has changed since then: …" |

The line on a refused history file does name a refusal, of that file; the project itself opened. The lines on a load that stopped and on a session that ended tell a failure, and the refusal's look is meant for them. That is today's fault, not made here. **Each gate reads this table against the code and names a line that it leaves out.**

### 2.5 What must not change

- Every word, the order of messages, and when each one stands.
- Every box: the strip, its items, the status items, the map. No font, weight, padding, margin or border width.
- `role="status"` and `role="alert"`; the place of the origin's message above the error banner.
- A refusal's red edge, which rows of the walkthrough describe.
- The exported page.

## 3. Pre-declared outcomes

| State | Look |
|---|---|
| A file that fits, filled | plain |
| The same with a row that could not be read | warning |
| Zoomed out over the budget: filling, paused, finished | warning, all three |
| Cancel during a fill; a tile that failed; a first look that failed | warning |
| Two items in the bar, one plain and one a warning | each its own look |
| A strip with one, three and more than fit | refusal; the button that opens Problems at 4.5 to 1 |

## 4. Tests, each with its mutation

| | Test | Mutation that fails it by name |
|---|---|---|
| R1 | every kind and every sub-state of the status, with and without rows that were not placed: the look is plain exactly where the sentence begins "Showing all features in view." | the look is read from the kind alone |
| R2 | in the app: the second class stands while the whole-view sentence stands, and is gone in the commit in which the sentence goes | the class is kept from the last settled status |
| R3 | one row not read: not plain, with the sentence named | the rows not placed are left out of the look |

No unit test sees a style. **By the tester,** at base and head, at 1366 x 768 and 1280 x 800, under both system themes: each state of section 3; every box compared (R4); the same colours under both themes (R5); the ratios by the reviewer's script, buttons and focus ring in the strip among them (R6).

## 5. Predictions, unchanged, stops

- **Predicted:** no test of the words changes; no box differs; no suite reads a colour, so none fails on one.
- **Stops:** a sentence that section 2.3 does not list and whose look changes; a box that differs; a test of the words that must be changed.
- **The form is wrong** if "Showing all features in view." can stand while something is missing: then a plain look would make an untrue sentence quieter. Both gates say whether any path at the base does that. If one does, it goes to the advisor before any code.

## 6. Instruments

Assertions only: classes, sentences, boxes. No measurement against docs/08.

## 7. Files and ceilings

| File | Lines, added plus removed |
|---|---|
| `frontends/shell/src/look.css` | 90 |
| `frontends/shell/src/residency/residencyStatus.ts` | 25 |
| `frontends/shell/src/App.tsx` | 6 |
| `frontends/shell/src/residency/residencyStatus.test.ts` | 60 |
| one test file of the app | 45 |
| `frontends/shell/MANUAL-WALKTHROUGH.md`, row U9 and rows a gate names, in the advisor's words | 12 |

Together 238, in six files. The three colours of H2 and the plain text's stand as named values at the head of `look.css`. The two comments there which say that the strip follows the system's theme are corrected in the same commit.

## 8. Block on sight

1. A changed, hidden, cut or reordered word.
2. A look decided by reading displayed text at run time.
3. A `switch` with a default.
4. A message told by colour alone.
5. A width, padding or border width that differs from the base.
6. A colour of section 2.1 other than the one the human's filed answer names.

## 9. Gates

- **This form:** architect and reviewer, before it is committed.
- **The build:** both again. The architect says whether the plain look changes what the user is told about completeness (docs/01; ADR-010 rule 5). The reviewer reads the whole diff and every capture, goes through section 2.3 row by row, and searches the walkthroughs for rows that describe a changed look (ADV-2026-12-27-61 item 1).
- **The human's three rules of 2026-12-17:** the sentence on what an export contains keeps its words and gains in strength; no handler changes; the map's box is compared.
- **Suites, once at the final head:** `e2e/selection.mjs`, `e2e/layout.mjs`, `e2e/publish.mjs`, `e2e/admission-remediation.mjs`, `e2e/reopen.mjs`. CI is the full run for the commit.
- **The human:** row U9 with its new words, and the list of section 2.3, at the sitting.

## 10. Amendments

None.
