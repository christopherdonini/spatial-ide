DRAFT: full form, 8 files, 280 lines declared; new words on the screen none; audit log changes: a publish of a box over a file with no usable covering no longer writes its intent record and its `failed` / `Engine` outcome record, from the app or from `publish-bundle`; posture (a) changes (b) changes nothing (c) changes nothing

Everything here is from reading `D:/wt/read-main-2ad2f7ee`. No build, test or script was run, and nothing was seen in the app.

**Audit log, said first (question d).** Today such a request passes preflight, writes an intent record, asks for approval, makes a staging folder, re-reads the source, is refused, removes the folder, and writes an outcome record. After the change it is refused in `publish::preflight`, before all of that, and writes neither record. That is the existing rule for every preflight refusal (the "not audited" list in the module docs of `kernel/src/permission/boundary.rs`, and the same list in `kernel/PERMISSION-BOUNDARY.md`, which already names `Engine`). It is still a change to what the log holds, so it is question 1.

**The leads**
1. Right for the shell. `compose_summary` calls `publish::preflight_pinless`, and nothing there looks at the covering. Wrong on one point if it was meant for both callers: `publish-bundle` never calls `preflight_pinless`. It pins first, then reaches the same private function through `boundary::execute` and `preflight`.
2. Right: one check in `preflight_pinless_parts`, no wire change, nothing new the page may call. The lead leaves out the audit effect above.
3. Right that `Dataset::no_covering_bbox_detail` is `pub(crate)`. It gives only the detail. The sentence around it is the Display of `EngineError::NoCoveringBbox`, which is public, so the kernel can build the whole refusal once the function is `pub`. I could not check from this folder which open pull requests change the engine files.

**a. Where it goes.** Last in `preflight_pinless_parts`, after `ceilings::check_reader_ceilings`. No request that preflight refuses today then gets a different refusal. It does not belong beside the first checks: the code gives as ground for the encoding and session-tier checks that nothing else in the request can fix them, and choosing Whole dataset fixes this one. The requests that change all have a box, no usable covering, and pass today's preflight:
- Shell summary: a summary today, the refusal after.
- Shell export: today a cancelled or failed pin, `SummaryChanged`, `NameRefused`, a grant or audit-log error, or the late `NoCoveringBbox`. A dismissed picker, an unresolvable destination and `NameTaken` keep their answers.
- `boundary::execute`: today `SourceNotPinned`, `DestinationUnresolvable`, `LogInsideDestination`, an intent-write error, `NoGrant`, `GrantScopeMismatch`, `GrantExpired`, `ApprovalRefused`, `ApprovalUnavailable`, `DestinationExists`, a staging error, a cancel or changed source during the re-read, a viewport CRS refusal (library callers only), or the late `NoCoveringBbox`.

**b. Its text.** The same code (`publish.engine`) and the same words as today. No word on the screen is new. One visibility change in the engine: `no_covering_bbox_detail` becomes `pub`. A kernel error of its own would need new words, so I did not choose it.

**c. What the user sees.**
- Before: the summary, the button on, the Save picker, the source read, then the refusal below the button.
- After: the same refusal in the summary's place, above the button, with the button off. No picker, no read of the source. Choosing Whole dataset asks again, gives its summary and turns the button on.
- While Current view stays chosen, each settled map move asks again and is refused again.

**d. `publish-bundle --bbox`.** It is refused before the approval prompt and before any staging folder. It still pins first and still opens the log file; no line is written.

**e. `ViewportCrsUnidentifiable`.** An export cannot meet it: it is raised only when a box comes with a `bbox_crs`, and neither the shell nor `publish-bundle` sends one.

**f. Tests.** Four new tests, one mutation each, in the draft's section 4. No existing test publishes a box over a file with no covering. The box publishes in `publish.rs` and `publish_cli.rs` use files with a covering and must stay green. No app run is needed for the claim: the shell test takes the host's real answer. One gap: `PublishPanel.test.ts` pins that the button is off until a summary is shown, but going by its test names, none mounts the panel with a refused summary. The page does not change, so I left it out (question 5).

