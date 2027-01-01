#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E TEST SURFACE (e2e/README.md) -- HEADER'/ECHO'/TWOCMD'/HEXLIM'/REFUSAL'/CLASSB'/CLASSC'/
// GROUP'/UNCLASS'/COPYTRUNC'/REGRESS' for NEXT-CUT.md's action-console cut, phase P5. Sibling to
// regression.mjs/admission-remediation.mjs/filter-panel.mjs/style.mjs/publish.mjs -- same
// attach-or-launch path (lib.mjs's attachOrLaunch), same in-page hooks (src/e2e-test-surface.ts:
// openPath, crsCatalog, queryWithFilter, publishSummary, publishExportWithDestination), same **E2E-verified**
// evidence-class limit (e2e/README.md).
//
// **What this suite proves, and how**: NEXT-CUT.md's own spine -- "the console composes no
// command text; its only source is the object skp/client.ts::call() hands to invoke" -- is a
// display-truth claim ABOUT THE UI, not about the recorder module in isolation (that half is
// already covered by console/*.test.ts, run under `npm run test`). Every assertion below reads the
// REAL RENDERED DOM (`.console-entry-class-a/-b/-c`, `.console-request-text`, `.console-refusal`,
// …) produced by real user-reachable actions (a real openPath admission, a real mouse pan, a real
// style-panel input, the dev-only publish destination seam) -- never the `consoleRecorder`
// singleton read directly (this file has no import of anything under `src/console/`), because
// doing so would prove something *about the module*, not about what an operator actually sees.
//
// **Grouping technique (GROUP')**: `consoleViewModel.ts`'s `groupConsecutiveEntries` coalesces only
// CONSECUTIVE same-kind-same-name entries. Re-aimed (E2E-STALE-EXPECTATIONS-REAIM-PREREGISTRATION.md
// section 2.3): the shipped arm is the candidate arm, where tile queries and session-log lines are also
// recorded, so GROUP' no longer counts new group headers. It asserts the group by what the entries are.
// Re-aimed again for B2 piece 1b (the human, 2026-10-15, round 1b, item 1): each issued Apply now writes a
// `record_step` row between its queries, so GROUP' makes three style edits and asserts their adjacent class-A
// `record_step` rows (`style.set`), found by a bounded poll, then the grouping rule inside their window
// (Amendment 2 item 2, round 71): each group reads `×N` for its rows, no run of identical entries is split, and
// some group shows 2+ rows (else "grouping not exercised").
// REFUSAL' polls with a declared bound for the same reason (the refused entry reaches the DOM after the
// hook returns). Neither suite step pins an arm: `main` reads the arm back and stops unless it is the
// shipped one.
//
// Fixture: `filter-zoned.parquet` (2,000 features, declares CRS + native identity -- admits
// cleanly, already used by filter.mjs/filter-panel.mjs/publish.mjs) -- regenerate: `cargo test -p
// spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored
// --nocapture`. Reused for every step below: NEXT-CUT.md's "one-click-two-commands" truth (TWOCMD')
// is about ONE openPath call producing two class-A entries, so the steps before COPYTRUNC' share one open.
// COPYTRUNC' opens the file again with a near-cap crsAssertion, and LABEL' opens it once more; the opt-in
// MEASURE' opens it up to three times to warm up, then it and `100k-happy-path.parquet` once per run.
//
// `waitForMountReady`/`withTimeout`/`sleep` are duplicated from regression.mjs/admission-remediation.mjs
// rather than imported -- this workspace's own established sibling-file convention.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

import { attachOrLaunch, attachConsole, waitForSettle, openOverChanges, CDP_PORT, startedSuiteEnv } from "./lib.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const SHELL_DIR = join(HERE, "..");
const REPO_ROOT = join(SHELL_DIR, "..", "..");
const OUT_DIR = join(HERE, "out");
const PUBLISH_OUT_DIR = join(REPO_ROOT, "target", "e2e-publish-out");

const FIXTURE_SMALL = "C:\\dev\\spatial-ide\\target\\fixtures\\manual-walkthrough\\filter-zoned.parquet";
const REGEN_FIXTURE =
  "cargo test -p spatial-kernel --test manual_walkthrough_fixtures generate_the_filter_fixture -- --ignored --nocapture";

// Mirrors `console/recorder.ts`'s own constants -- duplicated per this workspace's sibling-file
// convention (see admission-remediation.mjs's own top comment for the same pattern with
// `MAX_CRS_DEFINITION_BYTES`). Both are load-bearing for COPYTRUNC's own arithmetic below.
const MAX_ENTRY_RENDER_BYTES = 80_000;
// REFUSAL'/GROUP' polls (section 7 of the re-aim form): a CEILING on waiting and the poll's mechanism,
// not latency claims (ADR-018). MAX_CONSOLE_ENTRIES mirrors `console/recorder.ts`'s `MAX_CONSOLE_ENTRIES`, the size of
// each of the Console's two rings (the sibling-file convention; this file imports nothing from `src/console/`), for
// GROUP''s capacity check, LABEL' and MEASURE'.
const CONSOLE_POLL_BOUND_MS = 5000;
const CONSOLE_POLL_INTERVAL_MS = 100;
const MAX_CONSOLE_ENTRIES = 128;
// The arm this suite runs on is the one that ships (`residency/residencyArm.ts`); nothing here sets one.
const SHIPPED_ARM = "candidate";
// Mirrors `crsAssertionState.ts`'s/`engine::crs::MAX_CRS_DEFINITION_BYTES` -- the REAL
// `CrsAssertionForm` refuses to even enable Submit past this (admission-remediation.mjs's
// OVERBOUND' step proves that client-side gate); the kernel refuses the wire request past it too.
const MAX_CRS_DEFINITION_BYTES = 65_536;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function utf8ByteLength(text) {
  return new TextEncoder().encode(text).length;
}

/** Bounds one step's whole async body -- identical to every sibling suite's own helper. */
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

/** Same gate every sibling suite uses before its first step -- see regression.mjs's own doc comment
 * for the 2026-08-12 fresh-launch race this closes. */
async function waitForMountReady(page, timeoutMs = MOUNT_READY_TIMEOUT_MS) {
  const start = Date.now();
  let lastHeader = null;
  let lastHookPresent = false;
  let lastEvalError = null;

  while (Date.now() - start < timeoutMs) {
    try {
      const info = await page.evaluate(() => ({
        header: document.querySelector(".app-header")?.textContent ?? null,
        hookPresent:
          typeof window.__SPATIAL_E2E__?.openPath === "function" &&
          typeof window.__SPATIAL_E2E__?.crsCatalog === "function",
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
    await sleep(300);
  }

  const missing = [];
  if (lastHeader === null) missing.push(".app-header non-null");
  if (!lastHookPresent) missing.push("window.__SPATIAL_E2E__.openPath/crsCatalog present");
  throw new Error(
    `mount-readiness gate: timed out after ${timeoutMs}ms waiting for ${missing.join(" and ")}. page url=${page.url()}` +
      (lastEvalError ? `, last evaluate error=${lastEvalError}` : "")
  );
}

// ---------------------------------------------------------------------------------------
// Console DOM helpers -- every one of these reads the RENDERED panel, never the recorder module.
// ---------------------------------------------------------------------------------------

async function ensureConsoleExpanded(page) {
  await page.evaluate(() => {
    const btn = document.querySelector(".console-disclosure");
    if (btn && btn.getAttribute("aria-expanded") !== "true") btn.click();
  });
}

async function ensureConsoleCollapsed(page) {
  await page.evaluate(() => {
    const btn = document.querySelector(".console-disclosure");
    if (btn && btn.getAttribute("aria-expanded") === "true") btn.click();
  });
}

/** Clicks every currently-collapsed `×N` group header (I8) so the real, individual entries behind
 * it are in the DOM to read. One pass suffices: expanding a group never creates a new one. Safe to
 * call repeatedly (already-expanded headers are skipped by the `[aria-expanded="false"]` selector).
 * The `await page.evaluate(...)` itself is what guarantees React's own commit has landed by the
 * time this resolves -- same reasoning regression.mjs's `REOPEN'` step documents (a CDP round trip
 * cannot resolve before at least one full microtask checkpoint on the page has passed). */
/**
 * Waits for two consecutive `requestAnimationFrame` ticks in-page -- the standard technique for
 * "any single already-pending coalesced callback has definitely fired by now" (reviewer gate S1,
 * action-console P7 fixes made the expanded console's own sync `coalesceOncePerFrame`-driven, at
 * most once per frame rather than synchronous-on-notify; a read immediately after an action that
 * triggers a NEW recorder entry can otherwise race a still-pending coalesced frame). One rAF alone
 * is not quite enough to guarantee THIS callback (scheduled via `requestAnimationFrame` from
 * inside a React event handler) has already run by the time ours fires, since ordering between two
 * independently-scheduled rAF callbacks within the same frame is not guaranteed either way; two
 * ticks removes that ambiguity entirely.
 */
async function waitForNextConsoleFrame(page) {
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve(undefined))))
  );
}

/**
 * Expands every currently-collapsed `.console-group-header`. Reviewer gate S5 (action-console P7
 * fixes) made this click itself a recorded class-C action (`console.toggleGroupExpanded` --
 * reflexivity is the point), so this helper now waits for that recording's own coalesced DOM
 * effect to settle (`waitForNextConsoleFrame` above) before returning -- every existing caller
 * already treats this function as "the DOM now reflects every group expanded", which was true
 * unconditionally before S1/S5 and needs this wait to stay true now.
 */
async function expandAllGroups(page) {
  await page.evaluate(() => {
    document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click());
  });
  await waitForNextConsoleFrame(page);
}

/** Every rendered class-A row, oldest first, after expanding every group -- the recorder's own
 * `entries()` is never read directly (this file imports nothing from `src/console/`). */
async function readClassAEntries(page) {
  await expandAllGroups(page);
  return page.evaluate(() =>
    Array.from(document.querySelectorAll(".console-entry-class-a")).map((el) => {
      const pre = el.querySelector(".console-request-text");
      return {
        header: el.querySelector(".console-entry-header")?.textContent ?? null,
        label: el.querySelector(".console-entry-label")?.textContent ?? null,
        requestText: pre?.textContent ?? null,
        truncated: pre?.classList.contains("console-request-truncated") ?? false,
        truncatedReason: el.querySelector(".console-truncated-reason")?.textContent ?? null,
        outcome: el.querySelector(".console-outcome")?.textContent ?? null,
        refusalCode: el.querySelector(".console-refusal .admission-refusal-code")?.textContent ?? null,
        refusalMessage: el.querySelector(".console-refusal .admission-refusal-message")?.textContent ?? null,
        hasCopyButton: el.querySelector(".console-copy-button") !== null,
      };
    })
  );
}

