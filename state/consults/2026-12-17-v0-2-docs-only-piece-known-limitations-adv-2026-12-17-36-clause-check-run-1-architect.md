KL -36 CHECK RUN 1 AT 8a3f6cf1: item 12 clauses 44 (true 32, untrue 6, cannot say 6); item 94 strings 14 of 14 found (marked 14); item 14 paragraphs true 8 of 9; item 15 places 12; first part sentences for run 2 164

I read `release/v0.2 @ 8a3f6cf1487fb15b2f986e407f90f062eea76091` (checkout D:/wt/read-v02-1217b) and the record at `ae2b45e046e37244c1032b2fe7f4045649a1c8f6` (checkout D:/wt/read-main-1217e). This run is a clause check, not a gate, so it gives no verdict. As the brief says, it proposes no words. Every finding below is a paraphrase unless it is marked verbatim.

## Item 12: Part A items 1–8, clause by clause

### Item 1 (the title and opening): 9 clauses (true 3, untrue 4, cannot say 2)
| # | Clause (paraphrase) | Result | Symbol or record |
|---|---|---|---|
| 1.1 | The file has two parts: a first part with labelled paragraphs, and a second part below the middle heading. | true | KNOWN-LIMITATIONS.md: the middle heading at line 242, the labels at lines 20, 60, 70, 80, 139, 182, 195, 224 and 239 |
| 1.2 | The installer was built from the v0.1.0 tag. | **untrue** | RELEASE-0.1.md Amendments 17 and 19: RC2 was built from 13471a9 on release/0.1.0, and the tag is on b391e43, which differs from 13471a9 in docs only |
| 1.3 | Part M ran across two builds; the row lists and the `git diff --stat 998be05 13471a9` proof are as stated. | true | RELEASE-0.1.md Amendments 17 and 18 |
| 1.4 | Each paragraph that says what differs begins with bold **In v0.2.0**. | **untrue in letter** | Line 20 becomes "Per-platform support levels in v0.2.0…". Lines 195 and 224 are not bold. Item 5's new paragraph is italic. |
| 1.5 | A line with no such paragraph was not found to differ. | cannot say | That is run 2 (item 13) |
| 1.6 | The second part holds what has been declared since v0.1.0. | **untrue** (as a complete list) | Items 29 (2026-09-27), 42 and 44 (2026-10-12), 85 (2026-12-03), and the italic paragraph at line 230 (2026-11-16) were all declared after the tag, and all stand in the first part. |
| 1.7 | The sittings were held on builds of the release's branch. | cannot say | MANUAL-WALKTHROUGH.md result logs for Parts Z and AD: the build is "not recorded in the filed answers" (verbatim). The 2026-11-26 sitting's build is unknown. |
| 1.8 | The answers are filed word for word under `state/directives/`. | **untrue of the branch's tree** | Grep of the branch's `state/` for "Z3 it didn't read the status" and "Step 358: no tries" (verbatim): no hit. The answers are filed on main only (state/directives/2026-12-06-the-humans-answers-…, 2026-12-16-the-humans-answers-… at ae2b45e0). |
| 1.9 | No line states a speed, a duration or a rate. | true | Visible first part, read whole for the item-13 count: only declared ceilings (item 5), no measured figures |

### Item 2 (the label changes): 4 clauses, all true
| # | Clause (paraphrase) | Result | Where it stands |
|---|---|---|---|
| 2.1 | The bold "On `main` (not the v0.1.0 artifact above)." label occurs 6 times. | true | Lines 60, 70, 80, 139, 182 and 239 |
| 2.2 | The Per-platform label occurs once. | true | Line 20 |
| 2.3 | "On `main` (not the v0.1.0 artifact above), the map's own load" occurs once. | true | Line 195 |
| 2.4 | "On main, fixed by export-current-view-after-unreported-fit:" occurs once. | true | Line 224 |

Grep for "not the v0.1.0 artifact above" finds only these 8 lines in the file, all of them visible; no comment carries the string. "On main, fixed by" occurs once.

### Item 3 (the middle heading): 3 clauses (true 2, cannot say 1)
- 3.1: The heading being replaced exists, at line 242. True.
- 3.2: The italic line being replaced exists, at lines 244–245. True.
- 3.3: "The lines below are true of v0.2.0". Cannot say. No one has been ordered to read the roughly 60 second-part items against the tip. This is a gap.

