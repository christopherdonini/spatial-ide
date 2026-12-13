# shell-filter-panel-says-applied-after-a-refused-reopen: the form gate, the architect, attempt 1 (FAIL)

*The architect's form gate on the full form (`governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md`), one of its two gates (ADV-2026-12-04-01 item 13), read at main fb2a0508 in a detached read checkout; the reviewer's gate ran beside it, and neither saw the other. Filed by the custodian from the architect's final message, below the rule, with the two-space indent the harness adds removed. The architect was dispatched as logged at 2026-12-04T01:12:47Z, and its message was received before 2026-12-04T01:21:31Z (date -u, the hold note). By the facts script, records from 2026-12-04T01:12:43.032Z to 2026-12-04T01:20:34.590Z, all on claude-opus-5-5; its calls: Read 62, Glob 6, Grep 56, SubagentHandback 1; none names the main checkout. Its line that its words land by amendment with no re-gate is its own reading and not a ruling: the findings go to the advisor with the reviewer's gate. Nothing is changed or masked. Below the rule, 18135 bytes, sha256 c313acf255064913491c6378aa3eeb9675b6600e1755562990960643862bd11f.*

---

FAIL, attempt 1. I read main @ fb2a0508e699bb987f050bb7f776178c4be5197b (detached read checkout D:/wt/read-1204a). The form's cites are at b1b9c9ce and I read them at this HEAD, as the brief allows.

The one blocking finding is F1 (Correctness). It is words only, and the words are given below. The form is the architect's wording, not the human's, so under AUTONOMY §31 those words land by amendment with no re-gate. Nothing in the design changes.

## Check 1: Facts

