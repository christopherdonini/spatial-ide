VERDICT: PASS WITH NOTES — P-B at its share: blocks true 14 of 15; pairs 11, blocking 3; sentences left untrue 3; the drain on main as the paper says yes; mutations that reach 4 of 4; the note's clauses true 23 of 24, new words for 1; the human's draft named no; posture (a) changes nothing (b) changes nothing (c) changes nothing — main @ 46ec6f02cf45cbc915685c0e1b14e96249f94c84

REPORT PATH: state/consults/gates/2026-12-22-covering-piece-p-b-the-share-blocks-and-the-note-narrow-read-reviewer.md

**The one thing that must be in the amendment (Evidence).** The timed cell of K14 does not reach the share. On BA the render budget is met before the share, so the statement is cut by the budget and cancelled, and the cost of the drain is not measured. N1, N2 and N3 mend it together. The verdict holds with those three in the amendment; without them this is a FAIL on Evidence. There is no Correctness finding.

# 1. The blocks

Each OLD stands once in the form and no two overlap. The line for each comparison is in the script output below.

| Block | True, whole, in step |
|---|---|
| K1 | yes |
| K2 | yes. C1 and C6 beside it need N7, N8 |
| K3 | yes. No `bigint \| null` is left in the form |
| K4 | yes. §2.5's log lines need a clause: N9 |
| K5 | yes. §5's gap on a loss at a limit becomes untrue: N6 |
| K6 | yes |
| K7 | yes |
| K8 | yes. The old name of S6 is nowhere else in the form |
| K9 | yes |
| K10 | yes. S6 was already its test |
| K11 | yes. 32 mutation rows then stand in §4 |
| K12 | yes. It does not name the rows past the row limit: N5 |
| K13 | yes. The table holds 32 rows and §6 says 32 |
| K14 | **no.** BA is not read past the share: N1 to N3 |
| K15 | yes |

**Sentences left untrue that no block changes: three.**
1. P3, "BA ends on the new reading with the limit fact: its rows pass the share." It was untrue before the blocks too (N1).
2. §5, "a loss after the limit was reached is not asked for again; the limit fact already stands;". After a Cancel or a failure past the share the statement is asked for again (N6).
3. §2.10, on where the note's words come from. ADV-48 item 4 has moved that (N11).

**Why BA does not reach the share.** This is arithmetic from the generator in `engine/src/fixture.rs` (`SplitMix64`, `parcel`, `ring`), not a measurement.
- BA is S with every box broken and its geometry sound: 100,000 polygons, average 100 vertices.
- The first look's 10,000 rows hold 1,050,154 vertices, and they are protected while their extent meets the view (`handleViewportChange`, its extra protected keys).
- 949,846 vertices are then left under `MAX_RESIDENT_VERTICES`. The share is 1,000,000.
- The budget is passed at row 19,097 and the share would be passed at row 19,577. §2.5 tests `overBudget` first, so the state is `cut-by-budget` and the stream is cancelled.
- This cell is also the only planned run that would take the drain through the real transport, because S6 mocks `startStream`. Checklist item 8 asks for that run.

For the advisor, without a pair: Q4 uses BA too. There the statement is asked again after each plan of the camera trace, so those frame times are not taken at rest. That is a fair worst case if the results file says so.

**Counts.**
- Mutations: 32, in step.
- Tests: no name is added. S6 is renamed.
- Files and lines: §7's sums stay below its ceilings by the paper's estimate (467 of 520, 2,040 of 2,200, 42 of 46). N2 adds one small generator in a file already listed. I counted no lines of code that does not exist.
- Holds: one shared hold, unchanged.

# 2. The new behaviour against main