**g. What becomes untrue.**
- KNOWN-LIMITATIONS item 9: only the source comment under its "On `main`" paragraph, which names `run_inner` as the place of an export's refusal. The visible words stay true.
- Doc comment of `Dataset::no_covering_bbox_detail`: its list of callers.
- Doc comment of `preflight_pinless`: its bullet on a scope with a box, and the sentence that the pin still runs. Both become true only for a file with a usable covering.
- `boundary.rs`'s list stays true, but earlier pieces named their check there, so this one does too.
- Walkthrough: a search for the refusal's code and for "no usable covering" found only canvas and Console rows, all still true. I did not read every export row.

**h. Class.** Full form, both gates (AUTONOMY section 40 (ii)): it changes what the permission boundary and the audit log see, it is a refusal the user is told, and it crosses engine and kernel.
- (a) docs/09: changes. The refusal comes before the approval and such a request leaves no audit record; nothing is newly allowed.
- (b) How the data plane admits a consumer: changes nothing. `viewport_query` and its tickets are not touched.
- (c) What the page may call: changes nothing. No command, argument or capability; the summary already has a `refused` answer.

=====
# An export of the current view that cannot work is refused before the Save picker: preregistration (full form)

- **Node:** `an-export-of-the-current-view-is-refused-only-after-the-save-picker` (S3).
- **Authority:** that PLAN node; finding F1 of `state/consults/gates/2026-12-27-known-limitations-of-main-after-the-merge-gate-reviewer.md`.
- **Drafted by:** lead-data, from the code on main at 2ad2f7eed. Nothing was run.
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

**Not read:** docs/09 beyond its lines on approval and audit, ADR-006, ADR-024, and every walkthrough export row.

## 1. What this form may and may not claim

- It claims that a publish of a box over a file with no usable covering is refused before the picker, the pin (in the app), the approval, and any write.
- It does not claim that such an export becomes possible. Reading a file by area without a covering stays an open item of docs/07.
- It does not claim that `publish-bundle` skips the pin. It pins before the boundary, as today.
- No figure of speed. No wire change. No ADR is amended. No word shown to the user is new or changed.

## 2. The change

**2.1 Engine.** `Dataset::no_covering_bbox_detail` becomes `pub`. Its body does not change. Its doc comment names the new caller, `preflight_pinless_parts`, which is its product caller outside the engine.

**2.2 Kernel.** One check, last in `preflight_pinless_parts`, after `ceilings::check_reader_ceilings` and before the `Ok`:

```rust
if req.query.bbox.is_some() && ds.covering().is_none() {
    return Err(PublishError::Engine(
        spatial_engine::EngineError::NoCoveringBbox {
            detail: ds.no_covering_bbox_detail(""),
        },
    ));
}
```

- It is the condition of F1 and builds the same error, so the code (`publish.engine`) and the words are today's.
- It reads two fields fixed at the open. No IO, no lease.
- It is last so that every request preflight refuses today keeps its refusal. Unlike the encoding and session-tier checks, another choice in the request (the whole file) fixes this one.
- The check in `build_sql` stays. It serves every other caller.

**2.3 The audit log.** Such a request no longer writes an intent record and a `failed` / `Engine` outcome record. It joins the preflight refusals, which write none. `error_kind`, `publish_outcome` and the audit reader do not change: other engine errors still reach them.

**2.4 Records.**
- Doc comment of `preflight_pinless`: the bullet on a scope with a box, and the sentence that the pin still runs, are narrowed to a file with a usable covering.
- Module docs of `boundary.rs`: this refusal is named in the list of what is not audited.
- KNOWN-LIMITATIONS item 9: only the source comment under its "On `main`" paragraph names the new place. No visible word changes.
- `kernel/README.md`, Owner's index: one pin on the permission-boundary row, this form in the list, the "Last verified at" clause.

## 3. Cases and predicted outcomes

