VERDICT: PASS WITH NOTES — item 107's sentence and the walkthrough's rows at 5620d33ff, the narrow gate; texts as ruled yes; other lines main's yes; item 107's clauses true here 4 of 4, at the other piece's head 4 of 4; walkthrough clauses true 18 of 19; row L6 true yes, as conditioned (2 of its older clauses cannot be said without a run); posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 2, blocking 0. `cut/words-rows-on-the-map-when-the-first-load-fails @ 5620d33ff748001a246b4a90eee7d528f76c9ffd`

REPORT PATH: state/consults/gates/2026-12-24-words-rows-on-the-map-when-the-first-load-fails-narrow-gate-reviewer.md

I ran nothing of the app. What I say it shows is read from code. Run facts come from filed reports, which I name. Text outside quote marks and code marks is paraphrase.

**Correctness:** none. **Evidence:** none. **Documentation** (before the merge, by pair, on the advisor's word): F1 and F2, below.

## 1. The texts, by script

Every comparison printed ok, and the script ended ALL OK, rc 0.
- **Item 107:** the new sentence is 226 bytes with the ruling's hash. The old one is gone. The rest of KNOWN-LIMITATIONS.md is main's.
- **P1 to P6:** each is in as the report has it. The first commit equals main plus the six pairs.
- **N6:** the second commit changes one span in one line, `frontends/shell` to `governance/forms/frontends`. Line number 367 is unchanged and names T4 at the new path. Apart from P5, the row is main's.
- **Scope:** two files, 6 lines added and 6 removed (limit 9 and 9).

The script, whole:

```
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const cwd = "D:/wt/words107-1224", B = "bd6b0ad15547086cdd5a2eaa5ab09c3f151c3d9a", M = "16b5d25bf", H = "5620d33ff748001a246b4a90eee7d528f76c9ffd";
const git = (...a) => execFileSync("git", a, { cwd, maxBuffer: 1 << 28 });
const at = (r, p) => git("show", `${r}:${p}`).toString("utf8");
const sha = (s) => createHash("sha256").update(s, "utf8").digest("hex");
const n = (h, x) => h.split(x).length - 1;
const KL = "KNOWN-LIMITATIONS.md", WT = "frontends/shell/MANUAL-WALKTHROUGH.md";
let ok = true;
const chk = (name, c, info = "") => { if (!c) ok = false; console.log(`${c ? "ok  " : "FAIL"} ${name} ${info}`); };
// rulings
const names = git("ls-tree", "--name-only", B, "state/directives/").toString().split("\n");
const r51 = at(B, names.find((x) => x.includes("adv-2026-12-24-51")));
const oldS = /^   Old: (.*)$/m.exec(r51)[1], newS = /^   New: (.*)$/m.exec(r51)[1];
chk("new sentence 226 bytes", Buffer.byteLength(newS) === 226, String(Buffer.byteLength(newS)));
chk("new sentence hash", sha(newS) === "c3fa0d8d966556fc57eddf5df6e24a87639f69052ec6b6d7d3669de778149cdb", sha(newS));
const kb = at(B, KL), kh = at(H, KL);
chk("KL old once at base, 0 at head", n(kb, oldS) === 1 && n(kh, oldS) === 0, `${n(kb, oldS)} ${n(kh, oldS)}`);
chk("KL new 0 at base, once at head", n(kb, newS) === 0 && n(kh, newS) === 1);
chk("KL head == base with the pair", kb.split(oldS).join(newS) === kh);
const line = kh.split("\n").find((l) => l.includes(newS));
const idx = kh.split("\n").indexOf(line);
const title = kh.split("\n").slice(0, idx).reverse().find((l) => /^\d+\. \*\*/.test(l));
chk("KL sentence stands in item 107", title.startsWith("107. "));
// report pairs
const rep = at(B, "state/consults/2026-12-24-the-walkthrough-rows-ac12-and-l6-against-main-reviewer-report.md");
const pairs = [...rep.matchAll(/^\*\*(P\d)[^\n]*\n(?:OLD)\n```\n([\s\S]*?)\n```\nNEW\n```\n([\s\S]*?)\n```/gm)].map((m) => [m[1], m[2], m[3]]);
chk("six pairs in the report", pairs.length === 6, pairs.map((p) => p[0]).join(","));
const wb = at(B, WT), wm = at(M, WT), wh = at(H, WT);
let w = wb;
for (const [p, o, nn] of pairs) {
  chk(`${p} old once at base, 0 at head; new 0 at base, once at head`, n(wb, o) === 1 && n(wh, o) === 0 && n(wb, nn) === 0 && n(wh, nn) === 1);
  w = w.split(o).join(nn);
}
chk("WT first commit == base with six pairs", w === wm);
const op = "frontends/shell/OWNER-INVALIDATION-PREREGISTRATION.md", np = "governance/forms/frontends/OWNER-INVALIDATION-PREREGISTRATION.md";
const a = wm.split("\n"), b = wh.split("\n");
const diff = a.map((l, i) => i).filter((i) => a[i] !== b[i]);
chk("second commit: one line, row N6", a.length === b.length && diff.length === 1 && b[diff[0]].startsWith("| N6 |"));
const x = a[diff[0]], y = b[diff[0]];
let i = 0; while (x[i] === y[i]) i++;
let j = 0; while (x[x.length - 1 - j] === y[y.length - 1 - j]) j++;
console.log("     differing span old:", JSON.stringify(x.slice(i, x.length - j)), "new:", JSON.stringify(y.slice(i, y.length - j)));
console.log("     context new:", JSON.stringify(y.slice(Math.max(0, i - 60), y.length - j + 60)));
chk("N6 path as ruling 55", y.includes(np) && !y.includes(op));
let exists = (p) => { try { git("cat-file", "-e", `${H}:${p}`); return true; } catch { return false; } };
chk("new path exists, old does not", exists(np) && !exists(op));
console.log("     line 367 at new path:", at(H, np).split("\n")[366].slice(0, 200));
// scope
console.log(git("diff", "--numstat", B, H).toString().trim());
console.log(git("diff", "--numstat", M, H).toString().trim());
const ns = git("diff", "--numstat", B, H).toString().trim().split("\n").map((l) => l.split("\t"));
chk("two files only", ns.length === 2 && ns.map((z) => z[2]).sort().join() === [KL, WT].sort().join());
chk("at most 9/9", ns.reduce((s, z) => s + +z[0], 0) <= 9 && ns.reduce((s, z) => s + +z[1], 0) <= 9);
chk("no CR in either file", !kh.includes("\r") && !wh.includes("\r"));
chk("base is the merge base", git("merge-base", B, H).toString().trim() === B);
chk("control: a changed sentence is seen", kb.split(oldS).join(newS + " ") !== kh);
console.log(ok ? "ALL OK" : "SOME FAILED");
```

## 2. Item 107's sentence, at this head

| Clause | Reading (`candidateArmSession.ts`) |
|---|---|
| They stay on the map | True. The look's `onTerminal` clears no tile. Only an ended session does (`endCandidateSession`), which is not a stop by such a row. |
| A later pan or zoom asks for the areas in view | True. The rows give an extent, so the frame is set at the look's end and `onCameraChange` plans. The grid has no edge. The put-off under a full budget is already in the item's comment. |
| In most cases the status line says so | True. With a frame, rows and no plan, `partial-failure` is sent, over budget or not. |
| Item 113 gives the other cases | True. It names a Cancel, a pan before a later load ends with the view over budget, and a changed or unwatchable file. |

**A case neither names:** none in ordinary use. One needs timing: a pan made just before the load fails is still in its short wait, so its plan runs right after and takes the sentence away. That is the "later pan" of the sentence itself.

## 3. The same sentence at 35a09b311

4 of 4 true.
- The branch for a failed look with rows and no plan is the same code there.
- The change is that a failed look is no longer counted after a plan. Item 113 as fenced says this in its third point.
- That point also covers the over-budget case and the first pan after a failure. Cancel and the ended session have their own points.
- Main's shell source has not changed since that branch's base, so taking main in brings no new code to this path.

## 4. The walkthrough's new words

| # | Clause | Reading |
|---|---|---|
| 1 | P1: wait until features stop | Can be done |
| 2 | P1: zoom out by notches until the line comes | True. More tiles are asked for. A filed run took 5 notches. |
| 3 | P1: when to give up | True. The file's end and the render budget are the two stops. |
| 4 | P1: then pan | Can be done |
| 5 | P2: the attribute data the map holds passes the limit | **Not true to the letter, F1** |
| 6 | P2: `colour-refill-300k.parquet` does so, zoomed out | True. The generator asserts both bounds, and the 2026-11-24 series 2 saw the line. |
| 7, 8 | P2: 300,000 features; column `zone` | True |
| 9 | P2: the command | Package, test target and test name exist. It prints where the file lands. |
| 10 | P2: bring that file or another, and record which | Can be done |
| 11 | P3: watch without a pan, then read | True. The look's end plans the shown view. |
| 12 | P4: not staged in this row | True |
| 13 | P4: a file with such a row brings it, in view and within budget | True as conditioned. See lead 1. |
| 14 | P4: item 107; the file of `e2e/broken-row.mjs` | True. Both exist, and the suite opens that file. |
| 15 | P4: ruled and unit-pinned | True (`residencyStatus.test.ts`) |
| 16 | P5: the view settles with no pan; A4 shows it | True |
| 17 | P5: "actually resident" dropped | Nothing lost. The far pan still asks. |
| 18 | P6: the same in Q1 | True |
| 19 | N6's path | True. The file exists and the line names the test. |

**Only a run can show:** how many notches row AC12 needs, that a person can tell when features stop appearing, and that N8's small pan stays on whole tiles after a fit with no first pan.

## 5. Row L6, whole

- **The three quoted sentences** equal the code's strings, with `<N>` for the number.
- **"Never while any covering stream is in flight or queued":** true (`settledState`).
- **Entry 44 and ADR-028 Amendment 1:** the reopen condition is there. The row tells the rest as history.
- **The new bracket:** true, see clauses 12 to 15. String 5 is the fifth string in the code.
- **Cannot be said by reading, both older than this piece:**
  - "(already within budget)". Row L1's own note leaves this to the next sitting.
  - "at settle, string 4's suffix". True when the view settles. If tiles are still queued when the budget fills, it never settles, and the line ends " Filling is paused until the next pan or zoom."

## 6. Posture

- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, or capabilities/: changes nothing.

All three rest on the diff being words in two documents.

## Findings

**F1, Documentation, not blocking.** Item 51, cited in the same sentence, says "The map holds at most 268,435,456 bytes (256 MiB) of attribute data in all". `withinAttributeCeiling` keeps a batch that would pass the limit without its values. With no Colour by, what is held never passes it. The limit's figure is right and no step changes. Not the human's wording. Old occurs once.
```
OLD: one with which the attribute data the map holds passes the limit
NEW: one with which the attribute data the map would hold passes the limit
```

**F2, Documentation, not blocking.** The second commit makes one other sentence of N6 untrue. At 71d16a1170c6 the form stood only under `frontends/shell/`; the new path did not exist. The two cited lines name the same tests at both places. Ruling 55 allows one path only, so this needs the advisor's word. Not the human's wording. Old occurs once.
```
OLD: (Every cite in this row was read at `71d16a1170c6`.)
NEW: (Every cite in this row was read at `71d16a1170c6`, where the preregistration stood under `frontends/shell/`.)
```

**Leads, not findings**
1. **L6's bracket:** a file whose bad row stops the first load before any row arrives shows another sentence. Nothing is drawn, so no area is in view and the clause's condition is not met. Item 107, cited there, says so. If the advisor wants it plain:
```
OLD: A file with a row the map cannot read brings it, when that row's area is in view
NEW: A file with a row the map cannot read brings it, when other rows have reached the map and that row's area is in view
```
2. **The old path** `frontends/shell/OWNER-INVALIDATION-PREREGISTRATION.md` still stands in row N8 and in Part N's opening text, with no line number. This was so before the piece.
3. **L6 when zoomed out:** the paused ending of section 5 could be named at the next sitting.

## Files read, in part or by search

- **At this head, shell:** `residency/candidateArmSession.ts`, `residencyStatus.ts` and its test, `residencyArm.ts`; `streaming/tileViewportStreamManager.ts`; `canvas/WorkingCanvas.tsx`, `limits.ts`, `tileGrid.ts`, `extent.ts`; `App.tsx`; `e2e/broken-row.mjs`, `e2e/colour-refill.mjs`.
- **At this head, Rust:** `engine/src/stream.rs`; `kernel/tests/manual_walkthrough_fixtures.rs`.
- **Documents:** the two files of the piece; ADR-028; the form; ADV-2026-12-24-51, -52 and -55; the reviewer's report on AC12 and L6; the colour-refill series 2 report; the failed-tile build worker's report.
- **At 35a09b311:** the diffs of `candidateArmSession.ts`, `residencyStatus.ts` and `App.tsx`.

## Departures

- Some prints were larger than the tool shows. I reran the parts I needed, cut; no saved copy was opened. For the word diff I used the script and the rows themselves instead.
- docs/09, ADR-019 and ADR-020 were not opened.
- Git printed a "fatal" line where the script asks whether the old path exists. That is the expected answer.
- Both checkouts are unchanged (porcelain count 0 each). My folder holds `texts.mjs`.

No call was refused.

---

*Filed by the custodian as it arrived, (13051 bytes, sha256 a61745fc3afa4a5de0f7e5deaa8a00c4583948aba4173f8560aa43b1a9ceaae3). Its two pairs and the pair of its first lead are taken by the advisor and stand in a third commit, d8c08d9ac; the other two leads wait for the next sitting.*
