# b2-piece-1c-step-3-recovery-offer: recover's deciding run at 2b18cdad, the tester-high's report and its script (ADV-2026-12-01-09 item 3)

*Filed by the custodian from the tester-high's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The tester-high (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T10:28:24Z, and its message was received before 2026-12-01T10:34:41Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T10:28:20Z to 2026-12-01T10:33:31Z, 46 on claude-sonnet-5-5; its calls: Read 10, Bash 36, Write 2, SubagentHandback 1; 18 of its calls name the main checkout only as the shell's starting folder. As filed, 9727 bytes, sha256 9198efa4e26147a4329c4b09e4977f829dd80c04de206fe12b4d5c8136a5cb43. Its script follows the report, byte for byte, as its item 3 rules: `D:/wt-data/recov/decide-1201/d-02-decide.mjs`, 15066 bytes, sha256 8358aeb05aa5888003ab49a34e745fdcf62a83a1ee0bb9f603b3db984f661ef5, the size and hash the report gives. The custodian checked the report's launch line against its run log (`D:/wt-data/recov/decide-1201/d-03-run.log`): one launch, no entry after 30057 ms, two `list_recoverable` rows both `ok`, a lone call that returned the record with `more` false, and the sessions listing the same before and after. This is a run for a diagnosis with no verdict, so it takes no gate-log row. Its words are the tester-high's; ADV-2026-12-01-09 item 4 maps its outcome.*

---

DECIDING RUN: 1 launch; L1 entry no (waited 30057 ms), rows 2 (ok, ok), lone call records 1, more false; ended by no entry.

By ADV-2026-12-01-09 item 4, this is the case where the cause is named: the race the diagnosis describes, in the product. I report it and make no ruling myself.

I ran as Sonnet 5.5, with no model override and no context handoff. The four failure classes, as they apply to this harness:
- Interface: the launch is lib.mjs's attachOrLaunch. (b) is read from the Console panel's DOM. (c) goes through the page's own `window.__TAURI_INTERNALS__.invoke`, which is the function `client.ts`'s `invoke` calls.
- Result claims: each points to a file in D:/wt-data/recov/decide-1201.
- Operator-facing lines: I wrote no results file.
- Assertions: (a), (b) and (c) were all reached.

## Departures from the brief
- The hold and release lines are NOT in this report. I did not redirect them, and the brief forbids reading the background task's output file. The completion notice said exit code 0 for the whole command, so the script finished and the release ran. Take the two lines from the hold note if you need them.
- I read `.claude/agents/tester.md` from D:/wt/recov, not from the main checkout, because the brief bars the main checkout. HEAD is the same commit.
- The first tasklist call in step 1 failed because Git Bash rewrote `/FI` as a path. I redid it with MSYS_NO_PATHCONV=1 and appended the result to d-01-before.txt.
- The script ran once, with no correction after it ran. I made one edit before running, to the error capture of (c): an Error object is now serialised by name and message. The hash and size below are of that final file.
- No stop condition was met, and I stopped no processes because none were left.

## Files in D:/wt-data/recov/decide-1201
- d-01-before.txt
- d-02-decide.mjs (the script)
- d-03-run.log (the run log)
- d-04-after.txt
- d-05-session-1796121097.log (the new session log)
- d-06-tauri.e2e.conf.json
- d-07-e2e-out-listing.txt

## The script
It is `D:/wt-data/recov/decide-1201/d-02-decide.mjs`, 15066 bytes, sha256 `8358aeb05aa5888003ab49a34e745fdcf62a83a1ee0bb9f603b3db984f661ef5`. The full verbatim text is in that file and was printed before the run. It holds no profile path, user name or email.

