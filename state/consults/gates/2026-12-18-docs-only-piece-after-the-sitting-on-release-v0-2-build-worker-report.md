DOCS-ONLY: STOPPED: step 2, the first `check` run failed on a parse error in my own script (the row-scope format-string reader). Step 1 also found that KNOWN-LIMITATIONS.md's item numbers do not ascend at T, so the form's ascending assertion cannot hold as written. Nothing was written, committed or pushed.

**Before the worktree**
- `git -C C:/dev/spatial-ide fetch -q origin` gave rc=0.
- `rev-parse origin/release/v0.2` printed 7f366ca6c2423c1c96e935acf405cc5b39f17f74.
- `git -C D:/wt/read-main-3a41f4e3 rev-parse HEAD` printed 3a41f4e3c49b03d19f18aca5964bd1f9dba2a42a.
- The worktree command printed "Preparing worktree (new branch 'cut/docs-only-piece-after-the-sitting-on-release-v0-2')" and the checkout progress. It ended "HEAD is now at 7f366ca6c Merge pull request #449 from <owner>/cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2", rc=0.
- Both mkdir calls gave rc=0.

**Stop 1: the list does not ascend at T, and did not before any edit**
- Items 29, 42, 44 and 85 stand in Part A, before the middle heading. Items 17 to 88 stand after it.
- The numbers read 1..16, 29, 42, 44, 85, then 17..28, 30..41, 45..47, 51..62, 64..77, 88. The first break is item 17 at line 247.
- Each part ascends on its own. Item 88 (a new item from d6a661226, ADV-2026-12-18-13) is the last item at T. Appending 91 to 98 at the file's end after item 88 would keep each part ascending, and no item at T is numbered 91 or more.
- Amendment 1 item 3 asks for "ascend from first to last". That is false at T before any edit, so I did not choose a reading. The question for the advisor is whether the assertion means each part, or the stop condition only (no 91 to 98 placed before a lower number).
- My script prints both readings and fails on the literal one.

**Stop 2: script error**
- The reader of the format string in publish.rs required every line of the string to start with a quote. The continuation line `(xmin {}, ...` has none.
- The brief says to stop after a failed run and not edit the script, so I stopped. The error is mine, not a finding about publish.rs.
- No quoted span of ADV-2026-12-17-49 item 4 was compared with the code. The file reads, on its lines 145 and 146:
```
                "row scope: the map's extent when Export interactive map… was clicked \
                 (xmin {}, ymin {}, xmax {}, ymax {}) — not the whole file",
```
- A reader that strips the backslash and the next line's leading blanks would give "…was clicked (xmin…". That has not been run.

**The inventory script**
It is whole at D:/wt-data/docsonly-1218/w/w-01-inventory.mjs. It reads the three files at T, hashes them against the form's figures, writes the git log to w-01-gitlog.txt, and lists the item numbers.

**The inventory log (w-01-inventory.log)**
```
README.md: T lines 123 bytes 7800 sha256 0fab409de34bd3fa0b900b8e9634a5cc565f886177cb2d7ce50690da1661ce73
README.md: form (1f83f811) lines 123 bytes 7800 sha256 0fab409de34bd3fa0b900b8e9634a5cc565f886177cb2d7ce50690da1661ce73
README.md: equal
QUICKSTART.md: T lines 134 bytes 9928 sha256 2116f7895eb240c020f4002ba4caf0718011e7dabd2cc3cd4954ae3f7e11caeb
QUICKSTART.md: form (1f83f811) lines 134 bytes 9928 sha256 2116f7895eb240c020f4002ba4caf0718011e7dabd2cc3cd4954ae3f7e11caeb
QUICKSTART.md: equal
KNOWN-LIMITATIONS.md: T lines 583 bytes 283241 sha256 0268dd578aa147a2a0f754527f2cc11f50357baf790c3edfad75342fe773546a
KNOWN-LIMITATIONS.md: form (1f83f811) lines 579 bytes 278865 sha256 13cbc3a7704c167e887f06acf755c38ca7b95a35307e232dd5b0de489c5a81d9
KNOWN-LIMITATIONS.md: differs
git log written to w-01-gitlog.txt, 1 commit(s), status 0
list items: 74; first 1 (line 14); last 88 (line 581)
numbers: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,29,42,44,85,17,18,19,20,21,22,23,24,25,26,27,28,30,31,32,33,34,35,36,37,38,39,40,41,45,46,47,51,52,53,54,55,56,57,58,59,60,61,62,64,65,66,67,68,69,70,71,72,73,74,75,76,77,88
not ascending at line 247
items ascend: no
rc=0
```
- w-01-gitlog.txt holds one commit: d6a661226 "fix: N2 on release/v0.2, the ask's line in the sitting script's words and its rare case as item 88 (ADV-2026-12-18-13)".
- That commit moved KNOWN-LIMITATIONS.md off the form's base (the form says PR 440 changed item 51).
- README.md and QUICKSTART.md are the form's bases.