Every span I read is true at this HEAD:
- FilterPanel.tsx: `appliedFilter` doc and the Applied line.
- App.tsx: `activeFilter` from `view.filter`; the `appliedFilter` prop; `applyFilter` and its recovery; `applyFilterWith`; `commitFilterChange`; `handleAdmitted`; `handleReopened`; both first looks; `issueViewportQuery` and its `.then`; `makeDebouncedViewportQuery` and how it is bound; both `queryWithFilter` hooks; the Colour by refill; `reportViewportOutcome`; `handleSaveProject`.
- viewTransitions.ts: both filter transitions.
- filterClauses.ts: `combineClauses`.
- candidateArmSession.ts: `reissueUnrestricted`, `issueUntiledQuery` (the frame is set only at a look's terminal; the fit-view plan), `handleViewportChange`.
- tileViewportStreamManager.ts: `onCameraChange`'s no-frame arm.
- WorkingCanvas.tsx: `withinAttributes`.
- Tests: App.reopen.test.tsx (`workspace()`, `opened()`, T-8); App.lateResult.test.tsx stand-ins.
- e2e: reopen.mjs (FIXTURE, LOCALAPPDATA, `hookRelink`, `stepChanged`, RECORDED MUTATIONS header); command-bar.mjs E-REFUSE code assert.
- Ledgers and forms: KNOWN-LIMITATIONS item 85; the fixture hash in OPEN-FIRST-LOOK's form; styles.css `.filter-active`.
- Kernel: `read_project`, `workspace()`, `combine`.

Two statements are incomplete:
- **§0, the writers of the view's filter.** The list omits `workspaceState.ts` `admit`'s new-view write of `filter: null`. It runs inside `handleAdmitted`, before the mark is set, so it is harmless. But §5's invalidator ("a writer … other than §0's is found") would fire on it. See F2.
- **§2.4 is not the full set of sites that send a request carrying the marked object.** See Check 3 and F1.

## Check 2: The mark

- **Card branch.** The ref holds the result of `handleReopened`'s own `combineClauses` call. The view holds the reducer's separate result, with an equal predicate.
- **Filter-only branch.** Ref and view hold one object, because `filter.apply` stores what it is given.
- Every request site of §2.4 reads `activeFilterRef.current` (or `getActiveFilter()`, which is the ref). So matching with `===` against "the object `handleReopened` leaves in the ref" holds in both branches. Neither branch needs different handling.
- The panel's rule reaches the mark through App's boolean prop. The text shown is the view's predicate, which equals the ref's in the card branch (same cards) and is the same object in the other branch.
- **Clear, a new Apply, a card change.** Each primary request carries a new object (null, `predicateTextToFilter`, `proposeClauseChange`), so none matches at the seam. Each clears through `commitFilterChange`, which runs only after an issued outcome (`applyFilter`'s `outcome.kind === "issued"` branch). A refused one falls back to the recovery, which carries the ref (the marked object) and clears at the seam or wrapper if issued.
- `handleAdmitted` runs inside `handleReopened` before the mark is set, so clear-then-set holds.
- Identity also protects against a stale previous-generation outcome even if a dataset handle were reused.

## Check 3: The call sites

B1 to B5 and C1 to C6 are each correct, and every reader of `activeFilterRef` is in the table.

Missing: two sites that send the **view's** filter. In the filter-only branch that filter is the marked object itself; in the card branch it is an equal-predicate object. They are the same in both arms:
- `TableTab`'s effect → `source.start(viewFilter)` → `TableSource.start` → `viewportQuery(…, filter, …)`.
- `StylePanel.applyColourBy` → `waitForFirstScope(source, filter)` → `source.start(filter)`.

Neither goes through the seam or the wrapper, so their issued outcome does not clear the mark. They should not have to clear it: left-out item 4 already covers the Table scope. But §1's claim and §5's mirror say "a request", and an issued Table or Colour by request under the saved filter would falsify them. That state is reachable in ordinary use: after a transiently refused first look, the operator opens the Table or presses Colour by. See F1.

Export sends only `filterActive: boolean` (publish/client.ts), so it carries no filter.

**B3/C2.** T-R5 tests the recovery re-issue as the form claims:
- both arms;
- identity checked with `toBe` on the recovery's filter;
- the issued case turns the line into Applied;
- the refused case keeps the line and logs `filter-recovery-failed`;
- on main it is red through the refused case;
- M5 isolates the candidate `issueQueryRef` wrapper, and M3 covers the baseline seam.

## Check 4: §2.6, the doc sentence

The form gives no words for `applyFilter`'s sentence. It only says the sentence "is reworded to what is true after a reopen", so the form gate has no clause of the form's own to read.

I checked ADV-2026-12-04-02 item 1's content clauses against the code, and each is true:
- After a reopen the ref holds the saved filter before any request (`handleReopened`).
- The recovery sends `getActiveFilter()` (`applyFilter`'s catch; `applyFilterWith`).
- That filter can be refused.
- Any rejection of the recovery is logged as `filter-recovery-failed`.

No change to what the recovery does is claimed. The design item stays a reference.

Only Amendment 1 item 2 lists the place as a region where comment lines alone change, and it does so as a summary of the ruling. The build's design puts no code in `applyFilter`; the seam, the wrapper and `commitFilterChange` are elsewhere. So it is comment-only.

Two neighbouring clauses in the same region are also untrue after a reopen, and the form leaves them unaddressed:
- `ApplyFilterDeps.getActiveFilter`'s doc says the ref is written only by `commitActiveFilter`. That is already untrue at the base: `handleAdmitted`, `handleReopened` and the card commit also write it.
- The recovery paragraph's "LAST successfully-issued query".

The `filter-recovery-failed` log text also says "last successfully-issued". It is a string, and §9 bars changing it. See F3.

## Check 5: The constitution

- docs/01 principle 7 and the never-block rule are kept: no timer, nothing awaited, the mark is synchronous UI state. §9 blocks adding a delay.
- Principle 8 (no black boxes) is served: the panel stops stating an unsent filter as applied.
- Derived rule "Auditable beyond revertible" and ADR-006: the change is pure presentation. No step is recorded, nothing is saved, and it is not offered as undoable.
- No CRS or conversion path is touched.
- The module is `frontends/shell` (docs/02 client UI state), which is correct.
- No ADR, amendment, or decision for the human is needed.

## Check 6: The scope

- §1 names all seven of ADV-2026-12-04-01 item 10's left-out matters, and none is claimed fixed.
- The one string added is item 4's, verbatim from the ruling:
  ```text
  Saved with the project, not applied: {predicate}
  ```
- `filter-not-applied` is the form's own class name. It is not used anywhere else under src.
- §9's block-on-sight list is sound. It blocks:
  - any change to a request, its filter argument or its order;
  - any write to cards or to what a save writes;
  - the mark written into the workspace, steps, history or file;
  - any `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path.
- F4 closes the one gap in that list: what the wrapper's promise passes through to its callers.

## Check 7: The posture

Posture (a): changes nothing. I read docs/09 whole. The piece adds no network access, grant, export or publish capability, data-plane socket or origin handling, predicate-admission change, telemetry or log line. The mark is UI state, written nowhere.

Posture (b): changes nothing. Under ADR-019 and ADR-020, no consumer is admitted and no ticket, attach or origin path changes. Every request is unchanged (§9), and `TableSource`, the session and the managers are untouched.

Posture (c): changes nothing. The piece adds no `invoke`, no app command, and no file under `capabilities/` or `src-tauri/` (§9 blocks them).

None of the three sentences brings the piece to the human.

## Check 8: Amendment 1

Items 2 to 5 contradict neither the body nor the rulings:
- Item 2 summarises ADV-2026-12-04-02 and says its items govern.
- Item 3 equals §7's bracketed figures.
- Item 4 fills §8.
- Item 5 leaves §10's series bounds to the advisor.

Nothing before the series needs those figures: the build commits, M1 to M6 (each 10-minute focused vitest) and the 45-minute debug build are fixed by ADV-2026-12-04-01 item 11. Only the series and its full vitest wait, and item 5 holds them until the advisor names the bounds.

## Findings

### F1: Correctness (a claim of a guarantee). Words only; not the human's wording; lands with no re-gate.

**Evidence.**
- `TableTab` effect `source.start(viewFilter)`; `TableSource.start` → `viewportQuery(…, filter, …)`.
- `StylePanel.applyColourBy` → `categoryCases.waitForFirstScope` → `source.start(filter)`.
- Neither goes through the seam or the wrapper.

§1's claim and §5's mirror cover "a request". The design leaves the not-applied line standing after such a request is issued, which is reachable in ordinary use and visible to the operator. I narrow the claim to the map's requests, consistent with left-out item 4. If the advisor reads ADV-2026-12-04-01 item 2's "sent and issued" as including the Table's request, that becomes a design question for the advisor, not words.

1. Old:
   `After the change, the Filter section shows "Applied: {predicate}" only for a filter that a request carried to an issued outcome in this admission.`

   New:
   `After the change, the Filter section shows "Applied: {predicate}" only for a filter that a map request (one of §2.4's sites B1 to B5 and C1 to C4, or an Apply's, Clear's or card change's own request) carried to an issued outcome in this admission. A Table or Colour by request (§2.4's note) is not a map request: its issued outcome changes neither line (left out 4).`

   Clause check:
   - Every map request reaches `issueViewportQuery` or the `issueQueryRef` / first-look wrapper, or commits through `commitFilterChange`. This is true by `applyFilterWith`, the `[admitted]` effect and `changeClauses`.
   - The Table and Colour by requests bypass both. This is true by `TableSource.start`.

2. Old:
   `- **Mirror:** a reachable state shows the not-applied line for a filter whose request was issued.`

   New:
   `- **Mirror:** a reachable state shows the not-applied line for a filter whose map request (§1) was issued.`

3. Old:
   `An Apply's own primary request carries a new `Filter` object, not the ref's, so it is not in the table. Its issued outcome clears the mark through 2.5 (b).`

   New:
   ``An Apply's own primary request carries a new `Filter` object, not the ref's, so it is not in the table. Its issued outcome clears the mark through 2.5 (b). Two further sites, in both arms, send the view's filter, which in the filter-only branch is the marked object and in the card branch an object with the same predicate: the Table tab's first scope (`TableTab`'s effect, `source.start(viewFilter)`, through `TableSource.start`'s `viewportQuery`) and Colour by's wait for it (`StylePanel`'s `applyColourBy`, `waitForFirstScope`, which calls the same `start`). They are not map requests (§1); their issued outcome does not clear the mark, and the piece leaves them as they are (left out 4).``

   Clause check:
   - `TableTab`'s effect calls `void source.start(viewFilter)`.
   - `applyColourBy` calls `waitForFirstScope(source, filter)`, which calls `source.start(filter)` when it issues.
   - Both props are App's `activeFilter`, which is `view.filter`.

### F2: Documentation, must-fix before the merge. Words only.

**Evidence.** `workspaceState.ts` `admit` writes `filter: null` for a new view as well as on a rebinding. §5's invalidator would otherwise stop the piece on a harmless writer.

Old:
`and the admission's rebinding (`frontends/shell/src/workspace/workspaceState.ts:158`)`

New:
`and the admission (`frontends/shell/src/workspace/workspaceState.ts`'s `admit`: a new view at `:134`, a rebinding at `:158`; each writes null)`

### F3: Documentation, must-fix before the merge. Words only; a doc comment, not the human's wording.

**Evidence.**
- §2.6 gives the form gates no words to read for ADV-2026-12-04-02 item 1.
- `ApplyFilterDeps.getActiveFilter`'s doc ("only ever written by `commitActiveFilter`") is untrue.
- The recovery paragraph's "LAST successfully-issued query" is untrue after a reopen.

Old:
``- `applyFilter`'s sentence at `App.tsx:353-355` (that the recovery's predicate minted once before and cannot be refused on filter grounds) is reworded to what is true after a reopen.``

New:
``- `applyFilter`'s sentence at `App.tsx:353-355` (that the recovery's predicate minted once before and cannot be refused on filter grounds) is reworded, in comment lines alone (ADV-2026-12-04-02 item 1), to these words or the worker's own that keep each clause: "That recovery predicate is already-admitted (it minted once before), so it cannot itself be refused on filter grounds (design item 3's own claim), except after a reopen: `handleReopened` writes the saved filter into the ref before any request carries it, so until a request carrying that filter is issued or a filter change commits, the recovery sends a filter that was not issued before and can be refused, which the `catch` below logs as `filter-recovery-failed`." The rest of the sentence stays. In the same region, comment lines alone: `ApplyFilterDeps.getActiveFilter`'s doc names the ref's other writers (`commitFilterChange` for a card change, `handleAdmitted`, `handleReopened`), and the recovery paragraph's "last successfully-issued" is qualified by the reopen case. The `filter-recovery-failed` log text is left as it is (§9).``

