CHANGED SPANS READ AT 9feffcc3: signed; THIRD SENTENCE'S END 4 of 4 clauses signed; COMMENT changed clause signed, added sentence signed; NAMING WORDS match; FIGURES equal

Read at: cut/strings-ac10-wording-5-the-attributes-line-on-main @ 9feffcc3d391b14e6c70d4434d5a15f8b3b27095. The checkout was clean: `git status --porcelain` printed nothing and exited 0, and `rev-parse HEAD` printed that id and exited 0. The records were read at b66a53c74ff0f618bf798ef40d6b5e94961ac53b. Nothing blocks. There are no Correctness, Evidence or Documentation findings on the changed spans.

## 1. Check 1: the figures, by script

**Command A.** `{ git -C D:/wt/w5main show b66a53c7:<form>; printf '\n@@@SPLIT@@@\n'; git -C D:/wt/w5main show b66a53c7:<ruling>; } | node -e '<cut every ````text fence from each; hash; compare; build item 51>'`. Exit 0.
- The comparisons in this run are valid.
- The build of item 51's line in this run picked the wrong fences, so its last block is void. My script assumed the two sentences were fence 2 and the New line fence 4. They are fences 4 and 6, because there are four fences ahead of item 51's section. Command B redoes the build, picking each fence by the hash the form states for it.

Output, verbatim:
```
form fences: 13 ruling fences: 2
form fence 0 opens after line 15 bytes 133 sha256 181898034bcc20a20913d5f09ae7437799b3897d8578e33f9d84d434b9d12c9f
form fence 1 opens after line 21 bytes 165 sha256 a98b0f0789a2002f45305a71c1b0fd3286002c1e726e5064c961f679b27a06d5
form fence 2 opens after line 27 bytes 161 sha256 110d85339229eb001d6b6e1e62d4bd543fb8f1812412b523bb249d37605c0f33
form fence 3 opens after line 33 bytes 143 sha256 b068eea7353e28018fe3d7e2f90aae0ebd4a191fa7bfa7372816805094053031
form fence 4 opens after line 41 bytes 420 sha256 00ced8e868011946226dee5d6b443ab0238273512f2f6a156c897a77cc36de8e
form fence 5 opens after line 47 bytes 1638 sha256 2cdd9ef3a769ab3e4e3d63e9eeeb0146e0bf633b30d898de4ac9119e0e5d635b
form fence 6 opens after line 53 bytes 2059 sha256 d1c64b353511513803c39f8c4a5e65e76dc809d58f22deec88a3cd478244f700
form fence 7 opens after line 61 bytes 459 sha256 79f41542250863cd43d8fdc25237dc0ef740a1942576f4d80698831944683caf
form fence 8 opens after line 67 bytes 2735 sha256 a6a68504b4a0d25261ec0d6f7d58e5b5f11db2164028d788f721798c25990b73
form fence 9 opens after line 106 bytes 684 sha256 2664dd58ef25d0fa17a635813760d94f085bee124e4f05b4d5fcb1df606cbdc0
form fence 10 opens after line 112 bytes 3340 sha256 6e1e723fbe2eb8fc047f843dfad0a49cce877a9e918964fa6731dcccbba7d12b
form fence 11 opens after line 126 bytes 740 sha256 8b8af83d01eaabfa4754e4de5bbb3f02a0a34e1372c53d8b36b2565d4be6a9dc
form fence 12 opens after line 132 bytes 3709 sha256 64d1d5e31229c6903f538a8e9fb3207eb7d54307c64480b9d6748e1921800053
ruling fence 0 opens after line 9 bytes 740 sha256 8b8af83d01eaabfa4754e4de5bbb3f02a0a34e1372c53d8b36b2565d4be6a9dc
ruling fence 1 opens after line 19 bytes 3709 sha256 64d1d5e31229c6903f538a8e9fb3207eb7d54307c64480b9d6748e1921800053
A3 D2 === ruling fence 0: true
A3 D3 === ruling fence 1: true
D2 figures vs ruling (740, 8b8af83d01eaabfa4754e4de5bbb3f02a0a34e1372c53d8b36b2565d4be6a9dc): true
D3 figures vs ruling (3709, 64d1d5e31229c6903f538a8e9fb3207eb7d54307c64480b9d6748e1921800053): true
two sentences fence: bytes 161 sha256 110d85339229eb001d6b6e1e62d4bd543fb8f1812412b523bb249d37605c0f33 ; New line fence: bytes 420 sha256 00ced8e868011946226dee5d6b443ab0238273512f2f6a156c897a77cc36de8e
occurrences of the two sentences in the New line: 0
item 51 new line built: bytes 420 sha256 00ced8e868011946226dee5d6b443ab0238273512f2f6a156c897a77cc36de8e
vs ruling (2379, 56c5d0deb67ddc946167089186e0508c0c78922460d1638fb15e75c122ed9409): false
BUILT LINE:
The status bar can say this when no feature has lost its attribute values. A batch is measured against the limit with every feature it carries, including features the map already has from an earlier batch, and the map does not take those again; so when the first batch to go past the limit holds only features the map already has, the status bar says this all the same, and every feature on the map still has its values.
```

