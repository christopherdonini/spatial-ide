VERDICT: PASS WITH NOTES — cut/strings-n2-twin-on-release-v0-2 @ d6a661226be540d423a89e2a04751d98bc771822 (H), on release/v0.2 at 270ab47fa7e4cfcdcb601b8c129267860263a945; own byte check OK (0 mismatches); three files equal to the patch yes; item and comment at the ruling's figures yes; KL only appended yes; numstat 16 within 40 yes; observations stand yes; the two points by your own commands hold; the new script checks less than the form asks yes (in two places, neither part of the two-line difference, both closed by my own check); clauses hold 38 of 38; ascent holds; rules kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches

No Correctness or Evidence finding. Nothing goes to the advisor under ADV-2026-12-18-13 item 2: no clause failed to hold and none was "cannot say". My byte check found no difference.

## Check 0: the range

Command: `git -C D:/wt/n2twin rev-parse HEAD`, `merge-base origin/release/v0.2 H`, `rev-parse origin/release/v0.2`, `log --format='%H %P' BASE..H`, `status --porcelain`. Output went to r-01-basics.log; every command exited 0.
```
d6a661226be540d423a89e2a04751d98bc771822
rc=0
270ab47fa7e4cfcdcb601b8c129267860263a945
rc=0
270ab47fa7e4cfcdcb601b8c129267860263a945
rc=0
d6a661226be540d423a89e2a04751d98bc771822 270ab47fa7e4cfcdcb601b8c129267860263a945
rc=0
rc=0
```
The checkout is at H with a clean worktree. BASE is the merge base, and BASE..H is one commit whose parent is BASE.

## Check 1: my own byte check

The script is D:/wt-data/n2twin-gate-1218/r/r-17-bytecheck.mjs, written from the form. I ran `node D:/wt-data/n2twin-gate-1218/r/r-17-bytecheck.mjs > .../r-19-bytecheck.log 2>&1`, which exited 0. The patch export it wrote is r-18-pr443-3paths.diff.

The script, whole:
```js
// Reviewer's own byte check for strings-n2-twin-on-release-v0-2. Reads only; writes only into its own folder.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { writeFileSync, existsSync } from "node:fs";

const WT = "D:/wt/n2twin";
const OUT = "D:/wt-data/n2twin-gate-1218/r";
const H = "d6a661226be540d423a89e2a04751d98bc771822";
const ZS = "8f5337249366eaead40a99029a919235ba663bf7";
const P1 = "883e2ce6c968d06f865e9ff0dc965272580e76be";
const PM = "a781fc0607e059db731933b2853c2363da7669fc";
const APPROVED = "15b9e1995d5008d3020c571bdda5e7e9dd5f5ad1";
const APPROVED_PATH = "state/consults/2026-12-15-advisor-draft-adv-2026-12-15-09-for-the-humans-approval-n2-goes-in-as-approved-the-rare-case-into-known-limitations.md";
const RULING = "state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-13-the-n2-twins-form-may-be-written-branch-words-by-exact-replacements-in-mains-bytes-open-point-3-is-c.md";
const ASK = "frontends/shell/src/feature/OpenDuringExportAsk.tsx";
const TEST = "frontends/shell/src/App.selection.test.tsx";
const WALK = "frontends/shell/MANUAL-WALKTHROUGH.md";
const KL = "KNOWN-LIMITATIONS.md";
const THREE = [WALK, TEST, ASK];

let fails = 0;
const ok = (cond, label, detail) => {
  if (!cond) fails++;
  console.log((cond ? "ok   " : "FAIL ") + label + (detail !== undefined ? " :: " + detail : ""));
};
const git = (...args) => execFileSync("git", ["-C", WT, ...args], { maxBuffer: 1 << 28 });
const sha = (b) => createHash("sha256").update(b).digest("hex");
const bytes = (s) => Buffer.byteLength(s, "utf8");
const show = (rev, p) => git("show", rev + ":" + p).toString("utf8");

// step 1
const BASE = git("merge-base", "origin/release/v0.2", H).toString().trim();
console.log("1. base " + BASE + " head " + H);
ok(BASE === "270ab47fa7e4cfcdcb601b8c129267860263a945", "1. base is 270ab47f");
const commits = git("log", "--format=%H %P", BASE + ".." + H).toString().trim().split("\n");
ok(commits.length === 1, "1. one commit in base..head", commits.join(" | "));

// the export of the patch over the three paths
const patchFile = OUT + "/r-18-pr443-3paths.diff";
if (existsSync(patchFile)) { console.log("FAIL patch file exists; refuse overwrite"); process.exit(2); }
const patchBuf = git("diff", "--no-color", "--no-ext-diff", P1, PM, "--", ...THREE);
writeFileSync(patchFile, patchBuf);
console.log("patch " + patchFile + " size " + patchBuf.length + " sha256 " + sha(patchBuf));

function plusMinus(diffText) {
  const per = {};
  let cur = null, inHunk = false;
  for (const l of diffText.split("\n")) {
    if (l.startsWith("diff --git ")) { const m = l.match(/ b\/(.+)$/); cur = m[1]; per[cur] = []; inHunk = false; continue; }
    if (l.startsWith("@@")) { inHunk = true; continue; }
    if (!inHunk || cur === null) continue;
    if (l.startsWith("+") || l.startsWith("-") || l.startsWith("\\")) per[cur].push(l);
  }
  return per;
}
const pPatch = plusMinus(patchBuf.toString("utf8"));
const dBH = plusMinus(git("diff", "--no-color", "--no-ext-diff", BASE, H, "--", ...THREE).toString("utf8"));
for (const f of THREE) {
  const a = pPatch[f] || [], b = dBH[f] || [];
  const same = a.length === b.length && a.every((x, i) => x === b[i]);
  ok(same, "5. +/- lines of " + f + " equal the patch's, in order", "patch " + a.length + " lines, branch " + b.length + " lines; sha patch " + sha(a.join("\n")) + " branch " + sha(b.join("\n")));
}
ok(Object.keys(pPatch).length === 3 && Object.keys(dBH).length === 3, "5. three files in each", Object.keys(pPatch).join(",") + " / " + Object.keys(dBH).join(","));

// step 2: the fence
const appr = show(APPROVED, APPROVED_PATH).split("\n");
const i1 = appr.findIndex((l) => l.startsWith("1. **N2 goes in"));
const f1 = appr.indexOf("```", i1);
const f2 = appr.indexOf("```", f1 + 1);
ok(i1 >= 0 && f1 > i1 && f2 === f1 + 2, "2. item 1 holds one fence line", "item line " + (i1 + 1) + " fences at " + (f1 + 1) + "," + (f2 + 1));
const FENCE = appr[f1 + 1];
console.log("2. fence size " + bytes(FENCE) + " sha256 " + sha(FENCE));

