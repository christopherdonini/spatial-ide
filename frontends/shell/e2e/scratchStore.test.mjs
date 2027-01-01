// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// Plain Node test of lib.mjs's choice of the launched app's store (E2E-SUITES-RUN-ON-A-SCRATCH-STORE-BY-THEIR-OWN-CODE-PREREGISTRATION.md, Change) and of `resolveAuditLogPath`'s table (SHELL-E2E-PUBLISH-AUDIT-LOG-FOLLOWS-APP-DIRS-PREREGISTRATION.md, section 3): `npm run test:scratch-store`, part of `npm run verify`. No app is launched.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { test } from "node:test";
import { OWN_STORE_WORD, STARTER_STORE_WORD, askCdp, attachNote, attachRefusal, gaveUpWords, isAbsoluteFor, launchEnv, resolveAuditLogPath, secondAppEnv, startedSuiteEnv, storeForLaunch, waitForCdpUp } from "./lib.mjs";

const OWN = "C:\\Users\\someone\\AppData\\Local";
const base = mkdtempSync(join(tmpdir(), "spatial-scratch-test-"));
test.after(() => rmSync(base, { recursive: true, force: true }));

test("the_launch_gets_a_store_of_its_own", () => {
  const a = storeForLaunch({ LOCALAPPDATA: OWN }, { tmp: base });
  const b = storeForLaunch({}, { tmp: base });
  for (const s of [a, b]) {
    assert.equal(s.kind, "fresh");
    assert.notEqual(s.dir, OWN);
    assert.equal(dirname(s.dir), base);
    assert.ok(basename(s.dir).startsWith("spatial-"));
    assert.deepEqual(readdirSync(s.dir), []);
  }
  assert.notEqual(a.dir, b.dir);
});

test("a_suites_own_folder_is_kept", () => {
  const set = join(base, "spatial-colour-x");
  assert.deepEqual(storeForLaunch({ LOCALAPPDATA: set }, { tmp: base }), { dir: set, kind: "kept" });
});

test("the_own_store_only_by_the_word", () => {
  assert.equal(OWN_STORE_WORD, "SPATIAL_E2E_OWN_STORE");
  assert.deepEqual(storeForLaunch({ LOCALAPPDATA: OWN, [OWN_STORE_WORD]: "1" }, { tmp: base }), { dir: OWN, kind: "own" });
  assert.equal(storeForLaunch({ LOCALAPPDATA: OWN, [OWN_STORE_WORD]: "0" }, { tmp: base }).kind, "fresh");
});

test("an_app_already_listening_is_not_attached_without_the_word", () => {
  assert.match(attachRefusal({ LOCALAPPDATA: OWN }), new RegExp(OWN_STORE_WORD));
  assert.equal(attachRefusal({ LOCALAPPDATA: OWN, [OWN_STORE_WORD]: "1" }), null);
});

test("the_launcher_gives_the_app_the_chosen_store_and_leaves_the_environment", () => {
  const env = { LOCALAPPDATA: OWN, KEEP: "x" };
  const child = launchEnv(env, { tmp: base });
  assert.equal(dirname(child.LOCALAPPDATA), base);
  assert.equal(child.KEEP, "x");
  assert.equal(env.LOCALAPPDATA, OWN); // the suites' own reads of the environment (the session log) stay where the app writes
  assert.equal("LOCALAPPDATA" in launchEnv({ [OWN_STORE_WORD]: "1" }, { tmp: base }), false); // never the string "undefined"
  const src = readFileSync(new URL("./lib.mjs", import.meta.url), "utf8"); // both launchers spawn with it
  assert.equal(src.match(/const appEnv = launchEnv\(\);/g)?.length, 2);
  assert.equal(src.match(/env: appEnv,/g)?.length, 2);
});

const OWN_LOG = join(OWN, "spatial-ide", "audit", "publish.jsonl");

test("a_fresh_store_keeps_the_own_audit_log", () => {
  const child = launchEnv({ LOCALAPPDATA: OWN }, { tmp: base });
  assert.notEqual(child.LOCALAPPDATA, OWN);
  assert.equal(child.SPATIAL_IDE_AUDIT_LOG, OWN_LOG);
});

test("a_set_audit_log_is_kept", () => {
  const set = join(base, "mine.jsonl");
  assert.equal(launchEnv({ LOCALAPPDATA: OWN, SPATIAL_IDE_AUDIT_LOG: set }, { tmp: base }).SPATIAL_IDE_AUDIT_LOG, set);
});

const STARTER = join(base, "spatial-store-starter");

