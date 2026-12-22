# Part one: leads A and B

LEADS A AND B PROBED: run exit 0 (first run exit 1), correction rounds 1; A: complete sentence with a row missing yes, asked for again no; A3 control the failed tile, which had delivered nothing, was asked for again and the line stayed on the failure sentence until the stream was answered; B: reached by the product's path yes, complete sentence with a row missing yes (row missing by id; the geometry caveat below applies); sound tree yes; porcelain one file yes; floors held yes

Model: I observe myself running as Sonnet 5.5 (claude-sonnet-5-5). No model override. No context handoff. No usage figures at hand.

**Four failure classes, as they apply to this harness**
- Interface: the harness drives the real `startCandidateArmSession`, `TileViewportStreamManager`, `WorkingCanvas` (only deck's `Deck` replaced), decode, `ingestTileBatch` and `TileResidentSet`. The camera change goes through the canvas's `fitToBbox` into `onViewportChanged` and the session's own 120 ms debounce. Only the kernel boundary, data plane, session log and residency instrument are mocked, as in `candidateArmSession.realIngest.test.tsx`. It is not the app (see "What the probe does not show").
- Result claims: every claim below points to the run logs in D:/wt-data/leads-ab-1222/logs (t-04, t-05, t-06) or to the lines file D:/wt-data/leads-ab-1222/tmp/leads-lines.txt. All of these exist.
- Operator-facing lines: the status words in the LEADS lines are produced by `residencyStatusText` at this commit (5fb5612fe0f093d82725e4cde5b64c31dc4f302b), not typed by me.
- Measurement reaches its assertion: the probe has no outcome assertions by design. The setup assertions did run: first-look row resident with 4 vertices, grid frame established, a covering tile found and failed, same covering set after the camera change, far plan asked for tiles. Each case printed its END line.

**Cases** (all rows lie at (0..1, 0..1); the cap is 7 vertices; a row is 4 vertices; grid frame medium level, cell 0.125)

**A1.**
Setup: `openRig` runs `reissueUnrestricted`, the first look delivers row 1 and ends Completed, and that terminal plans the shown view. `failOneCoveringTile(delivers=true)` then drains the plan. The first tile touching the row (4:4) gets one batch of row 1, which is a duplicate of the first look's row, so it is untrimmed. It then ends `ProducerFailed`, detail `engine.stream_failed`, the kind the product's own tests use. Every other tile ends Completed with no batch. Row 2 is never sent.
```
LEADS|A1|failed tile 4:4; it delivered one batch of row 1 (untrimmed) and then ProducerFailed engine.stream_failed
LEADS|A1|events emitted by the failing terminal call: 0
LEADS|A1|after the drain (every other tile completed): status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A1|after the drain (every other tile completed): last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A1|tile resident=true isTileComplete=true
LEADS|A1|session.isFillComplete=false manager.trackedTileCount=0
LEADS|A1|resident ids [1]; row 2 (the one the stream never delivered) resident=false
LEADS|A1|END
```
Shows: the failed tile is resident and complete (not partial), and only `failedCoveringTerminals` holds the failure, so the failure sentence shows once everything has settled. The failing terminal itself emitted no event, because other tiles were still tracked.

**A2.**
Setup: same as A1, then `smallChange` fits the shown box once to measure the fit's padding, then fits a box scaled so the shown box lands 0.1% inside the old one. Both fits come before the debounce, so there is one plan. The setup asserts that the covering set is the same (140 tiles).
```
LEADS|A2|before the camera change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A2|before the camera change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A2|failed tile 4:4; covering tiles before and after are the same set (140 tiles)
LEADS|A2|the failed tile is asked for again: no (queries for it 1 -> 1)
LEADS|A2|streams started by the plan: 0; tile queries outstanding: 0
LEADS|A2|event after the camera change: {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|A2|after the camera change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|A2|after the camera change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|A2|isTileComplete(4:4)=true session.isFillComplete=true
LEADS|A2|resident ids [1]; row 2 (undelivered) among them: no
LEADS|A2|END
```
Shows: Lead A holds as read. The failed tile is not asked again, the plan clears the failure, and "Showing all features in view" appears while row 2 (which the failed stream never delivered) is absent. Row 2 is not among the resident ids.

**A3 (control: the failed stream delivered no batch).**
```
LEADS|A3|failed tile 4:4; it delivered no batch; tile resident=false
LEADS|A3|before the camera change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A3|before the camera change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A3|covering tiles before and after are the same set (140 tiles)
LEADS|A3|the failed tile is asked for again: yes (queries for it 1 -> 2)
LEADS|A3|streams started by the plan: 1; tile queries outstanding: 1
LEADS|A3|after the camera change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A3|after the camera change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial-failure"} words="Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."
LEADS|A3|isTileComplete(4:4)=false session.isFillComplete=false
LEADS|A3|resident ids [1]; row 2 (undelivered) among them: no
LEADS|A3|event after the re-asked stream is answered empty by the harness: {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|A3|END
```
Shows: without a delivered batch the tile is not resident and is asked again. The failure sentence stands while the new stream is outstanding. The last line is the harness answering that stream empty, so it says nothing about any row.

**B1.**
Setup: the first plan's tiles complete with no batch, so row 1 stays owned by the first look (`INITIAL_TILE_KEY`). `moveCamera` then goes to a box at x 4.9..5.1, which does not touch the first look's extent, so the first look is not protected. The first outstanding tile, 7:43, is the protected tile. It delivers row 1 (a duplicate, suppressed), then row 2 (new; 4+4>7, so the budget path in `ingestTileBatch` runs and evicts the first look through `evictTile`). Then it ends Completed.
```
LEADS|B1|protected tile 7:43 (stream sh_t141); row 1 is owned by the first look, which the far view does not protect
LEADS|B1|before any batch of the tile: tile 7:43 resident=false complete=false partial-mark=false; first look resident=true; resident ids [1]; vertices 4
LEADS|B1|after the tile's batch of row 1 (held by the first look, so suppressed, costs nothing): tile 7:43 resident=true complete=true partial-mark=false; first look resident=true; resident ids [1]; vertices 4
LEADS|B1|after the tile's second batch, row 2 (new; 4 + 4 > 7, so the budget path runs): tile 7:43 resident=true complete=false partial-mark=true; first look resident=false; resident ids [2]; vertices 4
LEADS|B1|after the tile's Completed terminal (nothing trimmed): tile 7:43 resident=true complete=true partial-mark=false; first look resident=false; resident ids [2]; vertices 4
LEADS|B1|event since the far camera change: {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|B1|after every tile of the far plan completed: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|B1|after every tile of the far plan completed: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"complete"} words="Showing all features in view. 1 features loaded, including any outside the view."
LEADS|B1|session.isFillComplete=true; resident ids [2]; row 1 (the shared row) resident=false
LEADS|B1|END
```
Shows: Lead B holds as read, reached by the product's budget-eviction path with no hand call to `evictTile`. The eviction marked the protected tile partial, its Completed terminal cleared the mark, and row 1 stayed missing under the complete sentence. B2 was not needed and was not written.

**What an ordinary person would do to meet it (a reading, not tested)**
- Lead A: a stream that delivered and then failed leaves a resident, non-partial tile, and the next plan reads it as loaded. Pan or zoom without a change in covering tiles does nothing. A zoom that changes the covering set also leaves this tile alone, as long as it is still resident and complete. So the viewer would see "Showing all features in view" for the same data, with nothing prompting a retry.
- Lead B: a user sees the same complete sentence. In the real app the row is in the protected tile's view, so it is drawn nowhere. An ordinary pan that evicts the tile would re-ask it.

**What the probe does not show**
- It runs in one jsdom process with a 7-vertex cap and a fake `Deck`. It is not the app, the real engine, the real data plane or WebGL, and it is not the shipped cap.
- A failure after delivery is modelled as `ProducerFailed` with the product tests' detail. I did not verify that the engine's real refused read maps to exactly this terminal.
- Row 2 is "undelivered" by construction. The probe does not show that a real file's remaining rows would be missing from a real view, only that the product reads the tile as loaded.
- B1 geometry: every row sits at (0..1, 0..1), and the plan-2 view is at x≈5, away from it. The product does not check a batch against its tile's box, so B1 models "the shared row" by id. Row 1 is "missing" as the row that tile's stream delivered as a duplicate. It is not a row geometrically inside the shown view. So "complete sentence with a row missing" for B is yes by id, and cannot be read as "a visible feature is absent" without a geometry-faithful follow-up.
- A1's failed tile delivered row 1, which duplicated the first look's row, so it added no vertices. The cap of 7 made a delivery of a new row impossible without eviction.
- Single run per case. No frequency or timing claim.

**Test file**
Path: D:/wt/leads-ab-1222/frontends/shell/src/residency/candidateArmSession.leadsAB.probe.test.tsx (untracked). Bytes 22677. sha256 3cb6669b9fd1459989eceb6cac0e1223b6d53c4500f9beffdda2468f105c67f9. The text is the file as first written plus the round-1 edits below, byte-checked only by the sha256 above.
```tsx
// SPDX-License-Identifier: AGPL-3.0-or-later
// [the file's copyright line, left out by the custodian at filing]

/**
 * A probe, not a test of a rule: it prints facts beginning LEADS|<case>| and asserts nothing about the outcome. Its setup steps assert only that they did what they were meant to do.
 * It builds on the harness of `candidateArmSession.realIngest.test.tsx` (the real session, stream manager, canvas, decode, ingest and resident set in one process; only deck's `Deck`, the
 * kernel's boundary, the session log and the residency instrument replaced; `MAX_RESIDENT_VERTICES` lowered to 7, so one 4-vertex row fits and two do not).
 * Lead A: a covering tile's stream delivers, then ends in a failed terminal; after the next plan the tile reads complete and is not asked for again.
 * Lead B: a protected tile's partial mark, set when the owner of a row it gave up is evicted, is cleared by its own Completed terminal while the row stays missing.
 */

import { appendFileSync } from "node:fs";
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@deck.gl/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@deck.gl/core")>();
  class FakeDeck {
    props: Record<string, unknown>;
    constructor(props: Record<string, unknown>) {
      this.props = { ...props };
    }
    setProps(props: Record<string, unknown>): void {
      Object.assign(this.props, props);
    }
    pickObject(): unknown {
      return null;
    }
    finalize(): void {}
  }
  return { ...actual, Deck: FakeDeck };
});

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

vi.mock("../instrument/residencyInstrument", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../instrument/residencyInstrument")>();
  return {
    ...actual,
    recordResidencyStreamIssued: vi.fn(),
    recordResidencyTileRequested: vi.fn(),
    recordResidencyStreamEnded: vi.fn(),
    recordResidencyBatchArrived: vi.fn(),
  };
});

const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../diagnostics/log")>();
  return { ...actual, logSessionEvent: logSessionEventMock };
});

vi.mock("../canvas/limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/limits")>();
  return { ...actual, MAX_RESIDENT_VERTICES: 7 };
});

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_POLYGON } from "../canvas/decodeBatch";
import { cellSizeForLevel, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import type { TileGridFrame } from "../canvas/tileGrid";
import { INITIAL_TILE_KEY } from "../canvas/tileGridConstants";
import type { TileGridLevel } from "../canvas/tileGridConstants";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { decodeHexF64 } from "../skp/codec";
import type { StreamSink } from "../streaming/transport";
import { DEFAULT_STYLE_STATE } from "../style/document";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import { startCandidateArmSession } from "./candidateArmSession";
import type { CandidateArmSession } from "./candidateArmSession";
import { __resetResidencyArmForTests, setResidencyArm } from "./residencyArm";
import { nextResidencyStatus, residencyStatusText } from "./residencyStatus";
import type { ResidencyStatus, ResidencyStatusEvent } from "./residencyStatus";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** Every row of this probe lies at (0..1, 0..1): the one-row batches of `attributeBatchIpc`. */
const ROW_BOX: AuthoritativeBbox = { xmin: 0, ymin: 0, xmax: 1, ymax: 1 };
const COMPLETED: Parameters<StreamSink["onTerminal"]>[0] = { kind: "Completed", detail: "" };
/** The terminal the product's own tests give for a refused read of a tile stream (`candidateArmSession.test.ts`). */
const FAILED: Parameters<StreamSink["onTerminal"]>[0] = { kind: "ProducerFailed", detail: "engine.stream_failed" };
const ROW_1 = attributeBatchIpc([1n], []).ipc;
const ROW_2 = attributeBatchIpc([2n], []).ipc;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { configurable: true, get: () => 400 });
  Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { configurable: true, get: () => 300 });
  __resetResidencyArmForTests();
  setResidencyArm("candidate");
  logSessionEventMock.mockReset();
  cancelMock.mockReset().mockResolvedValue({ state: "requested" });
  dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
  startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function settle(): Promise<void> {
  await act(async () => {
    for (let i = 0; i < 50; i++) await Promise.resolve();
  });
}

function out(testCase: string, line: string): void {
  const text = `LEADS|${testCase}|${line}`;
  console.log(text);
  // The runner shows no console output of a passing test, so each line is also appended to a file in the run's TMP folder.
  appendFileSync(`${process.env.TMP ?? "."}/leads-lines.txt`, `${text}\n`);
}

function textOf(event: ResidencyStatusEvent): string {
  const status = nextResidencyStatus(event, null);
  return status === null ? "(clears the status line)" : residencyStatusText(status);
}

function describeEvent(event: ResidencyStatusEvent): string {
  return `${JSON.stringify(event)} words="${textOf(event)}"`;
}

/** What the status line shows after these events, reduced as `App.tsx` does through `nextResidencyStatus`. */
function shownStatus(events: ResidencyStatusEvent[]): ResidencyStatus | null {
  let current: ResidencyStatus | null = null;
  for (const event of events) current = nextResidencyStatus(event, current);
  return current;
}

function lastSettledEvent(events: ResidencyStatusEvent[]): ResidencyStatusEvent | null {
  for (let i = events.length - 1; i >= 0; i--) {
    const event = events[i];
    if ((event.kind === "candidate-within-budget" || event.kind === "candidate-over-budget") && event.settled !== undefined) return event;
  }
  return null;
}

function printStatus(testCase: string, label: string, events: ResidencyStatusEvent[]): void {
  const shown = shownStatus(events);
  out(testCase, `${label}: status line shows ${shown === null ? "nothing" : `${JSON.stringify(shown)} words="${residencyStatusText(shown)}"`}`);
  const settled = lastSettledEvent(events);
  out(testCase, `${label}: last settled event ${settled === null ? "none" : describeEvent(settled)}`);
}

interface Rig {
  canvas: () => WorkingCanvasHandle;
  session: CandidateArmSession;
  events: ResidencyStatusEvent[];
  frame: TileGridFrame;
  level: TileGridLevel;
  sinkFor: (handle: string) => StreamSink;
  tileKeyOf: (handle: string) => string;
  outstanding: () => string[];
  drain: (answer: (handle: string, tileKey: string) => void) => Promise<void>;
  moveCamera: (box: AuthoritativeBbox) => Promise<void>;
  smallChange: (before: AuthoritativeBbox) => Promise<void>;
  queriesFor: (tileKey: string) => number;
  residentIds: () => string;
}

/** The real session on the real canvas; the first look delivers row 1 (4 vertices, the cap is 7) and completes, which plans the shown view. */
async function openRig(): Promise<Rig> {
  const ref = createRef<WorkingCanvasHandle>();
  const holder: { session: CandidateArmSession | null } = { session: null };
  const props = {
    dataset: "d1",
    geometryColumn: "geometry",
    geometryEncoding: ENCODING_POLYGON,
    projection: null,
    crsUnit: "metre",
    onHover: vi.fn(),
    onCanvasRefusal: vi.fn(),
    onResidentCeilingExceeded: vi.fn(),
    onViewportChanged: (bbox: AuthoritativeBbox) => holder.session?.onViewportChanged(bbox),
    onViewportWithinLastQuery: vi.fn(),
    onViewShown: vi.fn(),
    style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  act(() => root.render(<WorkingCanvas ref={ref} {...props} />));

  const events: ResidencyStatusEvent[] = [];
  const session = startCandidateArmSession({
    dataset: "d1",
    crsUnit: "metre",
    canvas: ref.current!,
    columns: null,
    onResidencyStatusChange: (event) => {
      events.push(event);
    },
    applyScanEvent: () => {},
  });
  holder.session = session;

  const tileQueryBox = new Map<string, unknown>();
  viewportQueryMock.mockReset().mockImplementation((_dataset: string, bbox: unknown) => {
    if (bbox === null) return Promise.resolve({ stream: "sh_first" });
    const stream = `sh_t${tileQueryBox.size + 1}`;
    tileQueryBox.set(stream, bbox);
    return Promise.resolve({ stream });
  });
  const sinkFor = (handle: string): StreamSink => {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for ${handle}`);
    return call[0].sink as StreamSink;
  };

  await act(async () => {
    await session.reissueUnrestricted(null, null);
  });
  act(() => {
    sinkFor("sh_first").onBatch(ROW_1, true);
  });
  expect(ref.current!.getResidentCounts().totalResidentVertices, "setup: the first look's row is resident, 4 vertices").toBe(4);
  act(() => {
    sinkFor("sh_first").onTerminal(COMPLETED);
  });
  const frame = session.manager.gridFrame;
  expect(frame, "setup: the first look established the grid frame").not.toBeNull();
  const level = session.manager.activeLevel;
  const cell = cellSizeForLevel(frame!, level);

  const tileKeyOf = (handle: string): string => {
    const wire = tileQueryBox.get(handle) as { xmin: string; ymin: string };
    const col = Math.round((decodeHexF64(wire.xmin) - frame!.originX) / cell);
    const row = Math.round((decodeHexF64(wire.ymin) - frame!.originY) / cell);
    return tileKeyToString({ row, col });
  };
  const answered = new Set<string>(["sh_first"]);
  const outstanding = (): string[] => startStreamMock.mock.calls.map((c) => c[0].ticketHandle as string).filter((handle) => !answered.has(handle));
  const drain = async (answer: (handle: string, tileKey: string) => void): Promise<void> => {
    let drained = false;
    for (let round = 0; round < 3000 && !drained; round++) {
      await settle();
      const open = outstanding();
      if (open.length === 0) drained = true;
      for (const handle of open) {
        answered.add(handle);
        act(() => {
          answer(handle, tileKeyOf(handle));
        });
      }
    }
    await settle();
    expect(drained, "setup: the drive ended with no tile query outstanding").toBe(true);
  };
  const moveCamera = async (box: AuthoritativeBbox): Promise<void> => {
    act(() => {
      ref.current!.fitToBbox!(box);
    });
    // The session's own debounce (120 ms, a real timer) runs the plan.
    await act(async () => {
      await new Promise<void>((resolve) => setTimeout(resolve, 350));
    });
    await settle();
  };
  // A fit pads the box it is given, so the box is first fitted as it is to measure the padding, then fitted again scaled so that the shown box lands 0.1% inside `before`. Both fits come before the debounce runs: one plan, for the last box.
  const smallChange = async (before: AuthoritativeBbox): Promise<void> => {
    act(() => {
      ref.current!.fitToBbox!(before);
    });
    const padded = ref.current!.shownViewportBbox!()!;
    const pad = (padded.xmax - padded.xmin) / (before.xmax - before.xmin);
    await moveCamera(shrunk(before, 0.999 / pad));
  };
  const queriesFor = (tileKey: string): number => [...tileQueryBox.keys()].filter((handle) => tileKeyOf(handle) === tileKey).length;
  const residentIds = (): string =>
    `[${[...ref.current!.residentIdsStreamedUnder(() => true)].map((id) => id.toString()).sort().join(",")}]`;
  return { canvas: () => ref.current!, session, events, frame: frame!, level, sinkFor, tileKeyOf, outstanding, drain, moveCamera, smallChange, queriesFor, residentIds };
}