| Question | Answer | Symbol |
|---|---|---|
| Does a sink that drops a batch still draw the stream to its end? | yes | `startStream` (`streaming/adapterWs.ts`) calls `opts.sink.onBatch`, then grants credit, whatever the sink did. It stops only if the sink throws. `drive` (`adapter_ws.rs`) needs credit for a batch and none for a terminal |
| Is that batch decoded? | no | Arrow decoding is only in `pushTileBatch` (`WorkingCanvas.tsx`). `FrameDecoder` still frames it, and may copy it |
| A Cancel past the share | reaches it, once built | On main `relinquishFill` cancels the tiles and the look, by `skpCancel` and the ticket registry's `cancel`. `cancelUnplacedRows` is P-B's to build. Cancel is offered because the state stays `running` |
| A failure past the share | reads as a failed load, asked again after the next plan | `PumpItem::Failed` ends the stream with its own terminal and needs no credit. `failed` is by K5 |
| A new plan | the statement goes on; no second ask | `onCameraChange` cancels tracked tiles only, and the statement is not one. `isUnplacedRowsDue` is false while `running` (form) |
| A new filter | the stream is cancelled, late batches dropped | `reissueUnrestricted` calls `cancelUnplacedRows` (form); the sink's stream, generation and attempt test |
| A closed file | the stream is cancelled | the session's `stop()`; the kernel's `cancel_all_for_dataset` |
| How long does the lease stand? | until `produce` returns; it is given back before any terminal is sent | the producer's closure in `engine/src/stream.rs` |
| Who can be refused by it? | see below | `MAX_STREAM_CONNECTIONS` 4, refused and not queued |

**Who can be refused.** With three tiles running: the Table, an export, a publish, or the first look of an Apply. The form does not name a fifth: a tile of a further camera change, while the streams that change cancelled still hold their leases. `TileViewportStreamManager` asks for it once more (`requeuedTiles`) and then drops it (`onTileDropped`). The longer lease widens that window (N10).

**From the forms only.** The counted terminal, `atShare`, `answered` and `cancelUnplacedRows` do not exist on main.

# 3. S6, the mutations and the timed cell

All of this is prediction.
- **S6** reaches the share, the dropped later batch, the absent cancel, the count of 2 with the limit fact, the silent later plan, the Cancel and the failure. It cannot reach credit or the socket, because the transport is mocked.
- **M11** turns S6 red at "No cancel is sent".
- **M31** turns S6 red: the small row fits under the share and is drawn.
- **M32** turns S6 red: `more` is false, so the limit fact is absent.
- **The timed cell** does not reach the share as K14 words it. With N1 to N3 it does.

By a search of the test names in `adapterWs.test.ts`, no test there pins that credit is given after a sink returns early. The new cell of N3 covers it through the shipped path, so I ask for no test.

# 4. The note

Clause numbers are those of part 13 of the joined list's narrow read. I read the note as in ADV-45, with the paper's new end of clause 9 and its new paragraph on the share.

| Clause | True | Place |
|---|---|---|
| 1 to 7 | yes | F1; §2.2, §2.3, §2.5 |
| 8, the loss is recorded on the key | **no, in one case** | K4: a row in a batch dropped past the share never reaches `addBatch`, so nothing is recorded |
| 9, with "unless it has ended at a limit" | yes | `isUnplacedRowsDue`, *Lost* in §2.5, K1, K5 |
| 10, at most the share, half the ceiling | yes | §2.3, §7 |
| 11, cut at a whole row; the rest read to its end, neither decoded nor held | yes | §2.3, K4 |
| 12, once that end has come, not asked again in that generation | yes | §2.4, K5 |
| 13, the count where above zero, and the limit; not after a Cancel | yes | §2.6 and its order |
| 13, after a Cancel or a failure before that end, asked again once the next plan's tiles have ended | yes | §2.4, K9 |
| 14, a declared limit; a new filter starts again | yes | §2.5 |
| 15, 16, what it costs a tile | yes | §5; only held rows count |
| 17, not settled while asked for or running | yes, now past the share too | K6 |
| 18, what the complete sentence needs | yes | §2.5, §2.6 |
| 19 to 22, a cut by the render budget | yes | §2.4, §2.5, §5 |
| 23, class 1, no wire change, no claim | yes, by the forms | §7. I did not read ADR-038 |
| 24, what reopens it | yes | §8, C8 |

