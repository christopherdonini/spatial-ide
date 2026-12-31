READ: six rules — there 2, in part 4, missing 0; kept by the code 2 of 6; departures recorded 2, not recorded 2; an exact point query lives in the engine; suggestions 4

Read at fbece3da2. Nothing was run. Shell paths are under `frontends/shell/src/`. KL = KNOWN-LIMITATIONS.md item. ADR-011 is only Proposed, so its versioning does not count as there.

## Part 1

| Rule | State | Where | Kept by the code | Recorded |
|---|---|---|---|---|
| a. A press carries camera, revision, pixel; a late answer is refused | in part | ADR-010 rule 1, screen coordinate: "Only when tagged; framebuffer dimensions are part of its meaning". ADR-016 Amdt 1 item 3: "A detected change invalidates G: new tickets refused under G," | Not as written (note a) | None |
| b. The answer comes from the source geometry | in part | ADR-010 rule 2: "**GPU ordinal → stable feature ID → authoritative host-side f64 coordinate**". ADR-017 §16, bundle viewer only: "exact point-in-polygon containment on authoritative f64" | No in the shell: `pickCandidateAt` (`canvas/WorkingCanvas.tsx:1331`) asks `deck.pickObject`. Yes in the bundle viewer: `pick`, `containsEvenOdd` | KL 36, 38 |
| c. Source, working geometry, pick index, drawing are one revision | in part | ADR-010 rule 5: "**Staleness is signalled, never silently served.**" | Not as one revision (note c) | In part: KL 19; node `a-click-that-finds-nothing-while-the-view-is-still-filling-says-no-feature-there` |
| d. Nothing that persists uses a row; 64-bit ids stay exact | already there | ADR-016 §7: "It reaches consumers exact or not at all." ADR-036 §11: "no step writes a feature id until it is settled." | Yes (note d) | None |
| e. A derived result names its revisions | in part | ADR-036 §6, a step's `data`: `"identity":{"content_hash":"sha256:<hex>"} or {"observed":<observation>}` | In part (note e) | None |
| f. Exact, or about a local origin | already there | ADR-010 rule 1: "this is the only coordinate a caller outside the renderer may treat as ground truth". Rule 3: "`f32(coord − origin)`, never `f32(coord) − f32(origin)`" | Yes: `offsetPositions` (`canvas/offsetFrame.ts:100`) subtracts in f64, then narrows; `resolvePick` (`canvas/pick.ts:139`) returns the f64 anchor | None |

**a.** No accepted text asks for the camera or the data revision on a press, or for refusing a late answer. The code is safe today only because it is synchronous: `createTapHandler` and `resolveClickPick` (`canvas/clickPick.ts:75`, `:45`) pick inside the tap. `HoverPointerCapture` holds the pixel and the framebuffer; a camera change marks a standing hover as unconfirmed. `PickResult` names neither camera nor revision, so a query with a round trip would have no guard. The node `an-id-shown-unmarked-for-a-place-the-pointer-has-left-while-a-button-is-held` is near, not the same.

**b.** Rule 2 takes the coordinate from the source. Which feature is there is left to the drawn pixels.

**c.** `decodeBatch` (`canvas/decodeBatch.ts:202`) builds ids, f64 parts and the part-to-row map in one pass, so one batch agrees with itself. No revision joins the source, the resident set and the layers. The form of pull request 469 (section 2.4) records one instant, between a batch leaving the map and the next draw, in which a pick says nothing. No limitation item names it.

**d.** The hops:
- Engine and wire: a non-null UInt64 `id`.
- Shell: `BigUint64Array`, then `PickResult.id` as a bigint, then text. I found no narrowing of a feature id to a Number.
- Saved step: no feature id is written; a clicked selection is not saved (KL 40).
- Export: ids that are row positions are refused (`SessionIdentityNotPublishable`, `kernel/src/publish/mod.rs`).

Two limits. A saved filter can hold an id value the user typed: an id, not a row. ADR-016's question of stability across a reopen is still open; the node `a-saved-project-reopened-over-a-renumbered-edition-of-its-file` is about that.

