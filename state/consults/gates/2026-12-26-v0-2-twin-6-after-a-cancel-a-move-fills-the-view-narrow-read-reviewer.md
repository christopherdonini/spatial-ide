VERDICT: PASS WITH NOTES — v0.2 twin 6, narrow read of the ruled words at ce3a44000, reviewer: only words yes; ruled bytes 2 of 2; clauses of the note true 22 of 22; the clause on headroom signed; what came out is item 115 and its pointers alone yes; pointers left 0; posture (a) changes nothing (b) changes nothing (c) changes nothing; blocking findings 0

Read: `cut/v0-2-after-a-cancel-a-move-fills-the-view @ ce3a44000aed7555f437e0eb203d878863297ae7`, range bd8c9d90675ed2b9d2ba2a57d197becc8fddaf21..ce3a44000aed7555f437e0eb203d878863297ae7.

My script `n-01-check.mjs`, in `D:/wt-data/twin6-narrow-1226/r`, was run once and not edited. **It exited 1.** Eighteen of its lines pass and two fail, and both failures are faults in my own patterns, not in the commit:
- "no item number twice, and rising": it assumed the numbers rise down the file. They never have; item 29 stands before item 17. Point 6 has the separate query.
- "no pointer to item 115 in any tracked file": its pattern was too wide. Point 4 names all five hits, and none is a pointer.

## 1. Only words: yes
- One commit with one parent, the reviewed head. Nothing is merged in.
- Four files changed, all modified, with no mode change:

| File | Added | Removed |
|---|---|---|
| `KNOWN-LIMITATIONS.md` | 2 | 15 |
| `QUICKSTART.md` | 1 | 3 |
| `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` | 4 | 0 |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | 1 | 1 |

- `git diff --quiet` over `frontends/shell/src` against the reviewed head: rc 0. `git diff --check`: rc 0.

## 2. The note: the ruling's bytes, once, at the end
- **Heading:** 216 bytes, sha256 d2722d954953f03a08c07d0a232bb68641fb99b2b7c7947c05cdd2e18bad15d0, in the fence and in the committed file.
- **Body:** 2968 bytes, sha256 e4fa32969ffd352d9891a25712a6573f3e85bb9ba5e2e526a29071cfebbb741d, in both.
- Each stands once. The added part is exactly an empty line, the heading, an empty line, the body and a line end.
- The first 58686 bytes of ADR-028 are equal to the whole file at the reviewed head, so nothing above the note changed.

## 3. The note, clause by clause (clauses paraphrased)

| # | Clause | Result | Symbol or run |
|---|---|---|---|
| 1 | Trigger: at most three tiles came, the rest was held, the line named the budget | true | R1 and R6a of the build gate; the old statement in `relinquishFill` |
| 2 | That met Amendment 3's first reopen condition | true | the condition stands in ADR-028; that it was met is the ruling's reading |
| 3 | A stopped tile is kept in the record, beside the failed ones | true | `tilesEndedShort`, written by `relinquishFill` and `onTerminal` |
| 4 | The Cancel no longer marks it on the canvas | true | `relinquishFill` has no `markTilePartial`; mutation KA |
| 5 | A plan that covers it asks again | true | `isTileWhole` as the planning accessor; K1 |
| 6 | Not complete before a clean end or a new first look | true, for what a plan or an end sends; N1 | `isFillComplete`, `reissueUnrestricted`; K3, KC |
| 7 | After a Cancel alone a later plan no longer sets the latch | true | `anyPartialInView` over `isTileCutShort`; K1, K2 |
| 8 | Amendment 2 (a) holds of how a plan asks; which views are planned is unchanged | true | `relinquishFill` has no debounce cancel |
| 9 | What the latch now counts | true | `isTileCutShort` reads `partial` alone; `budgetCancelledTileKeys` |
| 10 | First look's rows marked, not counted | true at a plan | the first look's key is in no cover or membership |
| 11 | The latch still counts a budget-cut tile, also through a Cancel | true | K4, KD |
| 12 | What a Cancel stops, protection, cover, drain rule and words are as before; when some are shown changes | true | the product diff is one statement |
| 13 | A cut tile makes each plan whose view holds it set the latch, also for a view that needs less | true | `applyTileViewportContext`, then `setOverBudget(!fits)` |
| 14 | Until a clean end with no batch cut, or the map lets the tile go | true | `markTileComplete`; `clearTile`, eviction and the clear drop the entry |
| 15 | **The headroom clause** | **true, signed** | below |
| 16 | The node in main's plan holds it | true | read in main's plan for the build gate |
| 17 | Held rows are counted again; the new stream can be cut | true | `tileIngest.ts` adds `batch.totalVertices` whole |
| 18 | A Cancel inside the wait does not stop the plan if a frame exists, as the note of 2026-12-23 says | true | the debounce runs on; that note is on the branch |
| 19 | That plan asks as any other plan does | true | `handleViewportChange` has no other path |
| 20 | A move with no frame is not planned if its wait ends first | true | `onCameraChange` answers `no-frame`; `relinquishClearPending` |
| 21 | Consequences | true | no wire, protocol or measured claim |
| 22 | Reopen | true as a condition; see below | |

**The clause under "What is left", in so many words. It holds in each of the three cases.**
1. **The latch stands and there is no headroom.** `onCameraChange` skips every new candidate (`overBudgetFlag && !headroomDespiteOverBudget`), and `drainQueueIfRoom` returns at once. Nothing new is asked for. The clause says so.
2. **The latch stands and there is headroom.** Candidates are let through until three slots are taken (`MAX_IN_FLIGHT_TILE_STREAMS`), and the rest is queued. The latch is set again after the plan, so no finished stream starts another. At most three, and the rest waits. "Otherwise" covers it.
3. **The plan that first sets the latch.** `headroomDespiteOverBudget` is true whenever the flag is down when the plan begins, whatever the headroom. That plan starts up to three and queues the rest. `setOverBudget(true)` comes after it in `handleViewportChange` and holds the queue. "Otherwise" covers this one too, because the clause makes "nothing new" depend on the latch already standing.

