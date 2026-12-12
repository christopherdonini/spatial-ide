# Preregistration: shell-filter-panel-says-applied-after-a-refused-reopen (full form)

*Everything below is paraphrase unless it is marked verbatim. The verbatim spans are byte-copied from my own Reads at the base. Rulings are cited by id and item. This form refers to its own parts by section and item.*

- **Proposed path:** `governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md`
- **Node:** `shell-filter-panel-says-applied-after-a-refused-reopen` (the custodian's PLAN node; cited without a line).
- **Authority:**
  - ADV-2026-12-04-01 items 1 to 14;
  - ADV-2026-12-03-19 item 5;
  - ADV-2026-12-03-24, items 1 to 4;
  - ADV-2026-12-03-27 item 6;
  - ADV-2026-11-16-06 items 2 and 4;
  - ADV-2026-11-29-06 item 2;
  - ADV-2026-11-18-02 item 2;
  - ADV-2026-12-01-20 item 3;
  - the worker's read (`state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md`);
  - my proposal (`state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-class-and-form-architect-proposal.md`).
- **Reuse index:** carried byte for byte as the custodian gave it. It is the output of tools/reuse.mjs in the read-only reuse clone at 89bbac37, run on 2026-12-04:
  `No prior art recorded for "a filter panel that says applied only for a filter whose request was issued, after a reopen restores a saved filter". Research it before planning an implementation.`
  It is a miss, and nothing is reused. The mechanism is drafted from this repository's code alone.
- **Drafted by:** the architect, on the custodian's brief. **Every `path:line` in this form is at b1b9c9ce26f5b3775ab4f078dcdc012afb45ae4a unless it names another commit.** That commit is on main. No cite carries a hash, because none is invoked as binding text. The one verbatim span is item 4's string, which §2.3 places.
- **Committed before any code.** Once committed, the form is append-only. An amendment made after any outcome has been seen says so in its first line.
- **Gates:** the architect and the reviewer, on the full form (ADV-2026-12-04-01 item 1).
- **Values the custodian fills at commit** (each `@@`):
  - @@OVERLAP-ROWS (§8);
  - @@WALL-reopen, @@WALL-filter-panel, @@WALL-command-bar, @@WALL-project and @@WALL-regression. Each is the wall time of the last filed green run on main's tree, with the path of its report;
  - @@BOUND-reopen, @@BOUND-filter-panel, @@BOUND-command-bar, @@BOUND-project and @@BOUND-regression (§10);
  - @@VITEST-FULL (the last filed time of the full vitest, with its report) and @@BOUND-VITEST-FULL (§10);
  - @@CEIL-APP, @@CEIL-PANEL, @@CEIL-CSS, @@CEIL-UNIT, @@CEIL-REOPEN, @@CEIL-README, @@CEIL-KL, @@CEIL-PATHS and @@CEIL-TOTAL (§7).

## §0 Disclosure

**The state, as the code stands at the base:**
- The panel shows "Applied:" with the view's filter's predicate whenever that filter is not null (`frontends/shell/src/filter/FilterPanel.tsx:127`). App passes it the view's filter (`frontends/shell/src/App.tsx:912`, `:2258`).
- `handleReopened` writes the saved filter into `activeFilterRef` and into the view's filter in the admission's turn, before any request is sent (`App.tsx:1215-1241`). The first look then sends it: in the baseline arm at `:2031`, and in the candidate arm at `:1834`.
- If that request is refused, superseded, stopped or ends with the session, nothing rewrites the view's filter, and the panel still says "Applied:".
- The worker's read finds that no other writer puts an unsent filter in the view. The writers of `activeFilterRef` at the base are `:1068` (`commitFilterChange`, after an issued outcome), `:1188` (`handleAdmitted`, which writes null) and `:1226`/`:1229` (`handleReopened`). The writers of the view's filter are the two transitions (`frontends/shell/src/workspace/viewTransitions.ts:114-125`) and the admission's rebinding (`frontends/shell/src/workspace/workspaceState.ts:158`). The grep was over non-test sources at the base.

**Reach:**
- A project file is plain text (docs/01). A filter saved against a column that the reopened file no longer carries is refused at the first look. That happens with a hand edit, or with a file that lost or renamed a column (ADV-2026-12-03-24 item 3).
- Transient refusals reach the same state, and so do a first look still in flight, a superseded one and a session that ends.
- All of these are ordinary use, so the case blocks and is not excused as timing.

**The two objects** (ADV-2026-12-04-01 item 5):
- **Card branch** (`App.tsx:1225-1227`). The ref takes one result of `combineClauses`, and the reducer's `filter.clauses.set` builds its own (`viewTransitions.ts:121-125`). `combineClauses` builds a new object on each call (`frontends/shell/src/workspace/filterClauses.ts:35-40`). So these are two objects whose predicates are equal.
- **Filter-only branch** (`:1228-1230`). The ref and the view hold the same object, because `filter.apply` stores the object it is given (`viewTransitions.ts:114-120`).
- **Saved cards with none enabled.** `combineClauses` gives null, the ref is null and nothing is sent under a filter.

**Recovery re-issue reach.**
- When an Apply or a card change is refused, `applyFilter` re-issues `getActiveFilter()`, which is the ref, over the last box (`App.tsx:376-380`, through `applyFilterWith` at `:1119-1129`). After a reopen whose first look was refused, the ref is the saved filter, which was never sent.
- If the first refusal was transient, the re-issue can be issued, and the data then shows under the saved filter.
- The doc comment at `App.tsx:353-355` says the recovery's predicate "minted once before" and cannot be refused on filter grounds. That is untrue after such a reopen. §2.6 corrects it.

**Drafting.** I drafted this form by reading only, at the base. I ran nothing. I am the model the architect's definition names. What I did not read is under "Not read".

## §1 Claims and class

- **Class (a)** (ADV-2026-12-04-01 item 1): the full form and both gates.
  - The piece changes what the operator is told about whether their filter applies. That is a property under test (`governance/AUTONOMY.md` §21a; ADV-2026-11-16-06 item 2 (a)).
  - It adds a string the operator sees, so it is outside §21c's "no new user-visible behaviour".
- **Claim:**
  - After the change, the Filter section shows "Applied: {predicate}" only for a filter that a request carried to an issued outcome in this admission.
  - From a reopen's admission until such an outcome, or until a committed filter change, the section shows item 4's not-applied line in its place. This holds in both residency arms and in both of `handleReopened`'s filter branches.
- **Operation class (ADR-006):** pure presentation.
  - The mark is UI state of App. It is not in the workspace and records no step.
  - It is not saved and is not undoable, because there is nothing to undo.
  - It sends no request and causes no side effect.
- **The form may not claim:**
  - that the map shows data, or that a refusal is gone;
  - that the saved filter is valid;
  - anything about the cards' switches;
  - that the line tells "still under way" apart from "refused". ADV-2026-12-04-01 item 3 (i) rules one line for both;
  - any timing or performance claim (docs/08: nothing is measured);
  - anything about macOS or Linux, where nothing is run;
  - anything about the baseline arm beyond its unit tests, since no e2e runs it.
- **Left out and named** (ADV-2026-12-04-01 item 10). The piece fixes none of these and claims none of them fixed:
  1. the empty map;
  2. baseline's repeat of the refusal strip at each settled pan or zoom;
  3. a card still shown switched on;
  4. the Table and Export scopes, which read the view's filter;
  5. a scan that fails after an issued mint;
  6. a late first-look rejection beside a new filter;
  7. the candidate session's `currentFilter` divergence.
  - Item 85's source comment and the PLAN node name this list (§2.7).
- **Posture** (ADV-2026-11-29-06 item 2; ADV-2026-12-04-01 item 12). The posture is each gate's.
  - My reading of the paths: the piece touches no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, adds no command and admits nothing on the data plane.
  - I did not read docs/09, ADR-019 or ADR-020 at the base.
  - Each gate gives the three sentences. A "changes" or a "cannot say" brings the piece to the human.

## §2 The change (A)

**2.1 The marked object.**
- The mark is App state, `{ dataset, filter }`, with a synchronous ref mirror. `filter` is the object that `handleReopened` leaves in `activeFilterRef.current`, and only when that is not null.
  - In the card branch it is the ref's `combineClauses` result, not the view's object.
  - In the filter-only branch it is the one shared object.
  - With no enabled card, or with no saved filter, there is no mark.
- `handleReopened` sets the mark after its branch, in the same turn.
- `handleAdmitted` clears it first, for every open and every reopen.
- The names are the worker's.

**2.2 How the panel's rule reaches the mark.**
- App passes `FilterPanel` one new boolean prop, which is true while a mark stands for the admitted dataset. The panel never compares identities.
- The predicate shown is `appliedFilter.predicate`, the view's filter. While a mark stands, the view's predicate equals the mark's:
  - in the card branch, by `combineClauses` over the same cards;
  - in the filter-only branch, because the object is the same.
- No writer of the view's filter runs while the mark stands without clearing it (§0's writers).

