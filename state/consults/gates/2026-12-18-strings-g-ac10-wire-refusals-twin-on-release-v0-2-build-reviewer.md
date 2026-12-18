VERDICT: PASS WITH NOTES — cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2 @ 3e83f456473c336244feea36eea68d65556d7745; files 13 of 13; lines 343 (ceiling 343); patch equal; own byte check FAIL; port equality holds; clauses hold 19 of 19; comments true; fixtures equal; mutations as recorded 10 of 10; clippy no new finding; checks before the lease unchanged; 20c holds; detail shown in Console row, Table tab Filtered scope, Filter panel, clause cards, command bar note; draft mark before map strip, Console row, Table tab Filtered scope, Filter panel, clause cards, command bar note after Console row, Table tab Filtered scope, Filter panel, clause cards, command bar note; ordinary use reaches none; rules kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches the shell app through its Tauri `viewport_query` command, and the cargo integration-test binaries `b1_projection_hostile_names` and `skp_projection`

The own byte check FAIL is a fault in this gate's own script. It stopped on its parsing guard before making any comparison (check 3). I did not edit it and did not rerun it. Nothing of the piece failed. Separate evidence I computed (check 3, last part) ties the branch's bytes to bytes that main's reviewer gate already byte-checked. On my reading the piece has no Correctness or Evidence finding. Whether a corrected byte-check run is still owed is the custodian's call (an instrument fault), or the advisor's.

Gate facts. HEAD 3e83f456473c336244feea36eea68d65556d7745. BASE 1ead5893d5a5bbe1f74596594087c9f23ce761c8. Range BASE...HEAD. Checkout D:/wt/wiretwin, read only, no fetch. Records are read as git objects at R = cdecb95a5e856de33ba96cfbb3ffa92bb1c7451c. PR 444's net diff is 013e36790825b61c89922756a2af1b6c7be674f3..7789dc3b78f3eb0a1db6f340e566b3f547821476. My outputs are in D:/wt-data/wiretwin-gate-1218/r. The worker's are in D:/wt-data/wiretwin-build-1218/w.

## Check 1. Files and ceiling

Commands, paraphrased; each call printed rc=0:
- `git -C D:/wt/wiretwin diff --numstat` over BASE...HEAD, into r-10-numstat-head.txt.
- `git -C D:/wt/wiretwin log --format="%H %P"` over BASE..HEAD, into r-11-log.txt.
- `git -C D:/wt/wiretwin diff --numstat 013e3679… 7789dc3b…`, into r-12-numstat-pr444-all.txt.
- `node r-13-check1.mjs > r-14-check1.out`, rc=0.

r-11-log.txt, whole:
```
3e83f456473c336244feea36eea68d65556d7745 1ead5893d5a5bbe1f74596594087c9f23ce761c8
```
There is one commit, its one parent is BASE, and there is no merge.

Script r-13-check1.mjs, whole:
```js
import { readFileSync } from "node:fs";
const O = "D:/wt-data/wiretwin-gate-1218/r/";
const TABLE = [
  "engine/src/attributes.rs",
  "engine/tests/b1_projection_hostile_names.rs",
  "kernel/src/skp.rs",
  "kernel/tests/skp_projection.rs",
  "protocol/skp/SKP-V0.md",
  "protocol/skp/tests/data/v0-error-projection_column_duplicated.json",
  "protocol/skp/tests/data/v0-error-projection_column_is_geometry.json",
  "protocol/skp/tests/data/v0-error-projection_column_is_identity.json",
  "protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json",
  "protocol/skp/tests/data/v0-error-projection_column_unknown.json",
  "protocol/skp/tests/data/v0-error-projection_empty_list.json",
  "protocol/skp/tests/data/v0-error-projection_too_many_columns.json",
  "protocol/skp/tests/data/v0-error-projection_type_not_admitted.json",
];
function parse(f) {
  const m = new Map();
  for (const l of readFileSync(O + f, "utf8").split("\n")) {
    if (!l) continue;
    const [a, d, p] = l.split("\t");
    m.set(p, [Number(a), Number(d)]);
  }
  return m;
}
const head = parse("r-10-numstat-head.txt");
const pr = parse("r-12-numstat-pr444-all.txt");
let bad = 0, ins = 0, del = 0;
for (const p of new Set([...head.keys(), ...pr.keys(), ...TABLE])) {
  const h = head.get(p), q = pr.get(p);
  const inTable = TABLE.includes(p);
  const eq = h && q && h[0] === q[0] && h[1] === q[1];
  if (!eq || !inTable) bad++;
  console.log(`${eq && inTable ? "EQUAL" : "DIFFER"} ${p} head=${h ? h.join("/") : "absent"} pr444=${q ? q.join("/") : "absent"} in_table=${inTable}`);
  if (h) { ins += h[0]; del += h[1]; }
}
const total = ins + del;
console.log(`${head.size === 13 ? "EQUAL" : "DIFFER"} files head=${head.size} want=13`);
console.log(`${total === 343 ? "EQUAL" : "DIFFER"} lines head in=${ins} out=${del} total=${total} ceiling=343`);
const log = readFileSync(O + "r-11-log.txt", "utf8").trim().split("\n");
const one = log.length === 1 && log[0].split(" ").length === 2 && log[0].split(" ")[1] === "1ead5893d5a5bbe1f74596594087c9f23ce761c8";
console.log(`${one ? "EQUAL" : "DIFFER"} commits=${log.length} parents_of_first=${log[0].split(" ").length - 1} parent_is_base=${one}`);
if (head.size !== 13 || total !== 343 || !one) bad++;
console.log(`summary bad=${bad}`);
process.exit(bad ? 1 : 0);
```
r-14-check1.out, whole (rc=0):
```
EQUAL engine/src/attributes.rs head=127/30 pr444=127/30 in_table=true
EQUAL engine/tests/b1_projection_hostile_names.rs head=2/0 pr444=2/0 in_table=true
EQUAL kernel/src/skp.rs head=6/6 pr444=6/6 in_table=true
EQUAL kernel/tests/skp_projection.rs head=153/1 pr444=153/1 in_table=true
EQUAL protocol/skp/SKP-V0.md head=2/0 pr444=2/0 in_table=true
EQUAL protocol/skp/tests/data/v0-error-projection_column_duplicated.json head=1/1 pr444=1/1 in_table=true
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_geometry.json head=1/1 pr444=1/1 in_table=true
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_identity.json head=1/1 pr444=1/1 in_table=true
EQUAL protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json head=1/1 pr444=1/1 in_table=true
EQUAL protocol/skp/tests/data/v0-error-projection_column_unknown.json head=1/1 pr444=1/1 in_table=true
EQUAL protocol/skp/tests/data/v0-error-projection_empty_list.json head=1/1 pr444=1/1 in_table=true
EQUAL protocol/skp/tests/data/v0-error-projection_too_many_columns.json head=1/1 pr444=1/1 in_table=true
EQUAL protocol/skp/tests/data/v0-error-projection_type_not_admitted.json head=1/1 pr444=1/1 in_table=true
EQUAL files head=13 want=13
EQUAL lines head in=298 out=45 total=343 ceiling=343
EQUAL commits=1 parents_of_first=1 parent_is_base=true
summary bad=0
```
PR 444's full numstat is exactly these 13 files.

## Check 2. The patch, and the one excepted span

Commands, paraphrased; each rc=0:
- `git diff 013e3679… 7789dc3b… -- <the 13 paths>` into r-15-pr444-net.diff.
- `git diff` BASE HEAD into r-16-head.diff.
- `node r-17-check2.mjs > r-18-check2.out`, rc=0.

