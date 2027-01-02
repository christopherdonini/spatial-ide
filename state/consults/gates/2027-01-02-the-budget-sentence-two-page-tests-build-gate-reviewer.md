VERDICT: PASS WITH NOTES - the budget sentence's page tests, pull request 572 at bb802fc7c: cases shown 1 (rest), 3 failed, 3 clean after a failure, 3 clean with no failure, 4, 5; not reached none; clean with no failure shown; recorded changes seen red 3 of 3 (6 of 6 tests); limitation sentence written (two); blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/the-budget-sentence-two-page-tests @ bb802fc7c8abefd5b569b0a1566026c93b620c6c

**Question 6 first: the finding behind the S2 grade holds.** I tried to break it and could not. It does not rest on anything the rig does that the app would not. Two things for the advisor:
- **One failure is enough.** C1 shows a second failure. My P11 shows the same ending after a single failure on the way back, with none before. The piece's "second failure" should read "a failure".
- **One sentence cannot cover both endings.** One pan or zoom puts the clean ending right. It does not put the failed ending right.

**1. Acts, or state set by hand**
Seen: no test sets product state. The flag, cut marks and terminals all come from moves, batches, stream ends and a reissue. The rig differs from the app in these places:

| The rig | The app | What follows |
|---|---|---|
| a move is a fit, as Zoom to selection makes | a drag or wheel | same result through deck's own view callback, tick by tick (P1) |
| tile answers leave out the look's row, which lies over A, T and V | the engine would send it | same with the row in every answer (P1) |
| T's rows come in one batch | several | same with one row a batch (P1) |
| `onViewShown` and the within-report are not wired | `App.tsx` passes them to the session | same when wired (P1) |
| the failing stream stops after rows T already holds | it can send more first | same when every row of T arrives before each failure (P5) |
| the look is held open for seconds | at most 10,000 rows; its duration is unknown | says nothing of how long cases 4 and 5 last |
| cap 40, one row is a tenth of it | 2,000,000 vertices; the band is the last tenth | says nothing of how often |

**2. Names and comments**
Seen: every name says "today, and wrongly". Each comment names the form and a node that is in the plan as `proposed`. B1 to B3 and C1 to C3 name the right one of the two nodes. That each test turns with the cure is said in the pull request and the form, not in the comment. See D1 to D3.

**3. Set-up lines**
- Seen: all are true on the green run, and needed.
- In group two, "no area waits" has no line of its own. The ending "Filling has finished" implies it, because `settledState` needs zero tracked tiles.
- The share of the budget is not asserted as a number. The flag going up at that plan proves it.
- I found no missing line that would let a test pass for another reason.

**4. Recorded changes** (seen; each run once over the whole file, then put back)
- BS1: B1, B2 and B3 red, 13 passed. BS2: C1 red, 15 passed. BS3: C2 and C3 red, 14 passed. The messages are those recorded, and each change makes the line right.

My own changes:

| Change | Red |
|---|---|
| a look's cut outside the view raises the flag | B2 |
| the budget sentence is recorded as standing | B1, B2, B3 |
| each plan starts with the flag down | C1 at "one more move does not ask for T"; also old T2, T3 |
| a move over several areas with nothing newly issued keeps the flag up | C2, C3 at the move; also old T7 |
| a running look no longer counts as unsettled | none |

The last one is no gap. While the look runs the unplaced rows are still due, and that alone keeps the view unsettled.

**5. The cases** (all shown)

| Case | Test | Also seen in my probes |
|---|---|---|
| 1, what is left | B3 | also when the look ends before V does (P8) |
| 3 with a failure | C1 | one failure is enough (P11) |
| 3 clean after a failure | C2 | |
| 3 clean, no failure | C3 | P1, P2, P3 |
| 4 | B1 | further moves inside A do not help; the look's end does (P7) |
| 5 | B2 | |

- The worker's page and the tests do not differ.
- In group one the count in the line is frozen too. It still said 9 features with 6 held, and later with 10 (P13).

**6. Clean with no failure** (seen)
- **P1:** C3 by gestures, one row a batch, app callbacks wired. The line stands through two further waits with nothing tracked and A and T whole. One tiny gesture gives the complete sentence.
- **P2:** the same in tiles the look does not touch. The two areas alone hold 36. So the look's share of the sum is not the cause.
- **P3:** from the wrong line, a zoom in gives the complete sentence. A pan on gives an empty line while it fills, then the complete sentence. A zoom out that truly overfills gives the budget line, now true.
- **P14, the ordinary case:** T is cut again on the way back, and the line is true.
- **The cause in the code:** the plan asks for T with the flag down, then `fits` is false because of the old cut mark, so the flag goes up. Nothing but a plan or a reissue lowers it.
- **The limit:** it takes two moves, and the protected tiles must hold at least nine tenths of the budget.

