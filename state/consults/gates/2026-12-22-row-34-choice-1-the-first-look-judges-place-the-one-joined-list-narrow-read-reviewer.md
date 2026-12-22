VERDICT: PASS WITH NOTES — row 34 choice 1, narrow read of the one joined list: the guard sound yes, orders tried 238542, false complete with the gate's ref 1273, with the list's ref 0; pairs accepted 35 of 40, changed 5, refused 0; own corrections 10, blocking 0; facts lost 0; sums right yes; contradictions left 4; points for the advisor 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: joined-form.md (29848 bytes, sha256 aa74305212fb17ce6281123798e309ba92080b924b3939e600f4529755e44a42, recomputed, equal) at main @ 21cc26f333f6ccca7d1f914f10d5b2bcd2bcf941. The form is not committed yet.

**Every outcome of a test or a mutation is a PREDICTION. The model is of the code as I read it, not the product.** "False complete" in the first line means a complete sentence at rest over a view that was never planned, where main does not say complete.

**By verdict class.** Correctness: nothing blocks. Evidence: nothing blocks. Documentation, to be fixed before the commit: N1 to N10. N1 to N3 concern a case inside one request round trip, so they do not block. No pair holds text a user reads, and none is the human's wording.

# 1. The guard

**The architect is right, and the hole is real.**
- `applyFilter` awaits its request. On an "issued" outcome it calls `commitActiveFilter`, then `resetFitForNewGeneration`.
- That call sets `lastQueriedRef` to null and `hasAutoFitRef` to false. It cancels no waiting plan.
- `reissueUnrestricted` runs `cancelViewportDebounce`, `manager.clearAll`, `clearAllTiles` and the first reset in one turn, before its first await.
- So a pan reported between that turn and the answer keeps its plan and loses its mark in my gate's ref.
- Only microtasks lie between "issued" and the second reset. So the second reset always comes before the look's first batch.

**What cancels a waiting plan:** `cancelViewportDebounce` alone. It is called by the reissue, by `stop`, and by `applyFilter`'s own `cancelPendingDebounce` at its start.

**`clearAllTiles` has two product callers, not one.** The second is `endCandidateSession`. It is harmless there: the look's stream is cancelled, a late ticket is cancelled, and no batch is admitted afterwards (N5).

**One fact neither gate nor the list says.** `pushTileBatch` runs the auto-fit for any tile key. A covering tile's batch can therefore take the fit before the look's first batch, even before the second reset, so two fits can happen in one generation. J12's ref holds there: "replaced" stays "replaced". In S9 it is the tile's batch that takes the fit (N4, N10).

**The model's count,** all orders of up to 9 events, over four starts:

| | main | the form both gates read | my gate's ref | J12's ref | C4's words read literally |
|---|---|---|---|---|---|
| Orders where the view counts as known at a cut, though never planned | 0 | 15006 | 7666 | **0** | 1050 |
| Orders with a new false complete | 0 | 2745 | 1273 | **0** | 152 |
| Over budget at rest, shown view planned, no cut inside it | 7308 | 0 | 0 | 0 | 0 |

- **J12's ref "none" although a view reported in this generation was planned: 0 orders.**
- **A known view counted as unknown for good: 0 orders** where the shown view was planned. In 5996 orders it stays unknown until the look's end though nothing was planned yet (for example a pan before the first batch of a first open). The look's end then plans the shown view, so the line at rest is right.
- Shortest order that breaks my gate's ref: `ApMqtoe`, that is Apply, pan, answer with second reset, plan, tiles, a cut outside, clean end.
- **C4's words do not say what J12's ref does.** They look at the last auto-fit and what it replaced. Shortest disagreement: `ApMzqtoe`, a window growth after the second reset. The ref is right and the words are wrong. N1 to N3 repair the words.

# 2. Each pair

