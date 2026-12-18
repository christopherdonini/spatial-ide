G-AC10 WIRE BUILD: PUBLISHED 1e9180f1b05d569bbd6eedba19684741fbc5f07c; base c943ade863a73eb2f14e8adc8f27a17c46036cde; +298/-45 over 13 files; mutations as predicted 10 of 10; byte check all EQUAL; tests engine 0 kernel 0 skp 0; clippy new findings 0; fmt check 0; cites 0; quotes PASS

**Overrun (class 8):** 343 changed lines against the 300 ceiling of Amendment 2 item 4. §7's line is not edited. Nothing was cut, by ADV-2026-12-17-59 item 1.
- The new kernel test is 153 added against the form's estimate of about 80.
- The engine's engine/src/attributes.rs is 127 added and 30 removed.

**Published state:** the ls-remote line is `1e9180f1b05d569bbd6eedba19684741fbc5f07c	refs/heads/cut/strings-g-ac10-wire-refusals-13-to-20`. The porcelain is empty. No pull request was opened.

**M and numstat**
- M is 44e286809e54445c1332b9f9f1f4d86382922c9a. The base is c943ade863a73eb2f14e8adc8f27a17c46036cde.
- Numstat is in w-08-check.out, in D:/wt-data/gac10wire-build-1217/w. The only change since is the engine file's later `nul_offset` doc line, which makes the file 127/30 as above.

| File | Added | Removed |
|---|---|---|
| engine/src/attributes.rs | 127 | 30 |
| kernel/tests/skp_projection.rs | 153 | 1 |
| kernel/src/skp.rs | 6 | 6 |
| engine/tests/b1_projection_hostile_names.rs | 2 | 0 |
| protocol/skp/SKP-V0.md | 2 | 0 |
| each of the 8 fixtures | 1 | 1 |

**Step 2 texts (in w/t; each was cut by script, and the code points above U+007F are listed)**

| File | Size (bytes) | sha256 | Code points above U+007F |
|---|---|---|---|
| new13.txt | 76 | f3dc2c119b6d1c747af84f3b20eeb91659989d91dac82688c1e227011ef192e1 | U+201C, U+201D |
| new14.txt | 115 | a89782f664ec3f641a1ac878d1ea7553cb6bf584c89524154a4dc9d694b48a6e | U+201C, U+201D |
| new15.txt | 92 | e7c639a32c353f86a005daab18d36225c97b902ec7ae0f7656b3790f5ae06d5c | U+201C, U+201D |
| new16.txt | 210 | aaa25fc8eca059c94ad5c39e2fc1a7c0414c34fd879d5b06af4f683f364cb9a9 | U+201C, U+2400, U+201D |
| new17.txt | 96 | 61fd41513183a2b7566ad74deab85f3c64f6a4e89167945ae4e5e133d27ba311 | U+201C, U+201D |
| new18.txt | 97 | 7af1f20da1b9cf5a4b7fcf03589695f9e6e20a32c796b21056c89ad860fd4555 | none |
| new19.txt | 63 | f523d5bcf82783d0bf6ec76ab926e8526268f3864eab692c8a8f8616adbbb30e | none |
| new20.txt | 208 | b8dda9554a34b91cd2145acd888f10dab486bd551e59aace5df699d6cc059570 | U+201C, U+201D |
| advisor.txt | 55 | 5829e1221c7857bf999dbdd4dfcc97a9d04616d38f9d61eebdc1ac0f3be047c4 | none |
| c-arm-words.txt | 87 | f8f7998b678ecd64a820ae09ca229bfb158af5f6846103167182b53b5d88ee55 | none |
| c-impl.txt | 179 | 2ae5172f0dc3fd248bc9b600aa854ab119846aac66ccbc46de10ef893e19a819 | none |
| c-17.txt | 103 | e0410b13a430ddb8b83761e145c408815346bca9665521481c17069b27ec3d6e | none |
| c-16.txt | 253 | 0bec0026fa745146040d1f4ba62355bd2e0cac951ec52798ddc1f6ca0bd2ff99 | U+00A7 |
| doc-exported.txt | 185 | 411f99d07e40dc0c3d87ac530dd06ed9e0003b6de8e351cde6a192e4a3578ec8 | none |
| c-kernel-new.txt | 405 | e3823e8310199bd99b48810fb2799457c68450aa8a9f8ae4bb428fd32d30895a | none |
| note-template.txt | 674 | cb75f8255b5957d100cb27a7e611681c8938c10a3e7dcfe89673a163fb86b91c | U+00A7 |

