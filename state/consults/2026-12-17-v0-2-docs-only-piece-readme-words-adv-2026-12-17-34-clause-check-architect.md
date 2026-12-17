README WORDS CHECKED AT 35552a3c: clauses 66 (true 56, untrue 4, cannot say 6); item 1's list not all true; installer settings same; signing none found; Local-first clauses 14 (untrue 1)

Reviewed: release/v0.2 @ 35552a3c2d40fd7e15f0823c13dda68d51536ab6 (D:/wt/read-v02-1217). I took the commit from the brief and could not confirm it, because I have no shell. The record is main @ 7afbfb5e2d770a9b875b31878ebd9823d9659858 (D:/wt/read-main-1217b).

Verdict under §22: this is a clause check, not a gate. There are four untrue clauses and six I cannot say.
- **Correctness (words of a claim):** 1.11 and 3.3. The code does not support either clause as written.
- **Documentation:** 1.29.
- **Follows from 1.11:** clause 1.26 (item 6).
- **Local-first L13:** untrue as a general statement, but it does not block. Only a rebuilt configuration can reach the case, so it is named for the source comment (§31).
None of these words are the human's: all are the advisor's (ADV-2026-12-17-34). Each correction below was checked against the code by symbol.

## 1. Items 1 to 4, clause by clause (paraphrases)

**Item 1: What works today**

