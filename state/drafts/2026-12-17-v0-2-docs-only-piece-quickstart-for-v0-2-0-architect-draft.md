QUICKSTART DRAFTED AT 35552a3c: lines 158; sentences 69 (kept 15, changed 41, new 13); clauses not written 15; quotes 44; audit findings corrected 9 of 9

Reviewed: release/v0.2 @ 35552a3c2d40fd7e15f0823c13dda68d51536ab6 (D:/wt/read-v02-1217). The record was read at 7afbfb5e2d770a9b875b31878ebd9823d9659858 (D:/wt/read-main-1217b). I took both commits from the brief. I have no shell, so I could not confirm HEAD (departure D6).

GROUNDS: architecture (ADV-2026-11-18-02 item 2 (b)).

## 1. The draft (QUICKSTART.md, whole file; 158 lines, counted by me)

````markdown
# Quickstart — Spatial IDE v0.2.0, your first five minutes with a GeoParquet

*This page is cut for v0.2.0, and for Windows only. Each sentence on it was checked against the code
of the release's branch; where the app shows you text, it is quoted as the app shows it, its marks
included. What the page cites from `frontends/shell/MANUAL-WALKTHROUGH.md` Part M was seen on
v0.1.0, and each row is cited as of v0.1.0. The operator's sittings for v0.2.0 are recorded in the
walkthrough's result logs and under `state/directives/`.*

## 1. Install

Windows, x64. Download `Spatial IDE_0.2.0_x64-setup.exe` from the v0.2.0 release; the release page
lists it as `Spatial.IDE_0.2.0_x64-setup.exe`, because GitHub shows the space in a file name as a
dot. Compare its SHA-256 with the one the release page states, then run it. It installs for the
current user only. Part M installed v0.1.0 that way on a clean Windows account: into
`%LOCALAPPDATA%\Spatial IDE`, with no administrator rights asked (M1); the window then opened with
the title **Spatial IDE**, no console and no crash dialog (M2). The installer is **not
code-signed**, so Windows may say the publisher is unrecognised. That is a fact about this build,
not a statement that the file is safe; the published SHA-256 is the only check this release offers
(`KNOWN-LIMITATIONS.md`, item 14). If the Microsoft WebView2 runtime is missing, the setup program
downloads Microsoft's bootstrapper for it — the only network access in the install; the application
itself makes none. That branch was not exercised in Part M: the runtime was already present on the
machine the walkthrough ran on.

## 2. What your file needs

Spatial IDE opens **GeoParquet** files and refuses, with a typed message, anything it cannot handle
honestly. Two requirements will meet most first-time users:

- **A coordinate reference system the app admits.** In a file that declares GeoParquet version
  1.0.0 or 1.1.0, `geo` metadata with no `crs` key opens as OGC:CRS84, the format's own rule, and
  the summary records it as `crs:format-default`. In such a file, a declared CRS that puts latitude
  or northing first — **EPSG:4326** included, what most public GeoParquet declares — opens with the
  coordinate order the format lays down, recorded as `axis:format-override`; no coordinate is
  transformed (`KNOWN-LIMITATIONS.md`, item 2). Still refused: a `crs` key that is present and
  `null`; either case in a file of another GeoParquet version; a latitude-first or northing-first
  CRS that you assert yourself; and a file with no `crs` key whose coordinates cannot be longitude
  and latitude. When a file declares no CRS the app can use (codes `engine.crs_undeclared` and
  `engine.format_default_contradicted`), it offers to let you **assert** one — a panel with *"Pick a
  pinned definition"* (the catalog) and *"Or paste a definition"* (a full PROJJSON document,
  verbatim). The catalog holds the two definitions the app itself carries, **EPSG:2056**
  (CH1903+ / LV95) and **EPSG:3857** (WGS 84 / Pseudo-Mercator), and the app never fetches a
  definition from the network (ADR-026). Admission also needs WKB-encoded geometry whose declared
  types are Polygon, MultiPolygon, Point, LineString or MultiLineString, without mixing polygons,
  points and lines (`KNOWN-LIMITATIONS.md`, item 31). Separately, the `geo` metadata must carry a
  `covering.bbox`: without one the file may open, but the view cannot be queried, and that is
  refused too.
- **An identity column that can serve, or no `id` column at all.** By default the app looks for an
  integer column named `id`. A file with no `id` column opens, its features identified for this
  session only by their position in the file, and the summary says so; that identity is never saved,
  a dataset opened with it cannot be exported, and the app offers no way to declare an identity
  column for it (`KNOWN-LIMITATIONS.md`, item 3). An `id` column that cannot serve is refused with
  `engine.identity_unusable`, and the app lets you declare which column carries identity. Composite
  and non-integer keys are not supported.

If the file opens, the **Source** section of the Inspector's **Layer** tab shows a summary of what
was admitted, in rows that include **CRS**, *"[P6 placeholder] Geometry (encoding chosen by the
engine)"*, **Identity**, **Row count**, Extent, Schema and License, and the map fits itself to the
first features that arrive. A **Zoom to layer** button appears on the file's row in the **Layers**
region.

