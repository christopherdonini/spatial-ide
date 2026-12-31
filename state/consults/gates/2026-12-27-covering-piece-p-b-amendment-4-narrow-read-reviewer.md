P-B AMENDMENT 4, REVIEWER: holds with corrections; blocks 14 of 14 once, resulting bytes equal; settlement holds; S21 can go red, M40 seen by S21; places missing 1, untrue 2; points 6, blocking 2

Draft of 9350 bytes (sha256 1cf49707...), read against main at 12c04fbf and the repair at 1966876b. All of it is by reading; only my two block scripts and an arithmetic check ran. Both blocking points are words of the form, not the human's wording and not code. Under `governance/AUTONOMY.md` §31 they are applied with no second read.

## 1. The blocks
- By my own script, each of the 14 OLD texts stands once in form-before.md (54149 bytes), and once in the running text when its turn comes.
- The result is 57168 bytes, sha256 c5d76d63ed0c009bfa61cea2d642ac7a8f9907f0c8b905208e3ca0d5df5dd576. It equals what the amendment names and equals form-after.md byte for byte.
- Line G's words stand once, byte for byte, in the repair's form.

## 2. The settlement holds
**The code can carry it.**
- `applyTileViewportContext` passes `tileSet.residentTileKeys()` to `protectedVertices`. Leaving one key out of that list changes no signature.
- Eviction reads `currentViewportTileKeysRef`, which keeps the key: `planTileEviction`, `evictTile` and `ingestTileBatch` do not change.
- The key can never count as a cut tile. `coverMembershipFor` answers false for a key that is not "row:col".
- `hasHeadroom` still counts these rows, without harm. It matters only while the flag stays up, and then the sum is at nine tenths or more anyway.

**No loop at rest.** Only a plan lowers the flag. A cut at an ingest raises it and cancels that tile. A statement in `cut-by-budget` is not due while the flag is up, and has one attempt a plan.

**Where it is worse than counting:** the look and the held rows nearly fill the budget. The latch goes down at each plan and the cut tile is asked for with almost no room.
- The user sees the budget line go at each move and come back when the first batch is cut, with nothing or little new drawn.
- Up to three tiles can be reading by then.
- Counting the rows would keep the line still and ask nothing. It would also leave an area empty that has room, which is the fault the repair removes.
- Z10 declares this, but too narrowly (point 3).

## 3. S21 against the code
Every figure of the draft's table is right.

| Step | Why it follows |
|---|---|
| The cut | 4 + 24 + 12 = 40. T's fourth row does not fit. `cancelTile` untracks T at once |
| The statement starts, flag up | Yes. The state is `due`, and by §2.4 only `cut-by-budget` reads the flag. The rest point is the end of `ingestAndMaybeEstablishFrame`. It needs every other tile of the first plan ended (point 5) |
| Inside V | V is whole and no cut tile is in view. The flag goes down, `beginIssue` is not called, and the statement runs on |
| Five rows | 20 does not pass the share of 20. 40 + 20 is over, so A, the farthest, is let go: 36 held. The count is zero and the complete sentence stands |
| Over A and T | The plan begins with the flag down, so both are asked for. A gets one row (40). T's three held rows cost nothing and its fourth is cut |
| Inside T | The flag is up and the total is 40, so there is no headroom. The sum without the rows is 16, below 36: the flag goes down, the second pass asks for T, its third query |
| T's end | A (4) is let go, 40 held, T whole, statement answered: complete |

- **With M40:** the sum is 36, and 0.9 * 40 is exactly 36 in JavaScript (run). The flag stays up and T keeps two queries. The test is red at the third query and nowhere earlier. At the step over A and T the mutation raises the flag at the plan, but both tiles are already asked for.
- **Without M40:** green.
- **On the base:** red for the table's reason. No query with the last argument true is ever made.
- **If the rows were let go instead,** S21 is red too: it reads the five rows at each step.

