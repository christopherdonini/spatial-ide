CORRECTED. Head 02250966df01e57c78267e16d6e57297e5af83d8
REPORT PATH: state/consults/gates/2026-12-31-the-time-from-a-received-batch-piece-1-build-worker-second-report.md

Order 2 matched its size and hash; floor exit 0. Two commits on the branch, tests first then edits, nothing pushed or amended. `git status --porcelain` is empty and nothing of mine runs.

**Edits, all in `frontends/shell/e2e/unplaced-rows-timing.mjs`**
- Line 359, in `q6`: `const { mark, from } = await open(page);`
- Line 368: `opens.push({ counted: why.length === 0, figures: s, stamps: { ...stamps, long: t.long, from } });`
- Line 372, inside `note`: `` `open call to first stream ${(stamps.lines.find((l) => l.event === "stream-issued")?.at - from).toFixed(1)}ms, in no share; first stream to last layers line ${s.control?.toFixed(1)}ms; prevEmitMs ... ``
- Line 382, in `q6Keep`: `` `Q6 marks ${MARKS}, medians over ${counted.length} counted opens (nearest rank, the upper middle value of an even count): first stream to last layers line ...` ``

**Tests** (green without the change; each change applied alone at the tests commit, then taken back, tree clean; every run exit 1)
- (a) This extends test 2, "with the instrument enabled, one decoded batch writes one decode line...", and is not a new test. The clock returns the number of `Array.from` calls, which the vertex loop moves on, and the order check now asks for t0 <= tLoop < t1. Change: `tLoop` read after the loop. Message: `t0, tLoop, t1 = 0,8,8: expected [ true, false ] to deeply equal [ true, true ]`.
- (b) "a socket callback that admitted no row owes no drawing". Change: `rowsAdmitted >= 0`. Message: `Expected values to be strictly equal`, actual 20, expected 14.
- (c) "time after the last batch with nothing owed is R4, not receipt". Change: `1: [[begin, end]]`. Message: `Expected values to be strictly equal`, actual 0, expected 6.
- To fit (a) under its ceiling, I added the new vitest names on a second import line and dropped the `debug` variable in favour of `vi.mocked(console.debug)`. Because that touched my block, I re-ran mutations 2, 3a, 3b and 4: all still red. Mutations 5 to 11 were not re-run; the split and tests 5 to 11 did not change.

**Checks**
- Type check exit 0.
- vitest `decodeBatch` and `stallTrace`: 23 passed.
- `receiveSplit` 9/9, `gapKinds` 5/5, `stallObserverRead` 1/1.
- Dry run of `q6` on a made-up page, the earlier script copied with the open returning `from: -5`, prints `open call to first stream 6.0ms, in no share; first stream to last layers line 9.0ms`, and the kept text holds `"from":-5`. It shows only that the text runs.
- Logs are `D:/wt-data/rn-1231/logs/o2-*`, under 30 kB in all.

**Sizes** (`e546fbd13...HEAD`): 219 lines (214 added, 5 removed) in 8 files.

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

**Left out:** none of the three tests. The documentation items and the rest of the gate report are outside this order. The second commit's message carries the kept-file correction; it does not mention the added `from` stamp. No build, app start or hold, so the plain-build comparison and `check:dist-clean` stand at 805d48e4c. No file under `src` other than the test changed since. The new code lines still need the narrow read the gate asked for.

**Posture:** what the app exposes: changes nothing. How the data plane admits a consumer: changes nothing. What the page may call: changes nothing.

**Model:** Sonnet 5.6, no override.

**Refusals:** none.

---

*Filed by the custodian as the worker gave it, unchanged.*