| Pair | Verdict | Reason |
|---|---|---|
| J1 | accepted | Matches ADV-2026-12-22-30 and -36, item by item |
| J2 | accepted | Lists what the re-read needs |
| J3 | **changed** (N5) | F9 is true; the second caller is missing, and "the first batch" must be the look's |
| J4 | accepted | "Not on a first open" is what S1 and S7 separate |
| J5 | accepted | C1 no longer contradicts C4 |
| J6 | accepted | Both kinds named, with the time limit |
| J7 | accepted | S10 goes through canvas and session |
| J8 | **changed** (N1) | Definition differs from the ref |
| J9 | accepted | S5 asserts all three |
| J10 | accepted | C6 needs the known view |
| J11 | accepted | Both added disclaimers are needed |
| J12 | **changed** (N2, N3) | The ref is right; its lead sentence repeats C4's flaw |
| J13 | accepted | True, also when a tile's batch takes the fit |
| J14 | **changed** (N7, N8) | A failed look is left out in two places |
| J15 | accepted | True as worded; see the point for the advisor |
| J16 | accepted | Matches the ruling |
| J17 | accepted | Matches ADV-2026-12-22-36 item 2 |
| J18 | accepted | Three cases told apart, each as the code behaves |
| J19 | accepted | The look is not in the latch |
| J20 | accepted | S10 needs it |
| J21 | accepted | S6 to S10 have their own setup |
| J22 | accepted | Stops a check of the first cut row only |
| J23 | accepted | The settled open of S7 and S8 cuts too |
| J24 | accepted | As both gates left it |
| J25 | accepted | A cell edge falls exactly on x = 11 |
| J26 | accepted | Keeps plans small |
| J27 | **changed** (N10) | S9 should say who takes the fit and assert it |
| J28 | accepted | `expect.soft` shows both failures |
| J29 to J32 | accepted | Equal to my own recount |
| J33 | accepted | Carries out ruling item 4 |
| J34, J35 | accepted | M10 is in both |
| J36 | accepted | Three sentences, the same three as §2.5 |
| J37 | accepted | One assignment per reported view is what the code will do |
| J38 | accepted | See topic 8 |
| J39 | accepted | Sums right |
| J40 | accepted | One meaning of "known" |

# 3. The forty-three

By script: 43 rows. Architect used 9, merged 10. Reviewer used 13, merged 11. The pairs from neither gate are the eight the list names. **Facts lost: none.**

Two of my gate's remarks have no pair and need none:
- §2.4's words already allow the right import and export.
- S4 and S8 are to be written on the final sentences after lead A. J2 and §0.3 cover that.

# 4. The five places

1. The guard's ref: so. It is also wider than told, by the tile's fit and the window growth.
2. A later cut in the new view tells sooner: so.
3. S7 keeps the camera: so. It is a refill, and my model's row kept the camera.
4. An open with [1] alone makes cells 0.125 wide; with [1], then [1, 2] they are 1.375: so.
5. The product sum: so.

# 5. The four moments

Each stands once in §2.5, under ADV-2026-12-22-36 item 1.
- **(i)** With no frame the plan returns "no-frame" and nothing is emitted: right. The look's clean end plans the shown view, or a still waiting change does. A failed look plans nothing and shows the failure sentence, which (i) left out (N8).
- **(ii)** Right. The debounce constant is 120. Nothing is emitted while a change waits, so the complete sentence stands.
- **(iii)** Right. The bullet above it said the line is always the tiles' own answer, which (iii) contradicts (N7).
- **(iv)** Right.

# 6. One meaning of "known"

C1, C6, §2.5, §2.6, §2.7, M5, S10 and §8 item 4 all point to C4's sense. Two places need repair: C4 itself against §2.3 (N1 to N3), and the title, which leaves out the unknown view (N6).

# 7. Tests S5 to S10

| Test | Can be set up on the base | Base | Head |
|---|---|---|---|
| S5 | Yes. The frame starts at -0.5, cells are 0.125, so x = 11 is an edge | pass | pass |
| S6 | Yes. 8 against 7, the fit still to come | pass | pass |
| S7 | Yes. Row 1 is held and costs 0; row 2 is cut | red, twice | pass |
| S8 | Yes, as S7 | red, twice | pass |
| S9 | Yes. Row 1 comes by a tile, whose batch takes the fit | pass | pass |
| S10 | Yes. No frame, so the trim alone; row 3 lies in the view | pass | pass |

**S9 with its second reset:** at the head it fails with my gate's ref. `lastQueriedRef` is null when the tile's batch fits, so the view reads known, the cut reads outside, and no flag is raised. It passes with J12's.

**Mutations,** by script against my own prediction: M1 to M10, 0 differences. Every one of the 14 tests is reddened by the mutation its comment names. No named test is missing.

# 8. The sums

Last lines of `sums.mjs`:
- `tests 14`, `mutations 10`, `tests no mutation reddens: 0`
- `files 6, product 119, tests 545, all 664; form says | **In all, 6 files: product 119, tests 545** | **664** |`
- `pairs 40, blocking 29, not 11; table rows 43`
- `differences 0`

**42 lines for `WorkingCanvas.tsx`: enough.** I drafted the ref, its three writes, the shared function, the known-view function, the new parameter and the outcome field on a copy, with doc comments. `git diff --numstat` gives 25 added and 5 removed, 30 in all. The draft was not compiled. 664 is under the stop of 700.

