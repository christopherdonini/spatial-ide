VERDICT: PASS WITH NOTES — four log lines at e41eb8011, reviewer: lines 252 of 340, files 11 of 11; a route by which typed text or a path reaches one of the four none; a fifth place for a typed refusal no, for the text of an untyped error `table-failed`, which section 5 does not list; tests hold their claims 6 of 6; mutations red as named 6 of 6; the dropped comment lines safe; item 133 true yes, item 127 yes; suites shown 4 of 4; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: the branch of pull request 547 @ e41eb8011e3a0095bf64b422b0be0ff105fd0aa3. BASE is 894f8a6e2. Every "red" or "green" below is my own run at HEAD unless I name a lead.

**1. Bounds (own script).**
- 11 files, 233 added and 19 removed: 252.
- No path under the engine, kernel, protocol, src-tauri or e2e. No suite and no `s5dVerdict.mjs`.
- Two files pass their own row of section 7: `KNOWN-LIMITATIONS.md` 6 of 4, `App.reopenNotApplied.test.tsx` 50 of 47. Section 11 calls those rows estimates, and the ceiling holds.
- In old test code only what the worker named changed: the `recordStep` stand-in, the mocks' reset and the type of `refuseAsks`. No old assertion changed.

**2. The helper.** It matches 2.1 and 2.2 line by line. It walks the list, never the refusal's fields.
- I bundled the real file and tried 38 inputs the tests mostly lack. None brought the marked word out.

| Input | Written |
|---|---|
| number, object, array, `String` object, empty string | field left out |
| `constructor` or `__proto__` as a field or as a code | nothing beyond the code |
| `fields` null, absent or a string | `{}`, no throw |
| line break or text before, after or inside a detail | field left out |
| a component named twice | written; only our words |
| the re-read prefix alone, or before a path | the constant |
| Arabic-Indic or full-width digits, 21 digits, `4` and a break | left out (20 digits kept) |
| look-alike object, look-alike `Error`, bare wire refusal, null | `unknown {}` |

- The code is written unchecked. By script over the kernel, host and protocol sources, every code comes from a literal name, so it is ours.

**3. The four calls.**

| Line | Ways in | BASE | HEAD |
|---|---|---|---|
| `tile-stream-mint-refused` | `viewportQuery` catch, `dataPlaneAttach` catch | code and all fields; `unknown {}` if untyped | tile and helper |
| `candidate-unplaced-rows-refused` | the one catch in `issueUnplacedRows` | code and message, or `String(err)` | helper |
| `filter-recovery-failed` | inner catch of `applyFilter`, both arms | sentence and message | same sentence and helper |
| `step-record-not-confirmed` / `-not-sent` | `drain`'s catch / a full queue | the screen's notice | action and helper / action and count |

*A fifth place.* I read every `logSessionEvent` call in the page.
- **For a typed refusal of a filter: none.** `reportViewportOutcome`, `applyFilter` and `TableSource.refuse` each catch it, and `endRefusedLook` writes the code.
- **For an untyped error: one that section 5 does not name.** `refuse` in `table/tableSource.ts` writes `table-failed:` and the error's own text, and that `viewport_query` carries the filter as an argument. Section 2.4 leaves open whether the framework quotes an argument. See F1.

**4. Nothing else changed.**
- `text` still goes to the notice. `notifySessionEnded` keeps its call and argument. No Console file and no screen string is in the diff.
- `StepRecordReport.error` has one reader, the `report` closure in `App.tsx`. `noticeText` does not read it.

**5. Tests and mutations.** Unmutated: 6 files, 118 tests, all pass.

| | Changed line | Red test, place | Received |
|---|---|---|---|
| T1 | `JSON.stringify(kept)` to `(fields)` | `no_part_of_a_refusal_reaches_the_log_text`, line 40 (T2 also red) | `skp.filter_unknown_column` with the mark in `column` and `detail` |
| T2 | `footer-hash` off `COMPONENT` | `the_kept_words_are_the_ones_the_kernel_and_the_engine_write`, line 60 | `engine.source_changed {}` |
| T3 | tile line writes the refusal's fields | `a_refused_tile_line_holds_its_code_and_no_text`, line 1971 | `0:0:`, the code, the mark in both fields |
| T4 | old argument put back | `a_refused_ask_for_the_unplaced_rows_leaves_its_code_and_no_text`, line 1015 | `skp.filter_unknown_column: qzMARKqz message` |
| T5 | `recoveryError.message` put back | `a_failed_recovery_leaves_its_code_and_no_text`, line 430 | the sentence, then `qzMARKqz message` and the code |
| T6 | log call takes `text` | `a_step_that_was_not_recorded_leaves_its_action_and_code_and_the_screen_keeps_the_text`, line 447 | the notice, ending `qzMARKqz message` |

