THE NOTICE TEST, A MEASUREMENT: alone about 5.3 s, 5.1 s, 5.3 s (derived, see 1), needs more than its limit alone no; the folder together 10,595 ms, 10,468 ms, 10,793 ms; the files wait for each other yes, longest wait at most 2,277 ms for one lock line; cargo's share of the test 72.1 percent; tests failed 0

Reviewed: detached worktree @ 35a09b3110089b863a1b62aa9050584bac3eec9f. A measurement, not a gate; no verdict.

REPORT PATH: state/consults/2026-12-24-the-notice-determinism-test-timed-alone-and-with-its-neighbours-reviewer-report.md

**1. The times**

| Step | Run | The determinism test | vitest's Duration | Whole command | Waiting lines |
|---|---|---|---|---|---|
| 1, alone | 1 | about 5.3 s | 6.75 s | 10,814 ms | no |
| 1 | 2 | about 5.1 s | 6.59 s | 9,270 ms | no |
| 1 | 3 | about 5.3 s | 6.66 s | 9,448 ms | no |
| 2, folder | 1 | 10,595 ms | 20.48 s | 23,189 ms | yes, 35 |
| 2 | 2 | 10,468 ms | 21.06 s | 23,742 ms | yes, 35 |
| 2 | 3 | 10,793 ms | 20.60 s | 23,284 ms | yes, 35 |

- Step 1's plain reporter printed no figure for the test itself. The value is Duration times its "tests" share (79, 78, 80 percent). The hard bound is the Duration.
- All 38 tests of the folder passed in each run of step 2. The other tests that start cargo, in ms, runs 1 / 2 / 3:
  - spdxTokenisation: 5,842 / 5,811 / 5,849
  - noticeByteIdentity: 7,080 / 7,041 / 7,003
  - portedNotices: 7,558 / 7,629 / 7,529
  - duckdbAmalgamation, slowest of its five: 7,407 / 7,482 / 7,461 (whole file 17.7 to 18.3 s)
- Which files call what: five files call `collectLinkedCrates`, the four above and the determinism test. Three also call `buildAmalgamationSet`: determinism, portedNotices, duckdbAmalgamation. The ruling's "four files, both scripts" is therefore not exact.
- By reading, the folder makes 10 collections, so 20 cargo calls: duckdbAmalgamation 5, determinism 2, the other three 1 each.

Step 3, cargo by itself (every exit code 0):

| Call | One after the other | Five pairs at once, both rounds |
|---|---|---|
| `cargo metadata` | 1,022 / 949 / 975 ms, no error output | 2,236 to 4,062 ms, 2 or 3 waiting lines each |
| `cargo tree` | 864 / 1,017 / 976 ms, no error output | 3,131 to 3,520 ms, 3 waiting lines each |

Step 4, one run of the test's work in plain node, outside vitest: 5,188 ms in all.
- Cargo, four calls: 3,740 ms (72.1 percent).
- Building the text (`notice`): 434 + 490 ms.
- `buildAmalgamationSet`: 189 + 196 ms, mostly the tarball.
- Rest of `collectLinkedCrates`: about 125 ms. Canonical licence texts: 8 ms.
- The two texts were equal.

**2. Does the test alone need more than its limit?** No. Its longest run lasted 6.75 s in all, against 30 s.

**3. Do the files wait for each other?** Yes. The only line cargo gave, verbatim, in all three runs of step 2 and in step 3:

```
    Blocking waiting for file lock on package cache
```

- It never came with the test alone or with cargo calls made one after the other.
- In step 3 the first line of a call came 188 to 569 ms after its start; later ones up to 2,855 ms after.
- Cargo prints no line when a wait ends, so each length is an upper bound, taken to the next line or the first output. The 58 bounds run from 224 to 2,277 ms.
- Against the median alone, a call took 1.3 to 3.1 s longer. Part of that may be processor load from the other four copies; the runs do not separate the two.
- Vitest's log does not say which file printed which line, or when. That the determinism test itself waited is inference from its doubled time and the 35 lines.

**4. Against the failing runs**
- The folder together brings the test to about 10.6 s, some 19 s under the limit. The lock among these files is real, but these runs do not show it to be enough for either failure. 37,692 ms is about 3.5 times the folder's figure. That number is from the brief; the one log I was allowed holds only the time-out message.
- Inference: for a run to pass 30 s, its four cargo calls and the text building must together lose about 20 s more than they lose to these neighbours. That would need the load of the whole suite (152 jsdom environments, by that log), another cargo process on the machine holding the same lock, or both. Neither was measured.
- From vitest's code (`withTimeout`, run.C5UmxDPh.js): this test is synchronous, so the limit cannot interrupt it and is checked after it returns; a failed assertion would have been reported in place of the time-out. So in the second case the two texts were equal and only the time was over (inference from code).