/** Polls `read()` until `done(value)` holds or `CONSOLE_POLL_BOUND_MS` elapses. Returns the last value. */
async function pollConsole(read, done) {
  const start = Date.now();
  while (true) {
    const last = await read();
    if (done(last)) return { ok: true, last };
    if (Date.now() - start >= CONSOLE_POLL_BOUND_MS) return { ok: false, last };
    await sleep(CONSOLE_POLL_INTERVAL_MS);
  }
}

/** The label (known limitation 67), parsed: `Console — N actions`, or with drops `Console — N actions (D dropped: S of data requests, cancels and log lines; O of other entries)`. `count` (N) is null unless the text matches to its end and D = S + O; `dropped` is D, `droppedS` and `droppedO` are S and O; `total` = count + dropped. */
function parseConsoleLabel(text) {
  const m = /Console — (\d+) actions?(?: \((\d+) dropped: (\d+) of data requests, cancels and log lines; (\d+) of other entries\))?$/.exec(text);
  if (!m) return { text, count: null, dropped: 0, droppedS: 0, droppedO: 0, total: null };
  const [d, sd, od] = [m[2], m[3], m[4]].map((x) => Number(x ?? 0));
  if (d !== sd + od) return { text, count: null, dropped: d, droppedS: sd, droppedO: od, total: null };
  return { text, count: Number(m[1]), dropped: d, droppedS: sd, droppedO: od, total: Number(m[1]) + d };
}

async function readConsoleLabel(page) {
  return parseConsoleLabel(await page.evaluate(() => document.querySelector(".console-disclosure")?.textContent ?? ""));
}

/** The console's items in DOM order after expanding every group: a direct child of `.console-entries` that is a
 * single `.console-entry` or a `.console-group` (its header text, `aria-expanded`, and its shown rows). A row's
 * `key` maps one-to-one onto the grouping key (consoleViewModel.ts): class A `a:` + its header; class B and C the
 * class letter + the whole prose; else `u:` + its text. `i` numbers the rows in DOM order. */
async function readItems(page) {
  await expandAllGroups(page);
  const items = await page.evaluate(() => {
    const rowOf = (el) => {
      const k = ["a", "b", "c"].find((x) => el.classList.contains(`console-entry-class-${x}`));
      const t = (sel) => el.querySelector(sel)?.textContent ?? "";
      const key = k === "a" ? `a:${t(".console-entry-header")}` : k ? `${k}:${t(".console-entry-prose")}` : `u:${el.textContent}`;
      return { key, req: k === "a" ? t(".console-request-text") : null };
    };
    return Array.from(document.querySelector(".console-entries")?.children ?? [])
      .filter((c) => c.matches(".console-group, .console-entry"))
      .map((c) => {
        const h = c.querySelector(".console-group-header");
        const rows = Array.from(h ? c.querySelectorAll(".console-entry") : [c]).map(rowOf);
        return { header: h?.textContent ?? null, expanded: h ? h.getAttribute("aria-expanded") === "true" : null, rows };
      });
  });
  let i = 0;
  for (const it of items) for (const r of it.rows) r.i = i++;
  return items;
}

const RESIDENTIAL_PREDICATE = "zone = 'residential'";
// the number of style edits GROUP' makes, each to a distinct fill colour, and the number of `style.set` `record_step` rows it expects above its baseline; at most 3, the fills `stepGroup` lists (re-aimed by kernel/B2-1B-RECORDING-PREREGISTRATION.md Amendment 6)
const GROUP_CALLS = 3;
// Step 6 (c)'s failure name: byte-copied by script from round 71's ruling, never typed.
const GROUP_NOT_EXERCISED = "GROUP': grouping not exercised";

const itemKey = (it) => it.rows[0]?.key ?? null;

/** A residential untiled row: class A `viewport_query` whose request has `bbox` null and the residential predicate
 * (the primary attempt of an Apply, `App.tsx::applyFilter`; tile queries and the recovery re-issue carry a bbox). */
function isResidentialUntiled(r) {
  if (r.key !== "a:viewport_query") return false;
  try {
    const q = JSON.parse(r.req);
    return q.bbox === null && q.unplaced_rows === false && q.filter?.predicate === RESIDENTIAL_PREDICATE;
  } catch {
    return false;
  }
}

/** The window: the rows from the first residential untiled row to the last, with every item that holds them or lies
 * between (`wi`: each item and `n`, its rows inside the window). `first` is the first item's index. */
function windowOf(items) {
  const res = items.flatMap((it, ii) => it.rows.filter(isResidentialUntiled).map((r) => ({ r, ii })));
  const [lo, hi, first] = [res[0]?.r.i, res.at(-1)?.r.i, res[0]?.ii ?? -1];
  const wi = res.length === 0 ? [] : items.slice(first, res.at(-1).ii + 1).map((it) => ({ it, n: it.rows.filter((r) => r.i >= lo && r.i <= hi).length }));
  return { res, wi, lo, hi, first };
}

function callOpenPath(page, path, opts) {
  return page.evaluate(({ p, o }) => window.__SPATIAL_E2E__.openPath(p, o), { p: path, o: opts });
}

// ---------------------------------------------------------------------------------------
// Steps.
// ---------------------------------------------------------------------------------------

/**
 * `HEADER'`: expand the drawer -> `.console-standing-header` present, contains all three required
 * phrases (I9's own "said once at the top" claim, `consoleViewModel.ts`'s `CONSOLE_STANDING_HEADER`).
 * Collapse -> the header (and the whole `.console-entries` subtree it lives in) is absent from the
 * DOM entirely, not merely hidden -- the closed-console invariant (I9: zero per-entry DOM work).
 * Leaves the drawer EXPANDED on return -- every later step in this file reads the DOM directly and
 * needs it open.
 */
async function stepHeader(page) {
  await ensureConsoleCollapsed(page);
  const collapsedHeaderPresent = await page.evaluate(() => document.querySelector(".console-standing-header") !== null);
  if (collapsedHeaderPresent) throw new Error("HEADER': .console-standing-header present while the drawer was collapsed");

  await ensureConsoleExpanded(page);
  const headerText = await page.evaluate(() => document.querySelector(".console-standing-header")?.textContent ?? null);
  if (headerText === null) throw new Error("HEADER': .console-standing-header not present after expanding the drawer");
  const requiredPhrases = ["one transport binding", "session-scoped", "not a script you can run"];
  const missing = requiredPhrases.filter((phrase) => !headerText.includes(phrase));
  if (missing.length > 0) {
    throw new Error(`HEADER': standing header missing phrase(s) ${JSON.stringify(missing)}. Actual: ${JSON.stringify(headerText)}`);
  }

  await ensureConsoleCollapsed(page);
  const headerAbsentAfterCollapse = await page.evaluate(() => document.querySelector(".console-standing-header") === null);
  if (!headerAbsentAfterCollapse) throw new Error("HEADER': .console-standing-header still present after re-collapsing the drawer");

  await ensureConsoleExpanded(page); // leave expanded -- every step below reads the DOM directly
  return `expanded: standing header present with all 3 required phrases; collapsed: header (and .console-entries) absent from the DOM entirely (I9)`;
}

/**
 * `ECHO'`: openPath(filter-zoned.parquet, no opts) -> the console gains class-A entries. The
 * open_dataset entry's `.console-request-text` parses as JSON; deep-key-check against exactly
 * {skp, path, cancel_key, crs_assertion, identity, set_aside_file_id} (the fixture-derived key set: `OpenDatasetRequest`,
 * `skp/types.ts`); `crs_assertion`/`identity` are explicit `null` and `set_aside_file_id` is explicit `false` for a plain open (never omitted --
 * `skp/client.ts::openDataset`'s own discipline). Self-consistency, no hard-coded version: the
 * entry's OWN label version token must equal the parsed request's OWN `skp` field.
 */
async function stepEcho(page, ctx) {
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.openPath(p), FIXTURE_SMALL);
  if (outcome.kind !== "admitted") {
    throw new Error(`ECHO': openPath(${FIXTURE_SMALL}) returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
  }

  const entries = await readClassAEntries(page);
  const openEntries = entries.filter((e) => e.header === "open_dataset");
  const last = openEntries[openEntries.length - 1];
  if (!last) throw new Error("ECHO': no open_dataset class-A entry found in the DOM after openPath");
  if (last.truncated || last.requestText === null) {
    throw new Error(`ECHO': open_dataset entry unexpectedly truncated or empty: ${JSON.stringify(last)}`);
  }

  let parsed;
  try {
    parsed = JSON.parse(last.requestText);
  } catch (e) {
    throw new Error(`ECHO': .console-request-text did not parse as JSON: ${e.message}\nText: ${last.requestText}`);
  }
  const actualKeys = Object.keys(parsed).sort();
  const expectedKeys = ["cancel_key", "crs_assertion", "identity", "path", "set_aside_file_id", "skp"].sort();
  if (JSON.stringify(actualKeys) !== JSON.stringify(expectedKeys)) {
    throw new Error(`ECHO': key set mismatch. Expected ${JSON.stringify(expectedKeys)}, got ${JSON.stringify(actualKeys)}`);
  }
  if (parsed.crs_assertion !== null) throw new Error(`ECHO': crs_assertion was not explicit null: ${JSON.stringify(parsed.crs_assertion)}`);
  if (parsed.identity !== null) throw new Error(`ECHO': identity was not explicit null: ${JSON.stringify(parsed.identity)}`);
  if (parsed.set_aside_file_id !== false) throw new Error(`ECHO': set_aside_file_id was not explicit false: ${JSON.stringify(parsed.set_aside_file_id)}`);

  const labelMatch = /^SKP (\S+) · control plane$/.exec(last.label ?? "");
  if (!labelMatch) throw new Error(`ECHO': .console-entry-label did not match the expected shape. Actual: ${JSON.stringify(last.label)}`);
  if (labelMatch[1] !== parsed.skp) {
    throw new Error(`ECHO': label version token "${labelMatch[1]}" !== the entry's OWN parsed "skp" field "${parsed.skp}"`);
  }

  ctx.echoSkpVersion = parsed.skp;
  return (
    `open_dataset request parses as JSON with exactly {skp, path, cancel_key, crs_assertion, identity}; ` +
    `crs_assertion/identity explicit null; label version "${labelMatch[1]}" === the entry's own parsed skp ` +
    `field (self-consistent, no hard-coded version anywhere in this suite)`
  );
}