## 4. The mutations
- **M40** leaves no other test red, by reading. The repair's tests and the older session tests hold no such rows under the default answer. S7 and S17 have no cut tile in the view they move to.
- **LB7's mutation** turns LB7 red. `reportableLoadFailure` answers for a `ProducerFailed` whose code is not `engine.cancelled`, and `tellLoadFailure` then calls `onLoadFailed`. The test's failing end must not carry that code.

## 5. The places
**Missing, 1:** §9's list of what the new KNOWN-LIMITATIONS item says (point 6). My search found no other sentence made untrue. The amendment's list of places read again and unchanged is right. Z2's list of comments covers every comment that names the sum.

**Untrue, 2:** Z11 (point 1) and Z9 (point 2).

**Z10, clause by clause**

| Clause | Reading |
|---|---|
| A tile in view may be cut while such rows stay | true |
| Below the declared part, asked for again once at each plan | true, within the bounds of the repair's C1 |
| Takes what room there is, can be cut again, the line then stands | true |
| No room: zooming in does not fill it while the view meets the look | true, but too narrow (point 3) |
| Nothing asked for at rest because of it | true |

**Z11, clause by clause**

| Clause | Reading |
|---|---|
| Less room than the statement's rows need | untrue where the room is at least the share (point 1) |
| Read and cut again after each camera change | true once that condition is mended |
| Whose tiles end with the flag down | true, as C8 and §2.4 |

## 6. Z3
True. The look's `onTerminal` in `issueUntiledQuery` writes nothing into `failedCoveringTerminals`; only the manager's `onTerminal` does. A look that fails before any plan still shows the failure sentence. That is outside the table, which leaves the readings before a plan as they are today.

## 7. The size
Product 14 to 20 lines, about 501 to 507 of 520. Tests 110 to 155 lines (S21 about 50, LB7 about 25, the default in four files 35 to 80), so about 2,320 to 2,430 against 2,200. Up to 51 files against 46.

## Points

**1. Blocking. Z11, NEW, the condition.** It says the statement is cut again wherever its rows need more room than is left.
- By §2.5, a statement that reaches its share first ends `answered` with `more`. By §2.4 it is then not asked again.
- The form's own fixture shows it. In `unplaced-share.parquet` the look holds 419,885 vertices, so about 1.58 million are left. The rows need far more, yet P3 says it ends on the limit fact.

OLD
```
leave less room than the statement's rows need, the statement is read
```
NEW
```
leave less room than the statement's rows need up to their share, the statement is read
```
Checked: the share cut comes before the budget check (§2.3). Only where the rows up to the share do not fit does the state become `cut-by-budget`.

**2. Blocking. Z9, NEW, and the size line.** Z9 excuses two files that came to main after §7. Three more came after this form's commit of 2026-12-22, and each asserts the complete sentence:
- `candidateArmSession.fitAfterMove.test.tsx` (2026-12-23) takes a query with no area for a look;
- `candidateArmSession.viewShown.test.tsx` (2026-12-24) reads the box of any query with no row limit, so it throws on the statement's;
- `App.viewShown.test.tsx` (2026-12-24) knows the statement's query as neither a look nor a tile.

§7's five session places can already be filled by the five older session files: `test`, `refusal`, `mintWindow`, `refillKeepsView` and `realIngest`. As written, the probe could stop the piece for a cause known today.

OLD
```
beyond two files that came to main after §7 was written: `candidateArmSession.cutArea.test.tsx`, which needs the shared default answer, and `candidateArmSession.loadFailed.test.ts`, which LB7 goes into;
```
NEW
```
beyond five files that came to main after §7 was written: `candidateArmSession.cutArea.test.tsx`, `candidateArmSession.viewShown.test.tsx`, `candidateArmSession.fitAfterMove.test.tsx` and `App.viewShown.test.tsx`, which need the shared default answer, and `candidateArmSession.loadFailed.test.ts`, which LB7 goes into;
```
OLD
```
Tests: 80 to 95 lines more and two existing files: about 2,290 to 2,370,
```
NEW
```
Tests: 110 to 155 lines more and five existing files: about 2,320 to 2,430,
```
OLD
```
Files: 48 against 46.
```
NEW
```
Files: 51 against 46.
```

