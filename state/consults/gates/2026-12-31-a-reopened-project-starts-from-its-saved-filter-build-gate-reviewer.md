VERDICT: PASS WITH NOTES — a reopened project starts from its saved filter at 3f65d5aa0, reviewer: lines 366 of 400, files 5 of 5; built as ordered yes; rows of section 2 true 23 of 23, another row than 14 changes what a user is told: yes, rows 1, 4, 5, 6, 9, 11, 12, 18, 20, 21, 22 lose the line (the cure), none but 14 gains it; a mark written too early none found; tests hold their claims 9 of 9; mutations red as named 9 of 9, by my own run 3 of 3; joins true yes; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/a-reopened-project-starts-from-its-saved-filter @ 3f65d5aa0cb7d80da22daae9990351fc8865da31, base 443a6bc9c2004121c59145dfe25612afcdcf43f1 (also the merge base).

One gap to read first: my own fourth mutation, a base taken from any open instead of the open that saves, stayed green (finding F1). The code is right. No test holds that property.

## 1. Bounds (my script `bounds.sh`)
| File | Lines | Ceiling |
|---|---|---|
| kernel/src/session_history.rs | 32 | 40 |
| kernel/src/project/mod.rs | 34 | 35 |
| kernel/tests/recovery.rs | 288 | 300 |
| protocol/skp/SKP-V0.md | 8 | 20 |
| KNOWN-LIMITATIONS.md | 4 | 5 |
| Total | 366 | 400 |

There is no sixth file, lock file, manifest or `protocol/data-plane/` file. `git diff --check` ends 0.

## 2. Product lines against section 3
- **Ordered and there:** all seven items.
  - `Open::started_filter`, and its `None` in `State::open`.
  - `reopened` stores the filter outside `if holds`.
  - `mark_saved_here` takes `open` and clones the base right after the lock.
  - `open_project` passes `file.workspace.filter.as_deref()`.
  - `history` passes both values to `differs`.
  - `differs` has the ordered statement; the style local is `styled`.
  - The five doc comments are there.
- **Ordered and missing:** nothing. **There and not ordered:** nothing beyond rustfmt's line breaks.
- **Callers:** `StepRecorder::mark_saved_here` has one, `Projects::history`. `StepRecorder::reopened` has one, `Projects::open_project`.
- **New `pub` items:** none. The two added lines with `pub` are `pub(crate)`.
- **`clearable` and `judge`:** unchanged; `kernel/src/recovery.rs` is not in the diff.
- No unwrap or expect is added in product code.

## 3. Block on sight (section 12)
- **A base from a save's request or from the disk at a save:** none. The only assignment is in `StepRecorder::reopened`, from the file `open_project` read. T5 and mutation 5 hold it.
- **A mark over a filter step the workspace does not hold:** none. `Reached::filter` stands over the base, a clearing step included (T7, T8, T9).
- **A new member in a record line:** none. `header_object`, `step_object` and the mark's object are untouched.
- **`clearable` or `judge` changed:** no.

## 4. The rows of section 2
| Rows | Reading at HEAD | Shown by |
|---|---|---|
| 1, 11, 23 | true | T1 (own, copy, same); 23's row-6 and row-8 forms by reading |
| 2 | true | the comparison; T7 and T8 hold its other side |
| 3, 4, 5 | true | T2 |
| 6 | true | T3 |
| 7, 10, 13 | true | reading of `differs`; the comparison is as before |
| 8 | true | T9 |
| 9, 22 | true | T4 |
| 12 | true | T5 |
| 14 | true | T6 |
| 15 | true | `adopt_new` opens a new handle, so the base is `None` |
| 16 | true | `adopt_project` returns its error before the comparison |
| 17 | true | `a_workspace_the_steps_do_not_reach_is_saved_and_the_mark_is_withheld`, green |
| 18, 20 | true | by reading: a failed adopt leaves the base; the second open has a record of its own |
| 19 | true | by reading: the held record's last filter step is F1, the file holds F2 |
| 21 | true | by reading: `handleReopened` keeps the filter in the view, and `workspace_of` does not admit the predicate |

**In so many words (ADV-2026-12-31-25 item 5):** row 14 is the only row in which a user now reads the line where none stood before. Eleven other rows also change what a user is told, in the other direction. In rows 1, 4, 5, 6, 9, 11, 12, 18, 20, 21 and 22, and in 23 where it is as 1 or 6, the line no longer shows, and after a crash the false offer no longer comes. That is the cure the form's section 6 states.

## 5. Never too early
**The lock.** The base is cloned, compared, and the mark appended under one guard of `StepRecorder.state`. `record_step` appends and notes under the same guard. So no step can land between the reading of the base and the comparison. A step before the guard is compared. A step after it stands after the mark and is offered.

