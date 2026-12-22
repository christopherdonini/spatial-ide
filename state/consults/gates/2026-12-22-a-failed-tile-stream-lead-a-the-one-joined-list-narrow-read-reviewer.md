VERDICT: PASS WITH NOTES — lead A, the one joined list, narrow read: pairs accepted 37 of 37 (31 as they stand, 6 with my pairs: J6, J12, J24, J26, J27, J35); corrections 10, blocking 2; the note's clauses true 11 of 12; tests 13; mutations 14; total 917.

Reviewed: form-a-joined.md (28,168 bytes, sha256 485cf07a3199da47d7b14bd5db3ab704a29ca067eded9b4afcf21767c67d4fcc) at main 21cc26f3.

REPORT PATH: state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-the-one-joined-list-narrow-read-reviewer.md

**Every test and mutation outcome here is a PREDICTION, from reading or from a hand-written model. The model's counts are not the product's.** With N1 to N10 the form can be committed with no further read.

## 1. My R1 to R28 in the list

Compared by script, line by line. Whole: R3, R4, R5, R7, R8, R10, R13, R14, R15, R17 to R21, R25, R28. Changed:

| Pair | Change | Accepted |
|---|---|---|
| R1 | split in several lines, ADV-33 added | yes |
| R2 | names the app report's path | yes |
| R6 | C5 gains the Cancel | with N2 |
| R9 | replaced: the failed-load sentence is now cleared | yes (ADV-33 item 1) |
| R11 | the folder added | yes |
| R12 | the cap's sentence added | yes |
| R16 | the first view named, reworded | yes |
| R22 | M9 says the accessor is unchanged | yes |
| R23 | names for M12 to M14, two comments at F1 | with N9 |
| R24, R26 | new numbers | yes |
| R27 | item 31 not touched | with N10 |

## 2. J8, F12, M12: the Cancel

I found no such order, by reading or in the model. The key stays in the session's set through a Cancel, so the tile is neither whole nor taken as loaded until a clean end or a reissue. A mark made by the budget is set in `addBatch` or at the budget's own cancel. J8 skips one call and clears nothing.

Walks: seeds 1 to 4000, 25 camera changes each, at least one third starting from a failed first look.

| Count | base | head | M12 | M13 | M14 |
|---|---|---|---|---|---|
| Cancels of a failed tile's new stream | 69 | 210 | 209 | 210 | 210 |
| complete at rest, a covering tile's latest stream ended short | 13,966 | **0** | 0 | 0 | 0 |
| such a tile not asked for at a plan within the budget | 21,719 | **0** | 0 | 0 | 0 |
| over-budget with no covering tile cut except by such a stop | 11 | **0** | 80 | 0 | 0 |
| a budget mark lost before a clean end | 0 | **0** | 0 | 0 | 0 |
| steps with the failure sentence up during a fill | 33,815 | **0** | 0 | 61,524 | 10,931 |
| ask loop; no sentence at rest | 0 | **0** | 0 | 0 | 0 |

## 3. The two flags

Lines are of `candidateArmSession.ts` on main.

**`standingWithinBudgetComplete`**

| Line | What | Changes |
|---|---|---|
| 555 | starts false | no; its doc comment does |
| 792 | over-budget sent: false | no |
| 819 | failure sent: false | **true (J9)** |
| 843 | "not loaded" sent: false | true, by the B and C repair |
| 874, 875 | read; false, with the clearing send | no code; now also clears the failure sentence |
| 880 | complete sent: true | no |
| 1807 | reissue: false | no |
| 1927 | Cancel: false | no |

**`firstLookFailureStanding`**

| Line | What | Changes |
|---|---|---|
| 545 | starts false | no; its doc comment does |
| the send above 1519 | failure sentence of a look with rows, before any plan | **new write: true (J9)** |
| 1519 | the other first-look failure: true | no |
| 1618, 1619 | read and cleared at the next plan, with the clearing send | no code; one more case |
| 1840 | reissue: false | no |