### Item 4 (the paragraph for item 9): 1 clause, true
The readable geometry types are as stated: `READABLE_GEOMETRY_TYPES` and `encoding_for_declared_types` in engine/src/geoarrow.rs. This agrees with item 31.

### Item 5 (the italic paragraph after "Found 2026-11-16"): 4 clauses, all true
- 5.1: The two sentences match the status module byte for byte, and each carries one U+2019. True: `FIRST_LOOK_FAILED_TEXT` and `FIRST_LOOK_FAILED_NO_FRAME_TEXT` in frontends/shell/src/residency/residencyStatus.ts, checked by Grep with \x{2019}.
- 5.2: Neither string carries the [P6 placeholder] mark at the tip. True.
- 5.3: The status line says so in one of two sentences. True only inside item 56's bound. In candidateArmSession.ts, the untiled sink's `onTerminal` reaches `candidate-first-look-failed` only when nothing has been planned (`hasPlanned` false) and no rows arrived with a frame. Otherwise a different status shows (`emitResidencyStatus`, or partial-failure).
- 5.4: "Item 56 says when". True: item 56, lines 497–498.

### Item 6 (the paragraph for item 14): 3 clauses (true 2, untrue 1)
- 6.1: The installer is `Spatial IDE_0.2.0_x64-setup.exe`. **Untrue at the tip.** The version is 0.1.0 in all three places:
  - `"version"` in frontends/shell/src-tauri/tauri.conf.json;
  - frontends/shell/package.json;
  - frontends/shell/src-tauri/Cargo.toml.

  The tip therefore builds `Spatial IDE_0.1.0_x64-setup.exe`. governance/RELEASE-DAY-CHECKLIST.md §5 says the version bump must come first; it has not happened on the branch.
- 6.2: Nothing is signed. True. tauri.conf.json has no `certificateThumbprint` and no `signCommand`, and .github/workflows/tauri-build.yml is "build-only, no signing" (paraphrase).
- 6.3: The Authenticode reading is of v0.1.0's file. True (RELEASE-0.1.md Amendment 17).

### Item 7 (item 68's additions): 6 clauses, all true
- 7.1: "it has not been seen in the running app." (verbatim) occurs once in the file, at line 541. True.
- 7.2: The ten sentences. True, checked as a set: each sentence's symbol in the second fence of state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md still stands at the tip. The symbols are:
  - `establishFrameFromExtent` and `onTerminal`;
  - `reissueUnrestricted` (resets per-generation state, does not cancel the old stream);
  - `onBatch` (handle match);
  - `establishGridFrame` (no-op once the frame is set);
  - `isFillComplete`, and `lastCoveringTruncated`.
- 7.3: Pan/zoom sentence 1. True: `onCameraChange` plans tiles nearest-first under the capacity cap (`coveringTruncated`), and `tileCoverForBbox` keeps a centred window (`COVER_WINDOW_CELLS_PER_AXIS` 256, `MAX_COVERING_TILES` 65,536).
- 7.4: Pan/zoom sentence 2. True as a statement about the request: the code proves that the request is made, not that the data arrives.
- 7.5: The closing words (not seen in the running app; not tried). True:
  - state/consults/2026-11-23-operator-sitting-queue-grid358-tester-report.md records it met once in 20 tries, on main build ec9097e4 without PR 358, a dev debug build;
  - the human's answer reads, verbatim: "Step 358: no tries. PR 358 does not go into v0.2; Step 68: not done."
- 7.6: "main has since taken the fix". True by the record: ADV-2026-12-17-26 item 1.

### Item 8, new item 91: 2 clauses (true 1, cannot say 1)
- 91.1: `--audit-show` reads the whole log as UTF-8, and a bad byte fails the read: no line is printed and the error goes to stderr. True: `audit_show_lines` uses `std::fs::read_to_string`, and `audit_show` exits with FAILURE (kernel/src/bin/publish-bundle.rs).
- 91.2: How such a byte could get into the log is not known. Cannot say; this is a record claim.

