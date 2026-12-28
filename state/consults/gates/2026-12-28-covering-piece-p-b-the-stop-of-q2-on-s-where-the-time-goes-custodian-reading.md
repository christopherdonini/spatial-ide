# The covering piece P-B: the stop of Q2 on S, and where the time goes

**The custodian's reading, 2026-12-28.** It reads data already taken and changes no result. The stop stands as measured: the head's p95 is above the base's by 161.0 ms, and the form stops at more than 150 ms.

**What was read:** `cell.log` and the copy of its own launch's session log, for cell 05 (Q2 S base), cell 06 (Q2 S head) and cell 15 (Q5 S head), by the script at the end of this page. Nothing was started. In all three cells each of the 21 opens has one first look and four tiles; the 20 counted ones are used.

**How a trial is split.** A trial's value runs from the call that opens the file to the last change of the status line. The session log gives three events in it: the end of the first look, the end of the last of the four tiles, and at the head the end of the statement for the unplaced rows, which is asked when the tiles are done.
- **tiles:** end of the first look to the end of the last tile.
- **statement:** end of the last tile to the end of the statement (head only).
- **remainder:** the rest of the trial's value: from the open to the end of the first look, and from the last event to the sentence. The logs do not separate these two.

| ms, 20 trials | mean | standard deviation | shortest | 19th value | longest |
|---|---|---|---|---|---|
| 05 base, whole | 3114.5 | 118.3 | 2923.9 | 3272.7 | 3304.6 |
| 06 head, whole | 3178.0 | 169.8 | 2952.6 | 3456.2 | 3465.6 |
| 15 head, whole | 3163.2 | 133.4 | 2969.2 | 3383.7 | 3415.6 |
| 05 base, tiles | 569.7 | 38.6 | 529 | 628 | 675 |
| 06 head, tiles | 580.6 | 57.0 | 530 | 676 | 748 |
| 15 head, tiles | 568.5 | 46.7 | 529 | 621 | 730 |
| 06 head, statement | 59.6 | 9.7 | 38 | 68 | 76 |
| 15 head, statement | 59.4 | 8.7 | 40 | 72 | 73 |
| 05 base, remainder | 2544.8 | 103.1 | 2378.3 | 2668.3 | 2713.6 |
| 06 head, remainder | 2537.8 | 160.2 | 2359.6 | 2826.2 | 2831.4 |
| 15 head, remainder | 2535.3 | 111.0 | 2376.2 | 2722.0 | 2725.7 |

**The five longest trials of cell 06**

| whole | tiles | statement | remainder |
|---|---|---|---|
| 3465.6 | 637 | 47 | 2781.6 |
| 3456.2 | 588 | 42 | 2826.2 |
| 3441.4 | 546 | 64 | 2831.4 |
| 3428.4 | 591 | 63 | 2774.4 |
| 3338.8 | 582 | 43 | 2713.8 |

**What this shows**
- The statement takes 38 to 76 ms in every one of the 40 head trials, about 60 in the mean. The difference of the two means of Q2 is 63.5 ms. In no trial does the statement alone reach the stop.
- The head's longest trials are long in the remainder, not in the statement. Four of its remainders lie above the base's longest one.
- Cell 15 takes the same measure at the head a second time, from 05:53:37Z to 05:55:53Z, under another cell's name. Its p95 is 111.0 ms above the base's of cell 05. It is no part of Q2 and does not lift the stop.

**What this does not show**
- Whether the longer remainders come from the head's code or from the machine. The load was read before each cell and not during it.
- Which half of the remainder is longer. The part before the end of the first look comes before the statement can be asked; the part after the last event does not.
- Anything about P.

**For a further series, if one is ruled:** cell 05 ran from 03:22:47Z to 03:25:02Z and cell 06 from 03:26:06Z to 03:28:22Z, so a cell of Q2 on S takes a little over two minutes without the wait for its conditions.

## The script

```js
// splits each Q2 trial by the log copy of the cell's own launch; reads two files, writes nothing
import fs from "node:fs";
const base = "D:/wt-data/pb-runs-1227/cells/";
const stat = (v) => { const s = [...v].sort((a, b) => a - b), m = s.reduce((a, b) => a + b, 0) / s.length; return `mean ${m.toFixed(1)} sd ${Math.sqrt(s.reduce((a, b) => a + (b - m) ** 2, 0) / (s.length - 1)).toFixed(1)} min ${s[0].toFixed(1)} p50 ${((s[9] + s[10]) / 2).toFixed(1)} 19th ${s[18].toFixed(1)} max ${s[19].toFixed(1)}`; };
for (const c of process.argv.slice(2)) {
  const dir = base + c + "/", f = fs.readdirSync(dir).find((n) => n.startsWith("session-"));
  const trials = [...fs.readFileSync(dir + "cell.log", "utf8").matchAll(/trial (\d+)(?: \([^)]*\))?: ([\d.]+)ms/g)].map((m) => +m[2]);
  const opens = []; let o = null;
  for (const l of fs.readFileSync(dir + f, "utf8").split("\n")) {
    const t = +l.slice(0, 13);
    if (l.includes("candidate-untiled-terminal")) { o = { U: t, tiles: [], W: null }; opens.push(o); }
    else if (o && l.includes("candidate-tile-terminal")) o.tiles.push(t);
    else if (o && l.includes("candidate-unplaced-rows-terminal")) o.W = t;
  }
  console.log(`== ${c}: trials ${trials.length}, opens ${opens.length}, tiles each ${[...new Set(opens.map((x) => x.tiles.length))]}`);
  const r = opens.map((x, i) => { const T = Math.max(...x.tiles), end = x.W ?? T; return { D: trials[i], tiles: T - x.U, stmt: x.W === null ? 0 : x.W - T, rest: trials[i] - (end - x.U) }; }).slice(1);
  for (const k of ["D", "tiles", "stmt", "rest"]) console.log(`  ${k.padEnd(6)} ${stat(r.map((x) => x[k]))}`);
  console.log("  in order, rest: " + r.map((x) => x.rest.toFixed(0)).join(" ")); const top = [...r].sort((a, b) => b.D - a.D).slice(0, 5); console.log("  five longest: " + top.map((x) => `${x.D} = tiles ${x.tiles} + stmt ${x.stmt} + rest ${x.rest.toFixed(1)}`).join(" | "));
}
```
