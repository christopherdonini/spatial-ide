VERDICT: PASS WITH NOTES — cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2 @ c301f183bdee3e01f4e51cc6cd788f16c5da1735; files 13 of PR 422's 13; lines 116 of 140; byte check pass; places as PR 422 11 of 12 (the twelfth, FeatureTab.test.tsx, differs only by the frame mark that §4.2 declares); header sentence equal; clauses signed 10 of 10; gaps stand; §2.5 true; mutations as recorded 10 of 10; rules kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

The gate read the branch named above at c301f183bdee3e01f4e51cc6cd788f16c5da1735 and the records at c943ade863a73eb2f14e8adc8f27a17c46036cde. My folder is D:/wt-data/gac10twin-gate-1217/r, with files r-01 to r-72. I changed nothing in the checkout or in the worker's logs folder.

## Preflight
```
git -C D:/wt/gac10twin rev-parse HEAD            -> rc=0  c301f183bdee3e01f4e51cc6cd788f16c5da1735
git -C D:/wt/gac10twin status --porcelain        -> rc=0  0 lines
```

## Check 1: the diff is the form's change
Commands (rc=0 each; output in r-13-check1.txt):
```
git -C D:/wt/gac10twin merge-base 1f83f811... c301f183...      -> 1f83f81147233820faea920d8aec206c0e62b279
git -C D:/wt/gac10twin log --format='%H %P %s' BASE..HEAD
c301f183bdee3e01f4e51cc6cd788f16c5da1735 1f83f81147233820faea920d8aec206c0e62b279 feat: G-AC10 shell twin on release/v0.2: wordings 1 to 4 and 7 to 12 take the human's own words from the sitting, as pull request 422 did on main
git -C D:/wt/gac10twin diff --numstat BASE...HEAD   (and the same from the merge base: identical)
1	1	frontends/shell/e2e/attributes.mjs
1	1	frontends/shell/src/App.attributes.test.tsx
1	1	frontends/shell/src/App.lateResult.test.tsx
14	0	frontends/shell/src/attributes/values.test.ts
4	3	frontends/shell/src/attributes/values.ts
5	3	frontends/shell/src/canvas/HoverReadoutView.test.tsx
7	5	frontends/shell/src/canvas/HoverReadoutView.tsx
19	1	frontends/shell/src/canvas/decodeBatch.test.ts
6	5	frontends/shell/src/canvas/decodeBatch.ts
8	5	frontends/shell/src/feature/FeatureTab.test.tsx
10	8	frontends/shell/src/feature/FeatureTab.tsx
1	1	frontends/shell/src/table/TableTab.test.tsx
3	2	frontends/shell/src/testUtils/attributeBatchIpc.ts
git -C D:/wt/gac10twin rev-parse origin/release/v0.2  -> 1f83f81147233820faea920d8aec206c0e62b279
```
- The count is 80 insertions and 36 deletions, so 116 changed lines over 13 files. The ceiling is 140 over 13, so the change is within it.
- These are the same 13 paths as PR 422's numstat (r-14). PR 422's diff, `8084bce7^1..8084bce7` (r-15), has sha256 17a4f14fa1b8d302372b5f2fd796583c0c7d4ac55655c6273ae49d5b7fdefd97, the same value the span check records.
- There is one commit, its parent is BASE, and there is no merge commit.
- No file is under state/, governance/, engine/ or kernel/, and no `.rs` file is touched.
- Block-on-sight items 13 to 16:
  - 13: no merge of main.
  - 14: the frame of `noticeText` keeps its mark. The only marks removed are in the ten places and in the test literals that asserted them.
  - 15: the header sentence is the ruled words (check 3).
  - 16: no engine or kernel file is touched.
- Items 1 to 12 of G-AC10 shell's §8: I saw none.

## Check 2: the byte check
The script is r-23-bytecheck.mjs, run as `node r-23-bytecheck.mjs r-06-blockiii.md D:/wt/gac10twin r-24-bytecheck-out.txt`, rc=0. Block iii was extracted with `git show c943ade8:state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`.
```js
// The reviewer's byte check (form section 4.4 of both forms, with the twin's two changes). Reads files only; writes only argv[3].
import { readFileSync, writeFileSync } from "node:fs";
const [blockPath, root, out] = process.argv.slice(2);
const log = [];
let fails = 0;
const say = (s) => log.push(s);
const check = (label, got, want) => {
  const ok = got === want;
  if (!ok) fails++;
  say(`${ok ? "PASS" : "FAIL"} ${label}: ${Buffer.byteLength(got, "utf8")} bytes${ok ? "" : ` | got ${JSON.stringify(got)} | want ${JSON.stringify(want)}`}`);
};
const NAMES = { 0x2019: "RIGHT SINGLE QUOTATION MARK", 0x2026: "HORIZONTAL ELLIPSIS", 0x2014: "EM DASH", 0x201c: "LEFT DOUBLE QUOTATION MARK", 0x201d: "RIGHT DOUBLE QUOTATION MARK", 0x2400: "SYMBOL FOR NULL" };
const nonAscii = (s) => [...s].filter((c) => c.codePointAt(0) > 0x7f).map((c) => { const cp = c.codePointAt(0); return `U+${cp.toString(16).toUpperCase().padStart(4, "0")} ${NAMES[cp] ?? "(name not in table)"}`; });
const spans = (line) => [...line.matchAll(/`([^`]*)`/g)].map((m) => m[1]);

// 1. The ten News from the filed block iii, lines 58 to 80.
const block = readFileSync(blockPath, "utf8").split("\n");
const L = (n) => block[n - 1];
const N = {};
const wantPrefix = { 1: 58, 2: 60, 3: 62, 4: 64, 7: 70, 8: 72, 9: 74, 10: 76, 11: 78, 12: 80 };
for (const [k, n] of Object.entries(wantPrefix)) if (!L(n).startsWith(`${k}. `)) { fails++; say(`FAIL block iii line ${n} does not start with "${k}. "`); }
N[1] = spans(L(58))[0]; N[2] = spans(L(60))[0];
N[3] = L(62).slice(3); N["3a"] = spans(L(62))[0]; N["3b"] = spans(L(62))[1];
N[4] = spans(L(64))[0]; N[7] = spans(L(70))[0]; N[8] = spans(L(72))[0]; N[9] = spans(L(74))[0];
N[10] = spans(L(76))[0]; N[11] = spans(L(78))[0]; N[12] = spans(L(80))[0];
say(`AC10 preamble, line 56: ${JSON.stringify(L(56))}`);
const sizes = { 1: 47, 2: 109, 3: 161, 4: 17, 7: 10, 8: 199, 9: 79, 10: 71, 11: 147, 12: 47 };
say("== News cut from block iii, sizes against Amendment 1 item 9");
for (const k of [1, 2, 3, 4, 7, 8, 9, 10, 11, 12]) {
  const b = Buffer.byteLength(N[k], "utf8"); const ok = b === sizes[k]; if (!ok) fails++;
  say(`${ok ? "PASS" : "FAIL"} New ${k}: ${b} bytes (item 9: ${sizes[k]}); above U+007F: ${nonAscii(N[k]).join(", ") || "none"}; text ${JSON.stringify(N[k])}`);
}
say(`New 3 spans: (a) ${JSON.stringify(N["3a"])}; (b) ${JSON.stringify(N["3b"])}`);

