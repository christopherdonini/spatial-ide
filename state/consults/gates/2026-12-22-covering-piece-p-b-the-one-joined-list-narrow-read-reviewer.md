VERDICT: PASS WITH NOTES — piece P-B, narrow read of the one joined list: pairs accepted 48 of 60, changed 12, refused 0; own corrections 16, blocking 2; facts lost 1; strings equal byte for byte 4 of 4; S3 true yes; ADR-028 note clauses true 21 of 24; false complete in the model 0; sums right yes; contradictions left 3; points for the advisor 4; posture (a) changes nothing (b) changes nothing (c) changes P-A's one member of `viewport_query`, which the page now also sends as true
Reviewed: joined-form.md (sha256 8e255cbbf1074d9c44359ee1e3dc7eae3391b95f99a3ce1c577b7fc2b4fae14a) against main @ bdda7907416ef8874230cef80e1da09614a70425

Every outcome of a test or a mutation below is a PREDICTION. I read only; no build and no test was run. The two blocking pairs (N5, N8) are words. They carry out ADV-2026-12-22-42 item 1, which came after the join. The three contradictions are closed by my pairs. With N1 to N16 in, the form can be committed.

# By class

- **Correctness, blocking:** N5 and N8. The form sends the exception to ADR-034 Decision 4 (b) to the advisor; it is the human's.
- **Evidence:** none.
- **Correctness, not blocking:** N3 and N15 (what the session does in two rare orders of events), N13 and N2.
- **Documentation, to be fixed in the same commit:** N1, N4, N6, N7, N9 to N12, N14, N16.

# 1. The pairs

By script: the 60 pairs applied in order to form-pb.md give joined-form.md exactly. Each OLD stood once.

**Changed (12)**

| Pair | Why | Mine |
|---|---|---|
| J1 | adv-42 is not named as authority | N1 |
| J8 | "Once" is untrue when a later ask fails or is cut | N2 |
| J16 | a look refused at its mint or attach after a plan is not named as its end | N3 |
| J21 | the over-budget sentence can outlive its cause while the statement runs | N15 |
| J23 | row 3 says "withdrawn" also for a drag, where nothing is sent | N13 |
| J27 | "calls" does not cover a missing field or constant (T1, T2) | N4 |
| J32 | S17 has no part for N15 | N16 |
| J43 | the exception goes to the human; the Cancel limit goes on a node | N5, N6 |
| J49 | the one draft lacks the exception | N7 |
| J56 | what a later main-in brings is not named | N11 |
| J58 | as J43 and J49, in §9 | N8, N9 |
| J59 | the missing count is not at the share alone | N10 |

**Accepted (48)**

| Pairs | Reason |
|---|---|
| J2 | one base, by choice 5 |
| J3 | agrees with `kernel/README.md` on the two connection classes |
| J4, J5, J6 | facts and terms only; no contradiction found |
| J7 | the ask, however the last tile ended; matches the rest points |
| J9 | "each later plan", by choice 4 |
| J10, J11, J12 | claims that a named test holds |
| J13, J14 | the reader facts and the tile limit agree with `tileIngest.ts` |
| J15 | the model asks at most once a plan and never cuts for good |
| J17 | the order of the checks is that of `issueUntiledQuery`, the attempt last |
| J18 | budget first; the manager's flag is untouched |
| J19 | a plain completed end is a failure (S15) |
| J20 | `unavailable` survives a reissue; no start after a Cancel in the model |
| J22 | `describe`'s `covering_bbox` is `ds.covering().is_some()`, which the engine's refusal also tests |
| J24, J25 | the log and the refusal inside a reissue read as the code does |
| J26 | two end-to-end files, both used by a step |
| J28, J29, J30, J31 | each can be made; see topic 9 |
| J33, J34, J35 | the steps' results at the base follow from the code |
| J36 to J40 | each mutation turns its named test red; see topic 9 |
| J41, J44, J46 | all on P-B's base |
| J42 | the invalidator follows the predictions |
| J45, J57 | runs and suites named once |
| J47, J48 | the measure and its limit are stated |
| J50, J51, J52 | the sums are right |
| J53, J54 | the blocks on sight agree with §2 |
| J55 | posture line; agrees with topic 12 |
| J60 | the empty amendments section |

**The four strings, by script:** S1 88 bytes, S2a 41, S2b 45, S3 134. Each is equal and stands in one place of the form. The earlier S3 of adv-23 stands nowhere.

