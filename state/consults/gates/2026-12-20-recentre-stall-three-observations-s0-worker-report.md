RECENTRE S0: DONE at B 0be3140da1a8eab3caac9aadf6767b2ecc41a463; heads ancestors yes; listed code differs from bf7528f2 at B no; lockfile pin 9.3.9 yes; npm ci exit 0; installed 9.3.9 yes; amendment drafted yes; a finding touches a prediction, value, ceiling, test or mutation no

(Two points the custodian should read before filing the draft are in "Departures and readings", items 1 and 2: the template's class 1 is defined as post-result, and the candidate arm's diff count differs from §0.3's.)

## Step 1: checks (w-01-before.txt, whole)
```
# w-01 before; 2026-12-20T17:09:45Z
## rev-parse HEAD
0be3140da1a8eab3caac9aadf6767b2ecc41a463
exit=0
## status --porcelain
exit=0
## is-ancestor 806ad30843269f8012ec1d89f0224703a8078ad7
exit=0
## is-ancestor 639a96cc25873c99d606b4d75541bd8f3de37543
exit=0
## is-ancestor e4116cadbedcd6916dd38bab2681592909a85e4a
exit=0
## is-ancestor 4b17d9daea35d89040058d23c9594ca81050445f
exit=0
## is-ancestor bf7528f214974d6293da11b30d9b004b423b6328
exit=0
## floor
/c above floor
/d above floor
exit=0
```
Floor check again at the step 2/3 boundary (w-03-floor.txt) and after (w-06-after.txt): `/c above floor`, `/d above floor` each time. `git status --porcelain` after npm ci and at the end: empty (exit 0).

## Step 2: the diff before code
The list matches §0.3 and the brief, with these notes. §0.3 names only `checkPickCeiling` in limits.ts and `groupFor`/`unmatchedGroup` in style.ts; the brief and my script take both files whole. §0.3's "src/diagnostics/" is the whole folder, tests included. §0.3 names no file that the brief omits.

Script w-02-diff.mjs (run once, foreground, exit 0 in w-02-exit.txt; it writes w-02-diff.txt itself):
```js
// S0 step 2: the diff before code (form 0.3, Amendment 1 item 4). Read-only git.
import { execFileSync } from "node:child_process";
import { writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const WT = "D:/wt/recentre-1220";
const OUT = "D:/wt-data/recentre-s0-1220";
const M = "4b17d9daea35d89040058d23c9594ca81050445f";
const R = "bf7528f214974d6293da11b30d9b004b423b6328";
const B = "0be3140da1a8eab3caac9aadf6767b2ecc41a463";
const C = "frontends/shell/src/canvas/";
const LIST = [
  C + "WorkingCanvas.tsx", C + "buildLayers.ts", C + "offsetFrame.ts", C + "highlightLayers.ts",
  C + "pickResolution.ts", C + "residentSet.ts", C + "tileResidentSet.ts", C + "matchGroups.ts",
  C + "limits.ts", C + "decodeBatch.ts",
  "frontends/shell/src/attributes/values.ts",
  "renderer/style-ts/src/style.ts",
  "frontends/shell/src/diagnostics/",
  "frontends/shell/src/streaming/tileViewportStreamManager.ts",
];
const BESIDE = [
  "frontends/shell/src/residency/candidateArmSession.ts",
  "frontends/shell/src/App.tsx",
];
const NAMES = new Set(["@mapbox/tiny-sdf", "earcut", "gl-matrix", "mjolnir.js", "apache-arrow", "flatbuffers", "json-with-bigint", "tslib"]);
const SCOPES = ["@deck.gl/", "@luma.gl/", "@math.gl/", "@probe.gl/", "@loaders.gl/"];

const git = (args) => execFileSync("git", ["-C", WT, ...args], { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
const lines = [];
const p = (s = "") => lines.push(s);
const sha = (s) => createHash("sha256").update(s).digest("hex");
const saved = [];
function saveFull(name, text) {
  const f = `${OUT}/${name}`;
  if (existsSync(f)) throw new Error("refuse overwrite " + f);
  writeFileSync(f, text);
  saved.push(`${name}  bytes=${Buffer.byteLength(text)}  sha256=${sha(text)}`);
}

p(`# w-02 diff before code; ${new Date().toISOString()}`);
p(`M (4b17d9da) = ${M}`); p(`R (bf7528f2) = ${R}`); p(`B = ${B}`);
p(`HEAD at script start = ${git(["rev-parse", "HEAD"]).trim()}`);
p("listed paths:"); for (const x of LIST) p("  " + x);

function section(title, from, to, paths, fullName) {
  p(""); p(`## ${title}  (${from.slice(0, 8)}..${to.slice(0, 8)})`);
  p("### git diff --stat"); p(git(["diff", "--stat", from, to, "--", ...paths]).trimEnd() || "(empty)");
  p("### git diff --numstat"); p(git(["diff", "--numstat", from, to, "--", ...paths]).trimEnd() || "(empty)");
  const full = git(["diff", from, to, "--", ...paths]);
  saveFull(fullName, full);
  p(`### full diff -> ${fullName} (${Buffer.byteLength(full)} bytes)`);
  return full;
}

function pkgName(key) {
  const i = key.lastIndexOf("node_modules/");
  return key.slice(i + "node_modules/".length);
}
const listed = (name) => NAMES.has(name) || SCOPES.some((s) => name.startsWith(s));
function lock(commit) {
  return JSON.parse(git(["show", `${commit}:frontends/shell/package-lock.json`])).packages;
}
function lockCompare(title, from, to) {
  p(""); p(`## lockfile entries ${title} (${from.slice(0, 8)} vs ${to.slice(0, 8)})`);
  const a = lock(from), b = lock(to);
  const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => k.includes("node_modules/") && listed(pkgName(k))).sort();
  let n = 0, differ = 0;
  for (const k of keys) {
    const va = a[k]?.version ?? "(absent)", vb = b[k]?.version ?? "(absent)";
    const whole = JSON.stringify(a[k]) === JSON.stringify(b[k]);
    if (!(va === vb && whole)) differ++;
    n++;
    p(`${k}  ${from.slice(0, 8)}=${va}  ${to.slice(0, 8)}=${vb}  version-equal=${va === vb}  whole-entry-equal=${whole}`);
  }
  p(`listed keys: ${n}; keys whose version or whole entry differs: ${differ}`);
  // extra, labelled: every other key that differs, so the reader sees what else moved
  const other = Object.keys({ ...a, ...b }).filter((k) => !(k.includes("node_modules/") && listed(pkgName(k))) && JSON.stringify(a[k]) !== JSON.stringify(b[k])).sort();
  p(`(extra, not on the list) other lockfile keys that differ: ${other.length}`);
  for (const k of other) p(`  ${k}  ${from.slice(0, 8)}=${a[k]?.version ?? "(absent)"}  ${to.slice(0, 8)}=${b[k]?.version ?? "(absent)"}`);
  return differ;
}

