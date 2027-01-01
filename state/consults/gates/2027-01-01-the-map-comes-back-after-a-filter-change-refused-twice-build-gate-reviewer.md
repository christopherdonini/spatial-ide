VERDICT: PASS WITH NOTES - the map comes back after a refused filter change, at 117209188, reviewer: lines 560 of 780, files 10 of 12; C1 to C4 hold yes; one move starts two looks no; a guard lost unseen no; mutations red 10 of 12; T11 closes the node yes; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
cut/the-map-comes-back-after-a-refused-filter-change @ 1172091880b467af7ab67173505a08a6092f0655

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-build-gate-reviewer.md

Mutations: the order's eight are all red. Of my own, O3 and O5 are red, O1 and O2 stay green (findings E1, E2).

I ran a scratch probe in my folder, outside the checkout: eight orders, P1 to P8, against the real session with its request and stream calls mocked. All eight ran. The P1, P4, P5 and P7 assertions pass; for P2, P3, P6 and P8 I read the printed result.

## The sixteen answers

**1. Bounds.** Own count, added plus removed, against each ceiling:

| File | Lines | Ceiling |
|---|---|---|
| `e2e/README.md` | 4 | 12 |
| `e2e/failed-connection.mjs` | 128 | 175 |
| `App.viewShown.test.tsx` | 14 | 24 |
| `candidateArmSession.mintWindow.test.ts` | 14 | 20 |
| `candidateArmSession.refusal.test.ts` | 260 | 350 |
| `candidateArmSession.test.ts` | 10 | 16 |
| `candidateArmSession.ts` | 92 | 110 |
| `residencyStatus.test.ts` | 18 | 20 |
| `residencyStatus.ts` | 16 | 20 |
| `tileViewportStreamManager.ts` | 4 | 4 |

Total 560. Nothing is outside. No line of `App.tsx`, kernel, engine or protocol. The two files still to come are `KNOWN-LIMITATIONS.md` and the ADR-028 note.

**2. C1 to C4: all true.**
- **C1.** `reissueUnrestricted` raises the generation, then calls `cancelUntiledStream`, before the clear and before the new request.
  - Change while the ticket is being made: the late ticket is cancelled on arrival and no stream starts (P1).
  - Two changes in one turn: the first is superseded and cancelled, the second runs (P6).
  - Clear while an Apply is asked for, the Apply refused late: its recovery request cancels the Clear's look and asks again with no filter (P3). One extra load; the filter is right.
  - Cancel after the look's end: the handle is already empty, so none is sent.
  - A look that ends whole in the moment of the cancel: it is not current; one log line, no status, no frame.
  - Colour by and Recover use the same function and make no second request.
- **C2.** True. One further order reaches W2, see D1 (P2).
- **C3, C4.** True. The refused-look branch of `handleViewportChange` returns before any plan. `askRefusedLookAgain` returns while a ticket or attach is outstanding.

**3. The mark.**
- Set only in `endRefusedLook`. Cleared in `endCandidateSession`, `askRefusedLookAgain` once issued, `handleViewportChange` after a plan, `reissueUnrestricted` and `stop`.
- It is set together with W2. I found no order that leaves it without W2, and neither stays after the map fills. W2 without the mark is the older failed-look case, as designed.
- A third refusal with another code leaves both, and the next move asks again.
- One settled move starts either a plan or a look, never both and never two.
- No ask after `stop` (P4) or after the session's end (T7).
- Dataset no longer admitted: only between admission and the old session's cleanup, as for tiles today.

**4. The emission, what each condition alone keeps out.**
- Current generation: the refusal of a replaced look.
- No plan: W2 over a plan's own sentence.
- The code: advice to pan where a pan cannot help.
- Not stopped and not ended: W2 after teardown. Without that pair, P5 shows one W2 event in each case; at HEAD none.

**5. `onTileRequestIssued` for a look.** `App.tsx` ends the "not applied" mark only if the filter object is the marked one and the dataset matches. The call comes after ticket, attach and stream start, so it is not early. It stays when the ask is refused, rightly.

**6. Log line.** One per terminal, so one per replaced look, never two. No filter text is added. A later piece meets it: the filed form of the session log's section lists `candidate-untiled-terminal` as a line that can hold an engine's detail text. This piece changes when it is written, not its fields.