/** The first plan's tiles are answered; the first one touching the row delivers (or not) and then fails; every other tile completes with no batch. */
async function failOneCoveringTile(rig: Rig, delivers: boolean): Promise<{ key: string; eventsFrom: number; eventsTo: number }> {
  const rowKeys = new Set(tilesCoveringBbox(rig.frame, rig.level, ROW_BOX).map(tileKeyToString));
  const found: { key: string | null; eventsFrom: number; eventsTo: number } = { key: null, eventsFrom: -1, eventsTo: -1 };
  await rig.drain((handle, tileKey) => {
    if (found.key === null && rowKeys.has(tileKey)) {
      found.key = tileKey;
      if (delivers) rig.sinkFor(handle).onBatch(ROW_1, true);
      found.eventsFrom = rig.events.length;
      rig.sinkFor(handle).onTerminal(FAILED);
      found.eventsTo = rig.events.length;
    } else {
      rig.sinkFor(handle).onTerminal(COMPLETED);
    }
  });
  expect(found.key, "setup: a covering tile touching the row was found and failed").not.toBeNull();
  return { key: found.key!, eventsFrom: found.eventsFrom, eventsTo: found.eventsTo };
}

function shrunk(box: AuthoritativeBbox, factor: number): AuthoritativeBbox {
  const cx = (box.xmin + box.xmax) / 2;
  const cy = (box.ymin + box.ymax) / 2;
  const hx = ((box.xmax - box.xmin) / 2) * factor;
  const hy = ((box.ymax - box.ymin) / 2) * factor;
  return { xmin: cx - hx, ymin: cy - hy, xmax: cx + hx, ymax: cy + hy };
}

