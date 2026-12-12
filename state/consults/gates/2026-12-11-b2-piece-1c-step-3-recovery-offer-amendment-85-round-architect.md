# PR 370 (b2-piece-1c-step-3-recovery-offer): the architect on Amendment 85's round at 0f55de41, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), the round of the recovery form's Amendment 85 (item 8 step 4); by the facts script its first call was at 2026-12-11T19:32:23.922Z and its last at 2026-12-11T19:37:01.790Z, on claude-opus-5-5 alone, its calls Read 36, Grep 16, SubagentHandback 1. The report's path line carries no REPORT PATH label; the custodian checked the path against it.*

---

AMENDMENT 85 ROUND AT 0f55de41, ARCHITECT: PASS WITH NOTES; findings 7 (cut/b2-piece-1c-step-3-recovery-offer @ 0f55de4110c79216ce77dabcf8a1bd800d8e61b4)

All 7 findings are Documentation and none of them is the human's wording. Under the proportional-gates directive each one must be fixed before the merge. None fails the gate. I found nothing under Correctness or Evidence.

**1. The round against Amendment 85, items 2 to 6.** Each item is built as the amendment says, and I found no code beyond it.
- **Item 2:**
  - `MarkOrigin` and `NotAppliedMark` carry the origin.
  - `handleRecovered`'s inner `commit` writes the mark with origin "recovery" for `resource`. That write is one site and serves both arms:
    - in the arm that opens its own data, `next.dataset`, after `handleAdmitted` has ended any earlier mark;
    - in the project's-record arm, `admittedDatasetRef.current`.
  - A null filter or no dataset ends the mark.
  - The mark still ends only through `endMarkIssued` (both issue seams), `commitFilterChange` and `handleAdmitted`. Nothing new ends it.
  - The new JSX line uses `<p className="filter-not-applied">`, the element and class of the reopen's line.
  - The reopen's line and the "Applied:" line render the same text as before.
  - `export type MarkOrigin` has a product caller, `FilterPanel`.
- **Item 3:** T1 to T4 are in `App.recover.test.tsx`. The worker's reason is sound: `App.reopenNotApplied.test.tsx`'s client mock has no recovery commands. T3 keeps its name and its other assertions. The order of the predicted reds and the mutations is in the worker's report. The reviewer checks it against the commits.
- **Items 4 to 6:** F2, F3, F4 (i) to (iii) and F5 landed as the reviewer gave them. F5 has no further note, as item 6 and the ruling's item 6 say.
- **Item 7:** all seven files are on its list. The counts are inside their ranges: shell product +49 against +22 to +72, tests +82 against +70 to +161, and the small changes within theirs. There is no class 8 overrun.
- **The four things the worker named:**
  - Part AI's intro sentence and its Result log line are needed to keep the Part's own list of rows true. I accept them as part of item 2's row.
  - The reopen's JSX line is re-indented. The text the panel shows does not change by a byte, so item 2's "do not change by a byte" holds for the line as displayed.
  - The RECORDED MUTATION comments follow the file's own form.

**2. The mark's design.**
- **docs/01:** the design keeps it.
  - The mark is UI state of `App` alone. It is never written to the workspace or saved, no step is recorded for it, and nothing awaits it, so principle 7 and "never block the canvas" hold.
  - Principle 8 is better served than before: the mark is never silent, because its only effect is the visible line.
  - ADR-006 does not apply, because it is not an operation.
- **Is "Recovered, not applied to the map" true wherever it shows?** Yes. The panel shows it only when all three hold: the mark's origin is "recovery", the mark's dataset is the admitted dataset, and the view's filter is not null.
  - The view's filter and the mark are written together in `commit`. Every other writer of the view's filter ends or replaces the mark: `commitFilterChange`, `resource.admitted` through `handleAdmitted`, and `handleReopened`. I found no other dispatch of a filter transition.
  - So while the line shows, no issued request has carried that filter object. In the arm that opens its own data, the first look (`reissue(null, activeFilterRef.current)` / `issueViewportQuery`) carries the same object. In the project's-record arm, `issue(null, null, activeFilterRef.current)` does.
  - Two cases fall under AUTONOMY §31 and do not block: the in-flight window inside one round trip, and the baseline arm's throttle, which is a dev-only switch.
