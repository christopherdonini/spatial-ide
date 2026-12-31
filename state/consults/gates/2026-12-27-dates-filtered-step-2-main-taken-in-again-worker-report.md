MAIN TAKEN IN: 90238bb03fc025412d512ab7766905e6c13ac8e3; conflicts 0; of the piece's 13 files as before 12; KNOWN-LIMITATIONS.md as the sum of both yes; other files equal to main's 7609 of 7609; published yes

The 12 are all of the piece's files but KNOWN-LIMITATIONS.md, which changed as the sum of both, as step 3 expects.

**Step 1:** status empty; HEAD fe04b8eb164a9462cb5e3603ab21e2bf3b38c1f1; fetch rc 0; origin/main was 1619388fe171dc27381896306eed5713ac2cdbc1 itself; ancestor check rc 0.

**Step 2:** merge rc 0 (w-11-merge.log), "ort" strategy, KNOWN-LIMITATIONS.md auto-merged. Subject as ordered; trailer names Claude Sonnet 5.6; signed off by the signoff option, nothing typed.

**Step 3** (script w-12-merge-check.js, output w-13-merge-check.log, rc 0, "ALL: holds"):
- two parents, fe04b8eb164a9462cb5e3603ab21e2bf3b38c1f1 then 1619388fe171dc27381896306eed5713ac2cdbc1: yes
- merge base 875eae48301cd4057a6c2ba728810f48991da146: yes
- the piece has 13 files; the 12 besides KNOWN-LIMITATIONS.md byte for byte as at fe04b8eb1 (mode and blob id): yes, 12 of 12
- KNOWN-LIMITATIONS.md against fe04b8eb1: the same changed lines as main against the merge base, 3 added and 3 removed: yes
- KNOWN-LIMITATIONS.md against main: exactly the piece's own lines, 6 added and 5 removed: yes
- item numbers: 96 numbered lines, first 1, last 114, equal in the merge, main, the piece head and the merge base: yes
- every other file byte for byte main's: yes, 7609 of 7609

**Step 4:** verify-cites on KNOWN-LIMITATIONS.md, foreground with timeout 600, rc 0: "verify:cites PASS — every rooted (in-tree) path:line reference across 1 file(s) resolves." (byte-copied from w-14-cites.log)

**Step 5:** published by the publishing command alone, no force.

**Step 6:** no build, test or app run; status empty; local head equals remote head, 90238bb03fc025412d512ab7766905e6c13ac8e3.

**Departures:** none. Pull request 499 itself was not touched.

REPORT PATH: state/consults/gates/2026-12-27-dates-filtered-step-2-main-taken-in-again-worker-report.md

No call was refused.

---

**Filed by the custodian as the worker gave it.**
