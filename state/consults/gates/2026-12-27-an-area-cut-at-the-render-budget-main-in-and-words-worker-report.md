CUT-AREA REPAIR, MAIN IN AND WORDS: merge commit df5720648588, words commit bbfaf4019b5a; conflicts 0; the piece's nine files unchanged by the merge yes; check WORDS-OK; code lines changed 0; tsc 0; published yes

Numstat of main cd40012265f1 to the merge commit, and of base dc6e70c7d13d to 1966876bff4e. The two outputs are identical (diff exit 0):
- 26/0 frontends/shell/src/canvas/WorkingCanvas.test.ts
- 54/23 frontends/shell/src/canvas/WorkingCanvas.tsx
- 13/0 frontends/shell/src/canvas/limits.ts
- 7/0 frontends/shell/src/diagnostics/renderTrace.ts
- 507/0 frontends/shell/src/residency/candidateArmSession.cutArea.test.tsx
- 27/8 frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx
- 8/17 frontends/shell/src/residency/candidateArmSession.ts
- 1/0 governance/forms/frontends/A-TILE-WHOSE-STREAM-FAILED-PART-WAY-IS-ASKED-FOR-AGAIN-PREREGISTRATION.md
- 1/0 governance/forms/frontends/AFTER-A-CANCEL-A-MOVE-FILLS-THE-VIEW-FULL-PREREGISTRATION.md

Words commit: ADR-028 4/0, MANUAL-WALKTHROUGH.md 1/1, WorkingCanvas.tsx 4/4, so 14 lines added plus removed (limit 24). The texts laid are the files c1 to c3, note.txt and k3.txt.

Checks:
- floor.sh exit 0; start HEAD, branch and empty status as the brief gives them.
- check.mjs exit 0, ends WORDS-OK, every line ok.
- verify-cites exit 0 (PASS, with loose references only advised).
- verify-quotes on ADR-028 exit 0 (PASS, 1 checked, 1 verified).
- verify-quotes on the form exit 0 (PASS, 0 checked, so it verified no quote there).
- verify-test-claims exit 0 (PASS, 1506 claims across 445 files).
- tsc exit 0, empty log.
- No comparison with read-main was needed. No suite, build, app or hold was run.
- Status empty before the push; push exit reported no error, 1966876bf to bbfaf4019.

Pre-gate self-check: no cross-module code and no new item, so no caller grep. The claims above rest on the runs named; logs are in D:/wt-data/cutarea-words-1227/out. No program message changed. I did not observe in the app what the K3 addition describes; its words are as ruled. No test was required or run.

Model: claude-sonnet-5-6, no override; the trailers match. No handoff received or produced.

Departures: the harness moved the step 6 call to the background at 180 s although its timeout was 600000; I waited for its notice and read my own logs only, and ran tsc while it was still running. I ran tsc as `npx --no-install tsc --noEmit`, so that nothing could be installed.

REPORT PATH: state/consults/gates/2026-12-27-an-area-cut-at-the-render-budget-main-in-and-words-worker-report.md

No call was refused.

---

**Filed by the custodian as the worker gave it, unchanged. The custodian ran the check of the ruled texts again at the commit: it ends WORDS-OK.**
