VERDICT: PASS — G-VI round 2 at 6b1d7342; scope as ordered; A2 EQUAL B2 EQUAL; F-B equal and placed; comments 7 of 7 claims shown red; window 0; other changes none — cut/strings-g-vi-the-humans-wordings-from-block-vi @ 6b1d7342eae659adf74c8411cab99374ed422e2a

Reviewer's narrow read (the reviewer is claude-opus-5-5) of the range 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5..6b1d7342eae659adf74c8411cab99374ed422e2a in D:/wt/gvi-build. This read was ordered by ADV-2026-12-21-22 item 4 and widened by ADV-2026-12-21-23 item 5. The checkout was at HEAD 6b1d7342 with a clean `git status --porcelain` at the start and at the end.

## Floor check at the start

```
/c above floor
/d above floor
exit 0
```
At the start my folder D:/wt-data/gvi-gate-1221/n was empty.

## Read-only commands run outside the two scripts (each exit 0)

- `git -C D:/wt/gvi-build rev-parse HEAD` gave 6b1d7342eae659adf74c8411cab99374ed422e2a. `status --porcelain` printed nothing.
- I also ran these read-only commands. Their content is restated by the script outputs below:
  - `git -C D:/wt/gvi-build log`, `diff --stat` and `show --stat` over the range;
  - `git -C D:/wt/gvi-build diff 3e4356bd… 6b1d7342…`, read whole;
  - `git -C D:/wt/gvi-build log -1 --format=%H -- scripts/plan/verify-mutation.mjs`, which gave 7d24ed155a120556d6e726eea68237409270d975 (the tool's commit, round 15 (c));
  - a grep of verify-mutation.mjs for its window rule (MUTATION_WINDOW = 500 characters) and for how it finds the repository root (REPO_ROOT comes from the script's own location);
  - `cat`/`grep`/`sed`/`wc` reads of the files listed under "Files read".

## Check 1: scope

The script is D:/wt-data/gvi-gate-1221/n/n-01-scope.mjs, run once in the foreground. It also carries check 3 and the cite part of check 6.

Command: `timeout 600 node D:/wt-data/gvi-gate-1221/n/n-01-scope.mjs > D:/wt-data/gvi-gate-1221/n/n-02-scope.log 2>&1`, which gave **exit 0**. The log is 9470 B.

The script, whole:
```js
// n-01: scope of the range 3e4356bd..6b1d7342 (check 1), F-B (check 3), cites and old path (check 6).
// Read-only git. Every PASS/FAIL line is printed from its comparison.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
const R = "D:/wt/gvi-build";
const MAIN = "D:/wt/read-main-c92ba27c";
const A = "3e4356bd54b4713a9acda086ab0b7babf2a8c9a5";
const C1 = "ccd65386881ea70a5780a9ae2db1bd86e159f846";
const H = "6b1d7342eae659adf74c8411cab99374ed422e2a";
const OLDP = "governance/forms/engine/G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-PREREGISTRATION.md";
const NEWP = "governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md";
const git = (...a) => execFileSync("git", ["-C", R, ...a], { maxBuffer: 1 << 28 }).toString("utf8");
let fails = 0;
const res = (ok, msg) => { if (!ok) fails++; console.log((ok ? "PASS " : "FAIL ") + msg); };

// Parse a -U0 diff into { file: { rem: [{n,text}], add: [{n,text}] } } by hunk counts.
function parse(diff) {
  const out = {}; const L = diff.split("\n"); let f = null; let i = 0;
  while (i < L.length) {
    const l = L[i];
    if (l.startsWith("diff --git ")) { const m = / b\/(.*)$/.exec(l); f = m[1]; out[f] = { rem: [], add: [] }; i++; continue; }
    const h = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(l);
    if (h && f) {
      let on = +h[1], nn = +h[3]; let oc = h[2] === undefined ? 1 : +h[2]; let nc = h[4] === undefined ? 1 : +h[4];
      i++;
      while (oc > 0 || nc > 0) {
        const t = L[i];
        if (t.startsWith("-")) { out[f].rem.push({ n: on++, text: t.slice(1) }); oc--; }
        else if (t.startsWith("+")) { out[f].add.push({ n: nn++, text: t.slice(1) }); nc--; }
        else if (t.startsWith("\\")) { /* no newline marker */ }
        else throw new Error("unexpected hunk line: " + JSON.stringify(t.slice(0, 80)));
        i++;
      }
      continue;
    }
    i++;
  }
  return out;
}
const show = (label, d) => {
  console.log(`== ${label}: files changed: ${Object.keys(d).length}`);
  for (const [f, v] of Object.entries(d)) console.log(`   ${f}: removed ${v.rem.length}, added ${v.add.length}`);
};
const dR = parse(git("diff", "-U0", "--no-color", "--no-ext-diff", A, H));
const d1 = parse(git("diff", "-U0", "--no-color", "--no-ext-diff", A, C1));
const d2 = parse(git("diff", "-U0", "--no-color", "--no-ext-diff", C1, H));
console.log("parents: " + git("log", "--format=%H %P", A + ".." + H).trim().split("\n").join(" | "));
show("range " + A.slice(0, 8) + ".." + H.slice(0, 8), dR);
show("ccd65386", d1);
show("6b1d7342", d2);
const tot = (d, k) => Object.values(d).reduce((s, v) => s + v[k].length, 0);
console.log(`totals: range -${tot(dR, "rem")} +${tot(dR, "add")}; ccd65386 -${tot(d1, "rem")} +${tot(d1, "add")}; 6b1d7342 -${tot(d2, "rem")} +${tot(d2, "add")}`);
res(tot(dR, "rem") === tot(d1, "rem") + tot(d2, "rem") && tot(dR, "add") === tot(d1, "add") + tot(d2, "add"), "range counts equal the sum of the two commits' counts");

// --- ccd65386
const WK = "frontends/shell/MANUAL-WALKTHROUGH.md", KL = "KNOWN-LIMITATIONS.md", GA = "engine/tests/geometry_admission.rs", KT = "kernel/tests/mixed_kinds_open_refusal_skp.rs";
const k1 = Object.keys(d1).sort().join(",");
res(k1 === [KL, GA, WK].sort().join(","), `ccd65386 changes exactly ${KL}, ${GA}, ${WK} (got ${k1})`);
for (const f of [WK, KL]) {
  const v = d1[f];
  res(v && v.rem.length === 1 && v.add.length === 1, `ccd65386 ${f}: exactly 1 removed and 1 added line`);
  if (v && v.rem.length === 1 && v.add.length === 1) {
    const o = v.rem[0], n = v.add[0];
    res(o.n === n.n, `ccd65386 ${f}: replaced in place (old line ${o.n}, new line ${n.n})`);
    const occ = o.text.split(OLDP).length - 1;
    res(occ === 1, `ccd65386 ${f}: old line holds the old path ${occ} time(s)`);
    res(o.text.split(OLDP).join(NEWP) === n.text, `ccd65386 ${f}: old line with the old path replaced by the new path equals the new line`);
    res(n.text.split(OLDP).length === 1, `ccd65386 ${f}: new line holds no old path`);
    console.log(`   ${f}: old ${Buffer.byteLength(o.text)} B, new ${Buffer.byteLength(n.text)} B, difference ${Buffer.byteLength(n.text) - Buffer.byteLength(o.text)} B (path lengths differ by ${Buffer.byteLength(NEWP) - Buffer.byteLength(OLDP)} B)`);
  }
}
{ // which line is it
  const wkA = git("show", A + ":" + WK).split("\n");
  const o = d1[WK].rem[0];
  res(wkA[o.n - 1] === o.text && o.text.startsWith("**Dated note, ") && o.text.includes("(strings group G-VI, "), `ccd65386 ${WK}: the replaced line (line ${o.n} at 3e4356bd) is the G-VI dated note`);
  const klA = git("show", A + ":" + KL).split("\n");
  const k = d1[KL].rem[0];
  let j = k.n - 2; while (j >= 0 && !/^\d+\. /.test(klA[j])) j--;
  const item = j >= 0 ? klA[j].slice(0, 4) : "(none)";
  res(klA[k.n - 1] === k.text && k.text.startsWith("    <!-- ") && item === "31. ", `ccd65386 ${KL}: the replaced line (line ${k.n} at 3e4356bd) is an HTML comment whose nearest item heading above is "${item.trim()}"`);
}
{
  const v = d1[GA];
  res(v && v.rem.length === 0 && v.add.length === 1, `ccd65386 ${GA}: 0 removed, 1 added (got -${v ? v.rem.length : "?"} +${v ? v.add.length : "?"})`);
}

// --- 6b1d7342
res(tot(d2, "rem") === 0, `6b1d7342 removes no line (removed ${tot(d2, "rem")})`);
let nonc = 0, cnt = 0;
for (const [f, v] of Object.entries(d2)) for (const a of v.add) { cnt++; if (!a.text.replace(/^ +/, "").startsWith("//")) { nonc++; console.log(`   not a comment: ${f} line ${a.n}`); } }
res(nonc === 0, `6b1d7342: every added line (${cnt}), leading spaces removed, begins with // (non-comment lines: ${nonc})`);
// every .rs line added anywhere in the range is a comment
let rsn = 0, rsc = 0;
for (const [f, v] of Object.entries(dR)) if (f.endsWith(".rs")) for (const a of v.add) { rsc++; if (!a.text.replace(/^ +/, "").startsWith("//")) rsn++; }
for (const [f, v] of Object.entries(dR)) if (f.endsWith(".rs")) rsn += v.rem.length;
res(rsn === 0, `range: every .rs line added (${rsc}) is a comment and no .rs line is removed (offending: ${rsn})`);

// --- F-B (check 3)
const arch = fs.readFileSync(MAIN + "/state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-gate-architect.md", "utf8").split("\n");
const fbl = arch.filter((l) => l.startsWith("- **My words:** after the line \"/// Renamed by G-VI;"));
res(fbl.length === 1, `architect report: one F-B "My words" line found (${fbl.length})`);
const a0 = fbl[0].indexOf("add the doc line `") + "add the doc line `".length;
const a1 = fbl[0].indexOf("` (shown here with its backticks escaped)");
const fbEsc = fbl[0].slice(a0, a1);
const fb = fbEsc.split("\\`").join("`");
const prev = fbl[0].slice(fbl[0].indexOf("after the line \"") + "after the line \"".length, fbl[0].indexOf("\", add the doc line"));
console.log(`   F-B words, escapes off: ${Buffer.byteLength(fb)} B; anchor line: ${Buffer.byteLength(prev)} B`);
const ga1 = d1[GA].add[0];
res(ga1.text === fb, `ccd65386's added line in ${GA} equals the architect's F-B words byte for byte (${Buffer.byteLength(ga1.text)} B vs ${Buffer.byteLength(fb)} B)`);
const gaH = git("show", H + ":" + GA).split("\n");
const idx = gaH.indexOf(fb);
const allIdx = gaH.reduce((a, l, i) => (l === fb ? a.concat(i + 1) : a), []);
res(allIdx.length === 1, `at 6b1d7342 the F-B line occurs ${allIdx.length} time(s) in ${GA} (line(s) ${allIdx.join(",")})`);
res(idx > 0 && gaH[idx - 1] === prev, `the line before it is the anchor line "${prev}"`);
let k = idx + 1; while (k < gaH.length && gaH[k].startsWith("///")) k++;
res(gaH[k] === "#[test]" && gaH[k + 1] === "fn a_polygon_and_linestring_set_is_refused_in_the_humans_words() {", `after it, only /// lines (${k - idx - 1}) then #[test] and fn a_polygon_and_linestring_set_is_refused_in_the_humans_words`);
let s = idx; while (s > 0 && gaH[s - 1].startsWith("///")) s--;
console.log(`   that doc comment runs from line ${s + 1} to line ${k}; the line before it: "${gaH[s - 1]}"`);
const renamed = gaH.reduce((a, l, i) => (l === prev ? a.concat(i + 1) : a), []);
console.log(`   the anchor line occurs at line(s) ${renamed.join(",")} at 6b1d7342`);

// --- check 6: cites in the range into the walkthrough, and the old path in the tree
const citeRe = /MANUAL-WALKTHROUGH\.md:\d/;
let cites = 0;
for (const [f, v] of Object.entries(dR)) for (const a of v.add) if (citeRe.test(a.text)) { cites++; console.log(`   walkthrough line cite added: ${f} line ${a.n}`); }
res(cites === 0, `range: added lines citing MANUAL-WALKTHROUGH.md by line: ${cites}`);
const wkLenA = git("show", A + ":" + WK).split("\n").length, wkLenH = git("show", H + ":" + WK).split("\n").length;
res(wkLenA === wkLenH, `MANUAL-WALKTHROUGH.md line count unchanged in the range (${wkLenA - 1} at 3e4356bd, ${wkLenH - 1} at 6b1d7342)`);
let oldTree = "";
try { oldTree = git("grep", "-l", "-F", OLDP, H); } catch (e) { oldTree = ""; }
console.log(`   files at 6b1d7342 holding the old path: ${oldTree.trim() ? oldTree.trim().split("\n").join(" | ") : "(none)"}`);
let newF = true; try { git("cat-file", "-e", H + ":" + NEWP); } catch (e) { newF = false; }
res(newF, `the form's path exists at 6b1d7342 (${NEWP})`);
for (const f of [GA, KT]) {
  let hits = ""; try { hits = git("grep", "-n", "-F", f.split("/").pop() + ":", H); } catch (e) { hits = ""; }
  const n = hits.trim() ? hits.trim().split("\n").length : 0;
  console.log(`   tracked lines at 6b1d7342 holding "${f.split("/").pop()}:": ${n}`);
  if (n) console.log(hits.trim().split("\n").map((x) => "     " + x.slice(0, 220)).join("\n"));
}
console.log(`SUMMARY: ${fails} FAIL line(s)`);
process.exit(fails ? 1 : 0);
```

The output (n-02-scope.log). I have shortened the 22 git-grep lines at the end to their paths. The full lines are in the log; they are discussed under check 6.
```
parents: 6b1d7342eae659adf74c8411cab99374ed422e2a ccd65386881ea70a5780a9ae2db1bd86e159f846 | ccd65386881ea70a5780a9ae2db1bd86e159f846 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5
== range 3e4356bd..6b1d7342: files changed: 4
   KNOWN-LIMITATIONS.md: removed 1, added 1
   engine/tests/geometry_admission.rs: removed 0, added 7
   frontends/shell/MANUAL-WALKTHROUGH.md: removed 1, added 1
   kernel/tests/mixed_kinds_open_refusal_skp.rs: removed 0, added 5
== ccd65386: files changed: 3
   KNOWN-LIMITATIONS.md: removed 1, added 1
   engine/tests/geometry_admission.rs: removed 0, added 1
   frontends/shell/MANUAL-WALKTHROUGH.md: removed 1, added 1
== 6b1d7342: files changed: 2
   engine/tests/geometry_admission.rs: removed 0, added 6
   kernel/tests/mixed_kinds_open_refusal_skp.rs: removed 0, added 5
totals: range -2 +14; ccd65386 -2 +3; 6b1d7342 -0 +11
PASS range counts equal the sum of the two commits' counts
PASS ccd65386 changes exactly KNOWN-LIMITATIONS.md, engine/tests/geometry_admission.rs, frontends/shell/MANUAL-WALKTHROUGH.md (got KNOWN-LIMITATIONS.md,engine/tests/geometry_admission.rs,frontends/shell/MANUAL-WALKTHROUGH.md)
PASS ccd65386 frontends/shell/MANUAL-WALKTHROUGH.md: exactly 1 removed and 1 added line
PASS ccd65386 frontends/shell/MANUAL-WALKTHROUGH.md: replaced in place (old line 1774, new line 1774)
PASS ccd65386 frontends/shell/MANUAL-WALKTHROUGH.md: old line holds the old path 1 time(s)
PASS ccd65386 frontends/shell/MANUAL-WALKTHROUGH.md: old line with the old path replaced by the new path equals the new line
PASS ccd65386 frontends/shell/MANUAL-WALKTHROUGH.md: new line holds no old path
   frontends/shell/MANUAL-WALKTHROUGH.md: old 1603 B, new 1616 B, difference 13 B (path lengths differ by 13 B)
PASS ccd65386 KNOWN-LIMITATIONS.md: exactly 1 removed and 1 added line
PASS ccd65386 KNOWN-LIMITATIONS.md: replaced in place (old line 419, new line 419)
PASS ccd65386 KNOWN-LIMITATIONS.md: old line holds the old path 1 time(s)
PASS ccd65386 KNOWN-LIMITATIONS.md: old line with the old path replaced by the new path equals the new line
PASS ccd65386 KNOWN-LIMITATIONS.md: new line holds no old path
   KNOWN-LIMITATIONS.md: old 3644 B, new 3657 B, difference 13 B (path lengths differ by 13 B)
PASS ccd65386 frontends/shell/MANUAL-WALKTHROUGH.md: the replaced line (line 1774 at 3e4356bd) is the G-VI dated note
PASS ccd65386 KNOWN-LIMITATIONS.md: the replaced line (line 419 at 3e4356bd) is an HTML comment whose nearest item heading above is "31."
PASS ccd65386 engine/tests/geometry_admission.rs: 0 removed, 1 added (got -0 +1)
PASS 6b1d7342 removes no line (removed 0)
PASS 6b1d7342: every added line (11), leading spaces removed, begins with // (non-comment lines: 0)
PASS range: every .rs line added (12) is a comment and no .rs line is removed (offending: 0)
PASS architect report: one F-B "My words" line found (1)
   F-B words, escapes off: 127 B; anchor line: 70 B
PASS ccd65386's added line in engine/tests/geometry_admission.rs equals the architect's F-B words byte for byte (127 B vs 127 B)
PASS at 6b1d7342 the F-B line occurs 1 time(s) in engine/tests/geometry_admission.rs (line(s) 555)
PASS the line before it is the anchor line "/// Renamed by G-VI; the record above names the test as it then stood."
PASS after it, only /// lines (0) then #[test] and fn a_polygon_and_linestring_set_is_refused_in_the_humans_words
   that doc comment runs from line 538 to line 555; the line before it: ""
   the anchor line occurs at line(s) 418,554 at 6b1d7342
PASS range: added lines citing MANUAL-WALKTHROUGH.md by line: 0
PASS MANUAL-WALKTHROUGH.md line count unchanged in the range (2345 at 3e4356bd, 2345 at 6b1d7342)
   files at 6b1d7342 holding the old path: 6b1d7342…:state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-08-g-vi-the-twelve-points-taken-the-order-rule-stands-point-10-in-fences-a-and-b.md | 6b1d7342…:state/drafts/2026-12-18-strings-g-vi-the-humans-wordings-from-block-vi-form-architect-draft.md | 6b1d7342…:state/drafts/2026-12-21-strings-g-vi-the-humans-wordings-from-block-vi-form-with-the-twelve-points-architect.md
PASS the form's path exists at 6b1d7342 (governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md)
   tracked lines at 6b1d7342 holding "geometry_admission.rs:": 22
     [22 lines in engine/README.md, governance/forms/engine/GEOMETRY-LINES-PREREGISTRATION.md, governance/forms/kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md, state/consults/ (2026-10-06 to 2026-11-21 records), state/consults/gates/2026-10-06-geometry-types-beyond-polygons-gate1-reviewer.md and state/drafts/ (three files); none is in the range]
   tracked lines at 6b1d7342 holding "mixed_kinds_open_refusal_skp.rs:": 0
SUMMARY: 0 FAIL line(s)
```

**Check 1 result.**
- ccd65386 changes three files. It removes 2 lines and adds 3:
  - the walkthrough's dated note (line 1774), replaced in place;
  - item 31's comment line in KNOWN-LIMITATIONS.md (line 419), replaced in place;
  - one line added in engine/tests/geometry_admission.rs.
- For both text lines, the old line with the old path replaced by the new path equals the new line. Each changes by 13 B, which is the difference in path length.
- 6b1d7342 changes two files. It removes 0 lines and adds 11, and every added line begins with `//` once its leading spaces are removed.
- The worker's account (three lines; 11 comment lines) is resolved true.

## Check 2: A2 and B2

The script is D:/wt-data/gvi-gate-1221/n/n-03-compare.mjs, written by me and run once. It also carries check 4.

Command: `timeout 600 node D:/wt-data/gvi-gate-1221/n/n-03-compare.mjs > D:/wt-data/gvi-gate-1221/n/n-04-compare.log 2>&1`, which gave **exit 0**. The log is 12090 B.

The script, whole:
```js
// n-03: fences A2/B2 against the texts at 6b1d7342 (check 2); the two RECORDED MUTATION comments against
// the first round's logs and w-22-mut.mjs (check 4). Every EQUAL/DIFFER/PASS/FAIL is printed from its comparison.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import crypto from "node:crypto";
const R = "D:/wt/gvi-build";
const MAIN = "D:/wt/read-main-c92ba27c";
const W = "D:/wt-data/gvi-build/w";
const H = "6b1d7342eae659adf74c8411cab99374ed422e2a";
const FIRST = "3e4356bd54b4713a9acda086ab0b7babf2a8c9a5";
const git = (...a) => execFileSync("git", ["-C", R, ...a], { maxBuffer: 1 << 28 });
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const B = (s) => Buffer.from(s, "utf8");
let bad = 0;
const eq = (label, x, y) => { const ok = Buffer.compare(x, y) === 0; if (!ok) bad++; console.log(`${ok ? "EQUAL " : "DIFFER"} ${label}: ${x.length} B sha256 ${sha(x)} | ${y.length} B sha256 ${sha(y)}`); return ok; };
const res = (ok, msg) => { if (!ok) bad++; console.log((ok ? "PASS " : "FAIL ") + msg); };

// ---- the ruling as filed in MAIN, by bytes
const rulingPath = MAIN + "/state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-22-g-vi-the-forms-path-in-fences-a-and-b-corrected-fences-a2-and-b2-replace-them.md";
const rb = fs.readFileSync(rulingPath);
res(!rb.includes(B("\r")), "the ruling file holds no CR byte");
const rt = rb.toString("utf8");
function fence(name) {
  const hdrRe = new RegExp("^Fence " + name + ": (\\d+) lines?, (\\d+) bytes with the last line feed, sha256 ([0-9a-f]{64})\\.$", "m");
  const m = hdrRe.exec(rt); if (!m) throw new Error("no header for " + name);
  const after = rt.indexOf("\n", m.index) + 1;
  const open = "````text\n";
  const o = rt.indexOf(open, after);
  const between = rt.slice(after, o);
  if (between.trim() !== "") throw new Error("text between header and fence for " + name);
  const start = o + open.length;
  const close = rt.indexOf("\n````\n", start - 1);
  const body = rt.slice(start, close + 1); // the fence's lines, each with its line feed
  return { stated: { lines: +m[1], bytes: +m[2], hash: m[3] }, body: B(body) };
}
const fA = fence("A2"), fB = fence("B2");
for (const [n, f] of [["A2", fA], ["B2", fB]]) {
  const lines = f.body.toString("utf8").split("\n").length - 1;
  res(lines === f.stated.lines, `fence ${n}: ${lines} line(s), stated ${f.stated.lines}`);
  res(f.body.length === f.stated.bytes, `fence ${n}: ${f.body.length} B with the last line feed, stated ${f.stated.bytes}`);
  res(sha(f.body) === f.stated.hash, `fence ${n}: sha256 ${sha(f.body)}, stated ${f.stated.hash}`);
}

// ---- A2 against the dated note at 6b1d7342 (git show, as committed)
const wk = git("show", H + ":frontends/shell/MANUAL-WALKTHROUGH.md");
res(!wk.includes(B("\r")), "MANUAL-WALKTHROUGH.md at 6b1d7342 holds no CR byte");
const wkl = wk.toString("utf8").split("\n");
const notes = wkl.map((l, i) => [l, i + 1]).filter(([l]) => l.startsWith("**Dated note, ") && l.includes("(strings group G-VI"));
res(notes.length === 1, `G-VI dated notes in the walkthrough at 6b1d7342: ${notes.length} (line ${notes.map((x) => x[1]).join(",")})`);
const note = B(notes[0][0] + "\n");
const SLOT = "<the build commit's date, date -u +%F>";
const a2 = fA.body.toString("utf8");
const si = a2.indexOf(SLOT);
res(si >= 0 && a2.indexOf(SLOT, si + 1) < 0, "fence A2 holds the date slot once");
const pre = a2.slice(0, si), post = a2.slice(si + SLOT.length);
const ns = note.toString("utf8");
const dateOk = ns.startsWith(pre) && ns.endsWith(post) && ns.length === pre.length + 10 + post.length;
const date = dateOk ? ns.slice(pre.length, pre.length + 10) : "(none)";
res(dateOk && /^\d{4}-\d{2}-\d{2}$/.test(date), `the note is fence A2's text before the slot, a 10-character date "${date}", and A2's text after the slot`);
// the note with the slot put back, whole with its line feed, against the fence as filed
eq("dated note at 6b1d7342 with the date put back to the slot, vs fence A2 as filed (with LF)", B(pre + SLOT + ns.slice(pre.length + 10)), fA.body);
// the note as committed vs fence A2 with the slot filled by the note's own date
eq("dated note at 6b1d7342 as committed, vs fence A2 with the slot filled by that date (with LF)", note, B(pre + date + post));
// the same without the last line feed, as the worker counted
eq("dated note without its LF, date slot excepted, vs fence A2 without its LF", B((pre + SLOT + ns.slice(pre.length + 10)).slice(0, -1)), fA.body.subarray(0, fA.body.length - 1));
// the date slot's own meaning: the build commit's date (the commit that appended the note), date -u
const adders = git("log", "--format=%H %cI", "-S(strings group G-VI, ", "99ac127a2064990b634bd252e4bc71ea26da0b74.." + H, "--", "frontends/shell/MANUAL-WALKTHROUGH.md").toString().trim().split("\n");
console.log("   commits that change the count of the G-VI note: " + adders.join(" | "));
if (adders.length === 1 && adders[0]) { const iso = adders[0].split(" ")[1]; const u = new Date(iso).toISOString().slice(0, 10); res(u === date, `the note's date ${date} equals that commit's committer date in UTC ${u}`); }

// ---- B2 against item 31's comment at 6b1d7342
const kl = git("show", H + ":KNOWN-LIMITATIONS.md");
res(!kl.includes(B("\r")), "KNOWN-LIMITATIONS.md at 6b1d7342 holds no CR byte");
const b2 = fB.body.subarray(0, fB.body.length - 1); // the span has no line feed of its own: it sits inside one line
const kls = kl.toString("utf8");
const b2s = b2.toString("utf8");
const occ = kls.split(b2s).length - 1;
res(occ === 1, `fence B2's line (without LF) occurs ${occ} time(s) in KNOWN-LIMITATIONS.md at 6b1d7342`);
const anchor = "Of the operator strings it describes, from strings group G-VI";
const ai = kls.indexOf(anchor);
const aiCount = kls.split(anchor).length - 1;
res(aiCount === 1, `the sentence's opening words occur ${aiCount} time(s)`);
const span = B(kls.slice(ai, ai + b2s.length));
eq("item 31's comment span at 6b1d7342 (from its opening words, fence B2's length) vs fence B2 without its LF", span, b2);
const lineNo = kls.slice(0, ai).split("\n").length;
const klLines = kls.split("\n");
let j = lineNo - 2; while (j >= 0 && !/^\d+\. /.test(klLines[j])) j--;
res(klLines[lineNo - 1].startsWith("    <!-- ") && j >= 0 && klLines[j].startsWith("31. "), `the span is in line ${lineNo}, an HTML comment under item "${j >= 0 ? klLines[j].slice(0, 3) : "?"}"`);
const before = kls.slice(ai - 2, ai), after = kls.slice(ai + b2s.length, ai + b2s.length + 2);
res(before === ". " && after === " T", `the span stands as whole sentences: the two characters before are "${before}", after "${after}"`);

// ---- check 4: the two comments
const tests = [
  { file: "engine/tests/geometry_admission.rs", name: "every_other_set_that_mixes_kinds_follows_the_advisors_pattern" },
  { file: "kernel/tests/mixed_kinds_open_refusal_skp.rs", name: "a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words" },
];
const mut = fs.readFileSync(W + "/w-22-mut.mjs", "utf8").split("\n");
const run = fs.readFileSync(W + "/w-23-run.sh", "utf8");
const form = fs.readFileSync(MAIN + "/governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md", "utf8").split("\n");
const logOf = {};
for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) {
  const f = fs.readdirSync(W).filter((x) => new RegExp("^w-\\d\\d-m" + n + "\\.log$").test(x));
  logOf[n] = f;
}
console.log("   first-round mutation logs by name: " + Object.entries(logOf).map(([k, v]) => `M-${k}=${v.join("+")}`).join(" "));
for (const t of tests) {
  console.log(`== ${t.name} (${t.file})`);
  const src = git("show", H + ":" + t.file).toString("utf8").split("\n");
  const fi = src.findIndex((l) => l === `fn ${t.name}() {`);
  let s = fi - 1; while (s >= 0 && (src[s].startsWith("///") || src[s] === "#[test]")) s--;
  const doc = src.slice(s + 1, fi);
  const ri = doc.findIndex((l) => l.startsWith("/// RECORDED MUTATION"));
  const rec = doc.slice(ri).filter((l) => l.startsWith("///")).map((l) => l.replace(/^\/\/\/ ?/, "")).join(" ");
  console.log(`   comment (joined, /// removed): ${rec}`);
  const at = /observed in the first round at ([0-9a-f]{40})/.exec(rec);
  const named = [...rec.matchAll(/M-(\d) \(([^;]+); (?:log )?(w-\d\d-m\d\.log)\)/g)].map((m) => ({ m: +m[1], desc: m[2], log: m[3] }));
  const allM = [...rec.matchAll(/M-(\d)/g)].map((m) => +m[1]);
  res(named.length === allM.length, `every M-n the comment names has a description and a log (${named.length} parsed of ${allM.length} named)`);
  for (const x of named) {
    const logs = logOf[x.m];
    res(logs.length === 1 && logs[0] === x.log, `M-${x.m}: the comment names ${x.log}; the folder's log for M-${x.m} is ${logs.join(",")}`);
    const L = fs.readFileSync(W + "/" + x.log, "utf8").split("\n");
    const head = (L.find((l) => l.startsWith("head=")) || "").slice(5);
    const dm = L.find((l) => l.startsWith("--- diff of M-")) || "";
    res(dm === `--- diff of M-${x.m}`, `${x.log} records its mutation as "${dm}"`);
    res(at && head === at[1], `${x.log} head=${head}; the comment names ${at ? at[1] : "(none)"}`);
    const failed = L.filter((l) => l === `test ${t.name} ... FAILED`);
    const panic = L.filter((l) => l.startsWith(`thread '${t.name}' (`) && l.includes(" panicked at "));
    res(failed.length === 1 && panic.length === 1, `${x.log}: "${t.name}" FAILED lines ${failed.length}, panic lines ${panic.length}`);
    console.log("   LOG " + x.log + " | " + failed.join(" / "));
    console.log("   LOG " + x.log + " | " + panic.join(" / "));
    const pi = L.findIndex((l) => l.startsWith(`thread '${t.name}' (`));
    if (pi >= 0) console.log("   LOG " + x.log + " | " + L[pi + 1]);
    console.log(`   comment's M-${x.m}: ${x.desc}`);
    console.log(`   w-22's M-${x.m}: ${(mut.find((l) => l.startsWith(`if (m === "${x.m}")`)) || "(none)").slice(0, 400)}`);
    console.log(`   form 4.3 M-${x.m}: ${form.find((l) => l.startsWith(`| M-${x.m} |`)) || "(none)"}`);
  }
  // red set over M-1..M-5 from the logs (the Rust tests ran only for M-1..M-5, per w-23-run.sh)
  const red = [], green = [], absent = [];
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) {
    for (const f of logOf[n]) {
      const L = fs.readFileSync(W + "/" + f, "utf8").split("\n");
      if (L.includes(`test ${t.name} ... FAILED`)) red.push(n); else if (L.includes(`test ${t.name} ... ok`)) green.push(n); else absent.push(n);
    }
  }
  console.log(`   from the logs: red under M-${red.join(",M-") || "(none)"}; ok under M-${green.join(",M-") || "(none)"}; not run under M-${absent.join(",M-") || "(none)"}`);
  const namedSet = named.map((x) => x.m).sort().join(",");
  res(namedSet === red.sort().join(","), `the mutations the comment names (${namedSet}) are exactly those its test failed under (${red.join(",")})`);
  // the marking word's distance to the name, as verify-mutation measures (500 characters)
  const whole = src.join("\n");
  const ni = whole.indexOf(t.name);
  const wi = whole.toLowerCase().lastIndexOf("mutation", whole.indexOf(`fn ${t.name}`));
  console.log(`   distance from the last "mutation" before the fn to the first occurrence of the name: ${ni - wi} characters`);
}
console.log("   w-23-run.sh runs the two Rust test targets for: " + (/case \$N in\n (\S+)\)/.exec(run) || [])[1]);
for (const [f, n] of [["kernel/tests/mixed_kinds_open_refusal_skp.rs", [77, 78, 79, 80]], ["engine/tests/geometry_admission.rs", [425, 561, 604, 613]]]) {
  const src = git("show", FIRST + ":" + f).toString("utf8").split("\n");
  for (const k of n) console.log(`   at ${FIRST.slice(0, 8)} ${f.split("/").pop()} line ${k}: ${src[k - 1]}`);
}
console.log(`SUMMARY: ${bad} DIFFER/FAIL line(s)`);
process.exit(bad ? 1 : 0);
```

The output (n-04-compare.log), check-2 part:
```
PASS the ruling file holds no CR byte
PASS fence A2: 1 line(s), stated 1
PASS fence A2: 1645 B with the last line feed, stated 1645
PASS fence A2: sha256 a975ca217eed88e68fa9d647e0e64c90b09b385d1bbb2ee1eaf1aadb8a2f863f, stated a975ca217eed88e68fa9d647e0e64c90b09b385d1bbb2ee1eaf1aadb8a2f863f
PASS fence B2: 1 line(s), stated 1
PASS fence B2: 824 B with the last line feed, stated 824
PASS fence B2: sha256 3270564b6f84e6b29bc22b1237937e82cfaf6c1f887ddeb42bbfe0896933f4c6, stated 3270564b6f84e6b29bc22b1237937e82cfaf6c1f887ddeb42bbfe0896933f4c6
PASS MANUAL-WALKTHROUGH.md at 6b1d7342 holds no CR byte
PASS G-VI dated notes in the walkthrough at 6b1d7342: 1 (line 1774)
PASS fence A2 holds the date slot once
PASS the note is fence A2's text before the slot, a 10-character date "2026-12-21", and A2's text after the slot
EQUAL  dated note at 6b1d7342 with the date put back to the slot, vs fence A2 as filed (with LF): 1645 B sha256 a975ca217eed88e68fa9d647e0e64c90b09b385d1bbb2ee1eaf1aadb8a2f863f | 1645 B sha256 a975ca217eed88e68fa9d647e0e64c90b09b385d1bbb2ee1eaf1aadb8a2f863f
EQUAL  dated note at 6b1d7342 as committed, vs fence A2 with the slot filled by that date (with LF): 1617 B sha256 d4c8b6997d341e6e9d3c1f51721095daea33f768f2ce1e8bc6dd410c9f98a10e | 1617 B sha256 d4c8b6997d341e6e9d3c1f51721095daea33f768f2ce1e8bc6dd410c9f98a10e
EQUAL  dated note without its LF, date slot excepted, vs fence A2 without its LF: 1644 B sha256 59cd5095b2c9efa27ffca1520e1f47a66219723642de63f63d119e0858f05bb3 | 1644 B sha256 59cd5095b2c9efa27ffca1520e1f47a66219723642de63f63d119e0858f05bb3
   commits that change the count of the G-VI note: 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5 2026-12-21T07:43:24+01:00
