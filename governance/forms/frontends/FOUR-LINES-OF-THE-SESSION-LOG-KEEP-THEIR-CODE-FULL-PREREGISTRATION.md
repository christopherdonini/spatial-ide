# Four lines of the session log keep their code and lose their free text: full preregistration

**Authority.** PLAN node `four-lines-of-the-session-log-keep-their-code-and-lose-their-free-text` (S3); ADV-2026-12-31-58 item 5; ADV-2026-12-31-60 items 2 and 3; ADV-2026-12-31-71.
**Drafted by** the architect on the custodian's brief, from the code at main 4e7c3a5a306d6f63b54af3e034fb39d4d05382d1, the reviewer's reading of the session log, and the DuckDB run of the same day.
**Committed before any code. Append-only once committed.** An amendment made after an outcome was seen says so in its first line.
**Class: full, both form gates and both build gates** (`governance/AUTONOMY.md` section 40 (ii): redaction).

## 0. Disclosure

- Every fact about the code is a read at the commit above. Nothing was run for this form. The worker finds each site again by its symbol.
- The kernel builds a refusal's message and its fields from one error (`error_of` and `filter_error_of` in `kernel/src/skp.rs`). A field can hold what the message holds.
- Prior art, the lookup's output as it came:

```
No prior art recorded for "session log redaction". Research it before planning an implementation.
No prior art recorded for "log a refusal without user text". Research it before planning an implementation.
No prior art recorded for "bug report log scrub". Research it before planning an implementation.
```

  No web tool was at hand, so no other program's behaviour is named.
- Prior art in the tree: `endRefusedLook` in `candidateArmSession.ts` and its test `a_refused_look_leaves_one_line_with_its_code_and_no_filter_text`.
- No measurement, so no fixture drive is a confound.

## 1. What this form may and may not claim

- It claims this only: after the piece, these four lines hold the app's own words, codes, numbers and tile keys, and of a refusal only its code and the fields of section 2.1.
- It does **not** claim that the log is free of typed text, file values or paths. Other lines still write them (section 5).
- No performance claim, no wire change, no host change, no kernel or engine change, no new dependency, no string on the screen.
- ADRs cited: ADR-010 rule 7. None is amended.

## 2. The change

### 2.1 One helper

New file `frontends/shell/src/diagnostics/refusalForLog.ts`, one exported function:

`refusalForLog(err: unknown): string` gives `<code> <json>`.

- `err` is an `SkpCallError`: its code, then a JSON object that holds only the fields below.
- Anything else: `unknown {}`.

The list is one table in that file, a `Map` from code to field to a check. The function walks **the list**, never the refusal's fields. So a field that a later protocol adds is not written until someone adds it to the list. A value that fails its check is left out, field name and all.

| Code | Field | What is written | Why it can hold only ours |
|---|---|---|---|
| `engine.connections_exhausted` | `class` | one of `stream`, `maintenance`, `admission`, `physical` | `LeaseClass::as_str` and the literal `"physical"`, both in `engine/src/pool.rs`; the type is `&'static str` |
| `engine.connections_exhausted` | `capacity` | digits only | `class.capacity()` or `MAX_PHYSICAL_CONNECTIONS`, a `usize` (`engine/src/pool.rs`) |
| `engine.source_changed` | `detail` | a constant from 2.2 | the check compares with our own list |

Every other code is written with `{}`. The number fields `limit` and `saw` are safe too, but no suite reads them and their code already names the ceiling. They stay out.

The code itself is a word of ours: `error_of` puts `engine.` before a literal name, and `SkpError::protocol` is called with literal names.

One helper and not four changes at the calls: a later line then needs one call, and the list is judged once.

### 2.2 What `engine.source_changed` writes

| The detail that came | Written | S5d reads it as |
|---|---|---|
| `{` + one or more of `size`, `mtime`, `footer-length`, `footer-hash`, joined by `, `, + `}` | the same words | `sibling-precheck`, as today |
| `{this dataset's session ended while this query was being prepared}` | that constant | `already-ended`, as today |
| `{this dataset's session ended when its source was observed to have changed}` | that constant | `already-ended`, as today |
| begins with `{the source could not be re-read: ` | the constant `{the source could not be re-read: cause withheld}` | `R`, as today |
| anything else | no `detail`: `{}` | `other`, a FAIL of class C3; today `sibling-precheck`, INCONCLUSIVE of class C2 |