Its structure:
- **Pre-check.** It resolves `<temp>/spatial-recover-1btsO7` from argv. It checks that the sessions folder holds exactly the two files with the two stated sha256 values, and stops otherwise. Then it sets `process.env.LOCALAPPDATA`, and only after that imports `file:///D:/wt/recov/frontends/shell/e2e/lib.mjs`.
- **Per launch.** It records the sessions listing (names, sizes, sha256), the store's top-level names, npm's `_logs` names and C: free space. It ends with "C:" if C: is under 40960 MB. It waits for the CDP port to be free, then calls `attachOrLaunch()` and requires `launched` true. It waits for mount-ready as recover.mjs does (`.app-header` and the `openPath` hook, 90 s).
- **(a)** Polls `.recovery-offer .recovery-entry-text` every 100 ms for 30 s, and records whether an entry appeared, after how many ms, and its text.
- **(b)** Reads the Console from the page's DOM. It opens `.console-disclosure` if it is shut, expands each `.console-group-header` with aria-expanded=false, then reads every `.console-entries .console-entry` row twice, 600 ms apart. Each row gives its class, header, `.console-outcome`, error, refusal and request text. It keeps the class-A rows whose header is `list_recoverable`. The Console records only an order (a sequence number) and no time, so there is no time to report. The recorder is a module singleton with no window hook, so the DOM was the only way to read it.
- **(c)** After (b), it calls `window.__TAURI_INTERNALS__.invoke("list_recoverable", {request: {skp: "skp/0.18", dataset: null}})` through `page.evaluate`, with a 30 s bound. That is `client.ts`'s command and request shape, and the version string is SKP_VERSION at 2b18cdad. It records the whole reply or the refusal. It needed no change to a tracked file. Because it bypasses `client.ts::call()`, it adds no Console row.
- **What opening the Console changed.** Opening the panel and expanding the group added two class-C view-state toggle rows to the Console. They did not touch the `list_recoverable` rows.
- **Stopping.** It calls `session.stop()`, waits for the CDP port to be free (60 s), checks that port 5180 is free (30 s, informational), then re-lists the sessions folder (retrying up to 30 s if a read is refused) and prints one JSON line per launch.
- **Continuing.** A further launch happens only after a launch with an entry and exactly two `list_recoverable` rows, both ok, up to 5 launches. Any other result ends the run. A 20-minute watchdog stops the app and ends the run with exit 4. The script never clicks Recover or Discard, and never writes or removes a store file.

## Before state (d-01-before.txt, 2026-12-01T10:29:50Z)
- HEAD 2b18cdad1a41a6836a17be44982c51cfdb17447f, and the porcelain is empty.
- `df -m /c`: 41299 MB available. `df -m /d`: 40841 MB available.
- No spatial-ide-shell.exe was running. LISTENING rows: 0 on 5180 and 0 on 9223. PAUSE was absent.
- Newest three session logs: session-1796117575.log, session-1796117562.log, session-1796117472.log.
- The e2e/out listing is in d-01-before.txt.
- Store top level: `npm-cache`, `spatial-ide`. The sessions folder held only:
  - `unsaved-8895eac7c685464c1c9d1a9f02f644ff/history.jsonl`, 2638 bytes, bffc814ecf8cbab8e78ce5d31928da4e491f1365239463bb3c0213ea547d3468
  - `unsaved-8895eac7c685464c1c9d1a9f02f644ff/locations.json`, 214 bytes, eeee865aefb94c89352ed337644732aabac85fb784987e6baeee661056d5296e
- Both hashes matched.

## Launch 1
Run log lines, verbatim with the temp path masked:
```
# 2026-12-01T10:31:28.006Z script start; store folder spatial-recover-1btsO7; SPATIAL_E2E_*/AUDIT_LOG variables set: []; CARGO_TARGET_DIR set: true
e2e: the launched app's store is <temp>\spatial-recover-1btsO7 (kept)
(node:82296) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
# 2026-12-01T10:31:39.477Z launch 1: mount-ready after 2208 ms
# 2026-12-01T10:32:09.535Z launch 1: (a) entry false
# 2026-12-01T10:32:11.367Z launch 1: (b) [{"outcome":"ok","error":null,"refusal":null,"request":"{\n  \"skp\": \"skp/0.18\",\n  \"dataset\": null\n}"},{"outcome":"ok","error":null,"refusal":null,"request":"{\n  \"skp\": \"skp/0.18\",\n  \"dataset\": null\n}"}]
# 2026-12-01T10:32:11.380Z launch 1: (c) done
{"launch":1,"cFreeMBBefore":41298,"sessionsBefore":…   (long line cut; the full line is in d-03-run.log)
{"summary":{"launches":1,"endedBy":"no entry","deadlineHit":false,"elapsedMs":43671}}
```

