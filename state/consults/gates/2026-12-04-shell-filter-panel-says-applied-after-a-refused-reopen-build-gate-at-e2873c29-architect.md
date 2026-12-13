# shell-filter-panel-says-applied-after-a-refused-reopen: the build gate at e2873c29, the architect (PASS WITH NOTES)

*The architect's build gate (the form's §10 item 3, `governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md`), attempt 1, at the branch head e2873c296a48d0a652b08e8da073f4f6683c8858 read in the worktree, with main's records read at b0323952 in a detached read checkout and the worker's report read as it returned (`state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-worker-report.md`, filed since). Filed by the custodian from the architect's final message, below the rule, byte for byte with the two-space indent the harness adds removed (20199 bytes, sha256 a308ef0334c4b3e59605646d9d1be22b3d15760137ee8fb773876c58d399a386). It was dispatched as logged at 2026-12-04T04:05:38Z, and its message was received before 2026-12-04T04:13:38Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T04:05:34.197Z to 2026-12-04T04:12:13.395Z, 101 on claude-opus-5-5; its calls: Read 80, Grep 50, Glob 8, SubagentHandback 1; none names the main checkout. ADV-2026-12-04-11 was ruled on its findings as the custodian quoted them, before this filing, and rules them. Nothing is changed or masked.*

---

PASS WITH NOTES. Reviewed cut/shell-filter-panel-says-applied-after-a-refused-reopen @ e2873c296a48d0a652b08e8da073f4f6683c8858. The branch name is taken from the worker's report. Main was read at b03239523a465abfd7437e179ca30e91ba0b374a (D:/wt/read-1204a).

Nothing is open under Correctness or Evidence. There are three Documentation findings (D-1 to D-3). Each is words or record only and must be fixed before the merge. None is the human's wording. Nothing goes to the human.

## Check 1: §2 as amended, by the diff

**Where the mark is set.** Only `handleReopened` sets it, after its branch, in the same turn. It sets it only when `activeFilterRef.current` is not null, so neither "no saved filter" nor "cards with none enabled" gives a mark. The marked object is the ref's object in both branches: the `combineClauses` result in the card branch, and the one shared object in the filter-only branch.

**Where the mark is cleared.** By grep over the non-test sources, `writeMark(null)` and `endMarkIssued` are called only at:
- `commitFilterChange` (unconditional);
- `handleAdmitted` (unconditional, before `handleReopened` sets the mark);
- the baseline seam: `issueViewportQuery`'s `.then`, inside its existing `forThisEffect` guard, on `issued`;
- the candidate wrapper `reissue`, on `issued` and with `admitted.dataset === admittedDatasetRef.current`.

`endMarkIssued` clears only when the request's filter is the marked object (`===`) and the dataset is the mark's. There is no other writer.

