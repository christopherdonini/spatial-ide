VERDICT: PASS WITH NOTES — cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2 @ c301f183bdee3e01f4e51cc6cd788f16c5da1735; places as PR 422 23 of 25; header sentence as ruled; clauses hold 8 of 10 (11 and 12: the shell links hold, the kernel and engine links cannot say because those files were not given); gaps stand; comments true; §2.5 true; byte check as reported; mutations as recorded 10 of 10; rules kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches none

Nothing blocks. All of the following is paraphrase unless marked verbatim.

## Check 1. The places against PR 422
Read: D:/wt-data/gac10twin-gate-1217/arch/diff-twin.txt, diff-422.txt and numstats.txt, each whole.
- **The same 13 files, 25 hunks.**
  - In 23 hunks the changed lines are the same as PR 422's, byte for byte.
  - Nine files end on the same blob ids as PR 422's: `e2e/attributes.mjs`, `values.ts`, `values.test.ts`, `decodeBatch.ts`, `decodeBatch.test.ts`, `HoverReadoutView.tsx`, `HoverReadoutView.test.tsx`, `TableTab.test.tsx`, `attributeBatchIpc.ts`.
- **Differences in context only:**
  - `App.attributes.test.tsx`: the base blob differs (795d2477d here, cba877304 on PR 422's side). The hunk is the same.
  - `App.lateResult.test.tsx`: the hunk sits at @@ -615 instead of @@ -622 and is otherwise the same.
  - `FeatureTab.tsx` hunk @@ -54,22 +56,22 @@: its context line `in-view-not-drawn` keeps its mark on the branch.
- **Two hunks differ in their changed lines.** Each is as the twin form rules:
  - `feature/FeatureTab.test.tsx` @@ -221,10 +221,10 @@: the notice literal keeps `[P6 placeholder] ` in front, with New 12 in the reason slot. That is what §4.2 and Amendment 1 item 3 ask.
  - `feature/FeatureTab.tsx` @@ -30,7 +30,9 @@ (PR 422 has @@ -31,6 +31,8 @@):
    - The header sentence `Everything else is a P6 placeholder.` is replaced with the ruled words, the same words as Amendment 1 item 2: "Every string here still marked `[P6 placeholder]` is a P6 placeholder."
    - The attribution line follows as a paragraph of its own (a blank ` *` line, then the line). Its text is the same as G-AC10 shell's §2.2 fence and as PR 422's line.
  - Numstat: 10/8 here against 9/7 for PR 422. The extra +1/-1 is the header sentence.
- **The frame of `noticeText`** keeps its mark at the head. In `FeatureTab.tsx`, `noticeText` returns `[P6 placeholder] The selection ended: ${dropped}, because ${because}.`
- **Against §2.2 to §2.4 and §4.2:** no difference is outside what they allow. No mark was removed from a string other than the ten (§8 item 14). No condition or routing changed (§8 item 4). In `unprojectedLine` only the two parts and the join changed.

## Check 2. The ten News, each clause against the head's code
- **1 holds.**
  - `attributesSection` shows it when `row === null`.
  - `readRow` returns null only for a null block.
  - `copyAttributes` returns null only when `projection === null`.
  - `projectionFor` returns null when nothing is projectable.
  - The inspected row is the `readRow` result at the click (`clickPick.ts`, `resolveClickPick`; `viewTransitions.ts`, the inspect transition).
- **2 holds.**
  - `readRow` gives "not-held" for a "not-held" block or for `kept: "match"`.
  - Both are produced only by `withinAttributeCeiling` past `RESIDENT_ATTRIBUTE_MAX_BYTES` (`limits.ts`).
  - "aren’t available in this view" holds: the last sentence of KNOWN-LIMITATIONS item 51 says a batch loaded again is read again.
- **3 holds.**
  - `notProjected` is the columns that are not projectable, minus the geometry and identity columns (`projectionSummary`).
  - `leftOut` is the projectable count minus the projected count.
  - `ATTRIBUTE_PROJECTION_MAX` is 32.
  - Each part is shown only when it applies, joined by one space.
- **4 holds.** `displayValue` returns the marker for the null kind. It is used in `attributesSection` (`FeatureTab.tsx`) and in `capturedText` and `cellAt` (`TableTab.tsx`).
- **7 holds.** The `aria-label` of `section.feature-attributes`.
- **8 holds.**
  - `copyAttributes` throws `UnexpectedProjectionError` when `sameNames` fails on `attribute_columns` or on the fields (`id`, the geometry column, then the expected list).
  - The slots are `declared ?? "(absent)"`, `JSON.stringify(fieldNames)` and `JSON.stringify(expected)`.
  - The batch is refused, not read by position.
- **9 holds.**
  - The loop over `fields.slice(2)` after the projection check throws when `isReadableAttributeType` is false.
  - The Table uses the same `decodeBatch` (`tableSource.ts`, line 221 region, in `add`).
  - A throw there becomes a `SinkPoisoned` terminal in `adapterWs.ts`, and the Table shows it through `formatTerminalRefusal` (`tableSource.ts`).
- **10 holds.** `readCell` throws for any type outside the same set.
- **11 and 12: the shell links hold.**
  - `sessionEndReasonOf` (`App.tsx`) gives "coverage-lost" for any code other than `engine.source_changed`.
  - `isSessionEndedTerminal` and `isSessionEndedRefusal` (`liveTicketSet.ts`) admit only the two codes.
  - `buildSessionEndedOwnerDetail` maps only to those two codes.
  - `decodeDatasetSessionEnded` (`skp/events.ts`) refuses any other reason.
  - `DEFAULT_RESIDENCY_ARM` is "candidate", and `endCandidateSession` calls `canvas?.clearAllTiles()` (`candidateArmSession.ts`).
  - On the baseline arm, `endSession` calls `clearResidency` (`viewportStreamManager.ts`).
  - `endSessionForDataset` goes through `handleSessionEnded` (`App.tsx`).
  - New 12 also holds inside the marked frame.
- **11 and 12: the kernel and engine links, cannot say by my own read.** These are `reason_of_signal`, the watch sink's `Admitted` arm, `SkpHost::end_generation` and `watch_thread`. Their files were not given to me. The diff touches no kernel or engine file.

## Check 3. The declared gaps
- **D-1 stands as restated.**
  - At the head, `admit_attribute_type` (`engine/src/attributes.rs`) still admits `LargeUtf8` and `Utf8View`.
  - `isReadableAttributeType` reads only `DataType.isUtf8`.
  - So the branch's code alone does not show that the engine emits only types the shell reads, and the gap rests on PR 364's finding, as Amendment 1 item 4 rules. Clause 9 is true either way.
- **D-2 stands.**
  - `readRow`'s blocks come from `copyAttributes` (through `decodeBatch`), or from `keepMatchColumn` over a block already checked.
  - `tileResidentSet.ts` only adds a row map.
  - `tableSource.ts` reads blocks that `decodeBatch` produced.
- **D-3 stands** on KNOWN-LIMITATIONS item 57 ("On Windows") and on row AC10 ("which no step here provokes"). The off-Windows `ChecksOnly` arm in `engine/src/watch.rs` was not read (not given).
- **D-6 stands as declared:** no kernel file is touched. `SESSION_END_EVENT_QUEUE_BOUND` itself was not read (not given).
- **D-7 stands:** the frame of `noticeText` keeps its mark, as shown above.

## Check 4. The comments
Each clause is true at the head.
- **`FeatureTab.tsx` header:**
  - The ruled sentence is true. Every string in the file still marked `[P6 placeholder]` is a placeholder: `STATUS_TEXT`, the last-click lines, the notice frame and the refusal, the two section `aria-label`s, the empty-state line, the two counts and the scope line. The sentence says nothing of unmarked strings.
  - The attribution paragraph names exactly wordings 1, 2, 3 and 12.
- **`values.ts`:** the doc for the NULL marker and the comment on `readCell` are true. The doc of `isReadableAttributeType` is unchanged and holds on D-1's ground.
- **`decodeBatch.ts`:** the last two lines of the doc for `UnexpectedProjectionError`, and the comment on the throw in `copyAttributes`, are true.
- **`HoverReadoutView.tsx`:** the doc of the texts and the comment on the session-ended branch are true. The test now asserts the coverage-lost sentence verbatim, with `toBe`.
- **`HoverReadoutView.test.tsx` describe doc:** true. The source-changed sentence is not asserted verbatim; a Grep for its full text in that test file finds nothing.
- No RECORDED MUTATION comment was edited. No Old/New is owed.

## Check 5. §2.5's texts at the head
None becomes untrue. Nothing goes to the advisor.
- **AC2:** "the marker" and "names the columns that are not shown (`d32`…)" are true with New 4 and New 3 (a).
- **AC10:** it names the strings by subject and by constant, and the constants are kept. "lost coverage of the file" is the cause, not a quote.
- **AC12:** wording 5's row; not touched.
- **KNOWN-LIMITATIONS item 51:** "shows that its attributes are not held" is by subject, and its comment names `NOT_HELD_TEXT` by symbol.
- **KNOWN-LIMITATIONS item 57:** unchanged.
- **The e2e README attributes entry (line 816):** "a NULL `zone` shows the marker; the not-projected line names `d32`" is true.

## Check 6. The byte check and the mutations' record
- **Byte check, as reported.**
  - `w-06-step4a.log` and `w-22-step4b.log` each hold 26 "equals its New" lines (the custodian's N2 already corrects the report's 25).
  - Each also holds "ok: no [P6 placeholder] left in the ten places", the frame mark "reported as kept (not a failure)", the 13 "put back, equals the base" lines, and `STEP4 PASS`.
  - Numstat: +80/-36 over 13 files.
- **Mutations: all 10 as recorded.**
  - Each log `w-10-M-1.log` to `w-19-M-12.log` opens with the commit c301f183…, the file's sha256 before, and the mutation applied.
  - Each failing test, and the assertion and error the report quotes, are found in the named log.
  - Each log shows vitest exit 1 and `RESTORED` with the sha256 equal to the one before.
  - The failing tests match G-AC10 shell's §4.3 for every M. Both named tests fail for M-11 (HoverReadoutView reason test; FeatureTab notice/last-click) and for M-12 (App.lateResult coverage-lost test; FeatureTab notice).
  - As the report discloses, M-9 and M-10 also removed the comment line above each throw. The result is the same.
- **Build, verify and cites:**
  - `w-20-build-head.log`: rc=0.
  - `w-21-verify.log`: "Test Files  123 passed (123)", "Tests  1575 passed (1575)", rc=0.
  - `w-23-cites.log`: PASS over 3901 files, rc=0.
- **Not read:** `w-04-step2.log` and `w-05-step3.log` (outside the brief's set); the ci logs.

## Check 7. The three rules
- **Same words:** the fence in the form's Amendment 1 item 11 has the same words as lines 20 to 22 of the filed message, by reading. I did not hash them.
- **Rule 1:** not touched. No operation or button changes; the diff holds only literals, comments, tests and a test builder.
- **Rule 2:** not touched. No scroll or control code; the `aria-label` text alone changes.
- **Rule 3:** not touched. No tool, camera or fit code changes.
- Each of the form's claims holds at the head. Rules kept.

## Check 8. Posture
Posture (a): changes nothing. docs/09 (capability grants, threats, telemetry) is not reached: no command, capability, approval or audit path is in the diff.
Posture (b): changes nothing. Messages 8 and 9 are shell decode errors; 9 reaches the Table as the detail of an existing `SinkPoisoned` terminal; no admission code, wire schema or kernel file is touched (ADR-019, ADR-020).
Posture (c): changes nothing. No file under `frontends/shell/src-tauri/` and no file under `capabilities/` is in the diff.
Posture (d): reaches none. No Rust source, Cargo file or Tauri config changes; the page the app embeds changes, as §9 says, and I did not read whether any src-tauri test binary embeds the built page (not given).

## Check 9. Architecture
- Every path is in the shell module, under `frontends/shell/src` and `e2e`. No docs/02 module boundary is crossed.
- ADR-010: the frame and encoding checks in `decodeBatch` and the co-indexing in rule 2 are unchanged.
- The refuse-not-read-by-position contract is unchanged (entry 79 item (2) of the human's block iii).
- Engine messages vs owner messages (the operator-visible rule): 8, 9 and 10 are the shell's own messages and state its own facts. No finding.

## Findings
- **E-1 (Evidence, a limit of this gate; does not block).**
  - Clauses 11 and 12 on their kernel and engine links, D-6's constant and D-3's off-Windows arm were not read by this gate. Their files were not given, and the diff touches none of them.
  - The twin form's §9 asks each build gate for every clause. If the reviewer's gate did not read `kernel/src/skp.rs`, `kernel/src/lib.rs` and `engine/src/watch.rs` at the head, one gate still owes that read.
- **DOC-1 (Documentation; must be fixed before the merge, a reference-only row under the record cap).**
  - The worker report's Step 8 says the 267 advised lines "were in state/drafts" (paraphrase).
  - `w-23-cites.log` shows 50 of them under `state/drafts/`. The others are under `docs/adr/` (ADR-020), `frontends/shell/MANUAL-WALKTHROUGH.md`, `frontends/shell/src-tauri/src/origin.rs` and `state/consults/`.
  - The other half of the claim holds: none is in a file this piece changes.
- **Observation, outside §2.5's list, not a finding:** the comment of KNOWN-LIMITATIONS item 58 describes the Feature tab line as "[P6 placeholder] text". That statement is pinned "at the base" e0a4810d, so it is a historical pin, not a reading of the current tree; main's comment is the same.

## Read, whole or in part
- **Records:** the twin form, whole; G-AC10 shell's form, whole in two parts; the span check, whole; the worker report, whole; block iii, whole; the design message, lines 20 to 22; ADV-2026-12-15-07, ADV-2026-12-17-32, ADV-2026-12-17-39 and ADV-2026-12-17-53, each whole (each found by a Grep with a glob on its file name).
- **Diffs:** diff-twin.txt, diff-422.txt and numstats.txt, whole.
- **Build:**
  - Whole: `FeatureTab.tsx`, `values.ts`, `decodeBatch.ts`, `HoverReadoutView.tsx`, `attributes/projection.ts`.
  - Part: `canvas/limits.ts` (the ceiling block); `canvas/tileResidentSet.ts` (the dedup block); `streaming/liveTicketSet.ts` (the code predicates); `skp/events.ts`, `App.tsx`, `residencyArm.ts`, `candidateArmSession.ts`, `viewportStreamManager.ts`, `adapterWs.ts`, the `table/` files, `formatRefusal.ts` and `terminalShapes.ts`, each by Grep on its symbols; `FeatureTab.test.tsx` and `HoverReadoutView.test.tsx` by Grep; `engine/src/attributes.rs` (`admit_attribute_type` only).
  - Part: `MANUAL-WALKTHROUGH.md` rows AC2, AC10 and AC12; KNOWN-LIMITATIONS items 51 to 58 (one read covering 476 to 507); the e2e README's line 816; the docs/README.md index by Grep.
- **Logs:** M-1 to M-12, step4a and step4b, build-head, verify and cites, by Grep; step4a lines 1 to 31 read.
- **Needed and not given:** `kernel/src/skp.rs`, `kernel/src/lib.rs`, `engine/src/watch.rs`, `frontends/shell/src-tauri/` (for posture (d)'s embedding).
- **Departures:**
  - The first line carries the branch beside the commit (the gate rule of round 25, item 2).
  - KNOWN-LIMITATIONS items 52 to 56 and 58 were read incidentally inside the range read for items 51 and 57.

REPORT PATH: state/consults/gates/2026-12-17-strings-g-ac10-shell-wordings-twin-on-release-v0-2-build-architect.md

No call was refused.