### Item 8, new item 92: 3 clauses, all true
- 92.1: The bundle's layout. True: `MANIFEST_PATH`, `STYLE_PATH`, `BUILD_INFO_PATH`, `DATA_DIR` and `VIEWER_DIR`, and the module doc of kernel/src/bundle/mod.rs.
- 92.2: The walkthrough's server answers a path with no file with 404 "not found". True: renderer/bundle-viewer/scripts/serve-bundle.mjs, `res.writeHead(404).end('not found')` (verbatim).
- 92.3: The served address alone shows no map. True of serve-bundle.mjs: a path ending in "/" gets index.html appended, and the bundle has none at its root. Nothing in the tree supports the claim for a server that lists folders.

### Item 8, new item 93: 5 clauses (true 4, cannot say 1)
- 93.1: The operator's quote. True: byte-exact against the 2026-12-16 answers file at ae2b45e0.
- 93.2: Narrator was on. True: row Z3 in MANUAL-WALKTHROUGH.md asks for Narrator on, and the answer reports what it said.
- 93.3: Narrator did not read the notice. True as ADV-2026-12-17-21 item 3 reads it: the operator wrote "the status" (verbatim).
- 93.4: The notice's live region is mounted together with its content. True: in frontends/shell/src/App.tsx, the `status.selectionEnded` contribution renders `role="status"` only when `notice?.kind === "ended"`.
- 93.5: It has not yet been read against this. Cannot say.

### Item 8, new item 94: 4 clauses (true 2, untrue 1, cannot say 1)
- 94.1: The fourteen strings are still marked. True: all 14 are found and all 14 are marked (list below).
- 94.2: The Feature tab has "the two lines … that begin 'Last click'" (verbatim). **Untrue in letter.**
  - A third marked string in `lastClickLine` (frontends/shell/src/feature/FeatureTab.tsx) also begins that way: "Last click: no feature there." (verbatim, after the mark). It is split row 170, which ADV-2026-12-06-06 item 3 moved to set A.
  - Rows 168 and 169 are the two arms of one ternary inside one line element.
- 94.3: The twelve statements are about regions, tools and selection. True, with one note: `feature.pin` is about the inspected feature.
- 94.4: It still stands in two cases. Cannot say. The record of set A's acceptance string by string was not read, and ADV-2026-12-06-06 item 6 limits what could be proposed.

### Item 94's fourteen strings
All 14 are in the code at the tip, and all 14 still carry the mark.

| Split row | Symbol |
|---|---|
| 153 | frontends/shell/src/console/surfaceRegistry.ts, `statement` of action `layout.toggleLayers` |
| 154 | same file, `layout.toggleInspector` |
| 155 | same file, `layout.toggleActivity` |
| 156 | same file, `layout.selectInspectorTab` |
| 157 | same file, `layout.toggleSection` |
| 158 | same file, `layout.resizeRegion` |
| 159 | same file, `tool.set` |
| 160 | same file, `mode.set` |
| 161 | same file, `selection.change` |
| 162 | same file, `selection.clear` |
| 163 | same file, `selection.zoomTo` |
| 164 | same file, `feature.pin` |
| 168 | FeatureTab.tsx `lastClickLine`, the arm with the id line only |
| 169 | FeatureTab.tsx `lastClickLine`, the arm that adds the pinned-feature sentence |

- The marked entries `layout.selectActivityTab` and `feature.inspect` in surfaceRegistry.ts are set A, not set B.
- Row 181's string (ToolSwitch.tsx, the label/key/click template) is unmarked at the tip and is not among the 14.

## Item 14: the nine relabelled paragraphs, against the branch (8 of 9 true)
- **P1, line 20 (the per-platform levels): true.** .github/workflows/product-ci-rust.yml runs a matrix of windows-2022, ubuntu-24.04 and macos-latest and has a step that lists ignored tests. engine/tests/source_watch_adapter.rs is `#![cfg(windows)]`. Whether the branch's CI runs are green is a run fact I cannot read.
- **P2, line 60 (format semantics): true.** engine/src/geoparquet.rs has `format_semantics` (R-C1 to R-C5), `PINNED_SPEC_VERSIONS` ["1.0.0","1.1.0"], and the labels `crs:format-default` and `axis:format-override`. I did not trace each arm.
- **P3, line 70 (positional identity): true.**
  - `IdSource::SessionOrdinal` (engine/src/identity.rs): its doc says the generation is "never persisted, never published" (verbatim); `is_session_ordinal` serves the describe statement and the publish preflight's refusal.
  - The declaration form appears only on `engine.identity_unusable`: `IdentityDeclarationForm` mounted from AdmissionPanel.tsx.
