# strings-g-ac10-wire-refusals-twin-on-release-v0-2: the eight refusal messages 13 to 20 on release/v0.2, by pull request 444's own net diff (preregistration, full form)

Drafted by the architect at release/v0.2 bb02c039 (`state/drafts/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-architect-draft.md`) and committed as drafted under ADV-2026-12-18-11 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-11-the-wire-twin-option-a-its-own-net-diff-by-script-the-table-named-the-three-twins-may-be-in-work.md`), with the answers below. The draft's sections 1 to 10 follow byte for byte, from the paragraph after its opening line to the end of its open points; its opening line, its list of files read, its paths not given and its departures stay in the draft at that path. Where the draft and the answers below differ, the answers hold. The reviewer alone gates the form; the architect and the reviewer both gate the build. None of this is the human's words.

## The architect's draft, sections 1 to 10 (byte for byte)

The fixtures count compares the branch with main's merged bytes. All 8 branch fixtures equal main's base c943ade8 byte for byte. Each one differs from main's merged bytes only on its `"message"` line.

Reviewed: release/v0.2 @ bb02c0390837c99e6bdeff5b9cbea300456832f0 (read-only worktree D:/wt/read-v02-blockv-1218). The source of the port is main @ 7789dc3b78f3eb0a1db6f340e566b3f547821476 (merge of PR 444, first parent 013e36790825b61c89922756a2af1b6c7be674f3).

**Overall reading.** On the branch, ADV-2026-12-17-55 item 1's design can be carried over unchanged. PR 444's net diff applies to all 13 files without a changed byte:
- 10 of the files are identical to c943ade8 on the branch: `piece-files-base-vs-v02.numstat` lists only 3 files.
- The 3 files that differ differ only outside the hunks' context.

Nothing found blocks. Two things go to the advisor: the Table tab shows `detail` (open point 4), and the method of carrying the change (open point 1).

---

## 1. The eight messages, one row each

Both sources below are verbatim from the branch worktree. The branch's text equals main's base text byte for byte:
- I compared each by eye against the removed lines of `pr444-net.diff` for the same arm.
- The ref numstat shows `engine/src/attributes.rs` and `kernel/src/skp.rs` differ from c943ade8 only outside these arms.

How the messages are produced:
- 13, 14, 15 (first arm), 16, 17, 19 and 20 come from `engine/src/attributes.rs`, `impl std::fmt::Display for ProjectionError`. The kernel sends them through `kernel/src/skp.rs` `projection_error_of`, as `let message = e.to_string();`.
- 18 is a literal in `kernel/src/skp.rs` `viewport_query_build_error_of`, in the `ViewportQueryBuildError::ProjectionEmptyList` arm.
- The path to each refusal: `SkpHost::viewport_query` → `viewport_query_mint` → `require_live`, then `build_viewport_query(ds, req).map_err(viewport_query_build_error_of)`. That runs before `open_engine_stream` and before `tickets.mint`, the same as main.

New n is verbatim from block (iii) (`state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md` on main), on that file's line 56 + 2n.

**13 `skp.projection_column_duplicated`.** `ColumnDuplicated` arm. Same as main's base. Branch text, verbatim:
```text
                    "refused: `{column}` is named twice in the declared projection"
```
New 13, verbatim (line 82):
```text
13. `refused: the attribute list includes “zone” twice. Include it only once.`
```

**14 `skp.projection_column_is_geometry`.** `ColumnIsGeometry` arm. Same. Branch text, verbatim:
```text
                "refused: `{column}` is the geometry column; it already travels as GeoArrow"
```
New 14, verbatim (line 84):
```text
14. `refused: “geometry” is already included as the feature geometry (GeoArrow). Leave it out of the attribute list.`
```

**15 `skp.projection_column_is_identity`.** The first arm, `if column == id_column`. Same. Branch text, verbatim:
```text
                "refused: `{column}` is this dataset's identity column; it already travels as \
                 `id`, and a second identity-shaped column is two names for one fact"
```
New 15, verbatim (line 86):
```text
15. `refused: “id” is already included as the feature ID. Leave it out of the attribute list.`
```
The second arm, the reserved-name arm with C-c, is unchanged on the branch.

**16 `skp.projection_column_name_not_addressable`.** `ColumnNameNotAddressable { column, detail }` arm. Same. Branch text, verbatim:
```text
                "refused: `{}` is not addressable — {detail}",
```
New 16, verbatim (line 88):
```text
16. `refused: the field name “nu␀l” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “nu” in its Arrow output. The app cannot reliably select the intended field.`
```

**17 `skp.projection_column_unknown`.** `ColumnUnknown` arm. Same. Branch text, verbatim:
```text
                    "refused: `{}` is not a column this dataset carries (it has: {}",
                    write!(f, "; {omitted} name(s) containing a comma omitted")?;
                write!(f, ")")