The file is made by `write_geoparquet` with `with_covering_bbox: false`, `DeclaredLv95`, `NativeUnique` and `CategoricalZone`. The box lies over its rows.

| Case | Request | Predicted |
|---|---|---|
| C1 | box, unpinned, `preflight_pinless` | `Engine(NoCoveringBbox)`; no pin taken |
| C2 | whole file, same dataset | admitted |
| C3 | box, pinned, granted, `boundary::execute` | the same refusal; approval never asked; no log line; no destination, no staging |
| C4 | box, with the style's match column not published | `Style(MatchColumnNotPublished)`, as today |
| C5 | shell summary, current view | `Refused`, `publish.engine: ` then the engine's own text |
| C6 | shell summary, whole dataset | a summary |
| C7 | shell export call, current view, a free destination given | the same text as C5; no pin, no grant, no destination |
| C8 | box over a file with a usable covering | as today (existing tests) |

A covering that is declared but not usable takes the same branch, because `covering()` is `None` for it too. `engine/tests/covering_names_missing_column.rs` pins that; no new case is added for it.

## 4. Tests

| Id | Test and file | What it proves | Mutation |
|---|---|---|---|
| T1 | `a_box_over_a_file_with_no_covering_is_refused_before_the_approval_and_leaves_no_record`, `kernel/tests/permission_boundary.rs` | C3, with an `ApprovalSource` that counts its calls and approves | M1: remove the check. The late refusal has the same type, so the test fails at the count of approval calls |
| T2 | `a_box_over_a_file_with_no_covering_is_refused_before_the_pin_in_the_engines_own_words`, `kernel/tests/publish.rs` | C1 and C2; the refusal's text equals the text of the error `ds.stream(&query)` gives | M2: pass a non-empty `why`. Fails at the text |
| T3 | `a_box_with_no_covering_does_not_replace_a_refusal_preflight_already_gave`, `kernel/tests/publish.rs` | C4 | M3: move the check to directly after the session-tier check. Fails with `NoCoveringBbox` in place of `Style` |
| T4 | `the_current_view_of_a_file_with_no_covering_is_refused_in_the_summary_before_any_pin`, tests of `frontends/shell/src-tauri/src/publish.rs` | C5, C6 and C7, through `summary` and `export_with_progress` | M4: move the check from `preflight_pinless_parts` into `preflight`, after the pin. Fails at C5: a summary comes back |

Each mutation is applied alone, seen to fail its test by name, recorded with its commit, and reverted.

**Existing tests that change:** none.

