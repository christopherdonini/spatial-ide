DATES FILTERED, STEP 2, RUN R3 at dc967c024: steps 6 of 6 as predicted; the dropped condition ignored without a message yes; the window stayed to the end yes; warm-ups 0; tree held yes; processes stopped yes; floors held yes

Model observed: Claude Sonnet 5.6 (claude-sonnet-5-6). No override known to me. No context handoff.

## Steps

All messages are the page's own text. "Count" is `aria-rowcount - 1` of the Table's grid. The grid was scrolled through, and the rows read equal that count.

| Step | Typed | Message, whole (verbatim) or none | Ids in the Table | Count | As predicted |
|---|---|---|---|---|---|
| a | `d >= DATE '2024-03-15' AND zone = 'a'` | none | 9, 11, 13, 15 | 4 | yes |
| b | `d >= DATE '2024-3-15'` | `refused: a date is written like DATE '2024-03-15': four digits, two and two, a day that exists, years 0001 to 9999` | 9, 11, 13, 15 | 4 | yes |
| c | `d >= '2024-03-15'` | ``refused: `>=` over DATE and VARCHAR literal: plain text beside a date; write the date as in DATE '2024-03-15' (docs/01 principle 8)`` | 9, 11, 13, 15 | 4 | yes |
| d | `year(d) = 2024` | ``refused: a function call (`year`) is not on the admitted construct list — the no-subquery, no-function-call rules are a docs/09 security boundary, not taste`` | 9, 11, 13, 15 | 4 | yes |
| e | `d >= date('2024-03-15') FILTER (WHERE zone = 'a')` | none | 9, 10, 11, 12, 13, 14, 15 | 7 | yes |
| f | (Clear button) | none | 1 to 16 | 16 | yes |

**The rest of the refusal blocks (verbatim values).**
- b: code `skp.filter_construct_not_admitted`; field `construct` = `a date that is not written like DATE '2024-03-15' (four digits, two and two, a day that exists, years 0001 to 9999)`.
- c: code `skp.filter_type_not_admitted`; fields `construct` = `>=`, `operand_types` = `DATE; VARCHAR literal`, `reason` = `text_with_non_text`.
- d: code `skp.filter_construct_not_admitted`; field `construct` = ``a function call (`year`)``.

**Applied line.** In steps b, c and d it stayed `Applied: d >= DATE '2024-03-15' AND zone = 'a'`. In e it read `Applied: d >= date('2024-03-15') FILTER (WHERE zone = 'a')`. In f it was absent.

**Absence of a message in a, e and f.** There was no filter refusal, no card foot line and no element with role alert. The status texts in e held no word on the dropped part.

**The mark on the card, whole** (steps a to e, on the one card): `[P6 placeholder] Expression, used on its own`. In f there was no card.

**Table line per step.**
- a to d: `[P6 placeholder] Showing all 4 features that pass the filter.`
- e: `[P6 placeholder] Showing all 7 features that pass the filter.`
- f: `[P6 placeholder] Showing all 16 features.`

**Status bar per step.**
- `Showing all features in view. N features loaded, including any outside the view.`, with N = 4 (a to d), 7 (e) and 16 (f).
- Then `[P6 placeholder] source watch: watching`.
- Then the scale bar, `1,000 m (CRS)` (a to e) or `5,000 m (CRS)` (f).

**Window.** After every step the page was open, the debugging port answered and one `spatial-ide-shell.exe` process (the same pid) was listed.

**Dates shown.** Every `d` cell read in every step matched the prediction. No stored day appeared as a wrong date.

## The rows of the file

This table is from the generator's code (`write_date_column` and `DATE_COLUMN_DAYS` in engine/src/fixture.rs). The "shown" column is what the Table read in step f.

| id | stored day (from 1970-01-01) | zone | shown |
|---|---|---|---|
| 1 | -2147483648 | a | Day -2147483648, outside the years 1 to 9999 (counted from 1970-01-01) |
| 2 | -2147483647 | b | Day -2147483647, outside ... |
| 3 | -2147483646 | a | Day -2147483646, outside ... |
| 4 | -719163 | b | Day -719163, outside ... |
| 5 | -719162 | a | 0001-01-01 |
| 6 | -1 | b | 1969-12-31 |
| 7 | 0 | a | 1970-01-01 |
| 8 | 1 | b | 1970-01-02 |
| 9 | 2932895 | a | 9999-12-30 |
| 10 | 2932896 | b | 9999-12-31 |
| 11 | 2932897 | a | Day 2932897, outside ... |
| 12 | 2147483645 | b | Day 2147483645, outside ... |
| 13 | 2147483646 | a | Day 2147483646, outside ... |
| 14 | 2147483647 | b | Day 2147483647, outside ... |
| 15 | 19797 | a | 2024-03-15 |
| 16 | missing | b | No value recorded |