section("(a) code on the list, main 4b17d9da to B", M, B, LIST, "w-02-full-a-4b17d9da-to-B.diff");
const dA = lockCompare("(a)", M, B);
section("(b) code on the list, bf7528f2 to B", R, B, LIST, "w-02-full-b-bf7528f2-to-B.diff");
const dB = lockCompare("(b)", R, B);
section("(c1) candidateArmSession.ts, 4b17d9da to B", M, B, [BESIDE[0]], "w-02-full-c1-candidateArmSession.diff");
section("(c2) App.tsx, 4b17d9da to B", M, B, [BESIDE[1]], "w-02-full-c2-App.diff");
p(""); p("## (extra, labelled; checks the ruling's item 3 counts) list, 4b17d9da to bf7528f2");
p(git(["diff", "--numstat", M, R, "--", ...LIST]).trimEnd() || "(empty)");
lockCompare("(extra)", M, R);
p(""); p("## (extra) WorkingCanvas.tsx hunks, -U0, 4b17d9da to B (new-side line ranges)");
p(git(["diff", "-U0", M, B, "--", C + "WorkingCanvas.tsx"]).split("\n").filter((l) => l.startsWith("@@")).join("\n") || "(none)");
p(""); p("## (b) STOP test");
const bFull = git(["diff", "--name-only", R, B, "--", ...LIST]).trim();
p(`files on the list that differ bf7528f2..B: ${bFull === "" ? "none" : bFull}`);
p(`lockfile listed entries that differ bf7528f2..B: ${dB}`);
p(`STOP-BEFORE-CODE: ${bFull !== "" || dB !== 0 ? "YES" : "no"}`);
p(""); p("## saved full diffs");
for (const s of saved) p(s);
writeFileSync(`${OUT}/w-02-diff.txt`, lines.join("\n") + "\n", { flag: "wx" });
console.log("done; dA=" + dA + " dB=" + dB);
```
Stdout `done; dA=0 dB=0`, exit 0. w-02-diff.txt output (whole; the lockfile "extra" line for the root package, key empty, prints with leading spaces because its key is the empty string):
```
# w-02 diff before code; 2026-12-20T17:10:29.818Z
M (4b17d9da) = 4b17d9daea35d89040058d23c9594ca81050445f
R (bf7528f2) = bf7528f214974d6293da11b30d9b004b423b6328
B = 0be3140da1a8eab3caac9aadf6767b2ecc41a463
HEAD at script start = 0be3140da1a8eab3caac9aadf6767b2ecc41a463
listed paths: (the 14 above)