**7. Older mutations.** No guard is lost.
- M-1 and M-2: the reissue clears the handle and raises the generation in one turn, so a matching handle implies the current generation. The terms are equivalent today in every order I could build. With the cancel and both terms removed together, MW1 to MW5 go red. With the cancel alone removed, all 16 stay green. So either mechanism holds the case.
- Dropped `wasCurrent`: the self-cancel term holds it, because a replaced look is always self-cancelled.
- M-5: still needed without a frame, and FE1 (a) is red by its record. With a frame, the cancelled-look term holds FE1 (b).
- FE3 (b) and MW4 are held by the cleared handle.
- No test is owed for these. No term was removed.

**8. Tests.** They use the real `applyFilter` and the real session; none builds its own course.

| Mutation | Red |
|---|---|
| M1 | T1, three cases |
| M2 | T1, three cases |
| M5 | T3, T4, T7, T9 |
| M7 | T4 |
| M11 | T9 |
| M14 | T4 |
| M15 | T11, last assertion |
| M16 | T12 alone |
| O1: the "issued" check removed in `askRefusedLookAgain` | **green**, 34 of 34 |
| O2: "not stopped, not ended" removed in `endRefusedLook` | **green**, 34 of 34 |
| O3: the clear in `endCandidateSession` removed | T7 |
| O5: the cancel and both generation terms removed | MW1 to MW5 |

- For M2 I ran the refusal file only; S-1 rests on the worker's log.
- T11 uses the real session and real refusals; T12 uses the real App.
- T11's first part reads partial for other reasons than M15. Only its last `viewShown` step tells M15 apart, and it does.

**9. T11 and the node.** Yes. It follows the sequence left open: a completed look, a change refused twice, a pan, up to the sentence. The node can close.

**10. Proposed words.**

| Clause | Reading at HEAD |
|---|---|
| 126 title: changed while the map still loads | true with a limit: the Table or an export can cause it when the map is at rest |
| stops running map loads, starts a new first load | true |
| connection given back a moment later | true by reading |
| few loads; Table and export share them | true by reading |
| Apply or Clear in that moment can be refused | true |
| status bar says not loaded, pan or zoom tries again | true, for a refusal of both requests for want of a connection |
| not by itself | true |
| a pan or zoom asks for the filter named as applied | true |
| can be refused too | true (T4) |
| no usable box column and moved: another reason, no sentence, pan does not help | true by reading; P8 shows no sentence after the other code |
| nothing drawn and moved: accepted, brings nothing, nothing says so, pan does not help | true by reading |
| apply the change again | true: the first request carries no area |
| last sentence on R1, R2, R4 | not shown yet |
| list "no longer true in 126" | right |
| 101's exception | true (T9) |
| 113, 68, 56 and 95 texts stay | true |

Missing from the words:
- "Panned or zoomed" also covers Zoom to layer, Zoom to selection and a change of the map area's size; each reports a view. The automatic fit and a reopened project's saved view report none.
- In the nothing-drawn case, a second request that is refused does bring the sentence, and a pan then helps. "Can be accepted" allows for this but does not say it.

Source comments that must change with the words:
- 126: its clauses that a reissue does not cancel, and on what a Cancel can stop.
- 68: the clause the form names.
- 113: the new cause, now also on a map that never loaded.

**11. Suite steps, by reading.**
- E3, E4 and E5 count what section 6 says. I found no pass without the event: the exact sentence, both refusals, the filter and the log lines are required, and a missed event is a Void.
- E3 requires four cancels before the new look and no refusal. E4 requires five seconds without a request, then batches after the pan. E5 requires exactly one look with no area.
- Nothing is left running: the app is stopped in the final block. On a Void after tickets were granted they are not given back singly; they end with the app.
- No step relies on the launcher's empty file. See E3-note for three weak points.

**12. Comments.** The new and changed sentences are true, except the three places in D1. The wrong clause of b56abdc85's message is not repeated in a file: FE1 (a) still says M-5 fails it, and FE3 (b)'s comment speaks only of itself.

**13. CI and the whole check.** The supplied CI list has eight checks, all success, at 1172091880b467af7ab67173505a08a6092f0655. The supplied verify log ended 0 at the same commit: 163 files, 2057 tests. I rest on both for the whole suite. My own type check ended 0.