Script r-17-check2.mjs, whole:
```js
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const O = "D:/wt-data/wiretwin-gate-1218/r/";
const W = "D:/wt-data/wiretwin-build-1218/w/";
const sha = (b) => createHash("sha256").update(b).digest("hex");
const patch = readFileSync(O + "r-15-pr444-net.diff");
const wpatch = readFileSync(W + "w-03-pr444-net.diff");
const WANT_SIZE = 29787, WANT_SHA = "066215adb84459a3b7fc6178ade487d03ad7ead993f039f855aab210dd5b14ca";
let bad = 0;
const pr = (ok, s) => { if (!ok) bad++; console.log(`${ok ? "EQUAL" : "DIFFER"} ${s}`); };
pr(patch.length === WANT_SIZE, `patch size mine=${patch.length} form_gate=${WANT_SIZE}`);
pr(sha(patch) === WANT_SHA, `patch sha256 mine=${sha(patch)} form_gate=${WANT_SHA}`);
pr(Buffer.compare(patch, wpatch) === 0, `patch bytes mine vs worker w-03 (worker size=${wpatch.length} sha256=${sha(wpatch)})`);
// split a unified diff into files -> hunks (body lines only, header numbers dropped)
function parse(text) {
  const files = new Map();
  let cur = null, hunk = null;
  for (const l of text.split("\n")) {
    if (l.startsWith("diff --git ")) { cur = { hunks: [], headers: [] }; files.set(l.split(" b/")[1], cur); hunk = null; continue; }
    if (!cur) continue;
    if (l.startsWith("@@")) { hunk = { header: l, body: [] }; cur.hunks.push(hunk); continue; }
    if (!hunk) { cur.headers.push(l); continue; }
    hunk.body.push(l);
  }
  return files;
}
const P = parse(patch.toString("utf8"));
const H = parse(readFileSync(O + "r-16-head.diff", "utf8"));
pr(P.size === 13 && H.size === 13, `file count patch=${P.size} head=${H.size}`);
const spans = [];
for (const [f, p] of P) {
  const h = H.get(f);
  if (!h) { pr(false, `${f} absent in head diff`); continue; }
  pr(p.hunks.length === h.hunks.length, `${f} hunks patch=${p.hunks.length} head=${h.hunks.length}`);
  // old/new mode or index lines other than the blob ids
  const hdr = (x) => x.headers.filter((l) => !l.startsWith("index ")).join("|");
  pr(hdr(p) === hdr(h), `${f} non-index file headers equal`);
  for (let i = 0; i < Math.min(p.hunks.length, h.hunks.length); i++) {
    const a = p.hunks[i].body, b = h.hunks[i].body;
    // trailing "" from final newline split only on the last hunk of the last file; trim trailing empty strings
    while (a.length && a[a.length - 1] === "") a.pop();
    while (b.length && b[b.length - 1] === "") b.pop();
    let diffs = [];
    for (let j = 0; j < Math.max(a.length, b.length); j++) if (a[j] !== b[j]) diffs.push(j);
    if (diffs.length === 0) {
      pr(true, `${f} hunk ${i + 1} body lines=${a.length} (patch header "${p.hunks[i].header.split(" @@")[0]} @@" head header "${h.hunks[i].header.split(" @@")[0]} @@")`);
    } else {
      // allow exactly one differing line, in SKP-V0.md, both '+' lines, differing only in a YYYY-MM-DD span
      let ok = f === "protocol/skp/SKP-V0.md" && diffs.length === 1 && a.length === b.length;
      if (ok) {
        const x = a[diffs[0]], y = b[diffs[0]];
        let s = 0; while (s < x.length && x[s] === y[s]) s++;
        let e = 0; while (e < x.length - s && x[x.length - 1 - e] === y[y.length - 1 - e]) e++;
        const xs = x.slice(s, x.length - e), ys = y.slice(s, y.length - e);
        // widen to the whole date token
        const ds = x.indexOf("Dated note (") + "Dated note (".length;
        const xd = x.slice(ds, ds + 10), yd = y.slice(ds, ds + 10);
        const masked = x.slice(0, ds) + "<DATE>" + x.slice(ds + 10) === y.slice(0, ds) + "<DATE>" + y.slice(ds + 10);
        ok = ok && x.startsWith("+") && y.startsWith("+") && /^\d{4}-\d{2}-\d{2}$/.test(xd) && /^\d{4}-\d{2}-\d{2}$/.test(yd) && masked && s >= ds && s + xs.length <= ds + 10;
        spans.push({ f, hunk: i + 1, line: diffs[0], patch: xd, head: yd, diffChars: `${JSON.stringify(xs)} -> ${JSON.stringify(ys)}`, charOffset: ds });
      }
      pr(ok, `${f} hunk ${i + 1} body lines=${a.length} differing body lines=${diffs.length}${ok ? " (the dated note's date span only)" : ""}`);
    }
  }
}
for (const f of H.keys()) if (!P.has(f)) pr(false, `${f} in head diff, not in patch`);
for (const s of spans) console.log(`SPAN file=${s.f} hunk=${s.hunk} body_line_index=${s.line} chars ${s.charOffset}..${s.charOffset + 10} of the '+' line, after "Dated note (": patch=${s.patch} head=${s.head}; differing chars ${s.diffChars}`);
console.log(`${spans.length === 1 ? "EQUAL" : "DIFFER"} excepted spans=${spans.length} want=1`);
if (spans.length !== 1) bad++;
console.log(`summary bad=${bad}`);
process.exit(bad ? 1 : 0);
```
r-18-check2.out, whole (rc=0):
```
EQUAL patch size mine=29787 form_gate=29787
EQUAL patch sha256 mine=066215adb84459a3b7fc6178ade487d03ad7ead993f039f855aab210dd5b14ca form_gate=066215adb84459a3b7fc6178ade487d03ad7ead993f039f855aab210dd5b14ca
EQUAL patch bytes mine vs worker w-03 (worker size=29787 sha256=066215adb84459a3b7fc6178ade487d03ad7ead993f039f855aab210dd5b14ca)
EQUAL file count patch=13 head=13
EQUAL engine/src/attributes.rs hunks patch=6 head=6
EQUAL engine/src/attributes.rs non-index file headers equal
EQUAL engine/src/attributes.rs hunk 1 body lines=48 (patch header "@@ -197,27 +197,42 @@" head header "@@ -197,27 +197,42 @@")
EQUAL engine/src/attributes.rs hunk 2 body lines=48 (patch header "@@ -229,24 +244,34 @@" head header "@@ -229,24 +244,34 @@")
EQUAL engine/src/attributes.rs hunk 3 body lines=54 (patch header "@@ -256,24 +281,45 @@" head header "@@ -256,24 +281,45 @@")
EQUAL engine/src/attributes.rs hunk 4 body lines=8 (patch header "@@ -383,7 +429,7 @@" head header "@@ -383,7 +429,7 @@")
EQUAL engine/src/attributes.rs hunk 5 body lines=8 (patch header "@@ -457,6 +503,8 @@" head header "@@ -457,6 +503,8 @@")
EQUAL engine/src/attributes.rs hunk 6 body lines=53 (patch header "@@ -1047,4 +1095,53 @@" head header "@@ -1032,4 +1080,53 @@")
EQUAL engine/tests/b1_projection_hostile_names.rs hunks patch=1 head=1
EQUAL engine/tests/b1_projection_hostile_names.rs non-index file headers equal
EQUAL engine/tests/b1_projection_hostile_names.rs hunk 1 body lines=8 (patch header "@@ -411,6 +411,8 @@" head header "@@ -411,6 +411,8 @@")
EQUAL kernel/src/skp.rs hunks patch=2 head=2
EQUAL kernel/src/skp.rs non-index file headers equal
EQUAL kernel/src/skp.rs hunk 1 body lines=17 (patch header "@@ -1895,12 +1895,12 @@" head header "@@ -1778,12 +1778,12 @@")
EQUAL kernel/src/skp.rs hunk 2 body lines=8 (patch header "@@ -1987,7 +1987,7 @@" head header "@@ -1870,7 +1870,7 @@")
EQUAL kernel/tests/skp_projection.rs hunks patch=2 head=2
EQUAL kernel/tests/skp_projection.rs non-index file headers equal
EQUAL kernel/tests/skp_projection.rs hunk 1 body lines=8 (patch header "@@ -26,7 +26,7 @@" head header "@@ -26,7 +26,7 @@")
EQUAL kernel/tests/skp_projection.rs hunk 2 body lines=158 (patch header "@@ -708,6 +708,158 @@" head header "@@ -708,6 +708,158 @@")
EQUAL protocol/skp/SKP-V0.md hunks patch=1 head=1
EQUAL protocol/skp/SKP-V0.md non-index file headers equal
EQUAL protocol/skp/SKP-V0.md hunk 1 body lines=8 differing body lines=1 (the dated note's date span only)
EQUAL protocol/skp/tests/data/v0-error-projection_column_duplicated.json hunks patch=1 head=1
EQUAL protocol/skp/tests/data/v0-error-projection_column_duplicated.json non-index file headers equal
EQUAL protocol/skp/tests/data/v0-error-projection_column_duplicated.json hunk 1 body lines=7 (patch header "@@ -1,6 +1,6 @@" head header "@@ -1,6 +1,6 @@")
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_geometry.json hunks patch=1 head=1
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_geometry.json non-index file headers equal
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_geometry.json hunk 1 body lines=7 (patch header "@@ -1,6 +1,6 @@" head header "@@ -1,6 +1,6 @@")
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_identity.json hunks patch=1 head=1
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_identity.json non-index file headers equal
EQUAL protocol/skp/tests/data/v0-error-projection_column_is_identity.json hunk 1 body lines=7 (patch header "@@ -1,6 +1,6 @@" head header "@@ -1,6 +1,6 @@")
EQUAL protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json hunks patch=1 head=1
EQUAL protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json non-index file headers equal
EQUAL protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json hunk 1 body lines=7 (patch header "@@ -1,6 +1,6 @@" head header "@@ -1,6 +1,6 @@")
EQUAL protocol/skp/tests/data/v0-error-projection_column_unknown.json hunks patch=1 head=1
EQUAL protocol/skp/tests/data/v0-error-projection_column_unknown.json non-index file headers equal
EQUAL protocol/skp/tests/data/v0-error-projection_column_unknown.json hunk 1 body lines=7 (patch header "@@ -1,6 +1,6 @@" head header "@@ -1,6 +1,6 @@")
EQUAL protocol/skp/tests/data/v0-error-projection_empty_list.json hunks patch=1 head=1
EQUAL protocol/skp/tests/data/v0-error-projection_empty_list.json non-index file headers equal
EQUAL protocol/skp/tests/data/v0-error-projection_empty_list.json hunk 1 body lines=6 (patch header "@@ -1,5 +1,5 @@" head header "@@ -1,5 +1,5 @@")
EQUAL protocol/skp/tests/data/v0-error-projection_too_many_columns.json hunks patch=1 head=1
EQUAL protocol/skp/tests/data/v0-error-projection_too_many_columns.json non-index file headers equal
EQUAL protocol/skp/tests/data/v0-error-projection_too_many_columns.json hunk 1 body lines=7 (patch header "@@ -1,6 +1,6 @@" head header "@@ -1,6 +1,6 @@")
EQUAL protocol/skp/tests/data/v0-error-projection_type_not_admitted.json hunks patch=1 head=1
EQUAL protocol/skp/tests/data/v0-error-projection_type_not_admitted.json non-index file headers equal
EQUAL protocol/skp/tests/data/v0-error-projection_type_not_admitted.json hunk 1 body lines=7 (patch header "@@ -1,6 +1,6 @@" head header "@@ -1,6 +1,6 @@")
SPAN file=protocol/skp/SKP-V0.md hunk=1 body_line_index=3 chars 17..27 of the '+' line, after "Dated note (": patch=2026-12-17 head=2026-12-18; differing chars "7" -> "8"
EQUAL excepted spans=1 want=1
summary bad=0
```
The span is named once: protocol/skp/SKP-V0.md, the one added line `> **Dated note (YYYY-MM-DD; no literal change).** …`, at characters 17 to 27. PR 444 has 2026-12-17 there and the branch has 2026-12-18. This is ruled answer 2. Every other hunk body is equal line for line. Only the hunk header offsets differ, because release/v0.2's files are shorter above the hunks.

## Check 3. My own byte check (§4.4 with Amendment 1 item 3, steps 1 to 4): FAIL

Step 1 was shell exports into r-20-exports. Each export call printed rc=0. The exports are:
- block (iii) and ADV-2026-12-15-07 at 7789dc3b;
- head/ and main/ copies of the 13 files;
- diffhead/ and diffmain/ per-file diffs.

`node r-21-bytecheck.mjs > r-22-bytecheck.out 2>&1` printed rc=1. It ran once. I did not edit it and did not rerun it (ADV-2026-12-18-10 item 6).

r-22-bytecheck.out has 11 lines. I give the 5 lines that hold no path-and-line pair, whole. The 6 lines I withhold are the first line, which is the script's file URL with its line number, and the five stack-frame lines (`at …`), each of which ends in a file and line pair:
```
if (fence.length !== 1) throw new Error("item 10 fenced lines " + fence.length);
                              ^

Error: item 10 fenced lines 3

Node.js v24.18.1
```
The defect is mine. The item-10 reader took every non-blank, non-fence line between "10. " and "11. " of ADV-2026-12-15-07. That caught the fenced sentence (file line 51) and also the two bullets on file lines 54 and 55 (r-23-adv-item10-lines.txt). The script stopped before step 2. It printed no comparison, so I could not compare it line by line with the worker's w-62-bytecheck.out. That part of the check is not done.

