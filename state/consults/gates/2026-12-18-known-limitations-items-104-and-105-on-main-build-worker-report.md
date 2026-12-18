KL104-105 MAIN: PUBLISHED d68d259bb8c7cf0028039a6ea01686655aed1447; base b28069f21b3bf3b8dd151f3ce2c4311b8e788ec5; KNOWN-LIMITATIONS +10/-0; files 1; head figures equal; 104 lines 1; 105 lines 1; commits 1; cites exit 0

- Fetch done. M = b28069f21b3bf3b8dd151f3ce2c4311b8e788ec5.
- Base script w-01-base.sh (log w-01.log, whole):
```
form-rc=0
8dff6fbe267f6eb15b8c4d461d4991e6a392639b79fec8057246a80adb617388
base equal
/d above the floor
/c above the floor
rc=0
```
- Worktree command: the tail of its output ends "HEAD is now at b28069f21 docs: the wide-decimal P0 run on main stopped, its report filed; ADV-2026-12-18-53 filed; the ledger's line on the run's log; a finding and its node; a prefix; ledger 1218zzi".
- Apply script: D:/wt-data/km-1218/w/w-02-apply.mjs. It is not pasted whole here (about 100 lines); the custodian can read it from that path. Its logic is as the brief gave it. Two points beyond the brief: the fences are split on lines that are exactly four backticks, with `text` on the opener; the heading match uses the em dash as \u2014.
- check log (w-03-check.log): all 25 comparisons printed "equal", then "ALL equal" and rc=0. Fence A, fence B, base and head figures each match the form's. The comment is line 241, and only empty lines stand between it and heading line 243.
- write log (w-04-write.log): the same comparisons plus "re-read base is base bytes ... equal". Last lines: head lines 642, head bytes 346473, head sha256 0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1, all "equal", then "ALL equal" and rc=0.
- Step 2 (w-05-checks.sh, log w-06-checks.log, rc=0, run by script after the write):
  - numstat gives `10	0	KNOWN-LIMITATIONS.md` and nothing else.
  - The written file, read again from disk, has 642 lines, 346473 bytes and the head sha256, each "equal".
  - n104 is 1 and n105 is 1, each "equal".
- Step 3: `node D:/wt/km-main/scripts/plan/verify-cites.mjs`, log w-07-cites.log, rc=0. Last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5927 file(s) resolves. (310 loose reference(s) advised above.)"
- Step 5 (w-09-post.sh, log w-10-post.log, rc=0): commit-rc=0. `diff --numstat M...HEAD` gives `10	0	KNOWN-LIMITATIONS.md`. `rev-list --count M..HEAD` gives 1.
- Publish: the push ran alone and succeeded. ls-remote gives `d68d259bb8c7cf0028039a6ea01686655aed1447	refs/heads/cut/known-limitations-items-104-and-105-on-main`. `status --porcelain` printed nothing. No PR and no gh call.
- Floors: at the first df check, D: above the floor and C: above the floor. At the end, D: above the floor and C: above the floor.
- Files read: the form (governance/forms/root/KNOWN-LIMITATIONS-ITEMS-104-AND-105-ON-MAIN-PREREGISTRATION.md) in D:/wt/km-main. The ruling was copied with cp to D:/wt-data/km-1218/w/ruling.md and read only by the script. The base KNOWN-LIMITATIONS.md was read only by the script.
- Paths needed and not given: none.
- Departures from the brief or the form: none. One small point: the first df call in the brief's earlier step was a mkdir plus a throwaway awk before the base script, which did the real floor check.

REPORT PATH: state/consults/gates/2026-12-18-known-limitations-items-104-and-105-on-main-build-worker-report.md

No call was refused.
