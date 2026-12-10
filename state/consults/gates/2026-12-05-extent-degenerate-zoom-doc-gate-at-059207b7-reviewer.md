*The reviewer's gate for the PLAN node `extent-degenerate-zoom-doc`, attempt 1, the five-line form's one gate (node:extent-degenerate-zoom-doc@gate-reviewer), on PR 394 at the branch head `059207b7d948b018160e6f145c1d23bb5edb022d`, based on main `3117a1737ef4849d9554db53579f8c3e099f67b9`, read only in D:/wt/extent, with no run. Its dispatch noted at 2026-12-05T14:14:35Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-05T14:18:30Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file in the repository. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T14:14:30.562Z to 2026-12-05T14:17:41.454Z, 40 on claude-opus-5-5; Bash 38, Read 4, Grep 4 only; 19 Bash calls marked as naming the custodian's live checkout by their working folder only (the harness's start folder), none by a path. After it, the custodian listed the branch's runs by gh run list, at or before 2026-12-05T14:21:17Z (the hold note): both `Product CI — shell` runs this report names, 47529258780 and 47529345791, had completed with success at the head, as had every other run there.*

---

VERDICT: PASS WITH NOTES — cut/extent-degenerate-zoom-doc @ 059207b7d948b018160e6f145c1d23bb5edb022d. Every clause of the six new lines holds against the code at this head. The diff is exactly the form's bytes. The worker's shell checks ran green inside one hold at this head. The one note: neither `Product CI — shell` run had finished when I read the runs.

Before starting: HEAD was 059207b7d948b018160e6f145c1d23bb5edb022d and the porcelain was empty. The form at D:/wt-data/extent/ref matches its stated size and sha256 (7086 bytes, e17935c8…1628). The committed copy, governance/forms/frontends/EXTENT-DEGENERATE-ZOOM-DOC-PREREGISTRATION.md, has the same sha256 at a9b8648e, at 3117a173 and at the head. The ruling also matches (3301 bytes, 33304a54…4054).

## Check 1. The form's facts at the base and at the head

The form drafted from main at 4bf38cbf. The blob of frontends/shell/src/canvas/extent.ts is 6e6d7a21 at both 4bf38cbf and the base 3117a173, so the form's facts were drafted from the base's own bytes. I checked each fact by `grep -F` on `git show <rev>:` at the base and at the head:
- **The old three lines:** at the base they stand in the doc comment above `fitViewStateForBbox`. At the head they are absent; check 3 has the byte proof.
- **The starting value:** `let zoom = DEGENERATE_FALLBACK_ZOOM;` is present at both.
- **The condition:** `if (spanX > 0 || spanY > 0) {` is present at both.
- **The clamp:** `zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.log2(pixelsPerMetre)));` is present at both.
- **The constant:** `const DEGENERATE_FALLBACK_ZOOM = 0;` is present at both. Its doc comment is unchanged.
- **The three axis lines:** `pixelsPerMetreX`, `pixelsPerMetreY` and `pixelsPerMetre` are present at both, byte for byte, without their indentation.

None of these changed. The only difference is that each code line sits 3 lines lower at the head, because 6 lines replace 3 above it.

## Check 2. Scope and size