// helpers over head files
const file = (p) => readFileSync(`${root}/${p}`, "utf8").split("\n");
const one = (p, needle) => {
  const hits = file(p).map((l, i) => [l, i]).filter(([l]) => l.includes(needle));
  if (hits.length !== 1) { fails++; say(`FAIL ${p}: ${hits.length} lines hold ${JSON.stringify(needle)}`); return ""; }
  return hits[0][0];
};
const lineAfter = (p, needle) => { const f = file(p); const i = f.findIndex((l) => l.includes(needle)); return f[i + 1]; };
const dq = (line, after) => { const s = line.slice(line.indexOf(after) + after.length); const m = s.match(/"((?:[^"\\]|\\.)*)"/); return m ? JSON.parse(`"${m[1]}"`) : "(none)"; };
const bt = (line, after) => { const s = line.slice(line.indexOf(after) + after.length); const m = s.match(/`([^`]*)`/); return m ? m[1] : "(none)"; };
const fill = (t, pairs) => pairs.reduce((s, [a, b]) => s.split(a).join(b), t);
const tenLiterals = [];
const product = (label, got, want) => { tenLiterals.push([label, got]); check(label, got, want); };

say("== Step 1: product literals at the head");
const FT = "frontends/shell/src/feature/FeatureTab.tsx";
product("1 NO_COLUMN_PROJECTED_TEXT", dq(one(FT, "const NO_COLUMN_PROJECTED_TEXT ="), "="), N[1]);
product("2 NOT_HELD_TEXT", dq(one(FT, "const NOT_HELD_TEXT ="), "="), N[2]);
const pa = bt(one(FT, "summary.notProjected.length > 0 ?"), "?");
product("3 part (a) template, slot as {columns}", fill(pa, [["${summary.notProjected.join(\", \")}", "{columns}"]]), N["3a"]);
const pb = bt(one(FT, "summary.leftOut > 0 ?"), "?");
product("3 part (b) template, slots as {n} and 32", fill(pb, [["${summary.leftOut}", "{n}"], ["${ATTRIBUTE_PROJECTION_MAX}", "32"]]), N["3b"]);
check("3 join line", one(FT, "return parts.length === 0").trim(), 'return parts.length === 0 ? null : parts.join(" ");');
check("3 ATTRIBUTE_PROJECTION_MAX", one("frontends/shell/src/attributes/projection.ts", "export const ATTRIBUTE_PROJECTION_MAX").trim(), "export const ATTRIBUTE_PROJECTION_MAX = 32;");
product("7 aria-label", dq(one(FT, '<section className="feature-attributes"'), "aria-label="), N[7]);
product("12 ENDED_BECAUSE coverage-lost", dq(one(FT, '"coverage-lost": "'), ":"), N[12]);
const V = "frontends/shell/src/attributes/values.ts";
product("4 ATTRIBUTE_NULL_MARKER", dq(one(V, "export const ATTRIBUTE_NULL_MARKER ="), "="), N[4]);
product("10 readCell throw, slot as {type}", fill(bt(one(V, "Cannot read this attribute value"), "new Error("), [["${String(type)}", "{type}"]]), N[10]);
const D = "frontends/shell/src/canvas/decodeBatch.ts";
const d8a = bt(one(D, "`Cannot read this batch safely."), ""), d8b = bt(one(D, "`The lists do not match;"), "");
product("8 UnexpectedProjectionError message, slots as {…}", fill(d8a + d8b, [['${declared ?? "(absent)"}', "{\u2026}"], ["${JSON.stringify(fieldNames)}", "{\u2026}"], ["${JSON.stringify(expected)}", "{\u2026}"]]), N[8]);
product("9 copyAttributes throw, slots as {name} {type}", fill(bt(one(D, "Cannot read attribute field"), "new Error("), [["${JSON.stringify(field.name)}", "{name}"], ["${String(field.type)}", "{type}"]]), N[9]);
const H = "frontends/shell/src/canvas/HoverReadoutView.tsx";
one(H, "const HOVER_SESSION_COVERAGE_LOST_TEXT =");
product("11 HOVER_SESSION_COVERAGE_LOST_TEXT", dq(lineAfter(H, "const HOVER_SESSION_COVERAGE_LOST_TEXT ="), ""), N[11]);

say("== Step 2: test and e2e literals at the head");
const FTT = "frontends/shell/src/feature/FeatureTab.test.tsx";
const frame = one(FT, "return `[P6 placeholder] The selection ended:");
say(`noticeText frame at the head: ${frame.trim()}`);
const noticeWant = fill(bt(frame, "return"), [["${dropped}", "2 selected features were dropped"], ["${because}", N[12]]]);
check("notice literal = branch frame with New 12 in its slot", dq(lineAfter(FTT, 'expect(text(".feature-notice"), "the coverage-lost notice").toBe('), ""), noticeWant);
check("FeatureTab.test last-click toBe New 11", dq(one(FTT, '"the coverage-lost last-click line verbatim").toBe('), ".toBe("), N[11]);
check("FeatureTab.test PA-R1 line, New 3 with d32 and 3", dq(one(FTT, 'expect(text(".feature-attributes-unprojected")).toBe('), ".toBe("), fill(N["3a"], [["{columns}", "d32"]]) + " " + fill(N["3b"], [["{n}", "3"]]));
check("FeatureTab.test aria-label New 7", dq(one(FTT, 'getAttribute("aria-label")).toBe('), ".toBe("), N[7]);
check("FeatureTab.test part (b) alone, n 1", dq(one(FTT, '"part (b) alone").toBe('), ".toBe("), fill(N["3b"], [["{n}", "1"]]));
check("FeatureTab.test not-held New 2", dq(one(FTT, 'expect(text(".feature-attributes-not-held")).toBe('), ".toBe("), N[2]);
check("FeatureTab.test none New 1", dq(one(FTT, 'expect(text(".feature-attributes-none")).toBe('), ".toBe("), N[1]);
check("HoverReadoutView.test New 11", dq(one("frontends/shell/src/canvas/HoverReadoutView.test.tsx", '"the coverage-lost readout verbatim").toBe('), ".toBe("), N[11]);
check("App.lateResult.test toContain New 12", dq(one("frontends/shell/src/App.lateResult.test.tsx", '"the notice verbatim").toContain('), ".toContain("), N[12]);
check("App.attributes.test PA-R2 part (a) d32", dq(one("frontends/shell/src/App.attributes.test.tsx", 'expect(all(".feature-attributes-unprojected")).toEqual(['), "toEqual(["), fill(N["3a"], [["{columns}", "d32"]]));
check("TableTab.test cell New 4", (() => { const l = one("frontends/shell/src/table/TableTab.test.tsx", 'expect(cells()).toEqual(["1", "north", "2", '); return dq(l, '"2", '); })(), N[4]);
const DT = "frontends/shell/src/canvas/decodeBatch.test.ts";
check("decodeBatch.test PA-U3 New 8 rendered", dq(one(DT, 'expect(refusal, "the whole message, verbatim").toBe("Cannot read this batch'), ".toBe("), fill(N[8], [["{\u2026}", '["tag","n"]']]).replace('["tag","n"], its fields are ["tag","n"], and this view requested ["tag","n"]', '["tag","n"], its fields are ["id","geometry","tag","n"], and this view requested ["tag"]'));
check("decodeBatch.test PA-U3b New 9 rendered", dq(one(DT, 'toBe("Cannot read attribute field'), ".toBe("), fill(N[9], [["{name}", JSON.stringify("h")], ["{type}", "Float16"]]));
check("values.test readRow New 10 rendered", dq(one("frontends/shell/src/attributes/values.test.ts", 'toBe("Cannot read this attribute value'), ".toBe("), fill(N[10], [["{type}", "Float16"]]));
check("e2e NULL_MARKER New 4", dq(one("frontends/shell/e2e/attributes.mjs", "const NULL_MARKER ="), "="), N[4]);

say("== Step 3: the mark in the ten places, and the frame's kept mark");
for (const [label, lit] of tenLiterals) { const has = lit.includes("[P6 placeholder]"); if (has) fails++; say(`${has ? "FAIL" : "PASS"} no mark in ${label}`); }
const a7 = one(FT, '<section className="feature-attributes"'); if (a7.includes("[P6 placeholder]")) { fails++; say("FAIL aria-label line holds the mark"); }
say(`frame of noticeText keeps its mark (reported as kept, not a failure): ${frame.includes("[P6 placeholder]") ? "kept" : "REMOVED"}`);
if (!frame.includes("[P6 placeholder]")) fails++;

