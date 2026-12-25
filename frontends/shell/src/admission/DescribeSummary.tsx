// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { fileNamesOf, renamedColumnsLine } from "../attributes/fileName";
import type { DescribeResponse } from "../skp/types";
import {
  checksOnlyStatusLine,
  crsProvenanceLine,
  crsSummaryLine,
  declaredTypesLine,
  degradedChecksLine,
  displayConventionLine,
  identitySummaryLine,
  OTHER_GEO_KEYS_LABEL,
  otherGeoKeysText,
  sessionStatementLine,
  setAsideChoiceLine,
} from "./describeSummaryText";

/** Success shows schema, identity, row count and license as `describe` actually established them
 * -- never a dataset extent or an unqualified feature count (NEXT-CUT.md's brief said "bounds,
 * feature count"; the architect review found neither exists at open and corrected both, recorded in
 * `protocol/skp/SKP-V0.md` §2 as C1/C2). */
export default function DescribeSummary({ describe }: { describe: DescribeResponse }) {
  const rowCount =
    describe.row_count.value !== null
      ? `${describe.row_count.value} (${describe.row_count.basis})`
      : `not established (${describe.row_count.basis})`;

  const renamedLine = renamedColumnsLine(fileNamesOf(describe));

  return (
    <div className="describe-summary">
      <dl>
        <dt>CRS</dt>
        <dd>{crsSummaryLine(describe.crs)}</dd>

        {/* ADR-034 Decision 3 and its rider (MP-1, SH-F): the encoding is the ENGINE's fact and the
            declaration below is the FILE's, each labelled as what it is, never side by side
            unlabelled and never calling the encoding the file's type. Both `<dt>` labels are
            P6 placeholders; the Geometry `<dd>` text is unchanged. */}
        <dt>[P6 placeholder] Geometry (encoding chosen by the engine)</dt>
        <dd>
          {describe.geometry.column} ({describe.geometry.encoding})
        </dd>

        <dt>[P6 placeholder] Geometry types declared by the file</dt>
        <dd>{declaredTypesLine(describe.geometry)}</dd>

        {/* `skp/0.21`: the other `geo` keys of the file, where one differs in a fact the engine reads or cannot be used. The label and the sentences are the advisor's (S-6, S-7). */}
        {otherGeoKeysText(describe.source, describe.crs) !== null && (
          <>
            <dt>{OTHER_GEO_KEYS_LABEL}</dt>
            <dd>{otherGeoKeysText(describe.source, describe.crs)}</dd>
          </>
        )}

        <dt>Identity</dt>
        <dd>{identitySummaryLine(describe.identity)}</dd>

        <dt>Row count</dt>
        <dd>{rowCount}</dd>

        {/* The Extent row's words are the sitting script's replacement words, which the human said yes
            to at the sitting's row A3 (block (iii), filed 2026-12-06; approved with ADV-2026-12-06-14
            item 4). Its third clause names an Apply and a Clear. On the default (candidate) residency
            arm the map also fits again to the first features that arrive after a filter card change that
            the app sends; after a refused Apply, whose re-issue of the filter in force resets the fit as
            an Apply does (`reissueUnrestricted` in `residency/candidateArmSession.ts`); and after a
            Recover of a project's record whose steps hold a filter, whose query goes through the same
            `reissueUnrestricted` (`handleRecovered` in `App.tsx`). A Colour by that reloads the features
            keeps the camera where it stands, unless the map is still waiting to fit. An Apply or a card
            change that no feature with a geometry matches leaves the camera where it stands. Not
            covered: the baseline arm, which only a dev build can select, where a refused Apply's
            re-issue does not reset the fit; and what the map fits to after a refused Apply whose
            re-issue is refused too, which was not checked. */}
        <dt>Extent</dt>
        <dd>
          not established at open — the map fits itself to the first features that arrive after an open, and again after an Apply or a Clear; a
          reopened project shows the view it was saved with, when that view applies (a dataset-extent operation is not part of this build)
        </dd>

        <dt>Schema</dt>
        <dd>
          {describe.schema.length} columns
          {renamedLine !== null && <p className="describe-summary-file-names">{renamedLine}</p>}
        </dd>

        <dt>License</dt>
        <dd>{describe.license.declares_anything ? (describe.license.license ?? "declared, no license name") : "not declared"}</dd>

        <dt>CRS provenance</dt>
        <dd>{crsProvenanceLine(describe.crs)}</dd>

        {sessionStatementLine(describe.identity) !== null && (
          <>
            <dt>Session identity</dt>
            <dd>{sessionStatementLine(describe.identity)}</dd>
            {setAsideChoiceLine(describe.identity) !== null && <dd>{setAsideChoiceLine(describe.identity)}</dd>}
          </>
        )}

        {displayConventionLine(describe.crs) !== null && (
          <>
            <dt>Display convention</dt>
            <dd>{displayConventionLine(describe.crs)}</dd>
          </>
        )}

        {/* `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` §2d: two conditional rows,
            placeholders and migration-inventory items. Neither is placed over the map; both render in
            this existing component, the `sessionStatementLine` precedent immediately above. The same
            two facts also render in the status bar, as the `WatcherStatusItem` text
            (`layout/statusItems.ts`'s `watcherStatusText`), where `App.tsx` places it. */}
        {checksOnlyStatusLine(describe.coverage) !== null && (
          <>
            {/* Reviewer gate-1 B5: the label itself is a new operator string too, distinct from
                `checksOnlyStatusLine`'s own already-marked `<dd>` text (§7's placeholder list). */}
            <dt>[P6 placeholder] Source watch</dt>
            <dd>{checksOnlyStatusLine(describe.coverage)}</dd>
          </>
        )}

        {degradedChecksLine(describe.checks) !== null && (
          <>
            <dt>[P6 placeholder] Structural checks</dt>
            <dd>{degradedChecksLine(describe.checks)}</dd>
          </>
        )}
      </dl>
    </div>
  );
}
