// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// The times between two drawings, split by what lies between them. Pure: stamps and lines in, kinds and figures out; no app and no clock.
import { percentileNearestRank } from "./residencyTrace.mjs";

export const KINDS = ["fit", "arrival", "move", "other", "silent"];
const ARRIVAL = ["batch", "tile-ingest"];
const PLAN = ["candidate-residency-status", "tile-view-budget", "viewport_query", "stream-issued"];

/** The first kind that fits, in the order of the form's table. */
function kindOf(step, events) {
  if (step === "fit" || step === "zoom-to-layer") return "fit";
  if (events.some((e) => ARRIVAL.includes(e))) return "arrival";
  // A plan runs 120 ms after the last view line, so its lines may lie in the gap; `layers` is written whenever the canvas hands deck new layers.
  if (events.includes("view-state") && !events.includes("layers")) return "move";
  return events.length ? "other" : "silent";
}

/** One gap from each drawing to the next. A line counts in the gap it was written in, the later end included; `covered` is the part a span covers. */
export function splitGaps({ step, stamps, lines, spans }) {
  return stamps.slice(1).map((end, i) => {
    const start = stamps[i];
    const events = lines.filter((l) => l.at > start && l.at <= end).map((l) => l.event);
    const covered = spans.reduce((sum, s) => sum + Math.max(0, Math.min(s.t1, end) - Math.max(s.t0, start)), 0);
    return { kind: kindOf(step, events), ms: end - start, covered, plan: events.some((e) => PLAN.includes(e)) };
  });
}

/** For each kind, the figures of `of` ("ms" or "covered"); a share is of the summed time of all gaps. */
export function kindFigures(gaps, of = "ms") {
  const total = gaps.reduce((sum, g) => sum + g.ms, 0);
  return KINDS.map((kind) => {
    const values = gaps.filter((g) => g.kind === kind).map((g) => g[of]).sort((a, b) => a - b);
    const at = (p) => (values.length ? percentileNearestRank(values, p) : null);
    return { kind, count: values.length, share: total ? values.reduce((sum, v) => sum + v, 0) / total : 0, p50: at(50), p95: at(95), longest: values.at(-1) ?? null };
  });
}

/** The spans of the `[stall-obs]` lines; the other lines of that prefix hold none. */
export const spansOf = (texts) =>
  texts.flatMap((text) => {
    const m = /^\[stall-obs\] span t0=([\d.]+) t1=([\d.]+) /.exec(text);
    return m ? [{ t0: Number(m[1]), t1: Number(m[2]) }] : [];
  });