# 2. The sixty-nine blocks

36 and 33 make 69. None is left out, and none wrongly. A16's sentence on the argument rightly gave way, since the refusal stays as a second guard.

**One fact lost, minor:** the architect's remark that P-A's test name `viewportQuery sends unplaced_rows false on every request` says too much once the argument exists. N14 brings it back.

# 3. The ten places where a fact gave way

All ten hold.

1. **Base:** choice 5. What is left of the reviewer's fact is N11.
2. **Budget cut asked again:** choice 4; the model gives no cut for good.
3. **No column:** `unavailable`, choice 3.
4. **S9, M15:** the refusal is still reachable as a guard, so both halves stand.
5. **After a reissue:** `unavailable` from the start where the column is absent.
6. **The statement's own cut told at rest only:** confirmed. Every tile batch calls `emitResidencyStatus`, so telling it at any time would bring the sentence back.
7. **M14:** U1 is handed the attempt and stays green.
8. **M17:** with one test left in the sink the late batch would still be dropped. `pushTileBatch` does not refuse by filter, so with all three gone it is drawn and S11 is red.
9. **Refusal inside a reissue:** true for the statement only; the first look's refusal is told on the canvas.
10. **Two line counts:** the larger ones; the sums carry them.

# 4. S3, clause by clause

| Clause | Before P-C | After |
|---|---|---|
| "More rows with a missing or broken bounding box were found than the map loads." | true at the row limit and at the share: a further row was found | true |
| "Some may not be drawn;" | true: a tile may still bring some | true |
| "a narrower filter may load them." | true: the filter is part of the statement | true |

**The joined texts.** Each is true with S3 alone, and with S2a or S2b between.

- **S1:** "Filling has finished for this view. `<n>` features loaded, including any outside the view." + S3
- **Partial:** "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." + S3
- **Failure:** "Filling has finished for this view, but part of this view failed to load; pan or zoom to retry." + S3
- **Over budget:** "Showing `<n>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." with its ending "Filling has finished for this view — the render budget is full; pan or zoom to see other areas." or "Filling is paused until the next pan or zoom." + S3
- **With the count between:** the same four, then "1 row could not be read and is not drawn." or "`<n>` rows could not be read and are not drawn.", then S3.

Limits:
- S2 beside S3 occurs only at the row limit. At the share the count is not known and none is shown.
- After the failure sentence, S3 can stand only when a tile failed. A failed statement has no facts.
- In the last over-budget case S3 comes from an earlier answer in the same generation.

# 5. The model

A new model, written from the joined text. It is my reading and not the code.

| Run | States / steps | Result |
|---|---|---|
| the joined text | 4,612 / 13,907 | false complete 0; asked twice 0; cut for good 0; two streams 0; started after a Cancel 0; **never asked at a rest 35; no sentence at rest 15; wrong reading 20** |
| with N3 | 4,510 / 13,701 | all of these 0 |
| control M23, headroom | | cut for good 9 |
| control M24, no fifth rest point | | never asked 10; wrong reading 10 |
| control M25, attempt not compared | | started after a Cancel 803; two streams 34 |
| control M26, share first | | both cuts read as the share, 144 |
| control M30, no clear when the statement alone is asked | | stale sentence 35 more |

- **N3.** All 35, 15 and 20 begin with a look that is refused at its mint or attach after a plan. Every tile of the plan must end inside that one round trip, and `applyFilter`'s own recovery must fail too. That is not ordinary use, so it does not block.
- **N15.** 53 states show an over-budget sentence while the flag is down and work is running. In 12 of them the look still runs or is being minted, which is today's behaviour. In 39 the look has ended and the statement is running: the sentence now stands longer than on main, until the statement ends. With N15, 14 states are left and all are today's behaviour. The sentence is gone at every rest either way, so this does not block.
- The sentence that stands through a drag is outside the model (N13).

# 6. The order of the readings

§2.5 and §2.6 agree with each other and with `nextResidencyStatus` and `emitResidencyStatus`: the stopped status stays until the next plan, then the over-budget flag, work outstanding, failure, partial, complete. The one difference is §2.6 row 3 (N13): a camera change alone sends nothing.

# 7. The base

One commit, one name. The header, §4, §5 P1, §6 (probe and timed base) and §9 all use P-B's base.

# 8. The sums, by script

