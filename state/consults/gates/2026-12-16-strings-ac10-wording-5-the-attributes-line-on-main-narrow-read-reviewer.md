NARROW READ AT 9feffcc3: not signed; third sentence 4 of 5; second sentence's clause signed; comment's new sentences 6 of 7; D1 signed; figures equal

Read at: cut/strings-ac10-wording-5-the-attributes-line-on-main @ 9feffcc3d391b14e6c70d4434d5a15f8b3b27095 (checkout D:/wt/w5main, clean: `git status --porcelain` printed nothing, exit 0). The records were read at 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094.

## Check 1: the texts are the ruling's

**Command 1.** `git show 65b83a1b:<form> | node -e` (reads stdin only). It cut every ````text fence from the form, then recomputed the sizes and hashes and built item 51's line. Exit 0. Output, verbatim:
- `three inside amendment 2 true end3 inside amendment 2 true`
- `newLine has two once 1`
- `built line 2323 fceeaf047aeda590c205dd423240ddf2674cb0262418dfb5e184a79e58ccc9ff`
- `three equals ruling figures true`
- `line equals ruling figures true`
- `end equals ruling figures true`
- `space joins: before "were not held. " after " A feature i"`

The full fence list, from an earlier run of the same script, has the same values. Amendment 2's three sentences are 684 bytes with sha256 2664dd58…cdc0. Its end is 3340 bytes with sha256 6e1e723f…d12b.

**Command 2.** `git show 65b83a1b:<ruling> | node -e`. It hashed the ruling's own fences and read the head's App.tsx and KNOWN-LIMITATIONS.md. Exit 0. Output, verbatim:
- `ruling fences 2`
- `0 684 2664dd58ef25d0fa17a635813760d94f085bee124e4f05b4d5fcb1df606cbdc0`
- `1 3340 6e1e723fbe2eb8fc047f843dfad0a49cce877a9e918964fa6731dcccbba7d12b`
- `D1 old count App.tsx 1 D1 new count 0`
- `two 420 00ced8e868011946226dee5d6b443ab0238273512f2f6a156c897a77cc36de8e`
- `two found on line 478 count on line 1 count in file 1`
- `comment line 479 end 2735 a6a68504b4a0d25261ec0d6f7d58e5b5f11db2164028d788f721798c25990b73 endsWith true count Not covered on line 1`
- `head line 478 built 2323 fceeaf047aeda590c205dd423240ddf2674cb0262418dfb5e184a79e58ccc9ff`
- `line 479 prefix bytes 8524 new comment line 11864`

**Result.** The ruling's figures and the form's figures are equal, whether the texts are cut from the form or from the ruling. D1's Old clause occurs once in App.tsx. The two sentences occur once in the whole file, on item 51's second line. The 2735-byte text ends item 51's comment line. Building the line from the head's line gives the ruling's 2323 bytes and fceeaf04…c9ff.

## Check 2: the third sentence, clause by clause

I numbered the clauses T1 to T5. Each clause below is quoted verbatim from the Amendment 2 fence.

**T1: signed, as bounded by T2.** "Every feature on the map then still has its values"
- `withinAttributeCeiling` returns any batch whose block is within the ceiling unchanged. `withinAttributes` calls `onAttributesNotHeld` only when `kept !== decoded`. So every batch held before the first changed batch keeps its whole block.
- `TileResidentSet.addBatch` drops every row whose id is in `knownIds`. A batch made only of features already held therefore adds nothing.

**T2: signed.** "unless the map let go of some of those features to make room as that batch arrived"
- `pushTileBatch` calls `withinAttributes` and then, in the same call, `ingestTileBatch`.
- When the projected vertices pass `MAX_RESIDENT_VERTICES`, `ingestTileBatch` runs `planTileEviction` and then `tileSet.evictTile` for each planned key.
- `evictTile` drops the tile's batches. It also deletes the ids of those batches from `knownIds` and from `idOwner`.

**T3: NOT SIGNED in full.** "it then takes them again from that batch"
- If `plan.overBudget` is true, `ingestTileBatch` first evicts every tile that can be evicted. It then sets `toAdmit = trimBatchToVertexBudget(batch, remaining)`, which keeps the largest prefix by feature index, and `addBatch` receives only that prefix.
- A row whose feature the evicted tile owned, but which lies past the prefix, is not taken again. With `remaining` at 0, none of them is.
- The clause holds only when the trim does not run, or when the trim keeps those rows. See finding N1.

**T4: signed.** "which is kept as a batch past the limit is"
- The batch `ingestTileBatch` receives is the one `withinAttributeCeiling` has already changed.
- `trimBatchToVertexBudget` carries `attributes` unchanged.
- `addBatch`'s duplicate rebuild keeps the block. A not-held block stays not-held, and a match block gains a row map.

