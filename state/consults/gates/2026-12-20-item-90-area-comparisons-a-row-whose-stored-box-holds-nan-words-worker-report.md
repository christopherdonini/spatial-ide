ITEM 90 WORDS: PUBLISHED e70f4ef32307f608c7cefd01faa2b5e866ac35e0; fences byte for byte yes; numstat KL 4/2, ADR 8/0; module docs //! only yes; ceilings held yes; fmt exit 0; cites exit 0

Step 1 (w-01-before.txt): HEAD 3987712cf8d3240a9fa472a9f8165ea7a40bbc07; status empty; fetch rc 0 and origin branch is the same hash; diff --quiet BASE origin/main on the two files rc 0; floor: /c above floor, /d above floor. The floor check was above floor at every boundary, after publish included.

Step 2: script is D:/wt-data/i90-words-1220/w-02-words.mjs (too long to inline; written by Write, run once). Its output is w-02-words.txt, exit 0. Each of fences A to E printed bytes and sha256 equal to the ruling's figures (A 4624, B 2417, C 2368, D 1117, E 2065 with 8 lines). KL item 90 was at line 638 and item 105 at line 643, and every structure check printed ok. Readback of KL (362084 bytes) and of the ADR (32184) equal to the built bytes. Fences A to D each present as a whole line, and E is the ADR's tail.
Diff --numstat before commit 1 was exactly KNOWN-LIMITATIONS.md 4/2 and the ADR 8/0.
Commit 7861444b382df6f6abe86dae14cffab1cbd6713a: "docs: item 90's words for KNOWN-LIMITATIONS items 90 and 105 and ADR-021's Note, the advisor's (ADV-2026-12-20-14) (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)".

Step 3: I read each test of both files (names, doc comments, bodies in part) before naming it. Commit e70f4ef32307f608c7cefd01faa2b5e866ac35e0: "docs: engine, kernel: the two NaN-box test files' module docs name the tests they hold (item-90-area-comparisons-a-row-whose-stored-box-holds-nan)". Its whole diff (also w-06-diff2.txt):
```
--- engine/tests/nan_box_area_rows.rs (@@ -4,2 +4,5 @@)
-//! `NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 4: E1 to E5, the rows a
-//! stream with an area delivers over files whose stored boxes hold NaN.
+//! `NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 4: E1 to E9, the rows a
+//! stream with an area delivers over files whose stored boxes hold NaN. E1 and E2 hold NaN as a
+//! stored smallest x and y, E3 as a stored largest value, E4 and E5 put a filter on a float column
+//! without and with NaN under an area, E6 to E8 use areas that every stored value that is a number
+//! meets its side of (E8 under E4's filter), and E9 uses areas that lie over one row group.
--- kernel/tests/nan_box_area_rows_skp.rs (@@ -4 +4 @@ and @@ -6 +6,3 @@)
-//! K1 to K3 of `NAN-...-PREREGISTRATION.md` (section 4): the rows
+//! K1 to K5 of `NAN-...-PREREGISTRATION.md` (section 4): the rows
-//! export carries through `publish_unguarded`, over a file whose stored boxes hold NaN.
+//! export carries through `publish_unguarded`, over a file whose stored boxes hold NaN. K1 to K3 use
+//! an area beside both NaN rows (K3 the whole dataset, with no area); K4 and K5 repeat K1 and K2
+//! with an area that every stored value that is a number meets its side of.
```
(The kernel line 4 and 6 are abbreviated here with "..." only for width; the exact diff is in w-06-diff2.txt.)
Check script w-05-check.mjs, output w-07-check.txt, exit 0: changed lines 13, 0 not starting with //!; files are exactly the two test files.

Numstat BASE...HEAD: KL 4/2 (ceiling 12), ADR 8/0 (ceiling 10), engine/src/stream.rs 372/17, engine/src/trace.rs 5/0, engine/tests/nan_box_area_rows.rs 760/0, kernel/RESULTS.md 43/0, kernel/tests/nan_box_area_cost.rs 248/0, kernel/tests/nan_box_area_rows_skp.rs 431/0. The engine test file went from 757 to 760 added lines (800 ceiling held); the kernel one from 429 to 431 (600 held).

Step 4: fmt --check exit 0 (w-09-fmt.txt); verify-cites exit 0, PASS across 6086 files (w-10-cites.txt, 310 loose advisories, none from my files).
Step 5: push rc 0; ls-remote shows e70f4ef32307f608c7cefd01faa2b5e866ac35e0 on the branch; status --porcelain empty.

Files I wrote in D:/wt-data/i90-words-1220: w-01-before.txt, w-02-words.mjs, w-02-words.txt, w-03-msg1.txt, w-04-msg2.txt, w-05-check.mjs, w-06-diff2.txt, w-07-check.txt, w-08-numstat.txt, w-09-fmt.txt, w-10-cites.txt, ruling-copy.txt (a copy of the ruling, not named w-NN). Edited in WT: KNOWN-LIMITATIONS.md, the ADR, and the two test files.

Departures and readings:
- My first commit attempt failed (git -C resolved the relative message path), so nothing was committed; rerun with absolute path worked. I wrote w-03-msg1.txt by printf in that first call, and my later Write of it was rejected as unread, so the printf version stands; its content was displayed and matches the ordered message.
- Module-doc prose is mine; I described K3 as "the whole dataset, with no area" and E8 as under E4's filter, read from the test doc comments.
- The ceilings "757 of 800" and "429 of 600" read as the file line counts; the new counts are 760 and 431.
- Lines 12 to 17 of the kernel doc and 12 to 16 of the engine doc were left as they were; they stay true.

No call was refused.

---

*Custodian's filing note (2026-12-20): the words worker's hand-back, whole as it arrived, its lines without the two-space indent the message frame adds (4953 bytes, sha256 e0642231eaaee472b6d295ab75497dedb6e6e7a63005474cfcc15146e82f6e86). Worker a89fe54491fc7e85f, claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T13:24:18Z to 2026-12-20T13:27:48Z; the main checkout appears only as the recorded starting folder of 11 Bash calls, the shell's own. Checked by the custodian, each printed passed: the branch at e70f4ef32307f608c7cefd01faa2b5e866ac35e0 here and on the remote, the worktree clean; two new commits on 3987712cf8d3240a9fa472a9f8165ea7a40bbc07, 7861444b382df6f6abe86dae14cffab1cbd6713a and e70f4ef32307f608c7cefd01faa2b5e866ac35e0, with the subjects the brief ordered; main has not changed KNOWN-LIMITATIONS.md or ADR-021 since the merge base cb861719c4c6825e0b8808fe700f181a13b47e73; commit 1 holds those two files alone, 4 lines added and 2 removed and 8 added; KNOWN-LIMITATIONS.md at commit 1 equals the file at the merge base with fence A as item 90's body line, fence B after item 90's comment line, fence C as item 105's body line and fence D after item 105's comment line, byte for byte, the fences taken from the ruling as filed, `state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-14-item-90s-r6-taken-as-run-the-words-for-known-limitations-90-and-105-and-the-adr-021-note-in-five-fences.md`; the ADR at commit 1 equals the file at the merge base with fence E appended, byte for byte; commit 2 changes the two test files alone and every line it changes is a `//!` line; the numstat against the merge base: KNOWN-LIMITATIONS.md 4/2 of 12; docs/adr/ADR-021-row-filter-on-viewport-query.md 8/0 of 10; engine/src/stream.rs 372/17 of 450; engine/src/trace.rs 5/0 of 12; engine/tests/nan_box_area_rows.rs 760/0 of 800; kernel/RESULTS.md 43/0 of 120; kernel/tests/nan_box_area_cost.rs 248/0 of 500; kernel/tests/nan_box_area_rows_skp.rs 431/0 of 600. The worker's first commit attempt failed before anything was committed, and its later Write of a message file was answered as not read; the brief counts neither as a refusal. The report gives commit 2's difference with two of the kernel file's lines shortened for width; the difference whole, by `git show --format= -U0 e70f4ef32307f608c7cefd01faa2b5e866ac35e0`, follows.*