- **Is "Applied:" true wherever it shows after a Recover?** Yes. After a Recover with a filter step, the mark ends only in these ways:
  - an issued request carrying that filter object, the colour-by refill and the refusal-recovery re-issue included;
  - a committed filter change, which is reached only after an issued outcome;
  - another open, which resets the filter.

  T1 and T4's issued case prove the first way through the real `App` and the real `FilterPanel`.
- **Cannot say:** whether the candidate session's later tile requests, after a refused `reissueUnrestricted`, can issue under that filter while the mark stays. That is the reopen mark's inherited end rule, which the amendment keeps ("Nothing new ends it"). `residency/candidateArmSession.ts` was not given to me, and the test's stand-in says it does not model this.

**3. The comments of item 5.** Each clause holds against the code at H, for these:
- `MarkOrigin`'s doc;
- `notAppliedMark`'s doc, including "UI state of App alone: not in the workspace, not saved, no step" and "The ref is read by the issue seams, the state by the panel";
- `commitFilterChange`'s doc;
- `handleReopened`'s doc;
- `handleRecovered`'s new sentence. Its "no dataset is open" is `resource === null`, which can happen only in the project's-record arm.
- F4 (i): the ref has exactly four writers.
- F4 (ii) and (iii);
- `FilterPanel`'s `notAppliedToMap` and `notAppliedOrigin` docs. `notAppliedOrigin` is read only inside the `notAppliedToMap` branch, and both quoted prefixes match the JSX.

Not covered:
- F5's first-tick clause rests on `pool_poll.rs`, which I did not read. The reviewer reads it.
- Three nearby comments that the Recover makes untrue are D1, D2 and D4 below. D3 is punctuation.

**4. R-S14 and Part AI's row.**
- The string reaches the human's sight as item 2 says: as AI9, a reading row like AI8's, and as a Result log line of its own.
- The intro's list of rows is true: AI9 is cited as ADV-2026-12-11-27 item 2.
- AI9's claims hold: where the string is, that it carries no `[P6 placeholder]` mark, that `{predicate}` is the view's filter, and that no row provokes it.
- Two of its words are not true. D6: AI9 makes the data bullet's "Every row but AI8 uses this copy" untrue. D7: the row's end clause does not match what ends the line.
- KNOWN-LIMITATIONS item 76 is not made untrue.

**5. Posture.**
- (a) **docs/09: changes nothing.** The round adds no socket, grant, credential, telemetry or log path. Predicates travel the same admitted `viewport_query` route as before. F2 changes only a version literal in a conformance fixture's input.
- (b) **ADR-019 and ADR-020: change nothing.** ADR-019 is Proposed and binds nothing. Nothing in the data plane, origin, token, CSP or config changes. The edit to `commands.rs` is a doc comment only.
- (c) **The page calls: change nothing.** The round adds no `invoke`, client command or capability file. The project's-record query existed at C1. The round adds UI state and one display line.

**Findings.** All are Documentation, words only. The worker applies them with no re-gate, and the PR body lists them. D1, D2 and D4 lie outside items 2 to 6 and were already untrue at C1. The custodian records them as the form requires. Each Old is byte-copied from the at-h copies, verbatim.

- **D1. `App.tsx`, the comment above `const activeFilterRef`.** Its list of the ref's readers leaves out `handleRecovered`'s query for a project's record.
  - Old: "the first look (both arms), the baseline arm's debounced pan or zoom,"
  - New: "the first look (both arms), a Recover's query for a project's record (`handleRecovered`), the baseline arm's debounced pan or zoom,"
  - Check: `handleRecovered` calls `issue(null, null, activeFilterRef.current)` when `next === null`.