**Command B.** `git -C D:/wt/w5main show b66a53c7:<form> | node -e '<cut fences; pick the two sentences by sha256 00ced8e8…de8e and the New line by sha256 d1c64b35…f700; replace the one occurrence with Amendment 3's D2 fence; hash>'`. Exit 0. Output, verbatim:
```
two sentences: 420 00ced8e868011946226dee5d6b443ab0238273512f2f6a156c897a77cc36de8e
form New line: 2059 d1c64b353511513803c39f8c4a5e65e76dc809d58f22deec88a3cd478244f700
Amendment 3 D2 (last-but-one fence): 740 8b8af83d01eaabfa4754e4de5bbb3f02a0a34e1372c53d8b36b2565d4be6a9dc
occurrences of the two sentences in the New line: 1
item 51 new line built: 2379 56c5d0deb67ddc946167089186e0508c0c78922460d1638fb15e75c122ed9409
equals ruling figures 2379 / 56c5d0deb67ddc946167089186e0508c0c78922460d1638fb15e75c122ed9409: true
BUILT LINE:
    The Feature tab shows the attribute values read at the click for the feature you inspect with the Navigate tool. The map holds at most 268,435,456 bytes (256 MiB) of attribute data in all, over every batch of features it keeps. A batch that would take it past that keeps its shapes without its attribute values, except that, while the map is coloured by a column (item 65), the batch keeps that one column's values so that it can be drawn by them; this limit drops nothing from the map and refuses nothing. The column a batch keeps this way is counted in the 268,435,456 bytes, and it has no limit of its own, so the attribute data the map holds can pass that figure. Inspecting a feature of such a batch shows that its attributes are not held, and the column it kept is not shown there. From the first such batch until the next dataset is opened, the status bar says that some features' attributes were not held. The status bar can say this when no feature has lost its attribute values. A batch is measured against the limit with every feature it carries, including features the map already has from an earlier batch, and the map does not take again a feature it still has; so when the first batch to go past the limit holds only features the map already has, the status bar says this all the same. Every feature on the map then still has its values, unless the map let go of some of those features to make room as that batch arrived: those it then takes again from that batch are kept as a batch past the limit is, without their attribute values or with the one column the map is coloured by, and those it does not take again are no longer on the map. A feature in a batch the map keeps without the column the map is coloured by draws as Other until that batch is replaced. If you apply Colour by on a column the map is not already coloured by while the status bar says that attributes were not held, the map is cleared and, once its first data load completes, filled again for the view it shows; the view does not move, unless the map was still waiting to move the view to the first features after an open, an Apply, a Clear or any other change of the filter, and then it moves to the first features that arrive, as it would have. The status bar still says that attributes were not held. A batch the map loads again after letting it go is read again under the same limit.
```