- My first T3 variant threw for an untyped error and turned 7 tests red. A variant safe for that turned only T3 red.
- T3 to T6 go through the product's own call: a real plan, a real session, the real `App`. T5 runs both arms.

*My own choices. All three stayed green:*
- **O3:** the tile line also appends `String(err)` for an untyped error: 70 of 70 pass. See F2.
- **O1:** the end anchor of `DIFFERING` removed: 2 of 2 pass. See F3.
- **O2:** the not-sent line takes `text`: 24 of 24 pass. See check 7.

**6. T2 and the dropped comment lines: safe.**
- *What the dropping removes today:* one line that T2 would count, the module comment in `engine/src/pool.rs`. No line starting with `//` stands inside a continued string in the three files.
- *Real edits, each alone:* a fifth component gives the counts 5,3,1,1,3,1. A fourth literal detail gives 4,4,1,1,3,1. A new pool word gives 4,3,1,1,4,1. T2 is red at line 57 each time.
- *Edits in memory:* a new name after a comment line, or with a trailing comment, is still counted. So is a detail with a comment inside its braces. CRLF changes nothing.
- *What is not seen:* a name pushed by a constant and a detail built by `format!`, both missed without the dropping too. Only the dropping hides a detail whose continued line starts with `//`, which is no ordinary edit.
- In every unseen case the log fails closed: `{}`.

**7. `step-record-not-sent`.** It holds one of two fixed action words and `waiting.length`, a number, in practice 64. It cannot hold user text. No test is owed: section 9 declares the gap, and even the old notice text there is the app's own words.

**8. The suites.**
- **S4 and R4:** both patterns match the new line; the real runs show it.
- **S5d:** `REFUSED` in `s5dVerdict.mjs` matches code and JSON. An unknown detail now arrives as `{}`, so `kindOf` gives `other`, and that branch returns FAIL of class C3 before the sibling branch. So yes, a FAIL by name where it was INCONCLUSIVE. The verdict test passes, 7 of 7.
- **`regression.mjs`** reads only the tile key. **`failed-connection.mjs`** prints `filter-recovery-failed` and does not judge it.

**9. The tester's report against its logs.** It agrees with them.
- *Default:* exit 0; three distinct tile lines, each `engine.source_changed` with `{mtime}`.
- *Reopen:* exit 0; six such lines; R4 found its own.
- *Post:* exit 0; S5d PASS; no tile line to read.
- *Regression:* exit 0; 17 PASS, no FAIL; it shows none of the four lines.
- *Shown by no run, beyond section 9's four:* `engine.connections_exhausted` with its two fields on any of the four, `unknown {}`, and three of the four lines at all. See F4.

