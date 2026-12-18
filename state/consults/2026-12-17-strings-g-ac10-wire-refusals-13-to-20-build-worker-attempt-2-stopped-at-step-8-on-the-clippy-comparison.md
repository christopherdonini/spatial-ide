G-AC10 WIRE BUILD: STOPPED: step 8. The head clippy with `-D warnings` holds two errors that its matching base log w-02-base-clippy.log does not hold. Both are existing findings in files the piece does not touch, so I judge them not new. I stopped as ADV-2026-12-17-58 says and need your word to go on to the ten mutations, the byte check, the cite and quote checks, and the push.

**State left:** the build commit exists locally and nothing is pushed.
- Build commit: 1e9180f1b05d569bbd6eedba19684741fbc5f07c, on branch cut/strings-g-ac10-wire-refusals-13-to-20 in D:/wt/gac10wire. The porcelain is empty.
- Base: c943ade863a73eb2f14e8adc8f27a17c46036cde. M: 44e286809e54445c1332b9f9f1f4d86382922c9a.
- No branch exists on origin and no pull request is open.
- Logs are in D:/wt-data/gac10wire-build-1217/w.

**Class 8 record (§7 overrun)**
- The change is 343 changed lines against the 300 ceiling of Amendment 2 item 4. §7's own line is not edited, as the form has it.
- The new kernel test is 153 added against the form's estimate of about 80.
- engine/src/attributes.rs is 127 added and 30 removed.
- That makes 298 added and 45 removed over 13 files.
- By ADV-2026-12-17-59 item 1, nothing was cut to meet the count.

**Step 5 (w-08-check.out):** every file with its changes put back equals the base byte for byte. Only the ceiling failed, and ADV-2026-12-17-59 item 1 records that as class 8.

**Step 7: tests at the build commit, all rc=0**
- `cargo test -p spatial-engine --locked`: log w-10-engine-test.log, rc=0. It includes `attributes::tests::the_not_addressable_message_shows_only_the_sentences_that_apply ... ok` and `attributes::tests::the_unknown_field_message_states_the_names_left_out_for_a_comma ... ok`.
- `cargo test -p spatial-kernel --locked`: log w-11-kernel-test.log, rc=0, with 72 `test result: ok` lines. It includes `every_live_projection_refusal_equals_its_committed_error_fixture ... ok`, `every_projection_refusal_matches_its_committed_error_fixture_shape ... ok` and `every_projection_refusal_is_synchronous_typed_and_pre_mint ... ok`.
- `cargo test -p spatial-skp --locked`: log w-12-skp-test.log, rc=0. It includes `every_new_projection_error_fixture_round_trips ... ok`.

**Step 8: the four clippy logs**
- w-02-base-clippy.log, base with `-D warnings`: rc=101. It aborted in the dependency crate spatial-renderer on two errors, renderer\src\canonical.rs and renderer\src\style.rs. It never linted the engine or kernel.
- w-13-head-clippy.log, head with `-D warnings`: rc=101. Its findings are the same two renderer errors plus these two, which I give whole:

```
error: variant name ends with the enum's name
  --> engine\src\app_dirs.rs:39:5
error: very complex type used. Consider factoring parts into `type` definitions
    --> engine\src\dataset.rs:2269:6
error: could not compile `spatial-engine` (lib) due to 2 previous errors
```

- w-03-base-clippy-nodeny.log, base without `-D warnings`: rc=0, 22 warnings.
- w-14-head-clippy-nodeny.log, head without `-D warnings`: rc=0, 22 warnings. Compared by finding text and file with line numbers ignored, the two are identical.
- The two extra `-D` errors are two of those base warnings. w-03-base-clippy-nodeny.log holds both: "variant name ends with the enum's name" at engine\src\app_dirs.rs line 39, and "very complex type used" at engine\src\dataset.rs line 2269. The base `-D warnings` run never reached the engine, because the renderer failed first. Neither is in a file the piece changes.
- No clippy warning falls in engine/src/attributes.rs, engine/tests/b1_projection_hostile_names.rs, kernel/tests/skp_projection.rs, or on a line the piece adds. The two kernel/src/skp.rs warnings, at lines 277 and 1085, are in the nodeny base log as well.

**Not run:** the ten mutations (script w-09-mut.mjs), the byte check (w-10-bytecheck.mjs), verify-cites, verify-quotes and the push. The scripts are written.

**Departures**
1. The extra base clippy run without `-D warnings`.
2. The mutation script will use node's spawn timeout in place of the `timeout` binary.
3. The `nul_offset` doc line is as in ADV-2026-12-17-58.
4. The variant has four members (`column`, `detail`, `exported`, `nul_offset`). N-1a's pattern gains `exported: _,` and `nul_offset: _,`, which Amendment 2 item 1 forces against §2.3.
5. The new kernel test sets up two parquet datasets plus the multitype one, with handles ...17, ...18 and ...19.

**Disk:** after step 1, D: 148,542 MB and C: 100,030 MB free. I have not re-run `df` since.

REPORT PATH: state/consults/gates/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-build-worker-report.md

No call was refused.
