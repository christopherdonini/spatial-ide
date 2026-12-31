VERDICT: PASS WITH NOTES — the time to the first complete picture, piece 1, at 02250966d, reviewer, second gate: blocking findings 0

Branch and commit reviewed: cut/where-the-time-to-the-first-picture-goes @ 02250966df01e57c78267e16d6e57297e5af83d8

REPORT PATH: state/consults/gates/2026-12-31-the-time-from-a-received-batch-piece-1-second-gate-reviewer.md

B1 is closed. Two sentences of the pull request's new text claim runs at this head that were made at 805d48e4c; the words to enter are under answer 7. The text on the pull request is still the old one, so the correction can go in when it is published.

## 1. B1: closed

- **Printed:** yes, for each open that `q6` reads to its end, counted or thrown out, in both arms. I ran the new text of `q6` on a made-up page.
- **Kept:** yes, as `from`, the page's own time of the open call, beside the `stream-issued` stamp.
- **One exception:** an open whose first connection failed is printed with its reason only and is not in the kept file. That is the script's older behaviour. The form asks for figures only where an open has any.
- **No `stream-issued` line:** it prints `NaNms`, and the same line ends with the reason that no such line was seen. That reads as "no figure". The layer counts then read `-Infinity` and `undefined`, which mean the same.

## 2. The narrow read

- **`unplaced-rows-timing.mjs`:** four lines changed. Three are B1's edits in my words, in `q6` alone; the fourth names the rank in `q6Keep`. The two times use the same page clock, and `from` does not enter the split.
- **`receiveSplit.test.mjs`:** two tests added.
- **`decodeBatch.test.ts`:** the test block and one import line.
- **Nothing else changed.** No file under `src` but that test.
- **Commit messages:** each has one sign-off line and one model trailer (Sonnet 5.6), and no email typed in the text.

## 3. The three gaps: closed

Each change was applied alone and taken back. The tree is clean at the head.

| Change | Test that turns red |
|---|---|
| `tLoop` read after the loop | form test 2, "with the instrument enabled, one decoded batch…": the times read 0, 8, 8 |
| a callback that admitted no row owes a drawing | "a socket callback that admitted no row owes no drawing": 20 for 14 |
| row 1 runs to the end | "time after the last batch with nothing owed…": 0 for 6 |

**A fourth change of mine stays green:** `tLoop` read before the attributes are copied. It would move time from row 2b into row 2a. The code is right at this head: `tLoop` stands directly before the loop. These runs also ask for no attributes. I note it as a gap and do not ask for a test; the file is at its ceiling of 32.

## 4. The side change in `decodeBatch.test.ts`: sound

- **Tests 2, 3 and 4 still hold their rows of section K.** Test 2 is stronger than before: the loop must now take time by its clock.
- **The worker's second run** of mutations 2, 3a, 3b and 4 is in its logs. I did not repeat those four.
- **No mock leaks.** The file passes in four shuffled orders, and each of the three tests passes alone. After each test the spies, the build setting and the instrument are put back, in an order that works.

## 5. Every ordered figure

"Printed" means the script's output. "Kept" means `q6-receive.json`. No further figure is lost.

| Figure | Section | Where it stands |
|---|---|---|
| Open call to first stream | D | printed, kept |
| The whole | D, H | printed as the on-arm's trial value; from kept |
| Status text at rest | D, H | printed only |
| Part of the file, or every feature | D | **tester**, from status text, vertices held and the file's count |
| Each row, in ms and as a share | E, H | printed, on-arm; from kept |
| Row 2 as a whole, median share | J | printed |
| Row 3 as a whole | E | **made** from printed rows or kept |
| Row 1 plus R3 | E | **made** from printed rows or kept |
| Long tasks inside row 1, or that there are none to read | E | printed as a count; kept with their times |
| Batches, rows, vertices decoded | H | printed, kept |
| Vertices held at the end | H | printed only |
| Whether it counted, and why not | H, J | printed; kept without the reason |
| Arm and trial | H | printed; arm kept |
| Cell number | H | **tester** |
| Batches that added no row | H | printed, kept |
| Batches that let a tile go, or were over the limit | H | printed only |
| Batches decoded after the picture, with their time | H | printed, on-arm; from kept |
| Row loop as a share of the time at work | H | printed, on-arm; from kept |
| Layers, largest and last | H | printed, kept |
| Moves of the origin | H | printed only |
| Canvas size, pixel ratio, window size | H | printed only |
| Display rate | H | **tester**; the kept frame starts of an on-cell are a check |
| Pointer, style, no filter, closed table, no project | H | **tester** |
| Exe commit and hash, script commit, command, load, start and end | H | **tester**; the script prints the exe's path, not its hash |
| Size, hash, rows and vertices of the file | G | **tester** |
| Sum of `prevEmitMs` | I | printed, kept |
| Control, median of each cell | I | printed; from kept |
| Control, medians of 20 and 20, and their difference | I | **made** from printed or kept |
| The two off-cells against each other | I | **made** from the two cell medians |
| Row 2a, median share in each on-cell | J | printed to one decimal; exact from kept |
| Opens made again, and a cell at its limit | J | printed |

