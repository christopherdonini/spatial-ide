Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-20-21, written 2026-12-20 at 19:40Z. The piece recentre-stall-three-observations: both code gates at e3d44c846c212f4ec7906fb6b2a30ec2f777fc89 taken, the reviewer's FAIL and the architect's PASS WITH NOTES; what is corrected; the form's Amendment 3; the second attempt of the gates. No run starts before it.

Read by me, on main: the architect's code gate report, whole; the reviewer's code gate report, its verdict and first checks, its line on the line plan, its section 7 on the named tests and its sections 8 to 11 (not its sections 1 to 6 beyond their headings, the rest of its section 7, its list of commands or its list of files); the worker's report after the correction, to the head of its table of mutations; the form's §4 tables, §5.1, §5.2, §6, §7, §8 and §10. From the repository's objects at that head: the trace file and its test file, whole; the reader's code for O2 and O3 and its test T13; the piece's lines in the suite's file; the e2e README's new paragraph by search for the sentence W2 replaces; where the suite's file ends a run on a precondition. Not read: the first S1 report beyond what the gates quote; the reader and its test beyond those places. Nothing was run.

1. Both gates are taken. The stop stands until item 9 is done. Both say in so many words that the timer and the effect sit where the form's §2 places them, that the corrected site meets §2.1 and §2.5, that the release bundle's check passes at that head, that both readings of Amendment 2 hold against the library's source, that no prediction is touched, and that posture (a), (b) and (c) change nothing.

2. The reviewer's C1 and the architect's A1: the code is corrected, and the record is not left with a lower bound. The trace file sums the measured costs of every line emitted since the span line before and carries the sum on the next span line; the span line that carries it starts the next sum with its own emission. The metrics line's fields do not change, and T6 and T7 stand as written. A new test, T29, shows it (Amendment 3).

3. The reviewer's E1: the row is not read down to close it. T13 stands as built, for O1. Three tests are added for the edges that no test holds: O2's two time thresholds and O3's threshold (T30 to T32). The readings are what this piece delivers, so their edges are tested.

4. The reviewer's note on the untested delete inside the gated branch: one test is added (T33). The form's §8 item 2 forbids any change of the watchdog's behaviour beyond the gated emit, and that line is what keeps it so in an instrumented build.

5. Words, each the worker's own text and none the human's. Each is applied with its words as given; the lines may be wrapped as their file wraps its comments, and nothing else of the sentence changes.
   - W1 replaces the two sentences of the trace file's header comment that begin "The cost of emitting a line is measured" and "The metrics line carries exactly". It is true only of the corrected code, and the second attempt of the gates checks each clause against it. The architect's proposed words (its D3) are not applied: they describe the code before the correction.
   - W2 replaces the sentence of the e2e README's new paragraph that begins "It adds case 3 after case 2" (the reviewer's D1).
   - W3 replaces, in the header comment of the suite's file, the words from "adds case 3 (observer only, no check)" to "by a DOM click." (the reviewer's D1).

Fence W1: 1 line(s), 463 bytes with the last line feed, sha256 2e36cfe09bc1bcab81f8e1763e32646903d6e561e888fbaecbd32ee91e54a6b4.

````text
The cost of emitting a line is measured around the `console.debug` call. The costs of every line emitted since the span line before are summed and carried on the next span line as `prevEmitMs` (the form's Amendment 3, item 2), so a long gap's instrument share can be read. The metrics line carries exactly the page time and the four fields Amendment 2 item 8 names, in that order, and no `prevEmitMs`: its emit cost is part of the sum the next span line carries.
````

Fence W2: 1 line(s), 187 bytes with the last line feed, sha256 7d27d6f7ac2c9c4c4ea91b7be62dcbffd54f54c7c16b7ed567323d779d020f36.

````text
It adds case 3 after case 2: "Zoom to layer" by a DOM click, observer only: it checks nothing about the map and records no PASS or FAIL, and the run ends VOID if the button is not found.
````

Fence W3: 1 line(s), 144 bytes with the last line feed, sha256 070e124ed86a517958ed925b8a23ae686a22ca29ed26bf107f3a1e06157e31f5.

````text
adds case 3 (observer only: it checks nothing about the map, and the run ends VOID if the button is not found): "Zoom to layer" by a DOM click.
````

6. Smaller points.
   - The double-click step gets its "up" mark, as the form's §2.4 (a) gives every step one (the reviewer's nit).
   - The architect's D1 and both gates' D2: a filed report is not changed. The pull request's body and the closing record carry the release bundle's check line whole, give the fourth commit's count as git gives it, 8 and 6, and do not repeat the first S1 report's sentence on the carried cost.
   - The architect's D4: a file above its planned figure while both ceilings hold is not an overrun and owes no class 8 record (Amendment 3 item 6). Of the files that ship in the app, the watchdog's file is counted at 25 against 20 planned, because the correction's commit is counted beside the first; that reason has come to me, as ADV-2026-11-24-22 item 1 asks, and is taken.
   - The reviewer's other notes are taken and nothing is ordered for them: the reader's O1 at a double-click, which the record reads only at the step types the form's §5.1 lists; the statements across runs, which S4 derives from the reader's own counts for each run and says so; the constants declared more than once.
   - For the tester's brief at S3: each run takes a tag that no file in the output folder holds yet, and after each run the tester shows that no app it started is left running.

7. Amendment 3. The fence below is appended to the form on main, byte for byte, after the form's last byte and one empty line, in a records commit that holds no code, before the corrections start.

