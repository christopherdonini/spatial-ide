VERDICT: PASS WITH NOTES — several features at 2fe546498; own bounds check FAIL (one line, my script counts one hook twice); budget class 8 at 1150 of 640 product and 2705 of 1530 test; sights clear; strings 15 of 15 equal; Amendment 5 clauses 8 of 8 signed (one consequence needs new words); model differs from the table 0 (1,850 more only with an object of index -1, which deck never returns); hover and click disagree 0; limitations sentences 25 of 29 hold; a sentence of the human's changed none; unit tests green; mutations 12 of 12 as named; cost limits recomputed missed at 1; the zoom-in node closes yes; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/several-features-under-the-pointer @ 2fe54649896ad26a4d18b0f813111ca0a40fb762

REPORT PATH: state/consults/gates/2026-12-23-several-features-under-the-pointer-build-gate-2-reviewer.md

I found no fault in the code. The click's missed limit is no finding of mine (ADV-2026-12-23-30 item 5). I opened the architect's gate 2 report at 2026-12-23T20:46:19Z, after all my own checks.

## Findings

No finding needs a re-gate. F1 to F3 are words, none the human's; the advisor fences or rules them.

**F1. Correctness (words), KNOWN-LIMITATIONS items 36, 38, 52.** Four sentences are untrue. I reached the same four as the architect and sign its words W1, W2 and W3 for them:
- Item 36, "This holds at any zoom, also when every point lies at one place.": untrue for 21 or more points below the 9 px rule (`clickAnswer`: `too-many`). W3 adds: "except where the next paragraph says that a click is refused."
- Item 38, "This holds at any zoom.": the same. W3 adds: "except where the next paragraph says that a click or a hover is refused."
- Item 38, first sentence of the second paragraph: a hover at its limit over two or more lines says several (`hoverAnswer`). W1: "a click that finds 21 or more lines or parts of lines is refused by name instead, in the words item 36 gives, and so is a hover over one line that has 21 or more parts there."
- Item 52, last sentence: a choice in Select, or with another feature pinned, shows no attributes (`clickEffect`). W2 as the architect has it.

**F2. Evidence (words), RESULTS.md, second run.** The piece's table says "(declared)" at two places where the run's log says otherwise:
- lines / centre of the grid: write "(hover declared; click recorded, not declared)";
- polygons / zoom 1 / feature of 25 parts: write "(click declared; hover recorded, not declared)".

ADV-2026-12-23-30 item 1 says the section stays, so this goes to the advisor. No figure is wrong.

**F3. Correctness (words), Amendment 5, fifth consequence.** After the run it does not say that a limit was missed. Words in check 5.

**F4. Documentation, must-fix.**
- Item 106: main already holds 106 to 108. Renumber it at the main-in, in items 36, 38, 106 and PICKING.md.
- Item 36: its hover case cannot occur for points. The architect's D1 holds.
- Item 106: the architect's D2 (parts "drawn there"; polygons answer the same way) holds.
- The source comments of items 36, 38 and 52 say that the old sentences are kept below. They are not (D3).
- QUICKSTART names points and lines only; polygons above the rule also give the sentence (D4).
- `HoverReadoutView`'s doc still says "all four of its states"; there are more.
- When a hover answers: Amendment 5, item 106, QUICKSTART, PICKING.md and Part AM leave out one case. After a wheel zoom with the pointer still, a readout that stood is answered again (`scheduleHoverRepick`, action "arm"). Not untrue, but incomplete.
- The class 8 row is owed in the closing amendment.

**F5. Notes, not blocking.**
- `extentOfBatch` walks each batch's coordinates once, synchronously, at the first pick. The warm-ups hide that cost and no run measures it.
- Item 60's last sentence becomes untrue. It is the human's and waits for their word.
- At the main-in, ADR-028's end carries three new notes from main. Keep every text whole.

## Check 1. Bounds (exit 1)

The one FAIL: my pattern also matches inside `unregisterE2eHook(`. Exactly one new hook exists. Reported as it is, not edited or run again.

