BUILT: head 04df60ab18a07f2916b2fbfc57ab7cef8b6777d3, 274 lines (259 added, 15 removed) over 8 files, against a ceiling of 344 over 8
REPORT PATH: state/consults/gates/2027-01-01-an-export-of-the-current-view-is-refused-before-the-save-picker-build-worker-report.md

Worktree D:/wt/ex-build-0101, branch `cut/an-export-of-the-current-view-is-refused-before-the-picker`, porcelain empty. Nothing is published, and nothing of mine is running. Logs are in D:/wt-data/ex-build-0101/logs, my scripts in D:/wt-data/ex-build-0101/in.

Commits on base 6eb20bba68e6ac49ae2d5cde970c3e3af833276b:
- bbfb70168 the five tests
- 86e3f5d4f the code
- 983a9cdb1 the records
- 04df60ab1 the mutation comments

## Read again at the base
Every symbol of sections 2.1, 2.2 and T1 stands; none changed so that the text no longer fits. Line numbers are the base's.
- F1: `build_sql` engine/src/stream.rs:1611, its `NoCoveringBbox` at :1682; `Dataset::covering` engine/src/dataset.rs:1086.
- F2: `run_inner` kernel/src/publish/mod.rs:755, `verify_by_rehash` :795, `stream_for_publish` :801 (stream.rs:1014), `stream_inner` stream.rs:1277 with `check_source_unchanged` at :1317 (dataset.rs:722).
- F3: `preflight_pinless_parts` mod.rs:508 asked nothing about the covering; `preflight_pinless` :429 and `preflight` :648 run it.
- F4: shell publish.rs `compose_summary` :317, calls `preflight_pinless` :319; `export_with_progress` :435, calls `compose_summary` :455, pins :459; `refusal_detail` kernel/src/publish/error.rs:313.
- F5: PublishPanel.tsx `RefusalBlock` :660, the button's `disabled` :666.
- F6: publish-bundle.rs pin :531, log :659, `boundary::execute` :671; boundary.rs `execute` :321, `preflight` :329.
- F7: `no_covering_bbox_detail` dataset.rs:1099, then `pub(crate)`; layout.rs:664.
- F8: holds. The no-covering fixtures in kernel/tests and the shell's publish tests set no box.
- F9: holds. The one product call is shell publish.rs:319.
- F10: error.rs:115, Display :384. Pull request 493 appends only to two other refusals. I did not reread the sitting's record.
- T1: `BoundaryError::Publish`, `PublishError::Engine` and the log's `failed` / `Engine` stand. Pull request 530's `published_columns` in the prompt does not affect T1.
- Beside F1: `build_unplaced_rows_sql` (stream.rs:1938) raises the same error but takes no box, so the comment names `build_sql` alone.

## There already, and used
- `Dataset::covering` and `no_covering_bbox_detail`.
- `FixtureFacts::extent` for the box over the rows, and the fixture's `covering_names_absent_column`.
- Test helpers `workspace`, `pinned`, `request`, `viewer`, `run_attempt`, `grant_for`, `Log::intent_and_outcome`, `no_side_effect`, `logged_workspace`, `inputs_for`, and the mounted panel's helpers.
- `Keeping` was not reused: it counts nothing and its `prompted` panics with no prompt, so M1 would fail before the count. T1 has a small `Counting` source.
- No dependency added.

Caller grep on the head, product code:
- `preflight_pinless`: shell publish.rs:319.
- `no_covering_bbox_detail`: kernel mod.rs:441 (new); the engine's own at dataset.rs:840, :955, stream.rs:1683, :1939.

## Built

| File | What (lines at head) | Added+removed | Section 7 |
|---|---|---|---|
| engine/src/dataset.rs | `pub`, one doc line (1099-1100) | 3 | 8 |
| kernel/src/publish/mod.rs | check (435-445); doc comments (401-432, 646-665) | 34 | 42 |
| kernel/tests/permission_boundary.rs | `Counting`, T1 (from 1332) | 66 | 70 |
| kernel/tests/publish.rs | helper, T2, T3 (from 2193) | 79 | 95 |
| frontends/shell/src-tauri/src/publish.rs | T4 (from 1786), tests only | 66 | 80 |
| frontends/shell/src/publish/PublishPanel.test.ts | T5 (from 740) | 18 | 40 |
| KNOWN-LIMITATIONS.md | source comment under item 9 (142), no visible word | 2 | 3 |
| kernel/README.md | one pin (385), the form in the list, "Last verified at" naming 86e3f5d4f (372) | 6 | 6 |

The form itself is not touched.

## Cases of section 3

| Case | Shown by |
|---|---|
| C1 | T2, both file kinds, with no pin |
| C2 | T2, the whole file admitted |
| C3 | T1 |
| C4 | T3 |
| C5, C6, C7 | T4 |
| C8 | existing tests, green: both `a_bbox_publish_on_...` in publish_cli and `a_filtered_publish_records_the_filter_...` |
| C9 | T5 |
| C10 | not tested |