**Step 5 (w-08-check.out, run before the commit):** every one of the 13 files with its changes put back equals the base byte for byte. The recorded change pairs were synced to the two spots rustfmt reformatted. The single failure was the ceiling above.

**Hunks (`git diff <base> HEAD`, verbatim, long lines cut at 200 characters)**
- The product hunks (engine/src/attributes.rs and kernel/src/skp.rs) are as follows. The two unit tests, the 13 `skp_projection.rs` insertions and the fixture and SKP-V0.md lines are in w-33-diff-code.txt and in the commit.

```
@@ attributes.rs: ColumnNameNotAddressable { column: String, detail: String }  becomes
+    ///
+    /// `exported` is the name DuckDB's Arrow export reports at this position when it differs from
+    /// the bound name (`NotAddressableFact::exported`); `detail` is the fact's `render()`,
+    /// unchanged.
+    ColumnNameNotAddressable {
+        column: String,
+        detail: String,
+        exported: Option<String>,
+        /// The byte offset of the first U+0000 in the bound name, where it carries one, as the engine's fact gives it.
+        nul_offset: Option<usize>,
+    },
+// The operator-visible-text rule (RULED 2026-09-16, round 7, item 1) gives way for the messages of the arms marked AC10 below, and for no other (AC10; ADV-2026-12-15-07 item 12).
```

- The Display arms:
  - Arms 13, 14, 15 (first arm), 19 and 20 each gain the line `// the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4)`.
  - Each arm's `write!` holds its New with placeholders: `{column}`, `{saw}`, `{limit}`, `{arrow_type}`.
  - Arm 20's pattern is `column, arrow_type, ..`, so `detail` leaves the message.
  - Arm 17 reads: `"refused: this dataset has no field named “{}”."`, then `if !kept.is_empty() { write!(f, " Available fields: {}.", kept.join(", "))?; }`, then `if omitted > 0 { write!(f, " Not listed: {omitted} field name(s) containing a comma.")?; }`, then `Ok(())`. It also gains the arm-words line and the comment `// The sentence for names left out is the advisor's words, not the human's (ADV-2026-12-15-07 item 10).`
- Arm 16 reads:

```
Self::ColumnNameNotAddressable { column, exported, nul_offset, .. } => {  // (written vertically)
    // the human's own wording ... ; // Sentences 2 and 3 alone, or 1 and 3 alone, are not reached by the files ...
    let mut sentences: Vec<String> = Vec::new();
    if nul_offset.is_some() { sentences.push(format!("the field name “{}” contains a hidden null character (U+0000).", render_visible_escape(column))); }
    if let Some(exported) = exported { sentences.push(format!("DuckDB recognizes the full name but reports it as “{}” in its Arrow output.", render_visible_escape(exported))); }
    sentences.push("The app cannot reliably select the intended field.".to_string());
    write!(f, "refused: {}", sentences.join(" "))
```

- Other product hunks:
  - The `From` arm pattern becomes `{ column, detail, .. }`.
  - `check_geometry_and_identity` gains `exported: fact.exported.clone(),` and `nul_offset: fact.nul_offset,`.
- kernel/src/skp.rs:
  - The literal is now `"refused: columns cannot be an empty list ([]). To request no attribute fields, use columns: null."`.
  - The X17 comment is the four-line New of §2.2.
  - The `projection_error_of` pattern becomes `{ column, detail, .. }`.
- Test hunks (the full text is in w-33-diff-code.txt and the commit):
  - N-1a's pattern gains `exported: _,` and `nul_offset: _,`.
  - The two engine tests are `the_not_addressable_message_shows_only_the_sentences_that_apply` and `the_unknown_field_message_states_the_names_left_out_for_a_comma`.
  - The kernel test is `every_live_projection_refusal_equals_its_committed_error_fixture`, with setup for the multitype dataset, the hostile `nu\0l` dataset and an `id, geometry, area, zone` dataset (handles ...17, ...18, ...19).
- Each fixture changes its `"message"` line only. SKP-V0.md gains the dated note, dated 2026-12-17 by `date -u +%F`, at the end of §9.5.

**Mutations at 1e9180f1, each in its own hold.** I applied the change, ran the test, and restored the file. Each log's last line is `rc=0`, and each ends FAILED AS PREDICTED. The logs are w-20 to w-29 in w. All except M-18 mutate engine/src/attributes.rs, whose sha256 is e18b8803205d0d11c29ed90eebd87c63ac081d2a2f13caa2a7953474985cfe34 before and after (SAME) in each. M-18 mutates kernel/src/skp.rs, whose sha256 is 17c0f91a93965fdf929488669612a4845555fbfceb7881541515f25e9bba93aa before and after (SAME). The porcelain is empty after the run.

