VERDICT: PASS WITH NOTES — pull request 547 at 0358a8a61, three cases and main taken in, narrow read, reviewer: cases as ruled yes; mutations red 3 of 3; merge as git gives it yes; items 127 and 133 hold yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Branch and commit: four-lines-of-the-session-log-keep-their-code-and-lose-their-free-text @ 0358a8a618f4c90d9848988fc4887ebe91db06a4. A first start of this order ended at the floor check, with no verdict; this start: both drives above the floor, order's size and hash as given.

**1. The three cases.** As the amendment says, and no more. Two test files, 5 added and 2 removed in each. Of the four removed lines, three are comments that come back longer; the fourth is the parameter type of `refusedMint`, widened to `unknown`. No older assertion is removed or weaker. T2's new assertion reads `refuse_if_changed` alone: its start text ends in the bracket, so the longer name does not match, and it cuts at the first closing brace indented by four spaces, which is the function's own. A method put between the two would come after the cut and not be read. This rests on rustfmt's indentation.
Green run by me: the piece's four test files and `stepRecorder.test.ts`, 5 files, 104 tests passed; the verdict script's tests 7 of 7; `tsc --noEmit` 0.

**2. Mutations.** One after the other, each by one anchored command on a text that stood once, each restored with `git restore --worktree`, tree clean after each.
- **M7**, `engine/src/descriptor.rs` line 316, now `detail: format!("{{{}}}", differing.join("; ")),`. Red: `the_kept_words_are_the_ones_the_kernel_and_the_engine_write`, test line 52. 1 failed, 1 passed.
- **M8**, `tileViewportStreamManager.ts` line 292, after the key now `${err instanceof SkpCallError ? refusalForLog(err) : String(err)}`. Red: `a_refused_tile_line_holds_its_code_and_no_text`, test line 1974; received `0:0: Error: invalid argument` with the mark. 4 failed, 66 passed.
- **M9**, `refusalForLog.ts` line 15, the `$` before the closing backtick gone. Red: `no_part_of_a_refusal_reaches_the_log_text`, test line 41; the detail with the mark was written. 1 failed, 1 passed.

The worker is right: three older tests go red under M8 too (the non-typed throw, line 1049; the rejected attach, line 1197; IE-3, line 1540). They ask only that the line contain `unknown`. It takes nothing from the new case. I ran one variant more, M8b: the text is appended after `unknown {}`. All 70 tests stayed green under it at my build gate; now only the new case is red (1 failed, 69 passed). So the new case holds what no older one does.

**3. The merge.** As git joins it. Over all 9,715 paths, HEAD holds what a three-way join of the two parents gives. Only KNOWN-LIMITATIONS.md and App.tsx were changed by both sides; for both, `git merge-file` has no conflict and equals HEAD byte for byte. The combined diff is empty. Nine of the eleven files are the blobs of e6250e51d. In the other two, the piece's own lines are the same before and after (6 and 12). Against main: 11 files, 239 added, 19 removed, 258 of 340.

**4. What main brought.** Nothing makes a sentence or a test of this piece untrue.
- **493:** the added words go into the `detail` of two refusals about a missing reference system. The closed list keeps `detail` for `engine.source_changed` alone, so none of the four lines writes them. They are fixed words and a count, no text of another key. Main adds no new producer of the two kept codes; `descriptor.rs`, `pool.rs` and `kernel/src/skp.rs` are untouched.
- **540:** kernel only. The saved filter is held in memory and compared at a save; it is not a recorded step, so `step-record-not-confirmed` gets no new case.
- **546:** a class name on the status item and a function that picks it. The status sentences, `candidateArmSession.ts` and the refused first look's line are unchanged.
- Main adds no session-log call. The new trace line of 545 goes to the browser console.
- **Items:** 126 gained one sentence on what the Filter section can still name; its comment on a second refusal written to the log alone is true (now the code only). 127 and 133 were not touched by main. 66 is about the export summary and meets neither. 110 items, highest 133, no number twice.

**5. Items 133 and 127, still true.**
- **133.** Bounds and the full path of an unreadable file: those lines are unchanged. A refused open, reopen or recover leaves code and message: `admission-refused`, `reopen-refused`, `recover-refused`, all unchanged. A refused filter leaves the code and not the message: `candidate-look-refused`, and the helper in `applyFilter`'s recovery, `issueUnplacedRows` and `logMintRefused`. Only the token is removed, nothing is sent, each start adds a file: the host is unchanged.
- **127.** A failed stream leaves a message (`candidate-unplaced-rows-terminal`), a typed refusal its code with no message, anything else `unknown`. True; the ADR-028 note says the same.

**6. Posture.**
(a) docs/09: changes nothing. Four log lines hold less; no boundary, token or consent is touched.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No kernel, engine, protocol or host file is in the piece; only what the page logs of a refused attach.
(c) What the page may call: changes nothing. No new command, no capability, no host change, from the piece or from main.

**7. The closing amendment**, beside what ADV-2027-01-01-08 items 1, 4 and 5 order. Words I want:
- "M7, M8 and M9 were each made by the reviewer at 0358a8a61 and each test was red by name. Under M8 three older tests are red too; they ask only that the line contain `unknown`. With the text appended after `unknown {}` only the new case is red."
- "Main was taken in at 6f69b18e6 with no hand in the merge. The piece stands at 258 of 340 lines, in 11 files."
- "T2 finds the end of `refuse_if_changed` by its closing brace at four spaces, so it rests on rustfmt's indentation."
- For item 4: "The app-window suites assert `tile-stream-mint-refused` with `engine.source_changed` only. No suite asserts the other three lines, `unknown {}`, or `engine.connections_exhausted` with its fields."
- It names the CI runs at 0358a8a61 as the custodian reads them; I did not read them.

**Findings.** None blocks. No OLD and NEW words: no sentence in the diff needs a change. My earlier notes stand as ruled; on the stale line range for `skp/client.ts`, main's change there moved no line, and the class is still at lines 33 to 40.

**Changed by me:** nothing standing. Checkout clean at 0358a8a61 at the end. My logs and scripts are in D:/wt-data/log4-build-1231/main-in/r.

REPORT PATH: state/consults/gates/2027-01-01-four-lines-of-the-session-log-keep-their-code-three-more-cases-and-main-taken-in-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