- **Too early: no.** The first flag clears only when the view is not settled and something is standing. Between the camera change and its plan nothing is tracked, so nothing sends. The second flag clears only in a plan.
- **Too long: no.** It stands through the debounce before a plan, as the complete sentence does.
- **Over-budget: right.** That branch comes first and always sends. With the look's flag, the clear is followed by the over-budget send in the same plan.
- **The sticky Cancel status is safe.** Cancel resets the first flag. The second is read only beside the clear that a plan after a Cancel makes.
- **M11's list holds with the flags;** F12 joins it (N8).
- **F1 at "the status line shows nothing" is decidable.** The new file must fold the session's events through the product's `nextResidencyStatus`. The mint-window and refill tests already do that. The clearing event gives no status, and M13 leaves the failure sentence up.

Predicted table for the joined form. M9 is the joined wording.

```
case  base head M1   M2   M3   M4   M5   M6   M7   M8   M9   M10  M11  M12  M13  M14
F1    RED  .    .    RED  .    RED  .    .    .    .    .    .    RED  .    RED  .
F2    RED  .    .    RED  .    RED  .    RED  .    .    .    .    RED  .    RED  .
F3    RED  .    .    RED  .    RED  .    .    .    .    .    .    RED  .    RED  .
F4    RED  .    .    RED  .    RED  RED  .    RED  .    .    .    .    .    .    .
F5    RED  .    .    RED  .    .    .    .    .    .    .    RED  .    .    .    .
F6    RED  .    .    RED  .    RED  .    .    .    .    .    .    .    .    .    .
F7    .    .    .    .    .    .    .    .    .    RED  .    .    RED  .    .    .
F8    RED  .    RED  RED  .    RED  .    .    RED  .    .    RED  RED  .    .    .
F9    RED  .    RED  RED  RED  RED  .    .    .    .    .    .    .    .    .    .
F10   RED  .    .    RED  .    RED  .    .    .    .    RED  .    .    .    .    .
F11   .    .    .    .    .    .    .    .    RED  .    .    .    .    .    .    .
F12   RED  .    RED  RED  .    RED  .    .    .    .    .    RED  RED  RED  .    .
F13   RED  .    .    .    .    .    .    .    RED  .    .    .    .    .    .    RED
```

R1's set of 11 is right. Every "must fail" list holds as a least list; six leave out F12 or F13 (N5 to N8).

## 4. J6, J12, J31

- **C4: untrue as worded, BLOCKING (N1).** A row T delivered but A holds goes when A is let go, with T in view all along. The model shows it: row 2 there, then gone after V's batch. My first report missed this.
- **C5: untrue as worded, BLOCKING (N2).** A Cancel that also stops a sound tile which had delivered raises the over-budget sentence at the next move. The model shows it.
- **C7:** true.
- **J12:** true but for its last bullet. The mark does nothing to a tile that had delivered nothing (N3).
- **J31:** true.

## 5. J13 and the note

J13 is true. The note's clauses:

| # | Clause | True |
|---|---|---|
| 1 | Trigger: case A2, the next plan did not ask again | yes |
| 2 | incomplete and asked for again as any incomplete tile, until a clean end or a reissue | yes |
| 3 | kept beside the resident set, not a partial mark | yes |
| 4 | a failure by itself does not reach the latch | yes |
| 5 | a tile stopped while its failure stood is not counted for that stop | yes |
| 6 | a mark it already carried stays and is counted | yes |
| 7 | within the budget, the sentence goes when a plan leaves tiles to fetch | yes |
| 8 | nothing takes its place until rest or another status | yes |
| 9 | ADR-006 class 1, no wire change, no performance claim | yes |
| 10 | "A tile that always fails is asked for at each camera change over it." | **no** |
| 11 | later comparisons of arms declare it | yes; the same words as in the B and C note |
| 12 | Reopen | yes |

Clause 10 leaves out the case C2 names: over budget with no room, or a full queue. **Replacement, the advisor's words:**

```
A tile that always fails is asked for at each camera change over it, unless the over-budget flag or the queue's limit holds it back.
```

This must be settled before the note is written, not before the form's commit. Against the B and C note: no contradiction. That note leaves both the failed stream and its sentence to this piece.

## 6. J15, J16, J24

- **J15:** true. `dir()` in the generator file gives that folder and makes it. The default gives one row group for 50,001 rows.
- **J16:** true. Only F7 passes 19; the others reach 16 at most. In F10, A and T are held and V takes the third slot, so the rest can drain first.
- **J24, K:** sound. The `stream-batch` trace line carries the stream handle, so "that same stream" can be checked. The wait for "a second such line for K" could be met by a line from before the drag (N4).

