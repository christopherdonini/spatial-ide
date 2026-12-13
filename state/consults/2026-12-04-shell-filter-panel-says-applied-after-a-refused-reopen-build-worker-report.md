# shell-filter-panel-says-applied-after-a-refused-reopen: the build, worker-high (pushed at e2873c29, three commits)

*Worker-high's report on the piece's build (the form's §10 item 2, `governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md`; ADV-2026-12-04-08 item 4), on claude-sonnet-5-5 by the facts script, filed by the custodian from its hand-back message: the custodian's copy, saved by Write from the message with the harness's two-space indent removed (15207 bytes, sha256 03eaf74c54df6db91261d1ee5319e7ce2ac39b12f84e8642dd6b7c89da6fc24a); the worker wrote no record. It was dispatched as logged at 2026-12-04T03:46:57Z, and its message was received before 2026-12-04T04:03:25Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T03:46:48.377Z to 2026-12-04T04:01:45.264Z, 231 on claude-sonnet-5-5; its calls: Bash 210, Read 13, Write 6, Edit 87, SubagentHandback 1; 100 Bash calls had the main checkout as their working folder, the harness's default for an agent, and none named it in its input. The branch cut/shell-filter-panel-says-applied-after-a-refused-reopen stood at e2873c296a48d0a652b08e8da073f4f6683c8858 on the remote at filing (git ls-remote). The architect's build gate (§10 item 3; its report to come at `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-gate-at-e2873c29-architect.md`) was dispatched as logged at 2026-12-04T04:05:38Z, reading this message as it returned, from a copy outside the checkout. Nothing is changed or masked.*

---

PUSHED: e2873c296a48d0a652b08e8da073f4f6683c8858 (branch cut/shell-filter-panel-says-applied-after-a-refused-reopen; 3 commits)

REPORT PATH: state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-worker-report.md (no file written; this message is the report). Base b1b9c9ce26f5b3775ab4f078dcdc012afb45ae4a. No pull request opened. Times are UTC from `date -u`.

## Step 0, the read
My read matches section 3's prediction on both points, so there is no section 5 invalidator.
- `Projects::open_project` (mod.rs:703-889) reads the edited file at :719-724 and calls `read_project(&bytes)` at :725.
- `workspace()` (file.rs:389-403) checks only that the filter equals `combine(clauses)` (:393). It does not validate against the dataset schema.
- `file.dataset.check(&ds)` (mod.rs:849) checks identity only, and the `Opened` reply carries the workspace (:880-884).
- The unknown column is refused at the first look:
  - `AdmittedPredicate::admit` (predicate.rs:116; namespace stage at :175, `namespace_admit` at :1159, `UnknownColumn` at :1205);
  - called from `build_viewport_query` (skp.rs:1889-1943, call at :1936-1939), inside `viewport_query` (:1433) and `viewport_query_mint` (:1465);
  - mapped by `viewport_query_build_error_of` (:1778-1789), `predicate_admit_error_of` (:1806-1812) and `filter_error_of` (:2312, `UnknownColumn` arm :2330-2334), giving `skp.filter_unknown_column`.

## Commits
Typed trailer on each: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. `-s` added the sign-off.

**Commit 1: 4eef3806** `test: the Filter section after a reopen says Applied only for a filter whose map request was issued (T-R1 to T-R6)`
- numstat: 404 0 `App.reopenNotApplied.test.tsx`.
- Focused run 1 (command `npx vitest run src/App.reopenNotApplied.test.tsx`), about 03:55Z, exit 1. This was an infrastructure failure, not a test outcome. The suite did not load: `Failed to resolve import "../generated/NOTICE.txt?raw"`. `src/generated/` is gitignored.
  - Fix: `npm run pretypecheck` in frontends/shell, in a shared hold, 03:55Z to 03:56:32Z, exit 0. The porcelain was clean afterwards.
- Focused run 2 (log `vitest-c1b.log`), start 03:56:39Z, ended before 03:56:53Z, exit 1, 4 failed and 2 passed.

| Test | Outcome at commit 1 | Section 4's "Main at b1b9c9ce" column |
|---|---|---|
| T-R1 | red: cards line read `[null, 'Applied: "zone" = \'a\'']` against the expected not-applied line | red as predicted |
| T-R2 | red, same shape | red as predicted |
| T-R3 | red, in flight | red as predicted |
| T-R4 | green | green as predicted |
| T-R5 | red: "the first look refused" | red as predicted |
| T-R6 | green | green as predicted |

No outcome differs from the predicted column.

**Commit 2: 192a8691** `feat: the Filter section after a reopen says "not applied to the map" until a map request carrying the saved filter is issued`
- numstat:
  - 1 0 `App.reopenNotApplied.test.tsx`
  - 47 13 `App.tsx`
  - 12 4 `filter/FilterPanel.tsx`
  - 2 1 `styles.css`
- Focused run, change tree, first run (`vitest-c2-new.log`, start 03:57:39Z local 04:57:39), exit 1: 5 passed, 1 failed.
  - T-R5 failed at "the recovery's failure is logged". It expected a `filter-recovery-failed` log length of 1 but got 2.
  - Cause: the `mocks.logs` array is shared across the baseline and candidate arms' mounts, so the baseline's entry was still there.
- DEPARTURE: I fixed that in the commit 1 file as a one-line addition, `mocks.logs.length = 0;` after `start(arm)` in T-R5. It is committed in commit 2 (1 insertion in that file), because I may not amend. The test text of T-R5 is otherwise as in commit 1. The code under test was not changed to make it pass.
- Focused run of the new file, second run (`vitest-c2-new2.log`), started about 03:58:00Z, ended 03:58:28Z, exit 0, 6 of 6 green (T-R1 to T-R6).
- Existing files, one run (`vitest-c2-existing.log`), about 03:58:30Z to 03:59:15Z, exit 0, 14 files and 200 tests green. The files were `App.attributes`, `colour`, `command`, `lateResult`, `layout`, `recording`, `reopen` (T-8 unchanged), `save`, `selection`, `streamFailure`, `table`, `App.test.ts`, `workspace`, and `src/filter` (`predicateInput`). `FilterPanel` and `ClauseCards` have no test file of their own, and `ClauseCards` is unchanged.

**Commit 3: e2873c29** `test: E-REFUSED in the Reopen suite -- a saved clause naming a missing column is admitted, its first look refused, and the panel says not applied`
- numstat: 57 3 `e2e/reopen.mjs`; 2 2 `e2e/README.md`.
- Gate: `node --check frontends/shell/e2e/reopen.mjs` exit 0. The commit ran behind `grep -q ^CHECK-OK$`.
- The e2e suite was not run.
- The `reopen.mjs` header's "RECORDED MUTATIONS" was not touched.

## M1 to M6
Each was applied alone to the tree at 192a8691, run as `npx vitest run src/App.reopenNotApplied.test.tsx -t "<T-Rn>"` (about 5 s each), then reverted with `git checkout -- <file>`. The porcelain afterwards showed only the two e2e files I had edited but not yet committed, and no source file.

| Mutation | File | Window (UTC) | Failing test | Failure text, cut at about 300 characters |
|---|---|---|---|---|
| M1: Applied line whenever `appliedFilter` is not null (`notAppliedToMap ? (` becomes `false ? (`) | `FilterPanel.tsx` | 03:59:26 to 03:59:31, exit 1 | T-R1 | `AssertionError: cards: expected [ null, 'Applied: "zone" = \'a\'' ] to deeply equal [ …(2) ]` |
| M2: `handleReopened` sets no mark | `App.tsx` | 03:59:31 to 03:59:36, exit 1 | T-R2 | `AssertionError: cards: expected [ null, 'Applied: "zone" = \'a\'' ] to deeply equal [ …(2) ]` |
| M3: neither seam clears (baseline `endMarkIssued(filter, forThisEffect)` removed, candidate wrapper's call replaced by `{}`) | `App.tsx` | 04:00:15 to 04:00:20, exit 1 | T-R3 | `AssertionError: baseline, cards: issued: expected [ …(2) ] to deeply equal [ null, 'Applied: "zone" = \'a\'' ]` |
| M4: `commitFilterChange` does not clear | `App.tsx` | 03:59:39 to 03:59:45, exit 1 | T-R4 | `AssertionError: Apply, issued: expected [ …(2) ] to deeply equal [ null, 'Applied: "zone" = \'z\'' ]` |
| M5: `issueQueryRef` bound to `session.reissueUnrestricted` directly, not the wrapper | `App.tsx` | 03:59:45 to 03:59:51, exit 1 | T-R5 | `AssertionError: candidate: the recovery issued: expected [ …(2) ] to deeply equal [ null, 'Applied: "zone" = \'a\'' ]` |
| M6: `commitFilterChange` clears only when the committed filter is `===` the marked object | `App.tsx` | 03:59:51 to 03:59:57, exit 1 | T-R6 | `AssertionError: baseline, same-text Apply issued: expected [ …(2) ] to deeply equal [ null, 'Applied: "zone" = \'a\'' ]` |

Every mutation turned its named test red.

- M3's first attempt (03:59:37 to 03:59:39) was a syntax error of mine. My removal left a dangling `if (...)`, so the suite failed to transform with "no tests". It does not count. I re-ran M3 with `{}` as the replacement, which gave the row above. Both were reverted and the porcelain was clean.
- M3 shows its first failure at the baseline seam. The candidate wrapper's removal is covered by the same test but was not shown separately.

## The comment above `activeFilterRef`, verbatim (App.tsx:977-988 at e2873c29)
```
  // NEXT-CUT.md (filter-panel cut) design section: "App owns `activeFilter` (state for render + ref
  // for issue sites)." `activeFilter` is the render-facing value (the view's `filter`, read above);
  // `activeFilterRef` is read by the issue sites that carry the ref's filter: the first look (both arms), the baseline arm's debounced pan or zoom,
  // `applyFilter`'s refusal-recovery re-issue (also the dev-only `queryWithFilter` hooks') and Colour by's refill (both arms). The own request of an Apply, a Clear or a card
  // change carries its new filter, which reaches the ref (`commitFilterChange`) when that request is issued. The candidate session's tile requests, the fit-view plan's among
  // them, carry the session's own `currentFilter`, which `reissueUnrestricted` sets from its filter argument. The Table tab's first scope and Colour by's wait for it read the
  // view's filter (`activeFilter`). The ref's writers are three: `commitFilterChange`, `handleAdmitted` (null) and `handleReopened` (the saved filter, before any request carries it) --
  // the same split `canvasRef`/nothing-else already has no analogue for, but `onHoverRef` et al. in
  // `WorkingCanvas.tsx` establish the identical "ref mirrors state, read inside a callback body" pattern
  // this file borrows.
```
The quoted design sentence "App owns `activeFilter` (state for render + ref for issue sites)." and the two lines around it are kept byte for byte, and the last three lines are unchanged.

Each clause and the place that makes it true (App.tsx, lines at e2873c29):

| Clause | Code place |
|---|---|
| first look, both arms | :2064 (baseline `issueViewportQuery(null, null, activeFilterRef.current)`) and :1866 (candidate `reissue(null, activeFilterRef.current)`) |
| baseline debounced pan or zoom | :422 (`requestViewport(bbox, bboxCrs, activeFilterRef.current)`; header comment :408) |
| `applyFilter` recovery re-issue, also the dev hooks' | `getActiveFilter: () => activeFilterRef.current` at :1151, :1847, :2011 |
| Colour by's refill, both arms | :2178 |
| the Apply, Clear or card change's own request carries its new filter, which reaches the ref when issued | `commitFilterChange` :1089, reached after an issued outcome |
| candidate tile requests, fit-view plan included, carry `currentFilter` set by `reissueUnrestricted` | candidateArmSession.ts:1751 (`currentFilter = filter;`) |
| the Table tab's first scope and Colour by's wait read the view's filter | `viewFilter={activeFilter}` at :2706 and `filter={activeFilter}` in the StylePanel line at :2629 |
| writers are three | :1089 (`commitFilterChange`), :1198 area (`handleAdmitted` resets via `admitAndResetStaleUiState`, writes null) and :1249 and :1252 (`handleReopened`) |

## `applyFilter`'s new doc lines (verbatim; App.tsx, the doc above `applyFilter`)
```
 * successfully-issued query (after a reopen, the saved filter, which may not have been issued yet: see the
 * recovery predicate below) -- `getActiveFilter()` over `getLastViewportBbox()` -- through the
 ...
 * grounds (design item 3's own claim), except after a reopen: `handleReopened` writes the saved filter into the
 * ref before any request carries it, so until a request carrying that filter is issued or a filter change
 * commits, the recovery sends a filter that was not issued before and can be refused, which the `catch` below
 * logs as `filter-recovery-failed` -- its outcome is not otherwise reported here, since this
```
`ApplyFilterDeps.getActiveFilter`'s doc (Amendment 3 pair 4b) is now:
```
  /** `activeFilterRef.current` AT ISSUE TIME -- the filter the refusal-recovery re-issue below sends. The ref is
   * written by `handleAdmitted` (null), `commitFilterChange` (after an issued Apply, Clear or card change, which
   * `commitActiveFilter` below reaches) and `handleReopened` (the saved filter), so after a reopen it can hold a filter no request has issued. */
```

## The change as built (App.tsx at e2873c29)
- **The mark:** `notAppliedMark` state, `notAppliedMarkRef`, `writeMark` and `endMarkIssued` at :992-1002.
- **Setting it:** `handleReopened` writes it at :1255, only when `activeFilterRef.current` is not null.
- **Clearing it:**
  - (b) `commitFilterChange` at :1090, unconditionally;
  - (c) `handleAdmitted` at :1198, unconditionally;
  - (a) the baseline seam at :1983, inside `issueViewportQuery`'s `.then` on an `issued` outcome, and the candidate wrapper `reissue` at :1823-1832. The wrapper returns the session's own promise, attaches the clearing `.then` beside it with a no-op rejection handler, and checks that the dataset is still the admitted one. It is used at `issueQueryRef` (:1833) and at the first look (:1866).
- **The panel:** FilterPanel takes `notAppliedToMap` (new prop, with its own doc). It renders `.filter-not-applied` ("Saved with the project, not applied to the map: {predicate}") in place of `.filter-active`. `styles.css` shares the one rule for both classes.
- The `appliedFilter` doc in `FilterPanel` was reworded, and its quoted `"input keeps text"` line is kept byte for byte.
- No request, filter argument or order was changed. No cards, save data or workspace write was touched. There is no `protocol/`, `kernel/`, `engine/` or `src-tauri/` path, and `reopenApply` and `openProject.ts` are unchanged.

## Sizes against section 7 (insertions plus deletions; `git diff --numstat b1b9c9ce...HEAD`)

| Path | Size | Ceiling |
|---|---|---|
| `App.tsx` | 60 (47+13) | 70 |
| `FilterPanel.tsx` | 16 (12+4) | 25 |
| `styles.css` | 3 (2+1) | 3 |
| `App.reopenNotApplied.test.tsx` | 405 (405+0) | 600 |
| `e2e/reopen.mjs` | 60 (57+3) | 90 |
| `e2e/README.md` | 4 (2+2) | 8 |
| paths | 6 | 8 |
| total | 548 | 802 |

KNOWN-LIMITATIONS is not mine. There is no overrun.

## Typecheck
`npm run typecheck` in frontends/shell at e2873c29: 04:00:35Z to 04:00:54Z, exit 0. The porcelain was clean afterwards, so there is no file to restore. The push followed at 04:01:02Z, in its own call. The `src/generated/` directory made by `pretypecheck` is gitignored.

## Holds
All were `hold shared -Project SpatialIDE`, each released after, TMP and TEMP set to D:/wt-data/fpanel/tmp. Disk before each: C: about 47.5 GB, D: 50.5 to 50.7 GB, both above the floors.

| What | Window (UTC) | Exit |
|---|---|---|
| npm ci, frontends/shell | about 03:36 to 03:48 | 0 |
| npm ci, renderer/bundle-viewer | 03:48:22 to soon after | 0 |
| first focused vitest (failed load) | about 03:55 | 1 |
| `npm run pretypecheck` | 03:55 to 03:56:32 | 0 |
| vitest at commit 1 | 03:56:39 | 1 (4 red, as predicted) |
| vitest, change tree, run 1 | 03:57:39 | 1 (T-R5) |
| vitest, change tree, run 2 | about 03:58:00 | 0 |
| existing files | about 03:58:30 | 0 |
| mutations M1 to M6 | 03:59:26 to 03:59:57 | 0 (script) |
| M3 re-run | 04:00:15 to 04:00:20 | 0 (script) |
| typecheck | 04:00:35 to 04:00:54 | 0 |

No exit 96 to 99, and no bound was hit.

## Departures and stops
No stop was met.
1. The commit 2 change to the commit 1 test file (one line, T-R5, `mocks.logs.length = 0;`), explained above.
2. The first focused run of commit 1 never loaded the suite, because `src/generated/NOTICE.txt` was missing. I ran `pretypecheck` once and re-ran. That is an infrastructure failure, not a test outcome.
3. M3's first attempt was my own syntax error and was re-run (see the M table).
4. The e2e edits were copied into the worktree before commit 2. I staged explicit paths only, so they went into commit 3 as intended. That is why the porcelain showed those two files during the mutation runs.
5. E-REFUSED and the README entry were written but never run, as the brief says. They are checked only by `node --check`. Nothing in them was asserted against a live app.
6. The "What it proves not" sentence of the README entry records that the card's text and switch are recorded but not asserted, and that the map showing data before Clear is not claimed.

REPORT PATH: state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-worker-report.md