- The words come from `differing_components` and `refuse_if_changed_or_unreadable` (`engine/src/descriptor.rs`), and from `viewport_query_attribute` and `require_live` (`kernel/src/skp.rs`).
- The fourth row is the one that carries a full path today.
- The kernel has one further detail, for a notification that arrived before admission (`engine_error_of_pre_admission_signal` in `kernel/src/skp.rs`). Only an open gives it, so it reaches none of the four lines; the helper would write `{}`.
- **A detail on no list must not be replaced by a word such as `other`.** S5d would read that as a sibling's pre-check and say INCONCLUSIVE. With `{}` it fails by name.
- No suite changes. Every detail the kernel sends today keeps its verdict. A detail on no list, which S5d reads as INCONCLUSIVE today, becomes a FAIL of class C3. What a suite can no longer tell: the operating system's cause inside case `R`, which was printed and never judged.

### 2.3 The four lines

| Line | Ways in | Today | After | No longer seen in a pasted log |
|---|---|---|---|---|
| `tile-stream-mint-refused` (`logMintRefused`) | the catch of `viewportQuery` and the catch of `dataPlaneAttach`, both in `mintAndStart` | `<tile>: <code> <all fields>` | `<tile>: ` + helper | which column, function or construct was refused; the engine's parse or bind text; why a file could not be re-read |
| `candidate-unplaced-rows-refused` (`issueUnplacedRows`) | a refused or failed `viewportQuery`, or a failed `dataPlaneAttach`; not when stopped or replaced | `<code>: <message>`, or `String(err)` | helper | the same; also an unexpected error's text |
| `filter-recovery-failed` (`applyFilter`) | the request for the last filter fails after a refused Apply, on either arm | a fixed sentence + the error's message | the same sentence + helper | the same; also an unexpected error's text |
| `step-record-not-confirmed` (step queue `report` in `App.tsx`) | `recordStep` is refused or fails | the notice on the screen, with the message | `<action>: ` + helper | the message, such as the cause of a failed write |
| `step-record-not-sent` (same) | 64 steps wait | the notice on the screen | `<action>: waiting=<n>` | nothing |

- **Codes that keep a field:** `engine.connections_exhausted` on the first three lines (which pool, how large); `engine.source_changed` on the first three lines (which case). The same two codes keep them on `step-record-not-confirmed`: `record_step` takes the live check and the filter check that `viewport_query` takes. No other code of a step keeps a field.
- **The step line keeps a typed code**, not only its name. `skp.session_history_stopped`, `_full` and `_unwritable` are three different faults. Today the code is lost in `failureMessage`. `StepRecordReport`'s `not-confirmed` gains `error: unknown`, set in `drain`'s catch and read by `App.tsx` for the log alone. `message`, `noticeText` and the condition stay as they are.
- `<action>` is `filter.apply` or `style.set`, from `StepIntent`.
- `issueUnplacedRows` keeps its call `manager.notifySessionEnded(refusalDetailOf(...))`. The import stays.
- `endRefusedLook` is not moved to the helper. Nothing else of the log changes.

### 2.4 Errors that are not a typed refusal

`call` in `skp/client.ts` rethrows what `invoke` rejected with. `dataPlaneAttach` does the same. The page does not bound that text. It can be a string from the app framework about the arguments of a call, and one of those arguments is the filter. Whether the framework quotes the value was **not settled**: its source is not in the checkout. The run that would settle it sends one malformed `viewport_query` argument with a marked word and prints the rejection.

The address of the data plane holds no token, since the token travels as a subprotocol. The host takes the exact token out of every page line (`SessionLog::append_redacted`). So the token is not the worry; a typed value is.