// step 3
function joinP(src) {
  const L = src.split("\n");
  const s = L.findIndex((l) => l.trim() === '<p className="open-during-export-text">');
  const e = L.findIndex((l, i) => i > s && l.trim() === "</p>");
  if (s < 0 || e < 0) return null;
  return L.slice(s + 1, e).map((l) => l.trim()).join(" ");
}
const jH = joinP(show(H, ASK));
ok(jH === FENCE, "3. head join equals the fence", "size " + (jH === null ? "none" : bytes(jH)));
const jB = joinP(show(BASE, ASK));
console.log("3. base join: " + jB);
const patchOld = (pPatch[ASK] || []).filter((l) => l.startsWith("-") && !l.slice(1).trim().startsWith("*")).map((l) => l.slice(1).trim()).join(" ");
console.log("3. patch '-' join of the <p> lines: " + patchOld);
ok(jB !== null && jB.startsWith("[P6 placeholder] "), "3. base join starts with the mark");
ok(jB === patchOld, "3. base join equals main's Old as the patch's '-' lines hold it (mark included)");
ok(jB === "[P6 placeholder] " + patchOld.replace(/^\[P6 placeholder\] /, ""), "3. base join equals the mark plus main's Old without its mark");

// step 4
const tsrc = show(H, TEST);
const TL = tsrc.split("\n");
const NAME = "the ask's line is the sitting script's words";
const nameLines = TL.map((l, i) => [i + 1, l]).filter(([, l]) => l.includes('"' + NAME + '"'));
console.log("4. lines holding the quoted name: " + nameLines.map(([n]) => n).join(","));
const assertLines = TL.map((l, i) => [i + 1, l]).filter(([, l]) => l.includes('"' + NAME + '").toBe('));
ok(assertLines.length === 1, "4. one assertion line with the name and .toBe(", "count " + assertLines.length + " at " + assertLines.map(([n]) => n).join(","));
let literal = null;
if (assertLines.length === 1) {
  const l = assertLines[0][1];
  const k = l.indexOf('.toBe("') + 7;
  const e = l.lastIndexOf('");');
  literal = l.slice(k, e);
}
ok(literal === FENCE, "4. toBe literal equals the fence", literal === null ? "none" : "size " + bytes(literal) + " sha256 " + sha(literal));
const fenceCount = tsrc.split(FENCE).length - 1;
ok(fenceCount === 1, "4. the fence stands once in the test file", "count " + fenceCount);

// KL
const klB = show(BASE, KL), klH = show(H, KL);
const lB = klB.split("\n"), lH = klH.split("\n");
const numsAt = (L) => L.map((l, i) => [i + 1, l]).filter(([, l]) => /^\d+\. /.test(l)).map(([n, l]) => [n, parseInt(l)]);
const nB = numsAt(lB);
ok(nB[nB.length - 1][1] === 77, "cut: base's last numbered item is 77", "line " + nB[nB.length - 1][0]);
ok(!lB.some((l) => l.startsWith("88.")), "cut: no line starts 88. at base");
ok(klB.endsWith("\n") && !klB.endsWith("\n\n"), "cut: base ends with one LF");

// main's three lines and the fences
const klM = show(PM, KL).split("\n");
const m88 = klM.map((l, i) => i).filter((i) => klM[i].startsWith("88. "));
ok(m88.length === 1, "main: one line starts '88. '", "count " + m88.length);
const mItem = klM[m88[0]] + "\n" + klM[m88[0] + 1];
const mCom = klM[m88[0] + 2];
ok(bytes(mItem) === 1356 && sha(mItem) === "b1d9bd12222f171afe0c99a4d6ea7b4a7611c28ca9e0a8eb0968238cf2d49a80", "main item 1356 / b1d9bd12", bytes(mItem) + " " + sha(mItem));
ok(bytes(mCom) === 2619 && sha(mCom) === "eb50bc4fa8d9ee938a363132cae6f051ba5b6701800b29ade8bdf6356072cdf7", "main comment 2619 / eb50bc4f", bytes(mCom) + " " + sha(mCom));
const rl = show(ZS, RULING).split("\n");
const F = {};
for (let i = 0; i < rl.length; i++) {
  const m = rl[i].match(/^Fence ([A-H]):$/);
  if (!m) continue;
  const o = rl.indexOf("```", i + 1);
  const c = rl.indexOf("```", o + 1);
  if (c !== o + 2) { console.log("FAIL fence " + m[1] + " is not one line"); fails++; }
  F[m[1]] = rl[o + 1];
}
ok(Object.keys(F).join("") === "ABCDEFGH", "ruling: fences A to H in order", Object.keys(F).join(""));
console.log("fence sizes " + "ABCDEFGH".split("").map((k) => bytes(F[k])).join(" "));
const rep1 = (s, a, b, lab) => { const n = s.split(a).length - 1; ok(n === 1, "anchor " + lab + " stands once", "count " + n); return s.split(a).join(b); };
const tItem = rep1(mItem, F.A, F.B, "A in main's item");
let tCom = rep1(mCom, F.C, F.D, "C in main's comment");
tCom = rep1(tCom, F.E, F.F, "E");
tCom = rep1(tCom, F.G, F.H, "G");
ok(bytes(tItem) === 1316 && sha(tItem) === "fbc46a278124cde492d0f2c64e8c643c7f67170249adb799046f3f880081b3e4", "built item 1316 / fbc46a27", bytes(tItem) + " " + sha(tItem));
ok(bytes(tCom) === 3057 && sha(tCom) === "2b99e5409c6b550c71bb4c845e348e3893e41f5efd50b284c6097eea930a24a9", "built comment 3057 / 2b99e540", bytes(tCom) + " " + sha(tCom));

