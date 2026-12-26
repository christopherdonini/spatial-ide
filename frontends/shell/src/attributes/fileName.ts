// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { DescribeResponse } from "../skp/types";

/**
 * A column's own name in the file, beside the name the app reads it under (`governance/forms/engine/THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` section 2.5). `describe` gives each column `name_in_file`: `null` where
 * the file's own name is the shown one, an empty text where the file's name is empty. The lookup is keyed by the shown name and holds the renamed columns only. It is a `Map`, never a plain object: a file's column may be named `constructor` or
 * `__proto__`. Keys, lookups, option values, inserted text and submitted names stay the shown name; only the text drawn grows. The member is tested for `null` or `undefined`, never for a falsy value, because `""` is a real answer.
 * A lookup is built from the `describe` of the dataset whose columns are drawn, and from no other.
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

/** The renamed columns, shown name to the file's own name, in schema order. */
export type FileNames = ReadonlyMap<string, string>;

/** At most this many renamed columns are listed in the Schema row; the rest are counted. */
export const RENAMED_LINE_MAX = 20;

export function fileNamesOf(describe: { readonly schema: ReadonlyArray<Pick<DescribeResponse["schema"][number], "name" | "name_in_file">> }): FileNames {
  const names = new Map<string, string>();
  for (const field of describe.schema) {
    if (field.name_in_file !== null && field.name_in_file !== undefined) names.set(field.name, field.name_in_file);
  }
  return names;
}

/** S-1 or S-2 for a column's own name, or `null` where the member says the two names are the same. */
export function fileNameNote(nameInFile: string | null | undefined): string | null {
  if (nameInFile === null || nameInFile === undefined) return null;
  return nameInFile === "" ? S2 : `${S1[0]}${nameInFile}${S1[1]}`;
}

/** The note for the column shown as `shown`, or `null` when no lookup is given or the column was not renamed. */
export function noteOf(names: FileNames | null | undefined, shown: string): string | null {
  return names === null || names === undefined ? null : fileNameNote(names.get(shown));
}

/** The Schema row's second line: S-3 for one renamed column, S-4 for more, at most `RENAMED_LINE_MAX` listed and S-5 for the rest; `null` when nothing was renamed. */
export function renamedColumnsLine(names: FileNames): string | null {
  if (names.size === 0) return null;
  const listed = [...names.entries()].slice(0, RENAMED_LINE_MAX).map(([shown, own]) => `${ENTRY[0]}${shown}${ENTRY[1]}${fileNameNote(own)}`);
  if (names.size === 1) return `${S3[0]}${listed[0]}${S3[1]}`;
  const more = names.size > RENAMED_LINE_MAX ? `${S5[0]}${names.size - RENAMED_LINE_MAX}${S5[1]}` : "";
  return `${names.size}${S4[0]}${listed.join(", ")}${more}${S4[1]}`;
}
