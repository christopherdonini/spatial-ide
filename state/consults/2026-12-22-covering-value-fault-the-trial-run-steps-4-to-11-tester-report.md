COVTRIAL STEPS 4-11: DONE; build exit 0; files 10 read back ok yes; R1 checks pass yes; R2 G and B agree yes; R4 cells 20; R5 cells 12; R6 cells 6; raw and subtracted agree on every rule cell yes; probe hash held yes; floors held yes

## The stop at step 5, the line added, and the two probe hashes (by ADV-2026-12-22-03)
- At step 5 of the first pass the make driver stopped (stop 14, "printed no result line") because the test harness's `test child_cell ... ` prefix put the child's result line off the start of its line. The cause, and S as made then, are in my filed report of that stop. The one line added to the probe is `println!();` in `child_cell`, after the `match` on `COVTRIAL_CELL` and just before `let c = Cell::decode(&raw);`. The reviewer read it as a PASS.
- Probe hash before the line: `07f2bc650a088e2bae901a7329946e7eb7a73cf5a7c1b605ce52e9e5706c7ba6`. After the line: `b0500f4a53b36c192abf0d152fcc14c63fc8ce0e1356b555e728654a95801326` (83216 bytes). The probe was not changed after that.
- Part one's reports are filed: the first stop, and state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-7-second-pass-tester-report.md. This report does not repeat them. Its first line takes part one's results from the second pass: build exit 0, files 10 of 10 read back ok, R1 67 checks and 0 failed, R2 G and B agree on 9 of 9, R3 ran its 32 cells with exit 0.
- out/STOP.txt held one line (the first stop's) before and after every step of part two. The second S had the same sha256 as the first (fe61e704...cac7a, both folders).

## Part two: times, holds, exit codes
My first command of part two was at 2026-12-22T13:51:01Z. Command shape as the brief's, with `-p spatial-engine --features fixture --test covtrial_probe`, `COVTRIAL_FILES=D:/wt-data/covtrial-1221/files-2`, `-MaxWaitMinutes 120`, `--test-threads=1 --nocapture`, the driver test name and `COVTRIAL_RUN` as in part one.

| Step | Pre-check (log) | End (log) | Hold minutes / timeout s | Exit | Step log, bytes | Test time |
|---|---|---|---|---|---|---|
| 8, R4, `drive_r4` | 2026-12-22T13:51:01Z (t-26-pre8.log) | 2026-12-22T13:55:20Z (t-28-end8.log) | 60 / 3600 | 0 | t-27-r4.log, 4107 | 145.51 s |
| 9, R5, `drive_r5` | 2026-12-22T13:55:37Z (t-29-pre9.log) | 2026-12-22T13:58:11Z (t-31-end9.log) | 60 / 3600 | 0 | t-30-r5.log, 3231 | 98.75 s |
| 10, R6, `drive_r6` | 2026-12-22T13:58:15Z (t-32-pre10.log) | 2026-12-22T13:59:40Z (t-34-end10.log) | 45 / 2700 | 0 | t-33-r6.log, 2662 | 67.63 s |

- Before each of steps 8 to 10: both floors above, `tasklist` printed "INFO: No tasks are running which match the specified criteria.", and the input files matched out/files-sha256.tsv.
  - Step 8 read S, SF, BF, BF1, BA and P: six matches (yes).
  - Step 9 read S and SF: yes.
  - Step 10 read S: yes.
- After each: the same hashes match again (t-28, t-31, t-34), porcelain only the probe, stoplines=1, floors above.
- The probe's own before and after sha256 check of all ten files passed in each step (no FAIL in any log, so no stop 16).
- Hold lines:
  - Step 8 (logs/m-07-hold.txt): two `MACHINE_WAITING shared: turn of SpatialIDE held by pid 41576 since 2026-12-22T13:48:29.275Z`, then `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:81460 also=bash.exe:42508 (commands started from now on inherit it; release when done)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:81460 affinity=FFFF (cores 0-15)`.
  - Step 9 (m-08-hold.txt): one `MACHINE_WAITING ... held by pid 37832 since 2026-12-22T13:55:16.846Z`, then `MACHINE_HOLD ... shell=bash.exe:17728 also=bash.exe:16008 ...`, then `MACHINE_RELEASED ... shell=bash.exe:17728 ...`.
  - Step 10 (m-09-hold.txt): `MACHINE_HOLD ... shell=bash.exe:43032 also=bash.exe:42264 ...`, then `MACHINE_RELEASED ... shell=bash.exe:43032 ...`.
  - The waits were on another holder's turn, and each timed step ran inside its own hold after the other's release. I did nothing about the other holder.
- Features: `fixture` (as in part one).
- Each log's last lines were `test result: ok. 1 passed; 0 failed; ... finished in <time>` and `rc=0`.

## R4-summary.tsv (out/R4-summary.tsv, 2161 bytes; whole)
n is the 20 trials. drain_* are `drain_ms` (the recording work taken off) and drain_raw_* the span before it is taken off. Times in ms, read in bytes.
```
cell	n	rows	kept	drain_p50_ms	drain_p95_ms	drain_max_ms	read_p50	read_p95	read_max	drain_raw_p50_ms	drain_raw_p95_ms	drain_raw_max_ms
q.S.G.none.-.auto	20	0	0	129.770	160.326	172.335	151668142	151668142	151668142	129.770	160.326	172.335
q.S.B.none.-.auto	20	0	0	25.698	30.890	31.371	3643922	3643922	3643922	25.698	30.890	31.371
q.SF.G.none.-.auto	20	0	0	133.054	158.508	162.978	151671374	151671374	151671374	133.054	158.508	162.978
q.SF.B.none.-.auto	20	0	0	25.048	30.728	34.393	3647154	3647154	3647154	25.048	30.728	34.393
q.SF.G.fI.-.auto	20	0	0	93.517	112.197	126.301	77345508	77345508	77345508	93.517	112.197	126.301
q.SF.B.fI.-.auto	20	0	0	20.531	28.047	28.955	2152761	2152761	2152761	20.531	28.047	28.955
q.SF.G.fF.-.auto	20	0	0	134.645	189.329	192.747	152226181	152226181	152226181	134.645	189.329	192.747
q.SF.B.fF.-.auto	20	0	0	131.228	166.866	170.042	152226181	152226181	152226181	131.228	166.866	170.042
q.BF.G.none.-.auto	20	13	13	127.045	166.767	178.505	151671374	151671374	151671374	127.074	166.801	178.527
q.BF.B.none.-.auto	20	13	13	125.552	153.769	172.983	151671374	151671374	151671374	125.559	153.780	172.999
q.BF.G.fI.-.auto	20	7	7	93.094	112.381	133.907	77345508	77345508	77345508	93.111	112.403	133.934
q.BF.B.fI.-.auto	20	7	7	90.940	100.892	114.217	77345508	77345508	77345508	90.952	100.920	114.227
q.BF.G.fF.-.auto	20	7	7	137.097	166.375	181.110	152226181	152226181	152226181	137.112	166.400	181.145
q.BF.B.fF.-.auto	20	7	7	140.132	156.389	163.662	152226181	152226181	152226181	140.140	156.401	163.688
q.BA.G.none.-.auto	20	100000	100000	417.139	574.468	610.008	150702636	150702636	150702636	417.528	575.041	610.691
q.BA.B.none.-.auto	20	100000	100000	438.904	521.246	521.849	150702636	150702636	150702636	439.215	521.664	522.269
q.P.G.none.-.auto	20	0	0	359.444	423.668	434.374	392139915	392139961	392140125	359.444	423.668	434.374
q.P.B.none.-.auto	20	0	0	207.519	250.632	252.539	34728492	34728492	34728492	207.519	250.632	252.539
q.BF1.G.none.-.auto	20	13	13	134.906	177.413	180.036	151671573	151671573	151671573	134.929	177.443	180.204
q.BF1.B.none.-.auto	20	13	13	59.545	68.699	97.072	42958201	42958201	42958201	59.555	68.712	97.087
```
The trial order (printed by the probe): trial 0 ran the cells 0 to 19 in order; trial 19 ran [19, 0, 1, ... 18]; the other trials in between are rotations. The rows and kept columns held constant over the 20 trials in every cell (no stop 15).

## R5-summary.tsv (out/R5-summary.tsv, 1348 bytes; whole)
```
cell	n	rows	kept	drain_p50_ms	drain_p95_ms	drain_max_ms	read_p50	read_p95	read_max	drain_raw_p50_ms	drain_raw_p95_ms	drain_raw_max_ms
q.S.T0.none.NQ.auto	20	25281	25281	122.317	209.390	238.026	78013942	78013942	78013942	122.332	209.422	238.063
q.S.T0.none.Q64.auto	20	1600	1600	49.428	82.213	97.854	21876354	21876354	21876354	49.436	82.225	97.868
q.S.T.none.NQ.auto	20	25281	25281	131.513	200.805	219.393	78013942	78013942	78013942	131.528	200.842	219.437
q.S.T.none.Q64.auto	20	1600	1600	55.191	100.135	104.079	21876354	21876354	21876354	55.200	100.149	104.101
q.SF.T0.fI.NQ.auto	20	159	159	19.724	30.195	32.611	3448476	3448476	3448476	19.730	30.204	32.621
q.SF.T0.fI.Q64.auto	20	0	0	8.866	12.307	13.532	17713	17713	17713	8.866	12.307	13.532
q.SF.T.fI.NQ.auto	20	159	159	26.249	39.770	42.262	3448476	3448476	3448476	26.256	39.780	42.272
q.SF.T.fI.Q64.auto	20	0	0	14.560	18.961	20.193	17713	17713	17713	14.560	18.961	20.193
q.SF.T0.fF.NQ.auto	20	183	183	117.878	174.869	241.968	152226181	152226181	152226181	117.888	174.887	241.986
q.SF.T0.fF.Q64.auto	20	2	2	117.746	197.602	217.262	152226181	152226181	152226181	117.752	197.617	217.284
q.SF.T.fF.NQ.auto	20	183	183	125.653	139.478	209.381	152226181	152226181	152226181	125.678	139.492	209.400
q.SF.T.fF.Q64.auto	20	2	2	121.921	143.171	189.329	152226181	152226181	152226181	121.928	143.180	189.340
```

## R6-summary.tsv (out/R6-summary.tsv, 551 bytes; whole)
`tile_n` is the count of first-batch times pooled over the trials and the tiles (20 for one NQ tile, 60 for three tiles). The file-statement columns are NaN where no file statement ran ("alone").
```
cell	tile_n	tile_first_p50_ms	tile_first_p95_ms	tile_first_max_ms	file_n	file_drain_p50_ms	file_drain_p95_ms	file_drain_max_ms
r6.S.alone.none.NQ.auto	20	81.111	92.517	95.882	0	NaN	NaN	NaN
r6.S.G.none.NQ.auto	20	183.934	213.008	216.962	20	179.459	208.369	214.222
r6.S.B.none.NQ.auto	20	98.290	113.080	129.286	20	35.992	41.977	43.636
r6.S.alone.none.Q64x3.auto	60	90.755	116.459	122.452	0	NaN	NaN	NaN
r6.S.G.none.Q64x3.auto	60	188.816	223.674	242.682	20	197.029	242.572	273.004
r6.S.B.none.Q64x3.auto	60	105.636	114.986	119.602	20	48.429	51.961	53.737
```
**What these figures do not show:** R6's file-statement time (`file_drain_*`) is not R4's drain time (it is prepared before the barrier and runs beside the tiles; ADV-2026-12-21-16 item 6). R6's first batch is the engine's first chunk that holds a row, not first pixels. The trial is a consult and makes no claim on a budget of docs/08. All cells are on a warm cache.

## The per-trial tables, sha256 and size (step 11 log, logs/t-37-step11.log)
```
5c01477fdc5a2c818f9bd68bb9e2efc0011450fc92f7033e9018829e0ef2b88a  4454  out/R1.tsv
41b80f047b999cbcab56559714dce9d5c4e7e1357d2156e22368575651e83c80  4598  out/R2.tsv
7e95aa9da8bd8ef07cea20f6b32081c5db0728eca0f131033688367dfc5555bc  4650  out/R3.tsv
a44218c6d759cadf960d3a5741018cb27b28aa6974d05c5ca50962935f57cbb0  40113 out/R4.tsv
803bf314f5693922c9b9931bc4df62896bd9e10699c8ba55d31bf906305aca77  2161  out/R4-summary.tsv
1cac9af2e61661bed771c69038a72d7674093360f5aa420b8622933ab031757a  26795 out/R5.tsv
bd180a57f82b0202c1b8479452e57d5b9aff5cab94b65993c23ff86022f1b773  1348  out/R5-summary.tsv
14937a7ee0d534ce989ec22e07091eda4455fdac02610bfc87698df39cf22ab5  10202 out/R6.tsv
51e97c68a3e2005662926d4867e2d61fe85c2cdd38aa8966e8afba45be2a7799  551   out/R6-summary.tsv
3aa5c47ab380715eb952b163f709266249234335db517dfa4a1c6316d8cf589b  769   out/files-sha256.tsv
82ff4df929354cced198a5f6428fea878e386c4e9ceffacd45cf65ef9271cec9  879   out/make.tsv
```
out/STOP.txt, 61 bytes, one line. The R4 and R5 per-trial tables carry the two new columns `drain_raw_ms` and `drain_taken_ms` after `drain_ms`.

## Input files, before and after steps 8 to 10
Hashes before and after were equal to out/files-sha256.tsv for every file each step read (outputs in logs t-26, t-28, t-29, t-31, t-32, t-34). Full values are in the step-11 block below. App checks: `tasklist //FI "IMAGENAME eq spatial-ide-shell.exe"` before steps 8, 9 and 10 each printed `INFO: No tasks are running which match the specified criteria.` (also at step 11).

## Step 11 (logs/t-37-step11.log), 2026-12-22T14:00:30Z
```
HEAD d9be1ca76ab973c70daa66c7f5312f914088828f
porcelain: ?? engine/tests/covtrial_probe.rs
b0500f4a53b36c192abf0d152fcc14c63fc8ce0e1356b555e728654a95801326  83216  covtrial_probe.rs
BA    ecd374021e32b099a6360f7383ca5be6fd0f349c5e4f09041ff34cb10ed149c1  151782711
BF    06be02324e021be8194380aacd823a130fd498e837085fdbd53fafae6d855bee  152745984
BF1   43da958fc27cd8ac3a30485a021ad78727066163c87e23f13fcd76d2658fb769  152746183
FC    19e01a4a24ffe8b47c77891924d47ac30868e849d841994c8002593ff5704f03  11132
FDEC  db04ff43a245a885698af847c5b30597cde82b5aff043764f9ceb72e2313be61  11174
FI32  511b8cb578729c04d229a69d4122c4f1cacc682156ed567fb0b229b33ca0452c  10386
FI64  5c863e6f27fc0d3d3e39c280b9c52a440e9472a11e03ceba0a03c8048cc4edbe  11110
P     58a93667fe7c4d302ccb8140df11b3f5f4c5bb685e0b11679125083d91f84f60  391650294
S     fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a  151629665
SF    4b609f76b2e4f8e315dc8a025143300f593c478323f04a60a5ad9f0b8bd2e4f6  152745984
stoplines=1
/c above floor
/d above floor
```
All ten made files in D:/wt-data/covtrial-1221/files-2 equal their records in out/files-sha256.tsv and the make step's table. The first S in D:/wt-data/covtrial-1221/files (the first pass) was not read by any of part two's steps. The probe's hash held (b0500f4a...01326, the second one), HEAD is unchanged and the porcelain shows only the probe. Floors held at every check of part two (the three pre-checks, the three post-checks and step 11), and I printed no figure.

## The raw-figure comparison (ADV-2026-12-21-16 item 3)
The script D:/wt-data/covtrial-1221/logs/t-35-compare.mjs (7767 bytes, sha256 d349e0d938f888161e525808834f8087036bf863bbc3f8950e960df79d3ceac9), written with Write and run as `timeout 120 node <script> > logs/t-36-compare.log 2>&1`, exit 0. Its output is logs/t-36-compare.log (12041 bytes, sha256 f420312545dddba1152841ce4d9aa937d8118ee15926c0d2a1238ebeff918ecc). Script, whole:
```js
// The raw-figure comparison of ADV-2026-12-21-16 item 3, over the rule of ADV-2026-12-21-14 item 2.
// It reads out/R4-summary.tsv and out/R6-summary.tsv and prints, for each cell the rule reads, the
// comparison on drain_ms (the subtracted figure) and on drain_raw_ms (R4 only), each yes or no
// printed from the comparison it names, and whether the two answers agree. It names no choice
// between G and B and applies no "unless" of the rule's last lines.
//
// Terms as the ruling gives them (paraphrase):
//   term 1: on S and on P, no filter: B's p50 drain time <= 0.75 x G's, OR B's read bytes <= 0.5 x G's;
//           it must hold on both files.
//   term 2: on every R4 cell: B's p95 drain time no worse than G's AND B's read bytes no worse than G's.
//   term 3: in R6, in both tile sets: the tiles' p95 time to the first batch beside B no worse than
//           beside G.
//   "no worse": at most one tenth above; for a time, a difference of 50 ms or less also counts.
// Where a term could be read two ways (which read-bytes statistic: p50, p95 or max of the 20 trials),
// all three readings are printed.
import { readFileSync } from "node:fs";

const OUT = "D:/wt-data/covtrial-1221/out";

function table(path) {
  const lines = readFileSync(path, "utf8").split("\n").filter((l) => l.length > 0);
  const head = lines[0].split("\t");
  const rows = new Map();
  for (const l of lines.slice(1)) {
    const f = l.split("\t");
    const o = {};
    head.forEach((h, i) => (o[h] = f[i]));
    rows.set(o.cell, o);
  }
  return { head, rows };
}

const yn = (b) => (b ? "yes" : "no");
const num = (s) => Number.parseFloat(s);

// no worse for a time: ratio test or the 50 ms difference test
function noWorseTime(b, g) {
  const ratio = b <= g * 1.1;
  const abs = b - g <= 50;
  return { ratio, abs, ok: ratio || abs };
}
function noWorseBytes(b, g) {
  const ratio = b <= g * 1.1;
  return { ratio, ok: ratio };
}

const r4 = table(`${OUT}/R4-summary.tsv`);
const r6 = table(`${OUT}/R6-summary.tsv`);
console.log(`R4-summary columns: ${r4.head.join(",")}`);
console.log(`R6-summary columns: ${r6.head.join(",")}`);
console.log("");

function get(t, cell) {
  const r = t.rows.get(cell);
  if (!r) {
    console.log(`MISSING CELL ${cell}`);
    return null;
  }
  return r;
}

let allAgree = true;
let nRuleCells = 0;
let nAgree = 0;

// ---- term 1 ----
console.log("TERM 1: S and P with no filter; B p50 drain <= 0.75 x G p50, or B read bytes <= 0.5 x G read bytes");
const term1 = {};
for (const file of ["S", "P"]) {
  const g = get(r4, `q.${file}.G.none.-.auto`);
  const b = get(r4, `q.${file}.B.none.-.auto`);
  if (!g || !b) continue;
  const res = {};
  for (const [fig, col] of [["drain_ms", "drain_p50_ms"], ["drain_raw_ms", "drain_raw_p50_ms"]]) {
    const bv = num(b[col]);
    const gv = num(g[col]);
    const t = bv <= 0.75 * gv;
    res[fig] = t;
    console.log(`  ${file} ${fig}: B p50 ${b[col]} ms, G p50 ${g[col]} ms, 0.75 x G = ${(0.75 * gv).toFixed(3)} ms; B <= 0.75 x G: ${yn(t)}`);
  }
  const reads = {};
  for (const stat of ["read_p50", "read_p95", "read_max"]) {
    const bv = num(b[stat]);
    const gv = num(g[stat]);
    const t = bv <= 0.5 * gv;
    reads[stat] = t;
    console.log(`  ${file} ${stat}: B ${b[stat]} bytes, G ${g[stat]} bytes, 0.5 x G = ${(0.5 * gv).toFixed(0)}; B <= 0.5 x G: ${yn(t)}`);
  }
  term1[file] = { res, reads };
}
for (const file of ["S", "P"]) {
  if (!term1[file]) continue;
  for (const stat of ["read_p50", "read_p95", "read_max"]) {
    const sub = term1[file].res.drain_ms || term1[file].reads[stat];
    const raw = term1[file].res.drain_raw_ms || term1[file].reads[stat];
    const agree = sub === raw;
    nRuleCells++;
    if (agree) nAgree++;
    else allAgree = false;
    console.log(`  ${file} (time OR bytes, read reading ${stat}): on drain_ms ${yn(sub)}, on drain_raw_ms ${yn(raw)}; the two answers agree: ${yn(agree)}`);
  }
}
for (const stat of ["read_p50", "read_p95", "read_max"]) {
  if (!term1.S || !term1.P) continue;
  const sub = (term1.S.res.drain_ms || term1.S.reads[stat]) && (term1.P.res.drain_ms || term1.P.reads[stat]);
  const raw = (term1.S.res.drain_raw_ms || term1.S.reads[stat]) && (term1.P.res.drain_raw_ms || term1.P.reads[stat]);
  console.log(`  TERM 1 holds on both files (read reading ${stat}): on drain_ms ${yn(sub)}, on drain_raw_ms ${yn(raw)}; agree: ${yn(sub === raw)}`);
}
console.log("");

// ---- term 2 ----
console.log("TERM 2: every R4 cell; B p95 drain no worse than G p95 (ratio <= 1.1 or difference <= 50 ms), and B read bytes no worse than G (<= 1.1)");
const pairs = [];
for (const cell of r4.rows.keys()) {
  const p = cell.split(".");
  if (p[2] === "G") {
    const bcell = [p[0], p[1], "B", ...p.slice(3)].join(".");
    pairs.push([cell, bcell, `${p[1]}/${p[3]}`]);
  }
}
console.log(`  pairs found: ${pairs.length}`);
const term2 = [];
for (const [gc, bc, name] of pairs) {
  const g = get(r4, gc);
  const b = get(r4, bc);
  if (!g || !b) continue;
  const timeRes = {};
  for (const [fig, col] of [["drain_ms", "drain_p95_ms"], ["drain_raw_ms", "drain_raw_p95_ms"]]) {
    const bv = num(b[col]);
    const gv = num(g[col]);
    const r = noWorseTime(bv, gv);
    timeRes[fig] = r.ok;
    console.log(`  ${name} ${fig}: B p95 ${b[col]} ms, G p95 ${g[col]} ms, G x 1.1 = ${(gv * 1.1).toFixed(3)}, B - G = ${(bv - gv).toFixed(3)} ms; ratio test ${yn(r.ratio)}, 50 ms test ${yn(r.abs)}; no worse: ${yn(r.ok)}`);
  }
  const readRes = {};
  for (const stat of ["read_p50", "read_p95", "read_max"]) {
    const bv = num(b[stat]);
    const gv = num(g[stat]);
    const r = noWorseBytes(bv, gv);
    readRes[stat] = r.ok;
    console.log(`  ${name} ${stat}: B ${b[stat]} bytes, G ${g[stat]} bytes, G x 1.1 = ${(gv * 1.1).toFixed(0)}; B <= G x 1.1: ${yn(r.ok)}`);
  }
  for (const stat of ["read_p50", "read_p95", "read_max"]) {
    const sub = timeRes.drain_ms && readRes[stat];
    const raw = timeRes.drain_raw_ms && readRes[stat];
    const agree = sub === raw;
    nRuleCells++;
    if (agree) nAgree++;
    else allAgree = false;
    console.log(`  ${name} (time AND bytes, read reading ${stat}): on drain_ms ${yn(sub)}, on drain_raw_ms ${yn(raw)}; agree: ${yn(agree)}`);
  }
  term2.push({ name, timeRes, readRes });
}
for (const stat of ["read_p50", "read_p95", "read_max"]) {
  const sub = term2.every((c) => c.timeRes.drain_ms && c.readRes[stat]);
  const raw = term2.every((c) => c.timeRes.drain_raw_ms && c.readRes[stat]);
  console.log(`  TERM 2 holds on every R4 cell (read reading ${stat}): on drain_ms ${yn(sub)}, on drain_raw_ms ${yn(raw)}; agree: ${yn(sub === raw)}; cells: ${term2.length}`);
}
console.log("");

// ---- term 3 ----
console.log("TERM 3: R6, both tile sets; tiles' p95 first-batch time beside B no worse than beside G (R6 has no raw figure)");
const term3 = [];
for (const tiles of ["NQ", "Q64x3"]) {
  const g = get(r6, `r6.S.G.none.${tiles}.auto`);
  const b = get(r6, `r6.S.B.none.${tiles}.auto`);
  if (!g || !b) continue;
  const bv = num(b.tile_first_p95_ms);
  const gv = num(g.tile_first_p95_ms);
  const r = noWorseTime(bv, gv);
  term3.push(r.ok);
  console.log(`  ${tiles}: B p95 ${b.tile_first_p95_ms} ms, G p95 ${g.tile_first_p95_ms} ms, G x 1.1 = ${(gv * 1.1).toFixed(3)}, B - G = ${(bv - gv).toFixed(3)} ms; ratio test ${yn(r.ratio)}, 50 ms test ${yn(r.abs)}; no worse: ${yn(r.ok)}`);
}
console.log(`  TERM 3 holds in both tile sets: ${yn(term3.length === 2 && term3.every((x) => x))}; tile sets read: ${term3.length}`);
console.log("");

console.log(`RULE CELLS READ ON BOTH FIGURES (R4 term 1 and term 2, counted per read reading): ${nRuleCells}; answers that agree: ${nAgree}; every answer agrees: ${yn(allAgree)}`);
console.log("This script names no choice between G and B.");
```
Output, whole (logs/t-36-compare.log; the lines that print a number are printed from the table's own figures):
```
R4-summary columns: cell,n,rows,kept,drain_p50_ms,drain_p95_ms,drain_max_ms,read_p50,read_p95,read_max,drain_raw_p50_ms,drain_raw_p95_ms,drain_raw_max_ms
R6-summary columns: cell,tile_n,tile_first_p50_ms,tile_first_p95_ms,tile_first_max_ms,file_n,file_drain_p50_ms,file_drain_p95_ms,file_drain_max_ms

TERM 1: S and P with no filter; B p50 drain <= 0.75 x G p50, or B read bytes <= 0.5 x G read bytes
  S drain_ms: B p50 25.698 ms, G p50 129.770 ms, 0.75 x G = 97.328 ms; B <= 0.75 x G: yes
  S drain_raw_ms: B p50 25.698 ms, G p50 129.770 ms, 0.75 x G = 97.328 ms; B <= 0.75 x G: yes
  S read_p50: B 3643922 bytes, G 151668142 bytes, 0.5 x G = 75834071; B <= 0.5 x G: yes
  S read_p95: B 3643922 bytes, G 151668142 bytes, 0.5 x G = 75834071; B <= 0.5 x G: yes
  S read_max: B 3643922 bytes, G 151668142 bytes, 0.5 x G = 75834071; B <= 0.5 x G: yes
  P drain_ms: B p50 207.519 ms, G p50 359.444 ms, 0.75 x G = 269.583 ms; B <= 0.75 x G: yes
  P drain_raw_ms: B p50 207.519 ms, G p50 359.444 ms, 0.75 x G = 269.583 ms; B <= 0.75 x G: yes
  P read_p50: B 34728492 bytes, G 392139915 bytes, 0.5 x G = 196069958; B <= 0.5 x G: yes
  P read_p95: B 34728492 bytes, G 392139961 bytes, 0.5 x G = 196069981; B <= 0.5 x G: yes
  P read_max: B 34728492 bytes, G 392140125 bytes, 0.5 x G = 196070063; B <= 0.5 x G: yes
  S (time OR bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; the two answers agree: yes
  S (time OR bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; the two answers agree: yes
  S (time OR bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; the two answers agree: yes
  P (time OR bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; the two answers agree: yes
  P (time OR bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; the two answers agree: yes
  P (time OR bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; the two answers agree: yes
  TERM 1 holds on both files (read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  TERM 1 holds on both files (read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  TERM 1 holds on both files (read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes

TERM 2: every R4 cell; B p95 drain no worse than G p95 (ratio <= 1.1 or difference <= 50 ms), and B read bytes no worse than G (<= 1.1)
  pairs found: 10
  S/none drain_ms: B p95 30.890 ms, G p95 160.326 ms, G x 1.1 = 176.359, B - G = -129.436 ms; ratio test yes, 50 ms test yes; no worse: yes
  S/none drain_raw_ms: B p95 30.890 ms, G p95 160.326 ms, G x 1.1 = 176.359, B - G = -129.436 ms; ratio test yes, 50 ms test yes; no worse: yes
  S/none read_p50: B 3643922 bytes, G 151668142 bytes, G x 1.1 = 166834956; B <= G x 1.1: yes
  S/none read_p95: B 3643922 bytes, G 151668142 bytes, G x 1.1 = 166834956; B <= G x 1.1: yes
  S/none read_max: B 3643922 bytes, G 151668142 bytes, G x 1.1 = 166834956; B <= G x 1.1: yes
  S/none (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  S/none (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  S/none (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  SF/none drain_ms: B p95 30.728 ms, G p95 158.508 ms, G x 1.1 = 174.359, B - G = -127.780 ms; ratio test yes, 50 ms test yes; no worse: yes
  SF/none drain_raw_ms: B p95 30.728 ms, G p95 158.508 ms, G x 1.1 = 174.359, B - G = -127.780 ms; ratio test yes, 50 ms test yes; no worse: yes
  SF/none read_p50: B 3647154 bytes, G 151671374 bytes, G x 1.1 = 166838511; B <= G x 1.1: yes
  SF/none read_p95: B 3647154 bytes, G 151671374 bytes, G x 1.1 = 166838511; B <= G x 1.1: yes
  SF/none read_max: B 3647154 bytes, G 151671374 bytes, G x 1.1 = 166838511; B <= G x 1.1: yes
  SF/none (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  SF/none (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  SF/none (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  SF/fI drain_ms: B p95 28.047 ms, G p95 112.197 ms, G x 1.1 = 123.417, B - G = -84.150 ms; ratio test yes, 50 ms test yes; no worse: yes
  SF/fI drain_raw_ms: B p95 28.047 ms, G p95 112.197 ms, G x 1.1 = 123.417, B - G = -84.150 ms; ratio test yes, 50 ms test yes; no worse: yes
  SF/fI read_p50: B 2152761 bytes, G 77345508 bytes, G x 1.1 = 85080059; B <= G x 1.1: yes
  SF/fI read_p95: B 2152761 bytes, G 77345508 bytes, G x 1.1 = 85080059; B <= G x 1.1: yes
  SF/fI read_max: B 2152761 bytes, G 77345508 bytes, G x 1.1 = 85080059; B <= G x 1.1: yes
  SF/fI (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  SF/fI (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  SF/fI (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  SF/fF drain_ms: B p95 166.866 ms, G p95 189.329 ms, G x 1.1 = 208.262, B - G = -22.463 ms; ratio test yes, 50 ms test yes; no worse: yes
  SF/fF drain_raw_ms: B p95 166.866 ms, G p95 189.329 ms, G x 1.1 = 208.262, B - G = -22.463 ms; ratio test yes, 50 ms test yes; no worse: yes
  SF/fF read_p50: B 152226181 bytes, G 152226181 bytes, G x 1.1 = 167448799; B <= G x 1.1: yes
  SF/fF read_p95: B 152226181 bytes, G 152226181 bytes, G x 1.1 = 167448799; B <= G x 1.1: yes
  SF/fF read_max: B 152226181 bytes, G 152226181 bytes, G x 1.1 = 167448799; B <= G x 1.1: yes
  SF/fF (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  SF/fF (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  SF/fF (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF/none drain_ms: B p95 153.769 ms, G p95 166.767 ms, G x 1.1 = 183.444, B - G = -12.998 ms; ratio test yes, 50 ms test yes; no worse: yes
  BF/none drain_raw_ms: B p95 153.780 ms, G p95 166.801 ms, G x 1.1 = 183.481, B - G = -13.021 ms; ratio test yes, 50 ms test yes; no worse: yes
  BF/none read_p50: B 151671374 bytes, G 151671374 bytes, G x 1.1 = 166838511; B <= G x 1.1: yes
  BF/none read_p95: B 151671374 bytes, G 151671374 bytes, G x 1.1 = 166838511; B <= G x 1.1: yes
  BF/none read_max: B 151671374 bytes, G 151671374 bytes, G x 1.1 = 166838511; B <= G x 1.1: yes
  BF/none (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF/none (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF/none (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF/fI drain_ms: B p95 100.892 ms, G p95 112.381 ms, G x 1.1 = 123.619, B - G = -11.489 ms; ratio test yes, 50 ms test yes; no worse: yes
  BF/fI drain_raw_ms: B p95 100.920 ms, G p95 112.403 ms, G x 1.1 = 123.643, B - G = -11.483 ms; ratio test yes, 50 ms test yes; no worse: yes
  BF/fI read_p50: B 77345508 bytes, G 77345508 bytes, G x 1.1 = 85080059; B <= G x 1.1: yes
  BF/fI read_p95: B 77345508 bytes, G 77345508 bytes, G x 1.1 = 85080059; B <= G x 1.1: yes
  BF/fI read_max: B 77345508 bytes, G 77345508 bytes, G x 1.1 = 85080059; B <= G x 1.1: yes
  BF/fI (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF/fI (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF/fI (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF/fF drain_ms: B p95 156.389 ms, G p95 166.375 ms, G x 1.1 = 183.013, B - G = -9.986 ms; ratio test yes, 50 ms test yes; no worse: yes
  BF/fF drain_raw_ms: B p95 156.401 ms, G p95 166.400 ms, G x 1.1 = 183.040, B - G = -9.999 ms; ratio test yes, 50 ms test yes; no worse: yes
  BF/fF read_p50: B 152226181 bytes, G 152226181 bytes, G x 1.1 = 167448799; B <= G x 1.1: yes
  BF/fF read_p95: B 152226181 bytes, G 152226181 bytes, G x 1.1 = 167448799; B <= G x 1.1: yes
  BF/fF read_max: B 152226181 bytes, G 152226181 bytes, G x 1.1 = 167448799; B <= G x 1.1: yes
  BF/fF (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF/fF (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF/fF (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BA/none drain_ms: B p95 521.246 ms, G p95 574.468 ms, G x 1.1 = 631.915, B - G = -53.222 ms; ratio test yes, 50 ms test yes; no worse: yes
  BA/none drain_raw_ms: B p95 521.664 ms, G p95 575.041 ms, G x 1.1 = 632.545, B - G = -53.377 ms; ratio test yes, 50 ms test yes; no worse: yes
  BA/none read_p50: B 150702636 bytes, G 150702636 bytes, G x 1.1 = 165772900; B <= G x 1.1: yes
  BA/none read_p95: B 150702636 bytes, G 150702636 bytes, G x 1.1 = 165772900; B <= G x 1.1: yes
  BA/none read_max: B 150702636 bytes, G 150702636 bytes, G x 1.1 = 165772900; B <= G x 1.1: yes
  BA/none (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BA/none (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BA/none (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  P/none drain_ms: B p95 250.632 ms, G p95 423.668 ms, G x 1.1 = 466.035, B - G = -173.036 ms; ratio test yes, 50 ms test yes; no worse: yes
  P/none drain_raw_ms: B p95 250.632 ms, G p95 423.668 ms, G x 1.1 = 466.035, B - G = -173.036 ms; ratio test yes, 50 ms test yes; no worse: yes
  P/none read_p50: B 34728492 bytes, G 392139915 bytes, G x 1.1 = 431353907; B <= G x 1.1: yes
  P/none read_p95: B 34728492 bytes, G 392139961 bytes, G x 1.1 = 431353957; B <= G x 1.1: yes
  P/none read_max: B 34728492 bytes, G 392140125 bytes, G x 1.1 = 431354138; B <= G x 1.1: yes
  P/none (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  P/none (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  P/none (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF1/none drain_ms: B p95 68.699 ms, G p95 177.413 ms, G x 1.1 = 195.154, B - G = -108.714 ms; ratio test yes, 50 ms test yes; no worse: yes
  BF1/none drain_raw_ms: B p95 68.712 ms, G p95 177.443 ms, G x 1.1 = 195.187, B - G = -108.731 ms; ratio test yes, 50 ms test yes; no worse: yes
  BF1/none read_p50: B 42958201 bytes, G 151671573 bytes, G x 1.1 = 166838730; B <= G x 1.1: yes
  BF1/none read_p95: B 42958201 bytes, G 151671573 bytes, G x 1.1 = 166838730; B <= G x 1.1: yes
  BF1/none read_max: B 42958201 bytes, G 151671573 bytes, G x 1.1 = 166838730; B <= G x 1.1: yes
  BF1/none (time AND bytes, read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF1/none (time AND bytes, read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes
  BF1/none (time AND bytes, read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes
  TERM 2 holds on every R4 cell (read reading read_p50): on drain_ms yes, on drain_raw_ms yes; agree: yes; cells: 10
  TERM 2 holds on every R4 cell (read reading read_p95): on drain_ms yes, on drain_raw_ms yes; agree: yes; cells: 10
  TERM 2 holds on every R4 cell (read reading read_max): on drain_ms yes, on drain_raw_ms yes; agree: yes; cells: 10

TERM 3: R6, both tile sets; tiles' p95 first-batch time beside B no worse than beside G (R6 has no raw figure)
  NQ: B p95 113.080 ms, G p95 213.008 ms, G x 1.1 = 234.309, B - G = -99.928 ms; ratio test yes, 50 ms test yes; no worse: yes
  Q64x3: B p95 114.986 ms, G p95 223.674 ms, G x 1.1 = 246.041, B - G = -108.688 ms; ratio test yes, 50 ms test yes; no worse: yes
  TERM 3 holds in both tile sets: yes; tile sets read: 2

RULE CELLS READ ON BOTH FIGURES (R4 term 1 and term 2, counted per read reading): 36; answers that agree: 36; every answer agrees: yes
This script names no choice between G and B.
```
The script does not apply the rule's last lines ("where a cell the rule needs is missing") or name a choice; it names none. Every rule cell the table has was present (10 R4 pairs, 2 R6 tile sets).

## Points of the plan or the rulings I read one way where they could be read another
- **Which read-bytes statistic** (item 2 of ADV-2026-12-21-14): printed all three (p50, p95, max over the 20 trials); the answers do not differ between them in any cell.
- **"No worse" for read bytes** uses the one-tenth ratio only; the 50 ms test applies to times only, as the ruling's wording has it.
- **Term 1 "p50 ... at most three quarters"** read as B <= 0.75 x G on the summary's three-decimal figures; **"on S and on P, with no filter"** read as the cells S/none and P/none.
- **Term 2 "every cell of R4"** read as the 10 G/B pairs of the 20 R4 cells (S/none, SF/none, SF/fI, SF/fF, BF/none, BF/fI, BF/fF, BA/none, P/none, BF1/none).
- **Term 3** read on `tile_first_p95_ms` of the summary, pooled over the tiles and trials as ADV-2026-12-21-16 item 5 has it; R6 has no raw figure.
- **"Raw and subtracted agree on every rule cell"**: read as every rule cell of R4 (the 12 R4 cells term 1 and 2 read, counted per read reading as 36 answers). R6's term has one figure, so it is not part of that count.
- R4 and R5 times are warm-cache times at the engine's drain, one process per trial; they make no claim on a budget of docs/08.
- The package name `spatial-engine` for the brief's `spatial_engine`, as before.

## The limits the report names
- S is in raster order, and the trial shows nothing for a file in no spatial order (ADV-2026-12-21-14 item 5).
- Cancel latency, lease occupancy and a cold cache are not measured (item 6).
- The two filter predicates (`"k" >= 50001` and `"f" >= 50001`) and SF's NaN pattern (NaN where id % 1024 = 0) did not pass admission (item 7).

Nothing of mine is running. Files left in place, nothing removed: D:/wt-data/covtrial-1221/files (the first S), files-2 (the ten files), out, logs (t-01 to t-37, m-01 to m-09), the target D:/wt-targets/covtrial-1221 and the worktree.

REPORT PATH: state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-11-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the report whole as it arrived, its lines without the two-space indent the message frame adds (35104 bytes, sha256 5ced8c22551ceb6b7bfa23e6d804e95909dcbdc3ccb2c7f2e8a6f6b3848ed2bb). Its three summary tables, its script and the script's output were set in from the files on disk, each first checked against the sha256 the report gives or against the message.

**The custodian's own recomputation** (asked for by the advisor's message of 2026-12-22). How it was done: a script of the custodian's, not the tester's, read the per-trial tables out/R4.tsv and out/R6.tsv and not the summaries; it took nearest-rank percentiles (the value at place ceil(p x n / 100) of the sorted values; n is 20 for each R4 cell and for the one-tile set, 60 for the three-tile set); it worked out the p50 and p95 of `drain_ms`, `drain_raw_ms` and the read bytes for each of the 20 cells of R4, and of the tiles' first-batch times for the six cells of R6; and it then applied the three terms of ADV-2026-12-21-14 item 2 to its own figures, the "no worse" of that item included.

What it found:
- No p50 or p95 differs from the summaries, in any cell of R4 or R6. Each R4 cell has 20 trials, with the same rows and kept counts in each.
- Term 1 holds on both files: on S, B's p50 is 0.198 of G's and its read bytes 0.024 of G's; on P, 0.577 and 0.089.
- Term 2 holds on all 10 pairs. B's p95 as a part of G's: S 0.193; SF 0.194; SF with fI 0.250; SF with fF 0.881; BF 0.922; BF with fI 0.898; BF with fF 0.940; BA 0.907; P 0.592; BF1 0.387. B's read bytes are above G's in no pair.
- Term 3 holds in both tile sets: 0.531 with one tile, 0.514 with three.
- The raw and the subtracted figures give the same answers in terms 1 and 2.

The three per-trial tables of the timed runs are filed beside this report, byte for byte: state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-11-r4-per-trial.tsv (sha256 a44218c6d759cadf960d3a5741018cb27b28aa6974d05c5ca50962935f57cbb0); state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-11-r5-per-trial.tsv (sha256 1cac9af2e61661bed771c69038a72d7674093360f5aa420b8622933ab031757a); state/consults/2026-12-22-covering-value-fault-the-trial-run-steps-4-to-11-r6-per-trial.tsv (sha256 14937a7ee0d534ce989ec22e07091eda4455fdac02610bfc87698df39cf22ab5). The recomputation names no choice between G and B: that is the advisor's (item 2).