| | Files | Lines | Ceiling |
|---|---|---|---|
| Product | 11 | 457 | 520 |
| Tests | 24 | 1,985 | 2,200 |
| Documents | 7 | 183 | |
| Total | 42 | 2,625 | 46 files |

28 tests, 30 mutations, 5 steps, 14 timed cells (Q1 4, Q2 4, Q3 2, Q4 2, Q5 2). All right. N3 and N15 add a few product lines and N16 a few test lines; both ceilings hold. I left the declared numbers alone.

# 9. Tests and mutations

**Tests.** All 28 can be made, and none is counted twice.
- Red at the base: W1, K1b, A1, S1 to S8, S10 to S13, S15 to S17.
- Red in part, and the form says so: S9 (second half), S14 (at the ask), E5 (second half).
- Absent: I1, I2, U1, U2, Z1, Z2, T1, T2. T1 and T2 call functions that exist, with a field that does not. N4 makes the word fit.
- S7's and S17's second parts can be set up.
- No mutation names K1b, I1, I2, U1 or U2. S6, S7 and others run the same code, so this is an observation only.

**Mutations.** All 30 can be made, each on one place, and each turns its named tests red.
- M17 needs all three tests gone.
- M20 and M21 are held in the wiring file, where the real canvas runs.
- M26 is red only in S7's second part, M29 only in S9's first half, M30 only in S17's second part, as the table says.
- No claim and no mutation names a test that is not there.

# 10. The promises to others

| Promise | State |
|---|---|
| no worker before the human's word on ADV-2026-12-22-13 | said |
| the ADR-028 note in the advisor's words before the merge request | said; see topic 13 |
| the ADR-034 Note unchanged, T1 named | said |
| KNOWN-LIMITATIONS items 31 and 56 not touched by the worker | said |
| what the human sees before the merge (adv-40 item 4) | said; N7 and N9 add to it |
| the limits of adv-40 item 3 | all said; N10 makes one complete |
| no protocol number | none, by script |
| adv-42 item 1, the waiting line | **contradicted** by §5 and §9; N5, N8 |
| adv-42 item 4, the stopped sentence as a limit and on a node | the limit is said, the node is not; N6 |

**ADR-034 Decision 4 (b):** I agree with the architect. It is not kept in its letter where the statement ends without its counted end. The rider asks that a row be "refused by name or counted as unread and shown, never silently dropped". There the refused rows are neither. The place for the exception is the human's word.

# 11. Contradictions left

1. §5's gap and §9's condition send the exception to the advisor; adv-42 item 1 sends it to the human. N5, N8.
2. C6 says "Once the statement is answered", while §2.4 and §2.6 let a later ask fail or be cut, and then no fact stands. N2.
3. §2.6 row 3 says a sentence is withdrawn at a camera change not yet planned; nothing is sent then. N13.

# 12. Posture

- **(a) docs/09:** changes nothing. No new input, grant, socket or stored secret. The filter goes through the same admission.
- **(b) how the data plane admits a consumer (ADR-019, ADR-020):** changes nothing. The statement mints a ticket and attaches as every query does; the origin rule is untouched.
- **(c) what the page may call:** changes P-A's one member of `viewport_query`, which the page now also sends as true. No new command and no file under `capabilities/`.

# 13. The note for ADR-028

