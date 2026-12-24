// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import type { FieldInfo } from "../skp/types";
import { fileNameNote, fileNamesOf, noteOf } from "./fileName";

/**
 * W1 of `governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` section 4: the wording for a file's own name, and the lookup from a shown name to it.
 * The words are the advisor's (ADV-2026-12-23-07 item 2), copied below by a script and not typed.
 */

// BEGIN RULED WORDS (byte-copied by a script from the fence of ADV-2026-12-23-07 item 2: 257 bytes, sha256 6153f0f7a77f5892df4ab4a4e60ee6965411da89536c4abf781fc9ae325ff8c8) USE S1 S2
const S1 = ["(in the file: `", "`)"] as const;
const S2 = "(its name in the file is empty)";
// END RULED WORDS

const s1 = (name: string): string => `${S1[0]}${name}${S1[1]}`;
const field = (name: string, name_in_file?: string | null): FieldInfo => ({ name, arrow_type: "Utf8", nullable: true, projectable: true, ...(name_in_file === undefined ? {} : { name_in_file }) });

describe("fileName: the wording and the lookup for a column's own name in the file", () => {
  // RECORDED MUTATION for "W1 the wording for null, absent, empty and a name; the lookup for columns named constructor and __proto__ that were not renamed" (M6): in `fileNameNote` (attributes/fileName.ts) test the member for a falsy value (`if (!nameInFile) return null;`).
  // Expected failure: the empty name has no wording.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED -- "W1 the wording for null, absent, empty and a name; the lookup for columns named constructor and __proto__ that were not renamed": AssertionError: an empty name is a real answer: expected null to be '(its name in the file is empty)'. Reverted after observing.
  // RECORDED MUTATION for "W1 the wording for null, absent, empty and a name; the lookup for columns named constructor and __proto__ that were not renamed" (M19): in `fileNamesOf` and `noteOf` (attributes/fileName.ts) the lookup is a plain object that holds the renamed columns only, not a Map. Expected failure: the lookup is not a Map.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED -- "W1 the wording for null, absent, empty and a name; the lookup for columns named constructor and __proto__ that were not renamed": AssertionError: a Map, never a plain object: expected false to be true. Reverted after observing.
  it("W1 the wording for null, absent, empty and a name; the lookup for columns named constructor and __proto__ that were not renamed", () => {
    expect(fileNameNote(null), "null: the two names are the same").toBeNull();
    expect(fileNameNote(undefined), "absent reads as null").toBeNull();
    expect(fileNameNote(""), "an empty name is a real answer").toBe(S2);
    expect(fileNameNote("name"), "a name").toBe(s1("name"));
    expect(fileNameNote("0"), "a name that reads falsy to a sloppy test is still a name").toBe(s1("0"));
    expect(fileNameNote(" "), "a name of spaces is a name, not an empty one").toBe(s1(" "));

    const names = fileNamesOf({
      schema: [field("id", null), field("constructor", null), field("__proto__"), field("toString", undefined), field("name"), field("name_1", "name"), field("C2", ""), field("hasOwnProperty", null)],
    });
    expect(names instanceof Map, "a Map, never a plain object").toBe(true);
    expect([...names.keys()], "only the renamed columns, in schema order").toEqual(["name_1", "C2"]);
    for (const plain of ["id", "constructor", "__proto__", "toString", "name", "hasOwnProperty", "valueOf"]) {
      expect(noteOf(names, plain), `${plain}: no wording, not renamed`).toBeNull();
    }
    expect(noteOf(names, "name_1")).toBe(s1("name"));
    expect(noteOf(names, "C2")).toBe(S2);
    expect(noteOf(null, "name_1"), "no lookup, no wording").toBeNull();
    expect(noteOf(undefined, "name_1")).toBeNull();

    const odd = fileNamesOf({ schema: [field("__proto__", "a"), field("constructor", "b")] });
    expect(noteOf(odd, "__proto__"), "a column that is named __proto__ and renamed").toBe(s1("a"));
    expect(noteOf(odd, "constructor")).toBe(s1("b"));
  });
});