# 9. What the user is told

No string changes. I found no sentence that is newly untrue beyond the three at (ii), (iii) and (iv). In the model the only new sentence at rest is the complete one. With J12's ref it is never new over a view that was not planned.

# 10. The two lines for the node

- **Line 1:** true as worded.
- **Line 2:** too wide. If the look cut a row inside the view, or while the view was not known, the over-budget sentence still stands. Words to use instead: "The same form, §2.5 (iii), from its merge: on a reissue, a look that cut rows only outside the known view and fails after a plan, while every covering tile is whole, ends on the failed-load sentence, though every part of the view came; with nothing cut, main does the same."

# 11. Contradictions left

| Between | Closed by |
|---|---|
| C4's words and §2.3's ref | N1, N2, N3 |
| §3 "Tile counts are not asserted" and S5's setup, which asserts one tile | N9 |
| The title's "only when" and C4 | N6 |
| §2.5's reissue bullet and (iii), C6 | N7 |

# 12. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, its commands or `capabilities/`: changes nothing. The number of tile queries can differ.

# My pairs

Last line of `pairs.mjs`: `pairs 10, read back 10, faults 0: PASS; bytes after 30479`

**N1** — §1, C4 — NOT BLOCKING
OLD
```
4. **C4, an unknown view.** The shown view is **known** when the canvas has a camera and a size, no auto-fit is still to come, and the last auto-fit did not replace a view reported since the last clear of all tiles. If it did, the view is known again from the next reported view on. While the view is not known, the look raises the flag as before. §1 and §2 use the word in this sense only; §2.3 says how the canvas tells. *Falsified by* U3, S6 or S9.
```
NEW
```
4. **C4, an unknown view.** The shown view is **known** when the canvas has a camera and a size, no auto-fit is still to come, and no auto-fit has run after the newest view reported since the last clear of all tiles. If one has, the view is known again from the next reported view on. While the view is not known, the look raises the flag as before. §1 and §2 use the word in this sense only; §2.3 says how the canvas tells. *Falsified by* U3, S6 or S9.
```

**N2** — §2.3, first bullet — NOT BLOCKING
OLD
```
- `pushTileBatch` passes `viewBox` for `INITIAL_TILE_KEY` only. The function answers the shown box when the view is known (C4), and null otherwise. Beside the camera and the size, known means here: `hasAutoFitRef.current` is true, and the auto-fit did not replace a reported view.
```
NEW
```
- `pushTileBatch` passes `viewBox` for `INITIAL_TILE_KEY` only. The function answers the shown box when the view is known (C4), and null otherwise. Beside the camera and the size, known means here: `hasAutoFitRef.current` is true, and no auto-fit has run after the newest view reported since the last `clearAllTiles`.
```

**N3** — §2.3, second bullet — NOT BLOCKING
OLD
```
- Whether it did is one new ref with three values. It starts as "none", and `clearAllTiles` sets it back to "none". `reportViewport` sets it to "reported". The auto-fit in `pushTileBatch` turns "reported" into "replaced" and leaves the other two as they are. Only "replaced" makes the view unknown.
```
NEW
```
- Whether one has is one new ref with three values. It starts as "none", and `clearAllTiles` sets it back to "none". `reportViewport` sets it to "reported". The auto-fit in `pushTileBatch` turns "reported" into "replaced" and leaves the other two as they are. Only "replaced" makes the view unknown.
```

**N4** — §0.4, F5 — NOT BLOCKING
OLD
```
- **F5.** `pushTileBatch` (`frontends/shell/src/canvas/WorkingCanvas.tsx`) calls `ingestTileBatch` before its one-shot auto-fit. The auto-fit fits the extent of the batch before its trim, cut rows included.
```
NEW
```
- **F5.** `pushTileBatch` (`frontends/shell/src/canvas/WorkingCanvas.tsx`) calls `ingestTileBatch` before its one-shot auto-fit. The auto-fit fits the extent of the batch before its trim, cut rows included. A covering tile's batch can take the auto-fit, as a batch of the look can.
```

**N5** — §0.4, F9 — NOT BLOCKING
OLD
```
- **F9.** `reissueUnrestricted` cancels a waiting plan, then calls the canvas's `clearAllTiles` once, just before its `resetFitForNewGeneration`. After an issued Apply or Clear, `applyFilter` (`frontends/shell/src/App.tsx`) calls `resetFitForNewGeneration` a second time, and not `clearAllTiles`. So a view reported while the request was being issued is gone from `lastQueriedRef` before the first batch, and its plan still runs.
```
NEW
```
- **F9.** `reissueUnrestricted` cancels a waiting plan, then calls the canvas's `clearAllTiles` once, just before its `resetFitForNewGeneration`. After an issued Apply or Clear, `applyFilter` (`frontends/shell/src/App.tsx`) calls `resetFitForNewGeneration` a second time, and not `clearAllTiles`. So a view reported while the request was being issued is gone from `lastQueriedRef` before the look's first batch, and its plan still runs. The one other caller of `clearAllTiles`, `endCandidateSession`, ends the session: no batch is admitted after it.
```

