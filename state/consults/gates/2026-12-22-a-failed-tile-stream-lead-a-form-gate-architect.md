VERDICT: PASS WITH NOTES — lead A, a failed tile stream, form gate, architect: blocking 6; corrections 27; F-1 to F-7 hold at main 7 of 7, after B and C 7 of 7; false or wrong-cause sentences 3 (1 new with this piece, repaired by A6; 2 left by ruling); ADR-028 untouched yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-a.md (sha256 2f1f68c076df9c214a8e82cbfa38a9cfe572e4d9e09f0ae47a5c0d66e161378d as given, not recomputed: I have no shell) at main 21cc26f3 (21cc26f333f6ccca7d1f914f10d5b2bcd2bcf941).

REPORT PATH: state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-form-gate-architect.md

**Every outcome of a test or a mutation below is a PREDICTION, made by reading. Nothing was run.** "After B and C" means that repair's form text read against main; its code does not exist yet. Text in quotation marks is copied from the file named; the rest is paraphrase.

# WHAT BLOCKS

**B-1 (Correctness). The trap has one door left open: Cancel during the new ask.**
- Route: T fails with rows on the map. The user moves, so T is asked for again. The user presses Cancel while that stream runs. `relinquishFill` calls `canvas?.markTilePartial(tileKey)` for every stopped tile.
- At the next plan the latch (`isTileCutShort` after B and C) finds T marked and raises the over-budget flag.
- The user then reads that parts of the view are not drawn "to stay within the render budget" (`KNOWN-LIMITATIONS.md` item 7). The budget has nothing to do with it.
- If the row never reads, no clean end clears the mark. The view stays over budget until T leaves the map or a reissue runs.
- It is new with this piece: on the base T is not asked for again, so there is no second stream to cancel. The form's own stop in §5 names this kind of sentence. §2.4 mentions Cancel but not this effect.
- Repair, one code line: `relinquishFill` does not mark a tile that `tilesEndedShort` holds. The key alone keeps the tile incomplete and asked for again. Pairs A5, A6, A9, A15, A17, A18, A19, A27.
- Existing Cancel tests: "marks every relinquish-cancelled tile durably partial …" cancels first streams, which no failure preceded. Predicted green. I read that test whole and the others by search only.

**B-2 (Evidence). F8 cannot pass at the head.** Row 1 (4 vertices), T's rows 2 and 3 (8) and V's rows 7 and 8 (8) make 20, over the cap of 19. T is out of view, so it is let go, and "T still resident" fails. Pair A13.

**B-3 (Evidence). F10 cannot be set up.** Rows 1, 2, 5 and 3 make 16; V's row 7 makes 20. V is trimmed and cancelled by the app, so it cannot fail, and an over-budget event is raised. Pair A14.

**B-4 (Evidence). M9 proves nothing as written.** If `isTileWhole` reads the set alone, the accessor says "whole" for a tile never asked for. No tile is requested and every test fails at its setup. The mutation must touch `isFillComplete`'s loop only. Pair A17.

**B-5 (Correctness, an untrue limit).** C3 and §7 say at most one ask per tile per camera change. The manager asks a second time, once, when a mint is refused with `engine.connections_exhausted`. F9 uses exactly that. The B and C form states the exception. Pairs A3, A23.

**B-6 (Evidence, an untrue cost statement).** §5 says the change "adds no work per frame or per row". Each new ask makes the engine read, and the page decode, the tile's rows again. Pair A22 (and A7).

All six are closed by the pairs. No redesign is needed.

# THE TEN TOPICS

**1. The rulings.**

| Ruling | In the form | Pair |
|---|---|---|
| ADV-2026-12-22-20 item 1, draft taken, committed once corrected | no authority line | A1 |
| item 2, point 1, the session remembers | §2.1 agrees | A1 |
| point 2, KNOWN-LIMITATIONS words the advisor's | §7 still says "if ruled" | A26 |
| point 3, no ADR-028 note | §2.5 agrees | — |
| point 4, once per camera change, never by itself | §2.3, §8 item 6 agree; the retry is missing | A3, A23 |
| points 5 and 6, left as today and recorded on a node | §2.4 says left, not where recorded | A8 |
| point 7, accepted | §2.2 agrees | — |
| point 8, the suite is in this piece | §4.2 agrees | — |
| point 10, two pieces, their order | §5, §9 agree | A1 |
| point 11, nothing of the release branch | §1 agrees | A1 |
| ADV-2026-12-22-26, S1 | §0.1 still says S2 | A1 |
| the same, the app's run | §0.2 lacks it | A2 |

One place says S2. One is open though ruled. The authority line is missing for both rulings.

**2. F-1 to F-7.**

| Fact | Main | After B and C | Note |
|---|---|---|---|
| F-1 | holds | holds | own cancels never reach `onTerminal`; its comment says so |
| F-2 | holds | holds | cleared after the "planned" return |
| F-3 | holds | holds | two readers, no other found by search |
| F-4 | holds | holds | except over budget without headroom, or no room in the queue; C2 says so |
| F-5 | holds | holds, in other words | the latch then reads the cut-short mark; it also reads the plan's own vertex total |
| F-6 | holds | holds | an own delivery also leaves the tile's `lostIds` |
| F-7 | holds | holds | its comment says so |

The design works on the B and C code. `isTileWhole` joins the canvas's answer, lost rows included, with the new key.

**3. The trap.** In every path the form describes, the set stays in the session, and no failure reaches a mark or `setOverBudget`. The one exception is B-1. With A6, none is left by reading. ADR-028's rule on lost ids is untouched: the piece writes no lost id and clears none, and F10 tests that the two facts stay apart.