```
New 17, verbatim (line 90):
```text
17. `refused: this dataset has no field named “nope”. Available fields: id, geometry, area, zone.`
```
The advisor's comma sentence is as in main's form §0.2, item 17 (ADV-2026-12-15-07 item 10).

**18 `skp.projection_empty_list`.** Kernel literal. Same. Branch text, verbatim:
```text
            "refused: an empty projection (`columns: []`) is not admitted; the wire's own \
             no-projection value is `columns: null`",
```
New 18, verbatim (line 92):
```text
18. `refused: columns cannot be an empty list ([]). To request no attribute fields, use columns: null.`
```

**19 `skp.projection_too_many_columns`.** `TooManyColumns` arm. Same. Branch text, verbatim:
```text
                "refused: the declared projection names {saw} column(s), over the declared ceiling \
                 of {limit}"
```
New 19, verbatim (line 94):
```text
19. `refused: 33 attribute fields were requested. The maximum is 32.`
```

**20 `skp.projection_type_not_admitted`.** `TypeNotAdmitted` arm. Same. Branch text, verbatim:
```text
                write!(f, "refused: `{column}` is {arrow_type} — {detail}")
```
New 20, verbatim (line 96):
```text
20. `refused: “d32” has type Date32, which is not supported for live attribute display. Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, or a dictionary over one of those types.`
```

No message is missing on the branch, and none is produced another way.

## 2. The design on the branch, file by file in the net numstat's order

| # | file | PR 444 net | on the branch |
|---|---|---|---|
| 1 | `engine/src/attributes.rs` | 127/30 | applies with differences: context only (below) |
| 2 | `engine/tests/b1_projection_hostile_names.rs` | 2/0 | as on main: file identical to c943ade8 |
| 3 | `kernel/src/skp.rs` | 6/6 | applies with differences: context only (below) |
| 4 | `kernel/tests/skp_projection.rs` | 153/1 | as on main: identical |
| 5 | `protocol/skp/SKP-V0.md` | 2/0 | applies with differences: context only (below) |
| 6–13 | the eight `v0-error-projection_*.json` | 1/1 each | as on main: identical to c943ade8 |

**The three files that differ, read from `piece-files-base-c943ade8-vs-v02-bb02c039.diff`.**

`engine/src/attributes.rs` (the branch has 5 lines main's base lacks and lacks 20 lines main's base has). The differences:
- The branch admits `LargeUtf8` and `Utf8View` in `admit_attribute_type` and `is_admitted_scalar`.
- It lacks the 3-line doc paragraph that says those are refused.
- It lacks the test `a_dictionary_over_large_utf8_or_utf8_view_is_not_admitted`.
- Its `the_live_admissible_set_…` test lists `LargeUtf8`.

None of this is inside a PR 444 hunk:
- The hunks for the enum and `Display` (base line 197), `From` (383) and `check_geometry_and_identity` (457) fall on the same line numbers on the branch: the −4 doc lines and the +2 +2 type lines cancel before line 197.
- The test-module hunk (base 1047) lands at 1032 on the branch (offset −15). Its context is identical: the end of the `AttributeUnpublishable` test, then the module's closing brace.

It bears on one clause only, 20c (§5 row 20c below).

`kernel/src/skp.rs` (16 in, 162 out). What the branch lacks:
- `AttemptRefusal`, `open_retry_trace` / `with_open_retry_trace` and the retry in `open_under` / `open_attempt`;
- `set_aside_file_id`;
- `describe`'s `candidate_columns` and `set_aside_column`;
- `IdentitySetAsideRefused`;
- `identity_source` on `identity_unusable`;
- `by_row_position` in `filter_error_of`.

None of this bears on the change. `viewport_query_build_error_of`, `projection_error_of` and `build_viewport_query` are byte-identical to the base by my read, at offset −117 (branch lines 1778, 1819 and 1889).

`protocol/skp/SKP-V0.md` (22 in, 208 out). What the branch lacks:
- the commands of `skp/0.15` to `skp/0.18` and §13 to §15 (the recovery commands);
- the `set_aside_file_id` text;
- 11 commands; the branch counts 8.

§4 item 3's literal is `skp/0.14` on the branch (main: `skp/0.18`). §9 is identical. The note's anchor, the end of §9.5 before "### 9.6 Data plane", is at branch lines 1259 to 1266, with the same context lines.

What this means for the note:
- "the literal §4 item 3 states stands" stays true, because it names no value.
- §4 item 13 is present (branch line 305).

## 3. The variant and its facts

The facts are in `engine/src/addressability.rs` on the branch (read whole):
- The struct is `NotAddressableFact { bound, exported: Option<String>, nul_offset: Option<usize> }`, `pub(crate)`.
- `nul_offset` is `bound.find('\0')` in `not_addressable`.
- `exported` is the field's `EXPORTED_NAME_KEY` metadata, through `not_addressable_for_field`.
- `render()` is identical to main.
- `pub(crate) mod addressability` is in `engine/src/lib.rs`.

`probe_schema` (`engine/src/dataset.rs`) is the same on the branch:
- It sets `EXPORTED_NAME_KEY` only where the DESCRIBE name and the export name differ.
- It refuses `InternalInconsistency` when the two lengths differ.

Where each of the variant's four facts comes from:
- `column` is `field.name().clone()` in `check_geometry_and_identity`, which is the same bytes as `fact.bound` by construction;
- `detail` is `fact.render()`;
- `exported` is `fact.exported.clone()` (to be added);
- `nul_offset` is `fact.nul_offset` (to be added).

The branch's variant today is `ColumnNameNotAddressable { column: String, detail: String }` (`attributes.rs`, enum `ProjectionError`).

The construction and pattern sites are the same as main's base:
- `attributes.rs`: the `Display` arm, the `From` arm and the construction in `check_geometry_and_identity`;
- the b1 test: N-1a's pattern has no `..`; the other two have `..`;
- `kernel/src/skp.rs` `projection_error_of`;
- comments only in `kernel/tests/publish.rs` and `kernel/tests/skp_projection.rs`.

**ADV-2026-12-17-55 item 1's design can be carried as it stands.**

## 4. Fixtures and the wire document

Each of the eight fixtures was read whole on the branch.

| fixture | branch bytes against main's base | against main's merged |
|---|---|---|
| column_duplicated | same (not in the ref numstat) | differs on the `"message"` line only (the Old) |
| column_is_geometry | same | message line only |
| column_is_identity | same | message line only |
| column_name_not_addressable | same | message line only; `fields.column` keeps the raw `\u0000` escape, `fields.detail` unchanged |
| column_unknown | same | message line only |
| empty_list | same | message line only |
| too_many_columns | same | message line only |
| type_not_admitted | same | message line only; `fields.detail` keeps `[B1 close placeholder]` |

The wire document, §9.5 on the branch:
- It names the eight codes in the same table.
- Its sentence that the message states a comma omission is the same.
- Its `skp/0.7` dated note is the same.
- §9.4's order is the same.

The note's clauses all hold on the branch:
- codes, `fields` and order are unchanged;
- each check runs before any lease or mint (`build_viewport_query`, above);
- `protocol/data-plane/` is not in the piece;
- `SkpError` (`protocol/skp/src/v0/error.rs`) derives `PartialEq` and `Deserialize`, with `deny_unknown_fields`, and is untouched.

## 5. The twin's form, §0 to §10

**Header.**
- PLAN node: `strings-g-ac10-wire-refusals-twin-on-release-v0-2` (lane kernel-protocol).
- Authority: as main's form, plus:
  - the human's approval of ADV-2026-12-06-14 (item 7);
  - ADV-2026-12-16-56 item 3;
  - ADV-2026-12-17-53 items 3 to 5;
  - ADV-2026-12-17-54 item 3;
  - ADV-2026-12-17-55 item 7;
  - ADV-2026-12-18-07 item 7;
  - ADV-2026-11-26-21 item 1;
  - main's form with its Amendments 1 to 4, by path, as the design of record.
- Read at: release/v0.2 bb02c039, and main 7789dc3b for the source.
- Base: the tip of release/v0.2 at the cut (ADV-2026-12-17-53 item 5). Nothing from main is merged in.
- Order: form committed → span check at the branch tip → form gate → build.
- Not carried: wordings 1 to 12; wording 6 and point 10; anything outside the 13 files.

**§0 Disclosure.**
- 0.1: as main's form §0.1.
- 0.2: as main's form §0.2, as Amendment 1 item 1, Amendment 2 item 1 and Amendment 3 item 2 leave it:
  - the variant has four members;
  - sentence 1 shows on `nul_offset`, sentence 2 on `exported`, sentence 3 always;
  - the doc line of `nul_offset` is the advisor's.
  - Every Old is the same bytes on the branch (§1 above).
  - Different: the News reach the branch by applying PR 444's net diff by script (open point 1). The §4.4 byte check against block (iii), read from main at 7789dc3b, proves the News.
- 0.3 Span check: the custodian's script runs at the form's commit against the release/v0.2 tip.
  - Each Old must be found where §0.2 names it and nowhere else outside `state/`, `governance/`, `site/` and `spikes/`.
  - My Grep on the branch over `engine`, `kernel`, `protocol`, `frontends` and `renderer` found the seven Olds in `attributes.rs`, the 18 Old in `skp.rs` and the Old messages in the eight fixtures.
  - The other hits share a phrase only:
    - the publish `From` text "this is the geometry column…";
    - "over the declared ceiling of" in `engine/src/descriptor.rs` and `engine/src/predicate.rs`.
- 0.4: as main's §0.4. It holds on the branch because the same symbols are the same: `probe_schema`, `addressability.rs` and the b1 test file (N-15 and the `hostile_names_*` tests are byte-identical to the base).

**§1.** As main's §1. D-6 holds on the branch: `projectionFor` (`frontends/shell/src/attributes/projection.ts`) sends only `projectable` names, at most 32, and `null` when there are none. It is used at `App.tsx`'s queries and the Table's.

What the piece may not claim, as on main, plus one:
- that `detail` is hidden: the Console shows it, and the branch's Table tab shows it too (open point 4).

**§2.1 Clauses.** 19 of 19 hold by the same symbols as main's §2.1. One row is written out for the branch:
- 20c: on the branch, `admit_attribute_type` and `is_admitted_scalar` admit `Utf8`, `LargeUtf8` and `Utf8View`, which are all UTF-8 text, plus `Boolean`, `Int8`–`Int64`, `UInt8`–`UInt64`, `Float32`, `Float64` and a `Dictionary` over one of those.
- The clause holds directly. It needs no claim about what the connection exports.
- The pin main relies on (`engine/tests/large_utf8_and_utf8_view_admission.rs`) is absent on the branch: Grep over `engine/` found none.

The advisor's sentence holds as on main: `known_columns_wire_field` filters the same way.

**§2.2 and §2.3.** As main's form §2.2 and §2.3 with Amendment 1 item 5 and Amendments 2 and 3. Their final shape is exactly PR 444's net diff for the four code files, the D1 phrase of the kernel test included (ADV-2026-12-18-07 item 3 (i); it is in `pr444-net.diff`).

**§2.4.** As main's. Different:
- `type_check`'s `detail` on the branch lists "utf8" alone while the branch admits `LargeUtf8` and `Utf8View`. It stays (ADV-2026-12-17-54 item 3) and is declared D-8.
- Not checked on the branch: `kernel/src/dataset_ref.rs` and `frontends/shell/e2e/residency-harness.mjs`.

**§2.5.**
- `KNOWN-LIMITATIONS.md` quotes only the filter's message (the paragraph holding "is not a column this dataset carries"). It stays.
- `MANUAL-WALKTHROUGH.md` row AC10 stays true.
- The result-log line that main's §2.5 cites ("AC10 (the strings; the eight refusal messages)") is absent on the branch (Grep count 0).
- The e2e README was not read.

**§3.**
- 3.1: as main's. In addition, each fixture at the twin head must equal main's merged blob at 7789dc3b by sha256 (§4.4 step 4).
- 3.2: the same test, `every_live_projection_refusal_equals_its_committed_error_fixture` (new on the branch).
  - Its helpers exist on the branch unchanged: `multitype_fixture`, `fixture_dir`, `sha256_file`, `base_request`, `watch_support::no_watch_arm`, `session_end_channel`, and `SkpHost::new` with four arguments.
  - `write_hostile_names` and `HostileColumn` (`engine/src/fixture.rs`) write `id, geometry, area, zone`.
- 3.3: the same note, with its date settled by open point 2. It is true on the branch (§4 above). No new version.

**§4 Tests.**

4.1 Tests that stay. Each was found on the branch by Grep:
- `every_projection_refusal_matches_its_committed_error_fixture_shape` (X9);
- `every_projection_refusal_is_synchronous_typed_and_pre_mint`;
- `a_projection_naming_a_nul_named_column_is_refused_synchronously_typed_and_pre_mint`;
- `projectable_and_admission_agree_on_a_nul_named_column`;
- `describe_projectable_agrees_with_viewport_query_admission_for_every_column`;
- `columns_empty_list_is_refused_never_read_as_null`, which asserts the code only;
- `the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text`;
- `each_projection_refusal_is_its_own_variant`;
- `the_count_ceiling_is_checked_before_any_name_is_resolved`;
- `the_multi_failure_order_is_count_then_names_then_per_column_rules`;
- `a_nul_in_a_column_name_is_refused_by_admission_before_any_stream_opens`;
- `the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames`;
- `every_new_projection_error_fixture_round_trips` (`protocol/skp/tests/fixtures.rs`);
- the Vitest test "a projection_column_name_not_addressable refusal carries column and detail (skp/0.7)", which reads keys, `column` and `detail` only.

No test on the branch asserts any Old text; the only hits are the product code and the fixtures.

4.2 Tests changed and added:
- changed: N-1a's pattern gains `exported: _,` and `nul_offset: _,`;
- added: the kernel test of 3.2, and the two engine tests `the_not_addressable_message_shows_only_the_sentences_that_apply` and `the_unknown_field_message_states_the_names_left_out_for_a_comma`.

4.3 Mutations. Each is observed at the twin's build commit. Its record names the commit id, and gives each line both as in the mutated file and at the head (R-2).

| M | edit | expected failing test, and its first failing assertion |
|---|---|---|
| M-13 | `ColumnDuplicated` arm to its Old | `every_live_projection_refusal_equals_its_committed_error_fixture`, the `assert_eq!(live, fixture, …)` assertion, message "v0-error-projection_column_duplicated: the live refusal must equal the committed fixture" (`kernel/tests/skp_projection.rs` line 842 expected, as on main: the file is identical) |
| M-14 | `ColumnIsGeometry` to Old | the same assertion, geometry case |
| M-15 | first `ColumnIsIdentity` arm to Old | the same, identity case |
| M-16 | the Old format string and its two arguments, in an arm with the pattern `{ column, detail, .. }` (Amendment 1 item 1) | the same kernel assertion, not-addressable case; then `the_not_addressable_message_shows_only_the_sentences_that_apply`, its first `assert_eq!` (the `Some("nu"), Some(2)` case; about line 1098 at the head, main 1113 − 15) |
| M-17 | `ColumnUnknown` writes to Old | the kernel assertion, unknown case; then `the_unknown_field_message_states_the_names_left_out_for_a_comma`, first `assert_eq!` (about 1123) |
| M-18 | the 18 literal to Old | the kernel assertion, empty-list case |
| M-19 | `TooManyColumns` to Old | the kernel assertion, too-many case |
| M-20 | `TypeNotAdmitted` to Old | the kernel assertion, type case |
| M-16b | `if nul_offset.is_some() {` becomes `if true {` | the engine 16 test, its third `assert_eq!` (`"abc", Some("ab"), None`; about 1106) |
| M-17b | `if !kept.is_empty() {` becomes `if true {` | the engine 17 test, its second `assert_eq!` (`["a,b"]`; about 1127) |

A `verify-mutation` run, if one is made, is recorded as a check of a recorded mutation and never as an observation of one.

4.4 The byte check, by script. The script goes in a file written with the file-writing tool, every character plain. Sizes come from `Buffer.byteLength` and sha256 from `node:crypto`, computed by the script and never typed.
1. Export the sources, each by one command with its exit code printed:
   - `git show 7789dc3b78f3eb0a1db6f340e566b3f547821476:state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`;
   - the line of ADV-2026-12-15-07 item 10 at the same commit;
   - `git show HEAD:<each of the 13 files>`;
   - `git show 7789dc3b…:<each of the 13 files>`.
2. Run main's §4.4 (a) to (e) on the exported head files, and the reviewer's (f) for the five engine-test literals. Each line prints EQUAL or DIFFER with both byte counts.
3. Port equality, per file. Compare the ordered added and removed lines of `git diff $(git merge-base origin/release/v0.2 HEAD) HEAD -- <file>` with those of `git diff 013e3679 7789dc3b -- <file>`, ignoring the hunk headers. Print EQUAL or DIFFER, and the sha256 and byte size of each side's line list. The one exception allowed is the note's date span, if open point 2 goes that way, and the script names it.
4. For each fixture, the sha256 of the head file against main's merged blob: EQUAL expected for 8 of 8.
5. Every line must read EQUAL. The whole output goes in the PR body.
6. A check that fails is reported as it failed. Its runner does not edit it after it has failed, and a check thought wrong is handed back with its output (ADV-2026-12-18-10 item 6).

4.5 No e2e series. The shell does not change.

**§5.**
- Predictions, as main's, plus two: port equality holds for 13 of 13, and the fixture sha256 equals main's merged blob for 8 of 8.
- Declared unchanged: as main's.
- Invalidators:
  - I-1, I-2, I-4 and I-5: as main's.
  - I-3 for the branch: `admit_attribute_type`'s set changes on the branch.
  - I-6: a branch piece changes one of the eight strings.
  - I-7: a path of the 13, or `engine/src/fixture.rs`, changes on release/v0.2 between the cut and the merge.
- Falsification: as main's, plus any port-equality DIFFER.
- Gaps:
  - D-1 to D-7: as main's.
  - D-8: the branch's `type_check` `detail` lists "utf8" alone. It stays (ADV-2026-12-17-54 item 3).

**§6 Instruments.** As main's §6, with these changes:
- Clippy runs from the start as main's Amendment 3 item 1, read by Amendment 4 item 1 (ADV-2026-12-17-58 item 3 as ADV-2026-12-18-01 reads it):
  - four logs (with and without `-D warnings`, at the base and at the head), the base being the merge base with origin/release/v0.2;
  - findings keyed by lint, file and text as a multiset, with the line printed but not keyed, because the piece moves lines in `attributes.rs` and the ruling names lint, file and text.
- The port-equality script of §4.4.

**§7 Ceiling and declared values.**
- Declared: the count of PR 444's net numstat, 298 in and 45 out (343), over the same 13 files, each file's count equal to that numstat.
- Ceiling: 343 changed lines over 13 files (open point 8).
- Any count that differs in either direction stops the worker and goes to the advisor; an overrun is recorded as class 8; this line is never edited to match.
- Count by `git diff --numstat $(git merge-base origin/release/v0.2 HEAD) HEAD`.

**§8 Block-on-sight.**
- Items 2 to 14 of main's §8 stand.
- Item 1 is reworded: a News byte typed, or copied from a form or ruling; the change reaches the branch only through PR 444's net diff, applied by script.
- Added:
  - 15. any line in the 13 files other than PR 444's net diff (the one exception of open point 2);
  - 16. any file outside the 13, or any merge of main into the twin's branch.

**§9 Gates.**
- 9.1 The form gate: the reviewer alone (open point 7).
- 9.2 The span check at the branch tip.
- 9.3 Both build gates. Each reads main's §9.3 list and in addition:
  - the port-equality output;
  - 20c on the branch;
  - where the branch shows `detail`, in so many words: the Console row, and the Table tab (open point 4).
- 9.4 Posture (a) to (d), each a sentence of its own.
- 9.5 Before any gate:
  - the §6 instruments;
  - `verify-cites` run with the tool's longest time limit, 600000 ms; if it moves to the background, the runner waits for the task's notice and reads only its own log;
  - the PR's CI against release/v0.2 green at the head the gates read.
- 9.6 Paths. PR 445 (block (v)) has files all under `frontends/shell` (from the brief). This twin's 13 files are under `engine/`, `kernel/` and `protocol/`, so no path is shared, and both may be in work at once (ADV-2026-12-17-53 item 5).
- 9.7 The advisor checks and merges (ADV-2026-11-26-21 item 1). At the merge check, no path of the form has changed on the branch since the cut.

**§10 The three rules.** As main's §10, the same three lines from the same filed message. Not touched (§7 below).

**§11** opens empty. **§12** OP-1, as on main, plus the Table tab (open point 4).

## 6. Posture (my reading of the paths; the gates give the sentences)
- (a) docs/09: changes nothing. The names already stood in these messages, and 16 and 17 keep `render_visible_escape`.
- (b) ADR-019 and ADR-020: changes nothing. `protocol/data-plane/` has an empty diff, and the checks stay before the lease and mint (`viewport_query_mint`).
- (c) The page's calls: changes nothing. No file under `frontends/shell/src-tauri/` or `capabilities/` changes.
- (d) Integration binaries: reaches them.
  - It reaches the shell app: `frontends/shell/src-tauri/src/commands.rs` `viewport_query` calls `host.viewport_query`, registered in `src-tauri/src/lib.rs`.
  - It reaches the engine and kernel cargo integration-test binaries `b1_projection_hostile_names` and `skp_projection`.
  - `kernel/src/bin` names no `viewport_query`.

## 7. The three rules
1. Not touched: no operation, button or count; no file under `frontends/`.
2. Not touched: no scroll handler or control.
3. Not touched: no tool or camera code; the refusal stays synchronous and before any mint.

## 8. The class
**Full form. The reviewer alone gates the form; the architect and the reviewer both gate the build.**
- It is a change on the wire: the human's approval of ADV-2026-12-06-14 item 7 has these eight change what the kernel sends in v0.2.
- It is 343 lines, past ADV-2026-11-16-06 item 2's 260.
- The design is already ruled (ADV-2026-12-17-55 item 7; ADV-2026-12-18-07 item 7), so one form gate is enough. That matches main's arrangement under ADV-2026-12-15-07 item 21, which was ruled for main's piece and needs the advisor's word for the twin (open point 7).

## 9. Estimates
298 in and 45 out (343) over 13 files: exactly PR 444's net numstat, if the change is carried byte for byte.

## 10. Open points
1. **How the change is carried (§0.2, §8 item 1).**
   - Choice: (a) apply PR 444's net diff to the branch by script: `git diff 013e3679 7789dc3b -- <13 paths>`, then `git apply --check`, then `git apply`, with no 3-way and no fuzz; or (b) rebuild from block (iii) as main did.
   - Recommend (a): the ref diff shows identical context for every hunk, and §4.4 still proves every News against block (iii).
   - Ask the advisor whether ADV-2026-12-16-56 item 3's "takes nothing from main" admits applying the piece's own net diff (my paraphrase of that clause).
2. **The note's date in `SKP-V0.md`.**
   - Choice: the twin's build date (`date -u +%F`, as main's §3.3 template says), or main's 2026-12-17 byte for byte.
   - Recommend the build date, which is true on the branch. Port equality excepts that span alone. The post-tag merge gets one line to rule.
3. **Three source comments name "the G-AC10 wire form"** (the engine `Display` arm, the engine tests and the kernel test). That form is not in the branch's tree: Grep for "G-AC10" on the branch found nothing.
   - Recommend keeping them byte for byte. They name main's form by name, not by path and line. The twin form records that they resolve on main.
4. **OP-1 beyond the Console's row.**
   - On the branch, `TableTab` (`frontends/shell/src/table/TableTab.tsx`, Filtered scope) renders `RefusalBlock` for `snapshot.refusal`. `TableSource.refuse` (`tableSource.ts`) sets that from `formatRefusal(err.skpError)` when its `viewport_query` is refused, so every field, `detail` included, shows there too.
   - The Console row is `ConsolePanel` `ConsoleRow`, from the class-A row `{ class: "A", command: "viewport_query" }` in `surfaceRegistry.ts`, which renders `RefusalBlock(formatRefusal(vm.refusal))`.
   - The map's strip, `App.tsx` `"attention.viewportRefusal"`, shows the code and the message only. The symbol differs from main's `ConditionView`.
   - None of this is reached in ordinary use (D-6).
   - This goes to the advisor under ADV-2026-12-17-54 item 3. I did not read main's Table code to say whether main has the same.
5. **The branch's own text lists.** 20c's grounds differ (§5 §2.1). The branch's `type_check` `detail` and `admit_attribute_type`'s final-arm text omit `large_utf8` and `utf8_view`. Recommend that both stay in this piece (ADV-2026-12-17-54 items 3 and 5), and one lead for the ledger.
6. **Clippy from the start.** Recommend that the twin form carries ADV-2026-12-17-58 item 3, as ADV-2026-12-18-01 reads it, as its §6 instrument, keyed by lint, file and text, so that no stop is needed. This needs the advisor's word that those rulings reach the twin.
7. **The form and gate class.** Recommend that the reviewer alone gates the form and both build gates are kept. Needs the advisor's ruling, since item 21 of ADV-2026-12-15-07 was for main's piece.
8. **The ceiling.** Recommend 343 over 13 files, with any difference stopping the worker. ADV-2026-12-17-55 item 5's 300 was for main's piece.
9. **The plan node** reads `gate: none` and `budget_minutes: 0`. The custodian sets these before dispatch. The worker's start guard, after ADV-2026-12-17-56 item 1: the 13 files and `engine/src/fixture.rs` are the same at bb02c039 and at the branch tip when the worker starts.

## As ruled by ADV-2026-12-18-11 (the custodian's words, not the human's)

1. **How the change is carried: (a), the piece's own net diff, by script** (item 1). The patch is `git diff 013e36790825b61c89922756a2af1b6c7be674f3 7789dc3b78f3eb0a1db6f340e566b3f547821476 --` over the 13 paths of section 2's table: the first parent of pull request 444's merge to that merge, 298 lines in and 45 out over 13 files by the custodian's `git diff --numstat`. The worker exports it once to a file and prints the file's size and sha256 by script; nobody edits the file. The worker runs `git apply --check` and then `git apply` on it, with no 3-way, no fuzz and no whitespace option. Where the check fails, the worker stops and hands back with the output; it does not change the patch and does not rebuild by hand. The commit is the worker's own, on the twin's branch; no commit of main is picked or merged. The §4.4 byte check against block (iii) and the port equality of its step 3 stay. §0.2 and §8 item 1 read with this.
2. **The dated note** in `protocol/skp/SKP-V0.md` takes the date of the twin's build, from the clock at the commit (`date -u +%F`), set by script after the patch is applied. The port equality excepts that span alone, and the script names it. At the merge of release/v0.2 into main after the tag, main keeps its own line; the note is on the node `v0-2-merged-into-main-after-the-tag` (item 2).
3. **The three source comments that name the G-AC10 wire form stay byte for byte** (item 3). They name a form on main, `governance/forms/protocol/G-AC10-WIRE-REFUSALS-13-TO-20-PREREGISTRATION.md`, which is not in the branch's tree, as the block (v) twin's words test names a form on main.
4. **The Table tab** (item 4). The form says it as the draft has it: among what the piece may not claim (§1) and in OP-1 (§12). ADV-2026-12-17-54 item 3 stands, and `detail` does not change. Each build gate says in so many words where the branch shows `detail`: the Console's row, and the Table tab in its Filtered scope. The reading of ADV-2026-12-17-54 item 4 is given both places as places gates have named and reads them for itself (its part 2). On main, one ledger line (ledger 1218r).
5. **The branch's own type lists stay,** declared D-8, with one S3 lead on the ledger (ledger 1218r). The reading of ADV-2026-12-17-54 item 4 says what the type refusal's `detail` lists against what the branch admits (item 5).
6. **Clippy from the start: yes** (item 6). Four logs, with and without `-D warnings`, at the base and at the head; the base is the merge base with origin/release/v0.2; findings compared by lint, file and text, with their counts.
7. **The class** (item 7): the reviewer alone gates the form; the architect and the reviewer both gate the build.
8. **The ceiling** (item 8): 343 changed lines over 13 files. Any other count, in either direction, stops the worker and goes to the advisor.
9. **The node and the start guard** (item 9). The node's gate names this form before any dispatch. The twin is cut from the branch's tip of its moment; at this form's commit that tip is 270ab47fa7e4cfcdcb601b8c129267860263a945, the merge of pull request 445, and between bb02c039 and that tip nothing under `engine/`, `kernel/` or `protocol/` changed (the custodian's `git diff --stat`, empty). The worker's start guard: the 13 files and `engine/src/fixture.rs` are the same at bb02c039 and at the branch tip when the worker starts; where they are not, the worker stops and hands back.
10. **Waiting** (item 10): when a command of the worker's moves to the background, the worker waits for its notice and sends no call whose only purpose is to pass the time or to draw a notice.
11. **Paths and the other twins** (item 11). This twin's 13 files are under `engine/`, `kernel/` and `protocol/`. The N2 twin's main piece, pull request 443, has `KNOWN-LIMITATIONS.md` and three files under `frontends/shell/`; the strings 3 and 19 piece, pull request 446, has one file under `frontends/shell/`. No path is shared, so the three twins may be in work at once, each cut from the tip of its moment. §9.6 reads with this: pull request 445 is merged.

## Amendments

(Opens empty.)

### Amendment 1 — the form gate, attempt 1 (the reviewer's words, not the human's)

1. Answer 4 and §9.3, where the branch shows `detail`. At release/v0.2 270ab47fa7e4cfcdcb601b8c129267860263a945 a refused `viewport_query` also reaches `RefusalBlock` (`frontends/shell/src/admission/RefusalBlock.tsx`), which lists every member of `fields`, in three more places: `FilterPanel` (`frontends/shell/src/filter/FilterPanel.tsx`, its `refusal` state from `onApply`, which is App.tsx's `handleApplyFilter` through `applyFilterWith` to `applyFilter`); `ClauseCards` (`frontends/shell/src/filter/ClauseCards.tsx`, `result.refusal`, from App.tsx's `changeClauses`); and `CommandBar`'s note (`frontends/shell/src/command/CommandBar.tsx`, `note.refusal`, from `filter.addClause` through `StudioLayout`'s `onAddClause` to `changeClauses`). Each sends the open's `projectionFor` columns, so none is reached in ordinary use (D-6). Each build gate names these three places beside the Console's row and the Table tab in its Filtered scope, and the finding goes to the advisor (ADV-2026-12-17-54 item 3).
2. The draft's section 1, wording 17: its fence "Branch text, verbatim" holds three lines of the `ColumnUnknown` arm of `engine/src/attributes.rs` that are not adjacent at 270ab47f (the format-string line, the `; {omitted} …` write and the closing `write!(f, ")")`), joined with no elision mark. Each line is verbatim; the block is not. The Old of record is main's form §0.2, item 17, whole.
3. §4.4 step 2, "the reviewer's (f)": the check (f) of `state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-13-to-20-build-reviewer.md`, its byte-check script, which compares the five engine-test literals (three in `the_not_addressable_message_shows_only_the_sentences_that_apply`, two in `the_unknown_field_message_states_the_names_left_out_for_a_comma`) with New 16, New 17 and the advisor's sentence of ADV-2026-12-15-07 item 10, each slot filled.