**N6** — the title — NOT BLOCKING
OLD
```
# frontends/shell: the first look raises the over-budget flag only when a row it cut meets the shown view (C-3, row 34, choice 1) — full form, all four gates
```
NEW
```
# frontends/shell: the first look raises the over-budget flag only when a row it cut meets the shown view, or that view is not known (C-3, row 34, choice 1) — full form, all four gates
```

**N7** — §2.5, the reissue bullet — NOT BLOCKING
OLD
```
- On a reissue with a plan during the look, when the view is known and every cut row lies outside it, the line at the look's end is the tiles' own answer.
```
NEW
```
- On a reissue with a plan during the look, when the view is known and every cut row lies outside it, the line at the end of a look that does not fail is the tiles' own answer. For one that fails, see (iii).
```

**N8** — §2.5 (i) — NOT BLOCKING
OLD
```
  - **(i) A move during a first open** onto rows the look has already cut. No tile frame exists yet, so the move plans nothing. Nothing shows until a later cut in the new view raises the flag, or the look ends and the shown view is planned. The complete sentence cannot show, since the look is running (F8). No test covers this move.
```
NEW
```
  - **(i) A move during a first open** onto rows the look has already cut. No tile frame exists yet, so the move plans nothing. Nothing shows until a later cut in the new view raises the flag, or the look ends. A look that ends clean has the shown view planned; one that fails shows the failure sentence. The complete sentence cannot show, since the look is running (F8). No test covers this move.
```

**N9** — §3, tile counts — NOT BLOCKING
OLD
```
- **Tile counts are not asserted,** since the frame comes from the look's whole extent.
```
NEW
```
- **Tile counts are not asserted,** since the frame comes from the look's whole extent. S5 is the one exception: its setup asserts that one tile is asked for after the move.
```