The launch's JSON line, condensed from d-03-run.log:
- launched true, launchMs 8850, mountReadyMs 2208, cFreeMBBefore 41298, cFreeMBAfter 41297.
- (a): `{"entry":false,"waitedMs":30057,"count":0,"texts":[],"evalError":null}`.
- (b):
  - panelFound true, the Console label was "▾ Console — 5 actions", and the groups were ["×2:true"].
  - The 5 rows in order were: class-B `binding_log_session_event` (ok), class-A `list_recoverable` (ok), class-A `list_recoverable` (ok), and two class-C toggle rows.
  - Both `list_recoverable` rows had error null and refusal null, and the request `{"skp":"skp/0.18","dataset":null}`. The two reads were identical (`firstReadRows` "same").
- (c): `{"left":false,"tookMs":11,"records":1,"more":false,"reply":{"records":[{"record":"unsaved-8895eac7c685464c1c9d1a9f02f644ff","file_name":"filter-zoned.parquet","last_step_at":"2026-12-01T09:32:45Z","steps":2,"data":{"state":"found"}}],"more":false}}`.
- After the stop: cdpPortFreeAfterStop true, devPortFreeAfterStop true, verdict "no entry".
- Sessions listing before and after were identical: the two files above, same sizes and sha256. The store did not change.
- npm logs in `npm-cache/_logs`: 6 before, 9 after. Three new `2026-12-01T10_31_29_588Z`, `10_31_31_195Z` and `10_31_31_327Z` debug logs appeared. I removed none.

## Hold, release, exit
The hold and release lines were not captured (see Departures). The completion notice reported exit code 0, and the script's own exit was 0.

## New session log
`session-1796121097.log` (copied as d-05) has 4 lines. Its only line matching `recover`, ` warn ` or ` error ` is the policy line:
`1796121097880 policy recovery policy: none -- fail visibly and terminate the canvas with a surfaced error`
There is no `recover-list-refused` line, which fits a successful reply that was empty. The other three lines are the data-plane origin, page-end and origin self-check lines, all info.

## After state (d-04-after.txt, 2026-12-01T10:32:25Z)
- `df -m /c`: 41298 MB available. `df -m /d`: 40841 MB available.
- No spatial-ide-shell.exe is running, and 0 LISTENING rows on 5180 and 9223. No spatial-ide-shell.exe, cmd.exe or node.exe has `wt/recov` or `wt-targets/recov` in its command line, so I stopped nothing.
- HEAD is 2b18cdad1a41a6836a17be44982c51cfdb17447f and the porcelain is empty.
- Store top level is still `npm-cache` and `spatial-ide`, and the sessions hashes are unchanged.
- In e2e/out the only changed file is `tauri.e2e.conf.json` (305 bytes, rewritten by the launch; copied as d-06). `app.log` is still 0 bytes.
- The new session log is only `session-1796121097.log`. I moved or deleted nothing in the app's folder.
- The evidence copy on D: was not touched.

## df -m /c and /d
At the start: C: 41299 MB available, D: 40841 MB available. At the end: C: 41298 MB available, D: 40841 MB available.

---

## The script, byte for byte

