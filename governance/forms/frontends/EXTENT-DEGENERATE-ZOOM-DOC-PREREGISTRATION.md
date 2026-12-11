# frontends/shell: `extent.ts`'s doc comment says when the degenerate-zoom fallback is taken and names its constant (extent-degenerate-zoom-doc) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any code, per the short-form discipline; append-only once committed. Drafted by the custodian from `frontends/shell/src/canvas/extent.ts` at main 4bf38cbfc69548985067e803c390023bf8a597e4. Everything below is paraphrase unless it is marked verbatim; each verbatim span is byte-copied by script from that file at that commit. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: PLAN node `extent-degenerate-zoom-doc` (question round 25, item 1 (c), ruled 2026-09-26); ADV-2026-12-05-19 item 2, the piece's shape; ADV-2026-12-05-21 item 4, its place: it fills a place while the product pieces wait for a gate or for the advisor, and takes none from one.
Scope: `frontends/shell/src/canvas/extent.ts` alone, 1 file; declared line budget 12, doc-comment lines only.
Change: the doc comment above `fitViewStateForBbox` says that the fallback is taken only when neither span is positive, names `DEGENERATE_FALLBACK_ZOOM` in place of `MAX_ZOOM`, and says that a bbox with one span zero and the other positive is fitted on that span; no line of code, constant or test changes.
Tests+mutation: none. The change is comment words only, so no test is added or changed and there is no behaviour for a mutation to fail. The shell's own checks run at the head to show that nothing else moved (below).
Out-of-scope: no ADR, no security posture, no wire or MCP surface, no stated guarantee or invariant; no CRS, persistence or seam; no line of code.

## The facts at the base, verbatim

The doc comment's three lines that change, verbatim:

```
 * A zero-area bbox (every vertex coincident -- one point, or a batch of duplicate points) has
 * nothing to compute a scale from; it falls back to `MAX_ZOOM`, the same scale the single-point
 * anchor this replaces used, rather than an infinite or NaN zoom.
```

- The fallback is the starting value, verbatim: `let zoom = DEGENERATE_FALLBACK_ZOOM;`
- The computed branch runs on this condition, verbatim: `if (spanX > 0 || spanY > 0) {`
- The clamp, verbatim: `zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.log2(pixelsPerMetre)));`
- The constant, verbatim: `const DEGENERATE_FALLBACK_ZOOM = 0;`. Its own doc comment says (paraphrase) that it is the fixed zoom the single-point anchor used.

Each axis without a positive span gives `Infinity` to the minimum, so the positive axis decides; the three lines, verbatim each without its leading indentation:

```
const pixelsPerMetreX = spanX > 0 ? usableWidthPx / spanX : Infinity;
const pixelsPerMetreY = spanY > 0 ? usableHeightPx / spanY : Infinity;
const pixelsPerMetre = Math.min(pixelsPerMetreX, pixelsPerMetreY);
```

- **Held branches:** by the custodian's script at main 4bf38cbfc69548985067e803c390023bf8a597e4, no remote branch that main has not merged changes `frontends/shell/src/canvas/extent.ts` (47 branches read, by a two-dot log and a three-dot name-only diff each). The held-branch rule of the human's message of 2026-11-23, item 5, is therefore not engaged.

## The change

The three lines above are replaced by these six. Every other byte of the file stays as it is. The words are the custodian's, not a quotation:

```
 * A bbox with neither span positive (every vertex coincident -- one point, or a batch of duplicate
 * points) has nothing to compute a scale from; it falls back to `DEGENERATE_FALLBACK_ZOOM`, the
 * same scale the single-point anchor this replaces used, rather than an infinite or NaN zoom. A
 * bbox with one span zero and the other positive has no area but is not degenerate here: it is
 * fitted on its positive span alone and clamped to `MIN_ZOOM` and `MAX_ZOOM`, as every computed
 * fit is.
```

Each clause, against the facts above:
- Neither span positive takes the fallback: the starting value and the condition.
- One point, or duplicate points: both spans zero, which is neither positive.
- The fallback is `DEGENERATE_FALLBACK_ZOOM`, not `MAX_ZOOM`: the starting value.
- The same scale the single-point anchor used: the constant's own doc comment.
- One span zero and the other positive is fitted on the positive span: the condition is met, the zero axis gives `Infinity`, and the minimum takes the other.
- Clamped to `MIN_ZOOM` and `MAX_ZOOM`: the clamp.

The worker types these six lines byte for byte. If the worker or the reviewer finds a clause false against the code at the head, the work stops and goes to the advisor; no word is changed to fit. If a constant, a line of code or a test must change, the piece stops and goes to the advisor (ADV-2026-12-05-19 item 2).

## The checks, the class and the claims

- **The shell's own checks.** At the head, in a fresh worktree on D: whose build output stays on D:, run inside one shared hold with a bound of 30 minutes:
  - `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`;
  - then `npm run verify` in `frontends/shell`, which runs the type check and the unit tests with their own build first.
  - Each step's exit code and its start and end by `date -u` are logged. At the bound, or on a non-zero exit, the work stops and goes to the advisor.
- **CI:** the pull request's `Product CI — shell` run is named by its run id in the merge request.
- **The class:** the five-line form and the reviewer alone (ADV-2026-12-05-19 item 2). Comment words in one file of one module; §21a does not apply. Size: 9 changed lines (6 inserted, 3 deleted), against a declared budget of 12 and §21c's 150 lines and 8 files. Past 12 it is a class 6 amendment with the Scope not edited; past 150 the work stops and goes to the advisor.
- **Budget:** 20 minutes, the node's.
- **Left out and named:** `extentOfBatch`'s doc comment calls a single point a degenerate zero-area bbox. That is true of a point, and this piece does not change it.
- **May claim:** that the doc comment above `fitViewStateForBbox` says when its fallback is taken as the code has it, checked clause by clause by the reviewer at the head.
- **May not claim:** any change of behaviour, of a constant or of a test; anything about the canvas's fit in the running app; any duration, rate or performance.
- **Posture** (ADV-2026-11-29-06 item 2). The posture is each gate's.
  - The custodian's reading of the paths: the piece touches no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, adds no command and admits nothing on the data plane.
  - The custodian did not read docs/09, ADR-019 or ADR-020 for this form.
  - The reviewer gives the three sentences. A "changes" or a "cannot say" brings the piece to the human.
- **The merge request** carries:
  - the `Product CI — shell` run by its id, with its conclusion;
  - the commit of main the branch was cut from;
  - the six new lines, byte-copied from the head and marked so;
  - the reviewer's gate, by its path and gate-log row.
