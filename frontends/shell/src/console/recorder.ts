// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The action console's recorder (NEXT-CUT.md P0). A bounded in-memory log of every request the
 * shell actually sent, captured at the ONE choke point `skp/client.ts::call()` (I1) -- see that
 * file's `record`/resolve calls, which are the only site outside this directory and the tests
 * permitted to import `consoleRecorder`. `recordNamed`, the name-only API below, is imported outside
 * this directory by the modules in `soleCaptureSite.test.ts`'s `RECORD_NAMED_ALLOWLIST`; that
 * test enforces the two allowlists as two scans, one per exported name.
 *
 * `record()` takes the EXACT object reference `call()` hands to `invoke` -- no clone, no
 * structured-clone round trip, no `JSON.parse(JSON.stringify(...))`. That reference is I2: a
 * future formatter (P1) proves display truth by asserting `entries()[i].request` `toBe` the
 * fixture object, which a copy would silently defeat. This module therefore does not, and must
 * not, mutate or serialize `request` itself -- rendering is P1's job.
 *
 * This is a session's working set, not a durable log: no persistence, no export (NEXT-CUT.md
 * non-goals, ADR-006 class 2/3; `docs/09`). It survives only in memory, only for the running
 * session.
 *
 * Zero DOM, zero React: this module imports nothing from either, matching `docs/02`'s
 * clients-only rule for anything that isn't UI.
 *
 * Imports `RecordableName` (a type) and `isStreamLaneName` (a function) from `./surfaceRegistry`.
 * `RecordableName` -- reviewer gate S3 (action-console P7 fixes): `recordNamed`'s `name` parameter
 * is typed against that literal union rather than `string`, so a computed/template-string name
 * fails `tsc`, not merely a review. `isStreamLaneName` is the one runtime import: it says which
 * ring an entry belongs in (known limitation 67), read from the registry's own marked rows, so the
 * recorder keeps no list of names. `surfaceRegistry.ts` imports nothing from this module, or
 * anywhere else, so neither import creates a cycle.
 */

/** A caller-declared refusal -- the shape already carried by `SkpError` (`skp/client.ts`,
 * `skp/types.ts`): a stable code, a human message, and named fields. Kept as its own type here
 * rather than importing `SkpError` so this module has zero dependency on the SKP wire types --
 * P1/P2 (class B/C entries) will not need to know what an `SkpError` is to add a new `kind`. */
import { isStreamLaneName, type RecordableName } from "./surfaceRegistry";

export interface ConsoleRefusal {
  code: string;
  message: string;
  fields: Record<string, string>;
}

/**
 * One recorded entry. `kind` is a discriminated union that started at one member (P0) and now
 * carries all three of NEXT-CUT.md's display classes (P3): `SkpRequestEntry` (class A, P1's
 * formatter target), `BindingCommandEntry` (class B), and `GuiActionEntry` (class C).
 *
 * Class B/C entries are captured through `recordNamed` below, NEVER through `record()` -- that
 * split is the designed resolution of the I1 tension (NEXT-CUT.md P3 item A): `recordNamed`
 * accepts only a string `name`, so there is no parameter an argument object could ever occupy for
 * a binding command or a GUI action, by construction of the type signature itself, not by
 * convention or review. `record()` (the full, request-carrying API) stays the ONE choke point for
 * class A (I1 unchanged); `recordNamed` is a second, narrower choke point for classes B/C, and
 * `soleCaptureSite.test.ts` enforces both allowlists mechanically, as two separate scans.
 */
export type ConsoleEntry = SkpRequestEntry | BindingCommandEntry | GuiActionEntry;

export type ConsoleEntryOutcome = "pending" | "ok" | "refused" | "threw";

