VERDICT: PASS WITH NOTES — the fifth batch of the light lane at 1531c234a, reviewer: items IN 8 of 8, OUT none; words equal 8 of 8; untrue clauses 0; line references into the limitations list outside the records 2; lines 24 in 6 files; posture (a) changes nothing (b) changes nothing (c) changes nothing.

`cut/light-batch-5 @ 1531c234a6db4146d7209e520f92eb126cdf9e6d`, base cb4e8621a. Tree unchanged at start and end. Correctness: none. Evidence: none. Documentation: none that must be fixed before the merge; two notes (N1, N2).

**Words, all items.** My script put the page's NEW in place of each OLD in the parent commit's file. The result equals the commit's file, whole, for items 1 to 3 and 5 to 8; each OLD stood once. Item 4 is below.

**1. Walkthrough row AI8 and its log line — IN**
1. Kind 2. No step and no verdict changes; the result line is the one the item names.
2. No program opens the walkthrough. Tests and the corpus manifest only name it.
3. Equal.
4. True.
   - `answer` in RecoveryOffer sets the sentence. The render shows it under the entry's words, where the buttons were. The entries become `[]` once every entry is answered, so it shows only while another entry has a button.
   - AI1 to AI7 each leave at most one entry in a list, so this Part never shows the sentences; "more kept sessions than this Part makes" is right.
   - None of the row's sentences is the human's; the Part and the row both say so.
5. IN. Nothing leans on it.

**2. The recover suite's section — IN**
1. Kind 1.
2. A README; no program reads it.
3. Equal.
4. True against `recover.mjs`.
   - Eight launches: three for `RUN-1`, `RECOVER` and `DISCARD`, which leaves the store empty. `A1` makes two records and launches (six); one folder is left. `A2` makes one record and launches (eight).
   - `A1`: Layers 260, `.recovery-discard`, nothing open. `A2`: Layers 200, `.recovery-recover`, a file opened first.
   - The second press waits for the page's answer. `commandRows` is asked for the pressed command (one row, ok) and for the other (none).
   - The folder count is asserted after a Discard alone, and the text gives it for `A1` alone.
   - "the entry leaves the list" at `RECOVER` still holds: it is the only entry.
5. IN.

**3. Two comments of the limitations list — IN**
1. Kind 3, in the limitations list.
2. HTML comments, not shown. The one program that reads the file, `rotate-plan-summaries.mjs`, looks only for lines that begin an item.
3. Equal.
4. True. Buttons go only through `answer`, after a Discard without a refusal or a Recover with outcome `admitted` or `applied`. The second comment speaks of a start's Recover, where the outcome is `admitted`. The old wording stands nowhere else.
5. IN. Item 4 edits the same comment line, in its own commit.

**4. Item 76, bullets 11 and 12, and their source — IN**
1. Kind 2.
2. Text and comment; the same one reader, which finds item 76 as before.
3. Both bullets equal ADV-2026-12-30-24, whole lines, after the tenth bullet. The source sentence equals the page's with the ruling's id and my two clauses put in, plus one clause, that the kept style value was read and not run. ADV-2026-12-30-24 item 4 orders that clause without giving words. I read it: true.
4. The code my reading rests on is unchanged since 88688eb45 (kernel, App.tsx, admission, workspace, canvas, saveProject).

Bullet 11:
- "in place of the first one's, and does not ask about them": `handleRecovered`, `handleAdmitted`. The one question is `confirmOpen`'s, about an export.
- "except a style value … unless it is Colour by": `current` in `handleRecovered`; `admit`.
- "Once the app has been closed": `end_session` on the exit event; the tester's second start listed nothing.
- "save a project once the first session's data is on the map": `currentView` answers after the first camera write, which the fit to the first data makes. `handleSaveProject` then sends filter and style.

Bullet 12:
- The list moves up: `minHeight` holds the entries alone. The tester measured both lists.
- 1366 x 768, 260 and 200 px: as the report has it.
- At 260 px after "Do not open", the second entry's Recover (alpha) under the point: as reported.
- The nearest Discard, 3.5 px, was at 200 px: the bullet's "in no measured case" covers both widths.
- "in another recovery list above it" rests on the code and says "can". In the four measured presses of that kind the point met no control.

Source sentence, each clause that names code: `recover`; `handleRecovered`; `confirmOpen`; the kept style values; `end_session`; the render's height and the leaving of all entries. All true; none goes out.

Title and opening sentence: both still hold. They speak of what comes back and what is listed, and claim nothing about a second Recover.
5. IN. The merge needs my reading on main first: the comment cites it, and origin/main as I have it does not hold it yet. The tester's report is on the base.

**5. Two comments of `RecoveryOffer.tsx` — IN**
1. Kind 3.
2. The changed lines are inside doc comments; no compiler, linter or test reads them.
3. Equal.
4. True.
   - Damaged history: `read_kept_intents` gives the last value of each key from the steps before the damage, and `cut` drops the rest. A record that cannot be offered has no Recover, so the clause does not reach it.
   - A folder a save failed to remove: `adopt_project` copies the steps under the project, then removes the old folder and ignores a failure. `discard_recoverable` searches no twin for an `unsaved-` record, so it removes that copy alone.
   - "copied by script" is gone; "none is the human's" holds.