~~~~js
// The deciding run for recover's red at 2b18cdad (ADV-2026-12-01-09 item 3): a run for a diagnosis, not a run of the suite.
// Usage: node d-02-decide.mjs <name of the kept store folder under the OS temp folder>
//
// One launch at a time, on the kept store, of the development app, through lib.mjs's attachOrLaunch (as recover.mjs launches it):
//   (a) from mount-ready, poll `.recovery-offer .recovery-entry-text` for 30 s (as recover.mjs's readOffer does);
//   (b) read the Console's rows from the page's DOM (open the panel, expand each collapsed group), keep the `list_recoverable` rows and their outcomes;
//   (c) one `list_recoverable` call alone, dataset null, through the page's own Tauri invoke, with the page's client's command and request shape.
// It never clicks Recover or Discard, never writes or removes a file of the store, and makes no call to the app other than (c).
// Further launches: only after a launch that shows an entry and two list_recoverable rows, both ok; at most five; a 20-minute deadline.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statfsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const T0 = Date.now();
const DEADLINE_MS = 20 * 60 * 1000;
const MAX_LAUNCHES = 5;
const C_FLOOR_MB = 40960;
const SKP_VERSION = "skp/0.18"; // frontends/shell/src/skp/types.ts, SKP_VERSION, at 2b18cdad
const LIB_URL = "file:///D:/wt/recov/frontends/shell/e2e/lib.mjs";
const MOUNT_READY_TIMEOUT_MS = 90_000;
const OFFER_WAIT_MS = 30_000;
const EXPECT = {
  "unsaved-8895eac7c685464c1c9d1a9f02f644ff/history.jsonl": "bffc814ecf8cbab8e78ce5d31928da4e491f1365239463bb3c0213ea547d3468",
  "unsaved-8895eac7c685464c1c9d1a9f02f644ff/locations.json": "eeee865aefb94c89352ed337644732aabac85fb784987e6baeee661056d5296e",
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const sha = (buf) => createHash("sha256").update(buf).digest("hex");
const say = (text) => console.log(`# ${new Date().toISOString()} ${text}`);
const msg = (e) => (e instanceof Error ? e.message : String(e));

const storeName = process.argv[2];
if (!storeName || !/^spatial-recover-[A-Za-z0-9]+$/.test(storeName)) {
  console.error("usage: node d-02-decide.mjs spatial-recover-<id>");
  process.exit(2);
}
const SCRATCH = join(tmpdir(), storeName);
const SESSIONS = join(SCRATCH, "spatial-ide", "sessions");

/** The sessions folder: each name; each file's size and sha256 (an error where a read is refused, as a held lock would). */
function listSessions() {
  if (!existsSync(SESSIONS)) return { missing: true, entries: [] };
  const entries = [];
  const walk = (dir, rel) => {
    for (const ent of readdirSync(dir, { withFileTypes: true }).sort((x, y) => (x.name < y.name ? -1 : 1))) {
      const relPath = rel ? `${rel}/${ent.name}` : ent.name;
      const full = join(dir, ent.name);
      if (ent.isDirectory()) {
        entries.push({ path: relPath, dir: true });
        walk(full, relPath);
      } else {
        try {
          const buf = readFileSync(full);
          entries.push({ path: relPath, size: buf.length, sha256: sha(buf) });
        } catch (e) {
          entries.push({ path: relPath, error: e.code ?? msg(e) });
        }
      }
    }
  };
  walk(SESSIONS, "");
  return { missing: false, entries };
}

/** After a kill: the listing again, until no read is refused (a lock freed), for up to 30 s. */
async function listSessionsAfterKill() {
  const start = Date.now();
  let listing = listSessions();
  while (listing.entries.some((x) => x.error) && Date.now() - start < 30_000) {
    await sleep(500);
    listing = listSessions();
  }
  return listing;
}

function storeMatches(listing) {
  const files = listing.entries.filter((x) => !x.dir);
  const names = files.map((x) => x.path).sort();
  if (JSON.stringify(names) !== JSON.stringify(Object.keys(EXPECT).sort())) return `files differ: ${JSON.stringify(names)}`;
  for (const f of files) if (f.sha256 !== EXPECT[f.path]) return `hash differs: ${f.path} ${f.sha256 ?? f.error}`;
  return null;
}

const topLevel = () => (existsSync(SCRATCH) ? readdirSync(SCRATCH) : []);
function npmLogs() {
  const dir = join(SCRATCH, "npm-cache", "_logs");
  if (!existsSync(dir)) return null;
  return readdirSync(dir).sort();
}
function cFreeMB() {
  const s = statfsSync("C:\\");
  return Math.floor((Number(s.bavail) * Number(s.bsize)) / 1048576);
}

// ---- the pre-check: before anything else, and before lib.mjs is loaded
const first = listSessions();
const mismatch = storeMatches(first);
if (mismatch) {
  console.error(`STOP: the kept store is not the one named: ${mismatch}`);
  process.exit(2);
}
// For this run alone (ruling item 3), as recover.mjs does: LOCALAPPDATA before lib.mjs reads the environment. lib.mjs keeps a name that begins `spatial-`.
process.env.LOCALAPPDATA = SCRATCH;
const setVars = Object.keys(process.env).filter((k) => k.startsWith("SPATIAL_E2E_") || k === "SPATIAL_IDE_AUDIT_LOG");
say(`script start; store folder ${storeName}; SPATIAL_E2E_*/AUDIT_LOG variables set: ${JSON.stringify(setVars)}; CARGO_TARGET_DIR set: ${process.env.CARGO_TARGET_DIR !== undefined}`);

const { attachOrLaunch, CDP_PORT } = await import(LIB_URL);

let current = null; // the session of the launch under way
let deadlineHit = false;
const portFree = () => fetch(`http://127.0.0.1:${CDP_PORT}/json/version`).then(() => false, () => true);
async function waitPortFree(ms) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    if (await portFree()) return true;
    await sleep(500);
  }
  return false;
}
const devPortFree = () => fetch("http://localhost:5180/", { signal: AbortSignal.timeout(2000) }).then(() => false, () => true);