**Command C** (to bound the read). `git -C D:/wt/w5main show b66a53c7:<form> | node -e '<the common prefix and suffix of Amendment 2's D2 and D3 fences against Amendment 3's; in D3, the naming words located and removed first>'`. Exit 0. Output, verbatim:
```
D2 common prefix chars 523 common suffix chars 1
 OLD MIDDLE: "it then takes them again from that batch, which is kept as a batch past the limit is, without its attribute values or with the one column the map is coloured by"
 NEW MIDDLE: "those it then takes again from that batch are kept as a batch past the limit is, without their attribute values or with the one column the map is coloured by, and those it does not take again are no longer on the map"
D3 naming insertion found at char 949
D3 with the naming words removed: common prefix chars 3102 common suffix chars 81
 OLD MIDDLE: "from this batch those of its rows, and withinAttributeCeiling has already changed this batch (its block is not-held, or the match block keepMatchColumn made)"
 NEW MIDDLE: "those of its rows that are in what ingestTileBatch passes it of this batch, and withinAttributeCeiling has already changed this batch (its block is not-held, or the match block keepMatchColumn made). What ingestTileBatch passes is the whole batch, or, when planTileEviction reports over budget, the prefix trimBatchToVertexBudget keeps; a row that tile owned which lies past the prefix is not taken again, and its feature is then no longer on the map"
```

**Result.**
- Amendment 3's two texts equal the ruling's two fenced texts byte for byte.
- The texts are 740 bytes with sha256 8b8af83d…a9dc, and 3709 bytes with sha256 64d1d5e3…0053, as ADV-2026-12-16-20 items 1 and 2 state.
- Item 51's built line is 2379 bytes with sha256 56c5d0de…9409, as item 1 states.
- The changes against Amendment 2 are only the spans that items 1 and 2 name. In D3, the unchanged text of the changed sentence (", and withinAttributeCeiling has already changed this batch (…)") sits inside the diff's middle only because the inserted sentence follows it.

## 2. Checks 2 and 3: one line per clause

**The third sentence's end** (Amendment 3's D2), at 9feffcc3:
- **E1, signed.** "those it then takes again from that batch" (verbatim).
  - `TileResidentSet.evictTile` deletes the ids of every row in the evicted tile's batches from `knownIds`.
  - `ingestTileBatch` then calls `tileSet.addBatch(tileKey, toAdmit, trimmed)`.
  - `addBatch` keeps every row of `toAdmit` that is not in `knownIds`.
  - "Those it then takes again" are exactly the let-go rows inside what it receives.
- **E2, signed.** "are kept as a batch past the limit is" (verbatim).
  - `toAdmit` is the batch already changed before `ingestTileBatch`. This is the first batch past the limit, as signed at the narrow read.
  - `trimBatchToVertexBudget` returns `attributes: batch.attributes` unchanged.
  - `addBatch` stores either `trimmed = batch` or a rebuild that keeps the same block.
- **E3, signed.** "without their attribute values or with the one column the map is coloured by" (verbatim).
  - In `addBatch`, a block of `"not-held"` gives `held === null`, and the block is stored as is.
  - A match block is stored as `{ ...held, rows }`.
- **E4, signed.** "and those it does not take again are no longer on the map" (verbatim).
  - `evictTile` runs `this.tiles.delete(tileKey)`, removing the evicted tile's batches. `idOwner` holds one owner per id.
  - Under `addBatch`'s duplicate branch, a tile that was refused an id holds no geometry for it: it is only recorded in `suppressorsOf` and `suppressedIdsByTile`.
  - When `planTileEviction` reports over budget, rows past the prefix are never passed to `addBatch`, so no resident batch holds them.