**N10** — §4.2, S9 — NOT BLOCKING
OLD
```
- **S9**, `row 34, S9: after an Apply, a fit that replaced the user's own move raises the over-budget status for a later cut`. A settled open as in S6, then a reissue without `keepCamera`; a small camera change is reported; the canvas's `resetFitForNewGeneration` is called once more, as `applyFilter` does after an issued request (F9); the plan runs and the tiles end, before the look's first batch; the look sends [1], then [1, 2]. Expected: the last event after that batch is over budget.
```
NEW
```
- **S9**, `row 34, S9: after an Apply, a fit that replaced the user's own move raises the over-budget status for a later cut`. A settled open as in S6, then a reissue without `keepCamera`; a small camera change is reported; the canvas's `resetFitForNewGeneration` is called once more, as `applyFilter` does after an issued request (F9); the plan runs and the tiles end, before the look's first batch, so that a tile's batch with row 1 takes the auto-fit; the look sends [1], then [1, 2]. Setup assertion: before the look's first batch the shown view is not the reported one, and does not meet row 2. Expected: the last event after that batch is over budget.
```

# The model, whole

`D:/wt-data/c1-join-1222/r/w/model.mjs`, run as `node model.mjs 9`.

**What it simplifies**
- A plan always fits the budget.
- A plan's tiles answer in one step.
- At most two pans, one zoom and one size growth in an order. At most one uncut, two outside-cut and one inside-cut batch per generation.
- At most two reissues, and one recovery after a refusal.

````js
// A model of the CODE AS READ at 21cc26f3 (App.tsx applyFilter, WorkingCanvas.tsx, candidateArmSession.ts). Not the product.
// Guards: main = always raise; form = hasAutoFit only; gate = the reviewer's R5 ref; list = J12's three values; c4 = C4's words read literally.
// Events:
//  A Apply/Clear reissue   K reissue keeping the camera   M mint answers (an Apply's second reset runs here)
//  X the Apply is refused, the recovery reissue starts (no second reset at its mint)
//  p pan   Z zoom to layer/selection (both reported)   z size growth   q the waiting plan runs
//  t the plan's tiles deliver rows and end (a tile's batch can auto-fit too)   n the same with no row
//  b look batch, no cut    o look batch, all cut rows outside the shown view   i look batch, a cut row inside it
//  e look ends Completed   f look fails
const G = ['main', 'form', 'gate', 'list', 'c4'];
const CAP = { p: 2, Z: 1, z: 1, b: 1, o: 2, i: 1 };
const MAX = Number(process.argv[2] ?? 10);
const base = (frame, saved) => ({
  frame, haf: saved || frame, cam: frame || saved ? 0 : null, next: 1, lastQ: null, pend: null, planned: null, has: false,
  tiles: false, look: 'none', kind: null, failed: false, rep: false, gate: false, ref: 'none', c4: false, repView: new Set(),
  flag: [0, 0, 0, 0, 0], sent: [null, null, null, null, null], re: 0, n: { p: 0, Z: 0, z: 0, b: 0, o: 0, i: 0 },
  knownUnplanned: [0, 0, 0, 0, 0], noneThoughPlanned: 0, unknownKnown: 0, c4differs: 0, fits: 0,
});
const clone = (s) => ({ ...s, flag: [...s.flag], sent: [...s.sent], n: { ...s.n }, knownUnplanned: [...s.knownUnplanned], repView: new Set(s.repView) });
const isKnown = (s, g) => {
  if (s.cam === null || !s.haf) return false;
  if (g === 2) return !s.gate;
  if (g === 3) return s.ref !== 'replaced';
  if (g === 4) return !s.c4;
  return true;
};
const emit = (s) => {
  for (let g = 0; g < 5; g++) {
    if (s.flag[g]) { s.sent[g] = 'over'; continue; }
    const settled = s.has && s.pend === null && !s.tiles && s.look !== 'run';
    if (settled) s.sent[g] = s.failed ? 'failed' : 'complete';
    else if (s.sent[g] === 'complete') s.sent[g] = null;
  }
};
const report = (s) => { s.cam = s.next++; s.lastQ = s.cam; s.pend = s.cam; s.ref = 'reported'; s.gate = false; s.c4 = false; s.rep = true; s.repView.add(s.cam); };
const plan = (s, v) => {
  s.pend = null; if (!s.frame) return;
  s.planned = v; s.has = true; s.tiles = true; s.failed = false; s.flag = [0, 0, 0, 0, 0];
  if (s.rep && s.ref === 'none') s.noneThoughPlanned = 1; emit(s);
};
const fit = (s) => {
  if (s.haf) return; s.haf = true; s.fits++;
  s.gate = s.lastQ !== null; s.c4 = s.cam !== null && s.repView.has(s.cam);
  if (s.ref === 'reported') s.ref = 'replaced';
  s.cam = s.next++; s.lastQ = null;
};
const reset = (s, keep) => { if (!keep) s.haf = false; s.lastQ = null; s.gate = false; };
const reissue = (s, kind) => {
  s.re++; s.pend = null; s.tiles = false; s.planned = null; s.has = false; s.failed = false; s.flag = [0, 0, 0, 0, 0]; s.sent = [null, null, null, null, null];
  s.ref = 'none'; s.c4 = false; s.rep = false; s.repView = new Set();   // clearAllTiles
  reset(s, kind === 'K'); s.look = 'mint'; s.kind = kind; s.n.b = s.n.o = s.n.i = 0;
};
const judge = (s, inside) => {
  for (let g = 0; g < 5; g++) {
    const k = isKnown(s, g);
    if (g > 0 && k && s.has && s.pend === null && s.planned !== s.cam) s.knownUnplanned[g] = 1;
    if (g === 0 || !k || inside) s.flag[g] = 1;
  }
  if (isKnown(s, 3) !== isKnown(s, 4)) s.c4differs = 1;
};
const can = {
  A: (s) => s.re < 2 && s.look !== 'none' || s.re === 0, K: (s) => s.re < 2 && s.cam !== null && s.re > 0 || (s.re === 0 && s.frame),
  M: (s) => s.look === 'mint', X: (s) => s.look === 'mint' && s.kind === 'A' && s.re < 3,
  p: (s) => s.n.p < CAP.p, Z: (s) => s.n.Z < CAP.Z && s.cam !== null, z: (s) => s.n.z < CAP.z && s.cam !== null,
  q: (s) => s.pend !== null, t: (s) => s.tiles && (s.look !== 'done' || s.n.b + s.n.o + s.n.i > 0), n: (s) => s.tiles,   // an unrestricted look that ended with no row leaves the tiles none
  b: (s) => s.look === 'run' && s.n.b < CAP.b, o: (s) => s.look === 'run' && s.n.o < CAP.o,
  // a row of a view whose tiles have ended is held, so it is not cut
  i: (s) => s.look === 'run' && s.n.i < CAP.i && s.cam !== null && !(s.planned === s.cam && !s.tiles),
  e: (s) => s.look === 'run', f: (s) => s.look === 'run',
};
const act = {
  A: (s) => reissue(s, 'A'), K: (s) => reissue(s, 'K'), X: (s) => reissue(s, 'R'),
  M: (s) => { s.look = 'run'; if (s.kind === 'A') reset(s, false); },
  p: (s) => { s.n.p++; report(s); }, Z: (s) => { s.n.Z++; report(s); },
  z: (s) => { s.n.z++; if (s.lastQ !== null) report(s); else s.cam = s.next++; },
  q: (s) => plan(s, s.pend),
  t: (s) => { s.tiles = false; fit(s); emit(s); }, n: (s) => { s.tiles = false; emit(s); },
  b: (s) => { s.n.b++; fit(s); emit(s); },
  o: (s) => { s.n.o++; judge(s, false); fit(s); emit(s); }, i: (s) => { s.n.i++; judge(s, true); fit(s); emit(s); },
  e: (s) => {
    s.look = 'done'; if (s.n.b + s.n.o + s.n.i > 0) s.frame = true;
    s.unk = s.haf && s.cam !== null && !isKnown(s, 3) ? (s.has ? (s.planned === s.cam ? 'planned' : 'unplanned') : 'noplan') : null;
    if (s.has) emit(s); else if (s.pend === null && s.cam !== null && s.frame) plan(s, s.cam);
  },
  f: (s) => { s.look = 'done'; s.failed = true; s.unk = null; if (s.has) emit(s); else for (let g = 0; g < 5; g++) s.sent[g] = 'failed'; },
};
const starts = [
  ['a first open', () => base(false, false), ['A']], ['a first open with a saved view', () => { const s = base(false, false); act.A(s); s.cam = 0; s.haf = true; s.kind = 'S'; return s; }, null],
  ['Apply or Clear', () => base(true, false), ['A']], ['a reissue that keeps the camera', () => base(true, false), ['K']],
];
let bad = 0; const sum = { orders: 0, fc: [0, 0, 0, 0, 0], fresh: [0, 0, 0, 0, 0], ku: [0, 0, 0, 0, 0], none: 0, over: [0, 0, 0, 0, 0], differs: 0 };
for (const [name, make, first] of starts) {
  const r = { orders: 0, fc: [0, 0, 0, 0, 0], fresh: [0, 0, 0, 0, 0], ku: [0, 0, 0, 0, 0], none: 0, over: [0, 0, 0, 0, 0], differs: 0, unk: { planned: 0, unplanned: 0, noplan: 0 }, ex: {} };
  const seen = (k, path) => { if (!r.ex[k] || path.length < r.ex[k].length) r.ex[k] = path; };
  const rest = (s, path) => {
    r.orders++;
    const np = s.has && s.planned !== s.cam;
    if (s.noneThoughPlanned) { r.none++; bad++; seen('none', path); }
    if (s.c4differs) { r.differs++; seen('c4 differs', path); }
    if (s.unk) { r.unk[s.unk]++; seen('unknown at the look end, ' + s.unk, path); }
    for (let g = 0; g < 5; g++) {
      if (s.knownUnplanned[g]) { r.ku[g]++; if (g > 1) seen('known, never planned, ' + G[g], path); }
      if (np && s.sent[g] === 'complete') { r.fc[g]++; if (g === 0) seen('false complete, main', path); if (s.sent[0] !== 'complete') { r.fresh[g]++; seen('NEW false complete, ' + G[g], path); } }
      if (!np && s.sent[g] === 'over' && s.n.i === 0) r.over[g]++;
    }
  };
  const go = (s, path) => {
    if (s.look === 'done' && s.pend === null && !s.tiles) { rest(s, path); return; }
    if (path.length >= MAX) return;
    const evs = s.look === 'done' ? ['q', 't', 'n'] : ['A', 'K', 'M', 'X', 'p', 'Z', 'z', 'q', 't', 'n', 'b', 'o', 'i', 'e', 'f'];
    for (const ev of evs) { if (!can[ev](s)) continue; const c = clone(s); act[ev](c); go(c, path + ev); }
  };
  const s0 = make();
  if (first) for (const ev of first) { const c = clone(s0); act[ev](c); go(c, ev); } else go(s0, 'AS');
  console.log(`\n${name}: orders ${r.orders}`);
  const line = (t, a) => console.log(`  ${t.padEnd(66)} ${G.map((g, i) => `${g} ${a[i]}`).join(' | ')}`);
  line('known at a cut though the shown view was never planned', r.ku);
  line('complete at rest over a view never planned', r.fc);
  line('  of these, where main does not say complete (NEW)', r.fresh);
  line('over budget at rest, shown view planned, no cut inside', r.over);
  console.log(`  ref "none" although a view reported in this generation was planned: ${r.none}`);
  console.log(`  list ref unknown at the look's end: shown view planned ${r.unk.planned}, never planned ${r.unk.unplanned}, no plan at all yet ${r.unk.noplan}`);
  console.log(`  C4's words and the list's ref disagree at a cut: ${r.differs}`);
  for (const [k, v] of Object.entries(r.ex)) console.log(`    shortest, ${k}: ${v}`);
  sum.orders += r.orders; sum.none += r.none; sum.differs += r.differs; for (let g = 0; g < 5; g++) { sum.fc[g] += r.fc[g]; sum.fresh[g] += r.fresh[g]; sum.ku[g] += r.ku[g]; sum.over[g] += r.over[g]; }
}
console.log(`\nALL: orders ${sum.orders}, up to ${MAX} events; NEW false complete ${G.map((g, i) => `${g} ${sum.fresh[i]}`).join(' | ')}; known never planned ${G.map((g, i) => `${g} ${sum.ku[i]}`).join(' | ')}; ref none though planned ${sum.none}; C4 words differ ${sum.differs}`);
````