const coverKeys = (rig: Rig, box: AuthoritativeBbox): string => tilesCoveringBbox(rig.frame, rig.level, box).map(tileKeyToString).sort().join(" ");

describe("leads A and B probe", () => {
  it("A1: a covering tile delivers one untrimmed batch, then fails; the status right after", async () => {
    const C = "A1";
    const rig = await openRig();
    const failed = await failOneCoveringTile(rig, true);
    out(C, `failed tile ${failed.key}; it delivered one batch of row 1 (untrimmed) and then ProducerFailed engine.stream_failed`);
    out(C, `events emitted by the failing terminal call: ${failed.eventsTo - failed.eventsFrom}`);
    for (const event of rig.events.slice(failed.eventsFrom, failed.eventsTo)) out(C, `event from the terminal: ${describeEvent(event)}`);
    printStatus(C, "after the drain (every other tile completed)", rig.events);
    out(C, `tile resident=${rig.canvas().isTileResidentInCandidateSet(failed.key)} isTileComplete=${rig.canvas().isTileCompleteInCandidateSet(failed.key)}`);
    out(C, `session.isFillComplete=${rig.session.isFillComplete()} manager.trackedTileCount=${rig.session.manager.trackedTileCount}`);
    out(C, `resident ids ${rig.residentIds()}; row 2 (the one the stream never delivered) resident=${rig.residentIds().includes("2")}`);
    out(C, "END");
  }, 120000);

  it("A2: after the failure, a small camera change keeping the same covering tiles", async () => {
    const C = "A2";
    const rig = await openRig();
    const failed = await failOneCoveringTile(rig, true);
    printStatus(C, "before the camera change", rig.events);
    const before = rig.canvas().shownViewportBbox!()!;
    const queriesBefore = rig.queriesFor(failed.key);
    const streamsBefore = startStreamMock.mock.calls.length;
    const eventsBefore = rig.events.length;
    await rig.smallChange(before);
    const after = rig.canvas().shownViewportBbox!()!;
    expect(coverKeys(rig, after), "setup: the small change keeps the same covering tiles").toBe(coverKeys(rig, before));
    out(C, `failed tile ${failed.key}; covering tiles before and after are the same set (${coverKeys(rig, before).split(" ").length} tiles)`);
    out(C, `the failed tile is asked for again: ${rig.queriesFor(failed.key) > queriesBefore ? "yes" : "no"} (queries for it ${queriesBefore} -> ${rig.queriesFor(failed.key)})`);
    out(C, `streams started by the plan: ${startStreamMock.mock.calls.length - streamsBefore}; tile queries outstanding: ${rig.outstanding().length}`);
    for (const event of rig.events.slice(eventsBefore)) out(C, `event after the camera change: ${describeEvent(event)}`);
    printStatus(C, "after the camera change", rig.events);
    out(C, `isTileComplete(${failed.key})=${rig.canvas().isTileCompleteInCandidateSet(failed.key)} session.isFillComplete=${rig.session.isFillComplete()}`);
    out(C, `resident ids ${rig.residentIds()}; row 2 (undelivered) among them: ${rig.residentIds().includes("2") ? "YES" : "no"}`);
    out(C, "END");
  }, 120000);

  it("A3: the control, the failed stream delivered no batch before it failed", async () => {
    const C = "A3";
    const rig = await openRig();
    const failed = await failOneCoveringTile(rig, false);
    out(C, `failed tile ${failed.key}; it delivered no batch; tile resident=${rig.canvas().isTileResidentInCandidateSet(failed.key)}`);
    printStatus(C, "before the camera change", rig.events);
    const before = rig.canvas().shownViewportBbox!()!;
    const queriesBefore = rig.queriesFor(failed.key);
    const streamsBefore = startStreamMock.mock.calls.length;
    const eventsBefore = rig.events.length;
    await rig.smallChange(before);
    const after = rig.canvas().shownViewportBbox!()!;
    expect(coverKeys(rig, after), "setup: the small change keeps the same covering tiles").toBe(coverKeys(rig, before));
    out(C, `covering tiles before and after are the same set (${coverKeys(rig, before).split(" ").length} tiles)`);
    out(C, `the failed tile is asked for again: ${rig.queriesFor(failed.key) > queriesBefore ? "yes" : "no"} (queries for it ${queriesBefore} -> ${rig.queriesFor(failed.key)})`);
    out(C, `streams started by the plan: ${startStreamMock.mock.calls.length - streamsBefore}; tile queries outstanding: ${rig.outstanding().length}`);
    for (const event of rig.events.slice(eventsBefore)) out(C, `event after the camera change: ${describeEvent(event)}`);
    printStatus(C, "after the camera change", rig.events);
    out(C, `isTileComplete(${failed.key})=${rig.canvas().isTileCompleteInCandidateSet(failed.key)} session.isFillComplete=${rig.session.isFillComplete()}`);
    out(C, `resident ids ${rig.residentIds()}; row 2 (undelivered) among them: ${rig.residentIds().includes("2") ? "YES" : "no"}`);
    // The harness answers the re-asked stream with no batch, so what follows says nothing about a row; it shows only that the line settles once the asked tile is answered.
    const eventsMid = rig.events.length;
    await rig.drain((handle) => rig.sinkFor(handle).onTerminal(COMPLETED));
    for (const event of rig.events.slice(eventsMid)) out(C, `event after the re-asked stream is answered empty by the harness: ${describeEvent(event)}`);
    out(C, "END");
  }, 120000);

  it("B1: a protected tile streams; the owner of its shared row is evicted by a budget eviction; the tile then completes with nothing trimmed", async () => {
    const C = "B1";
    const rig = await openRig();
    // The first plan's tiles complete with no batch; row 1 stays owned by the first look (INITIAL_TILE_KEY).
    await rig.drain((handle) => rig.sinkFor(handle).onTerminal(COMPLETED));
    expect(rig.canvas().getResidentCounts().totalResidentVertices, "setup: only the first look's row is resident").toBe(4);
    // A camera change to a box that does not touch the first look's extent (0..1), so the first look is not protected; the plan asks the tiles there.
    await rig.moveCamera({ xmin: 4.9, ymin: 0.45, xmax: 5.1, ymax: 0.55 });
    const open = rig.outstanding();
    expect(open.length, "setup: the far plan asked for tiles").toBeGreaterThan(0);
    const handle = open[0];
    const key = rig.tileKeyOf(handle);
    const eventsFrom = rig.events.length;
    const state = (label: string): void => {
      const resident = rig.canvas().isTileResidentInCandidateSet(key);
      const complete = rig.canvas().isTileCompleteInCandidateSet(key);
      out(
        C,
        `${label}: tile ${key} resident=${resident} complete=${complete} partial-mark=${resident && !complete}; first look resident=${rig.canvas().isTileResidentInCandidateSet(INITIAL_TILE_KEY)}; resident ids ${rig.residentIds()}; vertices ${rig.canvas().getResidentCounts().totalResidentVertices}`
      );
    };
    out(C, `protected tile ${key} (stream ${handle}); row 1 is owned by the first look, which the far view does not protect`);
    state("before any batch of the tile");
    act(() => {
      rig.sinkFor(handle).onBatch(ROW_1, true);
    });
    state("after the tile's batch of row 1 (held by the first look, so suppressed, costs nothing)");
    act(() => {
      rig.sinkFor(handle).onBatch(ROW_2, true);
    });
    state("after the tile's second batch, row 2 (new; 4 + 4 > 7, so the budget path runs)");
    act(() => {
      rig.sinkFor(handle).onTerminal(COMPLETED);
    });
    state("after the tile's Completed terminal (nothing trimmed)");
    await rig.drain((h) => rig.sinkFor(h).onTerminal(COMPLETED));
    for (const event of rig.events.slice(eventsFrom)) out(C, `event since the far camera change: ${describeEvent(event)}`);
    printStatus(C, "after every tile of the far plan completed", rig.events);
    out(C, `session.isFillComplete=${rig.session.isFillComplete()}; resident ids ${rig.residentIds()}; row 1 (the shared row) resident=${rig.residentIds().split(/[[\],]/).includes("1")}`);
    out(C, "END");
  }, 120000);
});
```

**Correction rounds (1)**
- Run 1 (log t-04-probe.log, exit 1): A2 and A3 failed their setup assertion, "the small change keeps the same covering tiles". Cause: a fit pads the box it is given, so a 0.1% shrunk fit changed the covering set (cols 1..14 became -1..16). Also, the runner printed no console output for the passing A1 and B1. Both are faults of the test file.
- Round 1 edits: (1) `out` now also appends each line to `leads-lines.txt` in the run's TMP folder, with `import { appendFileSync } from "node:fs"`; (2) new `smallChange` in the rig (fits the box once to measure padding, then fits it scaled by 0.999 divided by the padding factor, in one plan), used in A2 and A3 in place of `moveCamera(shrunk(before, 0.999))`; `smallChange` added to `Rig` and to the returned object. No expectation about an outcome changed.
- The build (`tsc --noEmit`, step 3) ran before round 1, so it type-checked the first version only. Round 1's edit was compiled by vitest, not by `tsc`.

**Heavy commands** (each in one hold, `-Minutes 20 -MaxWaitMinutes 120`; hold logs m-NN-hold.txt; run logs t-NN)

| Step | Command | Hold lines | Exit |
|---|---|---|---|
| 1 | `npm ci` in renderer/bundle-viewer, started 13:48 UTC | acquired at once, then released | 0 |
| 2 | `npm ci` in frontends/shell | acquired at once, then released | 0 |
| 3 | `npm run build` in frontends/shell | 3 MACHINE_WAITING lines (held by another pid since 13:52:29Z), then acquired, then released; "built in 8.32s" | 0 |
| 4a | `npx vitest run src/residency/candidateArmSession.leadsAB.probe.test.tsx`, started about 13:57 UTC | 2 MACHINE_WAITING lines (held since 13:56:23Z), then acquired and released | 1 (2 failed, 2 passed; Duration 9.09s) |
| 4b | the same, after correction round 1 | 1 MACHINE_WAITING line (held since 13:58:24Z), then acquired and released | 0 (4 passed; Duration 12.23s) |
| 5 | `npx vitest run src/canvas/tileIngest.test.ts src/canvas/tileResidentSet.test.ts src/residency/candidateArmSession.realIngest.test.tsx` | acquired at once, then released | 0 |

The vitest "Start at" stamps in the logs read 14:58 and 14:59 on the runner's clock, which is not UTC. My `date -u` stamps: floors checked 13:45:51Z; step 6 at 14:00:25Z.

Step 5's last lines (t-06-sound.log):
```
 Test Files  3 passed (3)
      Tests  79 passed (79)
   Start at  15:00:11
   Duration  6.79s (transform 44%, environment 33%, import 19%, tests 3%)