**2.3 The panel's rule** (ADV-2026-12-04-01 item 4).
- While the mark stands and `appliedFilter` is not null, the panel shows one line instead of the Applied line. Its text is the ruling's string (verbatim, byte-copied from `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-01-the-filter-panel-node-class-a-change-a-its-not-applied-line-the-form-drafted-now-for-both-form-gates.md:22`):
  ```text
  Saved with the project, not applied: {predicate}
  ```
- `{predicate}` is `appliedFilter.predicate`, exactly as the Applied line shows it at `FilterPanel.tsx:127`.
- The element is a `<p>` with the class name **`filter-not-applied`**.
- Otherwise the Applied line shows as today: `.filter-active`, with the same text.
- The two lines never show together.
- `styles.css` adds `.filter-not-applied` to `.filter-active`'s rule (`frontends/shell/src/styles.css:627`).
- No other string the operator sees is added.
- The string is a P6 placeholder, and the P6 sight list gains its row (§7, §10).

**2.4 Every call site that sends a request carrying the ref's filter.**

| # | Site (path, function) | Arm | Can it run while the mark stands? | Does an issued outcome clear the mark? |
|---|---|---|---|---|
| B1 | `App.tsx` `[admitted]` effect, first look, `issueViewportQuery(null, null, activeFilterRef.current)` (`:2031`) | baseline | yes, it is the mark's request | yes, through the seam (2.5 (a)) |
| B2 | debounced pan or zoom, `makeDebouncedViewportQuery` (`:412-420`), bound at `:2008-2020`, which reads the ref when it fires | baseline | yes, after a refused first look | yes, through the seam |
| B3 | `applyFilter`'s recovery re-issue (`:376-380`) through `applyFilterWith`'s `requestViewport` (`:1119-1126`) and then `issueQueryRef` (`issueViewportQuery`) | baseline | yes, after a refused Apply or card change | yes, through the seam; T-R5 |
| B4 | the dev-only `queryWithFilter` hook's recovery (`:1968-1994`) | baseline, instrumented builds only | yes | yes, through the seam (same function) |
| B5 | the Colour by refill, `issueQueryRef(null, null, activeFilterRef.current)` (`:2145`) | baseline | not by reading: it needs `attributesNotHeld === dataset`, which only a decoded batch sets (`frontends/shell/src/canvas/WorkingCanvas.tsx:1091-1096`, `App.tsx:2374`), and a batch needs an issued request, which has already cleared the mark | yes in any case, through the seam |
| C1 | first look, `session.reissueUnrestricted(null, activeFilterRef.current)` (`:1834`) | candidate | yes, it is the mark's request | yes, through the wrapper (2.5 (a)) |
| C2 | recovery re-issue (B3's path) through `issueQueryRef` (`:1801`) | candidate | yes; with no frame, `reissueUnrestricted` still issues (`frontends/shell/src/residency/candidateArmSession.ts:1738-1808`) | yes, through the wrapper; T-R5 |
| C3 | the dev-only `queryWithFilter` hook's recovery (`:1804-1828`) | candidate, instrumented builds only | yes | yes, through the wrapper |
| C4 | the Colour by refill (`:2145`) through `issueQueryRef` | candidate | not by reading (as B5) | yes in any case, through the wrapper |
| C5 | tile requests, `handleViewportChange` then `onCameraChange(bbox, currentFilter)` (`candidateArmSession.ts:1557-1719`, `:1575`) | candidate | not by reading: there is no frame until the first look's terminal establishes it (`:1451-1453`), and with no frame a pan asks for nothing (ADV-2026-12-03-24 item 1; the worker's read). A frame follows an issued first look, which has already cleared the mark | not hooked: this site never carries a marked filter |
| C6 | the fit-view plan inside `issueUntiledQuery` (`candidateArmSession.ts:1517-1532`) | candidate | only after C1's or C2's request is issued | not hooked, as C5 |

An Apply's own primary request carries a new `Filter` object, not the ref's, so it is not in the table. Its issued outcome clears the mark through 2.5 (b).

**2.5 The clearing places.**
- **(a) At the issue seams, on an issued outcome.** The mark clears when the request's filter argument is the marked object (`===`), the dataset is the mark's, and the effect is still the admitted one (`forThisEffect` / `admitted.dataset` against `admittedDatasetRef.current`).
  - Baseline: inside `issueViewportQuery`'s `.then` (`App.tsx:1943-1955`).
  - Candidate: a local wrapper around `session.reissueUnrestricted`, used both at `issueQueryRef` (`:1801`) and at the first look (`:1834`).
  - No other outcome kind clears.
- **(b) `commitFilterChange`** (`:1066-1075`) clears the mark. Every committed Apply, Clear or card change has been issued (`:394-397`, `:1130-1133`).
- **(c) `handleAdmitted`** clears the mark.
- Nothing else clears it.

**2.6 Doc comments made true** (ADV-2026-12-04-01 item 6). The words are the worker's, and both gates read them.
- The `appliedFilter` prop's doc (`FilterPanel.tsx:15-17`) states what the prop holds after the change: the view's filter, which the panel shows as Applied unless the new prop says it has not been sent.
- The new prop gets its own doc.
- `applyFilter`'s sentence at `App.tsx:353-355` (that the recovery's predicate minted once before and cannot be refused on filter grounds) is reworded to what is true after a reopen.
- The comment at `:2025-2030` is checked, and changed only if it becomes untrue.

**2.7 The left-out list.**
- Item 85's source comment (`KNOWN-LIMITATIONS.md:238`) names the seven matters of §1, in the advisor's words, in the KNOWN-LIMITATIONS-only commit (§10).
- The PLAN node's summary names them, in the custodian's commit.

**2.8 Declared unchanged:**
- every request, its filter argument and its order;
- O-16 (the saved filter and cards apply whole and as saved), O-17 and T-8;
- the refusal strip (`viewportRefusal`, `reportViewportOutcome` `:1597-1635`);
- what a save writes (`handleSaveProject`, from `:2181`);
- baseline's repeat;
- `.filter-active`'s text and class;
- `reopenApply` and `openProject.ts`;
- every existing test that reads `.filter-active`. My grep at the base finds none that reads it while a reopen's first look stands unissued.

## §3 Fixtures

- **Unit tests:** no file fixture. Workspaces come from the `workspace()` and `opened()` helpers, in the shape `App.reopen.test.tsx:189-211` uses.
  - Baseline stand-in: the `ViewportStreamManager` module boundary in the shape that App calls (`App.tsx:1942`, `requestViewport(bbox, bboxCrs, undefined, filter)`).
  - Candidate stand-in: the `startCandidateArmSession` module boundary in the shape that App calls (`:1801`, `:1834`, `reissueUnrestricted(bbox, filter)`), as `App.lateResult.test.tsx:241-292` and `:301` onward stand them.
  - Each request is a deferred that the test settles, in order, recording its filter object.
- **e2e:**
  - `filter-zoned.parquet` at the path `frontends/shell/e2e/reopen.mjs:44` names. The suite reads it and copies it into its own folders.
  - `reopen.mjs` checks no hash. The series report records its sha256 before and after each run, expected 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 (the value in `governance/forms/frontends/OPEN-FIRST-LOOK-FILLS-FIT-VIEW-PREREGISTRATION.md:437`).
  - Each other suite keeps the fixtures its README entry names. There is no new fixture.
- **E-REFUSED's route** (ADV-2026-12-04-01 item 8): route 1, by my read of the kernel's reopen.
  - **Steps:**
    - In a new folder `FOLDER_R` (`mk("refused")`), copy the fixture as `parcels.parquet`, open it, and Apply `"zone" = 'residential'` in the filter panel. That gives one card, enabled.
    - Save into `FOLDER_R` through `e2eSaveProjectToFolder`; the answer is `asked`.
    - Open another file and wait for the close of `FOLDER_R`'s handle, as `stepChanged` does (`reopen.mjs:356-362`). The window's open holds the project's lock, as R4 shows.
    - In `FOLDER_R/project.spatial`, replace the JSON-escaped text of the clause by bytes, never by re-serialising: `"zone"` becomes `"zone_gone"`, which the fixture lacks.
    - The replacement must hit exactly two places, `workspace.filter.predicate` and `workspace.clauses[0].text`. Otherwise the step fails by name before the reopen.
  - **Predicted outcome** (by reading `kernel/src/project/file.rs:153-159`, `:389-403` and `:227-242`, and `kernel/src/project/mod.rs:703-889`):
    - `read_project` takes the edited bytes. The filter still equals what the one enabled clause combines to, and an ASCII edit inside a string keeps the canonical spelling.
    - The lineage file and the data file are untouched.
    - `hookOpen(FOLDER_R)` answers `admitted`. The reply carries the edited filter and card, and `handleReopened` takes the card branch.
    - The first look is refused as `skp.filter_unknown_column`. This is predicted from `command-bar.mjs:521`, which asserts that code for an unknown column on the same request path, and from item 85's comment. The engine's predicate check was not read.
  - **Second route, named and not used:** `reopen.mjs`'s own `e2eRelinkFile` slot (`hookRelink`, `:186`, the one R9 drives), with a data file that lacks the column. PR 363's slot is not on main.
  - If route 1 does not reach the state (an answer other than `admitted`, or a first look not refused), it goes to the advisor (item 8), with no change and no second route tried.