Its output:

````
a first open: orders 47215
  known at a cut though the shown view was never planned             main 0 | form 0 | gate 0 | list 0 | c4 0
  complete at rest over a view never planned                         main 884 | form 884 | gate 884 | list 884 | c4 884
    of these, where main does not say complete (NEW)                 main 0 | form 0 | gate 0 | list 0 | c4 0
  over budget at rest, shown view planned, no cut inside             main 0 | form 0 | gate 0 | list 0 | c4 0
  ref "none" although a view reported in this generation was planned: 0
  list ref unknown at the look's end: shown view planned 0, never planned 0, no plan at all yet 3558
  C4's words and the list's ref disagree at a cut: 304
    shortest, unknown at the look end, noplan: AMpqbet
    shortest, false complete, main: AMpbeqt
    shortest, c4 differs: ApMzqbof

a first open with a saved view: orders 16759
  known at a cut though the shown view was never planned             main 0 | form 0 | gate 0 | list 0 | c4 0
  complete at rest over a view never planned                         main 24 | form 24 | gate 24 | list 24 | c4 24
    of these, where main does not say complete (NEW)                 main 0 | form 0 | gate 0 | list 0 | c4 0
  over budget at rest, shown view planned, no cut inside             main 0 | form 0 | gate 0 | list 0 | c4 0
  ref "none" although a view reported in this generation was planned: 0
  list ref unknown at the look's end: shown view planned 0, never planned 0, no plan at all yet 84
  C4's words and the list's ref disagree at a cut: 0
    shortest, unknown at the look end, noplan: ASAMpqbet
    shortest, false complete, main: ASAMpbeqt