say("== Code points above U+007F in each product literal");
for (const [label, lit] of tenLiterals) say(`${label}: ${nonAscii(lit).join(", ") || "none"}`);
say(`== RESULT: ${fails === 0 ? "BYTE CHECK PASS" : `BYTE CHECK FAIL (${fails})`}`);
writeFileSync(out, log.join("\n") + "\n");
process.exitCode = fails === 0 ? 0 : 1;
```
Output (r-24, whole):
```
AC10 preamble, line 56: "AC10: 7 stands. My wording for the others follows. For messages with optional parts, show only the parts that apply."
== News cut from block iii, sizes against Amendment 1 item 9
PASS New 1: 47 bytes (item 9: 47); above U+007F: none; text "No attribute fields are shown for this dataset."
PASS New 2: 109 bytes (item 9: 109); above U+007F: U+2019 RIGHT SINGLE QUOTATION MARK, U+2019 RIGHT SINGLE QUOTATION MARK; text "This feature’s attributes aren’t available in this view. The app reached its memory limit for attributes."
PASS New 3: 161 bytes (item 9: 161); above U+007F: none; text "`Fields not shown in this view: {columns}.` For the count, when present: `Additional fields left out: {n}. The map can show up to 32 attribute fields at a time.`"
PASS New 4: 17 bytes (item 9: 17); above U+007F: none; text "No value recorded"
PASS New 7: 10 bytes (item 9: 10); above U+007F: none; text "Attributes"
PASS New 8: 199 bytes (item 9: 199); above U+007F: U+2026 HORIZONTAL ELLIPSIS, U+2026 HORIZONTAL ELLIPSIS, U+2026 HORIZONTAL ELLIPSIS; text "Cannot read this batch safely. Its attribute list is {…}, its fields are {…}, and this view requested {…}. The lists do not match; the app will not guess which field is which from its position."
PASS New 9: 79 bytes (item 9: 79); above U+007F: none; text "Cannot read attribute field {name}: the map does not support its type ({type})."
PASS New 10: 71 bytes (item 9: 71); above U+007F: none; text "Cannot read this attribute value: the map does not support type {type}."
PASS New 11: 147 bytes (item 9: 147); above U+007F: none; text "The app could no longer monitor the source file. The map was cleared, and its features can no longer be identified. Reopen the dataset to continue."
PASS New 12: 47 bytes (item 9: 47); above U+007F: none; text "the app could no longer monitor the source file"
New 3 spans: (a) "Fields not shown in this view: {columns}."; (b) "Additional fields left out: {n}. The map can show up to 32 attribute fields at a time."
== Step 1: product literals at the head
PASS 1 NO_COLUMN_PROJECTED_TEXT: 47 bytes
PASS 2 NOT_HELD_TEXT: 109 bytes
PASS 3 part (a) template, slot as {columns}: 41 bytes
PASS 3 part (b) template, slots as {n} and 32: 86 bytes
PASS 3 join line: 51 bytes
PASS 3 ATTRIBUTE_PROJECTION_MAX: 43 bytes
PASS 7 aria-label: 10 bytes
PASS 12 ENDED_BECAUSE coverage-lost: 47 bytes
PASS 4 ATTRIBUTE_NULL_MARKER: 17 bytes
PASS 10 readCell throw, slot as {type}: 71 bytes
PASS 8 UnexpectedProjectionError message, slots as {…}: 199 bytes
PASS 9 copyAttributes throw, slots as {name} {type}: 79 bytes
PASS 11 HOVER_SESSION_COVERAGE_LOST_TEXT: 147 bytes
== Step 2: test and e2e literals at the head
noticeText frame at the head: return `[P6 placeholder] The selection ended: ${dropped}, because ${because}.`;
PASS notice literal = branch frame with New 12 in its slot: 128 bytes
PASS FeatureTab.test last-click toBe New 11: 147 bytes
PASS FeatureTab.test PA-R1 line, New 3 with d32 and 3: 120 bytes
PASS FeatureTab.test aria-label New 7: 10 bytes
PASS FeatureTab.test part (b) alone, n 1: 84 bytes
PASS FeatureTab.test not-held New 2: 109 bytes
PASS FeatureTab.test none New 1: 47 bytes
PASS HoverReadoutView.test New 11: 147 bytes
PASS App.lateResult.test toContain New 12: 47 bytes
PASS App.attributes.test PA-R2 part (a) d32: 35 bytes
PASS TableTab.test cell New 4: 17 bytes
PASS decodeBatch.test PA-U3 New 8 rendered: 229 bytes
PASS decodeBatch.test PA-U3b New 9 rendered: 77 bytes
PASS values.test readRow New 10 rendered: 72 bytes
PASS e2e NULL_MARKER New 4: 17 bytes
== Step 3: the mark in the ten places, and the frame's kept mark
PASS no mark in 1 NO_COLUMN_PROJECTED_TEXT
PASS no mark in 2 NOT_HELD_TEXT
PASS no mark in 3 part (a) template, slot as {columns}
PASS no mark in 3 part (b) template, slots as {n} and 32
PASS no mark in 7 aria-label
PASS no mark in 12 ENDED_BECAUSE coverage-lost
PASS no mark in 4 ATTRIBUTE_NULL_MARKER
PASS no mark in 10 readCell throw, slot as {type}
PASS no mark in 8 UnexpectedProjectionError message, slots as {…}
PASS no mark in 9 copyAttributes throw, slots as {name} {type}
PASS no mark in 11 HOVER_SESSION_COVERAGE_LOST_TEXT
frame of noticeText keeps its mark (reported as kept, not a failure): kept
== Code points above U+007F in each product literal
1 NO_COLUMN_PROJECTED_TEXT: none
2 NOT_HELD_TEXT: U+2019 RIGHT SINGLE QUOTATION MARK, U+2019 RIGHT SINGLE QUOTATION MARK
3 part (a) template, slot as {columns}: none
3 part (b) template, slots as {n} and 32: none
7 aria-label: none
12 ENDED_BECAUSE coverage-lost: none
4 ATTRIBUTE_NULL_MARKER: none
10 readCell throw, slot as {type}: none
8 UnexpectedProjectionError message, slots as {…}: U+2026 HORIZONTAL ELLIPSIS, U+2026 HORIZONTAL ELLIPSIS, U+2026 HORIZONTAL ELLIPSIS
9 copyAttributes throw, slots as {name} {type}: none
11 HOVER_SESSION_COVERAGE_LOST_TEXT: none
== RESULT: BYTE CHECK PASS
```
**About literal 8.** My script put the three U+2026 characters in literal 8 when it wrote the slots back as `{…}`. The source template has none, because its slots are expressions.

**Every non-ASCII code point on the changed lines.** I ran r-25-nonascii.mjs over the diff (rc=0, output r-26):
```js
// Every code point above U+007F on each added or removed line of a diff, by file.
import { readFileSync, writeFileSync } from "node:fs";
const [diff, out] = process.argv.slice(2);
const res = []; let f = "";
for (const line of readFileSync(diff, "utf8").split("\n")) {
  if (line.startsWith("diff --git ")) { f = line.split(" b/")[1]; continue; }
  if (!(line.startsWith("+") || line.startsWith("-")) || line.startsWith("+++") || line.startsWith("---")) continue;
  const cps = [...line].filter((c) => c.codePointAt(0) > 0x7f).map((c) => "U+" + c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0"));
  if (cps.length) res.push(`${f} ${line[0]} ${cps.join(" ")} :: ${line.slice(1, 90).trim()}`);
}
writeFileSync(out, res.join("\n") + "\n");
```
```
frontends/shell/src/canvas/HoverReadoutView.test.tsx - U+00A7 :: * never an id. The wording itself is the human's at P6 (§9) and nothing here asserts it
frontends/shell/src/canvas/HoverReadoutView.test.tsx + U+00A7 :: * The source-changed wording is the human's at P6 (§9), and nothing here asserts it verb
frontends/shell/src/canvas/HoverReadoutView.tsx - U+2014 :: "[P6 placeholder] The source watch lost coverage of the file while it was open, so what
frontends/shell/src/canvas/HoverReadoutView.tsx - U+00A7 :: // **The wording is the human's at P6** (§9: the two strings P3b adds join the P6 sight
frontends/shell/src/canvas/HoverReadoutView.tsx + U+00A7 :: // The source-changed wording is the human's at P6 (§9: the two strings P3b adds join t
frontends/shell/src/feature/FeatureTab.test.tsx + U+2019 U+2019 :: expect(text(".feature-attributes-not-held")).toBe("This feature’s attributes aren’t a
frontends/shell/src/feature/FeatureTab.tsx + U+2019 U+2019 :: const NOT_HELD_TEXT = "This feature’s attributes aren’t available in this view. The app r
```
- The added lines carry U+2019 RIGHT SINGLE QUOTATION MARK only in New 2's two places, the product literal and its test.
- U+00A7 SECTION SIGN appears only in comments.
- U+2014 EM DASH appears only on a removed Old line.

## Check 3: the places against PR 422
I compared the change lines (r-18-cmpdiff.mjs, rc=0, output r-19). Then I compared the hunk bodies with their context lines and their hunk headers (r-65-cmpctx.mjs, rc=0, output r-66).
```js
// r-18: Compare two unified diffs file by file: the sequence of +/- lines per file.
import { readFileSync, writeFileSync } from "node:fs";
const [a, b, out] = process.argv.slice(2);
function parse(p) {
  const m = new Map(); let cur = null;
  for (const line of readFileSync(p, "utf8").split("\n")) {
    if (line.startsWith("diff --git ")) { cur = line.split(" b/")[1]; m.set(cur, []); continue; }
    if (!cur) continue;
    if (line.startsWith("+++") || line.startsWith("---")) continue;
    if ((line.startsWith("+") || line.startsWith("-"))) m.get(cur).push(line);
  }
  return m;
}
const A = parse(a), B = parse(b);
const lines = [];
for (const f of new Set([...A.keys(), ...B.keys()])) {
  const x = A.get(f) || [], y = B.get(f) || [];
  const same = x.length === y.length && x.every((l, i) => l === y[i]);
  lines.push(`${same ? "SAME" : "DIFFERS"} ${f} (pr422 ${x.length} lines, twin ${y.length} lines)`);
  if (!same) {
    const xs = new Set(x), ys = new Set(y);
    for (const l of x) if (!ys.has(l)) lines.push(`  only in PR 422: ${l}`);
    for (const l of y) if (!xs.has(l)) lines.push(`  only in twin:   ${l}`);
  }
}
writeFileSync(out, lines.join("\n") + "\n");
```
```js
// r-65: Per file: the body of each hunk (context, + and - lines) of two diffs, and the hunk headers, compared.
import { readFileSync, writeFileSync } from "node:fs";
const [a, b, out] = process.argv.slice(2);
const parse = (p) => { const m = new Map(); let f = null;
  for (const l of readFileSync(p, "utf8").split("\n")) {
    if (l.startsWith("diff --git ")) { f = l.split(" b/")[1]; m.set(f, { body: [], heads: [] }); continue; }
    if (!f || l.startsWith("index ") || l.startsWith("--- ") || l.startsWith("+++ ")) continue;
    if (l.startsWith("@@")) { m.get(f).heads.push(l); continue; }
    m.get(f).body.push(l);
  } return m; };
const A = parse(a), B = parse(b); const res = [];
for (const f of A.keys()) {
  const x = A.get(f), y = B.get(f);
  const same = x.body.length === y.body.length && x.body.every((l, i) => l === y.body[i]);
  const hs = x.heads.length === y.heads.length && x.heads.every((l, i) => l === y.heads[i]);
  res.push(`${same ? "BODY SAME" : "BODY DIFFERS"} | ${hs ? "headers same" : "headers differ"} | ${f}`);
  if (!hs) x.heads.forEach((h, i) => { if (h !== y.heads[i]) res.push(`   PR 422: ${h.slice(0, 40)} | twin: ${(y.heads[i] ?? "").slice(0, 40)}`); });
  if (!same) { const n = Math.max(x.body.length, y.body.length); for (let i = 0; i < n; i++) if (x.body[i] !== y.body[i]) res.push(`   line ${i}: PR 422 ${JSON.stringify((x.body[i] ?? "").slice(0, 110))} | twin ${JSON.stringify((y.body[i] ?? "").slice(0, 110))}`); }
}
writeFileSync(out, res.join("\n") + "\n");
```
r-19 output, whole:
```
SAME frontends/shell/e2e/attributes.mjs (pr422 2 lines, twin 2 lines)
SAME frontends/shell/src/App.attributes.test.tsx (pr422 2 lines, twin 2 lines)
SAME frontends/shell/src/App.lateResult.test.tsx (pr422 2 lines, twin 2 lines)
SAME frontends/shell/src/attributes/values.test.ts (pr422 14 lines, twin 14 lines)
SAME frontends/shell/src/attributes/values.ts (pr422 7 lines, twin 7 lines)
SAME frontends/shell/src/canvas/HoverReadoutView.test.tsx (pr422 8 lines, twin 8 lines)
SAME frontends/shell/src/canvas/HoverReadoutView.tsx (pr422 12 lines, twin 12 lines)
SAME frontends/shell/src/canvas/decodeBatch.test.ts (pr422 20 lines, twin 20 lines)
SAME frontends/shell/src/canvas/decodeBatch.ts (pr422 11 lines, twin 11 lines)
DIFFERS frontends/shell/src/feature/FeatureTab.test.tsx (pr422 13 lines, twin 13 lines)
  only in PR 422: -      "The selection ended: 2 selected features were dropped, because the source watch lost coverage of the file."
  only in PR 422: +      "The selection ended: 2 selected features were dropped, because the app could no longer monitor the source file."
  only in twin:   -      "[P6 placeholder] The selection ended: 2 selected features were dropped, because the source watch lost coverage of the file."
  only in twin:   +      "[P6 placeholder] The selection ended: 2 selected features were dropped, because the app could no longer monitor the source file."
DIFFERS frontends/shell/src/feature/FeatureTab.tsx (pr422 16 lines, twin 18 lines)
  only in twin:   - * HoverReadoutView's own constants. Everything else is a P6 placeholder.
  only in twin:   + * HoverReadoutView's own constants. Every string here still marked `[P6 placeholder]` is a P6 placeholder.
SAME frontends/shell/src/table/TableTab.test.tsx (pr422 2 lines, twin 2 lines)
SAME frontends/shell/src/testUtils/attributeBatchIpc.ts (pr422 5 lines, twin 5 lines)
```
r-66, the whole lines for the eleven files that are not the Feature tab:
```
BODY SAME | headers same | frontends/shell/e2e/attributes.mjs
BODY SAME | headers same | frontends/shell/src/App.attributes.test.tsx
BODY SAME | headers differ | frontends/shell/src/App.lateResult.test.tsx
   PR 422: @@ -622,7 +622,7 @@ describe("App: a lat | twin: @@ -615,7 +615,7 @@ describe("App: a lat
BODY SAME | headers same | frontends/shell/src/attributes/values.test.ts
BODY SAME | headers same | frontends/shell/src/attributes/values.ts
BODY SAME | headers same | frontends/shell/src/canvas/HoverReadoutView.test.tsx
BODY SAME | headers same | frontends/shell/src/canvas/HoverReadoutView.tsx
BODY SAME | headers same | frontends/shell/src/canvas/decodeBatch.test.ts
BODY SAME | headers same | frontends/shell/src/canvas/decodeBatch.ts
BODY SAME | headers same | frontends/shell/src/table/TableTab.test.tsx
BODY SAME | headers same | frontends/shell/src/testUtils/attributeBatchIpc.ts
```
**The twelve files other than the Feature tab:** values.ts, decodeBatch.ts, HoverReadoutView.tsx, the seven test files, attributeBatchIpc.ts and e2e/attributes.mjs.
- 11 are the same change as PR 422, context lines included.
- The only difference among them is App.lateResult's hunk position, -7 lines, which the span check also recorded. The content is the same.
- FeatureTab.test.tsx differs in one pair of lines only. The notice literal keeps `[P6 placeholder] ` with New 12 in the reason slot, as the twin's §4.2 declares.

**feature/FeatureTab.tsx.** I read r-20, the twin's hunks, against r-21, PR 422's.
- The changed literals, the parts and join of `unprojectedLine`, the `aria-label` and `ENDED_BECAUSE` are line for line PR 422's.
- The hunks sit one line off. Their context differs only by the branch's still-marked `STATUS_TEXT` entry.
- The differences that §2.2 names, and nothing else:
  - The sentence that ended "Everything else is a P6 placeholder." becomes "Every string here still marked `[P6 placeholder]` is a P6 placeholder.", with the mark in code marks. That is Amendment 1 item 2's words as ruled.
  - The attribution line follows the header paragraph after a ` *` line, so it stands as a paragraph of its own. It is byte-equal to G-AC10 shell's §2.2 line (check 6).
- The frame of `noticeText` is untouched at the head: `return `[P6 placeholder] The selection ended: ${dropped}, because ${because}.`;`.

## Check 4: each clause of the ten News, against the branch's code
**Which code I read, and how.**
- I read the shell's files at the head by symbol (r-28 to r-40).
- r-35 lists the shell files that differ between BASE and main before PR 422 (`e6f0d361`). Of the files the clauses rest on, only these differ: App.tsx, limits.ts, FeatureTab.tsx, candidateArmSession.ts, tileViewportStreamManager.ts, WorkingCanvas.tsx and skp/types.ts. I read the relevant symbols of each here.
- The kernel's `skp.rs` and `lib.rs` differ from main before PR 422 (r-27), so I read the kernel's session-end symbols at the head. This was a narrow `git grep` and one `sed` slice of `git show HEAD:kernel/src/skp.rs`, the latch arms of the watch sink (r-41, r-42). That is beyond the brief's listed folders, done for clauses 11, 12 and D-6 only.
- `engine/src/watch.rs` has the same blob at the head and on main before PR 422 (b04ff4e0c84ef9ebb2d0b48b2fae30d1a946055c, r-27). Main's gates read that blob. Within the brief's D-1-only limit on engine/src, I did not open it.

**The ten clauses.**
- **1. Signed.**
  - `attributesSection` shows `NO_COLUMN_PROJECTED_TEXT` only for `row === null`.
  - `readRow` returns `null` only for a `null` block.
  - `copyAttributes` returns `null` only when `projection === null`, after the list checks.
  - `projectionFor` gives `null` when no field is `projectable`.
  - `tileResidentSet`'s dedupe keeps the block (`held === null || rows === null ? block : …`).
  - `withinAttributeCeiling` passes a `null` block through.
  - The inspected row comes only from `resolveClickPick`'s `readRow(candidate.batch, row)` and `clickEffect`'s `inspect.set`.
- **2. Signed.**
  - `readRow` gives "not-held" for a `"not-held"` block or one with `kept === "match"`.
  - `"not-held"` is made only in `withinAttributeCeiling`, past `RESIDENT_ATTRIBUTE_MAX_BYTES` (268_435_456).
  - `keepMatchColumn`'s only product caller is `withinAttributeCeiling`.
  - "aren’t available in this view" is true: KNOWN-LIMITATIONS item 51 at the head ends with "A batch the map loads again after letting it go is read again under the same limit."
  - The Table's own `NOT_HELD_TEXT` (`table/TableTab.tsx`) is a different constant, not one of the ten.
- **3. Signed.**
  - `projectionSummary`'s `notProjected` is the fields that are not projectable, minus the geometry column and the identity column. Only projected cells render.
  - `leftOut` is the projectable count minus the projected count. `ATTRIBUTE_PROJECTION_MAX = 32`, and the slice is per open.
  - Each part is null unless it applies, the parts are filtered, and the join is one space.
- **4. Signed.**
  - `displayValue` returns `ATTRIBUTE_NULL_MARKER` for kind `null`, and `readCell` gives kind `null` for a null or undefined cell.
  - The callers are `attributesSection` (Feature tab) and `table/TableTab.tsx`'s `capturedText` and the cell renderer.
- **7. Signed.** It is the `aria-label` of the `feature-attributes` section, so its accessible name.
- **8. Signed.**
  - It is thrown in `copyAttributes` when `attribute_columns` does not equal the open's list, or the field names do not equal `["id", geometryColumn, ...expected]`. The batch is refused by a throw and never read by position.
  - The slots are `declared ?? "(absent)"`, `JSON.stringify(fieldNames)` and `JSON.stringify(expected)`.
  - "this view requested" stands on ADV-2026-12-15-07 item 3.
- **9. Signed.**
  - It is thrown for a field past `id` and the geometry column when `isReadableAttributeType` is false.
  - `table/tableSource.ts`'s `add` calls the same `decodeBatch`.
  - `adapterWs.ts` turns a sink throw into `abandonStream({ kind: "SinkPoisoned", detail: err.message })`.
  - `tableSource`'s `terminal` sets `formatTerminalRefusal(terminal.detail)`. The message's head before ": " is not `engine.` plus a snake_case name, so it passes whole.
- **10. Signed.** `readCell` throws for a type outside the branch of readable types that `isReadableAttributeType` names, with `String(type)` in its slot.
- **11 and 12. Signed.** The shell side:
  - `sessionEndReasonOf` maps everything but `engine.source_changed` to "coverage-lost".
  - The product routes into `endSession` are these:
    - `isSessionEndedTerminal` and `isSessionEndedRefusal` (both codes only), in `viewportStreamManager`, `tileViewportStreamManager`, `candidateArmSession` and `tableSource`;
    - `App.tsx`'s pre-check catch;
    - the event route, `dispatchSessionEndedToOwner` → `buildSessionEndedOwnerDetail`, which gives only the two codes.
  - `skp/events.ts` refuses any reason outside "observed-change" and "coverage-lost".

  The kernel side, at the head:
  - `reason_of_signal` maps `WatchSignal::CoverageLost` to `SessionEndReason::CoverageLost`.
  - The sink's `LatchState::Admitted` arm alone calls `invalidator.end_generation(&dataset_name, reason)`.
  - `SkpHost::end_generation` and `end_session_if_source_changed` pass `ObservedChange`.
  - A pre-admission signal refuses the open itself.
  - The other `CoverageLost` producers are past the `#[cfg(test)]` module start.

  "The map was cleared":
  - `DEFAULT_RESIDENCY_ARM = "candidate"`. `endCandidateSession` calls `canvas?.clearAllTiles()` and is wired as the tile manager's `onSessionEnded`.
  - On the baseline arm, `endSession` calls `clearResidency()`.

  The latch: `handleSessionEnded` and `endSessionForDataset` set the session-ended state and the hover.

  New 12 inside the marked frame is still true (D-7).

## Check 5: the declared gaps
- **D-1 stands as declared.**
  - At the head, `admit_attribute_type` admits `D::Utf8 | D::LargeUtf8 | D::Utf8View | …`. Main before PR 422 has `Utf8` alone (r-43).
  - `isReadableAttributeType` reads `DataType.isUtf8` only.
  - The ground is PR 364's finding. The duckdb crate is the same on the branch and on main before PR 422: version 1.10505.0, checksum 970e05eedd3f55c435194d9104f90a9b4a79a80d6e73251bc9ff43e178130c4e in both Cargo.lock files.
  - Clause 9 is true either way.
- **D-2 stands.** `readRow`'s product callers are `resolveClickPick` and `tableSource`. Every block they read comes from `copyAttributes`, carried through dedupe or the ceiling. Match blocks answer "not-held" before any `readCell`.
- **D-3 stands.**
  - Row AC10 says no step provokes 11 or 12.
  - Item 57 is the coverage-lost case.
  - The watch is the same blob as main's (ChecksOnly off Windows, as main's gates read it).
- **D-6 stands.** `SESSION_END_EVENT_QUEUE_BOUND: usize = 64`, and the event is sent with `self.events.try_send(...)`. The Table's route ends the session through App's `endSession`, which does not clear the map. The map clears on the event route.
- **D-7 stands.** `noticeText` returns the marked frame. App's status item shows the same text (`App.lateResult.test.tsx` asserts `.selection-ended` toBe `.feature-notice`).

## Check 6: the comments and the header sentence
The script is r-45-comments.mjs, rc=0, output r-46.
```js
// Each New comment of G-AC10 shell's sections 2.2 and 2.3, taken from the form's lines, found as whole consecutive lines in the head file.
import { readFileSync, writeFileSync } from "node:fs";
const [formPath, root, out] = process.argv.slice(2);
const form = readFileSync(formPath, "utf8").split("\n");
const lines = (a, b, strip) => form.slice(a - 1, b).map((l) => l.slice(strip));
const inline = (n) => { const m = form[n - 1].match(/`(\/\/[^`]*)`/); return m ? [m[1]] : ["(none)"]; };
const cases = [
  ["FeatureTab.tsx attribution line (2.2)", "frontends/shell/src/feature/FeatureTab.tsx", lines(173, 173, 0), false],
  ["values.ts NULL marker doc (2.2)", "frontends/shell/src/attributes/values.ts", lines(185, 185, 2), false],
  ["values.ts readCell comment (2.2)", "frontends/shell/src/attributes/values.ts", inline(187), true],
  ["decodeBatch.ts UnexpectedProjectionError doc (2.2)", "frontends/shell/src/canvas/decodeBatch.ts", lines(198, 199, 2), false],
  ["decodeBatch.ts copyAttributes comment (2.2)", "frontends/shell/src/canvas/decodeBatch.ts", inline(201), true],
  ["HoverReadoutView.tsx texts doc (2.2)", "frontends/shell/src/canvas/HoverReadoutView.tsx", lines(211, 211, 2), false],
  ["HoverReadoutView.tsx branch comment (2.2)", "frontends/shell/src/canvas/HoverReadoutView.tsx", lines(221, 225, 2), false],
  ["HoverReadoutView.test.tsx describe doc (2.3)", "frontends/shell/src/canvas/HoverReadoutView.test.tsx", lines(239, 242, 2), false],
];
const res = []; let fails = 0;
for (const [label, p, want, trimmed] of cases) {
  const file = readFileSync(`${root}/${p}`, "utf8").split("\n");
  const cmp = (l) => (trimmed ? l.trim() : l);
  let hits = 0;
  for (let i = 0; i + want.length <= file.length; i++) if (want.every((w, j) => cmp(file[i + j]) === w)) hits++;
  const ok = hits === 1; if (!ok) fails++;
  res.push(`${ok ? "PASS" : "FAIL"} ${label}: found ${hits} time(s); first line ${JSON.stringify(want[0])}`);
}
res.push(`RESULT ${fails === 0 ? "COMMENTS AS THE FORM" : "COMMENTS DIFFER (" + fails + ")"}`);
writeFileSync(out, res.join("\n") + "\n");
process.exitCode = fails ? 1 : 0;
```
```
PASS FeatureTab.tsx attribution line (2.2): found 1 time(s); first line " * `NO_COLUMN_PROJECTED_TEXT`, `NOT_HELD_TEXT`, the line `unprojectedLine` builds and `ENDED_BECAUSE`'s coverage-lost reason: the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4)."
PASS values.ts NULL marker doc (2.2): found 1 time(s); first line "/** The marker a NULL shows: the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4). */"
PASS values.ts readCell comment (2.2): found 1 time(s); first line "// The message: the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4)."
PASS decodeBatch.ts UnexpectedProjectionError doc (2.2): found 1 time(s); first line " * under the wrong name is a wrong value (SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md section 2.2 (c)). The text is the"
PASS decodeBatch.ts copyAttributes comment (2.2): found 1 time(s); first line "// The message: the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4)."
PASS HoverReadoutView.tsx texts doc (2.2): found 1 time(s); first line " * source-changed text equals the text this component has always rendered: its JSX lines trimmed and joined by one space. Its wording is the human's at P6; the coverage-lost one is the human's own wording at their sitting (AC10; approved with ADV-2026-12-06-14 item 4). */"
PASS HoverReadoutView.tsx branch comment (2.2): found 1 time(s); first line "  // The source-changed wording is the human's at P6 (§9: the two strings P3b adds join the P6"
PASS HoverReadoutView.test.tsx describe doc (2.3): found 1 time(s); first line " * The property is structural: whatever the operator reads, it is a refusal and it is never an id."
RESULT COMMENTS AS THE FORM
```
Each clause checked against the head:
- **The whose-words clauses.** Each is ADV-2026-12-15-07 item 20's text and no more.
- **"It states the shell's own fact only" (decodeBatch).** True. The message names the batch's lists and the view's request.
- **The HoverReadoutView branch comment.** True against `HoverReadoutView.test.tsx`:
  - "renders the refusal in the hover slot, and never a bare or standing id" asserts the class and no id;
  - the reason test asserts the two sentences differ, and asserts the coverage-lost sentence with `toBe` of New 11.
- **The test describe doc.** True. The source-changed sentence is compared only with `sessionEndedText("source-changed")` and `toContain("The source file changed")`, never as a literal. The reason test below asserts the coverage-lost sentence verbatim.
- **The header sentence of open point 1.** At the head it reads "Every string here still marked `[P6 placeholder]` is a P6 placeholder.", equal to Amendment 1 item 2. Its clause is true: each string in FeatureTab.tsx that holds the mark is a placeholder, and the sentence says nothing of the unmarked ones.
- **The attribution line.** True of the four constants, the coverage-lost reason included, which sits inside the marked frame (D-7).

## Check 7: §2.5's texts, with the ten News in place
I read them at the head (r-48, r-50, r-51).
- **Row AC2: true.** "A missing value shows the marker, not an empty cell" holds for "No value recorded". "A line under the values names the columns that are not shown (`d32`, …)" holds for "Fields not shown in this view: d32."
- **Row AC10: true.**
  - It names the strings by subject and by constant.
  - "its count of columns left out over the limit of 32" stays true of part (b).
  - "a session that ended because the source watch lost coverage of the file" states the cause, which stays true.
  - The constant names `UnexpectedProjectionError`, `HOVER_SESSION_COVERAGE_LOST_TEXT` and `ENDED_BECAUSE` still exist.
- **Row AC12: true.** It is wording 5's subject, which this piece does not change.
- **KNOWN-LIMITATIONS item 51: true.** "Inspecting a feature of such a batch shows that its attributes are not held" is true of New 2. Its last sentence is clause 2's ground.
- **KNOWN-LIMITATIONS item 57: true.** It holds no AC10 string, and its code is unchanged.
- **The e2e README attributes entry: true.** "a NULL `zone` shows the marker; the not-projected line names `d32`" holds for New 4 and part (a).

No sentence becomes untrue, so nothing goes to the advisor from this check.

## Check 8: the mutations' record against the worker's logs
The worker's logs are in D:/wt-data/gac10twin-build-1217/w (r-53). I read the script mutate.mjs whole, w-10-M-1.log whole, and the key lines of the other nine logs (r-54).
- Each log's first line is `M-n: commit c301f183bdee3e01f4e51cc6cd788f16c5da1735`, which is the build commit that §4.3 names.
- In each log the sha256 before equals the sha256 after, with "RESTORED", and the vitest exit is 1. The file sha256 values in the logs equal my `git show HEAD:… | sha256sum` (r-55): FeatureTab.tsx 61bb54e8…, values.ts 0b2baa1e…, decodeBatch.ts 807ad43e…, HoverReadoutView.tsx 08902b2b….

Whole lines from the logs (assertion-location lines omitted):
```
M-1: commit c301f183bdee3e01f4e51cc6cd788f16c5da1735
 FAIL  src/feature/FeatureTab.test.tsx > FeatureTab > PA-R1: shows every projected column in declared order, the NULL marker, the not-projected line, and the not-held and no-column states
AssertionError: expected '[P6 placeholder] No attribute column …' to be 'No attribute fields are shown for thi…' // Object.is equality
M-1: src/feature/FeatureTab.tsx sha256 after  61bb54e8978aa2c496743ae19fac57bde02a856d1cbc9d7242954e00940fb544 RESTORED
AssertionError: expected '[P6 placeholder] Attributes are not h…' to be 'This feature’s attributes aren’t avai…' // Object.is equality
AssertionError: part (b) alone: expected null to be 'Additional fields left out: 1. The ma…' // Object.is equality
 FAIL  src/table/TableTab.test.tsx > PC-R1: hidden, no stream; shown, one; a filter change supersedes; a collapse cancels > the rows come from the stream's decoded batches, NULLs show their marker, and the second and third scopes list the selection
AssertionError: expected [ '1', 'north', '2', …(1) ] to deeply equal [ '1', 'north', '2', …(1) ]
AssertionError: expected '[P6 placeholder] Attributes' to be 'Attributes' // Object.is equality
 FAIL  src/canvas/decodeBatch.test.ts > decodeBatch: the projected attribute columns (PA-U3) > PA-U3: reads the columns after geometry in declared order, co-indexed with ids, off a copy; a mismatch is refused by name
AssertionError: the whole message, verbatim: expected '[P6 placeholder] batch schema names a…' to be 'Cannot read this batch safely. Its at…' // Object.is equality
 FAIL  src/canvas/decodeBatch.test.ts > decodeBatch: the projected attribute columns (PA-U3) > PA-U3b: a projected column of a type the shell does not read is refused with its name and its type
AssertionError: the whole message, verbatim: expected '[P6 placeholder] attribute column "h"…' to be 'Cannot read attribute field "h": the …' // Object.is equality
 FAIL  src/attributes/values.test.ts > readRow and displayValue (SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md section 2.2 (c)) > readRow refuses a value of a type it does not read, naming the type
AssertionError: the whole message, verbatim: expected '[P6 placeholder] attribute column of …' to be 'Cannot read this attribute value: the…' // Object.is equality
 FAIL  src/canvas/HoverReadoutView.test.tsx > HoverReadoutView, boundary 4's session-ended refusal > a session-ended readout names its reason: coverage-lost and source-changed each their own sentence, no id in either
AssertionError: the coverage-lost readout verbatim: expected '[P6 placeholder] The source watch los…' to be 'The app could no longer monitor the s…' // Object.is equality
 FAIL  src/feature/FeatureTab.test.tsx > FeatureTab > the notice and the last-click line name each end reason in their own words
AssertionError: the coverage-lost last-click line verbatim: expected '[P6 placeholder] The source watch los…' to be 'The app could no longer monitor the s…' // Object.is equality
 FAIL  src/App.lateResult.test.tsx > App: a late old-generation viewport outcome, after a reopen, through the real product wiring (N8) -- baseline arm > a session ended by the real dataset_session_ended route for coverage-lost names coverage-lost in the hover readout, the notice, the status bar item and the last click
AssertionError: the notice verbatim: expected '[P6 placeholder] The selection ended:…' to contain 'the app could no longer monitor the s…'
AssertionError: the coverage-lost notice: expected '[P6 placeholder] The selection ended:…' to be '[P6 placeholder] The selection ended:…' // Object.is equality
```
**The failing tests are the ones §4.3 predicts:**
- M-1, M-2, M-3 and M-7 fail in PA-R1, each at its own assertion. I counted the head test file's hunk lines: the no-column, not-held, part-(b)-alone and aria-label lines.
- M-4 fails in the TableTab test named.
- M-8 fails in PA-U3.
- M-9 fails in PA-U3b.
- M-10 fails in the readRow test.
- M-11 fails in both tests named.
- M-12 fails in both tests named.

**The report's quotes.** I searched each assertion text the report quotes, byte for byte, in the log it names (r-56-quotes.mjs, rc=0, output r-57). All were found.
```js
// The worker report's quoted assertion texts, each searched byte for byte in the log the report names; and New 1's sha256 from block iii.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const [W, block, out] = process.argv.slice(2);
const Q = [
  ["w-10-M-1.log", "AssertionError: expected '[P6 placeholder] No attribute column …' to be 'No attribute fields are shown for thi…'"],
  ["w-11-M-2.log", "expected '[P6 placeholder] Attributes are not h…' to be 'This feature’s attributes aren’t avai…'"],
  ["w-12-M-3.log", "part (b) alone: expected null to be 'Additional fields left out: 1. The ma…'"],
  ["w-13-M-4.log", "expected [ '1', 'north', '2', …(1) ] to deeply equal [ '1', 'north', '2', …(1) ]"],
  ["w-14-M-7.log", "expected '[P6 placeholder] Attributes' to be 'Attributes'"],
  ["w-15-M-8.log", "the whole message, verbatim: expected '[P6 placeholder] batch schema names a…' to be 'Cannot read this batch safely. Its at…'"],
  ["w-16-M-9.log", "expected '[P6 placeholder] attribute column \"h\"…' to be 'Cannot read attribute field \"h\": the …'"],
  ["w-17-M-10.log", "expected '[P6 placeholder] attribute column of …' to be 'Cannot read this attribute value: the…'"],
  ["w-18-M-11.log", "the coverage-lost readout verbatim"],
  ["w-18-M-11.log", "the coverage-lost last-click line verbatim"],
  ["w-19-M-12.log", "the notice verbatim: expected '[P6 placeholder] The selection ended:…' to contain 'the app could no longer monitor the s…'"],
  ["w-19-M-12.log", "the coverage-lost notice"],
];
const res = []; let fails = 0;
for (const [log, q] of Q) { const t = readFileSync(`${W}/${log}`, "utf8"); const n = t.split(q).length - 1; if (n < 1) fails++; res.push(`${n >= 1 ? "FOUND" : "MISSING"} x${n} ${log}: ${q}`); }
const n1 = readFileSync(block, "utf8").split("\n")[57].match(/`([^`]*)`/)[1];
res.push(`New 1 sha256 (from block iii) ${createHash("sha256").update(n1, "utf8").digest("hex")}`);
for (const k of [1, 2, 3, 4, 7, 8, 9, 10, 11, 12]) { const b = readFileSync(`${W}/new-${k}.txt`); res.push(`worker new-${k}.txt ${b.length} bytes sha256 ${createHash("sha256").update(b).digest("hex")}`); }
res.push(fails ? `RESULT MISSING ${fails}` : "RESULT ALL FOUND");
writeFileSync(out, res.join("\n") + "\n");
process.exitCode = fails ? 1 : 0;
```
```
New 1 sha256 (from block iii) 79460c43978b8f28e4e835c091bedb6c7a0ea9d4a782747e2dbaca4bdfa8e753
worker new-1.txt 47 bytes sha256 79460c43978b8f28e4e835c091bedb6c7a0ea9d4a782747e2dbaca4bdfa8e753
RESULT ALL FOUND
```
**The worker's other logs** (r-58, r-59; last lines and exit codes):
```
=== w-03-build0 (last 4 lines)
[32m✓ built in 6.32s[39m
rc=0
=== w-20-build-head (last 4 lines)
[32m✓ built in 5.71s[39m
rc=0
=== w-21-verify (last 4 lines)
ℹ duration_ms 25.5733
rc=0
=== w-22-step4b (last 4 lines)
STEP4 PASS
rc=0
=== w-23-cites (last 4 lines)
verify:cites PASS — every rooted (in-tree) path:line reference across 3901 file(s) resolves. (267 loose reference(s) advised above.)
rc=0
202: Test Files  123 passed (123)
203:      Tests  1575 passed (1575)
```
- w-01 and w-02 (npm ci) end rc=0, and w-06-step4a ends STEP4 PASS rc=0.
- w-05-step3 holds the single line `wrote 34 edits in 13 files` and no rc line.
- PR 422's own commit list is `3aa61263d` alone (r-72), as the report says.
- Mutations as recorded: 10 of 10.

## Check 9: the three rules
I compared lines 343 to 345 of the twin form with lines 20 to 22 of the filed message by `cmp` (rc=0). Both have sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9, which equals Amendment 1 item 11's value.

The piece touches none of the three rules, and keeps each:
- The 116 changed lines are string literals, their comments, test literals and assertions, and the `float16` kind in a test utility.
- No button, operation, record count, scroll handling, control, tool, camera or fit code changes.
- Wording 7 changes the label text only. Wording 11's clearing code (`endCandidateSession`, `clearResidency`) is untouched.

Amendment 1 item 11's three claims hold at the head.

## Check 10: posture (ADV-2026-11-29-06)
Posture (a) What docs/09 covers: changes nothing. No grant, capability, approval, audit, network, credential or listening-socket path changes, and messages 8 and 9 carry the same values the Olds carried. This agrees with the form's §9 (a).
Posture (b) How the data plane admits a consumer (ADR-019, Proposed; ADR-020, Accepted): changes nothing. No admission code, origin, token or wire schema changes. Message 9 reaches the Table as the detail of the existing client-local `SinkPoisoned` terminal. This agrees with the form's §9 (b).
Posture (c) What the page may call: changes nothing. No path under `frontends/shell/src-tauri/` is touched, so `commands.rs` and `capabilities/` are unchanged. This agrees with the form's §9 (c).
Posture (d) The change reaches no integration binary. No `.rs` or Cargo file changes. The shell crate's one integration test, `src-tauri/tests/sole_caller_scan.rs`, uses `std` only and scans `src-tauri/src`'s Rust sources. The built page, which `generate_context!` embeds in the app, changes, as the form's §9 says.

## Findings
### Correctness
None.

### Evidence
None blocking. One disclosure:
- For clauses 11 and 12 and for D-6, I read kernel symbols at the head by narrow `git grep` and one `git show | sed` slice, outside the brief's listed folders, because the kernel blobs differ from main's.
- The engine's `watch.rs` I signed by blob identity with main before PR 422 (b04ff4e0…), not by reading it. Main's gates read that blob.

### Architecture
None.

### Documentation (each must be fixed before the merge)
These are all in the worker's report on main at c943ade8, not in the branch. Under the record cap, each fix is a reference, not prose.
- **N1. Retyped hashes.**
  - The report's Step 2 section carries two wrong sha256 values for new-1.txt: one ending `…c7a0ea9f52f…`, cut short, and `79460c43…6c7a0ea9f4a782747e2dbaca4bdfa8e753`.
  - The worker's log w-04-step2.log and my own recomputation from block iii both give 79460c43978b8f28e4e835c091bedb6c7a0ea9d4a782747e2dbaca4bdfa8e753.
  - The section is introduced as "Hash values, byte-copied from w-04-step2.log", while its own lines disclaim it.
  - Fix: an appended correction that names w-04-step2.log as the hashes' source by reference and withdraws the retyped values.
- **N2. The comparison count.** The report says "byte check 25 literal comparisons". w-06-step4a.log holds 26 "equals its New" lines (r-60).
- **N3. The step 3 log.** The report says step 3 ran "check mode first, then write; log w-05-step3.log". That log holds only "wrote 34 edits in 13 files", so the check-mode result is not in it. The result itself is proven by step 4's "with each change put back, equals the base byte for byte" (w-06 and w-22) and by my check 3.

ADV-2026-12-17-53:
- Item 5: the branch's base equals the local `origin/release/v0.2` (1f83f811), so no path of the form has changed on the branch since the cut, as read without a fetch. The advisor re-reads this at the merge check.
- Item 6 does not apply, because the piece adds no KNOWN-LIMITATIONS item.

I propose no words for any of the ten News. No byte was found different, and no clause went unsigned.

## Files read
- **At c943ade8, by `git show`:**
  - the twin form, whole (r-03);
  - G-AC10 shell's form, whole (r-04);
  - the span check, whole (r-05);
  - block iii, whole file to r-06, lines 50 to 84 read;
  - ADV-2026-12-15-07 (r-08), ADV-2026-12-17-32 (r-09), ADV-2026-12-17-39 (r-010) and ADV-2026-12-17-53 (r-011), each whole;
  - the human's design message, whole (r-012);
  - the worker report, whole (r-52).
- **PR 422's diff and numstat** (r-14, r-15).
- **The twin's diff, stat and log** (r-13, r-16, r-17).
- **At the head (working tree):**
  - `feature/FeatureTab.tsx` and `attributes/values.ts`, whole;
  - `canvas/decodeBatch.ts`, lines 70 to 245;
  - `attributes/projection.ts`, whole;
  - `canvas/limits.ts`, lines 70 to 100;
  - `canvas/tileResidentSet.ts`, lines 220 to 268;
  - `canvas/clickPick.ts`, lines 40 to 60;
  - `workspace/workspaceState.ts`, lines 55 to 64;
  - `table/TableTab.tsx`, lines 45 to 60 and the grep;
  - `table/tableSource.ts`, the grep;
  - `streaming/adapterWs.ts`, lines 60 to 80 and 125 to 140;
  - `streaming/formatTerminalRefusal.ts`, lines 1 to 60;
  - `App.tsx`, lines 670 to 790 and the greps;
  - `streaming/liveTicketSet.ts`, lines 50 to 95;
  - `residency/candidateArmSession.ts`, lines 1095 to 1125 and the grep;
  - `streaming/tileViewportStreamManager.ts`, lines 745 to 780;
  - `streaming/viewportStreamManager.ts`, lines 428 to 452;
  - `skp/events.ts` and `skp/types.ts`, the greps;
  - `canvas/HoverReadoutView.test.tsx`, lines 100 to 200.
- **The engine and the kernel:**
  - `engine/src/attributes.rs`, `admit_attribute_type`, at the head and at e6f0d361;
  - `kernel/src/skp.rs`, the grep and the watch sink's latch arms;
  - `kernel/src/lib.rs`, the grep;
  - `Cargo.lock`, the duckdb entry at both commits.
- **The walkthrough's rows AC2, AC10 and AC12; KNOWN-LIMITATIONS items 51 and 57; the e2e README attributes entry** (with items 52 to 55 shown by the same page read).
- **The constitution:** docs/09, whole, and ADR-019 and ADR-020, their Status lines and Contexts.
- **The shell's integration test:** `frontends/shell/src-tauri/tests/sole_caller_scan.rs`, its header and greps, with Cargo.toml and tauri.conf.json greps.
- **The worker's folder:**
  - mutate.mjs and w-10-M-1.log, whole;
  - w-11 to w-19, the key lines;
  - w-01, w-02, w-03, w-05, w-06, w-20, w-21, w-22 and w-23, their last lines and greps;
  - w-04-step2.log, the new-1 line;
  - new-1.txt to new-12.txt, hashed.
- **Blob and stat comparisons:** r-27, r-35, r-70, r-72.

REPORT PATH: state/consults/gates/2026-12-17-strings-g-ac10-shell-wordings-twin-on-release-v0-2-build-reviewer.md

No call was refused.
