# shell-filter-panel-says-applied-after-a-refused-reopen: the form gate, the reviewer, attempt 2 (PASS WITH NOTES)

*The reviewer's form gate on the full form (`governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md`), attempt 2, read at main 263a5a33 in a detached read checkout, on the form's Amendment 3 (ADV-2026-12-04-05 item 9); the other gate ran beside it, and neither saw the other. Filed by the custodian from the reviewer's final message, below the rule, byte for byte with the two-space indent the harness adds removed (21230 bytes, sha256 ccfbc79441dc76bee0742d1ac8c335e6b06b0ca882946e404e353f99452cde2e). It was dispatched after the commit logged at 2026-12-04T01:59:34Z, and its message was received before 2026-12-04T02:10:04Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T02:00:15.384Z to 2026-12-04T02:07:54.161Z, 68 on claude-opus-5-5; its calls: Bash 52, Read 26, Grep 4, SubagentHandback 1. 26 of its Bash calls had the main checkout as their working folder, the harness's default for an agent; none names it in its input. Its readings of how its words land are its own and not rulings: ADV-2026-12-04-07 rules them. Nothing is changed or masked.*

---

VERDICT: PASS WITH NOTES — main @ 263a5a33b7d0a12bcd752eb5637de07c00473a9d, attempt 2. No Correctness or Evidence finding. I have four Documentation findings, D-6 to D-9. All four are words only and must be fixed before the merge.

I checked the checkout first. HEAD of D:/wt/read-1204a is 263a5a33b7d0a12bcd752eb5637de07c00473a9d. `git diff --stat b1b9c9ce… HEAD -- frontends kernel engine protocol renderer docs` is empty, so every b1b9c9ce cite reads the same at HEAD.

## 1. The carried words, by script

`node D:/wt-data/fp-formgate-rev2/r2-01.mjs D:/wt/read-1204a` takes each Old and New from below each report's rule, and the two fences from ADV-2026-12-04-05's file. It compares them with Amendment 3's 24 fences using strict `===`. It counts each Old in the form above Amendment 3, and again with its last byte replaced by BEL as a tampered control. Output, verbatim:

```
ADV-05 fences: 2 ; Amendment 3 pair fences: 24 ; expected: 24
2a Old (F1 1): byte-identical=true (146 B); count above A3=1; count in whole form=2; tampered control=0
2a New (F1 1): byte-identical=true (368 B)
2b Old (F1 2): byte-identical=true (97 B); count above A3=1; count in whole form=2; tampered control=0
2b New (F1 2): byte-identical=true (107 B)
2c Old (F1 3): byte-identical=true (155 B); count above A3=1; count in whole form=3; tampered control=0
2c New (F1 3 + ADV-05 item 2 fence): byte-identical=true (853 B)
3 Old (form §2.3 fence): byte-identical=true (48 B); count above A3=1; count in whole form=2; tampered control=0
3 New (ADV-05 item 3 fence): byte-identical=true (59 B)
4a Old (F3): byte-identical=true (182 B); count above A3=1; count in whole form=2; tampered control=0
4a New (F3): byte-identical=true (1100 B)
4b Old (C-1): byte-identical=true (80 B); count above A3=1; count in whole form=3; tampered control=0
4b New (C-1): byte-identical=true (508 B)
5 Old (F2): byte-identical=true (85 B); count above A3=1; count in whole form=2; tampered control=0
5 New (F2): byte-identical=true (142 B)
6a Old (F4): byte-identical=true (140 B); count above A3=1; count in whole form=3; tampered control=0
6a New (F4): byte-identical=true (373 B)
6b Old (D-1): byte-identical=true (130 B); count above A3=1; count in whole form=2; tampered control=0
6b New (D-1): byte-identical=true (372 B)
6c Old (D-3): byte-identical=true (73 B); count above A3=1; count in whole form=2; tampered control=0
6c New (D-3): byte-identical=true (183 B)
6d Old (D-4 1): byte-identical=true (87 B); count above A3=1; count in whole form=2; tampered control=0
6d New (D-4 1): byte-identical=true (109 B)
6e Old (D-4 2): byte-identical=true (97 B); count above A3=1; count in whole form=2; tampered control=0
6e New (D-4 2): byte-identical=true (139 B)
2c New ends with ADV-05 item 2 fence: true ; fence starts with a space: true
ADV-01 item 4 fence === §2.3 string: true
mismatches: 0
```