- **D2. `App.tsx`, `applyFilter`'s doc.**
  - Old: "(after a reopen, the saved filter, which may not have been issued yet: see the"
  - New: "(after a reopen or a Recover, the saved or recovered filter, which may not have been issued yet: see the"
  - Check: `commit` writes the ref before any request carries it. The same doc's F4 (iii) clause already says so.
- **D3. `App.tsx`, two pieces of wording.**
  - (a) `ApplyFilterDeps.getActiveFilter`'s doc. The reviewer's New left out a comma.
    - Old: "`commitActiveFilter` below reaches) `handleReopened` (the saved filter)"
    - New: "`commitActiveFilter` below reaches), `handleReopened` (the saved filter)"
  - (b) `notAppliedMark`'s doc.
    - Old: "§2.1, and for a Recover's the recovery offer's Amendment 85 item 2:"
    - New: "§2.1, and, for a Recover's mark, the recovery offer's Amendment 85 item 2:"
- **D4. `FilterPanel.tsx`, the `appliedFilter` prop's doc.** It leaves out the Recover.
  - Old: "the view's filter (the last one an Apply or a card change committed, or the one a reopen restored)"
  - New: "the view's filter (the last one an Apply or a card change committed, or the one a reopen or a Recover restored)"
  - Check: `commit` dispatches `filter.apply` on the view.
- **D5. `App.recover.test.tsx`, the comment on the `./residency/candidateArmSession` mock.** T1, T2 and both T4 cases now set the candidate arm too.
  - Old: "for S-15 and S-16 alone"
  - New: "for S-15, S-16 and Amendment 85's T1, T2 and T4"
- **D6. `MANUAL-WALKTHROUGH.md`, Part AI, the "The data" bullet before AI1.** AI9 is a reading row and opens no data.
  - Old: "Every row but AI8 uses this copy."
  - New: "Every row but AI8 and AI9 uses this copy."
- **D7. `MANUAL-WALKTHROUGH.md`, Part AI, row AI9's step column.** What goes wrong:
  - A refused Apply is a "filter change … made", but the line stays after it.
  - Opening the same file again also ends the line, but the row says "another dataset is opened".
  - Both can be reached in ordinary use.

  The fix:
  - Old: "until a request carrying it is issued, a filter change is made or another dataset is opened."
  - New: "until a request carrying it is issued, a filter change is applied, or data or a project is opened."
  - Check, clause by clause:
    - "issued" is `endMarkIssued`, which compares the filter object.
    - "a filter change is applied" is `commitFilterChange`, which is reached only after an issued Apply, Clear or card change.
    - "data or a project is opened" is `handleAdmitted`, which every admitted open runs, `handleReopened`'s and a Recover's own included.
  - Named under §31, not blocking: the in-flight window and the baseline throttle (a dev-only switch).

**Files read:**
- in `D:/wt-data/recov-ar85-1211/ref`: `amendment-85.md`, `ruling-27.md`, `round.diff`, `worker-report.md`, `narrow-read.md` and `SIZES.txt`;
- `at-h/App.tsx`, in parts by Grep and Read;
- `at-h/FilterPanel.tsx`, whole;
- `at-h/App.recover.test.tsx`, lines 1 to 200, with its new tests read in the diff;
- `at-h/MANUAL-WALKTHROUGH.md`, Part AI and its Result log;
- `at-h/KNOWN-LIMITATIONS.md`, items 73 to 78;
- `D:/wt/recov/docs/01_Principles.md` and `D:/wt/recov/docs/09_Security_and_Privacy.md`, whole;
- ADR-019 and ADR-020, their headings and status lines only, by Grep.

**Paths needed and not given:** `frontends/shell/src/residency/candidateArmSession.ts`, and `pool_poll.rs` for F5's first-tick clause. Without them those two points are "cannot say". Neither blocks.

**Departures:**
- The first line carries the branch and commit beside the brief's form, as Round 25 item 2 requires.
- I did not check the SIZES.txt hashes, because I have no hashing tool.
- I used Grep on single files I was given. I ran no glob.

state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-amendment-85-round-architect.md

No call was refused.
