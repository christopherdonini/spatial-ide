// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { describe, expect, it } from "vitest";

import { decodeBatch } from "../canvas/decodeBatch";
import type { BatchAttributes } from "../canvas/decodeBatch";
import { attributeBatchIpc } from "../testUtils/attributeBatchIpc";
import type { AttributeColumn } from "../testUtils/attributeBatchIpc";
import { ATTRIBUTE_NULL_MARKER, displayValue, readColumn, readRow } from "./values";

/** The cells of row `row` as the text the Feature tab shows, read through the real decode and `readRow`. */
function shown(columns: AttributeColumn[], rows: number): string[][] {
  const ids = Array.from({ length: rows }, (_, i) => BigInt(i));
  const { ipc, encoding } = attributeBatchIpc(ids, columns);
  const batch = decodeBatch("sh_v", 0, ipc, "geometry", encoding, columns.map((c) => c.name), null);
  return ids.map((_, row) => (readRow(batch, row) as Exclude<ReturnType<typeof readRow>, string | null>).map((cell) => displayValue(cell.value)));
}

describe("readRow and displayValue (SHELL-MIGRATION-MILESTONE-4-PREREGISTRATION.md section 2.2 (c))", () => {
  // RECORDED MUTATION for "PA-U4": in `readCell`, read an integer as `BigInt(Number(raw))`. Expected failure: 2^53 + 1 shows as 9007199254740992.
  it("PA-U4: shows 64-bit integers exactly, NULL as the marker, float32 and float64 by their own rules, and a boolean", () => {
    const [low, high] = shown(
      [
        { name: "i", kind: "int64", values: [2n ** 63n - 1n, 2n ** 53n + 1n, -(2n ** 63n)] },
        { name: "u", kind: "uint64", values: [2n ** 64n - 1n, null, 0n] },
      ],
      3
    ).reduce<[string[], string[]]>(([a, b], [i, u]) => [[...a, i], [...b, u]], [[], []]);
    expect(low).toEqual(["9223372036854775807", "9007199254740993", "-9223372036854775808"]);
    expect(high).toEqual(["18446744073709551615", ATTRIBUTE_NULL_MARKER, "0"]);

    const rows = shown(
      [
        { name: "f32", kind: "float32", values: [0.1, 16777216, 3.4028234663852886e38, null] },
        { name: "f64", kind: "float64", values: [0.1, 8267.067509130165, 0.1 + 0.2, -0] },
        { name: "b", kind: "bool", values: [true, false, null, true] },
        { name: "t", kind: "utf8", values: ["", "x", null, "é"] },
      ],
      4
    );
    // A float32 shows the shortest text that reads back through Math.fround (Math.fround(0.1) is 0.10000000149011612); a float64 the shortest round trip.
    expect(rows.map((r) => r[0])).toEqual(["0.1", "16777216", "3.4028235e+38", ATTRIBUTE_NULL_MARKER]);
    expect(rows.map((r) => r[1])).toEqual(["0.1", "8267.067509130165", "0.30000000000000004", "-0"]);
    expect(rows.map((r) => r[2])).toEqual(["true", "false", ATTRIBUTE_NULL_MARKER, "true"]);
    expect(rows.map((r) => r[3])).toEqual(["", "x", ATTRIBUTE_NULL_MARKER, "é"]); // an empty string is not a NULL
  });

  // RECORDED MUTATION for "readRow refuses a value of a type it does not read, naming the type": in `values.ts`'s `readCell` put the throw's message back to its Old (M-10 of the form's section 4.3). Expected failure: the whole-message assertion, which reads the Old's words.
  it("readRow refuses a value of a type it does not read, naming the type", () => {
    const { ipc } = attributeBatchIpc([1n], [{ name: "h", kind: "float16", values: [1.5] }]);
    const block: BatchAttributes = { names: ["h"], data: ipc, bytes: ipc.byteLength, rows: null, kept: "projection" };
    let refusal = "(no error)";
    try {
      readRow({ attributes: block }, 0);
    } catch (error) {
      refusal = (error as Error).message;
    }
    expect(refusal, "the whole message, verbatim").toBe("Cannot read this attribute value: the map does not support type Float16.");
  });

  it("reads null for a batch decoded with no projection, and a not-held batch as not-held", () => {
    const { ipc, encoding } = attributeBatchIpc([1n], []);
    const batch = decodeBatch("sh_v", 0, ipc, "geometry", encoding, null, null);
    expect(readRow(batch, 0)).toBeNull();
    expect(readRow({ attributes: "not-held" }, 0)).toBe("not-held");
  });
});

/** The 16 stored days of the date fixture (`DATE_COLUMN_DAYS` in `engine/src/fixture.rs`), written out: the two ends of the 32-bit range, the days round 0001-01-01 and 9999-12-31, 19797 and a missing value. */
const STORED_DAYS: Array<number | null> = [
  -2147483648, -2147483647, -2147483646, -719163, -719162, -1, 0, 1, 2932895, 2932896, 2932897, 2147483645, 2147483646, 2147483647, 19797, null,
];
const OUTSIDE = [-2147483648, -2147483647, -2147483646, -719163, 2932897, 2147483645, 2147483646, 2147483647];

