VERDICT: FAIL — the form of the early refusal of an export, form gate, reviewer: facts untrue at 27b419d24 1; a refusal of today replaced yes (one that comes after preflight; none of preflight's own); cases missing 2; tests buildable 5 of 5; mutations red as named 5 of 5; existing tests that must change 0; blocking findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-2.md (sha256 as briefed) against main @ 27b419d24022e2e13805b2fc56d79e8f38cdb32f. All by reading; nothing was built or run. The code change is sound. The one blocker is F10. It closes with the words below and the advisor's answer, with no second gate.

**1. Facts**
- F1 to F9: true.
- F2, one step more: between the re-read and `build_sql`, `stream_inner` calls `check_source_unchanged` (see 3).
- F7: true of a `Dataset`. `covering_of` in `engine/src/layout.rs` has a text of its own, outside publish. `build_unplaced_rows_sql` now also calls the detail function, and its doc comment does not name it.
- F10: untrue as evidence. Finding B1.

**2. The change of 2.2**
- It compiles as written against today's signatures, once 2.1 makes the function `pub`. The kernel already builds `EngineError` variants this way.
- `PublishScope::to_query` is the app's only source of the query. Current view gives the box; Whole dataset gives `ViewportQuery::all()`. `filter` is `None` in both, so a filter never adds a box.
- `covering()` returns a field fixed at the open: no IO, no lease.

**3. Order of refusals**
- In preflight, each keeps its place before the new one: filter, degrees, encoding, session tier, dataset name, license, viewer license, projection, bundle format, style, reader ceilings.
- In `export_with_progress`, an unresolvable destination and `NameTaken` still come before the summary is composed.
- Now hidden in the app, for this request only: a failed or cancelled pin, an unwritable log, a refused approval, a destination that cannot be written, a source changed since the open. The first four lose nothing, since the export could not have worked.
- The last matters. A user who rewrites the file with a covering, without reopening it, is told today by `check_source_unchanged` that the source changed. After the piece the summary repeats the opened file's fact. Every other summary refusal already behaves so. Finding N1.

**4. Cases**
- C1 to C9: each prediction is what the code will do.
- Filter that leaves no rows: no case, the filter is never sent.
- Declared but unusable covering: same branch.
- No view yet: `resolvePublishScope` gives `null` and the host is not asked.
- Missing: the file replaced after the open; a file with no covering and more rows than `MAX_FEATURES` (N1, N2).

**5. Tests and mutations**
- T1: buildable with `run_attempt`, `Log`, `no_side_effect` and a small counting `ApprovalSource`. M1 takes the count from 1 to 0, because `execute` starts with `preflight`. Assert the type first, then the count.
- T2: `ds.stream` refuses synchronously, so the texts can be compared. M2 is red at the text.
- T3: empty `attributes` gives `MatchColumnNotPublished`, as an existing test does. M3 is red as named.
- T4: the `export` helper cannot serve C7, because `digest_of` panics on a refusal. Call `export_with_progress` directly, as the license test does. M4 is red at C5.
- T5: the mounted harness is there. M5 is red at the button. It is the mutation already recorded for P1, so P1 goes red too.

**6. Existing tests**
None changes. Those that ask for a summary or a pinless preflight with a box:
- `kernel/tests/publish_identity_tier.rs`: two tests, refused earlier as session tier. FX-S has a covering; I did not read the set-aside file's fixture.
- The shell's `moved_inputs`, `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active` and the session-tier test: files with a covering.
- `export-view.mjs`: `filter-zoned.parquet`. I did not trace its generator.

Boxed tests through `publish_unguarded`, `preflight` or `publish-bundle` do not reach the check.

**7. The audit log**
- Today: an intent record, then an outcome `failed` / `Engine` with route `shell-picker`. After: none, and the log is not opened.
- I found no test and no walkthrough row that rests on this pair. No walkthrough fixture is a polygon file without a covering.

**8. What the user sees**
- `RefusalBlock` shows `publish.engine`, then the engine's sentence: by estimate about five lines at the inspector's default 340 px, between the scope choice and the button.
- It does not say to choose Whole dataset, and `refusalGuidance` has nothing for this code. The way on is visible above it, not said. The words are today's; a node for them is worth asking the advisor for.
- Worse above the ceiling: Whole dataset is refused with advice to publish the current view, and Current view is refused for want of a covering. The loop exists today; the piece puts both ends in one place.

**9. Size and stops**
- No file is missing.
- The shell's `publish.rs` at 48 lines looks short for T4 with three cases, a fixture and its records. I estimate 70 to 80; correct it before the commit or expect a class 8 record.
- Missing stop: the parity piece, as merged, has changed a symbol that 2.2 or T1 uses so that the form's text no longer fits.

**10. The three rules:** the form must name them (N4).

**11. Posture**
- (a) docs/09: **changes nothing.** What needs an approval stays, and no path to a class-3 effect opens. ADR-006 asks for an audit log of external side effects; here there is none. `kernel/PERMISSION-BOUNDARY.md` promises that "every attempt that reached the gate is recorded, authorized or not" and "does not promise a record of every command typed" (its line break joined). Both stay true. What changes is the log's content for this one request in the app, and 2.3 says so.
- (b) How the data plane admits a consumer: **changes nothing.** No ticket, origin or stream entry is touched.
- (c) What the page may call: **changes nothing.** No command, argument or capability.

**12. What a build could get wrong and the form would let through**
1. The refusal states a wrong fact for a covering that is declared but unusable. T2 uses only a file that declares none, so a hardcoded detail passes. Add a second file to T2 with `covering_names_absent_column: true`.
2. The doc of `preflight_pinless` keeps saying it is the same checks as `preflight` (N3).
3. T1 checks the type and the records but not the count, and M1 is then red for another reason.

**Findings**

**B1. Blocks. Evidence; closed by words plus the advisor's answer.** The ruling sends the sentence to the advisor before the build if it is one of the human's sitting strings. F10 says no from the list of *marked* strings, but this string has no mark, so that list cannot show it. The human's answer to P5 at the sitting of 2026-12-06 holds it word for word, and so does the walkthrough's log.
OLD
```
- F10. The refusal's sentence is the engine's Display of `NoCoveringBbox`. By a search of the list of marked strings of 2026-12-27 it is **not** one of the human's sitting strings.
```
NEW
```
- F10. The refusal's sentence is the engine's Display of `NoCoveringBbox`. It has no placeholder mark, so the list of marked strings of 2026-12-27 does not hold it. It **did** stand before the human at the sitting: their answer to P5 of 2026-12-06 records it (`state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md`) and gives no verdict on its words. This piece does not change it. By ADV-2026-12-27-71 item 1 it goes to the advisor before the build.
```

**N1. Does not block. Wording.** Add to section 3's table:
```
| C10 | shell summary, current view; the file was replaced on disk after the open by one with a covering | refused as C5, from the opened file's facts, until it is opened again. Today the export is refused after the approval because the source changed |
```

**N2. Does not block. Wording.** Section 2.2; untrue above the ceiling.
OLD
```
another choice in the request (the whole file) fixes this one.
```
NEW
```
another choice in the request (the whole file) can fix this one, unless the file has more rows than `MAX_FEATURES`: then both scopes are refused, as today.
```

**N3. Does not block. Wording.** Section 2.4 narrows one bullet only, but the doc comment's opening and "the same checks" also become untrue.
OLD
```
- Doc comment of `preflight_pinless`: the bullet
```
NEW
```
- Doc comments of `preflight_pinless` and `preflight`: they say that the first makes one refusal the second does not, for a box over a file with no usable covering. In the first, the bullet
```

**N4. Does not block. Wording.** ADV-2026-12-17-39 item 4 has every shell form name the three rules. Add to section 1:
```
- The human's three rules of 2026-12-17. "An operation says which records it will use, and how many when that is known, beside its button.": touched. In this case the summary's row scope gives way to the refusal, beside a button that is off; no operation can start, and with Whole dataset chosen and admitted the row scope stands there again. "Scrolling never changes a control that is not open." and "Opening a tool never moves the map.": not touched.
```

**Files read, whole or in the named parts**
- engine/src: stream.rs, dataset.rs, error.rs, layout.rs, fixture.rs.
- kernel/src: publish/mod.rs, error.rs, ceilings.rs; permission/boundary.rs, approval.rs; bin/publish-bundle.rs.
- kernel/tests: the publishing tests. kernel/README.md, kernel/PERMISSION-BOUNDARY.md.
- Shell: publish.rs, commands.rs, PublishPanel.tsx and its test, formatPublishRefusal.ts, RefusalBlock.tsx, formatRefusal.ts, export-view.mjs.
- Searched or in part: the walkthrough, KNOWN-LIMITATIONS items 5, 9 and 101, docs/01, docs/09, ADR-006, ADR-024, AUTONOMY section 40, the parity form, the ruling, the design message, ADV-2026-12-17-39.

**Not established:** anything by a run; docs/02, ADR-019 and ADR-020 were not opened, so (b) rests on no such code being touched; how the app's source watcher shows a replaced file beside the Export section.

REPORT PATH: state/consults/gates/2026-12-30-an-export-of-the-current-view-refused-before-the-save-picker-form-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