## 7. J27

- `verify-mutation.mjs` accepts two. It asks only whether the word "mutation" stands within 500 characters of the test's name, and does not count comments.
- That also means it does not prove the M2 comment is near. With two `OBSERVED` lines between, M2's line could pass 500 characters, against the form's own rule (N9).

## 8. Sums and contradictions

By script: tests 13, red on the base 11, mutations 14, files 8, sum 917, stated 917, stop 980. All agree. Read once from first line to last, the only contradiction was C5 against §2.4's last bullet; N2 and N3 close it.

## 9. KNOWN-LIMITATIONS

**No sentence of item 31, as it stands on main, becomes untrue with this piece. The merge need not wait for the human on it (N10).**

| Sentence of item 31 (paraphrased) | Untrue with this piece |
|---|---|
| Bold 1: the five types this build reads | no |
| Bold 2: other declared types refused at open; an unread row type stops the stream by name | no; each new ask stops there again |
| A type outside the five is refused at open | no, engine only |
| That covers MultiPoint, GeometryCollection, Z or M names | no |
| What the refusal lists | no |
| Mixed kinds are refused at open | no |
| Only `Polygon` declared: read as polygons | no |
| Only `Point`: as points | no |
| Only `LineString`: as lines | no |
| `MultiLineString`: the multilinestring encoding | no |
| `MultiPolygon`, an empty list or no key: the MultiPolygon encoding | no |
| A row the encoding does not read stops the stream with `engine.wkb` | no |
| An empty Point and a too-short line do too, and are never drawn | no; a new ask does not draw them |
| Nothing is skipped or counted unread; the stream ends at that row | no; it speaks of one stream, and each later one ends there too |
| A null geometry stops any stream that reads it, and is never drawn | no |
| An area's stream reads only rows whose box meets the area | no |
| The row number counts from the chunk's start | no |
| It replaces half of item 9 after v0.1.0 | no |

**The proposed item of its own**

| Sentence | After the piece | Before it |
|---|---|---|
| Bold: rows before the broken one can be missing | true | true |
| 1: item 31 says which rows stop a stream | true | true |
| 2: collected rows are not sent | true | true |
| 3: a readable feature can be missing | true | true |
| 4: at rest with that area in view, the failed-load sentence | not always: a new ask refused twice gives the "some areas were not loaded" sentence | true only until the next camera change |
| 5: a later pan or zoom asks again | true within the budget; the queue's limit goes in its comment | not true |
| 6: the status line is empty while it loads, and the sentence comes back | first half too wide: the same slot can hold the attributes-not-held text, and the status bar mirrors the scan | not true |

The architect counts sentence 4 as true before the piece. It is not: the app's run shows the complete sentence after one drag. **Replacement for sentences 4 to 6, the advisor's words:**

```
When loading comes to rest after such a stop, with that area in view and within the render budget, the status line says *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."* A later pan or zoom over that area asks for it again. That sentence is not shown while the area loads, and it comes back when the same row stops it again.
```

**For the node:** the first of the two sentences kept for item 31 says such rows are not drawn. A neighbouring area's stream can deliver them, so "may not be drawn" is the true form (the advisor's words).

## Corrections, against form-a-joined.md

**N1** — §1, C4 (J6). BLOCKING
OLD
```
4. **C4.** While the tile stays in view, the rows it delivered stay on the map through the next ask and a second failure. *Falsified by* F5.
```
NEW
```
4. **C4.** While the tile stays in view, the rows it holds stay on the map through the next ask and a second failure. *Falsified by* F5. A row it delivered that another tile holds goes when that tile is let go, as the B and C repair has it.
```

**N2** — §1, C5 (J6). BLOCKING
OLD
```
5. **C5.** A failure by itself raises no over-budget status, and neither does a Cancel while the failed tile is asked for again. A tile the budget had already cut keeps its own (F7). *Falsified by* F6 or F12 receiving a `candidate-over-budget` event.
```
NEW
```
5. **C5.** A failure by itself raises no over-budget status, and neither does a Cancel's stop of the failed tile's new stream. A tile the budget had already cut keeps its own (F7), and so does another tile the same Cancel stops with no failure standing (§2.4). *Falsified by* F6 or F12 receiving a `candidate-over-budget` event.
```