**7. Old tests**
Seen: one test file, 154 added and 1 removed, plus the form of 25 lines. The removed line is the mock's answer for the look. The first look keeps its handle, which already counted as answered. The ten old tests are unchanged and pass.

**8. Two sentences for KNOWN-LIMITATIONS.md**
Place: item 7, as a paragraph after its "On `main`" paragraph. Item 7 quotes the budget line as what a view past the budget reads, and names no exception. Item 107 says that a later pan or zoom over a failed area asks for it again; in C1 that is not so. If the advisor wants a number of its own, the next free one is 137.

Sentence one:
> On `main`, the line can say that the render budget is full when that is not the reason. It can happen after an area was cut short to stay within the render budget, when you move to a view with more room and then back to one that nearly fills the budget, and the app loads the area again. If the area then loads whole, the line still says that parts of this view are not drawn, although every area in view is loaded; one pan or zoom puts the line right. If the area then fails to load, the line names the render budget and not the failure, and a pan or zoom after which the view still nearly fills the budget does not ask for the area again. Zooming in on the area until the view has room, or moving away and back, asks for it again. Item 113 says where the failure is shown.

- Cut, more room, back: C1 to C3, P1.
- Loaded whole, yet "not drawn": C2, C3.
- One pan or zoom puts it right: C2, C3, P1, P3.
- Budget named, not the failure: C1, P11.
- Not asked for again: C1, and three moves in P4.
- Zoom in asks: P4, P11. Away and back asks: P6.
- Item 113: by reading (`tellLoadFailure`).

Sentence two:
> On `main`, after a change of the filter, while the new first load still runs, the line can go on saying that parts of this view are not drawn, to stay within the render budget, although every area in view is loaded. It can happen when an area was cut short in another view and you have moved back. A pan or zoom does not always help: the line can also stand while new areas load. It goes by itself when that first load and the loading of the areas in view have ended.

- Standing over loaded areas: B1, B2, P7.
- Standing while new areas load: B3, P13.
- Goes by itself: B3, P7, P8; also when the look fails (P9).
- With no cut area no such line shows: P10.

For the source comment:
- Clear and the Colour by case take the same path, by reading. A Cancel also ends the line (P12).
- The feature count in the line can be old.
- All of this is from page tests with the budget lowered to 40. Nobody has seen it in the app.
- P4 to P14 were my throwaway tests and are not in the repo.

Neither sentence is the human's wording.

**9. The form and the pull request's text**
- Form (seen): committed before the tests, within its 200 lines, no product line. Every step of both groups is in the tests.
- Pull request: each clause is true. "If its stream fails a second time" is true of C1 and narrower than the fault.

**10. Posture**
(a) docs/09: changes nothing. The diff is test code and a form; nothing that ships is different.
(b) How the data plane admits a consumer: changes nothing. The tests put stand-ins before it and touch no ticket, token or attach.
(c) What the page may call: changes nothing. No command, permission or product import is added.

**FINDINGS**
Correctness: none. Evidence: none.
Documentation, to fix before the merge; none blocks, all are wording alone:
- **D1.** A comment in the test file is not true: A and T alone hold 32, and it is 36 only with the look's row.
  OLD: `then the view over A and T, whose areas hold 36. */`
  NEW: `then the view over A and T, which hold 36 with the look's row. */`
- **D2.** C1's name is wider than its test, since a zoom in does ask for T (P4).
  OLD: `says the render budget is full, and the next move does not ask for it`
  NEW: `says the render budget is full, and a small move in that view does not ask for it`
- **D3.** Six comments say "(BS1, that form)" and the like, but the form names no BS1, BS2 or BS3. The form's closing amendment should name the three changes; then the comments are true and the test file needs no edit for it.

**NOT ESTABLISHED**
- Whether the app reaches any of these states, how often or for how long.
- How long a reissue's look runs in the app.
- CI, from `ci.txt` alone: every job at this head ended in success, among them typecheck, build, vitest and cargo test. I did not open those jobs and did not run the whole suite myself.
- I did not run the older recorded changes (CA1 to CA9, KD) again.

The checkout is at the head with an empty status. The throwaway test file is removed; logs and probes are in D:/wt-data/budget-tests-0102/gate/r. The floor held. I checked the order's size and hash and the checkout before I ran the floor script, so the floor was not my very first call.

REPORT PATH: state/consults/gates/2027-01-02-the-budget-sentence-two-page-tests-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
