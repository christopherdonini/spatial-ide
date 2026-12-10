*Filed by the custodian: the hand-back of the reviewer's narrow read of A's merge of milestone 5's PR A's head, at 478d2222b947a9d73a23de238bc3d785ec96ce89 (ADV-2026-11-29-28 item 5; ADV-2026-11-30-01), read in D:/wt/a2save and at main d9f028b994029ada0790110c095986f5d9abf564 in the read checkout D:/wt/read-1130b. It is no gate verdict and takes no gate-log row. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-30T01:00:57Z and received at 2026-11-30T01:06:06Z (date -u). By the facts script, its records run from 2026-11-30T01:00:49Z to 2026-11-30T01:05:26Z, 49 on claude-opus-5-5; its calls: Bash 42, Grep 2, Read 8, SubagentHandback 1; 21 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 9871 bytes, sha256 5d59bda845ef819f0fa98dbb07ccebb55a464d6be7cd6edcc41782bc32181e24. Its words are the reviewer's.*

---

NARROW READ: A's merge at 478d2222: holds; places six only; joins from the sources; block equal; AF3a equal; AD1 AE2 A's yes; AF2 PR A's yes; findings 0 — cut/a-second-save-is-announced @ 478d2222b947a9d73a23de238bc3d785ec96ce89

I read the records at main d9f028b994029ada0790110c095986f5d9abf564, in D:/wt/read-1130b. Its `rev-parse HEAD` printed that id and its `status --porcelain` printed nothing. Command output below is marked verbatim. Everything else is paraphrase.

## Check 1: the start
- **Command:** `git -C D:/wt/a2save fetch -q origin; rev-parse origin/cut/a-second-save-is-announced HEAD HEAD^1 HEAD^2; merge-base HEAD^1 HEAD^2; status --porcelain`
- **Printed (verbatim):** `fetch=0`, `478d2222b947a9d73a23de238bc3d785ec96ce89` (twice), `38e9209db45d9b00063b2801381554d57f330fa7`, `84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5`, `d6c2daf69eb500027197945f5a4302f0508e0f69`, then nothing from status, `status_rc=0`.
- **Result:** all three conditions hold.

## Check 2: the places
- **Command:** `git -C D:/wt/a2save show --remerge-diff 478d2222…`, read whole. I then ran an awk count over the same output.
- **Hunks (verbatim):**
  - `hunk a/frontends/shell/MANUAL-WALKTHROUGH.md -2083,11 +2083,7`
  - `hunk a/frontends/shell/e2e/README.md -926,11 +926,7`
  - `hunk a/frontends/shell/e2e/conditions.mjs -2,29 +2,18`
  - `hunk a/frontends/shell/e2e/conditions.mjs -143,22 +132,13`
  - `hunk a/frontends/shell/e2e/conditions.mjs -208,11 +188,7`
- **Conflict regions (verbatim):** `conditions.mjs 4`, `README.md 1`, `MANUAL-WALKTHROUGH.md 1`.
- **What they are:**
  - conditions.mjs has four regions in three hunks: the header line, the step lines, step 1, and step 3's each-`.save-notice` check.
  - The README has one: the C-E2 entry.
  - The walkthrough has one: row AF3a.
  - These are the six places of Amendment 9 item 4 and Amendment 10, and there are no others.
  - `grep -c '^+'` printed 11, which is 3 `+++` headers and 8 added lines.
- **Files git took** (`git rev-parse` blob compare over `diff --name-only` against each parent):
  - Over the first parent, conditions-baseline.mjs is PR A's blob (M==P:y, A==B:y).
  - Over the second parent, the other 11 files are each A's blob (M==A:y, P==B:y).
- **Other output:** `git diff --check 38e9209d 478d2222` printed nothing (rc 0). `git grep` for conflict markers at 478d2222 under frontends/shell printed nothing.
- **Worker's report:** its conflict line ranges fall inside these hunks' old-side ranges, so they agree.

## Check 3: each hand-made line against its two sources
All comparisons are `node -e` byte compares over `git cat-file -p <commit>:<path>`. M is 478d2222, A is 38e9209d, P is 84de1443.