I tried these, and none gives a mark too early:
1. **A late step of a closed first open.** It lands in the project's held record. Before the mark it is compared, after it it is offered.
2. **Filter steps still in the page's queue, then the filter back to F1 and a save.** The mark is written. The queued steps land after it and are offered, which is safe.
3. **Save with the offer unanswered, Discard, step, save.** The own record moves, and its base is the file's.
4. **An unsaved change, a second reopen in the run, step, save.** The first open's steps stay in their `unsaved-` record. `is_twin` does not take them, since their first step differs.
5. **Recover whose reply the page does not apply.** The recovered style values are in `reached`, so the save is withheld for style.
6. **Recover after changes in the same open.** `bindable` refuses it.
7. **A folder answered "same" while this run holds the record.** The held style steps are compared with that folder's workspace.
8. **A filter step written to the disk but not confirmed (the flush fails).** The history is stopped, so the mark is refused. If the record was moved first, the reader refuses a mark whose `after` is not the last step on the disk, so `clearable` does not clear it.

**One open carrying another's base:** not possible in the code. `State::open` finds by the exact name, and `DatasetHandle::mint` draws a new random name for each open. No test holds it (F1).

## 6. The tests
All nine go through public calls. Each reaches its intended assertion, as my runs and the worker's `mut1` to `mut9` logs show.
- **Before the change:** T1 alone is red at its own assertion, with the reason printed as `filter` (`hold1-t1-diag.log`). The whole binary then gave 44 passed and 6 failed: T1 to T6 red, T7 to T9 green (`hold2-recovery-before.log`).
- **At HEAD, by my run:** `recovery` 50 passed, `project_save` 23 passed.
- **Existing tests:** no body changed. `Run::step` records the same opacity step through `record`. `Run::save` sends the same request (null filter, no clause) through `save_with`. `saved` takes the hex through `hex_of`. What they check is the same.
- **Limit of the red record:** T1 stops at case "own" and T4 at case "recover". Their other cases ("copy", "same", "discard") were never seen red on their own. They take the same line of code.

## 7. The mutations
**Worker, 1 to 9:** each diff holds only the named change, each log is red by the names the form gives, and each is taken back (`hold4-run.log`). Mutation 6 also turns the row 17 test red, and 7 also turns T8 and T9 red, as the form says.

**Mine.** The old text was counted once each time, and the status was empty after each:

| | Changed line | Result |
|---|---|---|
| 2 | `.started_filter.clone()` to `.started_filter.take()` | only T2 red: [Withheld, Withheld, Withheld] for [Withheld, Written, Written] |
| 4 | `open.started_filter = None;` added after `open.bound = bind;` in `push` | only T4 red (recover): Withheld for Written |
| 9 | in `reopened`, each held record's `reached` set to its default | only T9 red: Written for Withheld for the filter |
| own | `let _ = open;` and `let started = state.opens.iter().find_map(\|o\| o.started_filter.clone());` | **nothing red**: 23 and 50 passed (F1) |

## 8. The two joins
**The dated note, section 8 of the protocol document: true.**
- *Now `written` for that filter alone:* the base is compared only where no filter step is recorded.
- *At least one step, the style values, the line taken:* `NoStep`, the style half of `differs` and `History::append` are the three other ways to `withheld`.
- *A file with a filter, now none, no clearing step:* base F1 against none is `withheld`. "Could reply" is right, since a style difference withheld it before too.
- *No key, value, command or data-plane change; 11.2 and 11.3 in place:* so in the diff.

**`or when it was never sent because the queue was full, or was refused because the history is full`: true.**
- `createStepQueue`'s `enqueue` returns at `MAX_PENDING_STEP_RECORDS` after reporting `not-sent`. `commitFilterChange` has already cleared the view's filter by then.
- `History::append` returns `session_history_full` before it writes, and `record_step` then notes nothing.
- In both cases a save finds the older filter and is withheld before any mark is tried.
- Read, not run.

## 9. Item 70 whole, and the protocol document
- **The new sentence, clause by clause: true.**
  - "that history" is the run's history for the project of the sentence before it. `reopened` binds to it with its steps kept.
  - "can show the same line": `differs` compares each last value.
  - "can offer those changes": with no mark after them, `clearable` refuses and `judge` offers.
- **The rest of the paragraph** stays true.
- **The source comment:** clause (9) is true by each symbol it names. Clauses (1) to (8) are untouched.
- **11.2 and 11.3:** true.
- **Bytes (my script `words.mjs`):**
  - The sentence and the clause equal ADV-2026-12-31-30 items 1 and 4.
  - Clause (9), the note, 11.2 and 11.3 equal the form.
  - The form is unchanged since the base.