const h88 = lH.map((l, i) => i).filter((i) => lH[i].startsWith("88."));
ok(h88.length === 1, "6. 88 stands once at head", "count " + h88.length + " at line " + h88.map((i) => i + 1).join(","));
const hItem = lH[h88[0]] + "\n" + lH[h88[0] + 1];
const hCom = lH[h88[0] + 2];
ok(bytes(hItem) === 1316 && sha(hItem) === "fbc46a278124cde492d0f2c64e8c643c7f67170249adb799046f3f880081b3e4", "6. head item at the ruling's 1316 / fbc46a27", bytes(hItem) + " " + sha(hItem));
ok(bytes(hCom) === 3057 && sha(hCom) === "2b99e5409c6b550c71bb4c845e348e3893e41f5efd50b284c6097eea930a24a9", "6. head comment at the ruling's 3057 / 2b99e540", bytes(hCom) + " " + sha(hCom));
ok(hItem === tItem && hCom === tCom, "6. head item and comment equal fences A to H applied to main's lines");
ok(klH.split(tItem).length - 1 === 1 && klH.split(tCom).length - 1 === 1, "6. item and comment each stand once");
const expect = klB + "\n" + tItem + "\n" + tCom + "\n";
ok(klH === expect, "6. head KL equals base + empty line + the three lines, each LF-ended", "head " + bytes(klH) + " expected " + bytes(expect));
ok(lH[h88[0] - 1] === "" && lH[h88[0] - 2] === lB[lB.length - 2], "6. after item 77's comment line, one empty line between");

// ascent within the section
const sIdx = lH.findIndex((l) => l.startsWith("## On main since v0.1.0"));
let eIdx = lH.findIndex((l, i) => i > sIdx && l.startsWith("## "));
if (eIdx < 0) eIdx = lH.length;
console.log("6. section heading line " + (sIdx + 1) + ": " + lH[sIdx]);
console.log("6. section ends before line " + (eIdx + 1) + " of " + lH.length + (eIdx === lH.length ? " (end of file)" : ""));
const secNums = numsAt(lH.slice(sIdx, eIdx)).map(([, n]) => n);
console.log("6. section numbers: " + secNums.join(" "));
const asc = sIdx >= 0 && secNums.every((n, i) => i === 0 || n > secNums[i - 1]);
ok(asc, "6. numbers ascend within the section, read to its end", secNums.length + " items, from " + secNums[0] + " to " + secNums[secNums.length - 1]);
const allHeads = lH.map((l, i) => [i + 1, l]).filter(([, l]) => l.startsWith("## "));
console.log("6. every ## heading at head: " + allHeads.map(([n, l]) => n + " " + l.slice(0, 60)).join(" | "));

// step 7 numstat
const ns = git("diff", "--numstat", BASE, H).toString().trim().split("\n").map((l) => l.split("\t"));
console.log("7. numstat: " + ns.map((r) => r.join(" ")).join(" | "));
const want = { [ASK]: "5/3", [TEST]: "2/0", [WALK]: "1/1", [KL]: "4/0" };
ok(ns.length === 4 && ns.every((r) => want[r[2]] === r[0] + "/" + r[1]), "7. numstat equals the declaration");
const total = ns.reduce((s, r) => s + Number(r[0]) + Number(r[1]), 0);
ok(total <= 40, "7. total within the ceiling of 40", "total " + total);