- The step runs on the suite's own store (`LOCALAPPDATA` = `SCRATCH`, `:36`) and edits only `FOLDER_R/project.spatial`. `dropFolders` removes `FOLDER_R`.
- If the map stays empty after Clear in the default arm, that is a finding. It goes to the advisor before anything is changed for it (item 8).

## §4 Tests (one mutation each)

**How red is read:**
- A mutation is observed by applying it alone, running the focused vitest (or the suite) and recording the failure text with the commit of the tree. Then it is reverted.
- A `verify-mutation` run is a record check, never an observation of a mutation.
- No test-first claim is made. The tests land in a commit before the change, and their red there is recorded by the focused run.

All unit tests are in a new file, **`frontends/shell/src/App.reopenNotApplied.test.tsx`**. Its harness has:
- `App.reopen.test.tsx`'s client, dialog, log, events and canvas stand-ins (`:40-158`), with `openProject` answering from a queue;
- the two boundary stand-ins of §3.

Each test drives the real `App`, `AdmissionPanel`, `FilterPanel` and `ClauseCards`.

| Test | Asserts | Main at b1b9c9ce / after | Mutation (applied alone; expected failure) |
|---|---|---|---|
| **T-R1** "T-R1 (baseline arm): a reopen whose first look is refused shows the not-applied line and no Applied line, with saved cards and with a saved filter alone" | For each branch (one enabled and one disabled card; a filter with no card), after the first request rejects with `SkpCallError` (`skp.filter_unknown_column`): `.filter-not-applied` reads the string with the saved predicate, and `.filter-active` is null. With cards of which none is enabled, neither line shows. | red / green | **M1:** `FilterPanel` renders the Applied line whenever `appliedFilter` is not null, ignoring the new prop. Fails: `.filter-active` is present. |
| **T-R2** "T-R2 (candidate arm): the same, through the session's first look" | As T-R1, with the first `reissueUnrestricted` rejecting; both branches. | red / green | **M2:** `handleReopened` sets no mark. Fails: `.filter-not-applied` is null. |
| **T-R3** "T-R3 (both arms): the not-applied line stands while the first look is in flight, and its issued outcome turns it into Applied" | With the first request held, the not-applied line shows. After it resolves `issued`, `.filter-active` reads "Applied: " + the saved predicate, and the not-applied line is gone. Both branches. | red (in flight shows Applied on main) / green | **M3:** neither the baseline seam nor the candidate wrapper clears the mark. Fails: the not-applied line after `issued`. |
| **T-R4** "T-R4 (candidate arm): after a refused first look, Clear, a valid Apply and a card change each leave no not-applied line" | Each from its own reopen: Clear issued leaves neither line; Apply `zone = 'a'` issued gives "Applied: zone = 'a'"; switching the one card off, issued, leaves neither line. | green / green | **M4:** `commitFilterChange` does not clear the mark. Fails: the Apply case shows the not-applied line with the new predicate. |
| **T-R5** "T-R5 (both arms): a refused Apply's recovery re-issue of the saved filter, when issued, turns the line into Applied; when refused, the line stands" | First look rejects `skp.too_many_pending_streams`; Apply of `nope = 1` rejects `skp.filter_unknown_column`; the recovery request's filter is the marked object (`toBe`). Recovery `issued` gives "Applied: " + the saved predicate. In a second reopen, recovery rejected leaves the not-applied line standing, and `filter-recovery-failed` is logged. | red (the second case shows Applied on main) / green | **M5:** at `:1801`, `issueQueryRef` is bound to `session.reissueUnrestricted` directly, as at the base, not to the wrapper. Fails: candidate, the not-applied line after an issued recovery. |
| **T-R6** "T-R6 (both arms), the falsification's mirror: no filter whose request was issued shows the not-applied line" | A reopen whose first look is issued gives Applied. With the first look refused, an Apply of the saved predicate's exact text (a new object, an equal predicate) issued gives "Applied: " + that text. With the first look held, a card change issued shows no not-applied line. | green / green | **M6:** `commitFilterChange` clears the mark only when the committed filter `===` the marked object. Fails: the same-text Apply shows the not-applied line. |
| **T-8** (`App.reopen.test.tsx:382`) | Unchanged, text and assertion. | green / green | Its own recorded mutation, not re-observed. |
| **E-REFUSED** (`frontends/shell/e2e/reopen.mjs`, run after E-CHANGED) | §3's route. After `admitted`: `.filter-not-applied` reads the string with `"zone_gone" = 'residential'`; `.filter-active` is null; the strip's code is `skp.filter_unknown_column`. The card's text and switch are recorded in the note and not asserted (left out 3). Then Clear in the panel: neither line, and `capturePixels` non-background > 0 within the step's bound. A red there is item 8's finding. | red (Applied on main) / green | **M1**, observed once on a tree that carries it: one `reopen` run, recorded in the series report (item 11). Expected: E-REFUSED fails on `.filter-active` present. |

- The strip's selector and the panel's Clear selector are read by the worker from `App.tsx`'s strip render and from `filter-panel.mjs`'s CLEAR' step. I did not read them.
- `selection.mjs` also has a step named E-REFUSED. The two names are in different suites and README entries.
- The "RECORDED MUTATIONS" header of `reopen.mjs` (`:19`) gains M1's entry in the commit that observes it.

## §5 Predictions · declared unchanged · invalidators · falsification

**Predictions:**
- T-R1, T-R2, T-R3, T-R5 and E-REFUSED are red on main and green after. T-R4, T-R6 and T-8 are green on both.
- Each of M1 to M6 turns its test red.
- `reopen`, `filter-panel`, `command-bar`, `project` and `regression` exit 0 at the final candidate. Each existing `.filter-active` read polls or follows an issued request, so the not-applied line shows in no step of theirs.
- In ordinary use, a reopen shows the not-applied line from its admission until the first look is issued, then Applied. This is item 3 (i), which this form does not reopen.

**Declared unchanged:** §2.8.

**Invalidators.** Each stops the piece and goes to the advisor:
- route 1 does not reach the state;
- C5 or C6 is found reachable while a mark stands;
- a writer of the view's filter or of `activeFilterRef` other than §0's is found;
- any existing test turns red;
- T-8's text needs a change;
- any request or its order changes.

**Falsification:**
- After the change, a reachable state in either arm shows "Applied: X" when no request carrying X was issued in this admission. Witnesses: T-R1 to T-R3, T-R5 and E-REFUSED.
- **Mirror:** a reachable state shows the not-applied line for a filter whose request was issued. Witnesses: T-R3, T-R4, T-R5 (issued case) and T-R6.

## §6 Instruments

- vitest:
  - focused by file and test name, for each mutation;
  - the full suite once at the final candidate.
- The e2e suites, run as their README entries give:
  - `reopen` (with E-REFUSED);
  - `filter-panel`;
  - `command-bar`;
  - `project`;
  - `regression`.
- The stand-ins' recorded filter objects. Identity is read with `toBe`, never by predicate.
- `capturePixels` (E-REFUSED after Clear).
- The size, by this command over the branch:
  `git diff --numstat <base>..<head> -- . ':!<this form>' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`
  The `<base>` is b1b9c9ce, or the merge base if main moves.

## §7 Declared values and ceilings

