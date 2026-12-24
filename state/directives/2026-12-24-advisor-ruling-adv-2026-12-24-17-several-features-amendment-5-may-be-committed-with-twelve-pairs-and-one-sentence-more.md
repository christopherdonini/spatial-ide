Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-24-17. Several features under the pointer: Amendment 5 of the form may be committed, with the reviewer's twelve pairs and one sentence more.

Read by me, on main at 569ca65ed12f10d166d5c3997f8f3bfd8ef89d92: the architect's draft of Amendment 5, whole, with what follows its closing mark; the reviewer's narrow read of it, whole; in ADR-010, by search, its words on errors. Not read: the library's code, the piece's code, the earlier amendments again.

The reviewer's read ended FAIL on the draft, with six blocking findings and six notes, each with its pair, and says that the design stands. Each of the two says of posture (a), (b) and (c) that the amendment changes nothing. No product string and no declared limit changes.

1. All twelve pairs are taken, R1 to R12. My own script put them into the text between the draft's two marks, each Old found once; the result with its last line break has the custodian's figure, 21068 bytes, sha256 2f5fbd495e900df0ee925dd582d4294b11cf6144aeb70311d16a43d08057d68f.

2. One sentence more, in part K item 2, for the reviewer's two notes that have no pair. They are source comments and bind no behaviour.

Old:
```
2. Source comments corrected with the code: `pickPassAt`, `layerMayDrawAt`, `layerFilter` and the line above it in `new Deck`, `lastMovePxRef`, `SeveralFeaturesLook`, `SeveralFeaturesCost`, `severalFeaturesCost`, `costRef`, the head of `pickReach.ts`, `buildLayers` (its rule on one layer for everything is about the drawn map), and `capturePixels`, which says `updateLayers` is called nowhere in product code.
```
410 bytes, sha256 aac13f50542d3f3b7999204dafe206491394efb2e30866d1a2d4d6cbc194f35b.

New:
```
2. Source comments corrected with the code: `pickPassAt`, `layerMayDrawAt`, `layerFilter` and the line above it in `new Deck`, `lastMovePxRef`, `SeveralFeaturesLook`, `SeveralFeaturesCost`, `severalFeaturesCost`, `costRef`, the head of `pickReach.ts`, `buildLayers` (its rule on one layer for everything is about the drawn map), and `capturePixels`, which says `updateLayers` is called nowhere in product code. Two comments are new, where the small layer is made: its vertices stay with deck until the canvas next hands deck its layers, and `limits.ts` does not count them; and a layer with no resident batch is also drawn in a look of ours, until the next drawing.
```
665 bytes, sha256 68b9aef299c70d30f524301de46fce5f18907d8b1f139593905954381cba96bb.

The amendment with the twelve pairs and this sentence, with its last line break: 21323 bytes, sha256 d19d5ffe201ec3d0ca3fbd5f9242e78e97e1565087a79f10ff0844e9679d3fdc. That is the text to commit.

3. How the FAIL closes. Its findings are not wording alone: R1 changes a step and R7 adds tests. So it closes only by the reviewer's own later verdict. The reviewer reads the committed amendment once more, narrowly: that the twelve pairs are in as written, that the sentence of item 2 is true of its two notes, and that nothing else differs from the draft it read; and it gives a verdict there. The commit and the worker do not wait for it. If that verdict is not PASS or PASS WITH NOTES, the worker stops where it is and the report comes to me.

4. R10 is my reading of ADV-2026-12-24-12 item 4. Only the look at rest at the long lines goes straight into the one draft for the human, with a click between 100 and 200 ms as Amendment 4 already has it. A click above 200 ms, another look at rest over its limit, or a moving pointer over its limit against main comes to me first.

5. The architect's five open points.
- Deck's own pick while an answer stands: not in this piece. The rerun's moving figures decide whether a piece follows.
- Main timed for the answer and the moving pointer only: yes, with R5 naming the clause it leaves.
- The seven places: as R10 has them.
- E-SF-DRAWN takes the shuffled line file: yes.
- A small layer that fails is logged and not thrown: yes, with R1. The failure is on record in the session log and the look is answered by the path that does not use the failed layer, so nothing is dropped and nothing wrong is shown. I read no rule of ADR-010 as left by it. Both build gates say whether they read it so; a gate that finds a departure sends the note's words to me.

6. Part E, the filter that draws nothing in deck's own pick while no answer stands, was not in the probe. It is built as part of the repair on the reviewer's reading of every place that reads deck's own pick. "At most two frames" stays a hypothesis until the rerun. If SF39 or the rerun shows an answer lost or changed by it, that part is taken out by an amendment and the look at the long lines is reported as it then stands.

7. The length, about 21,000 characters, is accepted. The reviewer finds no binding sentence to cut.

8. The nested lines. The architect expects both marks missed half way out. Part H item 3 holds: the figures come to me with the next step's cost, and I rule then. That step is not built now.

9. For my last fence, noted from the draft's own account of where the old cost stays: the cost sentence of the piece's item says that a look or a click can still take as long as before on a map that is still being filled, and that a pointer moving on with an answer standing still pays the whole batches at a dense line place. The architect drafts it from the rerun's figures and the figures on file, each clause signed.

Work this ruling orders: Amendment 5 committed to the form as item 2 gives it, before any code; the reviewer's narrow verdict on the committed text; one worker commit; then the suites and the runs of part I.