test("a_started_suite_attaches_to_its_starters_app", () => {
  assert.equal(STARTER_STORE_WORD, "SPATIAL_E2E_STARTER_STORE");
  assert.equal(attachRefusal({ LOCALAPPDATA: OWN, [STARTER_STORE_WORD]: STARTER }), null);
  assert.ok(attachNote({ [STARTER_STORE_WORD]: STARTER }).includes(STARTER));
});

test("without_the_name_the_refusal_stands", () => {
  assert.match(attachRefusal({ LOCALAPPDATA: OWN }), new RegExp(OWN_STORE_WORD));
  assert.match(attachRefusal({ LOCALAPPDATA: OWN, [STARTER_STORE_WORD]: "" }), new RegExp(OWN_STORE_WORD));
  assert.equal(attachNote({ LOCALAPPDATA: OWN }), null);
});

test("the_word_keeps_one_meaning", () => {
  assert.equal(storeForLaunch({ LOCALAPPDATA: OWN, [OWN_STORE_WORD]: "1" }, { tmp: base }).kind, "own");
  const env = startedSuiteEnv({ LOCALAPPDATA: OWN }, STARTER);
  assert.equal(env[STARTER_STORE_WORD], STARTER);
  assert.equal(OWN_STORE_WORD in env, false); // naming the starter's store never sets the word
  assert.deepEqual(startedSuiteEnv({ LOCALAPPDATA: OWN }, null), { LOCALAPPDATA: OWN }); // a starter that did not launch names nothing
});

test("a_named_suite_with_no_app_takes_no_own_store", () => {
  const s = storeForLaunch({ LOCALAPPDATA: OWN, [OWN_STORE_WORD]: "1", [STARTER_STORE_WORD]: STARTER }, { tmp: base });
  assert.equal(s.kind, "fresh");
  assert.notEqual(s.dir, OWN);
});

test("console_names_its_store_to_the_suites_it_starts", () => {
  const src = readFileSync(new URL("./console.mjs", import.meta.url), "utf8");
  assert.match(src, /env: startedSuiteEnv\(process\.env, session\.store\)/);
});

const TAIL = ["spatial-ide", "audit", "publish.jsonl"];
const throwsNaming = (platform, env, names) => assert.throws(() => resolveAuditLogPath(platform, env), (e) => e.message.includes(platform) && names.every((n) => e.message.includes(n)));

test("the_audit_log_table_resolves_each_row", () => {
  assert.equal(resolveAuditLogPath("win32", { LOCALAPPDATA: "C:\\L" }), ["C:\\L", ...TAIL].join("\\"));
  assert.equal(resolveAuditLogPath("darwin", { HOME: "/h" }), "/h/Library/Application Support/spatial-ide/audit/publish.jsonl");
  assert.equal(resolveAuditLogPath("linux", { XDG_DATA_HOME: "/x", HOME: "/h" }), "/x/spatial-ide/audit/publish.jsonl");
  assert.equal(resolveAuditLogPath("linux", { HOME: "/h" }), "/h/.local/share/spatial-ide/audit/publish.jsonl");
});

test("an_empty_or_relative_value_is_not_taken", () => {
  for (const bad of ["", "rel\\dir", "C:rel"]) throwsNaming("win32", { LOCALAPPDATA: bad }, ["LOCALAPPDATA"]);
  for (const bad of ["", "rel/dir"]) {
    throwsNaming("darwin", { HOME: bad }, ["HOME"]);
    throwsNaming("linux", { XDG_DATA_HOME: bad }, ["XDG_DATA_HOME", "HOME"]);
    throwsNaming("linux", { HOME: bad }, ["XDG_DATA_HOME", "HOME"]);
    assert.equal(resolveAuditLogPath("linux", { XDG_DATA_HOME: bad, HOME: "/h" }), "/h/.local/share/spatial-ide/audit/publish.jsonl");
    assert.equal(resolveAuditLogPath("linux", { XDG_DATA_HOME: "/x", HOME: bad }), "/x/spatial-ide/audit/publish.jsonl");
  }
});

test("another_platforms_variable_is_not_read", () => {
  throwsNaming("darwin", { XDG_DATA_HOME: "/x" }, ["HOME"]);
  throwsNaming("linux", { LOCALAPPDATA: "/l" }, ["XDG_DATA_HOME"]);
  throwsNaming("win32", { HOME: "C:\\h", XDG_DATA_HOME: "C:\\x" }, ["LOCALAPPDATA"]);
});

