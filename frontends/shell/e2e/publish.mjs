#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E TEST SURFACE (e2e/README.md) -- APPROVED'/TAKEN'/CHANGED'/FILTERED' steps for NEXT-CUT.md's
// publish cut, phase P4, as the export of a new local folder (G3) has it. Sibling to regression.mjs/filter.mjs/filter-panel.mjs/style.mjs, not
// folded into any of them: same attach-or-launch path (`lib.mjs`), same watchdog/deadline
// discipline, same **E2E-verified** evidence class (e2e/README.md) -- driven through real IPC and
// the real permission boundary (`kernel/src/permission/boundary.rs`), not a parallel path.
//
// ## The native Save picker, and why this suite does NOT exercise it
//
// One click opens the Save picker, and accepting it is the approval (no dialog, no typed phrase). The picker's OS dialog has no CDP-reachable automation path, so this suite drives `publishSummary`
// (read-only) and `publishExportWithDestination` (a **dev-only seam**, `commands.rs::binding_publish_export_e2e_destination`, `#[cfg(debug_assertions)]`): it supplies the destination and the
// summary's digest and otherwise runs the IDENTICAL `publish::export_with_progress`; the grant is minted host-side. **It proves everything past the picker, NOT that the native picker works: only MANUAL-WALKTHROUGH.md Part G does.**
//
// ## Audit-log determinism
//
// Reads back `SPATIAL_IDE_AUDIT_LOG` if the invoking environment set one (a temp path, for
// isolation), else the real per-user default (`resolveAuditLogPath` in `lib.mjs`, which holds the rule and its doc comment) -- either way, only correct against a FRESHLY LAUNCHED app,
// because an already-running instance this script merely attaches to was started with whatever
// environment IT had, not this process's. `main()` below refuses to proceed if `attachOrLaunch`
// attached rather than launched, rather than silently reading from an indeterminate log.
//
// ## FILTERED''s wait, a precondition
//
// After the Apply, FILTERED' waits (up to 20000ms, failing by step name) until `window.__SPATIAL_E2E__.publishSummary` is replaced: PublishPanel.tsx registers both hooks in one effect keyed on
// `filterActive` among others, so only a summary taken after that holds the post-Apply flag (the digest includes it). A precondition on when the summary is taken, not a property under test.
//
// RECORDED MUTATIONS, each applied alone, the suite run, the failing step recorded by name with the commit, then reverted (each exact text is in the PR's table).
//   M-FLAG      src/App.tsx, the PublishPanel element: `filterActive={activeFilter !== null}` set to `filterActive={false}`. Expected: FILTERED' fails at the wait's timeout message; the steps before it pass.
//               Observed at 1b9f03c98f543c156b047b97f5d0198ed5e341d8 on 2026-12-10: [FILTERED'] FAIL (20068ms): FILTERED': the wait for the summary hook to be replaced after the Apply did not end within 20000ms
//   M-APPROVED  src-tauri/src/publish.rs, `ShellPickerApproval::route` returns `ApprovalRoute::ShellDialog`. Expected: APPROVED' fails on the outcome record's approval_route ("shell-dialog", "shell-picker" expected), and CHANGED' fails on the same field of its own outcome record.
//               Observed at 1b9f03c98f543c156b047b97f5d0198ed5e341d8 on 2026-12-10: [APPROVED'] FAIL (2456ms): APPROVED': outcome record's approval_route is "shell-dialog", expected "shell-picker"; [CHANGED'] FAIL (245ms): CHANGED': the outcome record reads refused, ApprovalRefused, shell-dialog; expected refused, ApprovalRefused, shell-picker
//   M-TAKEN     src-tauri/src/publish.rs, `export_with_progress`: the taken-name pre-check removed. Expected: TAKEN' fails on its outcome (not "name-taken").
//               Observed at 1b9f03c98f543c156b047b97f5d0198ed5e341d8 on 2026-12-10: [TAKEN'] FAIL (51ms): TAKEN': the export into a taken name returned {"status":"refused","message":"publish.destination_exists: [...
//   M-CHANGED   src-tauri/src/publish.rs, `export_with_progress`: the digest comparison skipped. Expected: CHANGED' fails on its outcome (a success, not "summary-changed"), the bundle at the destination.
//               Observed at 1b9f03c98f543c156b047b97f5d0198ed5e341d8 on 2026-12-10: [CHANGED'] FAIL (1686ms): CHANGED': the export with the kept digest after the style changed returned {"status":"success"[...
//
// `waitForMountReady`/`waitForHook`/`withTimeout` are duplicated from filter.mjs rather than
// imported -- this workspace's own established convention for sibling test files.

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { attachOrLaunch, attachConsole, CDP_PORT, resolveAuditLogPath } from "./lib.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(HERE, "out");
const REPO_ROOT = join(HERE, "..", "..", "..");
const PUBLISH_RS = join(HERE, "..", "src-tauri", "src", "publish.rs");

