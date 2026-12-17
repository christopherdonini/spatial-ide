G-AC10 WIRE BUILD: STOPPED: step 5. The change counts 343 changed lines over 13 files, against the Amendment 2 item 4 ceiling of 300. Per the brief, any step 5 failure stops the work. Nothing is committed or pushed, and I opened no pull request.

M is 44e286809e54445c1332b9f9f1f4d86382922c9a. The base is c943ade863a73eb2f14e8adc8f27a17c46036cde. The change is in the working tree of D:/wt/gac10wire, uncommitted.

**Step 4 (first act of the resumed work)**
- Log: w-05-step4-check.log, in D:/wt-data/gac10wire-build-1217/w.
- The porcelain lists the 13 expected files and nothing else. `cargo +1.100.0 fmt --all -- --check` exited 0.
- The earlier pre/post-format diff differed in two places. The 17 arm's advisor-sentence write! was reflowed, and the `TypeNotAdmitted` pattern became `column, arrow_type, ..` on one line. I synced the recorded change pairs (pairs.json) to the formatted text.

**The `nul_offset` doc line**
- It went in through w-06-doc.mjs, at line 208 of engine/src/attributes.rs, directly above the `nul_offset` member at indent 8.
- Its sha256, over the line with its LF, is 455c6bca8fae3d617eaaa7946f8758eb01d213215311a048b7351986734c60a8.
- I took "same indent as `exported`'s doc line" to mean the member's indent. `exported` has no per-member doc line. Its sentence is in the variant doc, at indent 4. rustfmt re-indents a doc comment to its item anyway.
- After the line went in, fmt and the porcelain were re-run (log w-07-step4-again.log). The porcelain still lists exactly the 13 files, and the fmt check exited 0.

**Step 5 (log w-08-check.out)**

| File | Added | Removed |
|---|---|---|
| engine/src/attributes.rs | 127 | 30 |
| kernel/tests/skp_projection.rs | 153 | 1 |
| kernel/src/skp.rs | 6 | 6 |
| engine/tests/b1_projection_hostile_names.rs | 2 | 0 |
| protocol/skp/SKP-V0.md | 2 | 0 |
| each of the 8 fixtures | 1 | 1 |

- The total is 298 added and 45 removed, 343 changed, over 13 files. The file count is within the 16 ceiling and every file is one §7 names.
- Every put-back check read EQUAL: each file with its changes reversed matches the base byte for byte.
- The overrun is mostly the new kernel test, 153 lines against the form's estimate of about 80. Its eight literals are long and each case tuple is one field per line, as rustfmt lays them out. The engine file carries 157 lines against the estimate of about 115.

**Overrun handling**
- Under the form this is a §7 overrun of the 300 ceiling of Amendment 2 item 4.
- The form says an overrun is recorded as class 8 and that §7's line is not edited.
- I have not shortened anything to fit, because the brief does not ask for it. Say if you want a trimmed kernel test, for example sharing the dataset setup, or the overrun recorded as class 8 and the build carried on as it stands.

**Base runs**
- Build: rc=0, w-01-base-build.log.
- Clippy with `-D warnings`: rc=101, w-02-base-clippy.log. It stopped in spatial-renderer on two findings, renderer/src/canonical.rs line 303 and renderer/src/style.rs line 10, before linting the engine or kernel.
- Clippy without `-D warnings`: rc=0, w-03-base-clippy-nodeny.log.
- Base fmt check: rc=0, w-04-base-fmt.log.
- Disk after step 1: D: 148,542 MB free, C: 100,030 MB free.

**Departures from the brief**
1. I ran the extra base clippy without `-D warnings`.
2. The mutation script uses node's spawn timeout in place of the `timeout` binary.
3. The `nul_offset` doc line came from the coordinator's message ADV-2026-12-17-58.
4. The variant has four members and N-1a's pattern gains `exported: _,` and `nul_offset: _,`, as the brief settled for Amendment 2 item 1.

**Not run:** the commit, the tests, clippy at the head, the ten mutations, the byte check, verify-cites and verify-quotes, and the push. The scripts for steps 5, 9 and 10 are written (w-05-check.mjs, w-09-mut.mjs, w-10-bytecheck.mjs).

**State left:** the 13 files are modified and uncommitted in D:/wt/gac10wire. Nothing is running.

REPORT PATH: state/consults/gates/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-build-worker-report.md

No call was refused.