```text
diff --git a/engine/tests/nan_box_area_rows.rs b/engine/tests/nan_box_area_rows.rs
index e30e2f5c4..50f22b73f 100644
--- a/engine/tests/nan_box_area_rows.rs
+++ b/engine/tests/nan_box_area_rows.rs
@@ -4,2 +4,5 @@
-//! `NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 4: E1 to E5, the rows a
-//! stream with an area delivers over files whose stored boxes hold NaN.
+//! `NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`, section 4: E1 to E9, the rows a
+//! stream with an area delivers over files whose stored boxes hold NaN. E1 and E2 hold NaN as a
+//! stored smallest x and y, E3 as a stored largest value, E4 and E5 put a filter on a float column
+//! without and with NaN under an area, E6 to E8 use areas that every stored value that is a number
+//! meets its side of (E8 under E4's filter), and E9 uses areas that lie over one row group.
diff --git a/kernel/tests/nan_box_area_rows_skp.rs b/kernel/tests/nan_box_area_rows_skp.rs
index a50810d45..3edbb73a5 100644
--- a/kernel/tests/nan_box_area_rows_skp.rs
+++ b/kernel/tests/nan_box_area_rows_skp.rs
@@ -4 +4 @@
-//! K1 to K3 of `NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md` (section 4): the rows
+//! K1 to K5 of `NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md` (section 4): the rows
@@ -6 +6,3 @@
-//! export carries through `publish_unguarded`, over a file whose stored boxes hold NaN.
+//! export carries through `publish_unguarded`, over a file whose stored boxes hold NaN. K1 to K3 use
+//! an area beside both NaN rows (K3 the whole dataset, with no area); K4 and K5 repeat K1 and K2
+//! with an area that every stored value that is a number meets its side of.
```