**4. What the user is told.**

| State | Sentence | True? | Cause |
|---|---|---|---|
| Right after the failure | part of this view failed to load | yes | right |
| After a small pan, during the new ask | the same, still standing | the "finished" half is not true while filling; ruled left (point 6) | right |
| Fails again | the same | yes | right |
| Refused before a stream, retry included | some areas were not loaded | yes | none named; accepted (point 7) |
| Ends clean | the complete sentence | yes | — |
| Cancel during the ask, at once | filling stopped | yes | right |
| **Next plan after that Cancel** | **form as drafted: the render budget** | **wrong cause, B-1.** With A6: the failure sentence after the next failure | wrong, then right |
| After a filter change | cleared, then a new fill | yes | — |
| Over-budget latch from another tile | the over-budget sentence | yes | names the budget only |
| T itself trimmed earlier, a later stream fails | over-budget with its ending | the ending may be untrue; ruled left (point 5) | may be wrong |
| T out of view | the complete sentence | yes, of that view | — |

**5. ADR-028.** No clause is changed or narrowed. Clarification 2, Amendment 2(c), reopen condition 2 and Amendment 3 are kept, and 2(c) is better kept than today. "No note" is right. One clause of the note proposed with B and C needs care because of A6; see the advisor's part.

**6. The constitution.**
- docs/01 principle 7: kept. Asking again stays cancellable; A6 keeps Cancel honest. Derived rule "Never block the canvas": one of three stream slots, once per camera change.
- docs/01 principle 8: this is what the piece serves; B-1 was the one breach.
- docs/02: one product file in the shell; no protocol, kernel or MCP surface. No bulk data moves to the control plane.
- ADR-006: a read, class 1, no undo claimed.
- ADR-010 rule 5: the resident set stays derived state, and a known gap is signalled. Rule 7: the failure is shown and logged, and §2.3 states the recovery.
- The three design rules: §2.7's three quotes match the filed message's item 5 lines word for word. Kept.
- Cross-module seams: none is new. `isTileWhole` has two product callers. The end-to-end proof from the real shape is §4.2.

**7. KNOWN-LIMITATIONS and other user text.**

| Place | Effect of this piece | Whose words |
|---|---|---|
| Item 31 | incomplete: good rows before the bad one can be missing, and the view says so at each move | the human's as approved, with later parts the advisor's or marked placeholders, by its own comment |
| An item for lead A | none found on main by search; if one lands first, this piece removes it | the advisor's, by point 2 |
| Item 7 | not made untrue; it never named the failure sentence | the human's, two quoted sentences the advisor's |
| The paragraph on refused tiles after item 15, and item 56 | still true | mixed, by their comments |
| Walkthrough row L6 | says the failure sentence is "NOT reachable on demand without fault injection"; the filed run of the app already reached it with a file | not settled; no row changes here |
| `README.md` | no sentence found by search | — |

Proposed for item 31, after its sentence that ends "the stream ends at that row":

```text
proposed, the advisor's words
What that stream had not yet delivered for its area of the map is not drawn, and that can include rows before the one it stopped at. The status line then says that part of this view failed to load. While the view is within its render budget, each pan or zoom over that area asks for it again. A row that cannot be read stops it again, and the sentence comes back.
```