## Red before the code
I committed the four test files alone by explicit path (bbfb70168). I kept the two code files and their patch in D:/wt-data/ex-build-0101/in/code-kept, ran `git restore --worktree` on the two, then `git apply` of the patch and `cmp` against the copies. No stash.
- T1: 1 passed, exit 0.
- T3: ok. T2: FAILED at publish.rs:2231, `unwrap_err()` on an `Ok` value `PinlessFacts {..}` (that run of both exits 101).
- T4: FAILED at src\publish.rs:1828, `the current view got a summary: [P6 placeholder] row scope: ...`, exit 101.
- T5: green, the file's 57 tests passed, exit 0.

## Mutations
Each alone on 983a9cdb1, the one test run by exact name, taken back with `git restore --worktree`, porcelain empty after each. The changes are in `M1-change.diff` to `M5-change.diff`.

| Test | Mutation and changed line | Failing line |
|---|---|---|
| T1 `a_box_over_a_file_with_no_covering_still_reaches_the_approval_and_leaves_both_records` | M1: the `if req.query.bbox.is_some() && req.dataset.covering().is_none()` block moved from `preflight_pinless` into `preflight_pinless_parts`, before its `Ok` | permission_boundary.rs:1387, `approval calls`, left: 0, right: 1 |
| T2 `a_box_over_a_file_with_no_covering_is_refused_before_the_pin_in_the_engines_own_words` | M2: `no_covering_bbox_detail("")` to `no_covering_bbox_detail(", mutated")` | publish.rs:2237, `none-declared`, left detail ends `covering.bbox, mutated)`, right `covering.bbox)` |
| T3 `a_box_with_no_covering_does_not_replace_a_refusal_preflight_already_gave` | M3: the block moved above `let parts = preflight_pinless_parts(req)?;` | publish.rs:2257, `Engine(NoCoveringBbox { detail: "the file's `geo` metadata declares no covering.bbox" })` |
| T4 `the_current_view_of_a_file_with_no_covering_is_refused_in_the_summary_before_any_pin` | M4: the block removed | src\publish.rs:1828, `the current view got a summary: ...` |
| T5 `a refused summary stands in the summary's place and Export stays off` | M5: `disabled={busy \|\| summary === null \|\| (` to `disabled={busy \|\| (` | PublishPanel.test.ts:749, `expect(exportDisabled()).toBe(true)`, expected false to be true |

## T5's string beside the engine's
Compared by script (in/compare-t5.py); the result is equal.
- Engine, as the M2 run printed it (right side): "refused: viewport filter needs a covering bbox column (the file's `geo` metadata declares no covering.bbox); this slice has no spatial index (docs/07 open gate)"
- T5 literal: "publish.engine: refused: viewport filter needs a covering bbox column (the file's `geo` metadata declares no covering.bbox); this slice has no spatial index (docs/07 open gate)"

## The two doc comments in full
`preflight_pinless`:
```
/// Every refusal [`preflight`] can produce **without reading the source's pin**, and one that
/// `preflight` does not make: a scope with a bbox over a file with no usable covering is refused
/// here, last, so that a request refused for another reason keeps that refusal. RELEASE-0.1 item
/// 10 (DECISIONS-PENDING entry 7's ruled pre-fix): before this piece, the ADR-025 ceiling check sat
/// textually after `ds.content_pin().ok_or(SourceNotPinned)?`, and every real caller (the shell,
/// the CLI) pinned before calling `preflight` at all — so the check that exists specifically to
/// refuse an over-ceiling source in milliseconds never actually ran before a whole-file SHA-256 had
/// already been paid for on exactly the sources it was meant to catch. The checks the two share are
/// reordered so that is no longer true: a caller may run this BEFORE taking the pin, and an
/// over-ceiling source is refused before any byte is read.
///
/// **The two cases this ordering cannot help, because the feature count is not predictable
/// without reading the source.**
/// - **`DeclaredNotVerified` identity.** `ds.identity().verified_rows()` is `None` for a dataset
///   admitted via the skip-uniqueness-check route — its feature count is not knowable without a
///   scan this function does not perform, so the ADR-025 check below passes it un-refused.
/// - **A scope with a bbox, over a file with a usable covering.** `ceilings::predicted_features`
///   gives it no prediction, because the rows inside the box are not the file's rows and nothing
///   here counts them.
///
/// In both, unless the scope has a bbox and the file has no usable covering, the source's pin still
/// runs (there is nothing here to stop it), and the `MAX_FEATURES`
/// ceiling is enforced later, at write time, by `ceilings::check_streamed_features` in
/// `run_inner`'s partition loop: a stream that would carry more than the ceiling is refused with
/// `CeilingExceeded` after the pin and the staging directory, and not at preflight. Named here
/// again because this is the function whose whole point is "refuse before the pin", and these are
/// the cases where it structurally cannot.
///
/// **What it returns** (G3, K-a): the facts that need no pin, as [`PinlessFacts`] — today the style
/// hash alone. The shell's summary command (it must never pin) and its export command are the
/// product callers. `preflight_pinless_parts` never reads `req.destination`, so the facts do not
/// depend on it (test K3, `kernel/tests/publish.rs`).
```
`preflight`:
```
/// Resolve, admit and compile everything that can be decided before any byte is written.
///
/// Every refusal here happens before a staging directory exists, which is what lets the permission
/// boundary refuse an unauthorized publish with **no side effect of any kind** — the property
/// required test 1 asserts.
///
/// **This changes the observable order of two refusals**, and that is intended: a request that is
/// both licensed wrongly *and* aimed at an occupied destination now reports the license first,
/// because `DestinationExists` is checked after this runs. The module's own stated order already
/// puts admission before expense; this makes it true of the destination check too.
///
/// **RELEASE-0.1 item 10**: what this function decides without the pin, [`preflight_pinless`]
/// decides too (see that function's own doc comment for the reordering and the two cases
/// it cannot help); this function's own remaining, pin-specific step is reading it. A caller
/// that wants to refuse an over-ceiling source before paying for a whole-file hash should call
/// [`preflight_pinless`] first — this function still requires the pin to already exist, unchanged.
///
/// **It does not make one refusal that [`preflight_pinless`] makes**: a scope with a bbox over a
/// file with no usable covering. A caller that goes straight to the boundary, as `publish-bundle`
/// does, gets it from the engine during the publish.
```