/** WHOLE_FILE_FILTER_SENTENCE's text from publish.rs, the Rust line continuation collapsed as export-view.mjs's reader does for FILTER_SCOPE_SENTENCE; a literal it cannot read is a harness failure. */
function readWholeFileFilterSentence() {
  const m = /WHOLE_FILE_FILTER_SENTENCE\s*:\s*&str\s*=\s*"([\s\S]*?)"\s*;/.exec(readFileSync(PUBLISH_RS, "utf8"));
  if (m === null) throw new Error("publish: harness failure: the WHOLE_FILE_FILTER_SENTENCE literal of src-tauri/src/publish.rs cannot be read");
  return m[1].replace(/\\\r?\n[ \t]*/g, "");
}
const PUBLISH_OUT_DIR = join(REPO_ROOT, "target", "e2e-publish-out");

const FIXTURE_FILTER = "C:\\dev\\spatial-ide\\target\\fixtures\\manual-walkthrough\\filter-zoned.parquet";
const REGEN_COMMAND =
  "cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture";

// `manual_walkthrough_fixtures.rs::generate_the_filter_fixture`'s own spec (`features: 2_000`, no
// bbox/limit anywhere in this suite) -- so a whole-file publish over this fixture must carry
// exactly this many rows, filter active or not (FILTERED' is what proves "or not").
const FIXTURE_FILTER_FEATURES = 2000;

// A representative subset of `kernel/src/bundle/redaction.rs::CREDENTIAL_NEEDLES` -- not the
// authoritative scan (that already runs host-side, unconditionally, and refuses to WRITE a record
// containing one; a credential-bearing record cannot reach this script's read-back at all). This
// is this suite's own independent sanity net over the bytes actually on disk.
const CREDENTIAL_NEEDLES = [
  "credential",
  "password",
  "passwd",
  "secret",
  "api_key",
  "apikey",
  "authorization:",
  "bearer ",
  "private_key",
  "begin rsa",
];

