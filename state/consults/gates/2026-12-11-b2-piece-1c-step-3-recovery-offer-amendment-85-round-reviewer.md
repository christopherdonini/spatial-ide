# PR 370 (b2-piece-1c-step-3-recovery-offer): the reviewer on the main-in merge and Amendment 85's round at 0f55de41, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), the merge d6e35f56 and the round of the recovery form's Amendment 85 read together (item 8 step 4), closing its own row 1081; by the facts script its first call was at 2026-12-11T19:32:23.916Z and its last at 2026-12-11T19:38:07.617Z, on claude-opus-5-5 alone, its calls Bash 64, Read 28, SubagentHandback 1; the 32 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T19:38:59Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14323 bytes, sha256 04e22a0f2243d48474556db1921f835afff56b7bea0228ee5aa8338cd1c60e4c). Nothing is changed.*

---

AMENDMENT 85 ROUND AND MERGE AT 0f55de41: PASS WITH NOTES; F1 closed yes; findings 3; row 1081 closed by this verdict. Reviewed: cut/b2-piece-1c-step-3-recovery-offer @ 0f55de4110c79216ce77dabcf8a1bd800d8e61b4

Preflight: all eight ref files matched SIZES.txt on size and sha256. HEAD = H, the porcelain was empty, and ls-remote of the branch = H. At the end HEAD = H and the porcelain is empty.

## 1. Item 2 at H (rv/n-01, n-02, n-08, n-09)
- **The mark's origin.** `MarkOrigin = "project" | "recovery"` and `NotAppliedMark { dataset; filter; origin }` are in App.tsx, and the state, the ref and `writeMark` all use them. `handleReopened` writes origin "project".
- **The writes in both arms.** In `handleRecovered`'s inner `commit`, the line `writeMark(filter === null || resource === null ? null : { dataset: resource, filter, origin: "recovery" })` sits beside the ref write.
  - `resource` is `next.dataset` when `next !== null`, after `handleAdmitted(next)` has run, and `admittedDatasetRef.current` when `next === null`. So the one site covers both arms.
  - A null filter, or no dataset, ends the mark.
  - `writeMark` is in the dependency list.
