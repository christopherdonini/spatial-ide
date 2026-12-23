CHECK 3 COMPLETED AT e732a01f3: yes; false complete sentences at the head 0 in 0 configurations of 11 (ten and the random walks); asked again without a camera change 0; a failed tile in view never asked for again 0 found by the code, but 465 alarms (417 and 48), which I trace to two more faults of my script; latch raised by a failure 0; controls that break as they must 7 of 7; the verdict of the build gate stands
REPORT PATH: state/consults/gates/2026-12-22-a-failed-tile-stream-lead-a-build-gate-reviewer-check-3-completed.md

Reviewed: `cut/a-failed-tile-is-asked-for-again @ e732a01f3745b90fb7506275912922562088e291`.

**Read these first**
- The head run exited 1, on 607 alarms of two kinds. None is a complete sentence, an ask without a camera change, or a latch.
- 465 come from two further faults of my script, which I did not correct: you allowed two corrections and no third script. The log prints one order per kind and configuration, so the rest are classified by reading the code, not one by one.
- 142 are real behaviour of the session, older than this piece: a failure sentence while every row is there (E-3 below). It does not block.
- Two of the ten configurations stopped at the limit of 150,000 states and were not searched whole.

# The diff, r-04-model.mjs to r-17-model.mjs, whole

