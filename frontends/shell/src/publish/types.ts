// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * The publish seam's wire types (NEXT-CUT.md publish-cut, P1/P2). Field names mirror
 * `frontends/shell/src-tauri/src/publish.rs` exactly -- snake_case included, matching this
 * repository's own `skp/types.ts` discipline ("the same shape is both the Rust fixture-verified
 * wire contract and this client's request/response types"). `binding_publish_summary`/
 * `binding_publish_export` are **binding-local, never SKP** (`publish.rs`'s own module docs) --
 * these types therefore carry plain `number`s, not SKP's `HexF64`/`DecU64` encodings.
 */

/** `PublishSummary` (`publish.rs`) -- what an export would hold, composed by the host from facts it holds and
 * rendered by `PublishControls` as sent, field for field; never re-derived, summarized or reworded here.
 * `summary_digest` is the host's digest of it, passed back unchanged to `binding_publish_export`. */
export interface PublishSummary {
  source_name: string;
  /** `null` while the dataset is unpinned: the summary never pins, and nothing is shown in its place. */
  source_content_hash: string | null;
  style_hash: string;
  grantor: string;
  row_scope: string;
  /** The host's `FILTER_SCOPE_SENTENCE` under Current view and its `WHOLE_FILE_FILTER_SENTENCE` under Whole dataset, each with a filter active; `null` without a filter. */
  filter_scope: string | null;
  outcome_summary: string;
  published_columns: string;
  /** S-1, the plain class words. */
  class_words: string;
  /** S-3, the raw class line, drawn as sent. */
  class_line: string;
  summary_digest: string;
}

/** `SummaryOutcome` (`publish.rs`, `#[serde(tag = "status", rename_all = "kebab-case")]`). */
export type SummaryOutcome = { status: "summary"; summary: PublishSummary } | { status: "refused"; message: string };

/** `ExportOutcome` (`publish.rs`, tag `status`, kebab-case variant names, snake_case fields): one arm per host
 * outcome, so a switch over `status` that misses one does not compile. `succeeded-unaudited` is a real bundle on
 * disk whose outcome record could not be written, reported apart from `success`. `picker-cancelled` and
 * `cancelled` are not errors: nothing was written. */
export type ExportOutcome =
  | {
      status: "success";
      bundle_path: string;
      audit_path: string;
      rows: number;
      partitions: number;
      total_bytes: number;
      manifest_bytes: number;
      style_hash: string;
      operation_digest: string;
      /** On the wire and deliberately unused: no perf figure is shown anywhere (NEXT-CUT.md's evidence guard rail). */
      build_millis: number;
      grantor: string;
      source_content_hash: string;
    }
  | { status: "succeeded-unaudited"; bundle_path: string; detail: string }
  | { status: "refused"; message: string }
  | { status: "picker-cancelled" }
  | { status: "cancelled" }
  | { status: "name-taken" }
  | { status: "export-running" }
  | { status: "summary-changed" }
  | { status: "name-refused" };

/** `PublishScope` (`publish.rs`, `#[serde(tag = "kind", rename_all = "kebab-case")]`) -- exactly
 * the two ADR-017 §8 shapes `binding_publish_summary` and `binding_publish_export` admit, and nothing else (the conditional
 * block's point 2). `bbox` carries plain `f64`s (see this file's own top comment), never SKP's
 * `HexF64` wire encoding -- `resolvePublishScope` (`PublishPanel.tsx`) builds it from the view box the map
 * shows (`App.tsx`'s `viewBox`), whose numbers are plain `f64`s already. */
export type PublishScopeInput =
  | { kind: "whole-file" }
  | { kind: "viewport-bbox"; bbox: { xmin: number; ymin: number; xmax: number; ymax: number } };

/** The Tauri event an export emits, the "Preparing…" pin phase and the publish phases alike
 * (`publish.rs::PUBLISH_PROGRESS_EVENT`/`PublishProgressEvent`) -- phases plus raw
 * byte counts; never a percentage, rate or ETA (NEXT-CUT.md P2 item 3). `attempt_id` carries
 * `prepareCancelKey(datasetHandle)` (`client.ts`) on every event of an export: no attempt id is minted any more
 * (`publish.rs::prepare_cancel_key`'s own doc comment). `bytes_done`/`bytes_total`
 * are present ONLY for the pin phase (`phase === "pinning-source"`); every kernel publish phase
 * still carries `null` on both -- a FRACTION of bytes read, never a rate or an ETA (ADR-018: no
 * timing claim is derived from these two numbers anywhere in this tree). */
export interface PublishProgressEvent {
  attempt_id: string;
  phase: string;
  bytes_done: number | null;
  bytes_total: number | null;
}

/**
 * The filter-scope sentence, a P6 placeholder (the human's ruling of 2026-11-05, evening, item 2):
 * the visible `[P6 placeholder] ` prefix is the mark (the custodian's reading of the human's ruling
 * of 2026-11-05, evening, item 2, confirmed by the human on 2026-11-06), and every byte after it is
 * unchanged. Restated here for `PublishPanel.tsx`'s own echo, shown while no summary is shown, only
 * when a filter is active and the scope choice is "current" (the host's own copy,
 * `publish.rs::FILTER_SCOPE_SENTENCE`, reaches `PublishSummary.filter_scope` under the same
 * condition and is what the shown summary renders; under Whole dataset the panel shows no echo, and the shown summary carries the host's `WHOLE_FILE_FILTER_SENTENCE` instead).
 * Duplicated by necessity -- the panel has no host answer to source it from before the summary arrives. The two copies are pinned equal by `PublishPanel.test.ts` reading `publish.rs`'s own
 * source text, so a future edit to either side cannot drift silently.
 */
export const FILTER_SCOPE_SENTENCE =
  "[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing " +
  "publishes the viewport extent, not your filter";