5. IN.

**6. Walkthrough row I6 — IN**
1. Kind 2. The step is unchanged, only the expected note. The row carries no recorded verdict.
2. No program opens the file.
3. Equal.
4. True. On a cancel, `runAdmitPath` returns the same refused state with `cancelKey: null`. `openCancelKey` is then null, so Cancel and its liveness line go. The note is drawn only in `idle`, so nothing stands where Cancel stood. The unit test that begins "a cancelled remediation RESUBMIT returns to the SAME refused state" holds this.
5. IN.

**N1** (outside the batch, no fix asked here). The coverage table's `CANCELOPEN'` row, given as covering I6, says Cancel restores the idle "Open cancelled" note. That is true of the script: it opens afresh through `openPath`, not from a refused panel. Its "Does not cover" cell does not say that I6 ends otherwise. For a later batch:
```
OLD: I6's own "was the window even reachable, over RustDesk" judgment
NEW: I6's return to the refused panel, with no note (the script's open does not start from one); I6's own "was the window even reachable, over RustDesk" judgment
```

**7. The doc of `SETTLED_PARTIAL_SUFFIX` — IN**
1. Kind 3.
2. A doc comment. `unplaced-rows.mjs` loads this module to run it, and the comment has no part in that.
3. Equal.
4. True. `emitResidencyStatus` sends `settled: "partial"` on the over-budget event for `settled-partial` and `settled-partial-failure`, and for a cut of the unplaced rows. `nextResidencyStatus` carries it over; `residencyStatusText` adds the suffix on `status.settled === "partial"`. The neighbouring claim, that it excludes the stalled suffix, still holds.
5. IN.

**8. The example in `kernel/README.md` — IN**
1. Kind 1.
2. A README; no program reads the paragraph.
3. Equal.
4. True. A request given up while its ticket is minted can hold its lease beside any requests that fill the class of four; three tiles and a first look is one such case. The next sentences read on ("in that moment", "outside such a moment"). `pool.rs`'s header and the doc of `MAX_ADMISSION_CONNECTIONS` leave the when and when not to this file, which still says it.
5. IN. Section 2.6 of the approval prompt's form touches only this README's Owner's index, and items 66 and 109 of the limitations list. Item 8 stands in neither, and items 43 and 76 are not touched.

**THE BATCH**
- **Lines:** an empty first commit with the list, then eight, one item each. 24 lines, six files, every changed line in a listed item. Five files keep their number of lines (3220, 1074, 281, 540, 414 by my split). The limitations list gains two lines, after item 76's tenth bullet.
- **Line references into the limitations list:** `lines.mjs` read all 1713 tracked files outside state/ (26 binary) for the file's name, in any case, with a space, hyphen or underscore:
  - followed by a colon and a number, `#L`, "line", "lines", "l.", "ll." or "L";
  - followed by an item with a number in brackets;
  - preceded by "line N of" or "in";
  - and it listed every place with "line N" near the name, which I read.
  - Result: 204 references. 161 are pinned to a commit, all in the forms. 41 more stand in the forms' dated text, the highest at line 570. The other two are one sentence of PLAN.yaml and its copy in the site's plan.json, naming line 196 at a named commit.
  - None points below item 76 without a pin. No script, test, page of the site's own, or ADR addresses the list by line.
- **Line cites into the other five files** still meet their lines: no line moved, and cites.log ends PASS, code 0.
- **Waiting pull requests,** at the four heads, each against its own merge base:
  - Limitations list: 493 changes item 108; 477 changes 36, 38, 52, 106, 107; 469 changes 36, 38, 52, 106. None changes 43 or 76.
  - Walkthrough: 477 and 469 leave I6, AI8 and its log line the same.
  - Suites' README: 523, 477 and 469 each only add a section of their own.
  - No other open pull request shares a path. A trial merge gives 477 and 469 the same conflicting files with this head as with its base; 523 and 493 merge clean.
- **The body of 527:** each sentence and table row is true, the four on the open pull requests above all.
- **Posture:** (a) docs/09: changes nothing. (b) How the data plane admits a consumer: changes nothing. (c) What the page may call: changes nothing. docs/09, ADR-019, ADR-020 and `src-tauri` are untouched, and no product line changes.
- **Commits:** nine of nine have a sign-off line and a model in the trailer; no address is typed in any text.
- **CI at the head:** all five pull-request runs are complete and green: DCO sign-off, Exposure scan, Ported notices, Product CI — shell, and Product CI — Rust workspace with macOS. Of the push runs, the macOS job of the Rust workspace is still queued; the others are green.

**N2, before the merge** (the brief already holds it to each): the push run's macOS job ends green; quotes2.log ends with code 0; my reading is on main.

**NOT CHECKED**
- Nothing was built or run. The kept style value and the save's condition are read from code, as the comment says for the first.
- The default scan of `verify-quotes`: no result yet, and I did not run it.
- macOS and Linux behaviour of the shell.

REPORT PATH: state/consults/gates/2026-12-30-light-lane-batch-5-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
