DRAFT READY: the shell passes the row count it already holds from `describe` to the export panel, which shows it directly above the button for Whole dataset only, and the summary's sentence stays one fixed text that names the row scope in place of selected rows. No new wire field, call or permission.

REPORT PATH: state/consults/2027-01-01-the-export-panel-and-the-known-row-count-form-draft-architect.md

For the custodian:
1. **Question A, new string N-1:** `[P6 placeholder] Rows to export with Whole dataset: 100000.` Nothing stands there today. It names the choice, because the choice can be changed while an export runs; "Rows in this export" could then be wrong. The form needs no singular.
2. **Question B, changed string S-11:** `[P6 placeholder] This will create a folder named in the Save picker, containing the rows of the row scope above in data partitions, the interactive viewer page, and a manifest.` Today's words are the advisor's (ADV-2026-12-06-43 item 4), not the human's.
3. **Question C, number form:** I recommend no grouping (`100000`), as the Layers panel, the status line and the Rows after an export write it. The alternative is `100,000`; only the count of hashed bytes is written so.
4. **Question D, after the session has ended** (file changed, or the watch lost coverage): I propose no number. The line then goes without a press and the button moves up by it. The alternative is that it stays, and is then the number of a file that may be gone.
5. **Question E:** may the button point at the line for a screen reader (`aria-describedby`)? What a screen reader then says is not shown.
6. **The second node** stays its own piece. It has another lane, it waits for another piece, and it changes refusal texts. One form for both is not smaller.
7. **Not checked:** whether ED changed `publish.rs`, the kernel or the engine. I cannot compare two trees. The lines of S-11 and of both comments stand at the same places on main.
8. **Not checked:** no record found for who gave the labels "Row scope", "Whole dataset", "Current view", or the whole-file row-scope sentence. None is touched.
9. **Not run:** anything. What only a run can show is named in the form.
10. No place beyond the two checkouts was needed. One search result was too long and the tool saved it under a profile folder; I did not open it and searched more narrowly.

# THE EXPORT PANEL SAYS HOW MANY ROWS WHOLE DATASET EXPORTS, AND ITS SUMMARY NO LONGER SPEAKS OF SELECTED ROWS: FULL PREREGISTRATION

- **Path when filed:** under governance/forms/frontends, name for the custodian to set.
- **Node:** `the-export-panel-does-not-say-the-known-row-count-and-its-summary-speaks-of-selected-rows`. Grade S3, full form, both form gates, both build gates. Built only after the piece on a save over a changed data file (ED) has merged.
- **Drafted by:** the architect. Another architect and a reviewer gate the form and the build.
- **Authority:** ADV-2026-12-31-07 item 3; ADV-2026-12-31-08 item 2; the human's message of 2026-12-17 on the design, item 5.
- **Read at:** code at ED's head 44bd68926 (not on main, so cited by symbol); records at main d6e507857.
- Committed before any code. Changed only by amendments at the end.
- "The panel" is `frontends/shell/src/publish/PublishPanel.tsx`. "The host" is `frontends/shell/src-tauri/src/publish.rs`.

## 0. Disclosure

Nothing was run for this draft. **The facts are read again at the real base before the build.** A fact that has changed is an amendment before code.

ED changed the panel (one optional prop and one line of text), its test and `App.tsx`. Whether ED changed the host, the kernel or the engine was not compared.

Both defects are in the reviewer's reading of 2026-12-30, findings F7 and F8.

## 1. What may and may not be claimed

**May:** with Whole dataset chosen and a summary shown, the panel says above its button how many rows the file held when it was opened. An export of that choice either writes that many rows or writes no folder, with the exceptions of section 2.3.

**May not:**
- a number for Current view;
- that the export will succeed;
- that the file is unchanged on the disk;
- anything about speed, about what a screen reader says, or about macOS or Linux.

## 2. The facts

### 2.1 Where the count comes from

- The engine counts every row once at the open, in the identity check (`admit_identity`, `engine/src/dataset.rs`).
- `describe` carries it as `row_count.value`, a decimal string or null (`RowCount`, `frontends/shell/src/skp/types.ts`).
- The shell holds it as `admitted.describe.row_count.value` in `App.tsx`. The Layers panel shows it (`DescribeSummary.tsx`).
- The export's own ceiling check reads the same engine value, `identity().verified_rows()` (`predicted_features`, `kernel/src/publish/ceilings.rs`).

So the kernel knows the number and the shell already holds its answer for the same open dataset. **No new field, call or permission is needed. If one seems needed, the build stops.**

The value is null for a file opened by row position, and that file's export is refused before any summary. It is also null where the check was skipped, which only the engine's own interface can ask for.

### 2.2 Every case of the panel

"Count" is the count of 2.1. "No folder" means that the export is refused or stops and leaves nothing at the destination.

