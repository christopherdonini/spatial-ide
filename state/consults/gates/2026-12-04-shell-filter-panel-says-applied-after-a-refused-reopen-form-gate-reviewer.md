# shell-filter-panel-says-applied-after-a-refused-reopen: the form gate, the reviewer, attempt 1 (FAIL)

*The reviewer's form gate on the full form (`governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md`), one of its two gates (ADV-2026-12-04-01 item 13), read at main fb2a0508 in a detached read checkout; the architect's gate ran beside it, and neither saw the other. Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. The reviewer was dispatched as logged at 2026-12-04T01:12:47Z (the same line), and its message was received before 2026-12-04T01:25:33Z (date -u, the hold note). By the facts script, records from 2026-12-04T01:12:43.078Z to 2026-12-04T01:24:13.364Z, all on claude-opus-5-5; its calls: Bash 110, Read 24, Grep 2, SubagentHandback 1. 55 of its Bash calls had the main checkout as their working folder, the harness's default for an agent; no call names the main checkout in its input (the facts give counts only). Its line that its words land with no re-gate is its own reading and not a ruling: the findings go to the advisor with the architect's gate. Nothing is changed or masked. Below the rule, 19777 bytes, sha256 f17264d0943a45c9db189b3d2594bb877f12ae91e5f83f004f8c3d0f09192578.*

---

VERDICT: FAIL — main @ fb2a0508e699bb987f050bb7f776178c4be5197b: two Correctness findings, both words only (C-1, C-2). Route 1 holds up on reading, the code facts are true except one incomplete list (D-2), and T-R1 to T-R6 and M1 to M6 hold against the real interfaces.

HEAD of D:/wt/read-1204a is fb2a0508e699bb987f050bb7f776178c4be5197b. `git diff --stat b1b9c9ce… HEAD -- frontends kernel engine protocol renderer docs` is empty, so every cite in the form reads the same at this HEAD.

## 1. Facts

**True at this HEAD:**
- §0: the panel line; App passes the view's filter; `handleReopened` writes the ref and the view in the admission's turn; the first look in each arm; the four `activeFilterRef` writers.
- §0, the two objects: card branch gives two objects (`combineClauses` builds a new one each call); filter-only branch gives one, because `filter.apply` stores the object it is given.
- §0, recovery reach: `applyFilter` → `getActiveFilter` → `activeFilterRef`.
- §0: the `applyFilter` doc sentence is untrue after a reopen.
- §2.4 B1 to B5 and C1 to C6, as cited:
  - C2: `reissueUnrestricted` has no frame check.
  - C5: `onCameraChange` returns `no-frame` while `frame === null`, and `mintAndStart` is unreachable without a frame.
  - C5: `establishFrameFromExtent` is called only from `issueUntiledQuery`'s `onTerminal`.
  - B5: `attributesNotHeld` is set only through `WorkingCanvas`'s `withinAttributes` → `onAttributesNotHeld`.
- §2.5's places.
- §3's shapes:
  - `manager.requestViewport(bbox, bboxCrs, undefined, filter)`.
  - `reissueUnrestricted(bbox, filter)`.
  - The `ViewportStreamManager` and `startCandidateArmSession` mocks in `App.lateResult.test.tsx`.
  - `workspace()` and `opened()` in `App.reopen.test.tsx`; T-8.
- reopen.mjs: fixture path, `LOCALAPPDATA = SCRATCH`, `mk`, `stepChanged`'s close wait, `hookRelink`, the RECORDED MUTATIONS header, and that it checks no hash.
- The README Reopen entry; KNOWN-LIMITATIONS item 85's two lines and the clauses §10 item 5 names; `styles.css`'s `.filter-active` rule.
- The P6 sight list is the PLAN node `operator-sitting-queue`, whose title names P6 sights.
- The verbatim string is byte-identical to ADV-2026-12-04-01's line, checked by script at b1b9c9ce, and stands once in the form.
- Amendment 1 item 1: the text above the amendment, minus the separating LF, is 33171 bytes with sha256 ae44b2bf…7ad9. Matches.
- Amendment 1 item 5: the filed regression time of 315766 ms is in the cited tester report's console line.
- Not checked by me: Amendment 1 item 4's gh overlap rows (I ran no gh).

