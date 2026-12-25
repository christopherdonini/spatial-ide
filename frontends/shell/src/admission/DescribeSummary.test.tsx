// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import fs from "node:fs";
import path from "node:path";

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { DescribeResponse } from "../skp/types";
import DescribeSummary from "./DescribeSummary";

/**
 * SH-9 (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md` section 4; ADR-034 Decision 3's rider): the
 * describe summary shows the engine's encoding and the file's declaration as two rows, each labelled
 * as what it is. An empty declared list `[]` and an absent key `null` render as two different texts,
 * and the Polygon Geometry row still contains `geometry (geoarrow.polygon)` (the shell E2E reads it).
 *
 * From the shared wire fixture, the bytes the Rust host reads, with only `declared_types` and
 * `encoding` varied in place.
 *
 * RECORDED MUTATION: render `[]` and `null` alike in `declaredTypesLine` (return the empty-list text
 * for `null` too). The distinctness assertion then fails by name.
 *
 * Observed over `ac538440` on the uncommitted tree of the shell commit: `an empty list and an absent key render distinctly, each as a labelled placeholder`
 * FAILED by name with the mutation applied, then reverted.
 */
const FIXTURE = path.resolve(__dirname, "../../../../protocol/skp/tests/data/v0-describe-response.json");

function describeWith(encoding: string, declared: string[] | null): DescribeResponse {
  const base = JSON.parse(fs.readFileSync(FIXTURE, "utf-8")) as DescribeResponse;
  return { ...base, geometry: { ...base.geometry, encoding, declared_types: declared } };
}

/** The text a reader sees, row by row: each `<dt>` with the `<dd>` that follows it. */
function rows(describe: DescribeResponse): Map<string, string> {
  const html = renderToStaticMarkup(<DescribeSummary describe={describe} />);
  const out = new Map<string, string>();
  for (const m of html.matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/gs)) {
    out.set(m[1].replace(/<[^>]*>/g, ""), m[2].replace(/<[^>]*>/g, ""));
  }
  return out;
}

const ENCODING_LABEL = "[P6 placeholder] Geometry (encoding chosen by the engine)";
const DECLARED_LABEL = "[P6 placeholder] Geometry types declared by the file";

describe("DescribeSummary: the engine's encoding and the file's declaration, each labelled (SH-9)", () => {
  it("the Polygon Geometry row still contains `geometry (geoarrow.polygon)`, and the declaration is its own row", () => {
    const r = rows(describeWith("geoarrow.polygon", ["Polygon"]));
    expect(r.get(ENCODING_LABEL)).toBe("geometry (geoarrow.polygon)");
    expect(r.get(DECLARED_LABEL)).toBe("Polygon");
  });

  it("a multipolygon encoding over a mixed declaration shows both, the declaration as declared", () => {
    const r = rows(describeWith("geoarrow.multipolygon", ["MultiPolygon", "polygon"]));
    expect(r.get(ENCODING_LABEL)).toBe("geometry (geoarrow.multipolygon)");
    expect(r.get(DECLARED_LABEL)).toBe("MultiPolygon, polygon"); // order and case as declared
  });

  it("an empty list and an absent key render distinctly, each as a labelled placeholder", () => {
    const empty = rows(describeWith("geoarrow.multipolygon", [])).get(DECLARED_LABEL)!;
    const absent = rows(describeWith("geoarrow.multipolygon", null)).get(DECLARED_LABEL)!;
    expect(empty).toMatch(/^\[P6 placeholder\]/);
    expect(absent).toMatch(/^\[P6 placeholder\]/);
    expect(empty).not.toBe(absent);
  });

  // RECORDED MUTATION (M-EXT): restore the Extent Old in the `<dd>` after `<dt>Extent</dt>` (DescribeSummary.tsx). Expected failure: this test, at the equality of the Extent row with the sitting script's words.
  it("the Extent row holds the sitting script's replacement words", () => {
    expect(rows(describeWith("geoarrow.polygon", ["Polygon"])).get("Extent")).toBe("not established at open — the map fits itself to the first features that arrive after an open, and again after an Apply or a Clear; a reopened project shows the view it was saved with, when that view applies (a dataset-extent operation is not part of this build)");
  });

  it("no row presents the encoding as the file's type: the plain label `Geometry` is gone", () => {
    const labels = [...rows(describeWith("geoarrow.multipolygon", [])).keys()];
    expect(labels).not.toContain("Geometry");
    expect(labels).toContain(ENCODING_LABEL);
    expect(labels).toContain(DECLARED_LABEL);
  });
});

