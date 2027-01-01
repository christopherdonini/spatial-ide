// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { SkpCallError } from "../skp/client";
import { refusalForLog } from "./refusalForLog";

const M = "qzMARKqz";
const refusal = (code: string, fields: Record<string, string>): SkpCallError => new SkpCallError({ code, message: `${M} message`, fields });
const changed = (detail: string): string => refusalForLog(refusal("engine.source_changed", { detail }));
/** A Rust source without its comment lines, its string continuations joined. */
const rust = (file: string): string => fs.readFileSync(path.resolve(__dirname, "../../../..", file), "utf-8").replace(/^\s*\/\/.*$/gm, "").replace(/\\\r?\n\s*/g, "");
const all = (text: string, pattern: RegExp): string[] => [...text.matchAll(pattern)].map((match) => match[1]!);
const body = (text: string, start: string): string => {
  const from = text.indexOf(start);
  expect(from, start).toBeGreaterThan(-1);
  return text.slice(from, text.indexOf("\n}", from));
};
const UNREADABLE_WRITTEN = 'engine.source_changed {"detail":"{the source could not be re-read: cause withheld}"}';

describe("refusalForLog", () => {
  // RECORDED MUTATION for "T1": the helper writes the refusal's own `fields`. Expected failure: the marked word is found. M9: the end anchor of `DIFFERING` is taken away. Expected failure: the detail with the marked word is written.
  it("no_part_of_a_refusal_reaches_the_log_text", () => {
    const cases: [unknown, string][] = [
      [refusal("skp.filter_unknown_column", { column: M, detail: M }), "skp.filter_unknown_column {}"],
      [refusal("skp.filter_too_long", { limit: M, saw: M, later_field: M }), "skp.filter_too_long {}"],
      [refusal("engine.connections_exhausted", { class: M, capacity: M }), "engine.connections_exhausted {}"],
      [refusal("engine.connections_exhausted", { class: M, capacity: `4${M}` }), "engine.connections_exhausted {}"],
      [refusal("engine.source_changed", { detail: M }), "engine.source_changed {}"],
      [refusal("engine.source_changed", { detail: `{mtime, ${M}}` }), "engine.source_changed {}"],
      [refusal("engine.source_changed", { detail: `{mtime} ${M}` }), "engine.source_changed {}"],
      [refusal("engine.source_changed", { detail: `{the source could not be re-read: C:/${M}/a.parquet}` }), UNREADABLE_WRITTEN],
      [new Error(`invalid argument ${M}`), "unknown {}"],
      [`invalid argument ${M}`, "unknown {}"],
    ];
    for (const [error, written] of cases) {
      expect(refusalForLog(error)).toBe(written);
      expect(written).not.toContain(M);
    }
  });

  // RECORDED MUTATION for "T2": `footer-hash` is taken off the list. Expected failure: the detail with that name is missing. M7: the separator of `refuse_if_changed`'s detail in `engine/src/descriptor.rs` becomes "; ". Expected failure: the assertion on that body.
  it("the_kept_words_are_the_ones_the_kernel_and_the_engine_write", () => {
    const descriptor = rust("engine/src/descriptor.rs");
    const pool = rust("engine/src/pool.rs");
    const kernel = rust("kernel/src/skp.rs");
    const compared = body(descriptor, "pub fn refuse_if_changed(").split("\n    }")[0];
    expect(compared).toContain('format!("{{{}}}", differing.join(", "))');

    const components = [...new Set(all(body(descriptor, "fn differing_components("), /out\.push\("([^"]*)"\)/g))];
    const literals = all(kernel, /EngineError::SourceChanged\s*\{\s*detail:\s*"([^"]*)"/g);
    const openOnly = all(body(kernel, "fn engine_error_of_pre_admission_signal("), /EngineError::SourceChanged\s*\{\s*detail:\s*"([^"]*)"/g);
    const prefixes = [...new Set(all(descriptor, /detail:\s*format!\("\{\{([^"{}]+)\{[a-z_]+\}\}\}"\)/g))];
    const classes = all(body(pool, "pub fn as_str("), /=> "([^"]*)"/g);
    const literalClasses = all(pool, /\bclass: "([^"]*)"/g);
    expect([components.length, literals.length, openOnly.length, prefixes.length, classes.length, literalClasses.length]).toEqual([4, 3, 1, 1, 3, 1]);

    for (const detail of [...components.map((name) => `{${name}}`), `{${components.join(", ")}}`, ...literals.filter((l) => l !== openOnly[0])]) {
      expect(changed(detail)).toBe(`engine.source_changed ${JSON.stringify({ detail })}`);
    }
    expect(changed(openOnly[0]!)).toBe("engine.source_changed {}");
    expect(changed(`{${prefixes[0]}C:/x}`)).toBe(UNREADABLE_WRITTEN);
    for (const name of [...classes, ...literalClasses]) {
      expect(refusalForLog(refusal("engine.connections_exhausted", { class: name, capacity: "4" }))).toBe(`engine.connections_exhausted {"class":"${name}","capacity":"4"}`);
    }
  });
});