/**
 * `TWOCMD'`: after the ONE openPath call ECHO' already performed, the console shows BOTH
 * open_dataset AND describe entries (the one-click-two-commands truth Part J's J1 judges). No new
 * openPath here -- this step only re-reads the DOM state ECHO' already produced. describe's own
 * request parses with exactly {skp, dataset} (`DescribeRequest`, `skp/types.ts`).
 */
async function stepTwoCmd(page) {
  const entries = await readClassAEntries(page);
  const hasOpen = entries.some((e) => e.header === "open_dataset");
  if (!hasOpen) throw new Error("TWOCMD': no open_dataset entry present (ECHO' should have produced one)");

  const describeEntries = entries.filter((e) => e.header === "describe");
  const last = describeEntries[describeEntries.length - 1];
  if (!last) throw new Error("TWOCMD': no describe entry present from the SAME openPath call");
  if (last.truncated || last.requestText === null) {
    throw new Error(`TWOCMD': describe entry unexpectedly truncated or empty: ${JSON.stringify(last)}`);
  }
  const parsed = JSON.parse(last.requestText);
  const actualKeys = Object.keys(parsed).sort();
  if (JSON.stringify(actualKeys) !== JSON.stringify(["dataset", "skp"])) {
    throw new Error(`TWOCMD': describe key set mismatch. Got ${JSON.stringify(actualKeys)}`);
  }
  return `both open_dataset AND describe entries present from the ONE openPath call; describe's request parses with exactly {skp, dataset}`;
}

/**
 * `HEXLIM'`: a real mouse pan (the same gesture regression.mjs's own A5'/A6' drive) issues a real
 * `viewport_query` with a non-null bbox -- the newest such entry's parsed text: bbox members are
 * 16-lowercase-hex strings (`HexF64`, `skp/codec.ts`); `limit` is a string of digits or `null`
 * (`skp/client.ts::viewportQuery` always sends `null` for a pan/zoom-driven query in this cut, but
 * this asserts the allowed SHAPE, not the specific value). Also asserts from the RAW pretty-printed
 * text that each hex value survives quoted verbatim (I5: no scalar prettified inside copy text).
 */
async function stepHexlim(page, consoleHandle) {
  const rect = await page.evaluate(() => {
    const el = document.querySelector(".working-canvas");
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  });
  if (!rect) throw new Error("HEXLIM': .working-canvas not found");
  const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };

  await page.mouse.move(center.x, center.y);
  await page.mouse.down();
  await page.mouse.move(center.x + 90, center.y + 45, { steps: 8 });
  await page.mouse.up();
  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 1500, timeoutMs: 15_000 });

  const entries = await readClassAEntries(page);
  const vqEntries = entries.filter((e) => e.header === "viewport_query");
  const last = vqEntries[vqEntries.length - 1];
  if (!last) throw new Error("HEXLIM': no viewport_query class-A entry found after panning");
  if (last.truncated || last.requestText === null) {
    throw new Error(`HEXLIM': viewport_query entry unexpectedly truncated or empty: ${JSON.stringify(last)}`);
  }

  const parsed = JSON.parse(last.requestText);
  const actualKeys = Object.keys(parsed).sort();
  // skp/0.6 added `columns`, always present (`protocol/skp/SKP-V0.md`); the shell's callers pass the open's projection set, `null` where no column is projectable.
  // skp/0.23 added `unplaced_rows`, always present; `true` only in the session's own request for the unplaced rows.
  // Their values are not asserted here, only the key list.
  const expectedKeys = ["bbox", "bbox_crs", "columns", "dataset", "filter", "limit", "skp", "unplaced_rows"].sort();
  if (JSON.stringify(actualKeys) !== JSON.stringify(expectedKeys)) {
    throw new Error(`HEXLIM': key set mismatch. Expected ${JSON.stringify(expectedKeys)}, got ${JSON.stringify(actualKeys)}`);
  }

  const hex16 = /^[0-9a-f]{16}$/;
  let bboxNote;
  if (parsed.bbox === null) {
    bboxNote = "bbox null (no non-null hex members to check this run)";
  } else {
    for (const key of ["xmin", "ymin", "xmax", "ymax"]) {
      const value = parsed.bbox[key];
      if (typeof value !== "string" || !hex16.test(value)) {
        throw new Error(`HEXLIM': bbox.${key} is not a 16-lowercase-hex string: ${JSON.stringify(value)}`);
      }
      if (!last.requestText.includes(`"${value}"`)) {
        throw new Error(`HEXLIM': raw text does not contain bbox.${key}'s value quoted verbatim ("${value}") -- prettification suspected`);
      }
    }
    bboxNote = `bbox 4x16-lowercase-hex (xmin=${parsed.bbox.xmin}, ymin=${parsed.bbox.ymin}, xmax=${parsed.bbox.xmax}, ymax=${parsed.bbox.ymax}), each verified quoted verbatim in the raw text`;
  }

  if (parsed.limit !== null && !/^[0-9]+$/.test(parsed.limit)) {
    throw new Error(`HEXLIM': limit is neither null nor a digits-only string: ${JSON.stringify(parsed.limit)}`);
  }

  return `after a real pan: ${bboxNote}; limit=${JSON.stringify(parsed.limit)} (digits-string-or-null, both allowed)`;
}

/**
 * `REFUSAL'`: an invalid predicate through `queryWithFilter` (`skp.filter_unknown_column`, the same
 * predicate filter.mjs/filter-panel.mjs already establish triggers this refusal) -> the class-A
 * viewport_query entry's `.console-outcome` reads "refused"; `.console-refusal` shows the SAME
 * typed code and verbatim message `queryWithFilter`'s own returned outcome carries -- compared to
 * that live value, never a hard-coded literal.
 */
async function stepRefusal(page) {
  const predicate = "bogus_column_xyz = 1";
  const outcome = await page.evaluate((p) => window.__SPATIAL_E2E__.queryWithFilter(p), predicate);
  if (outcome.kind !== "refused") {
    throw new Error(`REFUSAL': queryWithFilter("${predicate}") returned ${JSON.stringify(outcome)}, expected {kind:"refused"}`);
  }

  // The refused entry reaches the DOM after the hook returns (the candidate arm), so poll for it with a
  // declared bound: a refused `viewport_query` row whose refusal block is rendered. Not a fixed sleep.
  const refusedRows = (entries) => entries.filter((e) => e.header === "viewport_query" && e.outcome === "refused" && e.refusalCode !== null);
  const polled = await pollConsole(() => readClassAEntries(page), (entries) => refusedRows(entries).length > 0);
  if (!polled.ok) {
    const label = await readConsoleLabel(page);
    throw new Error(
      `REFUSAL': no refused viewport_query class-A entry with its refusal block within the declared bound ` +
        `(${CONSOLE_POLL_BOUND_MS}ms, polled every ${CONSOLE_POLL_INTERVAL_MS}ms); console label count=${label.count} dropped=${label.dropped}`
    );
  }
  const refusedVq = refusedRows(polled.last);
  const last = refusedVq[refusedVq.length - 1];
  if (last.refusalCode !== outcome.refusal.code) {
    throw new Error(`REFUSAL': DOM refusal code "${last.refusalCode}" !== queryWithFilter's own outcome.refusal.code "${outcome.refusal.code}"`);
  }
  if (last.refusalMessage !== outcome.refusal.message) {
    throw new Error(
      `REFUSAL': DOM refusal message not verbatim.\nDOM:      ${last.refusalMessage}\nOutcome:  ${outcome.refusal.message}`
    );
  }
  return `queryWithFilter("${predicate}") refused ${outcome.refusal.code}; .console-outcome reads "refused"; .console-refusal shows the SAME typed code + verbatim message the returned outcome itself carries (self-consistent)`;
}

/** A fresh, non-existent `<parent>/bundle` destination under its own freshly-created parent --
 * mirrors publish.mjs's own `freshDestination` helper (`resolve_destination` requires the parent to
 * exist and the destination itself not to). */
function freshDestination(label) {
  const parent = join(PUBLISH_OUT_DIR, `${label}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`);
  mkdirSync(parent, { recursive: true });
  return join(parent, "bundle");
}

/**
 * `CLASSB'`: `publishSummary`, then `publishExportWithDestination` (the dev seam) into a destination folder that already exists (the host answers `name-taken` and writes nothing)
 * -> a class-B entry appears naming `binding_publish_export_e2e_destination`. No `.console-copy-button` inside it; no `{` anywhere in
 * its rendered row text (I6: no JSON block, ADR-024's fence); its citation contains "not callable".
 * The destination path string itself appears NOWHERE in the console DOM (`.console-panel`'s own
 * `textContent`) -- the fence, proven at the UI, not merely asserted about the registry table.
 *
 * Checked in BOTH the raw form and its JSON-escaped form (`JSON.stringify(destination).slice(1,
 * -1)` -- reviewer gate S6, action-console P7 fixes): on Windows the destination contains `\`
 * separators, which read as literal characters in the raw path but as `\\` once JSON-escaped
 * (e.g. inside a `JSON.stringify`'d argument object some other display path might render); a raw
 * path is NOT a substring of its own escaped form (each `\` no longer matches the doubled `\\`),
 * so checking only the raw form could miss a leak that only ever appeared escaped.
 */