Clause check: undelivered rows — the engine drops the batch it was building (the form's §2.4). The sentence — `SETTLED_PARTIAL_FAILURE_TEXT` with a failure on record. Asking again — F-4 with the new set. For the source comment, not the text: a full tile queue can also put the ask off, and a failure of the first look has its own sentence (item 56).

Only if an item for lead A stands on main when this piece builds, and the release branch keeps the fault:

```text
proposed, the advisor's words
On the v0.2 branch, not on `main`: when the data for an area of the map stops part-way, the status line says that part of the view failed to load. After the next pan or zoom it can say that all features in view are shown, while some of that area is still missing, and the app does not ask for it again.
```

That text rests on a run in one test process with the caps changed (the PLAN node's record).

**8. Claims, tests, mutations, order, suite.**

| Mutation | Predicted red | Right? |
|---|---|---|
| M1 | F8, F9 | yes |
| M2 | F1, F2, F3, F5 | yes; others fail too |
| M3 | F9 | yes |
| M4 | F6 | yes |
| M5 | F4 | yes |
| M6 | F2 | yes |
| M7 | F11 | yes |
| M8 | F7 | yes, once F7's rows are given (A12) |
| M9 | F10 | only as A17 has it |
| M10 (new) | F5, F8 | drawn rows let go at a failure; F5 had no mutation of its own property |
| M11 (new) | F12 | B-1 |

- C1 to C6 are each falsifiable. C4 needs "while the tile stays in view": leaving the view during the ask clears the tile.
- R1's set is right once F8 and F10 are repaired, and gains F12.
- The order is right: B and C, this piece, then row 34's choice 1 and the shell's half of the covering fix.
- **What the suite can see:** the engine's real refusal, the kind and code that reach the page, both sentences, a second stream for the same tile (the terminal line carries tile, stream, kind and detail).
- **What it cannot see:** why a run is void other than by its precondition; row order; the retry; Cancel; any other file; timing; macOS or Linux. The bad row's box may meet several tiles, so K must be one that has both a failure and a batch (A16).
- **Repeated failure:** bounded to once per camera change plus the single mint retry. Said in full once A3, A7 and A23 are in.

**9. Scope and size.** Six files, one of them product code. The test file grows to at most 490 and the total to 835; the stop at 900 stands. `KNOWN-LIMITATIONS.md` comes as a seventh file by amendment before its line is written. §8 is sound; item 2 gains the Cancel case (A27). Four gates and no operator row are right. §9 needs no change.

**10. Posture.**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. More single-use tickets under the same limits; the origin rule is untouched.
- (c) What the page may call, its commands, `capabilities/`: changes nothing. The same two commands, called more often.

# CORRECTIONS

**A1** — §0.1, first bullet. NOT BLOCKING.
OLD
```text
- ADV-2026-12-22-07 item 4 (its own piece after B and C; the trap) and ADV-2026-12-22-09 items 2 and 3 (S2; the order).
```
NEW
```text
- ADV-2026-12-22-07 item 4 (its own piece after B and C; the trap) and ADV-2026-12-22-09 item 3 (the order).
- ADV-2026-12-22-26 item 1: the grade is S1. It replaces the S2 of ADV-2026-12-22-09 item 2.
- ADV-2026-12-22-20: the session remembers the failed tile; the `KNOWN-LIMITATIONS.md` words are the advisor's; no note for ADR-028; asked for once at each camera change and never by itself; two known gaps left as today and recorded on a node (§2.4); the end-to-end suite is in this piece; this piece follows B and C; nothing of the release branch.
```

**A2** — §0.2. NOT BLOCKING.
OLD
```text
**0.2 Evidence, not Authority.** The tester's probe on the leads beside row 34, cases A1 to A3 (`state/consults/`, 2026-12-22). The wrong-values probe at the open group, case L (the same folder and date).
```
NEW
```text
**0.2 Evidence, not Authority.** The tester's probe on the leads beside row 34, cases A1 to A3 (`state/consults/`, 2026-12-22). The wrong-values probe at the open group, case L (the same folder and date). One run of the app on main's code (`state/consults/2026-12-22-two-leads-to-a-false-complete-sentence-one-run-of-the-app-tester-report.md`): with a file of 27,226 rows, one of them unreadable, a drag of 8 pixels turned the failure sentence into the complete sentence while 582 of 3360 cells were not drawn, and no further request was seen.
```

**A3** — §1, C3. BLOCKING (B-5).
OLD
```text
3. **C3.** It is asked for at most once per camera change, and not again after a clean end. *Falsified by* F3 or F4.
```
NEW
```text
3. **C3.** It is asked for at most once per camera change, beside the manager's existing single retry of a mint refused with `engine.connections_exhausted`, and not again after a clean end. *Falsified by* F3 or F4.
```

**A4** — §1, C4. NOT BLOCKING.
OLD
```text
4. **C4.** The rows it delivered stay on the map through the next ask and a second failure. *Falsified by* F5.
```
NEW
```text
4. **C4.** While the tile stays in view, the rows it delivered stay on the map through the next ask and a second failure. *Falsified by* F5.
```

**A5** — §1, C5. BLOCKING (B-1).
OLD
```text
5. **C5.** A failure raises no over-budget status. *Falsified by* F6 receiving a `candidate-over-budget` event.
```
NEW
```text
5. **C5.** A failure raises no over-budget status, and neither does a Cancel while the failed tile is asked for again. *Falsified by* F6 or F12 receiving a `candidate-over-budget` event.
```

**A6** — §2.1, the reissue bullet, with one bullet added. BLOCKING (B-1).
OLD
```text
- `reissueUnrestricted` clears the set with its other per-generation state. This bounds the set and changes no behaviour: every tile is let go there, and a clean end deletes the key.
```
NEW
```text
- `reissueUnrestricted` clears the set with its other per-generation state. This bounds the set and changes no behaviour: every tile is let go there, and a clean end deletes the key.
- `relinquishFill` (Cancel) calls `markTilePartial` only for a stopped tile whose key is not in the set. The key already keeps such a tile incomplete and asked for again; the mark would tell its failure as the render budget at the next plan. One code line; its comment says why.
```

**A7** — §2.3. NOT BLOCKING.
OLD
```text
**2.3 A tile that always fails** is asked for once at each camera change over it. It uses one of the three stream slots for that time, and the failure sentence returns. A tile that fails before its first batch already behaves so.
```
NEW
```text
**2.3 A tile that always fails** is asked for once at each camera change over it, and never by itself. It uses one of the three stream slots for that time, its rows are streamed and decoded again and dropped as duplicates, and the failure sentence returns. A tile that fails before its first batch is already asked for again so.
```

**A8** — §2.4, second and third bullets. NOT BLOCKING.
OLD
```text
- While the tile is asked for again, the standing sentence still says that filling has finished.
- A tile that an earlier batch left trimmed still raises the over-budget sentence, whatever happened to its later stream.
```
NEW
```text
- While the tile is asked for again, the standing sentence still says that filling has finished. Recorded on the node over-budget-sentence-stays-up-through-a-fill.
- A tile that an earlier batch left trimmed still raises the over-budget sentence, whatever happened to its later stream. Recorded on the same node.
```

**A9** — §2.4, last bullet. BLOCKING (B-1).
OLD
```text
- Cancel still marks stopped tiles partial.
```
NEW
```text
- Cancel still marks a stopped tile partial when no failure of that tile stands, and the next plan then shows the over-budget sentence, as today.
```

**A10** — §3.2, first line. NOT BLOCKING.
OLD
```text
**3.2 One file fixture, `broken-last-row.parquet`,** made by a new ignored test in `kernel/tests/manual_walkthrough_fixtures.rs` named generate_the_broken_last_row_fixture, through `GeometryMode::RowsWithBounds` with `with_covering_bbox`. Points, declared LV95, in this row order:
```
NEW
```text
**3.2 One file fixture, `broken-last-row.parquet`,** written to `target/fixtures/manual-walkthrough` by a new ignored test in `kernel/tests/manual_walkthrough_fixtures.rs` named generate_the_broken_last_row_fixture, through `GeometryMode::RowsWithBounds` with `with_covering_bbox`. Points, declared LV95, in this row order:
```

**A11** — §4.1, the default. NOT BLOCKING. (F4 needs 16 vertices, so A may own no row.)
OLD
```text
**4.1 New file `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx`**, describe "a tile whose stream failed after it had delivered rows". Unless a test says otherwise, T sends [2, 3] and then `ProducerFailed`, A has ended clean, the view is S, and a "small move" stays inside T.
```
NEW
```text
**4.1 New file `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx`**, describe "a tile whose stream failed after it had delivered rows". Unless a test says otherwise, T sends [2, 3] and then `ProducerFailed`; A sends [2] after T did, which is dropped as a duplicate, and ends clean, so A owns no row; the view is S, and a "small move" stays inside T. No test but F7 may pass the cap of 19.
```

**A12** — §4.1, F7's two lines. NOT BLOCKING.
OLD
```text
  - T is cut by the cap under its first stream, with the resident total left under nine tenths of the cap. A small move asks again; that stream fails.
  - Expected: a `candidate-over-budget` event before the second stream; after its failure, the over-budget sentence with its settled ending.
```
NEW
```text
  - The view meets A, T and row 1's box throughout. A sends [5] and completes; T sends [2, 3, 4] in one batch, which would make 20 vertices, and is cut to two rows, so 16 stand, under nine tenths of the cap. A small move that keeps A and T in view asks for T again; that stream fails.
  - Expected: a `candidate-over-budget` event before the second stream; after its failure, the over-budget sentence with its settled ending.
```

**A13** — §4.1, F8's first line. BLOCKING (B-2).
OLD
```text
  - T fails; the view moves over V only; V completes with [7, 8]. Expected: the complete sentence, and T still resident.
```
NEW
```text
  - T fails; the view moves over V only; V sends [7] and completes (16 vertices with rows 1, 2 and 3). Expected: the complete sentence, and T still resident.
```

**A14** — §4.1, F10's first line. BLOCKING (B-3).
OLD
```text
  - A sends [2, 5] and stays in flight; T sends [2, 3] and stays in flight; V sends [7] and fails. The view moves to S2, so A goes and T loses row 2. T completes; V sends [7, 8] and completes.
```
NEW
```text
  - The first view meets A, T and V. A sends [2] and stays in flight; T sends [2, 3] and stays in flight; V sends [7] and fails (16 vertices). The view moves to S2, so A goes and T loses row 2. T completes; V sends [7, 8] and completes (rows 1, 3, 7 and 8, 16 vertices).
```

**A15** — §4.1, F11's line, with F12 added after it. BLOCKING (B-1).
OLD
```text
  - T sends [2, 3, 4] and completes; one small move. Expected: one query; the complete sentence.
```
NEW
```text
  - T sends [2, 3, 4] and completes; one small move. Expected: one query; the complete sentence.
- **F12**, "failed tile, F12: a Cancel during the new ask does not turn the failure into the over-budget sentence".
  - T fails; one small move; T's second stream sends [2, 3] and is still running; `relinquishFill` is called, as the app's Cancel does; one more small move. Expected first: three queries for T. T fails: the failure sentence; rows 2 and 3 resident; no `candidate-over-budget` event over the run.
```

**A16** — §4.2, preconditions. NOT BLOCKING.
OLD
```text
- **Preconditions, else VOID:** a `candidate-tile-terminal` line in the session log names a tile K with a kind other than `Completed`; the render trace shows at least one batch for that stream; after the drag, the square is still in view.
```
NEW
```text
- **Preconditions, else VOID:** a `candidate-tile-terminal` line in the session log names a tile with a kind other than `Completed`, and the render trace shows at least one batch for that same stream; K is the first tile for which both hold, since more than one may fail; after the drag, the square is still in view.
```

**A17** — §4.4, M9, with two rows added. BLOCKING (B-4, B-1).
OLD
```text
| M9 | `isTileWhole` reads the set alone | F10 |
```
NEW
```text
| M9 | `isFillComplete`'s loop reads the set alone; the accessor still calls `isTileWhole` | F10 |
| M10 | the failure also calls `canvas.clearTile(tileKey)` | F5, F8 |
| M11 | `relinquishFill` marks every stopped tile partial, as on the base | F12 |
```

**A18** — §4.4, the comment line. BLOCKING (follows A15 and A17).
OLD
```text
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M2 for F1, F3 and F5; M6 for F2; M5 for F4; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.
```
NEW
```text
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M2 for F1 and F3; M6 for F2; M5 for F4; M10 for F5; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11; M11 for F12. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.
```

**A19** — §5, R1. BLOCKING (follows A15).
OLD
```text
- **R1, red on the base.** All test changes, the product file at the base. Predicted to fail exactly: F1, F2, F3, F4, F5, F6, F8, F9, F10. F7 and F11 pass.
```
NEW
```text
- **R1, red on the base.** All test changes, the product file at the base. Predicted to fail exactly: F1, F2, F3, F4, F5, F6, F8, F9, F10, F12. F7 and F11 pass.
```

**A20** — §5, R3. NOT BLOCKING.
OLD
```text
- **R3, M1 to M9** as §4.4 predicts. After each, the product file matches the head again.
```
NEW
```text
- **R3, M1 to M11** as §4.4 predicts. After each, the product file matches the head again.
```

**A21** — §5, the gate's repeats. NOT BLOCKING.
OLD
```text
**The gate repeats** R1, R2, M1, M3 and M4, and reads the reports of E1 and E2.
```
NEW
```text
**The gate repeats** R1, R2, M1, M3, M4, M9 and M11, and reads the reports of E1 and E2.
```

**A22** — §5, the timed series. BLOCKING (B-6).
OLD
```text
**A timed series is not owed:** the change is one set read per covering tile per plan and one write per terminal. It adds no work per frame or per row, and it claims no speed.
```
NEW
```text
**A timed series is not owed:** the change claims no speed. Its own code is one set read each time a tile's completeness is read, one write per terminal and one read per tile a Cancel stops, and none per frame. Its effect costs more: each new ask of a failed tile streams and decodes that tile's rows again, at most as §7's bound allows. If a cost is ever suspected, the count of tile queries per camera change would show it.
```

**A23** — §7, the bound. BLOCKING (B-5).
OLD
```text
- **Declared bound:** at most one ask per tile per camera change. The set holds at most one key per tile that failed since the last reissue.
```
NEW
```text
- **Declared bound:** at most one ask per tile per camera change, beside the manager's existing single retry of a mint refused with `engine.connections_exhausted`. The set holds at most one key per tile that failed since the last reissue.
```

**A24** — §7, the test file's size. NOT BLOCKING.
OLD
```text
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 450 |
```
NEW
```text
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 490 |
```

**A25** — §7, the total. NOT BLOCKING.
OLD
```text
| **In all, 6 files** | **795** |
```
NEW
```text
| **In all, 6 files** | **835** |
```

**A26** — §7, KNOWN-LIMITATIONS. NOT BLOCKING.
OLD
```text
- A `KNOWN-LIMITATIONS.md` change, if ruled, is added by an amendment before its line is written.
```
NEW
```text
- The `KNOWN-LIMITATIONS.md` change is ruled part of this piece (ADV-2026-12-22-20 item 2, point 2): item 31, and the item for this fault if one is on main by then. The words are the advisor's. An amendment adds the file, its size and the words before a line of it is written.
```

**A27** — §8, item 2. BLOCKING (B-1).
OLD
```text
2. A failure sets a mark of the resident set, or reaches `setOverBudget`.
```
NEW
```text
2. A failure sets a mark of the resident set, or reaches `setOverBudget`; or a Cancel marks partial a tile whose key the new set holds.
```

No pair changes text the app shows.

# TO THE ADVISOR

**Questions**
1. **B-1's repair: take A6's one line?** Default: yes. The alternative is to leave the wrong cause and declare it, which I do not recommend: it is the trap ADV-2026-12-22-07 item 4 names. If yes, the reviewer reads A6, A15 and M11 narrowly, since that gate did not see them.
2. **The ADR-028 note proposed with B and C.** It says the latch counts a covering tile "that was trimmed or stopped before its end". After A6, a tile stopped while a failure of it stands is not counted. The note lands first and describes the B and C code truly. Default: leave it, or add the clause below now. It is ADR text, so its approval follows the note's own route.
3. **The Cancel case with no failure before it** stays as today (A9): Cancel, then a move, shows the render budget as the cause until the tile ends clean. It is on main now and is not on a node I found. Default: record it on over-budget-sentence-stays-up-through-a-fill.
4. **Walkthrough L6** says the failure sentence cannot be reached without fault injection. The filed app run reached it. A words correction elsewhere, not in this piece.

**Words, all proposed**
- Item 31, and the conditional item for the release branch: the two fences under topic 7.
- For question 2, only if wanted:

```text
proposed, for the note's Decision
the latch counts a covering tile that was trimmed, or that the user stopped before its end while no earlier failure of it stood
```

**For the custodian:** the PLAN node `a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan` still shows S2 in its record and an empty `depends_on`. At 21cc26f3 that is expected for the grade; the dependency on the B and C node is owed.

# TO THE HUMAN

Nothing from this gate.

# FILES READ

Whole:
- D:/wt-data/leada-fgate-1222/a/: form-a.md, adv-20.md, adv-26.md, form-bc-setA.md
- In D:/wt/read-main-21cc26f3/:
  - state/drafts/2026-12-22-a-tile-whose-stream-failed-part-way-is-not-asked-for-again-and-reads-complete-lead-a-form-architect-draft.md
  - state/consults/2026-12-22-two-leads-to-a-false-complete-sentence-one-run-of-the-app-tester-report.md
  - frontends/shell/src/residency/: candidateArmSession.ts, residencyStatus.ts, candidateArmSession.realIngest.test.tsx
  - frontends/shell/src/streaming/tileViewportStreamManager.ts
  - frontends/shell/src/canvas/: tileResidentSet.ts, tileIngest.ts
  - frontends/shell/e2e/colour-refill.mjs
  - docs/01_Principles.md, docs/02_Architecture.md
  - docs/adr/ADR-006-lineage-undo-side-effects.md, docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md

In part or by search (same checkout):
- frontends/shell/src/canvas/: WorkingCanvas.tsx (the latch and `clearTile`), tileGridConstants.ts
- frontends/shell/src/App.tsx (the Cancel handler); frontends/shell/src/residency/candidateArmSession.test.ts (one Cancel test); the shell's other tests, for two names
- KNOWN-LIMITATIONS.md items 1 to 16 and 31, and by search; frontends/shell/MANUAL-WALKTHROUGH.md row L6 and by search; README.md by search
- governance/PLAN.yaml, five nodes; engine and kernel Rust files, for `FIRST_TARGET_BATCH_BYTES`; kernel/tests/manual_walkthrough_fixtures.rs, two generators
- docs/adr/ADR-010-render-frames-origins-boundaries.md rules 5 to 7; ADR-019, ADR-020 and docs/09_Security_and_Privacy.md by search
- the human's message of 2026-12-17 in state/directives/, the three rule lines by search

# NOT READ

The release branch; `engine/src/wkb.rs` and the batch builder (that good rows go with the bad one is the form's statement, not checked by me); the fixture writer's own checks on a WKB cut short; `lib.mjs`; docs/08; the other gate's report on this form.

# DEPARTURES

- The hashes were not recomputed, and the 60 minutes were not measured: I have no shell and no clock.
- My reading was interrupted once by a context limit; the form was read again whole before the pairs were written.
- One search named a docs/09 file that does not exist and returned an error; I then found the right file.

No call was refused.

---

VERDICT: PASS WITH NOTES — lead A, a failed tile stream, form gate, architect: blocking 6; corrections 27; F-1 to F-7 hold at main 7 of 7, after B and C 7 of 7; false or wrong-cause sentences 3 (with the added question's yes: 2); ADR-028 untouched yes; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: form-a.md (sha256 as given, not recomputed) at main 21cc26f3.

REPORT PATH: state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-form-gate-architect.md

**This is the second part of my report.** The first part, with the six blocking points, the ten topics and pairs A1 to A27, was handed back before this question reached me and was acknowledged as delivered. It stands whole; this part goes at its end. If the first part did not arrive, say so and I send it again. The verdict and its counts are the first part's; only the bracket on the sentence count is new.

**Every outcome of a test or a mutation is a PREDICTION, made by reading. Nothing was run.**

# THE ADDED QUESTION (ADV-2026-12-22-31 item 6): does the clearing of the failed-load sentence belong in lead A's piece?

**Yes.** Two code lines in the session, one test, two mutations. No word of a string changes.

## Grounds

1. **This piece makes the case ordinary.** On the base, a tile that failed after rows is not asked for again, so its sentence is replaced at the next plan, by the false complete sentence. After this piece the sentence stands, at every pan, through the fetching of the very tile it speaks of. "Filling has finished for this view" is then untrue.
2. **The form's own stop names it.** §5 stops for a sentence that is untrue and was not shown there before. During the new ask, that is this sentence. A "no" needs an exception written there (pair N1).
3. **The way is built and tested.** The complete sentence is cleared so today, and the not-loaded sentence after B and C. After B and C this is the last of the three "at rest" sentences that would outlive its fill.
4. **The rule about a standing "Filling stopped" status holds.** The failure branch needs a plan to have run, and Cancel and a reissue both set the flag false.

**The strongest ground against:** while the tile is fetched, the user reads an empty place, though part of the view is still missing. A row that never reads makes the sentence blink once per pan. It does not win: nothing false is said, the sentence returns when the tile fails again, Cancel is offered meanwhile, and every fill after the complete sentence looks the same today. The walkthrough expects "no status text DURING" such a fill.

## What it touches

| Matter | Answer |
|---|---|
| Strings | none reworded. One changes its moment: `SETTLED_PARTIAL_FAILURE_TEXT` goes at the plan, not at the end of the fill |
| First status place | `emitResidencyStatus`, the `settled-partial-failure` branch: `standingWithinBudgetComplete = false;` becomes `true` |
| Second status place | the first look's `onTerminal`: a look that failed after rows, before any plan, sends the same sentence itself and sets no flag. `firstLookFailureStanding` must be set there too, or the sentence stands through the first tile fill |
| How it is cleared | by the two existing sends of `candidate-fill-progress`; no new send |
| Over-budget sentence and latch | not reached |
| Existing tests that hold today's behaviour | none found. Read: B1's failed-tile test, SR-B2-apply, SR-B3, SR-A-apply-failed, U-FL2 (c). The rest by searching for the failure status and its words |
| Posture | (a), (b) and (c): changes nothing |

## Rules and ADR text

- **None speaks against it.** ADR-028 Amendment 2(c) speaks for it: "a claim never outlives its premise". So do ADR-010 rule 5 and docs/01 principle 8.
- Amendment 2(c) also carries entry 36's rule that "silence and staleness never represent state". Silence during a fill is how the app already reads that rule for the complete sentence.
- **One sentence of the note proposed with B and C would become untrue.** Its "What is left" says the failed-load sentence can still stand through the next fill. If the answer is yes, change that sentence before the note lands; then this piece still needs no note of its own. ADR text, so it follows the note's own route:

```text
proposed, in place of the last sentence of "What is left"
The sentence for a part of the view that failed to load is not changed here; it is left to the piece on a tile whose stream failed.
```

## If the advisor says yes: the pairs

All NOT BLOCKING until ruled. After a yes they are part of the form. They work with A1 to A27: **six of them replace a pair of the first part**, and the rest stand on lines no other pair names. The custodian adds the ruling's id to §0.1.

| Replaces | With |
|---|---|
| A8 | Y6 |
| A15 | Y9 |
| A17 | Y10 |
| A18 | Y11 |
| A19, A20, A21 | Y12, Y13, Y14 |
| A24, A25 | Y15, Y16 |

(That is nine pairs in six rows; count by the rows' left column.)

**Y1** — §1, first line.
OLD
```text
C1 to C5 hold in the harness of §3.1: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked and the cap lowered.
```
NEW
```text
C1 to C5 and C7 hold in the harness of §3.1: the real session, manager, canvas, decode, ingest and resident set, with the kernel's boundary mocked and the cap lowered.
```

**Y2** — §1, after C6.
OLD
```text
6. **C6.** In the app, on the file of §3.2, the failed tile is asked for again after one small drag, and the complete sentence does not show. *Falsified by* the suite of §4.2.
```
NEW
```text
6. **C6.** In the app, on the file of §3.2, the failed tile is asked for again after one small drag, and the complete sentence does not show. *Falsified by* the suite of §4.2.
7. **C7.** Within the render budget, a standing failure sentence goes when a plan leaves tiles to fetch, whether a tile or the first look had failed. *Falsified by* F1, F3 or F13, at the status line during the fill.
```

**Y3** — §2.1, last bullet.
OLD
```text
- Comments at the set and at `isTileWhole` say that neither may reach the canvas's marks, and why.
```
NEW
```text
- Comments at the set and at `isTileWhole` say that neither may reach the canvas's marks, and why.
- `emitResidencyStatus`, the `settled-partial-failure` branch: `standingWithinBudgetComplete` is set to true in place of false. The function's existing send of `candidate-fill-progress` then clears the failure sentence when a plan leaves tiles to fetch.
- The first look's `onTerminal`: after its own send of the failure sentence, before any plan, `firstLookFailureStanding` is set to true, as it is after the other first-look failure. The next plan's existing send clears it.
- The doc comments of both flags, and the comment above the clearing send, name the failure sentence too. Both flags keep their names.
```

**Y4** — §2.2.
OLD
```text
**2.2 What the user is told.** No string changes, and no code that builds a line changes. `SETTLED_PARTIAL_FAILURE_TEXT` stands where the complete sentence stood. If the new ask is refused before a stream starts, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows.
```
NEW
```text
**2.2 What the user is told.** No string changes, and no code that builds a line changes. At rest, `SETTLED_PARTIAL_FAILURE_TEXT` stands where the complete sentence stood. It goes when a plan leaves tiles to fetch; nothing takes its place until the fill comes to rest or another status is sent. If the new ask is refused before a stream starts, `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` shows.
```

**Y5** — §9, both build gates.
OLD
```text
- **Both build gates** say in so many words: no failure can reach the over-budget latch; no word of a string changed; no code that builds a shown line changed.
```
NEW
```text
- **Both build gates** say in so many words: no failure can reach the over-budget latch; no word of a string changed; no code that builds a shown line changed; by the two flag lines of §2.1 only the failure sentence goes at another moment than before.
```

**Y6** — §2.4, second and third bullets. Replaces A8.
OLD
```text
- While the tile is asked for again, the standing sentence still says that filling has finished.
- A tile that an earlier batch left trimmed still raises the over-budget sentence, whatever happened to its later stream.
```
NEW
```text
- While a failed tile is fetched again, nothing in the status line says that part of the view is still missing. The sentence returns if the tile fails again.
- A tile that an earlier batch left trimmed still raises the over-budget sentence, whatever happened to its later stream. Recorded on the node over-budget-sentence-stays-up-through-a-fill.
```

**Y7** — §4.1, F1.
OLD
```text
  - Expected: two queries for T; the failure sentence; `isFillComplete` false.
```
NEW
```text
  - Expected: two queries for T; the status line shows nothing while T is fetched again; `isFillComplete` false. T fails: the failure sentence.
```

**Y8** — §4.1, F3.
OLD
```text
  - Three small moves, T failing each time. Expected: four queries in all, none between moves, the failure sentence after each failure.
```
NEW
```text
  - Three small moves, T failing each time. Expected: four queries in all, none between moves; the failure sentence after each failure, and nothing in the status line from each move's plan to the next failure.
```

**Y9** — §4.1, F11's line, with F12 and F13 after it. Replaces A15; F12 is unchanged from it and stays BLOCKING.
OLD
```text
  - T sends [2, 3, 4] and completes; one small move. Expected: one query; the complete sentence.
```
NEW
```text
  - T sends [2, 3, 4] and completes; one small move. Expected: one query; the complete sentence.
- **F12**, "failed tile, F12: a Cancel during the new ask does not turn the failure into the over-budget sentence".
  - T fails; one small move; T's second stream sends [2, 3] and is still running; `relinquishFill` is called, as the app's Cancel does; one more small move. Expected first: three queries for T. T fails: the failure sentence; rows 2 and 3 resident; no `candidate-over-budget` event over the run.
- **F13**, "failed tile, F13: the failure sentence of a first look goes when the next plan starts a fill".
  - The look sends row 1 and then `ProducerFailed`, before any plan. Expected: the failure sentence. The view moves to S. Expected: one query for T, and the status line shows nothing. T sends [2, 3, 4] and completes: the complete sentence.
```

**Y10** — §4.4, M9 and the new rows. Replaces A17; M9 to M11 are unchanged from it and stay BLOCKING.
OLD
```text
| M9 | `isTileWhole` reads the set alone | F10 |
```
NEW
```text
| M9 | `isFillComplete`'s loop reads the set alone; the accessor still calls `isTileWhole` | F10 |
| M10 | the failure also calls `canvas.clearTile(tileKey)` | F5, F8 |
| M11 | `relinquishFill` marks every stopped tile partial, as on the base | F12 |
| M12 | the `settled-partial-failure` branch of `emitResidencyStatus` sets the flag to false, as on the base | F1, F2, F3, each at "the status line shows nothing" |
| M13 | the first look's own send of the failure sentence does not set `firstLookFailureStanding`, as on the base | F13 |
```

**Y11** — §4.4, the comment line. Replaces A18.
OLD
```text
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M2 for F1, F3 and F5; M6 for F2; M5 for F4; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.
```
NEW
```text
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M2 for F1; M6 for F2; M12 for F3; M5 for F4; M10 for F5; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11; M11 for F12; M13 for F13. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.
```

**Y12** — §5, R1. Replaces A19.
OLD
```text
- **R1, red on the base.** All test changes, the product file at the base. Predicted to fail exactly: F1, F2, F3, F4, F5, F6, F8, F9, F10. F7 and F11 pass.
```
NEW
```text
- **R1, red on the base.** All test changes, the product file at the base. Predicted to fail exactly: F1, F2, F3, F4, F5, F6, F8, F9, F10, F12, F13. F7 and F11 pass.
```

**Y13** — §5, R3. Replaces A20.
OLD
```text
- **R3, M1 to M9** as §4.4 predicts. After each, the product file matches the head again.
```
NEW
```text
- **R3, M1 to M13** as §4.4 predicts. After each, the product file matches the head again.
```

**Y14** — §5, the gate's repeats. Replaces A21.
OLD
```text
**The gate repeats** R1, R2, M1, M3 and M4, and reads the reports of E1 and E2.
```
NEW
```text
**The gate repeats** R1, R2, M1, M3, M4, M9, M11, M12 and M13, and reads the reports of E1 and E2.
```

**Y15** — §7, sizes of the product file and the test file. Replaces A24.
OLD
```text
| `frontends/shell/src/residency/candidateArmSession.ts` | 60 |
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 450 |
```
NEW
```text
| `frontends/shell/src/residency/candidateArmSession.ts` | 74 |
| `frontends/shell/src/residency/candidateArmSession.failedTile.test.tsx` | 530 |
```

**Y16** — §7, the total (74 + 530 + 190 + 80 + 14 + 1). Replaces A25.
OLD
```text
| **In all, 6 files** | **795** |
```
NEW
```text
| **In all, 6 files** | **889** |
```

**Y17** — §7, the stop.
OLD
```text
- An overrun is recorded as class 8, with this section not edited. Past 900, stop.
```
NEW
```text
- An overrun is recorded as class 8, with this section not edited. Past 950, stop.
```

**The other tests and the suite need no change.** F4 to F12 read the status at rest, after a Cancel, or over budget. The suite's assert (d) asks for no complete sentence during the fill and the failure sentence at quiet; both hold with an empty line between.

**The reviewer** reads Y3, Y7 to Y10 narrowly, with A6 and F12, since that gate did not see them.

## If the advisor says no

- **What the user sees:** through the drag and the whole new ask, "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.", while that part is being loaded. The failure half stays true until the rows arrive. The finished half is untrue. At rest the right sentence follows.
- **Where it is recorded:** §2.4 of this form, through A8, and the node over-budget-sentence-stays-up-through-a-fill. That node's title and record speak only of the over-budget sentence, so its title must be widened, or a node added.
- **One pair is then needed,** or the build meets its own stop at once. With a no it is BLOCKING; with a yes it falls away.

**N1** — §5, the last stop.
OLD
```text
- A sentence is shown when it is untrue and was not shown there before.
```
NEW
```text
- A sentence is shown when it is untrue and was not shown there before, other than the failure sentence through a later fill, which §2.4 names.
```

## My word to the advisor

Take the yes, in this piece. The piece creates the ordinary case, and the repair is two flag lines beside the ones it already edits. It overrides point 6 of ADV-2026-12-22-20 for this sentence only.

A correction to the note under the replacement table: Y6, Y9, Y10, Y11, Y12, Y13, Y14, Y15 and Y16 replace nine pairs (A8, A15, A17, A18, A19, A20, A21, A24, A25). Where I wrote six above, nine is right.

# FILES READ FOR THIS PART

- C:/dev/spatial-ide/state/drafts/2026-12-22-leads-b-and-c-the-not-loaded-sentence-cleared-when-a-fill-starts-architect-paper.md, whole
- D:/wt/read-main-21cc26f3/:
  - frontends/shell/src/residency/candidateArmSession.ts (the status function, both flags, the first look's terminal, the plan)
  - frontends/shell/src/residency/candidateArmSession.refusal.test.ts, from its first test to its end
  - frontends/shell/src/residency/candidateArmSession.test.ts (B1 and U-FL2), the rest by search
  - residencyStatus.ts, residencyStatus.test.ts and MANUAL-WALKTHROUGH.md by search
  - docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md, Amendment 2

**Not read for it:** the tests of the app shell that meet a failed stream, other than by search; the e2e suites, other than `colour-refill.mjs`.

**Departure:** this part comes as a second hand-back, because the first had gone when the question arrived.

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's form gate for lead A, ordered by ADV-2026-12-22-20 item 1, in the two hand-backs it came in, joined in one file with one rule between them, their lines without the two-space indent the message frame adds (46996 bytes, sha256 2a5d6f7f87046e48746b439fb86d662fc7a7d715c35d71817fbd8fb692913817). The first part stands whole; the second answers the question of ADV-2026-12-22-31 item 6, which reached the architect after the first had gone. The text both parts judge is the form inside the architect's filed draft (19703 bytes, sha256 2f1f68c076df9c214a8e82cbfa38a9cfe572e4d9e09f0ae47a5c0d66e161378d). The custodian checked by script that each of the twenty-seven and of the seventeen old places stands once in it and that within each part no two pairs name one line.*