Script r-21-bytecheck.mjs, whole:
```js
// Reviewer's own byte check for the twin, from the twin form's section 4.4 with Amendment 1 item 3.
// Reads only the files exported into r-20-exports by the shell (step 1); writes nothing; prints to stdout.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const X = "D:/wt-data/wiretwin-gate-1218/r/r-20-exports/";
const rd = (p) => readFileSync(X + p, "utf8");
const rb = (p) => readFileSync(X + p);
const sha = (b) => createHash("sha256").update(b).digest("hex");
const by = (s) => Buffer.byteLength(s, "utf8");
const flat = (p) => p.split("/").join("__");
let equal = 0, differ = 0;
function line(ok, text) { ok ? equal++ : differ++; console.log(`${ok ? "EQUAL" : "DIFFER"} ${text}`); }
function cmp(tag, src, got, want) {
  const ok = got === want;
  line(ok, `${tag} source=${src} got_bytes=${by(got)} want_bytes=${by(want)}`);
  if (!ok) { console.log("  got : " + JSON.stringify(got)); console.log("  want: " + JSON.stringify(want)); }
}
// ---- the human's words: block (iii) at 7789dc3b, wording n on line 56 + 2n
const blk = rd("src/block-iii.md").split("\n");
const NEW = {};
for (let n = 13; n <= 20; n++) {
  const l = blk[56 + 2 * n - 1];
  if (!l.startsWith(`${n}. \``)) throw new Error(`block (iii) line ${56 + 2 * n} is not wording ${n}`);
  let v = l.slice(l.indexOf("`") + 1, l.lastIndexOf("`"));
  if (n === 16) { const k = v.split("\u2400").length - 1; if (k !== 1) throw new Error("U+2400 count " + k); v = v.split("\u2400").join("\\u0000"); }
  NEW[n] = v;
}
// ---- the advisor's sentence: the fenced line under item 10 of ADV-2026-12-15-07 at 7789dc3b
const adv = rd("src/adv-2026-12-15-07.md").split("\n");
const i10 = adv.findIndex((l) => l.startsWith("10. "));
const i11 = adv.findIndex((l) => l.startsWith("11. "));
const fence = adv.slice(i10, i11).map((l, k) => [l, i10 + k + 1]).filter(([l]) => l !== "```" && !l.startsWith("10. ") && l.trim() !== "");
if (fence.length !== 1) throw new Error("item 10 fenced lines " + fence.length);
const ADV = fence[0][0];
console.log(`advisor sentence: ADV-2026-12-15-07 item 10, file line ${fence[0][1]}, bytes=${by(ADV)}`);
// ---- an independent Rust string-literal scanner over a 1-based inclusive range
function lits(text, from, to) {
  const src = text.split("\n").slice(from - 1, to).join("\n");
  const out = [];
  let i = 0;
  const ln = (p) => from + (src.slice(0, p).match(/\n/g) || []).length;
  while (i < src.length) {
    if (src.startsWith("//", i)) { const j = src.indexOf("\n", i); i = j < 0 ? src.length : j; continue; }
    if (src[i] === "'") {
      const m = /^'(?:\\u\{[0-9a-fA-F]+\}|\\.|[^\\'\n])'/u.exec(src.slice(i));
      i += m ? m[0].length : 1; continue;
    }
    if (src[i] === "r" && /^r#*"/.test(src.slice(i)) && !/[A-Za-z0-9_]/.test(src[i - 1] || "")) throw new Error("raw string at line " + ln(i));
    if (src[i] === '"') {
      const at = i; let s = ""; i++;
      for (;;) {
        const c = src[i];
        if (c === undefined) throw new Error("unterminated literal at line " + ln(at));
        if (c === '"') { i++; break; }
        if (c === "\\") {
          const e = src[i + 1];
          if (e === "\n") { i += 2; while (" \t\n\r".includes(src[i])) i++; continue; }
          const map = { n: "\n", t: "\t", r: "\r", 0: "\0", "\\": "\\", '"': '"', "'": "'" };
          if (e in map) { s += map[e]; i += 2; continue; }
          if (e === "u") { const m = /^\\u\{([0-9a-fA-F]+)\}/.exec(src.slice(i)); s += String.fromCodePoint(parseInt(m[1], 16)); i += m[0].length; continue; }
          throw new Error("escape \\" + e + " at line " + ln(i));
        }
        s += c; i++;
      }
      out.push({ line: ln(at), s });
      continue;
    }
    i++;
  }
  return out;
}
const findLine = (arr, pred, what) => { const k = arr.findIndex(pred); if (k < 0) throw new Error("not found: " + what); return k + 1; };
const blockEnd = (arr, from) => { let k = from; while (arr[k - 1] !== "}") k++; return k; };
// ================= step 2: main's 4.4 (a) to (e), and (f), on the exported head files
console.log("== step 2");
const STEM = { 13: "column_duplicated", 14: "column_is_geometry", 15: "column_is_identity", 16: "column_name_not_addressable", 17: "column_unknown", 18: "empty_list", 19: "too_many_columns", 20: "type_not_admitted" };
const FX = (n) => `protocol/skp/tests/data/v0-error-projection_${STEM[n]}.json`;
// (a) each fixture's parsed message against New n
for (let n = 13; n <= 20; n++) cmp(`(a) ${n}`, `head ${FX(n)} parsed message`, JSON.parse(rd("head/" + flat(FX(n)))).message, NEW[n]);
// (b) the kernel test's eight literals, as the compiler reads them
const kt = rd("head/" + flat("kernel/tests/skp_projection.rs"));
const ktl = kt.split("\n");
const kf = findLine(ktl, (l) => l.startsWith("fn every_live_projection_refusal_equals_its_committed_error_fixture()"), "kernel test");
const kfe = blockEnd(ktl, kf);
console.log(`kernel test fn lines ${kf}..${kfe}`);
const klits = lits(kt, kf, kfe);
const pairs = [];
let stem = null;
for (const x of klits) { if (/^v0-error-projection_[a-z_]+$/.test(x.s)) stem = x.s; else if (x.s.startsWith("refused: ")) { pairs.push([stem, x]); stem = null; } }
line(pairs.length === 8, `(b) count of case literals got=${pairs.length} want=8`);
const seen = new Set();
for (const [st, x] of pairs) {
  const n = Number(Object.keys(STEM).find((k) => "v0-error-projection_" + STEM[k] === st));
  seen.add(n);
  cmp(`(b) ${n}`, `skp_projection.rs line ${x.line} (${st})`, x.s, NEW[n]);
}
line(seen.size === 8, `(b) distinct cases covered got=${seen.size} want=8`);
// (c) the 18 product literal, joined across its continuation
const sk = rd("head/" + flat("kernel/src/skp.rs"));
const skl = sk.split("\n");
const sf = findLine(skl, (l) => l.startsWith("fn viewport_query_build_error_of"), "viewport_query_build_error_of");
const sfe = blockEnd(skl, sf);
const r18 = lits(sk, sf, sfe).filter((x) => x.s.startsWith("refused: "));
line(r18.length === 1, `(c) refused literals in viewport_query_build_error_of (lines ${sf}..${sfe}) got=${r18.length} want=1`);
for (const x of r18) cmp("(c) 18", `kernel/src/skp.rs line ${x.line}`, x.s, NEW[18]);
// (d) each other product format string against New n, fixture values replaced by the arm's placeholders
const at = rd("head/" + flat("engine/src/attributes.rs"));
const atl = at.split("\n");
const df = findLine(atl, (l) => l.startsWith("impl std::fmt::Display for ProjectionError"), "Display impl");
const dfe = blockEnd(atl, df);
console.log(`Display impl lines ${df}..${dfe}`);
const dl = lits(at, df, dfe);
const one = (pred, what) => { const m = dl.filter(pred); if (m.length !== 1) throw new Error(`${what}: ${m.length} literals`); return m[0]; };
const fill = (s, reps) => { let r = s; for (const [a, b] of reps) { const k = r.split(a).length - 1; if (k !== 1) throw new Error(`slot ${a} occurs ${k} times`); r = r.replace(a, b); } return r; };
let x;
x = one((y) => y.s.includes("is named twice") || y.s.includes("twice. Include"), "13"); cmp("(d) 13", `attributes.rs line ${x.line}`, x.s, fill(NEW[13], [["“zone”", "“{column}”"]]));
x = one((y) => y.s.includes("feature geometry"), "14"); cmp("(d) 14", `attributes.rs line ${x.line}`, x.s, fill(NEW[14], [["“geometry”", "“{column}”"]]));
x = one((y) => y.s.includes("feature ID"), "15"); cmp("(d) 15", `attributes.rs line ${x.line}`, x.s, fill(NEW[15], [["“id”", "“{column}”"]]));
x = one((y) => y.s.includes("attribute fields were requested"), "19"); cmp("(d) 19", `attributes.rs line ${x.line}`, x.s, fill(NEW[19], [["33", "{saw}"], ["32", "{limit}"]]));
x = one((y) => y.s.includes("live attribute display"), "20"); cmp("(d) 20", `attributes.rs line ${x.line}`, x.s, fill(NEW[20], [["“d32”", "“{column}”"], ["Date32", "{arrow_type}"]]));
// 16: span by span, then the arm's assembly with the fixture values
const p16 = one((y) => y.s === "refused: {}", "16 prefix");
const s1 = one((y) => y.s.includes("hidden null character"), "16 s1");
const s2 = one((y) => y.s.includes("DuckDB recognizes"), "16 s2");
const s3 = one((y) => y.s.includes("cannot reliably select"), "16 s3");
const j16 = one((y) => y.s === " ", "16 joiner");
const w16 = fill(NEW[16], [["“nu\\u0000l”", "“{}”"], ["“nu”", "“{}”"]]);
const k1 = w16.indexOf(" DuckDB"), k2 = w16.indexOf(" The app");
cmp("(d) 16 span prefix", `attributes.rs line ${p16.line}`, p16.s.replace("{}", ""), w16.slice(0, "refused: ".length));
cmp("(d) 16 span s1", `attributes.rs line ${s1.line}`, s1.s, w16.slice("refused: ".length, k1));
cmp("(d) 16 span joiner 1", `attributes.rs line ${j16.line}`, j16.s, w16.slice(k1, k1 + 1));
cmp("(d) 16 span s2", `attributes.rs line ${s2.line}`, s2.s, w16.slice(k1 + 1, k2));
cmp("(d) 16 span joiner 2", `attributes.rs line ${j16.line}`, j16.s, w16.slice(k2, k2 + 1));
cmp("(d) 16 span s3", `attributes.rs line ${s3.line}`, s3.s, w16.slice(k2 + 1));
cmp("(d) 16 assembled with fixture values", `attributes.rs lines ${p16.line},${s1.line},${s2.line},${s3.line}`, p16.s.replace("{}", [s1.s.replace("{}", "nu\\u0000l"), s2.s.replace("{}", "nu"), s3.s].join(j16.s)), NEW[16]);
// 17: span by span, then assembled
const a17 = one((y) => y.s.includes("has no field named"), "17 s1");
const b17 = one((y) => y.s.includes("Available fields"), "17 s2");
const c17 = one((y) => y.s.includes("Not listed"), "17 advisor");
const j17 = one((y) => y.s === ", ", "17 list joiner");
const w17 = fill(NEW[17], [["“nope”", "“{}”"], ["id, geometry, area, zone", "{}"]]);
const k17 = w17.indexOf(" Available");
cmp("(d) 17 span s1", `attributes.rs line ${a17.line}`, a17.s, w17.slice(0, k17));
cmp("(d) 17 span s2", `attributes.rs line ${b17.line}`, b17.s, w17.slice(k17));
cmp("(d) 17 assembled with fixture values", `attributes.rs lines ${a17.line},${b17.line},${j17.line}`, a17.s.replace("{}", "nope") + b17.s.replace("{}", ["id", "geometry", "area", "zone"].join(j17.s)), NEW[17]);
// (e) the advisor's sentence, after exactly one space
cmp("(e) 17 advisor sentence", `attributes.rs line ${c17.line} vs ADV-2026-12-15-07 item 10 line ${fence[0][1]}`, c17.s, " " + ADV);
// (f) the five engine-test literals (Amendment 1 item 3)
const tf = findLine(atl, (l) => l.includes("fn the_not_addressable_message_shows_only_the_sentences_that_apply"), "16 test");
const tf2 = findLine(atl, (l) => l.includes("fn the_unknown_field_message_states_the_names_left_out_for_a_comma"), "17 test");
const t16 = lits(at, tf, blockEnd(atl, tf) + 30).filter((y) => y.s.startsWith("refused: ") && y.line < tf2);
const t17 = lits(at, tf2, atl.length).filter((y) => y.s.startsWith("refused: "));
line(t16.length === 3 && t17.length === 2, `(f) engine test literals got=${t16.length}+${t17.length} want=3+2`);
const S1 = (nm) => fill(NEW[16].slice(0, NEW[16].indexOf(" DuckDB")), [["“nu\\u0000l”", `“${nm}”`]]);
const S2 = (ex) => fill(NEW[16].slice(NEW[16].indexOf(" DuckDB") + 1, NEW[16].indexOf(" The app")), [["“nu”", `“${ex}”`]]);
const S3 = NEW[16].slice(NEW[16].indexOf(" The app") + 1);
cmp("(f) 16 nul+exported", `attributes.rs line ${t16[0].line}`, t16[0].s, NEW[16]);
cmp("(f) 16 nul only", `attributes.rs line ${t16[1].line}`, t16[1].s, S1("nu\\u0000l") + " " + S3);
cmp("(f) 16 exported only (name abc, exported ab)", `attributes.rs line ${t16[2].line}`, t16[2].s, "refused: " + S2("ab") + " " + S3);
const ADV1 = ADV.replace("{omitted}", "1");
cmp("(f) 17 list + advisor", `attributes.rs line ${t17[0].line}`, t17[0].s, NEW[17] + " " + ADV1);
cmp("(f) 17 empty list + advisor", `attributes.rs line ${t17[1].line}`, t17[1].s, NEW[17].slice(0, NEW[17].indexOf(" Available")) + " " + ADV1);
for (let n = 13; n <= 20; n++) console.log(`New ${n} bytes=${by(NEW[n])}`);
// ================= step 3: port equality per file
console.log("== step 3 (merge-base origin/release/v0.2 HEAD printed by the shell: 1ead5893d5a5bbe1f74596594087c9f23ce761c8)");
const FILES = ["engine/src/attributes.rs", "engine/tests/b1_projection_hostile_names.rs", "kernel/src/skp.rs", "kernel/tests/skp_projection.rs", "protocol/skp/SKP-V0.md", ...[13, 14, 15, 16, 17, 18, 19, 20].map(FX)];
const changed = (t) => t.split("\n").filter((l) => (l.startsWith("+") && !l.startsWith("+++ ")) || (l.startsWith("-") && !l.startsWith("--- ")));
const DATE_RE = /^(\+> \*\*Dated note \()(\d{4}-\d{2}-\d{2})(; no literal change\)\.\*\* )/;
for (const f of FILES) {
  let h = changed(rd("diffhead/" + flat(f))), m = changed(rd("diffmain/" + flat(f)));
  let note = "";
  if (f === "protocol/skp/SKP-V0.md") {
    const hd = h.map((l) => DATE_RE.exec(l)).filter(Boolean), md = m.map((l) => DATE_RE.exec(l)).filter(Boolean);
    note = ` (excepted span: the dated note's date, the ten characters after "> **Dated note (" in the added line; head=${hd.map((q) => q[2]).join(",")} main=${md.map((q) => q[2]).join(",")}; masked lines head=${hd.length} main=${md.length})`;
    h = h.map((l) => l.replace(DATE_RE, "$1<DATE>$3"));
    m = m.map((l) => l.replace(DATE_RE, "$1<DATE>$3"));
  }
  const hj = h.join("\n") + "\n", mj = m.join("\n") + "\n";
  line(hj === mj && h.length > 0, `port ${f} head_lines=${h.length} head_bytes=${by(hj)} head_sha256=${sha(hj)} main_lines=${m.length} main_bytes=${by(mj)} main_sha256=${sha(mj)}${note}`);
}
// ================= step 4: fixtures against main's merged blob
console.log("== step 4");
for (let n = 13; n <= 20; n++) {
  const hb = rb("head/" + flat(FX(n))), mb = rb("main/" + flat(FX(n)));
  line(sha(hb) === sha(mb) && Buffer.compare(hb, mb) === 0, `fixture ${FX(n)} head_bytes=${hb.length} head_sha256=${sha(hb)} main_bytes=${mb.length} main_sha256=${sha(mb)}`);
}
// also: the head file against main's merged blob for the other five files (information; not a step of 4.4)
for (const f of FILES.slice(0, 5)) {
  const hb = rb("head/" + flat(f)), mb = rb("main/" + flat(f));
  console.log(`info whole-file ${f} head_sha256=${sha(hb)} main_sha256=${sha(mb)} same=${sha(hb) === sha(mb)}`);
}
console.log(`summary EQUAL=${equal} DIFFER=${differ}`);
process.exit(differ ? 1 : 0);
```

Separate evidence. This is not the byte check and does not replace it; each item is its own read command:
- Patch to branch: check 2 shows that the branch's change equals PR 444's net diff, hunk body by hunk body, apart from the one date span.
- PR 444's merge against the build main's reviewer read: r-24-main-build-vs-merge.numstat compares 1e9180f1b05d569bbd6eedba19684741fbc5f07c (the build main's reviewer gate byte-checked) with 7789dc3b over the 13 paths. Its whole output is `1	1	kernel/tests/skp_projection.rs`. r-26 shows that line is the doc comment "X9, above, compares the key sets only" turned into "X9, above, compares the code and the key set of `fields` only". No literal changed. So main's reviewer byte check, (f) included, covers the same literals the branch now carries.
- Block (iii) at R equals block (iii) at 7789dc3b (`cmp`, rc=0; r-05-block-iii.md).
- Fixtures: r-25-fixture-cmp.out shows rc=0 for all 8 head fixtures against main's merged blobs. r-28-fixture-sha-vs-worker.out shows all 16 sha256 values (8 head, 8 main) equal to the values w-62 prints.

## Check 4. Main's §2.1, clause by clause, on the branch at HEAD

Each clause is read by file and symbol. Every arm is reached from `kernel/src/skp.rs` `projection_error_of`, which does `let message = e.to_string()`, or from `viewport_query_build_error_of` for 18.
1. 13a holds. In `engine/src/attributes.rs` `admit_projection`, pass 2 refuses `ColumnDuplicated` when `seen.contains(&name)`, so at the second occurrence.
2. 13b holds. It is an instruction: a list without the repeat passes the same check.
3. 14a holds. `check_geometry_and_identity` refuses `ColumnIsGeometry` on `name == geometry_column`.
4. 14b holds. It is an instruction, and the geometry travels whether or not it is listed.
5. 15a holds. The first `ColumnIsIdentity` arm in the Display impl is guarded by `column == id_column`. `id_column` is `identity().source().source_column()`, from `engine/src/stream.rs` `Dataset::admit_projection`, and that is the column `build_sql` selects `AS "id"`.
6. 15b holds. It is an instruction.
7. 16a holds. Sentence 1 shows on `nul_offset.is_some()`. `engine/src/addressability.rs` `not_addressable` sets `nul_offset = bound.find('\0')`, and the name renders through `render_visible_escape`.
8. 16b holds. In `engine/src/dataset.rs`, `probe_schema` names each field by DESCRIBE's bound name.
9. 16c holds. Sentence 2 shows on `exported` being `Some`. `exported` comes from `EXPORTED_NAME_KEY`, which `probe_schema` sets only where the Arrow name differs.
10. 16d holds. `NotAddressableFact::render` states the fact, and `check_geometry_and_identity` refuses before any statement is built.
11. 17a holds. `admit_projection` pass 1 refuses `ColumnUnknown` when the name is not found in `file_schema`. `id` is taken first.
12. 17b holds. `known_columns` holds every `file_schema` name, and `known_columns_wire_field` leaves out exactly the names that contain a comma.
13. 18a holds. In `kernel/src/skp.rs`, `build_viewport_query` refuses an empty list as `ViewportQueryBuildError::ProjectionEmptyList`.
14. 18b holds. In `protocol/skp/src/v0/commands.rs`, `ViewportQueryRequest.columns` is `Option<Vec<String>>`, and null is its no-projection value.
15. 19a holds. `saw` is `names.len()`, from `TooManyColumns`.
16. 19b holds. `limit` is `MAX_PROJECTED_ATTRIBUTES` (32), checked before any name.
17. 20a holds. `type_check` sets `arrow_type` to `field.data_type().to_string()`.
18. 20b holds. `TypeNotAdmitted` is raised only in `type_check`, exactly when `admit_attribute_type` refuses.
19. 20c holds. On this branch `admit_attribute_type` and `is_admitted_scalar` admit `Utf8`, `LargeUtf8`, `Utf8View`, `Boolean`, `Int8` to `Int64`, `UInt8` to `UInt64`, `Float32` and `Float64`, and a `Dictionary` over one of those. All three string types are UTF-8 text. So the sentence holds directly on release/v0.2, without main's §2.1 note on `LargeUtf8`/`Utf8View`.

The advisor's sentence holds too: `omitted` counts the comma names that `known_columns_wire_field` leaves out.

## Check 5. Comments

Command: `node r-32-comments.mjs > r-33-comments.out`, rc=0.

Script r-32-comments.mjs, whole:
```js
// Comments of main's form 2.2 (with Amendment 1 item 5 and Amendment 3 item 2) against the branch head,
// and every line naming "G-AC10" in the head files against the same file at main's merge 7789dc3b.
// Reads files only; prints to stdout.
import { readFileSync } from "node:fs";
const R = "D:/wt-data/wiretwin-gate-1218/r/";
const X = R + "r-20-exports/";
const L = (p) => readFileSync(p, "utf8").split("\n");
const at = L(X + "head/engine__src__attributes.rs");
const sk = L(X + "head/kernel__src__skp.rs");
const form = L(R + "r-02-main-form.md");
let bad = 0;
const say = (ok, s) => { if (!ok) bad++; console.log(`${ok ? "EQUAL" : "DIFFER"} ${s}`); };
const tick = (l) => { const m = /`(\/\/[^`]*)`/.exec(l); if (!m) throw new Error("no backticked comment in: " + l.slice(0, 80)); return m[1]; };
const exact = (lines, text) => lines.map((l, i) => (l.trim() === text ? i + 1 : 0)).filter(Boolean);
const one = (pred, what) => { const m = form.filter(pred); if (m.length !== 1) throw new Error(what + ": " + m.length); return m[0]; };
const impl = tick(one((l) => l.includes("Above the `impl` (New, the architect"), "impl"));
let w = exact(at, impl); say(w.length === 1, `2.2 impl comment: head attributes.rs exact lines ${w.join(",") || "none"} (want 1); next line: ${JSON.stringify((at[w[0]] || "").trim())}`);
const item20 = tick(one((l) => l.includes("Inside each changed arm, on its own line"), "item20"));
const w20 = exact(at, item20); say(w20.length === 7, `2.2 item 20 line: head attributes.rs exact lines ${w20.join(",")} (want 7)`);
for (const n of w20) { let j = n - 2; while (j > 0 && !/^\s*Self::/.test(at[j])) j--; console.log(`  item 20 line ${n} is in arm: ${at[j].trim()}`); }
const w20k = exact(sk, item20); say(w20k.length === 1, `2.2 item 20 line: head skp.rs exact lines ${w20k.join(",")} (want 1)`);
const c17 = tick(one((l) => l.includes("In 17's arm, one line is added after"), "c17"));
w = exact(at, c17); say(w.length === 1, `2.2 17's added line: head attributes.rs exact lines ${w.join(",") || "none"} (want 1)`);
const a1i5 = tick(one((l) => l.startsWith("5. §2.2, 16's arm comment, its New replaced"), "a1i5"));
w = exact(at, a1i5); say(w.length === 1, `Amendment 1 item 5, 16's arm comment: head attributes.rs exact lines ${w.join(",") || "none"} (want 1)`);
const old16 = tick(one((l) => l.includes("In 16's arm (New, the architect's words)"), "old16"));
w = exact(at, old16); say(w.length === 0, `2.2 16's arm comment as first drafted (superseded by Amendment 1 item 5): head exact lines ${w.join(",") || "none"} (want 0)`);
// X17 New block
const xi = form.findIndex((l) => l.includes("Its New is item 20's line, verbatim"));
const xs = form.findIndex((l, i) => i > xi && l.trim() === "```text");
const xe = form.findIndex((l, i) => i > xs && l.trim() === "```");
const xnew = form.slice(xs + 1, xe).map((l) => l.slice(2));
const ks = sk.findIndex((l) => l === xnew[0]);
say(ks >= 0 && xnew.every((l, i) => sk[ks + i] === l), `2.2 X17 New block (${xnew.length} lines) at head skp.rs line ${ks + 1}`);
say(!sk.some((l) => l.includes("never an instruction")), `X17 Old clause "never an instruction" absent from head skp.rs`);
// the variant doc sentence
const ds = one((l) => l.includes("one doc sentence is appended, in the architect"), "doc");
const want = /"(`exported`[^"]*)"/.exec(ds)[1];
const vi = at.findIndex((l) => l.includes("/// `exported` is the name DuckDB"));
const got = at.slice(vi, vi + 3).map((l) => l.replace(/^\s*\/\/\/ ?/, "")).join(" ");
say(got === want, `2.2 variant doc sentence at head attributes.rs lines ${vi + 1}..${vi + 3} (joined across ///)`);
// Amendment 3 item 2's doc line, and the line after it
const a3 = one((l) => l.startsWith("2. **The doc line for `nul_offset`**"), "a3");
const nd = /`(\/\/\/[^`]*)`/.exec(a3)[1];
const ni = exact(at, nd);
say(ni.length === 1 && at[ni[0]].trim() === "nul_offset: Option<usize>,", `Amendment 3 item 2 doc line at head attributes.rs ${ni.join(",")}; next line ${JSON.stringify((at[ni[0]] || "").trim())}`);
// Every line naming G-AC10 in the five code/doc files, head vs main
for (const f of ["engine__src__attributes.rs", "engine__tests__b1_projection_hostile_names.rs", "kernel__src__skp.rs", "kernel__tests__skp_projection.rs", "protocol__skp__SKP-V0.md"]) {
  const h = L(X + "head/" + f).filter((l) => l.includes("G-AC10"));
  const m = L(X + "main/" + f).filter((l) => l.includes("G-AC10"));
  say(h.length === m.length && h.every((l, i) => l === m[i]), `G-AC10 lines ${f}: head=${h.length} main=${m.length}, byte-equal in order`);
  for (const l of h) console.log(`  ${l.trim()}`);
}
console.log(`summary bad=${bad}`);
process.exit(bad ? 1 : 0);
```
r-33-comments.out, whole (rc=0):
```
EQUAL 2.2 impl comment: head attributes.rs exact lines 213 (want 1); next line: "impl std::fmt::Display for ProjectionError {"
EQUAL 2.2 item 20 line: head attributes.rs exact lines 218,228,262,269,284,293,305 (want 7)
  item 20 line 218 is in arm: Self::TooManyColumns { limit, saw } => {
  item 20 line 228 is in arm: Self::ColumnUnknown {
  item 20 line 262 is in arm: Self::ColumnIsGeometry { column } => {
  item 20 line 269 is in arm: Self::ColumnIsIdentity { column, id_column } if column == id_column => {
  item 20 line 284 is in arm: Self::ColumnDuplicated { column } => {
  item 20 line 293 is in arm: Self::TypeNotAdmitted {
  item 20 line 305 is in arm: Self::ColumnNameNotAddressable {
EQUAL 2.2 item 20 line: head skp.rs exact lines 1781 (want 1)
EQUAL 2.2 17's added line: head attributes.rs exact lines 235 (want 1)
EQUAL Amendment 1 item 5, 16's arm comment: head attributes.rs exact lines 306 (want 1)
EQUAL 2.2 16's arm comment as first drafted (superseded by Amendment 1 item 5): head exact lines none (want 0)
EQUAL 2.2 X17 New block (4 lines) at head skp.rs line 1781
EQUAL X17 Old clause "never an instruction" absent from head skp.rs
EQUAL 2.2 variant doc sentence at head attributes.rs lines 201..203 (joined across ///)
EQUAL Amendment 3 item 2 doc line at head attributes.rs 208; next line "nul_offset: Option<usize>,"
EQUAL G-AC10 lines engine__src__attributes.rs: head=3 main=3, byte-equal in order
  // Sentences 2 and 3 alone, or 1 and 3 alone, are not reached by the files the engine's tests write (N-15, the hostile_names_* tests): on those names the pinned DuckDB's Arrow export differs from DESCRIBE only at U+0000; see the G-AC10 wire form, §0.4.
  /// G-AC10 wire form, wording 16 (§0.2) and its three arms: sentence 1 shows when `nul_offset`
  /// G-AC10 wire form, wording 17 (§0.2): the list sentence shows only when there is a list, and
EQUAL G-AC10 lines engine__tests__b1_projection_hostile_names.rs: head=0 main=0, byte-equal in order
EQUAL G-AC10 lines kernel__src__skp.rs: head=0 main=0, byte-equal in order
EQUAL G-AC10 lines kernel__tests__skp_projection.rs: head=2 main=2, byte-equal in order
  // ---- G-AC10: the live message of every projection refusal is its committed fixture's --------
  /// G-AC10 wire form, §3.2: for each of the eight committed `v0-error-projection_*.json` fixtures,
  /// G-AC10 wire form, §3.2: for each of the eight committed `v0-error-projection_*.json` fixtures,
```
Correction to the fence just above: r-33-comments.out has only one `/// G-AC10 wire form, §3.2: …` line under skp_projection.rs. I added the second while transcribing, and it is not in the file. As written, r-33-comments.out ends with that single line followed by `EQUAL G-AC10 lines protocol__skp__SKP-V0.md: head=0 main=0, byte-equal in order` and `summary bad=0`.

