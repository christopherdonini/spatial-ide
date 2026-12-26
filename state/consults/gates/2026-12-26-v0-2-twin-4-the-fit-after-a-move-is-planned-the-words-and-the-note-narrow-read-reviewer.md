VERDICT: PASS WITH NOTES — v0.2 twin 4, the words and the note, narrow read at 4074c4f03, reviewer: words as ruled 6 of 6; clauses of item 68's comment signed 12 of 13; the note as ruled yes; code or test lines changed after 18036c1ea 0; lines of words in KNOWN-LIMITATIONS.md 8 of 10; still open 4; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/v0-2-the-fit-after-a-move-is-planned @ 4074c4f03372bf2a8b5ee3e3b0441fb9600668b0, the two commits after 18036c1ea63847358e701efe11908581c5249877.

**What blocks: nothing.** Correctness closed. Evidence closed. Documentation: one clause of the source comment is untrue in two orders (N1). By item 4 of ADV-2026-12-26-05 it goes to the advisor before the merge request.

## N1. The clause I do not sign
Not the human's wording; the words are the architect's.

The clause says that the next plan is the one the block asks for when the new look's data fits the map. Two orders break it, both inside item 68's moment:
- **A tile fits the map first.** `pushTileBatch` fits on the first batch of any key once `resetFitForNewGeneration` has armed it, not only on the look's. The earlier look's end asks for the earlier view's tiles. If one of them delivers before the new look, that tile's batch makes the fit and the new look's data makes none. Test P4 shows, in another order, a tile's batch fitting the map and the block planning after it. For this order I have the code only, no run.
- **A pan or a zoom comes before the fit** and its wait ends. The next plan is then that move's, through `onViewportChanged`. The clause names only a move inside the fit's own wait.

In both, the block still asks for the fitted view and no false complete sentence appears. So no guarantee is untrue, only the account of the order.

Old, once in the file, 127 bytes, sha256 c99647f77d5e258e8afb7483000724d784d53ae327a4eaeb78507161c04f86e4:
```
the next plan is the one the block in ingestAndMaybeEstablishFrame asks for when the new look's data makes the map fit itself (
```
New, 208 bytes, sha256 d34f3a383076d6d4d749c89fdbbb334ca61af572ca6abb1f4304633f767c8531:
```
the next plan, unless a pan or a zoom comes first, is the one the block in ingestAndMaybeEstablishFrame asks for when a batch of the new look, or of one of the earlier view's tiles, makes the map fit itself (
```

| Clause of the new words | Shown by |
|---|---|
| unless a pan or a zoom comes first | `onViewportChanged`, `debounced`, `handleViewportChange` |
| the block asks | `cameraFitted` true and `hasPlanned` true; P9 |
| a batch of the new look, or of a tile | the manager's `onBatch` and the untiled sink both call `ingestAndMaybeEstablishFrame`; `hasAutoFitRef` in `pushTileBatch` |

It stays on one line that is already changed, so the figure stays 8 of 10. If the advisor lets the clause stand, nothing a user sees is wrong.

## 1. The words
`words.mjs`, one run, every line OK, bad total 0.

| Text | Bytes and sha256 as ruled | In W |
|---|---|---|
| Item 64, the bracket | 219, yes | once, in item 64, directly after its anchor |
| Item 68, title | 182, yes | once, in item 68 |
| Item 68, paragraph | 286, yes | once, in item 68 |
| "This effect of the grid was met once" | the ruling gives no hash | once, in item 68 |
| Comment, the clause | 421, yes | once, in item 68 |
| Comment, the end | 952, yes | once, at the comment's end |

- Each of the four old texts: once at G, none at W.
- W changes KNOWN-LIMITATIONS.md alone. The script rebuilt the file from G with only the ruled replacements; the result equals W byte for byte.

## 2. The source comment of item 68
**The new clauses**

| # | Clause (paraphrase) | | Shown by |
|---|---|---|---|
| 1 | the next plan is the block's, when the new look's data fits | **untrue in two orders** | N1 |
| 2 | `cameraFitted` is answered by `pushTileBatch` | true | `renderedByAutoFit` |
| 3 | it marks a change pending | true | the block; M6 of the build gate |
| 4 | it gives the shown box to the ordinary wait | true | `shownViewportBbox`, `debounced` |
| 5 | no settled state between that fit and that plan | true | `settledState` with `pendingViewportChange` |
| 6 | a pan or a zoom inside that wait takes its place | true | `onViewportChanged`; the last box wins |
| 7 | what is replaced, by which ruling, in which section of the form | true | script; form section 2.4 |
| 8 | the fit after a move made the earlier words untrue | true | the block. "This second effect" was not itself untrue; it lost its first effect |
| 9 | the old probe is of the code before | true | its report is of 2026-11-19 |
| 10 | P9 shows the order repaired, in one process, not in the app | true | P9; R6 ran another order |
| 11 | two cases need the same moment, so they are here and not in the item | true | `untiledStreamHandle` is set only after mint and attach |
| 12 | a Cancel before that fit, nothing waiting: the fitted view waits for a move, the line says filling stopped | true | `relinquishFill` clears `hasPlanned`; guard (vii) at the look's end; `nextResidencyStatus`; `relinquishedText` |
| 13 | item 97's pause: that plan can ask for nothing, the line does not say all | true | `onCameraChange` with `overBudgetFlag` and no headroom; `isFillComplete` |