| # | Clause | Verdict | Ground |
|---|---|---|---|
| 1.1 | What works today is the last release, v0.2.0 | cannot say | tauri.conf.json `version` reads 0.1.0 and no v0.2.0 release exists yet. Settled by the PLAN's version-fields piece and the tag. |
| 1.2 | The second packaged build of the Prototype, Windows x64 | true | v0.1.0 was the first release (RELEASE-0.1.md §1). v0.1.1 was folded into v0.2.0 (PLAN node `release-v0-2-0`, its title). The only target is `bundle.targets` nsis. "Second" counts releases, not v0.1.0's candidate and RC2 builds. |
| 1.3 | Open a GeoParquet, see its features and a summary | true | `DescribeSummary`; `WorkingCanvas` |
| 1.4 | Reads Polygon, MultiPolygon, Point, LineString, MultiLineString | true | `GeometryEncoding` (five variants) and `encoding_for_declared_types`, engine/src/geoarrow.rs; the `ENCODING_*` constants, frontends/shell/src/canvas/decodeBatch.ts |
| 1.5 | Version 1.0.0/1.1.0 declaring EPSG:4326 opens | true | `format_semantics` R-C4 (`AxisProvenance::FormatOverride`) and `PINNED_SPEC_VERSIONS`, engine/src/geoparquet.rs. The x-first gate in `open_inner` (engine/src/dataset.rs) then sees the data's order. |
| 1.6 | Version 1.0.0/1.1.0 with no `crs` key opens | true | `format_semantics` R-C2 (`FORMAT_DEFAULT_CRS`). Exception: `FormatDefaultContradicted` (dataset.rs) refuses a file whose coordinates break the format's own lon/lat rule. KNOWN-LIMITATIONS item 2's On-main paragraph declares it. |
| 1.7 | A file with no `id` column opens | true | `admit_identity`, its session-tier arm → `DatasetIdentity::new_session_ordinal`, dataset.rs. A declared mapping to a missing column is still refused. |
| 1.8 | Filter with a SQL condition such as `id < 100` in the filter panel | true | `FilterPanel` |
| 1.9 | Filter cards you switch on and off | true | `ClauseCards` (`setEnabled`), frontends/shell/src/filter/ClauseCards.tsx |
| 1.10 | Command bar, Ctrl+K then `/filter` | true | `ACTIONS` in frontends/shell/src/layout/actionRegistry.ts: `command.focus` has chord k; `filter.addClause` has command `filter` and takes a condition |
| 1.11 | **Zoom to layer** fits the map to the features that match | **untrue** | `fitToBounds` fits `fitAnchorRef`, the union of the batch extents the canvas has admitted, not the matching set (its doc, `WorkingCanvasHandle` in WorkingCanvas.tsx). KNOWN-LIMITATIONS item 61 says "Neither action frames an extent for the whole file". Ordinary use reaches this: any filter matching more than the map has loaded (M7's fixture). **Correction:** "**Zoom to layer** fits the map to the matching features the map has loaded". |
| 1.12 | Fill colour and opacity, outline colour and width | true | the labels in `StylePanel` |
| 1.13 | Colour the fill by one column (**Colour by**) | true | `StylePanel` Colour by and `applyColourBy` |
| 1.14 | Hover a feature to read its `id` | true | `idLine` and `HoverReadoutView`, frontends/shell/src/canvas/HoverReadoutView.tsx |
| 1.15 | Click to read its attributes in the Feature tab | true | `INSPECTOR_TABS` `feature` (contributions.ts); `attributesSection`, frontends/shell/src/feature/FeatureTab.tsx |
| 1.16 | Select features with the Select tool | true | `ACTIONS` `tool.select` |
| 1.17 | List features in the Table | true | `ACTIVITY_TABS` `table`; `TableTab` |
| 1.18 | Saving keeps the filter, its cards, the style and the view | true | `Workspace`'s `filter`, `clauses`, `style` and `view`, kernel/src/project/file.rs |
| 1.19 | Open the project again | true | `project.open`; `handleReopened` (App.tsx) and `reopenApply` (openProject.ts) |
| 1.20 | Export the whole file or the area the map shows (**Export interactive map…**) | true | the button text in `PublishControls` and `resolvePublishScope` (PublishPanel.tsx). The view box comes from `showBox`, fed by `onViewShown`, `onViewportChanged` and `onViewportWithinLastQuery` (App.tsx). |
| 1.21 | A dialog where you type the destination folder's name | true | `PublishDialog`: "Type the destination's final path component to confirm." |
| 1.22 | The filter is not exported; a bundle cannot record one | true | `PublishScope::to_query` sets `filter: None` in both arms, frontends/shell/src-tauri/src/publish.rs |
| 1.23 | A folder holding the data, a viewer page and a manifest | true | `DATA_DIR`, `VIEWER_DIR` and `MANIFEST_PATH`, kernel/src/bundle/mod.rs |
| 1.24 | Opens in a browser with your style once served over HTTP, at `viewer/index.html` | true | `BUNDLE_BASE`, renderer/bundle-viewer/src/main.ts; build.mjs copies index.html into dist; `STYLE_PATH` |
| 1.25 | The application does not serve it | true | the shell passes `static_dir: None` (lib.rs `setup`); the data-plane `serve` is the only product listener |
| 1.26 | Every sentence of the list was checked against the code | **untrue as things stand** | Item 6: it holds only when every list clause is true, and 1.11 is not. It holds once 1.11 is corrected and found true. |
| 1.27 | The operator sat a build of that branch | cannot say | Every December result log reads "Build/commit: not recorded in the filed answers". Settled by a record naming the sittings' build, which is not in the files given (see the end). |
| 1.28 | In sittings up to 2026-12-16 | true | the result logs' "Date run" fields |
| 1.29 | Answers filed word for word under `state/directives/` | **untrue of the branch** | The branch's state/directives holds no 2026-12 file. Both sitting answer files are on main only (found there by name search). **Correction:** "under `state/directives/` on `main`". |
| 1.30 | Parts P, R, T, V, W, Z, AA and AB also stand in the result logs | true | These logs are filled (both Part Ps). S, U, X, Y, AC and AD are empty. |
| 1.31 | Not every row was sat | true | the empty logs; rows marked "Not sighted" (Z1, Z3, Z4 on 2026-12-06) |
| 1.32 | Not every sat row went as expected | true | Z3 is marked "a finding" (ADV-2026-12-16-55 item 5, cited in the log) |
| 1.33 | What was found is in KNOWN-LIMITATIONS.md | cannot say | This rests on the KNOWN-LIMITATIONS ruling still to come. At the tip no item carries Z3's finding (Narrator does not read the status). |
| 1.34 | Part M is recorded for v0.1.0 in Amendments 15 to 18 | true | RELEASE-0.1.md, Amendments 15 to 18 |
| 1.35 | The Install and Local-first sections name Part M for what they take | true | the words of items 2 and 4 name M1, M2, M3, M12 and M13 |
| 1.36 | `main` is ahead of v0.2.0 | true at the tip, by record | KNOWN-LIMITATIONS item 85's comment names commits on main that are not in this branch's history |
| 1.37 | No behaviour on the page is claimed for main | true | framing |
| 1.38 | Every limit and every known unfixed fault is in KNOWN-LIMITATIONS | cannot say | Same as 1.33. The file is still headed v0.1.0 and lacks Z3. |
| 1.39 | Two pinned CRSs to assert, EPSG:2056 and EPSG:3857 | true | engine/src/crs-catalog.json (two entries) |
| 1.40 | Does no reprojection | true | `GEOGRAPHIC_DISPLAY_CONVENTION` ("no coordinate value is transformed"), engine/src/crs.rs; `ViewportCrsMismatch` |
| 1.41 | Cannot export a dataset in degrees | true | `preflight_pinless_parts` → `GeographicCrsNotPublishable`, kernel/src/publish/mod.rs |
| 1.42 | Holds one file at a time | true | `handleAdmitted` replaces the admitted dataset; `drawnViews` holds one view (App.tsx) |
| 1.43 | Runs on Windows only | true | nsis is the only target; KNOWN-LIMITATIONS item 1 |

**Item 2: Install** (2.3 and 2.6 are item 9; they are not counted)

| # | Clause | Verdict | Ground |
|---|---|---|---|
| 2.1 | Windows, x64 | true | the nsis target; KNOWN-LIMITATIONS item 1 |
| 2.2 | Download `Spatial IDE_0.2.0_x64-setup.exe` from the v0.2.0 release | cannot say | At the tip `version` is 0.1.0, so the build would be `Spatial IDE_0.1.0_x64-setup.exe`. See item 7. |
| 2.4 | GitHub shows the space as a dot | true by record | v0.1.0's asset, RELEASE-0.1.md Amendment 19 (read beyond the brief's range; see departures) |
| 2.7 | Installs for the current user only | true | `bundle.windows.nsis.installMode` "currentUser" |
| 2.8 | Part M installed v0.1.0 that way on a clean account (M1) | true | Amendments 15 and 18 ("M1 to M4 … ok") |
| 2.9 | Into `%LOCALAPPDATA%\Spatial IDE` | true, by the M3 row's reading | The M3 row reads `$INSTDIR` from the generated installer.nsi, with productName "Spatial IDE". No filed answer names the folder itself. |
| 2.10 | No administrator rights asked (M1) | true | M1's row and Amendments 15 and 18 |
| 2.11 | Title **Spatial IDE**, no console, no crash dialog (M2) | true | Amendments 15 and 18; the window `title` in tauri.conf.json |
| 2.12 | The v0.2.0 installer is built from the same installer settings | true, with one difference named | See item 7. |
| 2.13 | Not code-signed | true | See item 7. |
| 2.14 | Windows may say the publisher is unrecognised | true | KNOWN-LIMITATIONS item 14 and its source (entry 77's note) |
| 2.15 | A fact about the build, not a statement of safety | true | framing |
| 2.16 | The published SHA-256 is the only check (entry 14) | true of the code | No signature and no updater plugin (Cargo.toml has only the opener and dialog plugins). Entry 14's text at the tip still describes v0.1.0, which is the KNOWN-LIMITATIONS ruling's to change. |
| 2.17 | If WebView2 is absent, setup downloads Microsoft's bootstrapper | true | No `webviewInstallMode` in tauri.conf.json. RELEASE-0.1.md's "Install-time network fact" records the default (`DownloadBootstrapper`, tauri-utils 2.9.3), and the shell's Cargo.lock pins tauri-utils 2.9.3. |
| 2.18 | The only network access in the install | true by the same record | not readable from the code |
| 2.19 | The application itself makes none | true | Only the loopback data plane is reached (adapterWs.ts). There is no fetch in the shell's src. `CONFIGURE_SQL` turns DuckDB autoinstall and autoload off (engine/src/pool.rs). No updater. |
| 2.20 | Not exercised in Part M; the runtime was already present | cannot say | Amendments 15 to 18 do not record it. Settled by the Part M prep pack's WebView2 item (state/drafts/part-m-prep-pack.md, not given). |

**Item 3: First five minutes**

| # | Clause | Verdict | Ground |
|---|---|---|---|
| 3.1 | QUICKSTART gives the file's needs, the refusals and the slice end to end | true of its structure at the tip | QUICKSTART sections 2 to 6. The second ruling rewrites it. |
| 3.2 | A file needs a CRS the app admits | true | `crs::admit`; `format_semantics` |
| 3.3 | A file needs a way to tell its features apart | **untrue** | A file needs nothing for identity: one with no `id` column opens by row position (`admit_identity` session tier). Only an `id` column that cannot serve is refused (`admit_column_type`, the uniqueness scan). **Correction:** replace "and a way to tell its features apart" with "and, if it has an `id` column, one that can identify its features". |

**Item 4: the three Local-first spans**

| # | Span | Verdict | Ground |
|---|---|---|---|
| 4.1 | "…packaged build of v0.1.0 (M3)" | true | Amendment 15 (the candidate) and Amendment 18 (RC2, "M1 to M4 are ok"); Amendment 17 lists M3 as re-run |
| 4.2 | "…build modes of v0.1.0 (M12)" | true | Amendment 15 (all three modes) and Amendment 18 (mode 3 on RC2) |
| 4.3 | "(M13, on v0.1.0)" | true | Amendment 16 (the human's M13 result on the candidate's release build); Amendment 17 (M13 stands from 998be05) |

## 2. Item 6

Not every clause of item 1's list is true: 1.11 is untrue. Every other list clause (1.3 to 1.25) is true. The sentence "Every sentence of that list was checked against the code" will not hold until 1.11 is corrected and checked again.

## 3. Item 7

- **Installer settings:** the same. I take the custodian's diff from v0.1.0 to the tip as given; I could not diff. The tip's tauri.conf.json matches its description.
  - Unchanged: productName "Spatial IDE"; `bundle.targets` nsis; `installMode` currentUser; the icons; no `webviewInstallMode`; the window title.
  - One difference: one added `bundle.resources` entry (viewer-asset-hashes.json). It adds one installed file and changes nothing about where or how the installer installs.
  - Lead, not proof: the shell's package-lock pins @tauri-apps/cli 2.11.4. That is the version the M13 row was checked against on 2026-09-08; v0.1.0's lock was not read.
- **Signing:** none found. This confirms the custodian's search and widens it.
  - Over all non-Markdown files, a case-insensitive search for the six names plus Set-AuthenticodeSignature, azuresigntool and signpath matched only governance/PLAN.yaml, which is a plan, not code.
  - I also searched .github/workflows and .cargo explicitly, because a default search skips hidden folders. The workflows match only DCO commit sign-off, and no workflow builds the installer. Nothing in .cargo.
- **File name:** it does not hold at the tip. With `version` 0.1.0, the NSIS output is `Spatial IDE_0.1.0_x64-setup.exe` (RC2's artifact in Amendment 17 shows the pattern). It holds once tauri.conf.json `version` reads 0.2.0, with productName and the nsis target unchanged. src-tauri/Cargo.toml and package.json also read 0.1.0.

## 4. Item 8: Local-first clauses that item 4 does not change

| # | Clause | Verdict | Ground |
|---|---|---|---|
| L1 | No network access without an explicit grant | true | the app makes none (see 2.19) |
| L2 | Binds one loopback socket for its data plane | true | `serve` in protocol/data-plane/src/server.rs binds 127.0.0.1:0 and asserts loopback; the only product bind |
| L3 | Admits only its own window's origin | true | `Session::request_allowed` (exact match; "null" refused), protocol/data-plane/src/session.rs; `expected_origin` in lib.rs `setup` |
| L4 | Fetches nothing at runtime | true | see 2.19 |
| L5 | The CRSs it knows are pinned in the tree | true | crs-catalog.json; `PINNED_SPEC_VERSIONS` |
| L6 | The installed build carries its own notices | true | `bundle.resources` |
| L7 | The ▸ Notices disclosure and NOTICE.txt are the same bytes | true | `NoticesPanel` imports `../generated/NOTICE.txt?raw`; the resources map that same file to NOTICE.txt; Amendment 17 records them byte-equal on RC2 |
| L8 | A third notice is in `bundle-viewer\` | true | `bundle-viewer/dist/*` in the resources; build.mjs writes dist/NOTICE.txt |
| L9 | They enumerate the viewer's npm, the frontend's npm, the Rust crates and DuckDB's third-party works | true | the headings in generateNotice.mjs and `AMALGAMATION_HEADING` (duckdbAmalgamationNotices.mjs) |
| L10 | With the EPSG/IOGP acknowledgement and the §6(d) route | true | the strings checkDistNotice.mjs requires |
| L11 | The window's origin is pinned | true | `expected_origin_from_config` (origin.rs) → `DataPlaneConfig.expected_origin` |
| L12 | The session log has the expected-origin line and an `origin-self-check ok` line naming the same origin | true | `origin_line` in `setup`; the `on_page_load` ok arm (lib.rs) |
| L13 | A build pointed at any other origin refuses to start | **untrue as a general statement; does not block (§31)** | `refuse_to_start` runs when `main_window_url_is_app` fails (M13's case) or the mirror errors. A build whose `build.frontendDist` is itself a URL pins that origin and starts (`FrontendDistOrigin::Url` arm). Only a rebuilt configuration reaches this, not the shipped app. **Correction (or a note in the source comment):** "a build whose main window is pointed at any other origin refuses to start". |
| L14 | …with a native "Spatial IDE could not start" dialog, not a silent load | true | `refuse_to_start` and `refuse_to_start_before_log` set that title (lib.rs) |

## 5. Item 9 (not judged)

Two clauses bind the release page:
- that the release page lists the file as `Spatial.IDE_0.2.0_x64-setup.exe`;
- that the release page states the file's SHA-256.

## 6. Item 10: main's section, judged against the branch at its tip

| # | Clause | Verdict | Ground |
|---|---|---|---|
| 10.1 | Being prepared on `release/v0.2` | true | the branch; PLAN node `release-v0-2-0` |
| 10.2 | Not released, no date | true | the node's status is proposed and "the human schedules it"; version 0.1.0 |
| 10.3 | Adds the four other geometry types | true | `GeometryEncoding`. v0.1.0 read polygons only (KNOWN-LIMITATIONS item 9's v0.1.0 text). |
| 10.4 | Adds 1.0.0/1.1.0 files declaring EPSG:4326 or with no `crs` key | true | `format_semantics`. v0.1.0 refused them (item 2). |
| 10.5 | Adds files with no `id` column | true | the session tier. v0.1.0 refused them (item 3). |
| 10.6 | Adds filter cards | true | `ClauseCards` |
| 10.7 | Adds the command bar, Ctrl+K then `/filter` | true | `ACTIONS` |
| 10.8 | Adds Colour by | true | `StylePanel`. v0.1.0 styled by literal only (item 4). |
| 10.9 | Adds attributes on a click, the Select tool and the table | true | `FeatureTab`, `tool.select`, `TableTab`. v0.1.0's hover showed `id` only (item 4). |
| 10.10 | Adds projects: save with filter, style and view, and open again | true | file.rs `Workspace`; `project.open`. v0.1.0 had no project file (item 10). |
| 10.11 | The operator has sat a build of that branch | cannot say | same as 1.27 |
| 10.12 | Answers filed under `state/directives/` | true of main's tree | the two 2026-12 sitting files there |
| 10.13 | What was found is in the branch's KNOWN-LIMITATIONS | cannot say | same as 1.33 |
| 10.14 | Until the release, what works today is v0.1.0, "as above" | true as a fact | main's README.md was not read (path not given) |

Same clauses? No. Item 10's bullets rest on a subset of item 1's list clauses: 1.4, 1.5, 1.6, 1.7, 1.9, 1.10, 1.13, 1.15, 1.16, 1.17, 1.18 and 1.19. All of those are true. Item 10 leaves out 1.11, the one untrue clause in item 1's list.

Each bullet also carries one clause item 1 does not: that v0.1.0 lacked the feature. I checked that against the branch's own v0.1.0 text (KNOWN-LIMITATIONS items 2, 3, 4, 9 and 10, and README's v0.1.0 section). The paragraph's record clauses (10.1, 10.2, 10.11 to 10.14) are separate clauses too.

## 7. Totals

- **Items 1 to 4:** 66 clauses (true 56, untrue 4: 1.11, 1.26, 1.29, 3.3; cannot say 6: 1.1, 1.27, 1.33, 1.38, 2.2, 2.20).
- **Local-first (item 8):** 14 clauses (true 13, untrue 1: L13, which does not block).
- **Item 10:** 14 clauses (true 12, cannot say 2).
- **Item 9:** 2 clauses named, not judged.

## Files read

Branch (D:/wt/read-v02-1217):
- **Read in full:** README.md, QUICKSTART.md, frontends/shell/src-tauri/tauri.conf.json, HoverReadoutView.tsx, contributions.ts.
- **Read in part:**
  - KNOWN-LIMITATIONS.md: lines 1 to 320 and 505 to 529, and Grep for the item headings and "Narrator".
  - MANUAL-WALKTHROUGH.md: Part M rows M1 to M15, the result logs of P (degrees) and Z, and Grep for the Part headings and the "Date run" and "Build/commit" lines.
  - governance/RELEASE-0.1.md: Amendments 15 to 21, and Grep for WebView2.
  - engine/src/geoparquet.rs: around `PINNED_SPEC_VERSIONS` and `format_semantics`.
  - engine/src/dataset.rs: `open_inner`'s CRS section and `admit_identity`.
  - frontends/shell/src-tauri/src/lib.rs: `run` and `setup`.
  - frontends/shell/src-tauri/src/origin.rs: from the top to `expected_origin_from_config`.
  - protocol/data-plane/src/server.rs: `serve`.
  - protocol/data-plane/src/session.rs: `Session`.
  - App.tsx: `WorkingCanvas` wiring.
  - actionRegistry.ts: `ACTIONS`.
  - WorkingCanvas.tsx: the `fitToBounds` doc.
- **By Grep only:** geoarrow.rs, decodeBatch.ts, ClauseCards.tsx, StylePanel.tsx, kernel/src/project/file.rs, PublishPanel.tsx, PublishDialog.tsx, publish.rs (`to_query`), kernel/src/bundle/mod.rs, kernel/src/publish/mod.rs, renderer/bundle-viewer main.ts and build.mjs, FeatureTab.tsx, NoticesPanel.tsx, generateNotice.mjs, checkDistNotice.mjs, duckdbAmalgamationNotices.mjs, pool.rs, crs.rs, crs-catalog.json, describeSummaryText.ts, kernel/src/skp.rs, src-tauri Cargo.toml and Cargo.lock, package.json and package-lock.json, capabilities/default.json, .github/workflows, .cargo, state/directives (names and counts), governance/PLAN.yaml.

Record (D:/wt/read-main-1217b):
- **Read whole:** the ADV-2026-12-17-34 and ADV-2026-12-17-33 directives; the architect's reading of 2026-12-17, as a lead only.
- **Searched:** state/directives, for two answer strings by name.
- **Not opened:** the 2026-12-05 audit.

## Paths needed and not given

- state/drafts/part-m-prep-pack.md (would settle 2.20).
- A record of the build the December sittings ran on (would settle 1.27 and 10.11).
- main's README.md (10.14's "as above").
- v0.1.0's tauri.conf.json and its package-lock, which need git.

## Departures from the brief

- A files-with-matches Grep of main's state/directives, which is not a named file, to settle 1.29.
- RELEASE-0.1.md Amendments 19 to 21, read because they fell in the same read range (2.4 rests on Amendment 19).
- One more RELEASE-0.1.md paragraph, the install-time network fact behind 2.17, found by Grep.
- governance/PLAN.yaml on the branch, searched for 1.2 and 10.2.
- The first line follows the brief's form; the branch and commit are on the line after it.

REPORT PATH: state/consults/2026-12-17-v0-2-docs-only-piece-readme-words-adv-2026-12-17-34-clause-check-architect.md

No call was refused.
