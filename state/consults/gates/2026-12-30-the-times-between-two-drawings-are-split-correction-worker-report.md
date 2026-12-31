THE TIMES BETWEEN TWO DRAWINGS, corrected at 93fcbb83e: fifth test red before, green after; mutations red as named 6 of 6; lines 132 of 150; kept files split again S 100/13 P 94/30; short run on P ended yes, counts add up yes;

**1. Start:** HEAD 68bc50e942e28a346b1548d2b364cb7b0c60277f, porcelain empty, floor.sh exit 0.

**2. Fifth test,** alone in 7f8b24a5d: red at its own assertion, actual [ 'other', 'other' ], expected [ 'move', 'other' ]; the other four green. Its two mutations stand in the comment above it.

**3 and 4. Changed lines, as they stand** (93fcbb83e):
- `const PLAN = ["candidate-residency-status", "tile-view-budget", "viewport_query", "stream-issued"];`
- `// A plan runs 120 ms after the last view line, so its lines may lie in the gap; `layers` is written whenever the canvas hands deck new layers.`
- `if (events.includes("view-state") && !events.includes("layers")) return "move";`
- each gap gains `plan: events.some((e) => PLAN.includes(e))`.
- New printed line: `Q4 move gaps that also hold a plan's line: <n> of <m>`.
- `Q4 largest layer count of the run, warm-up included: ` and `of it covered by [stall-obs] spans (share of the whole time)`.
- Each kept step gains `metrics`, the `[stall-obs] metrics` lines as written.
- Head comment: `// With `--out`, Q4 also writes `q4-gaps.json` into that folder.`

**5. Mutations** (each reverted, `git diff --stat` empty after each):

| Mutation of gapKinds.mjs | Red test and failing line |
|---|---|
| 1. `events.includes("view-state") && ` removed | "view line alone": actual [ 'move', 'move' ], expected [ 'move', 'silent' ]; also "later end" |
| 2. `arrival` line moved below `move` | "batch line is an arrival": actual [ 'move' ], expected [ 'arrival' ] |
| 3. `l.at <= end` to `l.at < end` | "later end": actual [ 'silent', 'silent' ], expected [ 'arrival', 'silent' ] |
| 4. total over `gaps.filter((g) => g.kind !== "silent")` | "shares add up": actual '2.500000000', expected '1.000000000' |
| 5. `move` condition as first written | fifth: actual [ 'other', 'other' ], expected [ 'move', 'other' ] |
| 6. `"other" : "silent"` to `"move" : "silent"` | fifth: actual [ 'move', 'move' ], expected [ 'move', 'other' ] |

**6. Kept files split again** (old module from 68bc50e94, then the corrected one):

| | S before | S after | P before | P after |
|---|---|---|---|---|
| fit | 52 | 52 | 0 | 0 |
| arrival | 46 | 46 | 77 | 77 |
| move | 100 | 100 | 43 | 94 |
| other | 13 | 13 | 81 | 30 |
| silent | 0 | 0 | 0 | 0 |

Move gaps that hold a plan's line: S 0 of 100, P 51 of 94. P is as the gate expected.

**7. Short run on P** (once; counts only). Cell ended, exit 0; the window stayed; no app left open. Frames printed 197 (two counted trials, 96 and 101; warm-up 99). fit 0, arrival 80, move 93, other 24, silent 0: sum 197, equal. Move gaps with a plan's line: 51 of 93. No stamp-ceiling line. The kept file holds 73 metrics lines, in all 22 steps; a text check found no backslash, drive letter, "parquet" or "sample" key. In the app output of this launch: 2 panics, both "Failed to fetch Arrow record batch: INTERRUPT Error: Interrupted!" (no stop). Exe sha256 656138821d6b14babcef836893522ce214ccfff4d6d4eb5020cb06506f985da7, the one of my first report; no build. P's file hash checked.

Hold (2026-12-30): 17:00:06Z to 17:04:52Z; floor exit 0 before and after, appfree exit 0 before and after (no 94), release exit 0.

**8. At the end:** `node --test` on gapKinds.test.mjs 5 pass, 0 fail (no other e2e test imports what I touched). `npm run typecheck` exit 0.

**Numstat:** gapKinds.mjs 45/0, gapKinds.test.mjs 36/0, unplaced-rows-timing.mjs 43/8.

**One departure:** 7f8b24a5d carries the Co-Authored-By trailer only; 93fcbb83e also carries the Claude-Session line, as the first round's commits did. Both signed with `-s`.

**Self-check:** no new cross-module interface beyond the lines already read; completion claims are those above; the new printed lines describe the code at this head; all five tests reach their assertions. Model observed: Sonnet 5.6, no override; no context handoff.

**Final head** 93fcbb83eb731c673fcfcfa5c3ba939ec2ae760b, `git status --porcelain` empty, not published. Nothing of mine is running.

REPORT PATH: state/consults/gates/2026-12-30-the-times-between-two-drawings-are-split-correction-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