Each is a count (insertions plus deletions per path, by §6's command). The architect's proposed figure is in brackets, and the custodian fills the value:

| Path | Ceiling |
|---|---|
| `frontends/shell/src/App.tsx` | @@CEIL-APP [70] |
| `frontends/shell/src/filter/FilterPanel.tsx` | @@CEIL-PANEL [25] |
| `frontends/shell/src/styles.css` | @@CEIL-CSS [3] |
| `frontends/shell/src/App.reopenNotApplied.test.tsx` (new) | @@CEIL-UNIT [450] |
| `frontends/shell/e2e/reopen.mjs` | @@CEIL-REOPEN [90] |
| `frontends/shell/e2e/README.md`, the Reopen entry (`:880-894`) alone | @@CEIL-README [8] |
| `KNOWN-LIMITATIONS.md`, item 85 alone (`:237`, `:238`), in its one commit | @@CEIL-KL [6] |
| The P6 sight list's row (PLAN node `operator-sitting-queue`), added by the custodian on main after the merge | 1 row |

- Paths, under Rule (00), with each README entry, KNOWN-LIMITATIONS item and P6 row counted as a path: @@CEIL-PATHS [8]. Walkthrough Parts: none.
- Total over the branch: @@CEIL-TOTAL [650].
- An overrun is class 8, recorded with its value and never by editing this section's line.
- A path added is class 9, declared by amendment before any code of it lands.

## §8 Base, merge, overlap

- **Base:** main at b1b9c9ce26f5b3775ab4f078dcdc012afb45ae4a.
- **Merge:** S3, on main, not behind PR 363 (ADV-2026-12-04-01 item 13).
- **Overlap:** @@OVERLAP-ROWS. The custodian fills these by gh over every open PR at commit. Under ADV-2026-11-16-06 item 4, pieces may share a file in regions that do not overlap, and one physical line is one region.

## §9 Block on sight

- any change to a request, its filter argument or its order;
- any write to the cards or to what a save writes;
- the mark written into the workspace, the step queue, the history or the project file;
- any `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path;
- any change to `reopenApply` or `openProject.ts`;
- a string the operator sees that is not item 4's;
- a change to `.filter-active`'s text;
- T-8's text changed;
- any left-out matter of §1 claimed fixed;
- a timer or delay added to show or hide either line;
- a seam stand-in in a shape App does not call.

## §10 Gates

1. **Form gates:** the architect and the reviewer, on this form. No code before both pass.
2. **Build** by worker-high (ADV-2026-12-04-01 item 9; ADV-2026-11-18-02 item 2). Commits, in order:
   - the unit tests;
   - the change (§2.1 to §2.6);
   - E-REFUSED and the README entry.
   M1 to M6 are observed as §4 says, each focused vitest bounded at 10 minutes.
3. **The architect's build gate** at the code head.
4. **The series**, once, at the final candidate (ADV-2026-12-04-01 item 11; ADV-2026-12-01-20 item 3).
   - **Final candidate:** the code head. After it, only commits that change `KNOWN-LIMITATIONS.md` alone or records alone.
   - **Start:** the debug build by hand, by ADV-2026-12-01-04 item 2's command, bounded at 45 minutes.
   - **Suites:** `reopen`, `filter-panel`, `command-bar`, `project` and `regression`, once each. `selection` and `recording` are not run.
   - **The full vitest:** once.
   - **M1:** one `reopen` run on a tree that carries M1, recorded in the series report.
   - **Bounds:**
     - each suite twice its last filed green wall time on main, rounded up to 5 minutes and at least 10: @@BOUND-reopen (from @@WALL-reopen), @@BOUND-filter-panel (@@WALL-filter-panel), @@BOUND-command-bar (@@WALL-command-bar), @@BOUND-project (@@WALL-project), @@BOUND-regression (@@WALL-regression);
     - the full vitest: @@BOUND-VITEST-FULL (twice @@VITEST-FULL, rounded up to 5).
   - **At a bound:** the run is stopped and recorded as void, with what was running, and it goes to the advisor. A red goes to the advisor. No run starts again without the advisor's word.
5. **Item 85** (ADV-2026-12-04-01 item 7; ADV-2026-12-03-27 item 6).
   - When the branch is built, the words go to the advisor, each with its Old as main has it then:
     - the two sentences of `:237` that say the panel shows *"Applied:"*;
     - the comment clauses of `:238` ("FilterPanel … shows the applied filter"; "no test pins its refused first look");
     - whether "with no notice about the column" stands;
     - the left-out list (§2.7).
   - They land as one commit that changes `KNOWN-LIMITATIONS.md` alone, before the reviewer's build gate. The architect's build gate is not run again for it.
6. **The reviewer's build gate** checks each sentence of that commit against the code and the series' runs. It also checks the tests, the mutations' records and §7's counts.
7. **Posture.** Each gate gives the three sentences (ADV-2026-11-29-06 item 2). A "changes" or a "cannot say" brings the piece to the human (ADV-2026-12-04-01 item 12).
8. **The operator's row.** The P6 sight list gains one row naming item 4's string and the reopen that shows it, added by the custodian on main after the merge. No walkthrough Part is added.
9. **The closing amendment** is references and hashes alone.

## OPEN questions (the advisor's)

1. **§2.6's rewording of `applyFilter`'s sentence at `App.tsx:353-355`.** The sentence states a guarantee that is untrue after a reopen. Is the rewording inside change A? If it is not, it leaves this form before commit. Left in place, it is a Correctness finding at the build gates.
2. **Route 1's prediction** rests on my read of `read_project` and `open_project`. The code `skp.filter_unknown_column` at the first look is predicted, not read in the engine. If either fails, item 8 sends it to you. The question is whether you want the worker's own read of the kernel's reopen filed before code (item 8's "first"), or whether this form's read stands for it.

## §11 Amendments

*(none)*

## Not read

At the base, not read:
- docs/09, ADR-019, ADR-020 (the posture is the gates');
- the engine's predicate check (`FilterError::UnknownColumn`, `engine/src/predicate.rs`), and `filter_error_of` in `kernel/src/skp.rs`;
- `DatasetRef::check` (`kernel/src/dataset_ref.rs`), `session_history.rs` past `read_lineage`'s head, and `strict_json.rs` past `check_spelling`;
- `onCameraChange`'s no-frame arm in `tileViewportStreamManager.ts`, and `viewportStreamManager.ts`'s `requestViewport`;
- `candidateArmSession.ts` past the lines §2.4 cites;
- the strip's render and class in `App.tsx`;
- `filter-panel.mjs` past `:188-281`, and the Clear control's selector;
- `command-bar.mjs`, `project.mjs` and `regression.mjs` past the lines cited;
- `e2e-test-surface.ts`;
- `App.test.ts`'s `applyFilter` tests (named from the worker's read);
- `App.lateResult.test.tsx` past `:225-314`;
- the COLOUR-BY-REFILL-KEEPS-THE-VIEW form;
- ADV-2026-12-01-04 item 2's command text;
- the filed green wall times (`@@`).

Nothing was run.

## Amendment 1 — 2026-12-04 — the custodian's, at the first commit: the draft filed, ADV-2026-12-04-02 carried in, the values the header names

1. **The draft.** Everything above this amendment is the architect's final message, filed byte for byte with the two-space indent the harness adds removed (33171 bytes, sha256 ae44b2bf9df453ee04fe63af8da77cc418d71651f82bc6e5da9590e649eb7ad9). The architect was dispatched as logged at 2026-12-04T00:43:03Z (date -u, the hold note). By the facts script its records run from 2026-12-04T00:42:54.757Z to 2026-12-04T00:54:32.451Z, all on claude-opus-5-5; its calls: Glob 9, Read 111, Grep 106, SubagentHandback 1; none names the main checkout. No outcome of this piece had been seen.
2. **ADV-2026-12-04-02** (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-02-the-filter-panel-forms-two-open-questions-the-doc-sentence-inside-a-the-workers-read-first-the-p6-row.md`) answers the two OPEN questions; its items govern, and in short:
   - OPEN 1: §2.6's rewording of `applyFilter`'s doc sentence is inside change A, on the ruling's item 1 terms. The place is a region where comment lines alone change, unless the build changes code there too. The new words say what holds by the code and claim no change of what the recovery does. The design item's reference stays a reference. Both form gates read each clause.
   - OPEN 2: the worker's own read comes first, as a short note in the report of its first commit, before any code. The note says where the kernel's reopen takes the edited project file and in which function the first look's unknown column is refused. A read that differs from §3's prediction stops the worker before code and goes to the advisor. §3's read stands as the prediction.
   - The P6 row: the sight list is the PLAN node `operator-sitting-queue`; the custodian adds the row on main after the merge, with the string as ADV-2026-12-04-01 item 4 has it.
3. **§7's ceilings,** the architect's bracketed figures taken as the values: @@CEIL-APP 70; @@CEIL-PANEL 25; @@CEIL-CSS 3; @@CEIL-UNIT 450; @@CEIL-REOPEN 90; @@CEIL-README 8; @@CEIL-KL 6; @@CEIL-PATHS 8; @@CEIL-TOTAL 650.
4. **§8's overlap rows** (@@OVERLAP-ROWS), by gh over every open pull request at b1b9c9ce26f5b3775ab4f078dcdc012afb45ae4a, against the seven file paths of §7:

| PR | state | the form's paths it touches |
|---|---|---|
| 363 | ready | `frontends/shell/e2e/reopen.mjs`, `frontends/shell/e2e/README.md`, `KNOWN-LIMITATIONS.md` |
| 364 | ready | none |
| 365 | draft | `frontends/shell/src/App.tsx`, `frontends/shell/e2e/reopen.mjs`, `frontends/shell/e2e/README.md`, `KNOWN-LIMITATIONS.md` |
| 366 | ready | `frontends/shell/src/App.tsx`, `frontends/shell/e2e/reopen.mjs`, `frontends/shell/e2e/README.md`, `KNOWN-LIMITATIONS.md` |
| 367 | ready | none |
| 368 | draft | `frontends/shell/src/App.tsx`, `frontends/shell/src/styles.css`, `frontends/shell/e2e/reopen.mjs`, `frontends/shell/e2e/README.md`, `KNOWN-LIMITATIONS.md` |
| 369 | draft | `frontends/shell/src/App.tsx`, `frontends/shell/src/styles.css`, `frontends/shell/e2e/reopen.mjs`, `frontends/shell/e2e/README.md`, `KNOWN-LIMITATIONS.md` |
| 370 | draft | `frontends/shell/src/App.tsx`, `frontends/shell/src/styles.css`, `frontends/shell/e2e/reopen.mjs`, `frontends/shell/e2e/README.md`, `KNOWN-LIMITATIONS.md` |
| 371 | draft | `frontends/shell/src/App.tsx`, `frontends/shell/src/styles.css`, `frontends/shell/e2e/reopen.mjs`, `frontends/shell/e2e/README.md`, `KNOWN-LIMITATIONS.md` |
| 372 | draft | `frontends/shell/src/App.tsx`, `frontends/shell/src/styles.css`, `frontends/shell/e2e/reopen.mjs`, `frontends/shell/e2e/README.md`, `KNOWN-LIMITATIONS.md` |
| 373 | draft | `frontends/shell/src/App.tsx`, `frontends/shell/src/styles.css`, `frontends/shell/e2e/reopen.mjs`, `frontends/shell/e2e/README.md`, `KNOWN-LIMITATIONS.md` |

   This piece merges on main, not behind PR 363 (ADV-2026-12-04-01 item 13). Each pull request above that shares a path takes main in at its own turn, with the reviewer's narrow read (ADV-2026-12-03-28 item 6, `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-28-pr-381-merged-one-macos-restart-for-any-pr-the-pieces-behind-at-their-turn-the-shell-node-next.md`). The regions are compared there, as ADV-2026-11-16-06 item 4 has them.
5. **§10's bounds and their inputs are not filled.** @@WALL-reopen, @@WALL-filter-panel, @@WALL-command-bar, @@WALL-project, @@WALL-regression and @@VITEST-FULL each name a wall time from the last filed green run on main's tree. The last base-tree series filed are `state/consults/gates/2026-11-30-shell-migration-milestone-5-pr-a-base-series-at-6bc40126-tester-report.md` (all five suites green at 6bc40126) and `state/consults/gates/2026-11-30-shell-migration-milestone-5-pr-b-base-series-at-d6c2daf6-tester-report.md` (stopped; none of the five run). Neither states a wall time for any of the five suites, or a full vitest run. The one time filed is regression's, 315766 ms, inside the console suite's REGRESS' line (line 57 of the first). So @@BOUND-* and @@BOUND-VITEST-FULL cannot be computed by ADV-2026-12-04-01 item 11's rule. They go to the advisor, and no series run starts before the advisor names them. The debug build's bound, 45 minutes, and each mutation's focused vitest bound, 10 minutes, stand as item 11 gives them.

## Amendment 2 — 2026-12-04 — the custodian's: §10's series bounds, by ADV-2026-12-04-03

1. **ADV-2026-12-04-03** (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-03-the-filter-panel-series-bounds-regression-15-the-four-suites-20-the-full-vitest-10-no-filed-time-20.md`) names the bounds that ADV-2026-12-04-01 item 11's rule could not give (Amendment 1 item 5). Its items govern. In place of §10 item 4's tokens:
   - @@BOUND-reopen, @@BOUND-filter-panel, @@BOUND-command-bar and @@BOUND-project: 20 minutes each (its item 2). The `reopen` run that observes M1 takes the same 20 minutes.
   - @@BOUND-regression: 15 minutes (its item 1).
   - @@BOUND-VITEST-FULL: 10 minutes (its item 3).
   - @@WALL-reopen, @@WALL-filter-panel, @@WALL-command-bar, @@WALL-project and @@VITEST-FULL: no time is filed on main's tree, as Amendment 1 item 5 records. @@WALL-regression: the two figures its item 1 names.
2. **Standing** (its item 4): the debug build by hand, 45 minutes; each mutation's focused vitest run, 10 minutes.
3. **The series report** files each run's start and end by the clock, and whether the hold's wait is inside them; the full vitest run's too (its item 5).
4. **At a bound** (its item 7): the run is stopped, recorded as void with what was running, and goes to the advisor.
5. With these, Amendment 1 item 5's line that no series run starts before the advisor names the bounds is met. Nothing else in the form changes.

## Amendment 3 — 2026-12-04 — the custodian's: the words after both form gates, by ADV-2026-12-04-05

Both form gates failed at attempt 1, on words by their own account (`state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-form-gate-architect.md`, gate-log row 982; `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-form-gate-reviewer.md`, row 983). ADV-2026-12-04-05 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-05-the-filter-panel-forms-words-the-tables-request-out-the-panel-line-to-the-map-the-ceilings-both-gates-again.md`) settles which words land, and its items govern. Each Old below stands once in the form above this amendment, counted by script; each New replaces its Old. Each gate's Old and New are taken by script from its filed report, below its rule; the advisor's two fences are taken from the ruling's file. Nothing here is the human's wording.

1. **The Table's request is out of the claim** (its item 1). The Table tab's first scope, Colour by's wait for it and the export's scope read the view's filter and are left as they are (§1, left out 4). This is words, not design.
2. **The claim, its mirror and §2.4's note** (its item 2): the architect's F1, its three pairs. The third New ends with the advisor's sentence, appended after its last sentence. The reviewer's C-2 is met by them.
3. **The panel's line** (its item 3): the fence of ADV-2026-12-04-01 item 4 is replaced by the advisor's, and the rest of that item stands. §2.3's source for the string is now ADV-2026-12-04-05 item 3's fence. Each test's expected text, E-REFUSED and the P6 row follow the new string. `.filter-active`'s text does not change.
4. **The doc comments in `applyFilter`'s region** are inside change A, on the terms of ADV-2026-12-04-02 item 1 (its item 4): the architect's F3, whole; and the reviewer's C-1 bullet, which governs what the doc of `getActiveFilter` says. The text of the `filter-recovery-failed` log line is not changed.
5. **§0's writers of the view's filter** (its item 5): the architect's F2. The reviewer's D-2 is met by it.
6. **The findings one gate alone gives** (its item 6): the architect's F4; the reviewer's D-1, D-3 and D-4. D-4's figures: the `reopen` run that observes M1 is bounded at 20 minutes (ADV-2026-12-04-03 item 2), and the focused run that records the tests' red at 10 minutes.
7. **The ceilings** (its item 7, the reviewer's D-5): @@CEIL-UNIT, for `frontends/shell/src/App.reopenNotApplied.test.tsx`, is 600 in place of 450; @@CEIL-TOTAL is 802 in place of 650, the sum of §7's per-path ceilings with that figure. Amendment 1 item 3's other figures stand. Both are declared before code; beyond them the overrun is class 8, as the form says.
8. **Next** (its item 9): both gates again, attempt 2, side by side. Each reads the amended places, the string wherever the form has it, the claim against the request sites, and the three posture sentences. No code before both pass. A place where the two differ again goes to the advisor.

### The pairs

**2a. The claim (§1), the architect's F1, pair 1.** Old:

````text
After the change, the Filter section shows "Applied: {predicate}" only for a filter that a request carried to an issued outcome in this admission.
````

New:

````text
After the change, the Filter section shows "Applied: {predicate}" only for a filter that a map request (one of §2.4's sites B1 to B5 and C1 to C4, or an Apply's, Clear's or card change's own request) carried to an issued outcome in this admission. A Table or Colour by request (§2.4's note) is not a map request: its issued outcome changes neither line (left out 4).
````

**2b. The mirror (§5), the architect's F1, pair 2.** Old:

````text
- **Mirror:** a reachable state shows the not-applied line for a filter whose request was issued.
````

New:

````text
- **Mirror:** a reachable state shows the not-applied line for a filter whose map request (§1) was issued.
````

**2c. §2.4's note, the architect's F1, pair 3, with the advisor's sentence at its end.** Old:

````text
An Apply's own primary request carries a new `Filter` object, not the ref's, so it is not in the table. Its issued outcome clears the mark through 2.5 (b).
````

New:

````text
An Apply's own primary request carries a new `Filter` object, not the ref's, so it is not in the table. Its issued outcome clears the mark through 2.5 (b). Two further sites, in both arms, send the view's filter, which in the filter-only branch is the marked object and in the card branch an object with the same predicate: the Table tab's first scope (`TableTab`'s effect, `source.start(viewFilter)`, through `TableSource.start`'s `viewportQuery`) and Colour by's wait for it (`StylePanel`'s `applyColourBy`, `waitForFirstScope`, which calls the same `start`). They are not map requests (§1); their issued outcome does not clear the mark, and the piece leaves them as they are (left out 4). The export's scope reads the view's filter too (`resolveScope`'s `filterAsApplied`); it is no map request, and what the export sends was not read for this form.
````

**3. The panel's line (§2.3's fence).** Old:

````text
Saved with the project, not applied: {predicate}
````

New:

````text
Saved with the project, not applied to the map: {predicate}
````

**4a. §2.6's sentence, the architect's F3.** Old:

````text
- `applyFilter`'s sentence at `App.tsx:353-355` (that the recovery's predicate minted once before and cannot be refused on filter grounds) is reworded to what is true after a reopen.
````

New:

