# An export of the current view that cannot work is refused before the Save picker: preregistration (full form)

- **Node:** `an-export-of-the-current-view-is-refused-only-after-the-save-picker` (S3).
- **Authority:** ADV-2026-12-27-71 item 1, the narrow way: in the app alone; that PLAN node; finding F1 of `state/consults/gates/2026-12-27-known-limitations-of-main-after-the-merge-gate-reviewer.md`.
- **Drafted by:** lead-data, from the code on main at 2ad2f7eed; drafted again by the custodian at 1dac093ce after the ruling, and a third time at 27b419d24 after both form gates of 2026-12-30. Nothing was run. **Built after** `publish-approval-kernel-parity`, from a fresh main: the worker reads each symbol again there.
- **Committed before any code.** Append-only once committed. An amendment made after a result says so in its first line.

## 0. Disclosure

**Reuse lookup, byte for byte:**

No prior art recorded for "refuse an export before the save picker when the source cannot be read by area". Research it before planning an implementation.

The custodian's brief sets the repository's own preflight checks as the pattern. No web search was made.

**Facts, each by symbol, all by reading:**

- F1. `build_sql` (`engine/src/stream.rs`) raises `EngineError::NoCoveringBbox` when the query has a box and `Dataset::covering()` is `None`. `covering()` gives a usable covering only.
- F2. In a publish, that happens inside `run_inner` (`kernel/src/publish/mod.rs`), after the pin, the approval, the staging folder and the re-read of the source. Just before it, the engine asks whether the source has changed since the open (`check_source_unchanged`), and that refusal comes first.
- F3. `preflight_pinless_parts` (same file) never asks about the covering. Both `preflight_pinless` and `preflight` run it.
- F4. The shell's `compose_summary` (`frontends/shell/src-tauri/src/publish.rs`) calls `preflight_pinless`. `export_with_progress` calls `compose_summary` again before the pin. Both turn an error into text with `refusal_detail`.
- F5. The page draws a refused summary in the summary's place and keeps the button off while there is no summary (`PublishPanel.tsx`).
- F6. `publish-bundle` pins, opens the log, then calls `boundary::execute`, whose first fallible call is `preflight`.
- F7. `Dataset::no_covering_bbox_detail` (`engine/src/dataset.rs`) is the one source of the refusal's detail for a `Dataset`. It is `pub(crate)`. The layout code (`engine/src/layout.rs`) builds the same error with a text of its own, outside a publish.
- F8. No existing test publishes a box over a file with no covering.
- F9. `preflight_pinless` has two product callers, the shell's summary and, through it, the shell's export. `preflight` and `publish-bundle` do not call it: they reach `preflight_pinless_parts`.
- F10. The refusal's sentence is the engine's Display of `NoCoveringBbox`. It has no placeholder mark, so the list of marked strings of 2026-12-27 does not hold it. It **did** stand before the human at the sitting: their answer to P5 of 2026-12-06 records it (`state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md`) and gives no verdict on its words. This piece does not change it. ADV-2026-12-30-20 item 1 lets the piece go on with the sentence as it is.

**Not read:** docs/09 beyond its lines on approval and audit, ADR-006, ADR-024, and every walkthrough export row.

## 1. What this form may and may not claim

- It claims that in the app an export of the current view over a file with no usable covering is refused in the summary: before the picker, the pin, the approval and any write.
- It does not claim it of the command line or of the permission boundary. Both stay as today, with the approval asked and both audit records written.
- It does not claim that such an export becomes possible. Reading a file by area without a covering stays an open item of docs/07.
- No figure of speed. No wire change. No ADR is amended. No word shown to the user is new or changed.
- It does not claim that the refusal tells the user what to do instead. The choice "Whole dataset" stands above it in the panel; the refusal does not name it.
- The human's three rules of 2026-12-17 (ADV-2026-12-17-39 item 4). "An operation says which records it will use, and how many when that is known, beside its button.": touched, and kept. Where the current view is refused, the refusal stands in the place of the summary's row scope and the button is off, so no operation can start; with Whole dataset chosen and admitted, the row scope stands there again. "Scrolling never changes a control that is not open.": not touched, nothing reads a scroll. "Opening a tool never moves the map.": not touched, no tool is opened and the map is not moved.

