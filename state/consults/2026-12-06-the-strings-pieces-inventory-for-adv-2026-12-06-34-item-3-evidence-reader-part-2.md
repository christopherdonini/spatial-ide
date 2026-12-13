*Part 2 of the evidence-reader's FILE INVENTORY for ADV-2026-12-06-34 item 3 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-34-what-the-humans-three-approvals-string-15-the-toolchain-and-the-two-lab-results-start-now.md`): G-N2, G-Y4 and G-AC10, the three groups part 1 left (`state/consults/2026-12-06-the-strings-pieces-inventory-for-adv-2026-12-06-34-item-3-evidence-reader-part-1.md`). PARTIAL by its own Status line: AC10-4 and AC10-6 are NOT FOUND, and the Row scope sentence of Y4 and A3's full old words were not searched. By its report it read main in D:/wt/read-1206h at `6baa20330dc45459eceec047e955860ea9285517` and release/v0.2 in D:/wt/read-v02-1206 at `2e3cb4a09bee46c37d49ee7076c319d4ed9e994f`. Filed by the custodian from the agent's final message, received before 2026-12-06T10:12:27Z (date -u, the hold note), with the harness's two-space indent removed (13800 bytes, sha256 fe6bf11e73c0eec9d16bada6d42404eea1e19d338cf5e8202e146b5c08b730a4). One change by script, and no other: each of its 16 cites of a path under a top-level folder followed by a colon and a line is written as the path, a comma and the line; the paths are relative to the two checkouts named, not to main's tree. The agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T10:10:19.480Z to 2026-12-06T10:11:34.327Z, the model claude-sonnet-5-5 only (34 records); tool_use items Read 12, Grep 40, Glob 2, SubagentHandback 1 as the script counts them over the records; the script lists no entry against the main checkout. No call refused. It is a reading, not a ruling.*

---

**Status:** partial. G-N2 and G-Y4 are done. G-AC10 is done for the strings that have old words in the script or the source, and it has gaps (see Unclear). I wrote no report file. The path you named is not written; this message is the report. Counts are lines matching, from Grep count or -o output. Product paths are relative to each checkout; V02 means D:/wt/read-v02-1206 and MAIN means D:/wt/read-1206h. In every V02 cell, the hits are the same files and counts as in MAIN, unless I say otherwise.

**G-N2** (script lines 151-185 for N2 to N6; answers at block-ii lines 8-12, each verbatim `yes`)

| label | answer | span searched | MAIN product file | other MAIN holders (hits) | V02 holders (hits) |
|---|---|---|---|---|---|
| N2 | `N2: yes` (verbatim) | "An export of the open dataset is still running" | frontends/shell/src/feature/OpenDuringExportAsk.tsx, line 40 (script :152) | none | OpenDuringExportAsk.tsx:40 (1); nothing else |
| N3 | `N3: yes` (verbatim) | "a click changes the selection, by the mode" | frontends/shell/src/feature/ToolSwitch.tsx, line 23 (script :165) | ToolSwitch.test.tsx:71 (1) | ToolSwitch.tsx (1); ToolSwitch.test.tsx (1) |
| N4 | `N4: yes` (verbatim) | "No command has that name" | frontends/shell/src/command/CommandBar.tsx, line 37 (script :172) | none | CommandBar.tsx:37 (1) |
| N5 | `N5: yes` (verbatim) | "earlier changes are still waiting to be sent" | frontends/shell/src/workspace/stepRecorder.ts, line 85 (script :177) | stepRecorder.test.ts:62 (1) | stepRecorder.ts (1); stepRecorder.test.ts (1) |
| N6 | `N6: yes` (verbatim) | "a Point with a NaN coordinate" | engine/src/wkb.rs, line 303 (script :183) | none | engine/src/wkb.rs, line 303 (1) |
| A3 Extent | `A3: yes` (verbatim, block-iii line 7) | "not established at open" | frontends/shell/src/admission/DescribeSummary.tsx (1) | frontends/shell/MANUAL-WALKTHROUGH.md (1); frontends/shell/src/skp/__tests__/fixtures.test.ts (1) | DescribeSummary.tsx (1); MANUAL-WALKTHROUGH.md (1); fixtures.test.ts (1) |