**Clause 8.** The case has no effect for the user, because the statement has then ended at a limit, or is due anyway. My words, for the advisor's fence, for that clause and the end of its sentence:

```
if that tile is let go, the loss is recorded on the key as on any protected tile, unless the row came after a cut, and the statement is asked again after the next plan that finds the row still missing, unless it has ended at a limit.
```

# 5. The waiting line and the draft for the human

With the blocks alone:
- §5 names the three endings and the known count hidden after a later Cancel.
- Nothing names the rows past the row limit as part of what the human decides.
- The waiting line in §9 lists none of the cases.

N4 and N5 supply this. ADV-48 item 5 orders it, so I ask for both in the same amendment. They are record findings and do not block.

# 6. Posture

- (a) docs/09: changes nothing. No new input, grant, socket or secret. I did not read docs/09 for this; I answer from the change itself.
- (b) the data plane's admission of a consumer: changes nothing. A stream already admitted runs longer. I did not read ADR-019 or ADR-020.
- (c) what the page may call: changes nothing beyond P-A's one member.

# The pairs

None of these sentences is the human's wording.

**N1** — §5, prediction P3. BLOCKING
OLD
```
- P3. BA ends on the new reading with the limit fact: its rows pass the share.
```
NEW
```
- P3. BA ends on the over-budget reading: the first look's rows are held already, and the render budget then leaves less than the share. `unplaced-share.parquet` ends on the new reading with the limit fact: its rows pass the share.
```

**N2** — §3, the fixtures. BLOCKING
OLD
```
| BA, S and P of the trial | made again by the filed probe, accepted only when their sha256 equal the trial report's | §6 |
```
NEW
```
| BA, S and P of the trial | made again by the filed probe, accepted only when their sha256 equal the trial report's | §6 |
| `unplaced-share.parquet` | made by a third ignored generator beside the two of the end-to-end files: 100,000 polygons with the writer and the settings of S, but `avg_vertices` 40, and the smallest x of every box NaN, as in BA. By the writer's arithmetic the first look's rows hold 419,885 vertices, and the share is passed near row 34,000, before the render budget | count 0; no row limit; the limit fact, from the share |
```

**N3** — §6, Q2 as K14 gives it. BLOCKING
OLD
```
| Q2 stable view | S, P; BA | open, to the first sentence at rest; S and P head against base; BA at the head alone, where the statement is read past the share to its end | head's p95 is above base's by more than 150 ms on S or 600 ms on P; BA has no stop and is reported |
```
NEW
```
| Q2 stable view | S, P; `unplaced-share.parquet` | open, to the first sentence at rest; S and P head against base; the third file at the head alone, where the statement is read past the share to its end. A trial of it counts only where the limit fact stands at that rest and no over-budget sentence was sent | head's p95 is above base's by more than 150 ms on S or 600 ms on P; the third file has no stop and is reported |
```

**N4** — §9, the waiting line on the human's answer. NOT BLOCKING
OLD
```
put to them in the one draft named below. Nothing is appended to ADR-034
```
NEW
```
put to them in the one draft named below: the three endings in which the count is lost and not shown (a cut by the render budget, a Cancel, a failure), each with the sentence the user then sees; a count already known that is not shown after a later Cancel until the next reading at rest; and the rows past P-A's row limit, which are never read and so neither refused nor counted (ADV-2026-12-22-48 item 5). Nothing is appended to ADR-034
```

**N5** — §5, the gaps, after K12's first item. NOT BLOCKING
OLD
```
The exception is the human's to make, not the advisor's (ADV-2026-12-22-42 item 1);
```
NEW
```
The exception is the human's to make, not the advisor's (ADV-2026-12-22-42 item 1);
- past P-A's row limit no further row is read, so a row there that the decoder would refuse is neither refused nor counted; the count is of the rows read, and the limit fact stands beside it;
```