export interface SkpRequestEntry {
  seq: number;
  kind: "skp-request";
  /** The SKP command name this request was sent for (e.g. `"describe"`) -- sourced from
   * `call()`'s own `command` parameter, the literal string already passed to `invoke` (never
   * re-derived from `request`'s own shape: `DescribeRequest` and `CloseDatasetRequest` are both
   * exactly `{skp, dataset}` and cannot be told apart by their fields alone). Optional only so
   * entries built directly against this interface before this field existed (`recorder.test.ts`'s
   * own fixtures) keep compiling; every entry `skp/client.ts::call()` produces carries it. */
  command?: string;
  /** The exact reference handed to `invoke` -- see this module's header on I2. Never cloned. */
  request: unknown;
  outcome: ConsoleEntryOutcome;
  /** Present only when `outcome === "refused"` -- a typed `SkpError`, distinct from an untyped
   * transport throw (`error`). Mirrors `SkpCallError` vs. a bare rethrow in `skp/client.ts`. */
  refusal?: ConsoleRefusal;
  /** Present only when `outcome === "threw"` -- an untyped transport failure, not a typed
   * refusal. */
  error?: string;
}

/** Class B (NEXT-CUT.md's "binding-local Tauri commands"): the command's NAME only, never its
 * argument object (ADR-024's fence) -- there is no field here one could occupy. `outcome` has no
 * `"refused"` member: a binding command is host-local UI furniture, not an SKP request, and never
 * produces a typed `SkpError`-shaped refusal at this boundary (a `{status: "refused"}` VALUE some
 * of these commands resolve with, e.g. `binding_publish_export`, is a resolved outcome, not a
 * rejected promise -- it is `"ok"` at this layer; the registry row's own prose is what a reader
 * consults for what the command does, not this entry).
 *
 * **No `error` field (reviewer gate S4, action-console P7 fixes).** A binding command's thrown
 * error message is HOST-ARBITRARY text -- unlike class A's typed `SkpError`, there is no wire
 * schema constraining it, and it is the one path a destination path or similar argument-adjacent
 * data could ride into the console despite ADR-024's fence never giving it a field of its own. The
 * fence is therefore structural, not a rendering choice: this type has nowhere to put that text,
 * so `ConsolePanel.tsx`'s class-B row renders a FIXED sentence for `outcome === "threw"` instead of
 * ever reading one. The real message goes to the caller, except in
 * `logSessionEvent`, which drops it -- `BindingCommandHandle.resolveThrew`'s own doc comment has where it still goes. */
export interface BindingCommandEntry {
  seq: number;
  kind: "binding-command";
  /** The binding command's own name, e.g. `"binding_pick_file"` -- matched against
   * `surfaceRegistry.ts`'s `ClassBRow.command` for display. */
  command: string;
  outcome: "pending" | "ok" | "threw";
}

/** Class C (NEXT-CUT.md's "no command at all"): a named GUI action with no wire call behind it at
 * all -- a style edit, the panel disclosure toggle, a banner dismiss. No outcome: the action IS
 * its own completion (`recordGuiAction`/`recordNamed("gui-action", ...)` records it at the point
 * it actually applies, never pending, never resolved separately). */
export interface GuiActionEntry {
  seq: number;
  kind: "gui-action";
  /** A stable, dotted action name, e.g. `"style.setFillColor"` -- matched against
   * `surfaceRegistry.ts`'s `ClassCRow.action` for display. */
  action: string;
}

/** Narrowing helpers over the now-three-member `ConsoleEntry` union -- exported so a test can
 * narrow `entries()[i]` to the specific member it expects without an unchecked `as` cast (a
 * mistaken cast would silently read `undefined` off a field that does not exist on the entry's
 * real runtime shape; these throw instead, at the point of the mistake). */
export function isSkpRequestEntry(entry: ConsoleEntry): entry is SkpRequestEntry {
  return entry.kind === "skp-request";
}
export function isBindingCommandEntry(entry: ConsoleEntry): entry is BindingCommandEntry {
  return entry.kind === "binding-command";
}
export function isGuiActionEntry(entry: ConsoleEntry): entry is GuiActionEntry {
  return entry.kind === "gui-action";
}