- The N2 to N6 greps covered frontends/shell, kernel, protocol, engine/src and KNOWN-LIMITATIONS.md. They found no hit in e2e, kernel/tests or KNOWN-LIMITATIONS.md.
- For A3, the script gives only the opening of the Extent text ("not established at open…"). I did not read the full old words.

**G-Y4** (script line 923; answer at block-iii line 27)

| label | answer | span searched | MAIN product file | other MAIN holders (hits) | V02 holders (hits) |
|---|---|---|---|---|---|
| Y4, reason | verbatim: `The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset. Not seen during my run; wording reviewed here.` (longer than 8 words; the answer is a replacement text) | "the map has not drawn this file's data" | frontends/shell/src/publish/PublishPanel.tsx, line 71 (const CURRENT_VIEW_DISABLED_REASON, shown at :689) | PublishPanel.test.ts:429 (1); App.selection.test.tsx:772 (1); frontends/shell/MANUAL-WALKTHROUGH.md (1) | PublishPanel.tsx (1); PublishPanel.test.ts (1); App.selection.test.tsx (1); MANUAL-WALKTHROUGH.md (1) |
| Y4, Row scope sentence | no separate answer line found | the N1 sentence ("publishing publishes the viewport extent, not your filter") | script :146-147 names frontends/shell/src-tauri/src/publish.rs, lines 78-80, publish/PublishDialog.tsx:267-271 and publish/types.ts:132-134 | not searched | not searched |

- The old words of the reason are in the MAIN greps above. The old words of the Row scope sentence come only from script lines 146-147 (the N1 text, which I read but did not grep).

