// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import { FormattedRefusal, refusalGuidance } from "./formatRefusal";

/**
 * The shared refusal presentational block -- extracted from `AdmissionPanel.tsx` (NEXT-CUT.md
 * filter-panel cut P3) so `FilterPanel`'s own inline refusal display (`.filter-refusal`) renders the
 * IDENTICAL markup a dataset-open refusal already does, rather than a second, drifting copy.
 *
 * **Class names preserved byte-exactly** (`e2e/regression.mjs`'s `stepRefusal` helper, steps B2'/C3',
 * asserts these directly): `.admission-refusal` (the outer `role="alert"` container),
 * `.admission-refusal-code`, `.admission-refusal-message`, `.admission-refusal-fields` (+ its `dt`/
 * `dd` pairs). No `<button>` is rendered here -- `stepRefusal` also asserts `hasButton === false`
 * (a refusal panel has no dismiss control of its own; the caller decides whether/how it goes away,
 * e.g. `AdmissionPanel`'s own `state` replacement on the next admission attempt, or `FilterPanel`'s
 * own next Apply/Clear). This is exactly why the admission-remediation forms (NEXT-CUT.md P3,
 * `CrsAssertionForm`/`IdentityDeclarationForm`) are NOT rendered here: they carry a real Submit
 * `<button>`, so `AdmissionPanel` renders them as siblings of this block, never inside it -- the
 * blanket cut-2 note this block used to render (`remediationIsCut2` + a fixed sentence) is gone
 * entirely (NEXT-CUT.md P3 item G); `refusalGuidance` below replaces it with copy specific to the
 * one code (I1) and the two codes (D) that need product framing beyond `message`.
 *
 * **At a reopen** (B2 piece 1c, Amendment 54 item 5 (g); Amendment 56 item 4), two optional props: `reopen` withholds the guidance of a code
 * whose guidance names the user's own assertion, since a reopen's claims are the project file's (`engine.crs_assertion_conflict` alone; every
 * other code keeps its guidance), and `owner` is the owner's place for the code, shown inside the block after the fields. With neither given,
 * the block renders as it did before them.
 *
 * **At an open** (finding D's shell half), the optional `atOpen` prop is set by the two surfaces that show an open's refusal
 * (`AdmissionPanel`; the Console's `open_dataset` and `open_project` rows) and withholds the guidance of the codes in
 * `SESSION_ENDED_GUIDANCE_CODES`: an open refused with one of these codes is refused before its session is minted, so a line that speaks of an admitted session that has ended is untrue there.
 * Absent or false, the block renders as before; App's session-ended block and every other surface leave it unset.
 */
export default function RefusalBlock({ refusal, reopen = false, owner = null, atOpen = false }: { refusal: FormattedRefusal; reopen?: boolean; owner?: string | null; atOpen?: boolean }) {
  const withheld = (reopen && ASSERTION_GUIDANCE_CODES.has(refusal.code)) || (atOpen && SESSION_ENDED_GUIDANCE_CODES.has(refusal.code));
  const guidance = withheld ? null : refusalGuidance(refusal.code);
  return (
    <div className="admission-refusal" role="alert">
      <div className="admission-refusal-code">{refusal.code}</div>
      <p className="admission-refusal-message">{refusal.message}</p>
      {refusal.fields.length > 0 && (
        <dl className="admission-refusal-fields">
          {refusal.fields.map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {owner !== null && <p className="admission-refusal-owner">{owner}</p>}
      {guidance !== null && <p className="admission-refusal-guidance">{guidance}</p>}
    </div>
  );
}

/** The codes whose guidance names the user's own assertion: withheld at a reopen. */
const ASSERTION_GUIDANCE_CODES: ReadonlySet<string> = new Set(["engine.crs_assertion_conflict"]);

/** The codes whose guidance speaks of an admitted session that has ended: withheld at an open, which refuses with these codes before a session is minted. */
const SESSION_ENDED_GUIDANCE_CODES: ReadonlySet<string> = new Set(["engine.source_changed", "engine.source_coverage_lost"]);