**N6** — §5, the gap on a loss at a limit. NOT BLOCKING
OLD
```
- a loss after the limit was reached is not asked for again; the limit fact already stands;
```
NEW
```
- once the statement has ended with a limit reached, a row lost from the map is not asked for again, whenever it was lost; the limit fact stands;
```

**N7** — §1, C1. NOT BLOCKING
OLD
```
every unplaced row the statement returned within the share and the render budget is drawn
```
NEW
```
every unplaced row the statement returned before a cut at the share or at the render budget is drawn
```

**N8** — §1, C6. NOT BLOCKING
OLD
```
the count, where it is known, and the limit fact stand in every reading at rest
```
NEW
```
the count, where it is above zero, and the limit fact, where a limit was reached, stand in every reading at rest
```

**N9** — §2.5, the log lines. NOT BLOCKING
OLD
```
They state facts of the stream only.
```
NEW
```
They state facts of the stream only: at the share, that the stream goes on and that its later batches are not decoded.
```

**N10** — §5, the gap on the four connections. NOT BLOCKING
OLD
```
the Table or an export may then be refused by name, and so may the first look of an Apply pressed at that moment.
```
NEW
```
the Table or an export may then be refused by name; a tile of a further camera change may be refused while the streams that change cancelled still hold theirs (it is asked for at most once more, and then the view ends on the sentence for areas not loaded); and so may the first look of an Apply pressed at that moment.
```

**N11** — §2.10. NOT BLOCKING
OLD
```
ruled as a fence before the merge request from the architect's report with the joined list.
```
NEW
```
ruled again as a fence before the merge request, from the architect's paper on the share and the narrow read of it (ADV-2026-12-22-48 item 4).
```

# My scripts and their output

**`D:/wt-data/pbshare-1222/join.mjs`**, whole. Its arguments are the form, the paper, `pairs.md` (the pairs above) and the folder.

~~~~
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const [formPath, paperPath, pairsPath, outPath] = process.argv.slice(2);
const read = (p) => readFileSync(p, "utf8");
const count = (text, part) => text.split(part).length - 1;
const facts = (s) => Buffer.byteLength(s) + " bytes, sha256 " + createHash("sha256").update(s).digest("hex");
const blocks = (text, letter) => {
  const re = new RegExp("\\*\\*(" + letter + "\\d+)\\*\\*[^\\n]*\\n(?:OLD|)[^\\n]*\\n?```\\n([\\s\\S]*?)\\n```\\nNEW\\n```\\n([\\s\\S]*?)\\n```", "g");
  return [...text.matchAll(re)].map((m) => ({ id: m[1], old: m[2], neu: m[3] }));
};
const form = read(formPath);
const kBlocks = blocks(read(paperPath), "K");
const nPairs = blocks(read(pairsPath), "N");
console.log("form: " + facts(form));
console.log("CR bytes in the form: " + count(form, "\r"));
console.log("blocks found: " + kBlocks.length + "; pairs found: " + nPairs.length);
const spans = [];
let ok = true;
for (const b of kBlocks) {
  const n = count(form, b.old);
  if (n !== 1) ok = false;
  const at = form.indexOf(b.old);
  spans.push([at, at + b.old.length, b.id]);
  console.log(b.id + ": OLD stands " + n + " time(s) in the form: " + (n === 1 ? "PASS" : "FAIL"));
}
spans.sort((a, b) => a[0] - b[0]);
let touch = 0;
for (let i = 1; i < spans.length; i++) if (spans[i][0] < spans[i - 1][1]) touch++;
console.log("blocks whose OLD texts overlap: " + touch + ": " + (touch === 0 ? "PASS" : "FAIL"));
let text = form;
for (const b of kBlocks) text = text.replace(b.old, () => b.neu);
console.log("form with the fifteen blocks: " + facts(text));
for (const b of kBlocks) console.log(b.id + ": NEW stands " + count(text, b.neu) + " time(s) after all blocks: " + (count(text, b.neu) === 1 ? "PASS" : "FAIL"));
const joined = text;
for (const p of nPairs) {
  const n = count(joined, p.old);
  if (n !== 1) ok = false;
  console.log(p.id + ": OLD stands " + n + " time(s) in the form with the blocks: " + (n === 1 ? "PASS" : "FAIL"));
  text = text.replace(p.old, () => p.neu);
}
for (const p of nPairs) console.log(p.id + ": NEW stands " + count(text, p.neu) + " time(s) at the end: " + (count(text, p.neu) === 1 ? "PASS" : "FAIL"));
console.log("form with the blocks and the pairs: " + facts(text));
const rows = (t, re) => t.split("\n").filter((l) => re.test(l)).length;
console.log("mutation rows, before and after: " + rows(form, /^\| M\d+ \|/) + ", " + rows(text, /^\| M\d+ \|/));
console.log("the count of mutations as section 6 says it: " + (text.match(/the (\d+) mutations/) || [])[1]);
for (const [name, re] of [["bigint | null", /bigint \| null/], ["no count is known", /no count is known/], ["stopped at the share", /stopped at the share/], ["cancelled at the share", /cancelled at the share/], ["stops the stream", /stops the stream/]]) {
  console.log("lines left that hold \"" + name + "\": " + text.split("\n").filter((l) => re.test(l)).length);
}
writeFileSync(outPath + "/form-with-blocks.md", joined);
writeFileSync(outPath + "/form-with-blocks-and-pairs.md", text);
console.log("every OLD once: " + (ok ? "PASS" : "FAIL"));
~~~~

