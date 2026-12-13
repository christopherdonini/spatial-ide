# shell: the table's attribute ceiling `TABLE_MAX_ATTRIBUTE_BYTES`, measured in the shell's test runner: what `TableSource` keeps on declared inputs up to the ceiling, beside the sum its check counts; full form, both gates

*File: `governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md`. PLAN node `table-max-attribute-bytes-measurement`.*
*Drafted by the architect (claude-opus-5-5) on the custodian's brief, read only, in a detached checkout at main 087fc4c675dc810e1a70dbb743b874f08df738dd. The custodian commits it as its own commit, on main, before any code, and sets the node's `gate` to this path.*
*Append-only once committed. Self-references are by section, amendment and item, never by line. An amendment made after any outcome has been seen says so in its first line.*

**Authority.** The advisor's ruling ADV-2026-12-05-07 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-07-the-table-ceiling-measurement-goes-next-s3-full-form-both-gates-slice-budgets-placed-behind-it-prepared-only.md`), made under the human's delegation of 2026-11-13. It is not the human's words. This form carries out its items 2 to 5 for this piece. Its item 6 is another piece. Paraphrase of items 2 to 5: S3; the full form with both gates; the question, the instrument and its limits, nothing timed, and the predictions with what a result outside them means, all settled before any run; no change to a dependency, the lockfile, a package script, a test-runner setting, the constant, the check or a shown line; no `docs/08` row and no performance claim; `KNOWN-LIMITATIONS.md` unchanged; the comment words at the constant go to the advisor before the build; every run inside a shared hold, the `scripts/plan` checks among them, each with a bound; the form says where each script check runs.
**Origin.** The human's direction of 2026-10-24, item 2 (`state/directives/2026-10-24-sort-window-a-both-gates-pr-c-table-ceiling-approved-covering-case-open-a-to-f-kl-item-51-line-probe-branch.md`). Paraphrase: the value was approved as a declared, unmeasured ceiling, with its derivation at the constant, and a measurement is a later node, before any performance claim.
**Class.** Full form, both gates (the ruling's item 3). No five-line form is committed for it (round 25, item 2 (e)). The piece adds no product behaviour. Its test file alone passes §21c's 150 lines (`governance/AUTONOMY.md` §21c).

## §0. Disclosure

- Reasoned from the code at 087fc4c6. Nothing has been run for this form. Each cite is by file and symbol. When the dispatch base differs, the tree at the dispatch base is authoritative, and I1 checks it.
- **F1. The constant.** `TABLE_MAX_ATTRIBUTE_BYTES = 67_108_864` (`frontends/shell/src/table/tableConstants.ts`). The file's header doc names "ADR-010 rule 6: capacity ceilings are declared, not discovered" (verbatim, byte-copied, a sub-line span). The constant's doc states the derivation and names this node. Its two lines, verbatim, byte-copied at 087fc4c6, are the text §2 item 4 replaces:
  ```ts
   * 64 MiB, declared, not measured: 1,000 rows (TABLE_MAX_ROWS) x 32 columns (ATTRIBUTE_PROJECTION_MAX) x about 2 KiB a value
   * (67,108,864 / 32,000 = 2,097 bytes). The node table-max-attribute-bytes-measurement measures it, before any performance claim.
  ```
  `ATTRIBUTE_PROJECTION_MAX` is 32 (`attributes/projection.ts`).
- **F2. What the check counts.**
  - `BatchAttributes.bytes` is `data.byteLength` (`canvas/decodeBatch.ts`).
  - `data` is the copy that `copyAttributes` makes of the projected columns, as an Arrow IPC stream, with `tableToIPC(table.select([...projection]), "stream")`. So schema, framing, offsets and validity count.
  - `TableSource.add` (`table/tableSource.ts`) decodes each batch through `decodeBatch` and adds its `bytes` to the private field `held`. A null block counts 0.
- **F3. What the source keeps and does not count.**
  - The private `blocks` hold, for each added batch, `ids` and `attributes`. `ids` is its own `BigUint64Array` of 8 bytes a row (`decodeBatch`'s `new BigUint64Array(n)`). The geometry is walked and dropped.
  - Also kept: the private `idSet` (a `Set<bigint>`) and the current snapshot's `ids` (a copy of it).
  - Once a row is read, `readRow` (`attributes/values.ts`) caches the parse `tableFromIPC(block.data)` in a module-private `WeakMap` (`tables`, `tableOf`). Its doc calls the parse a view over the copy.
  - None of these is in `held`.
- **F4. At the ceiling.**
  - In `add`, `if (this.held + bytes > TABLE_MAX_ATTRIBUTE_BYTES) {` (verbatim, byte-copied, without its indentation). A total equal to the ceiling is within.
  - Past it: the batch is not added; the handle is cleared; the stream is cancelled through `cancelHandle`; the phase becomes `"stopped"`. No later batch of that stream is added, because the handle no longer matches.
  - `tableLine`'s `"stopped"` case returns, verbatim, byte-copied:
    ```ts
    `[P6 placeholder] The table stopped adding features: the next ones returned would have taken its attribute data past 64 MiB. Showing the first ${n} features returned, in no declared order; more may pass the filter.`
    ```
  - `resultIsComplete` is false for a stopped result.
- **F5. Every place the ceiling is named** (a search for the constant's name, "64 MiB", "67,108,864", "67_108_864" and the node's name, under `frontends/shell/src` and in `KNOWN-LIMITATIONS.md`):
  - `tableConstants.ts`: the doc and the export.
  - `tableSource.ts`: the import, the class doc ("The held bytes"), the check in `add`, and the stopped line (the figure only).
  - `tableSource.test.ts`: "PC-U13" (the import, `k`, the stopped-line text, and `expect(TABLE_MAX_ATTRIBUTE_BYTES).toBe(64 * 1024 * 1024)`).
  - `KNOWN-LIMITATIONS.md` item 54: its text names 67,108,864 bytes (64 MiB). Its source comment names the constant as "declared, not measured" and names this node.
  - `style/categoryCases.ts` names only the phase `"stopped"`. `canvas/limits.ts` and `decodeBatch.ts`'s doc name another ceiling, `RESIDENT_ATTRIBUTE_MAX_BYTES`.
- **F6. The runner.**
  - `frontends/shell/vitest.config.ts`: `environment: "jsdom"`; it includes `src/**/*.test.ts` and `src/**/*.test.tsx`. It passes no Node flag.
  - `package.json`: `test` is `vitest run`, after a `pretest` build. No script passes `--expose-gc` or any V8 flag. `vitest` is `^5.0.1`; `apache-arrow` is `^21.2.0`.
  - `tsconfig.json` includes `src`, with `strict` and `noUnusedLocals`, so `npm run typecheck` reads the new test file.
  - `tableSource.test.ts` mocks only the transport (`skp/client`'s `viewportQuery` and `cancel`, `dataPlaneAttach`, `startStream`, `logSessionEvent`), and its batches are `testUtils/attributeBatchIpc.ts`'s. That helper's doc says it writes the engine's envelope shape (`engine/src/envelope.rs`, not read here).
- **F7. CI.**
  - `Product CI — shell` (`.github/workflows/product-ci-shell.yml`), job `shell`, on `windows-2022` with Node 24, runs `npm ci` and `npm run build` in `renderer/bundle-viewer`, then `npm ci` and `npm run verify` in `frontends/shell`. `verify` runs `test` among its steps.
  - Governance CI (`.github/workflows/governance-ci.yml`) has path filters that name no TypeScript file under `frontends/`. It runs on main for this form's commit, because the form's file name matches `**/*PREREGISTRATION*.md`.
- **F8. `docs/08`.** It holds the budgets and the benchmark matrix, "memory + VRAM" among the measured quantities, and the note that budget harnesses run on fixed reference hardware and not in CI. This piece adds no row and reads no budget.
- **F9. The custodian's fact for the scope** (the custodian's, not read by the drafter). At this form's commit, the custodian records which branches with a commit main lacks change either file of §2 item 5. Any such branch is I9 before dispatch.

## §1. May and may not claim

- **May claim:**
  1. In the shell's vitest runner (jsdom environment, Node 24, this machine and the CI job), on the three datasets of §3, each `TMAB-RECORD` figure as recorded: the phase, the rows and batches added, `held`, the byte lengths of the buffers `TableSource` keeps for those rows (the attribute copies' backing buffers and the id arrays), the id sets' sizes, and the bytes of a parse of each copy made by the same call `readRow` makes.
  2. That the sum the check counts equals the kept blocks' `attributes.bytes` and is within the ceiling. TM-1 to TM-3 assert this, with M1.
  3. Whether D1 and D2, the derivation's two readings at 100-row batches, fit under the ceiling as counted.
- **May not claim:**
  - any figure of the app's window, WebView2's memory, the process's heap or RSS, or a JS engine's allocator overhead: a figure read in the test runner is not a figure of the app's window;
  - the bytes of JS objects (the `Block` objects, the two id Sets' entries, snapshots, `WeakMap` entries, strings made when a row is read);
  - what the cached parse in `attributes/values.ts` holds: the record reads a parse by the same call on the same bytes, not the cached object;
  - any duration or timed figure;
  - a `docs/08` row, a performance claim, or a memory budget;
  - that the engine's batches have the helper's shape or 100 rows, or that a real file's stop falls where D1's does;
  - that the ceiling is right, or that it should move;
  - anything about `RESIDENT_ATTRIBUTE_MAX_BYTES` or `CAPTURED_ROW_MAX_BYTES`;
  - any platform beyond this machine's runner and the CI job.
- **Posture, listed so that the gates can read it.** The three sentences are each gate's own, not this form's. Untouched:
  - the constant's value and every other constant in `tableConstants.ts`;
  - the check in `add`, `tableLine` and every line the table shows, `resultIsComplete`, and every member of `TableSource`;
  - `decodeBatch.ts`, `attributes/values.ts`, `testUtils/attributeBatchIpc.ts` and `tableSource.test.ts`;
  - the wire: `viewport_query` and `cancel`, `protocol/**`;
  - `KNOWN-LIMITATIONS.md`, `docs/08`, `kernel/RESULTS.md` and `frontends/shell/RESULTS.md`;
  - every dependency, `package.json` with its scripts, `package-lock.json`, `vitest.config.ts`, `tsconfig.json` and the workflows.
  - No operation is added, and no ADR-006 class changes.
- **Seams.** The test is written against the real `TableSource`, whose private `blocks`, `held` and `idSet` it reads by bracket access, as the tile form's tests read `issueEpoch`. It also uses the real `decodeBatch` and the real `attributeBatchIpc`, and mocks only the transport, as `tableSource.test.ts` does. No interface, option, callback, export or accessor is added.
- **Operator-visible text:** none changes.

## §2. The question, the instrument, the comment words and the scope

1. **The question, sharpened** (the ruling's item 4, first point, gives the advisor's reading; paraphrase: what the table holds in fact at the ceiling of counted bytes, and how that stands to the counted figure). When a real `TableSource` is fed declared batches up to `TABLE_MAX_ATTRIBUTE_BYTES`, how many rows does it add, and how do the byte lengths of the buffers it keeps for them (the attribute copies' backing buffers, the id arrays, and a parse of each copy as `readRow` makes it), read in the shell's vitest runner, stand to the sum `held` that its check counts?
   - **Why sharpened.** "Holds in fact" has two readings. One is the bytes of the buffers the source keeps, which this runner can read exactly. The other is the window's memory, which it cannot read. The sentence names the first, and §1 excludes the second. The derivation is stated in rows, columns and value size, so only a row count on the derivation's own input sets it against the counted figure. The sentence therefore asks for the rows added as well as the bytes.
2. **The instrument.**
   - **What it reads.** After a dataset is fed, the test reads, from the source's own objects:
     - `held`, the check's sum;
     - for each kept block: `attributes.bytes`; `attributes.data.buffer.byteLength`, each distinct buffer once; `ids.byteLength`; `ids.buffer.byteLength`, each distinct buffer once;
     - the sizes of `idSet` and of the snapshot's `ids`;
     - for each kept copy, `tableFromIPC(attributes.data)` walked over every column's values, offsets and validity views, each view's bytes summed as on the copy's buffer or as on another buffer (copied).
   - **Runner and environment.** `vitest run` with the package's own config (jsdom), from `frontends/shell`, with no flag, setting or environment variable added.
   - **Why it is true of what the table holds.** `blocks` is the storage `rowAt` reads, and `held` is the sum the check compares. A typed array's `buffer.byteLength` is the size of the backing store that the array keeps alive, whatever the engine. So the figures are the sizes of the buffers this source keeps on this input, read without sampling and without a collection.
   - **What it cannot say.**
     - It reads no heap and no process memory. A true heap figure needs a collection before each reading, which needs `--expose-gc` or a V8 flag, a runner setting that the ruling's item 5 excludes. So no such reading is taken.
     - It cannot weigh JS objects, or the cached parse itself.
     - Its batches are the helper's, at 100 rows each, not the engine's.
     - A figure read in the test runner is not a figure of the app's window (§1).
   - **Nothing timed.** No test reads a clock: no `performance`, `Date` or timer value is read or recorded. Vitest's own printed durations are not read. The runs' `date -u` stamps are run facts for the bound and the hold, not results, and no duration appears in the results. The per-test timeout of 120,000 ms in §4 is a bound in the test's own option, as "PC-U13" has 60,000, and is not a reading.
3. **The comment words at the constant: to the advisor before the build** (the ruling's item 5). The two lines of F1 become:
   ```ts
    * 64 MiB, declared (ADR-010 rule 6), not measured in the app: 1,000 rows (TABLE_MAX_ROWS) x 32 columns (ATTRIBUTE_PROJECTION_MAX)
    * x about 2 KiB a value (67,108,864 / 32,000 = 2,097 bytes). The node table-max-attribute-bytes-measurement recorded, in the
    * shell's vitest runner on synthetic batches (`tableCeilingMeasurement.test.ts`), how many rows of three declared datasets are
    * added under it and the bytes of the buffers the source keeps for those rows, beside the counted sum; the figures are in the
    * Results amendment of governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md. They are not figures
    * of the app's window, and no performance claim rests on them.
   ```
   - **Each clause against the code at the head:**
     - "declared (ADR-010 rule 6)" matches the file's header doc, and the value is untouched (§1).
     - "not measured in the app": nothing in this piece runs the app.
     - The derivation is unchanged in its words.
     - "recorded, in the shell's vitest runner on synthetic batches (`tableCeilingMeasurement.test.ts`)": TM-1 to TM-3 in that file, fed by `attributeBatchIpc`.
     - "how many rows of three declared datasets are added": `rows` in each record.
     - "the bytes of the buffers the source keeps for those rows, beside the counted sum": `attributeBufferBytes`, `idBytes`, `idBufferBytes` and `held`.
     - "the figures are in the Results amendment": true once the custodian has filed it on main before commit C (§6).
     - The last sentence: §1.
   - The words are not the human's. They are applied in commit C only after the advisor has read them, and the wrap is the worker's. The doc's following sentences, from "At the ceiling", are unchanged.
4. **The order.** First this form on main. Then the advisor's reading of §2 item 3. Then the branch `cut/table-max-attribute-bytes-measurement`, cut from main.
   - Commit T: the test file of §4, without its RECORDED MUTATION comments. Then §6's runs at T, and M1 observed at T.
   - The worker's report. Then the custodian's Results amendment on main (§6).
   - Commit C: the three RECORDED MUTATION comments, filled with T, and the comment words of item 3. Then §6's runs at C.
   - Then the draft PR and both build gates.
   - A result outside §5's predictions stops the work before C (§5).
5. **Scope.**
   - **Changed:**
     - `frontends/shell/src/table/tableCeilingMeasurement.test.ts`, new: §4's text.
     - `frontends/shell/src/table/tableConstants.ts`: item 3's two lines replaced, and nothing else.
   - **Untouched, by name:** everything listed in §1's posture, and every other file.
6. **Where the results are recorded.** In this form, in one amendment headed Results, appended by the custodian on main after T's runs.
   - Its first line says that it is post-result.
   - It carries the three `TMAB-RECORD` lines of T's first focused run, byte-copied by script from that run's log and marked so, with the log's sha256 and the commit id T.
   - It carries the sha256 of the second run's log and of the CI log, if read, and whether their lines are byte-equal.
   - It carries each prediction of §5, marked held or not held, by the figure that decides it.
   - The logs are evidence, not Authority. It is not a `docs/08` row, nothing is written to `kernel/RESULTS.md` or `frontends/shell/RESULTS.md`, and it makes no performance claim. A finding that a row should follow goes to the advisor first (the ruling's item 5).

## §3. Fixtures: the inputs, declared before any run

None on disk, and no fixture is changed. Each dataset is ten batches built by `attributeBatchIpc`, which writes `id` (UInt64), a polygon geometry column and 32 attribute columns named `c00` to `c31`.
- Each batch has 100 rows; the ids run from 1 to 1,000 in order.
- The batches are fed in order to one `TableSource` with projection `c00` to `c31`, filter `null`, until it stops or all ten are added. A source that has not stopped is then sent `Completed`.
- **D1, the derivation's per-value figure:** 32 utf8 columns; every value is the letter x repeated 2,097 times (2,097 ASCII bytes); no null.
- **D2, "about 2 KiB" read as 2,048:** as D1, with values of 2,048 bytes.
- **D3, mixed kinds:** by column index modulo 4, utf8 (the letter y repeated 64 times), int64 (the row index), float64 (the row index plus 0.5) and bool (whether the row index is even), so 8 of each. In every column, each row whose index within its batch ends in 9 is null.
- **The batch that stops a source** is not kept by it. Its count is read from `decodeBatch` on the same bytes and recorded as `stopBatchBytes`.

## §4. Tests and their mutation, declared before code

- **Which is which.** Each of TM-1 to TM-3 does two things:
  - It records: the `TMAB-RECORD` line, a pure recording. No figure in it is asserted, and it needs no mutation.
  - It asserts the count's own behaviour: the run ended `"completed"` or `"stopped"`; `held` equals the kept blocks' summed `attributes.bytes`; and `held` is within the ceiling. These are tests of behaviour, and M1 guards them.
- The worker may change only what `tsc` requires of the text below, and lists each such change in the PR body. A change to an assertion, a dataset or a recorded field stops the work (I2).
- **M1**, observed at T by applying it, running the focused command once, and reverting it. In `add` (`tableSource.ts`), `this.held += bytes;` (verbatim) becomes `this.held += 0;`.
  - Predicted: TM-1, TM-2 and TM-3 each fail at `expect(held).toBe(counted)`, receiving 0.
  - A record line printed under M1 is not a result.
  - A `verify-mutation` run is not an observation (round 25, item 2).
- **The comments, written in commit C.** Each sits directly above its `it(` line, is under 400 characters, and has `<commit>` filled with T: `// RECORDED MUTATION for "TM-n" (M1), observed at <commit>: in `add` (tableSource.ts) `this.held += bytes;` became `this.held += 0;`. Failure: `expect(held).toBe(counted)` received 0; reverted.` The words are the form's; the wrap is the worker's.

The test file opens with the same two licence header lines that `tableSource.test.ts` opens with, byte for byte, then one blank line. The text below follows them.

```ts
import { beforeEach, describe, expect, it, vi } from "vitest";

// The table ceiling's measurement (PLAN node table-max-attribute-bytes-measurement; its form,
// governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md, §4). Each test feeds one declared dataset of
// synthetic batches to a real `TableSource` up to TABLE_MAX_ATTRIBUTE_BYTES and prints one TMAB-RECORD line: the rows added, the sum
// the check counts, and the byte lengths of the buffers the source keeps. Only the transport is mocked, as in tableSource.test.ts;
// the source decodes through the real `decodeBatch`, and the batches are `attributeBatchIpc`'s. The record line is a recording, and
// no figure in it is asserted; the assertions are the count's own. Nothing is timed. The figures are byte lengths read in this
// runner: not a heap or process reading, and not a figure of the app's window.
const viewportQueryMock = vi.hoisted(() => vi.fn());
const cancelMock = vi.hoisted(() => vi.fn());
vi.mock("../skp/client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../skp/client")>();
  return { ...actual, viewportQuery: viewportQueryMock, cancel: cancelMock };
});
const dataPlaneAttachMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/dataPlaneClient", () => ({ dataPlaneAttach: dataPlaneAttachMock }));
const startStreamMock = vi.hoisted(() => vi.fn());
vi.mock("../streaming/adapterWs", () => ({ startStream: startStreamMock }));
const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", () => ({ logSessionEvent: logSessionEventMock }));

import { tableFromIPC } from "apache-arrow";
import type { Table } from "apache-arrow";

import { ENCODING_POLYGON, decodeBatch } from "../canvas/decodeBatch";
import type { BatchAttributes } from "../canvas/decodeBatch";
import type { StreamSink } from "../streaming/transport";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import type { AttributeColumn } from "../testUtils/attributeBatchIpc";
import { TABLE_MAX_ATTRIBUTE_BYTES } from "./tableConstants";
import { TableSource } from "./tableSource";

const ROWS_PER_BATCH = 100;
const BATCHES = 10;
const NAMES = Array.from({ length: 32 }, (_, c) => `c${String(c).padStart(2, "0")}`);
const isNull = (row: number): boolean => row % 10 === 9;

/** D1 and D2: every column utf8, every value `valueBytes` ASCII bytes, no null. */
const utf8Columns = (valueBytes: number) => (): AttributeColumn[] => {
  const value = "x".repeat(valueBytes);
  return NAMES.map((name): AttributeColumn => ({ name, kind: "utf8", values: Array.from({ length: ROWS_PER_BATCH }, () => value) }));
};

/** D3: by column index mod 4, utf8 (64 ASCII bytes), int64, float64 and bool; in every column the rows whose index ends in 9 are null. */
const mixedColumns = (): AttributeColumn[] =>
  NAMES.map((name, c): AttributeColumn => {
    const rows = Array.from({ length: ROWS_PER_BATCH }, (_, r) => r);
    switch (c % 4) {
      case 0:
        return { name, kind: "utf8", values: rows.map((r) => (isNull(r) ? null : "y".repeat(64))) };
      case 1:
        return { name, kind: "int64", values: rows.map((r) => (isNull(r) ? null : BigInt(r))) };
      case 2:
        return { name, kind: "float64", values: rows.map((r) => (isNull(r) ? null : r + 0.5)) };
      default:
        return { name, kind: "bool", values: rows.map((r) => (isNull(r) ? null : r % 2 === 0)) };
    }
  });

interface Dataset {
  readonly name: string;
  readonly columns: () => AttributeColumn[];
}

const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

/** Feeds `dataset`'s batches in order to one real `TableSource` until it stops or all are added, then completes it if it did not stop. */
async function feed(dataset: Dataset): Promise<{ source: TableSource; offered: number; stopBatchBytes: number | null }> {
  const source = new TableSource({ dataset: "ds_tmab", geometryColumn: "geometry", geometryEncoding: ENCODING_POLYGON, projection: NAMES, onSessionEnded: vi.fn() });
  await source.start(null);
  await flush();
  const sink = startStreamMock.mock.calls[0][0].sink as StreamSink;
  let offered = 0;
  let stopBatchBytes: number | null = null;
  for (let b = 0; b < BATCHES; b++) {
    const ids = Array.from({ length: ROWS_PER_BATCH }, (_, r) => BigInt(b * ROWS_PER_BATCH + r + 1));
    const { ipc } = attributeBatchIpc(ids, dataset.columns());
    sink.onBatch(ipc, true);
    offered++;
    if (source.getSnapshot().phase === "stopped") {
      // The batch that stopped it is not kept by the source: its count is read from a decode of the same bytes.
      stopBatchBytes = (decodeBatch("tmab", b, ipc, "geometry", ENCODING_POLYGON, NAMES, null).attributes as BatchAttributes).bytes;
      break;
    }
  }
  if (source.getSnapshot().phase === "loading") sink.onTerminal({ kind: "Completed", detail: "" });
  return { source, offered, stopBatchBytes };
}

type DataLike = {
  values?: ArrayBufferView | null;
  valueOffsets?: ArrayBufferView | null;
  nullBitmap?: ArrayBufferView | null;
  typeIds?: ArrayBufferView | null;
  children: DataLike[];
};

/** Every buffer view a parse holds: each record batch's columns, their values, offsets and validity, and their children. */
function bufferViews(table: Table): ArrayBufferView[] {
  const views: ArrayBufferView[] = [];
  const walk = (data: DataLike): void => {
    for (const view of [data.values, data.valueOffsets, data.nullBitmap, data.typeIds]) if (view) views.push(view);
    for (const child of data.children) walk(child);
  };
  for (const batch of table.batches) walk(batch.data as unknown as DataLike);
  return views;
}

/** Reads what the source keeps, prints one TMAB-RECORD line (a recording: no figure in it is asserted), and returns what the assertions compare. */
function record(dataset: Dataset, fed: Awaited<ReturnType<typeof feed>>): { held: number; counted: number; phase: string } {
  const { source } = fed;
  const snapshot = source.getSnapshot();
  const blocks = source["blocks"];
  const held = source["held"];
  const attributeBuffers = new Set<ArrayBufferLike>();
  const idBuffers = new Set<ArrayBufferLike>();
  let counted = 0;
  let idBytes = 0;
  let parseViewBytes = 0;
  let parseCopiedBytes = 0;
  for (const block of blocks) {
    idBytes += block.ids.byteLength;
    idBuffers.add(block.ids.buffer);
    const attributes = block.attributes;
    if (attributes === null) continue;
    counted += attributes.bytes;
    attributeBuffers.add(attributes.data.buffer);
    // The same call on the same bytes as `readRow`'s parse (attributes/values.ts, `tableOf`); its cache is not reachable from here.
    for (const view of bufferViews(tableFromIPC(attributes.data))) {
      if (view.buffer === attributes.data.buffer) parseViewBytes += view.byteLength;
      else parseCopiedBytes += view.byteLength;
    }
  }
  const total = (buffers: Set<ArrayBufferLike>): number => [...buffers].reduce((sum, buffer) => sum + buffer.byteLength, 0);
  const first = blocks.length > 0 ? blocks[0].attributes : null;
  const fields: Record<string, string | number | null> = {
    dataset: dataset.name,
    rowsPerBatch: ROWS_PER_BATCH,
    offeredBatches: fed.offered,
    phase: snapshot.phase,
    rows: snapshot.count,
    keptBatches: blocks.length,
    ceiling: TABLE_MAX_ATTRIBUTE_BYTES,
    held,
    counted,
    firstBatchBytes: first === null ? null : first.bytes,
    stopBatchBytes: fed.stopBatchBytes,
    attributeBufferBytes: total(attributeBuffers),
    idBytes,
    idBufferBytes: total(idBuffers),
    parseViewBytes,
    parseCopiedBytes,
    idSetSize: source["idSet"].size,
    snapshotIdsSize: snapshot.ids.size,
  };
  console.log(`TMAB-RECORD ${Object.entries(fields).map(([key, value]) => `${key}=${value}`).join(" ")}`);
  return { held, counted, phase: snapshot.phase };
}

beforeEach(() => {
  viewportQueryMock.mockReset().mockResolvedValue({ stream: "sh_1", expires_in_ms: 30_000 });
  cancelMock.mockReset().mockResolvedValue({ state: "requested" });
  dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
  startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  logSessionEventMock.mockReset();
});

describe("the table ceiling's measurement (table-max-attribute-bytes-measurement)", () => {
  const D1: Dataset = { name: "D1", columns: utf8Columns(2_097) };
  const D2: Dataset = { name: "D2", columns: utf8Columns(2_048) };
  const D3: Dataset = { name: "D3", columns: mixedColumns };

  it("TM-1: D1, 32 utf8 columns of 2,097-byte values in 100-row batches, fed up to the ceiling: the count equals the kept blocks' bytes and is within it", async () => {
    const { held, counted, phase } = record(D1, await feed(D1));
    expect(["completed", "stopped"]).toContain(phase);
    expect(held).toBe(counted);
    expect(held).toBeLessThanOrEqual(TABLE_MAX_ATTRIBUTE_BYTES);
  }, 120_000);

  it("TM-2: D2, 32 utf8 columns of 2,048-byte values in 100-row batches: the count equals the kept blocks' bytes and is within the ceiling", async () => {
    const { held, counted, phase } = record(D2, await feed(D2));
    expect(["completed", "stopped"]).toContain(phase);
    expect(held).toBe(counted);
    expect(held).toBeLessThanOrEqual(TABLE_MAX_ATTRIBUTE_BYTES);
  }, 120_000);

  it("TM-3: D3, 8 utf8, 8 int64, 8 float64 and 8 bool columns, 1 value in 10 null, in 100-row batches: the count equals the kept blocks' bytes and is within the ceiling", async () => {
    const { held, counted, phase } = record(D3, await feed(D3));
    expect(["completed", "stopped"]).toContain(phase);
    expect(held).toBe(counted);
    expect(held).toBeLessThanOrEqual(TABLE_MAX_ATTRIBUTE_BYTES);
  }, 120_000);
});
```

## §5. Predictions, declared unchanged, invalidators, falsification

- **Predictions** (each a prediction; a wrong one is a result). Each figure below is the drafter's arithmetic from §3 and has not been observed.
  - **P1.** TM-1 to TM-3 pass at T and at C; M1 fails them as §4 names.
  - **P2.** For every dataset, `attributeBufferBytes` equals `counted`: no copy keeps a larger buffer than it counts.
  - **P3.** For every dataset, `idBytes` equals `idBufferBytes`, and both equal 8 x `rows`.
  - **P4.** For every dataset, `parseCopiedBytes` is 0: the parse views the copy.
  - **P5.** D1: `firstBatchBytes` is above 6,710,400 (100 x 32 x 2,097) by less than one percent of it.
  - **P6.** D1: `"stopped"`, `keptBatches` 9, `rows` 900, `offeredBatches` 10.
  - **P7.** D2: `"completed"`, `rows` 1,000, `held` below the ceiling.
  - **P8.** D3: `"completed"`, `rows` 1,000, `held` below 1,048,576.
  - **P9.** `idSetSize` and `snapshotIdsSize` equal `rows`.
  - **P10.** The two focused runs at T print byte-equal `TMAB-RECORD` lines; the run at C prints the same; the CI job's lines, where its log shows them, are the same.
  - **P11.** On GitHub, the `shell` job passes at the head. §7 holds.
- **What a result outside them means.** No result changes the constant in this piece. A finding that the ceiling should move goes to the advisor as its own matter (the ruling's item 4). Any result outside P2 to P10 stops the work before commit C; the custodian files the Results amendment and takes it to the advisor, who says whether C goes ahead.
  - **P2 false:** the source keeps more attribute bytes than it counts, by the recorded difference.
  - **P3 false:** the id arrays keep shared or larger buffers.
  - **P4 false:** once rows are read, the cache in `attributes/values.ts` keeps the copied bytes again, uncounted.
  - **P5 or P6 false:** the derivation's per-value case stands to the count otherwise than this arithmetic says. If D1 completes, the derivation's own case fits as counted. If it stops earlier, framing is larger than estimated. Either is a statement about the derivation, not about the constant.
  - **P7 false:** "about 2 KiB" read as 2,048 does not fit 1,000 rows as counted.
  - **P8 or P9 false:** recorded and taken to the advisor.
  - **P10 false:** the instrument is not deterministic, and the record is void (I7).
  - A wrong P1 is I2 or I3. A §7 overrun is class 8.
- **Declared unchanged:** `tableSource.test.ts` and every other test file byte for byte; every product line outside §2 item 3.
- **Invalidators** (each stops the work, and the stop goes to the advisor):
  - **I1:** a symbol or interface of §0 differs at the dispatch base (`blocks`, `held`, `idSet`, `add`, `BatchAttributes.data` or `bytes`, `attributeBatchIpc`'s signature, the transport mocks' shapes).
  - **I2:** a run fails for any other reason, an existing test fails, or a declared test needs a change beyond §4's allowance.
  - **I3:** M1 does not fail as predicted.
  - **I4:** an edit outside §2 item 5's two files, or to a line §2 item 3 does not name.
  - **I5:** `tsc` refuses the bracket access. No accessor is added.
  - **I6:** a run reaches its bound. It is stopped, void, and not run again under another bound.
  - **I7:** P10 false at T.
  - **I8:** any instrument needs a dependency, the lockfile, a package script, a test-runner setting, a per-file environment comment, an environment variable, `--expose-gc` or a V8 flag. The work stops, and the node may stay proposed with that recorded (the ruling's item 5).
  - **I9:** F9's branch fact names a branch that changes either file.
- **Falsification:** a repeat at the same commit that prints a different `TMAB-RECORD` line; a kept block whose `attributes.bytes` is missing from `held`.

## §6. Instruments and runs

1. **The instrument:** §2 item 2, inside TM-1 to TM-3. Nothing timed.
2. **The script checks:** `verify-cites`, `verify-quotes` (a floor), `verify-test-claims` and `verify-mutation`, each named with the tool's own last-change commit at the head (round 15 (c)).

**On this machine.** THE MACHINE paragraph of the human's fourth direction of 2026-10-06 (`state/directives/2026-10-06-machine-script-adopted.md`, its item 3) applies to every run below and is carried into each brief as written. Every run listed here is inside a shared hold, one call each, with a bound, its start and end by `date -u`, and its exit code logged. The `scripts/plan` checks of item 2 are among these held runs (ADV-2026-12-05-05 item 5). A run at its bound is stopped, void, goes to the advisor, and is not run again under another bound. Every run is from `frontends/shell`, except the tree's `npm ci` in `renderer/bundle-viewer` and the script checks, which run from the worktree's root.
- **The tree,** once, under 20 minutes: `npm ci` in `renderer/bundle-viewer`, then `npm ci` and `npm run build` in `frontends/shell`.
- **At T:**
  - the focused run, twice, each under 10 minutes: `npx vitest run src/table/tableCeilingMeasurement.test.ts --reporter=verbose`;
  - M1: applied, the focused run once under 10 minutes, then reverted, with `git diff --exit-code` clean after.
- **At C:**
  - the focused run once (the head run), under 10 minutes;
  - `npx vitest run src/table --reporter=verbose` once, under 10 minutes ("PC-U13" among it, unchanged);
  - `npm run typecheck` once, under 10 minutes;
  - from the root: `node scripts/plan/verify-cites.mjs`, `node scripts/plan/verify-test-claims.mjs` and `node scripts/plan/verify-mutation.mjs`, each under 600 seconds; `node scripts/plan/verify-quotes.mjs` under 900 seconds (ADV-2026-12-05-04 item 4).
- **The reviewer repeats** the head run at C, in a shared hold, under 10 minutes, and reads the log of each script check.
- **Where each script check runs.** The branch changes two TypeScript files under `frontends/shell/src` and no other, so Governance CI does not run on it (F7).
  - `verify-cites`, `verify-quotes`, `verify-test-claims` and `verify-mutation` run at C on this machine, as above. Those are the checks of record.
  - `verify:plan`, `forms-layout` and the scripts' `node --test` suite run in Governance CI on main: at this form's commit, at the Results amendment's commit, and at the branch's base, each named as a run on main. The head cannot differ for these, because the branch changes no file that they read.
  - This form quotes the two lines of `tableConstants.ts` that commit C replaces. Their pin is 087fc4c6, which is authoritative for them. A `verify-quotes` failure at C on those lines goes to the advisor; the form is not edited.
- **On GitHub:** the job `typecheck · build · vitest · cargo test` of `Product CI — shell` at the head. Its log is read for the new file's three tests and for its `TMAB-RECORD` lines, which are compared with the local run (P10). A log that shows no such line is recorded as such and is not a stop.
- **Not run:** the app, a port, an e2e suite, a local `npm run verify`, or any timed run.

## §7. Declared values and ceilings

- **No new constant.** `TABLE_MAX_ATTRIBUTE_BYTES` keeps 67,108,864.
- **Size budget:** at most 300 changed lines, insertions plus deletions, over at most 2 files (`frontends/shell/src/table/tableCeilingMeasurement.test.ts` and `frontends/shell/src/table/tableConstants.ts`).
  - Counting: `git diff --numstat <merge-base>...<head> -- . ':!governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, at a named commit, with the merge base read as `git merge-base origin/main <head>`.
  - An overrun is class 8, and this line is never edited to match.
- **Estimate:**
  - the test file about 207 added, 0 removed;
  - `tableConstants.ts` 6 added, 2 removed;
  - about 215 in all;
  - this form about 340 lines.
- **Bounds:** the tree 20 minutes; each vitest run and the typecheck 10 minutes; `verify-quotes` 900 seconds; each other script check 600 seconds; each test 120,000 ms.

## §8. Block-on-sight

1. Any change to the constant's value, the check in `add`, `tableLine`, `resultIsComplete`, a shown line, or any member of `TableSource`.
2. Any change to a dependency, `package.json`, `package-lock.json`, `vitest.config.ts`, `tsconfig.json`, a workflow, `KNOWN-LIMITATIONS.md`, `docs/08`, either `RESULTS.md`, `tableSource.test.ts`, `attributeBatchIpc.ts`, `decodeBatch.ts` or `attributes/values.ts`.
3. A clock read in the test (`performance`, `Date`, a timer value), a recorded duration, a heap or process reading, `--expose-gc`, a V8 flag, a per-file environment comment, or an environment switch.
4. An assertion on a recorded figure. The record stays a recording.
5. A new export, accessor, option, callback or test-only hook in product code. The private fields are read by bracket access only.
6. A `docs/08` row, a performance claim, or a figure stated as the app's.
7. The comment words of §2 item 3 applied before the advisor has read them, or before the Results amendment is on main, or differing from them other than by wrap.
8. Round 25, item 2, by name:
   - a §7 overrun not recorded as class 8, or §7 edited;
   - a scope addition not recorded as class 9, or any code of it before the amendment that declares it;
   - a record that calls a `verify-mutation` run an observation;
   - a test-text span on an unmerged branch pinned by hash at a branch commit, or named without its commit id.
9. A mutation comment without its commit, or stating a failure that was not observed.
10. A run past its bound reported as valid. Any run of §6, the script checks among them, outside a shared hold.
11. Record form:
    - a line cite into `governance/DECISIONS-PENDING.md`;
    - a hash reference at a branch commit;
    - a bare self-line;
    - a pin read as current;
    - reproduced text without its reference and hash;
    - quotation marks around text that is not byte-identical to its named source;
    - a correction round without its superseded index;
    - a post-result amendment whose first line does not say so.
12. A squash or rebase merge.

## §9. Gates

- **Architect:**
  - §0's facts against the code at the head's merge base;
  - §2 item 1's question against the record's fields;
  - §2 item 2's instrument against the test text, and the "may not claim" list against the Results amendment;
  - §2 item 3's words, clause by clause, against the code at the head;
  - the caller rule: nothing added to product code;
  - ADR-010 rule 6 as the constant's own doc names it (no constant moved);
  - docs/01 and docs/02; ADR-006 (no operation, no class);
  - the posture, with the gate's three sentences;
  - §8, item by item.
- **Reviewer:**
  - the full diff, `origin/main...HEAD`;
  - the head run, repeated;
  - M1 as recorded;
  - the record lines against the Results amendment, byte for byte;
  - §7 recounted;
  - the script checks' logs;
  - the CI log at the head.
- **Suites, green before either gate:** §6's runs, the script checks at C, and Governance CI on main at the runs §6 names.
- **Operator:** none. Nothing an operator can see changes.
- **Where and in what order:** §2 item 4. A worker pushes in a call of its own, and a stop pushes the branch as it stands. The merge request asks for a merge commit and names the base.

## §10. Amendments (opens empty, append-only; classes 1 to 9; each correction round ends with a superseded index)

- **Amendment 1** (class 3, record corrections; made before any code and before any outcome has been seen; no test, assertion, mutation, prediction or code line of §4 changes). By ADV-2026-12-05-08 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-08-the-comment-words-at-the-constant-stand-with-three-changes-a-proposed-node-for-the-app-measurement-one-amendment-before-the-build.md`) and ADV-2026-12-05-09 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-09-the-table-form-gates-e1-closed-by-narrower-words-one-more-sentence-in-the-comment-words-no-hash-a-narrow-reviewer-read.md`), the advisor's rulings under the delegation of 2026-11-13, not the human's words, on the two form gates at `7ff291a5b089c63583b4b01d7ffe61596e3d75f9` (`state/consults/gates/2026-12-05-table-max-attribute-bytes-measurement-form-gate-architect.md`; `state/consults/gates/2026-12-05-table-max-attribute-bytes-measurement-form-gate-reviewer.md`; gate-log rows 1006 and 1007). The architect's form gate does not read it again. The reviewer reads its two items that answer E1 once more, narrowly, read only, with no run; its verdict closes the form gate, and the build starts after it (ADV-2026-12-05-09 item 7).
  - **§2 item 3, the words.** Its fenced words are replaced by the text of ADV-2026-12-05-09 item 1, which replaces item 1 of ADV-2026-12-05-08. The text is byte-copied from that ruling's fenced block, each line indented four spaces for this list:
    ```ts
     * 64 MiB, declared, not measured in the app: 1,000 rows (TABLE_MAX_ROWS) x 32 columns (ATTRIBUTE_PROJECTION_MAX) x about 2 KiB a value
     * (67,108,864 / 32,000 = 2,097 bytes). That arithmetic is of the values alone; offsets, validity and framing count as well.
     * The node table-max-attribute-bytes-measurement recorded, in the shell's vitest runner on synthetic batches
     * (`tableCeilingMeasurement.test.ts`), how many rows of three declared datasets are added under the ceiling and the byte lengths
     * of the buffers tableSource keeps for those rows, beside the counted sum; the figures are in the Results amendment of
     * governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md. They are not figures of the app's window, and
     * no performance claim rests on them. A measurement in the app is a later node, before any performance claim.
    ```
    §8 item 7 and §9's reading of §2 item 3's words now mean this text. The wrap is the worker's: the words in their order are what is compared, each line's leading space, star and space set aside (ADV-2026-12-05-09 item 1, paraphrase).
  - **The clause list under §2 item 3,** brought into line with ADV-2026-12-05-08 item 2 and ADV-2026-12-05-09 item 2 (paraphrase of both):
    - the parenthesis naming ADR-010 rule 6 after the word declared is dropped; the file's header doc names the rule;
    - the clause on bytes reads as the byte lengths of the buffers `tableSource` keeps for those rows, beside the counted sum, matched to `attributeBufferBytes`, `idBytes`, `idBufferBytes` and `held`;
    - a new second sentence says that the derivation's arithmetic is of the values alone and that offsets, validity and framing count as well; it states no result;
    - the rows are added under the ceiling, since the new sentence stands between the figure and the word it;
    - the new last sentence names a measurement in the app as a later node, before any performance claim: the node `table-max-attribute-bytes-in-app-measurement`, opened in this amendment's commit (ADV-2026-12-05-08 item 3).
  - **§7, the estimate for `tableConstants.ts`:** 7 lines added and 2 removed (ADV-2026-12-05-09 item 2). The size budget of 300 changed lines over 2 files stands.
  - **E1, narrowed** (ADV-2026-12-05-09 items 3 and 4): the reviewer's items 1 and 2, byte-copied. No second mutation; the phase and ceiling assertions stay in the tests as conditions of a sound record, and neither is claimed as guarded.
    - 1. §4, "Which is which", second bullet: "These are tests of behaviour, and M1 guards them." is replaced by: "These are tests of behaviour. M1 guards the equality, `expect(held).toBe(counted)`; no recorded mutation in this piece is shown to fail the phase assertion or the ceiling assertion, so neither is claimed as guarded."
    - 2. §1, may claim item 2: "TM-1 to TM-3 assert this, with M1." is replaced by: "TM-1 to TM-3 assert this; M1 guards the equality alone."
  - **From the architect's form gate,** its items 1, 2, 4, 5 and 6, byte-copied. Its item 3 is not taken (ADV-2026-12-05-09 item 4).
    - 1. §0 F1: Old: "are the text §2 item 4 replaces:" New: "are the text §2 item 3 replaces:".
    - 2. §7 Estimate: Old: "this form about 340 lines." New: "this form about 480 lines before its amendments."
    - 4. §5: after "Any result outside P2 to P10 stops the work before commit C; the custodian files the Results amendment and takes it to the advisor, who says whether C goes ahead." add: "P10's clauses for the run at C and for the CI job are read after commit C: a difference there voids that run's record lines, stops the work before the build gates, and goes to the advisor; a CI log that shows no such line is recorded as such and is not a stop (§6)." §5 I7: Old: "P10 false at T." New: "P10 false at T, at C, or in the CI job's lines where its log shows them."
    - 5. §6: Old: "at this form's commit, at the Results amendment's commit, and at the branch's base, each named as a run on main." New: "at this form's commit, at the Results amendment's commit, and at the branch's base, each named as a run on main; where a commit's changed paths match none of Governance CI's filters (F7), so that no run exists at it, the latest run on main before it is named instead, with its commit."
    - 6. §1 May not claim, added: "a peak: before the check refuses the batch that stops a source, `decodeBatch` has already made that batch's attribute copy (`stopBatchBytes`), and each decode holds the IPC message and its parse while it runs; the record reads what the source keeps after the feed, not what is held during it;".
  - **From the reviewer's form gate,** its items 4, 5, 6 and 7, byte-copied. Its items 3 and 8 are not applied beside the architect's items 1 and 2 (ADV-2026-12-05-09 item 4). The architect's item 5 and the reviewer's item 7 both apply to §6.
    - 4. F5, `tableSource.test.ts`: also the RECORDED MUTATION comment above "PC-U13", which names the constant, and the assertion `expect(bytes * (k + 1)).toBeGreaterThan(TABLE_MAX_ATTRIBUTE_BYTES)` with its comment naming 67,108,864; neither changes (§1).
    - 5. F5, `KNOWN-LIMITATIONS.md` item 54: its source comment also names the constant in its sentence on `style/categoryCases.ts`, and pins `tableConstants.ts` lines 21 to 31 and `tableSource.ts` lines 224 to 231 by hash at 203ceef1beae60acbd9590060bba7bd0cb0fc2fc. Commit C moves the first span in the tree; the pin is authoritative for its commit and is not read as current; the file is unchanged (the ruling's item 5).
    - 6. §2 item 1: the quoted "Holds in fact" is a paraphrase of the ruling's item 4, whose words are "hold in fact".
    - 7. §6: Governance CI on main also runs `verify-cites`, `verify-quotes` and `verify-test-claims` at the commits named there; the checks of record for the branch stay the runs at C.
  - **No hash** is added for the code spans in F1 and F4 (ADV-2026-12-05-09 item 5).
  - **The Results amendment** writes that the parse views the copy, and does not write zero-copy (ADV-2026-12-05-09 item 4; ADR-004).
  - **The reuse index** (the standing step of 2026-10-09, item 5): the drafting brief carried no reuse line, a miss of the custodian's. Run by the custodian on 2026-12-05 in the read-only reuse clone at 89bbac37, after the form gates, its output is a miss, byte for byte:
    - No prior art recorded for "measuring the bytes a table source keeps under a declared attribute-bytes ceiling in a test runner on synthetic arrow batches". Research it before planning an implementation.
  - **The node** `table-max-attribute-bytes-in-app-measurement` (ADV-2026-12-05-08 item 3): lane measurement, proposed, no order, no slot. Its matter is the table's attribute ceiling measured in the app's window, before any performance claim on the table. Nothing is prepared for it.
  - **Superseded index,** each place once: §0 F1's item reference (the architect's item 1); §1's may-claim item 2 (the reviewer's item 2); §1's may-not-claim list, completed (the architect's item 6); §2 item 1's quotation marks (the reviewer's item 6); §2 item 3's fenced words and its clause list (ADV-2026-12-05-09 items 1 and 2); §4's sentence on M1 (the reviewer's item 1); §5's stop for P10 after commit C, and its I7 (the architect's item 4); §6's sentence naming the Governance CI runs on main (the architect's item 5) and its list of checks on main, completed (the reviewer's item 7); §7's estimates of this form's size (the architect's item 2) and of `tableConstants.ts` (ADV-2026-12-05-09 item 2); F5's rows for `tableSource.test.ts` and `KNOWN-LIMITATIONS.md`, completed (the reviewer's items 4 and 5). Nothing else in §0 to §9 is superseded.

- **Amendment 2, Results** (class 1, a post-result amendment: written by the custodian on main after commit T's runs had been seen; nothing above is edited, and no test, assertion, mutation, prediction or code line changes). Post-result. It is the record §2 item 6 asks for, of the runs at T.
  - **Commit T:** `0531a4aa73ea1956aad8a5b07ba0e3da3b156b18` on `cut/table-max-attribute-bytes-measurement`, cut from main `42f36e36bc6b8feca3b0ced317b4661208de2c88`. One file, `frontends/shell/src/table/tableCeilingMeasurement.test.ts`: 197 lines added and 0 removed, 9964 bytes, sha256 9f32f640a35ca90c96224b2e505c5ce684203110e45421a901572cd9ad239d98 (by git at T). The worker made no change for `tsc`; no typecheck runs at T.
  - **The record lines** of T's first focused run, 2026-12-05T05:52:05Z to 2026-12-05T05:52:10Z (date -u), byte-copied by script from that run's log (`t-04-run.log` in the worker's data folder, 4953 bytes, sha256 4df3957b2e64c26fffb804536cbc3e0f5b2c265075d4b12d5a8734d142edb78b), verbatim:
    ```text
    TMAB-RECORD dataset=D1 rowsPerBatch=100 offeredBatches=10 phase=stopped rows=900 keptBatches=9 ceiling=67108864 held=60548472 counted=60548472 firstBatchBytes=6727608 stopBatchBytes=6727608 attributeBufferBytes=60548472 idBytes=7200 idBufferBytes=7200 parseViewBytes=60512256 parseCopiedBytes=0 idSetSize=900 snapshotIdsSize=900
    TMAB-RECORD dataset=D2 rowsPerBatch=100 offeredBatches=10 phase=completed rows=1000 keptBatches=10 ceiling=67108864 held=65706800 counted=65706800 firstBatchBytes=6570680 stopBatchBytes=null attributeBufferBytes=65706800 idBytes=8000 idBufferBytes=8000 parseViewBytes=65666560 parseCopiedBytes=0 idSetSize=1000 snapshotIdsSize=1000
    TMAB-RECORD dataset=D3 rowsPerBatch=100 offeredBatches=10 phase=completed rows=1000 keptBatches=10 ceiling=67108864 held=684560 counted=684560 firstBatchBytes=68456 stopBatchBytes=null attributeBufferBytes=684560 idBytes=8000 idBufferBytes=8000 parseViewBytes=647040 parseCopiedBytes=0 idSetSize=1000 snapshotIdsSize=1000
    ```
  - **The second focused run,** 2026-12-05T05:52:17Z to 2026-12-05T05:52:23Z: its log (`t-05-run.log`, 4953 bytes, sha256 8e0935bf8b04f99b371e84229882d14959d4cc2a9b01d8b367ab0eb145b395b5) prints record lines byte-equal to the first run's. The custodian's script compared the lines, and the worker's cmp of the two extracts exited 0 (each 983 bytes, sha256 9f222ead056c1aaa95c05010866f9855e0e94163b9eaf071a004d9249f5e3bf7). The two logs differ only in the durations and times that vitest prints. The CI log was not read at T. P10's clauses for the run at C and for the CI job are read after commit C (Amendment 1, the architect's item 4).
  - **M1 at T** (§4): applied, the focused run once, 2026-12-05T05:52:37Z to 2026-12-05T05:52:42Z, then reverted. Its log (`t-10-run.log`, 7616 bytes, sha256 7bfed9df3f1139ce466d873c5094abb8e23b86c6411f305c03db2b9acf4368df) shows TM-1, TM-2 and TM-3 each failing at `expect(held).toBe(counted)`, at the test file's lines 180, 187 and 194 at T, each receiving 0. The three messages, verbatim:
    ```text
    AssertionError: expected +0 to be 67276080 // Object.is equality
    AssertionError: expected +0 to be 65706800 // Object.is equality
    AssertionError: expected +0 to be 684560 // Object.is equality
    ```
  - After M1, the restored file's sha256 equals its copy's, and the worktree was clean. A record line printed under M1 is not a result.
  - **The predictions of §5,** each marked by the figure that decides it. The figures are taken by script from the record lines above.
    - **P1:** held at T. TM-1 to TM-3 passed in both focused runs, and M1 failed each as §4 names. At C: read after commit C.
    - **P2:** held. `attributeBufferBytes` equals `counted`: D1 60548472, D2 65706800, D3 684560.
    - **P3:** held. `idBytes` equals `idBufferBytes`, and both equal 8 x `rows`: D1 7200 for 900 rows, D2 8000 for 1000 rows, D3 8000 for 1000 rows.
    - **P4:** held. `parseCopiedBytes` is 0 for every dataset: D1 0, D2 0, D3 0. The parse views the copy it is given, and this says nothing of zero-copy (ADR-004; ADV-2026-12-05-09 item 4).
    - **P5:** held. D1's `firstBatchBytes` is 6727608, above 6710400 by 17208, which is less than one percent of it (67104).
    - **P6:** held. D1: `stopped`, `keptBatches` 9, `rows` 900, `offeredBatches` 10.
    - **P7:** held. D2: `completed`, `rows` 1000, `held` 65706800, below the ceiling 67108864.
    - **P8:** held. D3: `completed`, `rows` 1000, `held` 684560, below 1048576.
    - **P9:** held. `idSetSize` and `snapshotIdsSize` equal `rows`: D1 900 and 900 of 900, D2 1000 and 1000 of 1000, D3 1000 and 1000 of 1000.
    - **P10:** held at T: the two focused runs' record lines are byte-equal. At C and in the CI job: read after commit C.
    - **P11:** not yet read; it is read at the head, after commit C.
  - **What follows** (§5): every prediction that can be read at T held, so nothing stops commit C. Phase 2 goes ahead, with the comment words of ADV-2026-12-05-09 item 1.
  - **What this is not:** the logs are evidence, not Authority. This is not a `docs/08` row. Nothing is written to `kernel/RESULTS.md` or `frontends/shell/RESULTS.md`, nothing was timed, and it makes no performance claim. No result here changes the constant (§5).
  - **The worker's report:** `state/consults/2026-12-05-table-max-attribute-bytes-measurement-phase-1-at-0531a4aa-worker-report.md`. Its run, by the facts script: records from 2026-12-05T05:50:32.170Z to 2026-12-05T05:53:20.834Z, 48 on claude-sonnet-5-5; Bash, Read and Write; 21 Bash calls began in the main checkout's folder, the harness's start folder, matched by working folder alone, and the main checkout's tracked files were unchanged after.
- **Amendment 3** (the custodian, the closing amendment before the merge request; references only, nothing above is edited).
  1. **The gates:** the reviewer and the architect, both PASS WITH NOTES at `b185dad5acdd98c944646506579b2438a12373f5` (`state/consults/gates/2026-12-05-table-max-attribute-bytes-measurement-build-gate-at-b185dad5-reviewer.md`, `state/consults/gates/2026-12-05-table-max-attribute-bytes-measurement-build-gate-at-b185dad5-architect.md`; gate-log rows 1009 and 1010). Neither has a Correctness, Evidence or Architecture finding. In both, the posture changes nothing on all three counts. Each read Amendment 1's items against the head: each stands.
  2. **For the advisor, with the merge request:**
     - the reviewer's DOC-1, which is the architect's A1: Amendment 2's sha256 of the test file at commit T, a branch commit, read either as a content digest or as a hash reference at a branch commit (§8 item 11). If the second reading is ruled, the fix is a row appended after the merge, never an edit;
     - the worker's two departures at C (the reviewer's N2; `state/consults/2026-12-05-table-max-attribute-bytes-measurement-phase-2-at-b185dad5-worker-report.md`);
     - the architect's reads: its brief named docs/README.md's index and docs/01's non-negotiables, and its report says it did not read them as files.
  3. **P1, P10 and P11 at C** (Amendment 2 left them to be read after commit C): P1 and P10 held at C, by the worker's runs at C (`state/consults/2026-12-05-table-max-attribute-bytes-measurement-phase-2-at-b185dad5-worker-report.md`) and by the reviewer's repeat of the head run in a shared hold (its checks 2 and 4). P10 and P11 held in CI (item 7; the reviewer's check 7).
  4. **The script checks at C, the checks of record** (§6), each in a shared hold and each exit 0, as the worker's report gives them and the reviewer's check 6 read them, each with the tool's own last-change commit at the head: `verify-cites` at e0c84fe2566f6c21161dbe5f2bca2b4ff46bf7b9; `verify-test-claims` at 494cea7b88cd0f157cb9b74d5bbf0cee3ed605a2; `verify-mutation` at 7d24ed155a120556d6e726eea68237409270d975; `verify-quotes` at e46167d52fee65ef2260e5a51e1856ac4946605c, within its bound of 900 seconds.
  5. **Governance CI on main** (§6 as Amendment 1 amends it; the reviewer's N3), each a push run, completed, success, read by gh at 2026-12-05T07:26:55Z (date -u): run 47480648376 at the form's commit `7ff291a5b089c63583b4b01d7ffe61596e3d75f9`; run 47488873418 at the Results amendment's commit `b67b40f8027a2050cf4d7788e9a2244675200f22`; run 47485730112 at the branch's base `42f36e36bc6b8feca3b0ced317b4661208de2c88`.
  6. **§7 by its own command:** the merge base read by `git merge-base origin/main` at the head is `42f36e36bc6b8feca3b0ced317b4661208de2c88`; 212 changed lines over 2 files, against 300.
  7. **CI at the head:** Product CI — shell, the push run 47489740863 and the pull_request run 47491007711, each completed, success, at `b185dad5acdd98c944646506579b2438a12373f5`. The reviewer read each job's record lines, byte-equal to T's extract (its check 7).
  8. **Next:** PR 392 out of draft, then the merge request. The merge is a merge commit (§8 item 12).
- **Amendment 4** (the custodian, the closing records; references only, nothing above is edited).
  1. **Merged** by the advisor under the grant, at 2026-12-05T07:46:45Z by GitHub, merge commit `3979bdbe08fafa9c15ae09794cfd77884e7dc2b7` (two parents: main `6b19f37a` and the branch head `b185dad5`), a merge commit, as the merge request asked (§8 item 12). The verdict, MERGE, is filed as `state/consults/merge-checks/PR-392-b185dad5acdd.md`. The ruling that goes with it, ADV-2026-12-05-11, is filed as `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-11-pr-392-merge-doc-1-one-class-3-row-after-the-merge-n2-no-refusal-the-slice-budgets-form-a-narrow-architect-re-read.md`: DOC-1 is a hash reference at a branch commit, cured by Amendment 5; N2 stands as recorded, and the Edit tool's read-first message is not a refusal under ADV-2026-12-04-16 item 4; no narrow read of docs/01 is asked.
  2. **Main's runs at the merge commit,** as read at 2026-12-05T07:52:19Z: 4 runs, all completed with success (Exposure scan 47495753862; Ported notices 47495753930; Pages — plan, site, deploy 47495753870; Product CI — shell 47495753904). The advisor's next merge waits for these runs and for this records commit's runs.
  3. **The closing records,** by literal paths, as logged at 2026-12-05T07:48:40Z (date -u, the hold note): the worktree D:/wt/tmab, with the branch kept on the remote at its head; the read checkouts D:/wt/read-1205j and D:/wt/read-1205k; the data folders D:/wt-data/tmab, D:/wt-data/tmab-gate and D:/wt-data/tmab-fg. Before their removal, the top-level files of the three data folders (67, 22, 6 files) were copied to the local evidence folder D:/spatial-ide-local-evidence/2026-12-05-tmab, outside the repository; the three run logs Amendment 2 names (t-04-run.log, t-05-run.log, t-10-run.log) are there, each with the size and sha256 Amendment 2 gives. No target folder was made for the piece.
  4. **The node is done,** with `{pr: 392}`.
- **Amendment 5** (class 3, a record correction, by ADV-2026-12-05-11 item 2; Amendment 2 is not edited). The defect: Amendment 2 gives the sha256 of `frontends/shell/src/table/tableCeilingMeasurement.test.ts` at commit T, `0531a4aa73ea1956aad8a5b07ba0e3da3b156b18`, which was a branch commit when that row was written, a hash reference at a branch commit under round 15 (e). As the reference now stands, T is an ancestor of main: `git merge-base --is-ancestor 0531a4aa 3979bdbe` exits 0 at the merge commit. The proof: the file's sha256 recomputed by git at T (`git show`, 9964 bytes) is 9f32f640a35ca90c96224b2e505c5ce684203110e45421a901572cd9ad239d98, equal to Amendment 2's.
