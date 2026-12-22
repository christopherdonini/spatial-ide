PAPER — piece P-B, the statement at its share: the letter kept at a small cost yes; product lines about 10, test lines about 55, ceilings kept yes; clauses of the ADR-028 note that change 4; endings with a refused row and no sentence at all 0: none at rest; blocks 15

Reviewed: committed-form.md, against main @ bdda7907416ef8874230cef80e1da09614a70425. Every outcome of a test below is a PREDICTION.

# 1. The share

**The change is small because the stream already runs on without the canvas.** In `startStream` (`frontends/shell/src/streaming/adapterWs.ts`) credit is granted after `sink.onBatch` returns, whatever the sink did with the batch. A sink that returns early still draws the stream to its terminal. Arrow decoding happens only inside `pushTileBatch` (`WorkingCanvas.tsx`), so a batch dropped before that call is never decoded.

| Symbol | Change |
|---|---|
| the statement's sink | `overTileLimit` alone no longer cancels. It sets a mark, and every later batch is dropped before `pushTileBatch` |
| `UnplacedRows` | `running` gains `atShare`; `answered` always has a count, so its `null` case goes |
| the terminal | `more` is true where the share or the row limit was reached |
| `isUnplacedRowsDue`, `cancelUnplacedRows`, *lost* | none |
| the status type | `unread` is no longer nullable |
| the order of the readings, the strings | none. The count and then S3 now also stand together at the share. The reviewer has read that joined text for the row limit |

**Size**
- Product: about 10 lines. Tests: about 55, nearly all in S6. No new file.
- Against §7's sums: about 467 of 520, about 2,040 of 2,200, and 42 of 46 files. The few lines of the reviewer's N3, N15 and N16 also fit. I left §7's numbers alone.
- Changed: S6 and M11. New: M31 and M32, so 32 mutations. One timed cell is added (BA in Q2, reported, no stop), because no cell shows this cost today.

**What it costs**
- **How long at worst.** P-A's limit hands at most 100,000 rows to the decoder, so past the share at most the rest of those are still sent. Two things it does not bound:
  - bytes: P-A §2.8 says it does not bound vertices, so large broken geometries can make the discarded part many times what is held;
  - rows left out by the guards, which do not count towards the limit. The file is still read at most once.
- **Lease.** One `Stream` lease, held until the end. With three tiles that is all four. A fifth is refused, not queued, so the Table, an export or a publish can be refused by name for longer. Tiles keep their three.
- **The status line meanwhile.** As for a running statement: nothing new, or the over-budget sentence if the manager's flag is up. The held rows are already drawn. The sentence at rest comes later.
- **Cancel.** As at any time while the statement runs: the stream is cancelled, the state goes to `due`, and the stopped sentence stands. After the next plan the statement is read again, up to the share and on to its end. Rows already held cost nothing against the share.
- **The discarded rows.** The engine reads, decodes and encodes them, and must, because the refusal is found by decoding. They cross the loopback, and `FrameDecoder` frames them on the page's thread. They are not decoded there, held or drawn. Credit and the queue bound memory as before.
- **One new effect.** A failure past the share, such as a NULL id there, is now met. It reads as a failed load and is read again after each plan. As the form stands, the share hid it.

**The ADRs**
- **ADR-010:** no conflict. Rule 6: the share stays a declared ceiling. Rule 7: the read can be cancelled and its failure is told. The envelope of a discarded batch is not checked, but nothing from it leaves the sink.
- **ADR-020:** not touched. It decides origin admission and says nothing of backpressure or a byte budget. Backpressure is ADR-004's Decision; the byte bounds are the engine's `MAX_BATCH_BYTES` and `MAX_QUEUED_BATCHES`. None changes.
- **ADR-028:** its decisions are not touched.
- **The note in adv-45.md:** four clauses, by the joined list's numbers.
  - 9: a row lost after a Cancel past the share is asked for again, although a limit had been reached.
  - 11: the stream is no longer stopped.
  - 12: "not asked for again" holds only once the counted end has come.
  - 13: the count is known and shown.