test("the_audit_log_override_comes_first_when_absolute_and_is_refused_otherwise", () => {
  for (const [platform, abs] of [["win32", "C:\\o.jsonl"], ["darwin", "/o.jsonl"], ["linux", "/o.jsonl"]]) {
    assert.equal(resolveAuditLogPath(platform, { SPATIAL_IDE_AUDIT_LOG: abs }), abs);
    for (const bad of ["rel/x.jsonl", ""]) throwsNaming(platform, { SPATIAL_IDE_AUDIT_LOG: bad, LOCALAPPDATA: "C:\\L", HOME: "/h" }, ["SPATIAL_IDE_AUDIT_LOG"]);
  }
  assert.equal(resolveAuditLogPath("linux", { SPATIAL_IDE_AUDIT_LOG: "/o.jsonl", HOME: "/h" }), "/o.jsonl");
});

const NOT_USABLE = "spatial-e2e-inherited-LOCALAPPDATA-not-usable";
const EMPTY = "spatial-e2e-inherited-SPATIAL_IDE_AUDIT_LOG-empty";
const OVR = "SPATIAL_IDE_AUDIT_LOG";
const UNC = "\\\\srv\\share\\l";
const LONG = "\\\\?\\C:\\l";
const ROWS = [["C:\\l", true], ["\\l", false], ["/l", false], ["C:l", false], [UNC, true], [LONG, true], ["", false]]; // the rows of the audit-log gate's check 5
const fresh = (platform, env) => launchEnv(env, { tmp: base, platform });

test("the_win32_helper_takes_a_drive_with_a_root_and_a_unc_path_not_a_root_alone_nor_a_drive_alone", () => {
  for (const [v, ok] of ROWS) assert.equal(isAbsoluteFor("win32", v), ok, JSON.stringify(v));
  assert.equal(isAbsoluteFor("win32", "C:/l"), true);
  assert.equal(isAbsoluteFor("win32", undefined), false);
  assert.equal(isAbsoluteFor("linux", "/x"), true);
  assert.equal(isAbsoluteFor("linux", "x"), false);
  assert.equal(isAbsoluteFor("darwin", ""), false);
});

test("each_row_goes_through_the_resolver_as_the_data_folder_as_the_override_and_through_a_fresh_launch", () => {
  for (const [v, ok] of ROWS) {
    const file = ok ? `${v}\\spatial-ide\\audit\\publish.jsonl` : null;
    if (ok) assert.equal(resolveAuditLogPath("win32", { LOCALAPPDATA: v }), file);
    else throwsNaming("win32", { LOCALAPPDATA: v }, ["LOCALAPPDATA"]);
    if (ok) assert.equal(resolveAuditLogPath("win32", { [OVR]: v }), v);
    else throwsNaming("win32", { [OVR]: v }, [OVR]);
    assert.equal(fresh("win32", { LOCALAPPDATA: v })[OVR], file ?? NOT_USABLE, JSON.stringify(v));
  }
});

test("a_fresh_store_on_win32_with_a_data_folder_not_usable_gets_the_fixed_value_that_the_resolver_refuses", () => {
  for (const bad of ["", "rel\\dir", "\\x"]) {
    const env = { LOCALAPPDATA: bad };
    const child = fresh("win32", env);
    assert.equal(child[OVR], NOT_USABLE);
    throwsNaming("win32", env, ["LOCALAPPDATA"]);
    throwsNaming("win32", child, [OVR]);
  }
  assert.equal(fresh("win32", {})[OVR], NOT_USABLE); // none inherited at all: the same case
});

test("an_inherited_empty_override_gets_its_fixed_value_on_win32_on_each_kind_of_store_and_is_carried_elsewhere", () => {
  const kept = join(base, "spatial-kept-store");
  const envs = [{ LOCALAPPDATA: OWN, [OWN_STORE_WORD]: "1", [OVR]: "" }, { LOCALAPPDATA: kept, [OVR]: "" }, { LOCALAPPDATA: OWN, [OVR]: "" }];
  for (const env of envs) {
    const child = fresh("win32", env);
    assert.equal(child[OVR], EMPTY);
    throwsNaming("win32", env, [OVR]);
    throwsNaming("win32", child, [OVR]);
    for (const platform of ["darwin", "linux"]) assert.equal(fresh(platform, env)[OVR], "");
  }
});

test("off_win32_a_fresh_store_sets_no_override", () => {
  for (const platform of ["darwin", "linux"]) assert.equal(OVR in fresh(platform, { LOCALAPPDATA: "/l" }), false);
});