"outside ..." stands for the rest of the sentence written whole in row 1.

## Driver, file, pictures

All in D:/wt-data/dates2-r3-1226/t unless a full path is given.

- **Driver:** D:/wt-data/dates2-r3-1226/t/t-05-driver.mjs, 10865 bytes, sha256 `c8611a9b49a982204a61e9d24fda3265a812d8d07acb2031a1008e6b85fcc32a`.
- **File:** D:/wt/dates2-build-1224/target/fixtures/manual-walkthrough/date-column.parquet, 6911 bytes, sha256 `8cfdbf456e1b8dcf5bf1bdf9a3d157a9c3240c6106cfad1b5a648da95c543b0e`. The hash was the same before and after the run.
- **Pictures:** `t-06-run1-open.png`, `t-06-run1-step-a.png`, `t-06-run1-step-b.png`, `t-06-run1-step-e.png`.
- **Logs:** `t-06-run1-driver.log`, `t-06-run1-result.json` (every row per step), `t-06-run1-out-app.log`, `t-06-run1-out-tauri.e2e.conf.json`.

**Changes against a2.mjs** (17928 bytes, sha256 `d426b14b...`, copied and changed):
- Folders, the `lib.mjs` import (now this branch's) and the fixture path.
- Output names take a run prefix.
- The Feature tab, hovering, column-width, Colour by and `@` list parts are removed.
- The single `d > 0` filter is replaced by the six steps, typed by keyboard and applied by the Apply or Clear button.
- Added: the predictions, per-step checks with a stop on the first difference, a settle wait, the window check, and a refusal to run against an app it did not start.
- The app is stopped by the launch's own `stop()`, where a2 only closed the browser connection.

**The script's text.** The form says the script's text goes into the report, and the brief asks for its bytes and hash. Both are given, and the form wins. The bytes of record are the file with the hash above. The text below is retyped here, not machine-copied.

```js
// Run R3 of DATES-FILTERED-STEP-2: date-column.parquet in the app, read as text from the page. Driven through the branch's own e2e/lib.mjs launch.
// Copied from D:/wt-data/dates1-r3-1225/t/a2.mjs and changed.
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { attachOrLaunch, attachConsole, waitForSettle, CDP_PORT } from "file:///D:/wt/dates2-build-1224/frontends/shell/e2e/lib.mjs";

const FILE = "D:\\wt\\dates2-build-1224\\target\\fixtures\\manual-walkthrough\\date-column.parquet";
const RUN = process.argv[2] ?? "t-06-run1";
const OUT = `D:/wt-data/dates2-r3-1226/t/${RUN}-`;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// id -> stored day (engine/src/fixture.rs DATE_COLUMN_DAYS, id = index + 1); zone "a" at odd id, "b" at even id
const DAYS = [-2147483648, -2147483647, -2147483646, -719163, -719162, -1, 0, 1, 2932895, 2932896, 2932897, 2147483645, 2147483646, 2147483647, 19797, null];
const sentence = (n) => `Day ${n}, outside the years 1 to 9999 (counted from 1970-01-01)`;
const SHOWN = new Map([
  [-719162, "0001-01-01"],
  [-1, "1969-12-31"],
  [0, "1970-01-01"],
  [1, "1970-01-02"],
  [2932895, "9999-12-30"],
  [2932896, "9999-12-31"],
  [19797, "2024-03-15"],
]);
const shownFor = (day) => (day === null ? "No value recorded" : SHOWN.get(day) ?? sentence(day));

const S1 = "refused: a date is written like DATE '2024-03-15': four digits, two and two, a day that exists, years 0001 to 9999";
const S2 = "refused: `>=` over DATE and VARCHAR literal: plain text beside a date; write the date as in DATE '2024-03-15' (docs/01 principle 8)";
const YEAR = "refused: a function call (`year`) is not on the admitted construct list \u2014 the no-subquery, no-function-call rules are a docs/09 security boundary, not taste";

const A = [9, 11, 13, 15];
const E = [9, 10, 11, 12, 13, 14, 15];
const ALL = DAYS.map((_, i) => i + 1);
const STEPS = [
  { step: "a", typed: "d >= DATE '2024-03-15' AND zone = 'a'", message: null, ids: A, picture: true },
  { step: "b", typed: "d >= DATE '2024-3-15'", message: S1, ids: A, picture: true },
  { step: "c", typed: "d >= '2024-03-15'", message: S2, ids: A },
  { step: "d", typed: "year(d) = 2024", message: YEAR, ids: A },
  { step: "e", typed: "d >= date('2024-03-15') FILTER (WHERE zone = 'a')", message: null, ids: E, picture: true },
  { step: "f", typed: null, message: null, ids: ALL },
];

const result = { steps: [], notes: [] };
const save = () => writeFileSync(`${OUT}result.json`, JSON.stringify(result, null, 2));
const say = (label, value) => console.log(`[R3] ${label} ${typeof value === "string" ? value : JSON.stringify(value)}`);

const readPanel = (page) =>
  page.evaluate(() => {
    const all = (selector) => [...document.querySelectorAll(selector)].map((e) => e.textContent ?? "");
    const one = (selector) => document.querySelector(selector)?.textContent ?? null;
    return {
      active: one(".filter-active"),
      notApplied: one(".filter-not-applied"),
      refusalMessage: one(".filter-refusal .admission-refusal-message"),
      refusalCode: one(".filter-refusal .admission-refusal-code"),
      refusalWhole: document.querySelector(".filter-refusal")?.innerText ?? null,
      applyDisabled: document.querySelector(".filter-apply")?.disabled ?? null,
      field: document.querySelector(".filter-predicate")?.value ?? null,
      cards: [...document.querySelectorAll(".clause-card")].map((c) => ({ text: c.querySelector(".clause-text")?.textContent ?? null, mark: c.querySelector(".clause-advanced")?.textContent ?? null, on: c.querySelector(".clause-switch")?.getAttribute("aria-checked") ?? null })),
      cardFoot: one(".clause-foot"),
      alerts: all('[role="alert"]'),
      statuses: all('[role="status"]'),
      tableLine: one(".table-line"),
      tableLoading: document.querySelector(".table-liveness") !== null,
      statusBar: document.querySelector(".status-bar")?.innerText ?? null,
    };
  });

const readRows = (page) =>
  page.evaluate(async () => {
    const grid = document.querySelector(".table-grid");
    if (!grid) return null;
    const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const headers = [...grid.querySelectorAll('[role="columnheader"]')].map((h) => (h.textContent ?? "").trim());
    const rows = new Map();
    const total = Number(grid.getAttribute("aria-rowcount")) - 1;
    for (let top = 0; top <= total * 24; top += 24 * 4) {
      grid.scrollTop = top;
      await frames();
      for (const row of grid.querySelectorAll('[role="row"]')) {
        const index = Number(row.getAttribute("aria-rowindex")) - 2;
        if (index < 0) continue;
        rows.set(index, [...row.querySelectorAll('[role="gridcell"]')].map((cell) => cell.textContent ?? ""));
      }
    }
    grid.scrollTop = 0;
    return { total, headers, rows: [...rows.entries()].sort((a, b) => a[0] - b[0]).map(([, cells]) => cells) };
  });

async function settle(page) {
  await sleep(1500);
  let previous = "";
  let same = 0;
  for (let i = 0; i < 120; i += 1) {
    const p = await readPanel(page);
    const now = JSON.stringify(p);
    same = now === previous && p.applyDisabled !== true && !p.tableLoading ? same + 1 : 0;
    previous = now;
    if (same >= 3) return true;
    await sleep(500);
  }
  return false;
}

async function openTable(page) {
  const closed = await page.evaluate(() => document.getElementById("region-activity")?.hasAttribute("hidden") ?? true);
  if (closed) await page.locator('.top-bar-toggle[aria-controls="region-activity"]').click();
  await page.locator("#activity-tab-table").click();
  await sleep(400);
}

async function windowState(page) {
  let port = false;
  try {
    port = (await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`)).ok;
  } catch {
    port = false;
  }
  let processes = "";
  try {
    processes = execFileSync("tasklist", ["/FI", "IMAGENAME eq spatial-ide-shell.exe", "/FO", "CSV", "/NH"], { encoding: "utf8" }).trim();
  } catch (e) {
    processes = `tasklist failed: ${e.message}`;
  }
  return { pageClosed: page.isClosed(), portAnswers: port, processes };
}