/**
 * W7 of `governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` section 4: the Schema row's second line, over the wire fixture of a file whose columns are read under other names and over rows built from it.
 * The words are the advisor's (ADV-2026-12-23-07 item 2), copied below by a script and not typed.
 */
// BEGIN RULED WORDS (byte-copied by a script from the fence of ADV-2026-12-23-07 item 2: 257 bytes, sha256 6153f0f7a77f5892df4ab4a4e60ee6965411da89536c4abf781fc9ae325ff8c8) USE S1 S2 S3 S4 S5 ENTRY
const S1 = ["(in the file: `", "`)"] as const;
const S2 = "(its name in the file is empty)";
const S3 = ["1 column is shown under a name that is not its own in the file: ", "."] as const;
const S4 = [" columns are shown under names that are not their own in the file: ", "."] as const;
const S5 = [", and ", " more"] as const;
const ENTRY = ["`", "` "] as const;
// END RULED WORDS

const RENAMED_FIXTURE = path.resolve(__dirname, "../../../../protocol/skp/tests/data/v0-describe-response-renamed-columns.json");
const renamedDescribe = (): DescribeResponse => JSON.parse(fs.readFileSync(RENAMED_FIXTURE, "utf-8")) as DescribeResponse;
const s1 = (name: string): string => `${S1[0]}${name}${S1[1]}`;
const entry = (shown: string, note: string): string => `${ENTRY[0]}${shown}${ENTRY[1]}${note}`;
/** `count` columns that are read under other names: `c0_1` that the file calls `c0`, and so on. */
function renamedRows(count: number, rest: DescribeResponse["schema"] = []): DescribeResponse {
  const base = renamedDescribe();
  const schema = Array.from({ length: count }, (_, i) => ({ name: `c${i}_1`, arrow_type: "Utf8", nullable: true, projectable: true, name_in_file: `c${i}` }));
  return { ...base, schema: [...base.schema.slice(0, 2).map((f) => ({ ...f, name_in_file: null })), ...schema, ...rest] };
}
const schemaDd = (describe: DescribeResponse): string => {
  const html = renderToStaticMarkup(<DescribeSummary describe={describe} />);
  return /<dt>Schema<\/dt><dd>(.*?)<\/dd><dt>License/s.exec(html)![1];
};
const FILE_NAMES_CLASS = "describe-summary-file-names";
const secondLine = (describe: DescribeResponse): string | null => {
  const found = new RegExp(`<p class="${FILE_NAMES_CLASS}">(.*?)</p>`, "s").exec(schemaDd(describe));
  return found === null ? null : found[1];
};

