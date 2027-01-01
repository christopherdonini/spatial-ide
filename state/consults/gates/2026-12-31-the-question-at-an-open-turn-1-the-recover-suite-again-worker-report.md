THE RECOVER SUITE AGAIN at b638665dc: 0 of 5 steps passed, exit 1; the first run at cdaef9060 had 3 of 5.

REPORT PATH: state/consults/gates/2026-12-31-the-question-at-an-open-turn-1-the-recover-suite-again-worker-report.md

**It failed at the first step, at the first record not written.** The suite's words, whole:

```
[RUN-1] FAIL (237313ms): expected exactly 1 record_step rows, all ok; saw []

== Summary ==
Step   Status  Note
RUN-1  FAIL    expected exactly 1 record_step rows, all ok; saw []
```

They are the words of the first run, which had them at A1. The suite prints no refusal code and no refusal words. RECOVER, DISCARD, A1 and A2 did not run. One run; the suite unchanged.

**A build came first:** the last thing served carried E2's mutation (a frontend file). `npm run build` and `cargo build --no-default-features --locked`, both exit 0, no libduckdb-sys compile line, tree clean after.

**Exe:** written 05:45:32Z; head commit 05:26:05Z. The suite's own `tauri dev` launch built again: the exe's time, read after the run, is 05:48:40Z.

**Beside it** (machine status inside the hold, before the first build and after the suite):
- before: heavy runs besides this one 0; average load 62.5% over 60 samples
- after: heavy runs besides this one 0; average load 99.9% over 60 samples

Neither reading was quiet. I cannot say what made the load; the suite's launch was compiling during part of that time.

**The hold:** 05:39:55Z to 05:51:43Z, asked 60; the suite 05:45:46Z to 05:49:49Z.

**Window:** the suite prints nothing about it. Its failing wait got an empty list from the page, not a closed-page error.

**app.log** in the suite's output folder: 0 bytes. After the run: no answer on the debug port, no app process, no dev launch. The app's own log folder was not opened.

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