/*
 * Known limitation 67 (KNOWN-LIMITATIONS.md): where the code does each clause of the item, by symbol.
 * Provenance: ADV-2026-11-19-06 item 5 and ADV-2026-11-19-08 item 6 (the item and its figures),
 * ADV-2026-11-19-16 item 2 (the cancel clause), ADV-2026-11-22-17 item 4 (the words), and
 * ADV-2026-11-22-22 items 2 and 5 (two rings of 128 from the start, and the sentence on what that
 * costs); the advisor's ruling on these words is ADV-2026-11-22-30.
 *  - the 128 of each kind, the oldest entry of a kind dropped, each drop counted: MAX_CONSOLE_ENTRIES,
 *    `push` and `droppedCount` here, and `entries`, which merges the two rings by `seq`;
 *  - which entries are of the first kind: `isStreamLaneName` in surfaceRegistry.ts and the three
 *    marks `lane: "stream"` it reads, on the `viewport_query` and `cancel` rows and the
 *    `binding_log_session_event` row;
 *  - the label's two drop counts: `consoleLabelText` in consoleViewModel.ts, called by ConsolePanel in
 *    ConsolePanel.tsx;
 *  - a group of entries closing when its first entry is dropped, and two runs joining when the entries
 *    between them are dropped and both runs are still kept: `ConsoleGroupRow` in ConsolePanel.tsx, keyed by its first entry's `seq`
 *    (the group key), over `groupConsecutiveEntries` in consoleViewModel.ts;
 *  - the present clauses' symbols, unchanged: `consoleRecorder.record` in skp/client.ts (every request is
 *    an entry); the `viewportQuery` call in streaming/tileViewportStreamManager.ts (one request for each
 *    tile it mints); `logSessionEvent` in diagnostics/log.ts, called with candidate-tile-terminal in the
 *    tile manager's `onTerminal` callback in residency/candidateArmSession.ts (one line for each tile
 *    terminal, which the manager does not report for a cancel of its own), an entry through
 *    `recordNamed` below; the plan at the first look's Completed terminal, as item 64's comment names it.
 * The figure 110 is the count of tile terminals after each first look in the S9 session logs of
 * command-bar.mjs and project.mjs on filter-zoned.parquet, as the architect's diagnosis counts them; it
 * is not a bound. Each terminal is one session-log write and follows one request, so the entries were at
 * least 220: the advisor's reading of the code at e374eb711caaeae4dd898e8ddb49a35d4d80c619, not a count
 * from a run. The figure item 67 gives for what one first look adds comes from MEASURE' in
 * e2e/console.mjs; item 67's comment in KNOWN-LIMITATIONS.md names that report's path and commit.
 * Not examined: how many entries a cancelled tile request adds.
 */

/**
 * A session's working set, not a log: the recorder is two bounded rings, not an unbounded history.
 * 128 entries is a fixed count, not a duration -- ADR-018's discipline applied to this comment,
 * not only to a cancellation figure: how long 128 entries lasts depends entirely on how often the
 * operator acts, so no minute estimate is claimed here, true or otherwise. What IS true by
 * construction: each ring never grows past MAX_CONSOLE_ENTRIES and evicts only its own oldest
 * entry; the recorder never blocks and never silently truncates -- every eviction is counted
 * against its own ring, and count() plus droppedCount("stream") plus droppedCount("other") is
 * every entry recorded.
 *
 * The two rings (known limitation 67): data requests, cancels and the app's session-log lines
 * (`isStreamLaneName`) are the "stream" ring; every other entry is the "other" ring, so a load's
 * traffic cannot push out the steps the operator recorded.
 */
export const MAX_CONSOLE_ENTRIES = 128;

/** Which ring an entry is held in: `"stream"` for a named data request, cancel or session-log line, `"other"` for every other entry. */
export type ConsoleLane = "stream" | "other";