**T5: signed.** "without its attribute values or with the one column the map is coloured by"
- `withinAttributeCeiling` returns `{ ...batch, attributes: kept ?? "not-held" }`, where `kept` is `keepMatchColumn(block, matchColumn)`.
- `withinAttributes` passes `matchColumn` as `drawParamsRef.current.match?.style.matchColumn`.

## Check 3: the second sentence's changed clause

**Signed.** "and the map does not take again a feature it still has" (verbatim)
- `addBatch` drops every row with `this.knownIds.has(id)`.
- `knownIds` changes only in `addBatch`'s add, `evictTile`'s delete and `clear()`. Its doc comment says it is "Shrunk in lockstep with a tile's own eviction".
- `this.tiles.delete` occurs only in `evictTile`. (Command: `grep -n -E "tiles\.delete|tiles\.set|knownIds|…"` on tileResidentSet.ts, exit 0. The matches are the knownIds declaration, `has` in `addBatch`, `add` in `addBatch`, `tiles.set` in `markTileResidentEmpty`, `tiles.delete` and `knownIds.delete` in `evictTile`, and `knownIds.clear` in `clear`.)
- So an id is in `knownIds` exactly while some resident batch holds that feature.

## Check 4: the comment's two new sentences

I numbered the clauses C1 to C7.

**Sentence A**, the one that begins "The clause that begins "unless the map let go"" (verbatim):
- **C1: signed.** "in the same pushTileBatch call, ingestTileBatch can evict a tile outside the view to make room"
  - `planTileEviction` filters with `!params.viewportTileKeys.has(k)`.
  - `evictTile` returns `[]` for a protected key.
  - The cascade sends a protected suppressor to `markTilePartial` instead of evicting it.
- **C2: signed.** "(planTileEviction, then TileResidentSet.evictTile, before trimBatchToVertexBudget and addBatch)"
  - `ingestTileBatch` runs them in that order: `planTileEviction`, then the `evictTile` loop, then `trimBatchToVertexBudget` (only when `overBudget` is true), then `tileSet.addBatch`.
- **C3: signed.** "evictTile takes out of knownIds the ids of the rows that tile owned"
  - It loops `for (const b of entry.batches) for (const id of b.ids) this.knownIds.delete(id)`.
  - A tile's batches hold only the rows it owns: `addBatch` pushes only the rows it kept, and sets `idOwner` to that tile.
- **C4: NOT SIGNED in full.** "so addBatch takes from this batch those of its rows"
  - This is the same gap as T3: when `overBudget` is true, `addBatch` receives the trimmed prefix, not the batch.
  - The sentence itself names `trimBatchToVertexBudget` as running before `addBatch`.
- **C5: signed.** "and withinAttributeCeiling has already changed this batch (its block is not-held, or the match block keepMatchColumn made)"
  - `withinAttributes` runs on the decoded batch before `ingestTileBatch`.
  - In the case the clause addresses, the batch is the first one past the limit, so it has been changed.

**Sentence B**, the closing sentence:
- **C6: signed.** "The case and this clause are read from the code"
- **C7: signed.** "neither has been observed."
  - Command: `grep -n -E "not-held|it\(\"[^\"]*(evict|attribute)"` on tileIngest.test.ts and tileResidentSet.test.ts, exit 0.
  - No test drives an eviction followed by retaking rows from a changed batch. The not-held tests cover only the trim carrying the block and the duplicate rebuild.

**The comment's other changed words:**
- **"The three sentences": holds.** The 684-byte text is three sentences, ending "values.", "all the same." and "coloured by.".
- **The added clause naming ADV-2026-12-16-13 item 2: holds.** That item of the ruling is headed "**D2: the finding is right, and my two sentences become three.**" (verbatim). The build gate's finding D2 exists.
- **"which only withinAttributeCeiling calls": holds.**
  - Command: `git -C D:/wt/w5main grep -n "keepMatchColumn" HEAD`, exit 0.
  - In code, the only call is inside `withinAttributeCeiling` in limits.ts. The other hits are limits.ts's import, the definition in values.ts, and records under state/ and governance/ plus item 51's comment.
  - No test file calls it.

## Check 5: D1's New clause

**Signed.** "and it can show when no feature on the map has lost its values." (verbatim)
- `withinAttributes` calls `onAttributesNotHeld` before `ingestTileBatch` (and, in the baseline arm, before `residentRef.current.addBatch`), whatever is then kept.
- One path: every row is in `knownIds` and nothing is evicted. `addBatch` then returns `accepted: null`, and every held batch keeps its block.
- Other paths: a batch trimmed to nothing, and a batch the baseline arm refuses.
- The clause sits with the comment's own "Not covered" sentences, which name these same paths. It claims only that the case can happen ("can show").
- The App.tsx doc comment was read at the head: the first sentence, now holding the Old clause once, and the "Not covered" paragraph.