**5. What the numbers allow as a repair** (none chosen)
- a. duckdbAmalgamation collects once for its file: 10 collections become 6. Loses only four repeats of the same call.
- b. The four neighbours share one collection per suite run: 10 become 3, and the determinism test keeps its two real ones. Loses each file's own independent call to cargo.
- c. The notice files run one after another: ends their waiting for each other, not for other cargo or suite load. Loses nothing; the suite may take longer.
- d. The determinism test runs as its own step after the suite: takes away the suite's load as well. Loses nothing where that step runs; `npx vitest run` alone would no longer cover it.

**6. What else ran on the machine**
- Before and after, the status shows one hold, this one, and no bookings. After, one more SpatialIDE hold was queued since 15:46:05Z ("own spelling: tests on product code"); it was waiting, not running.
- The processor averaged 30.6 percent before my first run and 23.0 percent after my last (5 samples each). The status names no source, so some unregistered load was there.
- Granted at once; runs from 15:45:57Z to 15:48:21Z. Floor held before and after.

**Scripts and logs**, all in D:/wt-data/notice-1224/r (sha256)
- run.sh, 1,280 bytes, 6a5190857ce578f8dbe062e89308595cd001a30bf6afc5f91e8cbdba04c2d5f2
- cargo.mjs, 1,768 bytes, 8c4a81451d3aa8e3b8efdde47ac4ecb6da1890db65aff7e92017d691f82ebf80
- parts.mjs, 2,672 bytes, dd6a07569298c03332cbea3302259491d554f72e10e3d643e0f01fedeebc9720
- r-01-run.log adf83d066fef4ed8569a8b68e12915837fda2e76cb38738691072e9cfaf9711f
- t1-1.log 4bffd9ad89720d3d4d52462d977d5e50db8b31b85f685d65bb70c6c6f8db5b02
- t1-2.log f5c4332c051a63ec896560f7a78afbf9ab6217cf56ef91e84466616a3838a12b
- t1-3.log 8199be22dc6083eeb50c99c73f2e138b394c8d57dc66837def5d153485aabd18
- t2-1.log 5ddce83c7fb6dfea867e57fa11e052b3e8ead50953c4e3adf9d5119ac6c18e35
- t2-2.log 1da92b7d7bfaf32f3f4a8e1e70447208974d37e654b2b04f52d35fda145396ec
- t2-3.log 3b24c66c9c93bbd4b250cb291772c2a45ee0cdcaf301ea6103c45767c66682ff
- t3.log c7debe6983b9b869f4861c43aa1ca8c46ecec872d19b3ee42bca17832ebb16f9
- t4.log c7c3b7f3a10b40a82549a9741cda477bb966fd10bf84fcbc58a2e83951a268a6
- m-01-hold.txt 2ca4bb59be4ee3cb8226bf43ae1cc84403384e12c6c4bbed6e3341a225d004e2
- Also there: t2-1 to t2-3.json, s-before.txt, s-after.txt, and sum.mjs and waits.mjs, which only read the results.

**Read:** the test, both scripts, portedNotices in part, the other notice tests by search, the shell's vitest config and part of its package file, the worktree's cargo config, the ruling, the earlier log, floor.sh, the head of the hold script, vitest's time-out code. **Not read:** `notice.mjs`, the first failing run's log, the second run's JSON report.

**Departures**
- Step 3 used node's `spawn` where `runCargo` uses `execFileSync`, to time each line. Arguments and working folder are the same. The environment is the run's own, without the variables npx and vitest add.
- Step 4 put a stopwatch round node's `execFileSync` inside my own process; no script was edited.
- The vitest runs left empty folders in my folder, and may have refreshed vitest's ignored cache under node_modules. The worktree's status is empty.

No call was refused.

---

*Filed by the custodian as it arrived, (7776 bytes, sha256 101ddaf5f1bcc875406d69676a6243a875cfa43d8dde0cf351eda58f7e6364b6). The measurement of ADV-2026-12-24-45 item 4, made in one hold; no whole suite was run and no limit was changed. The figure of the second failing run is from the custodian's brief, which took it from the report of that gate.*