async function stepClassB(page) {
  const destination = freshDestination("console-classb");
  const destinationEscaped = JSON.stringify(destination).slice(1, -1);
  mkdirSync(destination);
  const outcome = await page.evaluate(async ({ d }) => {
    const taken = await window.__SPATIAL_E2E__.publishSummary("whole");
    return taken.status === "summary" ? window.__SPATIAL_E2E__.publishExportWithDestination(d, taken.summary.summary_digest, "whole") : taken;
  }, { d: destination });
  if (outcome.status !== "name-taken") throw new Error(`CLASSB': publishSummary then publishExportWithDestination returned ${JSON.stringify(outcome)}, expected {status:"name-taken"}`);

  await expandAllGroups(page);
  const result = await page.evaluate(
    ({ command, destinationPath, destinationPathEscaped }) => {
      const entries = Array.from(document.querySelectorAll(".console-entry-class-b"));
      const matches = entries.filter((el) => (el.querySelector(".console-entry-prose")?.textContent ?? "").includes(command));
      const last = matches[matches.length - 1] ?? null;
      const panelText = document.querySelector(".console-panel")?.textContent ?? "";
      return {
        found: last !== null,
        prose: last?.querySelector(".console-entry-prose")?.textContent ?? null,
        citation: last?.querySelector(".console-entry-citation")?.textContent ?? null,
        hasCopyButton: last ? last.querySelector(".console-copy-button") !== null : false,
        entryHasBrace: last ? last.textContent.includes("{") : null,
        destinationLeakedRaw: panelText.includes(destinationPath),
        destinationLeakedEscaped: panelText.includes(destinationPathEscaped),
      };
    },
    { command: "binding_publish_export_e2e_destination", destinationPath: destination, destinationPathEscaped: destinationEscaped }
  );
  if (!result.found) throw new Error("CLASSB': no .console-entry-class-b entry naming binding_publish_export_e2e_destination found");
  if (result.hasCopyButton) throw new Error("CLASSB': a .console-copy-button was present inside the class-B entry");
  if (result.entryHasBrace) throw new Error(`CLASSB': the class-B entry row's rendered text contained "{". Full result: ${JSON.stringify(result)}`);
  if (result.citation === null || !result.citation.includes("not callable")) {
    throw new Error(`CLASSB': citation missing "not callable". Actual: ${JSON.stringify(result.citation)}`);
  }
  if (result.destinationLeakedRaw || result.destinationLeakedEscaped) {
    throw new Error(
      `CLASSB': the destination path "${destination}" appeared somewhere in .console-panel's own DOM text ` +
      `(raw: ${result.destinationLeakedRaw}, JSON-escaped: ${result.destinationLeakedEscaped})`
    );
  }
  return `publishExportWithDestination -> class-B entry names binding_publish_export_e2e_destination ("${result.prose}"); no copy button; no "{" anywhere in the row; citation contains "not callable"; destination path absent from the whole .console-panel DOM (checked raw and JSON-escaped)`;
}

/**
 * `CLASSC'`: a real style edit through the rendered `.style-panel` DOM (`style.mjs`'s own proven
 * `page.fill` technique for `type="color"`) -> a class-A `record_step` entry for that edit reaches
 * `ok`, and no class-C entry with an "ADR-022" owner is written for it.
 *
 * Re-aimed at B2 piece 1b by the human's 2026-10-15 ruling (round 1b, item 1, recorded in
 * kernel/B2-1B-RECORDING-PREREGISTRATION.md Amendment 6). Before, a style edit wrote a class-C row
 * (statement "no API equivalent", owner "ADR-022") and this step asserted that row. Now a committed
 * style edit is recorded through `record_step` (`App.tsx` `handleStyleCommit`), a class-A row, and the
 * five style rows left the class-C table (`surfaceRegistry.ts`). Since correction round 1
 * (Amendment 8), one of them, `style.resetToDefault`, is back in the class-C table for a Reset that
 * changes nothing; its owner names docs/03, not ADR-022, and no style edit writes it. The step keeps
 * its purpose: the console shows what a real style edit really wrote. The record is asynchronous (a
 * step queue), so the step polls with the suite's bounded poll.
 *
 * The class-A row is matched by its rendered request text (`style.set`, `fillColor`, the value filled),
 * and a new matching row must appear after the edit (the count rises), so a row from an earlier edit
 * cannot satisfy it. `expandAllGroups` clicks collapsed group headers, which records class-C
 * `console.toggleGroupExpanded` rows of its own; the ADR-022 check below looks for a class-C row with
 * that owner, which no such row has.
 */
async function stepClassC(page) {
  // RECORDED MUTATION, OBSERVED BY THE CUSTODIAN at 7b547f90 (e2e run 2): in
  // src/App.tsx `handleStyleCommit`, stop enqueuing the `style.set` step (remove the `stepQueue.enqueue` in the loop).
  // CLASSC' must then fail with "no new class-A record_step row ... reached ok". Revert afterwards.
  // Milestone 1 re-aim (the human's Decision A; PRE-REGISTRATION Amendment 6, OPEN-3 (a) as `style.mjs` has it): Style is
  // the Inspector's own tab, hidden until selected, so a real fill needs a real click on the tab first.
  const FILL = "#112233";
  const isFillStep = (e) => {
    if (e.header !== "record_step" || e.requestText === null) return false;
    try {
      const p = JSON.parse(e.requestText);
      return p.intent?.action === "style.set" && p.intent?.params?.property === "fillColor" && p.intent?.params?.value === FILL;
    } catch {
      return false;
    }
  };
  const before = (await readClassAEntries(page)).filter(isFillStep).length;

  await page.click("#inspector-tab-style");
  await page.evaluate(() => {
    const btn = document.querySelector(".style-disclosure");
    if (btn && btn.getAttribute("aria-expanded") !== "true") btn.click();
  });
  const fillColorPresent = await page.evaluate(() => document.querySelector(".style-fill-color") !== null);
  if (!fillColorPresent) throw new Error("CLASSC': .style-fill-color not present after expanding the style panel");
  await page.fill(".style-fill-color", FILL);
  // Back to the Layer tab the suite's later steps were written with (REGRESS' re-runs `regression.mjs` on this same page); the
  // one click above must change nothing else.
  await page.click("#inspector-tab-layer");

  const found = await pollConsole(
    async () => (await readClassAEntries(page)).filter(isFillStep),
    (matches) => matches.length > before && matches[matches.length - 1].outcome === "ok"
  );
  const last = found.last[found.last.length - 1];
  if (!found.ok) {
    throw new Error(
      `CLASSC': no new class-A record_step row for the style.set fillColor ${FILL} edit reached ok within ${CONSOLE_POLL_BOUND_MS}ms ` +
        `(matching rows before ${before}, after ${found.last.length}, last outcome ${JSON.stringify(last?.outcome ?? null)})`
    );
  }
  const classC = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".console-entry-class-c")).map((el) => el.querySelector(".console-entry-owner")?.textContent ?? "")
  );
  const adr022 = classC.filter((o) => o.includes("ADR-022"));
  if (adr022.length !== 0) throw new Error(`CLASSC': ${adr022.length} class-C entr(y/ies) with an ADR-022 owner remain: ${JSON.stringify(adr022)}`);
  return `style.setFillColor ${FILL} -> a new class-A record_step entry (matching rows ${before} -> ${found.last.length}) with outcome "${last.outcome}"; no class-C entry with an ADR-022 owner`;
}

/**
 * `GROUP'`: three style edits; the class-A `record_step` rows they record are asserted by what they ARE
 * inside their window, never by counting every `.console-group-header`. Same purpose as before: adjacent
 * identical console rows coalesce into one group (`consoleViewModel.ts`'s `groupConsecutiveEntries`; the
 * grouping key of a class-A row is its command, so rows of one command with different request text group).
 *
 * Re-aimed at B2 piece 1b by the human's 2026-10-15 ruling (round 1b, item 1; Amendment 6). Before, the
 * step made GROUP_CALLS identical `queryWithFilter` calls and asserted the group their three residential
 * untiled `viewport_query` rows formed (Amendment 2 item 2, round 71). Now each issued Apply also writes a
 * `record_step` row between its queries, so those rows interleave and cannot be adjacent (run 1: single
 * viewport_query, single record_step, alternating). The smallest re-aim that still exercises coalescing is
 * to make the repeated action one whose only row is the repeated one: a committed style edit writes exactly
 * one class-A `record_step` row and no query, so GROUP_CALLS style edits to distinct fill colours give GROUP_CALLS adjacent `record_step` rows.
 * The window, `group` (each group is `×N` for its N >= 2 rows of one key), `split run` (no two adjacent
 * items in the window, nor the first and the item before it, share a key), the not-exercised name, `parse`
 * (each class-A row in the window parses on its own, I8) and `capacity` are all kept. Not weakened: a
 * window whose rows are not grouped still fails by name, at `split run` when two adjacent items share a key,
 * and otherwise at the not-exercised name. Rows from CLASSC''s earlier edit may join
 * the same run, so the window is all `style.set` step rows, expected to be the baseline count plus
 * GROUP_CALLS.
 *
 * Added by the human's 2026-10-16 direction (Amendment 7): the class-C proof the earlier CLASSC' gave now
 * sits here. After the group is found, one click on its header must write exactly one entry (the console
 * label's total, read without any click, rises by 1) and that entry is the class-C row for
 * `console.toggleGroupExpanded`, owner naming docs/03, statement containing "no API equivalent".
 */