- `--name-only` gives frontends/shell/src/canvas/extent.ts alone.
- `--numstat` gives `6	3` on that file. That is 9 changed lines against the declared budget of 12, one file.
- The single hunk sits between ` *` (the blank comment line after the summary paragraph) and ` */` (the comment's close), immediately above `export function fitViewStateForBbox(`. Every added and removed line is inside that doc comment.
- No code line, constant, test or other comment changed. The script in check 3 shows the head equals the base with the one block swapped, and nothing else differs.
- There is one commit on the branch over the base (merge-base = 3117a173).

## Check 3. The text against the form

The script is D:/wt-data/extent-gate/g-01-bytes.cjs; its output is in D:/wt-data/extent-gate/g-02-bytes.log (exit 0). It works like this:
- It reads the form, the base file (by `git show 3117a173…:<path>`) and the head file (from the worktree, also compared to `git show HEAD:<path>`).
- It extracts the first fenced block after the heading "## The facts at the base, verbatim" and the first fenced block after "## The change".
- It then tests the following by string equality and index searches.

Results:
- oldBlockLines 3, newBlockLines 6.
- worktreeEqualsHEADblob true; no CR in either file.
- oldBlockInBaseOnce true. **The removed lines are the form's first block, byte for byte.**
- newBlockInHeadOnce true; oldBlockAbsentInHead true. **The added lines are the "The change" block, byte for byte.**
- headEqualsBaseWithSwap true: `base.replace(oldBlock, newBlock) === head`.
- prefixSame true and suffixSame true. **The lines before and after are unchanged.** The line before is `" *"` and the line after is `" */"`.

## Check 4. The six lines' truth, clause by clause, at the head

The code lines below are byte-copied from frontends/shell/src/canvas/extent.ts at the head, marked verbatim, without indentation:

```
const MIN_ZOOM = -20;
const MAX_ZOOM = 21;
const DEGENERATE_FALLBACK_ZOOM = 0;
let zoom = DEGENERATE_FALLBACK_ZOOM;
if (spanX > 0 || spanY > 0) {
const pixelsPerMetreX = spanX > 0 ? usableWidthPx / spanX : Infinity;
const pixelsPerMetreY = spanY > 0 ? usableHeightPx / spanY : Infinity;
const pixelsPerMetre = Math.min(pixelsPerMetreX, pixelsPerMetreY);
zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.log2(pixelsPerMetre)));
```

The search under frontends/shell/src finds `MIN_ZOOM` and `MAX_ZOOM` declared only in extent.ts, beside the constant, in the block of three zoom constants above `fitViewStateForBbox`.

- **"neither span positive … falls back":** this holds. `zoom` starts at `DEGENERATE_FALLBACK_ZOOM`, and the only reassignment is inside `if (spanX > 0 || spanY > 0) {`. The fallback is kept exactly when neither span is positive.
- **"one point, or a batch of duplicate points":** this holds. Both spans are zero, and zero is not positive.
- **"falls back to `DEGENERATE_FALLBACK_ZOOM`", not `MAX_ZOOM`:** this holds, by the starting value. `MAX_ZOOM` appears only in the clamp, which this path never reaches.
- **"the same scale the single-point anchor this replaces used":** this holds. The constant's own doc comment, byte-copied and marked verbatim, reads: `-- the same fixed `zoom = 0` the single-point anchor this function replaces used, so a batch of`. The module header paraphrases the same thing.
- **"rather than an infinite or NaN zoom":** this holds; the result is 0, which is finite. The test "a degenerate (single-point) bbox falls back…" in extent.test.ts asserts `toBe(0)` and `Number.isFinite`.
- **"one span zero and the other positive … fitted on its positive span alone":** this holds.
  - The condition is met.
  - The zero axis takes `: Infinity` in its `pixelsPerMetre*` line.
  - `Math.min(x, Infinity)` returns the positive axis's value.
- **"clamped to `MIN_ZOOM` and `MAX_ZOOM`, as every computed fit is":** this holds. The clamp line runs unconditionally inside the only computed branch.
  - The clamp also bounds the result in every case. `fitToExtent` in WorkingCanvas.tsx passes `clientWidth || 1` and `clientHeight || 1` with the default margin of 0.1, so the usable width and height are positive.
  - A positive span therefore gives a positive or Infinity `pixelsPerMetre`, never NaN, and the clamp yields a finite value in [-20, 21].
- **Is any clause wider than the code?** No. The words claim no behaviour beyond the two branches.
  - Edge named, not a finding: the parenthetical "(every vertex coincident -- …)" glosses "neither span positive".
  - It is exhaustive for every bbox `extentOfBatch` and `unionBbox` produce from finite coordinates, because they always give xmax ≥ xmin.
  - It is not exhaustive for an inverted bbox, or an all-NaN batch: `extentOfBatch` then returns ±Infinity bounds, both spans are -Infinity, and the fallback is taken.
  - I found no ordinary path that delivers NaN coordinates. decodeBatch.ts has no NaN handling either way. The parenthetical is also carried over from the base's wording.
- **`extentOfBatch`'s doc comment:** it is still true. It calls a single point a "degenerate zero-area bbox". A point is both, and the new sentence's "not degenerate here" is scoped to this function's two branches, so the two do not conflict.

The doc comment above `bboxForFit` cites `fitViewStateForBbox`'s doc comment only for `target` being `[0, 0]`, which the change leaves alone.

## Check 5. The worker's runs

**The shell's checks.** The run was inside one hold, at the head, and well within 30 minutes:
- **Start and end:** x-02-start.txt reads 2026-12-05T13:53:53Z and x-02-end.txt reads 2026-12-05T13:56:41Z, so the run took 2 min 48 s against the bound of 30 min.
- **The hold:** x-02-hold.txt holds one hold line and one release line for the same shell pid (66644). The file was created at 13:53:51Z, before the start, and last written at 13:56:42Z, after the end.
- **At the head:** the commit 059207b7 is dated 13:53:50Z, and the reflog has no entry after it. Vitest's `RUN` line names D:/wt/extent/frontends/shell.
- **The log** (x-02-verify.log, 491 lines):
  - It holds both `npm ci` outputs, then `npm run verify`.
  - `> tsc --noEmit` ran with no error TS lines.
  - The test summary reads `Test Files  128 passed (128)` and `Tests  1624 passed (1624)`. The node suites after it report `fail 0`.
  - The final `rc=0` is the whole chain's exit code; there is no exit code per step.

**The script checks:**
- x-03-verify-quotes.log ends in its PASS line, and x-04-quotes.log (the re-run) ends `rc=0`.
- x-03-verify-cites.log and x-03-verify-test-claims.log end in their PASS lines but log no exit code.

**The departures, weighed:**
- The braces around the hold's command did not split the hold: there is one hold and one release, and the run lies between them.
- Reading df inside the hold is harmless.
- The re-run of verify-quotes recovered the missing exit code.
- The two script logs without exit codes lose nothing that bears on this diff. Those checks are not among the form's checks, and the new lines carry no path:line cite and no verbatim mark for them to read.

None of these weakens the evidence for the form's claim.

## Check 6. The CI at the head

`gh run list --branch cut/extent-degenerate-zoom-doc` returned exit 0.

`Product CI — shell` had two runs, both with head 059207b7d948b018160e6f145c1d23bb5edb022d, both `in_progress` with no conclusion when read:
- 47529345791
- 47529258780

The other runs at the same head:

| Workflow | Run id | Conclusion |
|---|---|---|
| DCO sign-off | 47529345737 | success |
| Ported notices | 47529345759 | success |
| Ported notices | 47529258878 | success |
| Exposure scan | 47529345688 | success |

## Check 7. The posture

Posture (a): changes nothing. docs/09 (read whole) covers capability grants, threats, the loopback data-plane socket, predicate admission and telemetry, and a doc-comment change in a canvas helper touches none of them.
Posture (b): changes nothing. The diff touches no protocol/, kernel/, engine/ or src-tauri/ path, so neither ADR-019's ticket admission nor ADR-020's host-declared origin admission is reached (I read the status, scope and Context sections of each, not either ADR whole).
Posture (c): changes nothing. The diff adds no command and does not touch frontends/shell/src-tauri/capabilities/default.json, whose permissions are `core:default`, `opener:default` and `dialog:default`, and no src-tauri file is in the diff.

No posture sentence brings the piece to the human.

## Findings

**Correctness:** none.

**Evidence:** none blocking.
- E-note 1, not a finding, nothing to fix in the code. Neither `Product CI — shell` run (47529345791, 47529258780) was complete when read. The form's merge request must name the run by its id with its conclusion, and that conclusion is not yet known to this gate. The merge check reads it.

**Architecture:** none.

**Documentation:** none.

Observation for a later piece, not this one, since the form forbids any test change: extent.test.ts has no test that fixes the one-span-zero case the new words now state. The axis tests use two positive spans. A future test such as `{xmin:0,ymin:0,xmax:400,ymax:0}` expecting `pixelsPerMetre ≈ usable/400` would pin it.

## Files read and commands run

df -m at the start: /c had 50585 MB available (90% used); /d had 60811 MB available (88% used).

**Files read:**
- D:/wt-data/extent/ref/EXTENT-DEGENERATE-ZOOM-DOC-PREREGISTRATION.md, whole
- D:/wt-data/extent/ref/ADV-2026-12-05-19.md, whole
- D:/wt/extent/frontends/shell/src/canvas/extent.ts, whole, at the head
- D:/wt/extent/frontends/shell/src/canvas/extent.test.ts, the fitViewStateForBbox describe block
- D:/wt/extent/frontends/shell/src/canvas/WorkingCanvas.tsx, `fitToExtent`
- D:/wt/extent/docs/09_Security_and_Privacy.md, whole
- D:/wt/extent/docs/adr/ADR-019-control-plane-admission-tickets.md, lines 1 to 40
- D:/wt/extent/docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md, lines 1 to 40
- D:/wt/extent/frontends/shell/src-tauri/capabilities/default.json
- The worker's files in D:/wt-data/extent: x-01-msg.txt, x-02-start.txt, x-02-end.txt, x-02-hold.txt, x-02-verify.log (head, tail, greps and sections), and x-03-verify-cites.log, x-03-verify-quotes.log, x-03-verify-test-claims.log and x-04-quotes.log (heads, tails and greps)

**Commands, each prefixed `cd D:/wt/extent &&`:**
1. `git rev-parse HEAD` 0; `git status --porcelain` 0 (empty); `df -m /c /d` 0; `mkdir -p D:/wt-data/extent-gate/tmp` 0.
2. `sha256sum`, `stat` and `cat` of the two ref files: 0.
3. `git diff 3117a173 HEAD`, with `--name-only` and `--numstat`; `git merge-base`; `git log --oneline base..HEAD`: all 0.
4. Read of extent.ts; Grep for `MIN_ZOOM|MAX_ZOOM =` under frontends/shell/src.
5. `git show <base|HEAD>:extent.ts | grep -nF <facts>` 0; `git diff --stat` 0; `git ls-tree` count 0; `git rev-parse base:<path>` 0; `git show a9b8648e --stat | head` 0.
6. `git rev-parse 4bf38cbf:<path> 3117a173:<path>` 0; the form located by `git show --name-only a9b8648e`; `git show <rev>:<form> | sha256sum` at 3117a173, a9b8648e and HEAD: 0.
7. `node D:/wt-data/extent-gate/g-01-bytes.cjs <form>` with TMP, TEMP and NO_COLOR set, logged to g-02-bytes.log: 0.
8. Grep `fitViewStateForBbox(` under frontends/shell/src; `ls -la D:/wt-data/extent` 0.
9. `cat` of x-01 and the x-02 text files, then `head` and `tail` of x-02-verify.log: 0.
10. `grep` and `sed` on x-02-verify.log: 0. `git log -1`, `git reflog -n 10` and `stat extent.ts`: 0.
11. `head`, `tail`, `grep` and `od` on the x-03 and x-04 logs: 0.
12. `timeout 60 gh run list --branch cut/extent-degenerate-zoom-doc --json databaseId,workflowName,headSha,status,conclusion`: 0.
13. `wc -l` on docs/09, ADR-019 and ADR-020; `ls` of capabilities; `git diff --name-only` limited to src-tauri, protocol, kernel, engine and docs (empty): 0. Read of docs/09. `sed` of ADR-019 and ADR-020 lines 1 to 40, and `cat` of default.json: 0.
14. `sed` of `fitToExtent` in WorkingCanvas.tsx, `grep NaN|isFinite` in decodeBatch.ts (no match), and `sed` of extent.test.ts: 0. `stat` of the worker's run files: 0. A second `sed` of extent.test.ts: 0.

**Files written:** D:/wt-data/extent-gate/g-01-bytes.cjs and D:/wt-data/extent-gate/g-02-bytes.log.

REPORT PATH: state/consults/gates/2026-12-05-extent-degenerate-zoom-doc-gate-at-059207b7-reviewer.md

No call was refused.
