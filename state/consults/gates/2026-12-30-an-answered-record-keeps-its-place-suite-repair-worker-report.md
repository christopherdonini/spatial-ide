THE RECOVERY LIST, the suite's helper repaired at a107b9948: head 5 of 5 steps passed; with the change out A1 red as named yes, A2 red as named yes, the other three green yes; lines 258 of 260;

**The changed lines** (e2e/recover.mjs, `commandRows`; no assertion, wait or product file touched)
```
/** The outcomes of the Console's rows of one command. Three reads: one opens the panel, one its groups, and a group's rows are drawn only after the call that opened it. */
  await read();
  await read();
  return read();
```
The first line replaces "Read twice: the first read opens the panel and its groups."; one `await read();` is added. Commit a107b9948, `fix: shell: the recovery suite reads a command's rows after its group in the Console is open`, signed with -s, not published.

**Head series** (all five PASS: RUN-1, RECOVER, DISCARD, A1, A2)
- A1: `discard_recoverable` rows ["ok"], `recover_session` rows []. Record folders 1: the second record's folder stands. First click to answer on the page 21 ms.
- A2: `recover_session` rows ["ok"], `discard_recoverable` rows []. Record folders 2 (a Recover keeps the folder). 122 ms.

**Change out** (RecoveryOffer.tsx with no diff against base 822beb6e7; RUN-1, RECOVER, DISCARD PASS)
- A1 FAIL: `[A1] FAIL (47693ms): expected one discard_recoverable row, ok; saw ["ok","ok"]`. `recover_session` rows []. Record folders 0: the second record's folder does not stand. 32 ms.
- A2 FAIL: `[A2] FAIL (51773ms): expected one recover_session row, ok; saw ["ok","ok"]`. `discard_recoverable` rows []. Record folders 2. 156 ms.

So the cause named in the first report is now borne out by a run: with the two discard rows drawn as one group, the repaired helper reads both.

**Boxes:** the pressed boxes, click points and second-record boxes read in both series are those of the first report (head: unchanged by the answer; change out: the second entry moves to where the first stood).

**App:** the window stayed in both runs (no answer that the page or browser had been closed). app.log 0 bytes before and after each series, so nothing is said on panics. appfree 0 after each run; no app left.

**Holds (UTC, 2026-12-30):** head 17:04:53 to 17:06:50; change out 17:06:59 to 17:09:24. floor.sh exit 0 before, inside and after each. The app was not built again.

**State:** final head a107b9948; `git status --porcelain` empty after the last run. Numstat against the base: recover.mjs 120+6, RecoveryOffer.test.tsx 85+3, RecoveryOffer.tsx 31+13. Nothing of mine runs. New logs are suite2-head, suite2-out, app2-head, app2-out under D:/wt-data/dsc-build-1230/logs; the old ones stand. The unit, type and text checks were not rerun after this one-line e2e change (`node --check` passed). Model: claude-sonnet-5-6, no override, no handoff.

REPORT PATH: state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-suite-repair-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