- **Figures that are printed only** are lost if a cell's output is not saved. See point 12 below.
- **A small helper,** `D:/wt-data/rn-1231/r/g2/from-kept.mjs`, makes the rows marked "made" from the kept files, with unrounded shares and the value below the median. I ran it on one made-up file only, so the tester should check it against the printed medians.

## 6. Size: holds

214 added and 5 removed make 219 in eight files, under 250. By file, against its ceiling:

| File | Lines / ceiling |
|---|---|
| `decodeBatch.ts` | 8/12 |
| `stallTrace.ts` | 5/12 |
| `checkDistClean.mjs` | 1/1 |
| `stallTrace.test.ts` | 7/18 |
| `decodeBatch.test.ts` | 32/32 |
| `unplaced-rows-timing.mjs` | 67/70 |
| `receiveSplit.mjs` | 60/60 |
| `receiveSplit.test.mjs` | 39/45 |

## 7. The new text of the pull request

It is not published yet: the pull request still shows the old text. Thirteen tests is right: four and nine. The other sentences are true, except these. None is the human's wording.

**a. The two builds.** They were made at the base and at 805d48e4c, not at this head. The conclusion holds, since only tests and one end-to-end script have changed since, and neither is in the bundle.

OLD: `The web part was built at the base and at this head: four files each, the same names and the same hashes.`
NEW: `The web part was built at the base and at 805d48e4c: four files each, the same names and the same hashes. Since then only two test files and the timing script have changed, and none of them is in that build.`

**b. The checks.** The 41 files and `check:dist-clean` ran at 805d48e4c.

OLD: ``The type check, the 41 test files that touch a changed file, and `check:dist-clean` pass.``
NEW: ``At 805d48e4c the type check, the 41 test files that touch a changed file, and `check:dist-clean` passed. At 02250966d the type check and the test files of the decoder, the stall lines and the split pass.``

**c. The gate,** which is now done.

OLD: `The reviewer reads that head again.`
NEW: `The second gate read that head and has no blocking finding.`

The clause check for a and b is the difference since 805d48e4c, the worker's logs of that head, and my own runs at this one.

**Still open from my first report:** `frontends/shell/e2e/README.md` names questions 1 to 5 only. It is outside the form's eight files, so I suggest a light batch.

## 8. Posture

- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page may call: changes nothing.

## 9. What the tester must be told, the final list

1. The cell's own last line (p50, p95, longest) is the **whole** in an on-cell and the **time to the last layers line** in an off-cell. Never compare those two. For the control use "first stream to last layers line", which both arms print.
2. A median is the sixth of ten and the eleventh of twenty. The output now names the rank; the report says it too. If row 2a's median is near one third or one tenth, give the value below it as well.
3. Give the short run and each cell its own `--out`. A second run with the same folder overwrites the kept file.
4. The pointer must be outside the canvas for the whole cell. A pick draws before the picture does, and would be taken for the first drawing.
5. Search each cell's copied session log for `SinkPoisoned` and `DecodeFailed`. Such an open counts by the script, though its picture has a hole; name it.
6. For an open thrown out as refused, read the log and say whether it was a refusal or a failure.
7. After a failed first connection, the trial number in the kept file is one lower than the printed one, for each such failure. That open is not in the kept file, and the file holds no reason for any thrown-out open.
8. A cell that ends at its limit still exits 0. Look for its limit line.
9. In the off-arm the in-flight count reads 0, so rest stands on the queue and the 3000 ms. The report must say so.
10. Long tasks are counted only if they lie wholly inside one stretch of row 1. The kept file has them all.
11. The script asks the page for its lines every 100 ms until the first drawn batch, in both arms. That work has no mark, and the control cannot show it.
12. Save the whole output of every cell to its own file. The status text, vertices held, tiles let go, batches over the limit, origin moves, sizes and reasons stand nowhere else.
13. Compare row 2a with one third and one tenth by the unrounded share from the kept file. A printed 33.3% can lie on either side of one third.
14. Write down by hand: the cell's number, the exe's commit and hash, the script's commit, the command, the load reading, start and end time, display rate, pointer, and the checks of the file.
15. `NaNms`, `-Infinity` and `undefined` in an open's line mean that there is no figure. Such an open is thrown out with its reason.
16. The short run passes only if its on-arm shows a counted open with row 2a above 0. That is the first proof that the real lines reach the split.

## 10. CI at the head, one reading

I looked up the two runs of the shell's workflow. Both exist at 02250966d, one for the push and one for the pull request, and both were still going.

- **Passed:** `every commit is signed off`; `no profile path in the range`; `ported-notices` (twice); `tauri build (NSIS, build-only, no signing)` (twice).
- **Still running:** `typecheck · build · vitest · cargo test` (twice). I rest nothing on it. It holds the check of the built files at this head, so it should be green before the merge.

## What I did not establish

- That question 6 runs against the real app. Nobody has run it.
- How large the marks' cost is.
- A build at this head from my own hand; the order forbids one.

My own runs at this head: the type check exits 0. The decoder's tests pass 17 of 17, the stall lines 6, the split 9, `gapKinds` 5 and `stallObserverRead` 1. My scripts and logs are in D:/wt-data/rn-1231/r/g2. Nothing of mine runs.

Refusals: no call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
