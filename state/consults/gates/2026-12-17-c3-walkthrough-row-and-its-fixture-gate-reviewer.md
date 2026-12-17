GATE: PASS WITH NOTES — cut/c3-walkthrough-row-and-its-fixture @ 92e1342d54f4e37fde2f174c72e872358cc2bb2b; base 1be903fae87f5775be081485f8916b8ec40d0531; text fence equal; Rust fence equal but for the named rustfmt change; sentences 4 equal of 4; Watch equal; clauses 37 hold of 38; file unchanged; trial supports the row; fmt rc 0; clippy rc 0, warnings in the entry 0; quotes rc 0; cites rc 0; three rules touched none; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) confirmed: only the kernel's manual_walkthrough_fixtures test binary, in an ignored test

## Verdict, sorted by AUTONOMY §22

**Correctness:** no findings. Nothing blocks.

**Evidence:** no findings. Nothing blocks.

**Documentation:** one finding, D-1. It must be fixed before the merge. It does not block and needs no re-gate.
- **D-1, the commit message's account of the rustfmt change is not exact** (W-3). The message says rustfmt wrapped the tuple "into three lines, one element per line" (paraphrase of the body). What the bytes show (g-10 below):
  - one line of the fence became **four** lines: `(`, the `encode_polygon(...)` element, the `[xmin, ymin, xmax, ymax]` element, and `)`;
  - rustfmt also added a **trailing comma** after the second element, which the message does not name.
  - The change is rustfmt's own and is the only difference, so the code is in scope. Only the record's description is off.
  - The commit cannot be reworded without rewriting the branch. So the fix goes in the PR body. That touches how the record states the change, so it goes to the advisor first.
  - Proposed PR-body words (mine, not the human's): "rustfmt rewrote one line of the entry's rows closure, the tuple `(encode_polygon(std::slice::from_ref(ring)), [xmin, ymin, xmax, ymax])`, as four lines (`(`, one element per line, `)`) and added a trailing comma after the second element; nothing else in the fence changed."
  - Under the brief's rule, this byte (the comma) goes to the advisor with no change proposed to the code.

**Observations (not findings):**
- **The worker's append log is the pre-rustfmt state.** The worker's report gives `kernel head: lines=978 bytes=52200 sha256=445f…`. The commit's kernel file is 981 lines, 52247 bytes, sha256 5e913be05c30125d945d296aabed79d5a4cce19bb735a1934e979d486401a6a9. The report does say rustfmt ran after the append, so it is not untrue.
- **The trial could miss a very short status.** The tester's poll ran about every 100 ms (paraphrase of its report), so a status shown for less than one poll would not have been seen. That limits the trial, not the row's words. The human's sitting remains the Operator gate.

## Check 1: the commit
g-08-commit.txt. The author and committer line is omitted here because it names a person; the sign-off line is counted and not quoted.
```
1
92e1342d54f4e37fde2f174c72e872358cc2bb2b 1be903fae87f5775be081485f8916b8ec40d0531
23	0	frontends/shell/MANUAL-WALKTHROUGH.md
85	0	kernel/tests/manual_walkthrough_fixtures.rs
---msg---
chore: C-3's walkthrough row AL1 and its fixture entry generate_the_ten_large_rings_fixture (ADV-2026-12-17-50)

rustfmt wrapped the entry's tuple `(encode_polygon(std::slice::from_ref(ring)), [xmin, ymin, xmax, ymax])` in the rows closure into three lines, one element per line.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JeU7h98xrTorztiep3Zgmg

---signoff-count---
1
anc701=0
anc662=0
B_in_F=0
85f2124dd98ca69e8dc7d9f2dba454bc6e73eccc
1be903fae87f5775be081485f8916b8ec40d0531 docs: C-3's walkthrough row and its fixture, its five-line form (ADV-2026-12-17-50); prefix; ledger 1217zr
```
- **The commit:** one commit over B. The numstat names exactly the two files: 108 insertions and 0 deletions, under the ceiling of 120.
- **Ancestry:** B is the form's own adding commit, so the branch is cut "at or after this form's commit". 701addfd and 662b86bb are both ancestors of B.
- **Sign-off:** exactly one sign-off line, and no typed second one. Whether git added it or it was typed cannot be told from the object; it is the only one.
- **Subject:** `chore:` prefix, names the piece and the ruling.
- **Branch state:** HEAD = H and HEAD~1 = B. `git status --porcelain` printed nothing, both before and after my checks: no untracked line of any kind showed, not even under target/, node_modules, dist or e2e/out (they are ignored).

W-1, appending on main: correct. Both the form's Change line and ADV-2026-12-17-50 item 3 put the piece on main, not on E-1's branch. The draft's section 3 sentence is superseded by the ruling, so this is not a departure from the form. Part AK was the last Part at B (base lines 2269 AJ and 2298 AK; head adds AL at line 2322).

W-2, opening the output file: a process departure only, with no effect on evidence. My own foreground runs of verify-quotes and verify-cites at H re-establish both results (check 9).

W-3, the rustfmt description: the change is named, but its description is inexact. See D-1.

## Check 2: the two fences
g-09-fences.mjs:
```
// Gate check 2: compare the head's two files with B's files and the draft's two fences, by bytes.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
const R = "D:/wt/c3row";
const B = "1be903fae87f5775be081485f8916b8ec40d0531";
const H = "92e1342d54f4e37fde2f174c72e872358cc2bb2b";
const F = "85f2124dd98ca69e8dc7d9f2dba454bc6e73eccc";
const show = (rev, p) => execFileSync("git", ["-C", R, "show", `${rev}:${p}`], { maxBuffer: 1 << 28 });
const sha = (b) => createHash("sha256").update(b).digest("hex");
const nl = (b) => { let n = 0; for (const c of b) if (c === 10) n++; return n; };
const desc = (name, b) => console.log(`${name}: lines=${nl(b)} bytes=${b.length} sha256=${sha(b)}`);
const draft = show(F, "state/drafts/2026-12-17-c3-walkthrough-row-and-its-fixture-architect-draft.md");
const dl = draft.toString("utf8").split("\n");
function fence(word) {
  const open = "````" + word;
  const i = dl.indexOf(open);
  if (i < 0 || dl.indexOf(open, i + 1) >= 0) throw new Error("open fence not unique: " + word);
  let j = i + 1;
  while (j < dl.length && dl[j] !== "````") j++;
  if (j >= dl.length) throw new Error("no close fence: " + word);
  console.log(`${word} fence: draft lines ${i + 2} to ${j} (open at line ${i + 1}, close at line ${j + 1})`);
  return Buffer.from(dl.slice(i + 1, j).map((l) => l + "\n").join(""), "utf8");
}
const rustF = fence("rust");
const textF = fence("text");
desc("rust fence", rustF);
desc("text fence", textF);
let ok = true;
// walkthrough
const wB = show(B, "frontends/shell/MANUAL-WALKTHROUGH.md");
const wH = show(H, "frontends/shell/MANUAL-WALKTHROUGH.md");
desc("walkthrough B", wB);
desc("walkthrough H", wH);
const wExp = Buffer.concat([wB, textF]);
const wEq = wExp.equals(wH);
console.log(`walkthrough H equals B + text fence: ${wEq}; ends with newline: ${wH[wH.length - 1] === 10}`);
if (!wEq) ok = false;
const wBlock = wH.subarray(wB.length);
desc("walkthrough appended block", wBlock);
// kernel
const kB = show(B, "kernel/tests/manual_walkthrough_fixtures.rs");
const kH = show(H, "kernel/tests/manual_walkthrough_fixtures.rs");
desc("kernel B", kB);
desc("kernel H", kH);
const prefix = kH.subarray(0, kB.length).equals(kB);
console.log(`kernel B is a byte prefix of H: ${prefix}; H ends with newline: ${kH[kH.length - 1] === 10}`);
if (!prefix) ok = false;
const kBlock = kH.subarray(kB.length);
desc("kernel appended block", kBlock);
console.log(`kernel block equals rust fence: ${kBlock.equals(rustF)}`);
// line diff by common prefix and suffix
const a = rustF.toString("utf8").split("\n");
const b = kBlock.toString("utf8").split("\n");
let p = 0;
while (p < a.length && p < b.length && a[p] === b[p]) p++;
let s = 0;
while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
console.log(`common leading lines: ${p}; common trailing lines (incl. the empty piece after the last newline): ${s}`);
console.log("fence side, differing lines (block line numbers from 1):");
for (let k = p; k < a.length - s; k++) console.log(`  fence ${k + 1}: |${a[k]}|`);
console.log("head side, differing lines:");
for (let k = p; k < b.length - s; k++) console.log(`  head ${k + 1}: |${b[k]}|`);
// is the differing span exactly rustfmt's named change?
const expOld = ["            (encode_polygon(std::slice::from_ref(ring)), [xmin, ymin, xmax, ymax])"];
const expNew = [
  "            (",
  "                encode_polygon(std::slice::from_ref(ring)),",
  "                [xmin, ymin, xmax, ymax],",
  "            )",
];
const oldSpan = a.slice(p, a.length - s);
const newSpan = b.slice(p, b.length - s);
const isNamed = JSON.stringify(oldSpan) === JSON.stringify(expOld) && JSON.stringify(newSpan) === JSON.stringify(expNew);
console.log(`differing span is exactly the one-line tuple -> four-line tuple (with trailing comma): ${isNamed}`);
// tokens without whitespace and trailing comma
const norm = (x) => x.join("").replace(/\s+/g, "").replace(/,\)/g, ")");
console.log(`span equal after removing whitespace and the trailing comma: ${norm(oldSpan) === norm(newSpan)}`);
console.log(`counts: fence ${a.length - 1} lines, head block ${b.length - 1} lines, net ${b.length - a.length}`);
console.log(ok && isNamed ? "RESULT=OK" : "RESULT=DIFF");
process.exit(ok && isNamed ? 0 : 1);
```
g-10-fences.log (rc=0):
```
rust fence: draft lines 14 to 95 (open at line 13, close at line 96)
text fence: draft lines 176 to 198 (open at line 175, close at line 199)
rust fence: lines=82 bytes=3913 sha256=0543fade944e5de484d050cf23956cffbde6d878341529856fc5feebf790d109
text fence: lines=23 bytes=3871 sha256=b514801fe8beccf1a1254259c79b574b3d3e190d3e2e17e0d688be35704831ae
walkthrough B: lines=2320 bytes=423390 sha256=764a54eedda69c989be16fde30194780a2383fd4177e229c24dac8f4cb19310b
walkthrough H: lines=2343 bytes=427261 sha256=b9a0ff4a1a71f6b3ce45739c5a327f19e970ba88e4e6e79c3e8018403c6f9092
walkthrough H equals B + text fence: true; ends with newline: true
walkthrough appended block: lines=23 bytes=3871 sha256=b514801fe8beccf1a1254259c79b574b3d3e190d3e2e17e0d688be35704831ae
kernel B: lines=896 bytes=48287 sha256=cf6371221d485250254be17657dcc0f071b1b89f928f11f3e816815874b3e77b
kernel H: lines=981 bytes=52247 sha256=5e913be05c30125d945d296aabed79d5a4cce19bb735a1934e979d486401a6a9
kernel B is a byte prefix of H: true; H ends with newline: true
kernel appended block: lines=85 bytes=3960 sha256=7fa07b00cb49fb8d5669f0de28edb400abffc9c18be3230e806d4dac1829204d
kernel block equals rust fence: false
common leading lines: 62; common trailing lines (incl. the empty piece after the last newline): 20
fence side, differing lines (block line numbers from 1):
  fence 63: |            (encode_polygon(std::slice::from_ref(ring)), [xmin, ymin, xmax, ymax])|
head side, differing lines:
  head 63: |            (|
  head 64: |                encode_polygon(std::slice::from_ref(ring)),|
  head 65: |                [xmin, ymin, xmax, ymax],|
  head 66: |            )|
differing span is exactly the one-line tuple -> four-line tuple (with trailing comma): true
span equal after removing whitespace and the trailing comma: true
counts: fence 82 lines, head block 85 lines, net 3
```
- **Both fences:** the fence hashes equal the form's stated hashes.
- **Text fence:** equal byte for byte, and the file ends with a newline.
- **Rust fence:** equal but for one fence line (block line 63), which became four head lines (63 to 66). That is rustfmt's tuple wrap plus a trailing comma, and nothing else. The message names the wrap but says "three lines" and omits the comma (D-1).

## Checks 3 and 4: the status sentences and the Watch
g-12-sentences.mjs:
```
// Gate checks 3 and 4: the row's quoted status sentences against residencyStatusText's templates and
// constants at H, and the row's Watch sentence against C-3's form section 9 (as Amendment 1 item 13 amends it) at F.
import { execFileSync } from "node:child_process";
const R = "D:/wt/c3row";
const H = "92e1342d54f4e37fde2f174c72e872358cc2bb2b";
const F = "85f2124dd98ca69e8dc7d9f2dba454bc6e73eccc";
const show = (rev, p) => execFileSync("git", ["-C", R, "show", `${rev}:${p}`], { maxBuffer: 1 << 28 }).toString("utf8");
const walk = show(H, "frontends/shell/MANUAL-WALKTHROUGH.md").split("\n");
const rows = walk.filter((l) => l.startsWith("| AL1 |"));
if (rows.length !== 1) { console.log("AL1 rows found: " + rows.length); process.exit(2); }
const row = rows[0];
const src = show(H, "frontends/shell/src/residency/residencyStatus.ts");
// templates and constants, taken from the source text
function constVal(name) {
  const m = src.match(new RegExp("const " + name + " =\\s*\"([^\"]*)\";"));
  if (!m) throw new Error("no const " + name);
  return m[1];
}
function tmpl(startsWith) {
  const re = /`([^`]*)`/g; let m; const out = [];
  while ((m = re.exec(src))) if (m[1].startsWith(startsWith)) out.push(m[1]);
  if (out.length !== 1) throw new Error("template not unique: " + startsWith + " " + out.length);
  return out[0];
}
const T = {
  "residencyStatusText case candidate-within-budget (complete template)": tmpl("Showing all features in view. "),
  "residencyStatusText case candidate-over-budget, viewportTotal null (base template)": tmpl("Showing ${status.residentFeatureCount} features — parts"),
  "SETTLED_PARTIAL_WITHIN_BUDGET_TEXT": constVal("SETTLED_PARTIAL_WITHIN_BUDGET_TEXT"),
  "SETTLED_PARTIAL_FAILURE_TEXT": constVal("SETTLED_PARTIAL_FAILURE_TEXT"),
};
// italic quoted sentences in the row: *"..."*
const re = /\*"(.*?)"\*/g; let m; const quoted = [];
while ((m = re.exec(row))) quoted.push(m[1]);
console.log("sentences quoted in AL1: " + quoted.length);
let eq = 0;
for (const q of quoted) {
  // the row writes the count slot as `<N>`; the row says <N> is 10
  const rowText = q.replace(/`<N>`/g, "10");
  let hit = null;
  for (const [sym, t] of Object.entries(T)) {
    const tText = t.replace(/\$\{status\.residentFeatureCount\}/g, "10");
    if (tText === rowText) { hit = sym; break; }
  }
  console.log("row:     " + q);
  console.log("with 10: " + rowText);
  console.log("symbol:  " + (hit || "none"));
  console.log("verdict: " + (hit ? "equal" : "differ"));
  if (hit) eq++;
}
console.log(`sentences equal ${eq} of ${quoted.length}`);
// Watch
const wm = row.match(/\*\*Watch:\*\* (.*?) \*\*The finding:\*\*/);
const rowWatch = wm ? wm[1] : null;
const c3 = show(F, "governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md").split("\n");
const s9 = c3.indexOf("## §9 Gates");
const s10 = c3.indexOf("## §10 Amendments");
const wl = c3.slice(s9, s10).filter((l) => l.startsWith("  - Watch: "));
console.log("C-3 section 9 Watch lines: " + wl.length);
const formWatch = wl.length === 1 ? wl[0].slice("  - Watch: ".length) : null;
// does Amendment 1 item 13 touch the Watch? print its Old and New lines
const a13 = c3.findIndex((l) => l.startsWith("13. **§9, the operator row's bound**"));
const a14 = c3.findIndex((l) => l.startsWith("14. **"));
const a13text = c3.slice(a13, a14).join("\n");
console.log("item 13 mentions Watch: " + /Watch/.test(a13text));
console.log("row Watch:  " + rowWatch);
console.log("form Watch: " + formWatch);
console.log("Watch: " + (rowWatch !== null && rowWatch === formWatch ? "equal" : "differ"));
process.exit(eq === quoted.length && rowWatch === formWatch ? 0 : 1);
```
g-13-sentences.log (rc=0):
```
sentences quoted in AL1: 4
row:     Showing all features in view. `<N>` features loaded, including any outside the view.
with 10: Showing all features in view. 10 features loaded, including any outside the view.
symbol:  residencyStatusText case candidate-within-budget (complete template)
verdict: equal
row:     Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
with 10: Showing 10 features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.
symbol:  residencyStatusText case candidate-over-budget, viewportTotal null (base template)
verdict: equal
row:     Filling has finished for this view — some areas were not loaded; pan or zoom to load them.
with 10: Filling has finished for this view — some areas were not loaded; pan or zoom to load them.
symbol:  SETTLED_PARTIAL_WITHIN_BUDGET_TEXT
verdict: equal
row:     Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.
with 10: Filling has finished for this view, but part of this view failed to load; pan or zoom to retry.
symbol:  SETTLED_PARTIAL_FAILURE_TEXT
verdict: equal
sentences equal 4 of 4
C-3 section 9 Watch lines: 1
item 13 mentions Watch: false
row Watch:  the status line never says that parts of the view are not drawn, and every feature draws.
form Watch: the status line never says that parts of the view are not drawn, and every feature draws.
Watch: equal
```
- **The over-budget sentence's other form:** the `viewportTotal !== null` variant ("areas farthest from view are not drawn") cannot show. `emitResidencyStatus` in candidateArmSession.ts always passes `viewportTotal: null`, so the finding clause covers the only over-budget base that can show.
- **The Watch:** Amendment 1 item 13 amends only the row's bound (adds "and at most the whole budget"), not the Watch, so §9's Watch stands as written and the row's Watch equals it.

## Check 5: the clause tables, read at H by symbol
For section 2(b) (before the fix) I also took a narrow extra read (departure 1):
- `git diff --stat 84b31138 6ad12970` over tileIngest.ts, tileResidentSet.ts, candidateArmSession.ts, residencyStatus.ts and WorkingCanvas.tsx was empty;
- C-3's merge (first parent 6ad12970) changed only tileIngest.ts and tileResidentSet.ts (+5 lines, `ownerOf`), plus tests, in shell and engine sources;
- `git diff --stat 662b86bb H` over the six residency files was empty;
- tileIngest.ts at 84b31138: only the lines naming `projected`, `batch.totalVertices` and `trimBatchToVertexBudget`.

So every symbol the B clauses read is H's, except `ingestTileBatch`'s count and trim. This also settles the draft's departure 3 ("cannot say"): no commit between 84b31138 and 6ad12970 touched those five files.

| Clause | Symbol (at H unless named) | Verdict | Ground |
|---|---|---|---|
| H1 | `issueUntiledQuery` (`encodeDecU64(BigInt(UNTILED_FIRST_LOOK_ROW_LIMIT))`); `UNTILED_FIRST_LOOK_ROW_LIMIT` = 10_000 (tileGridConstants.ts); stream.rs cut-before-append, `target_for` ≤ `target_bytes`, `estimate_bytes` | holds | one row's estimate 3,800,012 is over any target, so every batch carries one row |
| H2 | `ingestTileBatch` (`incomingNew`, `projected`); `MAX_RESIDENT_VERTICES` 2_000_000 (limits.ts) | holds | the first look's ids are all new; the projection runs 190,000 to 1,900,000, ≤ 2,000,000, so the trim branch is never entered |
| H3 | `if (untiledRowsSeen >= UNTILED_FIRST_LOOK_ROW_LIMIT) canvas?.markTilePartial(INITIAL_TILE_KEY)` | holds | 10 < 10,000 |
| H4 | `pushTileBatch`: `if (!hasAutoFitRef.current && residentExtentRef.current) { hasAutoFitRef.current = true; fitToExtent(residentExtentRef.current, false) }` | holds | first batch = one row |
| H5 | `establishFrameFromExtent(latestUnionedExtent)` in the untiled `onTerminal`; `establishGridFrame` → `deriveTileGridFrame`; `level: deps.tileGridLevel ?? undefined` → `DEFAULT_TILE_GRID_LEVEL` "medium" | holds | with no DevTools level set |
| H6 | the open-first-look-fills-fit-view block, terms (i) to (viii), `handleViewportChange(box)` | holds | |
| H7 | `TileResidentSet.ownerOf` (`idOwner`) | holds | all ten ids are owned by `INITIAL_TILE_KEY` |
| H8 | `ingestTileBatch`, `addBatch` (`knownIds` → `duplicatesDropped`), `ingestAndMaybeEstablishFrame` | holds | `incomingNew` 0, no plan, `overBudget` false, no `setOverBudget(true)` |
| H9 | `emitResidencyStatus` settled-complete branch → `candidate-within-budget`, `settled: "complete"`; `residencyStatusText` | holds | |
| H10 | `fitToBounds` → `chooseFitTarget(fitAnchorRef.current)` (identity) → `fitToExtent(bbox, true)`; `LayersRow` `.zoom-to-layer` → `runAction("layer.zoomToLayer")` (StudioLayout.tsx) and App.tsx's `fitToBounds()` | holds | |
| H11 | `planTileEviction` returns `evict: []` when projected ≤ max; `ingestTileBatch` plans only when over | holds | |
| H12 | `setOverBudget(true)` in `ingestAndMaybeEstablishFrame` on `outcome.overBudget` | holds, with a note | `handleViewportChange` also writes `setOverBudget(!fits)`, and `fits` = `!plan.overBudget && !anyPartialInViewNow` (`applyTileViewportContext`). Here no tile is partial and the plan is not over, so `fits` is true and the flag stays false. The conclusion holds; the symbol column names one of two writers |
| B1–B6 | as H1–H6; the symbols are unchanged from 84b31138 to H but for `ingestTileBatch`'s count | holds | first-look rows are new under both counts |
| B7 | 84b31138 tileIngest.ts: `const projected = tileSet.totalResidentVertices + batch.totalVertices` | holds | 2,090,000 > 2,000,000 |
| B8 | `planTileEviction` (unchanged); `protectionSetFor`; `RESERVED_TILE_KEYS` | holds | only `INITIAL_TILE_KEY` is resident, reserved and protected while its extent meets the view |
| B9 | 84b31138: `trimBatchToVertexBudget(batch, remaining)` with no `isHeld` | holds | 190,000 > 100,000, so the prefix is empty, `trimmed` is true and `addBatch(…, true)` marks the tile partial |
| B10 | `setOverBudget(true, …)`; `emitResidencyStatus` (`viewportTotal: null`) | holds | count 10 from the first look |
| B10′ | `fillActivity`, `currentSettledState` | cannot say | the draft marks it so; it depends on run state |
| B11 | `applyTileViewportContext` (`anyPartialInView` → `fits` false); `hasHeadroom` (`< 0.9 × MAX_RESIDENT_VERTICES`) | holds | 1,900,000 is not < 1,800,000 |
| B12 | `INITIAL_TILE_KEY` protected; nothing admitted or evicted | holds | |
| R1 | 662b86bb is an ancestor of B (anc662=0) | holds | |
| R2 | `DEFAULT_TILE_GRID_LEVEL` "medium"; the manager's constructor fallback | holds | |
| R3 | `dir()` = `CARGO_MANIFEST_DIR` joined with `../target/fixtures/manual-walkthrough` | holds | the making printed that path |
| R4 | the entry: `ROWS` 10, `RING_POSITIONS` 190_000, centres `40.0 * (i % 5)` and `(i / 5)` | holds | |
| R5 | the entry's first assert, `MAX_RESIDENT_VERTICES` | holds | |
| R6 | H4 | holds | |
| R7 | radius 16, centre spacing 40 | holds, as "may" | |
| R8 | H9 and the template | holds | |
| R9 | `totalResidentFeatures`; `addBatch` drops held ids | holds | |
| R10 | `LayersRow` in regionParts.tsx, button text "Zoom to layer" | holds | |
| R11 | H10, `fitAnchorRef` union | holds | |
| R12 | H10 | holds | |
| R13 | H12 | holds | |
| R14 | H11 | holds | |
| R15 | `candidate-over-budget` base, `viewportTotal: null` | holds | |
| R16 | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | holds | |
| R17 | `SETTLED_PARTIAL_FAILURE_TEXT` | holds | |
| R18 | generic | holds | |

37 hold of 38; one (B10′) cannot say, as the draft itself marks it. N1 to N3 are not clauses and stay unwritten (ADV-2026-12-17-50 item 5).

The entry's doc comment (in the fence) I also read against the code, and every figure holds: `MAX_RESIDENT_VERTICES` 2,000,000 in limits.ts; `UNTILED_FIRST_LOOK_ROW_LIMIT` 10,000; `estimate_bytes(1, 190000)` = 3,040,000 + 8 + 760,004 = 3,800,012 < `MAX_BATCH_BYTES` 4 × 1024 × 1024; `decodeBatch` adds `points.length` per ring; `encode_polygon` writes every point.

## Check 6: the figures
From the making's report, as filed at F (paraphrase, figures as given):
- rows from the footer 10;
- row groups 1;
- columns: the schema elements `id` (INT64), `bbox` with `xmin`, `ymin`, `xmax`, `ymax` (DOUBLE), and `geometry` (BYTE_ARRAY); six column chunks;
- `geo`: version 1.1.0, primary_column geometry, encoding WKB, geometry_types ["Polygon"], covering bbox → `bbox.xmin`/`ymin`/`xmax`/`ymax`, geo bbox absent, crs present (PROJJSON CH1903+ / LV95, EPSG 2056);
- the entry printed "10 features, 1900000 vertices, 22973718 bytes".

The total of vertices, 1,900,000, was not taken from the file. It is the entry's own sum of the rings it built, as the entry printed it (ADV-2026-12-17-51 item 1). The making's report says the same.

The file is still the one made. g-16-file.txt (rc=0):
```
stat -c %s: 22973718
c3b8e9d9d02b858f20bce97dff39273d326794b3109d0082cf07acb8f3bd7a37 *D:/wt/c3row/target/fixtures/manual-walkthrough/ten-large-rings.parquet
rc=0
```
This equals the making's report (22973718 bytes, sha256 c3b8e9d9…a37). ADV-51 item 3's conditions are met: 10 rows and 1,900,000 printed.

## Check 7: the trial
- **Expected, the open:** one round shape; the within-budget sentence with 10 at the open's end. Supported. No neighbour edges were seen, which "may show" allows.
- **Expected, Zoom to layer:** ten shapes in two rows of five; the same sentence with 10. Supported.
- **Watch:** 0 not-drawn lines and 10 shapes drawn. Supported.
- **The finding and recorded cases 1 to 3:** none seen. `openPath` was admitted.
- **The interim state:** `.residency-status` was absent after the click. That is the code's designed mid-fill state: `emitResidencyStatus` emits `candidate-fill-progress` (status null) when a standing complete claim goes stale, and stays silent until `settled-complete` ("absence is honest"). The row claims the sentence only "when features stop appearing" and never claims a continuous status. The Watch is not breached by an absent line. N2 ("What, if anything, the status line shows while features appear") is deliberately unwritten, and ADV-50 item 5 keeps the row's words unchanged for the trial. **No change to the row's words is called for**, so nothing goes to the advisor on this point.

## Check 8: the format check and clippy
Each ran in its hold's one background call, and its exit code is its log's last line, which I read before going on. That is the reading taken in place of a foreground run.

g-17-fmt.log, whole:
```
rc=0
```
g-20-clippy.log, last 3 lines:
```
warning: `spatial-kernel` (bin "publish-bundle" test) generated 1 warning (run `cargo clippy --fix --bin "publish-bundle" -p spatial-kernel --tests -- ` to apply 1 suggestion)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 1m 03s
rc=0
```
(The elapsed time is cargo's own output, not a claim of mine.)

There are 12 distinct warnings. **None is in kernel/tests/manual_walkthrough_fixtures.rs** (the count of that file's name in the log is 0). Each, by lint, file and item; I wrote the locations as "line N" because the raw lines carry path-colon-digit forms (g-22 and g-23):

| Lint | File | Item |
|---|---|---|
| manual_range_contains | renderer/src/canonical.rs, line 303 | the `mag` range test |
| doc_lazy_continuation | renderer/src/style.rs, line 10 | module doc |
| enum_variant_names | engine/src/app_dirs.rs, line 39 | variant `MacOs` |
| type_complexity | engine/src/dataset.rs, line 2269 | a `Result<(u64, u64, Option<i128>, Option<i128>, u64)>` return |
| ptr_arg | kernel/src/permission/boundary.rs, line 536 | `manifest_hash` |
| needless_borrow | kernel/src/publish/mod.rs, line 856 | `write_partition` call |
| type_complexity | kernel/src/skp.rs, line 277 | a `Result<(Box<dyn BatchSource>, Arc<dyn SourceCancel>), String>` return |
| type_complexity | kernel/src/skp.rs, line 1085 | field `open_retry_trace` |
| type_complexity | kernel/src/lib.rs, line 439 | the same return type |
| type_complexity | kernel/src/lib.rs, line 514 | the same return type |
| needless_borrows_for_generic_args | kernel/tests/partitioned_refusal_offers_no_declaration.rs, line 53 | `write_geoparquet` call |
| manual_is_multiple_of | kernel/src/bin/publish-bundle.rs, line 149 | `index % 20 == 0` |

All are in files the diff does not touch. The test target compiled under clippy with no warning in the entry.

## Check 9: the checks that read files
- **verify-quotes:** called in the foreground; the tool moved it to the background after 180 s. I waited for its notice and read only my own log, g-21-quotes.log. Last two lines:
```
verify:quotes PASS — 400 checked, 368 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 984 ruling cites resolved, 0 ruling-cite errors.
rc=0
```
- **verify-cites:** run in the foreground with the 600000 ms limit. g-25-cites.log, last two lines:
```
verify:cites PASS — every rooted (in-tree) path:line reference across 5727 file(s) resolves. (308 loose reference(s) advised above.)
rc=0
```

## Check 10: the three rules
g-18-rules.mjs:
```
// Gate check 10: the form's three rule lines against lines 20 to 22 of the human's filed message at F.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
const R = "D:/wt/c3row";
const F = "85f2124dd98ca69e8dc7d9f2dba454bc6e73eccc";
const show = (p) => execFileSync("git", ["-C", R, "show", `${F}:${p}`], { maxBuffer: 1 << 26 }).toString("utf8");
const sha = (s) => createHash("sha256").update(Buffer.from(s, "utf8")).digest("hex");
const msg = show("state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md").split("\n");
const src = msg.slice(19, 22).map((l) => l + "\n").join("");
const form = show("governance/forms/frontends/C3-WALKTHROUGH-ROW-AND-ITS-FIXTURE-PREREGISTRATION.md").split("\n");
const open = form.indexOf("```text");
const close = form.indexOf("```", open + 1);
const fence = form.slice(open + 1, close).map((l) => l + "\n").join("");
console.log("message lines 20-22 sha256: " + sha(src) + " bytes " + Buffer.byteLength(src));
console.log("form fence sha256:          " + sha(fence) + " bytes " + Buffer.byteLength(fence) + " (form lines " + (open + 2) + " to " + close + ")");
console.log("form states sha256:         9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9");
const eq = src === fence;
console.log("equal byte for byte: " + eq + "; hash as stated: " + (sha(src) === "9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9"));
process.exit(eq ? 0 : 1);
```
g-19-rules.log (rc=0):
```
message lines 20-22 sha256: 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 bytes 191
form fence sha256:          9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 bytes 191 (form lines 36 to 38)
form states sha256:         9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9
equal byte for byte: true; hash as stated: true
```
- **Rule 1** (an operation names its records beside its button): not touched. No operation or button is added; the diff is a test entry and walkthrough text.
- **Rule 2** (scrolling never changes a closed control): not touched. No shell code is in the diff.
- **Rule 3** (opening a tool never moves the map): not touched. The row uses Zoom to layer, an explicit move, and no code changes.

## Check 11: posture
- **(a) docs/09:** changes nothing. The diff holds no product code, no grant or capability, no socket, no telemetry and no admission path (docs/09 read by headings: Posture, Capability grants, Threats, Local listening sockets, Predicate admission, Telemetry, To be specified).
- **(b) ADR-019 and ADR-020, the data plane's consumer admission:** changes nothing. No protocol/, engine/ or kernel src file is in the diff.
- **(c) the page's calls:** changes nothing. The diff names no `capabilities/` file, no command and no file under frontends/shell/src or src-tauri.
- **(d) integration binaries:** confirmed. kernel/tests/manual_walkthrough_fixtures.rs is an auto-discovered cargo integration-test target (kernel/Cargo.toml has no `[[test]]` entry naming it). The change reaches only that test binary, in a test under `#[ignore]`, and no product binary.

## Hold notes, last lines
m-g1-hold.txt (fmt):
```
MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:56416 also=bash.exe:20180 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:56416 affinity=FF (cores 0-7)
```
m-g2-hold.txt (clippy):
```
MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:65160 also=bash.exe:46356 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:65160 affinity=FF (cores 0-7)
```
No exit code from 96 to 99.

## df
Before the first hold:
```
Filesystem     1M-blocks   Used Available Use% Mounted on
D:                476923 300432    176492  63% /d
C:                486679 388338     98342  80% /c
```
After the last hold (g-24-df-after.txt):
```
Filesystem     1M-blocks   Used Available Use% Mounted on
D:                476923 300845    176079  64% /d
C:                486679 388345     98335  80% /c
rc=0
```
Both floors held. HEAD was still H afterwards and the porcelain was empty.

## Files read, with the part read
All are git objects read through D:/wt/c3row.

**At F:**
- the form, whole;
- the architect's draft, whole;
- ADV-2026-12-17-47, -50 and -51, whole;
- ADV-2026-12-17-39, whole (item 4 used);
- the human's message, lines 20 to 22 (by script);
- the worker's report, the making's report and the trial report, whole;
- C-3's form: §9 (its lines 323 to 339), Amendment 1 items 13 to 15 (its lines 473 to 500), and its heading list.

**At H:**
- residencyStatus.ts, lines 410 to 507 and the symbol list;
- tileIngest.ts, whole;
- tileResidentSet.ts, lines 108 to 287 and 440 to 532, plus grep hits;
- candidateArmSession.ts, lines 200 to 229, 740 to 917, 952 to 981, 1140 to 1219 and 1252 to 1551, plus grep hits;
- WorkingCanvas.tsx, lines 1620 to 1649 and 1745 to 1960, a grep of 1432 to 1475, plus grep hits;
- tileViewportStreamManager.ts, lines 420 to 519;
- tileGridConstants.ts, limits.ts and tileGrid.ts: grep hits for the constants;
- decodeBatch.ts, lines 284 to 304, plus grep;
- regionParts.tsx and extent.ts: grep hits;
- stream.rs, lines 1995 to 2040, 2290 to 2330, 2470 to 2500, and `target_for`;
- wkb.rs: `encode_polygon` and `read_ring`;
- manual_walkthrough_fixtures.rs: `dir()`;
- git grep over frontends/shell/src for `onZoomToLayer=` and `fitToBounds()`;
- docs/09: headings and lines 3 to 22;
- kernel/Cargo.toml: grep only;
- MANUAL-WALKTHROUGH.md: Part headings at B and H, and the AL1 row by script.

**Elsewhere:**
- at 84b31138: tileIngest.ts, grep lines only;
- git diff --stat over the ranges named in check 5;
- the made fixture: stat and sha256 only;
- the two verify scripts: their root-finding lines;
- my own files in D:/wt-data/c3row-1217/g.

Paths needed and not given: none.

## Departures from this brief
1. **The extra read at 84b31138.** Outside the brief's "code at H", I made the narrow read and the diff --stat runs named in check 5, to judge the section 2(b) clauses against the code they describe.
2. **verify-quotes went to the background.** It was called in the foreground and the tool moved it after 180 s. I waited for its notice and read only my own log.
3. **A note named like a hold note.** I wrote D:/wt-data/c3row-1217/g/m-g3-wait.txt, a one-line note that verify-quotes was pending. It is not a hold.
4. **The author name in my own log.** g-08-commit.txt holds the commit's author and committer name, because my git format printed it. That line is left out of this report.

REPORT PATH: state/consults/gates/2026-12-17-c3-walkthrough-row-and-its-fixture-gate-reviewer.md

No call was refused.
