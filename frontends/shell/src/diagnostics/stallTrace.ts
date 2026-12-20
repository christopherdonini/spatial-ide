// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The re-centring stall's two instrument lines (governance/forms/frontends/RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md, section 2 and Amendment 2). Instrumented
 * builds only: every caller sits behind `isInstrumentedBuild()`. Each line is ONE string argument that starts with `[stall-obs]` and holds neither `[render-trace]` nor
 * `view-state`, so no line filter the e2e suites read matches it. An observation, not a diagnosis (ADR-010, "Progress observability localizes; it does not diagnose").
 *
 * The cost of emitting a line is measured around the `console.debug` call and carried on the next span line as `prevEmitMs`, so a long gap's instrument share can be read.
 * The metrics line carries exactly the page time and the four fields Amendment 2 item 8 names, in that order, so its own cost reaches the reader on the next span line.
 */
const PREFIX = "[stall-obs]";

/** The four deck metrics (`@deck.gl/core` 9.3.9 `DeckMetrics`, a type its index does not export) a metrics line carries. */
interface MetricsFields {
  updateAttributesCount: number;
  updateAttributesTime: number;
  framesRedrawn: number;
  setPropsTime: number;
}

let lastEmitMs = 0;

function emit(line: string): void {
  const before = performance.now();
  console.debug(line);
  lastEmitMs = performance.now() - before;
}

/** One line per layer build: the pair of reads `begin` and `end` of the watchdog's `layer-construct` phase already take, as page times. */
export function emitSpanLine(t0: number, t1: number): void {
  emit(`${PREFIX} span t0=${t0} t1=${t1} prevEmitMs=${lastEmitMs}`);
}

/** One line per deck metrics window (`_onMetrics`, @deck.gl/core 9.3.9). deck passes the same object each time and mutates it, so every field is copied here, inside the call. */
export function emitMetricsLine(m: MetricsFields): void {
  emit(
    `${PREFIX} metrics t=${performance.now()} updateAttributesCount=${m.updateAttributesCount} updateAttributesTime=${m.updateAttributesTime}` +
      ` framesRedrawn=${m.framesRedrawn} setPropsTime=${m.setPropsTime}`
  );
}