| Case | Rows that go out | Known before the press? | Is it the folder's number? | N-1 |
|---|---|---|---|---|
| Whole dataset | Every row (`PublishScope::to_query`, no area, no filter, no limit) | Yes, the count | Yes, or no folder | Shown |
| The same, filter on | Every row; the host sends no filter | Yes, the count | Yes, or no folder | Shown; the host's filter sentence says hidden rows go too |
| The same, with a selection | Every row; a selection is never sent (`stageExportScope`) | Yes, the count | Yes, or no folder | Shown |
| The same, selection made under another filter | As above | Yes, the count | Yes, or no folder | Shown |
| The same, features with a missing or broken stored box | Every row; no area is read (limitation 90) | Yes, the count | Yes, or no folder | Shown |
| The same, a row without a geometry, or unreadable | None: the stream stops at it (limitations 31 and 107) | The count is known | No folder | Shown; the press ends in a refusal |
| The same, more rows than the viewer's ceiling | None | The count is known | No folder | None: no summary, button off, refusal shown |
| The same, a kind of file that cannot be exported | None | Perhaps | No folder | None, as above |
| Current view, with or without filter or selection | Rows whose stored box meets the extent | **No** | Nothing to compare | None |
| Current view, features with a missing or broken box | They are left out (limitation 90) | No | Nothing to compare | None |
| File changed on the disk, not noticed yet | None | The count is of the file as opened | No folder (2.3) | Shown until the change is noticed |
| The same, the session has ended | Not offered as known | No longer trusted | No folder after a change | None |
| While an export runs | The running export keeps the rows it was started with | As the chosen scope | As the chosen scope | Follows the radio buttons |
| No dataset open | None | No | Nothing | The panel is not there |

**While an export runs** the radio buttons stay live (`PublishControls`), so a Current view export can run while Whole dataset is chosen. This is why N-1 names the choice and never says "this export".

### 2.3 The opposite error

| How count and folder could differ | What happens |
|---|---|
| Rows without a geometry, or unreadable | The stream fails (`binary_value`, `engine/src/stream.rs`), `run_inner` returns the error, staging is removed. Fewer rows are never written in silence. Read, not run for a missing geometry; test R3 shows it |
| Rows left out by area | Only Current view reads an area. N-1 is not shown there |
| Filter applied, changed or cleared after the count | The count does not depend on it and the filter is never sent |
| A count of an earlier dataset | The panel is keyed by the dataset and takes handle and count from the same `admitted` object |
| File changed since the open | `check_source_unchanged` runs before every stream and a second check after it; a difference refuses. The pin's check runs again at the end (`verify_by_heuristic`). The row count stands in the file's footer, and the footer's hash is compared |
| A change those checks cannot see | Possible only when the footer was not read, being over 8 MiB (`FOOTER_DESCRIPTOR_MAX_BYTES`), and size, time and footer length are equal (limitation 19) |
| A change during the open itself | The count is taken first and the descriptor after it (`Dataset` open). A file replaced between the two gives an old count. This needs timing inside one request |

The last two are named in the comment beside the new line. Neither is claimed away.

### 2.4 Current view

No count is known. The ceiling check predicts nothing for an area (`predicted_features` gives none). The app does hold other numbers: features loaded, features drawn, and the whole file's count. None of them is the number of rows that go out. The panel therefore says no number there, and no new sentence says so: the row-scope line already gives the extent. After the export, Rows gives the real number.

### 2.5 The summary

- **Made** by the host, `compose_summary`. Its outcome sentence is the constant `OUTCOME_SUMMARY` (S-11).
- **When:** each time the section opens or the scope, style or filter flag changes, after a move of the map under Current view, and once more inside the export.
- **Known then:** dataset, scope, style. The host reads no data for it.
- **Who reads S-11:** the panel; one test of the host; `e2e/publish.mjs`, step APPROVED', which looks for four nouns and for no count. One fixture in `PublishPanel.test.ts` copies it. No other use was found in the Rust, script and page files. It is not part of the digest, so the change alters no digest.
- **Untrue today:** "the selected rows", in every case. "One or more" is untrue too for an extent that holds no row, because then no partition is written.

The new S-11 is true in every case of 2.2 that gives a folder, because it points to the row-scope line, which the host writes for each scope.

**The number does not go into S-11.** The reviewer's two comment texts say that this sentence is one fixed text for both scopes and does not state the count. They stay true only so.

### 2.6 Whose words