**The wrapper.** It calls `session.reissueUnrestricted(bbox, filter)` once, with the same arguments, synchronously. It attaches `.then(clear, () => {})` to that promise and returns the same promise. So no request, filter argument or call order changes, and a rejection reaches the caller unchanged. Only the microtask order of the handlers moves (the clear runs before the caller's handler), and nothing observable depends on it. It is bound at `issueQueryRef` and at the candidate first look. The `[admitted]` effect's deps stay `[admitted]`, and `endMarkIssued` and `writeMark` are `useCallback`-stable.

**FilterPanel.** The new prop is `notAppliedToMap`. App passes it `notAppliedMark !== null && notAppliedMark.dataset === admitted.dataset`. The rendered line is the ADV-2026-12-04-05 item 3 string with `{appliedFilter.predicate}`. The ruling's string, verbatim: "Saved with the project, not applied to the map: {predicate}". The JSX text matches it byte for byte up to the placeholder.
- `.filter-active`'s text ("Applied: " plus the predicate) is unchanged.
- The two lines are exclusive branches of one ternary.

**CSS.** The only change is the shared selector `.filter-active, .filter-not-applied` on the existing rule. The declarations are unchanged.

**More or less than §2.** There is nothing less. The only extras are doc lines for the new code:
- the mark's own doc;
- `endMarkIssued`'s doc;
- a clause added to `commitFilterChange`'s doc ("It also ends the reopen's mark"), which is true of both readings of "It";
- a clause added to `handleReopened`'s doc.

All are comment lines. D-1 covers one clause in them.

## Check 2: §9, block on sight

No item is met:
- No request, filter argument or order changes.
- Nothing writes the cards or the save.
- The mark is App state and ref only. It is not in the workspace, the step queue, the history or the file.
- The six paths are all under `frontends/shell/src` or `frontends/shell/e2e`. No `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path is touched.
- `reopenApply` and `openProject.ts` are not in the diff.
- The only new string the operator sees is the ruling's.
- `.filter-active`'s text is unchanged.
- `App.reopen.test.tsx` (T-8) is not in the diff.
- No left-out matter is claimed fixed.
- No timer or delay is added.
- Both stand-ins are in the shapes App calls (check 6).

## Check 3: §5's invalidators, at the head

**C5 and C6 are not reachable while a mark stands.**
- `TileViewportStreamManager.onCameraChange` returns `no-frame` while it has no frame.
- `establishFrameFromExtent` is called only from `issueUntiledQuery`'s terminal handler, which needs a minted (issued) look.
- In this session, every issued untiled look either carried the marked object, so the wrapper cleared the mark, or was an Apply, Clear or card-change request whose issued outcome commits through `applyFilterWith`. The commit is guarded on the same admission, and `commitFilterChange` clears the mark.
- A reopen builds a new session with no frame.

**No other writer.**
- The writers of `activeFilterRef` are `commitFilterChange`, `handleAdmitted` (null, through `admitAndResetStaleUiState`'s setter) and `handleReopened`'s two branches. The `makeDebouncedViewportQuery` binding only reads it.
- The writers of the view's filter are the `filter.apply` and `filter.clauses.set` dispatches (in `commitFilterChange` and `handleReopened`) and `workspaceState.ts`'s `admit` (null). The other `view.transition` dispatches (`transit`, `handleStyleChange`) carry no filter transition.
- All of these are §0's writers as amended.

**Requests and order:** unchanged (check 1).

**T-8:** untouched.

## Check 4: the comment above `activeFilterRef` (Amendment 5's pair 10a; ADV-2026-12-04-08)

Each clause is true by the code, and I checked each place myself:
- **"read by the issue sites that carry the ref's filter".** The list (both first looks, the baseline debounced pan, `applyFilter`'s recovery and the two dev hooks' recoveries, Colour by's refill) is every read of the ref:
  - `issueViewportQuery(null, null, activeFilterRef.current)`;
  - `reissue(null, activeFilterRef.current)`;
  - `makeDebouncedViewportQuery`'s closure;
  - `getActiveFilter` in `applyFilterWith` and in both `queryWithFilter` hooks;
  - the refill effect's `attempt`.
- **The own request of an Apply, a Clear or a card change.** It carries its new filter (`applyFilter`'s primary `requestViewport(null, newFilter)`). That filter reaches the ref through `commitFilterChange` only on `issued` (`deps.commitActiveFilter` leads to `commitActiveFilter`, or to `changeClauses`' commit).
- **The candidate tile requests and the fit-view plan.** They carry the session's `currentFilter`: `handleViewportChange` calls `onCameraChange(bbox, currentFilter)`, and the fit-view plan calls `handleViewportChange`. `currentFilter` is written only by `reissueUnrestricted` (`currentFilter = filter`). This also answers the attempt-3 F1-3 note to the build gates: the comment does not say that tile requests read the ref.
- **The Table tab's first scope and Colour by's wait read the view's filter.** App passes `viewFilter={activeFilter}` and `filter={activeFilter}`. `TableTab`'s effect calls `source.start(viewFilter)`, and `categoryCases.waitForFirstScope` calls `source.start(filter)`.
- **The ref's writers are three.** True, as in check 3. "before any request carries it" holds: `handleReopened` writes the ref before the `[admitted]` effect's first look.

**The design quotation.** The two opening lines, with the quoted design sentence, are byte-identical to the base (`App.tsx`, the `activeFilterRef` declaration's comment, at both checkouts). The last three lines are unchanged.

**Comment lines only.** Within the block, only comment lines changed. The `activeFilterRef` declaration is unchanged. The mark's declarations are new code placed after that declaration, outside the comment block. I read them together, as attempt 3's N1 asked: the mark's doc is true except for the clause in D-1.

No clause is untrue, so there is no Old or New for the advisor.

## Check 5: the two doc comments

**`applyFilter`.** The worker took F3's words whole. Each clause holds:
- the ref is written before any request;
- the recovery sends `deps.getActiveFilter()`;
- that request can be refused;
- the inner `catch` logs `filter-recovery-failed` for any rejection.

"Last successfully-issued" is qualified by the reopen case. Nothing claims a change to what the recovery does. "design item 3's own claim" stays a reference. The log text is unchanged.

**`ApplyFilterDeps.getActiveFilter`.** It names `handleAdmitted` (null), `commitFilterChange` (reached through the deps' `commitActiveFilter` after an issued Apply, Clear or card change) and `handleReopened`, and says that after a reopen the ref can hold a filter no request has issued. That is true and meets pair 4b.

Only comment lines changed in that region. No clause is untrue.

## Check 6: the tests against §4

**Names and assertions.** T-R1 to T-R6 are present under the form's names; T-R6 carries 9a's name. Each drives the real `App`, `AdmissionPanel` (`.admission-open-project`), `FilterPanel` (`.filter-predicate`, `.filter-apply`, `.filter-clear`), `ClauseCards` (`.clause-switch`) and `CommandBar` (`.command-input`, for T-R6's added card). Each asserts what its row (as amended) says:
- **T-R1:** both branches, plus "none enabled" showing neither line.
- **T-R2:** both branches.
- **T-R3:** both arms and both branches, in flight and then issued.
- **T-R4:** candidate arm; Clear, Apply and switch-off.
- **T-R5:** both arms, issued and refused recoveries, and the log entry.
- **T-R6:** the issued first look, the same-text Apply (with `.not.toBe` on the first look's filter), and the added card's combination.

**Identity** is read with `toBe` (T-R5's recovery filter in both cases, and T-R6's).

**Stand-ins.**
- Baseline: `requestViewport(bbox, bboxCrs, nowMs, filter)`, as `issueViewportQuery` calls it.
- Candidate: the session object with `manager`, `onViewportChanged`, `cancelPendingViewportChange` (what `makeCandidateViewportDispatcher` calls), `reissueUnrestricted(bbox, filter)`, `stop` and `relinquishFill`.
- Both are shapes App calls.

**Departure 1** (the `mocks.logs.length = 0` line in T-R5, added in the change commit):
- It does not weaken T-R5. Without it, the candidate arm counted the baseline arm's log entry, so `toHaveLength(1)` could not pass under any correct build. With it, the assertion is "logged once in this arm", which is the row's meaning.
- The red recorded at commit 1 fell at "the first look refused", which the added line does not affect. So that red holds for the head's text of T-R5. This is by reading; it was not re-observed.
- It does not meet §10 item 2's commit order as written: one test line sits in the change commit. That is a record matter (D-3), not Evidence.

**M3.** The row as written applies both removals together, with the failure "the not-applied line after `issued`". The worker's record meets that. The failure shown is the baseline case, because the loop reaches it first. The candidate wrapper's clearing at the first look is not shown apart, and the row does not ask for it. T-R3's candidate case is green at the head, and nothing but the wrapper could clear there, so the wrapper is proven by elimination. M5 covers the wrapper at `issueQueryRef`.

**E-REFUSED** follows §3's route 1 and §4's row:
- `FOLDER_R` is made with `mk("refused")`, and the fixture is copied in as `parcels.parquet`.
- The panel Apply of `"zone" = 'residential'` is checked as one enabled card.
- `hookSave` answers `asked`.
- Another file is opened, with R's close row waited for.
- The edit is by bytes (a latin1 round trip) and must hit exactly two places, or the step fails by name before the reopen. The edited filter and clause are then read back.
- `hookOpen` answers `admitted`.
- The strip's code must be `skp.filter_unknown_column`.
- `.filter-not-applied` is checked against the string with `"zone_gone" = 'residential'`, and `.filter-active` against null.
- The cards are recorded and not asserted.
- After Clear: neither line, and `capturePixels` non-background > 0.
- It runs after E-CHANGED, and `dropFolders` includes `FOLDER_R`.

The selectors are ones the code renders:
- `.canvas-refusal .admission-refusal-code` is the `viewportRefusal` strip. The other `.canvas-refusal` blocks render no such child, except the session-ended block, which shows only once a session has ended.
- `input.filter-predicate`, `button.filter-apply`, `button.filter-clear`, `.filter-not-applied` and `.filter-active` are all FilterPanel's.

The step has not been run.

**README.** The entry says what E-REFUSED asserts and, under "What it proves not", that the cards are recorded and not asserted and that it does not claim the map shows data before Clear. See D-2 for its provenance line.

No test or record claims more than §4 gives. The worker's M table and its sentence about M3 match what was done.

## Check 7: the posture

Posture (a): changes nothing. I read docs/09 whole. The diff adds no network access, grant, export or publish capability, socket or origin handling, predicate-admission change, telemetry or log line. The mark is App UI state, written nowhere. The new line shows predicate text the Applied line already showed.

Posture (b): changes nothing. Read: ADR-019 head through Context; ADR-020 head through Context. No consumer is admitted, and no ticket, attach or origin path changes. Every request keeps its arguments and order, and the wrapper returns the session's own promise.

Posture (c): changes nothing. The diff adds no `invoke`, no app command, no e2e hook and nothing under `src-tauri/` or `capabilities/`. E-REFUSED uses the existing hooks (`openPath`, `e2eSaveProjectToFolder`, `e2eOpenProjectFolder`, `capturePixels`) and edits its own file from Node.

## Check 8: the class

No ADR, amendment or decision for the human is needed.
- ADR-006: pure presentation. The mark is not recorded, saved or offered as undoable.
- docs/01: principle 7 and "never block the canvas" are kept (nothing awaited, no timer); principle 8 is served.
- docs/02: client UI state in `frontends`.

## Answers to the form gates' notes addressed to the build gates

- **Attempt 3, F1-3's note:** met (check 4, third clause).
- **Attempt 3, N1:** the quotation is kept byte for byte, and the mark sits outside the comment block. Read together (check 4).
- **Reviewer attempt 2** (the claim's Table and Colour by sentence has no test witness): it holds by reading at the head. `TableSource.start` and `categoryCases.waitForFirstScope` are untouched by the diff. Neither reaches the seam, the wrapper, `commitFilterChange` or `handleAdmitted`.
- **Reviewer attempt 1** (`dropFolders` must list `FOLDER_R`): it does. B2 (the baseline pan) routes through `issueViewportQuery`, so it rests on the B1 seam that T-R3 tests. B2 is in the dev-gated baseline arm.

## Findings

**D-1. Documentation; words only; not the human's wording; must-fix before the merge.**

Three new doc clauses say the mark lasts "until a map request carrying it is issued or a filter change commits". `handleAdmitted`'s `writeMark(null)` also ends it at every later open. For a reopen, a new mark is then written for the new dataset alone, and the panel's prop compares datasets. So each "until" omits a third end.

1. In `frontend/shell/src/App.tsx`, the mark's doc. Old (verbatim, once in the file): `issued or a filter change commits. UI state of App alone`. New: `issued, a filter change commits or another open is admitted (`handleAdmitted`). UI state of App alone`
2. In `frontends/shell/src/App.tsx`, `handleReopened`'s doc. Old (verbatim, once): `is issued or a filter change commits. The saved view`. New: `is issued, a filter change commits or another open is admitted. The saved view`
3. In `frontends/shell/src/filter/FilterPanel.tsx`, the `notAppliedToMap` doc. Old (verbatim, once): `until a map request carrying it is issued or a filter change commits. While it is true and`. New: `until a map request carrying it is issued, a filter change commits or another open is admitted. While it is true and`

Clause check: `handleAdmitted` (every open, and first inside `handleReopened`) calls `writeMark(null)`. The prop is false unless `notAppliedMark.dataset === admitted.dataset`. The other two ends are as checked in check 1.

Sizes after the fix: App.tsx 64 of 70; FilterPanel.tsx 18 of 25.

**D-2. Documentation; words only; not the human's wording (the entry's own italic line says so); must-fix before the merge.**

The Reopen entry's provenance line in `frontends/shell/e2e/README.md` still says the entry follows only the B2-1C form's Amendment 54 item 9. E-REFUSED follows this piece's form.

Old (verbatim, once in the file): `Amendment 54 item 9 (E-REOPEN R1 to R9 and E-CHANGED), and its sentences`

New: `Amendment 54 item 9 (E-REOPEN R1 to R9 and E-CHANGED), its E-REFUSED step follows `governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md` §3 and §4, and its sentences`

Clause check: `stepRefused`'s doc in `reopen.mjs` names that form's §3 route 1, and §4's E-REFUSED row is the step. README after the fix: 6 of 8.

**D-3. Documentation (record); no code words; must-fix before the merge.**

Departure 1 (one T-R5 line in the change commit, 192a8691) departs from §10 item 2's commit order as written. The PR body and the closing amendment must name it, by reference to the worker's report once that report is filed. They must not restate it, under the record cap. Evidence is unaffected (check 6).

**Notes, not findings:**
- The three pre-existing lines that close the `activeFilterRef` comment ("the same split `canvasRef`/nothing-else …") now follow a different sentence and read loosely. They are unchanged and outside the bullet's terms.
- The baseline arm reaches the operator only through the dev-gated switch (the default arm is `"candidate"`), so E-REFUSED covers the shipped arm.

## Files read

D:/wt/fpanel (at e2873c29):
- frontends/shell/src/App.tsx (`makeCandidateViewportDispatcher`; `admitAndResetStaleUiState`'s null write, by grep; `requestViewportWithSingleRetry`; `ApplyFilterDeps`; `applyFilter`; `makeDebouncedViewportQuery`; the ref declarations, the mark and `commitFilterChange` through `handleReopened`; `reportViewportOutcome`'s head; the `[admitted]` effect's candidate and baseline branches; `transit` through `handleStyleChange`; the Colour by refill; `changeClauses`; `handleSaveProject`'s head; the FilterPanel JSX; the strip JSX; greps for `activeFilterRef`, the mark, `view.transition`, the filter transitions, `viewFilter`, `activeFilter`, the effect deps and the `.canvas-refusal` places)
- frontends/shell/src/filter/FilterPanel.tsx (whole)
- frontends/shell/src/styles.css (grep)
- frontends/shell/src/App.reopenNotApplied.test.tsx (whole)
- frontends/shell/e2e/reopen.mjs (head; `dropFolders`; `expectCards`, `sendCondition`, `readConsole`; `stepR9` to `main`; greps)
- frontends/shell/e2e/README.md (the Reopen entry; grep)
- frontends/shell/src/residency/candidateArmSession.ts (`reissueUnrestricted`; `handleViewportChange`; the fit-view plan; greps for `currentFilter` and the frame)
- frontends/shell/src/streaming/tileViewportStreamManager.ts (grep, `no-frame`)
- frontends/shell/src/residency/residencyArm.ts (grep, the default)
- greps of frontends/shell/src non-test sources (`source.start`, `waitForFirstScope`, filter writers)

D:/wt/read-1204a (at b0323952):
- governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md (whole)
- state/directives/: the ADV-2026-12-04-01, -02, -05, -07 and -08 rulings, and ADV-2026-11-29-06 (each read whole)
- state/consults/gates/: the form-gate reports -architect.md, -architect-attempt-2.md, -architect-attempt-3.md, -reviewer.md and -reviewer-attempt-2.md (whole)
- frontends/shell/src/App.tsx (the same regions at the base); frontends/shell/src/filter/FilterPanel.tsx; frontends/shell/src/styles.css (grep); frontends/shell/e2e/README.md (the Reopen entry)
- docs/09_Security_and_Privacy.md (whole); docs/adr/ADR-019 and ADR-020 (heads through Context); docs/01_Principles.md (principles and derived rules, by grep); docs/02_Architecture.md (grep); docs/adr/ADR-006 (grep)

D:/wt-data/fpanel/ref/build-worker-report-as-returned-not-yet-filed.md (whole).

Not read: the worker's earlier read, since no claim here rests on it; docs/README.md. No tool call was refused. I ran nothing, wrote no file, used no git and read nothing under the main checkout.
