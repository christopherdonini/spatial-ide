G-VI ROUND 2b: PUBLISHED 6b1d7342eae659adf74c8411cab99374ed422e2a; comments 2 of 2, comment lines only yes; mutation 0; cites 0; test-claims 0; fmt 0; floors held yes

**Start.** HEAD was ccd65386881ea70a5780a9ae2db1bd86e159f846 with an empty porcelain. Floor check: "/c above floor", "/d above floor".

**Step 1: the check's rule (paraphrase; scripts/plan/verify-mutation.mjs).**
- `findTestsInFile` finds the tests newly added in the diff.
- `hasMutationMention(name, texts)` takes the test's name and the changed test file's text (plus any changed preregistration). For each place the name occurs in a text, it takes the window `MUTATION_WINDOW` = 500 characters before the name and 500 after its end. It passes if the word "mutation" (case-insensitive, regex /mutation/i) appears anywhere in that window.
- So a comment passes if "RECORDED MUTATION" stands within 500 characters of the name, before or after it. The test's own `fn` line is the occurrence that counts.
- The tool only checks that a mutation is recorded by name. It runs nothing.

**Model layout.** The doc above `a_polygon_and_point_set_is_refused_in_the_humans_words` holds a `/// RECORDED MUTATION: …` paragraph, then `/// Observed over …`, then `#[test]`. I followed this: the block goes directly above `#[test]`.

