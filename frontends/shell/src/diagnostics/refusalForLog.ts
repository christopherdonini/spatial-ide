// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

/**
 * What a session log line holds of a refusal: `<code> <json>`, never its message, and of its fields only those listed here. A field that a later protocol adds is not
 * written until it is added to the list. A value that fails its check is left out, field name and all. Anything that is not a typed refusal is `unknown {}`.
 * The words kept are the kernel's and the engine's (`refusalForLog.test.ts` reads their sources).
 */

import { SkpCallError } from "../skp/client";

const LEASE_CLASSES = new Set(["stream", "maintenance", "admission", "physical"]);

const COMPONENT = "(size|mtime|footer-length|footer-hash)";
const DIFFERING = new RegExp(`^\\{${COMPONENT}(, ${COMPONENT})*\\}$`);
const SESSION_ENDED = new Set([
  "{this dataset's session ended while this query was being prepared}",
  "{this dataset's session ended when its source was observed to have changed}",
]);
/** The engine's detail goes on with the operating system's cause, which can hold a full path. */
const UNREADABLE = "{the source could not be re-read: ";

/** Code to field to check: the text to write, or `null` to leave the field out. */
const KEPT = new Map<string, Map<string, (value: string) => string | null>>([
  [
    "engine.connections_exhausted",
    new Map([
      ["class", (value: string) => (LEASE_CLASSES.has(value) ? value : null)],
      ["capacity", (value: string) => (/^[0-9]{1,20}$/.test(value) ? value : null)],
    ]),
  ],
  [
    "engine.source_changed",
    new Map([
      [
        "detail",
        (value: string) => {
          if (value.startsWith(UNREADABLE)) return `${UNREADABLE}cause withheld}`;
          return DIFFERING.test(value) || SESSION_ENDED.has(value) ? value : null;
        },
      ],
    ]),
  ],
]);

export function refusalForLog(err: unknown): string {
  if (!(err instanceof SkpCallError)) return "unknown {}";
  const { code, fields } = err.skpError;
  const kept: Record<string, string> = {};
  for (const [name, check] of KEPT.get(code) ?? []) {
    const value: unknown = fields?.[name];
    const written = typeof value === "string" ? check(value) : null;
    if (written !== null) kept[name] = written;
  }
  return `${code} ${JSON.stringify(kept)}`;
}