**e.** Steps and bundles name their source. A bundle's `source_revision` is `none-pinned` (ADR-017 §6), beside a content hash. `BatchEnvelope::build` (`engine/src/envelope.rs`) writes no source revision and no filter, and a pick has none. ADR-036 §5 says of the observation: "It is a change detector, not an identity." KL 19 covers the detector, not the unnamed batch.

## Part 2. My answer, written first

**The exact query lives in the engine.** The shell keeps the pick of what is drawn.

Reasons:
1. Only the engine reaches every row. The shell can lack rows: near the budget (KL 98), without a usable covering (KL 101), or with a box that does not enclose the feature (KL 90).
2. One predicate then serves the pick, the pile and the snap, and other clients. docs/01 principle 6: "Headless kernel + protocol; every UI is a client". ADR-010 rule 2 already wants a snap's value "**by lookup**".
3. It does not depend on style, draw order or deck's index limits.

Costs:
- A new exact predicate for points, lines and polygons. The engine has none and calls no DuckDB spatial function.
- A new SKP command: a pure read (ADR-006 class 1), cancellable, a small capped answer with ids as text.
- The pixel tolerance must arrive as a distance in the file's CRS. A drawn symbol has a size that the geometry has not.
- A connection from a pool that can already be exhausted (KL 56).
- Rows with missing or broken boxes need a second statement.
- It is asynchronous, so rule a must be written first.
- No latency can be claimed: docs/08 lists picking latency as measured and gives it no budget.
- A snap during a drag cannot wait for a round trip on each move. It needs a local answer under a stated coverage.

The two pieces in work:
- **Pull request 469: no change.** Its form does not claim "that every feature of the file at that place is listed". Its `complete` means complete over what is drawn and must never be passed on as complete over the source. If the list were later filled by the engine, it would need a waiting state and the refusal of rule a.
- **Pull request 477: no change.** It shows the answer the shell has. If that answer came from the engine, it would need a waiting state, and its sentence for a click on nothing would need the coverage behind it.

## Beside the position put to the advisor

**Its statement about main is so.** `build_sql` (`engine/src/stream.rs:1608`) compares four stored box values with the area; its comment says "Intersection, not containment". The request structs in `protocol/skp/src/v0/commands.rs` hold no point query. A viewport shrunk to a point would still answer by box.

- **Visible pick in the shell: agree.** It should be named as what is drawn here, never as what is at this point.
- **Exact predicate in the engine: agree, with a limit.** "Over all owners" is not reached by adding a predicate behind the box filter. A box that is well formed but does not enclose its feature hides that feature (KL 90), and only reading the geometry finds it. The answer must state that limit or pay for a whole-file read. I read "owners" as every feature at the point; if it means several datasets, the page does not settle it.
- **Completeness from the kernel: agree on who speaks, not on where the fact arises.** The kernel holds the open and its generation. Whether rows were unread or cut is known in the engine's scan (`unread_rows`, `row_limit_reached`, `engine/src/stream.rs:609-611`), and the kernel passes it on. Today only the unplaced-rows stream carries that count (ADR-038). I found no statement of coverage for an area.
- **Local answer only inside proven coverage: agree.** As given, a tile's own "complete" is not enough. I would ask for: the stream's clean end, nothing trimmed or evicted since, the same filter and generation, and the unplaced rows accounted for. The bundle viewer picks exactly on the client, over the partitions it holds.

**Not settled by reading:** the cost of the exact predicate on a large file (a measurement on the docs/08 datasets); how often real files hold boxes that do not enclose their features (a scan of a corpus).

## Suggested words, drafts only

- **SUGGESTION (a):** A question about a place on the map carries the camera, the data revision and the pixel it was asked at. An answer whose camera or data revision is no longer the current one is refused, not shown.
- **SUGGESTION (b):** An answer that says what is at a point is decided on the source geometry. An answer decided on the drawing says that it is about what is drawn.
- **SUGGESTION (c):** The geometry held, the pick index and the drawing name the source revision and filter they were made from, and a pick is answered only where the three agree. Where they do not, the answer says so instead of saying nothing.
- **SUGGESTION (e):** Every derived result, one that lives only in a session included, names the source revision or generation and the filter it was computed on. Where only a change detector stands behind that name, the result says so.

REPORT PATH: state/consults/2026-12-30-six-rules-against-the-constitution-and-where-an-exact-point-query-lives-architect.md

No call was refused.