Apply or Clear: orders 96985
  known at a cut though the shown view was never planned             main 0 | form 13922 | gate 6998 | list 0 | c4 1006
  complete at rest over a view never planned                         main 14222 | form 16752 | gate 15369 | list 14222 | c4 14366
    of these, where main does not say complete (NEW)                 main 0 | form 2530 | gate 1147 | list 0 | c4 144
  over budget at rest, shown view planned, no cut inside             main 792 | form 0 | gate 0 | list 0 | c4 0
  ref "none" although a view reported in this generation was planned: 0
  list ref unknown at the look's end: shown view planned 0, never planned 20910, no plan at all yet 2016
  C4's words and the list's ref disagree at a cut: 1146
    shortest, unknown at the look end, unplanned: AMpqte
    shortest, false complete, main: AMpqte
    shortest, NEW false complete, form: AMpqtoe
    shortest, unknown at the look end, noplan: AMpbeqt
    shortest, c4 differs: ApMzqtoe
    shortest, known, never planned, gate: ApMqtoe
    shortest, NEW false complete, gate: ApMqtoe
    shortest, known, never planned, c4: ApMzqtoe
    shortest, NEW false complete, c4: ApMzqtoe

a reissue that keeps the camera: orders 77583
  known at a cut though the shown view was never planned             main 0 | form 1084 | gate 668 | list 0 | c4 44
  complete at rest over a view never planned                         main 2626 | form 2841 | gate 2752 | list 2626 | c4 2634
    of these, where main does not say complete (NEW)                 main 0 | form 215 | gate 126 | list 0 | c4 8
  over budget at rest, shown view planned, no cut inside             main 6516 | form 0 | gate 0 | list 0 | c4 0
  ref "none" although a view reported in this generation was planned: 0
  list ref unknown at the look's end: shown view planned 0, never planned 3111, no plan at all yet 338
  C4's words and the list's ref disagree at a cut: 44
    shortest, unknown at the look end, unplanned: KAMpqte
    shortest, false complete, main: KAMpqte
    shortest, NEW false complete, form: KAMpqtoe
    shortest, unknown at the look end, noplan: KAMpbeqt
    shortest, c4 differs: KApMzqtoe
    shortest, known, never planned, gate: KApMqtoe
    shortest, NEW false complete, gate: KApMqtoe
    shortest, known, never planned, c4: KApMzqtoe
    shortest, NEW false complete, c4: KApMzqtoe

