VERDICT: PASS WITH NOTES — lost rows at bed07fd1f; own bounds check OK; ceilings over 1 (the new test file, 613 against 520; the total holds, 716 against 744); sights clear; the note's bytes equal; the note 33 of 33 signed; a false complete in the model 0; R1 as predicted; R2 green; mutations 6 of 6 as named; suites 3 of 3; the four words of §9 said; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: `cut/a-tile-that-loses-rows-reads-incomplete @ bed07fd1f286ae8adca07930bd3ce436e4f50d53`, range BASE...HEAD with BASE b5c0c7c9dab386e415b81835494516b2bfee50f4.

Correctness: no blocking finding. Evidence: no blocking finding. Documentation: five findings, to be fixed in the same pull request before the merge; no re-gate. Words for each are under FINDINGS.

---

## CHECK 1. The form's bounds, by own script

`node D:/wt-data/bc-gate-1222/r/r-01-bounds.mjs > D:/wt-data/bc-gate-1222/r/r-02-bounds.out.txt 2>&1`, run once, whole, foreground. **Exit 0.** Script sha256 df5f8c392f57aac367557056a70616100e483bffe0ba08d00462921212148fdd; output sha256 fd9fde950a99ea8c4b031d71414cefda406d57c3c4e70ad6b98f7b43164175f8. The files on disk are authoritative over this copy.

```js
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
const W = "D:/wt/bc-repair-1222";
const BASE = "b5c0c7c9dab386e415b81835494516b2bfee50f4";
const HEAD = "bed07fd1f286ae8adca07930bd3ce436e4f50d53";
const MAIN = "00a9408002fa0f66627f1e7ec206a9e59e892370";
const git = (...a) => execFileSync("git", ["-C", W, ...a], { maxBuffer: 1 << 28 });
const text = (...a) => git(...a).toString("utf8");
const show = (rev, p) => git("show", rev + ":" + p);
const SRC = "frontends/shell/src/";
const TRS = SRC + "canvas/tileResidentSet.ts";
const WC = SRC + "canvas/WorkingCanvas.tsx";
const CAS = SRC + "residency/candidateArmSession.ts";
const UT = SRC + "canvas/tileResidentSet.test.ts";
const LT = SRC + "residency/candidateArmSession.lostRows.test.tsx";
const RT = SRC + "residency/candidateArmSession.realIngest.test.tsx";
const ADR = "docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md";
const FENCE_FILE = "state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-33-lead-a-after-its-architect-gate-the-failed-load-sentence-the-cancel-and-the-note-again.md";
const CEIL = { [TRS]: 70, [WC]: 40, [CAS]: 24, [UT]: 90, [LT]: 520 };
let fails = 0;
let overs = 0;
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fails++;
  console.log((ok ? "OK   " : "FAIL ") + name + ": got " + JSON.stringify(got) + ", want " + JSON.stringify(want));
};

console.log("-- files and ceilings");
const rows = text("diff", "--numstat", BASE + "..." + HEAD).trim().split("\n").map((l) => l.split("\t"));
let total = 0;
for (const [add, del, p] of rows) {
  const n = Number(add) + Number(del);
  if (p in CEIL) {
    total += n;
    if (n > CEIL[p]) overs++;
    console.log((n <= CEIL[p] ? "HELD " : "OVER ") + p + ": " + add + "+" + del + "=" + n + " against " + CEIL[p] + (n > CEIL[p] ? ", over by " + (n - CEIL[p]) : ""));
  } else console.log("NOTE " + p + ": " + add + "+" + del + "=" + n + ", no ceiling in section 7");
}
console.log((total <= 744 ? "HELD " : "OVER ") + "five files in all: " + total + " against 744; the stop is 780, past it: " + (total > 780));
check("files in BASE...HEAD", rows.map((r) => r[2]).sort(), [...Object.keys(CEIL), ADR].sort());

const changed = (p) => text("diff", "-U0", BASE + "..." + HEAD, "--", p).split("\n").filter((l) => /^[+-]/.test(l) && !/^(\+\+\+|---)/.test(l));
const isComment = (l) => /^[+-]\s*(\*|\/\*\*|\/\/)/.test(l) || /^[+-]\s*$/.test(l);
console.log("-- sight 1: candidateArmSession.ts, changed lines that are not comments");
const casCode = changed(CAS).filter((l) => !isComment(l));
for (const l of casCode) console.log("     " + l);
check("the one code line of section 2.3", casCode.map((l) => l[0] + l.slice(1).trim()), ["-standingWithinBudgetComplete = false;", "+standingWithinBudgetComplete = true;"]);
const headCas = show(HEAD, CAS).toString("utf8");
check("it stands in the settled-partial branch", /if \(settled === "settled-partial"\) \{\n(?: {6}.*\n)+? {6}standingWithinBudgetComplete = true;\n {6}return;/.test(headCas), true);

console.log("-- sight 2: strings");
for (const p of [TRS, WC, CAS]) {
  const code = changed(p).filter((l) => !isComment(l)).map((l) => l.replace(/\s\/\/ .*$/, ""));
  if (p !== CAS) for (const l of code) console.log("     " + p.split("/").pop() + " " + l);
  check(p.split("/").pop() + ": changed code lines that hold a quote mark", code.filter((l) => /["'`]/.test(l)), []);
}
const RS = SRC + "residency/residencyStatus.ts";
check("residencyStatus.ts blob equal", text("rev-parse", HEAD + ":" + RS).trim(), text("rev-parse", BASE + ":" + RS).trim());