- **P4, line 80: not true.** The clause the brief names is untrue: "applies the filter and its cards as saved". I found no other clause untrue:
  - Opening a file clears the cards and ends Colour by, and keeps the other style properties: `admit` in frontends/shell/src/workspace/workspaceState.ts.
  - A line names a style, Colour by or view that is not restored: `reopenApply` in openProject.ts (`STYLE_NOT_APPLIED_NOTICE`, `colourByNotRestoredNotice`, `viewNotAppliedNotice`).
  - Nothing restores from the session record: `recover` in kernel/src/session_history.rs has no caller outside that file and the tests.

  Not traced in this run: "it applies to the fill alone", and "Saving … writes the filter, its cards, the style and the view".
- **P5, line 139: true** as far as traced. "Nothing reads them back" holds: `recover` has no product caller. Not traced: "Open project uses them without asking".
- **P6, line 182: true.**
  - No runtime entry and no static link anywhere: tauri.conf.json has none; .cargo/config.toml holds only the clang-cl `CXX` and `CXXFLAGS` entries; Grep for crt-static, vcredist and VC_redist over toml/json/yml/nsi/nsh files and over .github finds nothing.
  - I did not resolve the ledger entries 69 and 90.
- **P7, line 195: true.**
  - The engine gives the filter check four connections of its own: `MAX_ADMISSION_CONNECTIONS = 4` in engine/src/pool.rs, sized 3 + 1 by `MAX_IN_FLIGHT_TILE_STREAMS`.
  - The single retry and its conditions are in the refusal branch of tileViewportStreamManager.ts: `!this.stopped`, `!this.overBudgetFlag`, `isRetryableRefusal(err)`, `!this.requeuedTiles.has(tileKey)`, membership (still in view), and `queue.length < MAX_QUEUED_TILES`.
- **P8, line 224: true.**
  - App.tsx's `showBox` is passed as `onViewShown` and writes the view box after the auto-fit or a resize.
  - `currentViewOptionDisabled` holds until the box exists, and `CURRENT_VIEW_DISABLED_REASON` is consistent with that (PublishPanel.tsx).
  - Not traced: "as long as the map has a width and a height".
- **P9, line 239: true** as far as traced.
  - `read_parquet_file_only` emits `hive_partitioning = 0` (engine/src/dataset.rs).
  - Every named test exists:
    - engine/tests/b1_projection_hostile_names.rs: `a_column_named_like_a_folders_key_reads_the_files_own_values`, `…_in_another_case_…`, `a_key_folder_above_the_files_parent_replaces_no_value`;
    - engine/tests/covering_case_collision.rs: the id, geometry and bbox tests;
    - engine/tests/lod_tier_builder.rs: `a_declared_identity_named_like_a_folders_key_is_refused_at_open_as_a_column_the_file_lacks`.
  - Not re-traced in this run: the reopen clauses (strip, Dismiss, the cards).