- Every pair is byte-identical to its source.
- Pair 2c's New is F1's third New followed by the advisor's fence. The fence carries its own leading space, so the join needs no added byte.
- Pair 3's Old is §2.3's fence, which equals ADV-2026-12-04-01 item 4's fence. Pair 3's New is ADV-2026-12-04-05 item 3's fence.
- Those two are the only changes from the reports.
- Each Old stands once above Amendment 3. The larger whole-form counts are the amendment's own copies, and 4b's and 2c's third copy sits inside a New.
- D-4's figures are filled in Amendment 3 item 6's prose, not inside the 6d and 6e New, which stay byte-identical to the report. Both resolve; see check 6.

`node D:/wt-data/fp-formgate-rev2/r2-02.mjs` then substitutes all 12 pairs, each Old found once, into `D:/wt-data/fp-formgate-rev2/r2-02-out.md` (42942 B). Checks 2 to 5 read that text.

## 2. The string

- **§2.3's fence** with New in place reads `Saved with the project, not applied to the map: {predicate}`. This is ADV-2026-12-04-05 item 3's string, byte-equal by r2-01.
- **The source line still names the old ruling.** §2.3 still says the string is "verbatim, byte-copied from" ADV-2026-12-04-01's file, line 22. The form's header also still says "The one verbatim span is item 4's string". By `git show b1b9c9ce:<that file> | sed -n 22p` and by r2-03, line 22 reads the old string, which is no longer equal to the fence. Amendment 3 item 3 moves the source in prose, but the in-place line does not; see D-6.
- **T-R1 to T-R6** state no literal text. Their expected text is "the string with the saved predicate" (T-R1; T-R2 is "As T-R1"), so it follows §2.3. T-R3 to T-R6's "Applied: " texts are `.filter-active`'s, which is unchanged.
- **E-REFUSED:** `.filter-not-applied` reads "the string with" `"zone_gone" = 'residential'`, so it follows.
- **The P6 row:** §10 item 8 says "item 4's string", and Amendment 1 item 2 says "the string as ADV-2026-12-04-01 item 4 has it". Both follow through ADV-2026-12-04-05 item 3, which replaces that item's fence, and through Amendment 3 item 3.
- **§10** carries no literal text.
- **FilterPanel.tsx, the component's render:** the Applied line at HEAD is, verbatim, `{appliedFilter && <p className="filter-active">Applied: {appliedFilter.predicate}</p>}`. So `{predicate}` is still `appliedFilter.predicate`, as §2.3 says.

## 3. Tests and mutations, New in place

- **T-R1, T-R2:** red on main, because no `.filter-not-applied` exists there, and green on a correct fix, in both `handleReopened` branches. M1 fails at `.filter-active` present. M2 fails at `.filter-not-applied` null.
- **T-R3:** red on main, because a first look in flight shows Applied. Green after. M3 fails because the not-applied line remains after `issued`.
- **T-R4:** green on both. M4 fails in the Apply case.
- **T-R5:** red on main in case 2, green after. The recovery's filter is `deps.getActiveFilter()`, which is `activeFilterRef.current` (`applyFilter`'s catch; `applyFilterWith`), so `toBe` holds. M5 fails in candidate case 1: no commit runs after a refused Apply, so only the wrapper could clear. F4's words keep the promise shape `issueViewportQuery` has (it returns the manager's promise, with a `.then(…, () => {})` beside it).
- **T-R6, card case by D-3's words.** The case is green on main, where Applied always shows, and green on a correct fix. Under M6 it fails at an assertion. The chain is as follows:
  - `changeClauses({kind:"add"})` (the bar's `onAddClause`) calls `proposeClauseChange`, whose `propose` sets `filter: combineClauses(next)`.
  - That filter goes to `applyFilterWith(filter, (f) => commitFilterChange(f, {action:"filter.clauses.set", …}))`.
  - `combineClauses` returns a new object on every call, so the committed filter `!==` the mark.
  - Under M6 the mark stays. The panel then shows the not-applied line with the reducer's own `combineClauses` predicate, and the test's "no not-applied line" and "Applied: " + combination assertions fail.
  - `clausePendingRef` is false while the first look is held, so the change is not `busy`.
  - The filter-only branch also has one card, because `filter.apply` in `applyViewTransition` gives one card. So "a second card added through the bar" works in either branch.
- **The narrowed claim.** No test asserts more than the claim. Every test drives map requests only. `tableShown` starts `false` and is set only by the layout, so no unit test mounts a Table start.
  - The claim's second sentence (a Table or Colour by request's issued outcome changes neither line) has no test witness. It holds by reading:
    - `TableSource.start` writes only its own snapshot.
    - `StylePanel.applyColourBy` dispatches style only.
    - Neither reaches the seam, the wrapper, `commitFilterChange` or `handleAdmitted`, the only clearing places in §2.5.
  - I report it as a note, not a finding.