describe("DescribeSummary: the Schema row names the columns that are read under another name (W7)", () => {
  // RECORDED MUTATION for "W7 Schema row: S-3 for one column, S-4 for two or more, at most 20 listed, then S-5 with the exact rest" (M15): in `renamedColumnsLine` (attributes/fileName.ts) remove the limit of 20 (list every column and never say "and m more").
  // Expected failure: the 23-column line lists all 23 and has no S-5.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W7 Schema row: S-3 for one column, S-4 for two or more, at most 20 listed, then S-5 with the exact rest": AssertionError: twenty-one: twenty listed, then S-5 with 1: expected '21 columns are shown under names that ...' to be '21 columns are shown under names that ...'. Reverted after observing.
  it("W7 Schema row: S-3 for one column, S-4 for two or more, at most 20 listed, then S-5 with the exact rest", () => {
    const fixture = renamedDescribe();
    expect(rows(fixture).get("Schema")!.startsWith("10 columns"), "the count is the row's own").toBe(true);
    expect(secondLine(fixture), "the seam file: five columns, each with its own wording, in schema order").toBe(
      `5${S4[0]}` +
        [entry("name_1", s1("name")), entry("name_1_1", s1("name_1")), entry("C5", S2), entry("CELL_1", s1("CELL")), entry("S_1", s1("S"))].join(", ") +
        S4[1]
    );

    expect(secondLine(renamedRows(1)), "one column: S-3").toBe(`${S3[0]}${entry("c0_1", s1("c0"))}${S3[1]}`);
    expect(secondLine(renamedRows(2)), "two columns: S-4").toBe(`2${S4[0]}${entry("c0_1", s1("c0"))}, ${entry("c1_1", s1("c1"))}${S4[1]}`);

    const listed = (n: number): string => Array.from({ length: n }, (_, i) => entry(`c${i}_1`, s1(`c${i}`))).join(", ");
    expect(secondLine(renamedRows(20)), "twenty: all listed, no S-5").toBe(`20${S4[0]}${listed(20)}${S4[1]}`);
    expect(secondLine(renamedRows(21)), "twenty-one: twenty listed, then S-5 with 1").toBe(`21${S4[0]}${listed(20)}${S5[0]}1${S5[1]}${S4[1]}`);
    expect(secondLine(renamedRows(23)), "twenty-three: twenty listed, then S-5 with 3").toBe(`23${S4[0]}${listed(20)}${S5[0]}3${S5[1]}${S4[1]}`);
    expect(secondLine(renamedRows(23)), "the three after the twentieth are not listed").not.toContain("c20_1");

    const mixed = renamedRows(1, [{ name: "plain", arrow_type: "Utf8", nullable: true, projectable: true, name_in_file: null }, { name: "empty", arrow_type: "Utf8", nullable: true, projectable: true }]);
    expect(secondLine(mixed), "a column with the member null and one with it absent are not counted").toBe(`${S3[0]}${entry("c0_1", s1("c0"))}${S3[1]}`);
  });

  // RECORDED MUTATION for "W7 Schema row: a file with no renamed column has the count alone, with no second line" (M14): in `DescribeSummary` (admission/DescribeSummary.tsx) draw the second line's `<p>` always, empty when nothing is renamed.
  // Expected failure: the count is followed by an empty element.
  // OBSERVED AT 71cb4fe704adf3438b4d5ec7392a2c2eec1d6b4e: FAILED "W7 Schema row: a file with no renamed column has the count alone, with no second line": AssertionError: expected '2 columns<p class="describe-summary-f...' to be '2 columns'. Reverted after observing.
  it("W7 Schema row: a file with no renamed column has the count alone, with no second line", () => {
    const plain = describeWith("geoarrow.polygon", ["Polygon"]);
    expect(schemaDd(plain)).toBe("2 columns");
    expect(secondLine(plain)).toBeNull();
    const absent = { ...plain, schema: plain.schema.map(({ name_in_file: _dropped, ...rest }) => rest) };
    expect(schemaDd(absent as DescribeResponse), "with the member absent").toBe("2 columns");
  });
});


// S-6 and S-7, put here by a script from the advisor's fences (ADV-2026-12-23-11 item 4, ADV-2026-12-23-08 item 4); independent of the module's own copy.
const S6_LABEL = "geo keys in the file";
const S6_L2 = (n: number): string => String(n) + "; the app uses the first one.";
const S6_L3 = (names: string): string => "What differs from it in at least one other key: " + names + ".";
const S6_L4 = "The keys do not all name the same geometry column, so a difference listed after it can be one between two columns.";
const S6_L5 = "At least one other key cannot be used by the app.";
const S6_L6 = "The first key gives no CRS the app can use; another may give one.";
const S7: Record<string, string> = {
  version: "format version",
  primary_column: "geometry column",
  encoding: "geometry encoding",
  geometry_types: "geometry types",
  crs: "CRS",
  covering: "columns that hold each row's box",
  bbox: "box around the whole file",
};

const GEO_FIXTURE = path.resolve(__dirname, "../../../../protocol/skp/tests/data/v0-describe-response-geo-keys-differ.json");
const ALL_SEVEN = ["version", "primary_column", "encoding", "geometry_types", "crs", "covering", "bbox"] as const;

/** The fixture of the host's own member, with `record` in its place and the CRS source as given. */
function geoDescribe(record: DescribeResponse["source"]["other_geo_keys"], crsSource = "file"): DescribeResponse {
  const base = JSON.parse(fs.readFileSync(GEO_FIXTURE, "utf-8")) as DescribeResponse;
  return { ...base, source: { ...base.source, other_geo_keys: record }, crs: { ...base.crs, source: crsSource } };
}
const rec = (differs: string[], some_unusable = false, keys = 2) => ({ keys, differs_in: differs as never, some_unusable });
const shownNames = (names: string[]): string => names.map((n) => S7[n]).join(", ");