Clause check, against the code:
- `handleReopened` assigns `activeFilterRef.current` in both branches before the `[admitted]` effect's first look.
- The recovery reads `deps.getActiveFilter()`, which is `activeFilterRef.current` in `applyFilterWith` and both hooks.
- The ref changes otherwise only through `commitFilterChange` (after an issued outcome), `handleAdmitted` or `handleReopened`.
- `applyFilter`'s inner catch logs `filter-recovery-failed` for any rejection.
- With a fresh open the ref is null, so the exception is reopen-only.
- No clause changes what the recovery does.

### F4: Documentation, must-fix before the merge. Words only.

**Evidence.** The baseline seam returns the manager's own promise and attaches `.then(…, () => {})` beside it (`issueViewportQuery`). §2.5 (a) does not bind the candidate wrapper to the same shape. Callers of the wrapper are `reportViewportOutcome` and `requestViewportWithSingleRetry`.

Old:
``  - Candidate: a local wrapper around `session.reissueUnrestricted`, used both at `issueQueryRef` (`:1801`) and at the first look (`:1834`).``

New:
``  - Candidate: a local wrapper around `session.reissueUnrestricted`, used both at `issueQueryRef` (`:1801`) and at the first look (`:1834`). It returns the session's own promise, as `issueViewportQuery` returns the manager's, and attaches its clearing `.then` (with a no-op rejection handler) beside it, so each caller's handlers and a rejection reach the caller as before.``