PASS the note's date 2026-12-21 equals that commit's committer date in UTC 2026-12-21
PASS KNOWN-LIMITATIONS.md at 6b1d7342 holds no CR byte
PASS fence B2's line (without LF) occurs 1 time(s) in KNOWN-LIMITATIONS.md at 6b1d7342
PASS the sentence's opening words occur 1 time(s)
EQUAL  item 31's comment span at 6b1d7342 (from its opening words, fence B2's length) vs fence B2 without its LF: 823 B sha256 71500afd157820fbe4313043610737dbe8c7166fa96725d6d37066efaaed1f3a | 823 B sha256 71500afd157820fbe4313043610737dbe8c7166fa96725d6d37066efaaed1f3a
PASS the span is in line 419, an HTML comment under item "31."
PASS the span stands as whole sentences: the two characters before are ". ", after " T"
```

**Check 2 result: A2 EQUAL, B2 EQUAL.**
- With its date put back to the slot, the note at 6b1d7342 hashes to fence A2's stated sha256 (1645 B with its line feed).
- The date in the note is the UTC date of 3e4356bd, the commit that appended the note.
- Item 31's span equals B2 without its line feed (823 B). It occurs once, inside the comment under item 31, and stands between sentence boundaries.
- The worker's 1644 B and 823 B are resolved true.

How my method differs from w-54-bytecheck2.mjs:
- **Where the texts come from.** w-54 reads the working-tree files with `fs.readFileSync`. Mine takes them by `git show 6b1d7342:<path>`, as committed.
- **Where the ruling comes from.** w-54 takes the ruling by `git show c92ba27c:<path>` from the checkout's object store. Mine reads the file's bytes in MAIN.
- **How the fence is found.** w-54 takes the fence line at a fixed offset of three lines after its header. Mine parses the header, checks that only blank text stands between the header and the fence's opening marker, and cuts the fence at its own markers.
- **How the date is handled.** w-54 cuts the date at fixed character offsets 14 to 24 and replaces its first occurrence with the slot. Mine splits A2 at the slot and requires the note to be A2's prefix, then a 10-character date, then A2's suffix. Mine also checks that date against the adding commit's UTC date.
- **What is compared.** w-54 compares without the last line feed and prints byte counts only. Mine compares with and without the line feed and prints both byte counts and both sha256s. Mine also checks the CR bytes, B2's place under item 31 and the sentence boundaries.

## Check 3: F-B

From n-02-scope.log above:
- The line ccd65386 adds to engine/tests/geometry_admission.rs (127 B) is byte-equal to the architect's F-B words, with the report's `\`` escapes taken off.
- At 6b1d7342 that line occurs once, as line 555.
- The line directly before it is `/// Renamed by G-VI; the record above names the test as it then stood.`. That anchor line also occurs at line 418, in test 1's record; the one before the F-B line is test 2's.
- After it come no further `///` lines, then `#[test]`, then `fn a_polygon_and_linestring_set_is_refused_in_the_humans_words() {`. The line therefore sits inside that test's doc comment (lines 538 to 555), right after the anchor.