## (a) code on the list, main 4b17d9da to B  (4b17d9da..0be3140d)
### git diff --stat
 frontends/shell/src/attributes/values.ts           |  7 +-
 frontends/shell/src/canvas/WorkingCanvas.tsx       | 25 ++++---
 frontends/shell/src/canvas/decodeBatch.ts          | 11 +--
 frontends/shell/src/canvas/limits.ts               | 10 +++
 frontends/shell/src/canvas/tileResidentSet.ts      |  5 ++
 .../src/streaming/tileViewportStreamManager.ts     | 84 ++++++++++++++--------
 6 files changed, 97 insertions(+), 45 deletions(-)
### git diff --numstat
4	3	frontends/shell/src/attributes/values.ts
16	9	frontends/shell/src/canvas/WorkingCanvas.tsx
6	5	frontends/shell/src/canvas/decodeBatch.ts
10	0	frontends/shell/src/canvas/limits.ts
5	0	frontends/shell/src/canvas/tileResidentSet.ts
56	28	frontends/shell/src/streaming/tileViewportStreamManager.ts
### full diff -> w-02-full-a-4b17d9da-to-B.diff (30889 bytes)

## lockfile entries (a) (4b17d9da vs 0be3140d)
(28 listed keys, each: version at 4b17d9da = version at 0be3140d, version-equal=true, whole-entry-equal=true)
@deck.gl/core 9.3.9 ; @deck.gl/layers 9.3.9 ; @loaders.gl/core, images, loader-utils, schema, schema-utils, worker-utils 4.4.4 ;
@luma.gl/core, engine, shadertools, webgl 9.3.6 ; @mapbox/tiny-sdf 2.2.0 ; @math.gl/core, polygon, sun, types, web-mercator 4.1.0 ;
@probe.gl/env, log, stats 4.1.1 ; apache-arrow 21.2.0 ; earcut 2.2.4 ; flatbuffers 25.9.23 ; gl-matrix 3.4.4 ;
json-with-bigint 3.5.10 ; mjolnir.js 3.0.1 ; tslib 2.8.1
listed keys: 28; keys whose version or whole entry differs: 0
(extra, not on the list) other lockfile keys that differ: 3
    4b17d9da=0.1.0  0be3140d=0.1.0          (the root package entry, key empty; I did not print what differs in it)
  node_modules/fast-check  4b17d9da=(absent)  0be3140d=4.10.2
  node_modules/pure-rand  4b17d9da=(absent)  0be3140d=8.4.2

## (b) code on the list, bf7528f2 to B  (bf7528f2..0be3140d)
### git diff --stat
(empty)
### git diff --numstat
(empty)
### full diff -> w-02-full-b-bf7528f2-to-B.diff (0 bytes)
## lockfile entries (b): the same 28 keys, all version-equal=true and whole-entry-equal=true at bf7528f2 and B
listed keys: 28; keys whose version or whole entry differs: 0
(extra, not on the list) other lockfile keys that differ: 0

## (c1) candidateArmSession.ts, 4b17d9da to B
 .../shell/src/residency/candidateArmSession.ts     | 140 ++++++++++++++-------
 1 file changed, 98 insertions(+), 42 deletions(-)
numstat: 98	42	frontends/shell/src/residency/candidateArmSession.ts
### full diff -> w-02-full-c1-candidateArmSession.diff (23542 bytes)

## (c2) App.tsx, 4b17d9da to B
 frontends/shell/src/App.tsx | 537 +++++++++++++++++++++++++++-----------------
 1 file changed, 333 insertions(+), 204 deletions(-)
numstat: 333	204	frontends/shell/src/App.tsx
### full diff -> w-02-full-c2-App.diff (72554 bytes)

## (extra, labelled; checks the ruling's item 3 counts) list, 4b17d9da to bf7528f2
numstat identical to (a)'s six lines above (4/3, 16/9, 6/5, 10/0, 5/0, 56/28)
lockfile (extra): same 28 keys all equal; other keys differing: the root entry, fast-check 4.10.2, pure-rand 8.4.2 (absent at 4b17d9da)