const watchdog = setTimeout(async () => {
  deadlineHit = true;
  say("the 20-minute deadline is reached: stopping the app and ending");
  try {
    if (current) await current.stop();
  } catch (e) {
    say(`stop at the deadline: ${msg(e)}`);
  }
  const free = await waitPortFree(20_000);
  console.log(JSON.stringify({ summary: { endedBy: "the bound", cdpPortFreeAfter: free, note: "launches that were in flight are not in a launch line unless printed above" } }));
  process.exit(4);
}, DEADLINE_MS);

async function waitForMountReady(page) {
  const start = Date.now();
  while (Date.now() - start < MOUNT_READY_TIMEOUT_MS) {
    const ready = await page.evaluate(() => document.querySelector(".app-header") !== null && typeof window.__SPATIAL_E2E__?.openPath === "function").catch(() => false);
    if (ready === true) return Date.now() - start;
    await sleep(300);
  }
  throw new Error(`mount-readiness gate: .app-header and the openPath hook did not appear within ${MOUNT_READY_TIMEOUT_MS}ms`);
}

/** (a) */
async function pollOffer(page) {
  const t0 = Date.now();
  let last = [];
  let evalError = null;
  while (Date.now() - t0 < OFFER_WAIT_MS) {
    try {
      last = await page.evaluate(() => Array.from(document.querySelectorAll(".recovery-offer .recovery-entry-text")).map((el) => el.textContent ?? ""));
    } catch (e) {
      evalError = msg(e);
    }
    if (last.length >= 1) return { entry: true, afterMs: Date.now() - t0, count: last.length, texts: last, evalError };
    await sleep(100);
  }
  return { entry: false, waitedMs: Date.now() - t0, count: 0, texts: [], evalError };
}