**Step 1: the evidence list** (round-1 logs in D:/wt-data/gvi-build/w, head 3e4356bd5; the lines named are from that commit's numbering).
- Red against `every_other_set_that_mixes_kinds_follows_the_advisors_pattern`:
  - M-1 (`mixed_kinds_detail` back to its Old), w-24-m1.log: `test every_other_set_that_mixes_kinds_follows_the_advisors_pattern ... FAILED`; `thread 'every_other_set_that_mixes_kinds_follows_the_advisors_pattern' (57440) panicked at engine\tests\geometry_admission.rs:604:9:`
  - M-2 (kind nouns back to polygonal/point/line), w-25-m2.log: the same FAILED line; `thread 'every_other_set_that_mixes_kinds_follows_the_advisors_pattern' (14936) panicked at engine\tests\geometry_admission.rs:604:9:`
  - M-3 (names as the file writes them), w-26-m3.log: FAILED; `thread '…' (33396) panicked at engine\tests\geometry_admission.rs:604:9:`
  - M-4 (names in readable-set order), w-27-m4.log: FAILED; `thread '…' (6724) panicked at engine\tests\geometry_admission.rs:604:9:`
  - M-5 (no de-duplication), w-28-m5.log: FAILED; `thread '…' (67840) panicked at engine\tests\geometry_admission.rs:613:5:`
- Red against `a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words`:
  - M-1, w-24-m1.log: `test a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words ... FAILED`; `thread 'a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words' (66884) panicked at kernel\tests\mixed_kinds_open_refusal_skp.rs:79:5:`
  - M-2, w-25-m2.log: the same FAILED line; `thread '…' (12620) panicked at kernel\tests\mixed_kinds_open_refusal_skp.rs:79:5:`
  - M-3, M-4 and M-5 left the kernel test green (`kernel rc=0` in w-26, w-27 and w-28), so they are not in its comment.

**Step 2.** Script `D:/wt-data/gvi-build/w/w-60-comments.mjs` ran once; its log is w-61-comments.log, rc=0:
```
engine/tests/geometry_admission.rs: inserted at line 576; old sha256 7bbcb2cd5bb0b73f0537b2b18c592fef5b9a8ee96c5479a634e29f6b67a2221e; new sha256 1b7e08061423de52f62fcc787d161dd6d1b01289fc67d4c91b3cdb52b2a8f509
kernel/tests/mixed_kinds_open_refusal_skp.rs: inserted at line 68; old sha256 f8d374485bf2b39bdfa4c571f0f31cb26ee09aaa9ef6f8a56f6cf306126a94d5; new sha256 6cdd1bca37d554f137d5626761d4ab960b2241b20bc90c16790a311d0a0dc4fc
```
The script checks that every added line, with its leading spaces taken off, begins with `//`, and stops with exit 3 before writing otherwise. It uses an exact anchor found once per file, and removes no line. Its full text is in w-60-comments.mjs.

**Step 3.** `git diff --stat` (w-62-diff.log): 2 files, 11 insertions, 0 deletions. The diff:
```
@@ engine/tests/geometry_admission.rs (after "/// order. Each detail is asserted whole.")
+///
+/// RECORDED MUTATION (observed in the first round at 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5, under the form's §4.3):
+/// each of M-1 (`mixed_kinds_detail` back to its Old; log w-24-m1.log), M-2 (the kind nouns back to
+/// polygonal, point and line; w-25-m2.log), M-3 (names as the file writes them; w-26-m3.log), M-4
+/// (names in readable-set order; w-27-m4.log) and M-5 (no de-duplication; w-28-m5.log) failed
+/// `every_other_set_that_mixes_kinds_follows_the_advisors_pattern` by name, then was reverted.
 #[test]
@@ kernel/tests/mixed_kinds_open_refusal_skp.rs (above #[test])
+/// RECORDED MUTATION (observed in the first round at 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5, under the form's §4.3):
+/// each of M-1 (`mixed_kinds_detail` back to its Old; log w-24-m1.log) and M-2 (the kind nouns back
+/// to polygonal, point and line; w-25-m2.log) failed
+/// `a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words` by name, at its message assertion,
+/// then was reverted.
 #[test]
```
Commit **6b1d7342eae659adf74c8411cab99374ed422e2a**, made by `git commit -s -F w-63-msg.txt` with the message you gave plus the Co-Authored-By trailer.

**Step 4: the four checks, run once each, in order:**
- `timeout 600 node scripts/plan/verify-mutation.mjs --base 99ac127a2064990b634bd252e4bc71ea26da0b74 --head HEAD`: rc=0 (w-64-mutation.log), output whole:
```
  ok   engine/tests/geometry_admission.rs:420 — rust test "a_polygon_and_point_set_is_refused_in_the_humans_words"
  ok   engine/tests/geometry_admission.rs:557 — rust test "a_polygon_and_linestring_set_is_refused_in_the_humans_words"
  ok   engine/tests/geometry_admission.rs:583 — rust test "every_other_set_that_mixes_kinds_follows_the_advisors_pattern"
  ok   kernel/tests/mixed_kinds_open_refusal_skp.rs:74 — rust test "a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words"
verify:mutation PASS — all 4 new test(s) have a recorded mutation naming them.
rc=0
```
- `timeout 600 node scripts/plan/verify-cites.mjs`: rc=0 (w-65-cites.log): "verify:cites PASS — every rooted (in-tree) path:line reference across 6175 file(s) resolves."
- `timeout 600 node scripts/plan/verify-test-claims.mjs`: rc=0 (w-66-claims.log): "verify:test-claims PASS — all 1383 claimed test(s) across 396 file(s) exist or are planned, superseded or withdrawn".
- `PREFIX timeout 900 cargo fmt --all -- --check` in a shared hold (hold file m-21-hold.txt): rc=0 (w-67-fmt.log; the log's only line is `rc=0`).

**Step 5.** `git push -q origin cut/strings-g-vi-the-humans-wordings-from-block-vi` ran in its own call. `git rev-parse HEAD` and the `git ls-remote` hash are both 6b1d7342eae659adf74c8411cab99374ed422e2a. The remote now holds 3e4356bd5, ccd653868 and 6b1d7342e. The porcelain is empty. I did not touch the pull request.

**Points that could be read another way.**
- The engine comment's first line is about 118 columns, over the 100 the other lines keep. rustfmt does not reflow comments and the format check passed; I left it as written.
- Line 604 in the first round's M-5 log reads 613:5. That is the assertion outside the loop (the "each name counts once" case); the other mutations failed inside the loop. I put only the mutation names in the comment, not the line numbers.
- The ADV-2026-12-21-23 text was taken from your message, and I did not compare it with a filed copy. I did not touch the form's amendment, which is yours to write.

Model: Sonnet 5.5 as the harness note says, no override, no context handoff. Floor check at the end: "/c above floor", "/d above floor".

REPORT PATH: state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-worker-report-3.md

No call was refused.

---

*Custodian's filing note (2026-12-21): the G-VI build worker's report 3, whole as it arrived, its lines without the two-space indent the message frame adds. The worker a8acf5ebd963bdcfb, claude-sonnet-5-5 alone by the facts script taken after this report, its calls over its whole run from 2026-12-21T06:30:29Z to 2026-12-21T09:58:10Z; calls naming the main checkout by tool and way: {Bash|cwd:88}. It is the work of ADV-2026-12-21-23 item 2, published at 6b1d7342eae659adf74c8411cab99374ed422e2a; the reviewer's narrow read covers both commits of the second round. The last line of each log it names, read by the custodian: w-61-comments.log ends `rc=0`; w-64-mutation.log ends `rc=0`; w-65-cites.log ends `rc=0`; w-66-claims.log ends `rc=0`; w-67-fmt.log ends `rc=0`.*