/** The row's text as a reader sees it: the markup writes an apostrophe as an entity. */
const geoRow = (d: DescribeResponse): string | undefined => rows(d).get(S6_LABEL)?.replaceAll("&#x27;", "'");

describe("DescribeSummary: the row of the other geo keys (S-T3, skp/0.21)", () => {
  it("the row stands with the new fixture, its label and its sentences, in the order of the form", () => {
    const fixtureRecord = (JSON.parse(fs.readFileSync(GEO_FIXTURE, "utf-8")) as DescribeResponse).source.other_geo_keys;
    expect(fixtureRecord).toEqual(rec([...ALL_SEVEN]));
    expect(geoRow(geoDescribe(fixtureRecord))).toBe(`${S6_L2(2)} ${S6_L3(shownNames([...ALL_SEVEN]))} ${S6_L4}`);
  });

  it("no row where the member is null or absent, and the row stands after the geometry rows", () => {
    expect(rows(geoDescribe(null)).has(S6_LABEL)).toBe(false);
    const absent = geoDescribe(null);
    delete (absent.source as { other_geo_keys?: unknown }).other_geo_keys;
    expect(rows(absent).has(S6_LABEL)).toBe(false);
    const html = renderToStaticMarkup(<DescribeSummary describe={geoDescribe(rec(["version"]))} />);
    expect(html.indexOf(DECLARED_LABEL)).toBeGreaterThan(-1);
    expect(html.indexOf(S6_LABEL)).toBeGreaterThan(html.indexOf(DECLARED_LABEL));
    expect(html.indexOf(S6_LABEL)).toBeLessThan(html.indexOf("<dt>Identity</dt>"));
  });

  it("the words: names alone, an unusable key alone, both, and line 4 only where a name follows the geometry column", () => {
    const text = (record: ReturnType<typeof rec>, source = "file") => geoRow(geoDescribe(record, source));
    expect(text(rec(["version"]))).toBe(`${S6_L2(2)} ${S6_L3(S7.version)}`);
    expect(text(rec([], true))).toBe(`${S6_L2(2)} ${S6_L5}`);
    expect(text(rec(["bbox"], true, 3))).toBe(`${S6_L2(3)} ${S6_L3(S7.bbox)} ${S6_L5}`);
    expect(text(rec(["primary_column", "bbox"]))).toBe(`${S6_L2(2)} ${S6_L3(shownNames(["primary_column", "bbox"]))} ${S6_L4}`);
    expect(text(rec(["primary_column"]))).toBe(`${S6_L2(2)} ${S6_L3(S7.primary_column)}`);
    expect(text(rec(["version", "primary_column"]))).toBe(`${S6_L2(2)} ${S6_L3(shownNames(["version", "primary_column"]))}`);
  });

  it("line 6 stands for each of the two sources that are not the file, and not where the file gives the CRS or crs is not listed", () => {
    const text = (record: ReturnType<typeof rec>, source: string) => geoRow(geoDescribe(record, source));
    for (const source of ["caller_asserted", "format-rule"]) {
      expect(text(rec(["crs"]), source)).toBe(`${S6_L2(2)} ${S6_L3(S7.crs)} ${S6_L6}`);
    }
    expect(text(rec(["crs"]), "file")).toBe(`${S6_L2(2)} ${S6_L3(S7.crs)}`);
    expect(text(rec(["version"]), "caller_asserted")).toBe(`${S6_L2(2)} ${S6_L3(S7.version)}`);
    expect(text(rec([...ALL_SEVEN], true), "caller_asserted")).toBe(
      `${S6_L2(2)} ${S6_L3(shownNames([...ALL_SEVEN]))} ${S6_L4} ${S6_L5} ${S6_L6}`,
    );
  });
});

// Recorded mutation, observed at head d026bdbe9: M17 (the row always shown) fails "no row where the member is null or absent, and the row stands after the geometry rows". Before the product lines the three tests "the row stands with the new fixture, its label and its sentences, in the order of the form", "the words: names alone, an unusable key alone, both, and line 4 only where a name follows the geometry column" and "line 6 stands for each of the two sources that are not the file, and not where the file gives the CRS or crs is not listed" failed as well, observed red.