**Must stay green, among them:** `a_bbox_publish_on_an_authority_identified_source_records_no_caller_assertion` and `a_bbox_publish_on_a_definition_only_source_is_possible_at_all` (`kernel/tests/publish_cli.rs`); `a_filtered_publish_records_the_filter_and_bounds_the_rows_it_actually_wrote` (`kernel/tests/publish.rs`); both tests of the session tier in both scopes (`kernel/tests/publish_identity_tier.rs` and the shell's `publish.rs`); every multipolygon, point and line preflight test.

**App run:** none. The page does not change, and T4 takes the host's real answer.

## 5. Predictions, unchanged, invalidators, falsification

**Predictions:** section 3; each test green at the final commit; each mutation fails its test by name.

**Declared unchanged:** every refusal's code and text; every refusal preflight gives today; the whole-file scope; a box over a file with a usable covering; `build_sql`; `viewport_query` and its tickets; the grant, the approval and its prompt; the shape of an audit record; the bundle's bytes; the Tauri commands and `capabilities/`; `protocol/`; the page; every manifest and lock file.

**Invalidators, each stops the piece and goes to the custodian:**
- the piece needs a new word on the screen, a new error variant, a wire change or a dependency;
- an existing test has to change;
- the text of T2 differs from the engine's own.

**Falsification.** The form is wrong if, after the change:
- the app offers the Save picker for a current view over a file with no usable covering;
- a request that preflight refuses today gets another refusal;
- a publish that works today is refused.

## 6. Instruments

Assertions only: typed errors, text equality, a count of approval calls, the lines of the log, the absence of files and of a pin. No measurement and no docs/08 row.

## 7. Declared values and ceilings

No new constant. Eight files, 280 lines added plus removed, by `git diff --numstat origin/main...HEAD` without this form:

| File | Lines |
|---|---|
| `engine/src/dataset.rs` | 8 |
| `kernel/src/publish/mod.rs` | 32 |
| `kernel/src/permission/boundary.rs` (docs only) | 6 |
| `kernel/tests/permission_boundary.rs` | 70 |
| `kernel/tests/publish.rs` | 85 |
| `frontends/shell/src-tauri/src/publish.rs` (tests only) | 70 |
| `KNOWN-LIMITATIONS.md` (source comment only) | 3 |
| `kernel/README.md` | 6 |

## 8. Block on sight

1. The refusal's text or code differs from the engine's own by one byte.
2. The check stands anywhere but last in `preflight_pinless_parts`, or only in one of its two callers.
3. The check in `build_sql` is removed or weakened.
4. `preflight_pinless` opens a stream, leases a connection or reads the source to decide this.
5. A visible word of the app, KNOWN-LIMITATIONS or the walkthrough changes.
6. An engine item other than `no_covering_bbox_detail` becomes public.
7. An existing test is edited, or a new test has no recorded mutation.
8. A record says the audit log is unchanged.

## 9. Gates

Full form and both gates (AUTONOMY section 40 (ii)): permissions, a refusal the user is told, a seam between engine and kernel.

- **Architect:** section 2.3 first (the promise of the log in `kernel/PERMISSION-BOUNDARY.md`, docs/09, ADR-006 class 3); the module direction of docs/02; section 8 item by item.
- **Reviewer:** the full diff; the order of refusals; each mutation.
- **Suites:** the engine, kernel and shell crate tests, format and lint checks, `verify-cites`, `verify-test-claims`.
- **Operator:** no walkthrough row.

**Posture:**
- (a) docs/09: changes. The refusal comes before the approval and such a request leaves no audit record; nothing is newly allowed.
- (b) How the data plane admits a consumer: changes nothing. `viewport_query` and its tickets are not touched.
- (c) What the page may call: changes nothing. No command, argument or capability is added.

## 10. Amendments

(Opens empty.)
=====

**Questions for the advisor**

1. *These requests stop leaving two audit records.* Is that accepted? I recommend yes: every other preflight refusal already works this way, and nothing is written either way. The alternative is to check only in `preflight_pinless`. The command line and the log then stay as today, but the command line goes on asking a person to approve a publish that cannot work.
2. *The refusal's words are technical and do not say that Whole dataset works.* They now stand where the summary would be, so they are seen earlier. I recommend no change in this piece, and a separate item if the advisor wants plainer words.
3. *KNOWN-LIMITATIONS item 9.* I recommend changing only its source comment. If the visible text should say that the refusal comes before the Save picker, those words are the advisor's.
4. *Order.* `publish-approval-kernel-parity` touches five of the same files, by the first draft of its form (the only one in this folder): `boundary.rs`, `permission_boundary.rs`, the shell's `publish.rs`, `KNOWN-LIMITATIONS.md` and `kernel/README.md`. The brief also says open pull requests change `engine/src/dataset.rs`. I recommend building this piece after them, from a fresh main.
5. *A page test for a refused summary with the button off.* I found none by name. I recommend leaving it out, because the page does not change; it could travel as a tests-only item.

REPORT PATH: state/drafts/2026-12-27-an-export-of-the-current-view-is-refused-before-the-save-picker-form-draft-lead-data.md
No call was refused. No file was written, so there is no sha256 to give; one search named a path that does not exist and was repeated with the right one.

---

*Filed by the custodian as lead-data gave it, unchanged, (18425 bytes, sha256 738cf918c84203281d619be55e217fbf148b55fe17ef73244bd272244155424a). A draft: nothing in it is ordered or decided.*