**Not true or incomplete:**
- §0 (the writers of the view's filter) names only the admission's rebinding. `admit` in `workspaceState.ts` also writes `filter: null` in its first-view branch. Harmless, since it writes null; see D-2.
- §4's harness span for `App.reopen.test.tsx`'s stand-ins includes that file's own `./streaming/viewportStreamManager` mock, which answers every request `issued`. It cannot be taken together with §3's baseline stand-in; see D-1.
- Not a fact stated in the form, but on its seam: `ApplyFilterDeps.getActiveFilter`'s doc comment in `App.tsx` states the same guarantee as the `applyFilter` sentence, and §2.6 does not list it; see C-1.

## 2. Tests

All six are written against real interfaces:
- `.filter-active`, `.filter-predicate`, `.filter-apply`, `.filter-clear`, `.clause-switch`.
- `SkpCallError` from the mocked client.
- `logSessionEvent("filter-recovery-failed", …)`, recorded by the log stand-in.
- The `requestViewport` and `reissueUnrestricted` shapes.
- `requestViewportWithSingleRetry` retries only on a resolved `throttled`, so a rejection reaches `applyFilter`'s catch, as T-R5 needs.

Red on main and green on a correct fix, where the form says:
- **T-R1, T-R2:** on main there is no `.filter-not-applied`, so red. Both run in both `handleReopened` branches. The "no card enabled" case is green on both, because `combineClauses` gives null.
- **T-R3:** while in flight, main shows Applied, so red.
- **T-R4:** green on both. Its Clear and switch-off cases set `appliedFilter` to null, so neither line shows whatever the mark is. Only its Apply case tests anything.
- **T-R5:** case 2 shows Applied on main, so red. The recovery's filter is `getActiveFilter()`, the ref, so `toBe` against the first request's recorded object holds in both branches.
- **T-R6:** green on both. Its third case ("a card change") is empty of meaning if that change switches the one card off; see D-3. Its Apply case alone carries M6.

## 3. Mutations

Each fails at an assertion. vitest strips types and does not type-check, so an unused prop or wrapper does not stop the run.
- **M1:** T-R1's `.filter-active` null assertion.
- **M2:** T-R2's `.filter-not-applied` read.
- **M3:** T-R3's line after `issued`.
- **M4:** T-R4's Apply case.
- **M5:** T-R5's candidate case 1. Nothing else clears: the Apply was refused, so no commit runs.
- **M6:** T-R6's same-text Apply, a new object, so `!==` the mark.
- **M1 in the e2e:** under M1, R1 to R9 and E-CHANGED read the same as on main. R2 is the only `.filter-active` read before E-REFUSED, and it is not on a reopen. So the run reaches E-REFUSED and fails there on `.filter-active` present.

None is hidden by another test failing first.

## 4. Call sites and the mirror

Grep of non-test sources under frontends/shell/src for requests carrying `activeFilterRef.current` or the session's `currentFilter`:
- `applyFilter`'s recovery: B3 and C2, and B4 and C3 through the two `queryWithFilter` hooks.
- `makeDebouncedViewportQuery`: B2.
- The baseline first look: B1. The candidate first look: C1.
- The Colour-by refill: B5 and C4.
- `candidateArmSession` `handleViewportChange` → `onCameraChange(bbox, currentFilter)`: C5. The fit-view plan inside `onTerminal`: C6.
- `tileViewportStreamManager` `mintAndStart` reads `this.currentFilter`. That field is set only past `onCameraChange`'s frame check, so it is inside C5's chain.

The table is complete for the ref and `currentFilter`; no site is missing.

Outside that definition, two more requests carry the view's filter, which in the filter-only branch is the marked object itself:
- `TableTab`'s effect → `TableSource.start(viewFilter)`, which runs at once when the Table tab is shown at a reopen.
- The export scope: `resolveScope` → `filterAsApplied`.

Both are under §1's left-out item 4, but §1's claim and §5's mirror are not scoped to exclude them; see C-2.

- **T-R5 pins the re-issue** of ADV-2026-12-04-01 item 5, second bullet: yes, in both arms, with M5 for the candidate wrapper.
- **T-R6 tests the mirror** as §5 states it: in part (D-3).
- B2, a baseline pan after a refused first look, has no test of its clear. It is the baseline arm only, reachable through the dev-gated switch, so it does not block; it rests on B1's seam, which T-R3 tests.

## 5. E-REFUSED (route 1)

The prediction holds up on reading:
- `read_project`:
  - `workspace` refuses only when the filter differs from what the enabled clauses combine to, and both strings are edited alike.
  - `check_spelling` needs the canonical bytes, which an ASCII edit inside a string keeps.
- `Projects::open_project`:
  - It checks no workspace text against the schema.
  - The lineage hash covers the untouched lineage file.
- The first look is refused at the call, before any ticket:
  - kernel/tests/skp_admission.rs calls `host.viewport_query` with `bbox: None` and a filter naming a column the dataset lacks, and gets `skp.filter_unknown_column` back as an error (ADR-019 Decision 1: validation before any ticket is minted).
  - The open path form's §5 saved-filter row says "refused before any ticket", citing `predicate_admit_error_of` and `filter_error_of`.
  - command-bar.mjs's E-REFUSE shows a double-quoted unknown name refused with that code on the same path (`applyFilterWith` → `reissueUnrestricted(null, filter)`).
- The worker's own read still comes first (ADV-2026-12-04-02 item 2).

Store and edit:
- The step runs on `LOCALAPPDATA = SCRATCH` and edits only `FOLDER_R/project.spatial`.
- `dropFolders` lists explicit paths, so `FOLDER_R` must be added to it; §3 says it is.

Fixture hash: reopen.mjs checks none, as §3 says. The value §3 names stands in the OPEN-FIRST-LOOK form at the cited place and in the filed series records.

## 6. Runs and ceilings

- Debug build: 45 minutes. Each mutation's focused vitest: 10 minutes. Five suites once at the final candidate; `selection` and `recording` not run; M1 observed once.
- Suite bounds and the full-vitest bound: the advisor's (Amendment 1 item 5).
- Two runs name no bound (D-4):
  - The M1 `reopen` run; it reads as @@BOUND-reopen but does not say so.
  - The focused run that records the tests' red at the unit-test commit.
- Ceilings:
  - CEIL-UNIT looks short. The harness alone (App.reopen's mocks plus the two stand-ins) is about half of it, and six tests cover two arms and two branches.
  - CEIL-TOTAL is below the sum of the per-path ceilings.
  - The rest look plausible.

## 7. Posture

Posture (a): changes nothing. The piece adds a panel line built from text the Applied line already shows, adds no grant, export, socket or predicate-admission path, and docs/09 (read whole) is untouched.
Posture (b): changes nothing. No data-plane ticket, origin or consumer is added or changed; every request is one that exists today, with the same filter argument and order. (ADR-019 read from its head through its Decision 1; ADR-020's headings only.)
Posture (c): changes nothing. No Tauri command, no capability (capabilities/default.json is untouched) and no new e2e hook; E-REFUSED uses existing hooks and edits its own file from Node.

## 8. Findings

The form is the architect's wording, not the human's. Under AUTONOMY §31 the worker applies these words with no re-gate, and the PR body lists them. The form is append-only, so they are carried by an amendment. Each Old was counted by script against the form as it stands: each count is 1, and a tampered control counts 0. No ruled clause was found untrue.

**C-1. Correctness, words only.**
- **Evidence:** `ApplyFilterDeps.getActiveFilter`'s doc comment in `App.tsx`. Verbatim spans: "since this ref is only ever written by" and "`commitActiveFilter`, which nothing in this function calls before a mint actually succeeds." Both are untrue at the base:
  - `handleAdmitted`'s setter writes the ref (null).
  - `changeClauses`' commit writes it through `commitFilterChange` directly.
  - `handleReopened` writes it with a filter no request has issued.
  - So its claim to double as the last successfully-issued filter fails after a reopen. This is the same guarantee ADV-2026-12-04-02 item 1 put inside change A, on the B3/C2 seam this piece hooks.
- **Placement:** whether this second comment region is inside A on the same terms is the advisor's to confirm if the custodian reads it as a scope addition. It is the same path, a comment-only region; the App.tsx overlap rows are compared at each PR's turn.
- **Old (1):** `- The comment at `:2025-2030` is checked, and changed only if it becomes untrue.`
- **New:** `- The comment at `:2025-2030` is checked, and changed only if it becomes untrue.` followed by a new line: `- The doc of `ApplyFilterDeps.getActiveFilter` in `App.tsx` (that the ref doubles as the last successfully-issued filter, since only `commitActiveFilter` writes it) is reworded to what holds by the code: `handleAdmitted`, `commitFilterChange` and `handleReopened` write the ref, and after a reopen it can hold a filter no request has issued. It is a region where comment lines alone change, on ADV-2026-12-04-02 item 1's terms.`
- **Clause check against the code:**
  - The three writers: the `setActiveFilter` setter in `handleAdmitted`, the `commitFilterChange` body, and both `handleReopened` branches.
  - "can hold a filter no request has issued": the ref is set before the first look's call.

**C-2. Correctness, words only.**
- **Evidence:** §1's claim and §5's mirror speak of "a request". `TableTab` issues `TableSource.start(viewFilter)` as soon as the Table tab is shown at a reopen. The view's filter there is the saved filter, the marked object itself in the filter-only branch. After a transient first-look refusal (which §0 Reach counts as ordinary use), that request can be issued while the line stays, by design. The export scope reads the same filter (`resolveScope`'s `filterAsApplied`).
- ADV-2026-12-04-01 item 2 and item 5's mirror read, in item 5's context, as the ref's requests. I report no untruth in them; the advisor may confirm.
- **Old (1):** `only for a filter that a request carried to an issued outcome in this admission.`
- **New:** `only for a filter that a map request (a site of §2.4, or an Apply's or a card change's own request) carried to an issued outcome in this admission. The Table tab's and the export's own requests, which read the view's filter, are not map requests and clear nothing (§1, left out 4).`
- **Old (1):** `- **Mirror:** a reachable state shows the not-applied line for a filter whose request was issued.`
- **New:** `- **Mirror:** a reachable state shows the not-applied line for a filter whose map request (as §1's claim defines it) was issued.`
- **Clause check against the code:**
  - `TableTab`'s prop `viewFilter={activeFilter}`.
  - `resolveScope` reads `bound.filter`.
  - Neither is in §2.5's clearing places.

**D-1. Documentation, words only, must-fix before merge.**
- **Old (1):** ``- `App.reopen.test.tsx`'s client, dialog, log, events and canvas stand-ins (`:40-158`), with `openProject` answering from a queue;``
- **New:** ``- `App.reopen.test.tsx`'s client, dialog, log, events and canvas stand-ins (its `vi.mock` blocks for `./skp/client`, `./skp/dialog`, `./diagnostics/log`, `./skp/events` and `./canvas/WorkingCanvas`; not its `./streaming/viewportStreamManager` block, which answers every request issued and which §3's baseline stand-in replaces), with `openProject` answering from a queue;``

**D-2. Documentation, words only, must-fix before merge.**
- **Old (1):** ``and the admission's rebinding (`frontends/shell/src/workspace/workspaceState.ts:158`)``
- **New:** ``and the admission (`admit` in `frontends/shell/src/workspace/workspaceState.ts`: its first-view branch and its rebinding, each of which writes null)``

**D-3. Documentation, words only, must-fix before merge.** Without this, T-R6's third case can pass whatever the mark is.
- **Old (1):** `With the first look held, a card change issued shows no not-applied line.`
- **New:** `With the first look held, a card change that leaves an enabled card (a second card added through the bar), issued, gives "Applied: " + the cards' combination, and no not-applied line.`
- **Clause check:** `changeClauses` → `applyFilterWith` → `commitFilterChange` with `filter.clauses.set` → `combineClauses` gives a new object, so M6 leaves the mark.

**D-4. Documentation, words only, must-fix before merge.** No figure proposed.
- **Old (1):** ``   - **M1:** one `reopen` run on a tree that carries M1, recorded in the series report.``
- **New:** ``   - **M1:** one `reopen` run on a tree that carries M1, recorded in the series report, under @@BOUND-reopen.``
- **Old (1):** `The tests land in a commit before the change, and their red there is recorded by the focused run.`
- **New:** `The tests land in a commit before the change, and their red there is recorded by the focused run, under the bound the advisor names for it.`

**D-5. Documentation, must-fix before merge, no words.** CEIL-TOTAL (650) is below the sum of §7's per-path ceilings (652). Which figure moves is the custodian's and the advisor's.

## Files read (all under D:/wt/read-1204a/)

- **Form:** governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md, whole.
- **Rulings, whole** (state/directives/): 2026-12-04-advisor-ruling-adv-2026-12-04-01-…, 2026-12-04-advisor-ruling-adv-2026-12-04-02-…, 2026-12-01-advisor-ruling-adv-2026-12-01-20-…, 2026-12-01-advisor-ruling-adv-2026-12-01-04-…, 2026-11-29-advisor-ruling-adv-2026-11-29-06-…, 2026-11-16-advisor-ruling-adv-2026-11-16-06-….
- **Ruling, in part:** state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-27-…, items 5 (end) to 8.
- **Consults:** state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md, by grep lines only. The architect's proposal: byte size only, not read.
- **Other forms:** governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md (§5 saved-filter row; Amendment 2 (7), changes 29 and 30); governance/forms/frontends/OPEN-FIRST-LOOK-FILLS-FIT-VIEW-PREREGISTRATION.md (the hash line).
- **Records:** state/consults/gates/2026-11-30-shell-migration-milestone-5-pr-a-base-series-at-6bc40126-tester-report.md (step 6 line, greps).
- **Governance:** governance/PLAN.yaml (node `operator-sitting-queue`); governance/AUTONOMY.md (§21 greps).
- **Shell sources** (frontends/shell/src/):
  - App.tsx, in parts: `admitAndResetStaleUiState`, `requestViewportWithSingleRetry`, `ApplyFilterDeps`, `applyFilter`, `makeDebouncedViewportQuery`, the ref declarations, `commitFilterChange`, `applyFilterWith`, `handleAdmitted`, `handleReopened`, `reportViewportOutcome`, the `[admitted]` effect, `transit`, the Colour-by effect, `changeClauses`, `handleSaveProject`'s head, the JSX for FilterPanel, FeaturePanel, PublishPanel and TableTab.
  - filter/FilterPanel.tsx, whole.
  - workspace/viewTransitions.ts (`applyViewTransition`), workspace/filterClauses.ts (`combineClauses`), workspace/workspaceState.ts (`admit`), workspace/scope.ts (grep).
  - residency/candidateArmSession.ts (`issueUntiledQuery` to `stop`, plus greps).
  - streaming/tileViewportStreamManager.ts (`onCameraChange`, `mintAndStart`); streaming/viewportStreamManager.ts (`requestViewport`, grep).
  - table/tableSource.ts (`start`); table/TableTab.tsx (start effect).
  - project/openProject.ts (`reopenApply`); canvas/WorkingCanvas.tsx (`withinAttributes`); styles.css (`.filter-active`).
  - App.reopen.test.tsx, whole; App.lateResult.test.tsx, header to the candidate mock.
- **e2e and records:** frontends/shell/e2e/reopen.mjs, whole; frontends/shell/e2e/README.md (Reopen entry, cut); greps of e2e/*.mjs; KNOWN-LIMITATIONS.md (item 85's lines).
- **Kernel:** kernel/src/project/file.rs (`write_project` to `filter`); kernel/src/project/mod.rs (`open_project`); kernel/src/project/strict_json.rs (`check_spelling`); kernel/tests/skp_admission.rs (the unknown-column test); kernel/src/skp.rs (grep).
- **Docs and capabilities:** docs/09_Security_and_Privacy.md, whole; docs/adr/ADR-019-… (head to Decision 1); docs/adr/ADR-020-… (headings); frontends/shell/src-tauri/capabilities/default.json.

## Commands run (all exit 0; read-only, `git -C` only)

1. `git -C … rev-parse HEAD`; `git -C … diff --stat b1b9c9ce… HEAD -- frontends kernel engine protocol renderer docs` (empty); `mkdir -p D:/wt-data/fp-formgate-rev`.
2. `wc`, `ls`, `cat -n`, `sed`, `grep`, `awk` and `find` reads over the files above (about 50 calls).
3. `node D:/wt-data/fp-formgate-rev/check1.mjs`: the form's bytes and hash above Amendment 1, and the verbatim string against the ruling at b1b9c9ce.
4. `node D:/wt-data/fp-formgate-rev/olds.mjs <form>`: each Old's count, with a tampered control.
5. Read-tool and Grep-tool calls on the files listed.

No build, test, npm, cargo or gh was run. No file in any checkout was written; the only files written are the two scripts in D:/wt-data/fp-formgate-rev.

REPORT PATH: state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-form-gate-reviewer.md