**The apply script**
- It is D:/wt-data/docsonly-1218/w/w-02-apply.mjs, a copy of m-02-map.mjs changed with the file tools. The diff against m-02 is whole at D:/wt-data/docsonly-1218/w/w-02-apply-diff.txt (360 lines, 24018 bytes).
- It reads the fences from D:/wt/read-main-3a41f4e3/state/ and the three files from D:/wt/docsonly. It asserts those files equal commit T's bytes, takes `check` or `write`, and adds the 12 comment fences of ADV-52 item 1.
- It also adds the consult's second "Comment" fence for item 2, the published-string check for item 4, the placement of item 3, and the ascent line after each K edit. In write mode it refuses to write if any failure is recorded.

**The `check` run**
The log is D:/wt-data/docsonly-1218/w/w-03-check.log, 41 lines. It reaches all the compositions, then fails:
```
file:///D:/wt-data/docsonly-1218/w/w-02-apply.mjs:245
    if (!l.startsWith('"')) throw new Error("format string shape at " + (i + 1));
Error: format string shape at 146
Node.js v24.18.1
rc=1
```
- Before the error, every composition reached its expected figure: R1, R2, R3 and K1 (hash 8a29d5a8eb9d…). KMID has sha256 d602bd1e…, I93 214a95e4…, I94 fb9d04c2…, I98 e6673984…, and Q is 159 lines with sha256 c6962f20…, equal to the form.
- The ten sentences are 867 bytes with the expected sha256.
- No result file was written and no `write` run was made.

**Checks of steps 3 and 4, and the commit:** none were run.
- No numstat was taken, because there is no diff.
- No cites run: verify-cites was not run, because no file changed.
- `git -C D:/wt/docsonly status --porcelain` printed nothing.
- The branch cut/docs-only-piece-after-the-sitting-on-release-v0-2 sits at T, unpushed.
- No ls-remote was made.

**Disk floors:** at both df checks (before step 1, and at the end) C: was above the floor and D: was above the floor.

**Files read**
- The form and the edit map (both whole).
- ADV-2026-12-17-52 (whole).
- m-02-map.mjs (whole).
- The N49 ruling's lines 48 to 64, N36's lines 84 to 110, and the consult draft's lines 120 to 140 with its headings.
- The T file's KNOWN-LIMITATIONS.md at lines 1 to 12, 72 to 83, 120 to 131, 168 to 176, 221 to 245, 538 to 545 and 574 to 583, plus the item-heading index.
- frontends/shell/src-tauri/src/publish.rs at row_scope_sentence.

**Needed and not given:** none.

**Departures from the brief**
- I ran `check` before the diff file was saved to its final name. The diff file was saved first, in the same command, so it matches the script as run.
- I did not run a second script after the failure.

**For the successor:** reading the continuation lines of the Rust string needs a rule that only the first line carries the opening quote. The ruling on the ascending assertion has to come first.

REPORT PATH: state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-worker-report.md

No call was refused.