So all four write `unknown {}`. The cost is real for `filter-recovery-failed` and the unplaced rows. Where `viewport_query` itself failed, the Console's row still holds the text while it is among the newest 128 of its kind and the window is open. Where `dataPlaneAttach` failed, the Console keeps no text by design, and this line was the only record. The Console's fixed sentence for such a row points to the session log. For a refused tile the log already lacks that text today; after this piece it lacks it for these two lines too. That sentence is a string of the screen and is not changed here.

## 3. Fixtures and predicted outcomes

| Input | Predicted |
|---|---|
| `protocol/skp/tests/data/v0-error-source_changed.json`, thrown at a tile mint | the line ends `engine.source_changed {"detail":"{size, mtime, footer-length, footer-hash}"}`, as today |
| `source-changed.mjs`, default route | PASS; S4 finds its line |
| `source-changed.mjs`, `reopen` route | PASS; R4 finds `{"detail":"{mtime}"}` |
| `source-changed.mjs`, `post` route | PASS, or INCONCLUSIVE of class C2 as the suite allows; never C3 |
| `regression.mjs` | as on main; it reads only the tile key |

## 4. Tests, each with one mutation

M is a marked word that is in no list. "Marked refusal" is an `SkpCallError` with M in its message and in every field.

- **T1** `no_part_of_a_refusal_reaches_the_log_text` (new `refusalForLog.test.ts`). For `skp.filter_unknown_column`, `skp.filter_too_long` with a field that no protocol has, `engine.connections_exhausted` with M in `class` and `capacity`, once also with digits before M in `capacity`, `engine.source_changed` with M alone, with `{mtime, M}` and with the re-read prefix before a path that holds M; and for an `Error` and a string that hold M. The exact text of each, and M in none.
  Mutation: the helper writes the refusal's own `fields`. Red: M is found.
- **T2** `the_kept_words_are_the_ones_the_kernel_and_the_engine_write` (same file). It reads `engine/src/descriptor.rs`, `engine/src/pool.rs` and `kernel/src/skp.rs` as text, with Rust line continuations joined. It takes every name pushed in `differing_components` (that function alone), every literal `detail` of an `EngineError::SourceChanged` built in `kernel/src/skp.rs`, the re-read prefix and the pool words, and asserts the counts first: four distinct names, three literal details, one prefix, three class words and one literal class. The helper keeps each as 2.1 and 2.2 have it, and writes `{}` for the one literal that only an open gives. A further name, sentence or pool word at these places so turns this test red until someone decides on it. A further detail made at another place is not seen by this test; the helper then writes `{}`.
  Mutation: `footer-hash` is taken off the list. Red: the detail with that name is missing.
- **T3** `a_refused_tile_line_holds_its_code_and_no_text` (`tileViewportStreamManager.test.ts`). A marked refusal, then the fixture of section 3, each through a real plan. The exact lines. **Control:** the `warn` line `tile-session-ended-source-changed: ...` still holds code and message.
  Mutation: `logMintRefused` writes `JSON.stringify(err.skpError.fields)`. Red: M is in the line.
- **T4** `a_refused_ask_for_the_unplaced_rows_leaves_its_code_and_no_text` (`candidateArmSession.unplacedRows.test.tsx`, through `refuseAsks`, whose type widens to `unknown[]`). A marked refusal gives its code and `{}`; then an `Error` that holds M gives `unknown {}`. The exact lines.
  Mutation: the old argument is put back at the log call, `refusalDetailOf(err)` for a typed refusal and `String(err)` for any other. Red: M is in the line.
- **T5** `a_failed_recovery_leaves_its_code_and_no_text` (`App.reopenNotApplied.test.tsx`, the real `App`, both arms). A marked refusal, then an `Error` that holds M.
  Mutation: `recoveryError.message` is put back. Red: M is in the line.
- **T6** `a_step_that_was_not_recorded_leaves_its_action_and_code_and_the_screen_keeps_the_text` (same file; its `recordStep` stand-in can refuse). The line is `filter.apply: skp.session_history_unwritable {}`. The `.record-notice` still holds M. Then `recordStep` fails with an `Error` that holds M: the line is `filter.apply: unknown {}`, and the notice holds M.
  Mutation: the log call takes `text` again. Red: M is in the line.

T3 to T6 use the same marked refusal, one at each line's real call. One test over all four would need stand-ins for the very calls it is to prove.