## 2. The change

**2.1 Engine.** `Dataset::no_covering_bbox_detail` becomes `pub`. Its body does not change. Its doc comment names the new caller, `preflight_pinless`, which is its product caller outside the engine.

**2.2 Kernel.** One check in `preflight_pinless`, after `preflight_pinless_parts` has answered and before the `Ok`. Not in `preflight_pinless_parts`, which the boundary runs too:

```rust
let parts = preflight_pinless_parts(req)?;
if req.query.bbox.is_some() && req.dataset.covering().is_none() {
    return Err(PublishError::Engine(
        spatial_engine::EngineError::NoCoveringBbox {
            detail: req.dataset.no_covering_bbox_detail(""),
        },
    ));
}
```

- It is the condition of F1 and builds the same error, so the code (`publish.engine`) and the words are today's.
- It reads two fields fixed at the open. No IO, no lease.
- It is last so that every request preflight refuses today keeps its refusal. Unlike the encoding and session-tier checks, another choice in the request (the whole file) can fix this one, unless the file has more rows than `MAX_FEATURES`: then both scopes are refused, as today.
- The check in `build_sql` stays. It serves every other caller. The comment at the new check names it as the other place of the same condition.

**2.3 The audit log, said openly.** The command line and the boundary write what they write today. In the app no such request reaches the boundary any more: the button is off, and the export command asks for the summary again before the pin. Today, where a user presses Export and picks a place, that request leaves an intent record and a `failed` / `Engine` outcome record. After the change it leaves none, as every other refusal of the summary leaves none today. `error_kind`, `publish_outcome`, the boundary and the audit reader do not change. **Each gate says in so many words whether this changes one of the three postures.** If one finds a change, or cannot say, the piece stops and goes to the advisor.

**2.4 Records.**
- Doc comment of `preflight_pinless`: the bullet on a scope with a box, and the sentence that the pin still runs, are narrowed to a file with a usable covering. Its opening, which says that it makes the refusals of `preflight` and no others, names the one refusal that it adds: a box over a file with no usable covering.
- Doc comment of `preflight`: it says that it does not make that refusal, that `preflight_pinless` does, and that a caller which goes straight to the boundary, as `publish-bundle` does, gets it from the engine during the publish.
- Module docs of `boundary.rs`: not changed. Its list names what `preflight` refuses, and this refusal is not in `preflight`.
- KNOWN-LIMITATIONS item 9: only the source comment under its "On `main`" paragraph names the new place. No visible word changes.
- `kernel/README.md`, Owner's index: one pin on the permission-boundary row, this form in the list, the "Last verified at" clause.

## 3. Cases and predicted outcomes

The file is made by `write_geoparquet` with `with_covering_bbox: false`, `DeclaredLv95`, `NativeUnique` and `CategoricalZone`. The box lies over its rows.

| Case | Request | Predicted |
|---|---|---|
| C1 | box, unpinned, `preflight_pinless` | `Engine(NoCoveringBbox)`; no pin taken |
| C2 | whole file, same dataset | admitted |
| C3 | box, pinned, granted, `boundary::execute` | **as today:** the approval is asked, the engine's refusal comes at the re-read, two records stand in the log, no destination is left |
| C4 | box, with the style's match column not published | `Style(MatchColumnNotPublished)`, as today |
| C5 | shell summary, current view | `Refused`, `publish.engine: ` then the engine's own text |
| C6 | shell summary, whole dataset | a summary |
| C7 | shell export call, current view, a free destination given | the same text as C5; no pin, no grant, no destination, and no audit log file made |
| C8 | box over a file with a usable covering | as today (existing tests) |
| C9 | the page, with a summary that the host refused | the refusal stands in the summary's place, the Export button is off, no picker is asked for; with Whole dataset chosen and a summary given, it is on |
| C10 | shell summary, current view; the file was replaced on disk after the open by one with a covering | refused as C5, from the opened file's facts, until it is opened again. Today the export is refused after the approval because the source changed |

A covering that is declared but not usable takes the same branch, because `covering()` is `None` for it too. `engine/tests/covering_names_missing_column.rs` pins that, and T2 takes such a file as its second, since its detail has other words. C10 has no test: it follows from the field being fixed at the open.