async function stepGroup(page, consoleHandle) {
  // RECORDED MUTATION, OBSERVED BY THE CUSTODIAN at 7b547f90 (e2e run 2) and again at 3dfc1a0e (e2e run 3): in
  // src/console/consoleViewModel.ts `groupConsecutiveEntries`, stop coalescing (emit every entry as its own single item).
  // GROUP' then fails by name at its `split run` check. Reverted afterwards.
  // RECORDED MUTATION 2, OBSERVED BY THE CUSTODIAN at 3dfc1a0e (e2e run 3; the human's 2026-10-16 direction,
  // Amendment 7): in src/console/ConsolePanel.tsx `ConsoleGroupRow`, remove the header click's
  // `recordNamed("gui-action", "console.toggleGroupExpanded");` call. GROUP' must then fail with a message
  // starting "GROUP': toggle" (no entry written by the click). Revert afterwards.
  const isStyleStep = (r) => {
    if (r.key !== "a:record_step") return false;
    try {
      return JSON.parse(r.req).intent?.action === "style.set";
    } catch {
      return false;
    }
  };
  const styleWindow = (items) => {
    const res = items.flatMap((it, ii) => it.rows.filter(isStyleStep).map((r) => ({ r, ii })));
    const [lo, hi, first] = [res[0]?.r.i, res.at(-1)?.r.i, res[0]?.ii ?? -1];
    const wi = res.length === 0 ? [] : items.slice(first, res.at(-1).ii + 1).map((it) => ({ it, n: it.rows.filter((r) => r.i >= lo && r.i <= hi).length }));
    return { res, wi, lo, hi, first };
  };

  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 1500, timeoutMs: 15_000 });
  const baseline = await readConsoleLabel(page);
  const baseRes = styleWindow(await readItems(page)).res.length;

  await page.click("#inspector-tab-style");
  await page.evaluate(() => {
    const btn = document.querySelector(".style-disclosure");
    if (btn && btn.getAttribute("aria-expanded") !== "true") btn.click();
  });
  const fills = ["#223344", "#334455", "#445566"].slice(0, GROUP_CALLS);
  for (const [i, fill] of fills.entries()) {
    const present = await page.evaluate(() => document.querySelector(".style-fill-color") !== null);
    if (!present) throw new Error(`GROUP': .style-fill-color not present before style edit #${i + 1} of ${GROUP_CALLS}`);
    await page.fill(".style-fill-color", fill);
  }
  await page.click("#inspector-tab-layer");

  const found = await pollConsole(
    async () => ({ items: await readItems(page), label: await readConsoleLabel(page) }),
    ({ items }) => {
      const w = styleWindow(items);
      return w.res.length === baseRes + GROUP_CALLS && !w.wi.some((x) => x.it.expanded === false);
    }
  );
  const { items, label } = found.last;
  if (label.count === null || baseline.count === null) {
    throw new Error(`GROUP': label: the Console's label did not parse (baseline ${JSON.stringify(baseline.text)}; now ${JSON.stringify(label.text)})`);
  }
  // No row GROUP' reads that was recorded since its baseline can have been evicted: at most one ring's M entries came
  // since (each ring still holds every entry of its own kind recorded since), or each kind's drops since the baseline
  // are within what each ring held at least at the baseline, its held count less M (the other ring holds at most M).
  const R = label.total - baseline.total;
  const dropS = label.droppedS - baseline.droppedS, dropO = label.droppedO - baseline.droppedO, room = baseline.count - MAX_CONSOLE_ENTRIES;
  if (R > MAX_CONSOLE_ENTRIES && !(dropO <= room && dropS <= room)) {
    throw new Error(`GROUP': capacity: ${R} entries were recorded since the baseline (label total ${label.total} - ${baseline.total}), more than each ring's ${MAX_CONSOLE_ENTRIES}, and the drops since then, ${dropS} of the stream kind and ${dropO} of the other, are not both within the ${room} each ring held at least`);
  }
  const capacityBranch = R <= MAX_CONSOLE_ENTRIES ? `R=${R} <= ${MAX_CONSOLE_ENTRIES}; the drops since the baseline, ${dropS} of the stream kind and ${dropO} of the other` : `R=${R} > ${MAX_CONSOLE_ENTRIES}, but the drops since the baseline, ${dropS} of the stream kind and ${dropO} of the other, are each <= ${room}`;
  const w = styleWindow(items);
  const rowsIn = items.flatMap((it) => it.rows).filter((r) => r.i >= w.lo && r.i <= w.hi);
  if (!found.ok) {
    throw new Error(
      `GROUP': presence: expected ${baseRes + GROUP_CALLS} style.set record_step rows (${baseRes} before plus ${GROUP_CALLS}) and no collapsed group in their window within ${CONSOLE_POLL_BOUND_MS}ms (polled every ${CONSOLE_POLL_INTERVAL_MS}ms), ` +
        `found ${w.res.length}, held by items ${JSON.stringify(w.res.map((x) => `${x.ii}:${items[x.ii].header ?? "single"}`))}; ` +
        `keys from the first found row to the last: ${JSON.stringify(rowsIn.map((r) => r.key.slice(0, 48)))}; console label total ${label.total} (baseline ${baseline.total}, R=${R})`
    );
  }

  for (const { it } of w.wi) {
    const N = it.rows.length;
    if (it.header !== null && (N < 2 || it.header !== `×${N}` || new Set(it.rows.map((r) => r.key)).size !== 1)) {
      throw new Error(`GROUP': group: a group in the window reads ${JSON.stringify(it.header)} for ${N} row(s) of keys ${JSON.stringify([...new Set(it.rows.map((r) => r.key.slice(0, 48)))])}; expected "×${N}", N >= 2, one key`);
    }
  }
  const prev = items[w.first - 1];
  const chain = (prev && itemKey(prev) !== null ? [prev] : []).concat(w.wi.map((x) => x.it));
  chain.forEach((it, k) => {
    if (k > 0 && itemKey(it) === itemKey(chain[k - 1])) {
      throw new Error(`GROUP': split run: two adjacent items in the window share the key ${JSON.stringify(itemKey(it).slice(0, 60))}; a run of consecutive identical entries forms one item`);
    }
  });
  const exercised = w.wi.filter((x) => x.it.header !== null && x.n >= 2).length;
  const summary = w.wi.map((x) => `${x.it.header ?? "single"} ${itemKey(x.it)?.slice(0, 40)} x${x.n}`);
  if (exercised === 0) throw new Error(`${GROUP_NOT_EXERCISED}: no group in the window shows two or more rows inside it; window items: ${JSON.stringify(summary)}`);
  for (const r of rowsIn.filter((x) => x.key.startsWith("a:"))) {
    try {
      JSON.parse(r.req);
    } catch (e) {
      throw new Error(`GROUP': parse: the request text of a ${r.key} row in the window did not parse on its own: ${e.message}`);
    }
  }

  // The group-toggle class-C proof (the human's 2026-10-16 direction, Amendment 7). One click on a found
  // group's header; what it wrote is counted from the console label's entry total (a read that clicks
  // nothing), never from a read that expands groups.
  const groupIdx = w.wi.findIndex((x) => x.it.header !== null);
  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 1500, timeoutMs: 15_000 });
  const beforeClick = await readConsoleLabel(page);
  const clicked = await page.evaluate((ii) => {
    const kids = Array.from(document.querySelector(".console-entries")?.children ?? []).filter((c) => c.matches(".console-group, .console-entry"));
    const h = kids[ii]?.querySelector(".console-group-header");
    if (!h) return false;
    h.click();
    return true;
  }, w.first + groupIdx);
  if (!clicked) throw new Error(`GROUP': toggle: no group header at item ${w.first + groupIdx} to click`);
  const wrote = await pollConsole(() => readConsoleLabel(page), (l) => l.total !== null && l.total >= beforeClick.total + 1);
  if (!wrote.ok) {
    throw new Error(`GROUP': toggle: one click on a group header wrote no console entry within ${CONSOLE_POLL_BOUND_MS}ms (label total ${beforeClick.total} before, ${wrote.last.total} after)`);
  }
  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 1500, timeoutMs: 15_000 });
  const afterClick = await readConsoleLabel(page);
  if (afterClick.total - beforeClick.total !== 1) {
    throw new Error(`GROUP': toggle: one click on a group header wrote ${afterClick.total - beforeClick.total} console entries (label total ${beforeClick.total} -> ${afterClick.total}), expected exactly 1`);
  }
  // The newest item holds that one entry. Read it without any click that records; when it is a coalesced
  // group, expand it once (that click records a row after it, and the click's own row keeps its index).
  const readNewest = (rowIndex) =>
    page.evaluate((idx) => {
      const kids = Array.from(document.querySelector(".console-entries")?.children ?? []).filter((c) => c.matches(".console-group, .console-entry"));
      const last = kids.at(-1);
      const h = last?.querySelector(".console-group-header") ?? null;
      const rows = Array.from(last?.matches(".console-entry") ? [last] : (last?.querySelectorAll(".console-entry") ?? []));
      const row = idx === null ? rows[0] : rows[idx];
      return {
        header: h?.textContent ?? null,
        expanded: h ? h.getAttribute("aria-expanded") === "true" : null,
        rowCount: rows.length,
        classC: row?.classList.contains("console-entry-class-c") ?? false,
        prose: row?.querySelector(".console-entry-prose")?.textContent ?? null,
        owner: row?.querySelector(".console-entry-owner")?.textContent ?? null,
      };
    }, rowIndex);
  let newest = await readNewest(null);
  if (newest.header !== null) {
    const n = Number(/^×(\d+)$/.exec(newest.header)?.[1]);
    if (newest.expanded === false) {
      await page.evaluate(() => {
        const kids = Array.from(document.querySelector(".console-entries")?.children ?? []).filter((c) => c.matches(".console-group, .console-entry"));
        kids.at(-1)?.querySelector(".console-group-header")?.click();
      });
      await waitForNextConsoleFrame(page);
    }
    newest = await readNewest(n - 1);
  }
  if (!newest.classC || !(newest.owner ?? "").includes("docs/03") || !(newest.prose ?? "").includes("no API equivalent")) {
    throw new Error(`GROUP': toggle: the entry the click wrote is not the class-C row for console.toggleGroupExpanded: ${JSON.stringify(newest)}`);
  }

  const distinct = new Set(w.res.map((x) => x.r.req)).size;
  return `${GROUP_CALLS} style edits -> window items (key, rows inside): ${JSON.stringify(summary)}; ${exercised} group(s) show 2+ rows inside the window; ${distinct} distinct text(s) among the ${w.res.length} style.set record_step rows; capacity: ${capacityBranch}; one group-header click wrote 1 entry (label total ${beforeClick.total} -> ${afterClick.total}), a class-C row with owner ${JSON.stringify(newest.owner)} and a statement containing "no API equivalent"`;
}

/**
 * `LABEL'` (known limitation 67): the label's drop form, read once for real. Opens `filter-zoned.parquet` again, settles
 * (quiet 3000 ms, bound 45 s), and asserts that the label parses, that D = S + O and that S > 0: a first look adds more
 * data requests, cancels and log lines than the stream ring holds, so the label must show them dropped. Not mutated:
 * under the swap of the two counts (M-11 of the Console form, governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md) it passes whenever the other ring has also dropped entries by now.
 */