| # | Clause (paraphrased) | True | Place | Test |
|---|---|---|---|---|
| 1 | such a row cannot be relied on to answer an area | yes | F1 | E1 at the base |
| 2 | one statement, whole file, active filter, row limit | yes | §2.2, §2.5 | S2, S11 |
| 3 | Decisions 1 and 2 speak of tiles alone | yes | the ADR | no test |
| 4 | one reserved key, not a cell | yes | §2.3 | S2 |
| 5 | protected at every plan, not let go | yes | §2.3 | Z2, S2 |
| 6 | when it goes | yes | §2.5 | S11, S12 |
| 7 | a row brought first stays the other tile's | yes | today's de-duplication | S13 |
| 8 | the loss is recorded on the key | yes | §2.5, *Lost* | S13 |
| 9 | asked again after a later plan, unless at a limit | **no, in one case** | §2.4 | S13, U1 |
| 10 | the share is half the ceiling | yes | §2.3, §7 | the cut by I1, S6; no test of the value |
| 11 | stopped; the status says more were found | **says too much** | §2.5, §2.6 | S6, T1 |
| 12 | not asked again in that generation | yes | §2.4 | S6, U1 |
| 13 | the count is not known, none is shown | yes | §2.4, §2.6 | S6, U2 |
| 14 | a declared limit; a new filter starts again | yes | §2.5 | S11 for the filter |
| 15 | same ceiling; a tile in view may be trimmed | yes | §5's gaps | no test of its own |
| 16 | that view reads as over budget | yes | §2.6 | no test of its own |
| 17 | not settled while asked for or running | yes | §2.5 | S3 |
| 18 | what the complete sentence needs | yes | §2.5, §2.6 | S3, S4, S5, S13, T1 |
| 19 | a cut reads as the budget at rest; no latch | yes, but for the rest after a Cancel | §2.5 | S7; the latch has no assertion of its own |
| 20 | asked again after each later plan, once a plan | yes | §2.4 | S7, U1 |
| 21 | also for rows outside the view | yes | §5's gaps | no test |
| 22 | cut again in a full view | yes | §5's gaps | no test |
| 23 | class 1; no wire change beyond ADR-038; no claim | **no, the wire part** | §7 | no test |
| 24 | what reopens it | yes | §8, C8 | S3 to S5, S7, T1 |

**Eviction (5):** true. `evictTile` returns at once for a protected key, and the key is protected at every plan.

**9, a shared row.** If another tile brings the row back first, nothing is lost and nothing is asked. My words, for the end of that sentence:
```
and the statement is asked again after the next plan that finds the row still missing, unless it had already reached a limit.
```

**11 and 12, the share beside the new S3.** Where the same batch also meets the render budget, the budget wins. After a Cancel no fact stands. My words, for the sentence that begins "At the share":
```
Where a batch would take the key past the share, the stream is stopped. Unless that batch is also cut by the render budget, the status at rest, but for the one after a Cancel, says that more such rows were found than the map loads, and they are not asked for again in that generation.
```

**23.** The request member `unplaced_rows` is a wire change too, and ADR-038 decides only the counted end. My words, for "No wire change beyond ADR-038.":
```
This piece changes no wire; it uses the request member and the counted end that land with it (`SKP-V0.md`; ADR-038).
```

# My pairs

**N1** — header, Authority — NOT BLOCKING
OLD
```
**Authority:** ADV-2026-12-17-09 items 2 to 7; ADV-2026-12-21-10 items 2, 8, 9, 13 and 15; ADV-2026-12-22-07 item 5; ADV-2026-12-22-08; ADV-2026-12-22-21; ADV-2026-12-22-23 (the strings S1, S2a and S2b); ADV-2026-12-22-30 item 2, point 5, and ADV-2026-12-22-33 (the pieces before this one); ADV-2026-12-22-35 items 6, 7 and 9; ADV-2026-12-22-40 (both form gates, and the string S3); ADR-034 Decision 4 (b) and its Note; ADR-038; ADR-006 class 1; ADR-010 rules 5, 6 and 7; ADR-028 with its amendments and notes; docs/01 principles 7 and 8
```
NEW
```
**Authority:** ADV-2026-12-17-09 items 2 to 7; ADV-2026-12-21-10 items 2, 8, 9, 13 and 15; ADV-2026-12-22-07 item 5; ADV-2026-12-22-08; ADV-2026-12-22-21; ADV-2026-12-22-23 (the strings S1, S2a and S2b); ADV-2026-12-22-30 item 2, point 5, and ADV-2026-12-22-33 (the pieces before this one); ADV-2026-12-22-35 items 6, 7 and 9; ADV-2026-12-22-40 (both form gates, and the string S3); ADV-2026-12-22-42 (the four points of the joined list); ADR-034 Decision 4 (b) and its Note; ADR-038; ADR-006 class 1; ADR-010 rules 5, 6 and 7; ADR-028 with its amendments and notes; docs/01 principles 7 and 8
```

**N2** — §1, row C6 — NOT BLOCKING
OLD
```
| C6 | Once the statement is answered, the count, where it is known, and the limit fact stand in every reading at rest but the one after a Cancel | T2, S4, S5 |
```
NEW
```
| C6 | While the statement stands answered (§2.4), the count, where it is known, and the limit fact stand in every reading at rest but the one after a Cancel | T2, S4, S5 |
```