For the advisor's fence, not a K block. Clause 9 would end "unless it has ended at a limit". The paragraph on the share:

```
**The share.** The key holds at most `MAX_UNPLACED_ROWS_VERTICES`, half of the resident ceiling. A batch that would take the key past the share is cut at a whole row. Unless that batch is also cut by the render budget, the rest of the statement is read to its end for its count, and the client neither decodes nor holds it. Once that end has come, the status at rest, but for the one after a Cancel, gives the count where it is above zero and says that more such rows were found than the map loads, and they are not asked for again in that generation. After a Cancel or a failure before that end, the statement is asked for again once the tiles of the next plan have ended. This is a declared limit and not the stuck partial state of Amendment 3's reopen condition 1; a new filter starts again.
```

**P-A's row limit does not give the same gap.**
- By its form: at the limit `produce` returns `Ok`, the outcome is set just before, and the end is code 6 with the count and the limit fact (§2.2, §2.4, §2.5; U9 and K1 hold it).
- The code on main fits: after an `Ok` the producer's closure sends nothing unless the source changed, `EngineSource::next_into` gives `None`, and the pump ends there. The counted item is P-A's to build.
- What is left: rows past the row limit are never read, so they are neither refused nor counted. The ADR-034 Note says so in its clause 3, and S3 stands beside the count.

# 2. The three other endings

In each, the refusals counted so far are lost with the producer: P-A sets its outcome only at a clean end.

**A cut by the render budget.** `residencyStatusText`, no-total arm, with `SETTLED_PARTIAL_SUFFIX`:
"Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." then " Filling has finished for this view — the render budget is full; pan or zoom to see other areas."
- It says that parts are missing. It gives the budget as the reason, not an unreadable row.
- The statement is asked again after later plans, so the count can still come.

**A Cancel.** `relinquishedText`:
"Filling stopped — showing ${residentFeatureCount} features already loaded; the rest of this view was not loaded."
- It says that something is missing, not that a row was unreadable.

**A failure.** `SETTLED_PARTIAL_FAILURE_TEXT`:
"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
- It says that something is missing and may be retried.
- With the manager's over-budget flag up, the budget sentence stands instead.
- If the source changed, the session ends and its tiles are cleared.

**Is a refused row left with no sentence?** Not at rest. While work runs there may be no sentence, as today.

**Two cases beside the four endings, for the draft to the human:**
- **A known count is hidden after a later Cancel.** The statement has ended with a count, the user pans, then presses Cancel. By §2.6's first line no fact stands until the next reading at rest. Ordinary use reaches this, and §5 does not name it. K12 and K15 do.
- **Rows the guards leave out.** An empty geometry under 21 bytes, of a type the engine does not read, is neither refused nor counted, and the complete sentence can stand. The Note's clause 3 and the form's new KNOWN-LIMITATIONS item name it.

# 3. The four endings

| Ending | Counted | Count shown | Sentence | Letter of 4 (b) | Sense of the rider |
|---|---|---|---|---|---|
| Share, as the form stands | lost | no | S1 or another reading at rest, with S3 | no | either way |
| Share, with K1 to K15 | yes, of the rows read | yes | the same, with S2a or S2b before S3 | yes, for the rows read | yes for those; past the row limit, either way |
| Render budget | lost | no | over budget, settled ending | no | either way |
| Cancel | lost | no | the stopped sentence | no | either way |
| Failure | lost | no | the failure sentence | no | either way |

The clause: "(b) it is counted as unread, and the count is shown." The rider: "any row of a type the engine does not read is refused by name or counted as unread and shown, never silently dropped" (both from ADR-034).

**Where the rider can be read either way:**
- **Strictly,** only a refusal by name or a shown count will do, and a general sentence that something is missing is neither. **By its last words,** the aim is that nothing is dropped in silence, and each ending says that something is missing.
- **Its reach.** It speaks of a row of a type the engine does not read, in a column with an empty `geometry_types`. Damaged geometry comes in only by the Note's clause 1, which is the advisor's. For such rows the exception is to the Note, not to the human's words.
- **"Any row".** Whether it covers rows never read, past the row limit, is also open.

