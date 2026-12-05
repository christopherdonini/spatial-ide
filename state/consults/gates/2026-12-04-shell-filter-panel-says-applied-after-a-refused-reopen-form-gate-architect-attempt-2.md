# shell-filter-panel-says-applied-after-a-refused-reopen: the form gate, the architect, attempt 2 (FAIL)

*The architect's form gate on the full form (`governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md`), attempt 2, read at main 263a5a33 in a detached read checkout, on the form's Amendment 3 (ADV-2026-12-04-05 item 9); the other gate ran beside it, and neither saw the other. Filed by the custodian from the architect's final message, below the rule, byte for byte with the two-space indent the harness adds removed (15068 bytes, sha256 9e3dc73d9171a0f16a40e32835fe92f1795c85da80bdba41440588e43a5eabb6). It was dispatched after the commit logged at 2026-12-04T01:59:34Z, and its message was received before 2026-12-04T02:06:59Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T02:00:15.372Z to 2026-12-04T02:06:05.167Z, 81 on claude-opus-5-5; its calls: Glob 8, Read 54, Grep 44, SubagentHandback 1. The one call the script lists as naming the main checkout is its hand-back, whose text says it read nothing there; no read or search names it. Its readings of how its words land are its own and not rulings: ADV-2026-12-04-07 rules them. Nothing is changed or masked.*

---

FAIL, attempt 2. I read main @ 263a5a33b7d0a12bcd752eb5637de07c00473a9d, in the detached read checkout D:/wt/read-1204a. I read the form's cites at this HEAD, as the brief allows.

One finding blocks: F1-2, a Correctness finding that is words only. §4 names T-R6 for the old, wider mirror, and that name would land in the test file. One Documentation finding, F2-2, is must-fix before the merge and is also words only. Exact words for both are below. Neither is the human's wording, so under AUTONOMY §31 the worker applies them with no re-gate. Under ADV-2026-12-04-05 item 9, whether this goes to the advisor is the custodian's call. Every Amendment 3 pair checks out against its ruling and its report, and every New is true by the code. The design does not change.

## Check 1: the amended places

Each pair is the one ADV-2026-12-04-05 names, and each New matches its report, read side by side:
- 2a, 2b and 2c are my attempt-1 F1's three New (ruling item 2).
- 3 is the item 3 fence.
- 4a is my F3 New and 4b is the reviewer's C-1 (item 4).
- 5 is my F2, not the reviewer's D-2 (item 5).
- 6a is my F4, 6b is D-1, 6c is D-3, and 6d and 6e are D-4's two New (item 6).

2c ends with the advisor's sentence, byte-matched by a fixed-string Grep against the form (1 hit). The ruling's fence adds only the leading space that joins it to the sentence before. Verbatim from ADV-2026-12-04-05 item 2: "The export's scope reads the view's filter too (`resolveScope`'s `filterAsApplied`); it is no map request, and what the export sends was not read for this form."

Each New's clauses, checked against the code:
- **2a.** Map requests are B1 to B5 and C1 to C4, plus an Apply's, Clear's or card change's own request.
  - The map's `viewport_query` callers are the four below. The other two callers are `tableSource.ts` `TableSource.start` (the Table and Colour by) and `tileViewportStreamManager.ts` `mintAndStart` (C5).
    - `viewportStreamManager.ts` `requestViewport` (B1 to B5);
    - `candidateArmSession.ts` `issueUntiledQuery` (C1 to C4, and C6 inside it);
    - App's `applyFilterWith` (through `issueQueryRef`);
    - `changeClauses` (through `applyFilterWith`).
  - The Table's or Colour by's issued outcome changes neither line. `TableSource.start` touches neither the ref, nor the view's filter, nor any clearing place in §2.5. True.