## Findings

**Correctness:** none.
**Evidence:** none.
**Architecture:** none.

**Documentation:**

**N1 (T3 and C4 not signed in full).** The clauses not signed, verbatim:
- the third sentence's "it then takes them again from that batch"
- the comment's "so addBatch takes from this batch those of its rows"

The evidence, by file and symbol:
- frontends/shell/src/canvas/tileIngest.ts, `ingestTileBatch`: when `plan.overBudget` is true (frontends/shell/src/canvas/tileResidentSet.ts, `planTileEviction`, sets it "True iff evicting every EVICTABLE tile … still would not make room", verbatim from its doc comment), it evicts every planned tile and then admits `trimBatchToVertexBudget(batch, remaining)`. That is a prefix by feature index, and it is empty when `remaining` is 0.
- `TileResidentSet.addBatch` therefore never sees the rows past the prefix. Those features, let go by `evictTile`, are not taken again. They are absent from the map, not held without values.
- The test "when full eviction of everything evictable still cannot make room, truncates the incoming batch at the boundary" in tileIngest.test.ts pins this trim path.

Effect:
- The third sentence's main claim stays true: every feature on the map then has its values, unless features were let go and taken again without values.
- Only the affirmative "takes them again" over-reaches, in the over-budget sub-case. The view's own tiles must exceed `MAX_RESIDENT_VERTICES` in the same push that first passes the attribute limit with a batch of features already held. Ordinary use with a large file can reach it; the operator cannot observe which features were taken again.

Grade: Documentation, the same grade the build gate gave D2. The words overstate what comes back, not a guarantee or a limit the operator relies on. The advisor may re-grade.

Per ADV-2026-12-16-13 item 4 and the brief, this goes to the advisor with its words and nothing is committed. I propose no words. The brief rules that out, which overrides the wording-blocks paragraph of my definition for this read.

**Observation (no change asked):**
- C1's "a tile outside the view" also holds for cascade evictions: `evictTile` cascades only to unprotected suppressors.
- A batch arriving for a tile the view no longer covers can have its own earlier delivery evicted. That case stays inside T2 to T5's words, with the same trim reservation.

## Files read

- At 65b83a1b3709393f0fec1bf6bd86e4f0afbc3094, by git show:
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-13-wording-5-d1-the-reviewers-words-d2-three-sentences-d3-the-comments-end-at-four-places.md, whole.
  - governance/forms/frontends/AC10-WORDING-5-THE-ATTRIBUTES-LINE-ON-MAIN-PREREGISTRATION.md, whole, Amendments 1 and 2 included.
  - state/consults/gates/2026-12-16-strings-ac10-wording-5-the-attributes-line-on-main-build-reviewer.md, whole.
- In D:/wt/w5main at 9feffcc3:
  - frontends/shell/src/canvas/WorkingCanvas.tsx: the symbol grep; `withinAttributes` and the refs above it; `pushTileBatch` from its comment through the `ingestTileBatch` call and the stream-stats block.
  - frontends/shell/src/canvas/tileIngest.ts: `ingestTileBatch` with its doc comment; `trimBatchToVertexBudget` with its doc comment.
  - frontends/shell/src/canvas/tileResidentSet.ts: the class doc on the boundary-feature fix; the fields `knownIds`, `idOwner`, `suppressorsOf` and `suppressedIdsByTile`; `getBatches`; `addBatch`; `markTileResidentEmpty`; `markTilePartial`; `markTileComplete`; `evictTile`; the start of `clear`; `EvictionPlan`; `planTileEviction`; the mutation grep.
  - frontends/shell/src/canvas/limits.ts: the end of the `MAX_RESIDENT_VERTICES` doc comment, `RESIDENT_ATTRIBUTE_MAX_BYTES`, `residentAttributeBytes`, `withinAttributeCeiling`, and the start of `PickCeilingExceeded`.
  - frontends/shell/src/attributes/values.ts: `readRow`, `keepMatchColumn`, and the doc comment of the next function.
  - frontends/shell/src/App.tsx: `ATTRIBUTES_NOT_HELD_TEXT`, its doc comment, and the grep of its uses.
  - KNOWN-LIMITATIONS.md: item 51's second line and comment line, by script (and the comment line through git grep output).
  - frontends/shell/src/canvas/tileIngest.test.ts and frontends/shell/src/canvas/tileResidentSet.test.ts: grep lines only.
  - The list of test files naming not-held or onAttributesNotHeld, by git grep -l.

REPORT PATH: state/consults/gates/2026-12-16-strings-ac10-wording-5-the-attributes-line-on-main-narrow-read-reviewer.md

No call was refused.