Result: **equal and placed.**

## Check 4: the two comments against the first round's logs

The lines below are from n-04-compare.log, the check-4 part, already shown in the script output. Here is the substance.

**Comment above `every_other_set_that_mixes_kinds_follows_the_advisors_pattern`** (engine/tests/geometry_admission.rs). It names M-1 to M-5 with logs w-24 to w-28, observed at 3e4356bd.

From the logs, the test was red under M-1, M-2, M-3, M-4 and M-5, and not run under M-6 to M-8 (shell mutations, vitest only per w-23-run.sh). So the comment names exactly the red set.

Quoted from the logs, whole lines (FAILED line, then panic line, per log):
```
w-24-m1.log:
test every_other_set_that_mixes_kinds_follows_the_advisors_pattern ... FAILED
thread 'every_other_set_that_mixes_kinds_follows_the_advisors_pattern' (57440) panicked at engine\tests\geometry_admission.rs:604:9:
w-25-m2.log:
test every_other_set_that_mixes_kinds_follows_the_advisors_pattern ... FAILED
thread 'every_other_set_that_mixes_kinds_follows_the_advisors_pattern' (14936) panicked at engine\tests\geometry_admission.rs:604:9:
w-26-m3.log:
test every_other_set_that_mixes_kinds_follows_the_advisors_pattern ... FAILED
thread 'every_other_set_that_mixes_kinds_follows_the_advisors_pattern' (33396) panicked at engine\tests\geometry_admission.rs:604:9:
w-27-m4.log:
test every_other_set_that_mixes_kinds_follows_the_advisors_pattern ... FAILED
thread 'every_other_set_that_mixes_kinds_follows_the_advisors_pattern' (6724) panicked at engine\tests\geometry_admission.rs:604:9:
w-28-m5.log:
test every_other_set_that_mixes_kinds_follows_the_advisors_pattern ... FAILED
thread 'every_other_set_that_mixes_kinds_follows_the_advisors_pattern' (67840) panicked at engine\tests\geometry_admission.rs:613:5:
```
At 3e4356bd, line 604 of that file is the test's `assert_eq!(detail, expected, "{set}");` over the set loop. Line 613 is its single assertion for `["Polygon","polygon","Point"]` (from n-04's last lines).

