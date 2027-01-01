# Refusals, warnings and plain status take three looks: full preregistration

- **Authority:** the human's approval of ADV-2026-12-27-60 on 2026-12-31, for the colours (`state/directives/2026-12-31-the-humans-message-three-drafts-approved-and-adv-2026-12-22-28-not-approved.md`; the text: `state/consults/2026-12-27-advisor-draft-adv-2026-12-27-60-for-the-humans-approval-the-colours-of-refusals-warnings-and-status-not-the-humans-words.md`); piece 11 and decision H2 of the study of 2026-12-27; ADV-2026-12-27-59 item 5; ADV-2026-12-27-61 items 1, 4 and 5; ADV-2026-12-27-71 item 5. Node: `finishing-pass-the-shell-brought-to-the-reference-look`, until it has one of its own.
- **Drafted by** the custodian, 2026-12-27, by reading alone, at f646f76c1, the head of pull request 474 then; drafted again on 2026-12-28 after the ruling, with section 2.4 read at 5448f47b0; a third time on 2026-12-31 with the approved colours, the names of section 2.3 and the sentences of `residencyStatusText` read again at main e8e583d06. That pull request has merged.
- **The human's words on the colours:** they are the ones to build with and not the last word. The human judges them at the sitting that ends the pass and may change them then. Nothing else of this piece is decided by that approval.
- Committed before any code, append-only once committed. An amendment made after an outcome was seen says so in its first line.

## 0. Disclosure

No run and no pilot. The ratios are computed from the colours. The names of classes, functions and constants are read at e8e583d06; the worker reads them again at its own base. Pieces in work add elements of their own, the question at an open in its two turns among them; for every piece merged by then, the worker lists each element that states a refusal or a warning and stands in no row of section 2.3, and the custodian asks before it takes a look. No fixture is measured.

## 1. What this form may and may not claim

- No figure of speed, no row of docs/08, no wire change, no ADR amended. ADR-018 is cited: no look stands for a duration or a share.
- **No word changes,** and none is the piece's to change. When each message stands, and in which order, stays as it is.
- It does not say that every message now has the right look. Section 2.4 names those of section 2.3 whose look does not fit them, and the elements that this piece does not touch.

## 2. The change

### 2.1 The three looks

| Look | Ground | Text | Edge |
|---|---|---|---|
| Refusal | `#3b1f22` | `#f7dedb`, 11.69 to 1 | `#d9736b`, 4.71 to 1 on its own ground, 5.28 on the panel |
| Warning | `#33291a` | `#f5bd75`, 8.43 to 1 | none |
| Plain | none | `#a8b2c0`, 8.14 to 1 on the status bar | none |

They are the same under both system themes. An edge is an inset shadow where no border stands today, so that no box changes. A button that stands on a refusal's ground has a ring of 2 px in the panel's colour outside its edge, drawn as a shadow, as buttons on cards have: its edge is 2.76 to 1 beside the refusal's ground and 3.09 beside the panel's colour. Under a contrast theme the system's colours replace the three grounds and the inset edges are not drawn: there the words alone tell a refusal from a warning, as they must everywhere.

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
| "[P6 placeholder] your filter is not applied to this export: …", in the summary, with Whole dataset chosen and a filter active | `.publish-filter-scope-sentence` | a faint red ground, ink | warning |

**The attention strip, and the same conditions in Problems** (`.attention-strip`, which carries the ground and the text; `.canvas-refusal`, in the strip and in Problems; `.canvas-session-ended`, which has no rule of its own). `.canvas-refusal` has a ground and a text colour of its own today, and both it and the strip take the refusal's. In the strip the edge is drawn once, on the strip; in Problems each `.canvas-refusal` draws its own. The refusal block inside the session's message keeps its border, at the width it has and in the edge colour of section 2.1

| Message | Today | Then |
|---|---|---|
| the session has ended: code and message | red | refusal |
| "A load of the map’s data stopped, …" and "A load of the map’s data stopped. The app could not tell …", with code and message | red | refusal |
| "stream …: …"; a view that was refused; the declared ceiling | red | refusal |
| "Filter applied. …" or "Style change applied. …", with what the session history did not keep | red | refusal |
| **"The project was saved."** and the lines after it: no mark in the history, no canonical spelling, opened through a link, a selection by clicking is not saved | red | refusal; section 2.4 |
| "The project was not saved: …", "The project was not saved.", "This folder already contains a project." | red | refusal |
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

