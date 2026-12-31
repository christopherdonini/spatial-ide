// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/** The measuring count of requests: a tile that was let go is counted out (THE-COUNT-OF-REQUESTS-COUNTS-A-DROPPED-TILE-OUT).
 * The real session and manager; only the kernel's boundary and the measuring functions are replaced. A tile's ticket is held. */

import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ query: vi.fn(), start: vi.fn(), countedIn: vi.fn(), countedOut: vi.fn() }));
vi.mock("../skp/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../skp/client")>()),
  viewportQuery: (await import("../testUtils/unplacedAnswer")).answeringUnplaced(mocks.query),
  cancel: vi.fn(async () => ({ state: "requested" })),
}));
vi.mock("../streaming/dataPlaneClient", () => ({ dataPlaneAttach: async () => ({ url: "ws://127.0.0.1:1/stream", subprotocols: ["a", "b"] }) }));
vi.mock("../streaming/adapterWs", async () => ({ startStream: (await import("../testUtils/unplacedAnswer")).answeringUnplacedStreams(mocks.start) }));
vi.mock("../instrument/residencyInstrument", () => ({
  recordResidencyStreamIssued: mocks.countedIn, recordResidencyStreamEnded: mocks.countedOut,
  recordResidencyTileRequested: vi.fn(), recordResidencyBatchArrived: vi.fn(),
}));
vi.mock("../diagnostics/log", () => ({ logSessionEvent: vi.fn() }));

import type { WorkingCanvasHandle } from "../canvas/WorkingCanvas";
import type { AuthoritativeBbox } from "../canvas/viewportBbox";
import { SkpCallError } from "../skp/client";
import type { StreamSink, Terminal } from "../streaming/transport";
import { startCandidateArmSession } from "./candidateArmSession";

// The look's degenerate batch freezes a frame with origin (-1, -1) and cells 0.125 wide: TWO covers two cells, FOUR four, AWAY another.
const TWO: AuthoritativeBbox = { xmin: -0.99, ymin: -0.99, xmax: -0.8, ymax: -0.9 };
const FOUR: AuthoritativeBbox = { ...TWO, xmax: -0.55 };
const AWAY: AuthoritativeBbox = { xmin: -0.3, ymin: -0.3, xmax: -0.28, ymax: -0.28 };
const POINT: AuthoritativeBbox = { xmin: 0, ymin: 0, xmax: 0, ymax: 0 };
const DONE: Terminal = { kind: "Completed", detail: "" };

const flush = async (): Promise<void> => { for (let i = 0; i < 25; i++) await Promise.resolve(); };
const counts = () => ({ in: mocks.countedIn.mock.calls.length, out: mocks.countedOut.mock.calls.length });
const sinkFor = (handle: string): StreamSink => mocks.start.mock.calls.find((c) => c[0].ticketHandle === handle)![0].sink;
const refusal = (code: string) => new SkpCallError({ code, message: "refused", fields: {} });

/** A session whose first look has ended on `shown`: the look is counted in and out, and every tile ticket is held. */
async function start(shown = TWO) {
  const canvas: Partial<WorkingCanvasHandle> = {
    pushTileBatch: () => ({ rowsAdmitted: 1, duplicatesDropped: 0, evictedTileKeys: [], overBudget: false, fitAnchor: POINT, batchExtent: POINT }),
    getResidentCounts: () => ({ totalResidentVertices: 10, totalResidentFeatures: 7 }),
    shownViewportBbox: () => shown, applyTileViewportContext: () => true, isTileResidentInCandidateSet: () => false,
    isTileCompleteInCandidateSet: () => false, establishTileGridContext: () => {}, clearTile: () => {}, clearAllTiles: () => {},
    resetFitForNewGeneration: () => {}, markTilePartial: () => {}, markTileComplete: () => {}, markTileResidentEmpty: () => {},
  };
  const tickets: { resolve: (t: { stream: string }) => void; reject: (e: unknown) => void }[] = [];
  let looks = 0;
  mocks.query.mockReset().mockImplementation((_dataset: string, bbox: unknown) => {
    if (bbox === null && ++looks === 1) return Promise.resolve({ stream: "sh_look" });
    return new Promise((resolve, reject) => void (bbox !== null && tickets.push({ resolve, reject })));
  });
  mocks.start.mockReset().mockReturnValue({ cancel: vi.fn(), stats: {} });
  mocks.countedIn.mockClear();
  mocks.countedOut.mockClear();
  const session = startCandidateArmSession({ dataset: "ds_x", crsUnit: "metre", canvas: canvas as WorkingCanvasHandle, columns: null });
  await session.reissueUnrestricted(null, null);
  sinkFor("sh_look").onBatch(new Uint8Array(1), true);
  sinkFor("sh_look").onTerminal(DONE);
  await flush();
  const pan = async (bbox: AuthoritativeBbox) => { session.onViewportChanged(bbox); await vi.advanceTimersByTimeAsync(1000); };
  const run = async (i: number) => { tickets[i].resolve({ stream: `sh_t${i}` }); await flush(); };
  return { session, tickets, pan, run };
}

beforeEach(() => void vi.useFakeTimers());

describe("the measuring count of requests counts a tile that was let go out", () => {
  it("a_tile_let_go_by_a_pan_while_its_ticket_is_made_is_counted_out", async () => {
    const p = await start();
    expect(counts(), "two tiles being made").toEqual({ in: 3, out: 1 });
    await p.pan(AWAY);
    expect(counts(), "both let go, the new one being made").toEqual({ in: 4, out: 3 });
  });

  it("a_clear_of_every_tile_counts_out_the_tickets_still_being_made", async () => {
    const applied = await start();
    void applied.session.reissueUnrestricted(null, null);
    await flush();
    expect(counts(), "Apply").toEqual({ in: 3, out: 3 });
    const ended = await start();
    await ended.run(0);
    sinkFor("sh_t0").onTerminal({ kind: "ProducerFailed", detail: "engine.source_changed: gone" });
    expect(counts(), "session end").toEqual({ in: 3, out: 3 });
  });

  it("a_tile_whose_ticket_is_refused_with_no_second_try_is_counted_out", async () => {
    const p = await start();
    p.tickets[0].reject(refusal("engine.stream_failed"));
    await flush();
    expect(counts()).toEqual({ in: 3, out: 2 });
  });

  it("a_close_counts_out_what_was_being_made_and_what_was_running", async () => {
    const p = await start();
    await p.run(0);
    await p.session.stop();
    expect(counts()).toEqual({ in: 3, out: 3 });
  });

  it("a_tile_that_waits_for_its_second_try_stays_counted_in_and_is_counted_out_once", async () => {
    const p = await start(FOUR); // three tickets being made, one tile queued
    p.tickets[0].reject(refusal("engine.connections_exhausted"));
    await flush();
    await p.pan(FOUR); // lets nothing go: the refused tile waits in the queue
    expect(counts(), "still counted in while it waits").toEqual({ in: 4, out: 1 });
    for (let i = 1; i <= 4; i++) {
      await p.run(i);
      sinkFor(`sh_t${i}`).onTerminal(DONE);
      await flush();
    }
    expect(p.session.manager.trackedTileCount).toBe(0);
    expect(counts().out, "every stream counted in is counted out once").toBe(counts().in);
  });
});