rc=0
```

**Steps 1 and 6**
- Step 1: HEAD 5fb5612fe0f093d82725e4cde5b64c31dc4f302b; `git status --porcelain` empty; /c above floor, /d above floor.
- Step 6: HEAD 5fb5612fe0f093d82725e4cde5b64c31dc4f302b; porcelain was exactly `?? frontends/shell/src/residency/candidateArmSession.leadsAB.probe.test.tsx`; /c above floor, /d above floor. Floors were also checked before each heavy step and were above.
- Product files were not changed. `npm ci` and `npm run build` created only ignored artefacts.

**Choices I made where the brief left one**
- Failure terminal: `ProducerFailed` with detail `engine.stream_failed`, from the product's own tests (the product's refused read is a ProducerFailed).
- A1's batch is row 1, a duplicate of the first look's row, because the cap of 7 leaves no room for a new row. Row 2 is the "undelivered row", never sent.
- Failing tile: the first tile in drain order whose cell touches the row's box (4:4).
- Small camera change: a 0.1% shrink of the shown box, compensated for fit padding (see round 1). It is asserted to keep the same 140-tile cover.
- A3 re-answers the re-asked stream empty and prints that as a labelled follow-up line, not as a result.
- B1 owner: the first look (`INITIAL_TILE_KEY`), evicted as an unprotected reserved tile. The eviction is triggered by the protected tile's own second batch (new row 2 over the cap). The row-geometry caveat is under "What the probe does not show". B2 was not written.
- Probe lines are also appended to a file in TMP because the runner shows no console output of a passing test. The printed lines are unchanged.
- Stray command: one `rm -f /dev/null` I sent by mistake in a floor-check call got "Operation not permitted" from the OS. No file of mine was involved. It was not a hook or permission-check refusal.
- I read only the files named plus tileGrid.ts, tileGridConstants.ts, limits.ts, transport.ts, codec.ts, debounce.ts, and parts of WorkingCanvas.tsx and the manager, to build the harness.

REPORT PATH: state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md

No call was refused.

# Part two: lead C, and lead B with true geometry

LEAD C PROBED: run exit 0, correction rounds 0; C1: tile in view lost its delivered rows yes, complete sentence with rows missing yes; C2 control the tile in view kept its row, sentence complete, nothing missing; C3 settles as partial ("some areas were not loaded"), rows 2 and 3 missing; C4: asked for again no, complete with rows missing yes; B1g: complete sentence with a row missing that lies in the view yes; porcelain two files yes; floors held yes

This report covers the second part only (lead C and B1g); it is meant to be filed with my A/B report. I observe myself running as Sonnet 5.5 (claude-sonnet-5-5). No model override and no context handoff. No usage figures at hand.

Four failure classes for this harness:
- Interface: the real `startCandidateArmSession`, `TileViewportStreamManager`, `WorkingCanvas` (only deck's `Deck` replaced), decode, `ingestTileBatch` and `TileResidentSet`. The camera change goes through the canvas's `fitToBbox` and the session's own 120 ms debounce. `clearTile` and `evictTile` are never called by the test. Kernel boundary, data plane, session log and residency instrument are mocked. It is not the app.
- Result claims: every claim below points to D:/wt-data/leads-ab-1222/logs/t-07-leadc.log (the run) or D:/wt-data/leads-ab-1222/tmp/leadc-lines.txt (the LEADS lines). Both exist.
- Operator-facing lines: the status words come from `residencyStatusText` at this commit (5fb5612fe0f093d82725e4cde5b64c31dc4f302b).
- Reaching the assertion: the cases assert no outcome. The setup assertions ran: first-look row resident, grid frame established; A and T are in the first plan's cover; the shared row covers A and T only; the view covers T only; A's and T's streams were in flight; the shown view after the camera change covers T only. All cases printed END.

**Setup common to all cases** (symbols in the file)
- `openRig`: first look delivers row 1, which fills (0..1, 0..1); it completes and plans the shown view. The grid frame is origin -0.5, cell 0.125, medium level.
- `rowsIpc`: my own builder. Each row is one 4-vertex polygon filling a box I choose, so rows have true geometry.
- `makeScene`: A = tile 7:7, T = tile 7:8, neighbours across x = 0.5.
  - Row 2 ("shared") is a box straddling their edge.
  - Row 5 lies inside A only.
  - Rows 3, 4 and 6 lie inside T.
  - The view S lies inside T only (4:3, 0.12 wide).
- `planOneHoldingAandT`: `drain` with a `hold` predicate answers every other tile of plan 1 Completed with no batch and leaves A's and T's streams in flight (handles sh_t63 and sh_t64).
- `showExactly`: fits the box to measure the fit's padding, then fits it scaled so the shown box lands on S. Both fits come before the debounce, so there is one plan.
- Cap: 15 vertices (`MAX_RESIDENT_VERTICES` mocked to 15). Rows are 4 vertices, so three fit and a fourth does not. The C cases peak at 12 vertices (first look's row, shared row, T's row) and never reach 15. B1g's eviction needs 16 and does. I took 15 because it is the example you named and gives exactly that gap.
- Missing-row "box meets the shown view" is a closed box intersection against `shownViewportBbox` after the camera change.

**C1** (`runLeadC(shared=true, secondBatch=true)`): A delivers row 2; T's first batch is [2, 3]; `showExactly(S)` moves A out of view and keeps T in; T's next batch is row 4; T ends Completed.
```
LEADS|C1|A=7:7 T=7:8; the first look's row 1 is resident and owned by the first look
LEADS|C1|step 0, A and T in flight, nothing delivered: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 1, A delivered row 2: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 1b, T's first batch rows 2,3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2,3]; T 7:8 resident=true isTileComplete=true
LEADS|C1|step 2, camera change: cancel calls for handles [sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C1|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C1|step 3, T's next batch, row 4: in flight [7:8] manager.trackedTileCount=1; resident ids [1,4]; T 7:8 resident=true isTileComplete=true
LEADS|C1|step 4, T's Completed terminal (nothing trimmed): in flight [] manager.trackedTileCount=0; resident ids [1,4]; T 7:8 resident=true isTileComplete=true
LEADS|C1|event from T's terminal: {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C1|after the end: status line shows {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C1|after the end: last settled event {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C1|session.isFillComplete=true; resident ids [1,4]
LEADS|C1|ids T delivered in its first batch that are not resident: [2,3]
LEADS|C1|missing row 2: its box meets the shown view true
LEADS|C1|missing row 3: its box meets the shown view true
LEADS|C1|END
```
What it shows: lead C holds as read. Cancelling A cleared T too (T's resident state went to false while its stream stayed tracked); T's next batch made a fresh complete entry; the complete sentence shows with rows 2 and 3, both inside the shown view, missing.

**C2, the control** (`runLeadC(shared=false, secondBatch=true)`): A delivers row 5, which lies inside A only; T's first batch is [3].
```
LEADS|C2|A=7:7 T=7:8; the first look's row 1 is resident and owned by the first look
LEADS|C2|step 0, A and T in flight, nothing delivered: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C2|step 1, A delivered row 5: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,5]; T 7:8 resident=false isTileComplete=false
LEADS|C2|step 1b, T's first batch rows 3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,3,5]; T 7:8 resident=true isTileComplete=true
LEADS|C2|step 2, camera change: cancel calls for handles [sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C2|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8] manager.trackedTileCount=1; resident ids [1,3]; T 7:8 resident=true isTileComplete=true
LEADS|C2|step 3, T's next batch, row 4: in flight [7:8] manager.trackedTileCount=1; resident ids [1,3,4]; T 7:8 resident=true isTileComplete=true
LEADS|C2|step 4, T's Completed terminal (nothing trimmed): in flight [] manager.trackedTileCount=0; resident ids [1,3,4]; T 7:8 resident=true isTileComplete=true
LEADS|C2|event from T's terminal: {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|C2|after the end: status line shows {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|C2|after the end: last settled event {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|C2|session.isFillComplete=true; resident ids [1,3,4]
LEADS|C2|ids T delivered in its first batch that are not resident: []
LEADS|C2|END
```
What it shows: without a shared row only A's own row is cleared (row 5, outside the view) and T keeps its row, so the control reads complete with nothing missing.

**C3** (`runLeadC(shared=true, secondBatch=false)`): as C1, T sends no further batch before it completes.
```
LEADS|C3|A=7:7 T=7:8; the first look's row 1 is resident and owned by the first look
LEADS|C3|step 0, A and T in flight, nothing delivered: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C3|step 1, A delivered row 2: in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2]; T 7:8 resident=false isTileComplete=false
LEADS|C3|step 1b, T's first batch rows 2,3 (untrimmed): in flight [7:7,7:8] manager.trackedTileCount=2; resident ids [1,2,3]; T 7:8 resident=true isTileComplete=true
LEADS|C3|step 2, camera change: cancel calls for handles [sh_t63] (A's handle is sh_t63, T's is sh_t64); shown view covers [7:8]
LEADS|C3|step 2, after the camera change (A cancelled and cleared by onTileSuperseded): in flight [7:8] manager.trackedTileCount=1; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C3|step 3, T sends no further batch
LEADS|C3|step 4, T's Completed terminal (nothing trimmed): in flight [] manager.trackedTileCount=0; resident ids [1]; T 7:8 resident=false isTileComplete=false
LEADS|C3|event from T's terminal: {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial"} words="Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
LEADS|C3|after the end: status line shows {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial"} words="Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
LEADS|C3|after the end: last settled event {"kind":"candidate-within-budget","residentFeatureCount":1,"settled":"partial"} words="Filling has finished for this view — some areas were not loaded; pan or zoom to load them."
LEADS|C3|session.isFillComplete=false; resident ids [1]; the above line is followed by the ids lines below
LEADS|C3|ids T delivered in its first batch that are not resident: [2,3]
LEADS|C3|missing row 2: its box meets the shown view true
LEADS|C3|missing row 3: its box meets the shown view true
LEADS|C3|END
```
Correction to the fence above: the line "session.isFillComplete=false; resident ids [1]; the above line is followed by the ids lines below" is my transcription error; the file's line, as written to the log, reads `LEADS|C3|session.isFillComplete=false; resident ids [1]`. Everything else is verbatim from leadc-lines.txt.

What it shows: with no later batch T is not resident after its Completed terminal (`markTileComplete` is a no-op for an absent tile), so the line settles as partial and does not claim completeness, as read.

**C4** (C1 followed by `showExactly(shrunk(view, 0.999))`, asserted to keep covering [7:8]): its C1-part lines are the same as C1's except for the label and are omitted; the lines specific to C4 are:
```
LEADS|C4|the small camera change keeps the covering tiles [7:8]
LEADS|C4|T is asked for again: no (queries for it 1 -> 1); streams started by the plan: 0
LEADS|C4|event after the small change: {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C4|after the small change: status line shows {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C4|after the small change: last settled event {"kind":"candidate-within-budget","residentFeatureCount":2,"settled":"complete"} words="Showing all features in view. 2 features loaded, including any outside the view."
LEADS|C4|T isTileComplete=true; session.isFillComplete=true; resident ids [1,4]
LEADS|C4|missing row 2: its box meets the shown view true
LEADS|C4|missing row 3: its box meets the shown view true
LEADS|C4|END
```
What it shows: T is not asked again after the next camera change, the complete sentence stands, and rows 2 and 3 stay missing in the view. The state is not self-healing on a small pan.

**B1g** (lead B with true geometry). Setup: plan 1 holds A and T in flight; A delivers the shared row 2 and completes; `showExactly(S)` moves A out of view and T stays (A is not cancelled, since it is no longer in flight); T's batch 1 is [2] (held by A, so suppressed); T's batch 2 is rows [3, 4] (8 vertices; 8 + 8 = 16 > 15 goes through the budget path); T completes. The first look (row 1 at (0..1, 0..1)) is not the owner of row 2 and is not evicted: its extent meets the view, so it is protected.
```
LEADS|B1g|A=7:7 T=7:8; row 2 lies across their edge; the first look's row 1 lies at (0..1, 0..1) and owns nothing of the shared row
LEADS|B1g|after A delivered the shared row and completed: T 7:8 resident=false complete=false partial-mark=false; A 7:7 resident=true; first look resident=true; resident ids [1,2]; vertices 8
LEADS|B1g|camera change: shown view covers [7:8]; cancel calls []; T still in flight 7:8
LEADS|B1g|after the camera change: T 7:8 resident=false complete=false partial-mark=false; A 7:7 resident=true; first look resident=true; resident ids [1,2]; vertices 8
LEADS|B1g|after T's batch of the shared row (held by A, suppressed): T 7:8 resident=true complete=true partial-mark=false; A 7:7 resident=true; first look resident=true; resident ids [1,2]; vertices 8
LEADS|B1g|after T's batch of two new rows (4 + 4 + 8 > 15, so the budget path runs): T 7:8 resident=true complete=false partial-mark=true; A 7:7 resident=false; first look resident=true; resident ids [1,3,4]; vertices 12
LEADS|B1g|after T's Completed terminal (nothing trimmed): T 7:8 resident=true complete=true partial-mark=false; A 7:7 resident=false; first look resident=true; resident ids [1,3,4]; vertices 12
LEADS|B1g|event from T's terminal: {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|B1g|after the end: status line shows {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|B1g|after the end: last settled event {"kind":"candidate-within-budget","residentFeatureCount":3,"settled":"complete"} words="Showing all features in view. 3 features loaded, including any outside the view."
LEADS|B1g|session.isFillComplete=true; resident ids [1,3,4]; the shared row 2 resident=false
LEADS|B1g|missing row 2: its box meets the shown view true; its box {"xmin":0.4625,"xmax":0.5375,"ymin":0.4125,"ymax":0.4375}; the shown view {"xmin":0.5025,"ymin":0.39249999999999996,"xmax":0.6225,"ymax":0.48250000000000004}
LEADS|B1g|END
```
What it shows: the caveat from my first report is closed. With true geometry, the budget eviction set T's partial mark, T's own Completed terminal cleared it, and the complete sentence shows while row 2, whose box overlaps the shown view, is not resident. The first look stayed resident and was not the owner. Nothing in the harness stood in the way.

**What an ordinary person would do to meet it (a reading, not tested)**
- Lead C: pan or zoom so that a neighbouring tile leaves the view while the tile in view is still downloading, on data with features that cross tile edges. The viewer then sees "Showing all features in view" with features missing from the middle of the tile in view. A further small pan (C4) does not bring them back. Only a pan that makes T leave and re-enter, or a refetch, would. That last is my reading; I did not test it.
- B1g: the same sentence, reached under memory pressure, without any pan that cancels a stream.

**What the probe does not show**
- One jsdom process, a fake `Deck`, a 15-vertex cap, hand-scripted streams, no real engine, data plane, WebGL or timing. One run per case; no frequency claim.
- The cancel of A is made by the manager's own `onCameraChange`, but the harness stands in for the stream layer: it sends A nothing after the cancel and never delivers a Cancelled terminal for it. Whether a late terminal or late batch for A would change the picture is not shown.
- Row geometry is the probe's: boxes chosen to straddle the A/T edge. Whether the engine returns a straddling row in both neighbours' queries, and in this order, is by the architect's reading and the product's duplicate-row design, not shown here.
- C and B1g use the first look's row at (0..1, 0..1) as a protected tile; with a different first-look extent the eviction picture could differ.

**Test file**
Path: D:/wt/leads-ab-1222/frontends/shell/src/residency/candidateArmSession.leadC.probe.test.tsx (untracked). Bytes 26887; sha256 98a3ba0b873a8b63517dfb71e79f6dcc2b0eb65b5f62118f8f5d1c504a7c8ca4 (of the file as it is on disk). The file's second header line, the copyright line, is left out of the fence below; the SPDX line stays. The file did not change after being written.
```tsx
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * A probe, not a test of a rule: it prints facts beginning LEADS|<case>| and asserts nothing about the outcome. Its setup steps assert only that they did what they were meant to do.
 * Same harness as `candidateArmSession.leadsAB.probe.test.tsx` (the real session, stream manager, canvas, decode, ingest and resident set in one process; only deck's `Deck`, the kernel's
 * boundary, the session log and the residency instrument replaced), with true row geometry: each row is a 4-vertex polygon filling a box the case chooses (`rowsIpc`), not the fixed (0..1, 0..1) of `attributeBatchIpc`.
 * `MAX_RESIDENT_VERTICES` is 15 here: rows are 4 vertices, so three rows fit and a fourth does not. The C cases hold at most three rows at once (the first look's row, the shared row, one row of T: 12 vertices), so they never reach it;
 * B1g's eviction needs 16 and does.
 * Lead C: a tile A is superseded out of view while a tile T that shares a row with it is still streaming in view; `clearTile` evicts T too, the manager still tracks T, and T's later Completed terminal reads complete.
 * B1g: lead B again with the missing row inside the shown view.
 */

import { appendFileSync } from "node:fs";
import { Field, FixedSizeList, Float64, List, Table, tableToIPC, Uint64, vectorFromArray } from "apache-arrow";
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@deck.gl/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@deck.gl/core")>();
  class FakeDeck {
    props: Record<string, unknown>;
    constructor(props: Record<string, unknown>) {
      this.props = { ...props };
    }
    setProps(props: Record<string, unknown>): void {
      Object.assign(this.props, props);
    }
    pickObject(): unknown {
      return null;
    }
    finalize(): void {}
  }
  return { ...actual, Deck: FakeDeck };
});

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

vi.mock("../instrument/residencyInstrument", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../instrument/residencyInstrument")>();
  return {
    ...actual,
    recordResidencyStreamIssued: vi.fn(),
    recordResidencyTileRequested: vi.fn(),
    recordResidencyStreamEnded: vi.fn(),
    recordResidencyBatchArrived: vi.fn(),
  };
});

const logSessionEventMock = vi.hoisted(() => vi.fn());
vi.mock("../diagnostics/log", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../diagnostics/log")>();
  return { ...actual, logSessionEvent: logSessionEventMock };
});