Fence M: 19 line(s), 4180 bytes with the last line feed, sha256 293d745dd45ab5a92b5b833fede122f75028591d9ad80b6bb14a37ee51a7449c.

````text
### Amendment 3

Made after S1's tests and mutations were seen and after both code gates were read, the reviewer's FAIL and the architect's PASS WITH NOTES, both at e3d44c846c212f4ec7906fb6b2a30ec2f777fc89, and before any run of §11; no run outcome has been seen. It adds tests and mutations after a gate finding (the template's class 4) and records how two passages of this form are read. The ruling is the advisor's (ADV-2026-12-20-21); it is not the human's. No prediction, value or ceiling of this form changes, and no test or mutation of §4 is changed or removed.

1. **What the gates found** (the reviewer's C1, the architect's A1). As built at e3d44c846c212f4ec7906fb6b2a30ec2f777fc89, the trace file kept the cost of its last emission only, and the metrics line carries no `prevEmitMs` (Amendment 2 item 8; T7). Where a metrics line was emitted between two span lines, the first span line's emit cost was carried by no line, so the instruments' share of §6 was undercounted. No reading of §5.1 uses `prevEmitMs`, and no run had been made.
2. **§6 as it is read from here on.** Where §6 says that an emission's cost is "carried on the next line as `prevEmitMs`", read: on the next span line. The measured costs of every line emitted since the span line before, that span line's own emission and each metrics line after it, are summed, and the next span line carries the sum. The metrics line's fields stay as Amendment 2 item 8 has them.
3. **What the instruments' share is.** §6's definition stands: "the sum of the carried emit costs of the lines inside it", the lines being the span lines whose t1 lies inside the gap. A carried cost is that of the emissions made since the span line before. So the share can hold the cost of an emission made before the gap began, and it leaves out every emission made inside the gap after the t1 of the gap's last span line, that span line's own among them. The record states the share as this sum and says so; it does not call it the whole cost of the instruments inside the gap. §5.3's 1% flag is read on it and still stops nothing.
4. **Tests added, one mutation each.** §4's rules for observing a mutation hold for them. T29 goes in `stallTrace.test.ts`, T30 to T32 in `e2e/stallObserverRead.test.mjs`, T33 in `watchdog.test.ts`.

| Test | What it shows | Mutation | Predicted failure |
|---|---|---|---|
| T29 | after a span line, a metrics line and a second span line, the second span line carries the sum of the first span line's and the metrics line's measured emit costs; a third span line then carries the second span line's cost alone | M29: keep the last emission's cost only | T29, on the sum |
| T30 | O2's time reading at its upper edge: a summed `updateAttributesTime` of exactly 50% of the long gap reads inside the attribute timer, and one just below it reads between | M30: change `>=` to `>` at that compare | T30, at the edge |
| T31 | O2's time reading at its lower edge: a summed `updateAttributesTime` of exactly 10% of the long gap reads outside the attribute timer, and one just above it reads between | M31: change `<=` to `<` at that compare | T31, at the edge |
| T32 | O3's threshold at its edge: a long gap whose one near R-span has `totalPositions` of exactly 1,800,000 is read as confirming, and one whose near R-span has 1,799,999 is read as neither | M32: change `>=` to `>` at that compare | T32, at the edge |
| T33 | with the gate true, `begin` then `end("layer-construct")` leaves no open phase: a check made later than the timeout names no stall | M33: drop the delete inside the gated branch | T33 |

5. **T13** (the reviewer's E1) stands as built and as its mutation M13 aims it: it shows O1's thresholds at their edges. O2's two time thresholds are shown at their edges by T30 and T31, O3's by T32, and the control's "below 1" by T20.
6. **§7's line plan.** §7's ceilings are its 13 files and its 1,050 lines. The line plan is an estimate by file. A file above its planned figure while both ceilings hold is not an overrun and owes no class 8 record; the record at S4 gives each file's counted lines beside its planned figure. A ceiling passed is recorded as class 8, as §7 says.
````

8. The corrections: one worker, new commits on the branch, nothing amended or rebased.
   - The corrected sum with T29 and W1; T30 to T33; W2 and W3; the "up" mark.
   - T1 to T33 run again. M29 to M33 are observed, and M5 to M8 are observed again because their file changes; M1 to M4 again only if the watchdog's file changes; the other mutations stand, each with the commit at which it was seen.
   - The shell's full check from the start inside a hold, the reader's test by hand as the form's §4 has it, and the count of the form's §7. If a ceiling would be passed, the worker stops and says so before going on.

9. The gates' second attempt, both narrow, at the new head. Each reads the difference from e3d44c846c212f4ec7906fb6b2a30ec2f777fc89 and what it touches, and carries the rest forward.
   - The reviewer: C1 and E1 closed or not; each clause of W1, W2 and W3 against the code; the five new tests against their rows and the mutations as evidenced; the ceilings; the release bundle's check at the new head; §8's sights; posture (a), (b) and (c) in so many words.
   - The architect: whether the sum is as item 2 rules it and its A1 is closed; W1; posture (a), (b) and (c) in so many words.
   - A FAIL, or a finding that touches a prediction, comes to me. With both passed, the draft stays a draft and the timed series still waits for my word (ADV-2026-12-20-17, item 9).

10. Nothing here is reserved. No dependency, no string the app shows, no file under the app's backend.

Work this ruling orders: Amendment 3 on main; the corrections of item 8 by one worker; the two narrow second attempts of item 9; then the custodian's line to me before the timed series.
