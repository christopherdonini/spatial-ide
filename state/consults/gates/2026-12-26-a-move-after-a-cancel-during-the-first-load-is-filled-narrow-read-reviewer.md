VERDICT: PASS WITH NOTES — a move after a Cancel during the first load, narrow read of main taken in and the ruled words at 59ad4c8ef, reviewer: the merge clean yes; only words yes; ruled bytes 11 of 11; clauses of the note true 23 of 24; the reopen condition met by a designed order yes; item 113 signed; comments 3 of 4 signed; row L4a signed, its file L4's yes; posture (a) changes nothing (b) changes nothing (c) changes nothing; blocking findings 0
**The note goes back to the advisor before the merge request (ruling, item 1).** As fenced, orders that work as designed can meet its reopen condition, and one clause under "What is left" does not hold. Words for both are in point 4.
Reviewed: cut/a-move-after-a-cancel-during-the-first-load-is-filled @ 59ad4c8efde795a3ecaed6dcb767993c0e65297e; the two commits after bb7f2c6e788e2e3c5b845b43b6862849559c9333 only.

My files, in D:/wt-data/mc-narrow-1226/r:
| File | Bytes | sha256 |
|---|---|---|
| n-01-check.mjs | 7724 | 98e5205fa04bbf4783f1e1e9fbf839797cd8c9fc06218d1a69bbaf0dda82a089 |
| n-02-check.log | 5635 | e249adad337393c9e476e4ae8924765ae5d132e595879123357dcbb9c44540ff |
| n-03-second.mjs | 2029 | 9b785f160a8403374cd54112fd3bc62a65644e03e98fbdd5b3a1b50a1bca35d8 |
| n-04-second.log | 611 | ce25009db2f3764d806941c182982b48ead8b43353561366cd9313bddb4c5b1d |
| n-05-drag.mjs | 961 | 3e4a8fa53a726c7ff3c390823cca1229da387ea83085491de7758a502674137c |

`n-01-check.mjs` ended with exit 1. Two of its checks failed, both because I had written them too wide. I did not edit it. I asked the same two questions another way in `n-03-second.mjs`, exit 0. Both are told below.

## 1. The merge is clean: yes
- **Parents:** the merge fcf25c28b has the gate's head and main 9a0d6a34f. Their merge base is 875eae48.
- **The piece's lines:** the added and removed lines from the base to the gate's head and from main to the merge have one hash, 6e7416fdffa73e70353fe0d3a425d3057256fca98ab36edabcd7ae1cf6e79326. The three files are the same at the merge as at the gate's head.
- **Main meanwhile:** 49 files changed, all under governance, state or site. None is a file of the piece or of the words.
- **Conflict marks:** none from this merge. The first script reported one file at HEAD, an older report of 7 December under state/consults. It stands with the same blob on main (4411dda915af6c37fc3f96af56de0e502f75d5ad) and was there before the merge.

## 2. Only words after it: yes
- The last commit changes the four named files and no other: KNOWN-LIMITATIONS.md 3/3, ADR-028 4/0, the walkthrough 1/0, the session file 9/5. `diff --check` is clean.
- **No code line.** The session file compiled without its comments has the same hash before and after. All 14 changed lines are comment lines. The first script's token check failed because it counted doc comments as tokens. With comments left out, 3,615 syntax nodes are equal on both sides.
- **No string that the app shows:** literals are among those equal nodes, and no other product file changed.

## 3. The ruled bytes: 11 of 11
- **The seven fences:** each has the bytes and hash the ruling gives, and stands once at HEAD.
- **ADR-028:** nothing above the note changed. The addition is an empty line, the heading, an empty line and the body.
- **KNOWN-LIMITATIONS.md:** main's file with the four replacements made equals HEAD's, byte for byte.
- **The walkthrough:** main's file with the row put after L4 equals HEAD's, byte for byte.
- **The comments:** the architect's D1 (263 bytes), D2 (128) and D3 (469), from its filed report with the wrapping taken out, each stand once. The fourth phrase stands once and the old one is gone.

A remark, not counted: the six notes just above are block quotes (each body begins with `> `), and this one is not. The fence has no `> `, so the bytes are as ruled. Item 1 says "as the other notes stand". The two notes of 2026-12-22 are not block quotes either.