## 4. Tests

| Id | Test and file | What it proves | Mutation |
|---|---|---|---|
| T1 | `a_box_over_a_file_with_no_covering_still_reaches_the_approval_and_leaves_both_records`, `kernel/tests/permission_boundary.rs` | C3, the boundary as today, with an `ApprovalSource` that counts its calls and approves. It asserts the type of the refusal, then the count, then the two records | M1: move the check into `preflight_pinless_parts`. The refusal has the same type, so the test fails at the count of approval calls |
| T2 | `a_box_over_a_file_with_no_covering_is_refused_before_the_pin_in_the_engines_own_words`, `kernel/tests/publish.rs` | C1 and C2; the refusal's text equals the text of the error `ds.stream(&query)` gives, for a file that declares no covering and for one whose covering names an absent column (`covering_names_absent_column`) | M2: pass a non-empty `why`. Fails at the text |
| T3 | `a_box_with_no_covering_does_not_replace_a_refusal_preflight_already_gave`, `kernel/tests/publish.rs` | C4 | M3: move the check above the call of `preflight_pinless_parts`. Fails with `NoCoveringBbox` in place of `Style` |
| T4 | `the_current_view_of_a_file_with_no_covering_is_refused_in_the_summary_before_any_pin`, tests of `frontends/shell/src-tauri/src/publish.rs` | C5, C6 and C7, through `summary` and `export_with_progress`, in a workspace with its own audit log, which must not exist after the export call. C7 calls `export_with_progress` itself: the helper `export` panics on a refused summary | M4: remove the check. Fails at C5: a summary comes back |
| T5 | `a refused summary stands in the summary's place and Export stays off`, `frontends/shell/src/publish/PublishPanel.test.ts`, among the mounted tests | C9, with the host's two commands answered by the test, the refusal being C5's own string | M5: in `PublishPanel.tsx`, take `summary === null` out of the button's `disabled`. Fails at the button. It is the mutation already recorded for the test P1 of that file, which fails with it, as do the other tests there that assert the button is off with no current summary |

Each mutation is applied alone, seen to fail its test by name, recorded with its commit, and reverted.

**Existing tests that change:** none.