- **2b.** True: the mirror is the negation of 2a's claim.
- **2c.** True on each clause:
  - `TableTab`'s effect calls `void source.start(viewFilter)`.
  - App passes `viewFilter={activeFilter}` and `filter={activeFilter}`, and `activeFilter` is the view's filter.
  - `StylePanel.applyColourBy` calls `waitForFirstScope(source, filter)`, and `categoryCases.waitForFirstScope` calls `source.start(filter)` when it issues the request itself.
  - `TableSource.start` calls `viewportQuery`.
  - The view's filter is the marked object in the filter-only branch (`filter.apply` stores the object it is given). In the card branch it is the reducer's own `combineClauses` result, with an equal predicate.
  - `scope.ts` `resolveScope` sets `filterAsApplied: bound.filter`.
  - `publish/client.ts` `publishPrepare` sends `filterActive` (a boolean) and a whole-file or bbox scope, and no filter. So "no map request" holds, and "not read for this form" is a true disclosure.
- **3.** See check 2.
- **4a and 4b.** See check 4.
- **5.** True. `workspaceState.ts` `admit` builds a new view with `filter: null` in its first-view branch and writes `filter: null` on a rebinding. Both run in `handleAdmitted`, before the mark is set. No other reducer path writes `filter` (Grep over `workspaceState.ts` and `viewTransitions.ts`).
- **6a.** True. `issueViewportQuery` returns `manager.requestViewport`'s own promise and attaches `.then(…, () => {})` beside it. A candidate wrapper of the same shape leaves `reportViewportOutcome` and `requestViewportWithSingleRetry` unchanged.
- **6b.** True. `App.reopen.test.tsx` has exactly the six `vi.mock` blocks named, and its `./streaming/viewportStreamManager` mock resolves every request as `issued`.
- **6c.** True. A second card through the bar goes `changeClauses` → `applyFilterWith` → `commitFilterChange` with a new `combineClauses` object. So under M6 the mark would stay, and the test catches it.
- **6d and 6e.** See check 5.

No New contradicts the body, a ruling, another New, or Amendments 1 and 2:
- §2.2's "no writer of the view's filter runs while the mark stands without clearing it" still holds with pair 5's two `admit` writes, since `handleAdmitted` clears the mark (§2.5 (c)).
- §2.3's lead-in still cites ADV-2026-12-04-01's line as the string's verbatim source. Amendment 3 item 3 states that the source is now ADV-2026-12-04-05 item 3's fence, so that is carried, and I raise no finding.

No place fails check 1.

## Check 2: the string

- The form's fence is byte-identical to ADV-2026-12-04-05 item 3's: one anchored Grep hit in each file. Verbatim: "Saved with the project, not applied to the map: {predicate}".
- Every place follows it:
  - §2.3 through pair 3;
  - T-R1 to T-R6 and E-REFUSED, which say "the string" or "the not-applied line" and name no text;
  - the P6 row (§10 item 8 and Amendment 1 item 2) through Amendment 3 item 3, since ruling item 3 replaces item 4's fence and keeps the rest of item 4.
- It is still the only operator-facing string the piece adds:
  - §2.3 and §9 bar any other;
  - the doc comments of 4a and 4b are not operator-facing;
  - the `filter-recovery-failed` log text is unchanged.
- `.filter-active`'s text is unchanged (§2.3, §2.8, §9).
- The string is true in every state where the mark stands: no map request carrying the saved filter has been issued in this admission. The words "to the map" now cover the Table, which can show rows under the saved filter.

## Check 3: the claim against the request sites

I grepped the non-test sources under frontends/shell/src. Kernel calls go out only through `skp/client.ts` (`viewportQuery`, `recordStep`, `saveProject`, and calls that carry no filter), `publish/client.ts` and a few other `invoke`s.
- `viewportQuery` has four callers:
  - `ViewportStreamManager.requestViewport`: B1 to B5;
  - `candidateArmSession` `issueUntiledQuery`: C1 to C4, and C6 inside it;
  - `TileViewportStreamManager.mintAndStart`: C5;
  - `TableSource.start`: the Table and Colour by, both named in 2c's note.
- `publishPrepare` sends no filter (named in the note).
- Outside the table and the note, two requests carry a filter. Neither makes a line of the form untrue:
  - `saveProject`, from `handleSaveProject`, sends the view's filter and cards. §2.8 names the save as unchanged. Its outcome touches neither line. It is no map request.
  - `recordStep`, from `commitFilterChange`'s step queue, carries only a filter just committed after an issued outcome. That commit has already cleared the mark (§2.5 (b)).
  - So I raise no finding on either.