**Elements this piece does not touch.** Each can state a refusal, a failure, a limit or something missing. Each keeps the look it has today, and none is claimed to have the right one:

- Layers: `.crs-assertion-definition-validation`, `.admission-reopen-not-found`, `.admission-open-cancelled-note`, `.recovery-note`, `.recovery-entry-text`, `.recovery-more`, `.recovery-answered`.
- Filter, Style, Export: `.filter-not-applied`, `.clause-line`, `.style-colour-line`, `.publish-scope-disabled-reason`, `.publish-summary-headline` where the outcome record could not be audited, `.publish-summary-detail`, `.publish-class-words`, `.publish-cancelled`, `.late-cancel-statement`, `.late-cancel-detail`.
- The table, the command bar, the Console, Jobs, Problems: `.table-note`, `.table-line`, `.command-note`, `.console-error`, `.console-truncated-reason`, `.jobs-not-cancelled`, `.problems-not-kept`.
- The Feature tab, the map, the status bar: `.feature-attributes-not-held`, `.feature-last-click-session-ended`, `.hover-readout-session-ended`, `.feature-last-click-below-resolution`, `.hover-readout-below-resolution`, `.feature-attributes-unprojected`, `.feature-attributes-none`, `.feature-status`, `.feature-in-view-not-drawn`, `.feature-outside-view`, `.status-source-watch`, `.status-scale` when it gives no scale.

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
| A strip with one, three and more than fit | refusal; the button that opens Problems at 4.5 to 1; the edge of each button in the strip at 3 to 1 against what lies beside it |
| `.feature-notice` with each of its two sentences | warning, not the strip's look, though both read the same variables today |
| Each other row of section 2.3 | the look its row gives; a row that the tester cannot bring about is named in the report, and the reviewer reads its look and its box from the rules |

## 4. Tests, each with its mutation

| | Test | Mutation that fails it by name |
|---|---|---|
| R1 | every kind and every sub-state of the status, `settled` absent among them, with rows that were not placed, without them, and with facts that count none: the look is plain exactly where the sentence begins "Showing all features in view." | the look is read from the kind alone |
| R2 | in the app: the second class stands while the whole-view sentence stands, and is gone in the commit in which another status sentence takes its place, the item still standing | the class is kept from the last settled status |
| R3 | one row not read: not plain, with the sentence named | the rows not placed are left out of the look |

No unit test sees a style. **By the tester,** at base and head, at 1366 x 768 and 1280 x 800, under both system themes: each state of section 3; every box compared (R4); the same colours under both themes (R5); the ratios by the reviewer's script, buttons and focus ring in the strip among them (R6); at head, one capture under a contrast theme of the strip, a warning and the plain line, each with its words legible (R7).

## 5. Predictions, unchanged, stops

- **Predicted:** no test of the words changes; no box differs; no suite reads the colour of a message, so none fails on one; two read the colours of the legend, which do not change.
- **Stops:** a sentence that section 2.3 does not list and whose look changes; a box that differs; a test of the words that must be changed.
- **Two paths are known at e8e583d06 on which "Showing all features in view." stands while something in view is missing.** (a) While the view moves or after the map is made larger, and until the wait after its last change has ended, the sentence stays up over ground just shown: `onViewportChanged` in `candidateArmSession.ts` sends no status. Its node is `complete-sentence-does-not-outlive-an-accepted-camera-change`. (b) A feature whose stored box does not enclose it can be left out of the map: KNOWN-LIMITATIONS item 90. This piece mends neither, and the plain look stands with the sentence in both. Today's red is on every status sentence, so it warns of neither.
- **The form is wrong** if there is a third path. Then a plain look would make another untrue sentence quieter, and it goes to the advisor before any code. Both build gates look again at the base of the build.
- **It is not built beside another piece on the status path** (ADV-2026-12-22-04 item 6).

## 6. Instruments

Assertions only: classes, sentences, boxes. No measurement against docs/08.

## 7. Files and ceilings