// step 8
for (const f of [ASK, TEST, WALK, KL]) {
  const b = git("show", BASE + ":" + f), h = git("show", H + ":" + f);
  console.log("8. " + f + " base " + b.length + " " + sha(b) + " head " + h.length + " " + sha(h));
}
// head tree equals the worktree's committed tree
console.log("FAIL lines: " + fails);
console.log(fails === 0 ? "REVIEWER BYTE CHECK OK" : "REVIEWER BYTE CHECK FAIL");
process.exit(fails === 0 ? 0 : 1);
```

The output (r-19-bytecheck.log), whole:
```
1. base 270ab47fa7e4cfcdcb601b8c129267860263a945 head d6a661226be540d423a89e2a04751d98bc771822
ok   1. base is 270ab47f
ok   1. one commit in base..head :: d6a661226be540d423a89e2a04751d98bc771822 270ab47fa7e4cfcdcb601b8c129267860263a945
patch D:/wt-data/n2twin-gate-1218/r/r-18-pr443-3paths.diff size 6317 sha256 da695a2562166870a1e6942b0bbb0c61a7ff125f515bf6f960f0e3e2a481c45d
ok   5. +/- lines of frontends/shell/MANUAL-WALKTHROUGH.md equal the patch's, in order :: patch 2 lines, branch 2 lines; sha patch 7df55401bdf4bf9e1aa73fa4595625ed8bb0ace8537ccee2b36d96acea51c75a branch 7df55401bdf4bf9e1aa73fa4595625ed8bb0ace8537ccee2b36d96acea51c75a
ok   5. +/- lines of frontends/shell/src/App.selection.test.tsx equal the patch's, in order :: patch 2 lines, branch 2 lines; sha patch 7aaaa675f1534c12cd146d86723dc3fd9c063a0fbb3f29cabeebe23eebfcf557 branch 7aaaa675f1534c12cd146d86723dc3fd9c063a0fbb3f29cabeebe23eebfcf557
ok   5. +/- lines of frontends/shell/src/feature/OpenDuringExportAsk.tsx equal the patch's, in order :: patch 8 lines, branch 8 lines; sha patch 5e44a58ecf1ac06fc6ba371179219e6c9403fa5d201c0c0909fc1ee256866f60 branch 5e44a58ecf1ac06fc6ba371179219e6c9403fa5d201c0c0909fc1ee256866f60
ok   5. three files in each :: frontends/shell/MANUAL-WALKTHROUGH.md,frontends/shell/src/App.selection.test.tsx,frontends/shell/src/feature/OpenDuringExportAsk.tsx / frontends/shell/MANUAL-WALKTHROUGH.md,frontends/shell/src/App.selection.test.tsx,frontends/shell/src/feature/OpenDuringExportAsk.tsx
ok   2. item 1 holds one fence line :: item line 11 fences at 13,15
2. fence size 312 sha256 af9a42f5a990b19443890e4381713c8072e6279c577ff37aad2e8e38c22838c3
ok   3. head join equals the fence :: size 312
3. base join: [P6 placeholder] An export of the open dataset is still running. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and the export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.
3. patch '-' join of the <p> lines: [P6 placeholder] An export of the open dataset is still running. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and the export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.
ok   3. base join starts with the mark
ok   3. base join equals main's Old as the patch's '-' lines hold it (mark included)
ok   3. base join equals the mark plus main's Old without its mark
4. lines holding the quoted name: 938,939
ok   4. one assertion line with the name and .toBe( :: count 1 at 939
ok   4. toBe literal equals the fence :: size 312 sha256 af9a42f5a990b19443890e4381713c8072e6279c577ff37aad2e8e38c22838c3
ok   4. the fence stands once in the test file :: count 1
ok   cut: base's last numbered item is 77 :: line 576
ok   cut: no line starts 88. at base
ok   cut: base ends with one LF
ok   main: one line starts '88. ' :: count 1
ok   main item 1356 / b1d9bd12 :: 1356 b1d9bd12222f171afe0c99a4d6ea7b4a7611c28ca9e0a8eb0968238cf2d49a80
ok   main comment 2619 / eb50bc4f :: 2619 eb50bc4fa8d9ee938a363132cae6f051ba5b6701800b29ade8bdf6356072cdf7
ok   ruling: fences A to H in order :: ABCDEFGH
fence sizes 92 52 132 88 244 392 70 404
ok   anchor A in main's item stands once :: count 1
ok   anchor C in main's comment stands once :: count 1
ok   anchor E stands once :: count 1
ok   anchor G stands once :: count 1
ok   built item 1316 / fbc46a27 :: 1316 fbc46a278124cde492d0f2c64e8c643c7f67170249adb799046f3f880081b3e4
ok   built comment 3057 / 2b99e540 :: 3057 2b99e5409c6b550c71bb4c845e348e3893e41f5efd50b284c6097eea930a24a9
ok   6. 88 stands once at head :: count 1 at line 581
ok   6. head item at the ruling's 1316 / fbc46a27 :: 1316 fbc46a278124cde492d0f2c64e8c643c7f67170249adb799046f3f880081b3e4
ok   6. head comment at the ruling's 3057 / 2b99e540 :: 3057 2b99e5409c6b550c71bb4c845e348e3893e41f5efd50b284c6097eea930a24a9
ok   6. head item and comment equal fences A to H applied to main's lines
ok   6. item and comment each stand once
ok   6. head KL equals base + empty line + the three lines, each LF-ended :: head 283241 expected 283241
ok   6. after item 77's comment line, one empty line between
6. section heading line 242: ## On main since v0.1.0 — not in any release yet
6. section ends before line 585 of 584 (end of file)
6. section numbers: 17 18 19 20 21 22 23 24 25 26 27 28 30 31 32 33 34 35 36 37 38 39 40 41 45 46 47 51 52 53 54 55 56 57 58 59 60 61 62 64 65 66 67 68 69 70 71 72 73 74 75 76 77 88
ok   6. numbers ascend within the section, read to its end :: 54 items, from 17 to 88
6. every ## heading at head: 242 ## On main since v0.1.0 — not in any release yet
7. numstat: 4 0 KNOWN-LIMITATIONS.md | 1 1 frontends/shell/MANUAL-WALKTHROUGH.md | 2 0 frontends/shell/src/App.selection.test.tsx | 5 3 frontends/shell/src/feature/OpenDuringExportAsk.tsx
ok   7. numstat equals the declaration
ok   7. total within the ceiling of 40 :: total 16
8. frontends/shell/src/feature/OpenDuringExportAsk.tsx base 3941 a0d5d11653e04e5983d5a5ea9a9c5751f82ca268de519468068803401a8d80d1 head 4128 e96f5cdd50a729e5cedc59abe8e2ed5be830d1d946afd1fb2d477785c83a8c1c
8. frontends/shell/src/App.selection.test.tsx base 79624 8f2c87ab70b26a3315f9367f4190cb6f2765e1d04c1b610816407eb3cd587e5f head 80249 b272bfe0a83175e440ea6b35ddb0ec9486833555d6494d614684fbe3a90aee3d
8. frontends/shell/MANUAL-WALKTHROUGH.md base 425887 53d4d8ac0252fbcaa02a0e3bb01c847331199a0cb9185cd029ebea6442a99879 head 425621 557a4c1942527652d5e0170268e322b9cf4705d5b6c444f033296686090924a0
8. KNOWN-LIMITATIONS.md base 278865 13cbc3a7704c167e887f06acf755c38ca7b95a35307e232dd5b0de489c5a81d9 head 283241 0268dd578aa147a2a0f754527f2cc11f50357baf790c3edfad75342fe773546a
FAIL lines: 0
REVIEWER BYTE CHECK OK
```
Notes on reading this output:
- **The exported patch** is 6317 bytes, sha256 da695a25…c45d. That equals the worker's w-01 figures.
- **Step 3:** the form says "'[P6 placeholder] ' plus main's Old". I tested both readings: main's Old with the mark, and main's Old without it. Both pass.
- **"section ends before line 585 of 584":** this counts the empty string that follows the file's final LF. The file has 583 lines, and the section runs to the end of the file. My awk check in 2a confirms this.
- **Numstat** (`git diff --numstat BASE...H`, exit 0, r-14):
```
4	0	KNOWN-LIMITATIONS.md
1	1	frontends/shell/MANUAL-WALKTHROUGH.md
2	0	frontends/shell/src/App.selection.test.tsx
5	3	frontends/shell/src/feature/OpenDuringExportAsk.tsx
```
  The total is 16, within the ceiling of 40, with 0 deletions in KNOWN-LIMITATIONS. `git show --stat H` (exit 0) agrees: 4 files changed, 12 insertions(+), 4 deletions(-).

## Check 2: the worker's observations against its logs

I pulled whole lines with tail, grep and cat into r-21, r-22 and r-23; each extraction exited 0.

- **vitest, w-13-vitest.log** (14 lines):
```
 Test Files  1 passed (1)
      Tests  32 passed (32)
rc=0
```
- **M-N2, w-18-mn2.log**, whole apart from the two-line Node deprecation notice:
```
sha256 before e96f5cdd50a729e5cedc59abe8e2ed5be830d1d946afd1fb2d477785c83a8c1c
lines before:
        An export of the open dataset was running when this open was asked for. Keep exporting, and the new dataset is not opened. Cancel the export
        and go on, and an export still running is asked to stop and the new dataset is opened if its open is admitted; the dataset it replaces is
        closed once the export has ended.
lines after:
        [P6 placeholder] An export of the open dataset is still running. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and the
        export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.
vitest exit code 1
RESTORED
sha256 after e96f5cdd50a729e5cedc59abe8e2ed5be830d1d946afd1fb2d477785c83a8c1c EQUAL
rc=0
```
  The sha256 before and after equals H's blob of OpenDuringExportAsk.tsx (my step 8). So the mutation ran at H, not on an uncommitted tree. The script w-16-mn2.mjs splices BASE's own `<p>` lines back in and restores the file by `git checkout --`.
- **The mutation's vitest log, w-17-mn2-vitest.log**, by grep:
```
13:     × RB12a: Keep exporting opens nothing, leaves the handle unchanged, closes nothing and queues nothing, and the export reaches its outcome 45ms
15: Test Files  1 failed (1)
16:      Tests  1 failed | 31 passed (32)
29:AssertionError: the ask's line is the sitting script's words: expected '[P6 placeholder] An export of the ope…' to be 'An export of the open dataset was run…' // Object.is equality
32:Received: "[P6 placeholder] An export of the open dataset is still running. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and the export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended."
```
  RB12a failed at the named assertion, and the received value starts as the form predicts. The other 31 tests passed, RB12b to RB12d among them. The worker's report calls this an observation and says it was not a verify-mutation run. That is accurate.
- **Cites, w-21-cites.log** (last lines):
```
269:verify:cites PASS — every rooted (in-tree) path:line reference across 3902 file(s) resolves. (267 loose reference(s) advised above.)
270:rc=0
```
- **Quotes, w-22-quotes.log** (last lines):
```
38:verify:quotes PASS — 167 checked, 136 verified, 30 baselined, 1 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 950 ruling cites resolved, 0 ruling-cite errors.
39:rc=0
```
- **w-19 numstat** equals mine. **w-20 porcelain** is empty.
- **w-15-bytecheck-head.log** ends `BYTE CHECK OK` / `rc=0`. Its figures (fence 312 af9a42f5…, item 1316 fbc46a27…, comment 3057 2b99e540…, the step 8 sizes and hashes) equal mine. Its ascent line reads `section lines 241-583`.

The observations stand.

## Check 2a: the two points by my own commands, and the two scripts

**Point 1: the assertion's literal.** I used shell tools, separately from my node script (r-30-twopoints.log; every command exited 0, and cmp exited 0):
```
show-rc=0
fence-rc=0
313 D:/wt-data/n2twin-gate-1218/r/r-28-fence.txt
af9a42f5a990b19443890e4381713c8072e6279c577ff37aad2e8e38c22838c3 *-
lines with the name and .toBe(:
939:    expe
grep-rc=0
af9a42f5a990b19443890e4381713c8072e6279c577ff37aad2e8e38c22838c3 *-
cmp-rc=0
fence occurrences in test file:
1
```
- The fence is line 14 of the approved draft at 15b9e199: 312 bytes plus LF.
- One line (939) holds the name followed by `.toBe(`.
- Its literal is byte-equal to the fence.
- The fence stands on one line of the test file, and my node script counted 1 occurrence.

Line 938 is the M-N2 comment. It also holds the quoted name, which is what tripped the worker's first script. Point 1 holds.

**Point 2: the ascent.** I ran awk over KNOWN-LIMITATIONS at H (r-32-ascent.log, exit 0):
```
start 242: ## On main since v0.1.0 — not in any release yet
count 54 last 88 bad 0 lines 583
nums 17 18 19 20 21 22 23 24 25 26 27 28 30 31 32 33 34 35 36 37 38 39 40 41 45 46 47 51 52 53 54 55 56 57 58 59 60 61 62 64 65 66 67 68 69 70 71 72 73 74 75 76 77 88
```
The file's only headings are line 1 (`# Known limitations — Spatial IDE v0.1.0`) and line 242. So the section runs from line 242 to the end of the file. All 54 numbers ascend, and none is out of order. Point 2 holds.

**The scripts' difference.** I ran `diff w-05-bytecheck.mjs w-07-bytecheck.mjs` (exit 1, the files differ; r-24):
```
83c83
< const tl = tsrc.split("\n").filter((l) => l.includes('"' + name + '"'));
---
> const tl = tsrc.split("\n").filter((l) => { const k = l.indexOf('"' + name + '"'); return k >= 0 && l.indexOf(".toBe(", k) >= 0; });
143c143
< const sIdx = khl.findIndex((l) => l.trim() === "## On main since v0.1.0");
---
> const sIdx = khl.findIndex((l) => l.trim().startsWith("## On main since v0.1.0"));
```
`cmp` of this against the first 394 bytes of the worker's w-08-script-diff.txt exited 0, so the recorded difference is the true one. Only the two changes that ADV-2026-12-18-18 item 2 ordered are present.

**Does the new script check less than the form asks? Yes, in two places.** Neither is in the two-line difference: both were the same in the first script. My own check covers both and finds no difference.
- **Step 5.** `perFile` compares the '-' lines and the '+' lines of each file as two separate sequences. It does not compare the single sequence of '-' and '+' lines in their order. I compared the single sequence for each file, and it is equal (r-19, the three "5." lines).
- **Step 6, "they follow item 77's comment line".** The byte check tests only that the line before the empty line is the base's last line. It does not itself test that this line is item 77's comment. The worker's KL script did test that before it wrote (w-03-kl.log, per worker report 1: `ok last numbered item = 77`, `item 77 spans 4 lines; last line starts "    <!-- The advisor's wording under the human's delegation "`). I checked it too: the base's last numbered item is 77 at line 576, no item follows it, and the diff context shows the base's last line is item 77's `<!--` comment.

One more weakness, which is not a shortfall on this run: the new script does not assert that the section heading was found (sIdx >= 0). On this tree it was found (`section lines 241-583`, 0-based), so the ascent ran over the right range.

## Check 3: every clause of item 88 and of its comment, at H

The code is at H, read by symbol. All 38 clauses hold.

**The item: 11 clauses, all hold.**
- **I1 (bold).** An open asked before the cancelled export has ended asks about that export again. Holds: `confirmOpen` in App.tsx asks whenever `exportRunsRef.current.size !== 0`. `handleExportRunning` deletes a run only inside `report.ended.then`.
- **I2 (bold).** "while no export of the dataset on the map is running, the question's first sentence and last clause are then untrue". Holds, by I7 and I8.
- **I3.** The second dataset is opened after Cancel the export and go on. Holds: AdmissionPanel.tsx `runAdmitPath` awaits `deps.confirmOpen()` and goes on to `deps.onAdmitted` when the answer is true. `answerOpenAsk(true)` calls `ask.answer(true)`.
- **I4.** "The export has been asked to stop". Holds: `answerOpenAsk(true)` calls `run.cancel()` for each run. The Save-picker window is disclosed in C24.
- **I5 (fence B).** "the app treats it as running until it has ended". Holds: `exportRunsRef.current.delete(id)` runs only in `report.ended.then`.
- **I6.** A third open in that time brings the same question. Holds: `confirmOpen` tests size only.
- **I7.** The quoted first sentence is untrue: the export is of the first dataset. Holds. In `handleExportRunning`, `const resource = admittedDatasetRef.current` at the report, and `handleAdmitted` writes that ref first (the "N8 fix" line). The quoted sentence equals the start of the ask's line at H (the fence).
- **I8.** On Cancel the export and go on, the second dataset is closed as soon as the third opens, not once the export has ended. The quoted last clause stands in the ask's line. Holds:
  - workspaceState.ts `admit` takes `drawOrder[0]` off the old resource's consumers.
  - The only consumers in product code are the view (App.tsx's `[admitted]` effect) and the export runs (`handleExportRunning`); git grep on `consumer.acquired` and `consumer.released` confirms this.
  - `selectClosable` returns a resource with no consumer, and App.tsx's close effect closes it on `workspace.resources`.
- **I9.** On Keep exporting, the third dataset is not opened, the second stays and the stop request is not taken back. Holds:
  - `runAdmitPath` returns null on false; refusal `open.dropped`.
  - `answerOpenAsk(false)` calls no `cancel`.
  - No code undoes `cancelChosen` or a cancel.
- **I10.** Either way, the first dataset is closed when its export has ended. Holds: `consumer.released` fires in `ended.then`, and the close effect follows.
- **I11.** "This is read from the code." Holds, as provenance.

**The comment: 27 clauses, all hold.**
- **C1.** The advisor's wording under the delegation of 2026-11-13, ruled in ADV-2026-12-16-05 item 1 on lead-data's draft. Holds: that ruling's item 1 takes lead-data's words "as mine", read at ZS.
- **C2.** The case the human accepted in approving ADV-2026-12-15-09; the approved draft's item 2. Holds: the approval file's line 7 approves ADV-2026-12-15-09, and the draft's item 2 is the rare case.
- **C3.** "placed by ADV-2026-12-15-10 item 6". Holds: that item places N2's piece and names its twin's node. (These are record clauses, unchanged from main.)
- **C4.** D-1 of G-N2's form, read by both build gates at 3dc446a6 (architect section 2 and finding 2; reviewer section 3). Holds: the form names D-1; the architect gate has "## 2. N2's edge, D-1" and finding 2; the reviewer gate has "## 3. N2's edge, D-1" (r-58).
- **C5.** The bold first sentence and line break are this file's form for an item. Holds: 74 of 74 numbered lines at H open "N. **", and item 77's head line ends "**".
- **C6.** The question is `OpenDuringExportAsk`. Holds: App.tsx imports it and renders `{asking && <OpenDuringExportAsk …/>}`.
- **C7.** `confirmOpen` asks whenever `exportRunsRef` holds a run. Holds.
- **C8.** It never compares a run's dataset with the one on the map. Holds: `ExportRun` carries `cancel`, `cancelChosen` and `end`, and no dataset.
- **C9.** `handleExportRunning` binds each run to `admittedDatasetRef.current` when reported. Holds.
- **C10 (fence D).** It removes the run from `exportRunsRef` and releases its consumer only when `ended` resolves. Holds: both statements are inside `report.ended.then`. The branch has no `exportJobs` (git grep on the shell's src finds no match).
- **C11.** `answerOpenAsk(true)` marks the ask's runs and the standing ones and calls each run's cancel. Holds: it loops over `new Set([...ask.runs, ...exportRunsRef.current.values()])`, sets `cancelChosen = true` and calls `run.cancel()`.
- **C12.** `answerOpenAsk(false)` calls none and withdraws nothing. Holds.
- **C13.** `admit` moves the one view to the new dataset. Holds: it rebinds `drawOrder[0]`'s view to `key`.
- **C14.** So the dataset on the map, with no export, is left with no consumer. Holds, as in I8.
- **C15.** The close effect closes at once each dataset `selectClosable` returns. Holds.
- **C16.** The dataset whose export is ending keeps that export's consumer until `ended` resolves. Holds.
- **C17 (fence F).** With an export of the dataset on the map running beside it, the first sentence is true and the last clause holds for that dataset. Holds: that run is in `exportRunsRef`, bound to the dataset on the map, and its consumer keeps that dataset open until its own `ended` resolves.
- **C18 (fence F).** publish.rs registers a prepare under a key made from its dataset's handle (`prepare_cancel_key`). Holds:
  - publish.rs `prepare_cancel_key` formats `PREPARE_CANCEL_KEY_PREFIX` with `dataset_handle`.
  - publish.rs `with_registered_cancel` inserts under it.
  - commands.rs `binding_publish_prepare` calls both.
- **C19 (fence F).** An execute is registered under its attempt id (`run_exclusive`). Holds: publish.rs `run_exclusive` does `try_insert(key)`, and commands.rs `binding_publish_execute` calls `publish::run_exclusive(&running, &attempt_id, …)`.
- **C20 (fence F).** "whether one can be started in that time was not read". Holds, as a disclosure. I did not read the UI path either.
- **C21.** Nothing in the code bounds how long an export takes to end after it is asked to stop. Holds:
  - No timer or race in App.tsx's run handling or in PublishPanel.tsx (grep for setTimeout, Promise.race and timeout: no match).
  - `run_exclusive` and `with_registered_cancel` await `body` to completion.
  - kernel/src/publish/mod.rs at H calls its write, create and sync terms "**unbounded**".
- **C22.** A late cancel in a large export is not measured (the reviewer's section 3). Holds, as a disclosure; the cite resolves (C4).
- **C23.** Whether the window takes input while the Save picker is open is not settled. Holds, as a disclosure; the record cite is unchanged from main.
- **C24.** During the picker a cancel finds no token and stops nothing. Holds:
  - commands.rs `binding_publish_prepare` awaits the picker (`rx.await`) before `with_registered_cancel`, and its MF1 doc says the token's life starts after the picker.
  - PublishPanel.tsx `reportPrepareRun`'s cancel is `publishCancel(prepareCancelKey(datasetHandle))`, and nothing latches it for later.
- **C25 (fence H).** The item lacks main's clause on the Jobs list, which this version does not have. Holds:
  - git grep -i "jobs" over the shell's src and src-tauri/src at H finds only two code comments (WorkingCanvas.tsx, candidateArmSession.ts).
  - There is no `exportJobs` and no Jobs list.
  - My byte check shows fence A was removed.
- **C26 (fence H).** This comment's words on what a run is removed from and how a run is registered are those of ADV-2026-12-18-13. Holds: my byte check shows that fences D and F stand from the ruling.
- **C27 (fence H).** The form, the consults and the directive this comment names are on main and not in the branch's tree or history. Holds, from r-47-records.sh → r-48-records.log (exit 0):
```
at-main-rc=0 at-head-rc=128 head-history-commits=0 state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md
at-main-rc=0 at-head-rc=128 head-history-commits=0 state/consults/2026-12-15-advisor-draft-adv-2026-12-15-09-for-the-humans-approval-n2-goes-in-as-approved-the-rare-case-into-known-limitations.md
at-main-rc=0 at-head-rc=128 head-history-commits=0 governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md
at-main-rc=0 at-head-rc=128 head-history-commits=0 state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-architect.md
at-main-rc=0 at-head-rc=128 head-history-commits=0 state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-reviewer.md
```
r-47-records.sh, whole:
```sh
#!/bin/sh
WT=D:/wt/n2twin
H=d6a661226be540d423a89e2a04751d98bc771822
ZS=8f5337249366eaead40a99029a919235ba663bf7
for p in \
 state/directives/2026-12-15-the-humans-message-adv-2026-12-14-02-14-07-14-13-and-15-09-approved.md \
 state/consults/2026-12-15-advisor-draft-adv-2026-12-15-09-for-the-humans-approval-n2-goes-in-as-approved-the-rare-case-into-known-limitations.md \
 governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md \
 state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-architect.md \
 state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-reviewer.md
do
  git -C $WT cat-file -e $ZS:$p 2>/dev/null; zs=$?
  git -C $WT cat-file -e $H:$p 2>/dev/null; h=$?
  hist=$(git -C $WT log --format=%h $H -- $p | wc -l)
  echo "at-main-rc=$zs at-head-rc=$h head-history-commits=$hist $p"
done
```
r-57-recs.sh (the record spot-check behind C4 and C22), whole:
```sh
#!/bin/sh
WT=D:/wt/n2twin
ZS=8f5337249366eaead40a99029a919235ba663bf7
echo "== G-N2 form: D-1 mentions"
git -C $WT show $ZS:governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md | grep -c 'D-1'
echo "== architect gate: headings"
git -C $WT show $ZS:state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-architect.md | grep -n -E '^#|^\*\*[0-9]|^[0-9]+\. \*\*|^- \*\*F|Finding|^## ' | cut -c1-110 | head -n 40
echo "== reviewer gate: headings"
git -C $WT show $ZS:state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-reviewer.md | grep -n -E '^#|^## ' | cut -c1-110 | head -n 30
echo "== reviewer gate: lines naming the late cancel or measured in section 3"
git -C $WT show $ZS:state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-reviewer.md | grep -n -i -E 'not measured|unbounded|bounds how long|how long' | cut -c1-200 | head -n 10
```
Its output: 8 lines of the form name D-1; the architect gate has "## 2. N2's edge, D-1" and "2. **D-1 understates the edge.**"; the reviewer gate has "## 3. N2's edge, D-1: cannot say".

**The other changed spans.**
- **W11's New** holds: the ask's line at H is the approved fence with no mark, and ToolSwitch.tsx has no "P6 placeholder".
- **The ask's header comment** holds: the branch's state/drafts/sitting-script-2026-11-24.md holds the fence once, under "**N2, the ask.**".

## Check 4: the ascent

Within "## On main since v0.1.0 — not in any release yet" (line 242, read to the end of the file), the 54 item numbers ascend from 17 to 88, and 88 follows 77 (Check 2a, r-32). The four out-of-order numbers in the v0.1.0 section above it are the branch's own, as ADV-2026-12-18-13 item 4 states.

## Check 5: the form's other lines

- **Scope:** the diff touches exactly the four files the form names, and nothing else.
- **Out-of-scope, against the diff:**
  - The `aria-label` line ("[P6 placeholder] Open while an export runs") appears only as context, unchanged.
  - No styles.css change.
  - KNOWN-LIMITATIONS is only appended; item 77 and every other line are unchanged.
  - No state/ record, sitting folder, e2e file or README is touched.
  - No main merge: one commit whose parent is BASE.
- **One commit:** confirmed in Check 0.
- **The form's Out-of-scope line** asserts that none of §21a's four categories is touched. It names none as touched, so the five-line form stands (ADV-2026-12-18-13 item 7).

## Check 6: the three rules

- **The fence:** lines 20 to 22 of the human's message of 2026-12-17 at ZS, sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9. The form's fence lines have the same sha256, and `cmp` exited 0 (r-54, r-55).
- **Rule 1** (an operation names its records beside its button): not touched, and kept. The '+' lines change the ask's text, a comment, a test assertion, a walkthrough row and a KL item. No button or operation is added, removed or moved: the two `<button>` elements are context only.
- **Rule 2** (scrolling never changes a closed control): not touched, and kept. No handler, control or style line is in the diff.
- **Rule 3** (opening a tool never moves the map): not touched, and kept. No view, camera, fit or layout line is in the diff. The ask still renders inside `"region.layers"` in App.tsx at H, by `{asking && <OpenDuringExportAsk …/>}`.

## Check 7: posture

Posture (a) changes nothing: the diff touches no part of docs/09 (by its headings: Posture, Capability grants, Threats we design for, Local listening sockets, Predicate admission, Telemetry and training, To be specified). It changes one display text, a comment, a test line, a walkthrough row and a KNOWN-LIMITATIONS item, and no grant, socket, filter parsing, telemetry or audit path.
Posture (b) changes nothing: no file of the data plane, admission tickets (ADR-019) or origin admission (ADR-020) is touched, and no kernel, engine or protocol file.
Posture (c) changes nothing: no '+' line adds an `invoke` or any call, and neither commands.rs nor any file under capabilities/ is in the diff.
Posture (d) reaches the shell app only, through the ask's line in the built page (App.tsx imports `OpenDuringExportAsk`, and the app embeds the page); no Rust or Cargo file changes, and no other integration binary is reached.

## Findings

**Correctness:** none.

**Evidence:** none.

**Architecture:** none.

**Documentation**
- **D-1 (a record on main, outside this pull request's files).** The worker's second report is filed at state/consults/gates/2026-12-18-strings-n2-twin-on-release-v0-2-build-worker-report-2.md. Its REPORT PATH line names the first report's path, without "-2". This is for the custodian. I propose no words.

**Notes (not findings)**
- **The worker's new byte-check script** falls short of the form in two places, given in Check 2a: step 5's single '-'/'+' order, and step 6's identity of item 77. It also has no guard on the heading being found. My own check covers both places and finds no difference. Under ADV-2026-12-18-18 item 5 the instrument's faults are no finding.
- **The worker's report-2 discloses one `echo` call** sent only to pass time during the verify-quotes wait. That is against ADV-2026-12-18-11 item 10. It was disclosed and changed nothing.

There are no proposed changes to comments or test text.

## Files read (whole or part)

- **The form** at ZS, whole (r-02).
- **ADV-2026-12-18-13** whole (r-04).
- **ADV-2026-12-18-18** whole (r-05).
- **ADV-2026-12-17-57** whole (r-06).
- **ADV-2026-12-17-53** whole (r-07).
- **ADV-2026-12-18-11** whole (r-08).
- **ADV-2026-12-15-10**, item 6 (r-56).
- **ADV-2026-12-16-05**, items 1 and 7 by grep (r-60).
- **The human's approval file** of 2026-12-15, by grep (r-61).
- **The architect's draft** at ZS, whole (r-09).
- **Main's N2 form** with Amendment 1, whole (r-10).
- **The worker's two reports**, whole (r-11, r-12).
- **The approved draft of ADV-2026-12-15-09** at 15b9e199, whole (r-13).
- **The human's message of 2026-12-17**, lines 20 to 22 (r-54).
- **The diff BASE...H**, whole (r-16), with numstat (r-14) and stat (r-15).
- **At H:**
  - App.tsx: the `handleAdmitted`, `handleExportRunning`, `confirmOpen` and `answerOpenAsk` spans, the close effect, the `[admitted]` effect's opening lines and the `region.layers` slot, plus grep (r-34, r-35).
  - workspaceState.ts: `admit`, the reducer, `selectClosable` (r-36).
  - AdmissionPanel.tsx, by grep (r-37).
  - publish.rs: `prepare_cancel_key`, `RunningPublishes`' doc, `run_exclusive`, `with_registered_cancel` (r-41, r-42).
  - commands.rs: `binding_publish_prepare` and the start of `binding_publish_execute` (r-43, r-44).
  - PublishPanel.tsx: `cancelControlVisible` through `requestPrepareCancel`, `reportPrepareRun`, plus grep (r-45, r-46).
  - App.selection.test.tsx, by script and grep (r-27).
  - KNOWN-LIMITATIONS.md, by script, grep and awk (r-31).
  - The sitting script, by grep (r-49).
  - kernel/src/publish/mod.rs, by grep (r-59).
  - Grep for "jobs" in the shell's src and src-tauri/src (r-39).
  - docs/09, headings (r-50).
  - ADR-019 and ADR-020, Status and Context (r-52, r-53).
- **At ZS:** the G-N2 form and the two G-N2 gate reports, by grep (r-58).
- **The worker's folder:**
  - w-05-bytecheck.mjs and w-08-script-diff.txt, by diff and cmp.
  - w-07-bytecheck.mjs, whole.
  - w-16-mn2.mjs, whole.
  - w-13, w-17, w-18, w-19, w-20, w-21 and w-22, by tail and grep.
  - w-15, whole.
  - w-09, by grep.
  - The folder listing.

REPORT PATH: state/consults/gates/2026-12-18-strings-n2-twin-on-release-v0-2-build-reviewer.md

No call was refused.
