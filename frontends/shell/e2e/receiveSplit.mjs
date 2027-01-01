// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// Where the time of one open goes, from its first stream to the first complete picture (the receive form, sections D and E). Pure: the page's stamps in, rows out; no page and no clock.
import { spansOf } from "./gapKinds.mjs";

/** The form's rows: every moment of the whole goes to the first of them that covers it. */
export const ROWS = ["2a", "2b", "3a", "3b", "4", "R1", "R2", "R3", "1", "R4"];
const DECODE = /^\[stall-obs\] decode stream=(\S+) seq=(\d+) t0=([\d.]+) tLoop=([\d.]+) t1=([\d.]+)$/;
const sum = (list, of) => list.reduce((total, x) => total + of(x), 0);

/** `lines` are render-trace lines `{event, data, at}`, `stall` the `[stall-obs]` strings, `socket` and `frames` the callbacks `{start, end, first?, last?}`; `marked` is the arm with the marks. */
export function splitOpen({ lines, stall, socket, frames }, marked) {
  const of = (event) => lines.filter((l) => l.event === event);
  const decodes = stall.flatMap((text) => {
    const m = DECODE.exec(text);
    return m ? [{ key: `${m[1]} ${m[2]}`, t0: Number(m[3]), tLoop: Number(m[4]), t1: Number(m[5]) }] : [];
  });
  const spans = spansOf(stall).map((s) => [s.t0, s.t1]);
  const drawing = frames.filter((f) => f.first !== undefined);
  const begin = of("stream-issued")[0]?.at;
  const layers = of("layers").at(-1)?.at;
  const end = drawing.find((f) => f.first >= layers)?.last; // the first complete picture
  const why = [];
  if (begin === undefined || layers === undefined) why.push("no stream-issued line or no layers line");
  else if (marked && end === undefined) why.push("no drawing follows the last layers line");
  const batches = of("batch");
  if (marked && String(batches.map((l) => `${l.data.streamHandle} ${l.data.batchSeq}`).sort()) !== String(decodes.map((d) => d.key).sort())) why.push("a batch line has no decode line, or a decode line has no batch line");
  const loop = decodes.map((d) => [d.tLoop, d.t1]);
  const opening = decodes.map((d) => [d.t0, d.tLoop]);
  const callbacks = socket.map((s) => [s.start, s.end]);
  const framed = frames.map((f) => [f.start, f.end]);
  const draws = drawing.map((f) => [f.first, f.last]);
  if ([...loop, ...opening, ...spans, ...callbacks, ...framed, ...draws].some(([a, b]) => b < a)) why.push("a mark ends before it begins");
  const out = { why, control: layers - begin, prevEmitMs: sum(stall, (text) => Number(/ prevEmitMs=(\S+)/.exec(text)?.[1] ?? 0)) };
  if (!marked || begin === undefined || end === undefined) return out;
  const holds = (s, at) => at >= s.start && at <= s.end;
  const admitted = of("tile-ingest").filter((l) => l.data.rowsAdmitted > 0);
  // A drawing is owed from the end of a socket callback that admitted a row, or of a layer build, to the next callback that draws.
  const owed = [...socket.filter((s) => admitted.some((l) => holds(s, l.at))).map((s) => s.end), ...spans.map(([, t1]) => t1)].flatMap((from) => {
    const next = drawing.find((f) => f.start >= from);
    return next ? [[from, next.start]] : [];
  });
  const lastBatch = socket.findLast((s) => batches.some((l) => holds(s, l.at)))?.start ?? begin;
  const covers = { "2a": loop, "2b": opening, "3a": spans, "3b": drawing.map((f) => [f.start, f.first]), 4: draws, R1: callbacks, R2: framed, R3: owed, 1: [[begin, lastBatch]], R4: [[begin, end]] };
  const cut = (at) => Math.min(Math.max(at, begin), end);
  const points = [...new Set(ROWS.flatMap((row) => covers[row].flat()).map(cut))].sort((a, b) => a - b);
  const rows = Object.fromEntries(ROWS.map((row) => [row, 0]));
  const receipt = []; // row 1's own stretches, joined
  points.slice(1).forEach((b, i) => {
    const a = points[i];
    const row = ROWS.find((name) => covers[name].some(([x, y]) => x <= a && y >= b));
    rows[row] += b - a;
    if (row !== "1") return;
    if (receipt.at(-1)?.[1] === a) receipt.at(-1)[1] = b;
    else receipt.push([a, b]);
  });
  const late = decodes.filter((d) => d.t0 >= end);
  return { ...out, whole: end - begin, rows, receipt, late: { count: late.length, ms: sum(late, (d) => d.t1 - d.t0) } };
}