- **D-1:** the New names the `vi.mock` blocks for `./skp/client`, `./skp/dialog`, `./diagnostics/log`, `./skp/events` and `./canvas/WorkingCanvas`. Those are 5 of `App.reopen.test.tsx`'s 6 `vi.mock` calls (grep). It excludes `./streaming/viewportStreamManager`. Yes, the span excludes it.

## 4. The claim against the request sites

I grepped the non-test sources under frontends/shell/src for `activeFilterRef.current`, `getActiveFilter()`, `currentFilter`, `activeFilter`, `view.filter`, `bound.filter`, `filterAsApplied`, `viewFilter` and `filterRef.current`.

**Map requests, each in §2.4's table:**
- `applyFilter`'s recovery: B3, C2, and B4 and C3 through the two hooks.
- `makeDebouncedViewportQuery`: B2.
- The `[admitted]` first look: B1. The candidate first look: C1.
- The Colour-by refill: B5 and C4.
- `candidateArmSession` `handleViewportChange` calling `onCameraChange(bbox, currentFilter)`: C5, with C6 through the fit-view plan.
- `currentFilter` is set in `reissueUnrestricted`, which is C1 and C2's filter. `tileViewportStreamManager`'s `currentFilter` lies inside C5's chain.

**Sites that read the view's filter, each named in §2.4's note:**
- `TableTab`'s effect, `source.start(viewFilter)`.
- `StylePanel` `applyColourBy`, through `waitForFirstScope`.
- `resolveScope`'s `filterAsApplied: bound.filter`, where `bound` is `state.views[view]`.

**Other readers, which send no request:** `FeaturePanel` `facts.filterApplied`, `PublishPanel` `filterActive`, `secondScope` and the `appliedFilter` prop. No site is missing.

**Other lines that still say "a request" against the narrowed claim:**
- §5 Falsification, first bullet: see D-7.
- T-R6's test name: see D-8.
- §2.6, first bullet, "has not been sent": see D-9.

The rest hold, because they speak of the ref's or the map's own requests:
- §0 (before any request is sent).
- §1 (It sends no request; "until such an outcome").
- §2.4's heading (the ref's filter).
- §2.8 and §9 (every request unchanged).
- §5's predictions ("follows an issued request") and its invalidators.

## 5. The doc comments

They agree on the ref's writers.
- F3 names `commitFilterChange` (for a card change), `handleAdmitted` and `handleReopened` as the writers other than `commitActiveFilter`.
- C-1 names `handleAdmitted`, `commitFilterChange` and `handleReopened`.
- By the code, the only assignments are:
  - in `commitFilterChange`, which `commitActiveFilter` calls;
  - in `handleAdmitted`'s `setActiveFilter` setter, which writes null;
  - in `handleReopened`'s two branches.
- The two lists differ only in whether `commitActiveFilter` is counted beside the function it calls. Both are true.

Each clause is true at HEAD:
- `handleReopened` writes the ref before the `[admitted]` effect's first look.
- The recovery reads `getActiveFilter()`.
- The ref changes otherwise only at the three places.
- `applyFilter`'s inner catch logs `filter-recovery-failed` for any rejection.
- A fresh open leaves the ref null, so the exception applies to a reopen only.
- "The rest of the sentence stays" leaves a clause that is true.
- C-1's parenthetical is a paraphrase of `ApplyFilterDeps.getActiveFilter`'s doc, which reads in part, verbatim: "since this ref is only ever written by". It is accurately rendered.
- F3's clause "until a request carrying that filter is issued" is an until-bound and claims nothing after the event, so a Table request does not make it untrue.

Observation, not a finding, with no words given: the comment above `activeFilterRef`'s declaration in `App`, outside §2.6's regions, says the ref is "what every issue site actually reads" (verbatim span). The Table's start reads the view's filter. That was already so at the base and this piece does not touch it. Changing it would add scope, which is the advisor's call.

## 6. The runs and ceilings