/**
 * A render-time ceiling for how many bytes of an entry's serialized text the console will ever
 * put on screen or into a copy buffer (P1's concern, not this module's -- storage here keeps the
 * live `request` reference, unbounded, because I2 requires the reference itself, not a truncated
 * copy of it). The constant lives here so P1 has exactly one source of truth instead of picking
 * its own number.
 *
 * Set above `engine::crs::MAX_CRS_DEFINITION_BYTES` (65_536, `engine/src/crs.rs`) deliberately: a
 * `CrsAssertion.definition_json` can legitimately be the full 65_536 bytes the kernel admits, and
 * this ceiling must not truncate a legitimately large, valid request before P1 even gets to
 * render it.
 */
export const MAX_ENTRY_RENDER_BYTES = 80_000;

/** Returned by `record()`. The only way to move an entry out of `"pending"` -- `record()` itself
 * never accepts an outcome, so every entry is observably pending between capture and resolution,
 * matching the real pre-await/post-await gap in `call()`. */
export interface EntryHandle {
  resolveOk(): void;
  resolveRefused(refusal: ConsoleRefusal): void;
  resolveThrew(message: string): void;
}

/** Returned by `recordNamed("binding-command", ...)` only -- a `GuiActionEntry` has no in-flight
 * gap to resolve (`recordNamed("gui-action", ...)` returns `void`; see its own doc comment). Two
 * outcomes, not three: no `resolveRefused` -- see `BindingCommandEntry`'s own doc comment for why
 * a binding command never produces a typed refusal at this boundary.
 *
 * **`resolveThrew` takes no message (reviewer gate S4, action-console P7 fixes).** Unlike
 * `EntryHandle.resolveThrew` above (class A, a typed `SkpError` boundary), a binding command's
 * caught error is untyped, host-arbitrary text -- see `BindingCommandEntry`'s own doc comment for
 * why that text must never reach this recorder at all. Every call site but one still has the real
 * `Error` in scope where it calls this method (whose whole point is to mark the entry `"threw"`, not
 * to be the only place the error is looked at) and rethrows it unchanged: the message is kept OUT of
 * the console and reaches the caller's own error path. The one is `logSessionEvent`
 * (`diagnostics/log.ts`), whose rejection handler drops the error. The session log that
 * `ConsolePanel.tsx`'s fixed `"threw"` sentence names (`binding_log_session_event`) has the message only
 * where a caller writes it, or where nothing catches it and the global listeners of
 * `diagnostics/errorHandlers.ts` do. */
export interface BindingCommandHandle {
  resolveOk(): void;
  resolveThrew(): void;
}

export type ConsoleListener = () => void;

/**
 * Bounded in-memory recorder. One instance per shell session (the module-level singleton exported
 * below); this class exists mainly so `recorder.test.ts` can construct isolated instances rather
 * than sharing global state across tests.
 */
export class ConsoleRecorder {
  private readonly stream: ConsoleEntry[] = [];
  private readonly other: ConsoleEntry[] = [];
  private nextSeq = 0;
  private droppedStream = 0;
  private droppedOther = 0;
  private readonly listeners = new Set<ConsoleListener>();

  /** Records `request` by reference (I2) and returns a handle to resolve its outcome once the
   * in-flight call settles. Never throws, never blocks -- instrumentation must be observationally
   * invisible to its caller (`call()`'s contract). `command` is optional only so pre-P3 fixtures
   * (`recorder.test.ts`) that call this with one argument keep compiling; `skp/client.ts::call()`
   * always supplies it (`SkpRequestEntry.command`'s own doc comment has the reason). */
  record(request: unknown, command?: string): EntryHandle {
    const entry: SkpRequestEntry = {
      seq: this.nextSeq++,
      kind: "skp-request",
      command,
      request,
      outcome: "pending",
    };
    this.push(entry);
    this.notify();

    return {
      resolveOk: () => {
        entry.outcome = "ok";
        this.notify();
      },
      resolveRefused: (refusal: ConsoleRefusal) => {
        entry.outcome = "refused";
        entry.refusal = refusal;
        this.notify();
      },
      resolveThrew: (message: string) => {
        entry.outcome = "threw";
        entry.error = message;
        this.notify();
      },
    };
  }