ALL: orders 238542, up to 9 events; NEW false complete main 0 | form 2745 | gate 1273 | list 0 | c4 152; known never planned main 0 | form 15006 | gate 7666 | list 0 | c4 1050; ref none though planned 0; C4 words differ 1494
````

The false completes under "a reissue that keeps the camera" all come from an Apply made after it.

# Points for the advisor

1. **The lead of ADV-2026-12-22-36 item 4 is wider still, by reading and model only.** On main the complete sentence over a view never planned can also come on a **first open**: the user pans before the first batch, and the first batch and the look's end both come within the 120 ms after that pan. The look's end then plans nothing, because a change is waiting, and that change plans the panned view while the map shows the fit. This piece neither causes nor repairs it. *My default: one line on the record of that item's node, beside the architect's line; the one run stays as ordered.*

The architect's own first point, the ref kept by `clearAllTiles`, needs nothing more: the behaviour is the one item 3 orders.

# Files read

- In `D:/wt-data/c1-join-1222/r/`:
  - whole: `joined-form.md`, `joined-list.md`, `adv-30.md`, `adv-33.md`, `adv-36.md`
  - `gate-architect.md` and `gate-reviewer.md`, nearly whole
  - in part: `form-bc.md` (§2.1 to §2.4)
  - by search: `form-a.md`
- In `D:/wt/read-main-21cc26f3/frontends/shell/src/`, in part:
  - `App.tsx`, `canvas/WorkingCanvas.tsx`, `canvas/tileIngest.ts`, `canvas/tileGrid.ts`, `canvas/tileResidentSet.ts`, `canvas/viewportBbox.ts`
  - `residency/candidateArmSession.ts`, `residency/candidateArmSession.realIngest.test.tsx`
- By search: `canvas/tileGridConstants.ts`, `streaming/tileViewportStreamManager.ts`, `streaming/viewportStreamManager.ts`, `residency/residencyStatus.ts`, `state/directives/`. The three rules of §2.8 stand there word for word.

My scripts are in `D:/wt-data/c1-join-1222/r/w/`: `model.mjs`, `sums.mjs`, `size.mjs`, `pairs.mjs`, with their outputs.

# Not read

- The ADRs and `docs/`. What J18 and J19 say of them rests on the two form gates.
- `release/v0.2` and the end-to-end suites.
- The code after the two repairs, which is not on main.
- deck.gl's own code. That a camera written by the fit reports no view of itself is taken from the comments in `WorkingCanvas.tsx`.

# Departures

- The model first allowed one impossible order: tiles with rows after an unrestricted look that ended with none. I corrected it and ran it again. The counts of new false completes did not change; the total of orders fell.
- `size.mjs` writes two copies of the canvas file into my own folder, only to count lines.
- I recomputed the hashes of `form-c1.md` and `joined-form.md` only.

REPORT PATH: state/consults/gates/2026-12-22-row-34-choice-1-the-first-look-judges-place-the-one-joined-list-narrow-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the reviewer's narrow read of the one joined list for row 34 choice 1, ordered by ADV-2026-12-22-36 item 6, as it arrived, its lines without the two-space indent the message frame adds (33600 bytes, sha256 7fa4211900de72542b72148e6fb0ad6409c29d3044a044a7d1d89fe6362fe515). The model and its output, printed whole in the message, were put in from the two files the report names, by script; they were not compared with the message letter by letter. The custodian checked by script that each of the ten old blocks stands once in the joined form (29848 bytes, sha256 aa74305212fb17ce6281123798e309ba92080b924b3939e600f4529755e44a42), that no two pairs name one line, and applied them: 30479 bytes, sha256 32fc08d9363c78d7882f4b21fe0f0dc4774080df247463c9078dc7b0687b4c7b, equal byte for byte to the reviewer's own applied copy.*
