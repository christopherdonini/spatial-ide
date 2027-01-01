THE RECOVERY SUITE at ddbb59999: 5 of 5 steps passed, exit 0; window lost no.

`node e2e/recover.mjs`, whole, once: start 19:05:42Z, end 19:08:14Z (date -u, 2027-01-01).
- [RUN-1] PASS (15432ms)
- [RECOVER] PASS (15493ms)
- [DISCARD] PASS (18401ms)
- [A1] PASS (59251ms)
- [A2] PASS (39721ms)

Log: D:/wt-data/ed-build-0101/runs84/logs/recover.log (and h4-hold.log beside it).

**Proof of the compile:** warm-up 19:03:26Z to 19:05:35Z, exit 0. Program time 18:47:44.180Z before (the K1 program), 19:05:20.083Z after, inside the warm-up. The list of files written names spatial-ide-shell and spatial-kernel (one kernel library file), not libduckdb-sys. The kernel showed no difference from the head. The run left the program time unchanged and compiled no crate.

**Not made again:** `npm run build`; the page's build of 18:35Z was used, as ordered.

**Hold** h4, 19:03:24Z to 19:08:25Z, released (exit 0). The floor held before, directly after the warm-up and the run, and last.

**Window:** the warm-up printed "the window stayed: true". The suite prints no such line, and its log reports no closed page or browser.

**Left:** nothing running (no shell process, 9223 and 5180 free); head as named, status empty. The program in D:/wt-targets/ed-b-0101 is now built from this head without K1.

**Departures:** none.

**What this does not show:** one run, one machine, dev build. Files are opened through the e2e hook, not the file picker. The audit folder holds no file. Each app.log copy is 0 bytes, so nothing can be said of panic lines. I did not look into the suite's store.

**Tester role:** observed model claude-sonnet-5-6, no override observed. No context handoff since the last report. Each result points to the log above; every step printed its verdict. I wrote no results file and made no performance measurement.

REPORT PATH: state/consults/gates/2027-01-01-a-save-over-a-changed-file-leaves-the-time-stamp-out-the-recovery-suite-at-the-final-head-tester-report.md

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