  /** Class B's own capture, name only (NEXT-CUT.md P3 item A) -- called by `recordNamed`, never
   * directly by a binding-command call site (see `recordNamed`'s own doc comment for the
   * import-level fence `soleCaptureSite.test.ts` enforces). */
  recordBindingCommand(command: string): BindingCommandHandle {
    const entry: BindingCommandEntry = {
      seq: this.nextSeq++,
      kind: "binding-command",
      command,
      outcome: "pending",
    };
    this.push(entry);
    this.notify();

    return {
      resolveOk: () => {
        entry.outcome = "ok";
        this.notify();
      },
      resolveThrew: () => {
        // No message parameter, by construction (S4) -- see BindingCommandHandle's own doc
        // comment for where the real error text still goes.
        entry.outcome = "threw";
        this.notify();
      },
    };
  }

  /** Class C's own capture, name only -- no outcome to resolve (the action IS its own
   * completion; see `GuiActionEntry`'s own doc comment). Called by `recordNamed`, never directly. */
  recordGuiAction(action: string): void {
    const entry: GuiActionEntry = {
      seq: this.nextSeq++,
      kind: "gui-action",
      action,
    };
    this.push(entry);
    this.notify();
  }

  /** The ring an entry belongs in, chosen by kind and name only: a `skp-request` or a `binding-command` whose name the registry marks as of the stream kind (`isStreamLaneName`), the "stream" ring; a `gui-action`, an unmarked name, or a `record()` with no command, the "other" ring. */
  private laneOf(entry: ConsoleEntry): ConsoleLane {
    switch (entry.kind) {
      case "skp-request":
        return entry.command !== undefined && isStreamLaneName("skp-request", entry.command) ? "stream" : "other";
      case "binding-command":
        return isStreamLaneName("binding-command", entry.command) ? "stream" : "other";
      case "gui-action":
        return "other";
    }
  }

  /** Drop-with-count on overflow (`engine/src/trace.rs`'s bounded-buffer shape, replicated here
   * as a *shape*, not ported code): each ring never grows past `MAX_CONSOLE_ENTRIES`, and every
   * eviction increments the counter of the ring it left under the same synchronous call that
   * performs it, so a ring's count and its length can never disagree, and an entry of one ring is
   * never evicted by an entry of the other. Unlike `trace.rs` -- which refuses new records once
   * full, because a trace times a fixed run it must not lie about -- this recorder evicts the
   * OLDEST entry of the ring instead: it is a session's rolling working set (this file's header),
   * so the newest action a user just took is the one worth keeping visible. Either policy keeps
   * the invariant this module exists to guarantee: an overflow is counted, never silent.
   */
  private push(entry: ConsoleEntry): void {
    const lane = this.laneOf(entry);
    const ring = lane === "stream" ? this.stream : this.other;
    if (ring.length >= MAX_CONSOLE_ENTRIES) {
      ring.shift();
      if (lane === "stream") this.droppedStream++;
      else this.droppedOther++;
    }
    ring.push(entry);
  }

  /** How many entries the ceiling has evicted from one ring since this recorder was created. Never
   * silent -- see this class's `push`. The lane is required: the count of both rings is the sum of
   * the two calls. */
  droppedCount(lane: ConsoleLane): number {
    return lane === "stream" ? this.droppedStream : this.droppedOther;
  }

  /** Every live entry of both rings, oldest first by `seq` (a merge of the two rings, each of
   * which is already in `seq` order: within a ring only its oldest ever leaves, and the other
   * ring's entries never displace it). A fresh array each call so a caller cannot mutate the
   * recorder's own buffers -- an O(n) merge, deliberately, for that safety; a caller that only
   * needs the COUNT should call `count()` below instead of `entries().length` (reviewer gate S6,
   * action-console P7 fixes). */
  entries(): readonly ConsoleEntry[] {
    const merged: ConsoleEntry[] = [];
    let i = 0;
    let j = 0;
    while (i < this.stream.length && j < this.other.length) {
      merged.push(this.stream[i]!.seq < this.other[j]!.seq ? this.stream[i++]! : this.other[j++]!);
    }
    while (i < this.stream.length) merged.push(this.stream[i++]!);
    while (j < this.other.length) merged.push(this.other[j++]!);
    return merged;
  }

