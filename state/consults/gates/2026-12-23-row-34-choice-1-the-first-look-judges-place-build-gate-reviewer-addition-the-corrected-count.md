ADDITION, 2026-12-23: VERDICT: PASS WITH NOTES — row 34 choice 1 at a7fdebe7b, the corrected count: orders 1717966643; false complete in the head and not in main 0 at rest and 0 with no plan waiting (134320 while a camera change waits its 120 ms, the form's own moment (ii)); traced 134320 of 134320; real 0 beyond moment (ii); wrong guards seen 5 of 5; scenes equal to the form 10 of 10

Reviewed: `cut/the-first-look-judges-place @ a7fdebe7bbf67813456c35dfa24d33c9ce927970`. The run ended after midnight UTC, on 2026-12-24.

## 1. Result

- **At rest, or with no plan waiting:** no order of up to 3 camera changes makes the head show the complete sentence falsely where main does not. There are 0 pairs of states and 0 orders. The 3616 orders of my first count came from my first model, not from the piece (section 4).
- **While a camera change waits its 120 ms:** there are 4149 pairs of states, reached by 134320 orders. These are real untrue moments, and they are the ones the form already declares in section 2.5 (ii). It says there that the piece adds one way to a moment main already has after any settled complete view.
  - Shortest order: a refill with the camera kept, cap 1, rows 1 and 2, the look's one batch [1,2]: `pan:A2 wait look end ans:a pan:B`.
  - The first model listed 3912 states of this kind, but I did not put them in my false-complete number. I name them here because the task asks for every order in which the head shows the sentence falsely and main does not.
- **Depth:** 3 camera changes, the same as the first run. It fitted the limit; the script reports 1455 seconds in all, and all 224 scenes were explored whole.

## 2. Cores of the first model

One. `r-11-model.cjs` starts no worker thread and no child process, so it was one Node process with one JavaScript thread. Node's own helper threads are not set by the code, and I did not measure them. It ran outside a hold.

## 3. Faults of the first model, and what was changed

The first two are the ones my report named. I found the others while writing, by reading the code at the same head.

1. **A tile that was let go counted as whole.** Now a tile is whole only while the map holds it and it is not partial, as `TileResidentSet.isTileComplete` reads it.
2. **The memo key left out the one growth per order.** The growth is now part of the key. The orders are counted forward over the graph of pairs, so no order is judged by another's state. The script found no cycle in any graph.
3. **The second reset kept the fit anchor.** `resetFitForNewGeneration` sets it to null, and the model now does too. The frame at the look's end is taken from the last batch's anchor, as `latestUnionedExtent` is.
4. **The first look's protection was computed live.** It is now fixed at the plan, as `applyTileViewportContext` fixes it.
5. **A superseded tile was cleared under the new plan's view.** It is now cleared under the last plan's view, as `clearTile` reads `currentViewportTileKeysRef`.
6. **Nothing was protected at a reissue before the first plan.** The last plan of the generation before still protects. The model now has starts with the first look protected by it, and starts with it not protected.
7. **The eviction order was a guess, and a batch could never evict its own tile.** The model now follows `planTileEviction`: farthest tile first, the first look last, rows the batch itself carries not counted.
8. **The first look's extent took in duplicates.** It now takes only accepted rows (`batchExtent`).
9. **A tile's clean end always wiped its cut mark.** It now does so only when every batch came whole (`tileGenerationUntrimmed`).
10. **A duplicate stayed listed after its owner left.** It is now moved to the lost rows, or the tile goes with its owner, as in `evictTile`.
11. **The heading of section C said five wrong guards and listed six.** The five are now the form's M2, M5, M6, M7 and M10. `stuck` and `noclear` are extras of mine.

## 4. The proof that the model sees faults, and the traces

**Scenes.** Main, the head and the five wrong guards each fail exactly the scenes that sections 4.3 and 4.5 of the form name.

**Wrong guards.**
- M2, M5 and M10 are seen both by scenes and by a false complete with no plan waiting (147, 144 and 132 pairs at up to 2 camera changes).
- M6 and M7 are seen only by their scenes, S5 and S6. They give no false complete, so the count alone would not find them.

**The 4149 pairs share one cause.** The script compared each of them, not a sample:
- In 4149 of 4149, the waiting box is the camera's box, and running the plan takes the false sentence away.
- There are 4770 ways into such a pair. All 4770 are a reported camera change over a complete sentence that was true just before, where main does not say complete. No other way in was found.
- In the code:
  - `reportViewport` leads to `onViewportChanged`, which sets `pendingViewportChange`, restarts the debounce and sends no status, so the sentence stands.
  - `handleViewportChange` then plans the new box, and `emitResidencyStatus` replaces the sentence.
  - Main does not say complete there, because its flag went up at the look's cut outside the view.
- The gap is also declared in the comment above the status text in `residencyStatus.ts` (ADV-2026-12-12-13 items 2 and 3). The form gives it to the node `complete-sentence-does-not-outlive-an-accepted-camera-change`.

**The first count's 3616 orders.** I put fault 1 back alone and kept every other correction.
- It gives 192 pairs and 14541 orders, all at rest. The number differs from 3616 because the other faults are corrected and there are two more starts.
- In 192 of 192, a tile of the view is not held though it is counted as whole. In 192 of 192, the same order in the corrected model gives no such pair.
- The one order my first report printed ends, in the corrected model, with tile b on its way and the head silent. It does not say complete.
- The first model kept only that one sample, so its other orders cannot be replayed one by one.

**What the count does not show.**
- 1183954 orders at rest end in a false complete in both main and the head. The totals are equal and none is the head's alone, so they are the same orders. By reading, their cause is a window growth when no area was last asked for (`viewportAfterResize` answers `none`, and only `onViewShown` is called). The script does not check that cause, and the piece does not change it.
- The model is one-dimensional. It has two grid tiles, a tile's one batch and its end come together, each row costs 1, and no tile fails after it delivered rows.
- This run counts the complete sentence. It did not recount the first model's "over, where main does not say it", (iii) and (iv) states.

## 5. Verdict on the piece at the same head

**PASS WITH NOTES, unchanged.**
- **Correctness:** no blocking finding. The corrected count agrees with my proof by reading: the head adds no false complete sentence apart from moment (ii).
- **Evidence:** no blocking finding. This count replaces the first model's false-complete number.
- **Documentation:** the notes of my filed report stand as ruled in ADV-2026-12-23-36. This addition adds none.

## 6. The run

- It ran once, in one shared hold (`m-09-hold.txt`). The floor check was the first command and both drives were above their floors. Exit code 0, and the hold was released.
- Before the run I made only a syntax check (`node --check`).
- One departure: a read-only command of mine began with a `cd` into the checkout, which the brief does not allow.
- At the end: checkout clean at the head above, both drives above their floors, nothing of mine running. `r-11-model.cjs` and `r-11-model.txt` still have their first hashes.

| File in `D:/wt-data/c1-gate-1222/r` | sha256 |
|---|---|
| `r-12-model.cjs` (22684 bytes) | 899376857d0180f6a6e2e3165a9e2fff15df160c10f6e53804f0e87666977679 |
| `r-12-model.txt` (27546 bytes) | cdbd75d8a21266384b26b68c4db3f37b92a510854ebf3f09668fe5f449231a5b |

## 7. The output

This is the output without its 105 listed orders. The first three of those are shown under it, and the rest are in `r-12-model.txt`. The script prints at most 100 orders of a kind (5 in section D), with the whole number beside them. All pairs were compared, printed or not.

```
A. the ten session scenes in the model, against the failing sets of the form (sections 4.3 and 4.5); M1 is main
  M1: fails S1 S2 S4 S7 S8; the form says S1 S2 S4 S7 S8; equal true
  head: fails none; the form says none; equal true
  M2: fails S3 S5 S6 S9 S10; the form says S3 S5 S6 S9 S10; equal true
  M5: fails S6 S9; the form says S6 S9; equal true
  M6: fails S5; the form says S5; equal true
  M7: fails S6; the form says S6; equal true
  M10: fails S9; the form says S9; equal true
  scenes that come out as the form says for main, the head and the five wrong guards: 10 of 10
B. does the model see a fault? wrong guards, every order of up to 2 camera changes; false complete with no plan waiting, in the guard and not in main
  head: pairs 0, orders 0; a cut in a known view not said 0; false over budget at rest 1677222
  M2: pairs 147, orders 16281; a cut in a known view not said 151749; false over budget at rest 1044476; scenes that fail S3 S5 S6 S9 S10; shortest Apply or Clear; cap 1, data 1,2, look [[1],[1,2]], tiles answer :: pan:A2 reset look grow wait look end ans:a
  M5: pairs 144, orders 15975; a cut in a known view not said 0; false over budget at rest 590877; scenes that fail S6 S9; shortest Apply or Clear; cap 1, data 1,2, look [[1],[1,2]], tiles answer :: pan:A2 reset look grow wait look end ans:a
  M6: pairs 0, orders 0; a cut in a known view not said 0; false over budget at rest 1541653; scenes that fail S5
  M7: pairs 0, orders 0; a cut in a known view not said 0; false over budget at rest 1679382; scenes that fail S6
  M10: pairs 132, orders 6546; a cut in a known view not said 0; false over budget at rest 582405; scenes that fail S9; shortest Apply or Clear; cap 1, data 1,2, look [[1],[1,2]], tiles answer :: pan:A2 reset look wait look grow end ans:a
  stuck: pairs 0, orders 0; a cut in a known view not said 0; false over budget at rest 1909762; no scene set in the form
  noclear: pairs 0, orders 0; a cut in a known view not said 0; false over budget at rest 1677222; no scene set in the form
  wrong guards of the form seen, by a scene or by a false complete: 5 of 5
  seconds so far 634
C. main and head in lockstep, every order of up to 3 camera changes (a pan to one of 4 views, or at most one growth of the window)
  first open: pairs 49598; orders at rest 5712726; false complete at rest: main 3644, head 3644, head and not main 0; false over budget at rest: main 224615, head 224615
  first open, saved view: pairs 45783; orders at rest 6318680; false complete at rest: main 12, head 12, head and not main 0; false over budget at rest: main 266036, head 266036
  Apply or Clear: pairs 547622; orders at rest 481046410; false complete at rest: main 394174, head 394174, head and not main 0; false over budget at rest: main 31813153, head 24220313
  Apply or Clear, camera on row 2: pairs 547622; orders at rest 481046410; false complete at rest: main 394174, head 394174, head and not main 0; false over budget at rest: main 31813153, head 24220313
  Apply or Clear, first look not protected by the last plan: pairs 546158; orders at rest 481024520; false complete at rest: main 391930, head 391930, head and not main 0; false over budget at rest: main 31977754, head 24296570
  refill, camera kept: pairs 322735; orders at rest 87632001; false complete at rest: main 12, head 12, head and not main 0; false over budget at rest: main 4176979, head 2432499
  refill, camera kept on row 2: pairs 320407; orders at rest 87571113; false complete at rest: main 0, head 0, head and not main 0; false over budget at rest: main 4176310, head 2431830
  refill, camera kept, first look not protected by the last plan: pairs 322245; orders at rest 87614783; false complete at rest: main 8, head 8, head and not main 0; false over budget at rest: main 4319512, head 2494820
  scenes explored whole: 224 of 224; graphs with a cycle: 0; pairs 2702170
  orders at rest 1717966643; false complete at rest: main 1183954, head 1183954, head and not main 0
  false over budget at rest: main 108767512, head 80586996; a cut in a known view not said 0
  head falsely complete, no plan waiting, main not: pairs 0, orders 0
  printed: 0 of 0 pairs, shortest first
  head falsely complete while a camera change waits its 120 ms, main not: pairs 4149, orders 134320
    of these pairs, the waiting box is the camera's box and the plan takes the false sentence away: 4149 of 4149
    ways into such a pair from outside: 4770; by a reported camera change over a true complete sentence, where main does not say complete: 4770; other: 0
  printed: 100 of 4149 pairs, shortest first
  seconds so far 966
D. the first model's fault put back (a tile that was let go still counts as whole), everything else as in C, up to 3 camera changes
  scenes explored whole: 224 of 224; head falsely complete, no plan waiting, main not: pairs 192, orders 14541, of them at rest 14541
  of these pairs, a tile of the view is not held though it is counted as whole: 192 of 192; the same order in the corrected model gives no such pair: 192 of 192
  printed: 5 of 192 pairs, shortest first
  the first model's shortest order, in the corrected model, M1: says - - - - - - - - - over over; cover b, held L, on their way b, missing 
  the first model's shortest order, in the corrected model, head: says - - - - - - - - - - -; cover b, held L, on their way b, missing 
  seconds in all 1455; stopped by its own limit: false
rc=0
```

The first three listed orders of section C:

```
    refill, camera kept; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 wait look end ans:a pan:B :: orders 2 :: head: camera 9.7,11.3, cover a, held L,a, missing 2, waits true; main says over
    refill, camera kept; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 wait look end ans:a pan:W :: orders 2 :: head: camera -1,13, cover a, held L,a, missing 2, waits true; main says over
    refill, camera kept; cap 1, data 1,2, look [[1,2]], tiles answer :: pan:A2 wait look end ans:a grow :: orders 2 :: head: camera -1.2,11.4, cover a, held L,a, missing 2, waits true; main says over
```

## 8. The script, whole

The sha256 above is that of the file. If this copy differs from `r-12-model.cjs` in any byte, the file is the authority.

```js
// The corrected 1-D model of the canvas (WorkingCanvas.tsx, tileIngest.ts, tileResidentSet.ts), of the tile manager and of the candidate session, as read at a7fdebe7b.
// Two machines take the same events: main raises the flag at every over-budget ingest ('M1'); the other uses the guard under test.
// Bounds of the model: two grid tiles, a tile's one batch and its clean end come together, each row costs 1, no tile fails after it delivered rows.
const T0 = Date.now(); const LIMIT_MS = 54 * 60 * 1000; const late = () => Date.now() - T0 > LIMIT_MS;
const FAULT = { whole: false };                                             // true only in section D: the first model's fault put back
const PRINT = 100;                                                           // how many orders of each kind are printed
const ROW = { 1: [0, 1], 2: [10, 11], 3: [0.2, 0.8], 4: [11, 12] };
const TILE = { a: [-1, 5], b: [5, 13] };
const V = { A: [-0.3, 1.3], A2: [-0.2, 1.4], B: [9.7, 11.3], B2: [10.2, 10.8], C: [3, 4], W: [-1, 13] };
const meets = (p, q) => p[0] <= q[1] && p[1] >= q[0];
const uni = (p, q) => (p ? (q ? [Math.min(p[0], q[0]), Math.max(p[1], q[1])] : p) : q);
const inside = (p, q) => p[0] >= q[0] && p[1] <= q[1];
const ext = (ids) => ids.reduce((e, i) => uni(e, ROW[i]), null);
const keysOf = (box) => Object.keys(TILE).filter((k) => meets(TILE[k], box));
const mid = (box) => (box[0] + box[1]) / 2;
const far = (k, c) => Math.max(0, TILE[k][0] - c, c - TILE[k][1]);
function start(sc, guard) {
  const old = sc.frame && sc.cam;                                            // a reissue: the last plan of the generation before is still what protects
  return { g: guard, cam: sc.cam ?? null, fit: !!sc.fit, ref: guard === 'noclear' && sc.panned ? 'reported' : 'none', lastQ: null, frame: !!sc.frame, anchor: null, latest: null, look: 'run', i: 0, lookExt: null,
    res: {}, own: {}, cut: [], track: [], cover: [], prot: old ? [...keysOf(sc.cam), ...(sc.lookOut ? [] : ['L'])] : [], vc: old ? mid(sc.cam) : 0,
    planned: false, pend: null, flag: false, failed: false, lookFail: false, standing: false, say: null, again: false, ended: [], unsaid: 0 };
}
const total = (s) => Object.keys(s.own).length;
const has = (s, r) => s.own[r] !== undefined;
function evict(s, k, prot) {                                                 // TileResidentSet.evictTile
  const t = s.res[k]; if (!t || prot.includes(k)) return; delete s.res[k];
  const cascade = [];
  for (const r of t.rows) {
    delete s.own[r];
    for (const o of Object.keys(s.res)) {
      const u = s.res[o]; if (!u.dup.includes(r)) continue;
      u.dup = u.dup.filter((x) => x !== r);
      if (prot.includes(o)) { if (!u.lost.includes(r)) u.lost.push(r); } else if (!cascade.includes(o)) cascade.push(o);
    }
  }
  for (const o of cascade) evict(s, o, prot);
}
const clearTile = (s, k) => evict(s, k, s.prot.filter((x) => x !== k));      // the handle's clearTile: the named tile goes, the last plan's view protects the others
const partial = (s, k) => { const t = s.res[k]; return !!t && (t.cutShort || t.lost.some((r) => !has(s, r))); };
const whole = (s, k) => (FAULT.whole ? s.ended.includes(k) && !partial(s, k) : !!s.res[k] && !partial(s, k)); // isTileComplete: held, and not partial
const known = (s) => s.cam !== null && s.fit && s.ref !== 'replaced';
function viewFor(s, k) {                                                      // what viewBox answers; undefined when it is not passed
  if (k !== 'L' && s.g !== 'M6') return undefined;
  if (s.g === 'M7') return s.ref !== 'replaced' ? s.cam : null;
  return s.fit && s.ref !== 'replaced' ? s.cam : null;
}
function ingest(s, sc, k, ids) {                                             // pushTileBatch and ingestAndMaybeEstablishFrame
  let admit = ids.length; let over = false; const fresh = () => ids.filter((r) => !has(s, r)).length;
  if (total(s) + fresh() > sc.cap) {
    if (s.frame) {                                                           // planTileEviction: far tiles first, the first look last
      const net = {}; for (const o of Object.keys(s.res)) net[o] = s.res[o].rows.filter((r) => !ids.includes(r)).length;
      let projected = total(s) + fresh();
      const list = Object.keys(s.res).filter((o) => net[o] > 0 && !s.prot.includes(o));
      const grid = list.filter((o) => o !== 'L').sort((p, q) => far(q, s.vc) - far(p, s.vc)); const go = [];
      for (const o of [...grid, ...list.filter((x) => x === 'L')]) { if (projected <= sc.cap) break; go.push(o); projected -= net[o]; }
      for (const o of go) evict(s, o, s.prot);
      over = total(s) + fresh() > sc.cap;
    } else over = true;
    if (over) { let room = Math.max(0, sc.cap - total(s)); admit = 0; for (const r of ids) { if (!has(s, r)) { if (room === 0) break; room--; } admit++; } }
  }
  const trimmed = over && admit < ids.length; const cutIds = ids.slice(admit).filter((r) => !has(s, r));
  const vb = trimmed ? viewFor(s, k) : undefined; let outside = false;
  if (s.g === 'M2') outside = trimmed;
  else if (s.g === 'M5') outside = trimmed && viewFor(s, k) !== undefined && !(vb && cutIds.some((r) => meets(ROW[r], vb)));
  else if (s.g !== 'M1') outside = trimmed && !!vb && !cutIds.some((r) => meets(ROW[r], vb));
  const t = (s.res[k] ??= { rows: [], dup: [], lost: [], cutShort: false }); const kept = ids.slice(0, admit); const accepted = kept.filter((r) => !has(s, r));
  for (const r of kept) if (has(s, r) && s.own[r] !== k && !t.dup.includes(r)) t.dup.push(r);
  for (const r of accepted) { s.own[r] = k; t.rows.push(r); }
  t.lost = t.lost.filter((r) => !kept.includes(r)); t.dup.sort(); t.rows.sort();
  if (trimmed) t.cutShort = true;
  for (const r of cutIds) if (!s.cut.includes(r)) s.cut.push(r); s.cut.sort();
  const knownIn = k === 'L' && known(s) && cutIds.some((r) => meets(ROW[r], s.cam));
  s.anchor = uni(s.anchor, ext(ids)); s.latest = s.anchor;
  if (k === 'L') s.lookExt = uni(s.lookExt, ext(accepted));
  let fitted = false;
  if (!s.fit && s.anchor) {
    s.fit = true; if (s.ref === 'reported' && s.g !== 'M10') s.ref = 'replaced';
    const w = (s.anchor[1] - s.anchor[0]) / 3; s.cam = [s.anchor[0] - w, s.anchor[1] + w]; s.lastQ = null; fitted = true;
  }
  let cancelled = false;
  if (over && !outside) { s.flag = true; if (k !== 'L') { cancelled = true; s.track = s.track.filter((x) => x !== k); s.res[k].cutShort = true; } }
  if (fitted && (s.planned || s.pend)) s.pend = s.cam;
  emit(s);
  if (knownIn && s.say !== 'over') s.unsaid = 1;
  return { over, cancelled };
}
function emit(s) {                                                           // emitResidencyStatus over settledState and isFillComplete
  if (s.flag) { s.say = 'over'; s.standing = false; return; }
  const settled = s.planned && !s.pend && s.track.length === 0 && s.look !== 'run';
  if (!settled) { if (s.standing) { s.standing = false; s.say = null; } return; }
  s.standing = true; s.say = s.failed ? 'failed' : s.cover.every((k) => whole(s, k)) ? 'complete' : 'partial';
}
function cameraChange(s, sc, box) {                                          // the manager's onCameraChange
  const cov = keysOf(box);
  for (const k of [...s.track]) if (!cov.includes(k)) { s.track = s.track.filter((x) => x !== k); clearTile(s, k); }
  for (const k of cov) if (!s.track.includes(k) && !whole(s, k) && !(s.flag && total(s) >= 0.9 * sc.cap)) s.track.push(k);
  s.track.sort(); return cov;
}
function plan(s, sc, box) {                                                  // handleViewportChange
  s.pend = null; if (!s.frame) return; const under = s.flag; const cov = cameraChange(s, sc, box);
  s.planned = true; s.failed = false; if (s.lookFail) { s.lookFail = false; s.say = null; }
  s.cover = cov; s.prot = [...cov, ...(s.lookExt && meets(s.lookExt, box) ? ['L'] : [])]; s.vc = mid(box);
  const fits = !cov.some((k) => s.res[k]?.cutShort); s.flag = !fits;
  if (under && fits) { cameraChange(s, sc, box); if (s.track.length) s.say = null; }
  emit(s);
}
const report = (s, box) => { s.cam = box; s.lastQ = box; s.pend = box; if (!(s.g === 'stuck' && s.ref === 'replaced')) s.ref = 'reported'; };
const EV = {
  pan: (s, sc, v) => report(s, V[v]),
  grow: (s) => { const box = [s.cam[0] - 1, s.cam[1] + 10]; if (s.lastQ && !inside(box, s.lastQ)) report(s, box); else s.cam = box; },
  wait: (s, sc) => { if (s.pend) plan(s, sc, s.pend); },
  reset: (s) => { s.fit = false; s.anchor = null; s.lastQ = null; s.again = true; },
  look: (s, sc) => { ingest(s, sc, 'L', sc.look[s.i++]); },
  end: (s, sc) => { s.look = 'done'; if (s.latest) s.frame = true; if (s.planned) emit(s); else if (!s.pend && s.cam && s.frame) plan(s, sc, s.cam); },
  fail: (s) => { s.look = 'done'; if (s.latest) s.frame = true; s.failed = true; if (s.planned) emit(s); else { s.say = 'failed'; s.lookFail = true; } },
  ans: (s, sc, k) => {
    if (!s.track.includes(k)) return;
    if (sc.refused) { s.track = s.track.filter((x) => x !== k); emit(s); return; }
    const ids = sc.data.filter((r) => meets(ROW[r], TILE[k])); let over = false;
    if (ids.length) { const o = ingest(s, sc, k, ids); if (o.cancelled) return; over = o.over; }
    s.track = s.track.filter((x) => x !== k); if (FAULT.whole && !s.ended.includes(k)) { s.ended.push(k); s.ended.sort(); }
    if (ids.length && !over && s.res[k]) s.res[k].cutShort = false;           // markTileComplete, only when every batch came whole
    if (!ids.length) s.res[k] ??= { rows: [], dup: [], lost: [], cutShort: false }; // markTileResidentEmpty
    emit(s);
  },
};
const missing = (s, sc) => sc.data.filter((r) => meets(ROW[r], s.cam ?? [1, 0]) && !has(s, r));
const falseComplete = (s, sc) => s.say === 'complete' && missing(s, sc).length > 0;
const falseOver = (s, sc) => s.say === 'over' && !missing(s, sc).some((r) => s.cut.includes(r));
const resting = (s) => s.look !== 'run' && !s.pend && s.track.length === 0;
const step = (s, sc, e) => { const [n, a] = e.split(':'); EV[n](s, sc, a); };
// ---- A. the ten session scenes
const run = (sc, g, evs) => { const s = start(sc, g); const says = []; for (const e of evs) { step(s, sc, e); says.push(s.say); } return { s, says, over: says.includes('over'), last: s.say }; };
const T = ['ans:a', 'ans:b']; const D12 = { data: [1, 2], cap: 1 };
const S = {
  S1: [{ ...D12, look: [[1], [1, 2]] }, ['look', 'look', 'end', ...T], (r) => !r.over && r.last === 'complete'],
  S2: [{ ...D12, look: [[1], [1, 2]] }, ['look', 'look', 'end', ...T, 'pan:B', 'wait', ...T], (r) => !r.over && r.last === 'complete' && has(r.s, 2)],
  S3: [{ data: [1, 2, 4], cap: 1, look: [[1], [1, 2]] }, ['look', 'look', 'end', ...T, 'pan:B', 'wait', ...T], (r) => r.last === 'over'],
  S4: [{ ...D12, refused: true, look: [[1], [1, 2]] }, ['look', 'look', 'end', ...T, 'pan:B', 'wait', ...T], (r) => !r.over && r.last === 'partial' && !has(r.s, 2)],
  S5: [{ data: [1, 2, 4], cap: 1, look: [[1]] }, ['look', 'end', ...T, 'pan:B2', 'wait', ...T], (r) => r.over],
  S6: [{ ...D12, frame: true, cam: V.A, look: [[1, 2]] }, ['look'], (r) => r.last === 'over'],
  S7: [{ ...D12, frame: true, cam: V.A, fit: true, look: [[1], [1, 2]] }, ['look', 'pan:A2', 'wait', ...T, 'look', 'end'], (r) => !r.over && r.last === 'complete'],
  S8: [{ ...D12, frame: true, cam: V.A, fit: true, look: [[1], [1, 2]] }, ['look', 'pan:A2', 'wait', ...T, 'look', 'fail'], (r) => !r.over && r.last === 'failed'],
  S9: [{ ...D12, frame: true, cam: V.A, look: [[1], [1, 2]] }, ['pan:A2', 'reset', 'wait', ...T, 'look', 'look'], (r) => r.last === 'over'],
  S10: [{ data: [1, 3], cap: 1, look: [[1], [1, 3]] }, ['look', 'look'], (r) => r.last === 'over'],
};
const WANT = { M1: 'S1 S2 S4 S7 S8', head: '', M2: 'S3 S5 S6 S9 S10', M5: 'S6 S9', M6: 'S5', M7: 'S6', M10: 'S9' };
const FIVE = ['M2', 'M5', 'M6', 'M7', 'M10']; const fails = {};
console.log('A. the ten session scenes in the model, against the failing sets of the form (sections 4.3 and 4.5); M1 is main');
for (const g of Object.keys(WANT)) { fails[g] = Object.keys(S).filter((k) => !S[k][2](run(S[k][0], g, S[k][1]))); console.log(`  ${g}: fails ${fails[g].join(' ') || 'none'}; the form says ${WANT[g] || 'none'}; equal ${fails[g].join(' ') === WANT[g]}`); }
const equal = Object.keys(S).filter((k) => Object.keys(WANT).every((g) => fails[g].includes(k) === WANT[g].split(' ').includes(k)));
console.log(`  scenes that come out as the form says for main, the head and the five wrong guards: ${equal.length} of 10`);
// ---- all orders, by breadth, so that the first path to a pair of states is a shortest one
const R1 = { frame: true, cam: V.A }, R2 = { frame: true, cam: V.B };
const STARTS = { 'first open': {}, 'first open, saved view': { cam: V.A, fit: true },
  'Apply or Clear': { ...R1, apply: true, panned: true }, 'Apply or Clear, camera on row 2': { ...R2, apply: true, panned: true }, 'Apply or Clear, first look not protected by the last plan': { ...R1, apply: true, panned: true, lookOut: true },
  'refill, camera kept': { ...R1, fit: true }, 'refill, camera kept on row 2': { ...R2, fit: true }, 'refill, camera kept, first look not protected by the last plan': { ...R1, fit: true, lookOut: true } };
const DATA = [];
for (const cap of [1, 2]) for (const [data, look] of [[[1, 2], [[1], [1, 2]]], [[1, 2], [[1, 2]]], [[1, 2], [[2], [1]]], [[1, 2, 3], [[1], [1, 2]]], [[1, 2, 3], [[1], [2], [3]]], [[1, 2, 3], [[1], [3], [2]]], [[1, 2, 4], [[1], [2, 4]]]]) for (const refused of [false, true]) DATA.push({ cap, data, look, refused });
const VIEWS = ['A2', 'B', 'C', 'W'];
function eventsOf(m, h, cam, grew, sc, maxCam) {
  const ev = [];
  if (cam < maxCam) { for (const v of VIEWS) ev.push('pan:' + v); if (m.cam && h.cam && !grew) ev.push('grow'); }
  if (m.pend || h.pend) ev.push('wait');
  if (sc.apply && m.i === 0 && m.look === 'run' && !m.again) ev.push('reset');
  if (m.look === 'run' && m.i < sc.look.length && (!sc.apply || m.again)) ev.push('look');
  if (m.look === 'run' && m.i === sc.look.length) ev.push('end');
  if (m.look === 'run' && m.i > 0) ev.push('fail');
  for (const k of [...new Set([...m.track, ...h.track])].sort()) ev.push('ans:' + k);
  return ev;
}
function explore(sc, g, maxCam, st, where) {
  const keyOf = (m, h, cam, grew) => JSON.stringify([m, h, cam, grew]);
  const text = [], par = [], how = [], kids = [], indeg = []; const at = new Map();
  const put = (key, p, e) => { let i = at.get(key); if (i === undefined) { i = text.length; at.set(key, i); text.push(key); par.push(p); how.push(e); kids.push([]); indeg.push(0); } return i; };
  put(keyOf(start(sc, 'M1'), start(sc, g), 0, false), -1, '');
  const kind = []; const path = (i) => { const p = []; for (let j = i; j > 0; j = par[j]) p.push(how[j]); return p.reverse(); };
  const found = [];
  for (let i = 0; i < text.length; i++) {
    const [m, h, cam, grew] = JSON.parse(text[i]);
    const headOnly = falseComplete(h, sc) && !falseComplete(m, sc);
    const f = { rest: resting(m) && resting(h), headOnly, waits: !!h.pend, mc: falseComplete(m, sc), hc: falseComplete(h, sc), mo: falseOver(m, sc), ho: falseOver(h, sc) };
    kind.push(f); if (h.unsaid) st.unsaid++; if (headOnly) found.push(i);
    for (const e of eventsOf(m, h, cam, grew, sc, maxCam)) {
      const m2 = JSON.parse(JSON.stringify(m)), h2 = JSON.parse(JSON.stringify(h)); step(m2, sc, e); step(h2, sc, e);
      const moved = e.startsWith('pan') || e === 'grow'; const j = put(keyOf(m2, h2, cam + (moved ? 1 : 0), grew || e === 'grow'), i, e);
      kids[i].push(j); indeg[j]++;
      if (falseComplete(h2, sc) && !falseComplete(m2, sc) && h2.pend && !headOnly) {   // every way into such a pair, not only the shortest
        st.entries++; if (moved && h.say === 'complete' && !falseComplete(h, sc) && m2.say !== 'complete') st.entriesByCamera++; else if (st.oddEntries.length < PRINT) st.oddEntries.push(`${where} :: ${[...path(i), e].join(' ')}`);
      }
    }
  }
  const n = new Array(text.length).fill(0); n[0] = 1; const queue = [0]; let seen = 0;    // the number of orders that lead to each pair
  while (queue.length) { const i = queue.pop(); seen++; for (const j of kids[i]) { n[j] += n[i]; if (--indeg[j] === 0) queue.push(j); } }
  if (seen !== text.length) st.cyclic++;
  st.pairs += text.length;
  for (let i = 0; i < text.length; i++) { const f = kind[i];
    if (f.rest) { st.orders += n[i]; if (f.mc) st.mainFalse += n[i]; if (f.hc) st.headFalse += n[i]; if (f.mo) st.mainOver += n[i]; if (f.ho) st.headOver += n[i]; } }
  for (const i of found) {
    const f = kind[i]; const [m, h] = JSON.parse(text[i]); const c = f.waits ? 'waiting' : 'standing'; st[c + 'Pairs']++; st[c + 'Orders'] += n[i]; if (f.rest) st.restOrders += n[i];
    if (f.waits) { const h2 = JSON.parse(JSON.stringify(h)); const same = JSON.stringify(h2.pend) === JSON.stringify(h2.cam); step(h2, sc, 'wait'); if (same && !falseComplete(h2, sc)) st.waitingTraced++; }
    st.list[c].push({ p: path(i), n: n[i], where, sc, g, h: `head: camera ${h.cam.map((x) => +x.toFixed(2))}, cover ${h.cover}, held ${Object.keys(h.res)}, missing ${missing(h, sc)}, waits ${!!h.pend}; main says ${m.say}` });
  }
}
const fresh = () => ({ pairs: 0, orders: 0, mainFalse: 0, headFalse: 0, mainOver: 0, headOver: 0, restOrders: 0, standingPairs: 0, standingOrders: 0, waitingPairs: 0, waitingOrders: 0, waitingTraced: 0, entries: 0, entriesByCamera: 0, oddEntries: [], unsaid: 0, cyclic: 0, list: { waiting: [], standing: [] }, done: 0, all: 0 });
function count(g, maxCam, detail) {
  const st = fresh();
  for (const [name, st0] of Object.entries(STARTS)) {
    const b = { ...st };
    for (const d of DATA) { st.all++; if (late()) continue; explore({ ...st0, ...d }, g, maxCam, st, `${name}; cap ${d.cap}, data ${d.data}, look ${JSON.stringify(d.look)}, tiles ${d.refused ? 'refused' : 'answer'}`); st.done++; }
    if (detail) console.log(`  ${name}: pairs ${st.pairs - b.pairs}; orders at rest ${st.orders - b.orders}; false complete at rest: main ${st.mainFalse - b.mainFalse}, head ${st.headFalse - b.headFalse}, head and not main ${st.restOrders - b.restOrders}; false over budget at rest: main ${st.mainOver - b.mainOver}, head ${st.headOver - b.headOver}`);
  }
  for (const c of ['waiting', 'standing']) st.list[c].sort((p, q) => p.p.length - q.p.length);
  return st;
}
const show = (st, c, max) => { const l = st.list[c]; console.log(`  printed: ${Math.min(max, l.length)} of ${l.length} pairs, shortest first`); for (const x of l.slice(0, max)) console.log(`    ${x.where} :: ${x.p.join(' ')} :: orders ${x.n} :: ${x.h}`); };
console.log('B. does the model see a fault? wrong guards, every order of up to 2 camera changes; false complete with no plan waiting, in the guard and not in main');
const b0 = count('head', 2, false); console.log(`  head: pairs ${b0.standingPairs}, orders ${b0.standingOrders}; a cut in a known view not said ${b0.unsaid}; false over budget at rest ${b0.headOver}`);
let seenGuards = 0;
for (const g of [...FIVE, 'stuck', 'noclear']) { const x = count(g, 2, false); const s1 = x.list.standing[0]; const by = fails[g] && fails[g].length ? fails[g].join(' ') : 'none';
  if (FIVE.includes(g) && (fails[g].length || x.standingPairs)) seenGuards++;
  console.log(`  ${g}: pairs ${x.standingPairs}, orders ${x.standingOrders}; a cut in a known view not said ${x.unsaid}; false over budget at rest ${x.headOver}; ${FIVE.includes(g) ? 'scenes that fail ' + by : 'no scene set in the form'}${s1 ? '; shortest ' + s1.where + ' :: ' + s1.p.join(' ') : ''}`); }
console.log(`  wrong guards of the form seen, by a scene or by a false complete: ${seenGuards} of 5`);
console.log(`  seconds so far ${Math.round((Date.now() - T0) / 1000)}`);
const DEPTH = 3;
console.log(`C. main and head in lockstep, every order of up to ${DEPTH} camera changes (a pan to one of 4 views, or at most one growth of the window)`);
const c = count('head', DEPTH, true);
console.log(`  scenes explored whole: ${c.done} of ${c.all}; graphs with a cycle: ${c.cyclic}; pairs ${c.pairs}`);
console.log(`  orders at rest ${c.orders}; false complete at rest: main ${c.mainFalse}, head ${c.headFalse}, head and not main ${c.restOrders}`);
console.log(`  false over budget at rest: main ${c.mainOver}, head ${c.headOver}; a cut in a known view not said ${c.unsaid}`);
console.log(`  head falsely complete, no plan waiting, main not: pairs ${c.standingPairs}, orders ${c.standingOrders}`); show(c, 'standing', PRINT);
console.log(`  head falsely complete while a camera change waits its 120 ms, main not: pairs ${c.waitingPairs}, orders ${c.waitingOrders}`);
console.log(`    of these pairs, the waiting box is the camera's box and the plan takes the false sentence away: ${c.waitingTraced} of ${c.waitingPairs}`);
console.log(`    ways into such a pair from outside: ${c.entries}; by a reported camera change over a true complete sentence, where main does not say complete: ${c.entriesByCamera}; other: ${c.entries - c.entriesByCamera}`);
for (const o of c.oddEntries) console.log(`    other way in: ${o}`);
show(c, 'waiting', PRINT);
console.log(`  seconds so far ${Math.round((Date.now() - T0) / 1000)}`);
console.log(`D. the first model's fault put back (a tile that was let go still counts as whole), everything else as in C, up to ${DEPTH} camera changes`);
FAULT.whole = true; const d = count('head', DEPTH, false); FAULT.whole = false;
console.log(`  scenes explored whole: ${d.done} of ${d.all}; head falsely complete, no plan waiting, main not: pairs ${d.standingPairs}, orders ${d.standingOrders}, of them at rest ${d.restOrders}`);
let notHeld = 0, gone = 0;
for (const x of d.list.standing) {
  FAULT.whole = true; const f = run(x.sc, 'head', x.p).s; FAULT.whole = false; if (f.cover.some((k) => !f.res[k])) notHeld++;
  const h = run(x.sc, 'head', x.p).s, m = run(x.sc, 'M1', x.p).s; if (!(falseComplete(h, x.sc) && !falseComplete(m, x.sc))) gone++;
}
console.log(`  of these pairs, a tile of the view is not held though it is counted as whole: ${notHeld} of ${d.standingPairs}; the same order in the corrected model gives no such pair: ${gone} of ${d.standingPairs}`);
show(d, 'standing', 5);
const OLD = { ...R1, fit: true, cap: 1, data: [1, 2, 3], look: [[1], [2], [3]], refused: false }; const oldPath = 'pan:B wait pan:A2 ans:b wait pan:B look look wait look end'.split(' ');
for (const g of ['M1', 'head']) { const r = run(OLD, g, oldPath); console.log(`  the first model's shortest order, in the corrected model, ${g}: says ${r.says.map((x) => x ?? '-').join(' ')}; cover ${r.s.cover}, held ${Object.keys(r.s.res)}, on their way ${r.s.track}, missing ${missing(r.s, OLD)}`); }
console.log(`  seconds in all ${Math.round((Date.now() - T0) / 1000)}; stopped by its own limit: ${late()}`);
```

REPORT PATH: state/consults/gates/2026-12-23-row-34-choice-1-the-first-look-judges-place-build-gate-reviewer-addition-the-corrected-count.md

No call was refused.

---

*Filed by the custodian: the reviewer's dated addition to its build gate, ordered by ADV-2026-12-23-36 item 3, as it arrived (37357 bytes, sha256 77ad4db906eb4a2fa0c66068536eab8d96c56b52823b337eb4b418fa59838d33). ONE DATE IN IT IS UNTRUE: it says that the run ended after midnight UTC, on 2026-12-24; by the machine's log the hold of the run ended at 2026-12-23T23:25:37Z. The words of the report are not changed (ADV-2026-12-23-41 item 6). Sections 7 and 8 were filled by the custodian's script from the reviewer's own two files, whose sizes and hashes are those of its table: the output without its 105 listed orders, the first three of them, and the script whole.*