It says the same as my longer D2 in fewer words. I have no words to put in its place.

**Can an order that works as designed meet the reopen condition?**
- **First half, no.** The budget sentence after a Cancel needs a tile the budget cut, or a trimmed batch. Neither is "by a Cancel alone".
- **Second half, not at rest.** I found no such order.
- **Second half, by its bare letter, yes, for a moment.** Move from a view that reads complete back onto a stopped tile. The old sentence stays during the move and the 120 ms wait after it, until the plan runs. Every move does this, and the note of 2026-12-24 already declares it ("During a move and the wait after it, the sentence that stood before stays, as before", byte-copied from that note). I read the condition as not meaning that moment.

## 4. What came out: item 115 and its six pointers, nothing else
- **First parent of BASE:** 5269d9a982acefc4f533d79a2d8d5b84c9928d62.
- **`QUICKSTART.md`** is equal to its bytes there: sha256 15c70de2f99f52f23ec2a34b0932620c6cd3f2ea797a189aa6b436a1492a2d1c.
- **The walkthrough** is equal to its bytes there: sha256 469b86de648b85d118a6026b6f6fc401141b232f73ecf89ee62b800efefe8c41.
- **`KNOWN-LIMITATIONS.md`** differs from its bytes there in three places only:
  - item 100's paragraph, which only gained the one sentence that begins "In one test run on a development build";
  - that sentence's comment line;
  - item 116 with its line at column 0 and the empty line before it.
- Items 7, 39, 68 and 97 are therefore back to their earlier bytes.

**Pointers left: none.** A search of every tracked file, code comments and tests included, for "item 115" or "items 115" in any case finds nothing. The rulings the removed comments named, ADV-2026-12-26-09 and ADV-2026-12-26-30, are not named anywhere either.

The five hits of my wide pattern:
- the ledger's own entry numbered 115, a clone drill, in `governance/DECISIONS-PENDING.md` and in its archived copy;
- a form that cites that ledger entry;
- a worker report of 2026-10-07 citing lines of `engine/src/pool.rs`;
- a draft of 2026-11-03 with the count "115 others grouped".

The five other `115` strings in `KNOWN-LIMITATIONS.md` are line numbers in cites.

## 5. What stays, beside the note
- **Item 7:** true. It gives the sentences and when they show, and no longer needs an exception for a Cancel.
- **Item 39:** true. A larger map asks for its added part, after a Cancel and a move too; the exception after a fit stands.
- **Item 68:** true for its own fault. Its general sentence, that a pan or a zoom asks again "unless the render budget is full", has the same gap as item 97 while a cut area is in view (N2).
- **Item 97:** true but for its last clause while a cut area is in view, as known; the words piece takes it.
- **Item 98:** true, and it agrees with the note's sentence on rows counted again.
- **Item 100:** true and untouched by the note; it is about a reload.
- **Item 116:** true and untouched by the note; it is about memory at a second open.

## 6. The form of the list
- Item 116 still has its own comment line at column 0 directly above it, with an empty line before that. It starts its own list and shows as 116 without item 115. Its lines are equal to those at the reviewed head.
- 93 items; a separate count finds no number used twice. 115 is not given again.
- I judged the display from the text's form, as for the other nine items with such a line. I did not render it.

## 7. Posture, for this range
(a) docs/09: changes nothing. Only documents changed; nothing the app reads, sends, stores or asks permission for.
(b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. No ticket, token, limit or connection rule is touched.
(c) The page's calls, its commands and `capabilities/`: changes nothing. No file of the page or of `capabilities/` is in the range.

## 8. The worker's runs, read from its logs
- Head printed: ce3a44000aed7555f437e0eb203d878863297ae7.
- `vitest run`: 17:17:39Z to 17:19:03Z on 2026-12-26, exit 0; 129 files and 1646 tests passed.
- `tsc --noEmit`: 17:19:03Z to 17:19:18Z, exit 0; its log is empty.
- verify:cites, verify:test-claims and verify:mutation each end in PASS. Those three logs name no head in the lines I read.
- I ran no test.

## Findings
**Correctness, Evidence, Architecture:** none.

**Documentation.** Neither blocks, and neither asks for a change to this commit.
- **N1.** Clauses 6 and 22 do not say that a standing sentence outlives a move by the wait. The note two above declares it, so I ask for no new words. If the advisor wants it closed, the condition could begin "At rest, " before "the complete sentence"; those are my words, for a later note.
- **N2.** Item 68's general sentence shares item 97's gap. When the words piece settles item 97, it should read item 68's sentence with it.

## Not read, and departures
- **Not read:** the earlier commits of the branch again; the pull request's body; the worker's writing scripts, beyond their result lines.
- **Relied on from my build gate, not run again:** the test and mutation results named in point 3. The source is byte-equal since then.
- **Departures:** my check exited 1, for the reasons at the top. I answered its two failed lines with separate queries.
- **Floor and tree:** both volumes above floor at the start and the end, rc 0. HEAD unchanged, porcelain empty. I changed no file of the worktree, and nothing of mine is running.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-6-after-a-cancel-a-move-fills-the-view-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. The custodian looked at the log of its script, whose two failing lines are as the report says, and found again by command: the quickstart and the walkthrough equal to their bytes at the first parent, no pointer to item 115 in any tracked file, and 93 item numbers with none twice.**