| String | Whose | Record |
|---|---|---|
| N-1, the new line | The architect's proposal | Needs a ruling |
| S-11, outcome sentence | The advisor's | ADV-2026-12-06-43 item 4; the host's comment. ADR-017's exposure review, condition 1, asks for one human sentence and does not contain "selected rows" |
| Whole-file row-scope sentence | None found; no mark | Not touched |
| Current view row-scope sentence | The advisor's | ADV-2026-12-07-13 items 1 and 5. Not touched |
| Filter sentence, Current view | **The human's** | ADV-2026-12-06-14 item 2. Not touched |
| Filter sentence, Whole dataset | The advisor's | ADV-2026-12-11-10 item 2. Not touched |
| Reason why Current view is off | **The human's** | The sitting's row Y4. Not touched |
| "The selection is not used…" | A placeholder, not the human's | The mark in the code. Not touched; it is true |
| Class words, "Details" | The advisor's | ADV-2026-12-06-43 item 4. Not touched |
| Purpose line | A placeholder | The mark in the code. Not touched |
| ED's line on unanswered colours | Not looked up | Not touched |
| "Row scope", "Whole dataset", "Current view", the button's label | None found for the labels. The human's Y4 sentence uses "Whole dataset" | Not touched |

No string of the human's changes.

### 2.7 Number form

The Layers panel writes `100000` with its basis, the status line writes its feature count without grouping, and the Rows after an export are `100000`. Only `formatBytesHashed` groups. N-1 prints the string as it came, so it can be compared with the Layers panel and with Rows, and nothing is converted. "Rows to export with Whole dataset: 1." needs no singular form.

### 2.8 Screen reader and movement

The summary block has no live region today, so its coming is not announced by markup. N-1 gets none either: it would speak at each change of a choice. The button refers to the line by `aria-describedby` while the line is shown.

N-1 is drawn in the same render as the summary, above the button. The button already moves down when the summary comes and up when it goes. So N-1 adds its own height to a move that exists and makes no move of its own, except once: when the session ends.

### 2.9 The human's three rules

1. **Which records and how many, beside the button:** met for Whole dataset by this piece. For Current view the records are named and the number is not known.
2. **Scrolling changes no control that is not open:** the piece listens to no scroll. A move of the map with the section open under Current view withdraws and renews the summary as today.
3. **Opening a tool never moves the map:** nothing here opens a tool or touches the camera.

## 3. The change

| Id | File and place | What |
|---|---|---|
| D1 | `App.tsx`, the slot `section.export` | One prop more: `wholeRowCount`, which is `admitted.describe.row_count.value`, or null once `sessionEnded` is set |
| D2 | The panel: `PublishPanelProps`, `PublishControlsProps`, `PublishControls` | The prop is passed through. One paragraph, class `publish-known-rows`, directly above the button, only while the scope is Whole dataset, a current summary is shown and the value is not null. The button's `aria-describedby` only while it is there |
| D3 | `styles.css` | The line takes the margin and size of its neighbours |
| D4 | The host, `OUTCOME_SUMMARY` | The new S-11 |
| D5 | The host, two comments | The reviewer's words, copied from section 2 of `state/consults/gates/2026-12-31-a-sentence-on-a-renumbered-file-and-a-comment-on-the-exports-summary-reviewer.md` |
| D6 | The host, two more comments | See section 8 |

The prop is optional, as ED's is. Its one product caller is D1, and A1 proves it.

## 4. Tests

Additions in existing files, and one new kernel test file. Of what exists, only these change: the copy of S-11 in the fixture of `PublishPanel.test.ts`, and the host's outcome test, which gains one assertion and the reviewer's comment. Each red is seen once and recorded beside its test.

| Id | File | Shows | Mutation that turns it red | At the base |
|---|---|---|---|---|
| P1 | `PublishPanel.test.ts` | Whole dataset, summary shown, value "100000": N-1 word for word, directly before the button, which refers to it. Also "0" and "1" | M1: the value is not printed | Red: no line |
| P2 | same | Current view with the same value: no line, no reference | M2: the scope is not asked | Green; a guard |
| P3 | same | No summary, a refused one, an outdated one: no line | M3: the summary is not asked | Green; a guard |
| P4 | same | Value null: no line | M4: null is printed as a word | Green; a guard |
| P5 | same | While an export runs, Whole dataset chosen: the line stays as it was | M5: the line is hidden while busy | Red: no line |
| A1 | `App.selection.test.tsx` | The real App and panel, from the real shape of `describe`: open, Whole dataset, N-1 with 100000; the same after an Apply and after a selection; gone under Current view | M6: App passes null | Red |
| A2 | same | The session ends: the line goes, the summary stays | M7: `sessionEnded` is not read | Red: no line before the end |
| R1 | The host's outcome test | S-11 does not contain "selected"; its present assertions hold | M8: the old text | Red |
| R2 | The host, new test | An export of Whole dataset with the filter flag on gives `rows` equal to `verified_rows()` | M9: `to_query` gives the whole file a limit of 5 | Green; a guard |
| R3 | New file in `kernel/tests` | A file with one row without a geometry opens and is counted; its whole export is an error and no folder exists | M10: in `run_inner` an error of the stream ends the loop like a clean end | Green; a guard |