async function stepLabel(page, consoleHandle) {
  // Opens over changes: the fill colour is still unsaved, since COPYTRUNC''s open is refused.
  const outcome = await openOverChanges(page, FIXTURE_SMALL);
  if (outcome.kind !== "admitted") throw new Error(`LABEL': openPath(${FIXTURE_SMALL}) returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
  await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 45_000 });
  const label = await readConsoleLabel(page);
  if (label.count === null) throw new Error(`LABEL': the Console's label does not parse, or its D is not S + O (${JSON.stringify(label.text)})`);
  if (!(label.droppedS > 0)) throw new Error(`LABEL': the stream ring did not overflow in this run; the label's drop form was not exercised (${JSON.stringify(label.text)})`);
  return `the label parses with D = S + O and S > 0: ${JSON.stringify(label.text)}`;
}

// ---------------------------------------------------------------------------------------
// MEASURE' (known limitation 67; section 6 of the Console form, governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md, which the form means below): what one first look adds to each ring, by dataset and window.
// Opt-in (CONSOLE_MEASURE=1) and run after the human's sitting; the figures are lower bounds, not performance claims.
// ---------------------------------------------------------------------------------------

const FIXTURE_100K = FIXTURE_SMALL.replace("filter-zoned.parquet", "100k-happy-path.parquet");
const MEASURE_WINDOWS = [[1280, 800], [1024, 640], [1366, 768], [1920, 1080]];
const MEASURE_RUNS_PER_CELL = 3;
const MEASURE_SETTLE = { quietMs: 3000, timeoutMs: 60_000 };
const MEASURE_READ_BOUND_MS = 30_000;
// The registry's own statements for the Console's two toggles (`console/surfaceRegistry.ts`'s `console.togglePanelExpanded` and `console.toggleGroupExpanded` rows), restated here (this file imports nothing from `src/console/`); a row is told by its whole statement, never by a part another row's statement shares.
const TOGGLE_STATEMENTS = new Set([
  "no API equivalent exists -- ConsolePanel's own collapsed/expanded disclosure is pure view state (reflexive by design: the console records its own toggles the same as every other panel's).",
  "no API equivalent exists -- a coalesced ×N group's own expand/collapse disclosure is pure view state, local to that group's row.",
]);

const labelAfterFrames = (page) =>
  page.evaluate(async () => {
    await Promise.race([new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), new Promise((r) => setTimeout(r, 500))]);
    return document.querySelector(".console-disclosure")?.textContent ?? "";
  });

/** B and P0 (the form's Amendment 9, section 6's "P0's wait"): in one `page.evaluate`, reads the label at each animation frame, from the `minFrames`-th frame on, until it parses and, when `atLeast` is not null, its N + O is at least `atLeast`; returns `{ text, readings, ms }`. After `MEASURE_READ_BOUND_MS` from the start of the wait a timer ends the wait with `{ miss: true, text, readings, ms }`, `text` being the last reading, or empty when no frame was read; the timer reads nothing and never gives a reading. The bound is a harness bound, not a latency claim. */
const labelAtFrames = (page, { minFrames, atLeast }) => page.evaluate(({ minFrames, atLeast, boundMs }) => new Promise((resolve) => {
  const t0 = performance.now(), re = /Console — (\d+) actions?(?: \((\d+) dropped: (\d+) of data requests, cancels and log lines; (\d+) of other entries\))?$/;
  let frames = 0, readings = 0, text = "", done = false;
  const end = (miss) => { if (done) return; done = true; clearTimeout(timer); resolve({ ...(miss ? { miss: true } : {}), text, readings, ms: Math.round(performance.now() - t0) }); };
  const timer = setTimeout(() => end(true), boundMs);
  const tick = () => {
    if (done) return;
    if (++frames >= minFrames) {
      text = document.querySelector(".console-disclosure")?.textContent ?? "";
      readings++;
      const m = re.exec(text), [d, s, o] = m ? [m[2], m[3], m[4]].map((x) => Number(x ?? 0)) : [0, 0, 0];
      if (m && d === s + o && (atLeast === null || Number(m[1]) + o >= atLeast)) return end(false);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { minFrames, atLeast, boundMs: MEASURE_READ_BOUND_MS });

async function setConsoleExpanded(page, want) {
  await page.evaluate((w) => {
    const t = document.querySelector(".console-disclosure");
    if (t && (t.getAttribute("aria-expanded") === "true") !== w) t.click();
  }, want);
}

/** One reading after P1 (the form's section 6, "The reading after P1", and section 2.5's R1 with P0 in place of R0): two frames after the last, in one `page.evaluate`. It opens the Console if closed (`{ opened }`); reads the label (N2, S2, O2); with a = (N2 - N0) + (O2 - O0) and L = a + min(M, S2 - S0), clicks the closed group headers among the last L rendered entries, walking from the end. Discarded (`{ discard }`, no click) unless the rendered entries sum to N2. Returns the last L rows when it kept and clicked nothing. */
const readConsoleAfterP1 = (page, [n0, s0, o0]) => page.evaluate(async ([n0, s0, o0, M]) => {
  await Promise.race([new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))), new Promise((r) => setTimeout(r, 500))]);
  const toggle = document.querySelector(".console-disclosure");
  if (toggle?.getAttribute("aria-expanded") !== "true") { toggle?.click(); return { opened: true }; }
  const text = toggle.textContent ?? "", m = /Console — (\d+) actions?(?: \((\d+) dropped: (\d+) of data requests, cancels and log lines; (\d+) of other entries\))?$/.exec(text);
  const [d, s2, o2] = m ? [m[2], m[3], m[4]].map((x) => Number(x ?? 0)) : [0, 0, 0];
  if (!m || d !== s2 + o2) return { unreadable: true, text };
  const n2 = Number(m[1]), a = n2 - n0 + (o2 - o0), L = Math.min(n2, a + Math.min(M, s2 - s0));
  const rowOf = (el) => { const k = ["a", "b", "c"].find((x) => el.classList.contains(`console-entry-class-${x}`)) ?? "u", t = (sel) => el.querySelector(sel)?.textContent ?? null;
    return k === "a" ? { k, name: t(".console-entry-header") } : { k, name: t(".console-entry-prose") ?? el.textContent }; };
  const items = [...(document.querySelector(".console-entries")?.children ?? [])].filter((c) => c.matches(".console-group, .console-entry")).map((c) => {
    if (c.matches(".console-entry")) return { size: 1, rows: [rowOf(c)], header: null };
    const h = c.querySelector(".console-group-header"), rows = [...c.querySelectorAll(".console-entry")];
    return rows.length > 0 ? { size: rows.length, rows: rows.map(rowOf), header: null } : { size: Number(/\d+/.exec(h?.textContent ?? "")?.[0]), rows: [], header: h };
  });
  if (items.reduce((sum, it) => sum + it.size, 0) !== n2) return { discard: true, text, s2, o2 };
  let covered = 0, clicked = 0;
  for (let i = items.length - 1; i >= 0 && covered < L; i--) { if (items[i].header) { items[i].header.click(); clicked++; } covered += items[i].size; }
  const flat = items.flatMap((it) => it.rows);
  return { text, n2, s2, o2, a, L, clicked, rows: clicked === 0 && L > 0 ? flat.slice(flat.length - L) : [] };
}, [n0, s0, o0, MAX_CONSOLE_ENTRIES]);

/** An entry of the other kind, by the name it shows: a class-A row whose header is not `viewport_query` or `cancel`, a class-B row whose prose does not end `(binding_log_session_event)`, and every class-C or unclassified row. Null for an entry of the stream kind. */
function otherKindName(row) {
  if (row.k === "a") return row.name === "viewport_query" || row.name === "cancel" ? null : row.name;
  if (row.k === "b") return /\(binding_log_session_event\)$/.test(row.name ?? "") ? null : (/\((binding_[a-z_]+)\)$/.exec(row.name ?? "")?.[1] ?? row.name);
  if (row.k === "c") return TOGGLE_STATEMENTS.has(row.name) ? "toggle" : `class-c: ${String(row.name).slice(0, 60)}`;
  return "unclassified";
}

/** The reading after P1 and the run's decision, in the order of the form's section 6; each stop is S7 by name. Returns `{ a, L, names, label }`. */
async function measureReadAfterP1(page, p0, p1, a1) {
  const [n0, s0, o0, M] = [p0.count, p0.droppedS, p0.droppedO, MAX_CONSOLE_ENTRIES];
  const deadline = Date.now() + MEASURE_READ_BOUND_MS;
  let last = null;
  while (Date.now() < deadline) {
    const r = await readConsoleAfterP1(page, [n0, s0, o0]);
    if (r.opened) continue;
    if (r.unreadable) throw new Error(`MEASURE': the Console's label could not be read after P1 (${JSON.stringify(r.text)})`);
    last = r;
    if (r.o2 - o0 > n0 - M) throw new Error(`MEASURE': cannot tell the open's own entries from any other: ${r.o2 - o0} entries of the other kind were dropped after P0, more than the ${n0 - M} the other ring held then (P0: ${JSON.stringify(p0.text)}; now: ${JSON.stringify(r.text)})`);
    if (r.discard || r.clicked > 0) continue;
    const names = r.rows.map(otherKindName).filter((n) => n !== null);
    if (names.length !== r.a) throw new Error(`MEASURE': cannot tell the open's own entries from any other: the entries of the other kind among the newest ${r.L}: their count ${names.length} is not ${r.a} (P0: ${JSON.stringify(p0.text)}; now: ${JSON.stringify(r.text)})`);
    const count = (n) => names.filter((x) => x === n).length, toggles = count("toggle");
    if (count("close_dataset") > 1 || count("binding_data_plane_attach") > 1 || count("close_dataset") + count("binding_data_plane_attach") + toggles !== names.length || toggles > r.a - a1) {
      throw new Error(`MEASURE': an entry of the other kind was recorded after P0 that the open does not explain: ${JSON.stringify(names)} (P0: ${JSON.stringify(p0.text)}; P1: ${JSON.stringify(p1.text)}; final: ${JSON.stringify(r.text)})`);
    }
    return { a: r.a, L: r.L, names, label: r.text };
  }
  throw new Error(`MEASURE': within ${MEASURE_READ_BOUND_MS}ms of P1 no reading had every group open among the newest ${last?.L ?? "?"} entries (${JSON.stringify(last?.text ?? null)})`);
}