## (extra) WorkingCanvas.tsx hunks, -U0, 4b17d9da to B (new-side line ranges)
@@ -41,0 +42 @@ import {
@@ -44 +44,0 @@ import {
@@ -48,0 +49 @@ import {
@@ -148 +149 @@ export interface WorkingCanvasHandle {
@@ -165 +166 @@ export interface WorkingCanvasHandle {
@@ -191,0 +193,5 @@ export interface WorkingCanvasHandle {
@@ -193 +199 @@ export interface WorkingCanvasHandle {
@@ -563 +569 @@ export interface WorkingCanvasProps {
@@ -1538 +1544,2 @@ const WorkingCanvas = forwardRef<WorkingCanvasHandle, WorkingCanvasProps>(functi
@@ -1540 +1547 @@ const WorkingCanvas = forwardRef<WorkingCanvasHandle, WorkingCanvasProps>(functi
@@ -1660 +1667 @@ const WorkingCanvas = forwardRef<WorkingCanvasHandle, WorkingCanvasProps>(functi
@@ -1662 +1669 @@ const WorkingCanvas = forwardRef<WorkingCanvasHandle, WorkingCanvasProps>(functi

## (b) STOP test
files on the list that differ bf7528f2..B: none
lockfile listed entries that differ bf7528f2..B: 0
STOP-BEFORE-CODE: no

## saved full diffs
w-02-full-a-4b17d9da-to-B.diff  bytes=30889  sha256=fa1c40b88ea9d251700d7a8be1ad259294893a5fffa072ef91b6f7d87875415e
w-02-full-b-bf7528f2-to-B.diff  bytes=0  sha256=e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
w-02-full-c1-candidateArmSession.diff  bytes=23542  sha256=272a9c39e1e95cd6a384c82b22226828ad8ed207ab0f50ce7574f91bd31feb02
w-02-full-c2-App.diff  bytes=72554  sha256=29289be0fbb1db6f88fc2b702cd98937af1a3bf4e7c42de3a0657747eed6d8fe
```
(The per-key lockfile lines are condensed above to one line per version group. w-02-diff.txt, 14177 bytes, sha256 38c1ae2dea2c0b63c950e47ac8082148fca1862dc3d7068e668c73b1dc3a9a03, holds each key's full line.)

Two results:
- **(a) 4b17d9da to B.** Six listed files differ and the other eight do not. The numbers are identical to the 4b17d9da to bf7528f2 numbers, so nothing on the list moved after the advisor's read. They match the ruling's item 3: WorkingCanvas.tsx 16 added and 9 removed, tile manager 56 and 28, and fast-check and pure-rand added as the only lockfile change.
- **(b) bf7528f2 to B.** No listed file differs and no listed lockfile entry differs, so STOP-BEFORE-CODE is no.

**My reading of the WorkingCanvas.tsx hunks.** This is my reading, not the advisor's. I located the functions at B by grep and read them, outside the script. The ranges at B are: `activeBatches()` lines 1133 to 1135; `render()` lines 1364 to 1397; `fitToExtent` lines 1432 to 1466; the effect that constructs the Deck, with `onViewStateChange` at line 2135, lines 2076 to 2268; §2.2's region, lines 2269 to 2270 (the blank line between that effect and the comment that opens the capturePixels effect, "E2E TEST SURFACE ... reads the just-rendered frame back", at line 2270).

| Hunk (new side at B) | Where it lies | In a named place? |
|---|---|---|
| 42, 44 (a deletion after line 44), 49 | the import block (the ceiling-kind import; the watchdog import at line 28 is unchanged) | no |
| 149, 166, 193 to 197, 199 | doc comments and the `resetFitForNewGeneration` signature in the `WorkingCanvasHandle` interface | no |
| 569 | the `onCanvasRefusal` signature in `WorkingCanvasProps` | no |
| 1544, 1545, 1547 | the refusal branch inside `pushBatch`'s catch (the method opens at line 1496 of the imperative handle) | no |
| 1667, 1669 | the `resetFitForNewGeneration` method body (the `keepCamera` option) | no |

None of the 12 hunks lies in `render()`, `activeBatches()`, `fitToExtent`, the Deck effect or §2.2's region. This agrees with ruling item 3.

## Step 3: pin, npm ci, installed
w-03-pin.mjs (whole):
```js
// S0 step 3: prints the lockfile's pin / the installed version of @deck.gl/core.
import { readFileSync } from "node:fs";
const which = process.argv[2];
if (which === "pin") {
  const lock = JSON.parse(readFileSync("D:/wt/recentre-1220/frontends/shell/package-lock.json", "utf8"));
  console.log('packages["node_modules/@deck.gl/core"].version = ' + lock.packages["node_modules/@deck.gl/core"].version);
} else if (which === "installed") {
  const pkg = JSON.parse(readFileSync("D:/wt/recentre-1220/frontends/shell/node_modules/@deck.gl/core/package.json", "utf8"));
  console.log("installed @deck.gl/core package.json version = " + pkg.version);
} else {
  console.log("usage: pin|installed");
  process.exit(2);
}
```
- w-03-pin.txt: `packages["node_modules/@deck.gl/core"].version = 9.3.9` then `exit=0`.
- npm ci ran in one backgrounded call of the brief's exact shape, with TMP and TEMP set to my folder's tmp. Its log, w-03-npm-ci.log, ends with `added 198 packages, and audited 199 packages in 25s`, `6 vulnerabilities (3 moderate, 2 high, 1 critical)`, an allow-scripts warning that esbuild@0.25.12's postinstall is not covered by allowScripts, and the last line `rc=0`. I ran no npm audit fix and approved no script.
- The hold's lines, m-01-hold.txt. Process ids are written "pid N" here instead of the file's colon form, per the writing rule. This is altered, not verbatim.
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe pid 29184 also=bash.exe pid 22272 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe pid 29184 affinity=FFFF (cores 0-15)
```
  The hold exited without a code of 96 to 99.
- w-04-installed.txt: `installed @deck.gl/core package.json version = 9.3.9` then `exit=0`.
- `git status --porcelain` after npm ci: empty.

## Step 4: deck's metrics code as installed
All places below are package-relative, read from the installed files at 9.3.9. Quoted code is byte-copied by script into w-05-quotes.txt, marked verbatim. The package-relative cites under @deck.gl/core are written "dist/..."; the other packages are named.

**(i) The metrics field names.** The `metrics` object is built in the Deck constructor, lines 103 to 123 of dist/lib/deck.js:
```
fps, setPropsTime, layersCount, drawLayersCount, updateLayersCount, updateAttributesCount, updateAttributesTime, framesRedrawn, pickTime, pickCount, pickLayersCount, gpuTime, gpuTimePerFrame, cpuTime, cpuTimePerFrame, bufferMemory, textureMemory, renderbufferMemory, gpuMemory
```
`_getMetrics` is lines 1071 to 1097 of dist/lib/deck.js. It assigns every one of them except `updateLayersCount`, which stays 0 in that file (my grep for it in deck.js found only its initialiser at line 108).

**(ii) The window's length, and how and when it resets.** Verbatim, lines 1016 to 1027 of dist/lib/deck.js:
```
    _onRenderFrame() {
        this._getFrameStats();
        // Log perf stats every second
        if (this._metricsCounter++ % 60 === 0) {
            this._getMetrics();
            this.stats.reset();
            log.table(4, this.metrics)();
            // Experimental: report metrics
            if (this.props._onMetrics) {
                this.props._onMetrics(this.metrics);
            }
        }
```
- **Length.** The window is counted in frames, not time. It is 60 `_onRenderFrame` calls. The first emission is at the first call (counter 0), then every 60th call after.
- **What a frame is.** `_onRenderFrame` is the `onRender` callback (line 784 of dist/lib/deck.js). The luma animation loop calls it on every requestAnimationFrame tick (`_animationFrame`, lines 243 to 249; `redraw`, lines 151 to 158; `_renderFrame`, line 259; all in @luma.gl/engine/dist/animation-loop/animation-loop.js). It skips a tick only if the device is lost or an error is set (line 152 of that file). A window's length in ms is therefore not fixed by the code and depends on the rAF rate. The code does not settle a figure.
- **Reset.** `_getMetrics()` (line 1020), then `stats.reset()` (line 1021), then the `_onMetrics` call (lines 1024 and 1025). All of it is at the start of the frame, before `_updateCursor` (line 1028) and before `layerManager.updateLayers()` (line 1031). A frame's layer updates and their timers therefore fall in the next window, as §5.1 says.
- **Shared object.** The callback receives `this.metrics`, the same object every time, mutated in place by `_getMetrics`. An emitter has to copy the fields inside the call.
- **First window.** The code does not settle what the first window holds beyond the stats recorded since the constructor made them (line 102).
- **Stat sampling.** `Stat` has `sampleSize` 1 (line 4 of @probe.gl/stats/dist/lib/stat.js), so every `addCount` and `addTime` commits at once (lines 49 to 54, 63 to 69 and 108 to 119 of that file). `Stats.reset` resets all stats (lines 20 to 25 of @probe.gl/stats/dist/lib/stats.js).

**(iii) Which deck work each timer covers.**
- **`updateAttributesTime` is the stat 'Update Attributes'** (line 1075 of dist/lib/deck.js). Verbatim, lines 101 to 103 and 138 to 152 of dist/lib/attribute/attribute-manager.js:
```
        if (this.stats) {
            this.stats.get('Update Attributes').timeStart();
        }
```
```
        if (updated) {
            // Only initiate alloc/update (and logging) if actually needed
            debug(TRACE_UPDATE_END, this, numInstances);
        }
        if (this.stats) {
            this.stats.get('Update Attributes').timeEnd();
            if (updated)
                this.stats.get('Attributes updated').incrementCount();
        }
        this.attributeTransitionManager.update({
            attributes: this.attributes,
            numInstances,
            transitions
        });
    }
```
- **What it covers.**
  - It covers the loop over one layer's attributes, lines 104 to 137 of that file: external buffers, binary values, constants, and the updater route.
  - The updater route is `_updateAttribute` (lines 245 to 264): `attribute.allocate` at line 255, then `attribute.updateBuffer` at line 259. That runs the attribute's `update` callback (lines 116 to 120 of dist/lib/attribute/attribute.js) and then the buffer write. The write is `setData`, whose `buffer.write` is at line 303 of dist/lib/attribute/data-column.js, or `updateSubBuffer` (line 150 of attribute.js, with `buffer.write` at line 312 of data-column.js).
  - So it covers the attribute updaters and the buffer writes they make, as §5.1 says. The accessor loops are in the default updaters, which I did not read.
  - It is summed over every layer's `AttributeManager.update` call in the window.
- **What it does not cover.** The timer stops at line 143. It excludes `attributeTransitionManager.update` (line 147), `layer.updateAttributes(changedAttributes)` (line 505 of dist/lib/layer.js), and the layer's `updateState` (line 763 of dist/lib/layer.js), which runs before `_updateAttributes` (line 779).
- **Tessellation is not inside the attribute timer** for the layers the app builds (`buildLayers.ts` uses SolidPolygonLayer, PathLayer and ScatterplotLayer, with `getPolygon: (d) => d`, an accessor, not binary geometry).
  - For SolidPolygonLayer, `updateState` calls `updateGeometry` (lines 193 to 195 of @deck.gl/layers/dist/solid-polygon-layer/solid-polygon-layer.js). That calls `polygonTesselator.updateGeometry` (lines 213 to 217).
  - `polygonTesselator.updateGeometry` reaches `_rebuildGeometry`, which calls `updateGeometryAttributes` per geometry (lines 158 to 166 of dist/utils/tesselator.js). That runs `_updateIndices` (lines 89 to 105 of polygon-tesselator.js), whose triangulation is `earcut(positions, holeIndices, positionSize)` (line 274 of solid-polygon-layer/polygon.js).
  - All of that is in `updateState`, before the timer starts. The attribute updaters `calculatePositions` and `calculateIndices` (lines 309 to 318 of solid-polygon-layer.js) only assign the tessellator's arrays to `attribute.value`, so the copy into the buffer is inside the timer and the earcut work is not.
  - For PathLayer, `updateState` calls `pathTesselator.updateGeometry` (line 118 of @deck.gl/layers/dist/path-layer/path-layer.js), also in `updateState`. I did not read the path tessellator's own code.
- **Other timers on the metrics line.**
  - `setPropsTime` is the stat 'setProps Time' (line 1074 of dist/lib/deck.js). Its timer is `timeStart` at line 316 and `timeEnd` at line 375, which brackets the whole of `Deck.setProps`. That includes the view, layer, effect, renderer, picker and widget managers' `setProps` (lines 365 to 374). It does not include layer updates, which run in `updateLayers` (line 1031).
  - `framesRedrawn` is the stat 'Redraw Count' (line 1076), incremented at line 423 in `redraw` when a redraw is due.

**(iv) Whether `_onMetrics` changes anything else.**
- **The prop.** `_onMetrics` has default `null` (line 72 of dist/lib/deck.js). Its only read in dist/lib is lines 1024 and 1025 of that file. Calling it is all deck does with it. A grep over the package's .js files found `_onMetrics` only in dist/lib/deck.js and in the bundled copy dist/dist.dev.js, which I did not cite.
- **Setting it through `setProps`.**
  - It runs `setProps`'s whole body (lines 316 to 375 of dist/lib/deck.js), including the timed work above.
  - `layerManager.setProps(resolvedProps)` re-reads `layers` through the prototype of `resolvedProps`. `resolvedProps` is `Object.create(this.props)` (line 335), `this.props` includes a default `layers` (line 45), and `layer-manager.js` does `_nextLayers = props.layers` at lines 130 to 132.
  - `needsUpdate` compares `_nextLayers` with `_lastRenderedLayers` (line 94 of dist/lib/layer-manager.js). My reading is that it re-queues the array deck already holds. I did not run it.
  - The call also adds its own time to 'setProps Time' once, at mount.

**(v) Names.** All four exist under those names as fields of `this.metrics`:
- **`updateAttributesCount`.** Lines 1085 and 1086 of dist/lib/deck.js both assign it, 'Layers updated' then 'Attributes updated', so the second stands. A grep over dist for 'Layers updated' finds only the read at line 1085 (and the bundle copy), so that stat is never incremented. What stands is the stat 'Attributes updated', incremented once per `AttributeManager.update` call in which at least one attribute took the updater route (lines 125 to 127 and 144 to 145 of dist/lib/attribute/attribute-manager.js). That is once per layer update, not once per attribute, and a layer whose update runs no updater adds 0. (The 'Layer updates' stat, line 745 of dist/lib/layer.js, is a different stat and is not in the metrics.)
- **`updateAttributesTime`, `framesRedrawn` and `setPropsTime`:** as in (iii).
- 5.4's falsification does not fire: both `updateAttributesCount` and `updateAttributesTime` exist.

## Step 5: the draft (for the advisor and the custodian; not written into the form)
````text
### Amendment 2

Class 1 of the template's list, as §7's S0 bullet names it. Made before any code of this piece exists and before any run; no build, run or mutation outcome has been seen. No prediction, value, ceiling, test or mutation of this form changes.

1. **B.** B is 0be3140da1a8eab3caac9aadf6767b2ecc41a463, main's tip when S0 started. The branch `cut/recentre-stall-three-observations` starts at it, with no merge commit. 806ad30843269f8012ec1d89f0224703a8078ad7, 639a96cc25873c99d606b4d75541bd8f3de37543 and e4116cadbedcd6916dd38bab2681592909a85e4a are ancestors of B (`git merge-base --is-ancestor`, exit 0 for each), as are 4b17d9daea35d89040058d23c9594ca81050445f and bf7528f214974d6293da11b30d9b004b423b6328.
2. **§0.3's diff.** It is recorded in S0's worker report, filed on main at `state/consults/gates/2026-12-20-recentre-stall-three-observations-s0-worker-report.md`. Between bf7528f214974d6293da11b30d9b004b423b6328 and B no listed file and no listed lockfile entry differs.
3. **deck.** The lockfile at B pins `@deck.gl/core` at 9.3.9 and `npm ci` installed 9.3.9. The places below are package-relative to `@deck.gl/core` 9.3.9, with no hash.
4. **The metrics field names** (lines 103 to 123 of `dist/lib/deck.js`): fps, setPropsTime, layersCount, drawLayersCount, updateLayersCount, updateAttributesCount, updateAttributesTime, framesRedrawn, pickTime, pickCount, pickLayersCount, gpuTime, gpuTimePerFrame, cpuTime, cpuTimePerFrame, bufferMemory, textureMemory, renderbufferMemory, gpuMemory. `_getMetrics` (lines 1071 to 1097) assigns all of them but `updateLayersCount`.
5. **The window and its reset** (lines 1016 to 1027 of `dist/lib/deck.js`). The window is 60 `_onRenderFrame` calls, one per animation frame; its length in ms is not fixed by the code. The first emission is at the first call. Each emission runs `_getMetrics`, then `stats.reset()`, then `_onMetrics(this.metrics)`, all before `layerManager.updateLayers()` (line 1031), so a frame's layer updates fall in the next window. The callback receives the same `this.metrics` object each time and `_getMetrics` mutates it: an emitter copies its fields inside the call.
6. **The timers.** `updateAttributesTime` is the stat 'Update Attributes': `timeStart` at line 102 and `timeEnd` at line 143 of `dist/lib/attribute/attribute-manager.js`, over one layer's attribute loop (lines 104 to 137), summed over the layers updated in the window. It covers the attribute updaters and the buffer writes they make (`attribute.updateBuffer`, line 259; `buffer.write`, line 303 of `dist/lib/attribute/data-column.js`). It excludes `attributeTransitionManager.update` (line 147), `layer.updateAttributes` (line 505 of `dist/lib/layer.js`) and the layer's `updateState` (line 763 of that file). Tessellation is not inside it: SolidPolygonLayer's earcut triangulation runs in `updateState` (lines 193 to 217 of `@deck.gl/layers/dist/solid-polygon-layer/solid-polygon-layer.js`; line 274 of its `polygon.js`), and PathLayer calls its tessellator in `updateState` too (line 118 of `@deck.gl/layers/dist/path-layer/path-layer.js`; that tessellator's code was not read). `setPropsTime` is the stat 'setProps Time', over the whole of `Deck.setProps` (lines 316 to 375 of `dist/lib/deck.js`), not over layer updates. `framesRedrawn` is the stat 'Redraw Count' (line 423).
7. **`_onMetrics`.** Its only read is lines 1024 and 1025 of `dist/lib/deck.js`; deck does nothing else with it. Setting it by `setProps` runs `setProps`'s whole body, including `layerManager.setProps` re-reading `layers` from the props' prototype (lines 335 and 365 to 374 of `dist/lib/deck.js`; lines 130 to 132 of `dist/lib/layer-manager.js`); S0 reads that as re-queuing the array deck already holds, and did not run it.
8. **The metrics line's fields.** All four exist under their names. `updateAttributesCount` is assigned twice (lines 1085 and 1086 of `dist/lib/deck.js`); the second, the stat 'Attributes updated', stands, and 'Layers updated' is incremented nowhere in `dist`. 'Attributes updated' is incremented once per `AttributeManager.update` call in which an attribute took the updater route (lines 125 to 127 and 144 to 145 of `dist/lib/attribute/attribute-manager.js`): once per layer update, not per attribute. The line carries the page time, then `updateAttributesCount`, `updateAttributesTime`, `framesRedrawn` and `setPropsTime`, in that order.
````

## Every file I wrote (all in D:/wt-data/recentre-s0-1220, none above 20 MB)
m-01-hold.txt 252 B; w-01-before.txt 492 B; w-02-diff.mjs 5499 B; w-02-diff.txt 14177 B; w-02-exit.txt 7 B; w-02-stdout.txt 16 B; w-02-full-a-4b17d9da-to-B.diff 30889 B; w-02-full-b-bf7528f2-to-B.diff 0 B; w-02-full-c1-candidateArmSession.diff 23542 B; w-02-full-c2-App.diff 72554 B; w-03-floor.txt 30 B; w-03-pin.mjs 716 B; w-03-pin.txt 62 B; w-03-npm-ci.log 679 B; w-04-installed.txt 60 B; w-05-quotes.txt 8385 B (the byte-copied deck ranges); w-06-after.txt 30 B; and the folder tmp, where npm's TMP pointed. No tracked file changed, nothing committed, and git status is clean.

## Departures and readings
1. **Class.** §7 says "a class 1 amendment, before code", and the brief says to open with the class claimed. The template's class 1 is defined as "post-result", with a first line saying so. Amendment 1 of the form claims no class for the same reason. My draft claims class 1 "as §7's S0 bullet names it" and says plainly that no outcome has been seen. The custodian or advisor may prefer Amendment 1's wording, "no class of the template's list is claimed".
2. **candidateArmSession.ts.** §0.3 cites 66 insertions and 41 deletions against main. At B it is 98 and 42. §0.3 says it is the reviewer gate's count at the three held heads, so the base now differs; I recorded the diff as S0 requires. I did not read the 23542-byte full diff for meaning, only its stat and hash, and nothing in the brief asked me to. The ruling item 3 says it did not read those two diffs either.
3. **Agent definition.** The system prompt said to read the worker definition first, and the brief puts that file under C:/dev/spatial-ide off limits. I read the same file's copy in WT at .claude/agents/worker.md (inside WT, allowed) and opened nothing under C:/dev/spatial-ide. I did not read it to confirm a model.
4. **Script output.** The script writes w-02-diff.txt itself (the brief said to send its output there), and I kept the exit code in w-02-exit.txt. Extra sections are labelled "extra": the whole-entry lockfile comparison, the 4b17d9da to bf7528f2 numstat, and the other lockfile keys that differ. The root package entry differs (the new devDependencies, by inference) and I did not print it.
5. **Function ranges.** I located the WorkingCanvas.tsx function ranges by Grep and Read outside the script. The brief called for my reading and did not need the script to find them.
6. **Machine folder.** I listed the machine folder under <profile>/<the machine script folder> once, to confirm machine.ps1 existed before the hold. I changed nothing there.
7. **Output copy.** I reproduced the lockfile per-key lines in condensed form in this report; the full lines are in w-02-diff.txt.
8. **Writing rule.** I rewrote the hold's process ids from their colon form to "pid N" in this report.
9. **"Window".** I read "window" as the 60-frame counter window. The code gives no time length.
10. **Tessellation.** I read the tessellation question for the layer types `buildLayers.ts` constructs, from the layer classes' source. I did not run anything.
11. **Not reported.** No free-space, folder-size or installed-package figures anywhere above, per the laptop-figures rule.

REPORT PATH: state/consults/gates/2026-12-20-recentre-stall-three-observations-s0-worker-report.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the S0 worker's hand-back, whole as it arrived, its lines without the two-space indent the message frame adds (33126 bytes, sha256 da924a9dca7909efea2846045046ed0c2adb21fbe386a3f8e83acb9460d45d91), with one span masked: in "Departures and readings" item 6, a profile path is written <profile>/<the machine script folder>. Worker a5fafddda0bed9777 (worker-high), claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-20T17:09:32Z to 2026-12-20T17:16:21Z; dispatched at 2026-12-20T17:09:38Z with a brief of 13528 bytes, sha256 e931b403f86afc95cbf134f09e7f852bc6097379886adda9d7c9506b90bb78a7. The main checkout appears only as the recorded starting folder of 9 Bash calls, the shell's own, and in the report's own words. Checked by the custodian by script, each printed passed: the worktree at B 0be3140da1a8eab3caac9aadf6767b2ecc41a463; the worktree clean; 806ad308 an ancestor of B; 639a96cc an ancestor of B; e4116cad an ancestor of B; 4b17d9da an ancestor of B; bf7528f2 an ancestor of B; no file of the list, the lockfile included, differs between bf7528f2 and B; the numstat from 4b17d9da to B over the list equals the report's six lines; the installed @deck.gl/core is 9.3.9. Read by the custodian and sent to the advisor before S1: item 1 of the departures (the template's class 1 is post-result, while §7 names a class 1 amendment before code; Amendment 1 claims no class), the draft's item 8 last sentence (the order of the metrics line's fields, to be read against §2), and item 6 (the machine folder listed once, nothing changed there). Amendment 2 is not appended until the advisor gives its words.*
