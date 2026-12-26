// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { CrsInfo, GeoKeyName, GeometryInfo, IdentityInfo, SourceChecks, SourceCoverage, SourceInfo } from "../skp/types";

/**
 * `DescribeSummary`'s CRS line -- factored out as a pure function so the asserted-ness rendering
 * (NEXT-CUT.md P3 item E, I3) is directly unit-testable without a React render harness (this
 * package's own convention, `App.test.ts`'s top comment).
 *
 * A caller-asserted CRS renders distinguishably from a file-declared one: identifier, "asserted by
 * `<by>` at `<at>`" (the host-minted attribution, ADR-024 F-5 -- never the wire's, which carries
 * neither), and `definition_provenance` rendered VERBATIM (`catalog:epsg-2056@sha256:...` or
 * `pasted`, ADR-026 decision 2 -- never summarized to a bare "yes"/"trusted"). A file-declared CRS
 * renders exactly as it did before this cut.
 */
export function crsSummaryLine(crs: CrsInfo): string {
  if (crs.source === "caller_asserted") {
    const by = crs.asserted_by ?? "(no asserted_by on the payload)";
    const at = crs.asserted_at ?? "(no asserted_at on the payload)";
    const provenance = crs.definition_provenance ?? "(no definition_provenance on the payload)";
    return (
      `${crs.identifier} — caller-asserted by ${by} at ${at}, ${provenance}, ` +
      `axis order ${crs.axis_order}`
    );
  }
  return `${crs.identifier} — ${crs.source}, axis order ${crs.axis_order}`;
}

/**
 * `DescribeSummary`'s identity line -- renders `uniqueness` VERBATIM, whatever the payload says it
 * is (`"verified-at-open-full-file"`, etc.), never collapsed to the bare word "unique" (I6). Same
 * function for the native `file:id` path and a `mapped:<column>` declaration -- `source` already
 * carries that distinction (`kernel/src/skp.rs`/`engine/src/dataset.rs`), so this function does not
 * need to branch on it.
 */
export function identitySummaryLine(identity: IdentityInfo): string {
  return `${identity.source} — ${identity.uniqueness}`;
}

/**
 * `DescribeSummary`'s CRS provenance row (DECISIONS-PENDING.md, RULED 2026-09-18 round 16, item 1;
 * entry 112; the sight first recorded entry 111 (1)). Renders `crs.provenance` and
 * `crs.axis_provenance` VERBATIM, comma-separated -- their own wire strings
 * (`frontends/shell/src/skp/types.ts:89,92`), never mapped to friendlier words.
 */
export function crsProvenanceLine(crs: CrsInfo): string {
  return `${crs.provenance}, ${crs.axis_provenance}`;
}

/**
 * `DescribeSummary`'s session-identity row (round 16, item 1). Renders `identity.session_statement`
 * VERBATIM (the Rust-constant sentence carried over the wire, `frontends/shell/src/skp/types.ts:124`)
 * when non-null; `null` means this identity is not session-ordinal, and the caller renders no row.
 */
export function sessionStatementLine(identity: IdentityInfo): string | null {
  return identity.session_statement;
}

/** S-3 (`text-id-opens-for-the-session-by-row-position`; the advisor's words under the human's delegation of 2026-11-13, ADV-2026-11-23-36 item 3, and not the human's): shown beside the session statement. */
export const SET_ASIDE_CHOICE_LINE = "You chose to open this file by row position: its own id column is not its identity.";

/**
 * `DescribeSummary`'s line for the user's choice to open the file by row position (ADR-016 Amendment 3). Non-null exactly when `identity.set_aside_column` is a column name: the wire carries `null` on every
 * other open, and a describe from before `skp/0.16` carries no member, which reads as no choice. It is never shown for a session tier that is not the user's choice, such as a file with no `id` column.
 */
export function setAsideChoiceLine(identity: IdentityInfo): string | null {
  return identity.set_aside_column === null || identity.set_aside_column === undefined ? null : SET_ASIDE_CHOICE_LINE;
}

/**
 * `DescribeSummary`'s display-convention row (DECISIONS-PENDING.md, RULED 2026-09-23 (late), entry
 * 119 item (5); the gap first recorded at entry 113 (3)). Renders `crs.display_convention` VERBATIM
 * (the Rust-constant sentence carried over the wire, `frontends/shell/src/skp/types.ts:100`) when
 * non-null; `null` means this dataset is not a geographic-degrees instance, and the caller renders
 * no row.
 */
export function displayConventionLine(crs: CrsInfo): string | null {
  return crs.display_convention;
}

/**
 * `DescribeSummary`'s checks-only row (`engine/SOURCE-WATCHER-PREREGISTRATION.md` §2d, the
 * `sessionStatementLine` precedent). Renders only for `coverage.state === "checks-only"`, with its
 * reason -- `null` (no row) for `"watching"`. A placeholder and a migration-inventory item (§7):
 * its wording is not settled.
 */