````text
- `applyFilter`'s sentence at `App.tsx:353-355` (that the recovery's predicate minted once before and cannot be refused on filter grounds) is reworded, in comment lines alone (ADV-2026-12-04-02 item 1), to these words or the worker's own that keep each clause: "That recovery predicate is already-admitted (it minted once before), so it cannot itself be refused on filter grounds (design item 3's own claim), except after a reopen: `handleReopened` writes the saved filter into the ref before any request carries it, so until a request carrying that filter is issued or a filter change commits, the recovery sends a filter that was not issued before and can be refused, which the `catch` below logs as `filter-recovery-failed`." The rest of the sentence stays. In the same region, comment lines alone: `ApplyFilterDeps.getActiveFilter`'s doc names the ref's other writers (`commitFilterChange` for a card change, `handleAdmitted`, `handleReopened`), and the recovery paragraph's "last successfully-issued" is qualified by the reopen case. The `filter-recovery-failed` log text is left as it is (§9).
````

**4b. §2.6, the reviewer's C-1.** Old:

````text
- The comment at `:2025-2030` is checked, and changed only if it becomes untrue.
````

New:

````text
- The comment at `:2025-2030` is checked, and changed only if it becomes untrue.
- The doc of `ApplyFilterDeps.getActiveFilter` in `App.tsx` (that the ref doubles as the last successfully-issued filter, since only `commitActiveFilter` writes it) is reworded to what holds by the code: `handleAdmitted`, `commitFilterChange` and `handleReopened` write the ref, and after a reopen it can hold a filter no request has issued. It is a region where comment lines alone change, on ADV-2026-12-04-02 item 1's terms.
````

**5. §0's writers, the architect's F2.** Old:

````text
and the admission's rebinding (`frontends/shell/src/workspace/workspaceState.ts:158`)
````

New:

````text
and the admission (`frontends/shell/src/workspace/workspaceState.ts`'s `admit`: a new view at `:134`, a rebinding at `:158`; each writes null)
````

**6a. §2.5 (a), the architect's F4.** Old:

````text
  - Candidate: a local wrapper around `session.reissueUnrestricted`, used both at `issueQueryRef` (`:1801`) and at the first look (`:1834`).
````

New:

````text
  - Candidate: a local wrapper around `session.reissueUnrestricted`, used both at `issueQueryRef` (`:1801`) and at the first look (`:1834`). It returns the session's own promise, as `issueViewportQuery` returns the manager's, and attaches its clearing `.then` (with a no-op rejection handler) beside it, so each caller's handlers and a rejection reach the caller as before.
````

**6b. §4's harness, the reviewer's D-1.** Old:

````text
- `App.reopen.test.tsx`'s client, dialog, log, events and canvas stand-ins (`:40-158`), with `openProject` answering from a queue;
````

New:

````text
- `App.reopen.test.tsx`'s client, dialog, log, events and canvas stand-ins (its `vi.mock` blocks for `./skp/client`, `./skp/dialog`, `./diagnostics/log`, `./skp/events` and `./canvas/WorkingCanvas`; not its `./streaming/viewportStreamManager` block, which answers every request issued and which §3's baseline stand-in replaces), with `openProject` answering from a queue;
````

**6c. T-R6's card change, the reviewer's D-3.** Old:

````text
With the first look held, a card change issued shows no not-applied line.
````

New:

````text
With the first look held, a card change that leaves an enabled card (a second card added through the bar), issued, gives "Applied: " + the cards' combination, and no not-applied line.
````

**6d. The M1 run, the reviewer's D-4, pair 1.** Old:

````text
   - **M1:** one `reopen` run on a tree that carries M1, recorded in the series report.
````

New:

````text
   - **M1:** one `reopen` run on a tree that carries M1, recorded in the series report, under @@BOUND-reopen.
````

**6e. The focused run, the reviewer's D-4, pair 2.** Old:

````text
The tests land in a commit before the change, and their red there is recorded by the focused run.
````

New:

````text
The tests land in a commit before the change, and their red there is recorded by the focused run, under the bound the advisor names for it.
````

## Amendment 4 — 2026-12-04 — the custodian's: the words after the second form gates, by ADV-2026-12-04-07

At attempt 2 the architect's gate is FAIL and the reviewer's PASS WITH NOTES, both on words (`state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-form-gate-architect-attempt-2.md`, gate-log row 985; `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-form-gate-reviewer-attempt-2.md`, row 986). ADV-2026-12-04-07 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-07-the-filter-panel-forms-second-gates-four-places-land-the-activefilterref-comment-the-reopen-bound-the-architects-third-attempt.md`) rules on them. Its items govern; in short:

1. **The four places land** (its item 1), each New by script from its filed report: T-R6's test name (9a) and §5's falsification (9b), with the architect's Old, which holds the reviewer's; the header and §2.3's lead-in (9c, 9d), the reviewer's D-6; what the new prop's doc says (9e), the reviewer's D-9.
2. **The comment above `activeFilterRef`'s declaration in `App.tsx` is in scope,** as comment lines alone (its item 2). §2.6 gains the advisor's bullet below (9f), placed after the bullet on the doc of `getActiveFilter`. The comment's own words are the worker's, and the build gates read them.
3. **The `reopen` bound is 30 minutes,** for its run in the series and for the run that observes M1 (its item 3). This replaces ADV-2026-12-04-03 item 2 for `reopen` alone, and the 20 minutes in this form's Amendment 3 item 6. The suite's own deadline is 20 minutes by default, and a bound of the same length would not tell the two apart.
4. **Next** (its items 5 and 6): the architect alone, attempt 3, reads this amendment's places and nothing else. The reviewer's gate has passed, and it does not read again. The build starts when that attempt has passed: worker-high, with its own read of the kernel's reopen first (ADV-2026-12-04-02 item 2). A place that attempt names goes to the advisor.

### The pairs

**9a. T-R6's test name (§4), the architect's F1-2 (the reviewer's D-8 gives the same text).** Old:

````text
"T-R6 (both arms), the falsification's mirror: no filter whose request was issued shows the not-applied line"
````

New:

````text
"T-R6 (both arms), the falsification's mirror: no filter whose map request was issued shows the not-applied line"
````

**9b. §5's falsification, first bullet, the architect's F2-2 (the reviewer's D-7 gives the same text).** Old:

````text
a reachable state in either arm shows "Applied: X" when no request carrying X was issued in this admission.
````

New:

````text
a reachable state in either arm shows "Applied: X" when no map request (§1) carrying X was issued in this admission.
````

**9c. The header's verbatim span, the reviewer's D-6 (a).** Old:

````text
The one verbatim span is item 4's string, which §2.3 places.
````

New:

````text
The one verbatim span is ADV-2026-12-04-05 item 3's string, which §2.3 places.
````

**9d. §2.3's lead-in, the reviewer's D-6 (b).** Old:

````text
Its text is the ruling's string (verbatim, byte-copied from `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-01-the-filter-panel-node-class-a-change-a-its-not-applied-line-the-form-drafted-now-for-both-form-gates.md:22`):
````

New:

````text
Its text is the ruling's string (verbatim, byte-copied from the fence of ADV-2026-12-04-05 item 3, which replaces the fence of ADV-2026-12-04-01 item 4):
````

**9e. §2.6's first bullet, the reviewer's D-9.** Old:

````text
which the panel shows as Applied unless the new prop says it has not been sent.
````

New:

````text
which the panel shows as Applied unless the new prop says that no map request (§1) carrying it has been issued in this admission.
````

**9f. §2.6's new bullet, the advisor's (ADV-2026-12-04-07 item 2), after the bullet on the doc of `getActiveFilter`.** Added:

````text
- The comment above `activeFilterRef`'s declaration in `App.tsx` (that the ref is what every issue site reads, kept in sync by `commitActiveFilter`) is reworded, in comment lines alone, to what holds by the code: the map's issue sites (§2.4) read the ref; the Table tab's first scope and Colour by's wait for it read the view's filter; and the ref's writers are the three that the bullet above names.
````

## Amendment 5 — 2026-12-04 — the custodian's: §2.6's bullet on the comment above `activeFilterRef` corrected by ADV-2026-12-04-08, ruled at 02:46Z on 2026-12-04, before any code of the piece, and filed after the webview node's series

At attempt 3, alone on Amendment 4's places, the architect's gate is PASS WITH NOTES (`state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-form-gate-architect-attempt-3.md`, gate-log row 988). Its one finding, F1-3 (Documentation), is in the ruled text that 9f carries. ADV-2026-12-04-08 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-08-the-filter-panel-forms-bullet-corrected-no-further-form-reading-the-build-starts-the-filing-after-the-webview-series.md`) rules on it. Its items govern; in short:

1. **The bullet is replaced** (its items 1 and 2): one pair below (10a). The Old is the bullet as Amendment 4's 9f carries it, and the New is the ruling's fence, byte for byte.
2. **The architect does not read the form again** (its item 3). Both build gates read the bullet and the comment the worker writes under it, clause by clause against the code. A clause either gate finds untrue goes to the advisor with its Old and New.
3. **The build starts** by worker-high, with its own read of the kernel's reopen first (its item 4; ADV-2026-12-04-02 item 2). Its brief carries the fence and names the ruling, and its heavy commands take the shared hold.
4. **The filing** (its item 5): this amendment, the report of attempt 3 with its row, and the ruling are filed at the first commit gate after the webview node's series, before either build gate is dispatched and before the worker's branch is pushed.