**N3** — §2.5, the rest points — NOT BLOCKING
OLD
```
- `askUnplacedRowsIfDue()`, called at the five rest points before `syncScanLiveness` and `emitResidencyStatus`: the end of a plan; a tile's terminal; a dropped tile (`onTileDropped`); the end of a look that followed a plan; and the end of `ingestAndMaybeEstablishFrame`, where the session may just have stopped the last tracked tile at the render budget by its own `cancelTile`, which brings no terminal. It asks only when all of these hold: a plan has run in this generation, and no Cancel since; no tile is tracked; no look is running or being minted; the session is neither stopped nor ended; the state is due. It sets `running` before any await, so the status and the scan see it at once.
```
NEW
```
- `askUnplacedRowsIfDue()`, called at the five rest points before `syncScanLiveness` and `emitResidencyStatus`: the end of a plan; a tile's terminal; a dropped tile (`onTileDropped`); the end of a look that followed a plan, a refusal at its mint or its attach included; and the end of `ingestAndMaybeEstablishFrame`, where the session may just have stopped the last tracked tile at the render budget by its own `cancelTile`, which brings no terminal. It asks only when all of these hold: a plan has run in this generation, and no Cancel since; no tile is tracked; no look is running or being minted; the session is neither stopped nor ended; the state is due. It sets `running` before any await, so the status and the scan see it at once.
```

**N4** — §4, the two words — NOT BLOCKING
OLD
```
"Red" is the predicted result of the test's body at P-B's base. "Absent" means that what the test calls is not there.
```
NEW
```
"Red" is the predicted result of the test's body at P-B's base. "Absent" means that something the test names is not there: a function, a parameter, a field or a constant. A result at the base then says nothing.
```

**N5** — §5, the gap at the share — BLOCKING
OLD
```
- where the read is stopped at the share, no count is shown of the rows the decoder had refused up to then, and the user is told only that more such rows were found than are loaded. ADR-034 Decision 4 (b) is not kept in its letter there; the note for that case is the advisor's to rule;
```
NEW
```
- where the statement ends without its counted end, no count is shown of the rows the decoder had refused up to then: at the share, where the user is told only that more such rows were found than are loaded; at a cut by the render budget; on a Cancel; and on a failure. ADR-034 Decision 4 (b) is not kept in its letter there. The exception is the human's to make, not the advisor's (ADV-2026-12-22-42 item 1);
```

**N6** — §5, the gap after a Cancel — NOT BLOCKING
OLD
```
- after a Cancel of the statement alone, the sentence for a stopped fill says that the rest of the view was not loaded, though every tile of it was;
```
NEW
```
- after a Cancel of the statement alone, the sentence for a stopped fill says that the rest of the view was not loaded, though every tile of it was; the sentence is kept, and this limit is also named on a node (ADV-2026-12-22-42 item 4);
```

**N7** — §6, before the merge — NOT BLOCKING
OLD
```
**Before the merge** the human sees, in one draft, each place in the status line where a new fact stands beside a sentence they have sat, with the line as it would then read, and the sentences of KNOWN-LIMITATIONS items 31 and 56. Both build gates give that list from the code, with each line whole. **After the merge,** the new sentences are at their next sitting.
```
NEW
```
**Before the merge** the human sees, in one draft, each place in the status line where a new fact stands beside a sentence they have sat, with the line as it would then read, the sentences of KNOWN-LIMITATIONS items 31 and 56, and the exception to ADR-034 Decision 4 (b) of §5's gaps. Both build gates give the list of places from the code, with each line whole; the sentence for a stopped fill after a Cancel of the statement alone is on it. **After the merge,** the new sentences are at their next sitting.
```

**N8** — §9, the condition on ADR-034 — BLOCKING
OLD
```
- the advisor has ruled on ADR-034 Decision 4 (b) at the share (§5's gaps);
```
NEW
```
- the human has answered on the exception to ADR-034 Decision 4 (b) (§5's gaps), put to them in the one draft named below. Nothing is appended to ADR-034 for it before their word. It holds up the merge and no code (ADV-2026-12-22-42 item 1);
```

