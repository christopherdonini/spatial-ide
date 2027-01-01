// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// Plain Node tests of receiveSplit.mjs, run by hand: `node --test e2e/receiveSplit.test.mjs`. Each mutation is applied alone to receiveSplit.mjs, its test run, then reverted.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ROWS, splitOpen } from "./receiveSplit.mjs";

const line = (event, at, data = {}) => ({ event, at, data });
const decode = (seq, t0, tLoop, t1) => `[stall-obs] decode stream=sh_a seq=${seq} t0=${t0} tLoop=${tLoop} t1=${t1}`;
/** One open: two socket callbacks that bring a batch, a layer build inside the first, a frame with no drawing, the first complete picture at 80 to 95 and a later drawing. */
const open = () => ({
  lines: [line("stream-issued", 10), line("tile-ingest", 42, { rowsAdmitted: 1 }), line("batch", 44, { streamHandle: "sh_a", batchSeq: 0 }), line("layers", 49), line("batch", 73, { streamHandle: "sh_a", batchSeq: 1 })],
  stall: [decode(0, 22, 30, 40), "[stall-obs] span t0=45 t1=50 prevEmitMs=0", decode(1, 71, 72, 73)],
  socket: [{ start: 20, end: 60 }, { start: 70, end: 74 }],
  frames: [{ start: 62, end: 64 }, { start: 80, end: 100, first: 85, last: 95 }, { start: 200, end: 210, first: 202, last: 208 }],
});
const rows = () => splitOpen(open(), true).rows;

test("5: where two marks cover one moment, it counts once, in the upper row", () => assert.deepEqual([rows()["2a"], rows()["2b"], rows().R1], [11, 9, 19]));
test("6: a layer build inside a socket callback is row 3a, not R1", () => assert.deepEqual([rows()["3a"], rows().R1], [5, 19]));
test("7: time with a drawing owed is R3, not receipt", () => assert.deepEqual([rows().R3, rows()["1"]], [14, 10]));
test("8: the whole ends at the first drawing after the last layers line, not at the last drawing", () => assert.equal(splitOpen(open(), true).whole, 85));
test("9: a batch decoded after the end is counted beside and is in no row", () => {
  const late = open();
  late.stall.push(decode(2, 122, 125, 130));
  late.lines.push(line("batch", 131, { streamHandle: "sh_a", batchSeq: 2 }));
  late.socket.push({ start: 120, end: 140 });
  const s = splitOpen(late, true);
  assert.deepEqual([s.late, s.rows, s.why], [{ count: 1, ms: 8 }, rows(), []]);
});
test("10: the rows add up to the whole", () => assert.equal(ROWS.reduce((sum, row) => sum + rows()[row], 0), 85));
test("11: a batch line with no decode line marks the open as thrown out", () => {
  const bare = open();
  bare.stall.pop();
  assert.deepEqual(splitOpen(bare, true).why, ["a batch line has no decode line, or a decode line has no batch line"]);
});
test("a socket callback that admitted no row owes no drawing", () => assert.equal(splitOpen({ ...open(), lines: [...open().lines, line("tile-ingest", 13, { rowsAdmitted: 0 })], socket: [{ start: 12, end: 14 }, ...open().socket] }, true).rows.R3, 14));
test("time after the last batch with nothing owed is R4, not receipt", () => assert.equal(splitOpen({ ...open(), lines: open().lines.filter((l) => l.event !== "tile-ingest"), stall: open().stall.filter((text) => text.includes(" decode ")) }, true).rows.R4, 6));
