// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// Plain Node test of lib.mjs's choice of the launched app's store (E2E-SUITES-RUN-ON-A-SCRATCH-STORE-BY-THEIR-OWN-CODE-PREREGISTRATION.md, Change) and of `resolveAuditLogPath`'s table (SHELL-E2E-PUBLISH-AUDIT-LOG-FOLLOWS-APP-DIRS-PREREGISTRATION.md, section 3): `npm run test:scratch-store`, part of `npm run verify`. No app is launched.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { test } from "node:test";
import { OWN_STORE_WORD, STARTER_STORE_WORD, attachNote, attachRefusal, launchEnv, resolveAuditLogPath, startedSuiteEnv, storeForLaunch } from "./lib.mjs";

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

test("the_audit_log_override_comes_first_unchanged_and_empty_is_not_taken", () => {
  for (const platform of ["win32", "darwin", "linux"]) {
    assert.equal(resolveAuditLogPath(platform, { SPATIAL_IDE_AUDIT_LOG: "rel/x.jsonl" }), "rel/x.jsonl");
    throwsNaming(platform, { SPATIAL_IDE_AUDIT_LOG: "" }, []);
  }
  assert.equal(resolveAuditLogPath("linux", { SPATIAL_IDE_AUDIT_LOG: "/o.jsonl", HOME: "/h" }), "/o.jsonl");
});