Output, whole:

~~~~
form: 41900 bytes, sha256 bbe27d0b25aa89ebe9bf0f0c4cfdc9a7d33274cb566b90f40620652e32de6aa2
CR bytes in the form: 0
blocks found: 15; pairs found: 11
K1: OLD stands 1 time(s) in the form: PASS
K2: OLD stands 1 time(s) in the form: PASS
K3: OLD stands 1 time(s) in the form: PASS
K4: OLD stands 1 time(s) in the form: PASS
K5: OLD stands 1 time(s) in the form: PASS
K6: OLD stands 1 time(s) in the form: PASS
K7: OLD stands 1 time(s) in the form: PASS
K8: OLD stands 1 time(s) in the form: PASS
K9: OLD stands 1 time(s) in the form: PASS
K10: OLD stands 1 time(s) in the form: PASS
K11: OLD stands 1 time(s) in the form: PASS
K12: OLD stands 1 time(s) in the form: PASS
K13: OLD stands 1 time(s) in the form: PASS
K14: OLD stands 1 time(s) in the form: PASS
K15: OLD stands 1 time(s) in the form: PASS
blocks whose OLD texts overlap: 0: PASS
form with the fifteen blocks: 43641 bytes, sha256 0d8a28b815e0c4b00af27c6354f5988f3435650822520d91cd5648de58f62a52
K1: NEW stands 1 time(s) after all blocks: PASS
K2: NEW stands 1 time(s) after all blocks: PASS
K3: NEW stands 1 time(s) after all blocks: PASS
K4: NEW stands 1 time(s) after all blocks: PASS
K5: NEW stands 1 time(s) after all blocks: PASS
K6: NEW stands 1 time(s) after all blocks: PASS
K7: NEW stands 1 time(s) after all blocks: PASS
K8: NEW stands 1 time(s) after all blocks: PASS
K9: NEW stands 1 time(s) after all blocks: PASS
K10: NEW stands 1 time(s) after all blocks: PASS
K11: NEW stands 1 time(s) after all blocks: PASS
K12: NEW stands 1 time(s) after all blocks: PASS
K13: NEW stands 1 time(s) after all blocks: PASS
K14: NEW stands 1 time(s) after all blocks: PASS
K15: NEW stands 1 time(s) after all blocks: PASS
N1: OLD stands 1 time(s) in the form with the blocks: PASS
N2: OLD stands 1 time(s) in the form with the blocks: PASS
N3: OLD stands 1 time(s) in the form with the blocks: PASS
N4: OLD stands 1 time(s) in the form with the blocks: PASS
N5: OLD stands 1 time(s) in the form with the blocks: PASS
N6: OLD stands 1 time(s) in the form with the blocks: PASS
N7: OLD stands 1 time(s) in the form with the blocks: PASS
N8: OLD stands 1 time(s) in the form with the blocks: PASS
N9: OLD stands 1 time(s) in the form with the blocks: PASS
N10: OLD stands 1 time(s) in the form with the blocks: PASS
N11: OLD stands 1 time(s) in the form with the blocks: PASS
N1: NEW stands 1 time(s) at the end: PASS
N2: NEW stands 1 time(s) at the end: PASS
N3: NEW stands 1 time(s) at the end: PASS
N4: NEW stands 1 time(s) at the end: PASS
N5: NEW stands 1 time(s) at the end: PASS
N6: NEW stands 1 time(s) at the end: PASS
N7: NEW stands 1 time(s) at the end: PASS
N8: NEW stands 1 time(s) at the end: PASS
N9: NEW stands 1 time(s) at the end: PASS
N10: NEW stands 1 time(s) at the end: PASS
N11: NEW stands 1 time(s) at the end: PASS
form with the blocks and the pairs: 45363 bytes, sha256 d6eafc14ac7b2c672bee95d4e8341f681917ab5c0638a43dac0b2c631741ec82
mutation rows, before and after: 30, 32
the count of mutations as section 6 says it: 32
lines left that hold "bigint | null": 0
lines left that hold "no count is known": 0
lines left that hold "stopped at the share": 0
lines left that hold "cancelled at the share": 1
lines left that hold "stops the stream": 0
every OLD once: PASS
~~~~

