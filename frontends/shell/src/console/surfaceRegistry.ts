// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * NEXT-CUT.md P2: the classification layer between the recorder/formatter (P0/P1) and the panel
 * (P3). A declaration table, not logic -- nothing here composes display text for class A (that is
 * `console/recorder.ts` + `console/render.ts`'s job, sourced from the actual captured request);
 * this module only says, for every action a shell operator can take, which of the cut's three
 * display classes it falls into and, for classes B/C, the fixed prose that accounts for it.
 *
 * NEXT-CUT.md's three-class table:
 *   A -- one of the eleven SKP commands: exact serialized request, copyable. Display text is never
 *        owned here (I3: "the console owns no command shapes").
 *   B -- a binding-local Tauri command: prose + the command NAME only, never the argument object
 *        (ADR-024's fence), never a copy affordance, never the string "SKP" (I6).
 *   C -- no command at all: a plain "no API equivalent exists" statement plus the decision that
 *        owns the gap.
 *
 * `SurfaceRow`'s three members enforce I6 at the type level, not just by convention: `ClassBRow`
 * and `ClassCRow` have no field capable of holding an argument object -- every field is `string`.
 * There is no `args`/`request`/`payload` field to add one to; a caller that tried would fail
 * `tsc` on the excess-property check (see `surfaceCompleteness.test.ts`'s `@ts-expect-error`
 * block), not merely fail a lint at review time.
 */

export type SurfaceClass = "A" | "B" | "C";

/** A class-A row names one of the eleven SKP commands. No display field: `console/recorder.ts` +
 * `console/render.ts` own the actual rendered text, sourced from the captured request itself. */
export interface ClassARow {
  readonly class: "A";
  /** One of the eleven SKP command names, e.g. `"open_dataset"` -- the same string
   * `skp/client.ts`'s `call()` passes to `invoke` as its first argument. */
  readonly command: string;
  /** `"stream"` marks the rows whose entries the Console keeps in the ring of its own (known limitation 67): a data request or a cancel. Absent on every other row. `isStreamLaneName` below reads the marks. */
  readonly lane?: "stream";
}

/** A class-B row names one binding-local Tauri command. Every field is `string`; there is no
 * field an argument object could occupy (I6, ADR-024's fence). */
export interface ClassBRow {
  readonly class: "B";
  /** The binding command's own name, e.g. `"binding_pick_file"`. */
  readonly command: string;
  /** One plain sentence describing what the action does -- never the request/response shape,
   * never a copy affordance, never the string "SKP". */
  readonly effect: string;
  /** Names the fence that keeps this command out of the SKP catalog and off any future
   * conformance suite -- every class-B row's citation must contain "ADR-024" or "SKP-V0"
   * (`surfaceCompleteness.test.ts` asserts this for every row in this table). */
  readonly citation: string;
  /** `"stream"` marks the row whose entries the Console keeps in the ring of its own (known limitation 67): the app's line to the session log. Absent on every other row. */
  readonly lane?: "stream";
}

/** A class-C row names a GUI action with no command at all -- style edits, panel toggles, banner
 * dismiss. Every field is `string`; same "no argument object field" property as `ClassBRow`. */
export interface ClassCRow {
  readonly class: "C";
  /** A stable, dotted action name, e.g. `"style.setFillColor"`. Not a call site -- there is
   * nothing to scan for these (that is the point; see `surfaceCompleteness.test.ts`). */
  readonly action: string;
  /** "No API equivalent exists" stated plainly, in the operator's own action's terms. */
  readonly statement: string;
  /** The decision that owns the gap -- an ADR number or a docs/NN section, e.g.
   * `"ADR-022 / ADR-023"` or `"docs/03 §The action console (pure view state)"`. */
  readonly owner: string;
}

export type SurfaceRow = ClassARow | ClassBRow | ClassCRow;

/** Shared citation text for every class-B row: names the SKP-V0 §4 items that exclude
 * binding-local commands from the control-plane catalog, and ADR-024, the fence's own filing.
 * A single constant, not nine independent strings, so the wording cannot drift row to row. */
const BINDING_LOCAL_CITATION =
  "host-local, not part of the API; excluded from the SKP catalog (SKP-V0 §4 items 1/3/11/13; " +
  "ADR-024); not callable by a script, plugin, notebook, CLI, or AI client.";

/** The eleven SKP commands (`skp/client.ts`'s own `call("...", ...)` sites) -- kept here as the
 * class-A half of the registry. A twelfth command changes `skp/client.ts`, this list, and
 * `surfaceCompleteness.test.ts`'s derived-set assertion together, or the completeness scan fails
 * the build (NEXT-CUT.md P2's own anti-debt-accrual mechanism). `record_step` (`skp/0.12`) is the
 * sixth, and it is what every committed filter and style edit shows here (B2 piece 1b); `save_project`
 * (`skp/0.13`) is the seventh, and it is what a save shows (B2 piece 1c); `open_project` (`skp/0.14`) is the eighth, and it is what a reopen shows (B2 piece 1c, Amendment 54); `list_recoverable`, `recover_session` and `discard_recoverable` (`skp/0.18`) are the ninth to the eleventh, and they are what the recovery offer shows. */
const CLASS_A_ROWS: readonly ClassARow[] = [
  { class: "A", command: "open_dataset" },
  { class: "A", command: "describe" },
  { class: "A", command: "viewport_query", lane: "stream" },
  { class: "A", command: "cancel", lane: "stream" },
  { class: "A", command: "close_dataset" },
  { class: "A", command: "record_step" },
  { class: "A", command: "save_project" },
  { class: "A", command: "open_project" },
  { class: "A", command: "list_recoverable" },
  { class: "A", command: "recover_session" },
  { class: "A", command: "discard_recoverable" },
];

/** The eight binding-local commands plus the dev-only E2E destination seam (NEXT-CUT.md's
 * "7 + dev seam"). `as const satisfies readonly ClassBRow[]` (reviewer gate S3, action-console P7
 * fixes) rather than a plain `: readonly ClassBRow[]` annotation: the annotation form would widen
 * every `command` field to `string` at the type level, discarding the literal names this file's
 * own `RECORDABLE_NAMES` union (below) is derived FROM -- `satisfies` checks this array is still
 * shape-compatible with `ClassBRow[]` without widening the inferred literal-union type the way an
 * annotation would. */
const CLASS_B_ROWS = [
  {
    class: "B",
    command: "binding_data_plane_attach",
    effect:
      "attaches this client to the local data-plane WebSocket endpoint and session token, once " +
      "per process at startup; never re-requested per viewport query.",
    citation: BINDING_LOCAL_CITATION,
  },
  {
    class: "B",
    command: "binding_log_session_event",
    effect:
      "writes one diagnostic log line to a host-side log that outlives the session (ADR-010 " +
      "rule 7); the shell never blocks on it, never surfaces its result, and never retries it.",
    citation: BINDING_LOCAL_CITATION,
    lane: "stream",
  },
  {
    class: "B",
    command: "binding_crs_catalog",
    effect:
      "returns the pinned, in-tree CRS definition catalog (ADR-026 decision 1(a)) as static, " +
      "host-compiled data; no dataset, path, or query leaves the shell for this action.",
    citation: BINDING_LOCAL_CITATION,
  },
  // In an instrumented build only (isInstrumentedBuild), a file that the e2eRelinkFile test hook (src/e2e-test-surface.ts) puts in AdmissionPanel's one-shot slot e2eFileRef is taken once, through takeSlot, in place of this picker's answer for a re-link; the picker is then not opened and no entry of this row is recorded. Open's own pick (handlePick) takes a slot of its own the same way, filled by the e2eSupplyOpenFile hook. In a plain build each slot is always null, so the picker's own answer supplies the path (ADV-2026-11-21-08 item 3; ADV-2026-11-22-30 item 4).
  {
    class: "B",
    command: "binding_pick_file",
    effect:
      "opens the native OS file picker so the operator can choose a dataset path before " +
      "open_dataset is called; the picker's own answer supplies the path, never a script's.",
    citation: BINDING_LOCAL_CITATION,
  },
  // In an instrumented build only (isInstrumentedBuild), a folder that a test hook of src/e2e-test-surface.ts puts in a one-shot slot is taken once in place of this picker's answer: e2eFolderRef in AdmissionPanel (through takeSlot, for a reopen) and e2eSaveFolderRef in App (for a save). In a plain build both slots are always null, so the picker's own answer supplies the folder (ADV-2026-11-21-08 item 3; ADV-2026-11-21-15 item 5).
  {
    class: "B",
    command: "binding_pick_project_folder",
    effect:
      "opens the native OS folder picker so the operator can choose the project folder, at an open's first " +
      "save before save_project is called or at a reopen before open_project is called; the picker's own answer supplies the folder, never a script's.",
    citation: BINDING_LOCAL_CITATION,
  },
  {
    class: "B",
    command: "binding_publish_summary",
    effect:
      "reads what an export would hold and returns the host's summary of it, with a digest the host makes. " +
      "It mints no grant, pins nothing, opens no audit log and writes no file (ADR-024).",
    citation: BINDING_LOCAL_CITATION,
  },
  {
    class: "B",
    command: "binding_publish_export",
    effect:
      "opens the native OS Save picker host-side, refuses a name that is already taken before any grant or audit record, " +
      "mints a single-use, TTL-bounded PublishGrant for exactly the picked destination from facts the host itself holds, " +
      "and runs the permission boundary, where the approval's answer is the picked destination's name and is withheld " +
      "when the export no longer matches the summary's digest (ADR-024).",
    citation: BINDING_LOCAL_CITATION,
  },
  {
    class: "B",
    command: "binding_publish_cancel",
    effect:
      "cancels the running export under the given key, if one is still running; finding none is not an error.",
    citation: BINDING_LOCAL_CITATION,
  },
  {
    class: "B",
    command: "binding_publish_export_e2e_destination",
    effect:
      "dev-only E2E test seam, compiled out of every release build (#[cfg(debug_assertions)] on " +
      "both its definition and its handler registration): mirrors binding_publish_export but " +
      "accepts a destination string directly, standing in for the native Save picker and for the approving click, " +
      "which no CDP-driven E2E suite can reach; the grant is still minted host-side from that destination.",
    citation: BINDING_LOCAL_CITATION,
  },
] as const satisfies readonly ClassBRow[];

/** Named GUI actions with no command at all -- the two panel disclosure toggles (S5:
 * `style.togglePanelExpanded`, `publish.togglePanelExpanded`, `console.togglePanelExpanded`), the
 * console's own group-expand toggle (`console.toggleGroupExpanded` -- reflexivity is the point:
 * the console records its own interactions too), and the two dismissible banners (`canvas.
 * dismissCanvasRefusal`/`canvas.dismissViewportRefusal`/`canvas.dismissErrorBanner`). Not
 * mechanically completeness-checked (no call site exists to scan for); see
 * `surfaceCompleteness.test.ts`'s own comment on why that makes this table a review-maintained
 * one, which is why NEXT-CUT.md Part J's J3 walkthrough item exists. Style edits left this table in
 * B2 piece 1b: each committed edit is the class-A `record_step` row above. The one row that stays is
 * `style.resetToDefault`, for a Reset that changes nothing: it records no step, so no class-A row shows it. Milestone 3 adds `filter.clauseNotSent`
 * (SHELL-MIGRATION-MILESTONE-3-PREREGISTRATION.md Amendment 3 item 4(b)), for a card or bar change the shell refuses under OPEN-3 (A) and so does not send;
 * a change that is sent shows the class-A rows an Apply shows. Milestone 4 PR B adds `style.colourBy` and `style.oneColour`
 * (SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md Amendment 25 item 3), each recorded at the action whatever its outcome. `as const satisfies` for
 * the same literal-preserving reason `CLASS_B_ROWS` above uses it. */
const CLASS_C_ROWS = [
  {
    class: "C",
    action: "style.togglePanelExpanded",
    statement:
      "no API equivalent exists -- StylePanel's collapsed/expanded disclosure is pure view state, " +
      "discarded on every dataset change.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "style.colourBy",
    statement:
      "[P6 placeholder] no API equivalent exists -- Colour by is the app's own control: it reads the chosen column's values from the first features of the Table's request, which is the viewport_query row shown beside this one when Colour by asks for it; a Colour by that changes the style sends one step to the session history, the record_step row beside it, and one that changes nothing sends none; when it applies nothing, Colour by's line says why.",
    owner: 'docs/03 §"The action console"',
  },
  {
    class: "C",
    action: "style.oneColour",
    statement:
      "[P6 placeholder] no API equivalent exists -- One colour is the app's own control: it ends Colour by, so that every feature draws in the Fill colour, and sends one step to the session history, the record_step row shown beside this one.",
    owner: 'docs/03 §"The action console"',
  },
  {
    class: "C",
    action: "style.resetToDefault",
    statement:
      "[P6 placeholder] no API equivalent exists -- Reset to default found the style already at the default, so " +
      "nothing changed and no step was sent to the session history.",
    owner: 'docs/03 §"The action console"',
  },
  {
    class: "C",
    action: "filter.clauseNotSent",
    statement:
      "[P6 placeholder] no API equivalent exists -- the app did not send this filter change, because a condition that is not one of the simple forms can only be used on its own; nothing reached the kernel and the filter cards are unchanged.",
    owner: 'docs/03 §"The action console"',
  },
  {
    class: "C",
    action: "canvas.dismissCanvasRefusal",
    statement:
      "no API equivalent exists -- the Dismiss button on the .canvas-refusal banner only clears local " +
      "App state (the condition store's dismiss(id)); it never reaches the kernel and never touches the status " +
      "indicator beside it (rider 1).",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "canvas.dismissViewportRefusal",
    statement:
      "no API equivalent exists -- the Dismiss button on the viewport-refusal banner only clears local " +
      "App state (the condition store's dismiss(id)); it never reaches the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "canvas.dismissErrorBanner",
    statement:
      "no API equivalent exists -- the Dismiss button on the global error banner only clears local " +
      "React state (ErrorBanner.tsx's own subscribed snapshot via dismissBanner()); it never reaches " +
      "the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "publish.togglePanelExpanded",
    statement:
      "no API equivalent exists -- PublishPanel's collapsed/expanded disclosure is pure view state, " +
      "discarded on every dataset change.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "console.togglePanelExpanded",
    statement:
      "no API equivalent exists -- ConsolePanel's own collapsed/expanded disclosure is pure view " +
      "state (reflexive by design: the console records its own toggles the same as every other " +
      "panel's).",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "console.toggleGroupExpanded",
    statement:
      "no API equivalent exists -- a coalesced ×N group's own expand/collapse disclosure is pure " +
      "view state, local to that group's row.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "notices.togglePanelExpanded",
    statement:
      "no API equivalent exists -- NoticesPanel's own collapsed/expanded disclosure is pure view " +
      "state; the text it shows is fed by a build-time file, never a command (RELEASE-0.1 " +
      "Amendment 3, item 2 -- no Tauri command exists for this surface at all, ADR-027 decision 4).",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "layout.toggleLayers",
    statement:
      "[P6 placeholder] no API equivalent exists -- showing or hiding the Layers region is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "layout.toggleInspector",
    statement:
      "[P6 placeholder] no API equivalent exists -- showing or hiding the Inspector region is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "layout.toggleActivity",
    statement:
      "[P6 placeholder] no API equivalent exists -- showing or hiding the Activity region is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "layout.selectInspectorTab",
    statement:
      "[P6 placeholder] no API equivalent exists -- switching the Inspector between its Layer, Style and Feature tabs is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "layout.selectActivityTab",
    statement:
      "[P6 placeholder] no API equivalent exists -- switching the Activity region between its Console, Notices, Table, Problems and Jobs tabs is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "layout.toggleSection",
    statement:
      "[P6 placeholder] no API equivalent exists -- expanding or collapsing the Source or Filter section of the Inspector is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "layout.resizeRegion",
    statement:
      "[P6 placeholder] no API equivalent exists -- resizing a region with its splitter is pure view state for this session, never sent to the kernel; it is recorded once per finished drag and once per keyboard step.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "tool.set",
    statement:
      "[P6 placeholder] no API equivalent exists -- choosing the Navigate or Select tool is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "mode.set",
    statement:
      "[P6 placeholder] no API equivalent exists -- choosing how a click changes the selection (Add / remove, Replace, Add only or Remove only) is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "selection.change",
    statement:
      "[P6 placeholder] no API equivalent exists -- changing which features are selected with a click is pure view state for this session, never sent to the kernel and not saved.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "selection.clear",
    statement:
      "[P6 placeholder] no API equivalent exists -- clearing the selection is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "selection.zoomTo",
    statement:
      "[P6 placeholder] no API equivalent exists -- Zoom to selection moves the camera over the selected features, which is pure view state for this session; it sends nothing but the viewport query any camera move causes.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "feature.inspect",
    statement:
      "[P6 placeholder] no API equivalent exists -- inspecting the feature under a click, and the attribute values it shows, is pure view state for this session: the values came with the batches the map already holds, and nothing is sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "feature.pin",
    statement:
      "[P6 placeholder] no API equivalent exists -- pinning or unpinning the inspected feature is pure view state for this session, never sent to the kernel.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "dataset.openDuringExport",
    statement:
      "[P6 placeholder] no API equivalent exists -- answering the question asked when a dataset is opened while an export runs is a choice made in the window; the cancel request it may send and the open that follows are recorded by their own rows.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "dataset.openOverChanges",
    statement: "[P6 placeholder] no API equivalent exists -- answering the question about changes that may not be saved is a choice made in the window; an open that follows has its own rows",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "recovery.discardAsked",
    statement:
      "[P6 placeholder] no API equivalent exists -- answering the question asked before a Discard is a choice made in the window; a discard that follows is recorded by its own row.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "table.scopeSet",
    statement:
      "[P6 placeholder] no API equivalent exists -- choosing which features the Table lists (Filtered, Selected, or Selected, ignoring filter) is pure view state for this session; only Filtered asks the kernel for features, and its query is the viewport_query row shown beside this one.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
  {
    class: "C",
    action: "table.cancel",
    statement:
      "[P6 placeholder] no API equivalent exists -- the Cancel button beside the Table's loading line is the app's own control; the cancel request it sends is the cancel row shown beside this one.",
    owner: 'docs/03 §"The action console" (pure view state)',
  },
] as const satisfies readonly ClassCRow[];

/** The literal union of every recordable name in the registry -- class-B command names union
 * class-C action names (reviewer gate S3, action-console P7 fixes). Derived FROM `CLASS_B_ROWS`/
 * `CLASS_C_ROWS` above via `(typeof ...)[number]["..."]`, never hand-duplicated, so a new row added
 * to either array widens this union automatically and a stale name left behind after a row is
 * removed narrows it automatically -- there is no second list to fall out of sync. `recorder.ts`'s
 * `recordNamed` types its own `name` parameter against this union, so a computed or template-string
 * name is a `tsc` error, not merely a convention (`recorder.test.ts`'s own `@ts-expect-error` case
 * proves it). Class-A command names are deliberately excluded: `recordNamed` is only ever the
 * class-B/C capture surface (I1's own split), never class A's. */
export type RecordableName = (typeof CLASS_B_ROWS)[number]["command"] | (typeof CLASS_C_ROWS)[number]["action"];

/** The full registry: every classified GUI action, in no particular order. */
export const SURFACE_REGISTRY: readonly SurfaceRow[] = [...CLASS_A_ROWS, ...CLASS_B_ROWS, ...CLASS_C_ROWS];

export function classARows(): readonly ClassARow[] {
  return SURFACE_REGISTRY.filter((row): row is ClassARow => row.class === "A");
}

export function classBRows(): readonly ClassBRow[] {
  return SURFACE_REGISTRY.filter((row): row is ClassBRow => row.class === "B");
}

export function classCRows(): readonly ClassCRow[] {
  return SURFACE_REGISTRY.filter((row): row is ClassCRow => row.class === "C");
}

/** Whether an entry of this kind and name is held in the Console's stream ring (known limitation 67): a class-A (`"skp-request"`) or class-B (`"binding-command"`) row the registry marks `lane: "stream"` -- `viewport_query`, `cancel` and `binding_log_session_event`, and no other. Derived from the marked rows, so the recorder keeps no list of names. Its one product caller is `ConsoleRecorder.push`'s lane choice (`recorder.ts`). */
export function isStreamLaneName(kind: "skp-request" | "binding-command", name: string): boolean {
  const rows: readonly (ClassARow | ClassBRow)[] = kind === "skp-request" ? classARows() : classBRows();
  return rows.some((row) => row.command === name && row.lane === "stream");
}
