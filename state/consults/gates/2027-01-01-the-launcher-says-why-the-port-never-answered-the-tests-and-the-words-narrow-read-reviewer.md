VERDICT: PASS WITH NOTES - pull request 561 at fdac1bdbb, two tests and one comment, narrow read, reviewer: the pairs as given yes; both unseen changes red alone yes; no code line moved yes; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: pull request 561 @ fdac1bdbba32a8277f0b36482230b730f885b0df
REPORT PATH: state/consults/gates/2027-01-01-the-launcher-says-why-the-port-never-answered-the-tests-and-the-words-narrow-read-reviewer.md

**ANSWERS**
1. Seen. By script, my five pairs applied to 89f157d90 give the test file of 448aa4e17 and of the head, byte for byte. Nothing else in it changed. At the head: 33 of 33.
2. Seen, each alone.
   - (a) `limit < ASK_LIMIT_MS &&` removed: only the new case is red, "refused it" where 5000 ms of silence was expected.
   - (b) `${words}` removed from all three errors: only the source test is red. Removed from `attachSecondApp` alone: also red.
   - Of the older four I ran the fourth again here (both timed cases red). For the other three I rest on the worker's logs, which I read and which agree with its report, and on my own runs at 89f157d90.
3. Seen, with the test's own process blocked for part of each period and three spinning processes beside it.
   - Blocked up to 700 ms at a time: both cases green.
   - Blocked 1200 or 1800 ms at a time: the new case is red with nothing wrong (2 asks, not 3); the older one stays green. By reading, the new case has about 1.0 s to spare over its whole run, the older about 1.5 s.
   - Green with the fault in: never seen, with (a) or the older fourth under the same stalls. The count of asks and the exact words prevent it.
   - Such a stall is unlikely on a working machine (F3).
4. Seen: one comment line differs in lib.mjs, no code line. 5.5 s is right as the upper bound: 5 s of a cut ask and the 0.5 s pause. Silence over the last 5250 and 5100 ms was told as "refused it"; over the last 5400 ms, in another phase, as silent. So within the window it can happen, not always (F2; the words were mine).
5. Line 1: true; the form's words and the ruling's are quoted correctly, and class 5 fits. Its directive file is not in this checkout.
   Line 2: true as written, and still 90 at fdac1bdbb (36+16 and 37+1). As the final figure it must name this head (F1). The class 4 line that ADV-2027-01-01-77 item 1 orders is missing (F1).
6. The pull request's text:
   - **State line:** true until this read is filed.
   - **What the error adds,** both points: true; all four of my pairs stand in it.
   - **5 seconds, and never past the whole wait:** true, within a timer's lateness.
   - **A cut ask does not replace the answer before it:** true. With no answer before it, the cut ask itself is told.
   - **Whole wait, defaults, no second start:** true.
   - **Asked again about every 5.5 seconds:** true. Seen: a server that loses the first ask comes up at the second, after 5.5 s, and nothing is said of it. A `fetch` without a limit was still held after 20 s; that it could hold the whole wait is by reading.
   - **Two files, no product code, no dependency:** true.
   - **What is not shown:** true of the reports I was given.
   - **Size, ten new tests, 33 of 33, six mutations each red:** true.
   - **The form was on main first:** true by the base commit.
7. Posture
   - (a) docs/09: changes nothing.
   - (b) How the data plane admits a consumer: changes nothing.
   - (c) What the page may call: changes nothing.
8. I rest on my runs of the one file, small servers and a `fetch` of my own, and on the worker's logs for three older mutations. I do not know: any launch of the app with this launcher; the GitHub checks for this head; how often a shared CI machine stalls for a second.

**FINDINGS** (none blocks)
- **F1, documentation, must-fix before the merge: amendments-2.md.**
  OLD `from b80a701ad to 89f157d90.`
  NEW `from b80a701ad to fdac1bdbb (the same figure at 89f157d90).`
  Add as a third line, NEW:
  `Amendment: (class 4, mutations added after a gate finding; 2027-01-01) the reviewer's gate at 89f157d90 found two changes of lib.mjs that no test saw; 448aa4e17 adds the tests. Observed at fdac1bdbb, each alone: with "limit < ASK_LIMIT_MS &&" removed, a_silent_ask_of_full_length_replaces_a_refusal fails; with the words removed from the three errors, each_launcher_reads_the_words_before_it_stops_the_process fails. Unit runs only, no launcher was started.`
- **F2, wording alone, optional: the comment in lib.mjs.** The gap is half a second wide and timing decides it. It can stay as it is, recorded here. If another commit is made anyway:
  OLD `is so told as it was before.`
  NEW `may so be told as it was before.`
- **F3, optional: more room in the new case.** Tried: green unloaded and with the 1200 ms stall that turns it red today. It costs one second a run.
  OLD `"a_silent_ask_of_full_length_replaces_a_refusal", 7000,`
  NEW `"a_silent_ask_of_full_length_replaces_a_refusal", 8000,`

If F2 or F3 goes in, the size stays 90 and F1's second line names that later head. I would not open a commit for them alone.

The checkout is at fdac1bdbb with an empty status; nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