- **The ends.** By grep at H, `writeMark(null)` appears only in `commitFilterChange`, `handleAdmitted` and `endMarkIssued`, plus item 2's own null/no-dataset end. `endMarkIssued` is called at the two issue seams: the candidate `reissue` and the baseline `issueViewportQuery`. Nothing new ends the mark.
- **Filter identity.** Both arms' first looks, and the project arm's `issue(null, null, activeFilterRef.current)`, send `activeFilterRef.current`. That is the same object the mark holds, so the `===` comparison in `endMarkIssued` holds.
- **The panel's line.** `<p className="filter-not-applied">Recovered, not applied to the map: {appliedFilter.predicate}</p>` matches item 2's fence (`{predicate}` → `{appliedFilter.predicate}`, the same form as the reopen's line). It uses the same element and class as the reopen's line, and appears once at H and 0 times at C1 (n-08).
- **The two existing lines.**
  - "Applied:": byte-identical, including its indent.
  - The reopen's line: identical after trimming; its indent goes from 10 to 12 spaces because it now sits inside a nested ternary. The text it renders is unchanged.
- **F1 holds closed.** T1 (issued: "Applied:" shows, with no "Saved with the project" line) and T2 (refused: "Recovered, not applied" shows, with no "Saved") prove the reviewer's case. The case with no filter step after a refused reopen leaves the project's mark standing, which stays true.

## 2. The tests
- **At T** (rv/n-05, m-01): 4 failed and 6 passed.
  - T3 is red at the absent new line (`.filter-not-applied` is []).
  - T1 is red at "no "Saved with the project" line stands" (received the Saved line with zone = 'a').
  - T2 is red at the recovery's line (received the Saved line).
  - T4's refused case is red at the absent new line.
  - T4's issued case is not among the failures, so it was green.
  - Every red is as item 3 predicts.
- **At H** (rv/n-07, m-02): 10 of 10 passed.
- **M1** (the write guarded by `next !== null`; rv/n-10, m-03): 3 failed (T3, T1, T2). T1 is red at the expected assertion, the Saved line present. Undone; porcelain empty.
- **M4** (the write guarded by `next === null`; rv/n-13, m-04): 1 failed, T4's refused case. It is red at the absent "Recovered" line, the assertion that comes before the "Applied:" assertion (see D2). The issued case stayed green. Undone; porcelain empty.
- **Against item 3's descriptions:**
  - T1 and T2 match: a reopen with a refused first look, then a project record with another filter, issued (T1) or refused (T2).
  - T3 keeps its name and its other assertions. Its last display assertion became the new line, plus no "Applied:" line.
  - T4 has the refused and issued cases as described.
  - All four are in App.recover.test.tsx. The reason given is that App.reopenNotApplied's client mock has no recovery commands. App.reopenNotApplied.test.tsx is unchanged.
  - The responses are typed `OpenProjectResponse` and `RecoverSessionResponse`, which is the real shape.

## 3. F2 to F5, by my own script (rv/n-06, n-08)

| Pair | Old at C1 | Old at H | New at C1 | New at H |
|---|---|---|---|---|
| F2 | 1 | 0 | 0 | 1 |
| F3 | 3 | 0 | 2 | 5 (the branch's two plus the three) |
| F4 (i) | 1 | 0 | 0 | 1 |
| F4 (ii) | 1 | 0 | 0 | 1 |
| F4 (iii) | 1 | 0 | 0 | 1 |
| F5 (with its newlines) | 1 | 0 | 0 | 1 |

The commands.rs diff touches `///` lines only.

**Item 5's new comment words, clause by clause against H:**
- `MarkOrigin` doc: true.
- `notAppliedMark` doc, the writers: `handleReopened`/"project" and `handleRecovered`/"recovery". True.
- `notAppliedMark` doc, "until a map request carrying it is issued, a filter change commits or another open is admitted": `endMarkIssued`, `commitFilterChange` and `handleAdmitted`. True.
- `notAppliedMark` doc, "The ref is read by the issue seams, the state by the panel (`notAppliedToMap`, and `notAppliedOrigin` …)": the JSX derives both from the state. True.
- `commitFilterChange`, "ends the not-applied mark, a reopen's or a Recover's": unconditional `writeMark(null)`. True.
- `handleReopened`, origin "project": true.
- `handleRecovered`'s added sentence:
  - "in both arms each filter step also writes …": true.
  - "or ends it when the step's filter is null or no dataset is open" (`resource === null`): true.
  - "ends as a reopen's does …": true.
  - "so a recovered filter whose request is refused is shown as not applied": true (T2, T3 and T4 refused).
- FilterPanel `notAppliedToMap` and `notAppliedOrigin` docs: true. The panel tests `=== "recovery"`, and the type allows only two values.
- F4 (i) to (iii): true against `handleRecovered`. In (ii) a comma is missing (D1).

## 4. The worker's departures
- **Part AI's intro sentence and the Result log line:** within item 2. Without them the Part's own list of rows would be untrue. Both are true, and the count stays within the Part AI range.
- **The re-indent:** within. Item 2's "line" is the line the Filter section shows, and that is unchanged, as are its element, class and text (n-08).
- **The mutation comments:** within, in the file's RECORDED MUTATION form, except that T4's names an expected failure the test does not report (D2).
- **The worker's reading of the worktree's agent definition:** a read-only look at a tracked file in its own worktree. A departure, not a finding.

## 5. The merge with the round
- C1..H changes exactly 7 files (rv/n-14 run, name-only):
  - frontends/shell/MANUAL-WALKTHROUGH.md
  - frontends/shell/src-tauri/src/commands.rs
  - frontends/shell/src/App.recover.test.tsx
  - frontends/shell/src/App.tsx
  - frontends/shell/src/admission/RefusalBlock.test.tsx
  - frontends/shell/src/filter/FilterPanel.tsx
  - protocol/skp/tests/conformance/fixtures/refusals-any-layer.json
- The README, page.rs, lib.mjs and recover.mjs are untouched, so sections 1 to 4 of my narrow read hold at H as written.
- Section 5:
  - The round touches main's lines only where the ruling ordered: App.tsx's three comments (F4), RefusalBlock.test.tsx's three literals in main's describe (F3), and the fixture (F2).
  - Its MANUAL-WALKTHROUGH hunks are inside Part AI alone, away from main's U10, AF2, AF3a and AG4.
- Nothing the merge composed changes beyond F1's place.
- Section 6's carried Documentation verdict for Part AI no longer covers the intro sentence, AI9 and the log line. I read them here (D3).

## 6. Counts (item 7), `git diff --numstat 2d67f8a9...` (rv/n-14)
- **Shell product** (§2.11's list plus FilterPanel.tsx):
  - At C1: 403 (RecoveryOffer.tsx 250, App.tsx 49, client.ts 24, types.ts 59, surfaceRegistry.ts 13, formatRefusal.ts 8), which matches item 7's "Before".
  - At H: 452 (App.tsx 82, FilterPanel.tsx 16). The round adds +49, within +22 to +72. After 452 is within 425 to 475.
- **Shell tests** (RecoveryOffer.test 276, App.recover.test, client.test 10, surfaceCompleteness.test 10):
  - At C1: 628, which matches.
  - At H: 710. The round adds +82, within +70 to +161. After 710 is within 698 to 789.
- **Small changes:**
  - F2: +2 (0 to +2, at the top).
  - F3: +6 (0 to +6, at the top).
  - F5: +1 (+1 to +5).
  - Part AI: +2 (+1 to +4).
  - None is above its range.
- **Whole**, `git diff --shortstat 2d67f8a9...H`: 51 files changed, 6075 insertions(+), 230 deletions(-), so 6,305 lines.
  - The 51st file, FilterPanel.tsx, is the one Amendment 85 item 7 declared before the code, under the ruling's item 2.
  - 6,305 is below Amendment 80 item 3's stop at 6,566.
  - It is above the 6,060 figure, but so was C1 by the same command (6,163).
  - I did not have the form's own counting script, so the shortstat is the count I record.

## 7. The suites
- tester-h.md: 7 of 8 green.
  - src-tauri `cargo test`: 102 lib, plus `sole_caller_scan`, the host crate with page.rs's tests.
  - `cargo fmt`.
  - `npm run verify` (typecheck, build, inner vitest, scratch-store 23 of 23).
  - vitest: 137 files, 1746 tests.
  - `node --test`: 623 of 623.
  - plan verify and queue check.
  - Red: clippy, with one error in publish.rs alone, as on main.
- ci-h.txt: the push run of Product CI's Rust workspace at H passed on macos-latest, windows-latest and ubuntu-24.04 (`cargo test --workspace`). That covers protocol (fixtures.rs, conformance), kernel and engine. The push runs of Governance CI and Product CI shell are also green.
- The worker's verify-cites, verify-quotes and verify-test-claims passed at H.
- Together these cover everything section 6 required. The PR's own Rust-workspace run was still in progress in ci-h.txt; the push run is the one item 8 names.

## 8. Posture, for the round
- (a) docs/09: changes nothing. No command, capability, data path or stored data is touched. The new line shows the predicate text the panel already shows.
- (b) ADR-019 and ADR-020: change nothing. No control-plane admission or data-plane origin code changed; commands.rs changed only doc lines.
- (c) The page calls: change nothing. No invoke, command or capability changed. The round is display state inside App and FilterPanel.

## Findings
None in Correctness or Evidence. Three in Documentation, each must be fixed before the merge, none blocking. No sentence below is the human's wording, so the worker applies them with no re-gate and the PR body lists them.

**D1. frontends/shell/src/App.tsx, `ApplyFilterDeps.getActiveFilter`'s doc. Documentation.**
- The comma before `handleReopened` is missing. The cause was my own New for F4 (ii); the worker landed it byte for byte.
- Old: "`commitActiveFilter` below reaches) `handleReopened` (the saved filter) and"
- New: "`commitActiveFilter` below reaches), `handleReopened` (the saved filter) and"
- Check: the four writers are at `handleAdmitted`, `commitFilterChange`, `handleReopened` and `handleRecovered`'s `commit`. The change is punctuation only.

**D2. frontends/shell/src/App.recover.test.tsx, the RECORDED MUTATION comment above `a_recovery_that_opens_its_own_data_shows_a_refused_first_look_as_not_applied`. Documentation.**
- The comment names "Applied:" as the expected failure. Under M4 the test fails at its first assertion, the absent recovery line (rv/n-13), and the "Applied:" assertion is not reached.
- Old: "Expected failure: the refused case shows \"Applied:\"."
- New: "Expected failure: no \"Recovered, not applied to the map:\" line (the panel shows \"Applied:\" in its place)."
- Check: with no mark, `notAppliedToMap` is false, so `.filter-active` renders the recovered filter.
- Amendment 85 item 3's prediction stays as recorded; the closing amendment can cite n-13's observation.

**D3. frontends/shell/MANUAL-WALKTHROUGH.md, Part AI row AI9. Documentation.**
- The row lists the line's end as "another dataset is opened". `handleAdmitted` ends the mark on every admitted open, including the same file again and a project (`handleReopened` runs it first), so an operator can reach the line's end outside the "until" list.
- Old: "until a request carrying it is issued, a filter change is made or another dataset is opened."
- New: "until a request carrying it is issued, a filter change is made, or a data file or a project is opened."
- Check:
  - "issued": `endMarkIssued` at both seams.
  - "filter change": `commitFilterChange`.
  - "data file or project opened": `handleAdmitted`, reached by an open, a reopen and a Recover that opens its own data.

## Files
- **Read:** everything in ref/ (form.md: §2.11, Amendment 80 items 1 to 3, Amendment 21 item 2's figure, the R-S13 and R-S14 cites; tester-c1.md: its head only).
- **By git at C1, T and H:**
  - App.tsx: the mark, `commitFilterChange`, `handleAdmitted`, `handleReopened`, `handleRecovered`, both issue seams, both first looks, the FilterPanel props.
  - FilterPanel.tsx: the diff.
  - App.recover.test.tsx: whole at H.
  - The C1..H diffs of the round's other four files.
  - Grep lines of e2e/*.mjs (none touches the recovered display) and of KNOWN-LIMITATIONS item 76's heading.
- **My files** in D:/wt-data/recov-rv85-1211/rv:
  - n-01: the C1..H diff of App.tsx and FilterPanel.tsx
  - n-02: App.tsx at H
  - n-03: the C1..T diff
  - n-04: App.recover.test.tsx at H
  - n-05: vitest at T
  - n-06: the counting script
  - n-07: vitest at H
  - n-08: the counts
  - n-09: the mentions of the mark
  - n-10: vitest under M1
  - n-11: the diffs of the other files
  - n-12: the e2e grep
  - n-13: vitest under M4
  - n-14: numstat and shortstat
  - m-01 to m-04: the hold files
- **Paths needed and not given:** the form's own counting script (Amendment 85 item 7 asks me to record "the form's own count"). I recorded the shortstat instead.
- **Departures:**
  1. I checked out T, and later returned to the branch, in the same Bash call as the rev-parse and status checks.
  2. The undo of M4 ran in the same Bash call as reading M4's log, as one restore command followed by the porcelain check. The undo of M1 was a call of its own.
  3. n-06 also checked the panel lines and grepped the strings, beyond the F2 to F5 counts.
  4. I read form.md's Amendment 80 and the e2e grep beyond the brief's steps. All of it was read-only.

REPORT PATH: state/consults/gates/2026-12-11-b2-piece-1c-step-3-recovery-offer-amendment-85-round-reviewer.md

No call was refused.