## 4. The note, clause by clause
| # | Clause, in short | Holds | By |
|---|---|---|---|
| 1 | the heading | yes | the new block in `handleViewportChange`; the body gives the wait |
| 2 | the trigger | yes | run R1; N1 on the base |
| 3 | a reported view that has waited, with no frame and the look still running, ends the Cancel | yes | `no-frame` and `lastEmittedRelinquishedUntiled` |
| 4 | clean end, frame, size, no further Cancel: the view shown is planned once | yes | terms (i) to (viii) in the untiled `onTerminal`; N1, N2 |
| 5 | a further view waiting then is planned at its wait's end instead | yes | term (viii); N7 |
| 6 | the sentence goes before any plan | yes | N4 |
| 7 | no completeness claimed; the line is empty until a status comes | yes | `nextResidencyStatus` gives null; `isFillComplete` |
| 8 | Amendment 2 (c) narrowed | yes | N4 |
| 9 | the notes of 2026-12-24 and 2026-12-25 on a failure after a Cancel | yes | N5, N8 |
| 10 | the note of 2026-12-23, "unless a Cancel came first" | yes | term (vii); N3 |
| 11 | the note on the waiting view, its two sentences | yes | terms (iii), (vii); the new block |
| 12 | the stopped sentence has one more end | yes | N4 |
| 13 | the pointer in the note on a stopped tile | yes | that note's own words |
| 14 | a Cancel with no later view, or one pressed after it, holds | yes | H2, N3 |
| 15 | latch, protection, cover, fit and words unchanged | yes | no such line in the piece |
| 16 | after a look that failed with rows, the next move fills | yes | order 16 |
| 17 | after a look that ended with no geometry, or with no map size, nothing is planned **and the line is empty** | **no** | see below |
| 18 | the count is the count at the press | yes | `emitResidencyRelinquished` |
| 19 | a Cancel over a whole view still says the rest was not loaded | yes | order 6 |
| 20 | a map still moving reports views, and they end the Cancel | yes | `reportViewport` at each tick |
| 21 | past the budget, the line is silent until the next batch or the end | yes | `emitResidencyStatus` runs at a batch |
| 22 | a map made larger right after a fit does not end a Cancel | yes | `viewportAfterResize` gives `none` with no last asked view |
| 23 | a Cancel while no first look holds a stream; no button then | yes, with a remark | `syncScanLiveness`, `handleCancelScan` |
| 24 | class 1, no wire change, no performance claim, consequence 5 | yes | |

**Clause 17 does not hold as it stands.** A look that fails before any row has also ended with no geometry, and the line then gives the failed-load sentence (N5). If the wait is still open at the end, "Filling stopped …" stays (orders 25 and 27). Words:

> Where a later view has ended the Cancel, and the look then ends clean with no geometry, or the map has no size at that end, nothing is planned and the line is empty.

**Clause 23, the remark:** with a tile frame such a Cancel is ended by the move, because the move is planned at once. The app cannot reach that. "A Cancel sent while no tile frame exists and no first look holds a stream" would be exact.

### Can an order that works as designed meet the reopen condition? Yes.
"The view shown" carries no time in the fenced words. After the plan the app can show ground that no plan asks for, by design.

| Order | Does it meet the fenced words? |
|---|---|
| a map still moving at the look's end | no: its last reported view is planned |
| a wait open at the look's end | no: planned at the wait's end |
| a look with no geometry | no: no frame |
| a map with no size | no, if "has a size" is read at the look's end |
| a second Cancel | no: "the last Cancel" |
| a look past the render budget | no: the view is planned, though few or no tiles may be asked for then |
| **press, move, then an Apply or a Clear; the new load fits the map and fills it; then the map is made larger** | **yes** |
| **press, move, the map made smaller, the load ends and fills it, the map made larger again** | **yes** |
| press, move, the load ends inside the wait, and the session ends before the wait does | yes; inside 120 ms only |

- **The first bold order** needs no timing. `resetFitForNewGeneration` and the unreported fit clear `lastQueriedRef`. The larger map then reports nothing, and the added ground is not asked for. The notes of 2026-12-23 and 2026-12-24 and items 39 and 110 leave this on purpose.
- **The second:** the larger map lies inside the last reported view, so `viewportAfterResize` answers `within` and nothing is asked for. Item 110's source comment names it.
- **The advisor's reason against my earlier words is right.** Mine failed for a map still moving at the look's end. Words that stand for every row above:

> **Reopen.** After the last Cancel, pressed while a first look was running, the map, which has a size, reports a view; that look, or one that replaced it, then ends clean and leaves a tile frame; and, although the session goes on, no plan asks for the view shown at that end or for the last view that the map reported or was fitted to: this reopens this as a defect.

Checked:
- The fault on the base meets them: neither view is planned.
- In N1, N2 and both bold orders, the view shown at that end is planned.
- With a map still moving or a wait open, the last reported or fitted view is planned.
- The session's end is excluded.

## 5. Items 113 and 64
**Item 113's bullet: signed as it stands.**

| Clause | True | By |
|---|---|---|
| no pan or zoom before the load ends: filling stopped, the rest not loaded, not the failure | yes, at the load's end | orders 6 and 17 |
| a pan or zoom after the press, then a short rest: the failure is told as without a Cancel | yes | N5, N8 |
| the strip or Problems says so in both cases | yes | the note of 2026-12-25 |

The bullet is silent on a pan made before the press with none after; it is not untrue there.

**Its source comment: both clauses true.**
- The Cancel case after an Apply or a Clear holds, moved or not. With the wait still open (`VIEWPORT_QUERY_MIN_INTERVAL_MS` is 120), what the bar says at the load's end does not change (orders 25 and 26).
- The pan or zoom ends the Cancel, and the bar then speaks as where nobody pressed it.