**10. The texts (by script, against the form's bytes).**
- Item 133, its comment and item 127: OLD 1 at BASE and 0 at HEAD, NEW 0 and 1. With those three pairs applied, BASE's file equals HEAD's byte for byte.
- The sentence gained by the comment on `logMintRefused` stands once. "ADR-010 rule 8" stood twice in `App.tsx` and is gone.
- ADR-028 at HEAD is BASE, one empty line and the paragraph, byte for byte. Its clause holds: a failed stream leaves a message, a typed refusal a code, anything else `unknown`.

*Item 133, clause by clause*
- "When an open, a reopen or a recover…": `admitDataset`, `admitProject` and `admitRecovered` still write code and message. True.
- What that message can hold: unchanged by the piece. True.
- "the log gets the refusal's code": `endRefusedLook`, the tile line, the unplaced rows, the recovery and the step line. True for the map's requests. The Table's own refusal leaves no line; the map asks with the same filter. Not a fault of a limit: less is written, not more.
- "and not its message": none of those writes it. An Apply refused because the source changed leaves the code and the closed detail. The message in the session-ended lines comes from a later request of the map, which section 5 discloses. True.
- The comment: `skp.filter_` codes are not on the list; `class` and `capacity` are. True.

*Item 127's clause:* true by the same three ways as the ADR note.

*Whose words.* From my hand at the form gate: J2, J6, J7, J8, J15, J18, J19, J4's last sentence, and item 127's clause. Judged against the code as another's:
- **J1 holds.** `record_step` calls `require_live`, and `prepare` maps through `predicate_admit_error_of` (both in `kernel/src/session_history.rs`). That arm gives `engine.connections_exhausted` (`kernel/src/skp.rs`), with `class: &'static str` and `capacity: usize`.
- **J4 holds.** The counts line of T2 asserts the six numbers; the three Rust edits above turn it red.
- **J5 holds.** T4 pushes the marked refusal, then an `Error`, and asserts both exact lines.

*The cite left open* (`skp/client.ts`, lines 24 to 31; the class is at 31 to 40). It was wrong at BASE, and the form fixes this comment's change word for word. Not of this piece. See F5.

**11. Main taken in.**
- The merge's combined diff is empty. Every file changed by one side equals that side's version. The two files changed by both equal a clean three-way merge, byte for byte.
- Main at 3deb0032f has since changed one of our eleven paths, `KNOWN-LIMITATIONS.md`, at item 70. A trial three-way merge in my folder has no conflict.

**12. CI.** I asked GitHub: runs exist at e41eb8011, five for the pull request and three for the push, all completed with success. I rest on them for the full vitest run and the build.

**13. The human's three rules.**
- What an operation says beside its button about its records: no operation or button is touched.
- Scrolling does not change a closed control: no control is touched.
- Opening a tool leaves the map where it was: no tool and no camera code is touched.

**14. Posture.**
Posture (a): changes nothing. No sentence of docs/09 is altered or contradicted; four lines write less.
Posture (b): changes nothing. Token, origin check and upgrade are not in the diff.
Posture (c): changes nothing. The page calls the same log command with the same two texts.

**15. Section 8's sights.** 1 clear. 2 clear. 3 clear. 4 clear. 5 clear. 6 clear. 7 clear: the small pair in `endRefusedLook` stood there before.

**FINDINGS (none blocks)**

- **F1, Documentation.** Section 5's list of lines that wait is not whole. `table-failed` (`refuse` in `table/tableSource.ts`) writes an untyped error's text after a request that carries the filter. My own earlier reading put it among the harmless lines; that was my miss. *Change:* the closing record says "`table-failed` joins the lines that wait for the human's word". No code here: sight 6 forbids it.
- **F2, Evidence.** The tile line's `unknown {}` is not held exactly. T3 tries only typed refusals, and the two older tests ask only for a text containing "unknown". The code is right and T1 holds the helper. *Change:* `refusedMint` takes `unknown`, and T3 gains one case: an `Error` with the mark must give the tile and `unknown {}`.
- **F3, Evidence.** No test holds the end anchor of `DIFFERING`. *Change:* one case in T1: the detail `{mtime}` followed by a space and the mark gives `engine.source_changed {}`.
- **F4, Documentation.** Section 9's list of what no run shows is short. *Change:* the closing record adds what check 9 names.
- **F5, Documentation, older than the piece.** In the comment on `logMintRefused`, OLD `skp/client.ts:24-31`, NEW `skp/client.ts`. For a light batch.

**TO THE ADVISOR, in one place**
1. F1: `table-failed` joins the waiting lines. The open run on a malformed `viewport_query` argument decides how much it matters.
2. F2 and F3: about six test lines. Now with a narrow read, or in the next piece that touches these tests. I would not hold the merge for them.
3. F5: to a light batch.

**NOT ESTABLISHED**
- Whether the app framework quotes an argument in a rejection.
- The four lines on a real kernel for a refused filter, an exhausted pool or a failed attach.
- macOS and Linux. No app, cargo or whole suite was run by me.

**READ**
- The form whole; rulings 58, 60, 71, 72 and 73; the joined words; my reading of the session log; the three files of leads; the tester's outputs, reports and run script.
- In the checkout: the whole diff; `refusalForLog.ts` and its test; `skp/client.ts`, `stepRecorder.ts` and its test; `log.ts`, `errorHandlers.ts`, `adapterWs.ts`, `events.ts`, `dataPlaneClient.ts` and `tableSource.ts` in part.
- In the checkout, the parts concerned of: `App.tsx`, `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `viewportStreamManager.ts`, the host's `state.rs` and `commands.rs`; `descriptor.rs`, `pool.rs`, `error.rs` and `predicate.rs`; `skp.rs` and `session_history.rs`; the suites' readers.

**FINAL STATUS.** D:/wt/gate-log4-r at e41eb8011, `git status --porcelain` empty, no diff. Every mutation was taken back by `git checkout --`. My scripts and logs are in D:/wt-data/log4-build-1231/gate/r. Nothing of mine runs. One mutation attempt changed nothing, because its old text stood on two lines; I anchored it on another line.

REPORT PATH: state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
