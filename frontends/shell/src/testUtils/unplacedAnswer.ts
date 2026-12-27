// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The one shared default for files that drive the candidate session to rest: a query whose last argument is `true` (the ask for the unplaced rows) is answered with no row, a count of
 * zero and no limit. It stands in front of a file's own mocks of the two boundaries, so those mocks and their call records see what they saw before.
 */

import type { StreamSink } from "../streaming/transport";

const UNPLACED_STREAM = "sh_unplaced_default";

export function answeringUnplaced<A extends unknown[], R>(query: (...args: A) => R): (...args: A) => R | Promise<{ stream: string; expires_in_ms: number }> {
  return (...args: A) => (args.at(-1) === true ? Promise.resolve({ stream: UNPLACED_STREAM, expires_in_ms: 30_000 }) : query(...args));
}

export function answeringUnplacedStreams<O extends { ticketHandle: string; sink: unknown }, R>(start: (opts: O) => R) {
  return (opts: O) => {
    if (opts.ticketHandle !== UNPLACED_STREAM) return start(opts);
    queueMicrotask(() => (opts.sink as StreamSink).onTerminal({ kind: "CompletedCounted", detail: "", unread: 0n, rowLimitReached: false }));
    return { cancel: () => {}, stats: { reassemblyCopies: 0, jsonFramesSeen: 0 } };
  };
}