**Unchanged and green, as further controls:** `a_refused_look_leaves_one_line_with_its_code_and_no_filter_text`, the entry-87 tests of the tile manager, C-A7 of `App.conditions.test.tsx`, R1 and R2 of `stepRecorder.test.ts`, and `npm run test:s5d-verdict`.

## 5. Declared unchanged, invalidators, falsification

**Not done here; these lines wait for the human's word:** `admission-refused`, `reopen-refused`, `recover-refused`, `recover-describe-refused`, `recover-list-refused`, `discard-refused`, the eight stream lines, `error`, `unhandledrejection`, `candidate-grid-frame-established`, `candidate-first-look-view-planned`. Also untouched: `tile-session-ended-source-changed` and, straight after it on the tiled map, `candidate-session-ended-source-changed` (`endCandidateSession` in `candidateArmSession.ts`). Both take the refusal's code and message, so both can still hold a full path.

**The human's three rules of 2026-12-17:**
- "An operation says which records it will use, and how many when that is known, beside its button." Not touched: no operation and no button changes.
- "Scrolling never changes a control that is not open." Not touched: no control changes.
- "Opening a tool never moves the map." Not touched: no tool and no camera code changes.

**Posture:**
- (a) `docs/09`: changes nothing. Its text and its line on credentials stay; four lines write less.
- (b) How the data plane admits a consumer, ADR-019 and ADR-020: changes nothing. No origin, token or upgrade code is touched.
- (c) What the page may call: changes nothing. The same command with the same two texts.