The one line left with "cancelled at the share" is M11's own row, as K10 gives it.

**`D:/wt-data/pbshare-1222/ba-vertices.mjs`**, whole. `ba40-vertices.mjs` is the same file with `AVG = 40`.

~~~~
// Port of engine/src/fixture.rs: SplitMix64, parcel's vertex count, ring's draws. Arithmetic from the code, no measurement.
const M = (1n << 64n) - 1n;
let s = 0x5EED205600000007n;
function next() {
  s = (s + 0x9E3779B97F4A7C15n) & M;
  let z = s;
  z = ((z ^ (z >> 30n)) * 0xBF58476D1CE4E5B9n) & M;
  z = ((z ^ (z >> 27n)) * 0x94D049BB133111EBn) & M;
  return z ^ (z >> 31n);
}
const FEATURES = 100000, AVG = 100, HOLE = 7, CEILING = 2000000, SHARE = 1000000, LOOK = 10000;
const spread = Math.max(2, Math.floor(AVG / 2));
let total = 0, look = 0, atBudgetRow = -1, atShareRow = -1, afterLook = 0;
for (let id = 0; id < FEATURES; id++) {
  const n = Math.max(4, AVG - spread + Number(next() % BigInt(2 * spread + 1)));
  // ring(n) draws once a point and returns n points, its closing repeat included
  for (let i = 0; i < n - 1; i++) next();
  let v = n;
  if (id % HOLE === 0) {
    const m = Math.max(4, Math.floor(n / 3));
    for (let i = 0; i < m - 1; i++) next();
    v += m;
  }
  total += v;
  if (id < LOOK) look += v;
  else {
    if (atBudgetRow < 0 && look + afterLook + v > CEILING) atBudgetRow = id;
    if (atShareRow < 0 && afterLook + v > SHARE) atShareRow = id;
    afterLook += v;
  }
}
console.log("vertices of BA, all rows:", total);
console.log("vertices of the first look's 10,000 rows:", look);
console.log("room left under the render budget:", CEILING - look, "; the share:", SHARE);
console.log("first row past the render budget:", atBudgetRow, "; first row past the share:", atShareRow);
console.log("render budget met before the share:", atBudgetRow < atShareRow ? "yes" : "no");
~~~~