/** (b) The Console's rows, read from the DOM: open the panel if it is shut, expand each collapsed group, read each row. The recorder holds a sequence number for each entry and no time. */
async function readConsole(page) {
  const snap = () =>
    page.evaluate(() => {
      const panel = document.querySelector(".console-disclosure");
      return {
        panelFound: panel !== null,
        panelLabel: panel?.textContent ?? null,
        expanded: panel?.getAttribute("aria-expanded") ?? null,
        groups: Array.from(document.querySelectorAll(".console-group-header")).map((el) => `${el.textContent}:${el.getAttribute("aria-expanded")}`),
        rows: Array.from(document.querySelectorAll(".console-entries .console-entry")).map((el) => ({
          cls: Array.from(el.classList).find((c) => c.startsWith("console-entry-")) ?? null,
          header: el.querySelector(".console-entry-header")?.textContent ?? el.querySelector(".console-entry-prose")?.textContent ?? null,
          outcome: el.querySelector(".console-outcome")?.textContent ?? null,
          error: el.querySelector(".console-error")?.textContent ?? null,
          refusal: el.querySelector(".console-refusal")?.textContent ?? null,
          request: el.querySelector(".console-request-text")?.textContent?.slice(0, 300) ?? null,
        })),
      };
    });
  await page.evaluate(() => {
    const panel = document.querySelector(".console-disclosure");
    if (panel && panel.getAttribute("aria-expanded") !== "true") panel.click();
  });
  await sleep(600);
  await page.evaluate(() => {
    document.querySelectorAll('.console-group-header[aria-expanded="false"]').forEach((el) => el.click());
  });
  await sleep(600);
  const one = await snap();
  await sleep(600);
  const two = await snap();
  const pick = (s) => s.rows.filter((r) => r.cls === "console-entry-class-a" && r.header === "list_recoverable").map((r) => ({ outcome: r.outcome, error: r.error, refusal: r.refusal, request: r.request }));
  const rowsOne = pick(one);
  const rowsTwo = pick(two);
  return {
    howRead: "DOM of the Console panel: .console-disclosure opened, each .console-group-header expanded, then .console-entries .console-entry rows read twice 600 ms apart; the recorder keeps no time, only an order",
    panelFound: two.panelFound,
    expanded: two.expanded,
    panelLabel: two.panelLabel,
    groups: two.groups,
    rowCountAll: two.rows.length,
    allRowHeaders: two.rows.map((r) => `${r.cls?.replace("console-entry-", "")}:${r.header}:${r.outcome ?? ""}`),
    listRecoverableRows: rowsTwo,
    firstReadRows: JSON.stringify(rowsOne) === JSON.stringify(rowsTwo) ? "same" : rowsOne,
  };
}

/** (c) One list_recoverable, dataset null, through the page's own Tauri invoke (the function `invoke` of @tauri-apps/api/core calls), with the client's command and request shape (client.ts: call("list_recoverable", { skp, dataset })). */
async function loneCall(page) {
  const kind = await page.evaluate(() => typeof window.__TAURI_INTERNALS__?.invoke).catch((e) => `evaluate failed: ${msg(e)}`);
  if (kind !== "function") return { left: true, why: `window.__TAURI_INTERNALS__.invoke is ${kind}` };
  const t0 = Date.now();
  const out = await Promise.race([
    page.evaluate(
      async ({ skp }) => {
        try {
          const reply = await window.__TAURI_INTERNALS__.invoke("list_recoverable", { request: { skp, dataset: null } });
          return { ok: true, reply };
        } catch (e) {
          return { ok: false, error: e instanceof Error ? { name: e.name, message: e.message } : typeof e === "object" && e !== null ? JSON.parse(JSON.stringify(e)) : String(e), isError: e instanceof Error };
        }
      },
      { skp: SKP_VERSION }
    ),
    sleep(30_000).then(() => ({ timedOut: true })),
  ]);
  const tookMs = Date.now() - t0;
  if (out.timedOut) return { left: false, timedOut: true, tookMs };
  if (out.ok) return { left: false, tookMs, records: out.reply?.records?.length ?? null, more: out.reply?.more ?? null, reply: out.reply };
  return { left: false, tookMs, refused: out.error, isError: out.isError };
}