async function main() {
  const session = await attachOrLaunch();
  const { page, launched } = session;
  say("launched by this run", launched);
  if (!launched) throw new Error("attached to an app this run did not start");
  const consoleHandle = attachConsole(page);
  try {
    for (let i = 0; i < 300 && !(await page.evaluate(() => typeof window.__SPATIAL_E2E__?.openPath === "function").catch(() => false)); i += 1) await sleep(300);
    const opened = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FILE);
    say("openPath", opened);
    result.opened = opened;
    if (opened.kind !== "admitted") throw new Error(`openPath: ${JSON.stringify(opened)}`);
    await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 2000, timeoutMs: 45_000 });
    if (!(await page.locator(".filter-predicate").isVisible().catch(() => false))) {
      await page.evaluate(() => document.getElementById("inspector-tab-layer")?.click());
      await sleep(400);
    }
    say("filter field visible", await page.locator(".filter-predicate").isVisible());
    await page.screenshot({ path: `${OUT}open.png` });

    let tableOpen = false;
    for (const s of STEPS) {
      if (s.typed === null) {
        await page.locator(".filter-clear").click();
      } else {
        await page.locator(".filter-predicate").click();
        await page.keyboard.press("Control+A");
        await page.keyboard.press("Backspace");
        await page.keyboard.type(s.typed, { delay: 25 });
        await page.locator(".filter-apply").click();
      }
      await settle(page);
      if (!tableOpen) {
        await openTable(page);
        tableOpen = true;
      }
      const settled = await settle(page);
      const panel = await readPanel(page);
      const table = await readRows(page);
      const dCol = table.headers.findIndex((h) => h === "d");
      const zCol = table.headers.findIndex((h) => h === "zone");
      const ids = table.rows.map((cells) => Number(cells[0]));
      const wrongDays = table.rows
        .map((cells) => ({ id: Number(cells[0]), shown: cells[dCol], predicted: shownFor(DAYS[Number(cells[0]) - 1]) }))
        .filter((r) => r.shown !== r.predicted);
      const checks = {
        settled,
        message: s.message === null ? panel.refusalMessage === null && panel.cardFoot === null && panel.alerts.length === 0 : panel.refusalMessage === s.message,
        ids: JSON.stringify(ids) === JSON.stringify(s.ids),
        count: table.total === s.ids.length,
        dates: dCol >= 0 && wrongDays.length === 0,
      };
      if (s.step === "a") checks.mark = panel.cards.some((c) => c.mark !== null);
      const asPredicted = Object.values(checks).every(Boolean);
      const window_ = await windowState(page);
      const record = { step: s.step, typed: s.typed, panel, ids, count: table.total, headers: table.headers, rows: table.rows.map((c) => ({ id: c[0], d: c[dCol], zone: c[zCol] })), wrongDays, checks, asPredicted, window: window_ };
      result.steps.push(record);
      say(`step ${s.step} typed`, s.typed ?? "(Clear button)");
      say(`step ${s.step} message`, panel.refusalMessage ?? "none");
      say(`step ${s.step} refusal whole`, panel.refusalWhole ?? "none");
      say(`step ${s.step} active`, panel.active ?? "none");
      say(`step ${s.step} not applied`, panel.notApplied ?? "none");
      say(`step ${s.step} cards`, panel.cards);
      say(`step ${s.step} card foot`, panel.cardFoot ?? "none");
      say(`step ${s.step} alerts`, panel.alerts);
      say(`step ${s.step} statuses`, panel.statuses);
      say(`step ${s.step} table line`, panel.tableLine ?? "none");
      say(`step ${s.step} status bar`, panel.statusBar ?? "none");
      say(`step ${s.step} ids`, ids);
      say(`step ${s.step} count (aria-rowcount - 1)`, table.total);
      say(`step ${s.step} rows`, record.rows);
      say(`step ${s.step} checks`, checks);
      say(`step ${s.step} window`, window_);
      if (s.picture) await page.screenshot({ path: `${OUT}step-${s.step}.png` });
      save();
      if (!asPredicted) {
        say(`STOP at step ${s.step}`, "a value differs from the prediction");
        await page.screenshot({ path: `${OUT}stop-${s.step}.png` });
        break;
      }
    }
    say("console errors", consoleHandle.errors().map((e) => e.text));
    save();
  } catch (e) {
    say("window at failure", await windowState(page));
    console.error(`[R3] harness failure: ${e.stack ?? e.message}`);
    result.notes.push(String(e.stack ?? e.message));
    save();
    process.exitCode = 1;
  } finally {
    consoleHandle.dispose();
    await session.stop();
    process.exit(process.exitCode ?? 0);
  }
}