**Comment above `a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words`** (kernel/tests/mixed_kinds_open_refusal_skp.rs). It names M-1 and M-2 with logs w-24 and w-25.

From the logs, the test was red under M-1 and M-2, ok under M-3, M-4 and M-5, and not run under M-6 to M-8. The comment names exactly the red set and rightly leaves out M-3 to M-5.
```
w-24-m1.log:
test a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words ... FAILED
thread 'a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words' (66884) panicked at kernel\tests\mixed_kinds_open_refusal_skp.rs:79:5:
w-25-m2.log:
test a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words ... FAILED
thread 'a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words' (12620) panicked at kernel\tests\mixed_kinds_open_refusal_skp.rs:79:5:
```
At 3e4356bd that line is `assert_eq!(e.message, format!("geo metadata: {S1}"));`, so "at its message assertion" is true.

**Right log per mutation.** Each named log is the folder's only log for that M. Each log's own header reads `--- diff of M-n` for the M the comment pairs it with. All seven pairings PASS.

**Descriptions against w-22-mut.mjs and the form's §4.3** (paraphrase; the applied code is shown in each log's diff section):
- **M-1, "`mixed_kinds_detail` back to its Old":** w-22 writes engine/src/geoarrow.rs whole as at base 99ac127a (`base(G)`). The M-1 log's diff shows that this reverts only the mixed-kinds code: the kind nouns, MIXED_KINDS_DRAFT and MIXED_KINDS_SPAN, the detail's body and its docs. The comment's words are §4.3's words, and they are true in effect.
- **M-2, "the kind nouns back to polygonal, point and line":** w-22 makes three substitutions, `polygons` to `polygonal`, `points` to `point` and `lines` to `line`. That matches §4.3.
- **M-3, "names as the file writes them":** `names.push(readable)` becomes `names.push(t.as_str())`. That matches §4.3.
- **M-4, "names in readable-set order":** the first-declared loop is replaced by a filter over READABLE_GEOMETRY_TYPES. That matches §4.3.
- **M-5, "no de-duplication":** `if !names.contains(readable)` becomes `if true`. That matches §4.3.

