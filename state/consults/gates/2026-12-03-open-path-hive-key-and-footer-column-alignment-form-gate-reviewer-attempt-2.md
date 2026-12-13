# open-path-hive-key-and-footer-column-alignment: the form gate, the reviewer, attempt 2 (PASS WITH NOTES)

*The reviewer's form gate on the full form (`governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md`) as amended by its Amendment 2, attempt 2 (ADV-2026-12-03-23 item 6), read at main 9bc48299 in a detached read checkout, beside the architect's attempt 2 (`state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-architect-attempt-2.md`). Its attempt 1 (FAIL) is `state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-reviewer.md`. Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. The reviewer was dispatched as logged at 2026-12-03T19:18:33Z, and its message was received before 2026-12-03T19:27:19Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T19:18:27.391Z to 2026-12-03T19:26:08.469Z, 69 on claude-opus-5-5; its calls: Bash 42, Read 44, SubagentHandback 1. 21 of its Bash calls had the main checkout as their working folder, the folder its shell starts in; the facts give no command text, and the report says every command named D: paths and nothing under the main checkout was opened. One more call names the main checkout, and it is the hand-back itself. Nothing is changed or masked. Below the rule, 21532 bytes, sha256 ef7e3f5e6bfef30d52d2bb0bce5ad601e88c780e5389c5c7e8f338f842e8d137. Its words are the reviewer's. Its N-1 and N-2 words are in the form as its Amendment 3, changes 2 and 3.*

---

VERDICT: PASS WITH NOTES — attempt 2 — main (detached read checkout D:/wt/read-1203f) @ 9bc48299e07fdc556ec3ca2d6704e8717c25513c: E-2 is closed by the `hive_partitioning = 0` spelling. Amendment 2's 30 changes apply cleanly. Nothing blocks. There are two Documentation findings (words only, must-fix), each with exact words.