/** One run: set the window (S8 if it fails or the inner size differs), settle, B, open, P0 (by P0's wait, the form's Amendment 9), settle, P1, then the reading after P1. A run that does not settle is recorded and excluded (it enters no figure). What each wait read goes into `read`, so that a stop can record it. */
async function measureRun(page, consoleHandle, dataset, [w, h], run, read) {
  await setConsoleExpanded(page, false);
  try {
    await page.setViewportSize({ width: w, height: h });
  } catch (e) {
    throw new Error(`MEASURE': page.setViewportSize(${w}x${h}) failed (${e.message}): STOP and report (S8)`);
  }
  await sleep(500);
  const inner = await page.evaluate(() => `${window.innerWidth}x${window.innerHeight}`);
  if (inner !== `${w}x${h}`) throw new Error(`MEASURE': inner size is ${inner} after setViewportSize(${w}x${h}): STOP and report (S8)`);
  await waitForSettle(() => consoleHandle.renderTrace(), MEASURE_SETTLE);
  const bWait = read.bWait = await labelAtFrames(page, { minFrames: 2, atLeast: null });
  if (bWait.miss) throw new Error(`MEASURE': cannot tell the open's own entries from any other: B not read: no parsed label at an animation frame within ${MEASURE_READ_BOUND_MS}ms of the settle (${JSON.stringify(bWait.text)})`);
  const b = parseConsoleLabel(bWait.text);
  if (!(b.droppedS > 0)) throw new Error(`MEASURE': cannot tell the open's own entries from any other: no data request, cancel or log line was dropped after the warm-up (${JSON.stringify(b.text)})`);
  const outcome = await callOpenPath(page, dataset);
  if (outcome.kind !== "admitted") throw new Error(`MEASURE': openPath(${dataset}) returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
  const p0Wait = read.p0Wait = await labelAtFrames(page, { minFrames: 1, atLeast: b.count + b.droppedO + 2 });
  if (p0Wait.miss) throw new Error(`MEASURE': cannot tell the open's own entries from any other: P0 not reached: within ${MEASURE_READ_BOUND_MS}ms the label did not show the open's open_dataset and describe (${p0Wait.readings} readings; B: ${JSON.stringify(b.text)}; last: ${JSON.stringify(p0Wait.text)})`);
  const p0 = parseConsoleLabel(p0Wait.text);
  if (!(p0.droppedS > 0)) throw new Error(`MEASURE': cannot tell the open's own entries from any other: no data request, cancel or log line was dropped after the warm-up (${JSON.stringify(p0.text)})`);
  const settle = await waitForSettle(() => consoleHandle.renderTrace(), MEASURE_SETTLE);
  const p1 = parseConsoleLabel(await labelAfterFrames(page));
  read.p1 = p1.text;
  if (!settle.settled) return { ...run, settled: false, b: b.text, p0Readings: p0Wait.readings, p0Ms: p0Wait.ms, p0: p0.text, p1: p1.text };
  if (p1.count === null) throw new Error(`MEASURE': the Console's label could not be read at P1 (${JSON.stringify(p1.text)})`);
  if (!(p1.total - p0.total > 0)) throw new Error(`MEASURE': a settled run added no entry between P0 and P1 (P0: ${JSON.stringify(p0.text)}; P1: ${JSON.stringify(p1.text)})`);
  const streamAdded = p1.droppedS - p0.droppedS, otherAdded = p1.total - p0.total - streamAdded;
  const after = await measureReadAfterP1(page, p0, p1, otherAdded);
  await setConsoleExpanded(page, false);
  return { ...run, settled: true, streamAdded, otherAdded, p0Readings: p0Wait.readings, p0Ms: p0Wait.ms, a1: otherAdded, a: after.a, L: after.L, names: after.names, b: b.text, p0: p0.text, p1: p1.text, final: after.label };
}

function fixtureHashes() {
  return Object.fromEntries([FIXTURE_SMALL, FIXTURE_100K].map((f) => [f, createHash("sha256").update(readFileSync(f)).digest("hex")]));
}

async function stepMeasure(page, consoleHandle) {
  if (process.env.CONSOLE_MEASURE !== "1") return { skip: "CONSOLE_MEASURE=1 is not set: MEASURE' is opt-in (section 6 of the Console form, governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md) and runs after the human's sitting" };
  for (const f of [FIXTURE_SMALL, FIXTURE_100K]) if (!existsSync(f)) throw new Error(`MEASURE': fixture not found: ${f} (S9)`);
  const before = fixtureHashes();
  const out = { startedAt: new Date().toISOString(), fixtures: before, runs: [], stopped: null, stoppedRun: null };
  let failure = null, current = null;
  try {
    // Warm-up: up to three opens of the small file until S > 0 (once S > 0 it stays above 0).
    let warm = parseConsoleLabel(await labelAfterFrames(page));
    for (let i = 0; i < 3 && !(warm.droppedS > 0); i++) {
      const outcome = await callOpenPath(page, FIXTURE_SMALL);
      if (outcome.kind !== "admitted") throw new Error(`MEASURE': warm-up openPath returned ${JSON.stringify(outcome)}, expected {kind:"admitted"}`);
      await waitForSettle(() => consoleHandle.renderTrace(), MEASURE_SETTLE);
      warm = parseConsoleLabel(await labelAfterFrames(page));
    }
    if (!(warm.droppedS > 0)) throw new Error(`MEASURE': cannot tell the open's own entries from any other: no data request, cancel or log line was dropped after the warm-up (${JSON.stringify(warm.text)})`);
    for (const dataset of [FIXTURE_SMALL, FIXTURE_100K]) {
      for (const win of MEASURE_WINDOWS) {
        for (let n = 1; n <= MEASURE_RUNS_PER_CELL; n++) {
          const run = { dataset: dataset.split(/[\\/]/).at(-1), window: `${win[0]}x${win[1]}`, n };
          current = { run, read: {} };
          out.runs.push(await measureRun(page, consoleHandle, dataset, win, run, current.read));
          current = null;
        }
      }
    }
  } catch (e) {
    failure = e;
    out.stopped = e.message;
    // A run that stops is recorded apart from `runs`, with what it read before the stop and the stop's text, and enters no figure (the form's Amendment 9).
    if (current) out.stoppedRun = { ...current.run, read: current.read, stopped: e.message };
  } finally {
    await (async () => { const cdp = await page.context().newCDPSession(page); await cdp.send("Emulation.clearDeviceMetricsOverride"); })().catch(() => {});
    mkdirSync(OUT_DIR, { recursive: true });
    out.fixturesAfter = fixtureHashes();
    writeFileSync(join(OUT_DIR, `console-measure-${Date.now()}.json`), JSON.stringify(out, null, 2));
  }
  if (failure) throw failure;
  for (const f of Object.keys(before)) if (before[f] !== out.fixturesAfter[f]) throw new Error(`MEASURE': fixture ${f} changed hash during the run (S9)`);
  const settled = out.runs.filter((r) => r.settled);
  return `${out.runs.length} runs, ${settled.length} settled; largest stream-added ${Math.max(...settled.map((r) => r.streamAdded))}; per-run figures and labels in out/console-measure-<ms>.json (rule W is applied by the custodian's script, not here)`;
}

/**
 * `UNCLASS'`: `.console-entry-unclassified` count is 0 ACROSS THE WHOLE RUN (the registry is
 * complete; the defect row exists in `ConsolePanel.tsx`'s own `ConsoleRow` switch but must never
 * fire) -- run after every other DOM-producing step above, with every group expanded, so this is a
 * true whole-run count, not a point-in-time one.
 *
 * (Note: the piece's own selector shorthand read `.console-entry-class-unclassified`; the actual
 * rendered class name, read from `ConsolePanel.tsx`'s own `ConsoleRow` switch, is
 * `.console-entry-unclassified` -- used here, since the real DOM is the ground truth this whole
 * suite exists to check against.)
 */
async function stepUnclass(page) {
  await expandAllGroups(page);
  const unclassified = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".console-entry-unclassified")).map((el) => el.textContent)
  );
  if (unclassified.length !== 0) {
    throw new Error(`UNCLASS': ${unclassified.length} unclassified entr(y/ies) found: ${JSON.stringify(unclassified)}`);
  }
  return `.console-entry-unclassified count is 0 across the whole run so far (every group expanded first)`;
}

/**
 * `COPYTRUNC'`: see this file's own top-level design note. The named technique -- "a large pasted
 * definition via crsAssertion" -- is driven for real: a NEAR-CAP (exactly `MAX_CRS_DEFINITION_BYTES`
 * = 65_536 bytes) `crsAssertion.definitionJson`, built by padding the REAL pinned catalog definition
 * (`crsCatalog()`) with a low-quote-density filler key (so JSON-escaping the inner PROJJSON text
 * inside the outer request's own `JSON.stringify` cannot silently blow the byte budget -- the
 * subtlety a pure-arithmetic version of this check would have missed: `definition_json` is a STRING
 * VALUE holding already-serialized JSON text, so every `"` inside it doubles to `\"` when the OUTER
 * request is stringified for display; padding with quote-free filler keeps that expansion bounded to
 * the real catalog definition's own (small) share of the total).
 *
 * This is driven through `openPath` (bypassing `CrsAssertionForm`'s own client-side ≤65_536 gate,
 * same as every other `openPath({crsAssertion})` call in this and `admission-remediation.mjs`) --
 * the ONE gap between "what the dev surface can send" and "what a real operator, using the real
 * form, could ever cause to be sent." Going PAST 65_536 (to force real truncation) would need
 * EXACTLY that gap: the real `CrsAssertionForm` disables Submit before ever reaching `admitPath`
 * once a pasted definition exceeds the byte limit (`admission-remediation.mjs`'s OVERBOUND' step
 * proves this empirically) -- so no REAL, UI-reachable request can ever carry a `definition_json`
 * over 65_536 bytes in the first place. That is the honest boundary this step tests: the largest
 * definition ANY real user interaction could ever produce, and whether IT alone can cross the
 * render ceiling. It cannot -- confirmed empirically below, not merely by arithmetic.
 */
async function stepCopytrunc(page) {
  const catalog = await page.evaluate(() => window.__SPATIAL_E2E__.crsCatalog());
  if (!Array.isArray(catalog) || catalog.length === 0) {
    throw new Error("COPYTRUNC': crsCatalog() returned no entries to build a near-cap definition from");
  }
  const base = JSON.parse(catalog[0].definition);
  const baseBytes = utf8ByteLength(JSON.stringify(base));
  const withoutPadding = JSON.stringify({ ...base, _e2e_copytrunc_padding: "" });
  const paddingNeeded = MAX_CRS_DEFINITION_BYTES - utf8ByteLength(withoutPadding);
  if (paddingNeeded < 0) {
    throw new Error(
      `COPYTRUNC': the base catalog definition alone (${baseBytes} bytes) already exceeds MAX_CRS_DEFINITION_BYTES (${MAX_CRS_DEFINITION_BYTES}) -- cannot build a near-cap definition this way`
    );
  }
  const padded = JSON.stringify({ ...base, _e2e_copytrunc_padding: "x".repeat(paddingNeeded) });
  const paddedBytes = utf8ByteLength(padded);
  if (paddedBytes !== MAX_CRS_DEFINITION_BYTES) {
    throw new Error(`COPYTRUNC': padded definition is ${paddedBytes} bytes, expected exactly ${MAX_CRS_DEFINITION_BYTES}`);
  }

  const crsAssertion = { identifier: "TEST:COPYTRUNC-NEAR-CAP", definitionJson: padded };
  // Opens over changes: CLASSC' and GROUP' set the fill colour, so the app asks first.
  await openOverChanges(page, FIXTURE_SMALL, { opts: { crsAssertion } }); // outcome irrelevant -- recorded pre-await regardless

  const entries = await readClassAEntries(page);
  const openEntries = entries.filter((e) => e.header === "open_dataset");
  const last = openEntries[openEntries.length - 1];
  if (!last) throw new Error("COPYTRUNC': no open_dataset entry found after the near-cap-definition open");

  if (last.truncated) {
    return (
      `REACHABLE: a near-cap (${paddedBytes}-byte) crsAssertion.definitionJson DID push the rendered ` +
      `entry over MAX_ENTRY_RENDER_BYTES (${MAX_ENTRY_RENDER_BYTES}) -- ${last.truncatedReason}`
    );
  }
  if (last.requestText === null) throw new Error("COPYTRUNC': untruncated entry had no .console-request-text");
  const renderedBytes = utf8ByteLength(last.requestText);
  return (
    `NOT-REACHABLE (empirically confirmed, not just arithmetic): a near-cap crsAssertion.definitionJson ` +
    `(base catalog definition ${baseBytes} bytes, padded to exactly MAX_CRS_DEFINITION_BYTES=${MAX_CRS_DEFINITION_BYTES}) ` +
    `driven through openPath rendered UNTRUNCATED at ${renderedBytes} bytes < MAX_ENTRY_RENDER_BYTES=${MAX_ENTRY_RENDER_BYTES} ` +
    `(margin ${MAX_ENTRY_RENDER_BYTES - renderedBytes} bytes; the whole rendered request is only ` +
    `${renderedBytes - paddedBytes} bytes larger than the ${paddedBytes}-byte definition string alone -- NOT purely the ` +
    `cost of JSON-escaping that string's own inner quotes: this difference also includes the request's other fields ` +
    `(skp version, dataset path, cancel_key, crs_assertion.identifier) and JSON.stringify's own 2-space pretty-print ` +
    `indentation, neither decomposed out here. Small regardless, since the quote-free padding diluted the base ` +
    `definition's own quote density across the full 65_536 bytes). No REAL, ` +
    `UI-reachable request can carry a larger definition_json at all: the real CrsAssertionForm disables Submit before ` +
    `${MAX_CRS_DEFINITION_BYTES} bytes (admission-remediation.mjs's OVERBOUND'), so this near-cap value is already the ` +
    `largest ANY operator action could ever send. By construction, no other class-A field is bounded anywhere near the ` +
    `render ceiling either (open_dataset's path/cancel_key are short; viewport_query's filter.predicate has no declared ` +
    `max length in this slice, but was not driven here -- out of this step's named technique, "a large pasted definition ` +
    `via crsAssertion" -- so COPYTRUNC's truncated branch stays a real, unexercised code path today, not a fired one)`
  );
}