**14. Sights 1 to 11.** All clear. Sight 2: no generation term removed. Sight 3: the cancel comes before the request and is not awaited. Sight 8: only whether a filter is set. Sight 9: no such sentence found.

**15. The human's three rules.** No tool, button or operation is added, so no count of records is owed. No control is added that scrolling could change; a wheel over the map asks for data, as before. No tool opens, so none moves the map; the first rows after a change still fit it, as before.

**16. Posture.**
(a) `docs/09`: changes nothing. An existing line is now also written for a replaced look, with the same fields; nothing typed is added.
(b) Data-plane admission, ADR-019 and ADR-020: changes nothing. Tickets are made, redeemed and cancelled by the same calls and the same checks.
(c) What the page may call: changes nothing. Only `viewport_query` and `cancel`, both called today.

## Findings

**E1. Evidence, does not block.** O1 is green. Section 2.5's case of a new change during the ask has no test. HEAD is right (P1). With the check removed, P1 fails: the old ticket takes W2 away from the newer refusal. It needs timing inside one request round trip.
*Change:* in `candidateArmSession.refusal.test.ts`, add a case: hold the asked-again look's ticket, refuse a change twice, then grant the old ticket. Expect it cancelled, W2 standing, and the next settled move asking once. There are 90 lines of room.

**E2. Evidence, does not block.** O2 is green. No test covers a refusal that arrives after `stop` or the session's end. HEAD is right (P5). Also timing inside one round trip.
*Change:* same file, two cases: hold the look's request, end the session or stop it, then refuse for want of a connection. Expect no `candidate-first-look-failed` event.

I advise both before the merge. They touch tests only.

**D1. Documentation, fix before the merge, does not block.** Three comments say W2 comes "before any plan". In P2 a view is planned while the look's request is out, Cancel is pressed, and the look is then refused. Cancel clears `hasPlanned`, so W2 replaces the "Filling stopped" sentence although a plan was made. W2 itself is true there. This lies inside one round trip. W2 is the human's wording and is unchanged. The comments are not the human's; no re-gate is needed.

- `candidateArmSession.ts`, comment of `endRefusedLook`
  - OLD: `A current look refused for want of a connection before any plan says so`
  - NEW: `A current look refused for want of a connection while no plan stands (none was made, or a Cancel ended it) says so`
- `candidateArmSession.ts`, comment of `refusedLookStanding`
  - OLD: `for want of a connection, before any plan, until`
  - NEW: `for want of a connection, while no plan stands (none was made, or a Cancel ended it), until`
- `residencyStatus.ts`, comment of `FIRST_LOOK_FAILED_TEXT`
  - OLD: `is a current look refused for want of a connection before any plan (`refused`)`
  - NEW: `is a current look refused for want of a connection while no plan stands (`refused`; none was made, or a Cancel inside the look's request round trip ended it, and this line then replaces the stopped sentence)`

Clause check: `endRefusedLook` tests `!hasPlanned`; `relinquishFill` sets it false; P2 printed the stopped sentence and then W2.

**E3-note. Evidence, suggestion only.** In `e2e/failed-connection.mjs`:
- The window size is recorded, not enforced.
- E5 does not require the first refused line to say that a filter was set.
- E4's base column checks only that the sentence is absent; its head column checks that batches came, not that every area came.

The run report should state the size and the first line.

No Correctness finding and no Architecture finding.

## To the advisor
1. The words of 126 and 101, with the clause table and the two missing points of answer 10. The source comments of 126, 113 and 68 change with them.
2. W2 has a new occasion. ADV-81 item 5 asks that the human hear of it before the merge.
3. Whether E1 and E2 go into this pull request.
4. The node can close on T11.
5. The session log's form should know that `candidate-untiled-terminal` is now also written for a replaced look.

## Not established
- R0 to R4 in the real app, any timing, and macOS or Linux.
- That a pan on a never-drawn map reports a view in the real window (read only).
- The engine's answers: my probes mock them.
- The steps of `failed-connection.mjs` were read, not run.

## Checkout
D:/wt/gate-log4-r is at 1172091880b467af7ab67173505a08a6092f0655 and its status is empty. Each mutation was taken back. My logs and the probe are in D:/wt-data/nf2-build-0101/gate/r. Nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
