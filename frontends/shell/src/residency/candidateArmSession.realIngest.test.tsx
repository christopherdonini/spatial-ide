// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * C-3's fix, the session's link (`governance/forms/frontends/C-3-FIX-THE-BUDGET-CHECK-COUNTS-WHAT-A-BATCH-WOULD-ADD-PREREGISTRATION.md` section 4.3): the REAL `startCandidateArmSession`
 * and `TileViewportStreamManager` drive the REAL `WorkingCanvas` (deck's `Deck` alone replaced, as `WorkingCanvas.wiring.test.tsx` mounts it), through the real decode,
 * `ingestTileBatch`, `TileResidentSet`, `planTileEviction`, `protectionSetFor` and `anyPartialInView`. Only the kernel's boundary, the session log and the residency instrument are mocked, with the mock set of
 * `candidateArmSession.refillKeepsView.test.ts`, and `MAX_RESIDENT_VERTICES` is lowered to 7 so that one covering tile's held row (4 vertices) would take the count
 * of a batch as decoded to 8. The property is the ingest's arithmetic and does not depend on the cap's size; the shipped cap is not driven. Not e2e.
 */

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

// The cap the real ingest compares against, lowered for this file only (both the canvas and the session read it from this module).
vi.mock("../canvas/limits", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../canvas/limits")>();
  return { ...actual, MAX_RESIDENT_VERTICES: 7 };
});

import WorkingCanvas from "../canvas/WorkingCanvas";
import type { WorkingCanvasHandle, WorkingCanvasProps } from "../canvas/WorkingCanvas";
import { ENCODING_POLYGON } from "../canvas/decodeBatch";
import { tileBbox, tileKeyToString, tilesCoveringBbox } from "../canvas/tileGrid";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { encodeHexF64 } from "../skp/codec";
import type { StreamSink } from "../streaming/transport";
import { DEFAULT_STYLE_STATE } from "../style/document";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import { startCandidateArmSession } from "./candidateArmSession";
import type { CandidateArmSessionDeps } from "./candidateArmSession";
import { __resetResidencyArmForTests, setResidencyArm } from "./residencyArm";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

/** The one row of the first look and of every covering tile's answer: id 1, one ring of 4 vertices, lying at (0..1, 0..1) (`attributeBatchIpc`'s `ring`). */
const ROW_BOX: AuthoritativeBbox = { xmin: 0, ymin: 0, xmax: 1, ymax: 1 };
const COMPLETED: Parameters<StreamSink["onTerminal"]>[0] = { kind: "Completed", detail: "" };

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

/** The microtasks a mint, an attach and a start take, inside `act` so the canvas's own state settles. */
async function settle(): Promise<void> {
  await act(async () => {
    for (let i = 0; i < 50; i++) await Promise.resolve();
  });
}

describe("C-3's fix: the session's link", () => {
  // RECORDED MUTATION (M1, the C-3 fix's form, section 4.4): in `ingestTileBatch`, the owner test is dropped where the count decides, so every row counts as not held in `incomingNew` and in the verdict after eviction.
  // OBSERVED AT 853c53a0d655c5b7023261d49a71e296d1b0cb21 (mutation M1): AssertionError: no candidate-over-budget status is sent over the whole run: expected [ { …(5) }, { …(5) }, { …(5) } ] to deeply equal [] Reverted after observing.
  it("C-3 fix, the session's link: a first look that fits, then its shown view's covering tiles delivering its rows, shows no over-budget status", async () => {
    const ref = createRef<WorkingCanvasHandle>();
    const props = {
      dataset: "d1",
      geometryColumn: "geometry",
      geometryEncoding: ENCODING_POLYGON,
      projection: null,
      crsUnit: "metre",
      onHover: vi.fn(),
      onCanvasRefusal: vi.fn(),
      onResidentCeilingExceeded: vi.fn(),
      onViewportChanged: vi.fn(),
      onViewportWithinLastQuery: vi.fn(),
      onViewShown: vi.fn(),
      style: DEFAULT_STYLE_STATE,
    } as unknown as WorkingCanvasProps;
    act(() => root.render(<WorkingCanvas ref={ref} {...props} />));

    const events: Array<{ kind: string }> = [];
    const onResidencyStatusChange: NonNullable<CandidateArmSessionDeps["onResidencyStatusChange"]> = (event) => {
      events.push(event);
    };
    const session = startCandidateArmSession({ dataset: "d1", crsUnit: "metre", canvas: ref.current!, columns: null, onResidencyStatusChange, applyScanEvent: () => {} });

    // The first look (bbox null) answers sh_first; a tile query answers sh_t1, sh_t2, ... and the bbox it asked for is kept to tell which tile it is.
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
    const row = attributeBatchIpc([1n], []).ipc;

    // Step 1 and 2: the first look delivers its one row, then Completed; the terminal freezes the frame and plans the shown view.
    await act(async () => {
      await session.reissueUnrestricted(null, null);
    });
    act(() => {
      sinkFor("sh_first").onBatch(row, true);
    });
    expect(ref.current!.getResidentCounts().totalResidentVertices, "the first look fits the cap of 7: 4 vertices").toBe(4);
    act(() => {
      sinkFor("sh_first").onTerminal(COMPLETED);
    });

    // Step 3: every tile query is answered as the form's section 3 says, until no tile query is outstanding.
    const frame = session.manager.gridFrame!;
    const level = session.manager.activeLevel;
    const wireOf = (box: AuthoritativeBbox): string =>
      JSON.stringify({ xmin: encodeHexF64(box.xmin), ymin: encodeHexF64(box.ymin), xmax: encodeHexF64(box.xmax), ymax: encodeHexF64(box.ymax) });
    const rowTileKeyByWire = new Map(tilesCoveringBbox(frame, level, ROW_BOX).map((key) => [wireOf(tileBbox(frame, level, key)), tileKeyToString(key)]));
    const receivedBy = new Map<string, string>();
    const answered = new Set<string>(["sh_first"]);
    let drained = false;
    for (let round = 0; round < 1000 && !drained; round++) {
      await settle();
      const outstanding = startStreamMock.mock.calls.map((c) => c[0].ticketHandle as string).filter((handle) => !answered.has(handle));
      if (outstanding.length === 0) drained = true;
      for (const handle of outstanding) {
        answered.add(handle);
        const tileKey = rowTileKeyByWire.get(JSON.stringify(tileQueryBox.get(handle)));
        act(() => {
          if (tileKey !== undefined) {
            sinkFor(handle).onBatch(row, true);
            receivedBy.set(handle, tileKey);
          }
          sinkFor(handle).onTerminal(COMPLETED);
        });
      }
    }
    await settle();
    expect(drained, "the drive ended with no tile query outstanding").toBe(true);

    expect(receivedBy.size, "at least one tile received the row").toBeGreaterThan(0);
    expect(ref.current!.getResidentCounts().totalResidentVertices, "the resident total stays 4").toBe(4);
    expect(events.filter((event) => event.kind === "candidate-over-budget"), "no candidate-over-budget status is sent over the whole run").toEqual([]);
    for (const [handle, tileKey] of receivedBy) {
      expect(ref.current!.isTileCompleteInCandidateSet(tileKey), `tile ${tileKey} (${handle}) received the row and reads complete`).toBe(true);
    }
  });
});