**Commit.** All five logs open with `head=3e4356bd54b4713a9acda086ab0b7babf2a8c9a5`. This equals the commit both comments name.

Each log's `--- diff of M-n` section shows only the mutation's hunks against HEAD. Its `status after revert` is empty. So each run stood on 3e4356bd plus the mutation alone.

Result: **7 of 7 claims shown red.** The worker's account of which mutations turned which test red is resolved true.

## Check 5: the check's window

The command was `timeout 600 node D:/wt/gvi-build/scripts/plan/verify-mutation.mjs --base 99ac127a2064990b634bd252e4bc71ea26da0b74 --head 6b1d7342eae659adf74c8411cab99374ed422e2a > D:/wt-data/gvi-gate-1221/n/n-05-verify-mutation.log 2>&1`. It gave **exit 0** (583 B).

I gave the script's full path instead of using cd. The script resolves the repository root from its own location (REPO_ROOT), so this is the same as running it from D:/wt/gvi-build. The tool is at its last change 7d24ed155a120556d6e726eea68237409270d975 on the branch.
```
  ok   engine/tests/geometry_admission.rs:420 — rust test "a_polygon_and_point_set_is_refused_in_the_humans_words"
  ok   engine/tests/geometry_admission.rs:557 — rust test "a_polygon_and_linestring_set_is_refused_in_the_humans_words"
  ok   engine/tests/geometry_admission.rs:583 — rust test "every_other_set_that_mixes_kinds_follows_the_advisors_pattern"
  ok   kernel/tests/mixed_kinds_open_refusal_skp.rs:74 — rust test "a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words"
verify:mutation PASS — all 4 new test(s) have a recorded mutation naming them.
exit 0
```
This shows only that the marking word stands within the check's 500-character window of each name. My script measured 407 and 267 characters for the two new comments. It is not an observation of any mutation; the observations are the first-round logs in check 4. It matches the worker's w-64-mutation.log.