# 4. Recommendation

Yes: let the shell read the statement to its end at the share. The change is about ten product lines, needs no wire, engine or string change, and makes the share behave as the row limit already does. The price is work thrown away: a later rest and a longer-held lease, only in files with more such rows than the share holds, bounded in rows but not in bytes, and ended by Cancel. It is not measured, so the BA cell reports it. The exception for the human then covers a render-budget cut, a Cancel and a failure, plus the known count hidden after a later Cancel. The draft should also name the rows past the row limit. I do not propose the same for the budget cut: that statement is asked again after each plan, so in a view that fills the budget every camera change would read it to its end.

**The blocks, against committed-form.md**

**K1**, Terms. OLD
```
**Terms:** as P-A's form. *Rest:* a plan has run and nothing is outstanding. *Answered:* a code 6 end arrived, or the stream was stopped at the share; in the second case no count is known.
```
NEW
```
**Terms:** as P-A's form. *Rest:* a plan has run and nothing is outstanding. *Answered:* a code 6 end arrived, so the count is known.
```

**K2**, §1. OLD
```
| C7 | The held rows never pass their share; a cut there is said and stops the stream | I1, I2, S6 |
```
NEW
```
| C7 | The held rows never pass their share; a cut there is said, and the rest of the statement is read to its end for its count and not held | I1, I2, S6 |
```

**K3**, §2.4. OLD
```
  | { kind: "running"; stream: string | null }              // null while the ticket is minted
  | { kind: "answered"; unread: bigint | null; more: boolean } // null: stopped at the share, no count
```
NEW
```
  | { kind: "running"; stream: string | null; atShare: boolean } // stream null while the ticket is minted; atShare: the rest is read and not held
  | { kind: "answered"; unread: bigint; more: boolean }     // more: the share or the row limit was reached
```

