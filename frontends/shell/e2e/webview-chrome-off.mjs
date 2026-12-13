#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// E2E TEST SURFACE (e2e/README.md) -- the reload keys' form, Amendment 22 item 1: the one read of the
// off line from a measure build, with its app-chord step.
//
// Run from `frontends/shell`:  node e2e/webview-chrome-off.mjs --measure-build <path to the exe>
//
// The script takes its launch second (whole seconds) before it calls `attachOrLaunchExe` on the exe it is
// given, refuses an app already on the CDP port (it leaves that app running, closes its own connection and exits 2), and waits for
// `.app-header`. Then:
//   O-1: the newest `session-*.log` in the session-log folder, chosen by modification time. The stamp in its
//        name (`session-<seconds>.log`, state.rs) must be at or after the launch second, and that is checked
//        from the name before the file is opened. No log stamped before the launch second is opened.
//   O-2: exactly one line there holds `webview-chrome`, it is written at `info`, and its text is the one fixed
//        string `webview-chrome context_menus=off accelerator_keys=off`. No wait, no retry.
//   O-3: with the focus on `#region-map`, Control+KeyK is sent by `page.keyboard.press`; the step asserts that
//        the command bar's input, `.command-input`, then holds the focus, and records where the focus is.
// Each step that runs prints one PASS or FAIL line with its id; O-2 runs only when O-1 passes. Any FAIL exits
// non-zero. The app it launched is stopped once the launch has returned; a launch that fails after the exe has
// started (connecting, or finding its page) leaves it running.
//
// WHAT THE READ DOES NOT GIVE:
//   - what any key or a right-click does;
//   - the first-document question: O-3's press lands on the first document;
//   - anything of the installed build itself: the measure build carries the CDP port and the instrumented
//     page, is built `--no-bundle` and is not installed;
//   - that a key sent through the harness passes the same handling as a key pressed by hand (the repository's
//     own record is `e2e/command-bar.mjs`, its header).
// The human's press stays owed.
//
// WHERE THE SESSION LOG IS WRITTEN. `setup()` opens it in `app_log_dir()`, with the `temp_dir` fallback only if
// that call fails. No environment variable moves it. The folder resolves to the local application data folder
// and the identifier `dev.spatialide.shell`; the measure overlay does not change that identifier. So a run
// writes into the installed app's own log folder. Run it only while the human's app is closed, and never while
// they sit a part. List the folder before and after each launch and name each run's log by its stamp. Before
// each launch list the running processes by the app's exe name, launch only when none runs, and stop none.
// Nobody removes a log from that folder.

import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { attachOrLaunchExe } from "./lib.mjs";

const EXPECTED = "webview-chrome context_menus=off accelerator_keys=off";

const argv = process.argv.slice(2);
const exeAt = argv.indexOf("--measure-build");
const EXE = exeAt !== -1 ? argv[exeAt + 1] : null;
if (!EXE) {
  console.error("webview-chrome-off: needs --measure-build <path to the measure build's exe>. It launches that exe itself and never attaches to a running app.");
  process.exit(2);
}

const results = [];
function record(id, ok, detail) {
  results.push({ id, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${id}  ::  ${detail}`);
}

/** The session-log folder, resolved as `source-watch-idle.mjs`'s `newestSessionLog` resolves it. */
function logDir() {
  const local = process.env.LOCALAPPDATA;
  if (!local) return { error: "LOCALAPPDATA is not set" };
  const dir = join(local, "dev.spatialide.shell", "logs");
  if (!existsSync(dir)) return { error: `no session-log directory at ${dir}` };
  return { dir };
}

/** O-1: choose the newest log by modification time, read its stamp from the name, and open it only if the
 * stamp is at or after the launch second. */
function readNewestLog(launchSecond) {
  const d = logDir();
  if (d.error) return { error: d.error };
  const candidates = readdirSync(d.dir)
    .filter((n) => /^session-.*\.log$/.test(n))
    .map((n) => ({ name: n, path: join(d.dir, n), mtimeMs: statSync(join(d.dir, n)).mtimeMs }))
    .sort((a, b) => b.mtimeMs - a.mtimeMs);
  if (candidates.length === 0) return { error: `no session-*.log in ${d.dir}` };
  const chosen = candidates[0];
  const m = /^session-(\d+)\.log$/.exec(chosen.name);
  if (m === null) return { error: `the newest log's name carries no stamp: ${chosen.name}` };
  const stamp = Number(m[1]);
  if (!(stamp >= launchSecond)) {
    return { error: `the newest log ${chosen.name} is stamped ${stamp}, before the launch second ${launchSecond}; it is not opened` };
  }
  return { name: chosen.name, stamp, lines: readFileSync(chosen.path, "utf8").split(/\r?\n/) };
}

async function main() {
  const launchSecond = Math.floor(Date.now() / 1000);
  const session = await attachOrLaunchExe(EXE);
  try {
    if (!session.launched) {
      console.log("VOID  an app was already listening on the CDP port; this read needs a fresh launch of the measure exe and will not attach");
      process.exitCode = 2;
      return;
    }
    const { page } = session;
    await page.waitForSelector(".app-header", { timeout: 120_000 });

    const log = readNewestLog(launchSecond);
    if (log.error) {
      record("O-1-log-at-or-after-launch", false, log.error);
    } else {
      record("O-1-log-at-or-after-launch", true, `${log.name}, stamp ${log.stamp} >= launch second ${launchSecond}`);
      const found = log.lines.filter((l) => l.includes("webview-chrome"));
      const match = found.length === 1 ? /^\d+ info (webview-chrome .*)$/.exec(found[0]) : null;
      if (found.length !== 1) {
        record("O-2-webview-chrome-line", false, `expected exactly one webview-chrome line, found ${found.length}: ${JSON.stringify(found)}`);
      } else if (match === null) {
        record("O-2-webview-chrome-line", false, `the line is not written at info: ${JSON.stringify(found[0])}`);
      } else if (match[1] !== EXPECTED) {
        record("O-2-webview-chrome-line", false, `the line reads ${JSON.stringify(match[1])}, expected ${JSON.stringify(EXPECTED)}`);
      } else {
        record("O-2-webview-chrome-line", true, `one line at info: ${match[1]}`);
      }
    }

    try {
      await page.focus("#region-map");
      await page.keyboard.press("Control+KeyK");
      const where = await page.evaluate(() => {
        const a = document.activeElement;
        if (!a) return { tag: null, id: "", cls: "", isInput: false };
        return { tag: a.tagName, id: a.id ?? "", cls: typeof a.className === "string" ? a.className : "", isInput: a.matches(".command-input") };
      });
      record("O-3-app-chord", where.isInput, `after Control+KeyK the focus is on ${JSON.stringify(where)}${where.isInput ? "" : "; expected .command-input"}`);
    } catch (e) {
      record("O-3-app-chord", false, `the press failed: ${e?.message ?? e}`);
    }
  } finally {
    await session.stop().catch(() => {});
  }
  const failed = results.filter((r) => !r.ok);
  if (failed.length) {
    console.log("FAILED:", failed.map((f) => f.id).join("; "));
    process.exitCode = 1;
  }
}

main()
  .then(() => process.exit(process.exitCode ?? 0))
  .catch((e) => { console.error("webview-chrome-off.mjs fatal:", e?.stack ?? e); process.exit(2); });
