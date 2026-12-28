# An export of the current view that cannot work is refused before the Save picker: preregistration (full form)

- **Node:** `an-export-of-the-current-view-is-refused-only-after-the-save-picker` (S3).
- **Authority:** ADV-2026-12-27-71 item 1, the narrow way: in the app alone; that PLAN node; finding F1 of `state/consults/gates/2026-12-27-known-limitations-of-main-after-the-merge-gate-reviewer.md`.
- **Drafted by:** lead-data, from the code on main at 2ad2f7eed; drafted again by the custodian at 1dac093ce after the ruling. Nothing was run. **Built after** `publish-approval-kernel-parity`, from a fresh main: the worker reads each symbol again there.
- **Committed before any code.** Append-only once committed. An amendment made after a result says so in its first line.

## 0. Disclosure

**Reuse lookup, byte for byte:**

No prior art recorded for "refuse an export before the save picker when the source cannot be read by area". Research it before planning an implementation.

The custodian's brief sets the repository's own preflight checks as the pattern. No web search was made.

**Facts, each by symbol, all by reading:**

- F1. `build_sql` (`engine/src/stream.rs`) raises `EngineError::NoCoveringBbox` when the query has a box and `Dataset::covering()` is `None`. `covering()` gives a usable covering only.
- F2. In a publish, that happens inside `run_inner` (`kernel/src/publish/mod.rs`), after the pin, the approval, the staging folder and the re-read of the source.
- F3. `preflight_pinless_parts` (same file) never asks about the covering. Both `preflight_pinless` and `preflight` run it.
- F4. The shell's `compose_summary` (`frontends/shell/src-tauri/src/publish.rs`) calls `preflight_pinless`. `export_with_progress` calls `compose_summary` again before the pin. Both turn an error into text with `refusal_detail`.
- F5. The page draws a refused summary in the summary's place and keeps the button off while there is no summary (`PublishPanel.tsx`).
- F6. `publish-bundle` pins, opens the log, then calls `boundary::execute`, whose first fallible call is `preflight`.
- F7. `Dataset::no_covering_bbox_detail` (`engine/src/dataset.rs`) is the one source of the refusal's detail. It is `pub(crate)`.
- F8. No existing test publishes a box over a file with no covering.
- F9. `preflight_pinless` has two product callers, the shell's summary and, through it, the shell's export. `preflight` and `publish-bundle` do not call it: they reach `preflight_pinless_parts`.
- F10. The refusal's sentence is the engine's Display of `NoCoveringBbox`. By a search of the list of marked strings of 2026-12-27 it is **not** one of the human's sitting strings.

**Not read:** docs/09 beyond its lines on approval and audit, ADR-006, ADR-024, and every walkthrough export row.

## 1. What this form may and may not claim

- It claims that in the app an export of the current view over a file with no usable covering is refused in the summary: before the picker, the pin, the approval and any write.
- It does not claim it of the command line or of the permission boundary. Both stay as today, with the approval asked and both audit records written.
- It does not claim that such an export becomes possible. Reading a file by area without a covering stays an open item of docs/07.
- No figure of speed. No wire change. No ADR is amended. No word shown to the user is new or changed.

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
- It is last so that every request preflight refuses today keeps its refusal. Unlike the encoding and session-tier checks, another choice in the request (the whole file) fixes this one.
- The check in `build_sql` stays. It serves every other caller.

**2.3 The audit log, said openly.** The command line and the boundary write what they write today. In the app no such request reaches the boundary any more: the button is off, and the export command asks for the summary again before the pin. Today, where a user presses Export and picks a place, that request leaves an intent record and a `failed` / `Engine` outcome record. After the change it leaves none, as every other refusal of the summary leaves none today. `error_kind`, `publish_outcome`, the boundary and the audit reader do not change. **Each gate says in so many words whether this changes one of the three postures.** If one finds a change, or cannot say, the piece stops and goes to the advisor.

**2.4 Records.**
- Doc comment of `preflight_pinless`: the bullet on a scope with a box, and the sentence that the pin still runs, are narrowed to a file with a usable covering.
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
| C7 | shell export call, current view, a free destination given | the same text as C5; no pin, no grant, no destination |
| C8 | box over a file with a usable covering | as today (existing tests) |
| C9 | the page, with a summary that the host refused | the refusal stands in the summary's place, the Export button is off, no picker is asked for; with Whole dataset chosen and a summary given, it is on |

A covering that is declared but not usable takes the same branch, because `covering()` is `None` for it too. `engine/tests/covering_names_missing_column.rs` pins that; no new case is added for it.

## 4. Tests

| Id | Test and file | What it proves | Mutation |
|---|---|---|---|
| T1 | `a_box_over_a_file_with_no_covering_still_reaches_the_approval_and_leaves_both_records`, `kernel/tests/permission_boundary.rs` | C3, the boundary as today, with an `ApprovalSource` that counts its calls and approves | M1: move the check into `preflight_pinless_parts`. The refusal has the same type, so the test fails at the count of approval calls |
| T2 | `a_box_over_a_file_with_no_covering_is_refused_before_the_pin_in_the_engines_own_words`, `kernel/tests/publish.rs` | C1 and C2; the refusal's text equals the text of the error `ds.stream(&query)` gives | M2: pass a non-empty `why`. Fails at the text |
| T3 | `a_box_with_no_covering_does_not_replace_a_refusal_preflight_already_gave`, `kernel/tests/publish.rs` | C4 | M3: move the check above the call of `preflight_pinless_parts`. Fails with `NoCoveringBbox` in place of `Style` |
| T4 | `the_current_view_of_a_file_with_no_covering_is_refused_in_the_summary_before_any_pin`, tests of `frontends/shell/src-tauri/src/publish.rs` | C5, C6 and C7, through `summary` and `export_with_progress` | M4: remove the check. Fails at C5: a summary comes back |
| T5 | `a refused summary stands in the summary's place and Export stays off`, `frontends/shell/src/publish/PublishPanel.test.ts`, among the mounted tests | C9, with the host's two commands answered by the test | M5: in `PublishPanel.tsx`, take `summary === null` out of the button's `disabled`. Fails at the button |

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
- the text of T2 differs from the engine's own.

**Falsification.** The form is wrong if, after the change:
- the app offers the Save picker for a current view over a file with no usable covering;
- a request that preflight refuses today gets another refusal;
- a publish that works today is refused;
- the command line or the boundary answers such a request otherwise than today.

## 6. Instruments

Assertions only: typed errors, text equality, a count of approval calls, the lines of the log, the absence of files and of a pin. No measurement and no docs/08 row.

## 7. Declared values and ceilings

No new constant. Eight files, 292 lines added plus removed, by `git diff --numstat origin/main...HEAD` without this form:

| File | Lines |
|---|---|
| `engine/src/dataset.rs` | 8 |
| `kernel/src/publish/mod.rs` | 32 |
| `kernel/tests/permission_boundary.rs` | 70 |
| `kernel/tests/publish.rs` | 85 |
| `frontends/shell/src-tauri/src/publish.rs` (tests only) | 48 |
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

(Opens empty.)
