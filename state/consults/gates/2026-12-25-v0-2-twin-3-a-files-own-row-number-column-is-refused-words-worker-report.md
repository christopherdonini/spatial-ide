V0.2 TWIN 3, THE WORDS:
Commit 1 (words, 6 files): be12f5da18b22309e6f922d84cbc9dab3881af99
Commit 2 (ADR-016 note): 3d84a1731d81c88f4a7cabd3f2a0f8be8f73eb17
Pushed; remote head equals 3d84a173... (ls-remote). Head before was 79730ba29d4ade202b73ac7c708282e42d459a9b, tree clean. Status clean after each commit.

Script (own, in my folder): D:/wt-data/twin3-words-1225/w/apply.mjs, run as "1" and "2". Every input size/hash PASS, each Old found exactly once PASS (t1..t8), before writing. After-write PASS:
KNOWN-LIMITATIONS.md 327152 c99a2327487d3350737c195e3aa82406e9a40d892458b993be54cbb7b9821d27
QUICKSTART.md 11665 15c70de2f99f52f23ec2a34b0932620c6cd3f2ea797a189aa6b436a1492a2d1c
protocol/skp/SKP-V0.md 119930 eac7ae7082ec4a40c0fffab49058ebbd59421a8bce42bb3f72c8c12214202d18
engine/tests/own_row_number_column.rs 19410 928ff2bc2274d40a2c356713f515ca1e7101ac44549e0d8b3e7a7fb5c1d6dcd0
frontends/shell/src/skp/__tests__/fixtures.test.ts 28166 a48c4cde2ee7cb55783f7bacf026cf93ffc55be66aa6952f31c2fcf12085d1c1
engine/src/error.rs 27163 cafdf63a064d04296965bece7c095773d46909a4c9e078809f9235cca8209d09
Note (commit 2): n1 input 1023 19d76688...dec33b PASS; ADR-016 after 20615 8fe8eca4429844d18db0a98c49170b7225a2df205d1ff2adee2a203076f173a5 PASS.

Changed lines in the three code files (git diff -U0; all begin with // or ///):
- engine/src/error.rs: "/// ADR-016's four." -> "/// ADR-016's causes."; "...in its place. All five are" -> "...in its place. They are"
- engine/tests/own_row_number_column.rs: "N2:" -> "Mutation N2:" (two comment lines re-wrapped)
- fixtures.test.ts: "// N1:" -> "// Mutation N1:"

Diffs before commit 1 (lines +/-): KNOWN-LIMITATIONS 6/1, QUICKSTART 2/1, error.rs 2/2, own_row_number_column.rs 2/2, fixtures.test.ts 1/1, SKP-V0 4/0; 17 added, 7 removed, exactly six files. Before commit 2: ADR-016 8/0, one file. git diff --check exit 0 both times.

Checks (foreground, exit codes):
- verify-cites: rc=0, PASS, 3907 files, 265 loose refs advised (drafts, not mine).
- verify-test-claims: rc=0, PASS, 998 claimed tests, 302 files.
- verify-quotes: rc=124. It ran 180 s in the foreground, moved to background, and my own "timeout 580" killed it with no verdict line printed. Not rerun; it needs a longer run or a different caller. Treat as NOT CHECKED.
- verify-mutation --base b4ce48ea49fb838d2a75999988086c60863b69d7 --head be12f5da...: rc=0, "verify:mutation PASS — all 12 new test(s) have a recorded mutation naming them." (it found both own_row_number_column.rs and fixtures.test.ts tests; this checks recorded mutations, it ran none).

Twin size at head 3d84a173 (range b4ce48ea...HEAD): 13 files changed, 757 insertions(+), 13 deletions(-). Numstat: KNOWN-LIMITATIONS 6/1; QUICKSTART 2/1; ADR-016 8/0; engine/README.md 5/3; engine/src/dataset.rs 95/4; engine/src/error.rs 12/4; engine/src/identity.rs 9/0; engine/tests/own_row_number_column.rs 449/0; fixtures.test.ts 16/0; kernel/tests/own_row_number_column_skp.rs 108/0; SKP-V0.md 4/0; protocol/skp/tests/data/v0-error-identity_unusable-own-row-number-column.json 9/0; protocol/skp/tests/fixtures.rs 34/0.

Not done: no tests, build or app run; no PR; no report file written; verify-quotes has no verdict (above). One slip: I issued a trivial echo call while waiting for the background notice; it ran nothing else.

No call was refused.

REPORT PATH: state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-words-worker-report.md

---

The custodian's note, not the worker's words: filed as it arrived, (3449 bytes, sha256 8bdc142a7ebddac8094f676dc7e6b48e90d22531c6ec82fa6fb2a9a08993f308); the line with the report's path is added by the custodian. The quote check had no verdict in the worker's run; the custodian ran it at the same head, and it passed: 167 checked, no error, exit code 0.