test("a_non_empty_inherited_override_is_passed_through_on_win32", () => {
  for (const set of ["C:\\o.jsonl", "rel.jsonl"]) assert.equal(fresh("win32", { LOCALAPPDATA: OWN, [OVR]: set })[OVR], set);
});

test("the_second_app_carries_the_first_apps_store_and_override_exactly", () => {
  const env = { KEEP: "x", LOCALAPPDATA: OWN, [OVR]: "C:\\mine.jsonl", WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: "--a" };
  const before = { ...env };
  assert.deepEqual(secondAppEnv(env, "D:\\wv", { store: "S", audit: "C:\\a.jsonl" }), { KEEP: "x", LOCALAPPDATA: "S", [OVR]: "C:\\a.jsonl", WEBVIEW2_USER_DATA_FOLDER: "D:\\wv" });
  assert.deepEqual(secondAppEnv(env, "D:\\wv", { store: "S", audit: undefined }), { KEEP: "x", LOCALAPPDATA: "S", WEBVIEW2_USER_DATA_FOLDER: "D:\\wv" });
  assert.deepEqual(secondAppEnv(env, "D:\\wv", null), { KEEP: "x", LOCALAPPDATA: OWN, [OVR]: "C:\\mine.jsonl", WEBVIEW2_USER_DATA_FOLDER: "D:\\wv" }); // no launch: as before
  assert.deepEqual(env, before);
  const src = readFileSync(new URL("./lib.mjs", import.meta.url), "utf8"); // attachSecondApp builds B's environment through it
  assert.equal(src.match(/const env = secondAppEnv\(process\.env, dataFolder, launched\);/g)?.length, 1);
});

// A server of the test on a port the system gives; with no handler it takes a connection and never answers.
async function served(t, handler = () => {}) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => { server.closeAllConnections(); server.close(); });
  return { server, url: `http://127.0.0.1:${server.address().port}` };
}
const SILENT = /did not refuse it and said nothing for \d+ ms/;
test("one_ask_of_a_silent_port_ends_at_its_limit", { timeout: 10_000 }, async (t) => assert.deepEqual(await askCdp((await served(t)).url), { up: false, met: "did not refuse it and said nothing for 5000 ms" }));
test("an_ask_ends_no_later_than_the_whole_wait", { timeout: 4000 }, async (t) => assert.match((await waitForCdpUp((await served(t)).url, 1000)).met, SILENT));
test("a_port_that_nobody_holds_is_told_as_refused", async (t) => {
  const { server, url } = await served(t);
  await new Promise((resolve) => server.close(resolve));
  assert.deepEqual(await waitForCdpUp(url, 1000), { up: false, met: "refused it" });
});
test("a_status_that_is_no_success_is_told", async (t) => assert.deepEqual(await askCdp((await served(t, (_q, res) => res.writeHead(500).end())).url), { up: false, met: "answered with status 500" }));
for (const [name, exitCode, signalCode, ran] of [["runs", null, null, "still ran"], ["ended_with_a_code", 3, null, "had ended with exit code 3"], ["a_signal_ended", null, "SIGKILL", "had been ended by SIGKILL"]]) {
  test(`the_words_for_a_process_that_${name}`, () => assert.equal(gaveUpWords("refused it", { exitCode, signalCode }, "the app"), `; the last ask: the port refused it; the app ${ran}`));
}

test("each_launcher_reads_the_words_before_it_stops_the_process", () => {
  const src = readFileSync(new URL("./lib.mjs", import.meta.url), "utf8");
  assert.equal(src.match(/const words = gaveUpWords\(met, child, .*\);\s+await killTree\(child\.pid\);\s+throw new Error\(\s*`.*\$\{words\}`/g)?.length, 3);
});
for (const [name, wait, met, count] of [["a_last_ask_cut_short_keeps_the_answer_before_it", 2000, "refused it", 2], ["a_silent_ask_of_full_length_replaces_a_refusal", 7000, "did not refuse it and said nothing for 5000 ms", 3]]) test(name, { timeout: 15_000 }, async (t) => {
  let asks = 0; // the first ask is refused; each later one ends only by its own signal
  t.mock.method(globalThis, "fetch", (_url, { signal }) => new Promise((_resolve, reject) => {
    if (asks++ === 0) return reject(new TypeError("fetch failed", { cause: { code: "ECONNREFUSED" } }));
    const held = setTimeout(() => {}, 10_000); // a signal's own timer does not hold the process
    signal.addEventListener("abort", () => { clearTimeout(held); reject(signal.reason); });
  }));
  assert.deepEqual(await waitForCdpUp("http://127.0.0.1:1", wait), { up: false, met });
  assert.equal(asks, count);
});