Both HEADs were checked first: read-1203f is at 9bc48299 and read-v010 is at b391e436. Engine code differs from my attempt 1 (e4ac8190) only in engine/src/cancel.rs (PR 379), which this piece does not touch. frontends/, engine/ and kernel/ are identical between b4763aef (lead-data's read) and 9bc48299. Probe part 4's checkout, 97708263, is an ancestor of main. From it to main, engine/tests/admission_property_campaign.rs and engine/src/pool.rs are unchanged; only cancel.rs, lod.rs and lod_tier_builder.rs differ, and part 4 relied on none of them.

## Check 1: Amendment 2's mechanics

By script (D:/wt-data/op-formgate-rev2/mech.mjs), over the form above the Amendment 2 heading, with Amendment 1 included:
- The script parsed 30 changes, numbered 1 to 30, each with exactly one Old fence and one New fence.
- Each of the 30 Olds occurs exactly once.
- No two Old spans overlap: 0 overlaps.
- No New already occurs in the form above.
- A control string occurs 0 times.
- The 12 "as given" News are byte-equal to the gates' News, taken as the text inside each code-span delimiter:
  - changes 16, 17, 18 and 19: the architect's D-3, E1, D-2 and D-4 (4 of 4);
  - changes 20 to 27: my attempt 1's D-1 and Doc-5 to Doc-10 (8 of 8).
- Change 20's quoted clause check occurs once, byte for byte, in my attempt-1 report (grep -cF printed 1).
- The form is LF and UTF-8.

I then built the form with every New in place (D:/wt-data/op-formgate-rev2/amended.md, 46075 bytes) and read it whole.
- No sentence, row or list is broken or doubled.
- No unchanged place contradicts a New. In particular:
  - §4's kept bullet that the P3 walk and the forbidden list are unchanged agrees with change 15;
  - §8 item 9 agrees with §4's list of oracle edits;
  - the §7 total checks: the estimates sum to 658.
- One cosmetic point: in place, change 21's doc-comment line in §2.1's proposed Rust text runs past 100 columns. rustfmt does not wrap comments, so nothing fails.
- Counts: 30 changes, 30 Olds found once each, 0 overlaps, 12 of 12 "as given" equal.

## Check 2: E-2, closed or not

**The walk**, read from `check_composed` and `forbidden_in` in engine/tests/admission_property_campaign.rs at this HEAD, applied to part 4's printed FROM for `read_parquet(?, hive_partitioning = 0)`. Node by node:
- `from_table` has no class and type `TABLE_FUNCTION`. The walk pushes "table ref TABLE_FUNCTION", which is set aside.
- `function` has class `FUNCTION`, `read_parquet`, is_operator false. The walk pushes "function `read_parquet` (is_operator=false)", which is set aside.
  - Its other fields push nothing: `order_bys` (type ORDER_MODIFIER, empty), `filter` (null), and the strings and booleans.
- `children[0]` (`PARAMETER`) adds 1 to `params`. Nothing is pushed.
- `children[1]` (`COMPARISON` / `COMPARE_EQUAL`) falls to the `_` arm, and its type is not in the table-ref list. Nothing is pushed.
- `left` (`COLUMN_REF` / `COLUMN_REF`, `column_names` an array of strings) pushes nothing.
- `right` (`CONSTANT` / `VALUE_CONSTANT`) pushes nothing. Its `value` object has no `class`, and its `type` is an object, so the walk reads it as an empty string. The inner `{id: INTEGER}` has neither key, and 0 is a number. Nothing is pushed.

So the walk of the whole statement reports exactly the two entries the `retain` sets aside today, and nothing beyond them. The `0` tree has no `CAST`.

No count the oracle keeps moves:
- `total_params` stays 5: the FROM's one PARAMETER plus the four bbox parameters.
- The predicate-operand `params` walks only the WHERE operands before the four bbox comparisons, so it does not see the FROM.
- The LIMIT check, the select-list length, the WHERE child count and `is_bbox_cmp` do not read the FROM.

**Change 12: agree.** By part 4's tree, the `read_parquet` FUNCTION has two children and no third, and the equality holds no CAST. For `false`, part 4 printed a CAST to BOOLEAN of the VARCHAR constant `f`. `forbidden_in` pushes "node class CAST" for it, and `retain` does not remove that entry, so the walk would report it for every admitted predicate. True by the code.

**Change 15: agree.** In substance it matches part 4's tree and ADV-2026-12-03-25 items 2 and 3, and its "by part 4, … no node that walk would report beyond those two" holds by my read above.

**Change 10: agree on the substance; one ambiguity (finding N-1 below).** Elsewhere in the form, "of type X" means the node's `type` key (COMPARISON "of type `COMPARE_EQUAL`"). For the right side, the node's `type` key is `VALUE_CONSTANT`, and INTEGER is `value.type.id`. A literal reading would make the campaign fail at R5 on a correct fix. That failure is safe, because the campaign goes red rather than passing falsely, but the words should name the keys. My exact New is in N-1.

**Places.** The oracle's changes as amended stay inside ADV-2026-12-03-25 item 3's places and §8 item 9 as amended by change 16:
- §4 names `composed_sql`'s FROM (change 9), the FROM rule (changes 10 and 12), the refusal text (change 11) and the module doc.
- The comment above the FROM rule ("FROM: exactly the engine's own `read_parquet(?)`.") is allowed by §8 item 9.
- The walk, its two set-asides and the count of five are untouched.
- The covering oracle in `fixture()` and the count oracle keep `read_parquet(?)` (ADV-2026-12-03-18 item 9).

## Check 3: the spelling

Every place that spells the option for the product follows `hive_partitioning = 0`:
- §2.1's doc comment and body (changes 3 and 4);
- T-SCAN (change 7) and SQL-TEXT (change 8);
- `composed_sql` (change 9), the FROM rule (change 10) and the refusal text (change 11);
- §9 (a)'s FROM and oracle rule (changes 13 and 15).

The places that spell `false` are records of what a probe part ran:
- D3 (part 2) and D13 (part 3), with D14 referring back to D13;
- D16's second bullet, §3's Part 4 row and change 12's second sentence, which record that part 4 parsed `false` too.

No place does neither. The places that say only "the option" (D4, D15, H3, §2.1's Unchanged list, §2.5, the mutation lead-in, M6, M8, §5's invalidator, §10) spell nothing and stay true.

## Check 4: the ruled words in place

Each reads in place as its gate meant:
- E1 (change 17, the tripwire);
- D-2 (change 18, T-D);
- D-3 (change 16, §8 item 9);
- D-4 (change 19, §2.1's Unchanged list). At this HEAD, `row_group_row_counts` and `read_kv_metadata` exist in layout.rs; a separate `read_kv_metadata` is in dataset.rs.
- D-1 (change 20). The clause check holds against dataset.rs `sanity_check` at this HEAD:
  - `rule` is None when the provenance is `Asserted`, and otherwise `format_rule_reference`;
  - geoparquet.rs `format_semantics` sets that reference only for R-C4, the axis-order rule over a declared CRS, and R-C2, the absent-key default;
  - then the early returns: the `geo.bbox` member (Metadata level), no `geo.covering`, a `covering_finding` of NotAddressable or Absent, and `covering_statistics` giving a bbox;
  - only then the sample.
- Doc-5 (change 21). index.rs uses `duckdb_literal_path`, and layout.rs `rewrite` uses its own `sql_string`.
- Doc-6 (change 22). `write_tier` reads the footer, and `identity_file_index` takes it as `footer: &Schema`.
- Doc-7 (change 23), Doc-8 (change 24), Doc-9 (changes 25 and 26) and Doc-10 (change 27).

## Check 5: C-1 (change 28)

The new words are true by dataset.rs `admit_identity`:
- A declared name absent from the schema is refused IdentityUnusable.
- When the column is present, after `admit_column_type`, the scan's `count(*)`, `count(DISTINCT)`, `min` and `max` decide. A negative `min` refuses, and `distinct != rows` refuses.
- A key column with one value in every row therefore passes only at 1 row or 0 rows. At 0 rows the counts are 0 and 0, and `min` is None.
- "possible only for" is a necessary condition, and stays true where the key's type is refused as well.

The row states that "the open of a file with no row was read and not run".

## Check 6: §5's saved-filter row on both arms (changes 29 and 30)

The row says "Traced by reading, not run, in both arms", and every sentence names its arm.
- **The arms.** residencyArm.ts gives `DEFAULT_RESIDENCY_ARM` as "candidate". `[admitted]` selects the candidate branch through `shouldConstructCandidateSession()`. `setResidencyArm` is registered only inside App.tsx's `isInstrumentedBuild()`-gated top-level effect. True.
- **Both arms: the first look.** Default arm: `session.reissueUnrestricted(null, activeFilterRef.current)` leads to `issueUntiledQuery`, then to `viewportQuery(..., filter, ...)`. The kernel's `SkpCallError` propagates before any stream exists. `reportViewportOutcome`'s rejected arm then calls `setViewportRefusal`. Baseline arm: `issueViewportQuery(null, null, activeFilterRef.current)`, the same way. The saved view is applied after the call in the candidate branch. TableTab renders its own `RefusalBlock` in the filtered scope and does not depend on the arm. True.
- **Default arm, "the strip shows once".**
  - No batch arrives, so `ingestAndMaybeEstablishFrame` never runs.
  - `establishFrameFromExtent` runs only from the untiled sink's `onTerminal`, and a refused mint has no sink.
  - Each session builds a new `TileViewportStreamManager`, so `gridFrame` is null.
  - A pan or zoom goes `makeCandidateViewportDispatcher` → `onViewportChanged` → debounce → `handleViewportChange` → `manager.onCameraChange`, which returns `no-frame` and issues nothing.
  - The dispatcher returns void and never calls `reportViewportOutcome`.
  - The Colour-by re-issue needs `attributesNotHeld === dataset`, which needs ingested batches.
  - So the strip does not come back, and after Dismiss the map stays empty while `view.filter` keeps "Applied". True.
- **Baseline arm, "Dismiss hides the strip only".** `makeDebouncedViewportQuery` reads `activeFilterRef.current` when it fires and reports through `reportViewportOutcome`, so each pan is refused again and the strip is set again. True.
- **The way out.** `applyFilter` commits only on `issued`. Default arm: `issueQueryRef` is `session.reissueUnrestricted(bbox, filter)` with `bbox` null, which starts a new generation, and its terminal establishes the frame from the look's union. True.
- **"The strip after the way out".**
  - `applyFilterWith` reaches `issueQueryRef` directly, never `reportViewportOutcome`. `setViewportRefusal` has no other writer than `admitAndResetStaleUiState`, `reportViewportOutcome`'s two arms and Dismiss. So "in neither arm does Apply, Clear or a card change clear it" is true.
  - Default arm: the only remaining `reportViewportOutcome` caller is the Colour-by effect. It is gated on `attributesNotHeld === dataset`, which is also the condition for the status slot's `ATTRIBUTES_NOT_HELD_TEXT`. True.
  - Named, not blocking, for the row's source comment:
    1. Baseline "clears … at the next pan or zoom whose query is issued". `reportViewportOutcome`'s resolved arm clears the strip on any resolved outcome (throttled, superseded, stopped), not only `issued`. That difference needs the dev-gated baseline arm and timing inside the throttle window or one round trip.
    2. In both arms a new open or reopen also clears the strip (`admitAndResetStaleUiState`). The row speaks within the open, so I read this as not untrue.
- **"Outside this piece".** It names only the lost-or-renamed-column case and cites ADV-2026-12-03-24 item 3. It says no more than that item allows.
- **Change 30's code paths** all exist under the names given.
  - An observation, not a finding: the unchanged `makeDebouncedViewportQuery` in the same cell is baseline-only but carries no arm label.

## Check 7: what moves elsewhere

- **T-SCAN.**
  - §2.1's body is one line holding both `read_parquet(` and `hive_partitioning = 0`, so "exactly one counted line … holds `hive_partitioning = 0`" holds by design.
  - At this HEAD every column-0 `#[cfg(test)]` followed by `mod tests {` is a test module. That includes cancel.rs's new one from PR 379, which holds no statement.
  - cancel.rs's `pub(crate) mod test_support {` and its derives open nothing, so the scan fails closed.
- **SQL-TEXT**: sound.
- **The ORACLE row** is unchanged ("see below", not red-first).
- **M6**: removing the option from the function reddens T-SCAN through its option clause, and the behavioural tests as before.
- **R4 as amended.** The file counts are right: M5 is b1 plus stream.rs's unit tests (2). M6 is b1, covering_case_collision, admission_format_semantics, lod_tier_builder and the scan file (5). Every other mutation is 1.
- **§7 as amended.** lod.rs at 14/20 fits my earlier wrap estimate. admission_property_campaign.rs at 20/30 is plausible with no walk edit. Total ≈658 against 800.
- **Bounds.** R1 to R6 and R6p each name a bound (ADV-2026-12-03-14 item 13), with the stop-and-report rule in §6.

## Check 8: the posture (ADV-2026-11-29-06), on the amended form

docs/09 was read whole.

Posture (a), the FROM: changes nothing.

Posture (a), the oracle's rule: changes nothing.

- The FROM change is a constant the engine writes: a named parameter of the same table function over the same bound path. The predicate still rides verbatim after WHERE, and the admission parser (`json_serialize_sql`, statically linked) is unchanged. D16 prepared the `0` spelling on a connection with autoinstall and autoload off, so no extension fetch is involved.
- The oracle's FROM rule accepts exactly the PARAMETER plus one fixed equality. Its forbidden list, its predicate-operand walk, its whole-statement walk with its two set-asides, and its count of five are unchanged byte for byte. By Check 2 the new FROM adds nothing that walk reports, so the P3 boundary the oracle proves is unchanged.
- docs/09's untrusted-input threat (filenames) is unchanged.

(b) changes nothing: no protocol/, data-plane, ticket or origin code is in scope.

(c) changes nothing: no command and no file under capabilities/ is in scope.

No answer is "changes" or "cannot say", so nothing here brings the piece to the human.

## Check 9: my attempt-1 findings

- E-2 (Evidence): closed by changes 4, 9, 10, 11, 12, 15 and 16, with the spelling `0` (ADV-2026-12-03-25). Change 10's wording is tightened by N-1 below.
- E1 (the architect's, confirmed): closed by change 17.
- C-1 (Correctness): closed by change 28.
- D-1: closed by change 20.
- D-2, D-3, D-4 (agreed): closed by changes 18, 16 and 19.
- Doc-5 to Doc-10: closed by changes 21, 22, 23, 24, 25 with 26, and 27.
- Check 1's "not true" items 1 to 8: closed by the changes above.
- The R4 tightness note: closed by change 24. N-2 (trace.rs and stream.rs ceilings): unchanged, still a note.
- The note on session_identity.rs's doc comment: still applies as a note, with no words.
- The scan-blindness observation (`parquet_scan(`, replacement scans): still only an observation.

## Check 10: new findings

**N-1. Documentation, words only, must-fix. Lead-data's words, not the human's; not ruled text.** Change 10's "a `CONSTANT` of type `INTEGER`" names a key the node does not have: in part 4's tree the right side's `type` is `VALUE_CONSTANT`, and `INTEGER` is `value.type.id`. A safe-failing misreading would make R5 red on a correct fix. The words should go in before the oracle's code is written.
- Old (occurs once in the form file, in change 10's New): `whose right side is a `CONSTANT` of type `INTEGER` whose value is 0, with no `CAST` (D16).`
- New: `whose right side has class `CONSTANT` and type `VALUE_CONSTANT` and carries a `value` whose type id is `INTEGER` and whose own value is 0, with no `CAST` (D16).`
- Clause check against part 4's printed `right`: `"class":"CONSTANT"`, `"type":"VALUE_CONSTANT"`, `"value":{"is_null":false,"type":{"id":"INTEGER",…},"value":0}`, and no CAST node. Each clause matches. The oracle's existing LIMIT check reads the same nesting (`["value"]["value"]`).
- D16's similar phrase records part 4's own words ("an INTEGER constant 0"), so no words are needed there.

**N-2. Documentation, words only, must-fix. Lead-data's words.** Amendment 2's "(8) Counts" sentence is untrue as worded. §4's claims change beyond changes 7 and 8: the tripwire's type comparison (change 17), the oracle's FROM rule (changes 9 to 12) and the sentence under the test table (change 20).
- Old (occurs once in the form file): `and no test's name or claim in §4 changes beyond the spelling in changes 7 and 8.`
- New: `and no test's name in §4 changes; §4's claims change by the spelling (changes 7, 8, 9 and 11), the oracle's FROM rule and the source of its tree (changes 10 and 12), the tripwire's type comparison (change 17) and the sentence under the test table (change 20).`
- Clause check: these are exactly the eight changes whose Old lies in §4 (7, 8, 9, 10, 11, 12, 17, 20).

The form is append-only, so both Olds sit in Amendment 2 and their correction is an appended change. How it is carried is the custodian's call. No Correctness, Evidence or Architecture finding.

## Files read

All in D:/wt/read-1203f.
- governance/forms/engine/OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-ALIGNMENT-FULL-PREREGISTRATION.md (whole).
- state/directives, the advisor rulings ADV-2026-12-03-13, -14, -18, -19, -23, -24 and -25, and ADV-2026-11-29-06 (each whole). ADV-2026-12-03-13 item 11 and ADV-2026-12-03-14 item 14 were read as reserved, and I did not rule on them.
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-part-4-tester-report.md (whole). I did not reopen parts 1 to 3, because no claim checked here rests on them beyond my attempt 1.
- state/consults/2026-12-03-shell-filter-panel-says-applied-after-a-refused-reopen-read-worker.md (whole).
- state/drafts/2026-12-03-open-path-hive-key-and-footer-column-alignment-full-form-amendment-2-lead-data-draft.md: the header, checks A to C, the table and the notes. The amendment body was compared through the form.
- state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-reviewer.md and the architect's form gate (both whole).
- docs/09_Security_and_Privacy.md (whole).
- engine/tests/admission_property_campaign.rs: the module doc, `composed_sql`, `ADMITTED_OPERATOR_FUNCTIONS`, `forbidden_in`, `is_bbox_cmp` and `check_composed`.
- engine/src/dataset.rs: `sanity_check` and `admit_identity`. engine/src/geoparquet.rs: `format_semantics`. engine/src/pool.rs: `CONFIGURE_SQL`.
- By grep: the function names in dataset.rs, layout.rs, lod.rs and index.rs, and the test-module openers under engine/src.
- frontends/shell/src/residency/residencyArm.ts (whole).
- frontends/shell/src/App.tsx: `makeCandidateViewportDispatcher`, `admitAndResetStaleUiState`, `requestViewportWithSingleRetry`, `applyFilter`, `makeDebouncedViewportQuery`, `reportViewportOutcome`, the `[admitted]` effect's candidate branch, `applyFilterWith`, the dev-gated top-level hook effect's bounds, the Colour-by effect and the `status.residency` slot. Plus grep.
- frontends/shell/src/residency/candidateArmSession.ts: the top doc comment, `ingestAndMaybeEstablishFrame`, `establishFrameFromExtent`, `issueUntiledQuery`, `handleViewportChange`, and the returned `onViewportChanged` and `reissueUnrestricted`.
- frontends/shell/src/streaming/tileViewportStreamManager.ts: `onCameraChange`'s opening guards.
- frontends/shell/src/table/TableTab.tsx: grep.

Not opened: D:/wt/read-v010 (no claim on the tag was re-checked) and the duckdb crates (no claim checked here rests on them).

## Commands, each exit 0 unless stated

- `git -C` rev-parse on both checkouts, and `mkdir -p D:/wt-data/op-formgate-rev2`.
- wc, grep and ls inventory of the form, the rulings, the consults, the gates and the drafts.
- wc and grep outline of the draft.
- `node mech.mjs`: first run, whose reviewer mapping was mis-indexed, so changes 21 to 27 showed false. sed fixed the mapping, and node ran again: all equal.
- grep -cF for change 20's quoted clause (printed 1), and `file` on the form.
- grep over the campaign file; grep of the spellings over amended.md.
- `git grep` for the engine functions (twice) and for `format_rule_reference`.
- wc and grep on residencyArm.ts; grep on App.tsx and candidateArmSession.ts; grep, sed and awk reads of App.tsx, tileViewportStreamManager.ts and TableTab.tsx.
- ls, wc and grep on docs/09.
- `git diff --stat` 97708263..HEAD, b4763aef..HEAD and e4ac8190..HEAD over engine, kernel and frontends; `git grep` on `CONFIGURE_SQL`.
- `git merge-base --is-ancestor 97708263 HEAD`, exit 0; `git log -1`; grep and awk for test-module openers.
- grep for verbatim markers in Amendment 2; `node count2.mjs` with my two Olds (1 each) and a control (0).
- wc -c and sed over the rulings.

Written: only D:/wt-data/op-formgate-rev2: mech.mjs, count2.mjs and amended.md.
- No git writes, no build, no tests, no cargo and no app.
- No hook refusals.
- No transcript, temp-folder or task-output file was read.
- Each Bash call starts in the main checkout's folder (the shell's start folder); every command named D: paths, and nothing under C:/dev/spatial-ide was opened.

REPORT PATH: state/consults/gates/2026-12-03-open-path-hive-key-and-footer-column-alignment-form-gate-reviewer-attempt-2.md
