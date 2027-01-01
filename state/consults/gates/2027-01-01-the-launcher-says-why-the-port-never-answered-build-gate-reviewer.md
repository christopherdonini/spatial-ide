VERDICT: PASS WITH NOTES - pull request 561 at 89f157d90, reviewer: a launch that succeeds unchanged yes; the kept answer true no (one rare order, answer 3); mutations red 7 of 9 (the worker's 4 of 4, mine 3 of 5); classes fit no; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: pull request 561 @ 89f157d9082f6f08c5d00950b3f629edbdb7f22e
REPORT PATH: state/consults/gates/2027-01-01-the-launcher-says-why-the-port-never-answered-build-gate-reviewer.md

**ANSWERS**
1. By reading: the change is the form's and no more. The whole wait, the 500 ms pause, `res.ok` as "up" and the page look are as before. `waitForCdpUp` has only the three launchers as callers; the other uses are in the test file.
2. Seen, with small servers.
   - A server that takes 6 s for every answer never comes up. One that stalls once for 7 s comes up at 7.0 s.
   - So harm needs more than 5 s at every ask, or a first answer after the whole wait. A busy start only delays.
   - From what I know of WebView2, its browser process answers the port, not the app's main thread. I hold harm to be unlikely; no app was run.
3. Seen, with a `fetch` of my own.
   - True: full silence then cut; 500 then cut; cut alone; success in a cut ask (up); full silence then refused; wait 0 ("was never asked").
   - A clock that jumps before the first ask gives "said nothing for 0 ms": empty, not false.
   - **Untrue:** refused, then 4.4 s of silence cut by the end, gives "refused it". A real refusal took under 2 ms here, so such silence is real. It needs a port that turns silent in the last 5.5 s, and it would point to "never opened". ADV-2027-01-01-74 item 3 ordered this rule, so I do not block (N3).
4. Mostly by reading.
   - The four kinds read correctly. A dropped connection gives "failed with ECONNRESET" (seen).
   - Where an answer was kept, "the last ask" is the one before the last.
   - The state is read before `killTree` in all three, from the process that is named.
   - For `attachOrLaunch`, an exit code is the shell's, passed on from its command (seen: 7, and 1 for a command not found). "Still ran" can be true with the app long gone (seen with a stand-in). The words say "and not the app".
   - On Windows, a process ended from outside shows exit code 1, not a signal (seen).
5. Seen: detached, unreferenced children had `exitCode` set when read (7, 134, 1; null while running), directly and through a shell.
6. Seen: 32 of 32.
   - The worker's four: red as named.
   - Mine, red: an ask may outlast the wait; the words read after the stop; a first cut ask not told.
   - **Mine, seen by no test:** (a) `limit < ASK_LIMIT_MS &&` removed: after one refusal a silent port is always told as "refused it". That is the case this piece exists for. (b) `${words}` removed from all three errors. N1 closes both.
   - Load, by reading: the 1000 ms test has about 2.5 s to spare, the 5 s test about 5 s. The last test goes red if the process stalls about 1.5 s between its two asks. All unlikely.
7. Seen: one wait of 300 s with forced garbage collection ended by itself, exit 0. In a 23 s wait, 5 asks made 10 connections, none open at the end. After 200 cut asks, 2 idle sockets let the process end in 3.8 s. No warning, no unhandled rejection, also when the signal fires after an answer with an open body.
8. Size: 36+16+37+1 = 90, and 76 at a11d40c93: true. Class 6 fits. The first line's facts are true, but class 2 is for a run that differs from a prediction. Here a ruling narrows the words: class 5 (N2).
9. True: two files, nine new tests, four mutations, the size, no launcher run to its end. Incomplete or loose: N4.
10. Posture
   - (a) docs/09: changes nothing. The suites ask the same loopback port; no permission or log changes.
   - (b) How the data plane admits a consumer: changes nothing. No ticket, origin or socket line is touched.
   - (c) What the page may call: changes nothing. No command or capability is touched.

**FINDINGS**
Correctness: none. Evidence: none that blocks.

**N1, tests (should go in before the merge).** Tried: 33 of 33, both unseen mutations then red, size still 90. In scratchStore.test.mjs:
- OLD `test("a_last_ask_cut_short_keeps_the_answer_before_it", { timeout: 10_000 }, async (t) => {`
  NEW `for (const [name, wait, met, count] of [["a_last_ask_cut_short_keeps_the_answer_before_it", 2000, "refused it", 2], ["a_silent_ask_of_full_length_replaces_a_refusal", 7000, "did not refuse it and said nothing for 5000 ms", 3]]) test(name, { timeout: 15_000 }, async (t) => {`
- OLD `the next ends only by its own signal`
  NEW `each later one ends only by its own signal`
- OLD `waitForCdpUp("http://127.0.0.1:1", 2000), { up: false, met: "refused it" });`
  NEW `waitForCdpUp("http://127.0.0.1:1", wait), { up: false, met });`
- OLD `assert.equal(asks, 2);`
  NEW `assert.equal(asks, count);`
- OLD `killTree\(child\.pid\);/g)?.length, 3);`
  NEW `killTree\(child\.pid\);\s+throw new Error\(\s*`.*\$\{words\}`/g)?.length, 3);`

**Documentation, must-fix before the merge, all wording alone**
- **N2, amendments.md, first line.**
  OLD `(class 2, deviation recorded after results, with the reason; 2027-01-01)`
  NEW `(class 5, a scope-narrowing on a ruling; 2027-01-01)`
  OLD `The words stand as built by ADV-2027-01-01-74 item 1`
  NEW `ADV-2027-01-01-74 item 1, verbatim: "The code's words stand."`
- **N3, lib.mjs, comment.**
  OLD `tells less than the answer before it.`
  NEW `tells less than the answer before it; a port that turned silent only in the last 5.5 s is so told as it was before.`
- **N4, pull request text.**
  OLD `It now adds one line:`
  NEW `It now adds to the same error:`
  OLD `or answered with a status that is no success;`
  NEW `answered with a status that is no success, or failed with another code;`
  OLD `and there is no second try.`
  NEW `and there is no second start. A silent port is now asked again about every 5.5 seconds, where one ask could hold the whole wait before; a port that loses one ask may so come up now, and the launcher does not say so.`
  OLD `**What is not shown.** No launcher`
  NEW `**What is not shown.** No report names an app started with this launcher: that a launch that succeeds goes on as before rests on reading and on small servers. No launcher`
  If N1 goes in: "nine" becomes "ten", and 33 of 33 after the worker's own run.

The third N4 pair matters for the open node: the fault may now heal unseen, so its absence later proves nothing.

**NOT ESTABLISHED**
- Any launch of the app, good or failed, with this launcher.
- How long this app's port takes to answer under load.
- CI: when read, sign-off and ported notices had passed; the build and test jobs and the profile-path check were pending.
- The ruling's file named in the first amendment line is not in this checkout; it must be on main when the line is appended.
- The 300 s run's printed figures: they went to a background output file, which I did not open. I know its exit code; the counts are from the shorter runs.

The checkout is at its head with an empty status; nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
