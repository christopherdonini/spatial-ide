VERDICT: PASS — several features, Amendment 5 as committed at 1a303000c: pairs in 12 of 12; the added sentence true yes; nothing else changed yes; blocking findings open 0

Read at: main @ 1a303000c0b8c8caafcd10bd5f9a40ac9eb5e937. The piece's code was read by `git show` at cut/several-features-under-the-pointer @ a484029dbf00d54b7d7d52f82f40ec031638aec3, and the installed library is `@deck.gl/core` 9.3.9. This closes my FAIL on the draft (ADV-2026-12-24-17 item 3).

**1. The twelve pairs are in as I wrote them.**
My script took the pairs from section 8 of my own report on main and compared whole lines. "Old" and "New" are counts of the whole line; the sha256 is of the New line, first 12 digits.

| Pair | Old in the draft | Old in the committed text | New in the committed text | sha256 of New |
|---|---|---|---|---|
| R1 | 1 | 0 | 1 | 8706898a8a8a |
| R2 | 1 | 0 | 1 | c072e6067f9a |
| R3 | 1 | 0 | 1 | a1f4148aad96 |
| R4 | 1 | 0 | 1 | 374c3ac2b1a9 |
| R5 | 1 | 0 | 1 | b5882e95f60a |
| R6 | 1 | 0 | 1 | b1a2de146328 |
| R7 | 1 | 0 | 1 | b6a896be7192 |
| R8 | 1 | 0 | 1 | 3dd29b693689 |
| R9 | 1 | 0 | 1 | 6d22cf7c29a3 |
| R10 | 1 | 0 | 1 | a82f1e963486 |
| R11 | 1 | 0 | 1 | da257c474422 |
| R12 | 1 | 0 | a deletion, done with its empty line | none |

**2. The added sentence of part K item 2 is true of both notes.**
- **"its vertices stay with deck until the canvas next hands deck its layers": true.**
  - `LayerManager` holds the small layer while the list it was given names it.
  - The canvas's `render()` gives a list without it. The next `updateLayers` then finalises it (`_finalizeOldLayers`, `Layer.finalizeState`), which is at the next frame.
- **"`limits.ts` does not count them": true.** Its resident ceiling counts the vertices of batches, and the small layer is not a batch.
- **"a layer with no resident batch is also drawn in a look of ours, until the next drawing": true.** `layerMayDrawAt` returns true when the batch is undefined, and part B item 5 keeps that. The next `render()` no longer names such a layer.
- **A remark that asks for no change.** A later look with fewer parts reuses the same layer, and deck keeps a GPU buffer that is already large enough (`DataColumn.allocate`). So the space of a large look is freed by the canvas's `render()`, not by the next look. The sentence holds when read that way, and the source comment can name `render()`.

**3. Nothing else differs.**

| Compared | Bytes | sha256 |
|---|---|---|
| The draft I read; it stands whole, once, in the architect's draft on main | 19772 | a994a2bf1dddaf0bf6ee137e07bb676c88c04a4bbeeb9984778b827cb6139cc2 |
| That draft with my twelve pairs, built by my script | 21068 | 2f5fbd495e900df0ee925dd582d4294b11cf6144aeb70311d16a43d08057d68f |
| The committed amendment, from its heading to the end of the form | 21323 | d19d5ffe201ec3d0ca3fbd5f9242e78e97e1565087a79f10ff0844e9679d3fdc |
| The form at 714fcac7bea1bac86d4b4c5044a6262ca11953dd | 63175 | 1e9acec27423f72a5825448f2e9940c3fa9f94119c9fc493d5dd7f856dae0d6f |

- The second and third figures are the ones the ruling gives.
- The difference between the draft with the pairs and the committed text is one line: part K item 2, with the ruling's sentence added at its end.
- The form at 1a303000c begins with every byte of the form at 714fcac7b. One empty line follows, then the amendment's heading, which occurs once. Git counts 140 lines added and none removed.

**4. None of my six blocking findings stays open.**

| Finding | Closed by |
|---|---|
| R1, a failed small layer could answer "nothing" | B.4 (g): a failure while deck picks throws that answer away, drops the table and picks again with whole batches. This also covers a layer that failed to start and fails again at a later look. |
| R3, the arithmetic of the look at the long lines | E.1: about 34 to 44 ms by calculation, "not measured alone", and "consistent with" in place of a stated cause |
| R5, a clause of Amendment 4 changed and not named | F item 8 now names items 4, 5 and 6 |
| R7, no test for R1's case or for a table left standing | SF36: both cases, with a mutation for each |
| R9, the nested file left choices open | H.1 fixes the type, the angles and the waviness, before any figure of the file |
| R10, the way to the advisor lifted too far | I.5: only the look at rest at the long lines and a click from 100 to 200 ms go straight into the one draft |

The committed text holds 29 mutations, counted by hand: the draft's 24, two more in SF35 and three more in SF36.

This verdict is on the text alone. Whether the code keeps it, and whether R1's logging agrees with ADR-010 (ADV-2026-12-24-17 item 5), is for the build gates. I did not read the worker's files.

One script was written, `D:/wt-data/sf-am5-1224/r/verdict.py`; it only reads.

REPORT PATH: state/consults/gates/2026-12-24-several-features-under-the-pointer-amendment-5-the-verdict-on-the-committed-text-reviewer.md

No call was refused.

---

*Filed whole by the custodian as it arrived, (4951 bytes, sha256 9735bf3f5e7c3e247f95450bdbb73676af1105aa28960d1da864efbdd66bc76d). It is the later verdict that ADV-2026-12-24-17 item 3 asks for, and closes the FAIL on the draft.*