**Must stay green, among them:** `a_bbox_publish_on_an_authority_identified_source_records_no_caller_assertion` and `a_bbox_publish_on_a_definition_only_source_is_possible_at_all` (`kernel/tests/publish_cli.rs`); `a_filtered_publish_records_the_filter_and_bounds_the_rows_it_actually_wrote` (`kernel/tests/publish.rs`); both tests of the session tier in both scopes (`kernel/tests/publish_identity_tier.rs` and the shell's `publish.rs`); every multipolygon, point and line preflight test.

**App run:** none. The page does not change; T4 takes the host's real answer and T5 the page's side of it.

## 5. Predictions, unchanged, invalidators, falsification

**Predictions:** section 3; each test green at the final commit; each mutation fails its test by name.

**Declared unchanged:** every refusal's code and text; every refusal preflight gives today; the whole-file scope; a box over a file with a usable covering; `build_sql`; `viewport_query` and its tickets; the grant, the approval and its prompt; the shape of an audit record; the bundle's bytes; the Tauri commands and `capabilities/`; `protocol/`; the page; every manifest and lock file; the command line, the boundary and the log's content for both.

**Invalidators, each stops the piece and goes to the custodian:**
- the piece needs a new word on the screen, a new error variant, a wire change or a dependency;
- an existing test has to change;
- the text of T2 differs from the engine's own;
- the parity piece, as merged, has changed a symbol that 2.2 or T1 uses, so that this text no longer fits.

**Falsification.** The form is wrong if, after the change:
- the app offers the Save picker for a current view over a file with no usable covering;
- a request that preflight refuses today gets another refusal;
- a publish that works today is refused;
- the command line or the boundary answers such a request otherwise than today.

## 6. Instruments

Assertions only: typed errors, text equality, a count of approval calls, the lines of the log, the absence of files and of a pin. No measurement and no docs/08 row.

## 7. Declared values and ceilings

No new constant. Eight files, 344 lines added plus removed, by `git diff --numstat origin/main...HEAD` without this form:

| File | Lines |
|---|---|
| `engine/src/dataset.rs` | 8 |
| `kernel/src/publish/mod.rs` | 42 |
| `kernel/tests/permission_boundary.rs` | 70 |
| `kernel/tests/publish.rs` | 95 |
| `frontends/shell/src-tauri/src/publish.rs` (tests only) | 80 |
| `frontends/shell/src/publish/PublishPanel.test.ts` | 40 |
| `KNOWN-LIMITATIONS.md` (source comment only) | 3 |
| `kernel/README.md` | 6 |

## 8. Block on sight

1. The refusal's text or code differs from the engine's own by one byte.
2. The check stands anywhere but in `preflight_pinless`, after `preflight_pinless_parts` has answered.
3. The check in `build_sql` is removed or weakened.
4. `preflight_pinless` opens a stream, leases a connection or reads the source to decide this.
5. A visible word of the app, KNOWN-LIMITATIONS or the walkthrough changes.
6. An engine item other than `no_covering_bbox_detail` becomes public.
7. An existing test is edited, or a new test has no recorded mutation.
8. A record says that nothing changes in what the app leaves in the audit log.
9. The command line's or the boundary's answer, approval or records differ from the base.
10. A doc comment of `preflight` or `preflight_pinless` still reads as if both made the same refusals, or the comment at the new check does not name `build_sql` as the other place of the same condition.

## 9. Gates

Full form and both gates (AUTONOMY section 40 (ii)): permissions, a refusal the user is told, a seam between engine and kernel.

- **Architect:** section 2.3 first (the promise of the log in `kernel/PERMISSION-BOUNDARY.md`, docs/09, ADR-006 class 3; the ruling's question on the three postures); the module direction of docs/02; section 8 item by item.
- **Reviewer:** the full diff; the order of refusals; each mutation.
- **Suites:** the engine, kernel and shell crate tests, format and lint checks, `verify-cites`, `verify-test-claims`.
- **Operator:** no walkthrough row.

**Posture, as the draft reads it, for each gate to answer by itself:**
- (a) docs/09: what needs an approval, and what the boundary writes for a request that reaches it, stay. In the app such a request no longer reaches it, so its two records are no longer written there (section 2.3).
- (b) How the data plane admits a consumer: changes nothing. `viewport_query` and its tickets are not touched.
- (c) What the page may call: changes nothing. No command, argument or capability is added.

## 10. Amendments

### Amendment 1, 2026-12-30: the two form gates, the second read and the closing, before any code

- **The text the gates read:** the second draft, state/drafts/2026-12-28-an-export-of-the-current-view-is-refused-before-the-save-picker-form-draft-2-the-narrow-way-custodian.md, 13209 bytes, sha256 `674be00593eedb8f70bb506093c2dea885fa1af465193294a0f842cfec3d5a81`.
- **The architect: PASS WITH NOTES.** Nothing blocking, four notes. The report: state/consults/gates/2026-12-30-an-export-of-the-current-view-refused-before-the-save-picker-form-gate-architect.md, 10028 bytes, sha256 `ab6a091f537257dab3b0cca2c7ff43fc11e386fcf7eb65efebc909135c9c27a0`.
- **The reviewer: FAIL** on one finding of evidence, B1: the draft said that the refusal's sentence had never been one of the human's sitting strings, from a list that could not show it. It stood before the human at the sitting of 2026-12-06, who gave no word on its wording. The report: state/consults/gates/2026-12-30-an-export-of-the-current-view-refused-before-the-save-picker-form-gate-reviewer.md, 10309 bytes, sha256 `d8352c6c5aa16a9c004a33a3bf8a2205a0a8f64b8c27397fce58007dcadb0958`.
- **The third draft,** state/drafts/2026-12-30-an-export-of-the-current-view-is-refused-before-the-save-picker-form-draft-3-after-its-gates-custodian.md, 16334 bytes, sha256 `01ca0fda931a5806a3956aebc6bbe8c37ec0cf374cd06a7649e4b8a1fa28cec6`, takes in what both gates asked. Where their words differ, ADV-2026-12-30-20 decides: the architect's two bullets in section 2.4; the first of the human's three rules is touched, and kept.
- **The closing:** B1 is not of words, so section 31 of `governance/AUTONOMY.md` does not close it. By items 1 and 4 of that ruling the piece goes on with the sentence as it is, and one read by the reviewer of the lines that differ between the two drafts closes the gate: PASS WITH NOTES, nothing blocking, B1 closed, all eight notes answered. The report: state/consults/gates/2026-12-30-an-export-of-the-current-view-refused-before-the-save-picker-form-second-read-reviewer.md.
- **What differs from the third draft above:** the last sentence of F10 and one clause in the row of T5, both in the words of that read, and this section.
- **The three postures:** both form gates and the second read say "changes nothing" for each.
- **The refusal as the panel shows it** is on the advisor's list for the human's sight at the next sitting. No walkthrough row comes with it.

### Amendment 2, 2027-01-01 (post-result, closing): pull request 551 at 83cf8b89330d5fc110acaa7dc75438f90a530b7b

- **Size:** 274 lines added plus removed in eight files, of 344 and eight. No file stands above its row in section 7.
- **FAIL in all: one,** the reviewer's form gate, on evidence, closed by the second read of Amendment 1. Both build gates end PASS WITH NOTES, nothing blocking: the architect's at 9554bb1ba (`state/consults/gates/2027-01-01-an-export-of-the-current-view-is-refused-before-the-save-picker-build-gate-architect.md`), the reviewer's at 83cf8b893 (`state/consults/gates/2027-01-01-an-export-of-the-current-view-is-refused-before-the-save-picker-build-gate-reviewer.md`). Between the two heads two comment lines went back above the older test they belong to, as the architect asked; nothing else changed.
- **The mutations:** the builder saw M1 to M5 each turn its own test red (`state/consults/gates/2027-01-01-an-export-of-the-current-view-is-refused-before-the-save-picker-build-worker-report.md`). The reviewer made M1, M3 and M5 again at 83cf8b893, each red by name, and rests on the builder's logs for M2 and M4.
- **C8 is held by other tests than the builder's report names.** A check that refused every box would leave the four kernel files green. Three older tests of the shell host turn red under it: `a_changed_summary_leaves_the_refused_pair_with_the_picker_route`, `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active` and `an_export_whose_summary_changed_is_refused_and_writes_nothing`.
- **Main** is taken in once, at 6f69b18e6, before both build gates; git joined it with no conflict, and the merge adds no line of its own.
- **What keeps the picker shut is the page's button.** `binding_publish_export` opens the picker before the host looks at the summary, as it did for every other refusal of the summary. Called without that button it would open the picker and then refuse, with no pin, no grant and no record.
- **Not shown:** no app was started. C10 has no test. `publish-bundle` was not run on such a file. Of the earlier refusals only the style's is tried by a test with a box and no covering; the order of the others is read from the code.
- **Carried on:** for a file above the reader's ceiling the refusal of the whole dataset still advises the current view, which is then refused when the file has no usable covering; the node of ADV-2026-12-30-20 item 5 holds it. A comment in `build_sql` that names the kernel's check goes to the piece that next changes `engine/src/stream.rs`. The refusal as the panel shows it stays on the list for the human's sitting.
- **Posture:** both build gates say "changes nothing" for each of the three.
- **Checks at 83cf8b893:** all 17 rows completed with success, the workspace on three systems among them.

### Amendment 3, 2027-01-01 (post-result): main taken in once more, pull request 551 at 6c1a237d42aad8593294660a70a41ec843ead0ab

Pull request 547 went into main and changes KNOWN-LIMITATIONS.md, as this piece does, so by ADV-2026-12-12-25 item 8 main is taken in again, at 7bac2b20b, by one merge commit with no hand in it. Seven of the eight files are the same as at 83cf8b893; in the eighth the piece's own lines are unchanged. The piece stays at 274 lines in eight files. The reviewer's narrow read of it ends PASS WITH NOTES, nothing blocking (`state/consults/gates/2027-01-01-an-export-of-the-current-view-is-refused-before-the-save-picker-main-taken-in-again-narrow-read-reviewer.md`); the FAIL in all stays one. Checks at this head: 19 rows, all completed with success.