- **What else became untrue.** I searched `kernel`, `protocol`, `docs`, `engine`, `renderer`, the shell's source and native side, the walkthrough, README and KNOWN-LIMITATIONS for `saved-here`, `no step applied`, `steps reach`, `do not reach`, `WorkspaceDiffers`, `OPEN-9`, `no workspace state`, `last step's id` and `item 70`.
  - Nothing in the walkthrough, ADR-036, item 76 or the shell's strings and comments rests on the fault.
  - One module comment is untrue (F2).

## 10. Commit messages and the pull request
- **Four commits:** each has one sign-off line, and none types an address in its text. The first three match the logs.
- **3f65d5aa0** says verify-cites passes on both files. The two logs that show it are about 16 minutes younger than the commit. They hold for the same bytes; a run before the commit is not on record.
- **The body:** each sentence is true, with "By the worker" where it belongs.

## 11. The human's three rules
- **Say what will be used, and how much, beside the button:** no button or operation changes, so nothing is owed.
- **Scrolling must not alter a closed control:** no control is touched.
- **Opening a tool must leave the map where it is:** no tool and no view code is touched.

## 12. Posture
Posture (a): changes nothing of docs/09. The filter is text the kernel already read, held in memory; there is no new grant, path, log line or network use.
Posture (b): changes nothing in how the data plane admits a consumer (ADR-019, ADR-020); no data-plane file is in the diff.
Posture (c): changes nothing in what the page may call; no command, no `capabilities/` file and no shell file is in the diff.

## Findings
**F1. Evidence, not blocking.** No test holds that an open uses its own base and no other's. The form states it (section 3, "Each reopen is a new handle") and section 11.2 says "or with none for any other open". My own mutation read the first base of any open, and all 73 tests stayed green. The code is right by reading, and the wrong form would have to be written anew.

Described change, 8 lines at the end of T6 (`recovery.rs` to 296 of 300, the total to 374). I have not run it:
```
    // Another open of the run is given no base: this one's is its own.
    let plain = r.open(&s.data);
    r.step(&plain, 0.35);
    let own = s.dir.join("own");
    std::fs::create_dir(&own).expect("a folder");
    let saved = r.save_with(&plain, &own, Some(FILTER));
    let mark = saved.history_mark;
    assert_eq!(mark, HistoryMarkState::Withheld, "a plain open");
```
With my mutation it should read Written. If it is entered, that mutation is run on it once.

**F2. Documentation, not blocking.** The head comment of `kernel/src/session_history.rs` says the module holds no workspace state beyond the last step's id. It was untrue before this piece (`Reached`), and `Open::started_filter` adds to it.

**M1, kernel/src/session_history.rs, module head comment** (two lines counted, 34 of 40)
OLD: `//! and holds no workspace state beyond the last step's id.`
NEW: `//! and holds no workspace state but the last step's id, what the steps reach and a reopen's filter.`

`kernel/README.md` and `kernel/src/lib.rs` say "it holds no workspace state" of the same history. Neither file is in this piece's scope, so both are for a later piece.

**F3. Documentation, not blocking, nothing to change.** The verify-cites claim of check 10.

No Architecture finding. No Correctness finding.

**Owed before the merge:** at HEAD, "Product CI — Rust workspace" was still in progress for both events at 17:56 UTC. That workflow has the macOS and Linux jobs, so I rest nothing on it. The other workflows ended with success at this commit, the format check and the shell's among them.

## For the advisor
- The answer of check 4: row 14 alone brings the line; eleven rows lose it.
- Both joins stand as entered; no words of mine replace them.
- F1: whether the 8 test lines go in. M1: a comment, no string of the app.

## Files read
- The form, and ADV-2026-12-31-25 and -30, whole.
- `kernel/src/session_history.rs`, `kernel/src/recovery.rs` and `kernel/src/project/mod.rs`, at the parts named.
- `kernel/tests/recovery.rs` (the diff) and `project_save.rs` (the row 17 test).
- `kernel/src/project/file.rs`, `protocol/skp/src/v0/handles.rs` and `commands.rs`, in part.
- `frontends/shell/src/workspace/stepRecorder.ts`; `App.tsx` at the filter, reopen, recover and save handlers.
- `conditions.mjs`, in part. In `reopen.mjs` I saw only that step R7 is there, not its body.
- `KNOWN-LIMITATIONS.md` items 70 and 74 to 76; SKP-V0 at the changed places and by search, not sections 8 and 11 whole; ADR-036 by search; docs/09.
- ADR-006 was not opened. MAIN was not needed.
- The worker's report, scripts, diffs and logs.

## Holds (UTC, 2026-12-31)
One hold, begun 17:53:11 and ended 17:56:43, exit 0, after a wait for another turn. The floor held at both readings. No app was started.

**Final status of the checkout:** HEAD 3f65d5aa0cb7d80da22daae9990351fc8865da31, status empty.

REPORT PATH: state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