## Files read (all under D:/wt/read-1204a)

- governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md
- governance/forms/frontends/OPEN-FIRST-LOOK-FILLS-FIT-VIEW-PREREGISTRATION.md (grep of the hash)
- state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-01-the-filter-panel-node-class-a-change-a-its-not-applied-line-the-form-drafted-now-for-both-form-gates.md
- state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-02-the-filter-panel-forms-two-open-questions-the-doc-sentence-inside-a-the-workers-read-first-the-p6-row.md
- state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md
- docs/01_Principles.md
- docs/09_Security_and_Privacy.md
- docs/adr/ADR-019-control-plane-admission-tickets.md (head)
- docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md (head)
- frontends/shell/src/App.tsx (applyFilter region, commitFilterChange through handleReopened, reportViewportOutcome, the [admitted] effect, the Colour by refill, changeClauses, handleSaveProject, FilterPanel's JSX; greps)
- frontends/shell/src/filter/FilterPanel.tsx
- frontends/shell/src/workspace/filterClauses.ts
- frontends/shell/src/workspace/viewTransitions.ts (filter transitions)
- frontends/shell/src/workspace/workspaceState.ts (admit, reducer)
- frontends/shell/src/residency/candidateArmSession.ts (issueUntiledQuery, handleViewportChange, reissueUnrestricted)
- frontends/shell/src/streaming/tileViewportStreamManager.ts (onCameraChange head)
- frontends/shell/src/canvas/WorkingCanvas.tsx (withinAttributes)
- frontends/shell/src/table/tableSource.ts (start)
- frontends/shell/src/style/StylePanel.tsx (applyColourBy; greps)
- frontends/shell/src/admission/AdmissionPanel.tsx (grep)
- frontends/shell/src/diagnostics/log.ts (grep)
- frontends/shell/src/publish/client.ts (grep)
- frontends/shell/src/App.reopen.test.tsx (T-8 region; greps)
- frontends/shell/src/App.lateResult.test.tsx (stand-ins; greps)
- frontends/shell/e2e/reopen.mjs (head, readCards; greps)
- greps only: e2e/command-bar.mjs, filter-panel.mjs, project.mjs, regression.mjs, selection.mjs, recording.mjs, README.md
- frontends/shell/src/styles.css (grep)
- KNOWN-LIMITATIONS.md (item 85)
- kernel/src/project/file.rs (read_project, combine, workspace)

No tool call was refused. I ran nothing, wrote no file and used no git command.