| Mutation | Log | Failing test | First assertion line |
|---|---|---|---|
| M-13 | w-20-mut-M-13.log | `every_live_projection_refusal_equals_its_committed_error_fixture` | `assertion `left == right` failed: v0-error-projection_column_duplicated: the live refusal must equal the committed fixture` |
| M-14 | w-21-mut-M-14.log | same kernel test | same message, case `v0-error-projection_column_is_geometry` |
| M-15 | w-22-mut-M-15.log | same kernel test | same message, case `v0-error-projection_column_is_identity` |
| M-16 | w-23-mut-M-16.log | same kernel test, and `the_not_addressable_message_shows_only_the_sentences_that_apply` | kernel: same message, case `v0-error-projection_column_name_not_addressable`; engine: `assertion `left == right` failed` at engine\src\attributes.rs line 1094 |
| M-17 | w-24-mut-M-17.log | same kernel test, and `the_unknown_field_message_states_the_names_left_out_for_a_comma` | kernel: case `v0-error-projection_column_unknown`; engine: `assertion `left == right` failed` at line 1133 |
| M-18 | w-25-mut-M-18.log | same kernel test | case `v0-error-projection_empty_list` |
| M-19 | w-26-mut-M-19.log | same kernel test | case `v0-error-projection_too_many_columns` |
| M-20 | w-27-mut-M-20.log | same kernel test | case `v0-error-projection_type_not_admitted` |
| M-16b | w-28-mut-M-16b.log | `the_not_addressable_message_shows_only_the_sentences_that_apply` | `assertion `left == right` failed` at line 1121 |
| M-17b | w-29-mut-M-17b.log | `the_unknown_field_message_states_the_names_left_out_for_a_comma` | `assertion `left == right` failed` at line 1142 |

The mutated sha256 values are in the logs.
- M-16 restores the Old format string and its two arguments in an arm whose pattern is `{ column, detail, .. }`, as Amendment 1 item 1 says.
- M-20 restores the Old arm with its Old pattern, because the Old arm reads `detail`.
- M-16b makes sentence 1 unconditional by replacing `if nul_offset.is_some()` with `if true`, so it does not read `nul_offset`. M-17b does the same to `if !kept.is_empty()`.
- The mutation script runs `cargo test` through node's spawn timeout of 1800000 ms in place of the `timeout` binary.
- No `verify-mutation` was run.

**Step 10 (§4.4 byte check; the whole output, w-30-bytecheck.out; every line reads EQUAL, source and byte counts included)**
- (a), the eight fixtures' parsed messages against New n: 13 is 76 bytes; 14 is 115; 15 is 92; 16 is 213; 17 is 96; 18 is 97; 19 is 63; 20 is 208. Each pair is equal, against block (iii) lines 82 to 96.
- (b), the kernel test's eight literals against New n: the same byte counts, all EQUAL.
- (c), the 18 kernel literal against block (iii) line 92: 97 and 97 bytes, EQUAL.
- (d), the format strings with placeholders: 13 is 80 bytes; 14 is 115; 15 is 98; 19 is 71; 20 is 219. All EQUAL.
- (d), wording 16 span by span: 3 fixed spans, 2 slots, 210 and 210 bytes, EQUAL. The sentence joiner line is EQUAL.
- (d), wording 17's head and list sentence against line 90: 72 and 72 bytes, EQUAL.
- (e), the advisor's sentence, preceded by one space, against ADV-2026-12-15-07's fenced line 51 under item 10: 56 and 56 bytes, EQUAL.
- The last line is `ALL EQUAL`.

**Tests at 1e9180f1, all rc=0**
- `cargo test -p spatial-engine --locked` (w-10-engine-test.log, rc=0): the new unit tests `attributes::tests::the_not_addressable_message_shows_only_the_sentences_that_apply ... ok` and `attributes::tests::the_unknown_field_message_states_the_names_left_out_for_a_comma ... ok` pass.
- `cargo test -p spatial-kernel --locked` (w-11-kernel-test.log, rc=0, 72 `test result: ok` lines): includes `every_live_projection_refusal_equals_its_committed_error_fixture ... ok`, `every_projection_refusal_matches_its_committed_error_fixture_shape ... ok` and `every_projection_refusal_is_synchronous_typed_and_pre_mint ... ok`.
- `cargo test -p spatial-skp --locked` (w-12-skp-test.log, rc=0): `every_new_projection_error_fixture_round_trips ... ok`.