await main();
```

## What surprised me

- The app's `app.log` in e2e/out is 0 bytes. So I have no app stderr for this run and no first output line naming the session log. I did not look for why.
- The page's console held one error, `Failed to load resource: the server responded with a status of 404 (Not Found)`. No cause looked for.
- The launch gave the app a fresh store under my tmp folder, yet one new session log still appeared under the profile (see the checks below).

## What the run does not show

- The `CAST(... AS DATE)` and `::DATE` spellings, operators other than `>=`, and the `IN` and `BETWEEN` forms were not run.
- The file was opened through the e2e hook `openPath`, not the native file dialog.
- One start, on Windows and WebView2 only.
- No speed, picking, cancellation or memory figure was measured, so the docs/08 metrics are not covered.
- The card's mark was read from the page's elements; the step e picture does not show the card.
- The engine's scan and plan were not inspected.

## Harness failure classes

1. **Interface:** filters were typed by keyboard into the Filter field and applied by its buttons, and all values are page text. The one exception is the open, by the `openPath` hook.
2. **Claims point to files:** every value above is in the driver log and result file named above.
3. **Commit:** everything described was run at dc967c0245412152812fbaeac0fa642d693dd9d0.
4. **Assertions reached:** all six steps printed their checks, and all were true.

## Builds and runs

| What | Exit |
|---|---|
| `npm ci` in frontends/shell, then renderer/bundle-viewer (both node_modules were missing) | 0 |
| `npm run build` | 0 |
| generator (`cargo test ... generate_the_date_column_fixture`; no feature flag needed on the command line) | 0, 1 passed |
| `cargo build` of the shell; its log shows `Compiling spatial-ide-shell v0.1.0 (D:\wt\dates2-build-1224\frontends\shell\src-tauri)` | 0 |
| driver run | 0 |

## Holds

There were five shared holds, noted in `m-01-hold.txt` to `m-05-hold.txt`. Each shows the `MACHINE_HOLD shared` line, both disks above floor at the start and before the release, and `MACHINE_RELEASED`. `m-05` also shows `app free after 0 s`.

## Opening and closing checks

| Check | Opening (`t-01-before.txt`) | Closing (`t-08-after.txt`) |
|---|---|---|
| HEAD | dc967c0245412152812fbaeac0fa642d693dd9d0 | the same |
| porcelain | empty | empty |
| floors | held | held |
| `spatial-ide-shell.exe` | none | none |
| LISTENING on 5180 or 9223 | none | none |
| `<LOCALAPPDATA>/dev.spatialide.shell/logs` | 2536, newest `session-1798308383.log` | 2537; new: `session-1798310760.log` |
| `<LOCALAPPDATA>/spatial-ide/sessions` | 35 | 35, no new name |

**Processes stopped by me:** none by `taskkill`. The driver stopped the tree it had started, through the launch's `stop()`. A search of command lines afterwards, leaving out bash and powershell, found no process of mine.

## Choices where the brief left one

- Step c's prediction names `>=`, the operator typed. The form's example of the sentence shows `>`.
- The grid was read by scrolling it, and the count taken from its `aria-rowcount`.
- "Status line" is reported as both the Table's line and the status bar.
- The store was whatever the launch chose.
- Some of my early reads of the form and `lib.mjs` printed more than the tool shows. I read them again in narrower pieces and did not open the saved copies.

Departures from the brief:
- The two `npm ci` commands carried TMP and TEMP only, not the whole PREFIX.

REPORT PATH: state/consults/gates/2026-12-26-dates-filtered-step-2-run-r3-at-the-final-head-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed as the tester gave it, but for the text of the script. The report says that its copy was typed again; the text below is put in by a script from the driver file itself, whose bytes and sha256 are those that the report names.