**Item 64's source comment: true.** The dropped wait is `relinquishFill`; the ended Cancel is the new block; the plan at the clean end is the plan block; the late wait is order 3. Its shown text is unchanged to the byte.

## 6. The four comments
| Place | Signed | Why |
|---|---|---|
| doc of `relinquishFill` (D1) | yes | it says "while that look still runs", so order 17 is outside it |
| doc of `relinquishClearPending` (D2) | yes | a refused over-budget event does not end the standing status |
| comment in the new block (D3) | **no, its first sentence** | order 17 |
| the phrase above `relinquishClearPending = true` | yes, as it stands | after the look's end that status no longer stands, so order 17 is outside it |

**D3's first sentence.** Order 17: the Cancel left the look running, the look then failed with no frame, and a later move's wait ends with no frame. That move does not end the Cancel (N6). The words leave out that the look must still run. In its place:

> A move whose wait ends while the first look still runs and no tile frame exists ends a Cancel that left that look running: the look's clean end then plans the shown view.

The rest of D3 is true, its last sentence on the button too.

## 7. Row L4a: signed
**The file is L4's.** Part L names `polygons-100k.parquet` for all its rows. The architect's computation is for that file: 317 columns of 40 m, so the first 10,000 features fill the rows up to northing 1,201,240.

**What a person sees, by the code:**
| Step | Seen |
|---|---|
| Cancel, in Filter or Jobs | "Tile filling stopped …"; both buttons reach the same handler |
| the drag | the sentence goes 120 ms after the map stops; the line is empty |
| the load ends | the area shown is asked for and fills |
| at rest | a sentence of a finished fill, never "Filling stopped …" |
| the load ended before the click | the first sentence is never seen: a miss, as the row says |

If the load ends inside the 120 ms, "Filling stopped …" shows for a moment and goes. The row speaks only of how the line ends, so it stays true.

**One limit, for the advisor.** The fitted view is about 1,440 m wide on any map, so the drag's reach depends on the map's shape (`node n-05-drag.mjs`, exit 0).
- In the app's own window, 1280 by 800, the map was 668 by 712 in the runs. Half its height reaches northing 1,201,555, past the first 10,000 features.
- On a map wider than about 1.14 times its height, a maximised window for example, half a height stays inside ground the first load brings anyway. The row's words stay true, but no new feature shows.
- If the advisor wants new features in any usual window: "drag the map downward by nearly its whole height" in place of "by about half its height".

## 8. What stays reads true
- **Item 113's other sentences:** true beside the new bullet. The bullet on a pan before a *later* first load speaks of a map that has loaded data; there a frame exists and nothing changed.
- **Item 64's shown text:** true.
- **Rows L4 and L5:** true. A move is one way in which L4's sentence resolves. L5 has no Cancel.
- **The three notes of 2026-12-26:** they do not contradict each other. The new note names the two sentences of the first and the pointer in the second. The first note's reopen condition still stands. The clause on headroom I leave, as told.

## 9. Posture
- Posture (a), docs/09: changes nothing.
- Posture (b), the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing.
- Posture (c), the page's calls, its commands and capabilities/: changes nothing.

## 10. Runs
None of mine. The worker's w-05-runs.log, at head 59ad4c8ef:
| Run | Begin | End | Exit | Result |
|---|---|---|---|---|
| `npx vitest run` | 17:15:10Z | 17:16:45Z | 0 | 156 files, 1,942 tests passed |
| `npx tsc --noEmit` | 17:16:45Z | 17:16:57Z | 0 | empty log |
| `npm run build` | 17:16:57Z | 17:17:34Z | 0 | built |

The tree was clean after them. The logs also show PASS for verify-cites (exit 0, 17:25:29Z), verify-test-claims and verify-mutation.

## Findings
All are Documentation; none blocks by itself. None is the human's wording.
1. **ADR-028, the reopen condition:** met by designed orders. Words in point 4. To the advisor before the merge request.
2. **ADR-028, the clause on a look that ended with no geometry:** untrue where that look failed, or where the wait was still open. Words in point 4. To the advisor.
3. **Session file, D3's first sentence:** too wide in order 17. Words in point 6.

**For the advisor's choice, not findings:** the `> ` of the note (point 3), the exact form of clause 23 (point 4), the length of the drag (point 7).

**Not read:** the piece before bb7f2c6e7 again; the 49 files main brought, beyond their names; the rest of the walkthrough; the worker's scripts, except w-05-runs.sh. **Read again:** the architect's build gate report on main, for D1 to D3 and its computation.

**Departures:** the two too wide checks told above. The scripts run the TypeScript package of the checkout; I read nothing in it. The three greps of my last command that looked for constants and the window's size stayed inside the worktree. I changed no file of the tree; porcelain is empty. Nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. The custodian compared by command the head, the empty status, and the bytes and hashes of its five files, and looked at the two failing lines of its first script and at the second script's answers: each as the report says.**