/** Bounds one step's whole async body -- identical to the other suites' own helper. */
function withTimeout(promise, ms, stepId) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(`${stepId}: timed out after ${ms}ms`));
    }, ms);
    Promise.resolve(promise).then(
      (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

const MOUNT_READY_TIMEOUT_MS = 90_000;

/** Same gate every other suite uses before its first step -- see filter.mjs's own doc comment for
 * the fresh-launch race this closes (a WebView2 page target existing is not the same fact as React
 * having mounted). */
async function waitForMountReady(page, timeoutMs = MOUNT_READY_TIMEOUT_MS) {
  const start = Date.now();
  let lastHeader = null;
  let lastHookPresent = false;
  let lastEvalError = null;

  while (Date.now() - start < timeoutMs) {
    try {
      const info = await page.evaluate(() => ({
        header: document.querySelector(".app-header")?.textContent ?? null,
        hookPresent: typeof window.__SPATIAL_E2E__?.openPath === "function",
      }));
      lastHeader = info.header;
      lastHookPresent = info.hookPresent;
      lastEvalError = null;
      if (lastHeader !== null && lastHookPresent) {
        return { readyAfterMs: Date.now() - start };
      }
    } catch (e) {
      lastEvalError = e?.message ?? String(e);
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }

  const missing = [];
  if (lastHeader === null) missing.push(".app-header non-null");
  if (!lastHookPresent) missing.push("window.__SPATIAL_E2E__.openPath present");
  throw new Error(
    `mount-readiness gate: timed out after ${timeoutMs}ms waiting for ${missing.join(" and ")}. page url=${page.url()}` +
      (lastEvalError ? `, last evaluate error=${lastEvalError}` : "")
  );
}

/** Polls for a named hook to appear on `window.__SPATIAL_E2E__` -- both
 * `publishSummary` and `publishExportWithDestination` register only once something exists to
 * drive them (a dataset is admitted and the panel is mounted), so a caller must wait
 * rather than assume they are already present the instant a preceding step's promise resolves. */
async function waitForHook(page, hookName, timeoutMs = 20_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const present = await page.evaluate(
      (name) => typeof window.__SPATIAL_E2E__?.[name] === "function",
      hookName
    );
    if (present) return;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`waitForHook: window.__SPATIAL_E2E__.${hookName} did not appear within ${timeoutMs}ms`);
}

/**
 * The intent+outcome pair for one export, correlated by **destination**: `spatial-audit/1`'s `attempt` field is minted INSIDE `permission::boundary::execute` itself
 * (`kernel/src/publish/mod.rs::random_suffix`, a fresh 16-hex-char value per call) and never crosses to JS. `destination` is what this suite controls uniquely per scenario
 * (`freshDestination`'s own timestamped, random parent directory), so it is the correlation key that works from the JS side.
 */
function readAuditRecordsForDestination(logPath, destinationTag) {
  if (!existsSync(logPath)) {
    throw new Error(`readAuditRecordsForDestination: audit log does not exist at ${logPath}`);
  }
  const records = [];
  for (const line of readFileSync(logPath, "utf8").split("\n")) {
    if (!line.trim()) continue;
    records.push(JSON.parse(line));
  }
  const intent = records.find(
    (r) => r.phase === "intent" && typeof r.destination === "string" && r.destination.includes(destinationTag)
  );
  if (!intent) return [];
  const outcome = records.find((r) => r.phase === "outcome" && r.attempt === intent.attempt);
  return outcome ? [intent, outcome] : [intent];
}

/** A fresh, non-existent `<parent>/bundle` destination under its own freshly-created, otherwise
 * empty parent directory -- `resolve_destination` requires the PARENT to already exist (it
 * canonicalizes it) while the destination itself must NOT exist yet. A private parent per
 * scenario is also what makes CHANGED''s "no `.staging-*` debris anywhere under the destination
 * parent" check meaningful rather than incidentally true of a shared directory. */
function freshDestination(label) {
  const parent = join(PUBLISH_OUT_DIR, `${label}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`);
  mkdirSync(parent, { recursive: true });
  return join(parent, "bundle");
}

/** `kernel/examples/verify-bundle.rs` -- ADR-017 §14's conforming reader, run as a subprocess
 * (it is deliberately an `example`, never `src/bin/`; see that file's own module docs). Built once
 * up front (`buildVerifyBundleExample`) so each call here is a fast `cargo run` against an
 * already-built binary, not a fresh compile inside a timed step. */
function runVerifyBundle(bundlePath, jsonOutPath) {
  return spawnSync(
    "cargo",
    ["run", "-p", "spatial-kernel", "--example", "verify-bundle", "--", "--bundle", bundlePath, "--json", jsonOutPath, "--quiet"],
    { cwd: REPO_ROOT, encoding: "utf8" }
  );
}

function buildVerifyBundleExample() {
  console.log("publish: building kernel/examples/verify-bundle (cargo build -p spatial-kernel --example verify-bundle)...");
  const result = spawnSync("cargo", ["build", "-p", "spatial-kernel", "--example", "verify-bundle"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
  });
  if (result.status !== 0) {
    throw new Error(
      `buildVerifyBundleExample: cargo build failed (exit ${result.status}):\n${result.stdout}\n${result.stderr}`
    );
  }
  console.log("publish: verify-bundle example built.");
}

const must = (ok, message) => { if (!ok) throw new Error(message); };
/** Polls `read` in the page every 200ms until `ok` accepts what it returns; a failure names the step and what was waited for. */
async function waitUntil(page, step, what, read, ok, timeoutMs = 20_000) {
  let last;
  for (const deadline = Date.now() + timeoutMs; !ok((last = await page.evaluate(read))); await new Promise((resolve) => setTimeout(resolve, 200))) must(Date.now() < deadline, `${step}: ${what} did not happen within ${timeoutMs}ms (last read ${JSON.stringify(last)})`);
  return last;
}
/** The host's summary for the whole file, taken through the page's own hook; its digest is what the export call carries. */
async function takeSummary(page, step) {
  await waitForHook(page, "publishSummary");
  const outcome = await page.evaluate(() => window.__SPATIAL_E2E__.publishSummary("whole"));
  must(outcome.status === "summary", `${step}: publishSummary returned ${JSON.stringify(outcome)}, expected {status:"summary"}`);
  return outcome.summary;
}
/** The export through the dev destination seam, with the digest of `summary`. */
const exportTo = async (page, destination, summary) => (await waitForHook(page, "publishExportWithDestination"),
  page.evaluate(([d, g]) => window.__SPATIAL_E2E__.publishExportWithDestination(d, g, "whole"), [destination, summary.summary_digest]));
const auditLineCount = () => readFileSync(resolveAuditLogPath(), "utf8").split("\n").filter((l) => l.trim()).length;
async function stepOpen(page) {
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FIXTURE_FILTER);
  must(outcome.kind === "admitted", `OPEN: openPath(filter fixture) returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
  await waitForHook(page, "publishSummary"); await waitForHook(page, "publishExportWithDestination");
  await page.evaluate(() => { const b = document.querySelector(".publish-disclosure"); if (b?.getAttribute("aria-expanded") !== "true") b.click(); });
  await waitUntil(page, "OPEN", "the Export section's summary", () => document.querySelector(".publish-export-summary") !== null, (shown) => shown);
  return "admitted; the summary and the export seam are registered (dataset-scoped) and the open Export section shows a summary";
}

/**
 * APPROVED': the summary (test-seam destination follows) -> every field NEXT-CUT.md's Approval design paragraph names, as the summary carries it -> the export through the seam, with
 * the summary's digest -> assert success -> verify the real bundle with the conforming reader -> read back the two audit lines for this export and assert their shape
 * (approval_route "shell-picker", a normalized destination, no credential-looking content).
 */
async function stepApproved(page) {
  const destination = freshDestination("approved");
  const destinationTag = basename(dirname(destination));
  const summary = await takeSummary(page, "APPROVED'");
  // The summary never pins: its hash is null until a pin exists, and the success outcome carries the one the export took.
  must(summary.source_content_hash === null || summary.source_content_hash.startsWith("sha256:"), `APPROVED': source_content_hash malformed: ${JSON.stringify(summary.source_content_hash)}`);
  must(typeof summary.style_hash === "string" && summary.style_hash.length > 0, `APPROVED': style_hash missing: ${JSON.stringify(summary.style_hash)}`);
  // ADR-017's Exposure review, 2026-08-17, condition 1 (G3): the plain-outcome sentence, matched against its stable skeleton; it names no destination and no "<N> rows"/"<N> partition(s)" figure.
  must(typeof summary.outcome_summary === "string" && summary.outcome_summary.length > 0, `APPROVED': outcome_summary missing: ${JSON.stringify(summary.outcome_summary)}`);
  for (const word of ["folder", "data partition", "viewer", "manifest"]) {
    must(summary.outcome_summary.toLowerCase().includes(word), `APPROVED': outcome_summary does not read as a plain-outcome sentence (missing "${word}"): ${JSON.stringify(summary.outcome_summary)}`);
  }
  must(!/\d+\s*rows?\b/i.test(summary.outcome_summary) && !/\d+\s*partitions?\b/i.test(summary.outcome_summary), `APPROVED': outcome_summary must carry no row/partition COUNT before the export: ${JSON.stringify(summary.outcome_summary)}`);
  must(/whole file/i.test(summary.row_scope), `APPROVED': row_scope does not read as whole-file scope: ${JSON.stringify(summary.row_scope)}`);
  must(summary.filter_scope === null, `APPROVED': filter_scope must be null before any filter is applied this run, got ${JSON.stringify(summary.filter_scope)}`);
  // E1: the columns line the host composed (`compose_published_columns` in `kernel/src/permission/approval.rs`). The shell's own style on main carries no match, so no attribute column is published and the no-attributes form is the one the host sends.
  // RECORDED MUTATION: M-E1, compose_published_columns's empty arm removed (`if attributes.is_empty()` set to `if false`) in a dev build, applied alone at 1d45189bd0e4e68dcb1416fc8e553f49bfe76b6e and observed in this e2e itself (publish run tag me1): step APPROVED' failed by name, its line reading: APPROVED': published_columns is "Columns published: id, the geometry, and .", expected the no-attributes line; reverted.
  must(summary.published_columns === "Columns published: id and the geometry only.", `APPROVED': published_columns is ${JSON.stringify(summary.published_columns)}, expected the no-attributes line`);

  const exported = await exportTo(page, destination, summary);
  must(exported.status === "success", `APPROVED': the export with the summary's digest returned ${JSON.stringify(exported)}, expected {status:"success"}`);
  must(exported.source_content_hash.startsWith("sha256:") && exported.style_hash === summary.style_hash, `APPROVED': the success outcome's hashes (${exported.source_content_hash}, ${exported.style_hash}) do not follow the summary's (style ${summary.style_hash})`);
  // E1, the other half: the manifest the kernel wrote publishes exactly `id` and the geometry.
  const approvedManifest = JSON.parse(readFileSync(join(exported.bundle_path, "manifest.json"), "utf8"));
  if (!Array.isArray(approvedManifest.schema) || approvedManifest.schema.length !== 2 || approvedManifest.schema[0].name !== "id") {
    throw new Error(`APPROVED': manifest schema is ${JSON.stringify(approvedManifest.schema)}, expected exactly two entries, the first named "id"`);
  }

  const jsonOut = join(OUT_DIR, `verify-approved-${Date.now()}.json`);
  const verify = runVerifyBundle(exported.bundle_path, jsonOut);
  if (verify.status !== 0) {
    throw new Error(`APPROVED': verify-bundle exited ${verify.status} against ${exported.bundle_path}\n${verify.stdout}\n${verify.stderr}`);
  }
  const verifySummary = JSON.parse(readFileSync(jsonOut, "utf8"));
  if (!verifySummary.verified) {
    throw new Error(`APPROVED': verify-bundle reported verified=false: ${JSON.stringify(verifySummary)}`);
  }

  const records = readAuditRecordsForDestination(resolveAuditLogPath(), destinationTag);
  if (records.length !== 2) {
    throw new Error(`APPROVED': expected exactly 2 audit records for destination tag ${destinationTag}, found ${records.length}: ${JSON.stringify(records)}`);
  }
  const [intent, outcomeRecord] = records;
  if (intent.phase !== "intent") throw new Error(`APPROVED': first record's phase is "${intent.phase}", expected "intent": ${JSON.stringify(intent)}`);
  if (outcomeRecord.phase !== "outcome") throw new Error(`APPROVED': second record's phase is "${outcomeRecord.phase}", expected "outcome": ${JSON.stringify(outcomeRecord)}`);
  if (outcomeRecord.outcome !== "success") throw new Error(`APPROVED': outcome record's outcome is "${outcomeRecord.outcome}", expected "success"`);
  if (outcomeRecord.approval_route !== "shell-picker") {
    throw new Error(`APPROVED': outcome record's approval_route is "${outcomeRecord.approval_route}", expected "shell-picker"`);
  }
  if (intent.destination.includes("\\") || /c:[\\/]users/i.test(intent.destination)) {
    throw new Error(`APPROVED': audit destination is not normalized (raw path leaked through): ${JSON.stringify(intent.destination)}`);
  }
  const rawLower = JSON.stringify(records).toLowerCase();
  for (const needle of CREDENTIAL_NEEDLES) {
    if (rawLower.includes(needle)) {
      throw new Error(`APPROVED': audit records contain a credential-looking needle "${needle}": ${JSON.stringify(records)}`);
    }
  }

  return (
    `summarised+exported; bundle verified (${verifySummary.rows} rows, ` +
    `${verifySummary.partitions} partitions); 2 audit lines (intent+outcome success, ` +
    `approval_route shell-picker, destination "${intent.destination}", no credential needle)`
  );
}

/** TAKEN': the destination folder already exists -> the export through the seam -> `name-taken`, no audit record added (the refusal comes before any grant or record), and what stood there unchanged. */
async function stepTaken(page) {
  const destination = freshDestination("taken"), marker = join(destination, "kept.txt"), kept = "this stood here before the export\n";
  mkdirSync(destination); writeFileSync(marker, kept);
  const summary = await takeSummary(page, "TAKEN'");
  const linesBefore = auditLineCount();
  const outcome = await exportTo(page, destination, summary);
  must(outcome.status === "name-taken", `TAKEN': the export into a taken name returned ${JSON.stringify(outcome)}, expected {status:"name-taken"}`);
  const added = auditLineCount() - linesBefore, tagged = readAuditRecordsForDestination(resolveAuditLogPath(), basename(dirname(destination))).length;
  must(added === 0 && tagged === 0, `TAKEN': a taken name left ${added} audit line(s) added and ${tagged} for its tag, expected none`);
  const names = readdirSync(destination);
  must(names.length === 1 && names[0] === "kept.txt" && readFileSync(marker, "utf8") === kept, `TAKEN': what stood at ${destination} changed: ${JSON.stringify(names)}`);
  return "name-taken; no audit line added; the existing folder holds its one file, byte for byte";
}

/** The Style tab's own controls: sets the fill opacity, waits until the style document the page shows holds it, and returns to the Layer tab. */
async function changeStyle(page, step) {
  await page.click("#inspector-tab-style");
  if (await page.evaluate(() => document.querySelector(".style-disclosure")?.getAttribute("aria-expanded") !== "true")) await page.click(".style-disclosure");
  await waitUntil(page, step, "the style controls", () => document.querySelector("input.style-fill-opacity") !== null, (present) => present);
  await page.fill("input.style-fill-opacity", "0.4");
  await waitUntil(page, step, "the style document to show the fill opacity 0.4", () => document.querySelector("pre.style-document")?.textContent ?? "", (t) => { try { return JSON.parse(t)?.layer?.fill_opacity?.literal === 0.4; } catch { return false; } });
  await page.click("#inspector-tab-layer");
}

/** CHANGED': summary, digest kept -> the style changed through the page's own controls (a change the staged-scope check does not watch) -> export with the kept digest -> `summary-changed`, no destination or staging folder, and the refused audit pair (`ApprovalRefused`, "shell-picker"). */
async function stepChanged(page) {
  const destination = freshDestination("changed"), parent = dirname(destination);
  const summary = await takeSummary(page, "CHANGED'");
  await changeStyle(page, "CHANGED'");
  const linesBefore = auditLineCount();
  const outcome = await exportTo(page, destination, summary);
  must(outcome.status === "summary-changed", `CHANGED': the export with the kept digest after the style changed returned ${JSON.stringify(outcome)}, expected {status:"summary-changed"}`);
  const leftovers = readdirSync(parent).filter((name) => name.includes(".staging-"));
  must(!existsSync(destination) && leftovers.length === 0, `CHANGED': the destination exists (${existsSync(destination)}) or staging debris is left beside it (${leftovers.join(", ")})`);
  const records = readAuditRecordsForDestination(resolveAuditLogPath(), basename(parent)), added = auditLineCount() - linesBefore;
  must(records.length === 2 && added === 2, `CHANGED': expected exactly 2 audit lines added for this export, found ${added} added and ${records.length} for its tag: ${JSON.stringify(records)}`);
  const [intent, outcomeRecord] = records;
  must(intent.phase === "intent" && outcomeRecord.phase === "outcome", `CHANGED': the two records read ${intent.phase} then ${outcomeRecord.phase}, expected intent then outcome`);
  must(outcomeRecord.outcome === "refused" && outcomeRecord.error_kind === "ApprovalRefused" && outcomeRecord.approval_route === "shell-picker", `CHANGED': the outcome record reads ${outcomeRecord.outcome}, ${outcomeRecord.error_kind}, ${outcomeRecord.approval_route}; expected refused, ApprovalRefused, shell-picker`);
  return `summary-changed on the kept digest; no destination, no .staging-* debris under ${parent}; audit pair intent+outcome refused, ApprovalRefused, shell-picker`;
}

/**
 * FILTERED': apply a filter through `queryWithFilter` (the same seam the real FilterPanel's Apply button calls) -> wait until the summary hook is replaced -> the summary (whole-file scope)
 * -> assert its `filter_scope` equals `WHOLE_FILE_FILTER_SENTENCE`, read from publish.rs at the run's start (the sentence the host carries under the whole file with a filter active) -> export -> assert the manifest's
 * `operation.filter` says `whole-file` AND the bundle's row count equals the FULL dataset (the filter did not leak into the published stream -- P0's guarantee, exercised end to end through the real boundary).
 */
async function stepFiltered(page, wholeFileFilterSentence) {
  const { filterOutcome, replaced } = await page.evaluate(async (predicate) => {
    const before = window.__SPATIAL_E2E__.publishSummary;
    const filterOutcome = await window.__SPATIAL_E2E__.queryWithFilter(predicate);
    let replaced = false;
    for (const deadline = Date.now() + 20_000; filterOutcome.kind === "applied" && Date.now() < deadline && !replaced; ) {
      replaced = window.__SPATIAL_E2E__.publishSummary !== before;
      if (!replaced) await new Promise((resolve) => setTimeout(resolve, 1_000));
    }
    return { filterOutcome, replaced };
  }, "zone = 'residential'");
  must(filterOutcome.kind === "applied", `FILTERED': queryWithFilter("zone = 'residential'") returned ${JSON.stringify(filterOutcome)}, expected {kind:"applied"}`);
  must(replaced, "FILTERED': the wait for the summary hook to be replaced after the Apply did not end within 20000ms");

  const destination = freshDestination("filtered"), summary = await takeSummary(page, "FILTERED'");
  must(summary.filter_scope === wholeFileFilterSentence, `FILTERED': filter_scope is ${JSON.stringify(summary.filter_scope)}, expected ${JSON.stringify(wholeFileFilterSentence)} under the whole-file scope with the filter on`);
  const exported = await exportTo(page, destination, summary);
  must(exported.status === "success", `FILTERED': the export returned ${JSON.stringify(exported)}, expected {status:"success"}`);

  const manifest = JSON.parse(readFileSync(join(exported.bundle_path, "manifest.json"), "utf8"));
  if (manifest.operation?.filter?.kind !== "whole-file") {
    throw new Error(
      `FILTERED': manifest.operation.filter is ${JSON.stringify(manifest.operation?.filter)}, expected {"kind":"whole-file"}`
    );
  }
  if (manifest.data?.rows !== FIXTURE_FILTER_FEATURES) {
    throw new Error(
      `FILTERED': manifest.data.rows is ${manifest.data?.rows}, expected the FULL dataset's ` +
        `${FIXTURE_FILTER_FEATURES} -- the active SQL filter must not leak into the published stream`
    );
  }

  const jsonOut = join(OUT_DIR, `verify-filtered-${Date.now()}.json`);
  const verify = runVerifyBundle(exported.bundle_path, jsonOut);
  if (verify.status !== 0) {
    throw new Error(`FILTERED': verify-bundle exited ${verify.status} against ${exported.bundle_path}\n${verify.stdout}\n${verify.stderr}`);
  }
  const verifySummary = JSON.parse(readFileSync(jsonOut, "utf8"));
  if (!verifySummary.verified || verifySummary.rows !== FIXTURE_FILTER_FEATURES) {
    throw new Error(
      `FILTERED': verify-bundle's own independently-decoded row count is ${verifySummary.rows} ` +
        `(verified=${verifySummary.verified}), expected ${FIXTURE_FILTER_FEATURES}`
    );
  }

  return (
    `filter_scope equals WHOLE_FILE_FILTER_SENTENCE under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; ` +
    `bundle rows=${manifest.data.rows} == full dataset (${FIXTURE_FILTER_FEATURES}) both by the ` +
    `manifest's own claim and the reader's independent decode -- the filter did not leak`
  );
}

async function main() {
  const DEADLINE_MS = Number(process.env.SPATIAL_E2E_DEADLINE_MS ?? 900_000);
  const watchdog = setTimeout(() => {
    console.error(`publish: SPATIAL_E2E_DEADLINE_MS (default 900000) exceeded -- presumed hung, failing loudly`);
    process.exit(2);
  }, DEADLINE_MS);
  watchdog.unref();

  if (!existsSync(FIXTURE_FILTER)) {
    console.error(`publish: fixture not found: ${FIXTURE_FILTER}`);
    console.error(`Regenerate with:\n  ${REGEN_COMMAND}`);
    process.exitCode = 1;
    return;
  }

  let wholeFileFilterSentence;
  try {
    wholeFileFilterSentence = readWholeFileFilterSentence();
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
    return;
  }

  mkdirSync(PUBLISH_OUT_DIR, { recursive: true });
  mkdirSync(OUT_DIR, { recursive: true });

  try {
    buildVerifyBundleExample();
  } catch (e) {
    console.error(`publish: ${e.message}`);
    process.exitCode = 1;
    return;
  }

  let session;
  try {
    session = await attachOrLaunch();
  } catch (e) {
    console.error(`publish: could not attach to or launch the app: ${e.message}`);
    process.exitCode = 1;
    return;
  }

  const { browser, page, launched } = session;

  // **Fresh-instance requirement (this file's own top comment).** Audit-log determinism depends on
  // reading back the SAME log the app currently running actually writes to, which this process can
  // only guarantee for a launch IT performed (inheriting ITS OWN environment, including any
  // `SPATIAL_IDE_AUDIT_LOG` override the invoker set). An attach to a pre-existing instance may have
  // been started with a different override, or none -- refuse rather than read an indeterminate log.
  if (!launched) {
    console.error(
      `publish: attached to an ALREADY-RUNNING instance on CDP port ${CDP_PORT} instead of launching ` +
        `a fresh one. This suite's audit-log determinism requires a fresh launch -- kill the existing ` +
        `instance (taskkill /T /F on its process tree), confirm ports ${CDP_PORT}/5180 are down, then ` +
        `re-run \`npm run e2e:publish\` (optionally with SPATIAL_IDE_AUDIT_LOG=<temp path> set first ` +
        `for full isolation from any other publishes on this machine).`
    );
    await browser.close().catch(() => {});
    process.exitCode = 1;
    return;
  }

  const consoleHandle = attachConsole(page);

  /** @type {Array<{id: string, status: "PASS"|"FAIL", note: string}>} */
  const results = [];

  async function runStep(id, timeoutMs, fn) {
    const startedAt = Date.now();
    try {
      const note = await withTimeout(fn(), timeoutMs, id);
      results.push({ id, status: "PASS", note });
      console.log(`[${id}] PASS (${Date.now() - startedAt}ms): ${note}`);
    } catch (e) {
      const note = e?.message ?? String(e);
      results.push({ id, status: "FAIL", note });
      console.error(`[${id}] FAIL (${Date.now() - startedAt}ms): ${note}`);
    }
  }

  try {
    console.log(`publish: waiting for the app to mount (up to ${MOUNT_READY_TIMEOUT_MS}ms)...`);
    const mountReady = await waitForMountReady(page);
    console.log(`publish: mount-readiness gate PASSED after ${mountReady.readyAfterMs}ms`);
    console.log(`publish: audit log for this run: ${resolveAuditLogPath()}`);

    await runStep("OPEN", 40_000, () => stepOpen(page));
    await runStep("APPROVED'", 180_000, () => stepApproved(page));
    await runStep("TAKEN'", 60_000, () => stepTaken(page));
    await runStep("CHANGED'", 60_000, () => stepChanged(page));
    await runStep("FILTERED'", 180_000, () => stepFiltered(page, wholeFileFilterSentence));

    console.log("");
    console.log("== Summary ==");
    const idWidth = Math.max(...results.map((r) => r.id.length), "Step".length);
    const statusWidth = Math.max(6, ...results.map((r) => r.status.length));
    console.log(`${"Step".padEnd(idWidth)}  ${"Status".padEnd(statusWidth)}  Note`);
    console.log(`${"-".repeat(idWidth)}  ${"-".repeat(statusWidth)}  ${"-".repeat(40)}`);
    for (const r of results) {
      console.log(`${r.id.padEnd(idWidth)}  ${r.status.padEnd(statusWidth)}  ${r.note}`);
    }

    process.exitCode = results.some((r) => r.status === "FAIL") ? 1 : 0;
  } catch (e) {
    console.error(`publish: harness failure: ${e.stack ?? e.message}`);
    process.exitCode = 1;
  } finally {
    consoleHandle.dispose();
    // Same policy as every other suite: disconnect only, never stop the app -- this run launched
    // it (the fresh-instance gate above guarantees that), and it stays up for further interactive
    // use, same convention every prior E2E script in this tree follows.
    await browser.close().catch(() => {});
    console.log(`This run launched the app; it stays RUNNING on CDP port ${CDP_PORT} for further interactive use.`);
    await new Promise((resolve) => process.stdout.write("", resolve));
    process.exit(process.exitCode ?? 0);
  }
}

await main();