async function launchBody(n, rec) {
  rec.launch = n;
  rec.cFreeMBBefore = cFreeMB();
  rec.sessionsBefore = listSessions();
  rec.topLevelBefore = topLevel();
  rec.npmLogsBefore = npmLogs();
  if (n > 1) {
    const changed = storeMatches(rec.sessionsBefore);
    if (changed) {
      rec.stop = `the store changed between launches: ${changed}`;
      return "another result";
    }
  }
  if (rec.cFreeMBBefore < C_FLOOR_MB) {
    rec.stop = `C: ${rec.cFreeMBBefore} MB is under ${C_FLOOR_MB} MB`;
    return "C:";
  }
  if (!(await waitPortFree(60_000))) {
    rec.stop = `CDP port ${CDP_PORT} answers before the launch`;
    return "a launch that did not come up";
  }
  let verdict = "another result";
  const launchStart = Date.now();
  try {
    let session;
    try {
      session = await attachOrLaunch();
    } catch (e) {
      rec.launchError = msg(e);
      rec.stop = "attachOrLaunch threw";
      return /already listening/.test(rec.launchError) ? "another result" : "a launch that did not come up";
    }
    current = session;
    rec.launched = session.launched;
    rec.appStore = session.store ?? null;
    rec.launchMs = Date.now() - launchStart;
    if (!session.launched) {
      rec.stop = "an attach, refused";
      return "another result";
    }
    try {
      rec.mountReadyMs = await waitForMountReady(session.page);
    } catch (e) {
      rec.mountError = msg(e);
      return "a launch that did not come up";
    }
    say(`launch ${n}: mount-ready after ${rec.mountReadyMs} ms`);
    rec.a = await pollOffer(session.page);
    say(`launch ${n}: (a) entry ${rec.a.entry}`);
    try {
      rec.b = await readConsole(session.page);
    } catch (e) {
      rec.b = { unreadable: msg(e) };
    }
    say(`launch ${n}: (b) ${JSON.stringify(rec.b.listRecoverableRows ?? rec.b)}`);
    try {
      rec.c = await loneCall(session.page);
    } catch (e) {
      rec.c = { left: true, why: `the call could not be made: ${msg(e)}` };
    }
    say(`launch ${n}: (c) done`);
    const rows = rec.b.listRecoverableRows;
    const twoOk = Array.isArray(rows) && rows.length === 2 && rows.every((r) => r.outcome === "ok");
    verdict = rec.a.entry && twoOk ? "continue" : rec.a.entry ? "another result" : "no entry";
    return verdict;
  } finally {
    try {
      if (current) await current.stop();
    } catch (e) {
      rec.stopError = msg(e);
    }
    current = null;
    rec.cdpPortFreeAfterStop = await waitPortFree(60_000);
    rec.devPortFreeAfterStop = await (async () => {
      const start = Date.now();
      while (Date.now() - start < 30_000) {
        if (await devPortFree()) return true;
        await sleep(500);
      }
      return false;
    })();
    rec.sessionsAfter = await listSessionsAfterKill();
    rec.topLevelAfter = topLevel();
    rec.npmLogsAfter = npmLogs();
    rec.cFreeMBAfter = cFreeMB();
  }
}

let endedBy = "five launches that each show the entry";
let launches = 0;
try {
  for (let n = 1; n <= MAX_LAUNCHES; n++) {
    if (Date.now() - T0 > DEADLINE_MS - 60_000) {
      endedBy = "the bound";
      break;
    }
    const rec = {};
    launches = n;
    let verdict;
    try {
      verdict = await launchBody(n, rec);
    } catch (e) {
      rec.harnessError = msg(e);
      verdict = "another result";
    }
    rec.verdict = verdict;
    console.log(JSON.stringify(rec));
    if (verdict !== "continue") {
      endedBy = verdict;
      break;
    }
  }
} finally {
  clearTimeout(watchdog);
}
console.log(JSON.stringify({ summary: { launches, endedBy, deadlineHit, elapsedMs: Date.now() - T0 } }));
process.exit(0);
~~~~