**Step 8: clippy, with the ruling's reading named.** This is ADV-2026-12-17-58 item 3 as read by ADV-2026-12-18-01 item 2.
- The four logs, with exit codes:
  - w-02-base-clippy.log: base with `-D warnings`, rc=101.
  - w-03-base-clippy-nodeny.log: base without, rc=0.
  - w-13-head-clippy.log: head with `-D warnings`, rc=101.
  - w-14-head-clippy-nodeny.log: head without, rc=0.
- Script w-15-cmp.mjs, output w-15-cmp.out: `head findings 4+13; base 2+13; not-in-base 0; nodeny base==head true`.
- Every finding in either head log stands in at least one of the two base logs, by lint, file and text.
- The two runs without `-D warnings` hold the same findings.
- The two engine errors that appear in the `-D` head run are two of the base nodeny warnings that the `-D` base run never reached. They are `enum_variant_names` at engine\src\app_dirs.rs line 39 and `very_complex_type` at engine\src\dataset.rs line 2269.
- None of the four base findings is this piece's work, and I fixed none of them.

**Fmt:** `cargo +1.100.0 fmt --all -- --check` exited 0. The base check is w-04-base-fmt.log, also rc=0. The step 4 logs are w-05-step4-check.log and w-07-step4-again.log.

**Step 11:**
- verify-cites printed rc=0 (w-31-cites.log): `verify:cites PASS — every rooted (in-tree) path:line reference across 5744 file(s) resolves. (308 loose reference(s) advised above.)`
- verify-quotes was moved to the background and its exit code was not captured. Its log (w-32-quotes.log) ends with `verify:quotes PASS — 422 checked, 390 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 987 ruling cites resolved, 0 ruling-cite errors.` The PASS line is my evidence for it.
- Advisory lines in either log naming a file the piece changes:
  - w-31-cites.log has `state/drafts/post-tag/architect-consult-b1-adr-023-decision.md:107 — cites "protocol/SKP-V0.md:237-243" — no tracked file matches`. The file is under state/drafts and is not changed by the piece.
  - w-32-quotes.log has one line, in governance/forms/frontends/POLISH-87-88-89-PREREGISTRATION.md, that cites `kernel/src/skp.rs:497`. That form is not changed either.
- No failing line falls in a file the piece changes.

**Disk**
- After step 1: D: 148,542 MB free, C: 100,030 MB free.
- At the end: D: 135,354 MB free, C: 100,191 MB free.
- Nothing builds on C:.

**Amendment 2 item 1 sentence for the build gates:** no line of the piece outside `not_addressable` tests a name for U+0000. Sentence 1 reads `nul_offset.is_some()`. The new tests build the variant with a `nul_offset` of their own, and the engine test's `"nu\0l"` is a test input, not a check.

**Departures and decisions**
1. An extra base clippy run without `-D warnings`.
2. The variant has four members (`column`, `detail`, `exported`, `nul_offset`). N-1a's pattern gains `exported: _,` and `nul_offset: _,`, which Amendment 2 item 1 forces against §2.3.
3. The `nul_offset` doc line is as given in ADV-2026-12-17-58: a `///` line at indent 8 directly above the member, at line 208 of engine/src/attributes.rs. Its sha256, over the line with its LF, is 455c6bca8fae3d617eaaa7946f8758eb01d213215311a048b7351986734c60a8. The `exported` sentence stays in the variant doc.
4. The comments of §2.2 are single long lines, over 100 columns, as the form writes them. The doc sentence is wrapped.
5. The mutation script runs `cargo test` through node's spawn timeout in place of the `timeout` binary.
6. The form's file list names `kernel/tests/publish.rs` only for a comment, and the piece does not change it.

**Caller grep:** the new `exported` and `nul_offset` members have a product caller in the `Display` arm, which kernel/src/skp.rs's `projection_error_of` renders through `e.to_string()`. The grep of every `ColumnNameNotAddressable` use under *.rs found no other crate or binary naming it; the Tauri `viewport_query` command is in frontends/shell/src-tauri/src/commands.rs.

**Cross-module reads, cited in the commit:** kernel/src/skp.rs `projection_error_of` and `viewport_query_build_error_of`, and protocol/skp/src/v0/error.rs `SkpError`, which derives `PartialEq` and `Deserialize`.

**Files read:** the form at M, the advisor's ruling ADV-2026-12-17-55, the form-gate report (grep on M-16b and M-17b and its check 5 and 6 text), block (iii) lines 82 to 96, ADV-2026-12-15-07 items 10 and 20, engine/src/addressability.rs, and the sources and fixtures named above.

**Paths needed and not given:** none.

REPORT PATH: state/consults/gates/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-build-worker-report.md

No call was refused.