## Item 15: where the branch quotes the two strings outside KNOWN-LIMITATIONS.md and state/ (12 places)
No script, test or workflow reads or quotes either string. All 12 places are pages that quote one of them:
1. frontends/shell/MANUAL-WALKTHROUGH.md, row N9. It tells the operator to find items 19–23 "under the file's heading "On main since v0.1.0 — not in any release yet"" (verbatim). **This operator instruction breaks once item 3 renames the heading.**
2. governance/forms/engine/COVERING-CASE-COLLISION-BINDS-OTHER-COLUMN-PREREGISTRATION.md, the **Place:** line (a pinned cite at ed2c89e0).
3. governance/forms/engine/MULTIPOLYGON-MP1-PREREGISTRATION.md, the "New items go under" line (a pinned cite at 15bf4441).
4. governance/forms/frontends/E2E-STALE-EXPECTATIONS-REAIM-PREREGISTRATION.md, a quoted bold label (the P3 paragraph).
5. governance/forms/frontends/WALKTHROUGH-ROWS-STALE-AGAINST-MAIN-SWEEP-AREA-B-PREREGISTRATION.md, a blockquote of row N9.
6. governance/forms/root/KNOWN-LIMITATIONS-FIRST-LOOK-PARTIAL-VIEW-PREREGISTRATION.md, the Scope line.
7. governance/forms/root/KNOWN-LIMITATIONS-ITEM-4-ON-MAIN-PARAGRAPH-PREREGISTRATION.md, the quoted label.
8. governance/forms/root/KNOWN-LIMITATIONS-ITEM-42-CURRENT-VIEW-PREREGISTRATION.md, the Scope line (the heading's name) and the quoted label.
9. governance/forms/root/KNOWN-LIMITATIONS-ITEM-44-CRS-EPOCH-EDGES-THIRD-AXIS-PREREGISTRATION.md, the Scope line.
10. governance/forms/root/KNOWN-LIMITATIONS-OWED-ROWS-PREREGISTRATION.md, the Change line.
11. governance/forms/root/KNOWN-LIMITATIONS-UNDECLARED-BEHAVIOURS-AND-GRADED-ITEMS-PREREGISTRATION.md, section heading 3.
12. governance/forms/root/KNOWN-LIMITATIONS-V0-1-0-TWO-NOTES-OF-2026-11-16-PREREGISTRATION.md, the Scope line.

Nearby, but not reading either string:
- scripts/plan/rotate-plan-summaries.mjs reads KNOWN-LIMITATIONS item numbers by the pattern `^<n>. **`.
- scripts/plan/verify-cites.test.mjs reads the forms' pinned cites into KNOWN-LIMITATIONS.md by path (the K40, K41 and owed-rows constants). Those are historical pins, so the edit does not move them.
- scripts/plan/moved-map.mjs lists the file name.

How I searched, each Grep with its pattern and folder:
- (a) `On main since v0\.1\.0|not the v0\.1\.0 artifact above` in D:/wt/read-v02-1217b, glob `!state/**`, with -o;
- (b) the same pattern in D:/wt/read-v02-1217b/.github: no matches;
- (c) the same pattern in D:/wt/read-v02-1217b/.claude: no matches;
- (d) a broader pattern, ``On main since|## On main|v0\.1\.0 artifact|On `main`|On \\`main\\`|KNOWN-LIMITATIONS``, over D:/wt/read-v02-1217b with glob `*.{mjs,js,cjs,ts,tsx,rs,py,ps1,sh,yml,yaml,json,toml,html}`, files only;
- (e) ``On main|artifact above|On `main`|KNOWN-LIMITATIONS`` in D:/wt/read-v02-1217b/scripts and in frontends/shell/e2e/source-changed.mjs;
- (f) `KNOWN-LIMITATIONS|On main since|v0\.1\.0 artifact` in .github;
- (g) a context pattern over `{frontends,governance}/**/*.md` to read each hit's sentence.

## Item 13 sizing: sentences for run 2
164 of 202. The first part (visible lines 3 to 239, above the line-242 heading) holds 202 visible sentences, and 164 of them say what the app does.

How I counted:
1. I listed the visible lines with a Grep for lines that do not open an HTML comment.
2. I read each such line, and each long line in full.
3. I counted sentences by hand, item by item:
   - a bold title that is a sentence counts as one;
   - a sentence that carries a quoted refusal counts as one, and the quote's own sentences are not counted separately;
   - the `#` title and the `---` rule are excluded.
4. "Says what the app does" means it states what the app, its installer, a published bundle or its viewer does, shows, refuses, carries or lacks. Excluded:
   - provenance ("Found by reading…", "Corrected …: this item used to say…");
   - process and record sentences;
   - advice ("Open bundles only…", "To publish the whole file…");
   - the per-platform CI-level sentences (12 of them).

   The opening's 5 sentences have none.

App-behaviour sentences per block:

| Block | Count |
|---|---|
| item 2 | 11 |
| P2 | 7 |
| item 3 | 4 |
| P3 | 6 |
| item 4 | 6 |
| P4 | 6 |
| item 5 | 4 |
| item 6 | 4 |
| item 7 | 4 |
| item 8 | 13 |
| item 9 | 5 |
| item 10 | 5 |
| P5 | 6 |
| item 11 | 4 |
| item 12 | 3 |
| item 13 | 6 |
| item 14 | 4 |
| item 15 | 2 |
| P6 | 2 |
| lines 187–191 | 6 |
| P7 | 4 |
| item 16 | 3 |
| item 29 | 4 |
| item 42 | 7 |
| P8 | 3 |
| item 44 | 5 |
| line 230 | 3 |
| item 85 | 9 |
| P9 | 18 |

This is a hand count, so it can be off by a few at the sentence boundaries.

## Files read (all read only)
On the branch, D:/wt/read-v02-1217b:
- KNOWN-LIMITATIONS.md: lines 1–245 and 536–580, the long lines 60, 70, 80, 115–116, 139, 182, 195, 221, 224, 227, 230, 235 and 239 in full, and Greps over the rest.
- frontends/shell/src/residency/residencyStatus.ts and candidateArmSession.ts: the `onTerminal`, `onBatch`, `reissueUnrestricted` and `isFillComplete` regions.
- frontends/shell/src/streaming/tileViewportStreamManager.ts: `establishGridFrame`, `onCameraChange`, and the refusal branch around `isRetryableRefusal`.
- canvas/tileGrid.ts and tileGridConstants.ts.
- frontends/shell/src-tauri/tauri.conf.json, frontends/shell/package.json and frontends/shell/src-tauri/Cargo.toml: the version and bundle fields.
- .cargo/config.toml, whole.
- .github/workflows/tauri-build.yml, release-artifacts.yml and product-ci-rust.yml.
- frontends/shell/src/App.tsx: the `status.selectionEnded` contribution and the view-box region.
- kernel/src/bin/publish-bundle.rs: `audit_show_lines` and `audit_show`.
- kernel/src/bundle/mod.rs: the layout doc and its constants.
- renderer/bundle-viewer/scripts/serve-bundle.mjs.
- engine/src/geoarrow.rs, geoparquet.rs, identity.rs (lines 40–114 and 215–244), pool.rs (lines 108–132 plus Grep), and dataset.rs (Grep).
- engine/tests/b1_projection_hostile_names.rs, covering_case_collision.rs and lod_tier_builder.rs (Grep for the test names).
- frontends/shell/src/feature/FeatureTab.tsx and ToolSwitch.tsx, and frontends/shell/src/console/surfaceRegistry.ts (the marked statements).
- frontends/shell/src/admission/AdmissionPanel.tsx and IdentityDeclarationForm.tsx (Grep).
- frontends/shell/src/workspace/workspaceState.ts, lines 100–161.
- frontends/shell/src/project/openProject.ts, lines 120–146.
- frontends/shell/src/publish/PublishPanel.tsx, lines 55–84.
- kernel/src/session_history.rs (Grep).
- frontends/shell/MANUAL-WALKTHROUGH.md: rows Z3 and N9 and the result logs for Parts Z and AD.
- governance/RELEASE-DAY-CHECKLIST.md §5.
- scripts/plan/*.mjs (Grep).

In the record, D:/wt/read-main-1217e:
- The ADV-2026-12-17-36 directive, whole.
- governance/RELEASE-0.1.md, Amendments 15–19.
- ADV-2026-11-22-37, ADV-2026-12-06-06, ADV-2026-12-17-26 and ADV-2026-12-17-21 item 3.
- The 2026-12-06 and 2026-12-16 answers files.
- state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md.
- state/consults/2026-11-23-operator-sitting-queue-grid358-tester-report.md.
- The split report (narrow Greps only).
- state/consults/2026-12-17-v0-2-docs-only-piece-item-68-set-b-and-item-85-architect-reading-second-part.md.

## Paths needed and not given
None was needed outside the two checkouts. The 2026-11-26 sitting's build cannot be found in either checkout.

## Departures from the brief
1. I checked item 7's ten sentences as a set against the draft's symbol map, not as ten separate rows.
2. One Grep on the split report printed more than the tool shows, and the tool saved its output. I did not open the saved copy; I re-ran the search as narrower Greps.
3. To be safe I also searched .github and .claude separately for item 15. The root Grep did list .github in one search.
4. For item 14 I counted P4, P5, P8 and P9 by the clauses I traced, and named each clause I did not trace in this run.

REPORT PATH: state/consults/2026-12-17-v0-2-docs-only-piece-known-limitations-adv-2026-12-17-36-clause-check-run-1-architect.md

No call was refused.