r-04 is unchanged (sha256 0d28dc8b…). r-17: sha256 9b690e85191757f8de379616a1708202f308a5d0776c6060e0451d4805be5375. Lines 117 to 166 (the ghost's `beginPlan` in 147 apart) and 256 are correction 1, with `w.look` in 78; 74, 147, 177, 205 and 226 are correction 2.

```
74c74
<     g: { failed: new Set(), failedSincePlan: new Set(), cut: new Set(), cutSincePlan: false, asks: {}, exhausted: {}, relinquished: false, lookFailed: false }, askedNow: [], exhaustedNow: [] };
---
>     g: { failed: new Set(), failedSincePlan: new Set(), cut: new Set(), cutSincePlan: false, cutAtPlan: [], asks: {}, exhausted: {}, relinquished: false, lookFailed: false }, askedNow: [], exhaustedNow: [] };
78c78
<     if (bbox === null) { const handle = `s${w.nextId++}`; w.streams.push({ handle, tile: "look", filter, sent: 0, sink: null, dead: false }); return Promise.resolve({ stream: handle }); }
---
>     if (bbox === null) { const handle = `s${w.nextId++}`; w.look = handle; w.streams.push({ handle, tile: "look", filter, sent: 0, sink: null, dead: false }); return Promise.resolve({ stream: handle }); }
117c117
< const streamOf = (w, tile) => w.streams.find((s) => s.tile === tile && !s.dead && s.sink);
---
> const streamOf = (w, handle) => w.streams.find((s) => s.handle === handle && !s.dead && s.sink);
124,125c124,125
<     if (s.sent < BATCHES[s.tile].length) out.push(["deliver", s.tile]); else out.push(["end", s.tile]);
<     if (w.left.fails > 0) out.push(["fail", s.tile]);
---
>     if (s.sent < BATCHES[s.tile].length) out.push(["deliver", s.handle, s.tile]); else out.push(["end", s.handle, s.tile]);
>     if (w.left.fails > 0) out.push(["fail", s.handle, s.tile]);
131c131
<   if (w.left.cancels > 0 && (w.session.manager.trackedTileCount > 0 || streamOf(w, "look"))) out.push(["cancel", ""]);
---
>   if (w.left.cancels > 0 && (w.session.manager.trackedTileCount > 0 || w.streams.some((s) => s.tile === "look" && !s.dead && s.sink))) out.push(["cancel", ""]);
147c147
<   const beginPlan = () => { planStep = true; w.g.asks = {}; w.g.exhausted = {}; w.g.failedSincePlan = new Set(); w.g.cutSincePlan = false; w.g.relinquished = false; };
---
>   const beginPlan = () => { planStep = true; w.g.asks = {}; w.g.exhausted = {}; w.g.failedSincePlan = new Set(); w.g.cutSincePlan = false; w.g.relinquished = false; w.g.cutAtPlan = COVER[w.pending ?? w.cam].filter((t) => w.g.cut.has(t)); };
164,166c164,166
<     if (kind === "fail") { w.left.fails -= 1; if (arg === "look") w.g.lookFailed = true; else { w.g.failed.add(arg); w.g.failedSincePlan.add(arg); } }
<     else { w.g.failed.delete(arg); w.g.failedSincePlan.delete(arg); }
<     if (kind === "end" && arg === "look" && w.pending === null && !w.g.relinquished) { beginPlan(); w.planned = w.cam; }
---
>     if (kind === "fail") { w.left.fails -= 1; if (s.tile === "look") w.g.lookFailed = true; else { w.g.failed.add(s.tile); w.g.failedSincePlan.add(s.tile); } }
>     else { w.g.failed.delete(s.tile); w.g.failedSincePlan.delete(s.tile); }
>     if (kind === "end" && s.handle === w.look && w.pending === null && !w.g.relinquished) { beginPlan(); w.planned = w.cam; }
177c177
<     w.g = { failed: new Set(), failedSincePlan: new Set(), cut: new Set(), cutSincePlan: false, asks: {}, exhausted: {}, relinquished: false, lookFailed: false };
---
>     w.g = { failed: new Set(), failedSincePlan: new Set(), cut: new Set(), cutSincePlan: false, cutAtPlan: [], asks: {}, exhausted: {}, relinquished: false, lookFailed: false };
205c205
<   if (m.overBudget && !w.g.cutSincePlan && !cover.some((t) => w.g.cut.has(t)) && w.set.totalResidentVertices <= w.cfg.cap) bad.push("latch-raised-with-no-cut-and-no-stop");
---
>   if (m.overBudget && !w.g.cutSincePlan && w.g.cutAtPlan.length === 0 && !cover.some((t) => w.g.cut.has(t)) && w.set.totalResidentVertices <= w.cfg.cap) bad.push("latch-raised-with-no-cut-and-no-stop");
226c226
<     [...w.g.failed].sort(), [...w.g.failedSincePlan].sort(), [...w.g.cut].sort(), w.g.cutSincePlan, w.g.asks, w.g.exhausted, w.g.relinquished, w.g.lookFailed]);
---
>     [...w.g.failed].sort(), [...w.g.failedSincePlan].sort(), [...w.g.cut].sort(), w.g.cutSincePlan, w.g.cutAtPlan, w.g.asks, w.g.exhausted, w.g.relinquished, w.g.lookFailed]);
256c256
<         for (let i = 0; i < 40; i++) { const s = c.streams.find((t) => t.sink && !t.dead); if (!s) break; await act(c, [s.sent < BATCHES[s.tile].length ? "deliver" : "end", s.tile], {}); }
---
>         for (let i = 0; i < 40; i++) { const s = c.streams.find((t) => t.sink && !t.dead); if (!s) break; await act(c, [s.sent < BATCHES[s.tile].length ? "deliver" : "end", s.handle, s.tile], {}); }
```

# Controls

`node r-17-model.mjs controls`, in a hold, exit 0; each variant stopped at about 40,000 states.

| Variant | Complete with a row missing | Latch alarm | Other alarms |
|---|---|---|---|
| head | 0 | 0 | none |
| base | 3,524 | 375 | 9 tenths of the rest: complete over a failed tile 7,079; not asked for 7,079; failure sentence while filling 999; with all loaded 147 |
| M1 | 1,925 | 595 | complete over a failed tile 3,862; not asked for 3,490 |
| M3 | 572 | 0 | complete over a failed tile 1,162 |
| M4 | 0 | 16,008 | none |
| M11 | 0 | 207 | asked with no camera change 3,972; twice in one 9,710; no failure sentence at rest 56 |
| M12 | 0 | 586 | none |
| M13 | 0 | 0 | failure sentence while filling 2,223; with all loaded 143 |

The model now tells M12 from the head. M12's printed order: T or V fails, is asked again, is stopped by a Cancel, and the next plan raises the latch. This closes E-2 of my first report: the head's earlier latch alarms were my instrument's.

# The head

`node r-17-model.mjs head`, in a hold, about 8 minutes, exit 1.

| Configuration | States | Whole | Alarms |
|---|---|---|---|
| three camera changes, one failure, roomy | 33,995 | yes | 0 |
| two, two failures, roomy | 149,000 | yes | 0 |
| two, two failures, one Cancel, roomy | 150,000 | **no** | 0 |
| two, two failures, one refusal, roomy | 84,926 | yes | 0 |
| two, one failure, a new filter, roomy | 43,491 | yes | 417 + 142 |
| three, one failure, cap 19 | 55,699 | yes | 0 |
| two, two failures, one Cancel, cap 19 | 80,905 | yes | 0 |
| two, two failures, cap 24 | 150,000 | **no** | 0 |
| one stream at a time, cap 19 | 4,154 | yes | 0 |
| one stream at a time, no queue | 1,260 | yes | 0 |
| random walks, 3,000 seeds | 180,000 steps | – | 48 |

A failed tile in view was held back, as the note for ADR-028 allows, by the over-budget flag 2,701 times (cap 24) and 859 times (walks), and by the queue's limit 39 times (no queue).

# The orders that raised an alarm

**1. "failed-tile-in-view-not-asked-for", 417, new filter. My script's fault.**
```
deliver s1 look | end s1 look | deliver s2 7:7 | end s2 7:7 | deliver s3 7:8 | deliver s3 7:8 | end s3 7:8 | deliver s4 7:9 | deliver s4 7:9 | end s4 7:9 | reissue  | deliver s5 look | pan S2 | fire ok | fail s7 7:9 | end s5 look
```
The view was planned before the new look ended, so the session rightly makes no plan at the look's end. My script counts one there and expects an ask. No camera change came after the failure. For the other 416, by reading: at a real plan here nothing can hold the tile back (no Cancel, a roomy cap, a queue of 512), so `onCameraChange` asks for it.

**2. The same alarm, 48, random walks. My script's fault.** Seed 85, its last twelve steps:
```
deliver s6 7:7 | fail s6 7:7 | hard 0 | fire ok | pan ALL | fire ok | grant 0 | pan S2 | fire ok | pan ALL | deliver s7 7:8 | fire ok
```
This seed has one stream and one queue place. 7:8 holds the stream, so one of the two other tiles does not fit and is cut off by the queue's limit. My script allows for that only when the queue is 0. The form's C2 and the note name this limit. Any of the 48 not of this shape must be of shape 1, by the same reading.

**3. "failure-sentence-with-all-loaded", 142, new filter. Real, and older than the piece.**
```
deliver s1 look | end s1 look | deliver s2 7:7 | end s2 7:7 | deliver s3 7:8 | deliver s3 7:8 | end s3 7:8 | deliver s4 7:9 | deliver s4 7:9 | end s4 7:9 | reissue  | pan S | fire ok | deliver s6 7:8 | deliver s6 7:8 | end s6 7:8 | fail s5 look
```

# Finding

- **E-3 (Evidence, not blocking, not of this piece).** After a new filter, the user moves the map before the new first look ends; the view's tiles all load; then the look fails. The status says part of the view failed to load, though every row is there. The next camera change puts it right. The cause is the look's own entry in `failedCoveringTerminals`, which stands at BASE and is on no line this piece changes. It errs on the cautious side. I propose a node of its own, not a change here.

No clause of the note or of the item becomes untrue by it. E-1 and E-2 of my first report are closed, with the limits below. D-1 to D-6 stand.

# Limits of this check

- The two configurations not searched whole cover part of their orders only.
- A new filter together with a budget cut or a Cancel is met only in the walks.
- After a new filter my canvas glue drops the grid until the new look ends; the real canvas keeps it. In the walks at a tight cap, budget cuts in that short window are therefore not modelled faithfully.
- The counts are the model's, not the product's.

# Close

Two holds taken, two released; logs of 2,312 and 4,346 bytes. New files, all in `D:/wt-data/leada-gate-1222/r`: r-17-model.mjs, r-17-patch.pl (it made the copy), r-17-diff.txt, r-18-controls.log (sha256 d5cd757d…), r-19-head.log (47219f8f…), m-12 and m-13. The piece's tree was not touched: porcelain empty, `git diff --exit-code HEAD` exit 0. Floors: `/c above floor`, `/d above floor`. Nothing of mine still runs.

No call was refused.

---

*Custodian's filing note (2026-12-23): the second part of the reviewer's build gate of the repair of lead A, as it arrived (11027 bytes, sha256 b0459d541da712260c5267efe9ef6cc401c0540104ada6999911aa6f012dd005): its check 3, completed with a new script on the custodian's word (ADV-2026-12-18-19 item 4). It belongs to the gate already in the log and gets no row of its own. Its finding E-3 is older than the piece and is filed as a proposed node, with no grade.*
