DOCS-ONLY: PUBLISHED d6391b005213373f79e663491004fde634a715d9; base 7f366ca6c2423c1c96e935acf405cc5b39f17f74; README +58/-47; QUICKSTART +133/-108; KNOWN-LIMITATIONS +78/-27; files 3; QUICKSTART figures equal; README figures form's; texts equal 34 of 34; numbers in the tip's order then 91 to 98 yes; parts ascend yes; diff-check exit 0; cites exit 0

**Start state**
- D:/wt/read-main-dadb45da is at dadb45dab204039ed30bdb49eab31410a8b5894a.
- D:/wt/docsonly was at 7f366ca6c2423c1c96e935acf405cc5b39f17f74 with an empty porcelain.
- I read ADV-2026-12-18-25 whole and the form's Amendment 3. Both floors held at the start and at the end (C: above the floor, D: above the floor).

**The new script**
- D:/wt-data/docsonly-1218/w/w-04-apply.mjs is one `cp` of w-02-apply.mjs, changed with the file tools in the two things alone. w-02 is untouched.
- The diff is saved whole at D:/wt-data/docsonly-1218/w/w-04-apply-diff.txt and shows only the two changes, plus the line that sets `TIPNUMS` at the start of the list file, which belongs to the numbers assertion:
```
--- w-02-apply.mjs	2026-12-18 12:50:20.961874800 +0100
+++ w-04-apply.mjs	2026-12-18 13:21:29.944349900 +0100
@@ -241,12 +241,19 @@
   if (fn < 0 || arm < 0) throw new Error("row_scope_sentence arm not found");
   let s = "";
   for (let i = arm + 1; ; i++) {
-    let l = src[i].trim();
-    if (!l.startsWith('"')) throw new Error("format string shape at " + (i + 1));
-    l = l.slice(1);
+    let l = src[i];
+    if (i === arm + 1) {
+      // the string's first line carries the opening quote
+      l = l.trim();
+      if (!l.startsWith('"')) throw new Error("format string shape at " + (i + 1));
+      l = l.slice(1);
+    } else {
+      // a continuation: as Rust reads a backslash at a line's end, the next line's leading blanks are taken out
+      l = l.replace(/^\s+/, "");
+    }
     if (l.endsWith('",')) { s += l.slice(0, -2); break; }
     if (!l.endsWith("\\")) throw new Error("format string line without join at " + (i + 1));
-    s += l.slice(0, -1); // line join taken out: the backslash goes, and the next line's leading blanks (trim above)
+    s += l.slice(0, -1);
   }
   return s;
 }
@@ -278,16 +285,25 @@
   text.split("\n").forEach((l, i) => { const m = /^(\d+)\. \*\*/.exec(l); if (m) out.push([Number(m[1]), i + 1]); });
   return out;
 }
-function ascendLine(text, label) {
+// ADV-2026-12-18-25 item 2: (i) the numbers in file order are those of the file at T in the same order, followed by 91 to 98 in
+// number order; (ii) the numbers before the middle heading ascend among themselves, and those after it among themselves.
+// An edit that breaks either stops the script before any write. final: the 91 to 98 must all be there.
+let TIPNUMS = null;
+function ascendLine(text, label, final = false) {
   const n = itemNums(text);
-  let lit = true, first = null;
-  for (let i = 1; i < n.length; i++) if (n[i][0] <= n[i - 1][0] && lit) { lit = false; first = n[i]; }
-  // by section: the list is in two parts, split by the middle heading
+  const nums = n.map((x) => x[0]);
+  const base = TIPNUMS;
+  const ext = [91, 92, 93, 94, 95, 96, 97, 98];
+  const head = nums.slice(0, base.length), extra = nums.slice(base.length);
+  const iHead = head.length === base.length && head.every((v, i) => v === base[i]);
+  const iExtra = final ? extra.join(",") === ext.join(",") : extra.length === 0 || extra.join(",") === ext.join(",");
   const mid = text.split("\n").findIndex((l) => /^## (On main since v0\.1\.0 — not in any release yet|In v0\.2\.0, since v0\.1\.0)$/.test(l)) + 1;
   const asc = (arr) => arr.every((x, i) => i === 0 || x[0] > arr[i - 1][0]);
   const a = n.filter((x) => x[1] < mid), b = n.filter((x) => x[1] > mid);
-  console.log(`  ASCEND [${label}] items ${n.length}, first ${n[0][0]}, last ${n[n.length - 1][0]}; literal first-to-last ascending: ${lit ? "yes" : "no (first break: item " + first[0] + " at line " + first[1] + ")"}; before the middle heading (line ${mid}) ascending: ${asc(a) ? "yes" : "no"}; after it ascending: ${asc(b) ? "yes" : "no"}`);
-  return lit;
+  const ii = mid > 0 && asc(a) && asc(b);
+  console.log(`  NUMBERS [${label}] items ${n.length}; the tip's ${base.length} numbers first, in the tip's order: ${iHead ? "yes" : "no"}; then ${final ? "91 to 98 in number order" : "nothing or 91 to 98 in number order"}: ${iExtra ? "yes" : "no"}; before the middle heading (line ${mid}) ascending: ${asc(a) ? "yes" : "no"}; after it ascending: ${asc(b) ? "yes" : "no"}`);
+  if (!(iHead && iExtra && ii)) throw new Error("STOP before any write: the list's numbers after " + label + " break ADV-2026-12-18-25 item 2; to the advisor");
+  return { iHead: iHead && iExtra, ii };
 }
 const sp = (s) => ({ kind: "span", v: s });
 const lineEq = (s) => ({ kind: "lineEq", v: s });
@@ -322,6 +338,7 @@
 function runFile(name, tipFile, edits, outName) {
   const tip = readTip(tipFile);
   let text = tip;
+  if (tipFile === "KNOWN-LIMITATIONS.md") { TIPNUMS = itemNums(tip).map((x) => x[0]); console.log("  NUMBERS at T: " + TIPNUMS.length + " items, first " + TIPNUMS[0] + ", last " + TIPNUMS[TIPNUMS.length - 1]); }
   console.log(`\n##### ${name}: TIP ${Buffer.byteLength(tip)} bytes, ${tip.split("\n").length - 1} lines, sha256 ${sha(tip)}`);
   let totA = 0, totD = 0, k = 0, mm = 0;
   for (const e of edits) {
@@ -339,10 +356,9 @@
   const [a, d] = numstat(tip, text, name + "-TOTAL");
   console.log(`##### ${name}: sum of edits +${totA}/-${totD}; result ${Buffer.byteLength(text)} bytes, ${text.split("\n").length - 1} lines, sha256 ${sha(text)}; numstat T->result +${a}/-${d}; anchors ok ${k} of ${mm}`);
   if (tipFile === "KNOWN-LIMITATIONS.md") {
-    console.log("  ASCEND at T, before any edit:");
-    const lit0 = ascendLine(tip, "T before any edit");
-    const lit1 = ascendLine(text, "result");
-    if (!lit1) failures.push("the list's item numbers do not ascend from first to last in the result (and " + (lit0 ? "did" : "did not") + " at T): ADV-2026-12-17-53 Amendment 1 item 3, to the advisor");
+    console.log("  NUMBERS of the result:");
+    const fin = ascendLine(text, "result", true);
+    if (!(fin.iHead && fin.ii)) failures.push("the list's numbers break ADV-2026-12-18-25 item 2 in the result");
     const mx = Math.max(...itemNums(tip).map((x) => x[0]));
     console.log(`  highest item number at T: ${mx}; items 91 to 98 placed after it: ${mx < 91 ? "yes" : "no"}`);
     if (mx >= 91) failures.push("an item at T has a number of 91 or more");
```

**One side step, not an edit.** The script makes a fixed folder with `mkdirSync`, and the first run had left D:/wt-data/docsonly-1218/tmp/run-check. I renamed it with `mv` to tmp/run-check-first-attempt (nothing removed) so the new `check` could start.

**The `check` run.** The log is D:/wt-data/docsonly-1218/w/w-05-check.log (181 lines). I did not paste it whole. The last lines, cut and rerun:
```
entered texts equal: 34 of 34
no failures
rc=0
```
- Both spans of ADV-2026-12-17-49 item 4 stand once each in the joined string. The string read: "row scope: the map's extent when Export interactive map… was clicked (xmin {}, ymin {}, xmax {}, ymax {}) — not the whole file".
- All 22 KNOWN-LIMITATIONS anchors and all 11 README anchors were found as the map says.
- The numbers line after every K edit reads yes for the tip's 74 numbers first, yes for "nothing or 91 to 98", and yes for each part ascending.
- The result line reads: `NUMBERS [result] items 82; the tip's 74 numbers first, in the tip's order: yes; then 91 to 98 in number order: yes; before the middle heading (line 261) ascending: yes; after it ascending: yes`.
- QUICKSTART result: 159 lines, 11573 bytes, sha256 c6962f20ebb214c91f3abf3724e74d52a6ef46eb811fe9f2fc9d61fc6b153ad6, equal to the form.
- README base at T equals the form's, and its result is 134 lines, 8891 bytes, sha256 3e5897f2f56305185d9c2ec9d93bdb84d9a256eb6e4b7535248db6b31cdb8259, equal.
- KNOWN-LIMITATIONS result: 634 lines, 302575 bytes, sha256 e54c292207cbae2756c7842c01052b8446e3aaebc3ae0f6c8645f496b464af64.

**The `write` run.** The log is w-06-write.log, ending:
```
entered texts equal: 34 of 34
written D:/wt/docsonly/README.md: 8891 bytes
written D:/wt/docsonly/QUICKSTART.md: 11573 bytes
written D:/wt/docsonly/KNOWN-LIMITATIONS.md: 302575 bytes
no failures
rc=0
```

**Step 3, check script w-07-checks.mjs.**
- It re-reads the 12 ruling fences and the consult's "Comment" fence on its own, then compares them with the written files.
- Log: w-07-checks.log, last lines (rc=0):
```
PASS (i) numbers of the written file are those of 7f366ca6 in order, then 91 to 98: 82 items
PASS (ii) middle heading at line 261; before it 20 items ascend: true; after it 62 items ascend: true
git diff --check exit 0 output length 0
PASS git diff --check exit 0
ALL CHECKS PASSED
```
- Numstat from `git diff --numstat`:
```
78	27	KNOWN-LIMITATIONS.md
133	108	QUICKSTART.md
58	47	README.md
```
- The numstat names the three files alone. KNOWN-LIMITATIONS is inside +85/-30, and README sits at its budget of +58/-47 (its base is unmoved).
- Every comment fence stands as a whole line the expected number of times: 1, and 2 for the items 91 and 92 fence, 3 for the items 95 to 97 fence. Each words fence stands once before a closing " -->". The consult fence stands once right after its sentence, one space between.

**Step 4, cites.** The command was `node D:/wt/docsonly/scripts/plan/verify-cites.mjs` in the foreground with the 600000 ms limit, log w-08-cites.log. It ended: "verify:cites PASS — every rooted (in-tree) path:line reference across 3902 file(s) resolves. (267 loose reference(s) advised above.)" and rc=0. The loose advisories are in files I did not touch.

**Commit and publish**
- Commit d6391b005213373f79e663491004fde634a715d9, signed off with `-s`, message from w-09-commit-message.txt (the subject of your brief, one sentence of mine, the trailer). `git show --stat` showed 3 files, 269 insertions and 182 deletions.
- I ran the push alone in its own call. It succeeded; the output only offered a pull-request link, and no pull request was opened.
- ls-remote:
```
d6391b005213373f79e663491004fde634a715d9	refs/heads/cut/docs-only-piece-after-the-sitting-on-release-v0-2
```
- `git status --porcelain` printed nothing.

**Files read**
- The form (dadb45da copy, Amendment 3 only).
- ADV-2026-12-18-25.
- w-02-apply.mjs and w-03-check.log.
- Everything of the first round, as in the first report.

**Needed and not given:** none.

**Departures from the brief**
- The tmp folder rename above.
- The numbers assertion also checks, before the final result, that after each K edit the list is the tip's numbers followed by nothing or all of 91 to 98. That is my reading of "beside each anchor", and it was not stopped on.
- Item 98's text, the consult words and the other fences are verified by the script's own composed figures. No rule of the form was changed.

REPORT PATH: state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-worker-report-2.md

No call was refused.