  /** `entries().length` without the O(n) merge `entries()` deliberately pays for -- O(1), no
   * allocation. Exists so a collapsed-console caller (`collapsedCountSync.ts`'s own
   * `CountableRecorder`, I9's "zero per-entry DOM work") never has a reason to reach for the full
   * array just to read its length once per frame. */
  count(): number {
    return this.stream.length + this.other.length;
  }

  /** Notified on every record and every resolution. Returns an unsubscribe function. A plain
   * listener set -- no framework import, so P3's panel can wrap this in whatever UI binding it
   * uses without this module knowing about it. */
  subscribe(listener: ConsoleListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /** Recorder inertness: a listener that throws must never break the caller of `record()`/
   * resolve* -- the recorder is instrumentation for display, never load-bearing. Swallow and
   * `console.error`, then keep notifying the remaining listeners. */
  private notify(): void {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error("console recorder: a subscriber threw; continuing", e);
      }
    }
  }
}

/** The shell's single recorder instance -- `skp/client.ts::call()` is the only module permitted
 * to call `record()` on it (I1; see `soleCaptureSite.test.ts`). */
export const consoleRecorder = new ConsoleRecorder();

/**
 * The name-only capture API (NEXT-CUT.md P3 item A) -- the designed resolution of the I1 tension
 * for classes B and C. Deliberately narrow: this function's own signature accepts a `kind` and a
 * `name: RecordableName`, nothing else -- there is no third parameter for a caller to smuggle an
 * argument object through, so a class-B entry can never carry one BY CONSTRUCTION, not by
 * convention or a reviewer's eye (`recorder.test.ts`'s own `@ts-expect-error` case proves a caller
 * cannot pass one even if they tried). `name` being `RecordableName` rather than `string`
 * (reviewer gate S3, action-console P7 fixes) is a second, independent fence: a computed or
 * template-string name -- which a hand-typed string literal permits, but a value derived from
 * `surfaceRegistry.ts`'s own const arrays does not -- fails `tsc` at the call site, not merely a
 * lint or a runtime registry lookup.
 *
 * A second, narrower choke point than `consoleRecorder.record()`: every binding-command call site
 * (`streaming/dataPlaneClient.ts`, `diagnostics/log.ts`, `skp/dialog.ts`, `skp/crsCatalog.ts`,
 * `publish/client.ts`) and every class-C handler module outside `console/` (`App.tsx`,
 * `style/StylePanel.tsx`, `ErrorBanner.tsx`, `publish/PublishPanel.tsx`,
 * `notices/NoticesPanel.tsx`, `layout/StudioLayout.tsx`) import THIS function and never
 * `consoleRecorder` itself. `console/ConsolePanel.tsx` imports both names: it reads
 * `consoleRecorder` to render the log and calls `recordNamed` for its own two toggles, which the
 * scan allows as a self-reference from inside `console/`. `soleCaptureSite.test.ts` enforces both
 * allowlists as two separate scans, one per exported name, so a module that has no business
 * reaching the full `record(request)` API cannot reach it merely by importing this module for
 * `recordNamed`.
 */
export function recordNamed(kind: "binding-command", name: RecordableName): BindingCommandHandle;
export function recordNamed(kind: "gui-action", name: RecordableName): void;
export function recordNamed(kind: "binding-command" | "gui-action", name: RecordableName): BindingCommandHandle | void {
  if (kind === "binding-command") {
    return consoleRecorder.recordBindingCommand(name);
  }
  consoleRecorder.recordGuiAction(name);
}
