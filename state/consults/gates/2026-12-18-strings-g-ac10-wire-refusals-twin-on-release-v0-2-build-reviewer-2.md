VERDICT: PASS WITH NOTES — cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2 @ 3e83f456473c336244feea36eea68d65556d7745; attempt 2; head and tree those of attempt 1 yes; own byte check OK; DIFFER lines 0; against w-62 differs 3 lines; E-1 closed

The new byte check ran once and exited 0, with 63 EQUAL and 0 DIFFER. Against the worker's w-62, 60 keyed lines are the same and 3 differ. None of the 3 is a byte difference in the branch: in each, the two scripts compared a different stretch of text, and each script found its own stretch EQUAL. The three are named in step 5. The comparison script exited 1 because it counts those 3 lines; I did not edit it or run it again. "Notes" in the verdict refers to attempt 1's Documentation findings D-1 to D-3, which remain open (record fixes).

All work is in D:/wt-data/wiretwin-gate-1218/r. Files are numbered on from r-58, and none was overwritten.

## Step 1. The head and the tree

Command:
```
{ git -C D:/wt/wiretwin rev-parse HEAD; echo "revparse_rc=$?"; git -C D:/wt/wiretwin status --porcelain; echo "porcelain_rc=$?"; } > r-59-head-tree.txt 2>&1
```
Outer rc=0. r-59-head-tree.txt, whole:
```
3e83f456473c336244feea36eea68d65556d7745
revparse_rc=0
porcelain_rc=0
```
The porcelain is empty. The head and the tree are those of attempt 1: HEAD 3e83f456473c336244feea36eea68d65556d7745, no change in the checkout. The exports in r-20-exports were used as attempt 1 left them.

## Step 2. The new script

I wrote r-60-bytecheck-2.mjs with one Bash command, a quoted here-document (`<<'EOF'`), every character plain (rc=0). It is r-21-bytecheck.mjs except for the reader of item 10 of ADV-2026-12-15-07. The new reader takes only the lines between that item's opening fence and its closing fence. The guard `if (fence.length !== 1) throw …` is unchanged.

r-60-bytecheck-2.mjs, whole:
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
const f1 = adv.findIndex((l, k) => k > i10 && k < i11 && l === "```");
const f2 = adv.findIndex((l, k) => k > f1 && k < i11 && l === "```");
const fence = adv.slice(f1 + 1, f2).map((l, k) => [l, f1 + 1 + k + 1]);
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

## Step 3. The two scripts' difference, whole