**N9** — §9, the one draft — NOT BLOCKING
OLD
```
- the human has had, in one draft, each place in the status line where a new fact stands beside a sentence they have sat, with the line as it would then read, and the sentences of KNOWN-LIMITATIONS items 31 and 56, from the list both build gates give (ADV-2026-12-22-40 item 4; ADV-2026-12-22-35 item 7), and the answer is recorded;
```
NEW
```
- the human has had, in one draft, each place in the status line where a new fact stands beside a sentence they have sat, with the line as it would then read, the sentence for a stopped fill after a Cancel of the statement alone among them, the sentences of KNOWN-LIMITATIONS items 31 and 56, and the exception to ADR-034 Decision 4 (b), from the list both build gates give (ADV-2026-12-22-40 item 4; ADV-2026-12-22-42 items 1 and 4; ADV-2026-12-22-35 item 7), and the answer is recorded;
```

**N10** — §9, the new item — NOT BLOCKING
OLD
```
- **The new item says:** the row limit and the vertex share; that where every box is broken the same first rows show whatever the view; that at the share no count is shown of the rows already refused; the geometries left out without a count; and that the over-budget and the failure sentences can stand for rows outside the view.
```
NEW
```
- **The new item says:** the row limit and the vertex share; that where every box is broken the same first rows show whatever the view; that where the statement ends without its counted end (§5's gaps) no count is shown of the rows already refused; the geometries left out without a count; and that the over-budget and the failure sentences can stand for rows outside the view.
```