A1 is the end-to-end test of the seam between App and panel. R2 and R3 are the proof of "that many rows or no folder".

## 5. Predictions, and what would disprove them

- At the base P1, P5, A1, A2 and R1 fail by assertion. The guards pass.
- At the head all pass, and no other present test changes.
- The calls from page to host, and every digest, are the same at base and head.

**Disproved if:** N-1 stands under Current view, without a summary or after the session has ended; an export of Whole dataset writes a folder with another number; R3 finds a folder.

## 6. Evidence in the app's window

One step more, COUNT, at the end of `e2e/publish.mjs`, on its file of 2,000 rows. It chooses Whole dataset and reads N-1. It exports and compares three numbers: N-1, the outcome's rows, and the manifest's rows. It then chooses Current view and finds no line. It asserts N-1 as a whole line. No present step changes.

**Runs, at the head, once each:** `publish.mjs`, and `command-bar.mjs`, which puts the focus on the export button. One picture of the panel with Whole dataset chosen. The base is shown by the unit tests, so no base run is asked. A run without an answer is repeated once.

Other suites that touch the panel or its summary: `selection.mjs`, `export-view.mjs`, `colour.mjs`, `console.mjs`, `jobs.mjs`, `open-over-changes.mjs`. In the places found by search none reads S-11's words. They are not run for this piece. A screen reader is not run.

## 7. Ceiling and stops

**Ceiling:** 10 files and 460 lines, added plus removed; this form and its plan lines are not counted.

The files: `App.tsx`, the panel, `styles.css`, the host, `PublishPanel.test.ts`, `App.selection.test.tsx`, the new kernel test, `e2e/publish.mjs`, `e2e/README.md`, `MANUAL-WALKTHROUGH.md`.

Of these at most 45 lines of product code and 25 of comments.

The build stops and comes back when:
- a new wire field, call or permission seems needed;
- the count would have to be worked out in the page;
- a string of the human's would change;
- a present assertion would have to change;
- R2 or R3 is red at the base;
- a result differs from section 4;
- a fact of section 2 no longer holds at the real base;
- a ceiling is passed.

## 8. Words that become untrue

| Place | What is untrue then | Whose words |
|---|---|---|
| Host, comment of `OUTCOME_SUMMARY`, the sentence on counts | Already untrue for a whole file | The reviewer's, as D5 |
| Host, the same comment, its first clause and its last | That it is the earlier sentence, and that all after the mark is unchanged | The worker's; it names the new ruling and says the words are not the human's |
| Host, inner comment of the outcome test | Already untrue for a whole file | The reviewer's, as D5 |
| Host, comment of `has_counted_word` | It gives "the selected rows" as its example | The worker's; "the rows" in its place |
| MANUAL-WALKTHROUGH, row G2 | It quotes S-11 and the order of lines | The worker's, with the ruled strings; one sentence on N-1 and Whole dataset |
| MANUAL-WALKTHROUGH, row G16 | Its list of marked strings lacks N-1 | The worker's |
| `e2e/README.md`, the line on `publish.mjs` | It lacks the step COUNT | The worker's |

Row M8 quotes the sentence of v0.1.0 as history and stays. Limitations 5, 6, 8, 19, 31, 90 and 107 stay true as read. None says that the count is missing, so none is removed and none is added. No ADR changes. The G3 form holds the old S-11 as history and is not edited.

## 9. For the human's sight

- N-1: its words, its place above the button, and the number without grouping.
- The new S-11.
- That Current view shows no number.
- That the number goes when the session ends.

Both strings keep the mark until then.

## 10. Posture

The security posture of docs/09 does not change: nothing new is read, stored, logged or sent. The data plane admits consumers as before (ADR-019, ADR-020): no new consumer, ticket or stream. What the page may call does not change: no command and no permission is added.

Constitution: docs/01 principle 8 asks that nothing is a black box; the panel now says what the app knows before an act. ADR-006: an export stays an external side effect, approved by the Save picker (ADR-024's note); this piece adds display state only. ADR-017's exposure review, condition 1, still holds: one sentence names folder, partitions, viewer page and manifest.

## 11. Gates

Both form gates, then the advisor's ruling on N-1, S-11 and questions C to E, entered here before the form is committed. Then both build gates.

Block on sight:
- a number under Current view, without a summary, or after the session has ended;
- a number in S-11;
- a number taken from features loaded, drawn or selected;
- a string that was not ruled, or one of the human's changed;
- the reviewer's two texts in other words;
- a claim about speed or about what a screen reader says;
- a red of section 4 that was not seen.

## 12. Amendments

(None. Appended below this line only.)

Refusals: none by a hook or a check. I used Read, Grep and Glob only, and wrote no file.

---

*Filed by the custodian as the architect gave it, unchanged.*