## Check 6: nothing else

- **No product line, assertion or app string changed.** The range touches two documents and two test files. Every .rs line added in the range (12) is a comment, and no .rs line is removed (n-02). The KNOWN-LIMITATIONS change is inside an HTML comment. The walkthrough change is the dated note's path only.
- **ccd65386 is exactly as ADV-2026-12-21-22 items 3 and 5 allow.** Beyond the two path replacements, its only change is the F-B line (n-02).
- **The architect's "past line 1774 shift by 2" note does not bear on this range.** The walkthrough's line count is unchanged by the range (2345 at both ends), and no line added in the range cites the walkthrough by line. The shift came from the first round (3e4356bd) and stays where the architect left it.
- **Other cites into the two test files:** the 22 tracked lines at 6b1d7342 holding `geometry_admission.rs:` are all outside the range, and none cites mixed_kinds_open_refusal_skp.rs. Out of scope, as ordered.
- **The old path** remains at 6b1d7342 only in records that state it (ADV-2026-12-21-08 and two architect drafts), not in either text.

## Findings

None that block: none under Correctness, Evidence or Documentation.

Information only, no correction asked:
- The comments name their logs by bare file name. The folder and the run are stated in the filed build report, `state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-worker-report.md`, §4.3 mutations paragraph (logs w-24 to w-31, head 3e4356bd). So the names resolve on main as evidence, not Authority.
- That report describes M-1 as geoarrow.rs as at base. The comment uses §4.3's shorter words. As check 4 shows, the two say the same thing in effect.