vi.mock("../canvas/limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/limits")>();
  return { ...actual, MAX_RESIDENT_VERTICES: 15 };
});

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_POLYGON, EXPECTED_FRAME } from "../canvas/decodeBatch";
import { cellSizeForLevel, tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import type { TileGridFrame } from "../canvas/tileGrid";
import { INITIAL_TILE_KEY } from "../canvas/tileGridConstants";
import type { TileGridLevel } from "../canvas/tileGridConstants";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { decodeHexF64 } from "../skp/codec";
import type { StreamSink } from "../streaming/transport";
import { DEFAULT_STYLE_STATE } from "../style/document";
import { startCandidateArmSession } from "./candidateArmSession";
import type { CandidateArmSession } from "./candidateArmSession";
import { __resetResidencyArmForTests, setResidencyArm } from "./residencyArm";
import { nextResidencyStatus, residencyStatusText } from "./residencyStatus";
import type { ResidencyStatus, ResidencyStatusEvent } from "./residencyStatus";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const COMPLETED: Parameters<StreamSink["onTerminal"]>[0] = { kind: "Completed", detail: "" };

/** The first look's row: id 1, filling (0..1, 0..1). It anchors the grid frame (origin -0.5, 8 cells of 0.125 across the medium level's 16 cells over 2 units). */
const FIRST_LOOK_BOX: AuthoritativeBbox = { xmin: 0, ymin: 0, xmax: 1, ymax: 1 };

const fsl = new FixedSizeList(2, new Field("xy", new Float64(), false));
const polygonType = new List(new Field("rings", new List(new Field("vertices", fsl, false)), false));

interface RowSpec {
  id: bigint;
  box: AuthoritativeBbox;
}

/** The engine's envelope shape as `attributeBatchIpc` writes it, with each row's own box: one ring of 4 vertices per row. */
function rowsIpc(rows: RowSpec[]): Uint8Array {
  const rings = rows.map(({ box }) => [[[box.xmin, box.ymin], [box.xmax, box.ymin], [box.xmax, box.ymax], [box.xmin, box.ymin]] as Array<[number, number]>]);
  const table = new Table({
    id: vectorFromArray(rows.map((r) => r.id), new Uint64()),
    geometry: vectorFromArray(rings, polygonType),
  });
  table.schema.metadata.set("frame", EXPECTED_FRAME);
  table.schema.metadata.set("geometry_encoding", ENCODING_POLYGON);
  table.schema.metadata.set("attribute_columns", JSON.stringify([]));
  return tableToIPC(table, "stream");
}

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { configurable: true, get: () => 400 });
  Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { configurable: true, get: () => 300 });
  __resetResidencyArmForTests();
  setResidencyArm("candidate");
  logSessionEventMock.mockReset();
  cancelMock.mockReset().mockResolvedValue({ state: "requested" });
  dataPlaneAttachMock.mockReset().mockResolvedValue({ url: "ws://127.0.0.1:1/stream", subprotocols: ["spatial-dp.v0", "tok.x"] });
  startStreamMock.mockReset().mockReturnValue({ cancel: vi.fn(), stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function settle(): Promise<void> {
  await act(async () => {
    for (let i = 0; i < 50; i++) await Promise.resolve();
  });
}

function out(testCase: string, line: string): void {
  const text = `LEADS|${testCase}|${line}`;
  console.log(text);
  // The runner shows no console output of a passing test, so each line is also appended to a file in the run's TMP folder.
  appendFileSync(`${process.env.TMP ?? "."}/leadc-lines.txt`, `${text}\n`);
}

function textOf(event: ResidencyStatusEvent): string {
  const status = nextResidencyStatus(event, null);
  return status === null ? "(clears the status line)" : residencyStatusText(status);
}

function describeEvent(event: ResidencyStatusEvent): string {
  return `${JSON.stringify(event)} words="${textOf(event)}"`;
}

function shownStatus(events: ResidencyStatusEvent[]): ResidencyStatus | null {
  let current: ResidencyStatus | null = null;
  for (const event of events) current = nextResidencyStatus(event, current);
  return current;
}

function lastSettledEvent(events: ResidencyStatusEvent[]): ResidencyStatusEvent | null {
  for (let i = events.length - 1; i >= 0; i--) {
    const event = events[i];
    if ((event.kind === "candidate-within-budget" || event.kind === "candidate-over-budget") && event.settled !== undefined) return event;
  }
  return null;
}

function printStatus(testCase: string, label: string, events: ResidencyStatusEvent[]): void {
  const shown = shownStatus(events);
  out(testCase, `${label}: status line shows ${shown === null ? "nothing" : `${JSON.stringify(shown)} words="${residencyStatusText(shown)}"`}`);
  const settled = lastSettledEvent(events);
  out(testCase, `${label}: last settled event ${settled === null ? "none" : describeEvent(settled)}`);
}

const meets = (a: AuthoritativeBbox, b: AuthoritativeBbox): boolean => a.xmin <= b.xmax && b.xmin <= a.xmax && a.ymin <= b.ymax && b.ymin <= a.ymax;

function shrunk(box: AuthoritativeBbox, factor: number): AuthoritativeBbox {
  const cx = (box.xmin + box.xmax) / 2;
  const cy = (box.ymin + box.ymax) / 2;
  const hx = ((box.xmax - box.xmin) / 2) * factor;
  const hy = ((box.ymax - box.ymin) / 2) * factor;
  return { xmin: cx - hx, ymin: cy - hy, xmax: cx + hx, ymax: cy + hy };
}

interface Rig {
  canvas: () => WorkingCanvasHandle;
  session: CandidateArmSession;
  events: ResidencyStatusEvent[];
  frame: TileGridFrame;
  level: TileGridLevel;
  sinkFor: (handle: string) => StreamSink;
  tileKeyOf: (handle: string) => string;
  outstanding: () => string[];
  handleFor: (tileKey: string) => string | undefined;
  markAnswered: (handle: string) => void;
  drain: (answer: (handle: string, tileKey: string) => void, hold?: (tileKey: string) => boolean) => Promise<void>;
  showExactly: (view: AuthoritativeBbox) => Promise<void>;
  queriesFor: (tileKey: string) => number;
  residentIdSet: () => Set<bigint>;
  residentIds: () => string;
}

/** The real session on the real canvas; the first look delivers row 1 (4 vertices) and completes, which plans the shown view. */
async function openRig(): Promise<Rig> {
  const ref = createRef<WorkingCanvasHandle>();
  const holder: { session: CandidateArmSession | null } = { session: null };
  const props = {
    dataset: "d1",
    geometryColumn: "geometry",
    geometryEncoding: ENCODING_POLYGON,
    projection: null,
    crsUnit: "metre",
    onHover: vi.fn(),
    onCanvasRefusal: vi.fn(),
    onResidentCeilingExceeded: vi.fn(),
    onViewportChanged: (bbox: AuthoritativeBbox) => holder.session?.onViewportChanged(bbox),
    onViewportWithinLastQuery: vi.fn(),
    onViewShown: vi.fn(),
    style: DEFAULT_STYLE_STATE,
  } as unknown as WorkingCanvasProps;
  act(() => root.render(<WorkingCanvas ref={ref} {...props} />));

  const events: ResidencyStatusEvent[] = [];
  const session = startCandidateArmSession({
    dataset: "d1",
    crsUnit: "metre",
    canvas: ref.current!,
    columns: null,
    onResidencyStatusChange: (event) => {
      events.push(event);
    },
    applyScanEvent: () => {},
  });
  holder.session = session;

  const tileQueryBox = new Map<string, unknown>();
  viewportQueryMock.mockReset().mockImplementation((_dataset: string, bbox: unknown) => {
    if (bbox === null) return Promise.resolve({ stream: "sh_first" });
    const stream = `sh_t${tileQueryBox.size + 1}`;
    tileQueryBox.set(stream, bbox);
    return Promise.resolve({ stream });
  });
  const sinkFor = (handle: string): StreamSink => {
    const call = startStreamMock.mock.calls.find((c) => c[0].ticketHandle === handle);
    if (!call) throw new Error(`no stream started for ${handle}`);
    return call[0].sink as StreamSink;
  };

  await act(async () => {
    await session.reissueUnrestricted(null, null);
  });
  act(() => {
    sinkFor("sh_first").onBatch(rowsIpc([{ id: 1n, box: FIRST_LOOK_BOX }]), true);
  });
  expect(ref.current!.getResidentCounts().totalResidentVertices, "setup: the first look's row is resident, 4 vertices").toBe(4);
  act(() => {
    sinkFor("sh_first").onTerminal(COMPLETED);
  });
  const frame = session.manager.gridFrame;
  expect(frame, "setup: the first look established the grid frame").not.toBeNull();
  const level = session.manager.activeLevel;
  const cell = cellSizeForLevel(frame!, level);

  const tileKeyOf = (handle: string): string => {
    const wire = tileQueryBox.get(handle) as { xmin: string; ymin: string };
    const col = Math.round((decodeHexF64(wire.xmin) - frame!.originX) / cell);
    const row = Math.round((decodeHexF64(wire.ymin) - frame!.originY) / cell);
    return tileKeyToString({ row, col });
  };
  const answered = new Set<string>(["sh_first"]);
  const outstanding = (): string[] => startStreamMock.mock.calls.map((c) => c[0].ticketHandle as string).filter((handle) => !answered.has(handle));
  const handleFor = (tileKey: string): string | undefined => outstanding().find((handle) => tileKeyOf(handle) === tileKey);
  const markAnswered = (handle: string): void => {
    answered.add(handle);
  };
  /** Answers every outstanding stream through `answer`, except those of tiles `hold` names, which stay in flight. Ends when only held streams are outstanding. */
  const drain = async (answer: (handle: string, tileKey: string) => void, hold: (tileKey: string) => boolean = () => false): Promise<void> => {
    let drained = false;
    for (let round = 0; round < 3000 && !drained; round++) {
      await settle();
      const open = outstanding().filter((handle) => !hold(tileKeyOf(handle)));
      if (open.length === 0) drained = true;
      for (const handle of open) {
        answered.add(handle);
        act(() => {
          answer(handle, tileKeyOf(handle));
        });
      }
    }
    await settle();
    expect(drained, "setup: the drive ended with no unheld tile query outstanding").toBe(true);
  };
  // A fit pads the box it is given. The box is fitted as it is to measure the padding, then fitted again scaled so that the shown box lands on `view`. Both fits come before the debounce runs: one plan, for the last box.
  const showExactly = async (view: AuthoritativeBbox): Promise<void> => {
    act(() => {
      ref.current!.fitToBbox!(view);
    });
    const padded = ref.current!.shownViewportBbox!()!;
    const pad = (padded.xmax - padded.xmin) / (view.xmax - view.xmin);
    act(() => {
      ref.current!.fitToBbox!(shrunk(view, 1 / pad));
    });
    // The session's own debounce (120 ms, a real timer) runs the plan.
    await act(async () => {
      await new Promise<void>((resolve) => setTimeout(resolve, 350));
    });
    await settle();
  };
  const queriesFor = (tileKey: string): number => [...tileQueryBox.keys()].filter((handle) => tileKeyOf(handle) === tileKey).length;
  const residentIdSet = (): Set<bigint> => new Set(ref.current!.residentIdsStreamedUnder(() => true));
  const residentIds = (): string => `[${[...residentIdSet()].map((id) => id.toString()).sort().join(",")}]`;
  return { canvas: () => ref.current!, session, events, frame: frame!, level, sinkFor, tileKeyOf, outstanding, handleFor, markAnswered, drain, showExactly, queriesFor, residentIdSet, residentIds };
}

/** The geometry every case shares. A and T are neighbours in one row of the grid; the shared row lies across their edge; the view S lies inside T only. */
interface Scene {
  aKey: string;
  tKey: string;
  shared: RowSpec; // id 2, across the edge of A and T
  aOnly: RowSpec; // id 5, inside A only
  tFirst: RowSpec; // id 3, inside T
  tSecond: RowSpec; // id 4, inside T
  tThird: RowSpec; // id 6, inside T
  view: AuthoritativeBbox;
}

function makeScene(rig: Rig): Scene {
  const a = { row: 7, col: 7 };
  const t = { row: 7, col: 8 };
  const aBox = tileBbox(rig.frame, rig.level, a);
  const tBox = tileBbox(rig.frame, rig.level, t);
  const c = tBox.xmax - tBox.xmin;
  const edge = tBox.xmin;
  const y0 = aBox.ymin;
  const box = (x0: number, x1: number): AuthoritativeBbox => ({ xmin: edge + x0 * c, xmax: edge + x1 * c, ymin: y0 + 0.3 * c, ymax: y0 + 0.5 * c });
  const scene: Scene = {
    aKey: tileKeyToString(a),
    tKey: tileKeyToString(t),
    shared: { id: 2n, box: box(-0.3, 0.3) },
    aOnly: { id: 5n, box: box(-0.7, -0.5) },
    tFirst: { id: 3n, box: box(0.4, 0.6) },
    tSecond: { id: 4n, box: box(0.65, 0.85) },
    tThird: { id: 6n, box: box(0.1, 0.3) },
    view: { xmin: edge + 0.02 * c, xmax: edge + 0.98 * c, ymin: y0 + 0.14 * c, ymax: y0 + 0.86 * c },
  };
  // Setup: both tiles touch the first look's box (so the first plan covers them), the shared row touches both, and the view touches T only.
  const coverOf = (b: AuthoritativeBbox): string[] => tilesCoveringBbox(rig.frame, rig.level, b).map(tileKeyToString);
  expect(coverOf(FIRST_LOOK_BOX), "setup: A and T are in the first plan's cover").toEqual(expect.arrayContaining([scene.aKey, scene.tKey]));
  expect(coverOf(scene.shared.box).sort(), "setup: the shared row lies across A and T and nothing else").toEqual([scene.aKey, scene.tKey].sort());
  expect(coverOf(scene.view), "setup: the view covers T only").toEqual([scene.tKey]);
  return scene;
}

/** Plan 1 with A and T left in flight: every other tile of the first plan completes with no batch. */
async function planOneHoldingAandT(rig: Rig, scene: Scene): Promise<{ hA: string; hT: string }> {
  await rig.drain((handle) => rig.sinkFor(handle).onTerminal(COMPLETED), (key) => key === scene.aKey || key === scene.tKey);
  const hA = rig.handleFor(scene.aKey);
  const hT = rig.handleFor(scene.tKey);
  expect(hA, "setup: A's stream is in flight").toBeDefined();
  expect(hT, "setup: T's stream is in flight").toBeDefined();
  return { hA: hA!, hT: hT! };
}

function cancelledHandles(): string[] {
  return cancelMock.mock.calls.map((c) => String(c[0]));
}

function describeIds(ids: RowSpec[]): string {
  return ids.map((r) => r.id.toString()).join(",");
}

/** The six steps of lead C. `shared`: whether T's first batch carries the row A delivered. `secondBatch`: whether T sends a batch after the camera change. */
async function runLeadC(C: string, rig: Rig, shared: boolean, secondBatch: boolean): Promise<{ scene: Scene; tFirstIds: RowSpec[] }> {
  const scene = makeScene(rig);
  const { hA, hT } = await planOneHoldingAandT(rig, scene);
  const inFlight = (): string => `[${rig.outstanding().map((h) => rig.tileKeyOf(h)).join(",")}] manager.trackedTileCount=${rig.session.manager.trackedTileCount}`;
  const tState = (): string => {
    const resident = rig.canvas().isTileResidentInCandidateSet(scene.tKey);
    return `T ${scene.tKey} resident=${resident} isTileComplete=${rig.canvas().isTileCompleteInCandidateSet(scene.tKey)}`;
  };
  const step = (label: string): void => {
    out(C, `${label}: in flight ${inFlight()}; resident ids ${rig.residentIds()}; ${tState()}`);
  };
  out(C, `A=${scene.aKey} T=${scene.tKey}; the first look's row 1 is resident and owned by the first look`);
  step("step 0, A and T in flight, nothing delivered");

  // Step 1: A delivers its row first (the shared row, or in the control a row inside A only).
  const aRow = shared ? scene.shared : scene.aOnly;
  act(() => {
    rig.sinkFor(hA).onBatch(rowsIpc([aRow]), true);
  });
  step(`step 1, A delivered row ${aRow.id}`);

  // Step 1b: T's first batch gives the shared row up as a duplicate (if shared) and delivers a row of its own.
  const tFirstRows = shared ? [scene.shared, scene.tFirst] : [scene.tFirst];
  act(() => {
    rig.sinkFor(hT).onBatch(rowsIpc(tFirstRows), true);
  });
  step(`step 1b, T's first batch rows ${describeIds(tFirstRows)} (untrimmed)`);

  // Step 2: the view moves so A is out of it and T is in it; the session's debounce plans; onCameraChange cancels A.
  const eventsBefore = rig.events.length;
  await rig.showExactly(scene.view);
  const shown = rig.canvas().shownViewportBbox!()!;
  const shownCover = tilesCoveringBbox(rig.frame, rig.level, shown).map(tileKeyToString);
  expect(shownCover, "setup: after the camera change the shown view covers T and not A").toEqual([scene.tKey]);
  out(C, `step 2, camera change: cancel calls for handles [${cancelledHandles().join(",")}] (A's handle is ${hA}, T's is ${hT}); shown view covers [${shownCover.join(",")}]`);
  rig.markAnswered(hA); // A's stream is cancelled; the harness sends it nothing more
  step("step 2, after the camera change (A cancelled and cleared by onTileSuperseded)");
  for (const event of rig.events.slice(eventsBefore)) out(C, `event from the camera change: ${describeEvent(event)}`);

  // Step 3 and 4: T's next batch (a fresh entry), then its Completed terminal.
  if (secondBatch) {
    act(() => {
      rig.sinkFor(hT).onBatch(rowsIpc([scene.tSecond]), true);
    });
    step(`step 3, T's next batch, row ${scene.tSecond.id}`);
  } else {
    out(C, "step 3, T sends no further batch");
  }
  const eventsAtEnd = rig.events.length;
  act(() => {
    rig.sinkFor(hT).onTerminal(COMPLETED);
  });
  rig.markAnswered(hT);
  step("step 4, T's Completed terminal (nothing trimmed)");
  for (const event of rig.events.slice(eventsAtEnd)) out(C, `event from T's terminal: ${describeEvent(event)}`);
  await settle();

  printStatus(C, "after the end", rig.events);
  out(C, `session.isFillComplete=${rig.session.isFillComplete()}; resident ids ${rig.residentIds()}`);
  const resident = rig.residentIdSet();
  const missing = tFirstRows.filter((r) => !resident.has(r.id));
  out(C, `ids T delivered in its first batch that are not resident: [${missing.map((r) => r.id.toString()).join(",")}]`);
  for (const r of missing) out(C, `missing row ${r.id}: its box meets the shown view ${meets(r.box, shown)}`);
  return { scene, tFirstIds: tFirstRows };
}

describe("lead C and B1g probe", () => {
  it("C1: A is superseded out of view while T, which shares a row with it, still streams in view", async () => {
    const rig = await openRig();
    await runLeadC("C1", rig, true, true);
    out("C1", "END");
  }, 120000);

  it("C2: the control, no row is shared between A and T", async () => {
    const rig = await openRig();
    await runLeadC("C2", rig, false, true);
    out("C2", "END");
  }, 120000);

  it("C3: as C1, T sends no further batch before it completes", async () => {
    const rig = await openRig();
    await runLeadC("C3", rig, true, false);
    out("C3", "END");
  }, 120000);

  it("C4: after C1, one more small camera change keeping T in view", async () => {
    const C = "C4";
    const rig = await openRig();
    const { scene } = await runLeadC(C, rig, true, true);
    const queriesBefore = rig.queriesFor(scene.tKey);
    const streamsBefore = startStreamMock.mock.calls.length;
    const eventsBefore = rig.events.length;
    await rig.showExactly(shrunk(scene.view, 0.999));
    const shown = rig.canvas().shownViewportBbox!()!;
    const shownCover = tilesCoveringBbox(rig.frame, rig.level, shown).map(tileKeyToString);
    expect(shownCover, "setup: the small change keeps T in view and A out").toEqual([scene.tKey]);
    out(C, `the small camera change keeps the covering tiles [${shownCover.join(",")}]`);
    out(C, `T is asked for again: ${rig.queriesFor(scene.tKey) > queriesBefore ? "yes" : "no"} (queries for it ${queriesBefore} -> ${rig.queriesFor(scene.tKey)}); streams started by the plan: ${startStreamMock.mock.calls.length - streamsBefore}`);
    for (const event of rig.events.slice(eventsBefore)) out(C, `event after the small change: ${describeEvent(event)}`);
    printStatus(C, "after the small change", rig.events);
    const resident = rig.residentIdSet();
    out(C, `T isTileComplete=${rig.canvas().isTileCompleteInCandidateSet(scene.tKey)}; session.isFillComplete=${rig.session.isFillComplete()}; resident ids ${rig.residentIds()}`);
    for (const r of [scene.shared, scene.tFirst]) {
      if (!resident.has(r.id)) out(C, `missing row ${r.id}: its box meets the shown view ${meets(r.box, shown)}`);
    }
    out(C, "END");
  }, 120000);

  it("B1g: lead B with true geometry, the missing row inside the shown view", async () => {
    const C = "B1g";
    const rig = await openRig();
    const scene = makeScene(rig);
    const { hA, hT } = await planOneHoldingAandT(rig, scene);
    const tState = (label: string): void => {
      const resident = rig.canvas().isTileResidentInCandidateSet(scene.tKey);
      const complete = rig.canvas().isTileCompleteInCandidateSet(scene.tKey);
      out(
        C,
        `${label}: T ${scene.tKey} resident=${resident} complete=${complete} partial-mark=${resident && !complete}; A ${scene.aKey} resident=${rig.canvas().isTileResidentInCandidateSet(scene.aKey)}; first look resident=${rig.canvas().isTileResidentInCandidateSet(INITIAL_TILE_KEY)}; resident ids ${rig.residentIds()}; vertices ${rig.canvas().getResidentCounts().totalResidentVertices}`
      );
    };
    out(C, `A=${scene.aKey} T=${scene.tKey}; row 2 lies across their edge; the first look's row 1 lies at (0..1, 0..1) and owns nothing of the shared row`);
    // A delivers the shared row and completes.
    act(() => {
      rig.sinkFor(hA).onBatch(rowsIpc([scene.shared]), true);
    });
    act(() => {
      rig.sinkFor(hA).onTerminal(COMPLETED);
    });
    rig.markAnswered(hA);
    tState("after A delivered the shared row and completed");
    // The view moves: A out, T in. T's stream is still in flight.
    await rig.showExactly(scene.view);
    const shown = rig.canvas().shownViewportBbox!()!;
    const shownCover = tilesCoveringBbox(rig.frame, rig.level, shown).map(tileKeyToString);
    expect(shownCover, "setup: the shown view covers T and not A").toEqual([scene.tKey]);
    out(C, `camera change: shown view covers [${shownCover.join(",")}]; cancel calls [${cancelledHandles().join(",")}]; T still in flight ${rig.outstanding().map((h) => rig.tileKeyOf(h)).join(",")}`);
    tState("after the camera change");
    // T gives the shared row up to A.
    act(() => {
      rig.sinkFor(hT).onBatch(rowsIpc([scene.shared]), true);
    });
    tState("after T's batch of the shared row (held by A, suppressed)");
    // A new batch of T goes over the cap: 8 + 8 = 16 > 15.
    act(() => {
      rig.sinkFor(hT).onBatch(rowsIpc([scene.tFirst, scene.tSecond]), true);
    });
    tState("after T's batch of two new rows (4 + 4 + 8 > 15, so the budget path runs)");
    const eventsAtEnd = rig.events.length;
    act(() => {
      rig.sinkFor(hT).onTerminal(COMPLETED);
    });
    rig.markAnswered(hT);
    tState("after T's Completed terminal (nothing trimmed)");
    await settle();
    for (const event of rig.events.slice(eventsAtEnd)) out(C, `event from T's terminal: ${describeEvent(event)}`);
    printStatus(C, "after the end", rig.events);
    const resident = rig.residentIdSet();
    out(C, `session.isFillComplete=${rig.session.isFillComplete()}; resident ids ${rig.residentIds()}; the shared row 2 resident=${resident.has(2n)}`);
    out(C, `missing row 2: its box meets the shown view ${meets(scene.shared.box, shown)}; its box ${JSON.stringify(scene.shared.box)}; the shown view ${JSON.stringify(shown)}`);
    out(C, "END");
  }, 120000);
});
```

**Correction rounds:** 0. The first run passed (5 of 5). No `tsc` or build was run on this file (the brief said no build); vitest ran it.

**Heavy commands:** one only. The floor check ran first: /c above, /d above. A hold of the same shape as before (-Minutes 20 -MaxWaitMinutes 120, log m-07-hold.txt), then `npx vitest run src/residency/candidateArmSession.leadC.probe.test.tsx` in frontends/shell, log t-07-leadc.log. The hold was acquired at once (no MACHINE_WAITING line) and released. Exit 0; "Test Files 1 passed (1), Tests 5 passed (5), Duration 13.01s". My `date -u` stamps this part: first command 14:04:08Z, last 14:05:44Z.

**Steps 1 and 6 for this part**
- Before: HEAD 5fb5612fe0f093d82725e4cde5b64c31dc4f302b; porcelain showed only the first file.
- After: HEAD 5fb5612fe0f093d82725e4cde5b64c31dc4f302b; porcelain was exactly the two lines `?? frontends/shell/src/residency/candidateArmSession.leadC.probe.test.tsx` and `?? frontends/shell/src/residency/candidateArmSession.leadsAB.probe.test.tsx`; /c above floor, /d above floor.
- The first file is untouched (its sha256 3cb6669b9fd1459989eceb6cac0e1223b6d53c4500f9beffdda2468f105c67f9 was not re-hashed; only its porcelain line was checked).

**Choices where the brief left one**
- Cap 15, reason above.
- A = 7:7 and T = 7:8: neighbours in one grid row, so a row can straddle the shared edge; both touch the first look's box so plan 1 covers them.
- The first look's row 1 at (0..1, 0..1) is the one row of the first look. In B1g it is protected because its extent meets the view, so it was neither owner nor evicted, as you required.
- A and T are held in flight by a `hold` predicate in `drain`, not by answering them. All other plan-1 tiles complete with no batch.
- The camera change uses `showExactly`, which makes the shown box land on the chosen view S (inside T only), so that "A out, T in" is certain and the covering sets are asserted.
- C4's C1 steps print under the C4 label too, since C4 is C1 plus one more camera change.
- In B1g A is not cancelled at the camera change (it completed before the move, so it is no longer in flight; the line "cancel calls []" shows this). The eviction of A comes from the budget path alone, as you asked.
- I wrote my own `rowsIpc` instead of using `attributeBatchIpc`, since the latter fixes every single-row batch at (0..1, 0..1).
- One transcription slip in the C3 fence is named above; the log itself is clean.
- No call other than the planned reads, writes and the one hold was made.

REPORT PATH: state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: the tester's two hand-backs of 2026-12-22 in one file, as ADV-2026-12-22-07 item 3 asks for one report on all three leads. The headings "Part one" and "Part two" are the custodian's. Each part is whole as it arrived, without the two-space indent the message frame adds (39160 bytes, sha256 295f52dd7752de9522b0f8ec4ec6b46bcb2d81c5afce26a3dcd9f23f4d9b4166; 46415 bytes, sha256 f28b1550cc462dd65343a6ac425d248eb83e561a2d88b728336e225315270117), with this said of three places: the two test files were set in from the files on disk, each checked against the sha256 the report gives (the first has CR LF line ends on disk, which are LF here); the copyright line of the first is replaced by a bracketed line of the custodian's, and the tester left out that of the second; the fences of part two's cases were set in from the run's own lines, with the one slip in C3 that the tester names kept as it arrived. The run's lines are filed beside this report byte for byte: state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-run-lines-a-and-b.txt (sha256 7ea4a4fb232b3160b666dd8b06cfd4e1ca863e8cdaf3241804803b16be80d505); state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-run-lines-c-and-b-again.txt (sha256 fd9a06ee211fff2f961b500b086ce53a97afd311578b9ee21f6f1ec514b90887). The custodian checked that every printed line outside case C4 stands in the report, and hashed the first test file after the second run: unchanged. The custodian asked for case B1g with lead C, for the caveat part one names.