**3. Not blocking. Z10, NEW, the fourth sentence.** "No room" is the rare exact case. The common one is some room, but less than the tile needs. By `ingestTileBatch` a tile larger than what the held rows alone leave stays cut even clear of the look.

OLD
```
Where the look and the held rows leave no room, zooming in does not fill it for as long as the view meets the look.
```
NEW
```
Where the look and the held rows leave less room than that tile's rows need, zooming in does not fill it for as long as the view meets the look; where the held rows alone leave less, zooming in does not fill it at all.
```

**4. Not blocking. The bullet on the settlement, its fourth sentence.** By §2.5's *Lost*, a row counts as lost only while the canvas still holds the key. `evictTile` drops the key, so the statement would not be due again. The true reason is stronger, and the settlement does not change.

OLD
```
it breaks C2, and rows let go would make the statement due again.
```
NEW
```
it breaks C2, and rows let go with their key would not read as lost (§2.5), so the complete sentence could stand without them.
```

**5. Not blocking. Z7, NEW, S21's set-up.** The first plan covers more than A, T and V: the repair's T3 asserts that it covers U. While one of those tiles is tracked, the statement is not asked for.

OLD
```
V ends empty; A sends six rows and ends;
```
NEW
```
V and every other tile of that plan but A and T end empty; A sends six rows and ends;
```

**6. Not blocking. The missing place, §9.** The list for the new KNOWN-LIMITATIONS item does not say that these rows take room. After the settlement, the budget line tells the user to zoom in where zooming in may not help. The list names facts only; the item's words stay the advisor's.

OLD
```
**Read again and unchanged:** §2.4;
```
NEW
````
**Z15**, §9, what the new item of KNOWN-LIMITATIONS says

OLD
```
- **The new item says:** the row limit and the vertex share;
```
NEW
```
- **The new item says:** the row limit and the vertex share; that these rows take room in every view, so that an area in view can stay cut after zooming in (§5's gaps);
```

**Read again and unchanged:** §2.4;
````

**Bytes after the mends,** by my script. The amendment's own figures must change with them.

| Mends taken | Blocks | Bytes | sha256 |
|---|---|---|---|
| Points 1 and 2 | 14, each once | 57302 | e8b4e8e7d4e0ffdfc8634829ecfc14585261a4f0e7205a5d7257eb30d79bf149 |
| All six | 15, each once | 57559 | 623f1bf14e480b6d97b659df9bc441a980831596566a405523fc271c73e4b9c3 |

## Files read
- **D:/wt-data/pb-am4-1227:** `amendment-4.md`, `architect-draft.md` and `form-before.md` whole; `form-after.md` by script. I wrote `blocks.mjs`, `mends.mjs` and `apply.mjs` in its folder `r`.
- **D:/wt/read-main-12c04fbf:**
  - whole: the repair's form;
  - in part: the covering form (Amendments 1 and 3, and Amendment 2 except the end of its blocks), section 10 of the architect's build gate, the covering node in `governance/PLAN.yaml`.
- **D:/wt/read-cutarea-1966876b/frontends/shell/src:**
  - whole: `canvas/tileResidentSet.ts`, `canvas/tileIngest.ts`, `residency/candidateArmSession.cutArea.test.tsx`;
  - in part: `canvas/WorkingCanvas.tsx`, `canvas/limits.ts`, `canvas/tileGrid.ts`, `canvas/tileGridConstants.ts`, `residency/candidateArmSession.ts`, `residency/loadFailure.ts`, `streaming/tileViewportStreamManager.ts`, `diagnostics/renderTrace.ts`, and the test files `loadFailed`, `viewShown`, `fitAfterMove` and `App.viewShown`;
  - by search: the other session tests. The dates come from `git log` in both read folders.

**One slip of mine:** my first script call ended with a `cd` into D:/wt/read-main-12c04fbf, which the brief forbids. Nothing ran there after it and no file changed.

The floor check exited 0.

REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-amendment-4-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