describe("a date (DATES-SHOWN-STEP-1-FULL-PREREGISTRATION.md section 4, T8 to T10)", () => {
  // RECORDED MUTATION (M7, this form, section 4): in `dateText`, `z = Math.abs(days) + 719468`. Expected failure: -1 reads 1970-01-02.
  // OBSERVED AT baf555170 (M7, applied alone, run, reverted): T8 red: "day -1: expected '1970-01-02' to be '1969-12-31'".
  // RECORDED MUTATION (M8, this form, section 4): in `dateText`, remove `+ fl(doe / 36524)`. Expected failure: -25508 reads 1900-02-29.
  // OBSERVED AT baf555170 (M8, applied alone, run, reverted): T8 red: "day -25508: expected '1900-02-29' to be '1900-03-01'".
  it("a date's text is made from its stored day, before and after 1970", () => {
    const cases: Array<[number, string]> = [
      [0, "1970-01-01"],
      [-1, "1969-12-31"],
      [19797, "2024-03-15"],
      [19782, "2024-02-29"],
      [11016, "2000-02-29"],
      [-25509, "1900-02-28"],
      [-25508, "1900-03-01"],
      [-135081, "1600-02-29"],
      [-719162, "0001-01-01"],
      [2932896, "9999-12-31"],
      [30, "1970-01-31"],
      [58, "1970-02-28"],
      [59, "1970-03-01"],
      [181, "1970-07-01"],
      [11017, "2000-03-01"],
    ];
    for (const [days, text] of cases) expect(displayValue({ kind: "date", days }), `day ${days}`).toBe(text);
  });

  // RECORDED MUTATION (M9, this form, section 4): in `dateText`, remove step 1 (the test that returns the sentence). Expected failure: the day -2147483648 reads as a date.
  // OBSERVED AT baf555170 (M9, applied alone, run, reverted): T9 red: "day -2147483648: expected '-5877641-06-23' to be 'Day -2147483648, outside the years 1 ...'".
  it("a day outside the years 1 to 9999 shows the sentence and never a date", () => {
    for (const days of OUTSIDE) {
      expect(displayValue({ kind: "date", days }), `day ${days}`).toBe(`Day ${days}, outside the years 1 to 9999 (counted from 1970-01-01)`);
    }
  });

  // RECORDED MUTATION (M10, this form, section 4): in `readCell`, `days: raw as number`. Expected failure: the library's milliseconds are read as days, and every row differs from its stored day.
  // OBSERVED AT baf555170 (M10, applied alone, run, reverted): T10 red: "row 0: expected { kind: 'date', ... } to deeply equal { kind: 'date', days: -2147483648 }".
  // RECORDED MUTATION (M11, this form, section 4): in `isReadableAttributeType`, remove the date clause. Expected failure: `decodeBatch` throws at the date column, before any comparison.
  // OBSERVED AT baf555170 (M11, applied alone, run, reverted): T10 red on the decode's error before its comparison: "Cannot read attribute field \"d\": the map does not support its type (Date32<DAY>)."
  it("a date reads through the real decode as its stored day, a missing one as the marker", () => {
    const ids = STORED_DAYS.map((_, i) => BigInt(i));
    const { ipc, encoding } = attributeBatchIpc(ids, [{ name: "d", kind: "date32", values: STORED_DAYS }]);
    const batch = decodeBatch("sh_d", 0, ipc, "geometry", encoding, ["d"], null);
    STORED_DAYS.forEach((days, row) => {
      const cells = readRow(batch, row) as Exclude<ReturnType<typeof readRow>, string | null>;
      expect(cells[0].value, `row ${row}`).toEqual(days === null ? { kind: "null" } : { kind: "date", days });
      if (days === null) expect(displayValue(cells[0].value)).toBe(ATTRIBUTE_NULL_MARKER);
    });
  });
});

describe("readColumn (section 2.3 (c))", () => {
  it("reads a text column with its NULLs, and gives null for a column that is missing or not text", () => {
    const { ipc, encoding } = attributeBatchIpc([1n, 2n, 3n], [
      { name: "tag", kind: "utf8", values: ["a", null, ""] },
      { name: "n", kind: "int64", values: [1n, 2n, 3n] },
    ]);
    const batch = decodeBatch("sh_c", 0, ipc, "geometry", encoding, ["tag", "n"], null);
    expect(readColumn(batch, "tag"), "the text column, NULL as null and the empty text kept").toEqual(["a", null, ""]);
    expect(readColumn(batch, "n"), "an integer column").toBeNull();
    expect(readColumn(batch, "absent"), "a column the block lacks").toBeNull();
    expect(readColumn({ attributes: null }, "tag"), "a batch decoded with no projection").toBeNull();
  });
});
