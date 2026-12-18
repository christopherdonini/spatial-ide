VERDICT: PASS WITH NOTES — main @ c4b8c0d23bc4fdee52d3e23e2cec80aa84f9bda4 (the form; code read at release/v0.2 @ 270ab47fa7e4cfcdcb601b8c129267860263a945) — the strings 3 and 19 twin form at c4b8c0d2; draft part equal yes; answers carry the ruling yes; facts 3 of 3 confirmed; News equal to the approved drafts and to main yes; Olds found 4 of 4; clauses hold 27 of 27; named tests exist 5 of 5; mutations would fail as planned 4 of 4; ceiling within 30 over 1; span clean; rules equal, untouched; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Commits used below: F = c4b8c0d23bc4fdee52d3e23e2cec80aa84f9bda4, Z = 6f584914ae7eb6e73a1ed08eccb5011d5be2079d, V = 270ab47fa7e4cfcdcb601b8c129267860263a945, M = f579d2462419c5809cfb867bb453b134ba190b09, P = 6f6e31f794c920c47f2f284cb206ab6ce0619892. Every file was read as a git object through `git -C D:/wt/read-main-1218r show <commit>:<path>` and saved into D:/wt-data/s319twin-formgate-1218/r (r-01 to r-74). Nothing else was written anywhere.

## Check 1. The draft part is the draft's

Command: `node D:/wt-data/s319twin-formgate-1218/r/r-23-check1.mjs <r-01-form.md> <r-02-draft.md> > r-24-check1.log`. Exit code 0.

```js
// Check 1: the form's draft part equals the draft's sections 1 to 9, byte for byte. Reads only.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const [formPath, draftPath] = process.argv.slice(2);
const form = readFileSync(formPath);
const draft = readFileSync(draftPath);
for (const [n, b] of [["form", form], ["draft", draft]]) {
  if (b.includes(13)) { console.log(n + ": holds a CR byte"); process.exit(2); }
}
const fl = new TextDecoder("utf-8", { fatal: true }).decode(form).split("\n");
const dl = new TextDecoder("utf-8", { fatal: true }).decode(draft).split("\n");
const h1 = "## The architect's draft, sections 1 to 9 (byte for byte)";
const h2 = "## The three rules (ADV-2026-12-17-39 item 4), byte-copied";
const i1 = fl.indexOf(h1), i2 = fl.indexOf(h2);
const c1 = fl.filter((l) => l === h1).length, c2 = fl.filter((l) => l === h2).length;
console.log("form heading 1 at index", i1, "count", c1, "; heading 2 at index", i2, "count", c2);
if (c1 !== 1 || c2 !== 1 || fl[i1 + 1] !== "" || fl[i2 - 1] !== "") { console.log("form anchors not as expected"); process.exit(3); }
const formPart = fl.slice(i1 + 2, i2 - 1).join("\n") + "\n";
const s = dl.findIndex((l) => l.startsWith("Drafted at release/v0.2 270ab47fa7e4cfcdcb601b8c129267860263a945"));
const sc = dl.filter((l) => l.startsWith("Drafted at release/v0.2 270ab47fa7e4cfcdcb601b8c129267860263a945")).length;
const e = dl.indexOf("# Files read");
const ec = dl.filter((l) => l === "# Files read").length;
console.log("draft start index", s, "count", sc, "; end index", e, "count", ec);
if (sc !== 1 || ec !== 1) { console.log("draft anchors not as expected"); process.exit(4); }
let end = e;
while (end > s && dl[end - 1] === "") end--;
const draftPart = dl.slice(s, end).join("\n") + "\n";
const fb = Buffer.from(formPart, "utf8"), db = Buffer.from(draftPart, "utf8");
const sha = (b) => createHash("sha256").update(b).digest("hex");
console.log("form part:  " + fb.length + " bytes, sha256 " + sha(fb));
console.log("draft part: " + db.length + " bytes, sha256 " + sha(db));
console.log(Buffer.compare(fb, db) === 0 ? "EQUAL" : "DIFFER");
process.exit(Buffer.compare(fb, db) === 0 ? 0 : 1);
```

```text
form heading 1 at index 4 count 1 ; heading 2 at index 329 count 1
draft start index 2 count 1 ; end index 325 count 1
form part:  25151 bytes, sha256 17770be0e9b3a7ef6b19f27d4197588e8c9e691ed7fa0b2b573cb54cd89d7ec8
draft part: 25151 bytes, sha256 17770be0e9b3a7ef6b19f27d4197588e8c9e691ed7fa0b2b573cb54cd89d7ec8
EQUAL
```

## Check 2. The answers carry the ruling