The three source comments naming main's form are in engine/src/attributes.rs: the 16 arm comment ("…see the G-AC10 wire form, §0.4.") and the two test doc comments (wordings 16 and 17). Both lines of the kernel test's header and doc comment are also byte-equal to main's merged file, in order.

The comments are true. Each one states what the arm does (check 4). The X17 New block states the round 7 rule's narrowing exactly as ADV-2026-12-15-07 item 12 rules it. A G-AC10 form file does not exist in the HEAD tree (count 0). The comments name main's form by its name with no path, as on main.

## Check 6. Fixtures and the §3.2 test

Command: `node r-57-fixparse.mjs > r-58-fixparse.out`, rc=0. This is a new script for this check alone, and it compares no message with the human's words.

Script r-57-fixparse.mjs, whole:
```js
// Check 6: each head fixture parses as JSON, with exactly the members code, message, fields.
// Reads the exported head fixtures only; prints to stdout.
import { readFileSync, readdirSync } from "node:fs";
const X = "D:/wt-data/wiretwin-gate-1218/r/r-20-exports/head/";
let bad = 0, n = 0;
for (const f of readdirSync(X).filter((f) => f.includes("v0-error-projection_")).sort()) {
  n++;
  let v;
  try { v = JSON.parse(readFileSync(X + f, "utf8")); } catch (e) { bad++; console.log(`DIFFER ${f} does not parse: ${e.message}`); continue; }
  const keys = Object.keys(v).join(",");
  const ok = keys === "code,message,fields" && typeof v.code === "string" && typeof v.message === "string" && v.fields !== null && typeof v.fields === "object" && Object.values(v.fields).every((x) => typeof x === "string");
  if (!ok) bad++;
  console.log(`${ok ? "EQUAL" : "DIFFER"} ${f.replace("protocol__skp__tests__data__", "")} parses; members ${keys}; code ${v.code}; message bytes ${Buffer.byteLength(v.message)}; fields ${Object.keys(v.fields).join(",")}`);
}
console.log(`${n === 8 ? "EQUAL" : "DIFFER"} fixtures read=${n} want=8`);
if (n !== 8) bad++;
console.log(`summary bad=${bad}`);
process.exit(bad ? 1 : 0);
```
r-58-fixparse.out, whole (rc=0):
```
EQUAL v0-error-projection_column_duplicated.json parses; members code,message,fields; code skp.projection_column_duplicated; message bytes 76; fields column
EQUAL v0-error-projection_column_is_geometry.json parses; members code,message,fields; code skp.projection_column_is_geometry; message bytes 115; fields column
EQUAL v0-error-projection_column_is_identity.json parses; members code,message,fields; code skp.projection_column_is_identity; message bytes 92; fields column,id_column
EQUAL v0-error-projection_column_name_not_addressable.json parses; members code,message,fields; code skp.projection_column_name_not_addressable; message bytes 213; fields column,detail
EQUAL v0-error-projection_column_unknown.json parses; members code,message,fields; code skp.projection_column_unknown; message bytes 96; fields column,known_columns
EQUAL v0-error-projection_empty_list.json parses; members code,message,fields; code skp.projection_empty_list; message bytes 97; fields 
EQUAL v0-error-projection_too_many_columns.json parses; members code,message,fields; code skp.projection_too_many_columns; message bytes 63; fields limit,saw
EQUAL v0-error-projection_type_not_admitted.json parses; members code,message,fields; code skp.projection_type_not_admitted; message bytes 208; fields column,arrow_type,detail
EQUAL fixtures read=8 want=8
summary bad=0
```