**The comment's New end** (Amendment 3's D3):
- **Changed clause, signed.** "so addBatch takes those of its rows that are in what ingestTileBatch passes it of this batch" (verbatim). This rests on `evictTile`'s `knownIds.delete` over `entry.batches`, on `ingestTileBatch` passing `toAdmit`, and on `addBatch`'s `knownIds.has` filter.
- **Added sentence S1, signed.** "What ingestTileBatch passes is the whole batch, or, when planTileEviction reports over budget, the prefix trimBatchToVertexBudget keeps" (verbatim).
  - In `ingestTileBatch`, `toAdmit = batch` unless `overBudget`.
  - On the eviction path, `overBudget = plan.overBudget`, and `toAdmit = trimBatchToVertexBudget(batch, remaining)`.
  - `trimBatchToVertexBudget` returns `ids.slice(0, count)`, a prefix by feature index.
  - See Note 1 for the branch with no grid.
- **Added sentence S2, signed.** "a row that tile owned which lies past the prefix is not taken again" (verbatim). Rows past `count` are not in `toAdmit`, and `addBatch` sees only `toAdmit`.
- **Added sentence S3, signed.** "and its feature is then no longer on the map" (verbatim). This holds for the same reasons as E4: the `tiles.delete` in `evictTile`, single ownership through `idOwner`, and suppressors holding no geometry.
- **Naming words: match.** The words are " and in ADV-2026-12-16-20 item 1 on finding N1 of the reviewer's narrow read" (verbatim).
  - ADV-2026-12-16-20's item 1 rules on N1 and gives the three sentences in their new form. Paraphrase: it holds that N1 is right and stays Documentation.
  - N1 is the finding of the narrow read at state/consults/gates/2026-12-16-strings-ac10-wording-5-the-attributes-line-on-main-narrow-read-reviewer.md.
  - The words attribute the sentences' change to item 1, the item that changes them. Item 2 changes only the comment's end, which these words do not claim for item 1.

## 3. Notes (not findings)

1. **The branch with no grid.** `ingestTileBatch`'s `grid === null` branch sets `overBudget = true` and trims without calling `planTileEviction`. S1's "when planTileEviction reports over budget" (verbatim) does not cover that branch. It needs no change: that branch evicts nothing, so it never reaches the clause that begins "unless the map let go", which is the only case S1 is about.
2. **"No longer on the map" holds at the end of that push.** In paraphrase: `ingestTileBatch` passes `trimmed = true` to `addBatch`, which marks the incoming tile partial, so a later refetch can bring those features back. "Then" in S3 and the present tense of E4 state the result of that push, and the code supports them.
3. **The diff of the D3 text.** Amendment 3's own words call the end of D3's changed sentence unchanged, and Command C agrees. Command C's middle includes that end only because of where the inserted sentence sits.

## 4. Every file read

- At b66a53c74ff0f618bf798ef40d6b5e94961ac53b, by `git -C D:/wt/w5main show`:
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-20-wording-5-n1-is-right-the-third-sentences-end-and-the-comments-end-change-the-changed-spans-read-again.md, whole.
  - governance/forms/frontends/AC10-WORDING-5-THE-ATTRIBUTES-LINE-ON-MAIN-PREREGISTRATION.md: the heading list and lines 37 to 56 and 86 to 138 printed. All fences were cut by script.
  - state/consults/gates/2026-12-16-strings-ac10-wording-5-the-attributes-line-on-main-narrow-read-reviewer.md, whole.
  - state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-13-wording-5-d1-the-reviewers-words-d2-three-sentences-d3-the-comments-end-at-four-places.md: item 4 only.
- In D:/wt/w5main at 9feffcc3:
  - D:/wt/w5main/frontends/shell/src/canvas/tileIngest.ts: a symbol grep; `ingestTileBatch` with its doc comment; `trimBatchToVertexBudget` with its doc comment.
  - D:/wt/w5main/frontends/shell/src/canvas/tileResidentSet.ts: a grep for addBatch, evictTile and knownIds; `addBatch` with the end of its doc comment; `markTileResidentEmpty`; `markTilePartial`; `markTileComplete`; `evictTile` with its doc comment; the first line of `clear`.

REPORT PATH: state/consults/gates/2026-12-16-strings-ac10-wording-5-the-attributes-line-on-main-changed-spans-read-reviewer.md

No call was refused.