## Section 8, line by line
1. Text and code: the engine's own variant and detail function; T2 and T4 assert equality. Not found.
2. Place of the check: only in `preflight_pinless`, after the parts have answered. Not found.
3. `build_sql`: engine/src/stream.rs is not in the diff.
4. No stream, lease or read: the check reads `req.query.bbox` and fields fixed at the open. By reading; no test counts leases.
5. Visible words: none changed. The limitations change is inside a source comment; the page and walkthrough are not in the diff.
6. Public items: only `no_covering_bbox_detail`.
7. Existing tests: none edited; the only removed lines in test files are two `use` lines that were widened. All five new tests have a recorded mutation.
8. No record of mine says the app's log is unchanged. The code commit says the boundary and command line answer as before.
9. Command line and boundary: kernel/src/permission and kernel/src/bin are not in the diff; `preflight`'s code is unchanged; T1 is green before and after.
10. Both doc comments say which makes the extra refusal, and the new comment names `build_sql`.

## Checks and cargo runs, on 04df60ab1

| Run | Exit | Count |
|---|---|---|
| rustfmt on the five Rust files | 0 each | |
| `npm run typecheck` | 0 | |
| vitest, PublishPanel.test.ts | 0 | 57 passed |
| verify-cites, KNOWN-LIMITATIONS.md and kernel/README.md | 0 each | PASS |
| verify-test-claims | 0 | PASS, 1581 claimed tests over 479 files |
| verify-quotes `--show-cites`, the eight files | 0 | PASS |
| permission_boundary | 0 | 19 passed, 1 ignored |
| publish | 0 | 37 passed, 2 ignored |
| publish_cli | 0 | 9 passed |
| publish_identity_tier | 0 | 3 passed, 2 ignored |
| shell `--lib -- publish::` | 0 | 66 passed, 65 filtered out |
| shell `--test sole_caller_scan` | 0 | 2 passed |

Every C++ compiler line in the DuckDB build scripts' output names `clang-cl`, none `None`. The floor held at the start and end of all three holds, and each was released.

## Posture
- docs/09: what needs approval and what the boundary writes for a request that reaches it change nothing, but in the app such a request no longer reaches it, so its intent record and its `failed` / `Engine` outcome record are no longer written (section 2.3).
- How the data plane admits a consumer: changes nothing.
- What the page may call: changes nothing.

## Where I left the form or the brief
- A fourth commit holds the mutation comments, made after the mutations; the cargo runs and checks above are on it.
- Each message file ends with the Co-Authored-By line, with a Claude-Session line above it as the harness asks; `git -s` then adds its sign-off after it.
- Beyond the bullets 2.4 names, I reworded two doc sentences that read as if `preflight` ran `preflight_pinless` or made the same refusals.
- Added runs: `sole_caller_scan`, and verify-quotes (the worker rules ask for it).
- `npm run build` ran inside the first hold. The brief's hold sequence is in a script, in/hold.sh. One hold waited behind another hold of this project.

## Not shown
- No app run, and no run of the page against the real host: T4 takes the host's side, T5 the page's.
- C10.
- `publish-bundle` was not run on a file with no covering; the boundary side is T1 alone.
- The full suites and clippy are CI's; nothing was run outside Windows.

## Self-check
- Cross-module: `no_covering_bbox_detail` and `covering` were read before use, and T4 runs from the shell through the kernel to the engine.
- Completion claims: each points to a test, line or log above.
- User-facing words: none new.
- Required tests: each reached its intended assertion under its mutation.
- Model observed: claude-sonnet-5-6; no override or context handoff known to me.

Refusals: none.

---

*Filed by the custodian as the worker gave it, unchanged.*
