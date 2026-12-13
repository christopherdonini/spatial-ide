# shell-filter-panel-says-applied-after-a-refused-reopen: the architect's proposal of its class and its form (class (a), change A, nine open points), for the advisor's ruling

*A proposal, not a ruling and not the human's words. The architect's report under ADV-2026-12-03-28 item 7 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-28-pr-381-merged-one-macos-restart-for-any-pr-the-pieces-behind-at-their-turn-the-shell-node-next.md`), read at main 97167d8f3c8f09e996ff016941e3d9a24e18f730 in the read checkout D:/wt/read-1204a. Filed by the custodian from the architect's final message, below the rule, byte for byte with the two-space indent the harness adds removed (22782 bytes, sha256 e104757845dbbc970d43f8da9cec20296037f1b0752487f7472242d6f14959f5). The architect was dispatched as logged at 2026-12-03T23:59:10Z, and its message was received before 2026-12-04T00:07:15Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T23:59:06.378Z to 2026-12-04T00:06:12.078Z, 96 on claude-opus-5-5; its calls: Grep 64, Read 58, Glob 10, SubagentHandback 1; none of them names the main checkout. Nothing in it is built until the advisor rules the class and the form.*

---

FILTER-PANEL CLASS AND FORM PROPOSAL: class (a); change A; 9 open points
Read at: D:/wt/read-1204a, detached @ 97167d8f3c8f09e996ff016941e3d9a24e18f730 (main, PR 381 merged). Read only. Nothing was run. This is a proposal: it rules nothing, and nothing is built from it until the advisor rules (ADV-2026-12-03-28 item 7).

## 1. The state at the tip

Everything below comes from reading the code; none of it was run. "Candidate" means the default arm (the one a plain build ships). "Baseline" is reachable only through the dev-only `setResidencyArm`. Code is cited by path and function.

**The read's §1 ("the known way"), checked claim by claim:**
- **Who writes a filter that was never sent (both arms): confirmed.** `App.tsx` `handleReopened` calls `handleAdmitted`. It then writes `activeFilterRef.current` (`combineClauses(clauses)`, or the saved filter) and dispatches `filter.clauses.set` or `filter.apply` in the same turn. Nothing has been sent yet.
  - `commitFilterChange` is called only after an outcome comes back `issued` (`applyFilter`; `changeClauses` goes through `applyFilterWith`).
  - Small correction to the read's headline: the admission's `resource.admitted` also writes the view's filter, but only to null. So it is not a writer of an unsent filter, and the read's claim holds.
- **Reopen checks no filter (both arms): confirmed.** `openProject.ts` `reopenApply` checks the style, the view and the notices. It checks no filter and no card against the reopened columns.
- **"Applied" (both arms): confirmed.** `FilterPanel` shows `Applied:` whenever `appliedFilter` is not null. `App.tsx` passes `view.filter`. The panel's own refusal block is set only by its own `submit()`.
  - This breaks the panel's own contract. The prop's doc comment says, verbatim (FilterPanel.tsx, `FilterPanelProps.appliedFilter`): "the last SUCCESSFULLY applied filter".
- **The first request: confirmed for each arm.**
  - Baseline: `issueViewportQuery(null, null, activeFilterRef.current)`.
  - Candidate: `session.reissueUnrestricted(null, activeFilterRef.current)`.
  - Both go through `reportViewportOutcome`. Its rejected branch calls `setViewportRefusal(formatRefusal(...))`. I did not re-read how the strip renders.
- **Addition (candidate):** `reissueUnrestricted` clears the tiles, resets the fit and emits `query-issued` before its `await`. A refusal at the mint rejects inside `issueUntiledQuery` at `viewportQuery`, so no terminal ever arrives. As a result, `candidate-first-look-failed` (S1's status sentence) is not emitted, and the strip is the only surface that shows the refusal.
- **The strip repeats at pan or zoom: confirmed for baseline only.**
  - Baseline: `makeDebouncedViewportQuery` reads the ref when it fires, and each settled pan or zoom goes back through `reportViewportOutcome`.
  - Candidate: `makeCandidateViewportDispatcher` → `handleViewportChange` → `TileViewportStreamManager.onCameraChange`, which returns `no-frame` while `frame === null`. The frame is set only from the first look's terminal (`establishFrameFromExtent`), and a refused mint has no terminal. So the strip shows once, and after Dismiss the map stays empty under "Applied:". This agrees with ADV-2026-12-03-24 item 1.
- **What clears it:**
  - Clear, Apply and an accepted card change: confirmed in both arms.
  - Dismiss: confirmed.
  - A new open or reopen (`admitAndResetStaleUiState`): confirmed.
  - **Correction:** the read says any later resolved pan or zoom clears the strip. That is baseline only. In candidate, pans never reach `reportViewportOutcome`, so only Colour by's re-issue would, and by the read's own Colour-by account that re-issue is not reachable here.
  - Apply and Clear do not touch the strip: confirmed in both arms.

**The read's §2 ("other ways"):**
- **Apply refused:** does not reach the state; confirmed. After a reopen into the state, Apply's recovery re-issues the saved, refused filter. In candidate that is `reissueUnrestricted(lastViewportBbox, saved)`. It is refused again and logged `filter-recovery-failed`. Confirmed in both arms.
- **Card change:** does not reach the state; confirmed.
- **Other refusal codes at the reopen's first look:** they reach the same state; confirmed in both arms. Examples: `engine.connections_exhausted`, which `tileViewportStreamManager.ts` names as the one transient code, and any `skp.filter_*`.
- **Cancelled or superseded first request:** does not commit; confirmed.
- **Late result:** confirmed.
- **Undo and session restore:** none exists; confirmed by the reducer's header and the absence of any writer.
- **Colour by:** I did not re-read `WorkingCanvas.tsx`; I take the read's account.
- **Nearby, not this state:**
  - A late first-look rejection is guarded only by dataset, not by filter.
  - Candidate's `currentFilter` can diverge from the view's filter after a failed recovery.
  - Both stand as the read gives them.
- **Addition:** a save made in this state writes the view's filter and cards, so it writes the refused filter again. `T-8` shows the save reads the view's cards.

**After PR 381:**
- A project saved on main before 3debf439, whose filter or enabled card names a column that came only from a `<name>=<value>` folder, now reopens against a schema without that column. By the code, `read_parquet_file_only` reads with `hive_partitioning = 0`.
- `DatasetRef::check` compares only the file's observation and the admission claims, so the reopen opens. The first look under the saved filter is then refused as `skp.filter_unknown_column`. This is item 85's account.
- **This is not a new code path.** It is the read's first way (an unchecked saved filter applied at the reopen), reached by a file that "lost" a column relative to the save. It is the wider case of ADV-2026-12-03-24 item 3.
- A saved identity on that column refuses the open (`engine.identity_unusable`), so it does not reach the state. v0.1.0 saved no projects (item 10), so only projects saved on main reach it.

## 2. The change's shape

**A: "Applied" only for a filter that has been sent (recommended).**
- *Where it acts:*
  - `handleReopened` marks the saved filter, by object identity and per dataset, as not yet sent.
  - An `issued` outcome of a request carrying that same filter clears the mark: the first look in either arm, a baseline pan, or a refill.
  - `FilterPanel` takes the mark. It shows `Applied:` only when the view's filter is not the marked one; otherwise it shows a line of the advisor's words.
  - Requests, ordering, O-16 and O-17 are untouched.
- *What the operator sees:*
  - Candidate: the strip shows once; the panel's line says the saved filter is not applied; the map is empty. They get out with Clear, a valid Apply or a card change; Dismiss removes the strip.
  - Baseline (dev only): the same panel line, and the strip still returns at each pan or zoom until the filter changes.
- *What A leaves out:*
  - the empty map;
  - baseline's repeat;
  - a card still shown switched on;
  - the Table and Export scopes, which still read the view's filter;
  - a scan that fails after the mint was issued;
  - a late rejection standing beside a new filter;
  - candidate's `currentFilter` divergence.

**B: switch the saved filter off on a filter refusal.**
- *Where it acts:* in the reopen's first-look rejection, only for `skp.filter_*` codes, and only while the view's filter is still the saved object:
  - every card is kept but switched off (`filter.clauses.set`, so the reducer's invariant gives a null filter);
  - the ref is cleared;
  - the first look is sent again unfiltered in that arm, and the saved view is applied again;
  - the owner shows a line beside the strip.
- *What the operator sees:*
  - Both arms: the strip and the owner's line; the map fills unfiltered; the cards are off; there is no Applied line; pans no longer repeat the strip.
  - They get out by editing or removing the card. Switching the bad card back on is refused at the card.
- *What B leaves out:* non-filter codes (the transient refusals keep today's state).
- *What B changes:* it changes the workspace without the operator asking; a later save writes `enabled: false`; and it adds a second first look and a concurrency guard.

**C: reopen as an open followed by an Apply.**
- *Where it acts:* the first look runs unfiltered, then the saved filter goes through `applyFilterWith`, which commits only on `issued`.
- *Why not:*
  - it breaks O-16, which `T-8` pins;
  - `applyFilter`'s `resetFitForNewGeneration` would re-fit over the saved view, which breaks O-17;
  - it loads twice;
  - a refused filter leaves the view with no cards, so a re-save loses them;
  - the refusal has no place to show, because the panel's refusal block belongs to the panel.

**Why A.** The defect that ships is a false claim made in the panel. A makes that claim true where it is made, restores the panel's own doc contract, and changes no request, no data and no accepted ordering. It also leaves the operator's saved filter in place for them to fix or clear. B is the choice if the advisor wants the map to fill without the operator acting.

## 3. The class, ground by ground (ADV-2026-11-16-06 item 2 (a))

| Ground | Finding |
|---|---|
| Wire | None. No SKP message, field or literal. |
| ADR | None amended. ADR-021 and ADR-006 are cited only. |
| CRS | None. |
| Concurrency and cancellation | **Close.** A's mark must clear only on an `issued` outcome for the same filter object, and so must tolerate an Apply or Clear that lands first. That is an ordering of asynchronous outcomes, though it adds no lock and no cancel. B is clearly on this ground. |
| Security | None (§5). |
| Persistence | A does not touch the format, what a reopen reads, or what a save writes. **Close for B**: a re-save writes switched-off cards, which is content, not format. |
| Data-state words | **Met, and not close.** The change exists to change what the panel tells the operator about whether their filter applies (a refusal). |
| Seams | None between modules. Shell only; it consumes the existing `SkpCallError` shape. |
| Over 260 lines | Estimated not: about 35 product lines, about 90 unit-test lines, about 70 e2e lines, plus the README entry and item 85. Total about 200 to 215 (@@ at the form). |
| §21c | Crossed. Over 150 lines with tests counting, and the "no new user-visible behaviour" bound is crossed whatever the size. |

§21a's "any property currently under test" also reaches it: `.filter-active` is asserted by seven e2e suites and by unit tests.

**Proposal: class (a), the full form and both gates.**

## 4. The tests (under A)

All are in `frontends/shell/src/App.reopen.test.tsx`. The harness's mocks gain a rejecting first look: the mocked `ViewportStreamManager.requestViewport` for baseline, and the mocked client's `viewportQuery` for candidate. For the candidate stand-ins, follow `App.lateResult.test.tsx`'s candidate describe.

- **T-R1 (baseline).**
  - Asserts: after a reopen whose first look is refused (`skp.filter_unknown_column`), the strip shows the code; `.filter-active` is absent; the not-applied line holds the saved predicate.
  - Red on main: `.filter-active` reads `Applied: …`.
  - M1: `FilterPanel` renders `Applied:` whenever `appliedFilter` is not null.
- **T-R2 (candidate, the default).**
  - Asserts the same, plus no second request after a simulated viewport change.
  - Red on main.
  - M2: `handleReopened` sets no mark.
- **T-R3.**
  - Asserts: a reopen whose first look is `issued` shows `Applied: <saved>`. While the first look is held, the line is the not-applied one.
  - Green on main and after. It is a guard against over-correction, and it is not red on main.
  - M3: no `issued` outcome clears the mark.
- **T-R4.**
  - Asserts: after the refused reopen, Clear shows neither line, and a valid Apply shows `Applied: <new>`.
  - Green on main. It is an exit guard.
  - M4: the panel shows the not-applied line whenever any mark is set, ignoring identity.
- Existing T-8 is kept as is: the first look still runs under the saved filter, which is O-16.

**E2E.** One new step, E-REFUSED, in `e2e/reopen.mjs`:
- Save a project with one card on `"zone"`.
- Reopen it either against a fixture without `zone` through the re-link slot (ordinary use), or after editing `project.spatial`'s clause and filter text to a missing column.
- Assert: the strip's code; no `.filter-active`; the not-applied line; and after the Filter section's Clear, first pixels > 0.
- Red on main at `.filter-active`. M1 is observed once on a build carrying it, and recorded in the series report (the E-RK1 precedent).

**Suites to run at the final candidate, each by what the README says it opens:**
- `reopen`: save and reopen through `open_project`; R6 reads the applied workspace after a valid reopen. This is the no-regression check that a sent filter still says Applied, and it carries E-REFUSED.
- `filter-panel`: the panel's Apply, Clear and refusal, and `.filter-active`.
- `command-bar`: E-AND, E-REFUSE and E-ADV read `.filter-active` exactly.
- `project`: CLAUSES reads the Applied line.
- `regression`: the default arm's walkthrough steps that read `.filter-active`.

`selection` and `recording` also read `.filter-active`; I leave them to the advisor (open point 9). Also the shell's full vitest suite.

**What I would bound** (the figures are the advisor's):
- each suite's wall time;
- one warm-up launch on a fresh target;
- each mutation's focused vitest run;
- the M1 e2e build and run;
- the machine hold and the disk floor.

## 5. The posture's three sentences (ADV-2026-11-29-06 item 2), as the proposal sees them

- (a) What docs/09 covers, read whole: **changes nothing**. No grant, no network, no socket and no predicate-admission change. The file's filter text is shown as before.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**. No ticket and no origin change; the same `viewport_query` requests.
- (c) What the page may call (the app's commands and the files under `capabilities/`): **changes nothing**. No command, no capability, and no hook in the shipped build; E-REFUSED uses existing dev-only hooks.

Under B the answers are the same: one more `viewport_query` through an existing command.

## 6. Item 85: sentences A would make untrue

Both are in the "On `main`" paragraph. Verbatim, byte-copied from KNOWN-LIMITATIONS.md:
```
If a saved filter, or an enabled filter card, names that column, the project opens with no notice about the column and the filter panel shows the saved filter as *"Applied:"*, but the first request for data is refused, as `skp.filter_unknown_column`, and the map's refusal strip says *"refused: `<column>` is not a column this dataset carries"*.
```
```
The map draws nothing and the strip shows once: a pan or a zoom asks for no data, so after Dismiss the map stays empty while the panel still says *"Applied:"*.
```
- In the first, the "Applied:" clause becomes untrue. Whether "with no notice about the column" stays true depends on the advisor's words for the panel's line.
- In the second, the last clause becomes untrue.
- Paraphrase: in the item's source comment, the "Not covered" clause saying no test pins the refused first look becomes untrue, and the pointer that FilterPanel "shows the applied filter" needs the mark.

I propose no words.

## 7. The form, in outline (DRAFT, full form)

`@@` marks a value the custodian fills at commit.

**The custodian's bullets:**
- **The node:** shell-filter-panel-says-applied-after-a-refused-reopen. Authority: ADV-2026-12-03-19 item 5, ADV-2026-12-03-24, ADV-2026-12-03-28 item 7, the class ruling @@ (its id), and the worker's read.
- **Why now:** next on this line after PR 381 (ADV-2026-12-03-28 item 7). The panel's claim is untrue in the shipped arm.
- **Its class:** (a), with each ground taken as in §3 above.
- **Its worker:** worker-high (ADV-2026-11-18-02 item 2 (a)), because the form names an ordering guard over asynchronous outcomes. See open point 7.
- **Heavy runs:** each in one Bash call inside the machine hold, each with a bound @@: the vitest focused runs per mutation; the full vitest suite; the e2e series (§4); the M1 e2e observation.
- **Merge:** S3. The advisor's merge check, the first way.
- **Rule (00) at @@ (the tip):**
  - The form's regions:
    - in `App.tsx`: `handleReopened`, the `[admitted]` effect's two first-look call sites and `issueViewportQuery`'s `.then`, `commitFilterChange`, and the `<FilterPanel>` props;
    - in `FilterPanel.tsx`: its props and the Applied line;
    - in `App.reopen.test.tsx`: the mocks and the new tests;
    - `e2e/reopen.mjs`, the Reopen spec entry in `e2e/README.md`, and item 85's physical line.
  - The custodian checks by gh over every open PR at @@. No `protocol/` path is touched.
- **The records:** PLAN is kept on main; the branch carries no PLAN file.

**The full form's sections:**
- **Header:** the authority above, drafted by @@ at main @@, committed before code, append-only.
- **§0 Disclosure:** the worker's read (not run); this proposal; item 85's trace; T-8 and O-16/O-17 are kept.
- **§1 May not claim:** no wire change, no performance figure, no ADR amended. The words of the panel's line and of item 85 are the advisor's.
- **§2 The change:** the mark (identity, per dataset); what clears it (only an `issued` outcome carrying that object); the panel rule; what is declared unchanged (requests, the strip, ordering, what a save writes, baseline's repeat).
- **§3 Fixtures:** `filter-zoned.parquet` hash-verified; the E-REFUSED route (open point 6) with its predicted outcome.
- **§4 Tests and mutations:** T-R1 to T-R4 with M1 to M4, E-REFUSED with M1 observed, and T-8 unchanged.
- **§5 Predictions:**
  - red and green as in §4;
  - declared unchanged: O-16, O-17, the strip's behaviour, the save;
  - invalidator: an `issued` outcome that cannot be tied to the filter object;
  - falsification: if the panel can show `Applied:` for a refused saved filter in either arm.
- **§6 Instruments:** assertions only.
- **§7 Ceilings:** about 215 changed lines across 6 paths (@@). An overrun is class 8; an added path is class 9.
- **§8 Block on sight:** any request or ordering change; any write to cards or a save; any `protocol/` or kernel path; a string not in the advisor's words; baseline's repeat claimed fixed.
- **§9 Gates:** architect and reviewer, both carrying the posture sentence; the suites in §4. Operator: one row, reopen a project whose column is gone.
- **§10 Amendments:** empty.

## 8. Open points for the advisor

1. **The class.** I recommend (a), on the data-state words ground and §21c's user-visible bound. The concurrency ground is close.
2. **The change.** I recommend A. Choose B if the map should fill without the operator acting.
3. **Under A, what the line shows while the first look is still in flight.**
   - (i) One not-applied line whether the first look is in flight or refused. Its words must be true of both. A reopen shows it for one round trip, which is not blocking under AUTONOMY §31.
   - (ii) Nothing while in flight, and a line only on refusal. This needs a filter-keyed rejection mark.
   - I recommend (i).
4. **Whose words the panel's line is.** It goes to you under ADV-2026-11-16-06 item 2 (b). Whether it is the human's under P6 and the template's §1 is named here and left to you.
5. **Item 85's revised words.** I recommend they land on the branch before the build gate, as ADV-2026-12-03-27 had it, since two sentences become untrue at merge.
6. **E-REFUSED's route.** I recommend re-linking to a fixture without the column, since that is ordinary use, if `kernel/src/project` admits it. Otherwise edit `project.spatial` by hand. The worker reads the kernel's reopen first, and the form records which route.
7. **The worker.** I recommend worker-high for the ordering guard. A Sonnet worker would do if you rule the guard is a plain identity compare.
8. **What is left out, named:** baseline's repeat (dev-only switch); a late first-look rejection beside a new filter; candidate's `currentFilter` divergence; a scan that fails after an issued mint. I recommend recording them in the source comment and on the PLAN node, not in this piece.
9. **The e2e set and bounds.** I recommend reopen, filter-panel, command-bar, project and regression, one run each at the final candidate, with selection and recording at your choice. The figures are yours.

Reserved for the human, and not touched: whether release/v0.2 carries anything (draft ADV-2026-12-03-29; this proposal is main-only). Also, if any gate says "changes" or "cannot say" on the posture, the piece goes to the human.

## Files read (all under D:/wt/read-1204a)

- governance/PLAN.yaml (the node)
- state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md
- state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-19-…, -24-…, -28-…
- state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-…, 2026-11-29-advisor-ruling-adv-2026-11-29-06-…, 2026-11-18-advisor-ruling-adv-2026-11-18-02-…
- state/consults/2026-12-03-advisor-draft-adv-2026-12-03-29-…
- KNOWN-LIMITATIONS.md (item 85 and the paragraph above it; grep)
- governance/AUTONOMY.md §21 to §21d
- docs/PREREGISTRATION-TEMPLATE.md (the full form's sections)
- governance/forms/engine/ENGINE-CANCEL-FIRST-INTERRUPT-PINNED-BY-A-TEST-PREREGISTRATION.md
- governance/forms/frontends/COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md (grep)
- frontends/shell/e2e/README.md (lines 1–451 and 792–914)
- frontends/shell/e2e/reopen.mjs (grep)
- frontends/shell/src/project/openProject.ts
- frontends/shell/src/filter/FilterPanel.tsx
- frontends/shell/src/App.tsx (lines 200–429, 920–1248 and 1590–2179; grep)
- frontends/shell/src/residency/candidateArmSession.ts (lines 1296–1814; grep)
- frontends/shell/src/streaming/viewportStreamManager.ts (lines 160–219; grep)
- frontends/shell/src/streaming/tileViewportStreamManager.ts (grep)
- frontends/shell/src/workspace/viewTransitions.ts (lines 95–134)
- frontends/shell/src/workspace grep (combineClauses, transitions)
- frontends/shell/src/command/CommandBar.tsx (grep, no filter hits)
- frontends/shell/src/App.reopen.test.tsx (lines 1–400; test names)
- frontends/shell/src (greps for skp.filter_, filter-active, e2eReadWorkspace)
- kernel/src/skp.rs (grep for the filter codes)
- kernel/src/project/file.rs (grep)
- docs/README.md, docs/01_Principles.md (lines 1–26), docs/03_UX.md (headings), docs/09_Security_and_Privacy.md (whole)

Not read: ADR-019 and ADR-020 in full (posture (b) rests on the diff touching no data-plane code), WorkingCanvas.tsx, ClauseCards.tsx, filterClauses.ts beyond grep, and the kernel's reopen beyond grep.