ADV-2026-12-18-14, item by item, against the form's section "As ruled by ADV-2026-12-18-14" (my paraphrase):
- Item 1 (the twin goes on; the branch's Old is stated; an untrue clause goes to the advisor) is answer 1. Carried.
- Item 2 (by script; the sizes and hashes of ADV-2026-12-18-02 item 2; comment lines from the fences; three lines equal to main's at the PR 446 merge; no net diff) is answer 2. Carried. See finding D1: the byte check does not compare its printed figures with item 2's.
- Item 3 (the comment and the header line in the architect's words; both build gates read their clauses, the one route and item 73 among them) is answer 3. Carried.
- Item 4 ((a); a note on the merge node) is answer 4. Carried. PLAN.yaml at F, node `v0-2-merged-into-main-after-the-tag`, holds "ADV-2026-12-18-14 item 4: main keeps its own comment over string 3 and its own header line of reopenNotices.ts."
- Item 5 (reviewer alone at the form gate; architect and reviewer at the build) is answer 5. Carried.
- Item 6 (D-2, no test; both build gates read case (ii)) is answer 6. Carried.
- Item 7 (no new lead; one ledger line) is answer 7. Carried.
- Item 8 (the span check after the form's commit, before its gate) is answer 9. Carried. Answer 9 says where it replaces the draft's timing.
- Item 9 (30 lines over the one file) is answer 10. Carried. Answer 10 adds that a second file stops the piece, which agrees with §7.
- Item 10 (the three twins share no file) is answer 11. Carried.
- Answer 8 (open point 8) and answer 12 (waiting, from ADV-2026-12-18-11 item 10) are additions. Neither departs from the ruling.

Departures: none.

Commands and outputs for the three facts:

`( git rev-parse M^1 M^2; git diff --numstat P M; git diff P M -- frontends/shell/src/project/reopenNotices.ts ) > r-18-PM.txt`. Exit code 0. Head of the output:
```text
== parents of M
6f6e31f794c920c47f2f284cb206ab6ce0619892
c4c2b9e132054d80cc94ca0b1eecb037833f645b
rc=0
== numstat P M
8	7	frontends/shell/src/project/reopenNotices.ts
rc=0
```
Fact 1 is confirmed: P is M's first parent, and the numstat names reopenNotices.ts alone.

`git diff --name-only 013e3679… 7789dc3b…` with a count, then a count of paths matching `^kernel/src/project/` or `reopenNotices.ts`, into r-19-wire.txt. Exit code 0.
```text
== wire twin paths
engine/src/attributes.rs
engine/tests/b1_projection_hostile_names.rs
kernel/src/skp.rs
kernel/tests/skp_projection.rs
protocol/skp/SKP-V0.md
protocol/skp/tests/data/v0-error-projection_column_duplicated.json
protocol/skp/tests/data/v0-error-projection_column_is_geometry.json
protocol/skp/tests/data/v0-error-projection_column_is_identity.json
protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json
protocol/skp/tests/data/v0-error-projection_column_unknown.json
protocol/skp/tests/data/v0-error-projection_empty_list.json
protocol/skp/tests/data/v0-error-projection_too_many_columns.json
protocol/skp/tests/data/v0-error-projection_type_not_admitted.json
rc=0
== count
13
== under kernel/src/project/ or reopenNotices
0
```
`git log -1 --format='%H %P' 7789dc3b…` (r-74), exit code 0:
```text
7789dc3b78f3eb0a1db6f340e566b3f547821476 013e36790825b61c89922756a2af1b6c7be674f3 53e454b6fd8165a74c01754b3bbc1ef0e84411d6
```
Fact 2 is confirmed. The 13 paths are the diff from PR 444's first parent to its merge. None is under kernel/src/project/, and none is reopenNotices.ts. Answer 8 names `--numstat` and I used `--name-only`; both give the same paths.

N2 twin: `git show F:governance/forms/frontends/STRINGS-N2-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md` (r-22), exit code 0, then grep. The relevant line:
```text
125:The twin's four files are `frontends/shell/src/feature/OpenDuringExportAsk.tsx`, `frontends/shell/src/App.selection.test.tsx`, `frontends/shell/MANUAL-WALKTHROUGH.md` and `KNOWN-LIMITATIONS.md`.
```
Fact 3 is confirmed: none of the four is reopenNotices.ts. Item 88, which the N2 twin adds to KNOWN-LIMITATIONS, does not touch items 71 or 73, which the new comment cites.

One listing command failed and was run again. `git ls-tree … | grep -i -e n2 -e twin` exited 134 because Git Bash's grep aborted. I ran it again case-sensitive, as `grep -e N2 -e TWIN`, and it exited 0. That was a tool fault, not a refusal.

## Check 3. The News

Command: `node r-25-check3.mjs r-13-draft3.md r-14-draft19.md r-16-reopenNotices-M.ts r-01-form.md r-15-reopenNotices-V.ts > r-26-check3.log`. Exit code 0.

```js
// Check 3: the News from the approved drafts; against main's literals at M; code points above U+007F;
// the form's fences for the header line and the doc comment; the three lines equal to main's. Reads only.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const [d3p, d19p, mainP, formP, vP] = process.argv.slice(2);
const dec = (p) => { const b = readFileSync(p); if (b.includes(13)) throw new Error(p + " holds CR"); return new TextDecoder("utf-8", { fatal: true }).decode(b); };
const sha = (s) => createHash("sha256").update(Buffer.from(s, "utf8")).digest("hex");
const size = (s) => Buffer.byteLength(s, "utf8");
const above = (s) => { const out = []; let i = 0; for (const ch of s) { const cp = ch.codePointAt(0); if (cp > 0x7f) out.push(i + ":U+" + cp.toString(16).toUpperCase().padStart(4, "0")); i++; } return out; };
let ok = true;
function takeNew(text, n) {
  const l = text.split("\n");
  const head = "2. **String " + n + " becomes:**";
  const idx = l.map((x, i) => [x, i]).filter(([x]) => x === head).map(([, i]) => i);
  if (idx.length !== 1) throw new Error("string " + n + ": heading count " + idx.length);
  const i = idx[0];
  if (l[i + 1] !== "") throw new Error("no empty line after heading");
  if (!/^   [^ ]/.test(l[i + 2])) throw new Error("indent not three spaces");
  if (l[i + 3] !== "") throw new Error("no empty line after New");
  return l[i + 2].slice(3);
}
const new3 = takeNew(dec(d3p), 3), new19 = takeNew(dec(d19p), 19);
const want = { 3: [169, "7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5"], 19: [181, "fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6"] };
for (const [n, s] of [[3, new3], [19, new19]]) {
  const m = size(s) === want[n][0] && sha(s) === want[n][1];
  if (!m) ok = false;
  console.log("New " + n + ": " + size(s) + " bytes, sha256 " + sha(s) + "; against ADV-2026-12-18-02 item 2: " + (m ? "equal" : "DIFFER"));
  console.log("New " + n + " code points above U+007F: " + (above(s).length ? above(s).join(" ") : "none"));
  const shape = !s.includes('"') && !s.includes("\\") && s.split(n === 3 ? "{parts}" : "{members}").length === 2 && (n !== 3 || s.endsWith("{parts}"));
  if (!shape) ok = false;
  console.log("New " + n + " shape (no quote or backslash, placeholder once, {parts} at the end for 3): " + (shape ? "holds" : "FAILS"));
}
function literal(text, name) {
  const lines = text.split("\n").filter((x) => x.startsWith("const " + name + " = "));
  if (lines.length !== 1) throw new Error(name + " lines " + lines.length);
  const m = /^const [A-Z_]+ = ("(?:[^"\\]|\\.)*");$/.exec(lines[0]);
  if (!m) throw new Error(name + " shape");
  return [lines[0], JSON.parse(m[1])];
}
const mainT = dec(mainP);
const [m3line, m3] = literal(mainT, "RELINKED_FILE"), [m19line, m19] = literal(mainT, "WORKSPACE_TEXT");
console.log("main's RELINKED_FILE literal at M equals New 3: " + (m3 === new3));
console.log("main's WORKSPACE_TEXT literal at M equals New 19: " + (m19 === new19));
if (m3 !== new3 || m19 !== new19) ok = false;
// the three lines the form says equal main's
const mainLines = mainT.split("\n");
const wdoc = mainLines.filter((x) => x.startsWith("/** W-TEXT: "));
console.log("main's W-TEXT doc lines at M: " + wdoc.length + "; sha256 " + (wdoc.length === 1 ? sha(wdoc[0]) : "-") + "; code points above U+007F: " + (wdoc.length === 1 ? (above(wdoc[0]).join(" ") || "none") : "-"));
console.log("main's RELINKED_FILE line sha256 " + sha(m3line) + "; WORKSPACE_TEXT line sha256 " + sha(m19line));
// the form's fences, section 2.2 items 3 and 5
const fl = dec(formP).split("\n");
function fencesAfter(startMarker) {
  const i = fl.indexOf(startMarker);
  if (i < 0) throw new Error("marker not found: " + startMarker);
  return i;
}
const i3 = fl.findIndex((x) => x.startsWith("3. **A new doc comment over `RELINKED_FILE`.**"));
const i5 = fl.findIndex((x) => x.startsWith("5. **The header line.**"));
console.log("form item 3 at index " + i3 + "; item 5 at index " + i5);
function fenceAt(from) { let a = fl.indexOf("````text", from); let b = fl.indexOf("````", a + 1); return [fl.slice(a + 1, b), b + 1]; }
const [doc, ] = fenceAt(i3);
const [hOld, after] = fenceAt(i5);
const [hNew, ] = fenceAt(after);
console.log("doc comment fence lines: " + doc.length);
doc.forEach((x, k) => console.log("  doc " + (k + 1) + ": " + size(x) + " B, sha256 " + sha(x) + ", above U+007F: " + (above(x).join(" ") || "none")));
console.log("header Old fence lines: " + hOld.length + "; header New fence lines: " + hNew.length);
console.log("  header Old: " + size(hOld[0]) + " B, sha256 " + sha(hOld[0]) + ", above U+007F: " + (above(hOld[0]).join(" ") || "none"));
console.log("  header New: " + size(hNew[0]) + " B, sha256 " + sha(hNew[0]) + ", above U+007F: " + (above(hNew[0]).join(" ") || "none"));
// shape of the doc comment lines
const docShape = doc[0] === "/**" && doc[doc.length - 1] === " */" && doc.slice(1, -1).every((x) => x.startsWith(" * "));
console.log("doc comment shape (/**, lines starting ' * ', ' */'): " + (docShape ? "holds" : "FAILS"));
if (!docShape) ok = false;
// header Old found once at V
const vl = dec(vP).split("\n");
console.log("header Old whole lines at V: " + vl.filter((x) => x === hOld[0]).length);
const newIsOldPlus = hNew[0] === hOld[0].replace(" Every other text", " S12's words are named in its own doc comment, and W-TEXT's in its own. Every other text");
console.log("header New is header Old with one clause inserted before ' Every other text': " + newIsOldPlus);
console.log("longest doc line bytes: " + Math.max(...doc.map(size)) + "; header New bytes: " + size(hNew[0]));
console.log(ok ? "CHECK 3 OK" : "CHECK 3 FAIL");
process.exit(ok ? 0 : 1);
```

```text
New 3: 169 bytes, sha256 7d6514b23c990e920b92f216068538a395fa89b4768f58f5c1d856ba09eaedb5; against ADV-2026-12-18-02 item 2: equal
New 3 code points above U+007F: none
New 3 shape (no quote or backslash, placeholder once, {parts} at the end for 3): holds
New 19: 181 bytes, sha256 fdad4682a7bc61420b3f37f3b7bab86e77fa266e6b387f94c980d5268892fdf6; against ADV-2026-12-18-02 item 2: equal
New 19 code points above U+007F: none
New 19 shape (no quote or backslash, placeholder once, {parts} at the end for 3): holds
main's RELINKED_FILE literal at M equals New 3: true
main's WORKSPACE_TEXT literal at M equals New 19: true
main's W-TEXT doc lines at M: 1; sha256 44f2cf6e8443def2cb12605e1e4d8f7dafdc2cb81a763c343a872c2e2023c379; code points above U+007F: none
main's RELINKED_FILE line sha256 a68b52e0914e6f2c827f9f3368d5d3672f94e5d98a1f1caf4d2efde41736d6a8; WORKSPACE_TEXT line sha256 418f66508b38e27ff99be04a684ef5b8fe08690c39d8c1837b5905d04758e2a7
form item 3 at index 162; item 5 at index 186
doc comment fence lines: 7
  doc 1: 3 B, sha256 8d64a30d9de151b649006a1d9871037ac5649ab6162ea5d7fd77c54fed07b155, above U+007F: none
  doc 2: 158 B, sha256 28bfb7754013d60e42f9f1ebd286dc243cbd3f482cc32f05d76ece66d5964a4b, above U+007F: none
  doc 3: 154 B, sha256 41c08380815aef2e9b7589775b6865dea304c5feec4195b7f4262d3c57e77abc, above U+007F: none
  doc 4: 159 B, sha256 8b8997c093443771b96c795729139ec30464d6347a5f6fb7ce4157adb6384516, above U+007F: none
  doc 5: 159 B, sha256 7f1238edafd9526af394a45b62f4d9a47c946a8be32f7b7dd3d73d996f13f0c2, above U+007F: none
  doc 6: 143 B, sha256 dd5880d2acd48a41d86cb99e5804b08696bc0e296a24e6f96521438b04d15055, above U+007F: none
  doc 7: 3 B, sha256 533a9f1155720e5ec0eeca021f8c261af4cac8d334f12b856f2c8f3941a2c611, above U+007F: none
header Old fence lines: 1; header New fence lines: 1
  header Old: 145 B, sha256 2c6be2918b0f70af8bd0dcca9c4933105e36c466aa364d10b3bb60e2d7725e6a, above U+007F: none
  header New: 216 B, sha256 12a003f27e905bf8af8b3d692f7765f7ddc4ebe5e277176d509a9e3a394366ed, above U+007F: none
doc comment shape (/**, lines starting ' * ', ' */'): holds
header Old whole lines at V: 1
header New is header Old with one clause inserted before ' Every other text': true
longest doc line bytes: 159; header New bytes: 216
CHECK 3 OK
```

The form's New fence lines (form lines 26 and 41) against M: `grep -c -x -F` (r-73), exit code 0.
```text
form line 26 whole-line count at M: 1
form line 41 whole-line count at M: 1
```
No byte of the human's approved Newews differs: no code point above U+007F, and the apostrophe in "file's" is U+0027.

## Check 4. Each Old on the branch

Command: `node r-27-check4.mjs r-01-form.md r-15-reopenNotices-V.ts r-17-reopenNotices-P.ts > r-28-check4.log`. Exit code 0.

```js
// Check 4: each Old of the form found whole and once at V; string 3's Old at V against main's at P. Reads only.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const [formP, vP, pP] = process.argv.slice(2);
const dec = (p) => new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(p));
const sha = (s) => createHash("sha256").update(Buffer.from(s, "utf8")).digest("hex");
const fl = dec(formP).split("\n"), vl = dec(vP).split("\n"), pl = dec(pP).split("\n");
function fenceAfter(pred) { const i = fl.findIndex(pred); const a = fl.indexOf("````text", i); const b = fl.indexOf("````", a + 1); return fl.slice(a + 1, b); }
const olds = [
  ["string 3 Old on the branch (section 1)", fenceAfter((x) => x.startsWith("- Old on the branch, verbatim from the branch's file:"))],
  ["main's string 3 Old before PR 446 (section 1)", fenceAfter((x) => x.startsWith("- Main's Old before PR 446, verbatim"))],
  ["string 19 Old on the branch (section 1)", fenceAfter((x, i) => x.startsWith("- Old on the branch, verbatim from the branch's file:") && i > fl.findIndex((y) => y.startsWith("**String 19: W-TEXT")))],
  ["header Old (section 2.2 item 5)", fenceAfter((x) => x.startsWith("5. **The header line.** Old, verbatim"))],
];
const pW = pl.filter((x) => x.startsWith("/** W-TEXT: "));
olds.push(["W-TEXT doc '-' line, read at P (section 2.2 item 4)", pW]);
let found = 0, total = 0;
for (const [name, lines] of olds) {
  if (lines.length !== 1) { console.log(name + ": fence holds " + lines.length + " lines"); continue; }
  const atV = vl.filter((x) => x === lines[0]).length, atP = pl.filter((x) => x === lines[0]).length;
  console.log(name + ": " + Buffer.byteLength(lines[0]) + " B, sha256 " + sha(lines[0]) + "; whole lines at V " + atV + "; at P " + atP);
  if (!name.startsWith("main's")) { total++; if (atV === 1) found++; }
}
console.log("Olds of the branch found whole and once at V: " + found + " of " + total);
// string 3: branch Old against main's Old at P
const v3 = vl.find((x) => x.startsWith("const RELINKED_FILE = ")), p3 = pl.find((x) => x.startsWith("const RELINKED_FILE = "));
const lit = (x) => JSON.parse(x.slice(x.indexOf('"'), -1));
const a = lit(v3), b = lit(p3);
let k = 0; while (k < a.length && a[k] === b[k]) k++;
console.log("string 3 Old at V equals at P: " + (a === b) + "; common prefix " + k + " chars: " + JSON.stringify(a.slice(0, k)));
console.log("  V's rest: " + JSON.stringify(a.slice(k)));
console.log("  P's rest: " + JSON.stringify(b.slice(k)));
// string 19 Old at V against P
const v19 = vl.find((x) => x.startsWith("const WORKSPACE_TEXT = ")), p19 = pl.find((x) => x.startsWith("const WORKSPACE_TEXT = "));
console.log("string 19 Old line at V equals P's: " + (v19 === p19));
// doc comment over RELINKED_FILE at V: the line before the declaration
const iv = vl.indexOf(v3);
console.log("line before RELINKED_FILE at V: " + JSON.stringify(vl[iv - 1]));
console.log("lines of V starting with '/**' between CHANGED_FILE and RELINKED_FILE: " + vl.slice(vl.findIndex((x) => x.startsWith("const CHANGED_FILE")), iv).filter((x) => x.startsWith("/**")).length);
process.exit(found === total ? 0 : 1);
```

```text
string 3 Old on the branch (section 1): 178 B, sha256 f9a7ef3e5ad46a65d6f033b1bbc6e93af91d67d15261e41f625309ec4dd89f36; whole lines at V 1; at P 0
main's string 3 Old before PR 446 (section 1): 205 B, sha256 f3a0189cf5ed024cb593087cd7dd9e50228755e5412f1ea7aef4dfc508a90865; whole lines at V 0; at P 1
string 19 Old on the branch (section 1): 194 B, sha256 c602922fea230dd33bf44350b46d8ffd78043f77cfc8a9c36962a6857a12fd8c; whole lines at V 1; at P 1
header Old (section 2.2 item 5): 145 B, sha256 2c6be2918b0f70af8bd0dcca9c4933105e36c466aa364d10b3bb60e2d7725e6a; whole lines at V 1; at P 0
W-TEXT doc '-' line, read at P (section 2.2 item 4): 166 B, sha256 027a6992ccbda8d1e77444a08f6b4e7f97c109498ffdcfd05ff3d78efd2e5994; whole lines at V 1; at P 1
Olds of the branch found whole and once at V: 4 of 4
string 3 Old at V equals at P: false; common prefix 84 chars: "The file you chose differs from what the project recorded when it was saved.{parts} "
  V's rest: "On this machine the project now finds its data at the file you chose."
  P's rest: "The project was opened on the file you chose, and it records that file's place when you save it."
line before RELINKED_FILE at V: "const CHANGED_FILE = \"The project opened with the current data. The data differs from what the project recorded when it was saved.{parts}\";"
lines of V starting with '/**' between CHANGED_FILE and RELINKED_FILE: 0
```

The difference, named: string 3's first sentence and `{parts}` are the same on the branch and at P. The second sentence differs. The branch has "On this machine the project now finds its data at the file you chose." P has "The project was opened on the file you chose, and it records that file's place when you save it." The branch also has no doc comment over `RELINKED_FILE`, which the form's §2.2 item 3 already says.

## Check 5. The clauses on the branch

I read these at V by symbol: `reopenApply`, `admitProject`, `hiddenTextMembers` (openProject.ts); `HIDDEN`, `holdsHiddenText` (shownText.ts); `handleRelink`, `reopenPath`, `handleProjectPick`, the question's buttons, the not_found and refused renders (AdmissionPanel.tsx); `commitFilterChange`, `handleReopened`, `endSession`, `reportViewportOutcome`, `activeFilter` (App.tsx); `endSessionForDataset`, `handleSessionEnded`; `endGeneration` (workspaceState.ts); `endViewGeneration` (viewTransitions.ts); `combineClauses` (filterClauses.ts); `readStyleDocument`, `matchOf`, `literalOf` (style/document.ts); the Applied line (FilterPanel.tsx); `Projects::save`, `SaveFailure`, `Projects::open_project`, `opened_of`, `data_at` (kernel/src/project/mod.rs); `combine`, `text`, `workspace`, `filter`, `clauses` (kernel/src/project/file.rs); KNOWN-LIMITATIONS items 62, 71 and 73. I also ran a git grep for every `relink` in the shell's product src at V (r-36). The only place a non-null relink starts is `handleRelink`. It is reached from the not_found button, and from the instrumented-only `e2eRelinkFile` hook, which also requires not_found. The question's two buttons only carry the relink on. A second grep (r-66) found no other relink or pickFile route.

String 3, New:
1. "The project opened with the file you chose" holds. `reopenApply` gives S12 only when `relinked` is set. `relinked` is `relink !== null` in `admitProject`. `open_project` takes `path = relink` before `data_at`, both with and without a copy answer.
2. "and it records that file's place when you save it" holds. `Projects::save` runs `judge(&reference, ds.path(), &folder)`, writes `judged.reference` into project.spatial, and writes locations.json from `ds.path()`. The open also writes locations.json after a relink, which the clause does not deny. D-1 is carried: `SaveFailure::LineageNotKept` is returned before any write.
3. "That file differs from what the project recorded when it was saved" holds. S12 is shown only when `check.observed` or `check.admission` is non-empty, and `check = file.dataset.check(&ds)` runs on the dataset opened from the chosen path.
4. `{parts}` holds: once, at the end. In the check-6 stand-in, the T-6 split gives four sentences and the test stays green.

String 19, New:
5. "Saved text in {members} contains invisible characters or characters that change the direction of text" holds. A member is pushed only when `holdsHiddenText` (`HIDDEN.test`) matches. `HIDDEN` is Cc plus the 12 Bidi_Control characters.
6. "The text was not changed" holds, case by case:
   - (i) `handleReopened` sets `activeFilterRef` to `combineClauses(clauses)`. That is the same rule as the kernel's `combine`, and `workspace` refuses any saved filter that differs from it. The `else` arm is reached by no `opened` reply.
   - (ii) This is D-2. The rejected arm of `reportViewportOutcome` sets `viewportRefusal`, and for a session-ended code it calls `endSession`. `endSession` reaches `endGeneration` and then `endViewGeneration`, which ends the selection and clears inspect and does not touch the filter. `activeFilterRef` is written only in `commitFilterChange`, `handleAdmitted`'s reset and `handleReopened`. The case is read only; no test on the branch covers it, as D-2 says.
   - (iii) `clause.text` is copied as is.
   - (iv) to (vi) `readStyleDocument` and `matchOf` copy values as they stand. Normalising happens only in the write direction (`fillColorValue` and `toStyleDocument`). The function's code is the same as M's: the V-to-M diff of style/document.ts is the module doc only.
7. "so what you see may not show everything it contains" holds, hedged by "may". `FilterPanel` renders `Applied: {appliedFilter.predicate}` as is.
8. `{members}` holds: once, joined by a comma and a space.

The doc comment over `RELINKED_FILE` (§2.2 item 3):
9. "S12, after a re-link." holds.
10. "Its words are those of ADV-2026-12-14-02 item 2, which the human approved" holds. The approval file's body line names ADV-2026-12-14-02.
11. "they are copied by script from that filed draft" holds as planned: §4.4 step 1, read at the build.
12. "which the form of the strings piece `strings-3-and-19-on-main` names" holds. Main's form header names the draft's path.
13. "Its first sentence is true of the one route to a re-link in this version: the data file not found where this machine recorded it, or no place for it recorded on this machine (`handleRelink` …)" holds. In `data_at`, `Data::NotFound(None)` arises when there is no locations.json or no entry for the dataset, and `Data::NotFound(Some(name))` when the recorded path is missing. Both are in the machine-location arm only. `handleRelink` is reached only from the not_found state.
14. "A refusal at the place the project file records offers no re-link (KNOWN-LIMITATIONS item 73)" holds. A project-relative locator goes to `check_inside`, which gives `TargetRefused` (or `FolderUnresolvable`). The refused state renders `RefusalBlock` and no relink button. Item 73 at V says the same.
15. "The open is on the file chosen" holds (`open_project`, step 5).
16. "and its place is recorded when the project is saved" holds (`Projects::save`).
17. "The case a gate gave as not ordinary use: a save that is refused records nothing (`SaveFailure::LineageNotKept`, KNOWN-LIMITATIONS item 71)" holds for the named case. The variant exists at V, it is returned before any write, and item 71 at V is that case.

The header line (§2.2 item 5), the clause it inserts:
18. "S12's words are named in its own doc comment" holds once item 3 lands.
19. "and W-TEXT's in its own" holds once item 4 lands. The '+' line names ADV-2026-12-14-07 item 2.
The header's unchanged tail, "Every other text … the rest from ADV-2026-11-20-05 item 2", is outside the piece. I read it only by provenance: the branch's other reopen texts not named elsewhere, `REOPEN_LOCATOR_REFUSAL_NOTICE` among them, came in at commit 24833eeb8 on 2026-11-20, P4a. That agrees with the title of the ADV-2026-11-20-05 ruling. I did not open the ruling.

The W-TEXT '+' doc line (§2.2 item 4):
20. The first sentence (characters that do not show or that change the direction of text) holds.
21. "`members` are one or more of `filter`, `filter clauses` and `style`" holds.
22. "Its words are those of ADV-2026-12-14-07 item 2, which the human approved" holds.
23. "copied by script from that filed draft, which the form … names" holds, as 11 and 12.
24. "`hiddenTextMembers` … only tests it" holds.
25. "`handleReopened` … gives the saved filter and the clauses' texts to the view as they are" holds, as in 6 (i) and (iii).
26. "a refused first look commits no filter change" holds, as in 6 (ii), by reading.
27. "`readStyleDocument` … re-normalises no value … whole, without its Colour by (O-18) or not at all (W-STYLE)" holds. The null arm returns no state.

Result: 27 of 27 hold. No clause does not hold, and none is a "cannot say", so nothing goes to the advisor under the ruling's item 1.

## Check 6. The test plan on the branch

Command: one `grep -n` into r-46-tests.txt, then `cat-file -e` and `git grep` into r-47-absent.txt. Exit code 0 for both calls.
```text
== it( names in reopenNotices.test.ts
19:  it("the changed-file notice names each component", () => {
36:  it("the slots are filled as given: a file name, a member list", () => {
47:  it("replaces hidden characters, then cuts past 1,024 units on a code-point boundary with the kernel's mark", async () => {
== a_reopen_refused count
0
== T-9 in openProject.test.ts
50:  workspaceTextNotice,
126:  // RECORDED MUTATION for T-9's bounded column: in `reopenApply` (project/openProject.ts) O-18's column is passed as the file gives it. Expected
128:  it("T-9: O-18's place names the column, bounded; S19's basis is bounded", () => {
145:    expect(applied.notices).toEqual([viewNotAppliedNotice(shownText(basis)), workspaceTextNotice(["style"]), colourByNotRestoredNotice(shownText(column))]);
== T-13 in App.reopen.test.tsx
172:  workspaceTextNotice,
443:  // RECORDED MUTATION for T-13: in App's reopen handler the clauses' texts pass through `shownText`. Expected failure: the saved filter is not the file's.
444:  it("T-13: workspace text with a control or format character applies whole and the owner names the member", async () => {
447:    expect(texts(".reopen-notice")).toEqual([workspaceTextNotice(["filter", "filter clauses"])]);
```
```text
== App.reopenNotApplied.test.tsx at V
fatal: path 'frontends/shell/src/App.reopenNotApplied.test.tsx' exists on disk, but not in '270ab47fa7e4cfcdcb601b8c129267860263a945'
rc=128
== a_reopen_refused at V (whole tree)
rc=1
== a_reopen_refused at F
c4b8c0d23bc4fdee52d3e23e2cec80aa84f9bda4:frontends/shell/src/project/reopenNotices.test.ts
rc=0
```
Named tests: the three of reopenNotices.test.ts, T-9 and T-13 all exist at V, 5 of 5. The two things §4.1 names as absent are absent at V: `a_reopen_refused_after_the_choice_names_the_choice`, and App.reopenNotApplied.test.tsx, which is not in V's tree (the "exists on disk" wording refers to the read checkout's working files, which I did not open). The backticked test name still exists on main at F.

Mutations, by a stand-in script. It is a reading aid and not vitest: it applies the planned file's constants to the builders' bodies as written at V, then evaluates the test assertions. First, the planned file was built by the route answer 2 orders. Command: `node r-29-plan.mjs r-15-…V.ts r-16-…M.ts r-01-form.md r-13-draft3.md r-14-draft19.md r-30-planned-reopenNotices.ts > r-31-plan.log`. Exit code 0.
```js
// Builds the planned file of the form's section 2.2 at V, into my folder, by the route answer 2 orders:
// the literals from the approved drafts, the comment lines from the form's fences, the W-TEXT doc line from M. Reads only its inputs.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const [vP, mP, formP, d3p, d19p, outP] = process.argv.slice(2);
if (existsSync(outP)) { console.log("refuse to overwrite " + outP); process.exit(9); }
const dec = (p) => new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(p));
function takeNew(text, n) { const l = text.split("\n"); const i = l.indexOf("2. **String " + n + " becomes:**"); return l[i + 2].slice(3); }
const new3 = takeNew(dec(d3p), 3), new19 = takeNew(dec(d19p), 19);
const fl = dec(formP).split("\n");
function fenceAt(from) { const a = fl.indexOf("````text", from); const b = fl.indexOf("````", a + 1); return [fl.slice(a + 1, b), b + 1]; }
const [doc] = fenceAt(fl.findIndex((x) => x.startsWith("3. **A new doc comment over `RELINKED_FILE`.**")));
const i5 = fl.findIndex((x) => x.startsWith("5. **The header line.**"));
const [hOld, after] = fenceAt(i5); const [hNew] = fenceAt(after);
const ml = dec(mP).split("\n");
const mW = ml.find((x) => x.startsWith("/** W-TEXT: "));
const vl = dec(vP).split("\n");
const one = (pred, name) => { const ix = vl.map((x, i) => [x, i]).filter(([x]) => pred(x)).map(([, i]) => i); if (ix.length !== 1) throw new Error(name + " " + ix.length); return ix[0]; };
const iH = one((x) => x === hOld[0], "header");
const i3 = one((x) => x.startsWith("const RELINKED_FILE = "), "RELINKED_FILE");
const i19 = one((x) => x.startsWith("const WORKSPACE_TEXT = "), "WORKSPACE_TEXT");
const iW = one((x) => x.startsWith("/** W-TEXT: "), "W-TEXT doc");
const out = vl.slice();
out[iH] = hNew[0];
out[i19] = "const WORKSPACE_TEXT = " + JSON.stringify(new19) + ";";
out[iW] = mW;
out.splice(i3, 1, ...doc, "const RELINKED_FILE = " + JSON.stringify(new3) + ";");
const text = out.join("\n");
writeFileSync(outP, text);
const nl = text.split("\n");
console.log("planned RELINKED_FILE line equals M's: " + (nl.filter((x) => x.startsWith("const RELINKED_FILE = "))[0] === ml.find((x) => x.startsWith("const RELINKED_FILE = "))));
console.log("planned WORKSPACE_TEXT line equals M's: " + (nl.filter((x) => x.startsWith("const WORKSPACE_TEXT = "))[0] === ml.find((x) => x.startsWith("const WORKSPACE_TEXT = "))));
console.log("written " + outP + " " + Buffer.byteLength(text) + " bytes");
```
```text
planned RELINKED_FILE line equals M's: true
planned WORKSPACE_TEXT line equals M's: true
written D:/wt-data/s319twin-formgate-1218/r/r-30-planned-reopenNotices.ts 11370 bytes
```
Command: `node r-48-check6-sim.mjs r-30-planned-reopenNotices.ts > r-49-check6-sim.log`. Exit code 0.
```js
// Check 6, by a stand-in: the planned file's constants with the builders' own bodies as written at V,
// and the assertions of the two tests of reopenNotices.test.ts that reach them; then M-S3 and M-S19 applied.
// Not vitest: a reading aid. Reads only.
import { readFileSync } from "node:fs";
const [plannedP] = process.argv.slice(2);
const t = new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(plannedP));
const lit = (name) => { const l = t.split("\n").filter((x) => x.startsWith("const " + name + " = ")); if (l.length !== 1) throw new Error(name); return JSON.parse(l[0].slice(l[0].indexOf('"'), -1)); };
const C = { CHANGED_FILE: lit("CHANGED_FILE"), RELINKED_FILE: lit("RELINKED_FILE"), FILE_PART: lit("FILE_PART"), ADMISSION_PART: lit("ADMISSION_PART"), WORKSPACE_TEXT: lit("WORKSPACE_TEXT"), NOT_FOUND: lit("NOT_FOUND"), NOT_FOUND_NONE: lit("NOT_FOUND_NONE") };
// the bodies as at V (reopenNotices.ts partsOf, changedFileNotice, relinkedFileNotice, workspaceTextNotice, fileNotFoundNotice)
function build(m) {
  const partsOf = (check) => {
    const file = check.observed.length > 0 ? C.FILE_PART.replace("{observed}", () => check.observed.join(", ")) : "";
    const admission = check.admission.length > 0 ? C.ADMISSION_PART.replace("{admission}", () => check.admission.join(", ")) : "";
    return file + admission;
  };
  return {
    changedFileNotice: (check) => C.CHANGED_FILE.replace("{parts}", () => partsOf(check)),
    relinkedFileNotice: (check) => (m === "M-S3" ? C.CHANGED_FILE : C.RELINKED_FILE).replace("{parts}", () => partsOf(check)),
    workspaceTextNotice: (members) => C.WORKSPACE_TEXT.replace("{members}", () => members.join(m === "M-S19" ? " and " : ", ")),
    fileNotFoundNotice: (fileName) => (fileName === null ? C.NOT_FOUND_NONE : C.NOT_FOUND.replace("{file_name}", () => fileName)),
  };
}
const sentences = (text) => text.split(/(?<=\.) /);
function run(m) {
  const b = build(m);
  const out = [];
  const T1 = () => {
    const check = { observed: ["size", "footer-hash"], admission: ["crs", "identity"] };
    for (const text of [b.changedFileNotice(check), b.relinkedFileNotice(check)]) {
      const withFile = sentences(text).filter((s) => s.includes("size"));
      const withAdmission = sentences(text).filter((s) => s.includes("crs"));
      if (withFile.length !== 1) return "fails at: the file's components are named";
      if (!withFile[0].includes("size, footer-hash")) return "fails at: all of them";
      if (withAdmission.length !== 1) return "fails at: the admission's claims are named";
      if (!withAdmission[0].includes("crs, identity")) return "fails at: crs, identity";
      if (withAdmission[0].includes("size")) return "fails at: apart from the file's";
      if (withFile[0].includes("crs")) return "fails at: withFile not crs";
    }
    if (b.changedFileNotice({ observed: ["mtime"], admission: [] }).includes("how the data was opened")) return "fails at: an empty list is not named";
    if (b.changedFileNotice({ observed: [], admission: ["identity"] }).includes("mtime")) return "fails at: mtime";
    if (b.relinkedFileNotice(check) === b.changedFileNotice(check)) return "fails at: the re-linked notice is not the first one";
    return "green";
  };
  const T2 = () => {
    if (!b.fileNotFoundNotice("parcels.parquet").includes("parcels.parquet")) return "fails at: file name";
    if (b.fileNotFoundNotice(null).includes("null")) return "fails at: no location recorded";
    if (b.fileNotFoundNotice(null) === b.fileNotFoundNotice("x")) return "fails at: null vs x";
    if (!b.workspaceTextNotice(["filter", "style"]).includes("filter, style")) return "fails at: expect(workspaceTextNotice([\"filter\", \"style\"])).toContain(\"filter, style\")";
    return "green";
  };
  // T-9 and T-13 compare the notice list with the builder's own output, so under any change of the builder
  // both sides move together; recorded here as the builder's output for their member lists.
  out.push(m + ": the changed-file notice names each component: " + T1());
  out.push(m + ": the slots are filled as given: a file name, a member list: " + T2());
  out.push(m + ": workspaceTextNotice([\"style\"]) (T-9's list) = " + JSON.stringify(b.workspaceTextNotice(["style"])));
  return out;
}
for (const m of ["planned", "M-S3", "M-S19"]) for (const l of run(m)) console.log(l);
const s = sentences(build("planned").relinkedFileNotice({ observed: ["size", "footer-hash"], admission: ["crs", "identity"] }));
console.log("planned S12 split: " + s.length + " sentences");
s.forEach((x, i) => console.log("  " + (i + 1) + ": " + x));
```
```text
planned: the changed-file notice names each component: green
planned: the slots are filled as given: a file name, a member list: green
planned: workspaceTextNotice(["style"]) (T-9's list) = "Saved text in style contains invisible characters or characters that change the direction of text. The text was not changed, so what you see may not show everything it contains."
M-S3: the changed-file notice names each component: fails at: the re-linked notice is not the first one
M-S3: the slots are filled as given: a file name, a member list: green
M-S3: workspaceTextNotice(["style"]) (T-9's list) = "Saved text in style contains invisible characters or characters that change the direction of text. The text was not changed, so what you see may not show everything it contains."
M-S19: the changed-file notice names each component: green
M-S19: the slots are filled as given: a file name, a member list: fails at: expect(workspaceTextNotice(["filter", "style"])).toContain("filter, style")
M-S19: workspaceTextNotice(["style"]) (T-9's list) = "Saved text in style contains invisible characters or characters that change the direction of text. The text was not changed, so what you see may not show everything it contains."
planned S12 split: 4 sentences
  1: The project opened with the file you chose, and it records that file's place when you save it.
  2: That file differs from what the project recorded when it was saved.
  3: File differences: size, footer-hash.
  4: Differences in how the data was opened: crs, identity.
```
T-9 (`["style"]`) and T-13 (`["filter", "filter clauses"]`) compare with the builder's own output, so they stay green under M-S19 by reading. The third test of the file reaches neither builder.

M-BC3 and M-BC19, by my own byte check after §4.4. Command: `node r-50-bytecheck.mjs r-15-…V.ts r-16-…M.ts r-01-form.md r-13-draft3.md r-14-draft19.md r-30-planned-reopenNotices.ts > r-51-bytecheck.log`. Exit code 0.
```js
// My own byte check after the form's section 4.4 steps 1, 4, 5, 6 and 7, on a candidate file against the base (V) and main (M).
// Run on the planned file and on M-BC3 and M-BC19 copies held in memory. Reads only.
import { readFileSync } from "node:fs";
const [vP, mP, formP, d3p, d19p, plannedP] = process.argv.slice(2);
const dec = (p) => new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(p));
function takeNew(text, n) { const l = text.split("\n"); const i = l.indexOf("2. **String " + n + " becomes:**"); return l[i + 2].slice(3); }
const NEW = { RELINKED_FILE: takeNew(dec(d3p), 3), WORKSPACE_TEXT: takeNew(dec(d19p), 19) };
const fl = dec(formP).split("\n");
function fenceAt(from) { const a = fl.indexOf("````text", from); const b = fl.indexOf("````", a + 1); return [fl.slice(a + 1, b), b + 1]; }
const [doc] = fenceAt(fl.findIndex((x) => x.startsWith("3. **A new doc comment over `RELINKED_FILE`.**")));
const i5 = fl.findIndex((x) => x.startsWith("5. **The header line.**"));
const [, after] = fenceAt(i5); const [hNew] = fenceAt(after);
const vl = dec(vP).split("\n"), ml = dec(mP).split("\n");
const constLines = (lines) => lines.filter((x) => /^(export )?const [A-Z_]+ = /.test(x));
const nameOf = (x) => /const ([A-Z_]+) = /.exec(x)[1];
function check(text) {
  const fails = [];
  const tl = text.split("\n");
  for (const name of ["RELINKED_FILE", "WORKSPACE_TEXT"]) {
    const l = tl.filter((x) => x.startsWith("const " + name + " = "));
    if (l.length !== 1) { fails.push(name + ": not one line"); continue; }
    const m = /^const [A-Z_]+ = ("(?:[^"\\]|\\.)*");$/.exec(l[0]);
    if (!m || JSON.parse(m[1]) !== NEW[name]) fails.push(name + ": literal differs from its New (step 4)");
    const mainLine = ml.find((x) => x.startsWith("const " + name + " = "));
    if (l[0] !== mainLine) fails.push(name + ": line differs from main's at f579d246 (step 5)");
  }
  const w = tl.filter((x) => x.startsWith("/** W-TEXT: "));
  if (w.length !== 1 || w[0] !== ml.find((x) => x.startsWith("/** W-TEXT: "))) fails.push("W-TEXT doc line (step 5)");
  if (tl.filter((x) => x === hNew[0]).length !== 1) fails.push("header line (step 6)");
  const r = tl.findIndex((x) => x.startsWith("const RELINKED_FILE = "));
  if (tl.slice(r - doc.length, r).join("\n") !== doc.join("\n")) fails.push("RELINKED_FILE doc comment (step 6)");
  // step 7: every other constant's line equals the base's
  const base = new Map(constLines(vl).map((x) => [nameOf(x), x]));
  for (const x of constLines(tl)) { const n = nameOf(x); if (n !== "RELINKED_FILE" && n !== "WORKSPACE_TEXT" && base.get(n) !== x) fails.push(n + ": differs from the base (step 7)"); }
  if (constLines(tl).length !== constLines(vl).length) fails.push("constant count differs from the base (step 7)");
  // step 7: lines changed only those of 2.2 (multiset of removed and added lines)
  const count = (arr) => arr.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());
  const cv = count(vl), ct = count(tl);
  const removed = [], added = [];
  for (const [x, n] of cv) { const k = n - (ct.get(x) || 0); for (let i = 0; i < k; i++) removed.push(x); }
  for (const [x, n] of ct) { const k = n - (cv.get(x) || 0); for (let i = 0; i < k; i++) added.push(x); }
  const allowedAdded = new Set([...doc, hNew[0], ml.find((x) => x.startsWith("const RELINKED_FILE = ")), ml.find((x) => x.startsWith("const WORKSPACE_TEXT = ")), ml.find((x) => x.startsWith("/** W-TEXT: "))]);
  for (const x of added) if (!allowedAdded.has(x)) fails.push("an added line not of section 2.2: " + x.slice(0, 40) + "...");
  return { fails, added: added.length, removed: removed.length };
}
const planned = dec(plannedP);
const variants = {
  planned,
  "M-BC3": planned.replace("when you save it. That file", "when you save it That file"),
  "M-BC19": planned.replace("direction of text. The text was not changed", "direction of text The text was not changed"),
};
for (const [k, text] of Object.entries(variants)) {
  if (k !== "planned" && text === planned) { console.log(k + ": the mutation did not apply"); continue; }
  const r = check(text);
  console.log(k + ": lines added " + r.added + ", removed " + r.removed + "; " + (r.fails.length ? "BYTE CHECK FAIL: " + r.fails.join("; ") : "BYTE CHECK OK"));
}
```
```text
planned: lines added 11, removed 4; BYTE CHECK OK
M-BC3: lines added 11, removed 4; BYTE CHECK FAIL: RELINKED_FILE: literal differs from its New (step 4); RELINKED_FILE: line differs from main's at f579d246 (step 5); an added line not of section 2.2: const RELINKED_FILE = "The project opene...
M-BC19: lines added 11, removed 4; BYTE CHECK FAIL: WORKSPACE_TEXT: literal differs from its New (step 4); WORKSPACE_TEXT: line differs from main's at f579d246 (step 5); an added line not of section 2.2: const WORKSPACE_TEXT = "Saved text in {m...
```
Each control fails naming only its own constant. Mutations that would fail as planned: 4 of 4.

§4.4's sources exist at the commits it names. Both approved drafts and the approval file are at F, which is origin/main per Z's record. M:frontends/shell/src/project/reopenNotices.ts exists. The form is at F. The approval's body line names both ADV-2026-12-14-02 and ADV-2026-12-14-07, which is step 3.

## Check 7. The ceiling

Command: `git diff --no-index --numstat r-15-reopenNotices-V.ts r-30-planned-reopenNotices.ts > r-32-numstat.log`. Exit code 1, which `--no-index` gives when the files differ. The full diff went to r-33-planned.diff.
```text
11	4	D:/wt-data/s319twin-formgate-1218/r/{r-15-reopenNotices-V.ts => r-30-planned-reopenNotices.ts}
```
That is 15 changed lines over 1 file, within the 30 lines over 1 file of §7. It matches §8's estimate of 11 in and 4 out. In the planned diff the hunks are: header 1/1, the new comment 7 plus `RELINKED_FILE` 1/1, `WORKSPACE_TEXT` 1/1, and W-TEXT doc 1/1.

A reading, not a finding: §2.2 item 5 holds two fences, the branch's Old and then the New. The header line is the second one. A script that took the first fence would leave the header unchanged, and §4.4 step 7's numstat (10/3 instead of 11/4) would fail. So that error cannot pass silently.

## Check 8. The span check

Command: `bash r-52-check8.sh > r-53-check8.log`. Exit code 0.
```bash
#!/usr/bin/env bash
# Check 8: the form's section 0.4 fragments, git grep -n -F at V, outside state/, governance/, site/ and spikes/. Reads only.
G="git -C D:/wt/read-main-1218r"
V=270ab47fa7e4cfcdcb601b8c129267860263a945
while IFS= read -r frag; do
  [ -z "$frag" ] && continue
  echo "== fragment [$frag]"
  $G grep -n -F -e "$frag" $V -- . ':!state/' ':!governance/' ':!site/' ':!spikes/' | cut -d: -f2,3
  echo "   git grep rc=${PIPESTATUS[0]}"
  echo "   records (state/ governance/ site/ spikes/): $($G grep -l -F -e "$frag" $V -- state/ governance/ site/ spikes/ | wc -l)"
done <<'FRAGS'
The file you chose differs from what the project recorded
On this machine the project now finds its data
Saved text holds characters that do not show
It was applied as saved
what you see of it may not be all of it
saved text holds characters that do not show or that change the direction of text
The project opened with the file you chose
The text was not changed
FRAGS
```
```text
== fragment [The file you chose differs from what the project recorded]
frontends/shell/src/project/reopenNotices.ts:38
   git grep rc=0
   records (state/ governance/ site/ spikes/): 4
== fragment [On this machine the project now finds its data]
frontends/shell/src/project/reopenNotices.ts:38
   git grep rc=0
   records (state/ governance/ site/ spikes/): 5
== fragment [Saved text holds characters that do not show]
frontends/shell/src/project/reopenNotices.ts:111
   git grep rc=0
   records (state/ governance/ site/ spikes/): 2
== fragment [It was applied as saved]
frontends/shell/src/project/reopenNotices.ts:111
   git grep rc=0
   records (state/ governance/ site/ spikes/): 2
== fragment [what you see of it may not be all of it]
frontends/shell/src/project/reopenNotices.ts:111
   git grep rc=0
   records (state/ governance/ site/ spikes/): 2
== fragment [saved text holds characters that do not show or that change the direction of text]
frontends/shell/src/project/reopenNotices.ts:113
   git grep rc=0
   records (state/ governance/ site/ spikes/): 0
== fragment [The project opened with the file you chose]
   git grep rc=1
   records (state/ governance/ site/ spikes/): 0
== fragment [The text was not changed]
   git grep rc=1
   records (state/ governance/ site/ spikes/): 0
```
Those record figures count files. To set them beside the custodian's counts, which are hit lines, I ran `bash r-54-check8b.sh > r-55-check8b.log`. Exit code 0.
```bash
#!/usr/bin/env bash
# Check 8, the records' hit lines and files per fragment at V, to set beside the custodian's counts. Reads only.
G="git -C D:/wt/read-main-1218r"
V=270ab47fa7e4cfcdcb601b8c129267860263a945
while IFS= read -r frag; do
  [ -z "$frag" ] && continue
  lines=$($G grep -n -F -e "$frag" $V -- state/ governance/ site/ spikes/ | wc -l)
  files=$($G grep -l -F -e "$frag" $V -- state/ governance/ site/ spikes/ | wc -l)
  echo "[$frag]: record hit lines $lines; record files $files"
done <<'FRAGS'
The file you chose differs from what the project recorded
On this machine the project now finds its data
Saved text holds characters that do not show
It was applied as saved
what you see of it may not be all of it
saved text holds characters that do not show or that change the direction of text
The project opened with the file you chose
The text was not changed
FRAGS
```
```text
[The file you chose differs from what the project recorded]: record hit lines 6; record files 4
[On this machine the project now finds its data]: record hit lines 5; record files 5
[Saved text holds characters that do not show]: record hit lines 2; record files 2
[It was applied as saved]: record hit lines 2; record files 2
[what you see of it may not be all of it]: record hit lines 2; record files 2
[saved text holds characters that do not show or that change the direction of text]: record hit lines 0; record files 0
[The project opened with the file you chose]: record hit lines 0; record files 0
[The text was not changed]: record hit lines 0; record files 0
```
The span check is clean. No place other than reopenNotices.ts (lines 38, 111 and 113) holds a fragment outside the records. The record hit lines equal Z's step 2 counts (6, 5, 2, 2, 2, 0, 0, 0). I did not recompute steps 3 to 6, which need remote refs. Separately, the e2e suites read reopenNotices.ts only through `export const NAME =` regexes (`noticeText` in e2e/reopen.mjs, and second-open.mjs). `RELINKED_FILE` and `WORKSPACE_TEXT` are not exported, so the planned change does not reach those suites.

## Check 9. The three rules

Command: sha256sum of lines 20-22 of the human's message at F, then of form lines 335-337, then `cmp`, into r-56-check9.log. The call exited 1 only because its last step, `grep -c` for CR, counted 0.
```text
== human's message lines 20-22 at F, sha256
9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 *-
== form's fence lines (335-337), sha256
9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 *-
== cmp
cmp rc=0
== fence context
```text
```
== CR in human's message
0
```
The lines are equal, and the sha256 is the one the brief names. The piece as planned changes two literals and three comment places in one file. It touches no operation or button (rule 1), no control or scroll handling (rule 2), and no tool or view code (rule 3). All three rules are untouched. The draft's section 6 says so per rule and paraphrases each rule in brackets, not marked as quotation.

## Check 10. Posture

docs/09 at V, by headings: Posture, Capability grants, Threats we design for, Local listening sockets, Predicate admission, Telemetry and training, To be specified. I also read the Status and Context of ADR-019 (Proposed) and ADR-020 (Accepted 2026-08-13). The git greps (r-61, r-62, r-71) found: no Rust or toml file naming reopenNotices; one Rust comment in src-tauri/src/state.rs naming shownText.ts, which the piece does not change; and one src-tauri integration test, sole_caller_scan.rs, which scans `src/*.rs` only.

Posture (a): changes nothing — the planned change is two string literals and comments in frontends/shell/src/project/reopenNotices.ts. It changes no capability grant, listening socket, predicate admission, telemetry or threat surface named in docs/09.
Posture (b): changes nothing — no data-plane, admission-ticket, origin or wire-schema code, and no kernel, engine or protocol file, is in the change. ADR-019 and ADR-020 are not reached.
Posture (c): changes nothing — no Tauri command (commands.rs), no invoke call and no file under capabilities/ changes. The constants are module-private, and their builders' signatures stay the same.
Posture (d): reaches none — no Rust or Cargo file changes. The only src-tauri integration test (`sole_caller_scan.rs`) scans .rs files under src-tauri/src. The literals reach the shell's built page, which the packaged app bundles; that is not an integration-test binary.

## Findings

Correctness: none.
Evidence: none.
Architecture: none.

**D1 — Documentation. Non-blocking; must be fixed by an amendment before the merge, and before any code.** Answer 2, carrying ADV-2026-12-18-14 item 2, says the literals are taken "at the sizes and hashes of ADV-2026-12-18-02 item 2". §4.4 step 1 has the script print each New's size and sha256, and assert equality with main's literals at f579d246, but it compares the printed figures with nothing ("No size or hash is typed"). Main's form, §4.4, compared its computed figures with item 2's. My check 3 confirms the figures today: 169 bytes, 7d6514b2… and 181 bytes, fdad4682…. But the build's own evidence for answer 2's clause rests on whoever reads the printout. Proposed amendment, appended at the form's end, exact text:

```text
## Amendment 1 — 2026-12-18 — class 3, words only, before any code, on the reviewer's form gate of attempt 1 (D1): §4.4 step 1 compares the two figures

§4.4 step 1 also reads the two figures of ADV-2026-12-18-02 item 2 from that ruling's file at c4b8c0d23bc4fdee52d3e23e2cec80aa84f9bda4, by the script and untyped, and fails naming the string when the size or the sha256 it prints for a New differs from that string's figure; this is what answer 2 means by "at the sizes and hashes of ADV-2026-12-18-02 item 2". The reviewer's own byte check at the build does the same.
```

No byte of the human's was found different. Nothing goes to the advisor under the brief's rule.

## Files read

At F:
- governance/forms/frontends/STRINGS-3-AND-19-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md, whole.
- state/drafts/2026-12-18-strings-3-and-19-twin-on-release-v0-2-architect-draft.md, whole.
- governance/forms/frontends/STRINGS-3-AND-19-ON-MAIN-PREREGISTRATION.md, whole.
- The four rulings ADV-2026-12-18-14, ADV-2026-12-18-02, ADV-2026-12-18-11 and ADV-2026-12-17-53, each whole, which covers the items the brief names.
- ADV-2026-12-17-39, whole.
- The human's message of 2026-12-17: lines 18 to 23 read; lines 20 to 22 hashed.
- state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md, whole.
- The approved drafts ADV-2026-12-14-02 and ADV-2026-12-14-07, each whole.
- governance/forms/frontends/STRINGS-N2-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md, by grep.
- governance/PLAN.yaml: the two nodes' lines, by grep.
- state/directives/ and governance/forms/ listings.

At Z:
- state/consults/2026-12-18-the-strings-3-and-19-twin-form-the-span-check-at-the-branch-tip-by-the-custodians-script.md, whole.

At V:
- frontends/shell/src/project/reopenNotices.ts, whole.
- openProject.ts and shownText.ts, whole.
- reopenNotices.test.ts, whole.
- admission/AdmissionPanel.tsx: lines 385-401, 440-462 and 515-560, plus grep.
- App.tsx: lines 680-760, 1055-1084, 1175-1249, 1485-1664 and 2020-2035, plus grep.
- filter/FilterPanel.tsx, by grep.
- style/document.ts: lines 130-248, plus grep.
- workspace/workspaceState.ts, lines 160-175.
- workspace/viewTransitions.ts, lines 195-210.
- workspace/filterClauses.ts, combineClauses.
- openProject.test.ts and App.reopen.test.tsx, by grep.
- kernel/src/project/mod.rs: lines 160-439, 640-900 and 960-1139, plus grep.
- kernel/src/project/file.rs: lines 220-259 and 385-433.
- kernel/src/project/resolver.rs and store.rs: saved, not opened.
- KNOWN-LIMITATIONS.md, lines 518-567.
- frontends/shell/e2e/reopen.mjs, lines 100-120 and grep; e2e/second-open.mjs, by grep.
- src-tauri/tests/sole_caller_scan.rs, lines 20-45 and grep.
- docs/09_Security_and_Privacy.md, headings.
- ADR-019, lines 1-41; ADR-020, lines 1-54.

At P and M:
- frontends/shell/src/project/reopenNotices.ts, whole at each, through the scripts and the P..M diff.
- The V..M stat diffs of the kernel project files and the shell files, plus the style/document.ts diff.

By git log:
- The commit that added the branch's locator notice: 24833eeb8.

REPORT PATH: state/consults/gates/2026-12-18-strings-3-and-19-twin-on-release-v0-2-form-gate-reviewer.md

No call was refused.