## 3. Look at it

Pan and zoom. Hover a feature and the readout reads `id <value>`, and may add after `@` the
coordinates of its first vertex; it shows none of the feature's attributes (`KNOWN-LIMITATIONS.md`,
item 52). Zoom out past the point where features are smaller than the pick can resolve and it is
replaced by *"Features here are below pick resolution — zoom in to inspect them."* (item 60).

Click a feature with the **Navigate** tool (key N) and, unless a feature is pinned, the Inspector's
**Feature** tab shows its attribute values or says why it shows none; a click with the **Select**
tool (key S) changes the selection by the mode you choose instead, and the Activity region's
*"[P6 placeholder] Table"* tab lists features by the scope you choose: **Filtered**, **Selected** or
**Selected, ignoring filter** (items 52, 54 and 58).

The status bar says what is drawn. Within the render budget it reads *"Showing all features in
view. `<N>` features loaded, including any outside the view."*; past it, *"Showing `<N>` features —
parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*
If filling stops with part of the view not loaded, it says *"Filling has finished for this view —
some areas were not loaded; pan or zoom to load them."* These are declared limits, not glitches
(`KNOWN-LIMITATIONS.md`, item 7).

## 4. Filter in SQL

In the **Filter** section of the Inspector's Layer tab, type a predicate over your file's columns
(the field's own hint reads `e.g. zone = 'residential'`), then **Apply**. The canvas becomes the
result set; the **Console** tab of the Activity region (Ctrl+J) shows the request the app sent for
it, and keeps its newest 256 entries (item 67). A predicate that cannot be admitted is refused with
a message naming why; **Clear** returns to the whole file. On v0.1.0, Part M applied `id < 100` and
the panel echoed it on an `Applied:` line (M5).

Filter cards in the same section hold conditions you can switch on and off, combined with AND
(item 45), and the command bar in the top bar (Ctrl+K) takes a condition after `/filter`, with `@`
completing a field name (item 46).

## 5. Style

The Inspector's **Style** tab offers, under **▸ Style**, **Fill colour**, **Fill opacity**,
**Outline colour** and **Outline width** for the layer, and a **Reset to default** button. Outside
that disclosure, *"[P6 placeholder] Colour by"* colours the fill by the values of one column, in at
most 12 categories taken from at most the first 1,000 features that pass the filter; other values
draw as *"[P6 placeholder] Other"* (`KNOWN-LIMITATIONS.md`, items 4 and 65). Opening another file
keeps the style and ends Colour by; **Save project** writes the style, Colour by included (section 6).

## 6. Save and open again

**Save project** — a button in the **Layers** region once a file is open, or `/save` in the command
bar — writes the filter, its cards, the style and the view to a file named `project.spatial` in a
folder you choose. After **Open GeoParquet…**, the first save asks for the folder (*"Choose the
project folder"*); later saves, and saves of a project opened with **Open project…**, do not. **Open
project…**, in the same region, asks for a project folder and opens its data again: it applies the
filter and its cards as saved, the style where this version can read it, Colour by only when the
data still offers its column, and the view when the data is in the space it was saved in, and a line
says so when the style, Colour by or the view is not restored (`KNOWN-LIMITATIONS.md`, item 4). A
saved project keeps the CRS assertion and the identity declaration its data was opened with, where
one was made, and Open project uses them without asking (item 10). Each project saved or opened
leaves a folder in this machine's store that nothing removes (item 62), and a project file that
records a history this version does not keep opens but cannot be saved (item 71).

## 7. Publish

Open the **Export** section of the Layer tab, choose a **Row scope** — **Current view** (the
default) or **Whole dataset** — click **Export interactive map…**, and pick a destination with the
native picker. While the source file is being hashed the panel says **Preparing…**, shows the bytes
hashed so far, and offers **Cancel**. Then read the approval dialog — it states in one sentence what
will be written and where — type the destination's final path component to confirm, and click
**Publish**. The app then writes a folder holding the data partitions, a self-contained viewer page
and a manifest, and records the operation in an audit log. That log is per-user —
`%LOCALAPPDATA%\spatial-ide\audit\publish.jsonl` — and is read with `publish-bundle --audit-show`,
which needs a development checkout because the installer ships no command-line tool. Part M read it
on v0.1.0 after two publishes from the packaged app; each is one plain line, of this shape (M9, as
the operator's own run printed it): `2026-09-13 12:24 — publish to
C:/Users/Public/spatial-ide-fixtures/100k-happy-path — APPROVED via shell dialog and SUCCEEDED (84
rows, 1 partition)`.

A filter is never part of what is published: with a filter applied, the export still covers the
chosen row scope, unfiltered, and under **Current view** the Export section and the dialog both say
*"This export uses the map extent, not your filter. It can include features your filter hides."*
(`KNOWN-LIMITATIONS.md`, item 8).

A dataset whose CRS is in degrees, as EPSG:4326 is, cannot be exported, because the bundled viewer
has no degrees path (item 21). Neither can a dataset the engine reads as MultiPolygon, Point or a
line type (item 32), nor one opened with session identity (item 3); these three are refused by name
before the approval dialog opens. A **Whole dataset** export predicted to carry more features than
the bundled viewer's `MAX_FEATURES` ceiling (2000000) is refused before hashing or writing anything,
and the refusal names the alternative (items 5 and 6). An exported bundle carries at most one
attribute column, the one Colour by colours by (item 59).

To look at a published bundle, serve its folder over HTTP from a checkout of
`renderer/bundle-viewer`: `node scripts/serve-bundle.mjs "<the destination you chose>" 8732`, then
open the printed `http://127.0.0.1:8732/viewer/index.html`. The packaged application does not ship
that server script.

## 8. Where things are

Notices — licences, the EPSG/IOGP data acknowledgement, the AGPL §6(d) corresponding-source URL — are
in three places the installer puts on your machine: the **▸ Notices** disclosure in the Activity
region's **Notices** tab (Ctrl+J), `NOTICE.txt` beside the installed executable (the same bytes as
the in-app text), and `bundle-viewer\NOTICE.txt` in the install directory, which is the published
viewer's own notice and says so. Part M opened all three on v0.1.0 (M3). Limits:
`KNOWN-LIMITATIONS.md`. Everything else: `README.md`.
````

Line count: 158, counted by me from the title line to the last text line. There is no blank line at the end.

## 2. Sentence table

How to read it:
- **K** means kept: the same words as the branch's QUICKSTART.md once its line breaks are joined with single spaces (departure D1).
- **C** means changed. **N** means new.
- Paths are under D:/wt/read-v02-1217.
- "KL n" means `KNOWN-LIMITATIONS.md` item n at the tip.
- Each clause ends with T (true) or ?. No clause marked ? is written; those are listed in §2a.

Intro and §1:
- **S1 (C), title.** The text is the ruling's ADV-35 item 2 title. T.
- **S2 (C), "cut for v0.2.0, Windows only".** The ruling's item 2 order. The NSIS target only: frontends/shell/src-tauri/tauri.conf.json `bundle.targets` ["nsis"]. T.
- **S3 (C), checked against the branch code; app text quoted with its marks.**
  - The checking is this reading at 35552a3c. T.
  - Every quote is listed in §3. T.
- **S4 (C), Part M cited as of v0.1.0.** The ruling's order. Every Part M row on the page carries "v0.1.0". T.
- **S5 (N), sittings recorded in the result logs and under `state/directives/`.** The ruling's own words. I did not read the result logs' path. They are named, not linked (P1).
- **S6 (N), "Windows, x64".** tauri.conf.json: an NSIS x64 setup, as the file name pattern shows. T.
- **S7 (C), the file name and its GitHub listing.** ADV-34 item 2.
  - The file name "Spatial IDE_0.2.0_x64-setup.exe" is **not true at 35552a3c**: tauri.conf.json `version` reads "0.1.0", so the branch builds the 0.1.0 name. It holds only once the version-fields node lands. Written under ruling item 2's order; see D2.
  - The space-to-dot rendering on GitHub is the v0.1.0 page's precedent. T.
- **S8 (C), compare the SHA-256, then run.** An instruction (ADV-34 item 2). T.
- **S9 (C), installs for the current user only.** tauri.conf.json `bundle.windows.nsis.installMode` "currentUser". T.
- **S10 (C), M1 and M2 of v0.1.0.**
  - %LOCALAPPDATA%\Spatial IDE: M1 as QUICKSTART at the branch reports it. On the branch, productName "Spatial IDE" and installMode currentUser are unchanged. T as of v0.1.0.
  - Window title: tauri.conf.json `app.windows[0].title` "Spatial IDE"; M2. T as of v0.1.0.
- **S11 (C), not code-signed.** KL 14. No signing configuration in tauri.conf.json. T.
- **S12 (C), a fact about the build; the SHA-256 is the only check.** ADV-34 item 2 wording; KL 14. T.
- **S13 (K), the WebView2 bootstrapper; "the application itself makes none".**
  - tauri.conf.json has no `webviewInstallMode`, so Tauri's default bootstrapper download applies. T.
  - "makes none": the shell's only socket is the loopback data plane, commands.rs `ws://127.0.0.1:{port}/stream` and adapterWs.ts `new WebSocket`. A Grep of the shell found no fetch or reqwest to any other host. T for access off the machine; see D4.
- **S14 (K).**

§2:
- **S15, S16, S17 (K).**
- **S18 (C), no `crs` key with version 1.0.0 or 1.1.0 opens as OGC:CRS84, recorded `crs:format-default`.**
  - engine/src/geoparquet.rs `PINNED_SPEC_VERSIONS`, `FORMAT_DEFAULT_CRS`, `format_semantics` rule R-C2, and `CrsProvenance::FormatDefault`'s string "crs:format-default". T.
  - KL 2, its On-main paragraph. T.
- **S19 (C), latitude- or northing-first opens with `axis:format-override`; nothing is transformed.**
  - geoparquet.rs R-C4 `data_order_under_wkb_rule`: NorthingEasting and LatitudeLongitude, pinned versions only. T.
  - `AxisProvenance::FormatOverride`'s string "axis:format-override". T.
  - Nothing is transformed: KL 2 On-main; geoparquet.rs records the declared order and transforms nothing. T.
- **S20 (C), still refused.**
  - Explicit null: geoparquet.rs R-C3, refused as CrsUndeclared. T.
  - Another version: R-C1 gives no rule, so the case is refused. T.
  - A CRS you assert yourself: KL 2 On-main. The assertion path does not take R-C4 (`format_semantics` covers file declarations). T.
  - Coordinates that cannot be longitude and latitude: kernel/src/skp.rs code mapping "format_default_contradicted"; KL 2 On-main. T.
- **S21 (C), the assertion offer.**
  - frontends/shell/src/admission/AdmissionPanel.tsx `formFamilyForCode` maps engine.crs_undeclared and engine.format_default_contradicted to the CRS form. T.
  - The legends come from admission/CrsAssertionForm.tsx. T.
  - engine.axis_order_unsupported is not mapped, so the sentence does not claim the offer for it.
- **S22 (C), the two catalog entries; no definition fetched.** engine/src/crs-catalog.json, two entries; KL 2; ADR-026, which I did not reopen. T.
  - "never applies a default" is dropped as untrue (R-C2).
- **S23 (C), five geometry types, WKB, no mixing.** engine/src/geoarrow.rs `encoding_for_declared_types` (a mix of kinds is refused through `mixed_kinds_detail`); engine/src/dataset.rs encoding gate "…reads WKB-encoded GeoParquet only"; KL 31. T.
- **S24 (K).** NoCoveringBbox is still raised at the view query. T.
- **S25 (C), the bullet head.** From `admit_identity` in engine/src/dataset.rs. T.
- **S26 (C), looks for `id` by default.** dataset.rs `admit_identity`. T.
  - The original's "Every feature needs a stable, per-row identity" is dropped as untrue.
- **S27 (N), no `id` column means session identity.**
  - Opens: dataset.rs `admit_identity` → `DatasetIdentity::new_session_ordinal`. T.
  - The summary says so: admission/DescribeSummary.tsx, conditional row "Session identity". T.
  - Never saved: KL 3 On-main. T.
  - Cannot be exported: kernel/src/publish/mod.rs `preflight_pinless_parts` → SessionIdentityNotPublishable. T.
  - No declaration offered: KL 3 On-main; `formFamilyForCode` maps the identity form only from engine.identity_unusable. T.
- **S28 (C), an `id` that cannot serve is refused and a declaration is offered.** skp.rs "identity_unusable"; `formFamilyForCode` maps it to the identity form; KL 3. T.
- **S29 (C), composite and non-integer keys.** KL 3. T. "in v0.1.0" is dropped.
- **S30 (C), the summary's place and rows.**
  - Place: frontends/shell/src/App.tsx slot section.source = DescribeSummary; layout/contributions.ts `LAYER_SECTIONS` "Source" and `INSPECTOR_TABS` "Layer". T.
  - Rows: DescribeSummary row labels. T.
  - Fits to the first features: DescribeSummary's Extent text; KL 61. T.
- **S31 (C), Zoom to layer in the Layers region.** layout/StudioLayout.tsx renders `LayersRow` inside the layers aside; regionParts.tsx button "Zoom to layer". T.
  - "the file's row": `LayersRow` takes `pathDisplay`. T.

§3:
- **S32 (K).**
- **S33 (C), the hover readout.**
  - Text: canvas/HoverReadoutView.tsx idLine `id ${…}` plus an optional ` @ (x, y)` ("may add", because the anchor is optional). T.
  - No attributes: KL 52. T.
- **S34 (C), the below-resolution text.** HoverReadoutView `HOVER_BELOW_RESOLUTION_TEXT`; KL 60. T.
  - "never blanked" is not written (see §2a).
- **S35 (N), the Feature tab, the Select tool and the Table.**
  - Navigate and Select: feature/ToolSwitch.tsx tool hints. Navigate: "a click on a feature inspects it, unless a feature is pinned". Select: "applies the mode to the selection". T.
  - Keys N and S: layout/actionRegistry.ts `ACTIONS`. T.
  - Feature tab, values or the reason none show: KL 52. T.
  - Table tab: contributions.ts `ACTIVITY_TABS` "[P6 placeholder] Table"; App.tsx activity.table = TableTab. T.
  - Scopes: table/tableScope.ts labels. T.
  - Ceilings: KL 54 and 58. T.
- **S36 (C), the status bar.** App.tsx status.residency inside StudioLayout's `<footer className="status-bar">`. T.
  - Its position on screen is not written (see §2a).
- **S37 (C), the within-budget and over-budget sentences.** residency/residencyStatus.ts `residencyStatusText`, the arm with no total (candidateArmSession.ts gives `viewportTotal` null); KL 7. T.
- **S38 (C), the settled-partial sentence.** residencyStatus.ts `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT`. T.
- **S39 (C), declared limits.** KL 7. T. "of v0.1.0" is dropped; the 13b sentence is dropped.

§4:
- **S40 (C), where the filter is.** App.tsx section.filter = FilterPanel; contributions.ts "Filter"; FilterPanel.tsx input placeholder; button "Apply". T.
- **S41 (C), the Console.**
  - The canvas becomes the result set: from the original; the filter is applied to the view query. T.
  - The Console tab shows the request: console/recorder.ts records skp-request entries; ConsolePanel renders them. T. "exact" is dropped (see §2a).
  - Ctrl+J: actionRegistry.ts, Activity. T.
  - 256 entries: recorder.ts `MAX_CONSOLE_ENTRIES`; KL 67. T.
- **S42 (K).** FilterPanel refusal through RefusalBlock; "Clear". T.
- **S43 (C), M5 of v0.1.0, the `Applied:` echo.** FilterPanel.tsx still renders `Applied: {predicate}`. T as of v0.1.0.
  - M14's Zoom to layer clause is dropped (see §2a).
- **S44 (N), filter cards and the command bar.**
  - Cards: filter/ClauseCards.tsx `CLAUSE_STATEMENT`, cards that are on are ANDed. T. Its On control carries a mark, so it is not quoted.
  - KL 45. T.
  - Command bar: command/CommandBar.tsx in the StudioLayout header; Ctrl+K from actionRegistry `shortcutLabel`; `/filter` takes a condition (`COMMAND_FILTER_EMPTY_NOTE`); `@` completion per KL 46. T.

§5:
- **S45 (C), the Style tab's controls.** App.tsx inspector.style = StylePanel; StylePanel.tsx disclosure "▸ Style" and its labels; "Reset to default". T.
- **S46 (C), Colour by.**
  - StylePanel select "[P6 placeholder] Colour by", outside the disclosure. T.
  - 12 categories: style/styleConstants.ts `CATEGORY_MAX_CASES`. T.
  - The first 1,000 features passing the filter: KL 65. T.
  - Other: style/Legend.tsx `LEGEND_OTHER_LABEL`. T.
  - KL 4 On-main. T.
- **S47 (C), opening a file and saving.**
  - Opening keeps the style and ends Colour by: KL 4 On-main (workspaceState admit). T.
  - Save writes the style: kernel/src/project/file.rs `style` field; App.tsx `handleSaveProject`. T.

§6:
- **S48 (N), Save project.**
  - Button: App.tsx region.layers save button, shown while a dataset is admitted, label from actionRegistry `project.save` "Save project". T.
  - `/save`: actionRegistry. T.
  - Contents: file.rs `filter`, `clauses`, `style`, `view`; App.tsx `handleSaveProject`. T.
  - The file name: kernel/src/project/mod.rs `PROJECT_FILE_NAME`, folder.join. T.
- **S49 (N), when the folder is asked for.**
  - project/saveProject.ts: an open's first save asks `pickProjectFolder`; a reopened open sends `folder: null` and opens no picker. T.
  - The title: src-tauri/src/commands.rs `PROJECT_FOLDER_PICKER_TITLE`. T.
- **S50 (N), Open project….**
  - Button: AdmissionPanel `OPEN_PROJECT_IDLE`, in region.layers. T.
  - Asks for a folder: commands.rs `binding_pick_project_folder` (its doc: the folder a reopen opens). T.
  - The restore clauses: KL 4 On-main, whose comment names `reopenApply` and `handleReopened`. T.
- **S51 (N), the saved assertion and declaration.** KL 10 On-main, which names `Projects::open_project`. T.
- **S52 (N), the store folders and the history case.** KL 62 and KL 71. T.

§7:
- **S53 (C), the Export flow up to the picker.**
  - Export section: contributions.ts "Export".
  - Row scope: PublishPanel.tsx legend "Row scope", radios "Current view" and "Whole dataset"; default `useState("current")`.
  - The button text "Export interactive map…".
  - Native picker: commands.rs `binding_publish_prepare` doc, "Opens the **native** destination picker".
  - All T.
- **S54 (K).** PublishPanel: "Preparing…", the bytes hashed, and Cancel after the picker closes. T.
- **S55 (C), the dialog.** PublishDialog.tsx `outcome_summary` first; "Type the destination's final path component to confirm."; button "Publish". T.
  - The order (picker → hash → dialog) is from publish.rs `prepare_with_progress`. T.
- **S56 (K).** kernel/src/bundle/mod.rs layout (manifest.json, data, viewer/index.html, viewer/app.js); the audit log write. T.
- **S57 (K).**
  - kernel/src/permission/audit/log.rs `resolve_log_path` gives `<data_dir>/spatial-ide/audit/publish.jsonl`; engine/src/app_dirs.rs data dir = LOCALAPPDATA. T.
  - No command-line tool shipped: tauri.conf.json `resources` has none. T.
- **S58 (C), M9 of v0.1.0.** The line's form is still kernel/src/permission/audit/reader.rs `render_pair`. T as of v0.1.0.
  - "a current view and a whole dataset" is dropped as not needed.
- **S59 (C), the filter is not published.**
  - publish.rs `to_query` sends `filter: None` in both arms; `filter_scope_sentence`; `FILTER_SCOPE_SENTENCE`.
  - PublishPanel shows it on filterActive with scope current; PublishDialog's filter_scope alert.
  - KL 8. T.
- **S60 (N), degrees.** kernel/src/publish/mod.rs `preflight_pinless_parts` → GeographicCrsNotPublishable; error.rs Display "…no degrees path…"; KL 21. T.
  - "as EPSG:4326 is" rests on a declared 4326 PROJJSON carrying degree units. T. OGC:CRS84 is not named (see §2a).
- **S61 (N), encoding and session identity.**
  - `preflight_pinless_parts`: encoding other than geoarrow.polygon → GeometryEncodingNotPublishable; session identity → SessionIdentityNotPublishable; KL 32. T.
  - Before the dialog: `prepare_with_progress` calls `preflight_pinless` before the pin and the prompt. T.
- **S62 (C), the ceiling.**
  - `check_reader_ceilings` inside `preflight_pinless_parts`, before the pin. T.
  - Whole dataset only: KL 5, and ceilings.rs `predicted_features` as KL 5 describes it. T.
  - 2000000: renderer/bundle-viewer/ceilings.json. T.
  - Names the alternative: error.rs ReaderCeilingExceeded "Instead, {alternative}"; ceilings.rs `VIEWPORT_BBOX_ALTERNATIVE`. T.
- **S63 (N), one attribute column.** KL 59. T.
- **S64 (K), carries the ruling's `viewer/index.html` point.** renderer/bundle-viewer/scripts/serve-bundle.mjs prints `serving … at http://127.0.0.1:${port}/viewer/index.html`. T.
- **S65 (K).** tauri.conf.json `resources` has no scripts. T.

§8:
- **S66 (C), the three notices.**
  - In-app: App.tsx activity.notices = NoticesPanel, disclosure "▸ Notices"; contributions.ts "Notices"; Ctrl+J. T.
  - NOTICE.txt beside the exe, the same bytes as the in-app text: tauri.conf.json `resources` ../src/generated/NOTICE.txt → NOTICE.txt, and NoticesPanel shows ../generated/NOTICE.txt. T.
  - The viewer's notice says so: bundle-viewer/dist/* → bundle-viewer/; renderer/bundle-viewer/build.mjs writes dist/NOTICE.txt; notice.mjs `viewerOnlyHeaderLines` states its scope. T.
  - IOGP and AGPL §6(d): notice.mjs. T.
  - "three files" becomes "three places": the disclosure is not a file.
- **S67 (C), M3 of v0.1.0.** As QUICKSTART at the branch reports it. T as of v0.1.0.
- **S68, S69 (K).**

Removed without a successor:
- "Each refusal is typed and names what is missing."
- The M4 values sentence.
- The L7/L8 sentence.
- The M7 sentence.
- The 13b sentence.
- The M14 clause.
- "An edit re-renders what is already resident; nothing round-trips through the kernel." This is untrue: KL 4 On-main says committed style edits go to the kernel's session record.
- The M6/M11 sentence.
- The "style held in memory only" sentence.
- The RowFilterNotRecordable refusal paragraph.
- The M10 sentence and its quote.
- The M11 sentence.

## 2a. Clauses not written (15), each with what would settle it

1. The readout survives a zoom-out and returns at each camera change (L7/L8). Settled by a v0.2.0 operator sitting.
2. M4's summary values for the walkthrough fixture. Settled by reading the fixture's `geo` metadata (`geometry_types`), or by a v0.2.0 sitting.
3. M7's counts, 17752 and 19100. The words changed, so this needs a v0.2.0 sitting.
4. Zoom to layer fits the filtered features (M14). KL 61 says it frames what the map has held. Settled by reading `layer.zoomToLayer`'s handler against a filter, or by a sitting.
5. A bundle renders with the same fill, opacity and outline (M6/M11). Settled by a v0.2.0 sitting.
6. M10's 3,300,000-row refusal on the packaged build. That fixture may now be refused earlier, at the encoding step of `preflight_pinless_parts`. Settled by reading the fixture's `geometry_types`.
7. "Each refusal is typed and names what is missing." Settled by a sweep of every refusal Display.
8. The readout sits at the bottom left of the map (KL 52 says so). Settled by reading the shell's CSS.
9. Where the status bar sits on screen (an audit gap). Settled by reading the CSS for `.status-bar`.
10. "No destination folder was created" on a ceiling refusal (KL 5 says so). Settled by reading what the native save dialog creates.
11. ADV-34's sentence that v0.2.0's installer is built from the same installer settings. That comparison is the custodian's, under ADV-35 item 7.
12. The condition that produced M15's sentence on v0.1.0. Settled by a v0.2.0 sitting.
13. "An edit re-renders what is already resident." Settled by reading the style transition path.
14. OGC:CRS84 is refused at export as degrees. Settled by reading how the degrees check finds the unit for a format-default CRS with no definition in the file.
15. "replaced, never blanked." Settled by reading the HoverReadoutView state machine across a zoom-out.

## 3. Quotes (44)

App text quoted in italics or code, or as a bold label; "no mark" means the branch's string carries none.

| # | Text | Symbol | Mark on the branch |
|---|------|--------|--------------------|
| 1 | Spatial IDE | tauri.conf.json window title | no mark |
| 2 | Pick a pinned definition | CrsAssertionForm.tsx legend | no mark |
| 3 | Or paste a definition | CrsAssertionForm.tsx legend | no mark |
| 4 | crs:format-default | geoparquet.rs `CrsProvenance::FormatDefault` | code |
| 5 | axis:format-override | geoparquet.rs `AxisProvenance::FormatOverride` | code |
| 6 | engine.crs_undeclared | skp.rs code mapping | code |
| 7 | engine.format_default_contradicted | skp.rs code mapping | code |
| 8 | engine.identity_unusable | skp.rs code mapping | code |
| 9 | Source, Layer | contributions.ts `LAYER_SECTIONS`, `INSPECTOR_TABS` | no mark |
| 10 | CRS, Identity, Row count | DescribeSummary.tsx rows | no mark |
| 11 | [P6 placeholder] Geometry (encoding chosen by the engine) | DescribeSummary.tsx | mark carried |
| 12 | Zoom to layer | regionParts.tsx `LayersRow` | no mark |
| 13 | Layers | contributions.ts | no mark |
| 14 | id <value> | HoverReadoutView.tsx idLine template | no mark |
| 15 | Features here are below pick resolution — zoom in to inspect them. | `HOVER_BELOW_RESOLUTION_TEXT` | no mark |
| 16 | Navigate, Select; keys N, S | ToolSwitch.tsx; actionRegistry.ts | no mark |
| 17 | Feature | contributions.ts `INSPECTOR_TABS` | no mark |
| 18 | [P6 placeholder] Table | contributions.ts `ACTIVITY_TABS` | mark carried |
| 19 | Filtered / Selected / Selected, ignoring filter | tableScope.ts | no mark |
| 20 | Showing all features in view. <N> features loaded, including any outside the view. | `residencyStatusText` | no mark |
| 21 | Showing <N> features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail. | `residencyStatusText` | no mark |
| 22 | Filling has finished for this view — some areas were not loaded; pan or zoom to load them. | `SETTLED_PARTIAL_WITHIN_BUDGET_TEXT` | no mark |
| 23 | Filter, Console | contributions.ts | no mark |
| 24 | e.g. zone = 'residential' | FilterPanel.tsx placeholder | no mark |
| 25 | Apply, Clear | FilterPanel.tsx | no mark |
| 26 | Applied: | FilterPanel.tsx | no mark |
| 27 | Ctrl+K, Ctrl+J, /filter, /save | actionRegistry.ts `ACTIONS`, `shortcutLabel` | no mark |
| 28 | Style, ▸ Style, Fill colour, Fill opacity, Outline colour, Outline width, Reset to default | contributions.ts; StylePanel.tsx | no mark |
| 29 | [P6 placeholder] Colour by | StylePanel.tsx | mark carried |
| 30 | [P6 placeholder] Other | Legend.tsx `LEGEND_OTHER_LABEL` | mark carried |
| 31 | Save project | actionRegistry.ts `project.save` | no mark |
| 32 | Open GeoParquet… | AdmissionPanel.tsx | no mark |
| 33 | Open project… | AdmissionPanel.tsx `OPEN_PROJECT_IDLE` | no mark |
| 34 | Choose the project folder | commands.rs `PROJECT_FOLDER_PICKER_TITLE` | no mark |
| 35 | project.spatial | kernel project/mod.rs `PROJECT_FILE_NAME` | code |
| 36 | Export, Row scope, Current view, Whole dataset | contributions.ts; PublishPanel.tsx | no mark |
| 37 | Export interactive map… | PublishPanel.tsx | no mark |
| 38 | Preparing…, Cancel | PublishPanel.tsx | no mark |
| 39 | Publish; the confirm instruction (paraphrased on the page, not quoted) | PublishDialog.tsx | no mark |
| 40 | This export uses the map extent, not your filter. It can include features your filter hides. | `FILTER_SCOPE_SENTENCE` (src-tauri publish.rs; src/publish/types.ts) | no mark |
| 41 | The audit line's shape (its values are M9's, from v0.1.0) | audit/reader.rs `render_pair` | n/a |
| 42 | http://127.0.0.1:8732/viewer/index.html | serve-bundle.mjs print line | n/a |
| 43 | ▸ Notices, Notices | NoticesPanel.tsx; contributions.ts | no mark |
| 44 | MAX_FEATURES 2000000 | renderer/bundle-viewer/ceilings.json | n/a |

## 4. Audit Part 3, findings 1 to 9: where each is corrected

1. Filtered publish said to be refused: §7, S59. The refusal paragraph is removed.
2. Style said to be in memory only and reset on reopen: §5, S47, and §6, S48 and S50.
3. "No colour by attribute": §5, S46.
4. EPSG:4326 said to be refused: §2, S19.
5. No `crs` said to be refused: §2, S18. The cases still refused are in S20.
6. "Polygons only": §2, S23. The export limit is in §7, S61.
7. No usable `id` said to be refused: §2, S25 to S28.
8. "Publish…": §7, S53, now "Export interactive map…". The heading "Publish" stays, under the ruling's keep-headings order.
9. Entry 13b: §3. The sentence is removed, and every cite is an item the tip carries: 2, 3, 4, 5, 6, 7, 8, 10, 14, 21, 31, 32, 45, 46, 52, 54, 58, 59, 60, 62, 65, 67, 71.

The audit's unreached points:
- Install: §1.
- Notices: §8.
- Summary values: dropped (§2a, item 2).
- Status line position: not written (§2a, item 9).

## 5. Count and commit

158 lines. Read at 35552a3c.

## Files read

At the record checkout:
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-35-the-quickstart-for-v0-2-0-drafted-by-the-architect-against-the-branch-tip.md (whole).
- state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-34-the-readme-on-release-v0-2-three-sections-and-three-spans-and-what-comes-next-on-main.md (the install item).
- state/consults/2026-12-05-platform-audit-release-v0-2.md (Part 3).
- state/consults/2026-12-17-v0-2-docs-only-piece-what-is-still-so-at-the-branch-tip-architect-reading.md (whole; leads only).

At the branch:
- Top level: QUICKSTART.md (whole); KNOWN-LIMITATIONS.md (items 2 to 12 whole; the other item heads by Grep); governance/RELEASE-0.1.md (amendments 14, 15, 17, 18).
- frontends/shell/src-tauri: tauri.conf.json; src/commands.rs; src/publish.rs.
- frontends/shell/src:
  - layout/StudioLayout.tsx, layout/layoutState.ts, layout/actionRegistry.ts, layout/contributions.ts, layout/regionParts.tsx;
  - App.tsx;
  - admission/AdmissionPanel.tsx, admission/CrsAssertionForm.tsx, admission/DescribeSummary.tsx;
  - canvas/HoverReadoutView.tsx;
  - residency/residencyStatus.ts, residency/candidateArmSession.ts;
  - filter/FilterPanel.tsx, filter/ClauseCards.tsx;
  - command/CommandBar.tsx;
  - console/recorder.ts, ConsolePanel;
  - style/StylePanel.tsx, style/styleConstants.ts, style/Legend.tsx;
  - feature/ToolSwitch.tsx;
  - table/tableScope.ts;
  - publish/PublishPanel.tsx, publish/PublishDialog.tsx, publish/types.ts;
  - notices/NoticesPanel.tsx;
  - project/saveProject.ts, project/reopenNotices.ts;
  - adapterWs.ts.
- engine/src: geoparquet.rs, geoarrow.rs, dataset.rs, crs-catalog.json, app_dirs.rs.
- kernel/src:
  - publish/mod.rs, publish/error.rs, publish/ceilings.rs, publish/viewer_assets.rs;
  - bundle/mod.rs;
  - project/mod.rs, project/file.rs, project/store.rs (by Grep);
  - permission/audit/log.rs, permission/audit/reader.rs;
  - skp.rs.
- renderer/bundle-viewer: ceilings.json, scripts/serve-bundle.mjs, build.mjs, notice.mjs.

## Paths needed and not given

- frontends/shell/MANUAL-WALKTHROUGH.md (Part M itself). I read the M rows through the branch QUICKSTART and RELEASE-0.1's amendments, not the walkthrough.
- The walkthrough's result logs that S5 names.
- docs/adr for ADR-026, which I did not reopen.
- The shell's CSS, for §2a items 8 and 9.

## Departures

- **D1.** "Kept byte for byte" is measured with the original's line breaks joined by single spaces. The page is rewrapped, so the raw bytes differ at line ends.
- **D2.** S7 writes the v0.2.0 file name, as ruling item 2 orders. At 35552a3c tauri.conf.json `version` is "0.1.0", so the clause is untrue at the tip until the version-fields node lands. Ruling item 3 says such a clause is not written. The advisor rules which order holds.
- **D3.** ADV-34's sentence on "the same installer settings" is left out: ADV-35 does not list it, and its comparison is the custodian's.
- **D4.** "the application itself makes none" (S13) holds for network access off the machine. The app does open a loopback WebSocket (commands.rs). The advisor may want "no access off this machine".
- **D5. Lead, not cited.** KL 73 says the app "offers no re-link", but project/reopenNotices.ts `RELINK_CHOICE` "Choose the data file…" exists at the tip. KL 73 is a finding for the KNOWN-LIMITATIONS piece, not this page.
- **D6.** Both commits are taken from the brief. I had no shell to confirm HEAD.
- **D7.** KNOWN-LIMITATIONS.md at the tip is still titled for v0.1.0, and item 14 still names the 0.1.0 file. The page cites both by number only. This is a finding for the version-fields and limits nodes.
- **D8.** The audit's "where the status line sits" is not answered. The page says "status bar" only.

REPORT PATH: state/drafts/2026-12-17-v0-2-docs-only-piece-quickstart-for-v0-2-0-architect-draft.md

No call was refused.