/**
 * `REGRESS'`: `npm run e2e:regression` and `npm run e2e:admission`, both spawned from THIS process
 * (which already holds the app's CDP port open) -> both attach rather than relaunch, so this is
 * genuinely "the same fresh session" the piece asks for, not three separate app instances. Both
 * must exit 0.
 */
function runSuite(npmScript, label, session) {
  const started = Date.now();
  const result = spawnSync("npm", ["run", npmScript], {
    cwd: SHELL_DIR,
    shell: process.platform === "win32",
    encoding: "utf8",
    env: startedSuiteEnv(process.env, session.store), // names this run's own app's store, so the suite attaches (lib.mjs)
  });
  for (const line of (result.stdout ?? "").split(/\r?\n/)) if (line.startsWith("e2e: ")) console.log(`[${label}] ${line}`);
  return {
    label,
    exitCode: result.status,
    ms: Date.now() - started,
    stdout: result.stdout ?? "",
    stderr: result.stderr ?? "",
  };
}

/** Last ~2000 chars of a suite's own stdout -- enough to carry its "== Summary ==" table without
 * dumping the entire, sometimes-large, transcript into this suite's own RESULT line. */
function tail(text, n = 2000) {
  return text.length > n ? `…${text.slice(-n)}` : text;
}

async function stepRegress(session) {
  const regression = runSuite("e2e:regression", "e2e:regression", session);
  if (regression.exitCode !== 0) {
    throw new Error(
      `REGRESS': npm run e2e:regression exited ${regression.exitCode} (${regression.ms}ms). Tail:\n${tail(regression.stdout)}\n${tail(regression.stderr)}`
    );
  }
  const admission = runSuite("e2e:admission", "e2e:admission", session);
  if (admission.exitCode !== 0) {
    throw new Error(
      `REGRESS': npm run e2e:admission exited ${admission.exitCode} (${admission.ms}ms). Tail:\n${tail(admission.stdout)}\n${tail(admission.stderr)}`
    );
  }
  return `npm run e2e:regression exited 0 (${regression.ms}ms); npm run e2e:admission exited 0 (${admission.ms}ms); both attached to THIS run's own already-launched app (same fresh session)`;
}

// ---------------------------------------------------------------------------------------

async function main() {
  const DEADLINE_MS = Number(process.env.SPATIAL_E2E_DEADLINE_MS ?? 2_400_000); // 40 min: REGRESS' alone can spend up to ~25 min in its two sub-suites' own worst-case deadlines
  const watchdog = setTimeout(() => {
    console.error(`console: SPATIAL_E2E_DEADLINE_MS (default 2400000) exceeded -- presumed hung, failing loudly`);
    process.exit(2);
  }, DEADLINE_MS);
  watchdog.unref();

  if (!existsSync(FIXTURE_SMALL)) {
    console.error(`console: fixture not found: ${FIXTURE_SMALL}`);
    console.error(`Regenerate with:\n  ${REGEN_FIXTURE}`);
    process.exitCode = 1;
    return;
  }

  let session;
  try {
    session = await attachOrLaunch();
  } catch (e) {
    console.error(`console: could not attach to or launch the app: ${e.message}`);
    process.exitCode = 1;
    return;
  }

  const { browser, page, launched } = session;
  const consoleHandle = attachConsole(page);

  /** @type {Array<{id: string, status: "PASS"|"FAIL"|"SKIP", note: string}>} */
  const results = [];
  const ctx = {};

  async function runStep(id, timeoutMs, fn) {
    const startedAt = Date.now();
    try {
      const note = await withTimeout(fn(), timeoutMs, id);
      if (typeof note === "object" && note !== null && "skip" in note) {
        results.push({ id, status: "SKIP", note: note.skip });
        console.log(`[${id}] SKIP: ${note.skip}`);
        return;
      }
      results.push({ id, status: "PASS", note });
      console.log(`[${id}] PASS (${Date.now() - startedAt}ms): ${note}`);
    } catch (e) {
      const note = e?.message ?? String(e);
      results.push({ id, status: "FAIL", note });
      console.error(`[${id}] FAIL (${Date.now() - startedAt}ms): ${note}`);
    }
  }

  try {
    console.log(`console: waiting for the app to mount (up to ${MOUNT_READY_TIMEOUT_MS}ms)...`);
    const mountReady = await waitForMountReady(page);
    console.log(`console: mount-readiness gate PASSED after ${mountReady.readyAfterMs}ms`);

    // The assumption made explicit (regression.mjs's precedent): the suite runs on the arm that ships and
    // pins none, so a readback that is not the shipped arm is a harness failure (e.g. an attach to an app a
    // prior script left pinned), by name, not a step failure.
    const armReadback = await page.evaluate(() => window.__SPATIAL_E2E__.getResidencyArm?.());
    if (armReadback !== SHIPPED_ARM) {
      throw new Error(
        `console: expected the shipped default residency arm (${JSON.stringify(SHIPPED_ARM)}) but readback was ${JSON.stringify(armReadback)} -- ` +
          `no arm is set or pinned by this suite`
      );
    }

    // Harness hygiene, matching every sibling suite's own convention: clear any dismissable banner
    // a previous run (or prior interactive use) may have left up.
    await page
      .evaluate(() => {
        document.querySelectorAll(".canvas-refusal button, .error-banner button").forEach((b) => b.click());
      })
      .catch(() => {});

    await runStep("HEADER'", 30_000, () => stepHeader(page));
    await runStep("ECHO'", 60_000, () => stepEcho(page, ctx));
    await runStep("TWOCMD'", 20_000, () => stepTwoCmd(page));
    await runStep("HEXLIM'", 30_000, () => stepHexlim(page, consoleHandle));
    await runStep("REFUSAL'", 30_000, () => stepRefusal(page));
    await runStep("CLASSB'", 30_000, () => stepClassB(page));
    await runStep("CLASSC'", 20_000, () => stepClassC(page));
    // GROUP' outer bound 45s: the settle, the three calls and the poll. A bound, not a duration.
    await runStep("GROUP'", 45_000, () => stepGroup(page, consoleHandle));
    await runStep("COPYTRUNC'", 30_000, () => stepCopytrunc(page));
    await runStep("UNCLASS'", 20_000, () => stepUnclass(page));
    await runStep("LABEL'", 60_000, () => stepLabel(page, consoleHandle));
    // MEASURE': opt-in (CONSOLE_MEASURE=1); a SKIP line without it. 24 runs: a step bound of 45 min, and the run's own deadline set by whoever runs it.
    await runStep("MEASURE'", 45 * 60_000, () => stepMeasure(page, consoleHandle));
    await runStep("REGRESS'", 30 * 60_000, () => stepRegress(session));

    console.log("");
    console.log("== Summary ==");
    const idWidth = Math.max(...results.map((r) => r.id.length), "Step".length);
    const statusWidth = 6;
    console.log(`${"Step".padEnd(idWidth)}  ${"Status".padEnd(statusWidth)}  Note`);
    console.log(`${"-".repeat(idWidth)}  ${"-".repeat(statusWidth)}  ${"-".repeat(40)}`);
    for (const r of results) {
      console.log(`${r.id.padEnd(idWidth)}  ${r.status.padEnd(statusWidth)}  ${r.note}`);
    }

    const anyFail = results.some((r) => r.status === "FAIL");
    process.exitCode = anyFail ? 1 : 0;
  } catch (e) {
    console.error(`console: harness failure: ${e.stack ?? e.message}`);
    process.exitCode = 1;
  } finally {
    try {
      mkdirSync(OUT_DIR, { recursive: true });
      const ledgerPath = join(OUT_DIR, `console-render-trace-${Date.now()}.json`);
      writeFileSync(
        ledgerPath,
        JSON.stringify({ renderTrace: consoleHandle.renderTrace(), allConsoleEntries: consoleHandle.entries }, null, 2)
      );
      console.log(`Full render-trace ledger: ${ledgerPath}`);
    } catch (e) {
      console.error(`console: failed to write the render-trace ledger: ${e.message}`);
    }
    consoleHandle.dispose();
    await browser.close().catch(() => {});
    console.log(
      launched
        ? `This run launched the app; it stays RUNNING on CDP port ${CDP_PORT} for further interactive use.`
        : `Attached to an already-running app on CDP port ${CDP_PORT}; leaving it running.`
    );
    await new Promise((resolve) => process.stdout.write("", resolve));
    process.exit(process.exitCode ?? 0);
  }
}

await main();