- Two other lines still speak of "a request" more widely than the narrowed claim holds:
  - **§4, T-R6's test name** ("no filter whose request was issued shows the not-applied line"). It lands in the test file as a statement of the mirror, and an issued Table request under the saved filter falsifies it in ordinary use (F1-2).
  - **§5, the falsification's first bullet** ("no request carrying X"). It is now weaker than the claim (F2-2).
- §1's second bullet ("until such an outcome") inherits the narrowing. §5's predictions, the invalidators, §2.8 and §9 speak of requests in general, and that remains correct. The reuse line in the header is tool output and is carried as given.

## Check 4: the doc comments

- **Writers of the ref, by the code:**
  - `commitFilterChange` (`activeFilterRef.current = filter`), reached through `commitActiveFilter` for an Apply or Clear and directly from `changeClauses` for a card change;
  - `handleAdmitted`'s `setActiveFilter` setter (null);
  - `handleReopened`, in both branches.
- **F3 and C-1 agree.**
  - F3 names the "other" writers besides `commitActiveFilter`: `commitFilterChange` for a card change, `handleAdmitted` and `handleReopened`.
  - C-1 names the three direct writers.
  - One doc that names `commitFilterChange` (reached through `commitActiveFilter` for an Apply) plus `handleAdmitted` and `handleReopened` satisfies both, and C-1 governs.
- **F3's quoted sentence is true clause by clause:**
  - the ref is written before the first look's call;
  - the recovery sends `deps.getActiveFilter()`;
  - it can be refused;
  - the inner `catch` logs `filter-recovery-failed`;
  - with a fresh open the ref is null, so the exception applies only after a reopen;
  - nothing it says changes what the recovery does.
- **Both are regions where comment lines alone change:**
  - `ApplyFilterDeps.getActiveFilter`'s doc;
  - `applyFilter`'s doc, including the recovery paragraph's "last successfully-issued".
  - The design puts no code in `applyFilter` or `ApplyFilterDeps`: the clearing is at `commitFilterChange`, the `.then` in `issueViewportQuery` and the candidate wrapper.
- **The log text stays.** The `filter-recovery-failed` message stays as it is (4a ends so, and ADV-2026-12-04-05 item 4).

## Check 5: ceilings and bounds

- **Ceilings:** 70 + 25 + 3 + 600 + 90 + 8 + 6 = 802. @@CEIL-TOTAL 802 is the sum, with @@CEIL-UNIT at 600.
- **Bounds:**
  - The M1 `reopen` run is bounded by 6d's "under @@BOUND-reopen", which is 20 minutes under Amendment 2 item 1 (ADV-2026-12-04-03 item 2).
  - The focused run that records the red is bounded by 6e's "the bound the advisor names", and Amendment 3 item 6 names it as 10 minutes.
  - Both runs have a bound.

## Check 6: the constitution

The amended places keep docs/01:
- Principle 7 and "Never block the canvas": the mark is synchronous UI state, and §9 bars a timer.
- Principle 8: the panel no longer states an unsent filter as applied.
- "Auditable beyond revertible" and ADR-006: the change is pure presentation. Nothing is recorded or saved, and nothing is offered as undoable.
- "Plain text everywhere": the project file is unchanged.
- CRS and the hot path are not touched.

No ADR, amendment, or decision for the human is needed.

## Check 7: posture

Posture (a): changes nothing. I read docs/09 whole. The piece adds no network access, no grant, no export or publish capability, no data-plane socket or origin handling, no change to predicate admission, and no telemetry. The new line renders the predicate as React text, as the Applied line already does.

Posture (b): changes nothing. Under ADR-019 (head through Decision 1) and ADR-020 (status and headings), the piece admits no consumer, mints no ticket and changes no attach or origin path. Every request, its filter and its order are unchanged (§2.8, §9).