**conditions.mjs**
- **M:5 (header).** It is P:5 with `, with step 1b of A's second-save form` inserted before `):`. That span stands in A:5. Printed: `M5 == P5 with step1b insert: true`, `A5 tail: true`. No check (comment).
- **Step lines, M:12-20.**
  - M:12, :15, :16, :17, :18 and :20 equal P:12, :14, :15, :16, :17 and :19. All printed true.
  - M:14 (1b) equals A:14 (true).
  - M:13 is P:13 with `, the first ending with a time in brackets as `HH:MM:SS`, matched by pattern` inserted before `, and S-3 reads 1` (true). Its time-form words stand in A:13 (true). The only new words are `the first ending with`.
  - No check (comments).
- **Step 1 read, M:135-137.** M:135 and :136 (`saved` and `withheld` by `noticeText`) equal P:132 and :133. M:137 (wait by `isSavedLine`) equals A:135. All true.
  - The wait predicate is A's. Amendment 9 item 4 says P:134's `includes(saved)` would not match a timed line.
- **M:138 and :139** (top is a `.save-notice`, alert role) equal P:135-136 and A:136-137 (true). **M:141** (S-3 at 1) equals P:138 (true).
- **M:140, step 1's notices record.** Its conditions are `afterSave.saveNotices.length === 2 && isSavedLine(afterSave.saveNotices[0], saved) && afterSave.saveNotices[1] === withheld`:
  - `length === 2` comes from P:137 (JSON equality with the two-element `[saved, withheld]`);
  - `isSavedLine([0], saved)` comes from A:138;
  - `[1] === withheld` comes from P:137's second element.
  - It drops P:137's `[0] === saved` for A's time form and A:138's `length === 1` for PR A's two. **No check is added.**
- **M:181, :188, :189, :190** equal P:147, :154, :155, :156 (true). Git took them.
- **M:191, step 3's each-`.save-notice` record.** Its conditions are `open.saveNotices.length === 2 && open.saveNotices[0] === afterSecondSave.text && isSavedLine(open.saveNotices[0], saved) && open.saveNotices[1] === withheld`:
  - `length === 2` and `[1] === withheld` come from P:157;
  - `[0] === afterSecondSave.text` and `isSavedLine([0], saved)` come from A:188, where Amendment 7 item 2's class 9 stands.
  - **No check is added.**
- **Helpers.** `savedNoticeText` is gone in M, and grep at M finds no use of it. `noticeText` (M:80) is PR A's, and `isSavedLine` (M:87) is A's.
- **Amendment 9 item 4's line numbers.** It cites PR A's lines at 4caf319d. `git diff -U0 4caf319d 84de1443 -- conditions.mjs` printed one hunk, `@@ -19 +19 @@` (a comment), so its line numbers hold at 84de1443.
- Each join is PR A's ruled expectation with A's time form, as Amendment 9 item 4's bullets say.

**README C-E2 entry** (line 929 at A, P and M; split into sentences by node)
- Sentences M0 and M2-M4 each stand byte for byte in a source:
  - M0 in both;
  - M2 (step 1b) in A;
  - M3 (S-3 at 2, two `.save-notice` rows, each once) in P;
  - M4 (reopen, the save notices, "if any") in P.
- Only M1 is made by hand. All three share the prefix up to "the strip's top is a `.save-notice`" (true, true, true). M1's tail, verbatim:

  ` and the save notices are two: a first line that begins with the owner's saved notice and ends with a time in brackets as `HH:MM:SS` (matched by its form, never by a literal time), then the owner's withheld-mark notice; and S-3 at 1.`