```js
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const TREE = "D:/wt/sf-build-1222", MAIN = "D:/wt/read-main-91cdaa20";
const BASE = "b5c0c7c9dab386e415b81835494516b2bfee50f4", HEAD = "2fe54649896ad26a4d18b0f813111ca0a40fb762";
const git = (...a) => execFileSync("git", ["-C", TREE, ...a], { maxBuffer: 1 << 28 });
const at = (rev, p) => git("show", `${rev}:${p}`);
let bad = 0;
const cmp = (label, got, want) => { const ok = got === want; if (!ok) bad += 1; console.log(`${ok ? "OK  " : "FAIL"} ${label}: got ${got}, want ${want}`); return ok; };
const form = readFileSync(`${MAIN}/governance/forms/frontends/SEVERAL-FEATURES-UNDER-THE-POINTER-PREREGISTRATION.md`, "utf8");
const sec = (a, b) => form.slice(form.indexOf(a), form.indexOf(b));

console.log("== 1a. files against section 7");
const seven = sec("## 7. Declared", "## 8. Block");
const SRC = "frontends/shell/src/";
const full = (n) => n === "styles.css" || n === "App.tsx" || /^(canvas|feature)\//.test(n) || /^App\./.test(n) ? SRC + n : n === "package.json" || n.startsWith("e2e/") ? "frontends/shell/" + n : n;
const rows = [];
let sums = [0, 0];
for (const line of seven.split("\n")) {
  const c = line.split("|").map((s) => s.trim());
  if (c.length !== 6) continue;
  if (c[1] === "**Sum**") { sums = [c[2], c[4]].map((s) => Number(s.replace(/[*,]/g, ""))); continue; }
  for (const [kind, f, n] of [["product", c[1], c[2]], ["test", c[3], c[4]]]) {
    const names = [...f.matchAll(/`([^`]+)`/g)].map((m) => full(m[1]));
    if (names.length && /^\d+$/.test(n)) rows.push({ kind, names, n: Number(n), got: 0 });
  }
}
const docs = [...seven.slice(seven.indexOf("**Documents, not counted:**"), seven.indexOf("**Out of scope:**")).matchAll(/`([^`]+)`/g)].map((m) => full(m[1]));
const num = git("diff", "--numstat", `${BASE}...${HEAD}`).toString().trim().split("\n").map((l) => { const [a, d, p] = l.split("\t"); return { p, n: Number(a) + Number(d), a, d }; });
const got = { product: 0, test: 0, doc: 0 }, outside = [];
for (const f of num) {
  const row = rows.find((r) => r.names.includes(f.p));
  if (row) { row.got += f.n; got[row.kind] += f.n; continue; }
  if (docs.includes(f.p)) { got.doc += f.n; console.log(`     document ${f.p}: ${f.a}+${f.d}`); continue; }
  const kind = /\.test\.tsx?$/.test(f.p) ? "test" : "product";
  got[kind] += f.n; outside.push(`${f.p} (${kind}, ${f.a}+${f.d}=${f.n})`);
}
for (const r of rows) console.log(`     ${r.kind} ${r.names.join(", ")}: ${r.got} against ${r.n}${r.got > r.n ? "  OVER by " + (r.got - r.n) : ""}`);
console.log(`     outside both tables and the list of documents: ${outside.join("; ") || "none"}`);
console.log(`     files in range: ${num.length}; commits: ${git("rev-list", "--count", `${BASE}...${HEAD}`).toString().trim()}`);
for (const [k, i] of [["product", 0], ["test", 1]]) console.log(`     sum ${k}: ${got[k]} against ${sums[i]}, limit with 15 per cent ${Math.floor(sums[i] * 1.15)}: ${got[k] > sums[i] * 1.15 ? "OVER, class 8" : "within"}`);
console.log(`     documents: ${got.doc}`);
const allowed = new Set([SRC + "canvas/hoverRepickConstants.ts", SRC + "canvas/pickReach.ts", SRC + "canvas/pickReach.test.ts"]);
cmp("files outside the tables that neither Amendment 3 part A nor part E names", outside.filter((o) => ![...allowed].some((a) => o.startsWith(a + " "))).length, 0);

console.log("== 1b. sight 9: lines taken out of tests that existed at the base");
const existing = num.filter((f) => /\.test\.tsx?$/.test(f.p) && f.d !== "0").map((f) => f.p);
for (const p of existing) for (const l of git("diff", "-U0", `${BASE}...${HEAD}`, "--", p).toString().split("\n")) if (/^-(?!--)/.test(l)) console.log(`     ${p.replace(SRC, "")}: ${l}`);
for (const p of ["frontends/shell/e2e/regression.mjs", "frontends/shell/e2e/selection.mjs", "frontends/shell/e2e/attributes.mjs"]) cmp(`unedited ${p}`, num.some((f) => f.p === p), false);

console.log("== 1c. sight 12: new exports and their product readers");
const files = git("ls-tree", "-r", "--name-only", HEAD, "frontends/shell/src").toString().trim().split("\n").filter((p) => /\.tsx?$/.test(p) && !/\.test\.tsx?$/.test(p));
const text = new Map(files.map((p) => [p, at(HEAD, p).toString()]));
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
for (const f of num.filter((x) => x.p.startsWith(SRC) && text.has(x.p))) {
  for (const l of git("diff", "-U0", `${BASE}...${HEAD}`, "--", f.p).toString().split("\n")) {
    const m = /^\+export (?:default )?(?:async )?(?:function|const|interface|type|class) (\w+)/.exec(l);
    if (!m) continue;
    const re = new RegExp(`\\b${m[1]}\\b`, "g");
    const out = files.filter((p) => p !== f.p && re.test(strip(text.get(p)))).map((p) => p.replace(SRC, ""));
    const inside = (strip(text.get(f.p)).match(re) ?? []).length - 1;
    console.log(`     ${out.length ? "read by " + out.join(", ") : inside > 0 ? "read in its own file only (" + inside + ")" : "NO READER"}: ${m[1]} (${f.p.replace(SRC, "")})`);
    if (!out.length && inside === 0) bad += 1;
  }
}
const app = strip(text.get(SRC + "App.tsx"));
cmp("App passes choiceLine", /choiceLine=\{/.test(app), true);
cmp("hooks registered that the base lacks", [...text.get(SRC + "canvas/WorkingCanvas.tsx").matchAll(/registerE2eHook\("(\w+)"/g)].map((m) => m[1]).filter((n) => !at(BASE, SRC + "canvas/WorkingCanvas.tsx").toString().includes(`registerE2eHook("${n}"`)).join(), "severalFeaturesCost");

console.log("== 1d. sight 13: the fifteen strings");
const where = { N1: "canvas/HoverReadoutView.tsx", N2: "canvas/HoverReadoutView.tsx", N3: "canvas/HoverReadoutView.tsx", N4: "canvas/PickList.tsx", N5: "canvas/PickList.tsx", N6: "canvas/PickList.tsx", N15: "canvas/PickList.tsx", N13: "feature/FeatureTab.tsx", N14: "feature/FeatureTab.tsx" };
let equal = 0;
for (const line of sec("### 2.9", "## 3. Fixtures").split("\n")) {
  const m = /^\| (N\d+) \|[^|]*\|[^|]*\| (.*) \|$/.exec(line);
  if (!m) continue;
  const [, id, words] = m;
  const lit = id === "N4" ? "`" + words.replace("`<n>`", "${n}") + "`" : `"${words}"`;
  const p = SRC + (where[id] ?? "feature/clickEffect.ts");
  const n = Buffer.from(strip(text.get(p))).toString("latin1").split(Buffer.from(lit).toString("latin1")).length - 1;
  const ok = n === 1; if (ok) equal += 1; else bad += 1;
  console.log(`${ok ? "OK  " : "FAIL"} ${id} ${n} time(s) in the code of ${p.replace(SRC, "")}: ${lit}`);
}
cmp("strings equal", equal, 15);

console.log("== 1e. ADR-028");
const ADR = "docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md";
const [a0, a1] = [at(BASE, ADR), at(HEAD, ADR)];
cmp("the old bytes begin the new file", a1.subarray(0, a0.length).equals(a0), true);
const fenceFile = execFileSync("git", ["-C", TREE, "rev-parse", "HEAD"]) && readFileSync(`${MAIN}/state/directives/2026-12-23-advisor-ruling-adv-2026-12-23-24-the-larger-window-and-several-features-two-points-and-amendment-5.md`);
const open = fenceFile.indexOf("```\n") + 4, close = fenceFile.indexOf("\n```", open);
const fence = fenceFile.subarray(open, close);
const sha = (b) => createHash("sha256").update(b).digest("hex");
cmp("fence bytes", fence.length, 4684);
cmp("fence sha256", sha(fence), "485585f605f7c62288464c8f4983f1783a85e0e689a15c9632f870b26288d3f6");
const rest = a1.subarray(a0.length);
const lead = rest.length - fence.length;
cmp("the rest without its leading line break equals the fence", rest.subarray(lead).equals(fence), true);
cmp("what stands between the old bytes and the fence", JSON.stringify(rest.subarray(0, lead).toString()), JSON.stringify("\n"));

console.log("== 1f. sight 14: KNOWN-LIMITATIONS");
const items = (b) => { const m = new Map(); let k = "head"; for (const l of b.toString("utf8").split("\n")) { const h = /^(\d+)\. /.exec(l); if (h) k = h[1]; m.set(k, (m.get(k) ?? "") + l + "\n"); } return m; };
const [k0, k1] = [items(at(BASE, "KNOWN-LIMITATIONS.md")), items(at(HEAD, "KNOWN-LIMITATIONS.md"))];
cmp("item 60 the same bytes", sha(Buffer.from(k0.get("60"))) === sha(Buffer.from(k1.get("60"))), true);
console.log(`     item 60: ${Buffer.byteLength(k1.get("60"))} bytes, sha256 ${sha(Buffer.from(k1.get("60")))}`);
cmp("items changed or new", [...k1.keys()].filter((k) => k0.get(k) !== k1.get(k) && !(k === "105" && k1.get(k).startsWith(k0.get(k).trimEnd()))).join(), "36,38,52,106");
cmp("items gone", [...k0.keys()].filter((k) => !k1.has(k)).join(), "");
console.log(`== ${bad === 0 ? "OWN BOUNDS CHECK OK" : "OWN BOUNDS CHECK FAIL, " + bad}`);
process.exit(bad === 0 ? 0 : 1);
```

**Its output is not whole here:** with it this message passes your cap of 40,000 characters. The whole output is D:/wt-data/sf-gate-1223/r/r-01-bounds.txt (12427 bytes), for you to file beside this. What it printed, shortened by me:
- 37 files, 21 commits. Product 1150 against 640, test 2705 against 1530; the limits with 15 per cent are 736 and 1759. Documents 307.
- Over their row, product: `WorkingCanvas.tsx` 476/130, `pickResolution.ts` 102/45, `PickList.tsx` 148/130, `clickPick.ts` 53/35, `styles.css` 55/40, `pick.ts` 48/35, `pickedHere.ts` 128/120.
- Over their row, test: e2e, package.json and README 1032/450; wiring test 565/190; kernel fixtures 266/140; `WorkingCanvas.test.ts` 147/65; `pickedHere.test.ts` 225/170; `pickResolution.test.ts` 70/45; `HoverReadoutView.test.tsx` 41/40.
- Outside the tables: `hoverRepickConstants.ts` 8, `pickReach.ts` 61, `pickReach.test.ts` 78, all named by Amendment 3.
- Every new export has a reader. Strings 15 of 15. ADR-028: old bytes first, then one line break, then the fence of 4684 bytes with the named sha256. Item 60 has the same bytes. Items changed or new: 36, 38, 52, 106.
- Lines removed from older tests are the renamed seam, imports and the one retitled scheduler test (part H).

## Check 2. The change against the form
Part A items 1 to 9 hold: `drawnReachPx`/`mayLieAt`; `layerFilter`; the `pointermove` listener; `onHover`; `standingAfterMove`; `byCamera`; `readPick`; the hook; `onPointerRelease`. All fourteen sights are clear, with part H. C1: no path. C2: none. C13: none. C14: only while a button is held, which Amendment 5 states, and the instant before deck reports the move.

## Check 3. Model (r-03, exit 0)
- 192,042 stacks: 0 differ from §2.4; hover and click disagree 0 times. 1,850 differ only with index -1 on top of a polygon below the rule (code: nothing; table: refusal). deck's `_pickClosestObject` never returns such an object.
- Reach: 360,000 places, 0 refused, least margin 2 px.
- Orders of events: 41,824 for polygons and as many for points, 0 wrong. With the round's line undone, 17,277 and 17,097 are wrong. **F3 is repaired.** 80 orders refuse over nothing where the camera also armed the settle; part A item 6 says so.

## Check 4. The list's life
Every event of §2.5 reaches `closeList` or `PickList`'s `onClose`. Not in the list, and the list stands: a dropped tile (a choice uses what was copied, as §2.5 says), a wheel at the zoom limit, another window taking focus. None makes a choice wrong. The wheel scrolls the list only. Arrows, Tab, Home, End, Enter and Escape stay inside. A tool key reaches the window and closes the list. After a choice, focus falls to the page body.

## Check 5. Amendment 5 and the strings

| Clause | Result | Under it |
|---|---|---|
| 1, 2, 3 | hold | `pickPassAt`, `readPick`, `hoverAnswer`; SF1, SF2, SF7 |
| 4, 5, 6 | hold | `clickAnswer`, `hoverAnswer`; SF3, SF5, SF6 |
| 7, 8 | hold | `readPick`, constants of `pickedHere.ts`; SF4, SF22, SF29 |
| Consequences 1 to 4, 6 | hold | the buffer case rests on the record, not on a run of mine |
| Consequence 5, when it answers | holds, incomplete | the wheel case in F4 |
| Consequence 5, cost | needs new words | below |

Proposed, to the advisor:
- **Cost.** "Its cost was measured in a development build on one laptop, at 22 places, against limits declared beforehand. A moving pointer was not slower than before at any of them, and every look at rest was inside its limit. A click missed its limit at one place, 100.1 ms at p95 against 100, where more lines cross than the list holds and the answer is the refusal. No speed is claimed here." Each figure is in r-06.
- **Wheel.** After "after a click on the map" add: "; after a wheel zoom with the pointer still, an answer that stood is given again".
- **Reopen (3).** "A look at rest misses its declared limit, a click misses it at a place other than the one named above, or a moving pointer is found slower than before this amendment."
- Clauses 1 to 8 and reopen (1), (2), (4): no change.

The fifteen strings hold where they show.

## Check 6. Documents
**Whose wording:** items 36, 38 and 52 each carry a comment on main that the words are a draft, not the human's. My search of the ledger, PLAN and directives found nothing against it. Nothing must come out.

The texts as they stand, without their source comments:

```
36. **A hover over several points at one place says so and a click lists them; at a coarse zoom a pile the app cannot list is refused.**
    Where one point lies under the pointer, the hover names it, as before. Where two or more are drawn there, also points at the same coordinates, the hover says "Several features are here." and names none, and a click opens a list of up to 20 of them, from which you choose one. A choice does what a click on that feature alone does: in Navigate it inspects it (unless a pinned feature is kept) and in Select it changes the selection by the chosen mode. This holds at any zoom, also when every point lies at one place.
    At a coarse zoom, with the average on-screen spacing of the resident points under the 9 pixel threshold (the average does not look at each point's own neighbours), a pick that reached its limit is refused by name instead: a click that finds 21 or more points, and a hover whose second look finds one feature at the limit. The words of that refusal are "Too many features or parts are drawn here for the app to list them. Zooming in can help where they lie apart." Item 106 states what the list counts, what it cannot find and what it does not do.
```
```
38. **A hover or a click finds the lines whose drawn pixel lies within 4 pixels of the pointer; where several are found the hover says so and a click lists them, and at a coarse zoom a pile the app cannot list is refused.**
    For a line open, a hover or a click finds the lines whose drawn pixel lies within 4 CSS pixels of the pointer. Where one is found, the hover names it, as before. Where two or more are found, as at a crossing, the hover says "Several features are here." and names none, and a click opens a list of up to 20 of them, from which you choose one. A choice does what a click on that feature alone does, as for points in item 36. This holds at any zoom.
    At a coarse zoom, with the average line's on-screen extent (the larger side of its bounding box, over all its parts) under the 9 pixel threshold, a pick that reached its limit is refused by name instead, in the words item 36 gives. Item 106 states what the list counts, what it cannot find and what it does not do.
```
```
52. **Hovering a feature shows none of its attributes.**
    The readout at the bottom left of the map shows the hovered feature's id and the coordinates of its first vertex, and nothing from its attribute columns. Where several features are under the pointer it says so instead and shows no id (items 36 and 38). The Feature tab shows its attribute values, or says why it shows none, when you click the feature with the Navigate tool and no other feature is pinned, or choose it from the list that a click on several features opens.
```
```
106. **A click lists at most 20 features, and only those drawn now; the list cannot be opened from the keyboard; and a pick made while the drawing buffer is smaller than the map can miss a feature.**
    A click that finds several features opens a list of up to 20, and the hover says that several are there (items 36 and 38). The list says how many features it holds only when the pick found everything it could; otherwise it says that there are more features here than it shows, or that there may be, and gives no number. The pick asks for 21 objects at the pixel and has reached its limit when it gets 21. A feature drawn with several parts counts once for each part toward that limit, while the list shows it once, so 25 parts of one feature, like 25 features at one place, reach the limit.
    What a pick finds is what the map draws at that moment. A feature outside the view, a feature in the view that is not drawn, and a feature whose data the map no longer holds are not found, so a list says nothing about the whole file. A hover answers when the pointer moves over the map and comes to rest, and after a click on the map; after a drag of the map it answers once the pointer has moved again, and while the pointer moves no look is made. The list opens only from a click: no key opens it. Once it is open the arrow keys, Tab, Home, End, Enter and Escape work in it. A pick made while the drawing buffer is smaller than the map can miss a feature and still look complete; one test run saw this at a crossing of two lines.
```

Hold, untrue: 36, 7 and 1; 38, 6 and 2; 52, 1 and 1; 106, 11 and 0. Each count includes the heading.

| Walkthrough and others | At HEAD |
|---|---|
| Part AM introduction | every sentence holds; the "when a hover answers" one leaves out the wheel case |
| AM1 to AM8 | each outcome true, by the code; AM2 to AM7 also by the suite's logs, AM8 by SF26, SF30 and E-SF-MOVE; I ran none |
| Notes under Parts P and T | hold |
| Row T3 | still true (E-SF-POLYGONS, SF2: parts are one id) |
| QUICKSTART | true, narrower than the code (F4) |
| PICKING.md | true but for the number 106 |

## Check 7. My runs
- **Unit tests** (hold m-01, r-02, exit 0): 147 files passed; 1823 passed, 1 expected fail.
- **Mutations** (hold m-02, r-05, exit 0): 12 of 12 red as named. After each the porcelain was empty and `diff --exit-code HEAD` gave 0. The named test failed each time; others that also failed are in brackets.

```
SF3   (SF2, SF7)  -if (first.refused || ... >= CLICK_PICK_DEPTH) return first;  -return look(deps, x, y, CLICK_PICK_DEPTH);  +return first;
SF7               -!read.atLimit && !read.leftOut;   +!read.atLimit;
SF14a (SF26)      -const standing = lastHoverReadoutRef.current;  +const own = onTopOf(info);  +if (own !== null && own.pick !== null) emitHoverReadout(own.pick);  +const standing = null as HoverReadout;
SF14b             -capture !== null && isPointerOnCanvas(capture);  +capture !== null;   -if (capture === null || !isPointerOnCanvas(capture)) {  +if (capture === null) {
SF16              -closeList(); // form section 2.5   (in clearAllTiles)
SF22  (SF28)      -... && deps.belowPickResolutionNow() && !answersBelowPickResolution(kind);  +... && deps.belowPickResolutionNow();
SF23a             -layerMayDrawAt(layer.id, place);  +layerMayDrawAt(layer.id, place) || true;
SF24b             -else if (ours === null && pointerButtonDownRef.current) draws = false;  +else if (false) draws = false;
SF26  (SF14,SF28) +emitHoverReadout(hoverAnswer(readPick({...}, capture.x, capture.y, HOVER_PICK_DEPTH)));   (in onHover)
SF27a             -return isPickConfirming(standing) ? standing : confirmingReadout(standing);  +return standing;
SF28b (2 cases)   -hoverRepick.schedule("pointer");  +hoverRepick.schedule();   (in onHover)
SF30              -hoverRepickArmedRef.current = true;  -hoverRepick.schedule("pointer");   (in onPointerRelease)
```
(Shortened with "..."; the whole lines are in r-05.)

## Check 8. The other runs, from their logs
- **Suites at 09bf4cf14:** several-features 22 of 22 (ten steps at two sizes, E-SF-WHEEL also at 1280 x 600, E-SF-DRAWN at one); selection 18 PASS; regression 17 steps PASS; attributes 2 PASS. The later runs at 310d1cf22, after the round's code line, I know only from the round's report; their logs are not among my leads.
- **End-to-end mutations:** eleven steps red, both sizes where run. CROSSING, COARSE, ALL-SAME and STILL go red at "no list opened", before the assertion they aim at. SAME-PLACE as changed is recorded at f3697528c.
- **Worker's unit mutations:** red as named. Every new test carries its two comments.
- **Second cost run** (r-06, exit 0): 220 cells compared with the logs, 0 different. Moving, first look and second look: 0 of 22 missed. Click: 1 missed (100.1). Highest p95: moving 16.8 beside main's 50.0 to 116.6; first look 17.8; second look 50.1. What is timed is what parts C and F say, but for the click's end point (below).
- **First run's nine rows** (r-07, exit 0): entered as part F has it; all nine limit lines are whole in the tester's report.

Results: nothing false in a figure. More than the run: the two "(declared)" cells (F2); "in the form's words", though the click's window ends 1,000 ms after the look and not at the frame that shows the answer (the text itself says so). Less: on main, a rest over an empty place ends after a fixed 600 ms. The missed row and the first-run section are told truly.

Click timing: nearly. `measurePlace` starts at `looks.at(-1).endedAt`, written by `endLook` in `WorkingCanvas.tsx`, and takes the longest gap in `CLICK_WINDOW_MS`. The answer's frame lies inside, so the figure can only be too high, never too low.

C12a: no other claim falls. Amendment 5's cost consequence and reopen (3) need the words of check 5.

Limitation: true for lines, as put. At p95 it was not seen for points (83.4 at the densest place, single clicks up to 133.4). Polygons are never refused for too many. The figure is from a development build. Proposed: "A click where more lines cross than the list holds can take longer than the limit this change set for itself before it is refused; a test run in a development build saw this at one place."

## Check 9. The tests' power

| Claim | Goes red |
|---|---|
| C1, C2 | SF3, SF7, SF14; SF3 |
| C3, C4 | SF2, E-SF-POLYGONS; SF15, E-SF-SAME-PLACE, E-SF-ALL-SAME |
| C5, C6 | SF6, SF12, E-SF-MORE; SF5, SF9, E-SF-COARSE |
| C7, C8 | SF4, SF22, SF29; SF8, SF15, SF20 |
| C9, C10 | SF16, E-SF-CLOSE; SF12, SF15, E-SF-WHEEL, E-SF-STILL |
| C11, C12a | SF21, E-SF-ALL-SAME; the cost run |
| C13, C14 | SF23, SF25, E-SF-DRAWN; SF26, SF27, E-SF-MOVE |

No test holds: a real tile dropped under an open list (§2.5 says it); the keys on real WebView2 (README says it); the small buffer (item 106 says it); a bare id while a button is held (Amendment 5 says it); the first pick's box cost (nothing says it).

## Check 10. The zoom-in node
All four seen: E-SF-ALL-SAME green at both sizes; SF5 green in my run; SF21's wording has no bare instruction to zoom; no path from a point or line open to `HOVER_BELOW_RESOLUTION_TEXT`. It closes.

## Check 11. Posture and rules
Posture (a): changes nothing.
Posture (b): changes nothing.
Posture (c): changes nothing.
Posture (d): one integration binary, `kernel/tests/manual_walkthrough_fixtures.rs`, gains ignored generators; no product line.
Rule 1, an operation says which records it uses: kept (SF12, E-SF-SAME-PLACE).
Rule 2, scrolling never changes a control that is not open: kept (E-SF-WHEEL).
Rule 3, opening a tool never moves the map: kept (SF15, E-SF-STILL).

## Check 12. Asked of both gates
- `hoverRepickConstants.ts`: in scope; the constant now also bounds pointer moves (part A item 4).
- **The human's status line with a new fact:** the marker " · confirming…". The lines are now `id <n> @ (<x>, <y>) · confirming…`, "Several features are here. · confirming…", "There may be several features here. · confirming…" and "Too many features or parts are drawn here for the app to list them. Zooming in can help where they lie apart. · confirming…". Shown at the bottom left, as before between a camera change and its settle, and now also while the pointer moves and what was answered is still under it.
- "Features here are below pick resolution — zoom in to inspect them." now shows for polygons only, at rest. The record I read does not say it is the human's wording.

What a user now sees:
1. While the pointer moves, no new id appears.
2. Moving within the same feature, its id stays, followed by "confirming…".
3. Leaving it clears the line.
4. When the pointer rests, one feature gives its id.
5. Several give "Several features are here." and no id.
6. A click on one feature does what it did.
7. A click on several opens a list of up to 20; choosing one acts as a click on it alone.
8. With more than 20, the list says there are more; zoomed far out, points and lines get a refusal instead.
9. Points and lines are no longer refused only for being small; polygons still are.
10. After dragging the map, nothing new shows until the pointer moves.

## Check 13. Amendment 2 and ADV-2026-12-22-43
(a) Yes, better than the registered row: 1280 x 600 really scrolls the list (0 to 58 of 58), and the other two sizes prove that nothing outside it moves.
(b) No line is outside what the form and its amendments describe. Sums 1150 and 2705, by file in check 1.
(c) Not a product fault: the hook exists in development builds only, and the product's own fit goes through `nextFitCameraViewState`.

## Files read
Whole: the form; the ten rulings; both papers in the folder a; ADR-028 (its longest lines cut); in the checkout `pickedHere.ts`, `PickList.tsx`, `clickPick.ts`, `pick.ts`, `pickReach.ts`, `pickResolution.ts`, `HoverReadoutView.tsx`, `hoverRepickConstants.ts`, `clickEffect.ts`, `several-features.mjs`; the diffs of `WorkingCanvas.tsx`, every test, the fixtures and the documents; the round's report and the cost tester's. In part: `App.tsx`, `FeatureTab.tsx`, `StudioLayout.tsx`, `buildLayers.ts`, deck's picker files, PLAN.yaml, the human's answers of block (iv), the architect's two gate reports. Of the other filed reports of the piece I read the heads and what I cite. Logs: t, w, wb, wc and sf-cost2-1223/t.

Floor at the end: "/c above floor", "/d above floor". Final porcelain: empty; HEAD unchanged; `diff --exit-code HEAD` 0.

No call was refused.

---

*Filed by the custodian: the reviewer's build gate on several features under the pointer, at 2fe546498, whole, as it arrived (30311 bytes, sha256 4c1897527c1252fa651f753fc2860b94a3f5097ebf4133a9eda46f3ba8e4edb5); the line with its path was added by the custodian. The output of its bounds check, which it asks to have filed beside it, is `state/consults/gates/2026-12-23-several-features-under-the-pointer-build-gate-2-reviewer-bounds-output.txt`.*