## Files read, whole or in part

- D:/wt/gvi-build, by git at 3e4356bd, ccd65386 and 6b1d7342:
  - the range diff (whole);
  - KNOWN-LIMITATIONS.md, frontends/shell/MANUAL-WALKTHROUGH.md, engine/tests/geometry_admission.rs and kernel/tests/mixed_kinds_open_refusal_skp.rs (by script, in part);
  - scripts/plan/verify-mutation.mjs (grep, in part);
  - git-grep output over the tree at 6b1d7342.
- D:/wt/read-main-c92ba27c:
  - state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-22-g-vi-the-forms-path-in-fences-a-and-b-corrected-fences-a2-and-b2-replace-them.md (whole);
  - governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md (its heading outline, §4 whole, §11 with Amendment 1 whole; not the rest);
  - state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-gate-architect.md (F-A's end, F-B and the notes whole; grep for 1774/shift);
  - state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-worker-report.md (grep, in part);
  - directory listings of state/consults and state/consults/gates.
- D:/wt-data/gvi-build/w:
  - directory listing;
  - w-22-mut.mjs, w-23-run.sh, w-24-m1.log to w-28-m5.log, w-54-bytecheck2.mjs, w-55-bytecheck2.log and w-64-mutation.log (whole);
  - w-35-rerun.sh (its first 1500 B: an unmutated rerun, not a mutation).
- D:/wt-data/gvi-gate-1221/n: n-01 to n-05 (mine).

## Floor check at the end

```
/c above floor
/d above floor
exit 0
```
My files are n-01-scope.mjs (9623 B), n-02-scope.log (9470 B), n-03-compare.mjs (11722 B), n-04-compare.log (12090 B) and n-05-verify-mutation.log (583 B), all under 20 MB. At the end the checkout was still at 6b1d7342 with a clean status.

No call was refused.

---

*Custodian's filing note (2026-12-21): the reviewer's narrow read of G-VI's second round, ordered by ADV-2026-12-21-22 item 4 and widened by ADV-2026-12-21-23 item 5, whole as it arrived, its lines without the two-space indent the message frame adds (43552 bytes, sha256 0b6d7b0a7859837488916a971c7b0cb180445696dc139e973d2823304519b29c). The reviewer ac4460e9d4dee56d6, claude-opus-5-5 alone by the facts script, its calls from 2026-12-21T10:00:18Z to 2026-12-21T10:07:21Z; the main checkout appears only as the shell's working folder (24 calls). The custodian read the last line of each of its two script logs and the pass line of its mutation-check log in its folder D:/wt-data/gvi-gate-1221/n, and each agrees with the report. The custodian's check of its fences against that folder's 5 files and the five first-round mutation logs it quotes: 398 non-empty lines in 9 fences: 385 appear byte for byte as whole lines of those files, and 13 in none of them. Its verdict is PASS.*
