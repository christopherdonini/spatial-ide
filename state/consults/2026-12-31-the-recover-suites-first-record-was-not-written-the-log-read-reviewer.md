THE FIRST RECORD THAT WAS NOT WRITTEN: cause shown yes; the second look was started by the Apply's own recovery, after the Apply was refused; the Apply ended as refused (its code is not in the log, most likely `engine.connections_exhausted`); turn 1's no; ways that remain 1.

Read at cdaef9060. "Shown" rests on the log and the code together. No line of the log names the refusal.

**1. The second look**
- **Log:** the tile plan stands at …372949. Then come mints given up for -1:6 (…373182) and -1:7 (…373244), and -1:8 refused (…373186). The second look ends at …373664.
- **It carried no filter: shown.** I recomputed the file's extent from the generator's formula (`write_geoparquet`, `parcel`, `zone_for`; script `union.mjs` in the read folder). All 2,000 rows give the log's union to the last digit. The 402 residential rows differ on all four sides (xmax 2601795.955, the log has 2601796.785).
- **It was a clear in the same session: shown.** `clearAll` cancels the running tiles one by one, and each cancel calls `drainQueueIfRoom` while the queue is still full. So three queued tiles are asked for and given up at once. That fits -1:6, -1:7 and -1:8, with no terminal line for -1:3 to -1:5. Cell 16-q5-P-head shows the same three given-up mints before looks in mid-fill.
- **The callers:**
  - The open's effect: runs once per `admitted`. A second run would go through `stop`, which drains nothing. Does not fit.
  - Apply, granted: carries the filter and queues a step. Does not fit.
  - Apply or Clear with empty text, granted: no filter, but queues a step. Does not fit.
  - Colour by, a card, Recover, the `queryWithFilter` hook: the suite calls none before the wait.
  - `applyFilter`'s re-issue after a refusal: sends `activeFilterRef` (null) and queues nothing. **Fits every line.**

**2. The Apply**

| Way | The log would hold | It holds |
|---|---|---|
| Text lost in a replaced panel | an unfiltered look and a step. The panel is keyed by dataset, and there was one open | no step |
| Press before the effect set `issueQueryRef` | `stopped`: no second look | a second look |
| Superseded | a third look from another caller | no such caller |
| Session ended | no second look | a second look |
| Never settled | no completed second look | one completed |
| Error other than a typed refusal | no re-issue | a re-issue |
| **Refused, then re-issued** | the clear, then an unfiltered look, no line on the refusal | exactly that |

- **Why the log is silent:** `issueUntiledQuery`, `endRefusedLook` and `applyFilter` write no line for a refused look. Only a failed re-issue is logged (`filter-recovery-failed`).
- **The text sent** is not in the log.
- **The code, my conclusion:** most likely `engine.connections_exhausted`, class stream.
  - The Apply's request leaves in the same turn, right after the three needless ones. It competes for four connections, some still held by the cancelled tiles.
  - One request of that burst was refused with this code.
  - The same text was accepted in RUN-1. The load beside it fits, since connections would come back later.

**3. The step**
No such way found. `enqueue` calls `recordStep` in the same turn, and `call` writes the Console row before it sends. A pending or refused step would therefore show in `saw`. Tile traffic cannot push the row out, because it has its own ring. `saw []` and the empty store both say that no step was queued.

**4. What the user would see**
- The text stays in the field. The map empties and refills with all features. There is no "Applied:" line. The refusal stands under the field with its code and the engine's words. This is from the code; nobody looked at the screen.
- No filter is shown as applied that is not, and no applied change goes unrecorded. Docs/01 principle 8 (no black boxes) and ADR-036 are kept on the screen.
- The harm: an ordinary Apply during a fill is refused, partly through the app's own needless requests. The session log does not say so.

**5. Is it turn 1's?**
No. The diff touches no file under `filter`, `residency`, `streaming` or `workspace`, and nothing in engine, kernel or protocol. In `App.tsx` it changes only the ask's state and the `question` prop, which is null here. `clearAll` cancels before it empties the queue at 088745ee7 too. Whether turn 1 changes how often this happens is not measured.

**6. Is it already known?**
- **In part.** KNOWN-LIMITATIONS item 56 says requests can be refused for want of a connection. It names an Apply only beside the request of item 127.
- **The needless requests inside `clearAll`:** not found in the tracked records.
- **Two earlier gate statements do not hold here:**
  - `2026-12-23-covering-piece-p-b-amendment-2-narrow-read-reviewer.md`, point 8: a later Apply "meets three leases and cannot be refused".
  - `2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-architect.md`: no tile can be minted between a reissue and the next camera change. Tiles are asked for inside the clear, though none is drawn.
- **The walkthrough:** no step for it found.

**7. The smallest change**
- **Product:** in `TileViewportStreamManager.clearAll`, empty the queue before cancelling the running tiles. `drainQueueIfRoom` already guards the session-end path against this same refill.
- **What it leaves:** three cancelled tiles and the Apply make four, which fits. With a fifth holder (the Table, an export, the unplaced-rows request, an earlier look still running) an Apply can still be refused, as item 56 says in general.
- **Unit test, red today:** in `tileViewportStreamManager.test.ts`, three tiles in flight and one or more queued, then `clearAll()`. Expect no further `viewportQuery` call. The present queue test never has a tile in flight, so it misses this.
- **Worth adding:** one log line for a refused Apply with its code, as `logMintRefused` does for a tile.
- **The suite:** no change is needed for the cure. Its failure text should also give the code and words in `.filter-refusal`.
- **A2's failure most likely follows from A1's:** `makeRecord` reaches `session.stop()` only after the wait succeeds, so the app kept running. The log runs on for about 60 s after A1's wait would have ended.

**8. What a series should write down**
No series is needed to choose between ways. If the ruled one runs, one thing is missing: on a failure, the code and words of `.filter-refusal`, with the outcomes of the Console's `viewport_query` rows. `engine.connections_exhausted` confirms the code. Another code leaves the way as shown and changes only the reason. An empty `.filter-refusal` would refute this reading. The count of given-up and refused mints before the second look shows how often the burst occurs at base and head.

REPORT PATH: state/consults/2026-12-31-the-recover-suites-first-record-was-not-written-the-log-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