**G-AC10** (script line 948; answers at block-iii lines 58-96, where 7 stands and the rest are the human's wording)
- I byte-copy only the first words of each answer. The full text is at the line shown.
- Old words are those found in source. Where I found none, the row says NOT FOUND.

| label | answer start (verbatim) | span searched | MAIN product file | other MAIN holders (hits) | V02 holders (hits) |
|---|---|---|---|---|---|
| 1 | `No attribute fields are shown for this dataset.` | "No attribute column is projected for this dataset" | frontends/shell/src/feature/FeatureTab.tsx, line 57 | FeatureTab.test.tsx (the AC10 span group has 2 hits in this file) | FeatureTab.tsx and FeatureTab.test.tsx, same counts as MAIN |
| 2 | `This feature’s attributes aren’t available in this view…` | "the resident attribute limit was reached" | FeatureTab.tsx:58 | FeatureTab.test.tsx (see row 1) | same as MAIN |
| 3 | `Fields not shown in this view: {columns}.` | "left out over the limit of" | FeatureTab.tsx:63-64 | FeatureTab.test.tsx (see row 1) | same as MAIN |
| 4 | `No value recorded` | none given in the script | NOT FOUND (displayValue in attributes/values.ts and FeatureTab.tsx:80 not searched) | not searched | not searched |
| 5 | `Since this dataset was opened, the app reached its memory limit…` | "the resident attribute limit was reached" | frontends/shell/src/App.tsx, line 838 (ATTRIBUTES_NOT_HELD_TEXT) | none found | App.tsx (1) |
| 6 | `Inspected the clicked feature using attribute values already loaded…` | the console row; the script gives no old words | NOT FOUND (spans "Inspected the clicked" and "no equivalent API" returned no hit in src, non-test) | not searched | not searched |
| 7 | `Attributes` — stands | aria-label "Attributes" | FeatureTab.tsx:72 (`[P6 placeholder] Attributes`), not changed | not searched | not searched |
| 8 | `Cannot read this batch safely…` | "batch schema names attribute_columns" | frontends/shell/src/canvas/decodeBatch.ts, line 86 | no other holder found in the combined grep | decodeBatch.ts (2 for the combined span group) |
| 9 | `Cannot read attribute field {name}: the map does not support its type ({type}).` | "which the shell does not read" | decodeBatch.ts:129 | see row 8 | same as MAIN |
| 10 | `Cannot read this attribute value: the map does not support type {type}.` | "attribute column of type" | frontends/shell/src/attributes/values.ts, line 48 | none | values.ts (1) |
| 11 | `The app could no longer monitor the source file. The map was cleared…` | "lost coverage of the file" | frontends/shell/src/canvas/HoverReadoutView.tsx, line 43 | MANUAL-WALKTHROUGH.md (1, from the combined group, not tied to a span) | HoverReadoutView.tsx (1); MANUAL-WALKTHROUGH.md (1) |
| 12 | `the app could no longer monitor the source file` | "lost coverage of the file" | frontends/shell/src/feature/FeatureTab.tsx, line 111 (ENDED_BECAUSE "coverage-lost") | none found | FeatureTab.tsx (4 for the combined group of spans) |
| 13 | `refused: the attribute list includes “zone” twice. Include it only once.` | "is named twice in the declared projection" | protocol/skp/tests/data/v0-error-projection_column_duplicated.json, line 3 | see the combined list below | same files, same counts |
| 14 | `refused: “geometry” is already included as the feature geometry (GeoArrow)…` | "it already travels as GeoArrow" | protocol/skp/tests/data/v0-error-projection_column_is_geometry.json, line 3 | see below | same |
| 15 | `refused: “id” is already included as the feature ID…` | "a second identity-shaped column" | v0-error-projection_column_is_identity.json:3 | see below | same |
| 16 | `refused: the field name “nu␀l” contains a hidden null character (U+0000)…` | "is not addressable" | v0-error-projection_column_name_not_addressable.json:3 (2 hits in that file) | see below | same |
| 17 | `refused: this dataset has no field named “nope”…` | "is not a column this dataset carries" | v0-error-projection_column_unknown.json:3 | see below | same |
| 18 | `refused: columns cannot be an empty list ([])…` | "an empty projection" | v0-error-projection_empty_list.json:3 | see below | same |
| 19 | `refused: 33 attribute fields were requested. The maximum is 32.` | "names 33 column" and "over the declared ceiling" | v0-error-projection_too_many_columns.json:3 | see below | same |
| 20 | `refused: “d32” has type Date32…` | "not in the admissible set for a live projection" | v0-error-projection_type_not_admitted.json:3 (2 hits) | see below | same |

- Rows 13 to 20 were searched as one group of alternate spans, over kernel, protocol, frontends/shell and KNOWN-LIMITATIONS.md. Both MAIN and V02 returned 19 hits in 17 files, with identical files and counts.
- Besides the eight fixtures (1 hit each, except column_name_not_addressable and type_not_admitted with 2 each), the files holding one or more of those spans are:
  - kernel/src/skp.rs (1)
  - kernel/src/dataset_ref.rs (1)
  - kernel/tests/skp_projection.rs (1)
  - KNOWN-LIMITATIONS.md (1)
  - frontends/shell/MANUAL-WALKTHROUGH.md (1)
  - frontends/shell/e2e/filter-panel.mjs (1)
  - frontends/shell/e2e/filter.mjs (1)
  - frontends/shell/e2e/residency-harness.mjs (1)
  - frontends/shell/src/App.test.ts (1)
- I did not map each of these files to a single span.
- The fixture old words for 13 to 20, from `"message"` at line 3 of each file, are:
  - `refused: \`zone\` is named twice in the declared projection`
  - `refused: \`geometry\` is the geometry column; it already travels as GeoArrow`
  - `refused: \`id\` is this dataset's identity column; …`
  - `refused: \`nu\\u0000l\` is not addressable — …`
  - `refused: \`nope\` is not a column this dataset carries (it has: id, geometry, area, zone)`
  - `refused: an empty projection (\`columns: []\`) is not admitted; …`
  - `refused: the declared projection names 33 column(s), over the declared ceiling of 32`
  - `refused: \`d32\` is Date32 — [B1 close placeholder] …`
- The AC10 combined span group for rows 1 to 3 and 5 to 12 ("No attribute column is projected for this dataset", "resident attribute limit was reached", "left out over the limit of", "batch schema names attribute_columns", "which the shell does not read", "attribute column of type", "lost coverage of the file") gave the same 12 hits in 7 files in MAIN and V02, with identical counts:
  - frontends/shell/MANUAL-WALKTHROUGH.md (1)
  - frontends/shell/src/App.tsx (1)
  - frontends/shell/src/attributes/values.ts (1)
  - frontends/shell/src/canvas/HoverReadoutView.tsx (1)
  - frontends/shell/src/canvas/decodeBatch.ts (2)
  - frontends/shell/src/feature/FeatureTab.test.tsx (2)
  - frontends/shell/src/feature/FeatureTab.tsx (4)
- Rows 1 to 3 and 5 to 12 above were grouped, so a per-span count is not separated beyond what the table says.

**Sorted list of files named** (paths relative to the checkout; MAIN and V02 both hold each unless marked)
- KNOWN-LIMITATIONS.md
- engine/src/wkb.rs
- frontends/shell/MANUAL-WALKTHROUGH.md
- frontends/shell/e2e/filter-panel.mjs
- frontends/shell/e2e/filter.mjs
- frontends/shell/e2e/residency-harness.mjs
- frontends/shell/src-tauri/src/publish.rs (script-named only, not grepped)
- frontends/shell/src/App.selection.test.tsx
- frontends/shell/src/App.test.ts
- frontends/shell/src/App.tsx
- frontends/shell/src/admission/DescribeSummary.tsx
- frontends/shell/src/attributes/values.ts
- frontends/shell/src/canvas/HoverReadoutView.tsx
- frontends/shell/src/canvas/decodeBatch.ts
- frontends/shell/src/command/CommandBar.tsx
- frontends/shell/src/feature/FeatureTab.test.tsx
- frontends/shell/src/feature/FeatureTab.tsx
- frontends/shell/src/feature/OpenDuringExportAsk.tsx
- frontends/shell/src/feature/ToolSwitch.test.tsx
- frontends/shell/src/feature/ToolSwitch.tsx
- frontends/shell/src/publish/PublishDialog.tsx (script-named only)
- frontends/shell/src/publish/PublishPanel.test.ts
- frontends/shell/src/publish/PublishPanel.tsx
- frontends/shell/src/publish/types.ts (script-named only)
- frontends/shell/src/skp/__tests__/fixtures.test.ts
- frontends/shell/src/workspace/stepRecorder.test.ts
- frontends/shell/src/workspace/stepRecorder.ts
- kernel/src/dataset_ref.rs
- kernel/src/skp.rs
- kernel/tests/skp_projection.rs
- protocol/skp/tests/data/v0-error-projection_column_duplicated.json
- protocol/skp/tests/data/v0-error-projection_column_is_geometry.json
- protocol/skp/tests/data/v0-error-projection_column_is_identity.json
- protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json
- protocol/skp/tests/data/v0-error-projection_column_unknown.json
- protocol/skp/tests/data/v0-error-projection_empty_list.json
- protocol/skp/tests/data/v0-error-projection_too_many_columns.json
- protocol/skp/tests/data/v0-error-projection_type_not_admitted.json

**Unclear**
- No string was found in more than one product file. Rows 1 to 3 and 5 to 12 were grouped, so their per-span counts are not separate.
- The script lines I read give no old words for AC10-4 (the missing-value marker), AC10-6 (the console row for inspecting a feature), the status-bar line, or the "Attributes" aria name. Part of the status-bar line was found by source search (App.tsx:838, listed as AC10-5). AC10-4 and AC10-6 are NOT FOUND as stated above, and AC10-4 was not searched in `displayValue`.
- The Row scope sentence of Y4 was not grepped; only the script's file names for it (script :146-147) are given. Block-iii has no separate answer line for it, and the one Y4 answer is the reason text.
- A3's old words are known only from the script's opening ("not established at open…"). The full text was not read.
- AC10-13 to 20 are named in the script as fixture messages. Whether the product source for those is the kernel (kernel/src/skp.rs, kernel/src/dataset_ref.rs) was not confirmed by reading those files. The combined span grep hit both.
- AC10-5 and AC10-2 share the span "the resident attribute limit was reached", held by both FeatureTab.tsx:58 and App.tsx:838. I assigned AC10-2 to FeatureTab.tsx and AC10-5 to App.tsx by the answers' wording, not by a script statement.
- Counts for N-spans are line counts from -o output. The script's e2e and KNOWN-LIMITATIONS.md were covered by the globs and returned no hit for the N spans.

Refusals: none
