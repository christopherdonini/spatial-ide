SF REPAIR, THE LONGEST TRIAL: PUBLISHED 73200b6b8573303b9a8db6743cd23e95c2af431c; checks cites 0, quotes 0, test-claims 0, verify-mutation 0; the option ends yes; lines of this commit 17; product 0, others 17

The remote's head equals the local head, and `git status -sb` shows the branch even with `origin` and clean. The floor check printed "/c above floor" and "/d above floor". No app, no process of sf-build-1222 is left (found 0).

Changed lines (byte-copied from the diff of `frontends/shell/e2e/several-features.mjs`; 11 added, 6 removed):

```
-// the suite never writes them.
+// the suite never writes them. Every timed figure prints its longest value and the number of the trial it came from (the trial's own number, counted from 1 in the order the trials were made; for the path of 200 moves, the number of the frame gap in the path).
-const figures = (xs) => (xs.length === 0 ? "none" : `p50 ${quantile(xs, 0.5).toFixed(3)} p95 ${quantile(xs, 0.95).toFixed(3)} max ${Math.max(...xs).toFixed(3)} ms (n ${xs.length})`);
+const figures = (xs, name = (n) => `frame gap ${n} of the path, counted from 1`, nums = xs.map((_, i) => i + 1)) =>
+  xs.length === 0 ? "none" : `p50 ${quantile(xs, 0.5).toFixed(3)} p95 ${quantile(xs, 0.95).toFixed(3)} max ${Math.max(...xs).toFixed(3)} ms (n ${xs.length}); longest: ${name(nums[xs.indexOf(Math.max(...xs))])}`;
+const trialName = (n) => `trial ${n}, its own number from 1 in the order the trials were made`;
-  const first = rests.filter((r) => r.look === null || r.look.passes <= 2).map((r) => r.max);
-  const second = rests.filter((r) => r.look !== null && r.look.passes > 2).map((r) => r.max);
+  const isFirst = (r) => r.look === null || r.look.passes <= 2;
+  const isSecond = (r) => r.look !== null && r.look.passes > 2;
+  const first = rests.filter(isFirst).map((r) => r.max);
+  const second = rests.filter(isSecond).map((r) => r.max);
+  const trialsOf = (keep) => rests.flatMap((r, i) => (keep(r) ? [i + 1] : []));
-  (rests line, only the two `figures(...)` calls changed:) first look ${figures(first)}; second look ${figures(second)}
+  (rests line:) first look ${figures(first, trialName, trialsOf(isFirst))}; second look ${figures(second, trialName, trialsOf(isSecond))}
-  clicks, longest gap each: ${figures(clicks)}
+  clicks, longest gap each: ${figures(clicks, trialName)}
```

The two lines marked in parentheses are shown shortened. The rests line is one long line and the rest of it is untouched. The `indexOf` of the maximum names the first of two equal longest values. The first looks and the second looks keep the trial's own number (`trialsOf`), not their place in the filtered list. The line says so ("its own number from 1 in the order the trials were made").

Answer to point 2: yes, so for main.
- `--cost --main --warmup 0 --trials 1` works. The path of 200 moves is made once in `measurePlace`, and it does not depend on warmup or trials. The frame gaps are printed with their longest gap's number.
- The warm-up loops run zero times. One rest and one click are still made and printed as one-trial lines, but their figures are not used. With `--warmup` not 10, `declaredSeries` is false, so no limit line or stop is made.

Runs, with logs in `D:/wt-data/sf-repair-1224/w`:
- `node --check` of the file: exit 0.
- Made-numbers check of `figures`: `figures-test.mjs`, "ALL OK", exit 0. It covers the longest at the first, a middle and the last place, for the path and for trials, and two equal longest (the first is named). It also covers a filtered second-look list, which keeps the trial's own number (trials 2 and 4 give "trial 4"), and an empty list ("none").
- Cost option on the piece, shown only to end: `--cost --dense --warmup 0 --trials 3`, hold m-26, log r-34, exit 0. It ended with "every place gave its declared answer (or was recorded, on main) and every row was held". All 9 places printed the three lines. Every rest line and click line names a trial from 1 to 3, with the second looks "none" at all 9. Every moves line names a frame gap of the path (n 201 each). The run prints only p50, p95 and max, not each value, so the made-numbers check is the comparison of named trial against values. Floor checks "/c above floor", "/d above floor" at start and end. appfree returned 0, and cleanup stopped only the roots of sf-build-1222 ("left after: 0"). No attach-wait end, no refusal and no window lost.
- Checks, run on the working tree before the commit:

| Check | Log | Exit | Result |
|---|---|---|---|
| verify-cites | `r-35-verify-cites.log` | 0 | PASS |
| verify-quotes, on the changed file | `r-36-verify-quotes.log` | 0 | PASS |
| verify-test-claims | `r-37-verify-test-claims.log` | 0 | PASS |
| verify-mutation, `--base b5c0c7c9…` with `--head HEAD` | `r-38-verify-mutation.log` | 0 | PASS, 55 of 55 |

- `git diff --check`: exit 0.

Numstat, added and removed:
- **This commit:** `frontends/shell/e2e/several-features.mjs` 11 and 6.
- **The range from a484029db** (three commits), one line per file:

| File | Added | Removed |
|---|---|---|
| `e2e/README.md` | 2 | 2 |
| `e2e/several-features.mjs` | 54 | 41 |
| `WorkingCanvas.tsx` | 98 | 25 |
| `WorkingCanvas.wiring.test.tsx` | 282 | 1 |
| `buildLayers.test.ts` | 31 | 0 |
| `buildLayers.ts` | 57 | 15 |
| `pickParts.test.ts` | 83 | 0 |
| `pickParts.ts` | 57 | 0 |
| `pickReach.ts` | 2 | 1 |
| `manual_walkthrough_fixtures.rs` | 79 | 3 |

  Sum of added plus removed is 833. Product is 255 (`WorkingCanvas.tsx` 123, `buildLayers.ts` 72, `pickParts.ts` 57, `pickReach.ts` 3). Others are 578, under 620.

Departures:
1. I ran the cost option through its npm script (`npm run e2e:several-features -- --cost --dense --warmup 0 --trials 3`) in place of `node e2e/several-features.mjs …`. The script is `node e2e/several-features.mjs`, so it is the same run.
2. The verify checks ran on the working tree before the commit, as the order of your point 4 gives. Their results at the new head are the same, since the commit holds exactly those changes. verify-mutation sees no new tests in this commit.
3. `-s` added git's own sign-off line. The commit ends with the two trailers.
4. No pull request was opened or edited.

REPORT PATH: state/consults/gates/2026-12-24-several-features-the-parts-at-the-pointer-the-longest-trial-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (6323 bytes, sha256 9d2b29f15d5a24afc529db3c29ca733d939ef8cbc3355644019ba9ec4d769c14). The custodian read the head on the remote and the empty status with git, and counted the range from the repair's base: 833 lines, added plus removed.