export function checksOnlyStatusLine(coverage: SourceCoverage): string | null {
  if (coverage.state !== "checks-only") {
    return null;
  }
  return `[P6 placeholder] checks-only — ${coverage.reason ?? "(no reason on the payload)"}`;
}

/**
 * `DescribeSummary`'s degraded-checks row (`engine/SOURCE-WATCHER-PREREGISTRATION.md` §2d). Renders
 * only for `checks.state === "degraded"`, listing which structural-descriptor components this open
 * could not establish (`components` is non-empty exactly for `degraded`, per `skp/0.5`'s own
 * discipline) -- `null` (no row) for `"full"`. A placeholder and a migration-inventory item (§7).
 */
export function degradedChecksLine(checks: SourceChecks): string | null {
  if (checks.state !== "degraded") {
    return null;
  }
  return `[P6 placeholder] degraded — unestablished: ${checks.components.join(", ")}`;
}

/**
 * `DescribeSummary`'s declared-types row (ADR-034 Decision 3 and its rider; MP-1, SH-F). Renders the
 * file's own `geometry_types` declaration, which is a source fact and not the engine's `encoding`:
 * a populated list is shown as declared, in declared order and with its case as written; an empty
 * list `[]` and an absent key `null` are different facts and read differently. The two non-list
 * texts are P6 placeholders, the human's wording at P6. No text here calls the encoding the file's
 * type.
 */
export function declaredTypesLine(geometry: Pick<GeometryInfo, "declared_types">): string {
  const declared = geometry.declared_types;
  if (declared === null) {
    return "[P6 placeholder] the file declares no geometry_types key";
  }
  if (declared.length === 0) {
    return "[P6 placeholder] the file declares an empty geometry_types list";
  }
  return declared.join(", ");
}

/**
 * The row of the Source section for a file with more than one `geo` key (S-6 and S-7 of `TWO-GEO-KEYS-THAT-DIFFER-THE-APP-SAYS-SO-FULL-PREREGISTRATION.md`: the advisor's words under the
 * human's delegation of 2026-11-13, ADV-2026-12-23-11 item 4 and ADV-2026-12-23-08 item 4, and not the human's). Each sentence is put here by a script from the ruling's fence.
 */
export const OTHER_GEO_KEYS_LABEL = "geo keys in the file";
const OTHER_GEO_KEYS_COUNT = (n: number): string => String(n) + "; the app uses the first one.";
const OTHER_GEO_KEYS_DIFFERS = (names: string): string => "What differs from it in at least one other key: " + names + ".";
const OTHER_GEO_KEYS_COLUMNS = "The keys do not all name the same geometry column, so a difference listed after it can be one between two columns.";
const OTHER_GEO_KEYS_UNUSABLE = "At least one other key cannot be used by the app.";
const OTHER_GEO_KEYS_CRS = "The first key gives no CRS the app can use; another may give one.";
const GEO_KEY_SHOWN: Record<GeoKeyName, string> = {
  version: "format version",
  primary_column: "geometry column",
  encoding: "geometry encoding",
  geometry_types: "geometry types",
  crs: "CRS",
  covering: "columns that hold each row's box",
  bbox: "box around the whole file",
};

/**
 * `DescribeSummary`'s row on the other `geo` keys of the file (`skp/0.21`). `null` (no row) where the member is `null` or absent, which is every file with one key and every file whose
 * keys say the same in what the engine reads. Line 2 always; line 3 where a name is listed; line 4 where `primary_column` is listed and a name stands after it; line 5 where a key cannot be
 * used; line 6 where `crs` is listed and the source of the CRS is not the file. The lines stand in this order, parted by one space. No text of the file is on the wire, so none is shown.
 */
export function otherGeoKeysText(source: SourceInfo, crs: Pick<CrsInfo, "source">): string | null {
  const record = source.other_geo_keys;
  if (record === null || record === undefined) {
    return null;
  }
  if (record.differs_in.length === 0 && !record.some_unusable) {
    return null;
  }
  const lines = [OTHER_GEO_KEYS_COUNT(record.keys)];
  if (record.differs_in.length > 0) {
    lines.push(OTHER_GEO_KEYS_DIFFERS(record.differs_in.map((name) => GEO_KEY_SHOWN[name]).join(", ")));
  }
  const at = record.differs_in.indexOf("primary_column");
  if (at >= 0 && at < record.differs_in.length - 1) {
    lines.push(OTHER_GEO_KEYS_COLUMNS);
  }
  if (record.some_unusable) {
    lines.push(OTHER_GEO_KEYS_UNUSABLE);
  }
  if (record.differs_in.includes("crs") && crs.source !== "file") {
    lines.push(OTHER_GEO_KEYS_CRS);
  }
  return lines.join(" ");
}