A grep over each diffhead fixture diff found 2 changed lines, both `"message":` lines, and 0 other changed lines, for all 8 fixtures. The fixtures are byte-equal to main's merged blobs (check 3, separate evidence).

The §3.2 test is `kernel/tests/skp_projection.rs` `every_live_projection_refusal_equals_its_committed_error_fixture`. Its line 842 is `assert_eq!(live, fixture)`, where both sides are `SkpError` from `protocol/skp/src/v0/error.rs`, which derives `PartialEq` over `code`, `message` and `fields` with `deny_unknown_fields`. A second assert follows at line 846 and compares `live.message` with the wording written out in the test. It passed at HEAD (check 9).

Would it fail if a message differed? Yes. M-13 to M-20 each changed one product message and each failed this test at line 842 (check 7).

## Check 7. The ten mutations, as recorded

These are the worker's logs w-41 to w-53, read whole. All mutation runs were the worker's own scripts (w-40-mut.mjs, then w-47-mut.mjs). None was a `verify-mutation` run.

| Mutation | Log | Exit | Failed test(s) | Assertion and line (head numbering) | Restored |
|---|---|---|---|---|---|
| M-13 | w-41 | 101 | the kernel §3.2 test | line 842, "<stem>: the live refusal must equal the committed fixture", Old message on the left | attributes.rs sha256 c1f7254b74f60ae1619af2ef61775554821edc61c76477ab923169bcf4c14e69, equal to before |
| M-14 | w-42 | 101 | the kernel §3.2 test | the same, line 842 | attributes.rs, equal |
| M-15 | w-43 | 101 | the kernel §3.2 test | the same, line 842 | attributes.rs, equal |
| M-16 | w-44 | 101 | the kernel test, then `attributes::tests::the_not_addressable_message_shows_only_the_sentences_that_apply` | kernel line 842; engine line 1085 of the mutated file, which is the head's first assert at line 1098 (the mutation removes 13 lines above it) | attributes.rs, equal |
| M-17 | w-45 | 101 | the kernel test, then `attributes::tests::the_unknown_field_message_states_the_names_left_out_for_a_comma` | kernel line 842; engine line 1118 of the mutated file, which is the head's first assert at line 1123 (shift of 5) | attributes.rs, equal |
| M-18 | w-46, then w-49 | w-46 had no run; w-49 exit 101 | the kernel §3.2 test | line 842 | w-46 threw "find not exactly once" before any change, file sha equal. w-49: skp.rs sha256 aa292c9701ef5d26d91137dd02a83bca964a2a6859bc17339104540db57e9141, equal |
| M-19 | w-50 | 101 | the kernel §3.2 test | line 842 | attributes.rs, equal |
| M-20 | w-51 | 101 | the kernel §3.2 test | line 842 | attributes.rs, equal |
| M-16b | w-52 | 101 | the engine 16 test | the third assert, head line 1106 | attributes.rs, equal |
| M-17b | w-53 | 101 | the engine 17 test | the second assert, head line 1127 | attributes.rs, equal |

Each failing test and each assertion line matches the twin form's §4.3 table. Both restored sha256 values equal the HEAD blobs (r-38-mut-file-sha.txt), and `git status --porcelain` is empty now (r-39-porcelain.txt). The result is 10 of 10 as recorded.

## Check 8. Clippy, under ADV-2026-12-18-01 item 2's reading (carried by ADV-2026-12-18-11 item 6)

The reading, paraphrased, has two parts. First, every finding in either head log stands in at least one of the two base logs, by lint, file and text. Second, the two plain runs (base and head) hold the same findings.

Command: `node r-36-clippy.mjs > r-37-clippy.out`, rc=0.