### The pair

**10a. §2.6's bullet on the comment above `activeFilterRef` (Amendment 4's 9f), by ADV-2026-12-04-08 items 1 and 2.** Old:

````text
- The comment above `activeFilterRef`'s declaration in `App.tsx` (that the ref is what every issue site reads, kept in sync by `commitActiveFilter`) is reworded, in comment lines alone, to what holds by the code: the map's issue sites (§2.4) read the ref; the Table tab's first scope and Colour by's wait for it read the view's filter; and the ref's writers are the three that the bullet above names.
````

New:

````text
- The comment above `activeFilterRef`'s declaration in `App.tsx` (that the ref is what every issue site reads, kept in sync by `commitActiveFilter`) is reworded, in comment lines alone, to what holds by the code: the sites B1 to B5 and C1 to C4 of §2.4 read the ref; the own request of an Apply, a Clear or a card change carries its new filter, which reaches the ref when that request is issued; the candidate session's tile requests, the fit-view plan's among them (C5 and C6 of §2.4), carry the session's own `currentFilter`, which `reissueUnrestricted` sets from its filter argument; the Table tab's first scope and Colour by's wait for it read the view's filter; and the ref's writers are the three that the bullet above names. A design sentence that the comment quotes is kept byte for byte or dropped.
````

## Amendment 6 — 2026-12-04 — the custodian's: the architect's build gate and its words, by ADV-2026-12-04-11

1. **The gate** (§10 item 3): `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-gate-at-e2873c29-architect.md`, PASS WITH NOTES at e2873c296a48d0a652b08e8da073f4f6683c8858, gate-log row 989. The build: `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-worker-report.md`.
2. **The ruling:** ADV-2026-12-04-11, `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-11-the-filter-panel-build-gates-words-land-in-one-branch-commit-item-85s-two-lines-ruled-the-series-then-the-kl-commit.md` (its source, 14576 bytes, sha256 c091fc6b5468ce7e571a38504083e651b132442f1bbb5b4099da625d6c9d0c37). Its items govern; in short:
   - D-1 and D-2 land, each New as the filed gate report gives it, in one commit on the branch by script with nothing else in it. That commit's head is the final candidate (§10 item 4). It has no narrow read of its own: the reviewer's build gate reads it (§10 item 6). D-3 is as the architect has it.
   - Item 85 (§10 item 5): `KNOWN-LIMITATIONS.md` lines 237 and 238 on main (sha256 of each line with its line feed: 8a70e7dd25c7b93e10b375abe4362d2f01c13e75812b2fa77f7bf44f270cb282 and 0f93be214f380bfe5036770dc669732723a060b2009f5618fd648021864f9c9d) become the two lines of the fence in the ruling's item 7, in one commit that changes that file alone, after the series and before the reviewer's build gate.
   - The condition: if the series' `reopen` run with E-REFUSED is not green, it goes to the advisor and the item 85 words wait.

## Amendment 7 — 2026-12-04 — the custodian's: the words commit, ADV-2026-12-04-12 and the series' first attempt

1. **The words commit** (Amendment 6 item 2): a60788768eceab194742840113dcefc6c266f8e9 on the branch, by a worker, by script. Its report: `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-words-commit-worker-report.md`. That head is the final candidate (§10 item 4).
2. **ADV-2026-12-04-12** (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-12-the-filter-panel-m1-entry-in-the-reopen-suites-header-lands-as-its-own-commit-after-the-series-before-the-kl-commit.md`; its source 1771 bytes, sha256 40fd00634f0d56006c5ba4616c89834d527f309bb74746e6f32b4b01e775596b): M1's entry in the reopen suite's header lands as its own commit, comment lines alone, after the series and before the KNOWN-LIMITATIONS commit. Its items govern.
3. **The series, attempt 1,** at that head: stopped at the full vitest, with no build, suite or M1 run started. Its report: `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-series-at-a6078876-tester-report.md`. The stop went to the advisor before any restart (§10 item 4).
4. **ADV-2026-12-04-13** (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-13-the-filter-panel-series-stopped-at-the-full-vitest-the-briefs-order-the-series-again-at-a6078876-the-build-first.md`; its source 1799 bytes, sha256 d723eac641c6c2733fd25682fb2c4f24577004a9cd0fdaa4718a78e9d5f0f460): the cause is the brief's order; the series starts again at that head, whole, with the frontend build first, then the full vitest, the debug build, the five suites and M1, with the bounds unchanged. The first vitest run is not counted for the piece. Its items govern.

## Amendment 8 — 2026-12-04 — the custodian's, by ADV-2026-12-04-14 item 3: the series' red, its cause, the fix, and what stands

1. **The red.** The series' second attempt at a6078876, in the order of ADV-2026-12-04-13 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-13-the-filter-panel-series-stopped-at-the-full-vitest-the-briefs-order-the-series-again-at-a6078876-the-build-first.md`): the frontend build, the full vitest (1613 of 1613) and the debug build ran green; `reopen` passed R1 to R9 and E-CHANGED and ended red at E-REFUSED's first action, the fill of the filter's predicate input, which the run found and never saw visible within the fill's 30 s. Nothing after it was started. Its report: `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-series-at-a6078876-attempt-2-tester-report.md`.
2. **The ruling:** ADV-2026-12-04-14 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-14-the-filter-panel-series-red-at-e-refuseds-first-fill-the-steps-own-fault-one-statement-the-series-on-from-reopen.md`; its source 2966 bytes, sha256 1aea446c7fb945153229ee57111d3ba4d444745038f560ae38f25cd218ff2496). Its items govern.
3. **The cause** (its item 2): R2 selects the inspector's Style tab and no later step of the suite selects the Layer tab; the layout hides the Layer tab's panel while another inspector tab is selected, and an open or a reopen does not change the selected tab. The fault is in the step this piece added (e2873c29); the product change was not reached.
4. **The fix** (its item 3): one branch commit that changes `frontends/shell/e2e/reopen.mjs` alone: at the start of `stepRefused`, before its first use of the filter panel, a click on `#inspector-tab-layer`, with a comment that names the cause. No wait, bound or retry changes, and no other line. Any worker writes it; the reviewer reads that commit in a narrow read before the series goes on. Its head is the final candidate (§10 item 4).
5. **What stands** (its item 5): the frontend build, the full vitest and the debug build of the run at a6078876, if the reviewer's narrow read says in so many words that none of the three reads `frontends/shell/e2e/reopen.mjs`. The build's target is kept.
6. **Then** (its items 4, 6 and 7): the series goes on at the new head with `reopen` whole, `filter-panel`, `command-bar`, `project`, `regression` and the M1 run, the bounds unchanged; then M1's header commit, the item 85 commit with its words unchanged, and the reviewer's build gate.

## Amendment 9 — 2026-12-04 — the custodian's: the fix commit, its narrow read and ADV-2026-12-04-15

1. **The fix commit** (Amendment 8 item 4): e36c127f on the branch, by a worker; its report is filed on main. Its head is the final candidate (§10 item 4).
2. **Its narrow read:** the reviewer, PASS WITH NOTES (gate-log row 990): `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-narrow-read-at-e36c127f-reviewer.md`.
3. **ADV-2026-12-04-15** (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-15-the-filter-panel-frontend-build-again-at-e36c127f-the-vitest-and-debug-build-stand-the-series-goes-on.md`; its source 1269 bytes, sha256 74eddc2e010007cc0a81d8e83f094bb9c93b681671f1672a94679b3afb0c8a9f): its items govern. The frontend build runs again at e36c127f; the full vitest and the debug build stand from a6078876; then the series goes on at e36c127f as Amendment 8 item 6 has it.

## Amendment 10 — 2026-12-04 — the custodian's: the series at e36c127f, M1's failed prediction and ADV-2026-12-04-16

1. **The series, attempt 3** (ADV-2026-12-04-15), at e36c127f: the frontend build, then `reopen`, `filter-panel`, `command-bar`, `project` and `regression`, each exit 0, with E-REFUSED green. The full vitest and the debug build stand from a6078876. Its report, with the two sentences ADV-2026-12-04-16 asks of it: `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-series-at-e36c127f-tester-report.md`.
2. **M1, a failed prediction of §4's E-REFUSED row,** recorded at 2026-12-04T06:25:00Z (date -u) by ADV-2026-12-04-16 item 1. The run on a tree carrying M1 was red at E-REFUSED, the step the row names, on the not-applied line; the row predicted the failure on `.filter-active` present, and the step checks the not-applied line first. It is not a mutation that escaped. M1 is not run again.
3. **ADV-2026-12-04-16** (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-16-the-filter-panel-series-green-m1-entry-as-observed-both-commits-to-one-worker-a-refusal-quoted-whole.md`; its source 2600 bytes, sha256 4eb438d24546e110c74694cd59cbb145764233d13a1c311cc27fb184e0d44e1d): its items govern. M1's entry lands as observed, by script from the filed series report, as its own commit (ADV-2026-12-04-12 item 4's line of reference); then the item-85 commit with the fence of ADV-2026-12-04-11 item 7, both by one worker; then the reviewer's build gate.