Posture (c): changes nothing. The piece adds no `invoke` or app command, and nothing under `src-tauri/` or `capabilities/` (`capabilities/default.json` is read and unchanged; §9 bars both).

None of the three brings the piece to the human.

## Findings

**F1-2: Correctness (a claim of a guarantee). Words only; not the human's wording; under §31 it lands with no re-gate.**
- **Evidence:**
  - §4 names T-R6, and the name lands in `App.reopenNotApplied.test.tsx`.
  - The name states the mirror for "a request". After a first look refused by a transient code, `TableTab`'s effect (`TableSource.start(viewFilter)`) or Colour by can be issued under the saved filter while the line stands, by design (2c). That is ordinary use.
  - The test asserts only map requests: the first look, an Apply's own and a card change's own.
- **Old** (verbatim from the form; 1 hit in the whole file, Amendment 3 included):
  `"T-R6 (both arms), the falsification's mirror: no filter whose request was issued shows the not-applied line"`
- **New:**
  `"T-R6 (both arms), the falsification's mirror: no filter whose map request was issued shows the not-applied line"`
- **Clause check:** each of T-R6's three cases is a map request in 2a's sense (B1 or C1, an Apply's own, a card change's own). Each clears the mark at its issued outcome (§2.5 (a) and (b)).

**F2-2: Documentation, must-fix before the merge. Words only.**
- **Evidence:** the falsification is no longer the negation of the narrowed claim. A state showing Applied X after only a Table request carrying X was issued would break 2a's claim without meeting this bullet.
- **Old** (verbatim; 1 hit in the whole file):
  `a reachable state in either arm shows "Applied: X" when no request carrying X was issued in this admission.`
- **New:**
  `a reachable state in either arm shows "Applied: X" when no map request (§1) carrying X was issued in this admission.`
- **Clause check:** this is the exact negation of 2a. The named witnesses (T-R1 to T-R3, T-R5, E-REFUSED) each exercise only map requests, so none changes.

No clause in ruled text (ADV-2026-12-04-05's adopted New, or its two fences) was found untrue.

## Files read (all under D:/wt/read-1204a)

- governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md, whole
- state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-05-… (whole); -01-… (whole); -02-… (whole); -03-… (whole)
- state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-form-gate-architect.md and -form-gate-reviewer.md, whole
- docs/09_Security_and_Privacy.md, whole; docs/01_Principles.md (principles and derived rules); docs/adr/ADR-019-control-plane-admission-tickets.md (head to Decision 1); docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md (Grep of status and headings)
- frontends/shell/src/App.tsx: `admitAndResetStaleUiState`, `requestViewportWithSingleRetry`, `ApplyFilterDeps`, `applyFilter`, `makeDebouncedViewportQuery`, the project saver, `activeFilter`, the `activeFilterRef` comment, `commitFilterChange`, `commitActiveFilter`, `applyFilterWith`, `handleAdmitted`, `handleReopened`, the candidate `issueQueryRef` and first look, `issueViewportQuery`, both `queryWithFilter` hooks, the debounce binding, the baseline first look, the export scope's two functions, the style handlers, the Colour by refill, `changeClauses`, `handleSaveProject`; Greps
- frontends/shell/src/workspace/workspaceState.ts (`admit`; Grep), workspace/viewTransitions.ts (Grep), workspace/scope.ts (whole)
- frontends/shell/src/table/tableSource.ts (`start`), table/TableTab.tsx (Grep)
- frontends/shell/src/style/categoryCases.ts (`waitForFirstScope`), style/StylePanel.tsx (`applyColourBy`)
- frontends/shell/src/skp/client.ts (`viewportQuery` to `openProject`; Greps), publish/client.ts (`publishPrepare`), publish/types.ts (`PublishScopeInput`), project/saveProject.ts (Grep)
- frontends/shell/src/App.reopen.test.tsx (the `vi.mock` blocks)
- frontends/shell/src-tauri/capabilities/default.json
- Grep only: the remaining non-test sources under frontends/shell/src (file list for `filter`)

No tool call was refused. I ran nothing, wrote no file and used no git command. I read nothing under C:/dev/spatial-ide.