**ADRs that speak of the log; none changes:** ADR-010 rule 7 (what the global handlers write is persisted; they are untouched, and a failure is still named). ADR-020 (the host's origin lines). ADR-028 (the log as evidence of its trials; its notes of 2026-12-25 and 2026-12-28 say that the cause of a tile refused before its stream starts, and of a failed request for the unplaced rows, is told in the log alone: the code still tells it, the message no longer does). ADR-037 section 3 (iv) (no handle, path or project identity, for its own line). `docs/01` principle 8 holds: each refusal is still logged, with its code.

**Text that becomes untrue, by a search in the checkout for the four names, `logMintRefused` and "session log":**
- `KNOWN-LIMITATIONS.md` item 133 and its comment. Words below.
- The comment on `logMintRefused`. After its sentence on `code` and `fields` it gains: "The line takes the code, and only the fields that `refusalForLog` lists: a field can hold what the user typed."
- The comment in `applyFilter`'s catch cites ADR-010 rule 8. That ADR has seven rules, and rule 7 is meant. The number is corrected there, and in the comment of onFailureTerminal in the same file, which has the same wrong number.
- `KNOWN-LIMITATIONS.md` item 127, and one note of ADR-028. Words below.
- **Still true, not edited:** `KNOWN-LIMITATIONS.md` items 74 (a refused open) and 111 (columns of times; it does not speak of the log), and every item that says a refused tile's code is written to the log; item 126's comment; rows M16 and N6 of `MANUAL-WALKTHROUGH.md`; `e2e/README.md` on the three routes; the header of `source-changed.mjs`; the shape comment in `s5dVerdict.mjs`; the doc comment on `applyFilter`; the comment in `kernel/tests/no_generation_in_persisted_artifacts.rs`, which names the code alone.
- `governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md` section 2.3 (i) gives the line as code and fields. It is a record and is not edited. This form narrows what `<fields>` holds.
- The warning in the bug-report form (`.github/ISSUE_TEMPLATE/bug-report.yml`, pull request 539) names text typed into a filter. After this piece no route from a refused filter is known; the lines of a load that failed and of an unexpected error are not shown to be free of it. The warning stays, not edited.
- No sentence of the human's is changed.

**Item 133, OLD:**
> When an open, a reopen or a recover is refused, the log gets the refusal's message. When a filter is refused, it can get the refusal's code alone, or the refusal's message or details too. A message or details can hold the name of a column, a value from the file, or text that the user typed.

**NEW:**
> When an open, a reopen or a recover is refused, the log gets the refusal's message, which can hold the name of a column, a value from the file, or text that the user typed. When a filter is refused, the log gets the refusal's code and not its message.

**Its comment, OLD:** `A refused filter: the code alone in endRefusedLook; the message in applyFilter's recovery (frontends/shell/src/App.tsx) and in issueUnplacedRows; the fields in logMintRefused (frontends/shell/src/streaming/tileViewportStreamManager.ts).`
**NEW:** `A refused filter: the code in endRefusedLook, and through refusalForLog (frontends/shell/src/diagnostics/refusalForLog.ts) in applyFilter's recovery (frontends/shell/src/App.tsx), issueUnplacedRows and logMintRefused (frontends/shell/src/streaming/tileViewportStreamManager.ts); no skp.filter_ code has a field on that file's list, and a filter refused for want of a free connection (engine.connections_exhausted) keeps class and capacity.`

Clause check:
- Message of an open, reopen, recover: `admitDataset`, `admitProject`, `admitRecovered`, unchanged.
- What it can hold: the reviewer's table of those three lines.
- Code and not message for a filter: `endRefusedLook` today, and the three calls after this piece.
- The fields for a filter: no `skp.filter_*` code is on the list in 2.1; `engine.connections_exhausted` keeps `class` and `capacity`, which hold no text of the user's.
- The step lines are not a refused filter. They are written after a filter was applied.

**Item 127, OLD,** once in the list:
> which is written to the session log alone

**NEW:**
> for which the session log has a message, a code with no message, or only the word `unknown`

**ADR-028,** one note appended at the end of the file, word for word, one paragraph after one empty line; nothing else of the ADR changes:

```
**Added on 2026-12-31** (the advisor's ruling ADV-2026-12-31-73 under the human's delegation of 2026-11-13). Under "What it narrows" the note added on 2026-12-28 says of this statement: "its cause is written to the session log alone." With the piece "four lines of the session log keep their code and lose their free text" that no longer holds as written: where this statement fails, the session log has a message, a code with no message, or only the word `unknown`.
```

**Invalidators.** I1: a kept field is found to be filled from the user's text or the file. I2: a suite reads a field that the list drops. I3: item 133 is not on main when the build starts.

**Falsification.** One route by which M reaches one of the four lines.

## 6. Instruments

All assertions; no measurement. The unit tests read the logged call. The suites read the log of their own launch and no other. Nobody opens a user's log.

## 7. Declared values and ceilings

| File (under `frontends/shell/src/` but the last) | Added + removed |
|---|---|
| `diagnostics/refusalForLog.ts` (new) | 60 |
| `diagnostics/refusalForLog.test.ts` (new) | 75 |
| `streaming/tileViewportStreamManager.ts` | 14 |
| `streaming/tileViewportStreamManager.test.ts` | 28 |
| `residency/candidateArmSession.ts` | 3 |
| `residency/candidateArmSession.unplacedRows.test.tsx` | 22 |
| `App.tsx` | 16 |
| `App.reopenNotApplied.test.tsx` | 47 |
| `workspace/stepRecorder.ts` | 6 |
| `KNOWN-LIMITATIONS.md` | 4 |
| **Sum: 10 files** | **275** |

Ceilings: 10 files, 340 lines, counted as added plus removed. The kept list: 2 codes, 3 fields, 4 pool words, 4 component names, 3 constants. `capacity`: 1 to 20 digits.

**Given up:** the refused name, the engine's sentence and an unexpected error's text in these lines. A maintainer asks the reporter for them, or for the Console's row: it keeps the refusal or the error's text of `viewport_query` and `record_step` while it is among the newest 128 of its kind and the window is open, and no text of a failed `dataPlaneAttach`.

**Order with open work.** Pull request 539 merges first, since item 133 is its text. Pull requests 469 and 477 and both turns of the question at an open also change `App.tsx`. None of the open ones changes `candidateArmSession.ts`. This piece touches three spots of `App.tsx`: one import, the inner catch of `applyFilter`, and the `report` of `createStepQueue`. Whether those branches touch the same lines was not settled; a diff of each branch, searched for `filter-recovery-failed` and `createStepQueue`, settles it. Cheapest: build after whichever of them is already in its last gate, and before the rest. Each later one then takes main in. In either order the change is the same three spots, found by symbol, with a narrow read after the main-in.

## 8. Block on sight

1. One of the four lines holds any part of a message, a field value that failed its check, or `String(err)`.
2. The helper walks the refusal's fields instead of the list.
3. An unknown `source_changed` detail is written, or is replaced by a word.
4. A suite, `s5dVerdict.mjs` or an existing assertion is changed to get green.
5. A string on the screen, the host, the kernel, the engine, the wire or a dependency changes.
6. A log line outside the four changes.
7. A second list of kept fields appears elsewhere.

**Stops.** A suite needs a change; a fourth field is wanted; a ceiling is passed; T5 or T6 cannot be driven through the real `App`. The worker stops and reports.

## 9. Gates

- **Architect:** ADR-010 rule 7, `docs/01` principle 8, `docs/09`; section 8 one by one; the seam. The page's list is checked against the real Rust sources by T2, and the real kernel's lines are read by `source-changed.mjs`.
- **Reviewer:** the full diff; each of the six mutations applied, seen red by name, and reverted; item 133 clause by clause.
- **Suites:** `npm run verify` in `frontends/shell`. Then, once each on the final candidate: `source-changed.mjs` on its default, `post` and `reopen` routes, and `regression.mjs`. `failed-connection.mjs` prints `filter-recovery-failed` by name and does not judge it: no run owed.
- **Not shown by any suite run:** the re-read case, the two ended sentences, and a refused filter on the four lines. They rest on T1 to T6. The new text of `step-record-not-sent` is shown by no test: it holds the action and a count, and the build gates read it.
- **Operator:** none. Nothing on the screen changes.
- **Words:** item 133's, by the advisor.

## 10. Amendments

None. Append only.

## 11. The two form gates and their closing

Both gates read the draft once. The reviewer: FAIL, with two blocking findings, both of them wording (`state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-form-gate-reviewer.md`). The architect: PASS WITH NOTES (`state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-form-gate-architect.md`). FAIL in all: one. ADV-2026-12-31-72 closes the form under section 31 of `governance/AUTONOMY.md`, and it goes to no second form gate. Entered as ruled: the twenty places J1 to J20 of the joined words (`state/consults/2026-12-31-four-lines-of-the-session-log-keep-their-code-the-words-of-both-form-gates-joined-custodian.md`), J17 without what it said of item 127; the wrong rule number in two comments of `App.tsx`; and, by ADV-2026-12-31-73, the new words of item 127 (`state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-the-words-of-item-127-reviewer.md`), the line on a filter's fields in the clause check, and one appended note in ADR-028, tried by the reviewer (`state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-the-note-for-adr-028-reviewer.md`). So one ADR gains a note, where section 1 says that none is amended and section 5 that none changes. The piece touches four places of `App.tsx`, not three: the comment of onFailureTerminal is the fourth. The ceiling of files is 11, for the ADR alone; the ceiling of 340 lines stays. The sum by file in section 7 is the draft's estimate; the gates expect it to rise by about twenty lines.

### Amendment 1, 2027-01-01 (class 9): three test cases after both build gates

scope addition, on ADV-2027-01-01-08 item 2 (`state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-08-four-lines-of-the-session-log-after-both-build-gates-and-one-protocol-sentence.md`). Written before any code of the addition. The findings are the architect's F1 (`state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-build-gate-architect.md`) and the reviewer's F2 and F3 (`state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-build-gate-reviewer.md`). Each of the three names a change after which the tests stayed green.

**Shape (section 2).** No line of the product changes. Two test files of this form gain one case each in T1, T2 and T3; no test is added and none gets another name.

**Tests, each with one mutation more (section 4).**
- **T2, M7:** it also asserts that the body of `refuse_if_changed` in `engine/src/descriptor.rs`, and not that of `refuse_if_changed_or_unreadable`, holds `format!("{{{}}}", differing.join(", "))`. Mutation: the separator in that line becomes a semicolon and a space. Red: the assertion on that body. The change to the engine's source is read as text and is not built.
- **T3, M8:** `refusedMint` takes `unknown`, and one more call gives it an `Error` that holds M. The line is the tile's key, a colon, a space and `unknown {}`. Mutation: `logMintRefused` writes `String(err)` after the key for an error that is no typed refusal. Red: M is in the line.
- **T1, M9:** the detail `{mtime}` followed by a space and M gives `engine.source_changed {}`. Mutation: the end anchor of `DIFFERING` is taken away. Red: the detail with M is written.

**Unchanged (section 5).** The helper, its list, the four lines, every other assertion of T1 to T6 and their six mutations. No word of the limitations, of an ADR or of the screen. Posture: the three sentences of section 5 stand.

**What would invalidate it.** One of the three cases is red on the code as built: that is a fault found in the product, and it goes to the advisor before anything is changed for it. Or a case needs a line of the product.

**Sizes (section 7).** About 10 lines more, of an estimate that rises from 275 to 285; 252 of 340 lines stand before it. The eleven files and the 340 lines stand.

**Sights and stops (section 8).** As they are; the stop on a passed ceiling holds for this addition too.

**Gate.** The commit stands before main is taken in. The reviewer reads the head that holds both, makes M7, M8 and M9 and sees each test red.

### Amendment 2, 2027-01-01 (post-result, closing): pull request 547 at 0358a8a618f4c90d9848988fc4887ebe91db06a4

- **Size:** 258 lines added plus removed in eleven files, of 340 and eleven. 252 of them are the build that both gates read; the other six are the net of amendment 1. Two rows of section 7 stand above their estimates: `KNOWN-LIMITATIONS.md` 6 of 4 and `App.reopenNotApplied.test.tsx` 50 of 47.
- **FAIL in all: one,** the reviewer's form gate, on wording. Both build gates read e41eb8011 and end PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-build-gate-reviewer.md`, `state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-build-gate-architect.md`).
- **Amendment 1's three cases** stand in e6250e51d, green on the code as it stands. The worker saw M7, M8 and M9 each turn its own test red, and M8 three older tests with it (`state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-three-more-test-cases-worker-report.md`). M7, M8 and M9 were each made again by the reviewer at 0358a8a61, and each test was red by name; the three older tests ask only that the line contain `unknown`. With the text appended after `unknown {}` only the new case is red. That narrow read ends PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-three-more-cases-and-main-taken-in-narrow-read-reviewer.md`).
- **Main** is taken in twice, at 894f8a6e2 and at 6f69b18e6, each time with no conflict and no hand in the merge; the reviewer finds nothing in what main brought that makes a sentence or a test of this piece untrue.
- **T2 reads the sources without the lines that begin with two slashes,** and it finds the end of `refuse_if_changed` by its closing brace at four spaces, so it rests on rustfmt's indentation. Section 4 says neither. Both gates call the first right.
- **The suites** ran at e41eb8011: `source-changed` on its three routes and `regression`, all passed (`state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-suites-tester-report.md`). No product line has changed since by this piece; main's own changes came in later.
- **No run has shown,** besides the four points of section 9: `engine.connections_exhausted` with its two fields on any of the four lines; `unknown {}`; and three of the four lines at all. The suites assert `tile-stream-mint-refused` with `engine.source_changed` only.
- **Section 5's list of lines that wait is not whole.** `table-failed`, in `table/tableSource.ts`, writes the text of an error that is no typed refusal, after a request that carries the filter. It and the other lines of the architect's sixth check wait for the human's word on the session log (ADV-2027-01-01-08 item 1, `state/directives/2027-01-01-advisor-ruling-adv-2027-01-01-08-four-lines-of-the-session-log-after-both-build-gates-and-one-protocol-sentence.md`); the node `the-session-log-may-hold-text-that-a-user-typed` names them.
- **Carried on by the same ruling:** two source comments and one stale line range, to the next light batch; a string entry for the helper, the closed sentences of `source_coverage_lost` and a word in the suite's message, to the log's node; the Console's sentence that sends the reader to the session log, to the list for the human's sitting.
- **Holds of the build and the suites** ended within their declared times; the reports name them.
- **Checks at 0358a8a61:** all 16 rows completed with success, the shell's whole test run and the workspace on three systems among them.
