VERDICT: PASS WITH NOTES — cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2 @ 3e83f456473c336244feea36eea68d65556d7745; patch as the form gate's: not shown by any log (the carried bytes are proven equal by port equality, check 3); clauses hold 19 of 19; byte check as reported; port equality holds; mutations as recorded 10 of 10; comments true; §3.2 test proves; §3.3 note true; checks before the lease unchanged; 20c holds; detail shown in the Console's row, the Table tab (Filtered scope), the Filter panel, the clause cards and the command bar's note; draft mark before: those five places and the map's strip; after: those five places; ordinary use reaches none; clippy no new finding; ceiling fits; rules kept; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing (d) reaches the shell app (frontends/shell/src-tauri/src/commands.rs `viewport_query`) and the cargo test binaries `b1_projection_hostile_names` and `skp_projection`

Under the proportional-gates rule (directive 2026-10-05, section 2; AUTONOMY §22), nothing here is a Correctness or Evidence failure. Documentation findings D-1 to D-6 below must be fixed before the merge.

## Checks

**1. The carrying.**
- What I read: w-02-patchcheck.mjs, w-04-applycheck.log, w-26-commitmsg.txt, and a Grep of the worker's logs for the form gate's size and hash.
- What holds: w-02 compares the patch against 29787 B and 066215ad…5b14ca and exits 1 on a mismatch. w-04 (the `git apply --check` log) is empty, which is what a clean check prints.
- What is missing: no log holds w-02's printed result, the `git apply` command line, or its exit code. So I cannot report a pass on the patch's own size and hash from the comparison the form names.
- Why the substance still holds: each of the 13 files at HEAD equals PR 444's net by per-file sha256 (port equality, check 3). w-22 gives the numstat, and paths.txt holds exactly the 13 paths. The only bytes beyond the patch are the dated note's span (w-13, one replacement). See D-1.

**2. Main's §2.1 at HEAD: 19 of 19 hold.**
- What I read: engine/src/attributes.rs in full (`ProjectionError`, its `Display`, `check_geometry_and_identity`, `type_check`, `admit_projection`, `admit_projection_column`, `admit_attribute_type`, `is_admitted_scalar`) and engine/src/addressability.rs in full (`NotAddressableFact`, `render`, `not_addressable`).
- Clauses 13a to 20c each hold on my reading.
- 16c: `exported` comes only from the metadata that `probe_schema` sets where the names differ.
- Amendment 2 item 1: no line outside `not_addressable` tests a column name for U+0000. `render_visible_escape` checks `contains('\0')`, but it renders; it does not admit.
- Amendment 3 item 2: the `nul_offset` doc line agrees with `NotAddressableFact`'s doc.