**N3** — §2.4, last bullet (J12). NOT BLOCKING
OLD
```
- Cancel still marks a stopped tile partial when no failure of that tile stands, and the next plan then shows the over-budget sentence, as today.
```
NEW
```
- Cancel still marks a stopped tile partial when it had delivered and no failure of it stands, and the next plan over it then shows the over-budget sentence, as today.
```

**N4** — §4.2, steps (J24). NOT BLOCKING
OLD
```
- **Steps:** open the file of §3.2; wait, within a stated bound, for a `candidate-tile-terminal` line of a kind other than `Completed` in the session log, then until the render trace is quiet; drag by a small distance that keeps the square in view; wait, within a stated bound, until the session log holds a second such line for K or the status line is the complete sentence, then until quiet again. If that second wait runs out, (c) fails; it is not VOID.
```
NEW
```
- **Steps:** open the file of §3.2; wait, within a stated bound, for a `candidate-tile-terminal` line of a kind other than `Completed` in the session log, then until the render trace is quiet; drag by a small distance that keeps the square in view; wait, within a stated bound, until the session log holds such a line for K written after the drag, or the status line is the complete sentence, then until quiet again. If that second wait runs out, (c) fails; it is not VOID.
```

**N5** — §4.4, M1 and M2 (J26). NOT BLOCKING
OLD
```
| M1 | `handleViewportChange` clears `tilesEndedShort` beside `failedCoveringTerminals` | F8, F9 |
| M2 | the accessor reads the canvas alone | F1, F2, F3, F4, F5, F6, F8, F9, F10, each at its query count or where it needs the second stream |
```
NEW
```
| M1 | `handleViewportChange` clears `tilesEndedShort` beside `failedCoveringTerminals` | F8, F9; F12 |
| M2 | the accessor reads the canvas alone | F1, F2, F3, F4, F5, F6, F8, F9, F10, F12, each at its query count or where it needs the second stream |
```

**N6** — §4.4, M4 (J26). NOT BLOCKING
OLD
```
| M4 | the failure calls `canvas.markTilePartial` in place of adding the key | F6, at its no-over-budget assertion; F1, F2, F3, F4, F8, F9, F10 |
```
NEW
```
| M4 | the failure calls `canvas.markTilePartial` in place of adding the key | F6, at its no-over-budget assertion; F1, F2, F3, F4, F8, F9, F10, F12 |
```

**N7** — §4.4, M7 (J26). NOT BLOCKING
OLD
```
| M7 | every terminal adds the key and none deletes it | F11; F4, F8 |
```
NEW
```
| M7 | every terminal adds the key and none deletes it | F11; F4, F8, F13 |
```

**N8** — §4.4, M10 and M11 (J26). NOT BLOCKING
OLD
```
| M10 | a failure also calls `canvas.clearTile` for the tile | F5, at the rows after the failure; F8, at "T still resident" |
| M11 | a failure plans the shown view again by itself when no tile is tracked | F3, at its query count; F1, F2, F7, F8 |
```
NEW
```
| M10 | a failure also calls `canvas.clearTile` for the tile | F5, at the rows after the failure; F8, at "T still resident"; F12 |
| M11 | a failure plans the shown view again by itself when no tile is tracked | F3, at its query count; F1, F2, F7, F8, F12 |
```