- Where each claim stands:
  - "two" and the withheld notice: P's tail (`with the owner's saved notice, then its withheld-mark notice, and S-3 at 1.`);
  - the time form and its matching: A's tail;
  - S-3 at 1: P.
- **No claim stands in neither source.** Each claim matches the code at M:140-141.
- Other README lines: M vs A differs at 929, 931 and 933; M vs P at 916 and 929. Git took 931, 933 and 916.

## Check 4: E-A1's block
- **Command:** `git cat-file -p <c>:frontends/shell/e2e/conditions.mjs | awk '/^  \/\/ 1b\./{on=1} /^  \/\/ 2\. The write/{on=0} on' | sha256sum` at M and at A, cross-checked with `sed -n '143,173p'` at M and `sed -n '141,171p'` at A.
- **Printed:**
  - span `143-173` at M and `141-171` at A;
  - all four hashes `bafadedc8a3576d73ba23f4c8a84a3c8ec753927f971a7e128390a3a19f821eb` (verbatim);
  - the two anchors once each at M (count 2);
  - the last line ending in `\n`.
- **Result:** equal to Amendment 8 item 3's value and to the span at 38e9209d.

## Check 5: row AF3a
- **A's replacements.** `git diff d6c2daf6 65981cb7 -- frontends/shell/MANUAL-WALKTHROUGH.md` changes AF3a in two separate regions, with 366 unchanged characters between them.
  - Old1 = "the strip shows `The project was saved.`" and Old2 = "and then the line `The project was saved.`". I took these spans from the worker's report and checked them by node.
  - The News came out of 65981cb7's row by anchoring on the unchanged text. N1 = "the strip shows the saved line, which begins `The project was saved.` and ends with the time of the save in brackets," and N2 = "and then the saved line".
- **Each Old once.** Printed: Old1 in d6c2daf6 1, in P 1; Old2 in d6c2daf6 1, in P 1.
- **Applying them:**
  - to d6c2daf6's row gives 65981cb7's row, which equals 38e9209d's (true, true);
  - to P's row gives M's row (`P with both == M: true`, length 1662 each).
- **sha256 of M's row + LF:** `a8ae2e5e6b1547f6fafecb847810eb62b201788533ed5060310e1cd49c0d790e`, equal to Amendment 10 item 2's. The row has no CR.
- **ADV-2026-11-30-01 item 2's two sentences.** I read them by node from the ruling file's lines 18 and 22. Each stands once in M's row (counts 1 and 1).

## Check 6: the rows git took
- **Command:** node row-compare by `| <id> |` prefix across M, A, P and d6c2daf6.
- **Printed (verbatim):**
  - `AD1 n 1 1 1 1 M==A true M==P false A==B false P==B true`
  - `AE2 n 1 1 1 1 M==A true M==P false A==B false P==B true`
  - `AF2 n 1 1 1 1 M==A false M==P true A==B true P==B false`
- **Whole-file line differences:** M vs A at 2084 (AF2) and 2086 (AF3a); M vs P at 1998 (AC12, A's), 2030 (AD1), 2060 (AE2) and 2086.
- **Result:** AD1 and AE2 are A's, and AF2 is PR A's, byte for byte.

## Check 7: the two suites parse
- **Command:** in D:/wt/a2save/frontends/shell, `node --check e2e/conditions.mjs` and `node --check e2e/conditions-baseline.mjs`.
- **Printed (verbatim):** `conditions_rc=0`, `baseline_rc=0`.
- Afterwards HEAD was still 478d2222 and `status --porcelain` was empty.

## Findings
None: no Correctness, no Evidence and no Documentation finding. No hand-made line adds a check. No README claim stands in neither source. The block and AF3a hashes are equal.

On the worker's report (state/consults/2026-11-30-a-second-save-is-announced-merge-of-pr-a-head-84de1443-worker-report.md at d9f028b9): its places, joins, block span 143-173 and hash, AF3a Olds, AF3a hash and `node --check` results all agree with the checks above.

Note, not a finding (paraphrase): step 3 at M expects exactly two save notices after the second save, as Amendment 9 item 4's step 3 bullet orders. Whether the app gives two there is for the run at P, not for this read.

No file was written, and no git write was made beyond the fetch. Paths read: D:/wt/a2save at 478d2222; D:/wt/read-1130b/governance/forms/frontends/A-SECOND-SAVE-IS-ANNOUNCED-PREREGISTRATION.md (Amendments 8 to 11); the two rulings under D:/wt/read-1130b/state/directives/ named in the brief; the worker's report above.