console.log("-- sight 6: tests");
const utBase = show(BASE, UT);
const utHead = show(HEAD, UT);
check("tileResidentSet.test.ts: the base bytes begin the head", utHead.subarray(0, utBase.length).equals(utBase), true);
check("tests changed or removed (test files in the diff with a removed line)", rows.filter((r) => /\.test\.tsx?$/.test(r[2]) && r[1] !== "0").map((r) => r[2]), []);
const addedTests = [UT, LT].flatMap((p) => changed(p).filter((l) => l[0] === "+"));
check("skip, todo, fails or only in added test lines", addedTests.filter((l) => /\.(skip|todo|fails|only|skipIf|runIf)\b|\b(xit|xdescribe|xtest)\b/.test(l)), []);
const names = addedTests.filter((l) => /^\+\s*it\(/.test(l)).length;
check("new tests", names, 13);

console.log("-- sight 7: the signature of clearTile, and the callers");
const sigs = (rev) => show(rev, WC).toString("utf8").split("\n").filter((l) => /^\s*clearTile\(/.test(l)).map((l) => l.trim());
check("clearTile, interface and method", sigs(HEAD), sigs(BASE));
const prod = text("grep", "-n", "isTileCutShort(", HEAD, "--", "frontends/shell/src").split("\n").filter((l) => l && !/\.test\.tsx?:/.test(l)).map((l) => l.replace(HEAD + ":", ""));
for (const l of prod) console.log("     " + l.slice(0, 200));
check("product callers of isTileCutShort outside its class", prod.filter((l) => l.startsWith(WC) && /tileSet\.isTileCutShort\(k\)/.test(l)).length, 1);

console.log("-- sight 8: the new test file");
const lt = show(HEAD, LT).toString("utf8");
const ltCode = lt.split("\n").filter((l) => !/^\s*(\*|\/\*\*|\/\/)/.test(l));
check("code lines that name ingestTileBatch or TileResidentSet", ltCode.filter((l) => /ingestTileBatch|\bTileResidentSet\b|tileResidentSet"|tileIngest"/.test(l)), []);
const mocks = (s) => [...s.matchAll(/^vi\.mock\("([^"]+)"/gm)].map((m) => m[1]);
check("vi.mock targets equal those of candidateArmSession.realIngest.test.tsx", mocks(lt), mocks(show(HEAD, RT).toString("utf8")));

console.log("-- the note at the end of ADR-028");
const lines = show(MAIN, FENCE_FILE).toString("utf8").split("\n");
const marks = lines.map((l, i) => (l === "```" ? i : -1)).filter((i) => i >= 0);
check("fence marks in the filed ruling", marks.length, 2);
const fence = Buffer.from(lines.slice(marks[0] + 1, marks[1]).join("\n"), "utf8");
const sha = (b) => createHash("sha256").update(b).digest("hex");
check("the fence's size", fence.length, 3414);
check("the fence's sha256", sha(fence), "09e171f8db7d1982cffa282d940c18db0f244faa476bbfdd961afce49b3b8d31");
const adrBase = show(BASE, ADR);
const adrHead = show(HEAD, ADR);
check("ADR-028: the base bytes begin the head (no line above the note changed)", adrHead.subarray(0, adrBase.length).equals(adrBase), true);
const tail = adrHead.subarray(adrBase.length);
check("what was added is one LF, the fence, one LF", tail.equals(Buffer.concat([Buffer.from("\n"), fence, Buffer.from("\n")])), true);
check("ADR-028 on main equals the base", sha(show(MAIN, ADR)), sha(adrBase));

console.log("comparisons failed: " + fails + "; ceilings over: " + overs);
process.exit(fails === 0 ? 0 : 1);
```

Output, whole. My one edit to it: in the two caller lines the file and line are written "path line N", as the brief forbids the colon form.

```
-- files and ceilings
NOTE docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md: 18+0=18, no ceiling in section 7
HELD frontends/shell/src/canvas/WorkingCanvas.tsx: 10+6=16 against 40
HELD frontends/shell/src/canvas/tileResidentSet.test.ts: 51+0=51 against 90
HELD frontends/shell/src/canvas/tileResidentSet.ts: 21+7=28 against 70
OVER frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx: 613+0=613 against 520, over by 93
HELD frontends/shell/src/residency/candidateArmSession.ts: 4+4=8 against 24
HELD five files in all: 716 against 744; the stop is 780, past it: false
OK   files in BASE...HEAD: got ["docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md","frontends/shell/src/canvas/WorkingCanvas.tsx","frontends/shell/src/canvas/tileResidentSet.test.ts","frontends/shell/src/canvas/tileResidentSet.ts","frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx","frontends/shell/src/residency/candidateArmSession.ts"], want ["docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md","frontends/shell/src/canvas/WorkingCanvas.tsx","frontends/shell/src/canvas/tileResidentSet.test.ts","frontends/shell/src/canvas/tileResidentSet.ts","frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx","frontends/shell/src/residency/candidateArmSession.ts"]
-- sight 1: candidateArmSession.ts, changed lines that are not comments
     -      standingWithinBudgetComplete = false;
     +      standingWithinBudgetComplete = true;
OK   the one code line of section 2.3: got ["-standingWithinBudgetComplete = false;","+standingWithinBudgetComplete = true;"], want ["-standingWithinBudgetComplete = false;","+standingWithinBudgetComplete = true;"]
OK   it stands in the settled-partial branch: got true, want true
-- sight 2: strings
     tileResidentSet.ts +  lostIds: Set<bigint>;
     tileResidentSet.ts -    const entry = this.tiles.get(tileKey);
     tileResidentSet.ts -    return entry !== undefined && !entry.partial;
     tileResidentSet.ts +    return this.tiles.has(tileKey) && !this.isTilePartial(tileKey);
     tileResidentSet.ts +    const entry = this.tiles.get(tileKey);
     tileResidentSet.ts +    if (!entry) return false;
     tileResidentSet.ts +    if (entry.partial) return true;
     tileResidentSet.ts +    for (const id of entry.lostIds) if (!this.knownIds.has(id)) return true;
     tileResidentSet.ts +    return false;
     tileResidentSet.ts +  }
     tileResidentSet.ts +  isTileCutShort(tileKey: string): boolean {
     tileResidentSet.ts +    const lostIds = this.tiles.get(tileKey)!.lostIds;
     tileResidentSet.ts +    if (lostIds.size > 0) for (const id of batch.ids) lostIds.delete(id);
     tileResidentSet.ts -      this.tiles.set(tileKey, { batches: [], vertices: 0, features: 0, partial });
     tileResidentSet.ts +      this.tiles.set(tileKey, { batches: [], vertices: 0, features: 0, partial, lostIds: new Set() });
     tileResidentSet.ts -              this.markTilePartial(t);
     tileResidentSet.ts +              this.tiles.get(t)?.lostIds.add(id);
OK   tileResidentSet.ts: changed code lines that hold a quote mark: got [], want []
     WorkingCanvas.tsx -        tileResidentRef.current.evictTile(tileKey);
     WorkingCanvas.tsx +        const inView = currentViewportTileKeysRef.current;
     WorkingCanvas.tsx +        tileResidentRef.current.evictTile(tileKey, { has: (k: string) => k !== tileKey && inView.has(k) });
     WorkingCanvas.tsx -          (k) => tileSet.isTilePartial(k),
     WorkingCanvas.tsx +          (k) => tileSet.isTileCutShort(k),
OK   WorkingCanvas.tsx: changed code lines that hold a quote mark: got [], want []
OK   candidateArmSession.ts: changed code lines that hold a quote mark: got [], want []
OK   residencyStatus.ts blob equal: got "56f7c72ba7481c4c818d3c973763528e4bac900a", want "56f7c72ba7481c4c818d3c973763528e4bac900a"
-- sight 6: tests
OK   tileResidentSet.test.ts: the base bytes begin the head: got true, want true
OK   tests changed or removed (test files in the diff with a removed line): got [], want []
OK   skip, todo, fails or only in added test lines: got [], want []
OK   new tests: got 13, want 13
-- sight 7: the signature of clearTile, and the callers
OK   clearTile, interface and method: got ["clearTile(tileKey: string): void;","clearTile(tileKey) {"], want ["clearTile(tileKey: string): void;","clearTile(tileKey) {"]
     frontends/shell/src/canvas/WorkingCanvas.tsx line 1960:          (k) => tileSet.isTileCutShort(k),
     frontends/shell/src/canvas/tileResidentSet.ts line 154:  isTileCutShort(tileKey: string): boolean {
OK   product callers of isTileCutShort outside its class: got 1, want 1
-- sight 8: the new test file
OK   code lines that name ingestTileBatch or TileResidentSet: got [], want []
OK   vi.mock targets equal those of candidateArmSession.realIngest.test.tsx: got ["@deck.gl/core","../skp/client","../streaming/dataPlaneClient","../streaming/adapterWs","../instrument/residencyInstrument","../diagnostics/log","../canvas/limits"], want ["@deck.gl/core","../skp/client","../streaming/dataPlaneClient","../streaming/adapterWs","../instrument/residencyInstrument","../diagnostics/log","../canvas/limits"]
-- the note at the end of ADR-028
OK   fence marks in the filed ruling: got 2, want 2
OK   the fence's size: got 3414, want 3414
OK   the fence's sha256: got "09e171f8db7d1982cffa282d940c18db0f244faa476bbfdd961afce49b3b8d31", want "09e171f8db7d1982cffa282d940c18db0f244faa476bbfdd961afce49b3b8d31"
OK   ADR-028: the base bytes begin the head (no line above the note changed): got true, want true
OK   what was added is one LF, the fence, one LF: got true, want true
OK   ADR-028 on main equals the base: got "e81e1fc33a067bcf47c6a208583ffe70e0aa370146bfb5270f4a4773cf03c22d", want "e81e1fc33a067bcf47c6a208583ffe70e0aa370146bfb5270f4a4773cf03c22d"
comparisons failed: 0; ceilings over: 1
```

## CHECK 2. The change against the form, by reading

**§2.1, `tileResidentSet.ts`** (all as the form)
- `TileEntry.lostIds`: made empty with the entry (`markTileResidentEmpty`), gone with it (`evictTile`, `clear`).
- `evictTile`: a protected suppressor gets the id in its `lostIds`; its `partial` mark is not touched.
- `addBatch`: takes off the tile's own delivered ids only, from the batch after trimming. So a row trimmed off is not counted as delivered.
- `isTilePartial`: the mark, or a lost id not in `knownIds`, read at the call.
- `isTileComplete`: resident and not `isTilePartial`.
- `isTileCutShort`: the mark alone.
- `markTileComplete`: code unchanged; clears the mark alone.

**§2.2, `WorkingCanvas.tsx`** (as the form)
- `clearTile` passes the last plan's protection with the named key excepted. The signature is equal.
- The latch in `applyTileViewportContext` reads `isTileCutShort`.

**§2.3, `candidateArmSession.ts`** (as the form)
- One code line, in the `settled-partial` branch of `emitResidencyStatus`.

**Sights 3, 4, 5, 9, 10**: none found. In plain terms:
- no other writer of `lostIds`;
- no path where a lost row sets the partial mark;
- the superseded tile is never protected from itself;
- no string, wire form or command is touched;
- nothing outside the declared files.

**Every reader of the three predicates**

| Predicate | Readers | As §2 gives it |
|---|---|---|
| `isTilePartial` | `isTileComplete`, same class; no other product caller | yes |
| `isTileCutShort` | the latch in `applyTileViewportContext` only | yes |
| `isTileComplete` | `isTileCompleteInCandidateSet`, read by the session's `isFillComplete` and by the manager's residency accessor (`isTileResident`), which decides asking again | yes |
| presence alone (`isTileResidentInCandidateSet`) | the unrequested-tile thunks | unchanged, not a completeness read |

**The seam rule** (manager to session to canvas to tile set). I read the consuming side:
- `TileViewportStreamManager.cancelTileStream` calls `onTileSuperseded`, which calls `canvas.clearTile`, then `evictTile`.
- The prune runs before `applyTileViewportContext` replaces the reference, so the protection is the last plan's view, as the comment says.
- S3, S5, S6, S7, S8 and S9 drive that whole path through the real session, manager and canvas.
- No new `pub` item or option without a product caller.

## CHECK 3. A model of my own

- It drives the built `TileResidentSet` and `ingestTileBatch`, types stripped by node.
- The truth they are judged against is my own: what each tile was sent, what is drawn, what was cut short.
- The streams, plan, prune, budget cancel, relinquish, clear and viewport context are my own code, written from the session, manager and canvas as built.
- Run once: `timeout 580 node D:/wt-data/bc-gate-1222/r/r-05-model.mjs 2>&1 | head -c 2000000 > D:/wt-data/bc-gate-1222/r/r-06-model.out.txt`.
- Its last line: `at HEAD, all counts but the failed stream's, in sum: 0`, on which the script exits 0.
- **I did not see the exit code printed**: the tool cut the display, and I did not run it again. I rely on the last line, not on the code.
- A first script (`r-04-smoke.mjs`, exit 0) only showed that the modules load.

**At HEAD, result lines verbatim.** The first three exhaustive scenarios and the one under a cap saw every reachable state.

```
head | two tiles, one shared row | states=264 longest path=14 every reachable state seen | falseComplete=0 falseCompleteAfterFailure=0 viewCompleteRowMissing=0 partialNotExact=0 cutShortNotExact=0 latchByLostAlone=0 drawnTwice=0 overCap=0 stuckIncomplete=0 needlessIncomplete=0 | most re-asks to complete=1 ends over budget=0 clear left tiles=0
head | three tiles share one row | states=4689 longest path=18 every reachable state seen | falseComplete=0 falseCompleteAfterFailure=0 viewCompleteRowMissing=0 partialNotExact=0 cutShortNotExact=0 latchByLostAlone=0 drawnTwice=0 overCap=0 stuckIncomplete=0 needlessIncomplete=0 | most re-asks to complete=1 ends over budget=0 clear left tiles=0
head | chain of two shared rows | states=2271 longest path=26 every reachable state seen | falseComplete=0 falseCompleteAfterFailure=0 viewCompleteRowMissing=0 partialNotExact=0 cutShortNotExact=0 latchByLostAlone=0 drawnTwice=0 overCap=0 stuckIncomplete=0 needlessIncomplete=0 | most re-asks to complete=1 ends over budget=0 clear left tiles=0
head | three tiles under a cap | states=1843 longest path=16 every reachable state seen | falseComplete=0 falseCompleteAfterFailure=0 viewCompleteRowMissing=0 partialNotExact=0 cutShortNotExact=0 latchByLostAlone=0 drawnTwice=0 overCap=0 stuckIncomplete=0 needlessIncomplete=0 | most re-asks to complete=1 ends over budget=1599 clear left tiles=0
head | three tiles, fail, stop and clear | states=25000 longest path=11 cut at the state limit | falseComplete=0 falseCompleteAfterFailure=1435 viewCompleteRowMissing=0 partialNotExact=0 cutShortNotExact=0 latchByLostAlone=0 drawnTwice=0 overCap=0 stuckIncomplete=0 needlessIncomplete=0 | most re-asks to complete=1 ends over budget=5469 clear left tiles=0
head | walks, no cap | walks=20000 steps=800000 rows lost=10056 rows back=9822 | falseComplete=0 falseCompleteAfterFailure=0 viewCompleteRowMissing=0 partialNotExact=0 cutShortNotExact=0 latchByLostAlone=0 drawnTwice=0 overCap=0 stuckIncomplete=0 needlessIncomplete=0 | most re-asks to complete=1 ends over budget=0 clear left tiles=0
head | walks, a cap, first look, stop, clear | walks=20000 steps=800000 rows lost=27065 rows back=22844 | falseComplete=0 falseCompleteAfterFailure=0 viewCompleteRowMissing=0 partialNotExact=0 cutShortNotExact=0 latchByLostAlone=0 drawnTwice=0 overCap=0 stuckIncomplete=0 needlessIncomplete=0 | most re-asks to complete=2 ends over budget=10022 clear left tiles=0
head | walks, a cap, a stream may fail | walks=20000 steps=800000 rows lost=29795 rows back=25344 | falseComplete=0 falseCompleteAfterFailure=59538 viewCompleteRowMissing=0 partialNotExact=0 cutShortNotExact=0 latchByLostAlone=0 drawnTwice=0 overCap=0 stuckIncomplete=0 needlessIncomplete=0 | most re-asks to complete=2 ends over budget=9515 clear left tiles=0
```

**What the model answers**
- An order that ends complete with a row missing: **none**, except a tile whose own stream failed after it delivered. That is lead A, which the form and the note leave out.
- An order that stays incomplete for ever: **none**. A re-ask of the same view completes it, two at most, or the view is over budget.
- The latch raised by a lost row alone: **none**.
- `isTilePartial` equals my own definition in every state: cut short, or sent a row that is not drawn now.

**The model's limits**
- The fail, stop and clear scenario was cut at 25,000 states.
- Its settling test stops at a raised over-budget flag and does not follow such a state further.
- The queue, the debounce and the 512-tile bound are not modelled.

**The model's power, same script** (2,000 walks for each kind)

| Code run | What the model finds |
|---|---|
| the base | 12 false completes in the small scenario; 1173 in the walks with no cap |
| M1 | 252 / 1778 false completes; the latch raised by a lost row alone |
| M2 | 12 / 1173 false completes |
| M3 | the latch raised by a lost row alone, 5755 / 928 |
| M4 | incomplete with nothing missing, 788 / 634 |
| M5 | 124 / 45038 false completes |
| M7 | 386 / 241 false completes |

Scripts whole are at the end, under SCRIPTS.

## CHECK 4. The note, clause by clause

| # | Clause (paraphrase) | Word | By |
|---|---|---|---|
| 1 | Appended; nothing above it edited | holds | check 1, base bytes begin the head |
| 2 | Amendment 2's reopen condition (2) is met | holds | ADR-028 Amendment 2, "Reopen conditions"; R1: S1, S2, S3, S6, S8 show the complete sentence with a row missing on the base |
| 3 | The probe's cases B1g and C1 showed it | holds | the probe's report, result line for lead C and B1g |
| 4 | Real session and set, one process, kernel's boundary replaced, cap lowered, not a run of the app | holds | the same report, "Interface" and "Cap" |
| 5 | Cause one: the clean end cleared the partial mark a lost row had set | holds | base `evictTile` and `markTileComplete`; R1, U1 |
| 6 | Cause two: a camera change let go whole a tile in view | holds | base `clearTile` without protection; R1, S5; M2 |
| 7 | The piece answers both | holds | R2; the model, 0 false completes |
| 8 | Incomplete while the lost row is not in the set | holds | `isTilePartial`; U1; the model |
| 9 | It keeps the ids it lost | holds | `TileEntry.lostIds` |
| 10 | Back, whichever tile delivers it | holds | `isTilePartial` reads `knownIds`; U3, S9; M4 |
| 11 | Lost again if that tile is let go | holds | U3; M7 |
| 12 | The clean end does not by itself complete it | holds | `markTileComplete`; U1, U2; M1 |
| 13 | Asked for again as any incomplete tile | holds | manager `onCameraChange`; S6, S7 |
| 14 | The kept exception now holds on a supersede, as on an eviction | holds | `clearTile`; S5; M2 |
| 15 | A protected suppressor is kept with its loss recorded | holds | `evictTile`; S3, S5 |
| 16 | The superseded tile always goes | holds | `clearTile`, key excepted; S4; worker's M5 |
| 17 | The 2026-09-13 note counts partial tiles | holds | that note; base latch read `isTilePartial` |
| 18 | The latch now counts resident covered tiles trimmed or stopped | holds | `anyPartialInView` with `isTileCutShort`; U2 for the method. See N1 |
| 19 | Only a lost row: partial for completeness and asking again, not counted | holds | S7; M3; the model |
| 20 | On a supersede the protection is the last plan's view | holds | the prune runs before `applyTileViewportContext` |
| 21 | A tile in the new view and outside the last one is let go whole and is a candidate in the same plan | holds | `evictTile` cascade, then the covering loop of `onCameraChange`; by reading and the model, no test names it |
| 22 | A tile whose stream failed after it delivered is not answered | holds | `onTerminal`; the model's failed-stream count |
| 23 | The failed-to-load sentence is not changed | holds | `residencyStatus.ts` blob equal; `settled-partial-failure` branch untouched |
| 24 | At rest it reads as filled, some areas not loaded | holds | S1, S2, S3, S5 |
| 25 | No longer as complete | holds | S1, S2, S3, S8 |
| 26 | Nor as over budget for that alone | holds | S7; M3 |
| 27 | The "not loaded" sentence, every cause, is cleared when a plan leaves tiles to fetch | holds | `emitResidencyStatus`; S6, S10; M8 |
| 28 | Nothing takes its place until rest or another status | holds | `candidate-fill-progress` reduces to no status; S6, S10 |
| 29 | Class 1; no wire change; no performance claim | holds | derived state only; six files, none of the wire; no figure claimed |
| 30 | A later comparison of arms declares it | holds, as a rule set | Amendment 3, consequence 5 |
| 31 | Reopen: complete sentence over a covering tile with a lost row | holds, not met at HEAD | the model |
| 32 | Reopen: "not loaded" sentence when the only shortfall was a lost row that is back | holds, not met at HEAD | S9; the model, no needless incomplete state |
| 33 | Reopen: over-budget sentence raised by a lost row alone | holds, not met at HEAD | S7; the model |

33 of 33 signed. No clause goes to the advisor.

## CHECK 5. My runs

Each once, each in its own shared hold from `D:/wt/bc-repair-1222/frontends/shell`:
`TMP=D:/wt-data/bc-gate-1222/tmp TEMP=D:/wt-data/bc-gate-1222/tmp timeout 1200 npx vitest run src/canvas/tileResidentSet.test.ts src/residency/candidateArmSession.lostRows.test.tsx --reporter=verbose`

Each run was compared by `r-11-compare.mjs`, **exit 0 all eight times**. Eight holds, eight releases, no code 96 to 99. Every log is under 1.1 MB.

| Run | Log | Exit | Failed | Named by the form | Older tests failed |
|---|---|---|---|---|---|
| R2 | r-10-R2.log | 0 | none; 61 passed | none | 0 |
| R1 | r-12-R1.log | 1 | U1 U2 U3 S1 S2 S3 S5 S6 S7 S8 S9 S10; S4 passes; 12 failed, 49 passed | the same | 0 |
| M1 | r-13-M1.log | 1 | U1 U2 U3 S1 S2 S3 S5 S6 S7 S8 S9 | the same | 0 |
| M2 | r-14-M2.log | 1 | S3 S5 S6 S7 S8 S9 | the same | 0 |
| M3 | r-15-M3.log | 1 | S3 S5 S6 S7 S9 | the same | 0 |
| M4 | r-16-M4.log | 1 | U3 S9 | the same | 0 |
| M7 | r-17-M7.log | 1 | U3 | the same | 0 |
| M8 | r-18-M8.log | 1 | S6 S10 | the same | 0 |

**Where they failed is as §4.4 and §5 say**
- R1: S6 at its first status words, S10 at the words of §2.3's line, U2 on the missing `isTileCutShort`.
- M4: U3 at "B delivered row 2: it is on the map, so T is complete".
- M7: U3 after B is first let go.
- M8: S6 "shows nothing while T is fetched again", S10 "shows nothing while T is fetched".
- M3: status words in S3, S5, S6, S9; no over-budget status in S7.

**Changed lines.** Each anchor counted once; M8's text occurs twice and was anchored on the one followed by `return;`.

```
M1
-              this.tiles.get(t)?.lostIds.add(id); // the loss is recorded as its own fact, not as the partial mark (`isTilePartial`, `isTileCutShort`)
+              this.markTilePartial(t); // the loss is recorded as its own fact, not as the partial mark (`isTilePartial`, `isTileCutShort`)
M2
-        tileResidentRef.current.evictTile(tileKey, { has: (k: string) => k !== tileKey && inView.has(k) });
+        tileResidentRef.current.evictTile(tileKey);
M3
-          (k) => tileSet.isTileCutShort(k),
+          (k) => tileSet.isTilePartial(k),
M4
-    for (const id of entry.lostIds) if (!this.knownIds.has(id)) return true;
+    if (entry.lostIds.size > 0) return true;
M7
-    if (lostIds.size > 0) for (const id of batch.ids) lostIds.delete(id);
+    for (const e of this.tiles.values()) for (const id of batch.ids) e.lostIds.delete(id);
M8
-      standingWithinBudgetComplete = true;
+      standingWithinBudgetComplete = false;
```

After R1 and after each mutation the files were restored by `git show HEAD:<path> >`, exit 0. Then the porcelain was empty and `diff --exit-code HEAD` gave exit 0, seven times of seven. For R1, `diff --stat` against BASE over the three files was empty before the run.

## CHECK 6. Recorded mutations and the worker's runs

- **M1 to M8**, from w-12-m1.log to w-12-m8.log and w-12-summary.txt: exit 1 each, status after revert empty each. The six I repeated give the same failing sets as mine.
- **M5** (worker's log alone) fails four, as predicted:
  - S4 "A is not resident";
  - S5 on the words;
  - S7 on two queries for T;
  - S9 on two queries for A.
- **M6** (worker's log alone) fails U2 alone, at "the clean end cleared the trim". As predicted.
- The 13 recorded OBSERVED lines agree with the logs, less the runner's own suffix. Each names commit f9c9b747b and its mutation, as an observation of that mutation and not of a `verify-mutation` run.
- **R1, R2**: w-02 exit 1, 12 failed and 49 passed; w-06 exit 0, 61 passed.
- **R4**: w-07 and w-17 exit 0, 145 files, 1802 passed and 1 expected failure; w-08 and w-18 (`tsc`) exit 0.
- **R5**: w-20 `verify-mutation` exit 0, all 13 new tests named; w-21 `verify-cites` exit 0; w-22 `verify-quotes` exit 0; w-23 `verify-test-claims` exit 0.
- **The departures** bear on nothing in the evidence:
  - the test file over its row (D5);
  - one anchor failed in w-04 and was done again in w-05; the final diff is what I read;
  - an early hand-back, and the push and last check done later, as the last-steps report says.

## CHECK 7. The tester's three suites

All at HEAD. t-01 and t-24 both name bed07fd1f, and the ten fixture lines I compared are the same before and after.

| Suite | Log | Reads | Exit |
|---|---|---|---|
| `e2e:regression` | t-09 | every step PASS, NET' is INFO | 0 |
| `e2e:selection` | t-15 | 18 PASS, 0 FAIL; one SKIP that is the suite's own recorded one | 0 |
| `e2e:open-fills-fit-view --measure-build` | t-19 | 4/4 PASS; the complete sentence with 30443 features | 0 |

- Builds t-06, t-07 and t-08: exit 0.
- **K7: PASS, under its bound.** After the last notch it read the "not loaded" sentence verbatim inside the 60 s wait. The step took 144,417 ms; its outer bound, computed from the suite's constants, is 345,000 ms. The log prints no figure for the 60 s wait itself, so I can say that it was met, not by how much.
- §5's invalidator on K7 did not fire.

## CHECK 8. What the user is told

The sentence, unchanged: "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." For a row loaded and then let go:
- **"Filling has finished for this view"**: holds. `settledState` gives `settled-partial` only with a plan made, no camera change pending, no tile tracked and no untiled look running.
- **"some areas were not loaded"**: holds at what the operator can see. The row was loaded once and is not on the map now, so that area is not loaded while the sentence stands. Once any tile brings the row back, the tile reads complete and the next status sent is the complete sentence (S9).
- **"pan or zoom to load them"**: holds. The next plan asks for the tile and it completes (S6; the model, one re-ask). Over budget, another sentence stands in its place.

The four words of §9, each said:
1. **No word of a string changed.**
2. **No code that builds a shown line changed.** `residencyStatus.ts` has the same blob.
3. **Every changed line of `candidateArmSession.ts` is a comment but for the one code line.**
4. **By that line only the "not loaded" sentence goes at another moment than before**: it goes when a plan leaves tiles to fetch, where before it stood until the next status.

**KNOWN-LIMITATIONS.md** (the human's wording)
- **Item 7**, each sentence still true:
  - the within-budget sentence, more truly than before;
  - the over-budget sentence;
  - that filling can stop with part of the view not loaded, and the sentence it quotes;
  - that this is the declared partial view of v0.1.0.
- **Item 9**, each sentence still true: it speaks of geometry types, encodings and `covering.bbox` at the open and the query, which this diff does not touch.

## CHECK 9. Posture and three rules

Posture (a): changes nothing. docs/09 is not touched: no new input, privilege, process or network path.
Posture (b): changes nothing. The data plane's admission of a consumer (ADR-019, ADR-020) is not in the diff.
Posture (c): changes nothing. The same commands with the same forms and no change under `capabilities/`. A tile that lost a row can be asked for once more, by the query the page already sends.
Posture (d): the change reaches no integration binary. It is TypeScript under `frontends/shell/src` and one document.
Three rules: §2.8 holds at HEAD. No operation, no scrolling and no camera write is added or changed.

---

## FINDINGS

**D1. Documentation. Does not block; fix before the merge.** `tileResidentSet.ts`, `evictTile`, the comment above `const evicted`. It says a protected suppressor is diverted into `markTilePartial`. The code no longer does that. Not the human's wording. Replace the sentence with:
> A PROTECTED suppressor is kept: the id is added to its `lostIds`, and it does not join the cascade set (B1).

Against the code: "kept" and "does not join", the `if` branch does not add to `cascadeTiles`; "added to its `lostIds`", the changed line.

**D2. Documentation. Does not block; fix before the merge.** `candidateArmSession.ts`, `emitResidencyStatus`, the S-4 comment. It calls `settled === "settled-complete"` the only way the flag is set `true`. The `settled-partial` branch now sets it too. The invariant itself still holds. Not the human's wording. Replace from "`settled === "settled-complete"`" up to and including "the same relinquish reset;" with:
> the flag is set `true` in two places, the `settled-partial` branch above and the `settled-complete` path just below, and each requires `hasPlanned`, which the same relinquish reset;

Against the code: the two assignments are the only ones to `true`; `settledState` gives neither state without `hasPlanned`; `relinquishFill` sets it `false`.
In the flag's own doc comment, for the last clause "always an accurate record of …", use:
> always an accurate record of whether the complete sentence or the "not loaded" sentence is standing, never a stale snapshot.

**D3. Documentation, minor. Does not block; fix before the merge.** `tileResidentSet.ts`, `TileEntry.partial`. It says true iff the tile's content is known to be incomplete. A lost row now makes a tile incomplete with this mark false. Not the human's wording. Add at the end of that comment:
> This mark is one of two ways a tile reads incomplete; the other is a lost row (`lostIds`), which never sets it.

Against the code: `isTilePartial` reads both; `evictTile` writes `lostIds` only.

**D4. Documentation, minor. Does not block; fix before the merge.** `candidateArmSession.lostRows.test.tsx`, `runC1`. Its comment says "S3's steps to the end" and that T then sends [4] and completes. The helper stops after the move to S. Not the human's wording. Replace with:
> S3's steps up to the camera change: A sends [2, 5]; T sends [2, 3]; the view moves to S. The caller goes on from there.

Against the code: two `deliver` calls, one `showExactly`, then the return.

**D5. Documentation (record). Does not block; must be on the form before the merge.** The new test file is 613 lines against §7's 520, over by 93; the total holds and the stop is not reached. Round 25 asks for it on the form as class 8, with §7's line not edited. On main the form's §10 holds only Amendment 1, so today the overrun is in the worker's report alone. Words for the closing amendment:
> Class 8: `candidateArmSession.lostRows.test.tsx` is 613 lines against §7's 520, over by 93; the five files are 716 against 744; §7 is not edited.

**N1. Evidence, a declared limit. Does not block.** No new test drives the latch in `applyTileViewportContext` with a tile that is truly cut short. U2 proves the method and M3 proves the wiring against `isTilePartial`. The form gate raised it as F-3. I did not test whether an older test covers it. The change there is one identifier, which I read.

**N2. Known and declared elsewhere.** The walkthrough's L5 clause on `candidate-fill-progress` names only the complete status as the one it clears. The form's §2.4 already leaves that to the custodian.

**N3. Known, outside the piece.** A tile whose stream failed after it delivered still reads complete in the tile set (lead A). My model shows it. The note and the form say so.

Architecture: no finding. No JSON on a data path, no coordinate-system or precision path, no blocking call on the canvas path. The new loop in `isTilePartial` runs over a tile's lost ids only, at plan and status time. No performance is claimed.

---

## SCRIPTS (the others, whole)

`r-03-loader.mjs`, sha256 18399f6329f9d827567a85744ef841636882fe0533debcb5bd070ad6fb2871ea

```js
// Loads the built tile set and ingest from the piece's checkout (or from BASE), types stripped by node.
import { registerHooks } from "node:module";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
const W = "D:/wt/bc-repair-1222";
const DIR = W + "/frontends/shell/src/canvas/";
const BASE = "b5c0c7c9dab386e415b81835494516b2bfee50f4";
const PATCH = {
  m1: ["tileResidentSet.ts", "this.tiles.get(t)?.lostIds.add(id);", "this.markTilePartial(t);"],
  m4: ["tileResidentSet.ts", "for (const id of entry.lostIds) if (!this.knownIds.has(id)) return true;", "if (entry.lostIds.size > 0) return true;"],
  m7: ["tileResidentSet.ts", "if (lostIds.size > 0) for (const id of batch.ids) lostIds.delete(id);", "for (const e of this.tiles.values()) for (const id of batch.ids) e.lostIds.delete(id);"],
};
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith("./") && ctx.parentURL && ctx.parentURL.includes("?v=")) {
      const u = new URL(spec + ".ts", ctx.parentURL);
      u.search = new URL(ctx.parentURL).search;
      return { url: u.href, shortCircuit: true };
    }
    return next(spec, ctx);
  },
  load(url, ctx, next) {
    if (!url.includes("?v=")) return next(url, ctx);
    const u = new URL(url);
    const v = u.searchParams.get("v");
    u.search = "";
    const name = fileURLToPath(u).split(/[\\/]/).pop();
    let s = v === "base" ? execFileSync("git", ["-C", W, "show", BASE + ":frontends/shell/src/canvas/" + name]).toString("utf8") : readFileSync(DIR + name, "utf8");
    if (PATCH[v] && PATCH[v][0] === name) {
      if (s.split(PATCH[v][1]).length !== 2) throw new Error("anchor of " + v);
      s = s.replace(PATCH[v][1], () => PATCH[v][2]);
    }
    s = s.replace(/^import \{([^}]*)\}/gm, (all, names) => "import {" + names.replace(/\b(EvictionPlan|TileGridFrame|TileKey|TileGridLevel)\b/g, "type $1") + "}");
    return { format: "module-typescript", source: s, shortCircuit: true };
  },
});
export async function loadBuilt(v) {
  const at = (n) => pathToFileURL(DIR + n).href + "?v=" + v;
  const set = await import(at("tileResidentSet.ts"));
  const ing = await import(at("tileIngest.ts"));
  const con = await import(at("tileGridConstants.ts"));
  return { TileResidentSet: set.TileResidentSet, ingestTileBatch: ing.ingestTileBatch, DIMS: con.TILE_GRID_DIMENSIONS, INITIAL: con.INITIAL_TILE_KEY };
}
```

`r-04-smoke.mjs`, sha256 3d17131dfbebb080986f713f429a47ac0998b3d46c114a6bd19daf4e1ec83219, exit 0

```js
import { loadBuilt } from "./r-03-loader.mjs";
for (const v of ["head", "base", "m1", "m4", "m7"]) {
  const m = await loadBuilt(v);
  const s = new m.TileResidentSet();
  console.log(v, typeof m.ingestTileBatch, m.INITIAL, JSON.stringify(m.DIMS), "isTileCutShort:", typeof s.isTileCutShort);
}
```

`r-05-model.mjs`, sha256 793dc18016589bf96d4f9ad2fe1a2b7619104103dd14985b045d403360ca8c21; its output sha256 7cc3b132d2f14df841a294acd18af5452680aba901e2dfcbda393268368f70d4

```js
// The reviewer's model. The tile set and the ingest are the built ones; the truth they are judged
// against (what each tile was sent, what is drawn, what was cut short), the streams, the plan, the
// prune, the budget cancel and the viewport context are written here from the session, the manager
// and the canvas as built.
import { loadBuilt } from "./r-03-loader.mjs";

const GLUE = {
  head: { src: "head", protect: true, except: true, latch: "isTileCutShort" },
  base: { src: "base", protect: false, except: false, latch: "isTilePartial" },
  M1: { src: "m1", protect: true, except: true, latch: "isTileCutShort" },
  M2: { src: "head", protect: false, except: false, latch: "isTileCutShort" },
  M3: { src: "head", protect: true, except: true, latch: "isTilePartial" },
  M4: { src: "m4", protect: true, except: true, latch: "isTileCutShort" },
  M5: { src: "head", protect: true, except: false, latch: "isTileCutShort" },
  M7: { src: "m7", protect: true, except: true, latch: "isTileCutShort" },
};
const COUNTS = ["falseComplete", "falseCompleteAfterFailure", "viewCompleteRowMissing", "partialNotExact", "cutShortNotExact", "latchByLostAlone", "drawnTwice", "overCap", "stuckIncomplete", "needlessIncomplete"];
const key = (c) => "0:" + c;

class World {
  constructor(mod, glue, sc, tally) {
    this.m = mod; this.g = glue; this.sc = sc; this.t = tally;
    this.set = new mod.TileResidentSet();
    this.dim = mod.DIMS.medium;
    this.grid = { frame: { originX: 0, originY: 0, baseSpan: this.dim }, level: "medium" };
    this.byTile = new Map();
    for (const r of sc.rows) for (const c of r.t) { const k = key(c); if (!this.byTile.has(k)) this.byTile.set(k, []); this.byTile.get(k).push(r); }
    this.byId = new Map(sc.rows.map((r) => [r.id, r]));
    this.view = null; this.inView = new Set();
    this.streams = new Map(); this.flag = false;
    this.sent = new Map(); this.cut = new Set(); this.failed = new Set();
    this.lost = 0; this.back = 0; this.seq = 0;
    if (sc.first) this.streams.set(mod.INITIAL, { left: sc.rows.map((r) => r.id), untrimmed: true, gen: false });
  }
  rows(k) { return k === this.m.INITIAL ? this.sc.rows : this.byTile.get(k) ?? []; }
  drawn() { const s = new Set(); let n = 0; for (const b of this.set.getBatches()) for (const id of b.ids) { s.add(Number(id)); n++; } this.twice = n !== s.size; return s; }
  forget() { for (const m of [this.sent, this.cut, this.failed]) for (const k of [...m.keys()]) if (!this.set.isTileResident(k)) m.delete(k); }
  ingest(k, ids) {
    const parts = ids.map((id) => [[new Array(this.byId.get(id).v).fill(0)]]);
    const batch = { streamHandle: "h", batchSeq: this.seq++, ids: BigUint64Array.from(ids.map(BigInt)), parts, partToRow: Int32Array.from(ids.map((_, i) => i)), partCount: ids.length, totalVertices: ids.reduce((a, id) => a + this.byId.get(id).v, 0), attributes: null, filter: null };
    const inView = this.inView;
    const mid = this.view ? { x: (this.view[0] + this.view[1] + 1) / 2, y: 0.5 } : { x: 0, y: 0 };
    const wasThere = this.set.isTileResident(k);
    const out = this.m.ingestTileBatch({ tileSet: this.set, tileKey: k, batch, grid: this.grid, viewportTileKeys: inView, viewCentre: mid, maxResidentVertices: this.sc.cap, priorExtent: null, extentOfBatch: () => null, unionBbox: () => null });
    if (out.evictedTileKeys.includes(k) || !wasThere) { this.sent.delete(k); this.cut.delete(k); }
    this.forget();
    const kept = out.rowsAdmitted + out.duplicatesDropped;
    if (!this.sent.has(k)) this.sent.set(k, new Set());
    for (const id of ids.slice(0, kept)) this.sent.get(k).add(id);
    if (kept < ids.length) this.cut.add(k);
    const st = this.streams.get(k);
    st.untrimmed = st.untrimmed && !out.overBudget; st.gen = true;
    if (out.overBudget) {
      this.flag = true;
      if (k !== this.m.INITIAL) { this.streams.delete(k); this.set.markTilePartial(k); this.cut.add(k); }
    }
  }
  clearTile(k) {
    const v = this.inView;
    if (!this.g.protect) this.set.evictTile(k);
    else this.set.evictTile(k, { has: (x) => (this.g.except ? x !== k : true) && v.has(x) });
    this.forget();
  }
  issue(view) {
    for (let c = view[0]; c <= view[1]; c++) {
      const k = key(c);
      if (this.streams.has(k) || this.set.isTileComplete(k)) continue;
      if (this.flag && !(this.set.totalResidentVertices < 0.9 * this.sc.cap)) continue;
      this.streams.set(k, { left: this.rows(k).map((r) => r.id), untrimmed: true, gen: false });
      this.failed.delete(k);
    }
  }
  plan(view) {
    const cells = new Set(); for (let c = view[0]; c <= view[1]; c++) cells.add(key(c));
    const under = this.flag;
    for (const k of [...this.streams.keys()]) if (k !== this.m.INITIAL && !cells.has(k)) { this.streams.delete(k); this.clearTile(k); }
    this.issue(view);
    this.view = view;
    this.inView = new Set(cells); if (this.sc.first) this.inView.add(this.m.INITIAL);
    let latched = false; let cutInView = false;
    for (const k of this.set.residentTileKeys()) if (cells.has(k)) { if (this.set[this.g.latch](k)) latched = true; if (this.cut.has(k)) cutInView = true; }
    if (latched && !cutInView) this.t.latchByLostAlone++;
    this.flag = latched;
    if (under && !latched) this.issue(view);
  }
  end(k) {
    const st = this.streams.get(k); this.streams.delete(k);
    if (k === this.m.INITIAL) return;
    if (st.gen && st.untrimmed) { this.set.markTileComplete(k); this.cut.delete(k); }
    else if (!st.gen) { this.set.markTileResidentEmpty(k); if (!this.sent.has(k)) this.sent.set(k, new Set()); }
  }
  events() {
    const out = [];
    for (const [k, st] of this.streams) {
      for (const id of st.left) out.push(["d", k, id]);
      if (st.left.length > 1) out.push(["D", k]);
      if (st.left.length === 0) out.push(["e", k]);
      if (this.sc.fail) out.push(["f", k]);
    }
    for (const v of this.sc.views) out.push(["v", v]);
    if (this.sc.stop && this.streams.size > 0) out.push(["s"]);
    if (this.sc.clear && this.set.residentTileKeys().length > 0) out.push(["c"]);
    return out;
  }
  apply(e) {
    const before = this.sc.countLoss ? this.lostNow() : 0;
    const [op, a, b] = e;
    if (op === "d") { const st = this.streams.get(a); st.left = st.left.filter((x) => x !== b); this.ingest(a, [b]); }
    else if (op === "D") { const st = this.streams.get(a); const l = st.left; st.left = []; this.ingest(a, l); }
    else if (op === "e") this.end(a);
    else if (op === "f") { this.streams.delete(a); if (this.set.isTileResident(a)) this.failed.add(a); }
    else if (op === "v") this.plan(a);
    else if (op === "s") { for (const k of [...this.streams.keys()]) { this.streams.delete(k); if (this.set.isTileResident(k)) { this.set.markTilePartial(k); this.cut.add(k); } } }
    else if (op === "c") {
      for (const k of [...this.streams.keys()]) { this.streams.delete(k); this.clearTile(k); }
      for (const k of this.set.residentTileKeys()) this.clearTile(k);
      this.flag = false;
      if (this.set.residentTileKeys().length > 0) this.t.clearLeft = (this.t.clearLeft ?? 0) + 1;
      if (this.view) this.plan(this.view);
    }
    if (this.sc.countLoss) { const after = this.lostNow(); if (after > before) this.t.losses += after - before; if (after < before) this.t.returns += before - after; }
  }
  lostNow() { const d = this.drawn(); let n = 0; for (const s of this.sent.values()) for (const id of s) if (!d.has(id)) n++; return n; }
  judge(path) {
    const d = this.drawn(); const t = this.t;
    const hit = (what) => { t[what]++; if (!t.first[what]) t.first[what] = JSON.stringify(path); };
    if (this.twice) hit("drawnTwice");
    if (this.set.totalResidentVertices > this.sc.cap) hit("overCap");
    for (const k of this.set.residentTileKeys()) {
      const gone = [...(this.sent.get(k) ?? [])].some((id) => !d.has(id));
      if (this.set.isTilePartial(k) !== (this.cut.has(k) || gone)) hit("partialNotExact");
      if (this.set.isTileCutShort && this.set.isTileCutShort(k) !== this.cut.has(k)) hit("cutShortNotExact");
      if (k === this.m.INITIAL || this.streams.has(k)) continue;
      const missing = this.rows(k).some((r) => !d.has(r.id));
      if (this.set.isTileComplete(k) && missing) hit(this.failed.has(k) ? "falseCompleteAfterFailure" : "falseComplete");
      if (!this.set.isTileComplete(k) && !missing && !this.cut.has(k)) hit("needlessIncomplete");
    }
    if (this.streams.size === 0 && this.view) {
      let all = true; let miss = false; let bad = false;
      for (let c = this.view[0]; c <= this.view[1]; c++) { const k = key(c); all = all && this.set.isTileComplete(k); miss = miss || this.rows(k).some((r) => !d.has(r.id)); bad = bad || this.failed.has(k); }
      if (all && miss && !bad) hit("viewCompleteRowMissing");
    }
  }
  // Does the view become complete when every stream ends clean and the camera is moved without leaving the view?
  settle(path) {
    if (!this.view) return;
    for (let round = 0; round <= 6; round++) {
      for (let guard = 0; this.streams.size > 0 && guard < 200; guard++) { const [k, st] = [...this.streams][0]; if (st.left.length > 0) this.apply(["D", k]); else this.end(k); }
      let all = true; for (let c = this.view[0]; c <= this.view[1]; c++) all = all && this.set.isTileComplete(key(c));
      if (all) { this.t.maxRounds = Math.max(this.t.maxRounds, round); return; }
      if (this.flag) { this.t.endsOverBudget++; return; }
      this.plan(this.view);
    }
    this.t.stuckIncomplete++; if (!this.t.first.stuckIncomplete) this.t.first.stuckIncomplete = JSON.stringify(path);
  }
  sig() {
    const s = this.set; const so = (x) => [...x].map(String).sort();
    return JSON.stringify([[...s.tiles].map(([k, e]) => [k, e.partial, so(e.lostIds ?? []), so(e.batches.flatMap((b) => [...b.ids]))]), so([...s.suppressorsOf].map(([i, x]) => i + ">" + so(x))), [...this.streams].map(([k, x]) => [k, so(x.left), x.untrimmed, x.gen]), this.view, this.flag, so(this.cut), so(this.failed), so([...this.sent].map(([k, x]) => k + ">" + so(x)))]);
  }
}
const newTally = () => { const t = { first: {}, maxRounds: 0, endsOverBudget: 0, losses: 0, returns: 0 }; for (const c of COUNTS) t[c] = 0; return t; };
const say = (label, t, extra) => {
  console.log(label + " | " + extra + " | " + COUNTS.map((c) => c + "=" + t[c]).join(" ") + " | most re-asks to complete=" + t.maxRounds + " ends over budget=" + t.endsOverBudget + " clear left tiles=" + (t.clearLeft ?? 0));
  for (const c of COUNTS) if (t.first[c]) console.log("     first " + c + ": " + t.first[c].slice(0, 600));
};
function exhaust(mod, glue, sc, limit) {
  const t = newTally(); const seen = new Set(); let queue = [[["v", sc.views[0]]]]; let depth = 1; let states = 0; let closed = true;
  const build = (p) => { const w = new World(mod, glue, sc, newTally()); for (const e of p) w.apply(e); return w; };
  while (queue.length > 0) {
    const next = [];
    for (const p of queue) {
      const w = new World(mod, glue, sc, newTally());
      for (const e of p.slice(0, -1)) w.apply(e);
      w.t = t; w.apply(p[p.length - 1]);
      const g = w.sig(); if (seen.has(g)) continue;
      if (states >= limit) { closed = false; continue; }
      seen.add(g); states++; w.judge(p);
      for (const e of w.events()) next.push([...p, e]);
      const z = build(p); z.t = t; z.settle(p);
    }
    queue = next; if (queue.length > 0) depth++;
  }
  return [t, "states=" + states + " longest path=" + depth + (closed ? " every reachable state seen" : " cut at the state limit")];
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
function walks(mod, glue, n, len, opt) {
  const t = newTally(); let steps = 0;
  for (let i = 0; i < n; i++) {
    const R = rng(7919 * i + 17); const pick = (a) => a[Math.floor(R() * a.length)];
    const rows = []; const nr = 6 + Math.floor(R() * 8);
    for (let id = 1; id <= nr; id++) { const w = 1 + Math.floor(R() * 3); const c = Math.floor(R() * (7 - w)); rows.push({ id, v: 4 + Math.floor(R() * 5), t: Array.from({ length: w }, (_, j) => c + j) }); }
    const views = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 5], [4, 5], [2, 2], [3, 3]];
    const total = rows.reduce((a, r) => a + r.v, 0);
    const cap = opt.cap ? Math.floor(total * (0.35 + 0.5 * R())) : 1e9;
    const sc = { rows, views, cap, fail: opt.fail, stop: opt.stop, clear: opt.clear, first: opt.first && R() < 0.5, countLoss: true };
    const w = new World(mod, glue, sc, t); const p = [["v", pick(views)]]; w.apply(p[0]);
    for (let s = 0; s < len; s++) {
      const ev = w.events(); const work = ev.filter((e) => "dDe".includes(e[0])); const rest = ev.filter((e) => !"dDe".includes(e[0]));
      const e = work.length > 0 && R() < 0.8 ? pick(work) : pick(rest.length > 0 ? rest : work);
      p.push(e); w.apply(e); w.judge(p); steps++;
    }
    w.settle(p);
  }
  return [t, "walks=" + n + " steps=" + steps + " rows lost=" + t.losses + " rows back=" + t.returns];
}
const r = (id, t, v = 5) => ({ id, v, t });
const SC = {
  "two tiles, one shared row": { rows: [r(1, [0, 1]), r(2, [1]), r(3, [0])], views: [[0, 1], [1, 1], [0, 0]], cap: 1e9 },
  "three tiles share one row": { rows: [r(1, [0, 1, 2]), r(2, [2])], views: [[0, 2], [1, 2], [2, 2], [0, 1]], cap: 1e9 },
  "chain of two shared rows": { rows: [r(1, [0, 1]), r(2, [1, 2]), r(3, [2])], views: [[0, 1], [1, 2], [2, 2]], cap: 1e9 },
  "three tiles under a cap": { rows: [r(1, [0, 1]), r(2, [1, 2], 6), r(3, [2], 4), r(4, [0], 4)], views: [[0, 1], [1, 2], [1, 1]], cap: 12 },
  "three tiles, fail, stop and clear": { rows: [r(1, [0, 1, 2]), r(2, [1, 2])], views: [[0, 1], [1, 2], [2, 2]], cap: 1e9, fail: true, stop: true, clear: true },
};
let headBad = 0;
for (const v of Object.keys(GLUE)) {
  const mod = await loadBuilt(GLUE[v].src); const g = GLUE[v];
  for (const [name, sc] of Object.entries(SC)) {
    if (v !== "head" && name !== "three tiles share one row") continue;
    const [t, x] = exhaust(mod, g, sc, v === "head" ? 25000 : 6000); say(v + " | " + name, t, x);
    if (v === "head") headBad += COUNTS.filter((c) => c !== "falseCompleteAfterFailure").reduce((a, c) => a + t[c], 0);
  }
  const n = v === "head" ? 20000 : 2000;
  for (const [name, o] of Object.entries({ "walks, no cap": {}, "walks, a cap, first look, stop, clear": { cap: true, first: true, stop: true, clear: true }, "walks, a cap, a stream may fail": { cap: true, fail: true, stop: true } })) {
    const [t, x] = walks(mod, g, n, 40, o); say(v + " | " + name, t, x);
    if (v === "head") headBad += COUNTS.filter((c) => c !== "falseCompleteAfterFailure").reduce((a, c) => a + t[c], 0);
  }
}
console.log("at HEAD, all counts but the failed stream's, in sum: " + headBad);
process.exit(headBad === 0 ? 0 : 1);
```

`r-11-compare.mjs`, sha256 65f1390c8fe621f4e4ba9e1dbd4c9ce042ea454e396e19734d45cdcc91922f46

```js
// usage: node r-11-compare.mjs <run name> <log>   Compares the failing set of a run with the form's sections 4.4 and 5.
import { readFileSync } from "node:fs";
const KEYS = { U1: "lost rows, U1:", U2: "lost rows, U2:", U3: "lost rows, U3:", S1: "lost rows, B1:", S2: "lost rows, B2:", S3: "lost rows, C1:", S4: "lost rows, C2:", S5: "lost rows, C3:", S6: "lost rows, C4:", S7: "lost rows, a finished tile:", S8: "lost rows, the walk:", S9: "lost rows, the pan back:", S10: "lost rows, another cause:" };
const WANT = {
  R1: ["U1", "U2", "U3", "S1", "S2", "S3", "S5", "S6", "S7", "S8", "S9", "S10"], R2: [],
  M1: ["U1", "U2", "U3", "S1", "S2", "S3", "S5", "S6", "S7", "S8", "S9"], M2: ["S3", "S5", "S6", "S7", "S8", "S9"],
  M3: ["S3", "S5", "S6", "S7", "S9"], M4: ["U3", "S9"], M7: ["U3"], M8: ["S6", "S10"],
};
const [run, log] = process.argv.slice(2);
const text = readFileSync(log, "utf8").replace(/\x1b\[[0-9;]*m/g, "");
const lines = text.split("\n");
const marks = lines.filter((l) => /^\s*[\u2713\u00d7]\s/.test(l));
const state = {}; const other = [];
for (const l of marks) {
  const bad = /^\s*\u00d7/.test(l);
  const k = Object.keys(KEYS).find((x) => l.includes(KEYS[x]));
  if (k) state[k] = bad ? "fail" : "pass"; else if (bad) other.push(l.trim());
}
const failed = Object.keys(KEYS).filter((k) => state[k] === "fail");
const unseen = Object.keys(KEYS).filter((k) => !state[k]);
const same = JSON.stringify(failed) === JSON.stringify(WANT[run]) && unseen.length === 0 && other.length === 0;
console.log(run + ": " + (same ? "AS PREDICTED" : "NOT AS PREDICTED") + " | failed " + failed.length + " [" + failed + "] | want [" + WANT[run] + "] | not seen [" + unseen + "] | older tests failed " + other.length + " | tests seen " + marks.length);
for (const k of Object.keys(KEYS)) console.log("  " + k + " " + (state[k] ?? "not seen"));
for (const l of lines.filter((l) => /^\s*(Tests|Test Files)\s/.test(l) || /^rc=/.test(l))) console.log("  " + l.trim());
const fa = []; for (let i = 0; i < lines.length; i++) { const m = /^\s*FAIL\s+(.*)$/.exec(lines[i]); if (m) { const k = Object.keys(KEYS).find((x) => m[1].includes(KEYS[x])); const e = lines.slice(i + 1, i + 4).find((l) => /Error/.test(l)); if (e) fa.push("  first line of " + k + ": " + e.trim().slice(0, 260)); } }
for (const l of fa) console.log(l);
process.exit(same ? 0 : 1);
```

## FILES READ

In `D:/wt/bc-repair-1222`:
- **Whole:** `frontends/shell/src/canvas/tileResidentSet.ts`; `frontends/shell/src/canvas/tileResidentSet.test.ts` (long lines and older comments cut); `frontends/shell/src/residency/candidateArmSession.lostRows.test.tsx`; the diff of all six files; `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` (long lines cut, the note whole).
- **In part:** `frontends/shell/src/canvas/tileIngest.ts`, `tileGrid.ts`, `tileGridConstants.ts`, `limits.ts`, `decodeBatch.ts`, `viewportBbox.ts`, `WorkingCanvas.tsx`; `frontends/shell/src/residency/candidateArmSession.ts`, `residencyStatus.ts`; `frontends/shell/src/streaming/tileViewportStreamManager.ts`; `candidateArmSession.realIngest.test.tsx` (its mock list, by script); `frontends/shell/e2e/regression.mjs` (K7's constants); `KNOWN-LIMITATIONS.md` (items 7 and 9).

In `D:/wt/read-main-00a94080`:
- **Whole:** the form for this piece; the rulings ADV-2026-12-22-31 and -33; the form-gate reports.
- **In part:** the probe's report `state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`; the walkthrough's L5.

Leads:
- `D:/wt-data/bc-gate-1222/reports`: the three report copies.
- `D:/wt-data/bc-repair-1222/w`: w-02, w-06, w-07, w-08, w-10, w-11, w-12 (all), w-17, w-18, w-20 to w-23, in whole or at the ends.
- `D:/wt-data/bc-repair-1222/t`: t-01, t-05 to t-09, t-15, t-19, t-24, in part.

Written: only in `D:/wt-data/bc-gate-1222/r` (r-01 to r-06, r-10 to r-19, m-01 to m-08) and the runs' own files under its tmp. r-19-adr.txt is a copy of the ADR at HEAD, made to search it.

One slip of mine: a read-only `sed` was given an empty line number and printed its usage text, exit 1. I read the same function by another command. It was no check and it changed nothing.

## END STATE

```
/c above floor
/d above floor
```
Floor command exit 0; the same two lines at the start. Final porcelain of `D:/wt/bc-repair-1222`: empty. `git diff --exit-code HEAD`: exit 0. HEAD: bed07fd1f286ae8adca07930bd3ce436e4f50d53. Nothing of mine still runs.

No call was refused.

---

*Filed by the custodian on 2026-12-22 as it arrived (59294 bytes with a final newline, sha256 3eecfcda139faccb1561a7c1acc2211f9a2800e491917bf5cf6f54e24a7d035f). The reviewer wrote no file in this repository, and the report carries no line with its path, which the brief had asked for. The architect's gate at the same head finds one sentence of the note for ADR-028 untrue; this gate signs it by the code path it names. The advisor took the architect's sentence (ADV-2026-12-22-44). The comment lines of both gates, five places, go into the same commit.*