Script r-36-clippy.mjs, whole:
```js
// Check 8: the four clippy logs, read by ADV-2026-12-18-01 item 2's reading (carried by ADV-2026-12-18-11 item 6).
// Reads the worker's logs only; prints to stdout.
import { readFileSync } from "node:fs";
const W = "D:/wt-data/wiretwin-build-1218/w/";
const LOGS = { base_D: "w-11-base-clippy-D.log", base_plain: "w-12-base-clippy-plain.log", head_D: "w-33-head-clippy-D.log", head_plain: "w-34-head-clippy-plain.log" };
const CHANGED = new Set(["engine/src/attributes.rs", "engine/tests/b1_projection_hostile_names.rs", "kernel/src/skp.rs", "kernel/tests/skp_projection.rs", "protocol/skp/SKP-V0.md"]);
function parse(f) {
  const ls = readFileSync(W + f, "utf8").split("\n");
  const out = [];
  for (let i = 0; i < ls.length; i++) {
    const m = /^(warning|error)(?:\[[^\]]*\])?: (.*)$/.exec(ls[i]);
    if (!m) continue;
    const text = m[2];
    if (/^could not compile |^build failed|^`[^`]+` \((lib|bin|test)/.test(text)) continue;
    // the location is the next line holding -->
    let loc = null, lint = null, j = i + 1;
    for (; j < ls.length && !/^(warning|error)(\[|:)/.test(ls[j]); j++) {
      const l = /^\s*--> (.+):(\d+):(\d+)$/.exec(ls[j]); if (l && !loc) loc = { file: l[1].split("\\").join("/"), line: +l[2] };
      const u = /index\.html#([a-z_]+)/.exec(ls[j]); if (u && !lint) lint = u[1];
      const n = /`#\[warn\(clippy::([a-z_]+)\)\]`|`-D clippy::([a-z-]+)`/.exec(ls[j]); if (n && !lint) lint = (n[1] || n[2]).split("-").join("_");
    }
    if (!loc) { console.log(`UNPARSED ${f} line ${i + 1}: ${text}`); continue; }
    out.push({ lint: lint || "?", file: loc.file, line: loc.line, text, key: `${lint || "?"} | ${loc.file} | ${text}` });
  }
  return out;
}
const F = Object.fromEntries(Object.entries(LOGS).map(([k, f]) => [k, parse(f)]));
const ms = (a) => { const m = new Map(); for (const x of a) m.set(x.key, (m.get(x.key) || 0) + 1); return m; };
for (const [k, a] of Object.entries(F)) {
  console.log(`== ${k} (${LOGS[k]}): findings=${a.length} distinct=${ms(a).size}`);
  for (const [key, n] of ms(a)) console.log(`  ${n} x ${key} (lines ${a.filter((x) => x.key === key).map((x) => x.line).join(",")})`);
}
let bad = 0;
const say = (ok, s) => { if (!ok) bad++; console.log(`${ok ? "HOLDS" : "DOES NOT HOLD"} ${s}`); };
const baseKeys = new Set([...F.base_D, ...F.base_plain].map((x) => x.key));
const notInBase = [...F.head_D, ...F.head_plain].filter((x) => !baseKeys.has(x.key));
say(notInBase.length === 0, `(reading of ADV-2026-12-18-01 item 2, part 1) every finding in either head log stands in at least one of the two base logs, by lint, file and text: head findings not in a base log = ${notInBase.length}`);
for (const x of notInBase) console.log(`  NEW ${x.key} line ${x.line}`);
const bp = ms(F.base_plain), hp = ms(F.head_plain);
const sameMs = bp.size === hp.size && [...bp].every(([k, n]) => hp.get(k) === n);
say(sameMs, `(reading of ADV-2026-12-18-01 item 2, part 2) the two runs without -D warnings, base and head, hold the same findings as a multiset: base=${F.base_plain.length} head=${F.head_plain.length}`);
const hdNotInBd = F.head_D.filter((x) => !new Set(F.base_D.map((y) => y.key)).has(x.key));
console.log(`info: head -D findings not in base -D log = ${hdNotInBd.length}${hdNotInBd.map((x) => " [" + x.key + " line " + x.line + "]").join("")}; each stands in base plain: ${hdNotInBd.every((x) => bp.has(x.key))}`);
const lineMoves = F.head_plain.filter((x) => !F.base_plain.some((y) => y.key === x.key && y.line === x.line));
console.log(`info: head plain findings whose line differs from every base plain finding of the same key = ${lineMoves.length}${lineMoves.map((x) => " [" + x.key + " line " + x.line + "]").join("")}`);
const inChanged = [...F.base_D, ...F.base_plain, ...F.head_D, ...F.head_plain].filter((x) => CHANGED.has(x.file) || /protocol\/skp\/tests\/data\//.test(x.file));
console.log(`info: findings in a file the piece changes = ${inChanged.length}${[...new Set(inChanged.map((x) => " [" + x.key + " line " + x.line + "]"))].join("")}`);
console.log(`summary does_not_hold=${bad}`);
process.exit(bad ? 1 : 0);
```
r-37-clippy.out, whole (rc=0):
```
== base_D (w-11-base-clippy-D.log): findings=2 distinct=2
  1 x manual_range_contains | renderer/src/canonical.rs | manual `!Range::contains` implementation (lines 303)
  1 x doc_lazy_continuation | renderer/src/style.rs | doc list item without indentation (lines 10)
== base_plain (w-12-base-clippy-plain.log): findings=9 distinct=8
  1 x manual_range_contains | renderer/src/canonical.rs | manual `!Range::contains` implementation (lines 303)
  1 x doc_lazy_continuation | renderer/src/style.rs | doc list item without indentation (lines 10)
  1 x enum_variant_names | engine/src/app_dirs.rs | variant name ends with the enum's name (lines 39)
  1 x ptr_arg | kernel/src/permission/boundary.rs | writing `&PathBuf` instead of `&Path` involves a new object where a slice will do (lines 536)
  1 x needless_borrow | kernel/src/publish/mod.rs | this expression creates a reference which is immediately dereferenced by the compiler (lines 839)
  1 x type_complexity | kernel/src/skp.rs | very complex type used. Consider factoring parts into `type` definitions (lines 277)
  2 x type_complexity | kernel/src/lib.rs | very complex type used. Consider factoring parts into `type` definitions (lines 415,490)
  1 x manual_is_multiple_of | kernel/src/bin/publish-bundle.rs | manual implementation of `.is_multiple_of()` (lines 149)
== head_D (w-33-head-clippy-D.log): findings=3 distinct=3
  1 x manual_range_contains | renderer/src/canonical.rs | manual `!Range::contains` implementation (lines 303)
  1 x doc_lazy_continuation | renderer/src/style.rs | doc list item without indentation (lines 10)
  1 x enum_variant_names | engine/src/app_dirs.rs | variant name ends with the enum's name (lines 39)
== head_plain (w-34-head-clippy-plain.log): findings=9 distinct=8
  1 x manual_range_contains | renderer/src/canonical.rs | manual `!Range::contains` implementation (lines 303)
  1 x doc_lazy_continuation | renderer/src/style.rs | doc list item without indentation (lines 10)
  1 x enum_variant_names | engine/src/app_dirs.rs | variant name ends with the enum's name (lines 39)
  1 x ptr_arg | kernel/src/permission/boundary.rs | writing `&PathBuf` instead of `&Path` involves a new object where a slice will do (lines 536)
  1 x needless_borrow | kernel/src/publish/mod.rs | this expression creates a reference which is immediately dereferenced by the compiler (lines 839)
  1 x type_complexity | kernel/src/skp.rs | very complex type used. Consider factoring parts into `type` definitions (lines 277)
  2 x type_complexity | kernel/src/lib.rs | very complex type used. Consider factoring parts into `type` definitions (lines 415,490)
  1 x manual_is_multiple_of | kernel/src/bin/publish-bundle.rs | manual implementation of `.is_multiple_of()` (lines 149)
HOLDS (reading of ADV-2026-12-18-01 item 2, part 1) every finding in either head log stands in at least one of the two base logs, by lint, file and text: head findings not in a base log = 0
HOLDS (reading of ADV-2026-12-18-01 item 2, part 2) the two runs without -D warnings, base and head, hold the same findings as a multiset: base=9 head=9
info: head -D findings not in base -D log = 1 [enum_variant_names | engine/src/app_dirs.rs | variant name ends with the enum's name line 39]; each stands in base plain: true
info: head plain findings whose line differs from every base plain finding of the same key = 0
info: findings in a file the piece changes = 2 [type_complexity | kernel/src/skp.rs | very complex type used. Consider factoring parts into `type` definitions line 277]
```
The last lines of r-37-clippy.out, whole, are:
```
info: findings in a file the piece changes = 2 [type_complexity | kernel/src/skp.rs | very complex type used. Consider factoring parts into `type` definitions line 277]
summary does_not_hold=0
```
Comparison with the worker's logs:
- w-36-cmpD.out reads `NEW x1 (base 0, head 1) ["warnings","engine/src/app_dirs.rs","variant name ends with the enum's name"] head lines 39`. That is the same finding I list as "head -D not in base -D", and it stands in base plain.
- w-37-cmpP.out reads 9/8, with 0 new.
- The counts agree.

Is any base finding in a file the piece changes? Yes, one: `type_complexity` in kernel/src/skp.rs at line 277. It is the same at base and head, outside the piece's two hunks, which start at lines 1778 and 1870. The piece's changed lines hold no finding.

## Check 8b. The two remade scripts, and the proof of the paths

`diff w-14-step4.mjs w-20-step4b.mjs > r-40-diff-step4.txt` printed rc=1 (they differ, as expected). The output, whole:
```
7c7
< const por = git("status", "--porcelain").trim().split("\n").map((l) => l.slice(3));
---
> const por = git("status", "--porcelain").trimEnd().split("\n").map((l) => l.slice(3));
```
`cmp r-40 w-21` printed rc=0, so it equals the worker's own diff.

`diff w-40-mut.mjs w-47-mut.mjs > r-41-diff-mut.txt` printed rc=1. The output, whole:
```
35c35
<   "M-18": arm("M-18", '"refused: columns cannot be an empty list ([]). To request no attribute fields, use columns: null."', '"refused: an empty projection (`columns: []`) is not admitted; the wire\'s own no-projection value is `columns: null`"'),
---
>   "M-18": { ...arm("M-18", '"refused: columns cannot be an empty list ([]). To request no attribute fields, use columns: null."', '"refused: an empty projection (`columns: []`) is not admitted; the wire\'s own no-projection value is `columns: null`"'), file: SKP },
```
`cmp r-41 w-48` printed rc=0.

Neither new script checks less than the form asks:
- w-20 keeps every test of w-14. It still checks that porcelain lists the 13 files, the per-file numstat against PR 444, that no file is outside, and the 343 total. The only change keeps the first porcelain line's leading space, so `slice(3)` yields the path.
- w-47 changes only M-18's target file to kernel/src/skp.rs, where the 18 literal lives.
- In both versions the pass line rests on the named test failing (exit code not 0 and the test listed). Both print the assertion line and text but do not compare them. I compared those against §4.3 in check 7.

The proof of the paths: `git diff --name-only` BASE HEAD into r-42-names.txt (rc=0), then `node r-43-paths.mjs > r-44-paths.out` (rc=0).

Script r-43-paths.mjs, whole:
```js
// The proof of the paths (ADV-2026-12-18-22 item 2): git diff --name-only BASE HEAD against the 13 of the twin form's section 2 table.
import { readFileSync } from "node:fs";
const got = readFileSync("D:/wt-data/wiretwin-gate-1218/r/r-42-names.txt", "utf8").split("\n").filter(Boolean);
// The table's rows 1 to 5 by name; rows 6 to 13 are "the eight v0-error-projection_*.json", named here by the eight codes of the form's section 1.
const TABLE = [
  "engine/src/attributes.rs", "engine/tests/b1_projection_hostile_names.rs", "kernel/src/skp.rs", "kernel/tests/skp_projection.rs", "protocol/skp/SKP-V0.md",
  ...["column_duplicated", "column_is_geometry", "column_is_identity", "column_name_not_addressable", "column_unknown", "empty_list", "too_many_columns", "type_not_admitted"].map((c) => `protocol/skp/tests/data/v0-error-projection_${c}.json`),
];
let bad = 0;
for (const p of TABLE) { const ok = got.includes(p); if (!ok) bad++; console.log(`${ok ? "EQUAL" : "DIFFER"} table path in the commit: ${p}`); }
for (const p of got) { const ok = TABLE.includes(p); if (!ok) bad++; if (!ok) console.log(`DIFFER commit path outside the table: ${p}`); }
const ok = got.length === 13 && TABLE.length === 13 && bad === 0;
console.log(`${ok ? "EQUAL" : "DIFFER"} commit paths=${got.length} table paths=${TABLE.length} outside=${got.filter((p) => !TABLE.includes(p)).length} missing=${TABLE.filter((p) => !got.includes(p)).length}`);
process.exit(ok ? 0 : 1);
```
r-44-paths.out, whole (rc=0):
```
EQUAL table path in the commit: engine/src/attributes.rs
EQUAL table path in the commit: engine/tests/b1_projection_hostile_names.rs
EQUAL table path in the commit: kernel/src/skp.rs
EQUAL table path in the commit: kernel/tests/skp_projection.rs
EQUAL table path in the commit: protocol/skp/SKP-V0.md
EQUAL table path in the commit: protocol/skp/tests/data/v0-error-projection_column_duplicated.json
EQUAL table path in the commit: protocol/skp/tests/data/v0-error-projection_column_is_geometry.json
EQUAL table path in the commit: protocol/skp/tests/data/v0-error-projection_column_is_identity.json
EQUAL table path in the commit: protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json
EQUAL table path in the commit: protocol/skp/tests/data/v0-error-projection_column_unknown.json
EQUAL table path in the commit: protocol/skp/tests/data/v0-error-projection_empty_list.json
EQUAL table path in the commit: protocol/skp/tests/data/v0-error-projection_too_many_columns.json
EQUAL table path in the commit: protocol/skp/tests/data/v0-error-projection_type_not_admitted.json
EQUAL commit paths=13 table paths=13 outside=0 missing=0
```
Also checked, I-7: `git diff --stat 1ead5893… d13e00ebdbbbf8b106dd4d06f3ce05430eb3bfb5` (the local origin/release/v0.2, not fetched) over the 13 paths and engine/src/fixture.rs printed nothing, rc=0. So these paths are unchanged on release/v0.2 since the cut.

## Check 9. Test logs, cites, quotes

Command: `node r-34-tests.mjs > r-35-tests.out`, rc=0.

Script r-34-tests.mjs, whole:
```js
// Check 9: the worker's test logs at HEAD. Reads the logs only; prints to stdout.
import { readFileSync } from "node:fs";
const W = "D:/wt-data/wiretwin-build-1218/w/";
const logs = { engine: "w-30-test-engine.log", kernel: "w-31-test-kernel.log", skp: "w-32-test-skp.log" };
let bad = 0;
const say = (ok, s) => { if (!ok) bad++; console.log(`${ok ? "EQUAL" : "DIFFER"} ${s}`); };
const text = {};
for (const [k, f] of Object.entries(logs)) {
  const t = readFileSync(W + f, "utf8");
  text[k] = t;
  const ls = t.split("\n").filter((l) => l !== "");
  const last = ls[ls.length - 1];
  let p = 0, fl = 0, ig = 0, n = 0;
  for (const m of t.matchAll(/^test result: (\w+)\. (\d+) passed; (\d+) failed; (\d+) ignored/gm)) { n++; p += +m[2]; fl += +m[3]; ig += +m[4]; if (m[1] !== "ok") fl += 1000; }
  const failedLines = ls.filter((l) => /^test .* \.\.\. FAILED$/.test(l)).length;
  say(last.trim() === "rc=0", `${f} last line ${JSON.stringify(last)}`);
  say(fl === 0 && failedLines === 0, `${f} suites=${n} passed=${p} failed=${fl} ignored=${ig} FAILED-lines=${failedLines}`);
}
const want = [
  ["kernel", "every_projection_refusal_matches_its_committed_error_fixture_shape"],
  ["kernel", "every_projection_refusal_is_synchronous_typed_and_pre_mint"],
  ["kernel", "a_projection_naming_a_nul_named_column_is_refused_synchronously_typed_and_pre_mint"],
  ["kernel", "projectable_and_admission_agree_on_a_nul_named_column"],
  ["kernel", "describe_projectable_agrees_with_viewport_query_admission_for_every_column"],
  ["kernel", "columns_empty_list_is_refused_never_read_as_null"],
  ["engine", "the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text"],
  ["engine", "each_projection_refusal_is_its_own_variant"],
  ["engine", "the_count_ceiling_is_checked_before_any_name_is_resolved"],
  ["engine", "the_multi_failure_order_is_count_then_names_then_per_column_rules"],
  ["engine", "a_nul_in_a_column_name_is_refused_by_admission_before_any_stream_opens"],
  ["engine", "the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames"],
  ["engine", "a_nul_in_a_name_renders_as_a_visible_escape_in_every_engine_message_and_detail"],
  ["skp", "every_new_projection_error_fixture_round_trips"],
  ["kernel", "every_live_projection_refusal_equals_its_committed_error_fixture"],
  ["engine", "the_not_addressable_message_shows_only_the_sentences_that_apply"],
  ["engine", "the_unknown_field_message_states_the_names_left_out_for_a_comma"],
];
for (const [k, name] of want) {
  const hits = [];
  for (const [kk, t] of Object.entries(text)) for (const l of t.split("\n")) if (new RegExp(`^test (\\S+::)?${name} \\.\\.\\. (\\w+)`).test(l)) hits.push(`${kk}: ${l.trim()}`);
  const ok = hits.length >= 1 && hits.every((h) => h.endsWith("... ok"));
  say(ok, `${name} (expected in ${k}) hits=${hits.length}`);
  for (const h of hits) console.log(`  ${h}`);
}
console.log(`summary bad=${bad}`);
process.exit(bad ? 1 : 0);
```
r-35-tests.out, whole (rc=0):
```
EQUAL w-30-test-engine.log last line "rc=0"
EQUAL w-30-test-engine.log suites=55 passed=504 failed=0 ignored=20 FAILED-lines=0
EQUAL w-31-test-kernel.log last line "rc=0"
EQUAL w-31-test-kernel.log suites=62 passed=521 failed=0 ignored=47 FAILED-lines=0
EQUAL w-32-test-skp.log last line "rc=0"
EQUAL w-32-test-skp.log suites=4 passed=63 failed=0 ignored=0 FAILED-lines=0
EQUAL every_projection_refusal_matches_its_committed_error_fixture_shape (expected in kernel) hits=1
  kernel: test every_projection_refusal_matches_its_committed_error_fixture_shape ... ok
EQUAL every_projection_refusal_is_synchronous_typed_and_pre_mint (expected in kernel) hits=1
  kernel: test every_projection_refusal_is_synchronous_typed_and_pre_mint ... ok
EQUAL a_projection_naming_a_nul_named_column_is_refused_synchronously_typed_and_pre_mint (expected in kernel) hits=1
  kernel: test a_projection_naming_a_nul_named_column_is_refused_synchronously_typed_and_pre_mint ... ok
EQUAL projectable_and_admission_agree_on_a_nul_named_column (expected in kernel) hits=1
  kernel: test projectable_and_admission_agree_on_a_nul_named_column ... ok
EQUAL describe_projectable_agrees_with_viewport_query_admission_for_every_column (expected in kernel) hits=1
  kernel: test describe_projectable_agrees_with_viewport_query_admission_for_every_column ... ok
EQUAL columns_empty_list_is_refused_never_read_as_null (expected in kernel) hits=1
  kernel: test columns_empty_list_is_refused_never_read_as_null ... ok
EQUAL the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text (expected in engine) hits=1
  engine: test attributes::tests::the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text ... ok
EQUAL each_projection_refusal_is_its_own_variant (expected in engine) hits=1
  engine: test attributes::tests::each_projection_refusal_is_its_own_variant ... ok
EQUAL the_count_ceiling_is_checked_before_any_name_is_resolved (expected in engine) hits=1
  engine: test attributes::tests::the_count_ceiling_is_checked_before_any_name_is_resolved ... ok
EQUAL the_multi_failure_order_is_count_then_names_then_per_column_rules (expected in engine) hits=1
  engine: test attributes::tests::the_multi_failure_order_is_count_then_names_then_per_column_rules ... ok
EQUAL a_nul_in_a_column_name_is_refused_by_admission_before_any_stream_opens (expected in engine) hits=1
  engine: test a_nul_in_a_column_name_is_refused_by_admission_before_any_stream_opens ... ok
EQUAL the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames (expected in engine) hits=1
  engine: test the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames ... ok
EQUAL a_nul_in_a_name_renders_as_a_visible_escape_in_every_engine_message_and_detail (expected in engine) hits=1
  engine: test a_nul_in_a_name_renders_as_a_visible_escape_in_every_engine_message_and_detail ... ok
EQUAL every_new_projection_error_fixture_round_trips (expected in skp) hits=1
  skp: test every_new_projection_error_fixture_round_trips ... ok
EQUAL every_live_projection_refusal_equals_its_committed_error_fixture (expected in kernel) hits=1
  kernel: test every_live_projection_refusal_equals_its_committed_error_fixture ... ok
EQUAL the_not_addressable_message_shows_only_the_sentences_that_apply (expected in engine) hits=1
  engine: test attributes::tests::the_not_addressable_message_shows_only_the_sentences_that_apply ... ok
EQUAL the_unknown_field_message_states_the_names_left_out_for_a_comma (expected in engine) hits=1
  engine: test attributes::tests::the_unknown_field_message_states_the_names_left_out_for_a_comma ... ok
summary bad=0
```
The test logs are dated after the commit: the commit is 2026-12-18T09:42:25+01:00 and the logs are 10:09 to 10:21. The Vitest test is not in these logs; it is CI's.

w-63-cites.log, last line, whole:
```
verify:cites PASS — every rooted (in-tree) path:line reference across 3902 file(s) resolves. (267 loose reference(s) advised above.)
```
w-64-quotes.log, last line, whole:
```
verify:quotes PASS — 167 checked, 136 verified, 30 baselined, 1 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 950 ruling cites resolved, 0 ruling-cite errors.
```
w-66-quotes-rc.txt reads `quotesrc=0`.

w-16-fmt.log is 0 bytes and carries no rc line. See finding D-3.

## Check 10. Codes, keys, order and place of the checks

The piece leaves every `skp.projection_*` code, every key and value of `fields`, and the order and place of the checks unchanged, before any lease and before any mint. The ground:
- The kernel's whole changed-line set is: the empty-list comment and literal in `viewport_query_build_error_of` (the code string `"projection_empty_list"` unchanged), and one pattern in `projection_error_of` (`ColumnNameNotAddressable { column, detail, .. }`), whose `fields` construction is unchanged.
- The 8 fixtures change only their `"message"` line.
- `admit_projection`'s body is in no hunk. The engine hunks touch the enum's variant fields, the Display arms, one pattern in `impl From<ProjectionError> for EngineError`, the construction in `check_geometry_and_identity` (two fields added), and the tests.
- `SkpHost::viewport_query` and `viewport_query_mint` are in no hunk. `viewport_query_mint` still runs `require_live`, then `build_viewport_query(ds, req).map_err(viewport_query_build_error_of)?`, before `open_engine_stream` and `self.tickets.mint`.
- No file under protocol/data-plane/ changes.

20c holds on the branch (check 4, item 19).

## Check 11. Where the branch shows `detail`

Read at HEAD by symbol. `git diff --stat` BASE HEAD -- frontends printed nothing (rc=0), so the shell is the same at BASE and HEAD. `formatRefusal` (`frontends/shell/src/admission/formatRefusal.ts`) copies `code` and `message` and returns every `fields` entry, sorted. `RefusalBlock` (`frontends/shell/src/admission/RefusalBlock.tsx`) renders the code, then the message, then every `[key, value]` as `<dt>`/`<dd>`. So `detail` shows wherever a `RefusalBlock` gets a viewport refusal. The five places:
1. Console row. `frontends/shell/src/console/ConsolePanel.tsx` `ConsoleRow`, case "class-a": when `vm.outcome === "refused"` it renders `<RefusalBlock refusal={formatRefusal(vm.refusal)} …/>`. `surfaceRegistry.ts` lists `{ class: "A", command: "viewport_query" }`. The refusal comes from `skp/client.ts` `call`, whose catch runs `entry.resolveRefused(e)` on an `SkpError`.
2. Table tab, Filtered scope. `frontends/shell/src/table/TableTab.tsx` renders `RefusalBlock` when `scope === "filtered" && snapshot.refusal !== null`. `tableSource.ts` `TableSource.refuse` sets `this.refusal = formatRefusal(err.skpError)`.
3. Filter panel. `frontends/shell/src/filter/FilterPanel.tsx` renders `<RefusalBlock refusal={refusal} />`, with `refusal` set from `onApply`'s outcome. The route is App.tsx `handleApplyFilter`, then `applyFilterWith`, then `applyFilter`, whose catch returns `{ kind: "refused", refusal: formatRefusal(e.skpError) }`.
4. Clause cards. `frontends/shell/src/filter/ClauseCards.tsx` renders `<RefusalBlock refusal={result.refusal} />`, from App.tsx `changeClauses`, which maps `applyFilterWith`'s refused outcome.
5. Command bar note. `frontends/shell/src/command/CommandBar.tsx` renders `<RefusalBlock refusal={note.refusal} />`. The route is `filter.addClause`, then `StudioLayout`'s `onAddClause`, then App.tsx `changeClauses({ kind: "add", text: condition })`.

The map's strip is App.tsx `"attention.viewportRefusal"`. It renders `viewportRefusal.code`, `viewportRefusal.message` and a Dismiss button, and no fields. So it shows the code and the message only.

## Check 12. The draft mark `[B1 close placeholder]` of the type refusal

From r-50-type-fixture.txt: at BASE the `skp.projection_type_not_admitted` fixture's `message` carries the mark. At HEAD it reads "refused: “d32” has type Date32, which is not supported for live attribute display. Supported types: …". `fields.detail` carries the mark at both commits (`type_check`'s `detail` is unchanged).
- Before the twin (BASE), the mark shows in the map strip (in the message), and in all five places, both in the message line and in the `detail` field.
- After the twin (HEAD), it shows in the five places in the `detail` field only, and not in the map strip.

This is what ADV-2026-12-18-12 item 6 states.

## Check 13. Does ordinary use reach any of the five with a projection refusal? None

Where each request's column list comes from:
- `frontends/shell/src/attributes/projection.ts` `projectionFor(describe)` takes the schema rows with `projectable: true`, in schema order, up to `ATTRIBUTE_PROJECTION_MAX` (32), and returns `null` when there are none.
- Every product `viewportQuery` caller sends it:
  - `TableSource` gets `projection`, the memo of `projectionFor(admitted.describe)` in App.tsx;
  - `ViewportStreamManager` gets `columns: projectionFor(admitted.describe)`;
  - the candidate session (first look, then `TileViewportStreamManager`) gets `columns: projectionFor(admitted.describe)`.
- The filter Apply, clause and command-bar routes go through `issueQueryRef` into the same managers.
- `CommandBar`'s only `<input>` sends condition text, never `columns`. The Console has no request input.

Per code, why none is reached:
- 14 (geometry), 15 (identity), 16 (not addressable) and 20 (type). `kernel/src/skp.rs`'s describe sets `projectable` from `spatial_engine::attributes::admit_projection_column(f, ds.geometry_column(), ds.identity().source().source_column())`. That function runs `check_geometry_and_identity`, then `type_check`: the same per-column rules as `admit_projection`'s pass 2, against the same dataset's columns. The rules also cover the reserved `id`, which `check_geometry_and_identity` refuses too.
- 17 (unknown). Describe's schema and the admission both read the same `ds.file_schema()`.
- 18 (empty). `projectionFor` never returns `[]`.
- 19 (too many). It cuts at 32, which equals `MAX_PROJECTED_ATTRIBUTES`.
- 13 (duplicated). This needs two equal names in `file_schema`, which carries DESCRIBE's bound names. `engine/tests/b1_projection_hostile_names.rs` asserts that DuckDB renames case-colliding names (`zone`, `Zone_1`, `Zone_1_1`, `ID_1`), and that file passed at HEAD (w-30). A renamed column carries `exported` and is not addressable, so it is not projectable.

Not reached by ordinary use; I name these so they can be recorded. The dev-only e2e hooks use the same managers and the same columns. A source file that changes under an open dataset is answered by the source-change path, not by these checks (not read further).

## Check 14. The three rules

Command: `git show` R for state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md, into r-53-directive.md (rc=0). Then `node r-54-rules.mjs > r-55-rules.out` (rc=0). The twin's §5 entry "§10 The three rules." says "As main's §10, the same three lines from the same filed message.", so the script compares main's §10 fence with lines 20 to 22 of the directive.

Script r-54-rules.mjs, whole:
```js
import { readFileSync } from "node:fs";
const dir = "D:/wt-data/wiretwin-gate-1218/r/";
const lines = (f) => readFileSync(dir + f, "utf8").split("\n");
const main = lines("r-02-main-form.md");
const dirv = lines("r-53-directive.md");
const twin = lines("r-01-twin-form.md");
let bad = 0;
const twin10 = twin.filter((l) => l.startsWith("**§10 The three rules.**"));
console.log("twin §10 lines found=" + twin10.length);
console.log("twin §10 points to main's §10: " + (twin10.length === 1 && twin10[0].includes("As main's §10, the same three lines from the same filed message.")));
if (twin10.length !== 1) bad++;
for (let i = 0; i < 3; i++) {
  const m = main[658 + i];
  const d = dirv[19 + i];
  const eq = m === d;
  if (!eq) bad++;
  console.log((eq ? "EQUAL" : "DIFFER") + " main line " + (659 + i) + " vs directive line " + (20 + i) + ": " + JSON.stringify(d));
}
const bytesM = Buffer.from(main.slice(658, 661).join("\n") + "\n");
const bytesD = Buffer.from(dirv.slice(19, 22).join("\n") + "\n");
console.log((Buffer.compare(bytesM, bytesD) === 0 ? "EQUAL" : "DIFFER") + " bytes " + bytesM.length + " vs " + bytesD.length);
if (Buffer.compare(bytesM, bytesD) !== 0) bad++;
console.log("summary bad=" + bad);
process.exit(bad ? 1 : 0);
```
r-55-rules.out, whole (rc=0):
```
twin §10 lines found=1
twin §10 points to main's §10: true
EQUAL main line 659 vs directive line 20: "- An operation says which records it will use, and how many when that is known, beside its button."
EQUAL main line 660 vs directive line 21: "- Scrolling never changes a control that is not open."
EQUAL main line 661 vs directive line 22: "- Opening a tool never moves the map."
EQUAL bytes 191 vs 191
summary bad=0
```
The three rules are signed as follows. None of the 13 files is under frontends/:
- Rule 1 (an operation states its records): not touched, kept. No operation, button or count changes.
- Rule 2 (scrolling never changes a closed control): not touched, kept. No scroll handler or control changes.
- Rule 3 (opening a tool never moves the map): not touched, kept. No tool or camera code changes, and the refusal stays synchronous and before the mint.

## Check 15. Posture

Posture (a) changes nothing to docs/09. No file under docs/ changes (`git diff --name-only` BASE HEAD -- docs frontends protocol/data-plane printed nothing, rc=0). docs/09_Security_and_Privacy.md's sections (Posture, Capability grants, Threats we design for, Local listening sockets, Predicate admission, Telemetry and training, To be specified) are untouched by a change of eight message texts. The column names from the file already stood in these messages, and 16 and 17 still render names through `render_visible_escape`.

Posture (b) changes nothing to data-plane admission (ADR-019, ADR-020). No file under protocol/data-plane/ changes, and every projection check still runs in `build_viewport_query`, before `open_engine_stream` and `tickets.mint`. So ticket admission and origin admission are as before.

Posture (c) changes nothing under frontends/shell/src-tauri/ or capabilities/. Neither is among the 13 paths, so the page's commands and capabilities are as before.

Posture (d) reaches these binaries:
- The shell app. frontends/shell/src-tauri/src/commands.rs `viewport_query` calls `host.viewport_query(request)` through `spawn_blocking`, and src-tauri/src/lib.rs registers it as `commands::viewport_query`. The new messages reach the page on that command.
- The cargo integration-test binaries `b1_projection_hostile_names` and `skp_projection`, among the engine's and kernel's test binaries.

kernel/src/bin names no `viewport_query`. `publish-bundle` links the engine, but publish's text comes from `impl From<ProjectionError> for EngineError`, whose only change is the `..` pattern, so publish's refusal text is unchanged.

## FINDINGS

### Correctness

None.

### Evidence

E-1. This gate's own byte check (check 3) failed in its own script before any comparison. It does not block the piece, on my reading. This is a defect of the gate's instrument, not of the piece. The bytes the check was to test are evidenced by:
- check 2 (the branch's change equals PR 444's net diff, hunk body by hunk body, except the date span);
- r-24 and r-26 (PR 444's merge differs from the build main's reviewer byte-checked only in a doc comment);
- the fixture `cmp` and sha256 results against main's merged blobs;
- the passing §3.2 test at HEAD.

The line-by-line comparison with w-62 was not made. Whether a corrected run is owed is the custodian's call or the advisor's. The fix to the instrument would be: take only the line between the item's opening and closing fence. I have not run it.

### Architecture

None.

### Documentation (each must-fix before the merge; none blocks)

These are records already filed. The fix is an appended line, not an edit.

D-1. Worker report 3, the clippy section, says the lint key is `?` for the head `-D` finding. w-36-cmpD.out shows the key `warnings`. Exact words to append: "Correction: for the head `-D` finding in `engine/src/app_dirs.rs`, my script's key is `warnings` (w-36-cmpD.out), not `?`; the lint's own name is `enum_variant_names`, and the file and text are matched."

D-2. Worker report 3, the bullet beginning "Earlier runs, stand as in my second report", and report 2's M-16 and M-17 rows give the engine panic lines 1085 and 1118 without saying these are the mutated file's lines. Exact words to append: "M-16's and M-17's engine panic lines 1085 and 1118 are lines of the mutated file; they are the head's assertions at line 1098 and line 1123 of engine/src/attributes.rs, the first assert of each test, as the form's §4.3 predicts."

D-3. Worker report 1 says the fmt check "exited 0 (w-16-fmt.log)". w-16-fmt.log is 0 bytes and holds no exit code, so the cited log does not show the claim. Exact words to append: "w-16-fmt.log is empty: `cargo +1.100.0 fmt --all -- --check` printed nothing, and its exit code is not in that file." The custodian adds where the exit code is shown, or the PR's CI rustfmt result.

### Observations (no class; nothing owed)

- One base clippy finding (`type_complexity`) is in kernel/src/skp.rs, a file the piece changes, at line 277. That is outside both hunks, and the same at base and head.
- The head `-D` log has one finding (`engine/src/app_dirs.rs`, `enum_variant_names`) that the base `-D` log does not have. It stands in base plain, so the reading holds.
- The worker's step-4 and mutation scripts print "AS PREDICTED" from the named test failing alone. I compared the assertion lines against §4.3 in check 7, and they match.
- The form gate's D-1 (the three extra places) is reflected in check 11. That gate's posture sentences agree with mine.

## Departures

- I ran `mkdir -p` twice inside my own folder (subfolders of r-20-exports). It is not on the brief's command list.
- I used read-only helpers not on the list: `ls`, `cut`, `fold`, `head`, `awk`, `basename` and a shell `for` over file names.
- After r-21 failed, I wrote r-57-fixparse.mjs for check 6 alone. It parses the fixtures and compares nothing with the human's words. r-21 itself was not edited or rerun.

## Files read

At HEAD (git show / git grep / git diff in D:/wt/wiretwin):
- The 13 changed files and their diffs.
- engine/src/addressability.rs, engine/src/dataset.rs, engine/src/stream.rs.
- protocol/skp/src/v0/commands.rs, protocol/skp/src/v0/error.rs.
- frontends/shell/src/admission/RefusalBlock.tsx, frontends/shell/src/admission/formatRefusal.ts.
- frontends/shell/src/console/ConsolePanel.tsx, consoleViewModel.ts, recorder.ts, surfaceRegistry.ts.
- frontends/shell/src/skp/client.ts.
- frontends/shell/src/table/tableSource.ts, TableTab.tsx.
- frontends/shell/src/filter/FilterPanel.tsx, ClauseCards.tsx.
- frontends/shell/src/command/CommandBar.tsx, frontends/shell/src/layout/StudioLayout.tsx.
- frontends/shell/src/App.tsx (exported as r-49-App.tsx).
- frontends/shell/src/attributes/projection.ts, frontends/shell/src/residency/candidateArmSession.ts.
- frontends/shell/src-tauri/src/commands.rs, frontends/shell/src-tauri/src/lib.rs (by grep).
- docs/09_Security_and_Privacy.md (headings).

At BASE: the type fixture, and the 13 files through the diffs.

At 013e3679, 7789dc3b and 1e9180f1: the 13 paths, block (iii) and ADV-2026-12-15-07.

At R: the twin form, main's form, main's build reviewer gate, the twin form gate, block (iii), the three worker reports, ADV-2026-12-17-54, ADV-2026-12-18-01, -11, -12, -17, -21 and -22, and the 2026-12-17 directive.

Worker files in D:/wt-data/wiretwin-build-1218/w:
- w-03, w-11, w-12, w-14, w-15, w-16, w-20, w-21;
- w-30 to w-37;
- w-40 to w-53;
- w-60, w-61, w-62, w-63, w-64, w-66.

My folder, D:/wt-data/wiretwin-gate-1218/r: r-01 to r-58 as listed above.

REPORT PATH: state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-build-reviewer.md
No call was refused.