Output for BA (average 100), then for the file of N2 (average 40; its first label still says BA):

~~~~
vertices of BA, all rows: 10465165
vertices of the first look's 10,000 rows: 1050154
room left under the render budget: 949846 ; the share: 1000000
first row past the render budget: 19097 ; first row past the share: 19577
render budget met before the share: yes

vertices of BA, all rows: 4182359
vertices of the first look's 10,000 rows: 419885
room left under the render budget: 1580115 ; the share: 1000000
first row past the render budget: 47876 ; first row past the share: 33989
render budget met before the share: no
~~~~

# Files read

All under `D:/wt/read-main-46ec6f02` except `D:/wt-data/pbshare-1222/adv-48.md`.
- **Whole:** adv-48.md; the architect's paper; the form of P-B; ADV-40, ADV-42, ADV-45 in `state/directives/`; in `frontends/shell/src/`: `streaming/adapterWs.ts`, `streaming/wire.ts`, `streaming/transport.ts`, `canvas/tileIngest.ts`, `canvas/limits.ts`, `residency/candidateArmSession.realIngest.test.tsx`; `protocol/data-plane/src/pump.rs`.
- **In part, shell:** `residency/candidateArmSession.ts`, `residency/residencyStatus.ts`, `canvas/WorkingCanvas.tsx`, `canvas/tileResidentSet.ts`, `canvas/tileGridConstants.ts`, `streaming/tileViewportStreamManager.ts`, `streaming/adapterWs.test.ts`, `App.tsx`, `testUtils/attributeBatchIpc.ts`, `table/tableSource.ts`.
- **In part, engine, kernel and data plane:** `protocol/data-plane/src/adapter_ws.rs` and `server.rs`; `engine/src/stream.rs`, `pool.rs`, `fixture.rs`; `kernel/src/lib.rs`, `kernel/src/skp.rs`, `kernel/README.md`.
- **In part, documents:** P-A's form; the form of row 34's choice 1; ADV-30 and ADV-35; ADR-004, ADR-010, ADR-028, ADR-034; docs/08; the trial's report and probe file; the narrow read of the joined list; the first lines of the four earlier gate reports of P-B; one vertex record in the block (iii) read of 2026-12-06.
- **Folders searched:** `frontends/shell/src/streaming`, `frontends/shell/src/testUtils`, and single files named above.

# Not read

ADR-019, ADR-020, ADR-033, ADR-038; docs/09; KNOWN-LIMITATIONS; ADR-028's Amendment 1 and its gate sections; the joined list itself; the bodies of the other tests. P-A's and P-B's code does not exist on main.

# Departures

- The first line ends with the branch and commit, which my definition asks for and the brief's form does not have.
- One read named a path that does not exist, `state/directives/none`. It returned nothing and changed nothing.
- Two reads printed more than the tool shows. I narrowed them and ran them again, and did not open the saved copies.
- `ba40-vertices.mjs` was made from the first script by one replacement, not written anew.
- I wrote six files, all in `D:/wt-data/pbshare-1222`: `ba-vertices.mjs`, `ba40-vertices.mjs`, `pairs.md`, `join.mjs`, `form-with-blocks.md`, `form-with-blocks-and-pairs.md`.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's narrow read of ADV-2026-12-22-48 item 3, as it arrived, its lines without the two-space indent the message frame adds (25372 bytes, sha256 68724c1bfcf101476592900483af1a9a376243c81dd431faa0f37957c93ecee5). Its verdict holds with N1, N2 and N3 in the amendment; the custodian put all eleven pairs and all fifteen blocks into Amendment 1 of the form, with the advisor's word.*
