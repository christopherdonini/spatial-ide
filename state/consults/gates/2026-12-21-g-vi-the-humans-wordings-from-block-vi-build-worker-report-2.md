G-VI ROUND 2: STOPPED at step 4 (verify-mutation exit 1; not published); places 3 of 3; byte check A2 EQUAL B2 EQUAL; cites 0; mutation 1; test-claims 0; fmt not run (stopped before it); floors held yes

**Start.** HEAD was 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5 with an empty porcelain. Floor check: "/c above floor", "/d above floor". The ruling ADV-2026-12-21-22 was read whole at c92ba27c2bb08a7d6c4f65610878c7b034185439 by `git show`. I did not separately read the form's Amendment 1 or the architect's gate report. The F-B line was taken verbatim from your message.

**Step 1.** Script `D:/wt-data/gvi-build/w/w-50-fix.mjs`, run once; log `w-51-fix.log`, rc=0. Every OLD was found exactly once, so nothing stopped it. Its output:
```
frontends/shell/MANUAL-WALKTHROUGH.md line 1774 old sha256 662a09b472b90e884d16cf8d720c6dc92acbda7b9ba950de7904502d8a7327fe new sha256 d4c8b6997d341e6e9d3c1f51721095daea33f768f2ce1e8bc6dd410c9f98a10e
KNOWN-LIMITATIONS.md line 419 old sha256 90c0239cbac2bfac1f9113f98206cbd101fd78ce51f424f3775a731ea0d07d28 new sha256 da8e9732f2ba0a2ffeff5e7e3eb15d2ba8e038689d5447b28da55b3b6bc9b274
engine/tests/geometry_admission.rs line 555 old sha256 (line added) new sha256 1f6b873e86f78b053a2fd4d3dfaf63d19a07132088fedb946f1de60d78c98003
places changed: 3
```
In the test file the new line sits right after the `Renamed by G-VI` line, which is the nearest one above the `fn a_polygon_and_linestring_set_is_refused_in_the_humans_words` line.

**Step 2.** The diff (w-52-diff.log) is 3 files, 3 insertions, 2 deletions, as predicted:
- KNOWN-LIMITATIONS.md: the one comment line under item 31, with the path replaced once.
- frontends/shell/MANUAL-WALKTHROUGH.md: the dated-note line, with the path replaced once.
- engine/tests/geometry_admission.rs:
```
 /// Renamed by G-VI; the record above names the test as it then stood.
+/// The mutation it records was on `MIXED_KINDS_SPAN`, which G-VI removed; this test no longer holds a polygonal-and-point set.
 #[test]
 fn a_polygon_and_linestring_set_is_refused_in_the_humans_words() {
```
Commit **ccd65386881ea70a5780a9ae2db1bd86e159f846**, created with `git commit -s -F w-53-msg.txt`. The message is the one you gave plus the Co-Authored-By trailer. The porcelain is empty and the commit is local only.

**Step 3.** The script `w-54-bytecheck2.mjs` is new and was run once; log `w-55-bytecheck2.log`, rc=0. It reads fences A2 and B2 from the ruling at c92ba27c via `git show`. Each line is printed from its comparison:
```
EQUAL  fence A2 as filed vs its stated lines/bytes/sha256: got 1 line, 1645B, sha a975ca217eed88e68fa9d647e0e64c90b09b385d1bbb2ee1eaf1aadb8a2f863f; stated 1 line, 1645B, a975ca217eed88e68fa9d647e0e64c90b09b385d1bbb2ee1eaf1aadb8a2f863f
EQUAL  fence B2 as filed vs its stated lines/bytes/sha256: got 1 line, 824B, sha 3270564b6f84e6b29bc22b1237937e82cfaf6c1f887ddeb42bbfe0896933f4c6; stated 1 line, 824B, 3270564b6f84e6b29bc22b1237937e82cfaf6c1f887ddeb42bbfe0896933f4c6
EQUAL  dated note (date slot 2026-12-21 excepted) vs fence A2: got 1644B want 1644B
EQUAL  item 31's comment span vs fence B2 (found 1 time): got 823B want 823B
```
The 1644 and 823 byte counts are without the last line feed, matching the 1645 and 824 that the ruling states with it.

**Step 4.**
- `timeout 600 node scripts/plan/verify-cites.mjs`: rc=0 ("verify:cites PASS — every rooted (in-tree) path:line reference across 6175 file(s) resolves"); log `w-56-cites.log`.
- `timeout 600 node scripts/plan/verify-test-claims.mjs`: rc=0 ("verify:test-claims PASS — all 1383 claimed test(s) across 396 file(s) exist or are planned, superseded or withdrawn"); log `w-58-claims.log`.
- `timeout 600 node scripts/plan/verify-mutation.mjs --base 99ac127a2064990b634bd252e4bc71ea26da0b74 --head HEAD`: **rc=1**; log `w-57-mutation.log`, whole output below. This stops the work.
```
  ok   engine/tests/geometry_admission.rs:420 — rust test "a_polygon_and_point_set_is_refused_in_the_humans_words"
  ok   engine/tests/geometry_admission.rs:557 — rust test "a_polygon_and_linestring_set_is_refused_in_the_humans_words"
  MISS engine/tests/geometry_admission.rs:577 — rust test "every_other_set_that_mixes_kinds_follows_the_advisors_pattern"
  MISS kernel/tests/mixed_kinds_open_refusal_skp.rs:69 — rust test "a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words"
verify:mutation FAIL — 2 of 4 new test(s) have no recorded mutation naming them.
rc=1
```
- The format check (`cargo fmt --all -- --check` in a hold) was **not run**: the brief stops the work before publishing on any exit other than 0, and I stopped at the mutation check. This commit's only change to Rust is one added doc-comment line.

**Reading of the failure (mine, for the advisor).** The tool says that two of the four new tests have no recorded mutation naming them. These are the two added by the round-1 commit 3e4356bd5, not by this commit: `every_other_set_that_mixes_kinds_follows_the_advisors_pattern` and `a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words`. Their mutations were observed in round 1 (M-1 to M-5 for the first, M-1 and M-2 for the second; logs w-24 to w-28 in D:/wt-data/gvi-build/w), but the tests carry no RECORDED MUTATION doc, and the form's §4.3 asked only for observations in the report. This commit does not change either test. Whether the ruling wants a RECORDED MUTATION doc on those two tests, or this exit is accepted, is for the advisor. I did not edit the check, add docs or publish.

**Step 5 not done.** Nothing was pushed in this round. The remote branch still holds 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5 from round 1, and the local branch is one commit ahead. The pull request was not touched.

**Floor check at the end.** "/c above floor", "/d above floor".

REPORT PATH: state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-worker-report-2.md

No call was refused.

---

*Custodian's filing note (2026-12-21): the G-VI build worker's report 2, whole as it arrived, its lines without the two-space indent the message frame adds. The worker a8acf5ebd963bdcfb, claude-sonnet-5-5 alone by the facts script taken after this report, its calls over its whole run from 2026-12-21T06:30:29Z to 2026-12-21T09:51:29Z; calls naming the main checkout by tool and way: {Bash|cwd:78}. It stopped at the mutation check; ADV-2026-12-21-23 (`state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-23-strings-group-g-vi-the-second-rounds-stop-at-the-mutation-check.md`) rules the stop, and the form takes Amendment 2. The last line of each log it names, read by the custodian: w-51-fix.log ends `rc=0`; w-55-bytecheck2.log ends `rc=0`; w-56-cites.log ends `rc=0`; w-57-mutation.log ends `rc=1`; w-58-claims.log ends `rc=0`.*