**Bounds:**
- Debug build: 45 minutes.
- Each mutation's focused vitest: 10 minutes.
- The focused run that records the tests' red: 10 minutes (Amendment 3 item 6; §4's New resolves "the bound the advisor names" to it).
- The `reopen`, `filter-panel`, `command-bar` and `project` suites: 20 minutes each. `regression`: 15. The full vitest: 10. All from Amendment 2.
- The M1 `reopen` run: @@BOUND-reopen, which is 20 minutes (6d's New and Amendment 2).

Every named run now has a bound. E-REFUSED's in-suite step timeout ("the step's bound", `runStep`'s `timeoutMs`) has no figure in the form, and it sits inside the 20-minute run bound.

**Ceilings:** 70 + 25 + 3 + 600 + 90 + 8 + 6 = 802, so @@CEIL-TOTAL 802 equals the sum, with @@CEIL-UNIT 600. The P6 row (1 row, the custodian's, on main) is outside the branch total. @@CEIL-PATHS is 8, which matches the eight paths.

**Whether any looks short:** no ceiling looks short. For the reopen bound I cannot say, because no wall time is filed for that suite on main's tree. One note: `reopen.mjs`'s own fail-loud deadline also defaults to 1200000 ms, so the series bound and the suite's own deadline strike at about the same time.

## 7. Posture

Posture (a): changes nothing. I read docs/09 whole. The piece adds no network access, grant, export or publish capability, socket or origin handling, predicate-admission change or telemetry. The mark is UI state written nowhere, and the new line shows only predicate text the Applied line already shows.
Posture (b): changes nothing. I read ADR-019 whole, and ADR-020 from its head through "If rejected", with Amendment 1 and the corrigendum by heading and grep only. No ticket, mint, redemption, origin or consumer changes. Every request keeps its filter argument and order (§2.8, §9), and the candidate wrapper returns the session's own promise.
Posture (c): changes nothing. The piece touches no `src-tauri/` path, adds no `#[tauri::command]` and no E2E hook, and `capabilities/default.json` (core, opener and dialog defaults) is untouched. E-REFUSED uses existing hooks (`e2eSaveProjectToFolder` is in `e2e-test-surface.ts` and `App.tsx`) and edits its own file from Node.

## Findings

No ruled clause was found untrue. The form is the architect's and the custodian's wording, not the human's, so under AUTONOMY §31 each New lands by amendment, and the PR body lists them. Each Old below is byte-copied from the form, and r2-03 counted each in the whole form, Amendment 3 included: every count is 1, and every tampered control is 0.

**D-6. Documentation; words only; must-fix before the merge.**
- **Evidence:** with Amendment 3's New in place, §2.3's fence is ADV-2026-12-04-05 item 3's string. The line above the fence still says it is byte-copied from ADV-2026-12-04-01's file at line 22, which reads the old string (r2-03: `ADV-01 line 22 === new string: false`). The header still names "item 4's string" as the one verbatim span. Amendment 3 item 3 says in prose that the source moved, but the verbatim claim in place does not match its named source byte for byte.
- **Old (a), count 1:** `The one verbatim span is item 4's string, which §2.3 places.`
- **New (a):** `The one verbatim span is ADV-2026-12-04-05 item 3's string, which §2.3 places.`
- **Old (b), count 1:** ``Its text is the ruling's string (verbatim, byte-copied from `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-01-the-filter-panel-node-class-a-change-a-its-not-applied-line-the-form-drafted-now-for-both-form-gates.md:22`):``
- **New (b):** `Its text is the ruling's string (verbatim, byte-copied from the fence of ADV-2026-12-04-05 item 3, which replaces the fence of ADV-2026-12-04-01 item 4):`
- **Clause check:** the fence equals ADV-2026-12-04-05's item 3 fence (r2-01, pair 3 New). The New cites the ruling by id and item, with no line.

**D-7. Documentation; words only; must-fix before the merge.**
- **Evidence:** §5's falsification still tests "no request carrying X", while the claim (pair 2a) now speaks of map requests. A state where Applied X shows after only a Table request carrying X was issued would break the claim but not this falsification. By the design that state is unreachable, so this is a matter of words.
- **Old, count 1:** `shows "Applied: X" when no request carrying X was issued in this admission.`
- **New:** `shows "Applied: X" when no map request (§1) carrying X was issued in this admission.`
- **Clause check:** the witnesses are unchanged, and each drives map requests only.

**D-8. Documentation (a test name); words only; must-fix before the merge.**
- **Evidence:** T-R6's name states the mirror for every request. By design, and by ADV-2026-12-04-05 item 3's reason, a Table request can be issued while the line stands.
- **Old, count 1:** `the falsification's mirror: no filter whose request was issued shows the not-applied line"`
- **New:** `the falsification's mirror: no filter whose map request was issued shows the not-applied line"`
- **Clause check:** every T-R6 case issues a map request: the first look, an Apply, or a bar card change.

**D-9. Documentation (the form's direction for the new prop's doc, whose words are the worker's under ADV-2026-12-04-01 item 6); words only; must-fix before the merge.**
- **Evidence:** §2.6's first bullet says the panel shows Applied "unless the new prop says it has not been sent". The prop is true while the mark stands (§2.2). The mark also stands after the first look was sent and is still in flight, or was refused, superseded or stopped (§2.5 (a): only an issued outcome clears it; T-R1 to T-R3). So "has not been sent" would be untrue in the doc it directs.
- **Old, count 1:** `which the panel shows as Applied unless the new prop says it has not been sent.`
- **New:** `which the panel shows as Applied unless the new prop says that no map request (§1) carrying it has been issued in this admission.`
- **Clause check:**
  - Every map request reads the ref, which is the marked object, or carries an Apply's or card change's new object, whose issued outcome clears the mark through `commitFilterChange`. So while the mark stands, no map request carrying the view's filter has been issued.
  - `handleAdmitted` clears the mark at each admission ("in this admission").
  - C5 and C6 cannot run while the mark stands (§2.4; an invalidator otherwise).

## Files read (all under D:/wt/read-1204a/)

- The form, whole (Read).
- `state/directives/`: the ADV-2026-12-04-05 file, whole; the ADV-2026-12-04-01 file, lines 1 to 40 (items 1 to 8) and line 22 at HEAD and at b1b9c9ce. I did not reread ADV-2026-12-04-02 item 1 or ADV-2026-12-04-03 items 2 and 4 in their files. I read them as Amendments 1 to 3 carry them.
- `state/consults/gates/`: both attempt-1 reports, whole.
- frontends/shell/src/App.tsx, in parts:
  - `admitAndResetStaleUiState`;
  - `ApplyFilterDeps` and `applyFilter`;
  - `commitFilterChange` through `handleReopened`;
  - the `activeFilterRef` declaration;
  - the candidate `issueQueryRef` and first look;
  - `issueViewportQuery`;
  - the `[admitted]` effect's first-look comment;
  - `changeClauses`;
  - the FeaturePanel, PublishPanel and TableTab JSX.
- filter/FilterPanel.tsx (props and render); table/TableTab.tsx (the start effect); table/tableSource.ts (grep); table/tableScope.ts (`secondScope`); style/StylePanel.tsx (grep).
- workspace/viewTransitions.ts (filter transitions); workspace/filterClauses.ts (`combineClauses`; `proposeClauseChange` by grep); workspace/workspaceState.ts (`admit`); workspace/scope.ts (`resolveScope`).
- residency/candidateArmSession.ts (the fit-view plan; `reissueUnrestricted`'s head); publish/client.ts (grep).
- App.reopen.test.tsx and App.lateResult.test.tsx (`vi.mock` grep).
- frontends/shell/e2e/reopen.mjs (greps; stepR7 to stepChanged).
- docs/09_Security_and_Privacy.md, whole; docs/adr/ADR-019-control-plane-admission-tickets.md, whole; docs/adr/ADR-020-…, lines 1 to 150, plus a grep of the rest.
- frontends/shell/src-tauri/capabilities/default.json; src-tauri/src/commands.rs (grep).

## Commands run (read-only; `git -C` only)

1. rev-parse HEAD; diff --stat b1b9c9ce..HEAD over the five paths (empty); mkdir -p D:/wt-data/fp-formgate-rev2; ls directives and gates. Exit 0.
2. `file` on the form, reports and ruling (UTF-8, LF); git log of the form; sed of ADV-01 lines 1 to 40. Exit 0.
3. `node r2-01.mjs` (check 1). Exit 0.
4. `node r2-02.mjs` (substitution into r2-02-out.md); grep of the result. Exit 0.
5. grep of the ref's writers in App.tsx; grep of `commitActiveFilter`. Exit 0.
6. to 15. sed, grep and awk reads of the sources listed above. Each exit 0, except one: a `sed -n "$((n-6))…"` call failed with a usage error ("unknown option -- 6"), so that sed exited non-zero, though the chain's final echo returned 0. I replaced it with a grep and a Read.
16. `wc -l` of docs/09, ADR-019 and ADR-020. Exit 0.
17. grep of ADR-020's amendment text; grep of the command attributes in src-tauri. Exit 0.
18. grep of `e2eSaveProjectToFolder` and `dropFolders`. Exit 0.
19. `node r2-03.mjs` (the Old counts and ADV-01 line 22 against the new string); `git show b1b9c9ce:<ADV-01 file> | sed -n 22p`. Exit 0.
20. Grep-tool calls: 2, both with no match (patterns for `changeClauses`). Read-tool calls: 14.

Files written, outside any checkout: D:/wt-data/fp-formgate-rev2/r2-01.mjs, r2-02.mjs, r2-02-out.md (r2-02's output) and r2-03.mjs. No build, test, npm, cargo, gh or app was run. No git write was made, and no hook refused a call.

REPORT PATH: state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-form-gate-reviewer-attempt-2.md
