// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

// Plain Node test of lib.mjs's choice of the launched app's store (E2E-SUITES-RUN-ON-A-SCRATCH-STORE-BY-THEIR-OWN-CODE-PREREGISTRATION.md, Change): `npm run test:scratch-store`, part of `npm run verify`. No app is launched.
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { test } from "node:test";
import { OWN_STORE_WORD, attachRefusal, storeForLaunch } from "./lib.mjs";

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