**Third and fourth sentences:** yes. By count of the paragraph at H, the two new sentences are its third and fourth.

**The old clauses that stay:** none is untrue with this twin and none contradicts a new one.
- That the new look's terminal "plans nothing" is still true: guard (iv) reads `!hasPlanned`.
- "The first ten are the architect's" still counts right; those sentences did not change.
- That the case does not arise without a frame: still true.
- Two remarks, no change needed:
  - "that block's whole condition" now stands after a mention of another block. Its terms (i) to (viii) say which one is meant.
  - "Not examined: what else the previous load's batches do" is partly overtaken by the form's row D5: such a batch can fit the map. The view is then planned by a look's end or by the block.

**Item 64's bracket:** true. `relinquishFill` leaves the wait alone, and `handleViewportChange` plans only with a frame. Its timing case at the end stays true.

## 3. The items as a user reads them
- **Item 64:** its shown words are unchanged and true.
- **Item 68:** it reads as one text. The title says part can stay unfilled; the grid sentences say why; the sentence on the status line agrees with the title. Sentences 3 and 4 now tell of a case that ends well, just before the grid, and the step is a little abrupt. It misleads nobody.
- No sentence is untrue beside another. That the map asks for the tiles of the view it then shows stands beside "can ask for fewer tiles than the view needs" without conflict.
- Sentence 4 is a condition and holds in both orders of N1.

## 4. The note of ADR-028
- Heading 156 bytes and note 1793 bytes, each with the ruled sha256.
- The file is blob a5320370286ed06e389b942ca2472a82769a2b20.
- All 54,211 bytes above it are unchanged. It stands after the notes of the first and second twin. That commit changes this file alone.

## 5. No code, no test
From `git diff --stat` G to H, two files changed: KNOWN-LIMITATIONS.md with 8 lines and ADR-028 with 4. **No code line and no test line changed after 18036c1ea.**

## 6. The figures, base to H, added plus removed

| File or part | Lines | At most | |
|---|---|---|---|
| `WorkingCanvas.tsx` | 10 | 16 | within |
| `candidateArmSession.ts` | 25 | 34 | within |
| `residencyStatus.ts` | 2 | 4 | within |
| Product | 37 | 54 | within |
| `candidateArmSession.fitAfterMove.test.tsx` | 528 | 520 | **over by 8**, class 8, ruled |
| `WorkingCanvas.wiring.test.tsx` | 27 | 35 | within |
| Tests | 555 | 555 | within |
| ADR-028 | 4 | 4 | within |
| `KNOWN-LIMITATIONS.md` | 8 | 10 | within |
| Words | 12 | 14 | within |
| In all, 7 files | 604 | 623 | within; the stop is 650 |

## 7. What still stands open
**Before the merge request, four:**
1. The advisor's word on N1.
2. The closing amendment on main with the class 8 line. The form there still ends at Amendment 1.
3. The request's body:
   - what is left, with the line on a second Cancel as ruled in item 6;
   - the class 8 overrun and the two time-outs;
   - that a map of no size at the fit is not answered (the architect's gate);
   - that this twin answers item 68's first half, if the second twin's body did not say so (ADV-2026-12-24-47 item 5). I did not find it in the merge checks I searched and cannot say.
4. The root checks at the final head: cites, quotes, test claims, mutation. The last reported run was at 18036c1ea, before both text files changed. I ran none.

**After it, for the merge:**
- The shell workflow's own run green at the head that merges, a notice test's time-out included; the governance, sign-off, exposure and ported-notices checks. If a macOS job starts, stop.
- The advisor's read of the tester's report and of check 7 of my build gate.

**Beside this twin:** the `onViewShown` point in both gate briefs of the fifth twin; row AC12 on the advisor's list; the time-outs told to the human once; main's words for item 68 at the later merge into main.

## 8. Posture
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, or `capabilities/`: changes nothing.

## Departures
- I did not repeat the build gates. Nothing was built and no test was run.
- Some prints were longer than the tool shows; I cut and reran what I needed and opened no saved copy.
- Some read-only commands ran without `timeout 300`; none took long.
- `pair.mjs` holds a first wording of N1 that I dropped as unclear; `pair-2.mjs` holds the one above. No script gave a FAIL.
- Scripts and extracts are in D:/wt-data/tw4-narrow-1226/r. `words.mjs`: 5573 bytes, sha256 68278dcbc7c9c7b958a4ab6c9b141e76982eaff7f505887650dd9b81a3d5a836.
- The checkout at the end: HEAD 4074c4f03372bf2a8b5ee3e3b0441fb9600668b0, porcelain empty.

REPORT PATH: state/consults/gates/2026-12-26-v0-2-twin-4-the-fit-after-a-move-is-planned-the-words-and-the-note-narrow-read-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. ADV-2026-12-26-07 took the words of its pair N1.**