**3. The §4.4 byte check and port equality.**
- What I read: w-10-bytecheck.mjs, w-60-export.sh, w-61-export.log (all rc=0), and w-62-bytecheck.out in full (EQUAL=55, DIFFER=0, against block iii's lines 82 to 96 as Amendment 1 item 3 reads check (f)).
- Port equality: w-15 shows one DIFFER (SKP-V0.md, before the date mask). w-20 and w-22 then show EQUAL for all 13.
- The SKP-V0.md comparison masks every date-shaped string in the changed lines, and that also masks the date inside "ADV-2026-12-15-07". This is why head_bytes is 642 against the form gate's 650: two masks of 4 bytes each. The check is therefore slightly broader than "the date span alone".
- That only the date differs is still proven: the form gate's port check was EQUAL before the edit, w-13 makes exactly one replacement, and the added line in the SKP-V0.md hunk differs only in the date. See D-2.

**4. Mutations: 10 of 10 as recorded.**
- What I read: w-40 and w-47 (w-47 in full), w-41 to w-46, w-49 to w-53, and w-48-diff.txt.
- M-13 to M-15 and M-18 to M-20 each fail kernel/tests/skp_projection.rs at its `assert_eq!(live, fixture …)` (line 842), each with its own case's message.
- M-16 fails there and at the engine test (line 1085 of the mutated file). M-17 fails there and at the engine test (line 1118 of the mutated file).
- M-16b fails the engine test's third assertion; M-17b fails its second.
- Every log shows the sha256 restored EQUAL and rc=0. No `verify-mutation` run was made, and none is called an observation of a mutation.
- M-18's Old is on one line; its value is the same as the `\`-continued literal.
- The logs do not name the commit id, and the porcelain is shown once at the end (w-55, empty), not after each mutation. See D-3.

**5. Comments.** Main's §2.2 comments stand as amended: the AC10 comment above the `impl Display`; the attribution comments in the arms for 13, 14, the first arm of 15, 16, 17, 19 and 20; the advisor-sentence comment in 17's arm; and Amendment 1 item 5's wording in 16's arm. The three comments that name the "G-AC10 wire form" are kept byte for byte, which per-file port equality proves.

**6. The §3.2 test proves what §3.2 says.** `every_live_projection_refusal_equals_its_committed_error_fixture` (kernel/tests/skp_projection.rs):
- compares the whole `SkpError` by `PartialEq` against each deserialized fixture;
- pins a message literal per case;
- checks the sha of both written fixtures;
- uses the names dataset "id, geometry, area, zone".

**7. The §3.3 note is true.** It is in protocol/skp/SKP-V0.md and dated 2026-12-18 by w-13. Its claims hold: the change is to literals only; codes, field keys and order are unchanged; the checks run before the lease.

**8. Codes, keys, order and the lease: unchanged.**
- What I read: kernel/src/skp.rs `viewport_query` → `viewport_query_resolve` → `viewport_query_mint`.
- The order is `require_live`, then `build_viewport_query(...).map_err(viewport_query_build_error_of)`, then `open_engine_stream` (the lease), then `wrap_for_data_plane`, then `tickets.mint`.
- In `projection_error_of`, only the `message` source changed (`e.to_string()`). The codes, the field keys and the `{ column, detail, .. }` pattern are unchanged.
- In `build_viewport_query`, projection still runs before bbox, limit and filter.

**9. 20c holds on the branch.** `is_admitted_scalar` admits Utf8, LargeUtf8 and Utf8View, so wording 20's admissible set matches the branch's code.

**10. Where `detail` shows.** All five places render `RefusalBlock` (frontends/shell/src/admission/RefusalBlock.tsx). It shows code, message and every member of `fields` as dt/dd, `detail` included, sorted by `formatRefusal`.
- **The Console's row.** `skp/client.ts` `call` → `entry.resolveRefused(e)` → `console/ConsolePanel.tsx`, which renders `<RefusalBlock refusal={formatRefusal(vm.refusal)} …/>` when `vm.outcome === "refused"`. `surfaceRegistry.ts` lists `viewport_query` as class A. `detail` shows.
- **The Table tab, Filtered scope.** `App.tsx` builds the `TableSource` with `projection`. `table/tableSource.ts` calls `viewportQuery(…, this.opts.projection)`, then on an `SkpCallError` sets `this.refusal = formatRefusal(err.skpError)`. `table/TableTab.tsx` renders `RefusalBlock` when `scope === "filtered" && snapshot.refusal !== null`. `detail` shows.
- **The Filter panel.** `FilterPanel` `onApply` → `handleApplyFilter` → `applyFilterWith` → `applyFilter` → `issueQueryRef` → `issueViewportQuery` → `ViewportStreamManager.requestViewport`, or `session.reissueUnrestricted` in the candidate arm. On a refusal, `applyFilter` returns `{kind:"refused", refusal: formatRefusal(e.skpError)}`, and `filter/FilterPanel.tsx` renders `RefusalBlock`. `detail` shows.
- **The clause cards.** `changeClauses` → `applyFilterWith`; a refusal comes back as `{kind:"refused", refusal}`, and `filter/ClauseCards.tsx` renders `RefusalBlock` at the cards' foot. `detail` shows.
- **The command bar's note.** `onAddClause` → `changeClauses`. `command/CommandBar.tsx` `sendCondition` → `setNote(result)`, which renders `<RefusalBlock refusal={note.refusal} />`. `detail` shows.
- **The map's strip.** `App.tsx` `"attention.viewportRefusal"` shows `viewportRefusal.code` and `viewportRefusal.message` only, never `fields`.

**11. The draft mark `[B1 close placeholder]`.**
- At HEAD the mark stands in `type_check`'s `detail` alone.
- Before the twin, the type refusal's message carried that text, so the mark showed wherever the message showed: the five places and the map's strip (main form OP-1; ADV-2026-12-18-12 item 6).
- After the twin, it shows only where `fields` render: the five places. The strip no longer shows it.

**12. Ordinary use reaches none of the five places with a projection refusal.**
- Every product request's column list is `projectionFor(admitted.describe)`. Its callers are `App.tsx`'s `ViewportStreamManager` and `startCandidateArmSession` (`columns`), and `TableSource` (`projection`, the same `useMemo`). Through these, `tileViewportStreamManager.ts`, `viewportStreamManager.ts`, `candidateArmSession.ts` and `tableSource.ts` reach `viewportQuery`.
- `projectionFor` (attributes/projection.ts) sends the `projectable` names in schema order, at most 32, and `null` when there are none, never `[]`. That rules out wordings 13 and 14 (count, empty).
- `projectable` is `admit_projection_column(f, geometry, identity_source).is_ok()` over the same `ds.file_schema()` (kernel/src/skp.rs, `describe_dataset`). So geometry, identity (the reserved `id` included, X3), not-addressable and type all pass for every sent name, and every name is known.
- The one remaining code, duplicate, needs two same-named fields in `file_schema`. `probe_schema` takes its names from DuckDB's DESCRIBE. I rest "no duplicates" on DuckDB keeping column names unique within one relation; I did not prove that from code in this diff. This agrees with ADV-2026-12-18-12 item 1.
- Dev-only e2e hooks are not ordinary use. I propose nothing.

**13. Clippy, read under ADV-2026-12-18-01 item 2 as carried by ADV-2026-12-18-11 item 6.** This is that reading, done by me.
- What I read: w-11 and w-33 (`-D warnings`, base and head, both rc=101) and w-12 and w-34 (plain, base and head).
- Head -D has the two renderer findings plus `engine/src/app_dirs.rs` enum_variant_names. That finding stands in base plain (w-12).
- Base plain and head plain hold the same 9 findings.
- Every head finding stands in a base log by lint, file and text: no new finding.
- One base finding is in a file the piece changes: kernel/src/skp.rs type_complexity at line 277. The piece's hunks in that file are in `viewport_query_build_error_of` and `projection_error_of`, not at that line. The worker's report says only that no finding is in a changed line.
- w-35-clippycmp.mjs keys the -D logs' lint as "warnings" or "?" and does not itself compare across logs as ADV-2026-12-18-01 reads. See D-4.

**14. The ceiling fits.** numstat.txt gives 298 in and 45 out, 343 changed lines over 13 files. Each file equals PR 444's net numstat and the form's §2 table; each of the eight fixtures is 1/1.

**14b. The scripts.**
- step4-scripts-diff.txt: the only change is `.trim()` to `.trimEnd()` on the porcelain read. w-20 checks no less than w-14.
- mut-scripts-diff.txt: the only change is M-18's spec gaining `file: SKP`. w-47 checks no less than w-40.
- My reading of paths.txt, a file the custodian wrote (ADV-2026-12-18-22 item 3), not a command of my own: it holds exactly the form's 13 §2 paths, and no other path.

**15. The worker's checks against its logs.**
- Cites: the verify:cites PASS line is in w-63, which has no rc line.
- Quotes: the verify:quotes PASS line is there, and w-66 reads `quotesrc=0`.
- Tests: the engine, kernel and skp test logs (w-30 to w-32) are rc=0. The new tests are ok, and X9, N-1a and the round-trip test pass.
- fmt: w-16 is empty.
- HEAD: w-54 reads 3e83f456….
- Porcelain after the mutations: w-55 is empty.

**16. The three rules.** The form's §7 lines are the same words as lines 20 to 22 of the filed message, which match main's §10 fence. The piece changes no shell file and no control behaviour; it touches none of the three and keeps all three.

**17. Posture.**
- Posture (a) changes nothing: the diff changes message literals, comments, tests, fixtures and one doc note only.
- Posture (b) changes nothing: no dependency, licence or notice file is in the 13 paths.
- Posture (c) changes nothing: no permission, path or IPC surface is changed.
- Posture (d) reaches the shell app through frontends/shell/src-tauri/src/commands.rs `viewport_query` (`host.viewport_query`), and the cargo test binaries `b1_projection_hostile_names` and `skp_projection`. A Grep of kernel/src/bin for `viewport_query` finds nothing.

**18. Architecture.** No boundary is crossed (docs/02, docs/10).
- The change is in the control plane's error message text only: codes, fields and wire shape are unchanged, with no SKP version bump.
- There is no data-plane or MCP change and no bulk data (ADR-004).
- No render-frame or origin surface is touched (ADR-010).
- The SKP-V0.md note says the literals changed, which is accurate.

## Findings

- **D-1 (Documentation, non-blocking, must-fix before merge).** The record does not show the patch-check's result or the `git apply` command and its rc (check 1). The fix, in my words: "Add to the PR body: `node w-02-patchcheck.mjs` printed <its line>; `git apply --check` and `git apply` ran with no 3-way, fuzz or whitespace option, rc=0" — only if a saved output exists. Otherwise: "The patch-check's output was not saved; the carried bytes are proven by port equality EQUAL 13 of 13 (w-22)."
- **D-2 (Documentation, non-blocking, must-fix).** The SKP-V0.md port comparison masks every date-shaped string in the changed lines, not only the note's date span, so it reads 642 B against the form gate's 650 B (check 3). The fix, in my words: "The SKP-V0.md comparison masks each date-shaped string in the changed lines (two spans, 8 bytes); that the only difference is the note's date is shown by the form gate's pre-edit EQUAL and w-13's single replacement."
- **D-3 (Documentation, non-blocking, must-fix).** The mutation logs name no commit id, and the porcelain is recorded once at the end, not after each mutation (check 4). The fix: the closing record names 3e83f456 for all ten logs and states that the porcelain was read once, after the last restore (w-55).
- **D-4 (Documentation, non-blocking, must-fix).** The worker's clippy statement should name the base finding in a changed file (kernel/src/skp.rs type_complexity, outside the piece's hunks) and say that the cross-log comparison of ADV-2026-12-18-01 item 2 was read by hand, since w-35 keys -D lints as "warnings" or "?" (check 13).
- **D-5 (Documentation, process, for the custodian).** The worker's commit was made with `git commit -s`, so its message carries a Signed-off-by line with an email address (disclosed in worker report 2). Before the merge, make sure the merged commit message carries no email.
- **D-6 (Documentation, non-blocking, must-fix).** w-63 (verify:cites) has no rc line; record its exit code, or state that it was read from the PASS line only.