**N9** — §4.4, the comment line (J27). NOT BLOCKING
OLD
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M13 for F1, with M2 in a second comment above it; M6 for F2; M11 for F3; M5 for F4; M10 for F5; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11; M12 for F12; M14 for F13. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.
```
NEW
```
Directly above each new `it(`, within 500 characters of its name: `// RECORDED MUTATION (M<n>, the failed-tile form, section 4.4): <the mutation in words>.` Later: `// OBSERVED AT <commit> (mutation M<n>): <the assertion as printed> Reverted after observing.` The comment names M13 for F1, with M2 in a second comment above it, the two `RECORDED` lines next to the test and their `OBSERVED` lines above them, so that both `RECORDED` lines stay within the 500; M6 for F2; M11 for F3; M5 for F4; M10 for F5; M4 for F6; M8 for F7; M1 for F8; M3 for F9; M9 for F10; M7 for F11; M12 for F12; M14 for F13. A run of `scripts/plan/verify-mutation.mjs` is not an observation of a mutation.
```

**N10** — §7, KNOWN-LIMITATIONS (J35). NOT BLOCKING
OLD
```
- `KNOWN-LIMITATIONS.md`: the worker does not touch item 31, whose words are the human's. The advisor drafts its change for the human, and the merge waits for their word (ADV-2026-12-22-33 item 7). What this piece makes true can stand as an item of its own, in the advisor's words; an item for this fault goes, if one is on main by then. An amendment adds the file, its size and the words before a line of it is written.
```
NEW
```
- `KNOWN-LIMITATIONS.md`: the worker does not touch item 31, whose words are the human's. No sentence of it becomes untrue with this piece. What this piece makes true lands as an item of its own, in the advisor's words, and the merge then does not wait for the human (the advisor's word of 2026-12-22, which settles ADV-2026-12-22-33 item 7). The two sentences proposed for item 31 are kept on the plan's node for a later batch and are not asked now. An item for this fault goes, if one is on main by then. An amendment adds the file, its size and the words before a line of it is written.
```

N10 rests on the advisor's word as your message gives it. I have not seen a ruling with its number; put the number in once it is filed.

## Script output (`checkn.mjs`, exit 0)

```
form-a-joined sha256 485cf07a3199da47d7b14bd5db3ab704a29ca067eded9b4afcf21767c67d4fcc
N1: stands 1 time(s) at line 45, 1 line(s), shared line false, ok
N2: stands 1 time(s) at line 46, 1 line(s), shared line false, ok
N3: stands 1 time(s) at line 77, 1 line(s), shared line false, ok
N4: stands 1 time(s) at line 145, 1 line(s), shared line false, ok
N5: stands 1 time(s) at line 163, 2 line(s), shared line false, ok
N6: stands 1 time(s) at line 166, 1 line(s), shared line false, ok
N7: stands 1 time(s) at line 169, 1 line(s), shared line false, ok
N8: stands 1 time(s) at line 172, 2 line(s), shared line false, ok
N9: stands 1 time(s) at line 178, 1 line(s), shared line false, ok
N10: stands 1 time(s) at line 231, 1 line(s), shared line false, ok
pairs 10, blocking 2, not ok 0
```

Also run, each exit 0: `cases3.mjs`, `walk2.mjs 4000`, `sums.mjs`, `mkn.mjs`. All are in D:/wt-data/leada-fgate-1222/r/w.

## Files read

- **Whole:** form-a-joined.md, note-proposed.md, adv-33.md.
- **In part:** joined-list.md (its prose; its pairs through the joined form); gate-reviewer.md by script; form-bc-final.md by search.
- **In the checkout, in part:** `candidateArmSession.ts`, `residencyStatus.ts`, `App.tsx`, `verify-mutation.mjs`, `manual_walkthrough_fixtures.rs`, `stream.rs`, KNOWN-LIMITATIONS item 31, ADR-028, the app run's report.

## Departures

- gate-architect-part1.md and part2.md were not opened. I rest on the joined list's account of them.
- I did not time the 40 minutes.
- Two prints ran past about 200 lines.
- Nothing was changed in any checkout; no build, test or install.

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's narrow read of the one joined list for lead A, ordered by ADV-2026-12-22-33 item 6, as it arrived, its lines without the two-space indent the message frame adds (20253 bytes, sha256 3c61c568bd4824d4afab9559557ad84f894011d4ccfd5d8f85cd044b0101d2be). The custodian checked by script that each of the ten old blocks stands once in the joined form (28168 bytes, sha256 485cf07a3199da47d7b14bd5db3ab704a29ca067eded9b4afcf21767c67d4fcc), that no two pairs name one line, and applied them: 28717 bytes, sha256 3d3625fc7d3831b676ddb28020dc809ad16fb9ccf7010c6b5abe0c54ba24bb9e. The advisor's word its correction N10 rests on came by message on 2026-12-22 and is repeated in the advisor's one ruling on this form.*