**N11** — §9, the build gates — NOT BLOCKING
OLD
```
- **Build gates (2):** architect, reviewer. They read `<P-B's base>...<head>` in full. They then read `<main merge base>...<head>` for the seams alone: the request member, the terminal's bytes, the refusal codes, the fixtures, and every new `pub` item with its caller.
```
NEW
```
- **Build gates (2):** architect, reviewer. They read `<P-B's base>...<head>` in full. What a later taking-in of main brought into that range is named and left out of that reading. They then read `<main merge base>...<head>` for the seams alone: the request member, the terminal's bytes, the refusal codes, the fixtures, and every new `pub` item with its caller.
```

**N12** — §6, row Q3 — NOT BLOCKING
OLD
```
| Q3 after a pan | P | camera change, to the first tile batch, with the statement running and without | as Q1 |
```
NEW
```
| Q3 after a pan | P | camera change, to the first tile batch, with the statement running and without | the p95 with the statement is above the p95 without it by more than one tenth and by more than 50 ms |
```

**N13** — §2.6, row 3 — NOT BLOCKING
OLD
```
| 3 | work outstanding: a tile, the look or the statement, or a camera change not yet planned | nothing new; a standing sentence of §2.5's last rule on sentences is withdrawn | no |
```
NEW
```
| 3 | work outstanding: a tile, the look or the statement, or a camera change not yet planned | nothing new; a standing sentence of §2.5's last rule on sentences is withdrawn when the session next works out the status; a camera change alone does not do so before its plan | no |
```

**N14** — §4, existing tests — NOT BLOCKING
OLD
```
**Existing tests.** Files that drive the candidate session to rest get one shared default from `testUtils/unplacedAnswer.ts`: a query whose last argument is `true` is answered with no row, a count of 0 and no limit. The change is class 3. No existing assertion is weakened. If one must be, the piece stops.
```
NEW
```
**Existing tests.** Files that drive the candidate session to rest get one shared default from `testUtils/unplacedAnswer.ts`: a query whose last argument is `true` is answered with no row, a count of 0 and no limit. The change is class 3. No existing assertion is weakened. If one must be, the piece stops. P-A's test `viewportQuery sends unplaced_rows false on every request` says more than is true once the argument exists; it may be given a truer name, its assertion unchanged.
```

**N15** — §2.5, no sentence outlives its cause — NOT BLOCKING
OLD
```
- **No sentence outlives its cause.** The new reading, and an over-budget status sent for the statement's cut alone, set `standingWithinBudgetComplete`, as lead A's repair does for the failure sentence. The existing send of `candidate-fill-progress` then clears them when a plan leaves tiles to fetch or the statement is asked again. The send that follows a plan which took the over-budget flag down is made when that plan leaves tiles tracked, as today, and also when it leaves the statement running.
```
NEW
```
- **No sentence outlives its cause.** The new reading, and an over-budget status sent for the statement's cut alone, set `standingWithinBudgetComplete`, as lead A's repair does for the failure sentence. The existing send of `candidate-fill-progress` then clears them when a plan leaves tiles to fetch or the statement is asked again. The send that follows a plan which took the over-budget flag down is made when that plan leaves tiles tracked, as today, and also when it leaves the statement running. Where a look was still running at that plan, the same send is made when the statement is asked for at the end of that look, if the flag is still down.
```

**N16** — §4, S17's text — NOT BLOCKING
OLD
```
- S17: the session itself cancels the last tile, so no terminal comes. In a second part the statement is cut by the budget too. The view then moves to one whose tiles are all whole, so the plan takes the over-budget flag down with no tile to fetch, and the statement is asked for again. The over-budget sentence is gone while that ask runs.
```
NEW
```
- S17: the session itself cancels the last tile, so no terminal comes. In a second part the statement is cut by the budget too. The view then moves to one whose tiles are all whole, so the plan takes the over-budget flag down with no tile to fetch, and the statement is asked for again. The over-budget sentence is gone while that ask runs. In a third part a look still runs when that plan is made; the sentence is gone once the look has ended and the statement runs.
```

The last line of my check:
`pairs 16; blocking 2; each OLD once as a whole line, all different, no string or protocol number added: bad 0; lines before 377, after 377`

# Points for the advisor

1. **The ADR-028 note, clauses 9, 11 with 12, and 23.** My default: the words of topic 13.
2. **N3,** a look refused after a plan counts as its end. The ruling did not settle it. My default: yes.
3. **N15 with N16,** the over-budget sentence goes when the statement is asked for at a look's end. The ruling did not settle it. My default: yes. If not, the sentence stands until the statement ends, and §5 should say so.
4. **The same sentence while the look itself still runs.** This is today's behaviour, and this piece leaves it. My default: one line on the node over-budget-sentence-stays-up-through-a-fill.

No ruled string is untrue.

# Files read

- In `D:/wt-data/pb-join-1222/r/`, whole: joined-form.md, joined-list.md, gate-architect.md, gate-reviewer.md, form-pa.md, and the copies of adv-21, -23, -33, -35, -40 and -42. In part: form-bc.md, form-a.md, form-c1.md, side-by-side.md (first 60 lines). form-pb.md: its hash, and by script for the 60 pairs.
- In the checkout `D:/wt/read-main-bdda7907`, under `frontends/shell/src`: `residency/residencyStatus.ts`, `residency/candidateArmSession.ts`, `canvas/tileIngest.ts`, `streaming/tileViewportStreamManager.ts` (most), `canvas/tileResidentSet.ts` (part), `canvas/WorkingCanvas.tsx` (`pushTileBatch`, `applyTileViewportContext`), `App.tsx` (session wiring, cancel, `applyFilter`), `App.lateResult.test.tsx` (its mocks), `canvas/WorkingCanvas.wiring.test.tsx` (its test names).
- Searched only: `e2e/console.mjs`, `kernel/README.md`, `kernel/src/skp.rs`, `engine/src/dataset.rs`, `src-tauri/src/commands.rs`, `KNOWN-LIMITATIONS.md`, docs/09, ADR-019, ADR-020.
- ADR-028 and ADR-034 in the parts the form names.

# Not read

The bodies of the existing tests, the other end-to-end suites, the trial report, the walkthrough, and KNOWN-LIMITATIONS items 31 and 56 in full. ADR-019, ADR-020 and docs/09 were searched and not read whole, so posture (a) and (b) rest on that and on the form's file list.

# Departures

- Some prints passed 200 lines: joined-form.md read in one print, two adv files in one call, and the last print of the pair headers was near it. None was opened again from a saved copy.
- Several commands began with `cd` to a full path.
- In `D:/wt-data/pb-join-1222/r/w` I made and changed only my own files: model.mjs, sums.mjs, stale.mjs, stale-run.mjs, stale2.mjs, stale2-run.mjs, pairs.mjs, addpairs.mjs, pairs2.mjs, map.mjs and after-n.md. The last is the joined form with my pairs in, for the check only. map.mjs was edited once in place, not by a here-document.
- I did not measure my time against the 60 minutes.

REPORT PATH: state/consults/gates/2026-12-22-covering-piece-p-b-the-one-joined-list-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian on 2026-12-22 as it arrived (30605 bytes, sha256 8c911085344f06d6d5bc86911ba19deac6470c27efaef4938acf18779129d17e). The reviewer wrote no file in this repository. By the custodian's script the sixteen pairs apply to the joined form text and give the reviewer's own joined text byte for byte. On points 2, 3 and 4 the advisor said yes by message on the same day; the note for ADR-028 is theirs to fence from this paper and the joined list. The form holds all sixteen pairs.*