No Correctness or Evidence finding blocks. No ADR is needed.

## Files read
- D:/wt/read-main-1218zg:
  - the twin's form (whole);
  - main's G-AC10-WIRE-REFUSALS-13-TO-20 form (§2 to §10, §12, Amendments 1 to 4);
  - block iii directive (the wordings);
  - the three-rules file (lines 20 to 22);
  - ADV-2026-12-18-01, -11, -12, -17, -21, -22 and ADV-2026-12-17-54 (the items named);
  - the twin's form gate;
  - worker reports 1 and 2.
- D:/wt/wiretwin:
  - whole: engine/src/attributes.rs, engine/src/addressability.rs, frontends/shell/src/admission/RefusalBlock.tsx, formatRefusal.ts and attributes/projection.ts;
  - part: engine/src/dataset.rs `probe_schema`; engine/src/stream.rs `admit_projection`/`build_sql`; kernel/src/skp.rs (the viewport_query chain, `projection_error_of`, `build_viewport_query`, `describe_dataset`'s schema); kernel/tests/skp_projection.rs (the §3.2 test); skp/client.ts (lines 1 to 140); App.tsx (`applyFilter`, `applyFilterWith`, `handleApplyFilter`, `changeClauses`, the `TableSource` effect, the `ViewportStreamManager` effect, `startCandidateArmSession`'s columns, `"attention.viewportRefusal"`); command/CommandBar.tsx (lines 60 to 235); src-tauri/src/commands.rs `viewport_query`;
  - Greps only: ConsolePanel.tsx, surfaceRegistry.ts, FilterPanel.tsx, ClauseCards.tsx, TableTab.tsx, tableSource.ts, kernel/src/bin.
- D:/wt-data/wiretwin-gate-1218/arch: numstat.txt, paths.txt, step4-scripts-diff.txt, mut-scripts-diff.txt, diff-wire.txt and worker-report.md.
- D:/wt-data/wiretwin-build-1218/w:
  - read: w-02, w-04, w-10, w-11, w-12, w-13, w-15, w-16, w-20, w-22, w-26, w-33 to w-37, w-40 to w-53, w-54, w-55, w-60, w-61 and w-62;
  - Grep only: w-30 to w-32 and w-63 to w-66.

**Paths needed and not given:** none. A saved output of w-02 and of the `git apply` run would have been needed for check 1, and the worker's report names none.

**Departures from the brief:** the first line's "patch as the form gate's" slot is worded "not shown by any log" instead of yes or no. The comparison it names left no result I could read.

REPORT PATH: state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-build-architect.md

No call was refused.