Command: `diff r-21-bytecheck.mjs r-60-bytecheck-2.mjs > r-61-diff-bytecheck.txt`. It printed diffrc=1, which is expected because the files differ. r-61-diff-bytecheck.txt, whole:
```
32c32,34
< const fence = adv.slice(i10, i11).map((l, k) => [l, i10 + k + 1]).filter(([l]) => l !== "```" && !l.startsWith("10. ") && l.trim() !== "");
---
> const f1 = adv.findIndex((l, k) => k > i10 && k < i11 && l === "```");
> const f2 = adv.findIndex((l, k) => k > f1 && k < i11 && l === "```");
> const fence = adv.slice(f1 + 1, f2).map((l, k) => [l, f1 + 1 + k + 1]);
```
Nothing else differs. The guard on line 33 of the first script is now line 35 of the new one, unchanged.

## Step 4. The new run, once

Command: `node r-60-bytecheck-2.mjs > r-62-bytecheck-2.out 2>&1; echo rc=$?`. It printed rc=0. The file has 83 lines, and `grep -c "^DIFFER"` printed 0. I did not edit the script or run it again.

r-62-bytecheck-2.out, whole:
```
advisor sentence: ADV-2026-12-15-07 item 10, file line 51, bytes=55
== step 2
EQUAL (a) 13 source=head protocol/skp/tests/data/v0-error-projection_column_duplicated.json parsed message got_bytes=76 want_bytes=76
EQUAL (a) 14 source=head protocol/skp/tests/data/v0-error-projection_column_is_geometry.json parsed message got_bytes=115 want_bytes=115
EQUAL (a) 15 source=head protocol/skp/tests/data/v0-error-projection_column_is_identity.json parsed message got_bytes=92 want_bytes=92
EQUAL (a) 16 source=head protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json parsed message got_bytes=213 want_bytes=213
EQUAL (a) 17 source=head protocol/skp/tests/data/v0-error-projection_column_unknown.json parsed message got_bytes=96 want_bytes=96
EQUAL (a) 18 source=head protocol/skp/tests/data/v0-error-projection_empty_list.json parsed message got_bytes=97 want_bytes=97
EQUAL (a) 19 source=head protocol/skp/tests/data/v0-error-projection_too_many_columns.json parsed message got_bytes=63 want_bytes=63
EQUAL (a) 20 source=head protocol/skp/tests/data/v0-error-projection_type_not_admitted.json parsed message got_bytes=208 want_bytes=208
kernel test fn lines 719..861
EQUAL (b) count of case literals got=8 want=8
EQUAL (b) 18 source=skp_projection.rs line 784 (v0-error-projection_empty_list) got_bytes=97 want_bytes=97
EQUAL (b) 19 source=skp_projection.rs line 790 (v0-error-projection_too_many_columns) got_bytes=63 want_bytes=63
EQUAL (b) 17 source=skp_projection.rs line 796 (v0-error-projection_column_unknown) got_bytes=96 want_bytes=96
EQUAL (b) 14 source=skp_projection.rs line 802 (v0-error-projection_column_is_geometry) got_bytes=115 want_bytes=115
EQUAL (b) 15 source=skp_projection.rs line 808 (v0-error-projection_column_is_identity) got_bytes=92 want_bytes=92
EQUAL (b) 13 source=skp_projection.rs line 814 (v0-error-projection_column_duplicated) got_bytes=76 want_bytes=76
EQUAL (b) 20 source=skp_projection.rs line 820 (v0-error-projection_type_not_admitted) got_bytes=208 want_bytes=208
EQUAL (b) 16 source=skp_projection.rs line 826 (v0-error-projection_column_name_not_addressable) got_bytes=213 want_bytes=213
EQUAL (b) distinct cases covered got=8 want=8
EQUAL (c) refused literals in viewport_query_build_error_of (lines 1778..1791) got=1 want=1
EQUAL (c) 18 source=kernel/src/skp.rs line 1786 got_bytes=97 want_bytes=97
Display impl lines 214..325
EQUAL (d) 13 source=attributes.rs line 287 got_bytes=80 want_bytes=80
EQUAL (d) 14 source=attributes.rs line 265 got_bytes=115 want_bytes=115
EQUAL (d) 15 source=attributes.rs line 272 got_bytes=98 want_bytes=98
EQUAL (d) 19 source=attributes.rs line 221 got_bytes=71 want_bytes=71
EQUAL (d) 20 source=attributes.rs line 296 got_bytes=219 want_bytes=219
EQUAL (d) 16 span prefix source=attributes.rs line 321 got_bytes=9 want_bytes=9
EQUAL (d) 16 span s1 source=attributes.rs line 310 got_bytes=66 want_bytes=66
EQUAL (d) 16 span joiner 1 source=attributes.rs line 321 got_bytes=1 want_bytes=1
EQUAL (d) 16 span s2 source=attributes.rs line 316 got_bytes=79 want_bytes=79
EQUAL (d) 16 span joiner 2 source=attributes.rs line 321 got_bytes=1 want_bytes=1
EQUAL (d) 16 span s3 source=attributes.rs line 320 got_bytes=50 want_bytes=50
EQUAL (d) 16 assembled with fixture values source=attributes.rs lines 321,310,316,320 got_bytes=213 want_bytes=213
EQUAL (d) 17 span s1 source=attributes.rs line 247 got_bytes=50 want_bytes=50
EQUAL (d) 17 span s2 source=attributes.rs line 251 got_bytes=22 want_bytes=22
EQUAL (d) 17 assembled with fixture values source=attributes.rs lines 247,251,251 got_bytes=96 want_bytes=96
EQUAL (e) 17 advisor sentence source=attributes.rs line 256 vs ADV-2026-12-15-07 item 10 line 51 got_bytes=56 want_bytes=56
EQUAL (f) engine test literals got=3+2 want=3+2
EQUAL (f) 16 nul+exported source=attributes.rs line 1100 got_bytes=213 want_bytes=213
EQUAL (f) 16 nul only source=attributes.rs line 1104 got_bytes=133 want_bytes=133
EQUAL (f) 16 exported only (name abc, exported ab) source=attributes.rs line 1108 got_bytes=139 want_bytes=139
EQUAL (f) 17 list + advisor source=attributes.rs line 1125 got_bytes=144 want_bytes=144
EQUAL (f) 17 empty list + advisor source=attributes.rs line 1129 got_bytes=100 want_bytes=100
New 13 bytes=76
New 14 bytes=115
New 15 bytes=92
New 16 bytes=213
New 17 bytes=96
New 18 bytes=97
New 19 bytes=63
New 20 bytes=208
== step 3 (merge-base origin/release/v0.2 HEAD printed by the shell: 1ead5893d5a5bbe1f74596594087c9f23ce761c8)
EQUAL port engine/src/attributes.rs head_lines=157 head_bytes=8895 head_sha256=ef2acdc609a3f398ee59de5f145ca808cc9d7b0f6cc893d7f07dc3cb793b744a main_lines=157 main_bytes=8895 main_sha256=ef2acdc609a3f398ee59de5f145ca808cc9d7b0f6cc893d7f07dc3cb793b744a
EQUAL port engine/tests/b1_projection_hostile_names.rs head_lines=2 head_bytes=62 head_sha256=aebc45cea2211b772daa16c16d44e702e6e3595e17e941c5ab7f59777d5d4c03 main_lines=2 main_bytes=62 main_sha256=aebc45cea2211b772daa16c16d44e702e6e3595e17e941c5ab7f59777d5d4c03
EQUAL port kernel/src/skp.rs head_lines=12 head_bytes=1101 head_sha256=63354e77aad9fa09a11acd813cd84a894f3eac04adc8bf95b2beb0eb36eb8747 main_lines=12 main_bytes=1101 main_sha256=63354e77aad9fa09a11acd813cd84a894f3eac04adc8bf95b2beb0eb36eb8747
EQUAL port kernel/tests/skp_projection.rs head_lines=154 head_bytes=6868 head_sha256=aeaddeec7427542c9648ae62d01aefe2bb805cdd28851b9359e950c43b1b3777 main_lines=154 main_bytes=6868 main_sha256=aeaddeec7427542c9648ae62d01aefe2bb805cdd28851b9359e950c43b1b3777
EQUAL port protocol/skp/SKP-V0.md head_lines=2 head_bytes=646 head_sha256=29683cf8557407fdd1270319765ea914f8a2973adf6b245b458d1e80ed25610b main_lines=2 main_bytes=646 main_sha256=29683cf8557407fdd1270319765ea914f8a2973adf6b245b458d1e80ed25610b (excepted span: the dated note's date, the ten characters after "> **Dated note (" in the added line; head=2026-12-18 main=2026-12-17; masked lines head=1 main=1)
EQUAL port protocol/skp/tests/data/v0-error-projection_column_duplicated.json head_lines=2 head_bytes=169 head_sha256=d872960c8cb2167d1d882374ab92d1b2d71372ab878c21c2d805f6cdccb8e2dd main_lines=2 main_bytes=169 main_sha256=d872960c8cb2167d1d882374ab92d1b2d71372ab878c21c2d805f6cdccb8e2dd
EQUAL port protocol/skp/tests/data/v0-error-projection_column_is_geometry.json head_lines=2 head_bytes=225 head_sha256=153ad167b306a04a4a72eeb8c466587ec1389030f6a8cb534ba9eb7bc5d6f326 main_lines=2 main_bytes=225 main_sha256=153ad167b306a04a4a72eeb8c466587ec1389030f6a8cb534ba9eb7bc5d6f326
EQUAL port protocol/skp/tests/data/v0-error-projection_column_is_identity.json head_lines=2 head_bytes=266 head_sha256=52a60cbafee63575376a6815f57540891f736cf73c12665a4abec773672694c4 main_lines=2 main_bytes=266 main_sha256=52a60cbafee63575376a6815f57540891f736cf73c12665a4abec773672694c4
EQUAL port protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json head_lines=2 head_bytes=518 head_sha256=a1104afbaad13d6911d90bc9657e3a5ac277e079c6822f2b84473f21074c041a main_lines=2 main_bytes=518 main_sha256=a1104afbaad13d6911d90bc9657e3a5ac277e079c6822f2b84473f21074c041a
EQUAL port protocol/skp/tests/data/v0-error-projection_column_unknown.json head_lines=2 head_bytes=219 head_sha256=9674d05e732501aedd8fa23a7be1ed49b89f86b1243aa87b3abd98c4941527c0 main_lines=2 main_bytes=219 main_sha256=9674d05e732501aedd8fa23a7be1ed49b89f86b1243aa87b3abd98c4941527c0
EQUAL port protocol/skp/tests/data/v0-error-projection_empty_list.json head_lines=2 head_bytes=248 head_sha256=d506eb3a604270fb193964a9449faee3a2c4e4ca38a1501bd5f63869515b4fe9 main_lines=2 main_bytes=248 main_sha256=d506eb3a604270fb193964a9449faee3a2c4e4ca38a1501bd5f63869515b4fe9
EQUAL port protocol/skp/tests/data/v0-error-projection_too_many_columns.json head_lines=2 head_bytes=183 head_sha256=7273c74b3c21594e2caf07ba315ed10d9741a17446c294f0eb8949b8e2c8fa4d main_lines=2 main_bytes=183 main_sha256=7273c74b3c21594e2caf07ba315ed10d9741a17446c294f0eb8949b8e2c8fa4d
EQUAL port protocol/skp/tests/data/v0-error-projection_type_not_admitted.json head_lines=2 head_bytes=457 head_sha256=220f279f9467986fe9c354dfed8a94f152e93a035af3bc421c04bcc876c2d760 main_lines=2 main_bytes=457 main_sha256=220f279f9467986fe9c354dfed8a94f152e93a035af3bc421c04bcc876c2d760
== step 4
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_duplicated.json head_bytes=182 head_sha256=417a47d9fc48b7ab6839ee490f1b22335db1833008ffd9ff19696e9df456cd9d main_bytes=182 main_sha256=417a47d9fc48b7ab6839ee490f1b22335db1833008ffd9ff19696e9df456cd9d
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_is_geometry.json head_bytes=226 head_sha256=5ddbe18ad71a6d122964e346605444282ae66335ea348c48c2a5f1cef7f506b6 main_bytes=226 main_sha256=5ddbe18ad71a6d122964e346605444282ae66335ea348c48c2a5f1cef7f506b6
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_is_identity.json head_bytes=220 head_sha256=3944745622a471f3fdec01943cda8ba95f5048a87de3509cb20edde64359128e main_bytes=220 main_sha256=3944745622a471f3fdec01943cda8ba95f5048a87de3509cb20edde64359128e
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json head_bytes=576 head_sha256=5bfe94b3970ef47435f934924dfd5626781e60dc2fd0774d2f5e6ae7a635acf6 main_bytes=576 main_sha256=5bfe94b3970ef47435f934924dfd5626781e60dc2fd0774d2f5e6ae7a635acf6
EQUAL fixture protocol/skp/tests/data/v0-error-projection_column_unknown.json head_bytes=245 head_sha256=9f2e4c108cea1e13b9ffe9ea3d3e0b941305384ff1e0912181dbfaba9b58d4a9 main_bytes=245 main_sha256=9f2e4c108cea1e13b9ffe9ea3d3e0b941305384ff1e0912181dbfaba9b58d4a9
EQUAL fixture protocol/skp/tests/data/v0-error-projection_empty_list.json head_bytes=172 head_sha256=e4584e6623a37d17d375290bcb54fcf599d5db9a09cef8795857c0721c86767e main_bytes=172 main_sha256=e4584e6623a37d17d375290bcb54fcf599d5db9a09cef8795857c0721c86767e
EQUAL fixture protocol/skp/tests/data/v0-error-projection_too_many_columns.json head_bytes=182 head_sha256=2a49126680c756c10297a6d48a03b27a92bbbe9a3aa98102fe1570d1611bf302 main_bytes=182 main_sha256=2a49126680c756c10297a6d48a03b27a92bbbe9a3aa98102fe1570d1611bf302
EQUAL fixture protocol/skp/tests/data/v0-error-projection_type_not_admitted.json head_bytes=543 head_sha256=d1f967433fc6e942a8e621138437b59ee2949629d693670508340ea34dc0ed16 main_bytes=543 main_sha256=d1f967433fc6e942a8e621138437b59ee2949629d693670508340ea34dc0ed16
info whole-file engine/src/attributes.rs head_sha256=c1f7254b74f60ae1619af2ef61775554821edc61c76477ab923169bcf4c14e69 main_sha256=e18b8803205d0d11c29ed90eebd87c63ac081d2a2f13caa2a7953474985cfe34 same=false
info whole-file engine/tests/b1_projection_hostile_names.rs head_sha256=acc5135d58b92b7e7601877d059d22148234475f58ef91707bff86439ff93164 main_sha256=acc5135d58b92b7e7601877d059d22148234475f58ef91707bff86439ff93164 same=true
info whole-file kernel/src/skp.rs head_sha256=aa292c9701ef5d26d91137dd02a83bca964a2a6859bc17339104540db57e9141 main_sha256=17c0f91a93965fdf929488669612a4845555fbfceb7881541515f25e9bba93aa same=false
info whole-file kernel/tests/skp_projection.rs head_sha256=235dfa6f748612cd6ce223857ca9548037e2f012f879388a66725b0426c92937 main_sha256=235dfa6f748612cd6ce223857ca9548037e2f012f879388a66725b0426c92937 same=true
info whole-file protocol/skp/SKP-V0.md head_sha256=1f95f5fb4ef17a383d561a758f264a9c005a3787412dd02cdb559e4f8c1ed968 main_sha256=b30024f7b8b933c24958f0e0f166527853bdbb105105ee7ebc7b791db300165f same=false
```
The "info whole-file … same=false" lines are information only, not a step of §4.4. engine/src/attributes.rs, kernel/src/skp.rs and protocol/skp/SKP-V0.md differ from main as whole files because release/v0.2's files differ from main's outside the piece's hunks. Port equality, step 3, is the comparison over the changed lines, and it is EQUAL for all 13 files.

The output's last line is:
```
summary EQUAL=63 DIFFER=0
```

## Step 5. Line-by-line comparison with w-62

The run exited 0 with no DIFFER line, so this step applied. I wrote r-63-compare-w62.mjs with a quoted here-document. Before its first run, I changed one condition in it with one `sed` (rc=0). The condition had removed the worker's `line 51 ` prefix before comparing line numbers, and I made it a plain comparison so that no difference would be hidden. The script was not edited after it ran.

The command was `node r-63-compare-w62.mjs > r-64-compare-w62.out 2>&1; echo rc=$?`, and it printed rc=1. The script exits 1 when any keyed line differs; it was not run again.

r-63-compare-w62.mjs, whole, as run:
```js
// Attempt 2, step 5: the reviewer's new byte check output (r-62) against the worker's w-62, line by line, by key.
// Reads the two outputs only; prints to stdout. Every pass line is printed from its comparison.
import { readFileSync } from "node:fs";
const mine = readFileSync("D:/wt-data/wiretwin-gate-1218/r/r-62-bytecheck-2.out", "utf8").split("\n").filter((l) => l !== "");
const theirs = readFileSync("D:/wt-data/wiretwin-build-1218/w/w-62-bytecheck.out", "utf8").split("\n").filter((l) => l !== "");
// my tag -> the worker's tag, where the two scripts name the same comparison differently
const ALIAS = {
  "(d) 16 span prefix": "(d) 16 prefix", "(d) 16 span s1": "(d) 16 s1", "(d) 16 span s2": "(d) 16 s2", "(d) 16 span s3": "(d) 16 s3",
  "(d) 17 span s1": "(d) 17 s1", "(d) 17 span s2": "(d) 17 s2", "(e) 17 advisor sentence": "(e) 17 advisor",
  "(f) 16 nul+exported": "(f) 16 engine test full", "(f) 16 nul only": "(f) 16 engine test s1+s3",
  "(f) 16 exported only (name abc, exported ab)": "(f) 16 engine test s2+s3", "(f) 17 list + advisor": "(f) 17 engine test list+advisor",
  "(f) 17 empty list + advisor": "(f) 17 engine test empty list",
};
function parse(lines) {
  const m = new Map();
  for (const l of lines) {
    let r;
    if ((r = /^(EQUAL|DIFFER) (\([a-f]\) [^=]*?) source=(.*?) got_bytes=(\d+) want_bytes=(\d+)$/.exec(l))) {
      const lineNos = (r[3].match(/line[s]? ([\d,]+)/g) || []).join(" ");
      m.set(r[2].trim(), { kind: "cmp", status: r[1], lineNos, got: +r[4], want: +r[5], raw: l });
    } else if ((r = /^(EQUAL|DIFFER) port (\S+) head_lines=(\d+) head_bytes=(\d+) head_sha256=([0-9a-f]+) main_lines=(\d+) main_bytes=(\d+) main_sha256=([0-9a-f]+)/.exec(l))) {
      m.set("port " + r[2], { kind: "port", status: r[1], hl: +r[3], hb: +r[4], hs: r[5], ml: +r[6], mb: +r[7], ms: r[8], raw: l });
    } else if ((r = /^(EQUAL|DIFFER) fixture (\S+) head_bytes=(\d+) head_sha256=([0-9a-f]+) main_bytes=(\d+) main_sha256=([0-9a-f]+)$/.exec(l))) {
      m.set("fixture " + r[2], { kind: "fixture", status: r[1], v: r.slice(3).join(" "), raw: l });
    } else if ((r = /^New (\d+) bytes=(\d+)$/.exec(l))) {
      m.set("New " + r[1], { kind: "new", v: r[2], raw: l });
    } else if ((r = /^summary EQUAL=(\d+) DIFFER=(\d+)$/.exec(l))) {
      m.set("summary", { kind: "summary", eq: +r[1], df: +r[2], raw: l });
    }
  }
  return m;
}
const M = parse(mine), T = parse(theirs);
let same = 0, differs = 0, onlyMine = 0, onlyTheirs = 0;
const used = new Set();
for (const [k, a] of M) {
  if (k === "summary") continue;
  const tk = ALIAS[k] || k;
  const b = T.get(tk);
  if (!b) { onlyMine++; console.log(`ONLY-MINE ${k}: ${a.raw}`); continue; }
  used.add(tk);
  let ok, why = "";
  if (a.kind === "cmp") {
    ok = a.status === "EQUAL" && b.status === "EQUAL" && a.got === b.got && a.want === b.want && a.lineNos === b.lineNos;
    if (!ok) why = `mine ${a.status} lines[${a.lineNos}] got=${a.got} want=${a.want}; w-62 ${b.status} lines[${b.lineNos}] got=${b.got} want=${b.want}`;
  } else if (a.kind === "port") {
    ok = a.status === "EQUAL" && b.status === "EQUAL" && a.hl === b.hl && a.hb === b.hb && a.hs === b.hs && a.ml === b.ml && a.mb === b.mb && a.ms === b.ms;
    if (!ok) why = `mine ${a.status} head ${a.hl}/${a.hb}/${a.hs.slice(0, 16)} main ${a.ml}/${a.mb}/${a.ms.slice(0, 16)}; w-62 ${b.status} head ${b.hl}/${b.hb}/${b.hs.slice(0, 16)} main ${b.ml}/${b.mb}/${b.ms.slice(0, 16)}`;
  } else if (a.kind === "fixture") {
    ok = a.status === "EQUAL" && b.status === "EQUAL" && a.v === b.v;
    if (!ok) why = `mine ${a.v}; w-62 ${b.v}`;
  } else if (a.kind === "new") {
    ok = a.v === b.v;
    if (!ok) why = `mine ${a.v}; w-62 ${b.v}`;
  }
  if (ok) { same++; console.log(`SAME ${k}${tk !== k ? " = w-62 " + tk : ""}`); }
  else { differs++; console.log(`DIFFERS ${k}${tk !== k ? " = w-62 " + tk : ""}: ${why}`); }
}
for (const [k, b] of T) if (k !== "summary" && !used.has(k)) { onlyTheirs++; console.log(`ONLY-W62 ${k}: ${b.raw}`); }
const sm = M.get("summary"), st = T.get("summary");
console.log(`summaries: mine EQUAL=${sm.eq} DIFFER=${sm.df}; w-62 EQUAL=${st.eq} DIFFER=${st.df}`);
console.log(`result same=${same} differs=${differs} only_mine=${onlyMine} only_w62=${onlyTheirs}`);
process.exit(differs ? 1 : 0);
```
r-64-compare-w62.out, whole (rc=1):
```
SAME (a) 13
SAME (a) 14
SAME (a) 15
SAME (a) 16
SAME (a) 17
SAME (a) 18
SAME (a) 19
SAME (a) 20
SAME (b) 18
SAME (b) 19
SAME (b) 17
SAME (b) 14
SAME (b) 15
SAME (b) 13
SAME (b) 20
SAME (b) 16
SAME (c) 18
SAME (d) 13
SAME (d) 14
SAME (d) 15
SAME (d) 19
SAME (d) 20
SAME (d) 16 span prefix = w-62 (d) 16 prefix
DIFFERS (d) 16 span s1 = w-62 (d) 16 s1: mine EQUAL lines[line 310] got=66 want=66; w-62 EQUAL lines[line 310] got=75 want=75
ONLY-MINE (d) 16 span joiner 1: EQUAL (d) 16 span joiner 1 source=attributes.rs line 321 got_bytes=1 want_bytes=1
SAME (d) 16 span s2 = w-62 (d) 16 s2
ONLY-MINE (d) 16 span joiner 2: EQUAL (d) 16 span joiner 2 source=attributes.rs line 321 got_bytes=1 want_bytes=1
SAME (d) 16 span s3 = w-62 (d) 16 s3
ONLY-MINE (d) 16 assembled with fixture values: EQUAL (d) 16 assembled with fixture values source=attributes.rs lines 321,310,316,320 got_bytes=213 want_bytes=213
SAME (d) 17 span s1 = w-62 (d) 17 s1
SAME (d) 17 span s2 = w-62 (d) 17 s2
ONLY-MINE (d) 17 assembled with fixture values: EQUAL (d) 17 assembled with fixture values source=attributes.rs lines 247,251,251 got_bytes=96 want_bytes=96
DIFFERS (e) 17 advisor sentence = w-62 (e) 17 advisor: mine EQUAL lines[line 256 line 51] got=56 want=56; w-62 EQUAL lines[line 51 line 256] got=55 want=55
SAME (f) 16 nul+exported = w-62 (f) 16 engine test full
SAME (f) 16 nul only = w-62 (f) 16 engine test s1+s3
SAME (f) 16 exported only (name abc, exported ab) = w-62 (f) 16 engine test s2+s3
SAME (f) 17 list + advisor = w-62 (f) 17 engine test list+advisor
SAME (f) 17 empty list + advisor = w-62 (f) 17 engine test empty list
SAME New 13
SAME New 14
SAME New 15
SAME New 16
SAME New 17
SAME New 18
SAME New 19
SAME New 20
SAME port engine/src/attributes.rs
SAME port engine/tests/b1_projection_hostile_names.rs
SAME port kernel/src/skp.rs
SAME port kernel/tests/skp_projection.rs
DIFFERS port protocol/skp/SKP-V0.md: mine EQUAL head 2/646/29683cf8557407fd main 2/646/29683cf8557407fd; w-62 EQUAL head 2/642/e1266323c7c9a4ac main 2/642/e1266323c7c9a4ac
SAME port protocol/skp/tests/data/v0-error-projection_column_duplicated.json
SAME port protocol/skp/tests/data/v0-error-projection_column_is_geometry.json
SAME port protocol/skp/tests/data/v0-error-projection_column_is_identity.json
SAME port protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json
SAME port protocol/skp/tests/data/v0-error-projection_column_unknown.json
SAME port protocol/skp/tests/data/v0-error-projection_empty_list.json
SAME port protocol/skp/tests/data/v0-error-projection_too_many_columns.json
SAME port protocol/skp/tests/data/v0-error-projection_type_not_admitted.json
SAME fixture protocol/skp/tests/data/v0-error-projection_column_duplicated.json
SAME fixture protocol/skp/tests/data/v0-error-projection_column_is_geometry.json
SAME fixture protocol/skp/tests/data/v0-error-projection_column_is_identity.json
SAME fixture protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json
SAME fixture protocol/skp/tests/data/v0-error-projection_column_unknown.json
SAME fixture protocol/skp/tests/data/v0-error-projection_empty_list.json
SAME fixture protocol/skp/tests/data/v0-error-projection_too_many_columns.json
SAME fixture protocol/skp/tests/data/v0-error-projection_type_not_admitted.json
summaries: mine EQUAL=63 DIFFER=0; w-62 EQUAL=55 DIFFER=0
result same=60 differs=3 only_mine=4 only_w62=0
```

Each line that differs, and why. Both sides read EQUAL in every case.

1. `(d) 16 span s1`: mine is 66 bytes, w-62's is 75. The worker's w-10-bytecheck.mjs, at its line 178, compares `"refused: " + s1.s` against a span that starts with `refused: `. Mine compares the bare literal at attributes.rs line 310 against the span without that prefix, and checks the prefix apart, in `(d) 16 span prefix`. 75 − 66 = 9, the byte length of `refused: `. Both read the same literal at line 310.
2. `(e) 17 advisor sentence`: mine is 56 bytes, w-62's is 55. The worker's script, at its line 191, strips the literal's one leading space before comparing it with the fenced line, and tests that space on a separate line. w-62 reads "(e) advisor literal begins with exactly one space: true". Mine compares the literal, space included, with `" " + ` the fenced line. 56 − 55 = 1. The line numbers are the same two, attributes.rs line 256 and ADV-2026-12-15-07 file line 51, only printed in the opposite order. Both scripts read the sentence from the same file line, 51.
3. `port protocol/skp/SKP-V0.md`: mine is 646 bytes with sha256 29683cf8…, w-62's is 642 bytes with sha256 e1266323…. The worker's script masks every `\b20\d\d-\d\d-\d\d\b` in the changed lines (w-10-bytecheck.mjs, its line 210 and the lines after). The dated-note line holds two dates: r-65-dates-in-note.txt, from a grep with rc=0, lists `2026-12-18` and `2026-12-15`, the second inside `ADV-2026-12-15-07`. So the worker masks both, and each mask turns 10 characters into `<DATE>`, which is 4 fewer. Mine masks only the date after `Dated note (`. The worker's line is 4 bytes shorter: 646 − 642 = 4. Each side's head equals its own main. Mine is the narrower mask, so it also proves the `ADV-2026-12-15-07` span equal.

My output has extra lines that w-62 does not (only_mine=4 parsed, plus 4 count lines the comparison does not parse). These are comparisons w-62 makes as unnumbered info lines, or does not make:
- `(d) 16 span joiner 1` and `joiner 2`: w-62 has "16 joiner literal " " present: true".
- `(d) 16 assembled with fixture values` and `(d) 17 assembled with fixture values`: w-62 has no equivalent.
- `(b) count of case literals`: w-62 has "kernel test refused literals: 8".
- `(b) distinct cases covered`: no equivalent.
- `(c) refused literals in viewport_query_build_error_of`: w-62 has "skp.rs refused literals in viewport_query_build_error_of: 1".
- `(f) engine test literals`: w-62 lists the five literals as info lines.

These extra lines account for 63 against 55 (63 = 55 + 8).

## Step 6

Not reached. The new run did not fail and no line of it reads DIFFER.

## Checks carried and checks run again

Carried unchanged from my first report: checks 1, 2, 4, 5, 6, 7, 8, 8b, 9, 10, 11, 12, 13, 14 and 15, with their scripts, outputs and signs, and its Documentation findings D-1, D-2 and D-3 with their exact words. None of them was run again; the head and the tree are the same.

Ran again: check 3, my own byte check. The new script r-60-bytecheck-2.mjs ran once with rc=0, 63 EQUAL and 0 DIFFER, and was compared line by line with w-62 (r-64). Step 1 of this attempt (the head and tree) is also new.

## Findings

### Correctness

None.

### Evidence

E-1 is closed. My own byte check now runs whole: 63 EQUAL, 0 DIFFER, over §4.4 steps 2 to 4 with (f), using the item-10 reader ADV-2026-12-18-23 item 3 orders. Its comparison with w-62 finds no byte difference in the branch. The three lines that differ are differences of span boundary or mask between the two scripts, named above.

### Architecture

None.

### Documentation

None new. D-1 to D-3 of attempt 1 stand as filed, each a must-fix before the merge, and none blocks.

## Departures

- Before its first and only run, I changed one condition in r-63-compare-w62.mjs with one `sed` command (described in step 5). It was not edited after it ran.
- While finding the worker's script, `ls` of the worker's folder and one `grep -l` call exited 2. That call printed its matches; the exit code came from an entry grep could not read as a file. No call was refused.

## Files read

In this attempt:
- D:/wt-data/wiretwin-gate-1218/r/r-21-bytecheck.mjs
- r-60-bytecheck-2.mjs, and through it the exports under r-20-exports: src/block-iii.md, src/adv-2026-12-15-07.md, head/, main/, diffhead/ and diffmain/
- r-59-head-tree.txt, r-61-diff-bytecheck.txt, r-62-bytecheck-2.out, r-63-compare-w62.mjs, r-64-compare-w62.out, r-65-dates-in-note.txt
- D:/wt-data/wiretwin-build-1218/w/w-62-bytecheck.out, whole
- D:/wt-data/wiretwin-build-1218/w/w-10-bytecheck.mjs, by grep only: its s1 comparison, its advisor comparison and its date mask
- The folder listing of D:/wt-data/wiretwin-build-1218/w
- `git -C D:/wt/wiretwin rev-parse HEAD` and `status --porcelain`

REPORT PATH: state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-twin-on-release-v0-2-build-reviewer-2.md
No call was refused.