| File | Lines, added plus removed |
|---|---|
| `frontends/shell/src/look.css` | 90 |
| `frontends/shell/src/residency/residencyStatus.ts` | 25 |
| `frontends/shell/src/App.tsx` | 6 |
| `frontends/shell/src/residency/residencyStatus.test.ts` | 60 |
| `frontends/shell/src/App.viewShown.test.tsx` | 45 |
| `frontends/shell/MANUAL-WALKTHROUGH.md`, row U9 and rows a gate names, in the advisor's words | 12 |

Together 238, in six files. The colours stand as named values at the head of `look.css`. Two are there already and are used, not written again: `--look-warning` for the warning's text and `--look-muted` for the plain text. Four comments there become untrue and are corrected in the same commit: the one at the head of the file on the strip and the status items, the one on the splitter's focus, the one on the buttons' face, and the one on the Console's unclassified alert, if its edge or its ground is no longer the one it names. `styles.css` is not changed. It loads after `look.css`, so each new rule in `look.css` that changes a colour set in `styles.css` begins with `html`, as that file's rules of the same kind do; a bare class there would lose. The rule for "plain" names both classes of the status item, so that it beats the warning's.

## 8. Block on sight

1. A changed, hidden, cut or reordered word.
2. A look decided by reading displayed text at run time.
3. A `switch` with a default.
4. A message told by colour alone.
5. A width, padding or border width that differs from the base.
6. A colour of section 2.1 other than the one the human's approved text names. That text gives no hex value for the plain look: it is the muted text colour, which `look.css` holds as `--look-muted`.

## 9. Gates

- **This form:** architect and reviewer, before it is committed.
- **The build:** both again. The architect says whether the plain look changes what the user is told about completeness (docs/01; ADR-010 rule 5). The reviewer reads the whole diff and every capture, goes through section 2.3 row by row, and searches the walkthroughs for rows that describe a changed look (ADV-2026-12-27-61 item 1).
- **The human's three rules of 2026-12-17:** the sentence on what an export contains keeps its words and its place and takes the look of a warning; no handler changes; the map's box is compared.
- **Suites, once at the final head:** `e2e/conditions.mjs`, `e2e/selection.mjs`, `e2e/layout.mjs`, `e2e/publish.mjs`, `e2e/admission-remediation.mjs`, `e2e/reopen.mjs`. CI is the full run for the commit.
- **The human:** row U9 with its new words, and the list of section 2.3, at the sitting.

## 10. Amendments

None.

### Amendment 1, 2027-01-01 (post-result, closing): pull request 546 at 325c31a25063f25d17cdebae05fd806832bfd3bc

- **Size:** 125 lines added plus removed in six files; section 7 allows 238 lines and six files. 121 of them in five files are the build that both gates read; the other four are the two walkthrough rows.
- **Gates without a pass in all: one,** the BLOCK at the form's gates. No FAIL. Both build gates read eb6d66cff and end PASS WITH NOTES, nothing blocking (`state/consults/gates/2026-12-31-refusals-warnings-and-plain-status-take-three-looks-build-gate-architect.md`, `state/consults/gates/2026-12-31-refusals-warnings-and-plain-status-take-three-looks-build-gate-reviewer.md`).
- **The two walkthrough rows, K3 and U9,** have the words of ADV-2027-01-01-05 items 1 and 2 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-05-the-three-looks-two-walkthrough-rows-and-the-gates-open-points.md`), in one commit of words alone, 325c31a25. By that ruling no read is owed for it. Neither row was the human's wording.
- **The captures and the six suites** ran at the head that the gates read, all six passed (`state/consults/gates/2026-12-31-refusals-warnings-and-plain-status-take-three-looks-captures-and-suites-tester-report.md`). Two counts of that report are wrong, as the reviewer found: by the logs layout has 13 passed steps and reopen 12, where the report says 21 and 14. No outcome changes.
- **Not owed here:** the further step that the reviewer names for the test in the app goes into the cure of the map that stays empty after two refusals, by item 3 of that ruling.
- **Carried on:** two lines missing from section 2.4's table and two comments whose reason has gone, to the node on the strip's kinds of line; the thumb of the strip's scroll bar, to the leads of the finishing pass; five points for the human's sitting, on the same node.
- **Checks at 325c31a25:** all 8 passed.
- **The human's sitting** judges the colours; until then they are the colours to build with (ADV-2026-12-27-60).