**K4**, §2.5. OLD
```
- **The sink.** A batch of another stream, generation or attempt is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overBudget` is tested first: it cancels the stream and gives `cut-by-budget`, also where `overTileLimit` stands beside it. `overTileLimit` alone cancels the stream and gives `answered` with no count and `more`. The manager's budget flag is not touched.
```
NEW
```
- **The sink.** A batch of another stream, generation or attempt is dropped. A batch goes to `pushTileBatch` under the key with the filter it was asked with. It writes neither `latestUnionedExtent`, `firstLookRunningExtent` nor `tileGenerationUntrimmed`. `overBudget` is tested first: it cancels the stream and gives `cut-by-budget`, also where `overTileLimit` stands beside it. `overTileLimit` alone sets `atShare` and leaves the state `running`: the stream is not cancelled, and each later batch of it is dropped before `pushTileBatch`, neither decoded nor held, while credit is given as for any batch. The manager's budget flag is not touched.
```

**K5**, §2.5. OLD
```
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered`. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`. A terminal of an earlier attempt changes no state.
```
NEW
```
- **Its terminal.** The session-ended test comes first, as in the look's sink. `CompletedCounted` gives `answered` with its count; `more` is true where `atShare` was set or the terminal says that the row limit was reached. With `more` the key is marked partial; without it the key is marked complete. Any other kind that the session did not cause gives `failed`, also past the share. A terminal of an earlier attempt changes no state.
```

**K6**, §2.5. OLD
```
- **After each change of state,** by its terminal, by either cut or by a refusal, the session calls `syncScanLiveness` and `emitResidencyStatus`: this is the settling moment, and no tile will bring another.
```
NEW
```
- **After each change of state,** by its terminal, by the cut at the render budget or by a refusal, the session calls `syncScanLiveness` and `emitResidencyStatus`: this is the settling moment, and no tile will bring another. The cut at the share is not one: the state stays `running` until the terminal.
```

**K7**, §2.6. OLD
```
**2.6 `residency/residencyStatus.ts`.** The within-budget and over-budget kinds gain `unplaced?: { unread: bigint | null; more: boolean }`, absent when there is nothing to say. `nextResidencyStatus` carries it. `residencyStatusText` gives S1 in place of the complete sentence and adds S2a or S2b, and S3.
```
NEW
```
**2.6 `residency/residencyStatus.ts`.** The within-budget and over-budget kinds gain `unplaced?: { unread: bigint; more: boolean }`, absent when there is nothing to say. `nextResidencyStatus` carries it. `residencyStatusText` gives S1 in place of the complete sentence and adds S2a or S2b, and S3.
```

**K8**, §4. OLD
```
| S6 | `the unplaced rows are cut at their share, stopped and said to be more than are held` | red |
```
NEW
```
| S6 | `the unplaced rows are cut at their share, read to their end, counted and said to be more than are held` | red |
```

**K9**, §4. OLD
```
- S5 and S6 assert the new reading with the limit fact, and not the sentence on areas not loaded.
```
NEW
```
- S5 and S6 assert the new reading with the limit fact, and not the sentence on areas not loaded.
- S6: after the cut comes one more batch, with a row small enough for the room left under the share; it is not drawn. No cancel is sent, and no sentence at rest comes before the terminal. The terminal gives a count of 2 and no row limit; the count and the limit fact then both stand, and a later plan asks nothing. In a second part a Cancel comes between the cut and the terminal: the stream is cancelled, and the next plan asks again. In a third part the stream fails there: it reads as a failed load, and the next plan asks again.
```

**K10**, §4. OLD
```
| M11 | the stream not cancelled at the share | S6 |
```
NEW
```
| M11 | the stream cancelled at the share | S6 |
```

**K11**, §4. OLD
```
| M30 | after a plan that took the over-budget flag down, the clearing send tests the tracked tiles alone | S17, second part |
```
NEW
```
| M30 | after a plan that took the over-budget flag down, the clearing send tests the tracked tiles alone | S17, second part |
| M31 | a batch after the cut at the share still handed to `pushTileBatch` | S6 |
| M32 | `more` taken from the terminal's row limit alone | S6 |
```

**K12**, §5. OLD
```
- where the statement ends without its counted end, no count is shown of the rows the decoder had refused up to then: at the share, where the user is told only that more such rows were found than are loaded; at a cut by the render budget; on a Cancel; and on a failure. ADR-034 Decision 4 (b) is not kept in its letter there. The exception is the human's to make, not the advisor's (ADV-2026-12-22-42 item 1);
```
NEW
```
- where the statement ends without its counted end, no count is shown of the rows the decoder had refused up to then: at a cut by the render budget; and on a Cancel or a failure, also past the share. After a Cancel of later work a count already known is not shown either, until the next reading at rest. ADR-034 Decision 4 (b) is not kept in its letter there. The exception is the human's to make, not the advisor's (ADV-2026-12-22-42 item 1);
- past the share the statement is read to its end for its count alone: the rows are sent and thrown away, the view comes to rest later, and the connection is held as long. P-A's row limit bounds those rows and not their bytes. What this costs a tile is not measured;
- a failure past the share, as at a NULL id there, reads as a failed load, and the statement is read again after each plan;
```

**K13**, §6. OLD
```
**Before the build gates:** the shell's tests, type check and build; the 30 mutations; `verify-cites` and `verify-test-claims`; the new suite; and these suites again, because each reads the status line, counts queries or waits for a quiet trace: `open-fills-fit-view`, `layout`, `regression`, `jobs`, `selection`, `table`, `console`, `colour-refill`, `source-changed`, `wide-decimal`, `broken-row`, and `residency-harness --wire-identity --arm candidate`. In `console.mjs` the helper `isResidentialUntiled` takes any query with no area as the Apply's own. It must also ask for `unplaced_rows` false.
```
NEW
```
**Before the build gates:** the shell's tests, type check and build; the 32 mutations; `verify-cites` and `verify-test-claims`; the new suite; and these suites again, because each reads the status line, counts queries or waits for a quiet trace: `open-fills-fit-view`, `layout`, `regression`, `jobs`, `selection`, `table`, `console`, `colour-refill`, `source-changed`, `wide-decimal`, `broken-row`, and `residency-harness --wire-identity --arm candidate`. In `console.mjs` the helper `isResidentialUntiled` takes any query with no area as the Apply's own. It must also ask for `unplaced_rows` false.
```

**K14**, §6. OLD
```
| Q2 stable view | S, P | open, to the first sentence at rest; head against base | head's p95 is above base's by more than 150 ms on S or 600 ms on P |
```
NEW
```
| Q2 stable view | S, P; BA | open, to the first sentence at rest; S and P head against base; BA at the head alone, where the statement is read past the share to its end | head's p95 is above base's by more than 150 ms on S or 600 ms on P; BA has no stop and is reported |
```

**K15**, §9. OLD
```
- **The new item says:** the row limit and the vertex share; that where every box is broken the same first rows show whatever the view; that where the statement ends without its counted end (§5's gaps) no count is shown of the rows already refused; the geometries left out without a count; and that the over-budget and the failure sentences can stand for rows outside the view.
```
NEW
```
- **The new item says:** the row limit and the vertex share; that where every box is broken the same first rows show whatever the view; that where the statement ends without its counted end (§5's gaps) no count is shown of the rows already refused; that after a Cancel a count already known is not shown until the next reading at rest; the geometries left out without a count; and that the over-budget and the failure sentences can stand for rows outside the view.
```

# Files read

- **In `D:/wt-data/pb-join-1222/a/`, whole:** committed-form.md, narrow-read.md, form-pa.md, adv-23.md, adv-35.md, adv-40.md, adv-42.md, adv-45.md. joined-list.md from its section 4 to the end. A search for headings also returned heading lines of the other files there, joined-form.md among them; I did not open that file.
- **In `D:/wt/read-main-bdda7907/`, whole:** ADR-034; `protocol/data-plane/src/pump.rs`; under `frontends/shell/src/`: `residency/residencyStatus.ts`, `canvas/tileIngest.ts`, `canvas/limits.ts`, `streaming/adapterWs.ts`, `streaming/wire.ts`.
- **In part:** `residency/candidateArmSession.ts`, `canvas/WorkingCanvas.tsx`, `App.tsx`, `engine/src/stream.rs` (the producer's closure), `kernel/src/lib.rs` (`EngineSource`), `protocol/data-plane/src/adapter_ws.rs`, ADR-004, ADR-010 (its rules), ADR-020 (to its Decision).
- **By search only:** ADR-028, docs/01, `engine/src/pool.rs`, `kernel/README.md`, and `docs/` for backpressure and byte budget.

# Not read

ADR-028's clauses in full; sections 1 to 3 of the joined list; the bodies of the existing tests; `tileResidentSet.ts` and `tileViewportStreamManager.ts`; the trial's report; KNOWN-LIMITATIONS. P-A's code does not exist yet, so what I say of the counted end rests on its form and on today's path.

# Departures

- The brief names ADR-020 for backpressure and the byte budget. That ADR decides origin admission; I answered from ADR-004 and the engine's constants.
- I propose words for the ADR-028 note's paragraph, outside the K blocks. No user reads them.
- By reading, not by script, each OLD stands once and no two blocks name the same line.
- If the blocks are applied in place, the byte count and hash in the form's custodian's note describe the earlier text. An appended amendment avoids that.
- I did not measure my time against the 35 minutes.

REPORT PATH: state/consults/2026-12-22-covering-piece-p-b-the-statement-at-its-share-and-the-count-shown-architect-paper.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's short paper ordered by ADV-2026-12-22-42 item 1, as it arrived, its lines without the two-space indent the message frame adds (21885 bytes, sha256 858ca21ba193946d8aa483b675ebf864d16a3ebefe838af06c212dd6407b5180). By the custodian's script each of its fifteen old blocks stands once in the committed form and no two touch. Nothing of it is applied: whether the share keeps the letter of the clause is the advisor's to rule into the form by an amendment.*