## Amendment 11 — 2026-12-04 — the custodian's: the two commits after the series and the reviewer's build gate

1. **The two commits** (ADV-2026-12-04-16 item 2): 94fcea7485e0446406a9fbad9735be532e705966 (M1's entry) and efb93707f2217f026de0ee79920a4a6fe4f870a0 (item 85), by one worker; its report: `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-m1-entry-and-item-85-commits-worker-report.md`.
2. **The reviewer's build gate** (§10 item 6) at efb93707: PASS WITH NOTES (gate-log row 991): `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-gate-at-efb93707-reviewer.md`.
3. **Its D-1** went to the advisor; the merge request waits for the ruling. **Its D-2** is met by reference in the closing amendment.

## Amendment 12 — 2026-12-04 — the custodian's: ADV-2026-12-04-17 and the D-1 commit

1. **ADV-2026-12-04-17** (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-17-the-filter-panel-item-85-seventh-matter-clause-the-reviewers-new-one-more-commit-the-pr-at-its-head.md`; its source 2376 bytes, sha256 a10d826f19df70444a2712c490e4ce7ed5c3fcf23af1b88a9f9789c60d26437a): its items govern. The fence of ADV-2026-12-04-11 item 7 is amended as its item 1 gives it.
2. **The D-1 commit:** d74775851bb99978b21f7de54c0a68f27238753f, `KNOWN-LIMITATIONS.md` alone, by a worker; its report: `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-item-85-d1-commit-worker-report.md`. It is the head the pull request is opened at.

## Amendment 13 — 2026-12-04 — the custodian's: the closing amendment: the gates, the words commits, D-2, D-3, the size, the series, CI at the head; to the merge check

*References only. Nothing above is edited.*

1. **The gates.** The architect's build gate at e2873c29, PASS WITH NOTES, the gate log's row 989: `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-gate-at-e2873c29-architect.md` (sha256 of the file as filed 41eb9e953b75be41fc6f311a99c7a9bf4b4d2051fbb71cc97e2aa25ac73a6740). The reviewer's narrow read at e36c127f, PASS WITH NOTES, row 990: `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-narrow-read-at-e36c127f-reviewer.md` (sha256 of the file as filed 285eb6b45f0678a4923b50985bb6ba16912fe5029f2f3272ccff5f57285d5fea). The reviewer's build gate at efb93707, PASS WITH NOTES, row 991: `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-gate-at-efb93707-reviewer.md` (sha256 of the file as filed 8be7c510be1cbbd20daec2bfb8e19093f522abcf7e573b84a03abba6b9e10a17).
2. **The words commits.** a6078876 (ADV-2026-12-04-11 item 1; `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-words-commit-worker-report.md` (sha256 of the file as filed 130ee03197d26734e2146828c0506a8912c936cf1d5a860eec2efd18d8e367d2)). efb93707 (the fence of ADV-2026-12-04-11 item 7, `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-11-the-filter-panel-build-gates-words-land-in-one-branch-commit-item-85s-two-lines-ruled-the-series-then-the-kl-commit.md` (sha256 of the file as filed 60ad7824b4a8f9d6ced7454d1b5dc5feac0a101d145c98ca66bc6a2f2087fc73); `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-m1-entry-and-item-85-commits-worker-report.md` (sha256 of the file as filed 678f1745ff993dddd92e8d22feae772254d6bf7af056f391ea9a1730030dde76)). d74775851bb99978b21f7de54c0a68f27238753f (ADV-2026-12-04-17 item 1, `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-17-the-filter-panel-item-85-seventh-matter-clause-the-reviewers-new-one-more-commit-the-pr-at-its-head.md` (sha256 of the file as filed d49e3519d8c9a6ed1fa7da4902082202db313a4b9d5683d1cb1ae17f7226ffbe); the amended fence 10898 bytes, sha256 9b963e941f1a8e242e73c922c82f3e4cee866fb7b9ec8aac4396e66bcc1b8809; `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-item-85-d1-commit-worker-report.md` (sha256 of the file as filed 2c45a1b046c0d78438d1918246ebc9ce538e4e0281c3dd0de3d8f613610fa106)).
3. **D-2 (the reviewer's build gate):** the title of `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-words-commit-worker-report.md` (sha256 of the file as filed 130ee03197d26734e2146828c0506a8912c936cf1d5a860eec2efd18d8e367d2) names ADV-2026-11-04-12 item 1; the ruling that commit applied is ADV-2026-12-04-11 item 1 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-11-the-filter-panel-build-gates-words-land-in-one-branch-commit-item-85s-two-lines-ruled-the-series-then-the-kl-commit.md`). The filed record is not edited (ADV-2026-12-04-17 item 3).
4. **D-3 (the architect's build gate):** departure 1 is named by reference to `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-worker-report.md` (sha256 of the file as filed bf3f8cbd6c3def74ebed2fc30e5786fd08912c7902ba11d935381ea5c93d22df), its departures (ADV-2026-12-04-11 item 2).
5. **The size.** By the numstat from b1b9c9ce to d7477585: 7 paths, 561 lines added and deleted in all; each within its ceiling (the reviewer's build gate, check 5).
6. **The series** at e36c127f: `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-series-at-e36c127f-tester-report.md` (sha256 of the file as filed 747e407226b55184c3707ef19cf376570f2513955532bbb5dc3df73c3bd0a266).
7. **CI at d7477585.** Pull request 382's own runs, each completed with success: Ported notices 47289192218, DCO sign-off 47289192024, Exposure scan 47289192004, Product CI — shell 47289192088. The push runs, each completed with success: Ported notices 47287582780. The pull request's checks: 6 pass of 6.
8. **Next:** the merge request to the advisor, the first way (ADV-2026-12-01-14): the node takes `{pr: 382}` with done in the closing records.

## Amendment 14 — 2026-12-04 — the custodian's: merged; main's runs; the P6 row; the left-out matters' node; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 382 is merged at its head `d74775851bb99978b21f7de54c0a68f27238753f` by the merge commit `a29fe2ad78e4216dbaf0f4c08d91837173c49045`, by GitHub, at 2026-12-04T07:48:03Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-382-d74775851bb9.md`, with ADV-2026-12-04-18 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-18-pr-382-merged-the-closing-records-the-seven-left-out-matters-on-an-s4-node-what-goes-next-the-custodians-to-propose.md`).
2. **Main's runs at the merge commit,** read by gh at 2026-12-04T07:53:09Z, each completed success: Exposure scan 47292142462; Pages — plan, site, deploy 47292142535; Ported notices 47292142472; Product CI — shell 47292142504.
3. **The P6 row** (§10 item 8; ADV-2026-12-04-18 item 4) is on the PLAN node `operator-sitting-queue`: the string as ADV-2026-12-04-05 item 3 has it, and the reopen that shows it, E-REFUSED's route (§3).
4. **The left-out matters** (§1, Left out and named, items 1 to 7) are on the PLAN node `shell-filter-refused-reopen-left-out-matters`, S4, with no slot (ADV-2026-12-04-18 item 5).
5. **A piece that takes main in** meets the changed lines ADV-2026-12-04-18 item 6 names; its narrow read compares the regions.
6. **The closing records,** by literal paths, as logged at 2026-12-04T07:50:59Z and 2026-12-04T07:51:20Z (date -u, the hold note): the worktree D:/wt/fpanel, with its branch kept at its head; the read worktree D:/wt/read-1204b; the build folder D:/wt-targets/fpanel-target; the data folder D:/wt-data/fpanel.
7. **The node is done** in PLAN.yaml, with evidence `{pr: 382}`. Main's runs at this records commit go to the advisor before its next merge (ADV-2026-12-04-18 item 4).

## Amendment 15 — 2026-12-12 — the custodian's, records only, by ADV-2026-12-12-12 item 3: rows C5 and C6 and §2.5's last line, from PR 370's merge commit on

*Records only, no gate, by ADV-2026-12-12-12 item 3 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-12-pr-370s-e1-by-amendment-87-the-reviewers-comment-words-f4-after-the-merge-f3-in-the-round-the-reviewer-reads-alone.md`). Nothing above is edited. Row C5, row C6 and §2.5's line "Nothing else clears it." stay as written.*

1. **From PR 370's merge commit on,** b4f743140be51980dbf969d78416aca59d536c25 (the node `b2-piece-1c-step-3-recovery-offer`), these hold:
   - the candidate session's tile requests, the fit-view plan's among them, are hooked;
   - an issued one that carries the marked filter ends the mark;
   - the site can carry a Recover's mark on a project's record.
2. **Sources:** Amendment 86 of the recovery offer's form (`governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`), items 2 and 3; the architect's F4 at the gate log's 1094th row (`state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-architect.md`).
3. **No words node** (the ruling's item 3).
