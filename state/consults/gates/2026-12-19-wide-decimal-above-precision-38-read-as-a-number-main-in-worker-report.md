WD MAIN-IN AT 1965b2bd: PUBLISHED b8d4db809f5e26c379484ee7befe1bb77df3fccf; tree T yes; conflicts none; cite check exit 0

Step 1 (w-01-entry.txt): HEAD = A; porcelain empty; branch = cut/wide-decimal-above-precision-38-read-as-a-number; ls-remote = A; fetch rc=0; origin/main = M; merge-base = B (4f0a6c61...); merge-tree = T (0d1bd0ca...), alone.
Step 2: merge rc=0, output "Automatic merge went well; stopped before committing as requested". Checks (w-03-check.txt): write-tree printed T, rc=0; lock-file diff printed nothing, rc=0. Commit rc=0.
Merge commit lines:
b8d4db809f5e26c379484ee7befe1bb77df3fccf
1965b2bd50e278b800fb8111a4bbf4ad08fbe0e4
13e7165bc9f6d6cb47efb9e452f323baa32e9734
0d1bd0cadb4888cb197c8a3e28ef8fab98d5a0aa
Cite check (w-04-cites.txt): exit 0. Last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5979 file(s) resolves. (310 loose reference(s) advised above.)"
Publish: push rc=0. ls-remote: b8d4db809f5e26c379484ee7befe1bb77df3fccf refs/heads/cut/wide-decimal-above-precision-38-read-as-a-number. Porcelain after: empty.
Floors: C: above the floor and D: above the floor, at both df checks (the start check ran with step 1; the end check after the publish).
Files written in D:/wt-data/wd-mainin-1219/w: w-00-df.txt, w-01-entry.txt, w-02-merge.txt, w-03-check.txt, w-04-cites.txt, f-msg-merge.txt. Read: those, plus git output and verify-cites.mjs run.
Departures: (1) I wrote no report file at the REPORT PATH, per the standing no-report-files rule; this message is the report. (2) w-00-df.txt is an extra file holding the start df reading. (3) The start df check ran in the same call as step 1.

No call was refused.

---

*Custodian's filing note (2026-12-19): the worker's hand-back above is whole, as it arrived (1677 bytes, sha256 f1d615e33137909669f2b228cdb2efb84b800c7197fda856d83d22692eab6f53); claude-sonnet-5-5 alone by the facts script, its calls on the main checkout by working folder only. The branch's head, its two parents and its tree read by git as the report gives them; its cite-check log read for its last two lines, a pass and rc=0.*
