**A lead, not gate evidence:** by the human's message before block (vi), item 2, these reports are filed as consults when they are there, and no merge, gate or build waits for them; by the advisor's ruling ADV-2026-12-06-09, item 1, each is a lead.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed under the human's message (`state/directives/2026-12-06-the-humans-message-before-block-vi-the-builds-and-fixtures-six-more-platform-runs-and-lab-leads.md`, item 2) and ADV-2026-12-06-09, item 1 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`); a reading and not Authority. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts and paths, with every line the screen flagged read; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-06/DRAFTS-V0-2-DOCUMENTS-2026-12-06.md` (73635 bytes, sha256 5096369baca9e2b1f683ec99ddc0a82f0d2cf20e4218a7102ef25ac5831dc59b; modified 2026-12-06T01:22:07Z), named in that folder's INDEX.md (2866 bytes, sha256 c9d08a588b1b567018fbbfea967705fef9bf448d9c94873c707dad1fb5f7c19f) as run 3: session sesn_01KY3aeKLgpAHutCaQVeDgoV, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 12.54, 1396 s active, ended on end_turn. Main was at 4c949646 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte. It is inputs only (the human's message, item 2): no word of it is the human's, and the release notes and pages stay the human's. The advisor reads it before wording the docs-only piece (ADV-2026-12-06-09, item 1); until then no brief names it or carries a line of it. Its 209 rooted path:line cites all hold on main by my script's count, by line bounds; what they point to on main may differ from the commits it read.*

---

# Drafts: the v0.2 documents, 2026-12-06 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE-READ in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 4c949646 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01KY3aeKLgpAHutCaQVeDgoV) through the platform API at 2026-12-06T00:34Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$12.54 of a US$18.00 limit, 1396 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 3). The report below the rule: 72581 bytes, sha256 585033358e09fb3e5b193a4a456a87703977f122bc560ea7664c30e7b0df72cf. It is a reading and a lead, not a gate and not a ruling.

---

Checked out: `7402b64564ca9476664f7871716588335261aaa5` (the head of `origin/release/v0.2`, which is also its merge-base with `main` at `4c949646`).

# v0.2 document drafts: report

The five drafts are below and in `/mnt/session/outputs/`. Nothing was built or run: every finding comes from reading the code at 7402b645, and is confirmed by reading unless marked suspected. I decided nothing; the points that need the maintainers are listed first.

## What the maintainers need to know first

**The audit's nine statements are all untrue of the branch, but three only in part.**
- "EPSG:4326 is refused" is untrue only for files of GeoParquet 1.0.0 or 1.1.0. Other versions, and a latitude-first CRS you assert yourself, are still refused (`engine/src/geoparquet.rs:531-551`, `engine/src/dataset.rs:419-429` @ 7402b645).
- "A file with no CRS is refused" is untrue only for an absent `crs` key in those two versions. An explicit `null`, and an absent key in any other version, are still refused (`engine/src/geoparquet.rs:555-582` @ 7402b645).
- "A file with no usable `id` is refused" is untrue only when there is no `id` column. An `id` column that cannot serve is still refused (`engine/src/dataset.rs:1984-2011`, `:2076-2098` @ 7402b645).
- "Everything after item 16" is not exact: items 29, 42 and 44 stand above the heading at `KNOWN-LIMITATIONS.md:231` @ 7402b645.

**What the audit missed** (each is a row in the tables below):
- **Export is narrower than open.** A file in degrees (every EPSG:4326 file), a MultiPolygon, point or line file, and a file with no `id` column all open but are refused at export (`kernel/src/publish/mod.rs:507-520` @ 7402b645). The old QUICKSTART never had to say this.
- **"Never applies a default"** (`QUICKSTART.md:35`) is untrue: the app applies OGC:CRS84 for an absent `crs` key.
- **"Nothing round-trips through the kernel"** (`QUICKSTART.md:89`) is untrue: committed style changes go to the session record, and Colour by reads features.
- **The hover readout no longer "clears and comes back"** while zooming; it keeps the id with " · confirming…".
- **Locations changed.** Zoom to layer is on the Layers row, the status line is in the status bar, Notices is a tab of the Activity region, the filter panel is in the Inspector, and the summary has new rows and labels.
- **The opening's "No line here states a speed, a duration or a rate"** stops being true at the cut: item 30 states "at most 30 seconds" (`KNOWN-LIMITATIONS.md:378-379` @ 7402b645).
- **Version fields:** three lock-file lines follow the three fields the audit named.
- **README:** "First five minutes" still says a file needs "a declared CRS … and an identity column" (`README.md:90-92`).

**Decisions that are yours, which the drafts leave as `[to fill at the release: …]` or flag:**
1. **No walkthrough of a v0.2 installer exists.** Part M was run on the v0.1.0 installer, and the result logs of Parts P to AD are blank (`frontends/shell/MANUAL-WALKTHROUGH.md:881`, `:1497-1499` … `:2040-2042` @ 7402b645). Every "Part M saw…" sentence now says "on the v0.1.0 installer".
2. **The version string and the installer's file name.** A build of 7402b645 would be named `Spatial IDE_0.1.0_x64-setup.exe`.
3. **Whether the installer is signed.** The drafts do not say.
4. **The `[P6 placeholder]` mark.** The app shows it on many newer labels (198 source lines). The QUICKSTART draft quotes labels as the app shows them, mark included. `governance/DECISIONS-PENDING.md:287` @ 7402b645 holds this open (OPEN-2).
5. **The two faults you named are not recorded in the repository.** I found no record of the 2026-12-05 run on the branch or on `main`. For the OneDrive refusal, the code path is confirmed; that the download is what triggers it is suspected. Item 68's fix is on `main` (pull request 358) and not on the release branch.

**Two stale spots outside the five deliverables:**
- Walkthrough row M6 still says there is no colour by attribute control (`frontends/shell/MANUAL-WALKTHROUGH.md:886` @ 7402b645).
- Two Parts are both named "P" (`:1463`, `:1622`).

**Gaps:**
- I did not re-read every KNOWN-LIMITATIONS item against the code, only those the drafts lean on.
- The filter-card behaviour and the resize, first-fill and close-window lines in the release-notes inputs rest on the file's items and the walkthrough Parts, not on a full read of the code.
- The WebView2 download sentence rests on the packaging tool's default, which is not in this repository (suspected).
- README sections outside app behaviour were not checked.

---

## 1. FILE: `QUICKSTART.v0.2.draft.md`

```markdown
# Quickstart — Spatial IDE v0.2, your first five minutes with a GeoParquet

*Windows only in this release. Every sentence here can be checked against a file in the repository; where the app shows you text, it is quoted as the app shows it, the mark `[P6 placeholder]` included where the app shows one. What the application does is written from its code. No walkthrough of an installed v0.2 build is recorded yet: where a row of `frontends/shell/MANUAL-WALKTHROUGH.md` Part M is cited, it was run on the v0.1.0 installer, and the sentence says so.*

## 1. Install

Download the installer from the v0.2 release — `Spatial IDE_<version>_x64-setup.exe`, which GitHub's release page lists with the space as a dot — and run it. [to fill at the release: the file name; it follows the build's version field] It installs for the current user only, into `%LOCALAPPDATA%\Spatial IDE`, and needs no administrator rights: the installer is built in `currentUser` mode. Part M installed the v0.1.0 installer that way on a clean Windows account (M1), and that app opened with the title **Spatial IDE**, no console and no crash dialog (M2). [to fill at the release: whether this installer is code-signed; the build configuration names no signing certificate, and v0.1.0's installer was not signed (`KNOWN-LIMITATIONS.md`, entry 14)] Compare the file's SHA-256 with the release page's before you run it, and read that as a fact about the build rather than as any assurance about it. If the Microsoft WebView2 runtime is missing, the setup program downloads Microsoft's bootstrapper for it — the only network access in the install; the application itself makes none. That branch was not exercised in Part M: the runtime was already present on the machine the walkthrough ran on.

## 2. What your file needs

Spatial IDE opens **GeoParquet** files, one file at a time, and refuses, with a typed message, anything it cannot handle honestly. A folder of Parquet parts is refused by name (`KNOWN-LIMITATIONS.md`, entry 20). Three things will meet most first-time users:

- **A coordinate reference system the app can establish.** A file whose `geo` metadata declares a CRS with an easting-first or longitude-first axis order opens in that CRS. In a file of GeoParquet version 1.0.0 or 1.1.0, a declared CRS that puts latitude first — **EPSG:4326**, what most public GeoParquet declares — opens too: the coordinates are taken in the order the format lays down, longitude first, the summary records that as `axis:format-override`, and no coordinate is transformed. In a file of those two versions with **no** `crs` key, the app applies the format's own default, OGC:CRS84, and records it as `crs:format-default`; if the open-time check then finds coordinates outside ±180/±90, the file is refused with the code `engine.format_default_contradicted`. A file whose `crs` key is present and `null` is refused with the code `engine.crs_undeclared`. After either refusal the app offers to let you **assert** a CRS — a form with *"Pick a pinned definition"* (the catalog, which holds **EPSG:2056**, CH1903+ / LV95, and **EPSG:3857**, WGS 84 / Pseudo-Mercator) or *"Or paste a definition"* (a full PROJJSON document, verbatim). A file of any other GeoParquet version gets neither rule: with no `crs` key it is refused as `engine.crs_undeclared`, and with a latitude-first CRS as `engine.axis_order_unsupported`; a latitude-first CRS that you assert yourself is refused in every version (ADR-015 §5; `KNOWN-LIMITATIONS.md`, entry 2). The app never guesses a CRS and never fetches a definition from the network (ADR-026), and it reprojects nothing (`KNOWN-LIMITATIONS.md`, entry 11). A file in degrees opens and draws, but cannot be published (section 6).
- **Geometry the app reads.** The geometry must be WKB-encoded, and its declared types must be Polygon, MultiPolygon, Point, LineString or MultiLineString, of one kind per column: polygons, points or lines. Any other declared type, and a mix of kinds, is refused when the file is opened (`KNOWN-LIMITATIONS.md`, entry 31). Separately, the `geo` metadata must carry a `covering.bbox`: without one the file may open, but the view cannot be queried, and that is refused too. Each refusal is typed and names what is missing.
- **An identity column, or none.** Every feature needs a per-row identity; by default the app uses an integer column named `id` and scans it for uniqueness when the file is opened. [depends on the folder-name fix] If the file has an `id` column that cannot serve — the wrong type, a negative value or a repeated value — the app refuses with `engine.identity_unusable` and lets you declare which column carries identity. If the file has no `id` column at all, it opens: its features are identified for that session only, by their position in the file, the summary says so in a **Session identity** row, no declaration form is offered, and such a file cannot be published (section 6). Composite and non-integer keys are not supported (`KNOWN-LIMITATIONS.md`, entry 3).

A folder named `<column>=<value>` on the file's path adds no column and replaces no value: the file's columns read what the file holds. [depends on the folder-name fix]

If the file passes, a summary of what was admitted appears in the Inspector's **Source** section — **CRS**, **[P6 placeholder] Geometry (encoding chosen by the engine)**, **[P6 placeholder] Geometry types declared by the file**, **Identity**, **Row count**, **Extent**, **Schema**, **License** and **CRS provenance** — and the map fits the first data that arrives (`KNOWN-LIMITATIONS.md`, entry 61). For the walkthrough's own EPSG:2056 fixture, Part A's A3 expects these lines: **CRS** `EPSG:2056 — file, axis order easting,northing`; the geometry line, the column and the encoding the map is fed, `geometry (geoarrow.polygon)`; **Identity** `file:id — verified-at-open-full-file`; **Row count** `100000 (identity-uniqueness-scan-full-file)`; and no refusal panel. Part M read the CRS, Identity and Row count lines on the v0.1.0 installer (M4). A **Zoom to layer** button appears on the file's row in the Layers region.

## 3. Look at it

Pan and zoom. Hover a feature and the readout at the bottom left of the map reads `id <value>`, followed, when the pick carries them, by the coordinates of the feature's first vertex, `@ (x, y)`; it shows none of the feature's attributes (`KNOWN-LIMITATIONS.md`, entry 52). Zoom out until the features the map holds average under 9 pixels on screen and it is replaced, never blanked, by *"Features here are below pick resolution — zoom in to inspect them."* (entry 60). When the camera changes with the pointer held still, the readout keeps the id and adds the marker *" · confirming…"* until the feature under the pointer has been picked again. Click a feature with the **Navigate** tool and the Inspector's **Feature** tab lists its attribute values, for at most 32 columns (entry 58). [depends on the folder-name fix]

A status line in the status bar says what is drawn. Within the render budget it reads *"Showing all `<N>` features in view"*; past it, *"Showing `<N>` features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."* Part M read both on the v0.1.0 installer at M7 — `Showing all 17752 features in view` after **Zoom to layer**, then `Showing 19100 features — the farthest areas…` on zooming out, with no refusal banner anywhere. A third sentence, *"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*, means filling stopped with part of the view not loaded (M15, on the v0.1.0 installer), and a fourth, *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."*, means part of it failed to load. These are declared limits, not glitches (`KNOWN-LIMITATIONS.md`, entries 7 and 56).

When the app sees that the file has changed on disk while it is open, it ends the session: the map is cleared and a block above it says so, and opening the file again starts a new one (`KNOWN-LIMITATIONS.md`, entries 19 and 23).

## 4. Filter in SQL

In the Inspector's **Layer** tab, the **Filter** section holds the filter panel. Type a predicate over your file's columns (the field's own hint reads `e.g. zone = 'residential'`), then **Apply**. [depends on the folder-name fix] The map becomes the result set; the **Console** tab of the Activity region lists the requests the app sent for it. A predicate that cannot be admitted is refused with a message naming why; **Clear** returns to the whole file. The panel echoes an applied predicate on an `Applied:` line, and **Zoom to layer** then frames what the map has held since the Apply (`KNOWN-LIMITATIONS.md`, entry 61). Part M applied `id < 100` on the v0.1.0 installer: the panel echoed it on an `Applied:` line, the canvas redrew to the matching subset, and **Zoom to layer** fitted the filtered features — on the first click and on every click after it (M5, M14).

The filter also shows as a card under the panel, and a condition added with `/filter` in the command bar (Ctrl+K) is another card you can switch on and off (`KNOWN-LIMITATIONS.md`, entries 45 and 46). Opening a file, the same one or another, clears the filter and its cards. If you change the filter while the previous data load is finishing, the new view can stay partly unfilled until you pan or zoom, and the status line can still say that all features in view are shown (entry 68).

## 5. Style

The Inspector's **Style** tab has two parts. Under the **▸ Style** disclosure, styling is **by literal**: **Fill colour**, **Fill opacity**, **Outline colour** and **Outline width** for the layer, and a **Reset to default** button. Below it, **[P6 placeholder] Colour by** colours the fill by the values of one column: choose a column, click **[P6 placeholder] Apply**, and a legend lists the categories; **[P6 placeholder] One colour** goes back to the fill colour. [depends on the folder-name fix] The categories are taken from at most the first 1,000 features that pass the filter, at most 12 values become categories, a feature with no value draws as **[P6 placeholder] No value** and every other feature as **[P6 placeholder] Other** (ADR-023; `KNOWN-LIMITATIONS.md`, entry 65). A change to the four controls redraws what the map already holds and asks for no data; applying Colour by reads features first. Each change you commit is written to a session record on this machine, which a normal close removes (entry 43). Part M styled the v0.1.0 installer by literal (M6), and the bundle it then published rendered in the browser with the same fill, opacity and outline (M11). Opening a file, the same one or another, keeps the four values and ends Colour by (entry 4), and **Save project** writes the style to the project file (section 7).

## 6. Publish

In the Inspector's **Layer** tab, open **▸ Export**. Choose the **Row scope** — **Current view**, which is selected by default, or **Whole dataset** — click **Export interactive map…**, name the destination in the native Save dialog, read the approval dialog — it states in one sentence what will be written and where, and names the columns published — type the destination's final path component and click **Publish**. While the source file is being hashed the panel says **Preparing…**, shows the bytes hashed so far, and offers **Cancel**. The app then writes a folder holding the data partitions, a self-contained viewer page and a manifest, and records the operation in an audit log. That log is per-user — `%LOCALAPPDATA%\spatial-ide\audit\publish.jsonl` — and is read with `publish-bundle --audit-show`, which needs a development checkout because the installer ships no command-line tool. Part M read it after two publishes from the v0.1.0 installer, a current view and a whole dataset; each is one plain line, of this shape (M9, as the operator's own run printed it): `2026-09-13 12:24 — publish to C:/Users/Public/spatial-ide-fixtures/100k-happy-path — APPROVED via shell dialog and SUCCEEDED (84 rows, 1 partition)`.

A row filter is never published. With a filter applied, the export still goes through, and it carries the current view or the whole file unfiltered: rows you filtered out of the map are in the bundle. With **Current view** chosen, the Export section and the approval dialog both say so — *"[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing publishes the viewport extent, not your filter"* — and with **Whole dataset** chosen neither shows it (ADR-017; `KNOWN-LIMITATIONS.md`, entry 8). A selection is not used either.

What can be published is narrower than what can be opened. Each of these is refused by name, before anything is hashed or written: a file in degrees, which includes every EPSG:4326 file and every file opened under the OGC:CRS84 default (`KNOWN-LIMITATIONS.md`, entry 21); a file the app reads under any encoding but `geoarrow.polygon`, which includes MultiPolygon, point and line files and a polygon file whose `geometry_types` is empty or absent (entry 32); and a file that opened with session-only identity (section 2). With Colour by applied, the bundle carries that one column and no other attribute; with one colour it carries none (entry 59). [depends on the folder-name fix] A publish is also refused when the bundle would contain text shaped like a local path, your login name, this computer's name or a credential word (entry 47).

If the app predicts that a whole-file publish would exceed the bundled viewer's `MAX_FEATURES`, it refuses **before** hashing or writing anything, and names the alternative (`KNOWN-LIMITATIONS.md`, entries 5 and 6). Part M saw that on the v0.1.0 installer with a 3,300,000-row source (M10): *"refused: this publish is predicted to exceed the bundled viewer's declared ceiling MAX_FEATURES — limit 2000000, predicted 3300000 — before any bytes were written (ADR-025: refuse, typed, at preflight; reopens when a second reader exists). Instead, publish the current-viewport bbox instead of the whole file (the viewer's ceilings apply to what a bundle carries, not to what the source dataset holds)"* — the approval dialog never opened and no destination folder was created. A **Current view** publish is not predicted this way: it is refused only if its own rows exceed the ceiling, while they are being written, after the approval (entry 5).

To look at a published bundle, serve its folder over HTTP from a checkout of `renderer/bundle-viewer`: `node scripts/serve-bundle.mjs "<the destination you chose>" 8732`, then open the printed `http://127.0.0.1:8732/viewer/index.html`. The packaged application does not ship that server script. Part M loaded a bundle from the v0.1.0 installer that way and saw the style it had set in the app (M11).

## 7. Where things are

**Save project**, in the Layers region while a file is open, writes one file, `project.spatial`, into a folder you choose; it records the data file, the filter and its cards, the style and the view. **Open project…** opens such a folder again and applies them (`KNOWN-LIMITATIONS.md`, entries 4, 10 and 62).

Notices — licences, the EPSG/IOGP data acknowledgement, the AGPL §6(d) corresponding-source URL — are in three places the installer puts on your machine: the **▸ Notices** disclosure in the Activity region's **Notices** tab (Ctrl+J opens the region), `NOTICE.txt` beside the installed executable (the same bytes as the in-app text), and `bundle-viewer\NOTICE.txt` in the install directory, which is the published viewer's own notice and says so. All three were opened on the v0.1.0 installer at Part M M3. Limits: `KNOWN-LIMITATIONS.md`. Everything else: `README.md`.
```

### Sentences changed in QUICKSTART (also saved as `QUICKSTART.v0.2.changes.md`)

Old text is `QUICKSTART.md:<line> @ 7402b645`. Every cite in the last column is @ 7402b645 unless another commit is named. Each row was confirmed by reading the cited lines unless it says "suspected".

| # | Old sentence (line) | New sentence | Support |
|---|---|---|---|
| 1 | Title: "Spatial IDE v0.1.0" (:1) | "Spatial IDE v0.2" | The task names the release v0.2; the plan's node calls it v0.2.0 (`governance/PLAN.yaml:6549-6550`). The string is the maintainer's. |
| 2 | "What the installed application does is written from the operator's own walkthrough of this build — … Part M … and from nothing else." (:4-6) | "What the application does is written from its code. No walkthrough of an installed v0.2 build is recorded yet: …" | Part M's first row installs `Spatial IDE_0.1.0_x64-setup.exe` (`frontends/shell/MANUAL-WALKTHROUGH.md:881`); the result logs of Parts P to AD are blank (same file `:1497-1499` … `:2040-2042`). |
| 3 | "Download the installer from the v0.1.0 release — … `Spatial.IDE_0.1.0_x64-setup.exe` …" (:10) | "… from the v0.2 release — `Spatial IDE_<version>_x64-setup.exe` … [to fill at the release …]" | The name is product name plus version (`governance/RELEASE-DAY-CHECKLIST.md:20`); the fields read `Spatial IDE` and `0.1.0` (`frontends/shell/src-tauri/tauri.conf.json:3-4`), so a build of 7402b645 would carry the v0.1.0 name. |
| 4 | "… needs no administrator rights — Part M installed it that way …" (:11-13) | "… needs no administrator rights: the installer is built in `currentUser` mode. Part M installed the v0.1.0 installer that way …" | `frontends/shell/src-tauri/tauri.conf.json:37`; `frontends/shell/MANUAL-WALKTHROUGH.md:881-882`. |
| 5 | "The installer is **not code-signed** (Authenticode: `NotSigned`) …" (:13-16) | "[to fill at the release: whether this installer is code-signed; …]" | `NotSigned` is a fact about the v0.1.0 file (`KNOWN-LIMITATIONS.md:166-171`). The bundle block names no certificate (`frontends/shell/src-tauri/tauri.conf.json:25-45`). Whether v0.2 is signed is not decided in any file I read. |
| 6 | "Two requirements will meet most first-time users:" (:23-24) | "… one file at a time … A folder of Parquet parts is refused by name … Three things will meet most first-time users:" | `engine/src/dataset.rs:327-329`; `KNOWN-LIMITATIONS.md:280-285`. |
| 7 | "The file's `geo` metadata must declare a CRS, and that declaration must establish an easting-first axis order." (:26-27) | "A file whose `geo` metadata declares a CRS with an easting-first or longitude-first axis order opens in that CRS." | `engine/src/geoparquet.rs:521-530`; `engine/src/dataset.rs:425-429`. |
| 8 | "A file declaring **EPSG:4326** … is refused at admission …" (:29-32) | "In a file of GeoParquet version 1.0.0 or 1.1.0, a declared CRS that puts latitude first — **EPSG:4326** … — opens too: … `axis:format-override` …" and "A file of any other GeoParquet version gets neither rule … a latitude-first CRS that you assert yourself is refused in every version" | `engine/src/geoparquet.rs:37`, `:114`, `:531-551`; `engine/src/dataset.rs:419-429`; `engine/src/error.rs:327-331`. The audit's "EPSG:4326 is refused" is untrue only for the two pinned versions. |
| 9 | "A file that declares **no** CRS at all is refused with the code `engine.crs_undeclared` …" (:32-35) | "In a file of those two versions with **no** `crs` key, the app applies the format's own default, OGC:CRS84 … `engine.format_default_contradicted`. A file whose `crs` key is present and `null` is refused with the code `engine.crs_undeclared`. After either refusal the app offers to let you **assert** a CRS …" | `engine/src/geoparquet.rs:44`, `:95`, `:444`, `:555-582`; `engine/src/dataset.rs:401-407`, `:1346`; `frontends/shell/src/admission/AdmissionPanel.tsx:31-36`; `frontends/shell/src/admission/CrsAssertionForm.tsx:70`, `:99`. Still refused: an explicit `null`, and an absent key in any other version. |
| 10 | "The two definitions the app itself carries — what it can offer you when a file declares nothing — are …" (:27-29) | "(the catalog, which holds **EPSG:2056** … and **EPSG:3857** …)" | `engine/src/crs-catalog.json:3-5`, `:16-18`. |
| 11 | "It never guesses, never applies a default, and never fetches a definition from the network (ADR-026)." (:35-36) | "The app never guesses a CRS and never fetches a definition from the network (ADR-026), and it reprojects nothing …" | "never applies a default" is untrue of the branch: `engine/src/geoparquet.rs:556-571` applies OGC:CRS84. Not on the audit's list. `KNOWN-LIMITATIONS.md:139-143`. |
| 12 | "Admission also needs WKB-encoded polygon geometry." (:36-37) | "The geometry must be WKB-encoded, and its declared types must be Polygon, MultiPolygon, Point, LineString or MultiLineString, of one kind per column …" | `engine/src/dataset.rs:362-372`; `engine/src/geoarrow.rs:192-219`; `KNOWN-LIMITATIONS.md:395-396`. |
| 13 | "… by default the app looks for an integer column named `id`. If none is usable it refuses with `engine.identity_unusable` … not supported in v0.1.0 …" (:40-43) | "… If the file has an `id` column that cannot serve … refuses … If the file has no `id` column at all, it opens: … **Session identity** row, no declaration form is offered, and such a file cannot be published …" [depends on the folder-name fix] | `engine/src/envelope.rs:30`; `engine/src/dataset.rs:1984-2011`, `:2028`, `:2076-2098`; `frontends/shell/src/admission/AdmissionPanel.tsx:34`; `frontends/shell/src/admission/DescribeSummary.tsx:65-70`; `kernel/src/publish/mod.rs:518-520`; `frontends/shell/MANUAL-WALKTHROUGH.md:189-190`. Without the fix a file under a folder named `id=7` is refused as `engine.identity_unusable` (`KNOWN-LIMITATIONS.md:233 @ 4c949646`). |
| 14 | (new) | "A folder named `<column>=<value>` on the file's path adds no column and replaces no value …" [depends on the folder-name fix] | True only with the fix: `engine/src/dataset.rs:1957-1958 @ 3debf439`. At 7402b645 no read under `engine/src` or `kernel/src` sets `hive_partitioning` (searched; none found). The untried cases are listed in `KNOWN-LIMITATIONS.md:237 @ 4c949646`. |
| 15 | "… you see a summary of what was admitted — **CRS**, **Geometry** (column and encoding), **Identity**, **Row count** — and the canvas fits the data." (:45-46) | "… a summary … appears in the Inspector's **Source** section — **CRS**, **[P6 placeholder] Geometry (encoding chosen by the engine)**, **[P6 placeholder] Geometry types declared by the file**, **Identity**, **Row count**, **Extent**, **Schema**, **License** and **CRS provenance** — and the map fits the first data that arrives …" | `frontends/shell/src/App.tsx:2237`; `frontends/shell/src/layout/contributions.ts:35`; `frontends/shell/src/admission/DescribeSummary.tsx:29-63`; `KNOWN-LIMITATIONS.md:506-507`. Not on the audit's list. |
| 16 | "Part M opened the walkthrough's own EPSG:2056 fixture on the packaged build and read that summary (M4; …): … then Extent, Schema and License lines, and no refusal panel." (:46-51) | "For the walkthrough's own EPSG:2056 fixture, Part A's A3 expects these lines: … Part M read the CRS, Identity and Row count lines on the v0.1.0 installer (M4)." | `frontends/shell/MANUAL-WALKTHROUGH.md:162`, `:884`; `frontends/shell/src/admission/describeSummaryText.ts:27`, `:38`. The geometry line's label changed after v0.1.0, so the sentence no longer says Part M read it under that label. |
| 17 | "A **Zoom to layer** button appears at the top right of the canvas." (:51-52) | "… appears on the file's row in the Layers region." | `frontends/shell/src/layout/regionParts.tsx:177-185`; `frontends/shell/src/layout/StudioLayout.tsx:375`. Not on the audit's list. |
| 18 | "Hover a feature and the readout reads `id <value>`; zoom out past the point where features are smaller than the pick can resolve …" (:56-58) | "… the readout at the bottom left of the map reads `id <value>`, followed, when the pick carries them, by the coordinates of the feature's first vertex … Zoom out until the features the map holds average under 9 pixels on screen …" | `frontends/shell/src/canvas/HoverReadoutView.tsx:34-36`, `:44`; `frontends/shell/src/canvas/pick.ts:11-14`, `:145-146`; `frontends/shell/src/styles.css:551-554`; `frontends/shell/src/canvas/pickResolution.ts:81`; `KNOWN-LIMITATIONS.md:469-470`, `:502-503`. |
| 19 | "The readout survives a zoom-out with the pointer held still, and it clears and comes back at each camera change while you are zooming (… L7 and L8)." (:58-60) | "When the camera changes with the pointer held still, the readout keeps the id and adds the marker *" · confirming…"* until the feature under the pointer has been picked again." | `frontends/shell/src/canvas/pickResolution.ts:261-280`; `frontends/shell/src/canvas/HoverReadoutView.tsx:28`, `:93-99`. Not on the audit's list. |
| 20 | (new) | "Click a feature with the **Navigate** tool and the Inspector's **Feature** tab lists its attribute values, for at most 32 columns (entry 58)." [depends on the folder-name fix] | `frontends/shell/src/App.tsx:2599-2619`; `frontends/shell/src/feature/FeatureTab.tsx:69-74`; `frontends/shell/src/attributes/projection.ts:8`; `KNOWN-LIMITATIONS.md:494-495`. |
| 21 | "A status line above the canvas says what is drawn." (:62) | "A status line in the status bar says what is drawn." | `frontends/shell/src/App.tsx:2539-2545`; `frontends/shell/src/layout/StudioLayout.tsx:456-460`. Not on the audit's list. |
| 22 | "Part M read both on the packaged build at M7 …" (:64-66) | "Part M read both on the v0.1.0 installer at M7 …" | The two sentences are unchanged in code: `frontends/shell/src/residency/residencyStatus.ts:487`, `:492`. |
| 23 | "A third sentence … means filling stopped with part of the view not loaded (M15)." (:66-68) | "… (M15, on the v0.1.0 installer), and a fourth, *"Filling has finished for this view, but part of this view failed to load; pan or zoom to retry."*, means part of it failed to load." | `frontends/shell/src/residency/residencyStatus.ts:430`, `:442-443`. |
| 24 | "These are declared limits of v0.1.0, not glitches (… entry 7)." (:68-69) | "These are declared limits, not glitches (… entries 7 and 56)." | `KNOWN-LIMITATIONS.md:105-111`, `:486-487`. |
| 25 | "Far past "Zoom to layer" a further declared limit applies — tiles already drawn may vanish while still on screen (… entry 13b)." (:69-71) | (removed) | The file has no item 13b: item 13 at `KNOWN-LIMITATIONS.md:154` is followed by item 14 at `:166`. Commit 6944622f removed it when pull request 45 landed; tiles in view are kept: `frontends/shell/src/canvas/tileResidentSet.ts:450-460`. |
| 26 | (new) | "When the app sees that the file has changed on disk while it is open, it ends the session: …" | `kernel/src/skp.rs:1198`; `frontends/shell/src/App.tsx:2469-2473`; `frontends/shell/src/canvas/HoverReadoutView.tsx:40-41`; `KNOWN-LIMITATIONS.md:261-264`, `:317-321`. |
| 27 | "Open the filter panel and type a predicate over your file's columns … the action console shows the exact request the app sent for it." (:75-77) | "In the Inspector's **Layer** tab, the **Filter** section holds the filter panel. Type a predicate over your file's columns … [depends on the folder-name fix] … the **Console** tab of the Activity region lists the requests the app sent for it." | `frontends/shell/src/App.tsx:2244-2259`, `:2657`; `frontends/shell/src/layout/contributions.ts:36`, `:41`; `frontends/shell/src/filter/FilterPanel.tsx:109-116`; `KNOWN-LIMITATIONS.md:525-526`. Without the fix a filter that names a column a folder also names is applied to the folder's value (by the code, not tried: `KNOWN-LIMITATIONS.md:233 @ 4c949646`). |
| 28 | "Part M applied `id < 100` on the packaged build: …" (:78-81) | "The panel echoes an applied predicate on an `Applied:` line, and **Zoom to layer** then frames what the map has held since the Apply (… entry 61). Part M applied `id < 100` on the v0.1.0 installer: …" | `frontends/shell/src/filter/FilterPanel.tsx:127`; `KNOWN-LIMITATIONS.md:506-507`; `frontends/shell/MANUAL-WALKTHROUGH.md:885`, `:894`. |
| 29 | (new) | "The filter also shows as a card … Opening a file … clears the filter and its cards. If you change the filter while the previous data load is finishing, the new view can stay partly unfilled …" | `frontends/shell/src/App.tsx:2332`; `frontends/shell/src/layout/actionRegistry.ts:80`, `:83`; `frontends/shell/src/workspace/workspaceState.ts:153-158`; `KNOWN-LIMITATIONS.md:446-447`, `:450-451`, `:529-530`. The card behaviour rests on the file's item 45; I read the card code only as far as `frontends/shell/src/workspace/filterClauses.ts:31-40`. |
| 30 | "Styling in v0.1.0 is **by literal**: … There is no "colour by attribute" in the shell yet — that is a named limit (ADR-023; … entry 4)." (:85-88) | "The Inspector's **Style** tab has two parts. Under the **▸ Style** disclosure, styling is **by literal** … Below it, **[P6 placeholder] Colour by** … at most the first 1,000 features … at most 12 values … (ADR-023; … entry 65)." [depends on the folder-name fix] | `frontends/shell/src/App.tsx:2595`; `frontends/shell/src/style/StylePanel.tsx:93`, `:195-214`, `:249`, `:253-307`, `:316-342`; `frontends/shell/src/style/Legend.tsx:8-9`; `frontends/shell/src/style/styleConstants.ts:10`; `frontends/shell/src/table/tableConstants.ts:13`; `KNOWN-LIMITATIONS.md:517-518`. |
| 31 | "An edit re-renders what is already resident; nothing round-trips through the kernel." (:88-89) | "A change to the four controls redraws what the map already holds and asks for no data; applying Colour by reads features first. Each change you commit is written to a session record on this machine, which a normal close removes (entry 43)." | `frontends/shell/src/style/StylePanel.tsx:32-34`, `:82-85`, `:198`; `frontends/shell/src/App.tsx:875`, `:2124-2127`; `KNOWN-LIMITATIONS.md:442`. "Nothing round-trips through the kernel" is untrue of the branch and not on the audit's list. |
| 32 | "Part M styled the packaged build this way (M6), and the bundle it then published rendered …" (:89-91) | "Part M styled the v0.1.0 installer by literal (M6), and the bundle it then published rendered …" | `frontends/shell/MANUAL-WALKTHROUGH.md:886`, `:891`. |
| 33 | "The style is held in memory only — it is not written to any project file, and reopening the dataset starts from the default." (:91-92) | "Opening a file, the same one or another, keeps the four values and ends Colour by (entry 4), and **Save project** writes the style to the project file (section 7)." | `frontends/shell/src/workspace/workspaceState.ts:153-155`; `frontends/shell/src/project/saveProject.ts:82-89`; `KNOWN-LIMITATIONS.md:76-77` (the file's own correction: "starts from the default" was wrong for v0.1.0 too). |
| 34 | "Choose **Publish…**, pick a destination folder with the native picker, read the approval dialog — … — and type the destination's final path component to confirm." (:96-98) | "In the Inspector's **Layer** tab, open **▸ Export**. Choose the **Row scope** — **Current view**, which is selected by default, or **Whole dataset** — click **Export interactive map…**, name the destination in the native Save dialog, read the approval dialog — …, and names the columns published — type the destination's final path component and click **Publish**." | `frontends/shell/src/publish/PublishPanel.tsx:381`, `:600`, `:666-686`, `:703`; `frontends/shell/src-tauri/src/commands.rs:413-418`; `frontends/shell/src/publish/PublishDialog.tsx:244`, `:265`, `:284`, `:309`; `frontends/shell/src-tauri/src/publish.rs:322-330`, `:342-354`. The dialog's own button is still **Publish**. |
| 35 | "Part M read it after two publishes from the packaged app …" (:103-106) | "Part M read it after two publishes from the v0.1.0 installer …" | Path and line shape unchanged in code: `kernel/src/permission/audit/log.rs:365`; `kernel/src/permission/audit/reader.rs:311`; no command-line tool among the installer's resources: `frontends/shell/src-tauri/tauri.conf.json:40-44`. |
| 36 | "With a row filter applied, publishing is refused by name instead: … Clear the filter and publish the whole file, or publish the viewport bbox instead." (:108-112) | "A row filter is never published. With a filter applied, the export still goes through, and it carries the current view or the whole file unfiltered … A selection is not used either." | `frontends/shell/src-tauri/src/publish.rs:78-80`, `:107-127`, `:134-138`; `frontends/shell/src/publish/PublishPanel.tsx:44`, `:693-695`; `frontends/shell/src/publish/PublishDialog.tsx:267-271`; `KNOWN-LIMITATIONS.md:114-115` (wrong for v0.1.0 too, by the file's own correction). |
| 37 | (new) | "What can be published is narrower than what can be opened. … (entry 21) … (entry 32) … session-only identity … (entry 59). [depends on the folder-name fix] … (entry 47)." | `kernel/src/publish/mod.rs:507-520`; `kernel/src/publish/error.rs:186-194`, `:419-427`, `:430-434`, `:436-441`, `:443-448`; `KNOWN-LIMITATIONS.md:296-303`, `:399-400`, `:454-461`, `:498-499`. Needed because sections 2 and 5 now say that such files open. |
| 38 | "If the app predicts the bundle would exceed the bundled viewer's declared ceilings, it refuses **before** hashing or writing anything … Part M saw that on the packaged build …" (:114-121) | "If the app predicts that a whole-file publish would exceed the bundled viewer's `MAX_FEATURES`, it refuses … Part M saw that on the v0.1.0 installer … A **Current view** publish is not predicted this way: …" | `kernel/src/publish/error.rs:453-459`; `renderer/bundle-viewer/ceilings.json:2`; `KNOWN-LIMITATIONS.md:83-95`, `:98-102` (only `MAX_FEATURES` is predicted, and only for the whole file). |
| 39 | "Part M loaded a bundle that way and saw the style it had set in the app (M11)." (:126) | "Part M loaded a bundle from the v0.1.0 installer that way …" | `renderer/bundle-viewer/scripts/serve-bundle.mjs:67-69`; `frontends/shell/MANUAL-WALKTHROUGH.md:891`. |
| 40 | "… are in three files the installer puts on your machine, all three opened at Part M M3: the **▸ Notices** disclosure at the bottom of the window, …" (:130-134) | "… are in three places the installer puts on your machine: the **▸ Notices** disclosure in the Activity region's **Notices** tab (Ctrl+J opens the region), … All three were opened on the v0.1.0 installer at Part M M3." | `frontends/shell/src/layout/contributions.ts:42`; `frontends/shell/src/App.tsx:2663`; `frontends/shell/src/notices/NoticesPanel.tsx:17`, `:26`, `:42`; `frontends/shell/src/layout/actionRegistry.ts:74`; `frontends/shell/src-tauri/tauri.conf.json:41-43`; `renderer/bundle-viewer/build.mjs:48`; `frontends/shell/MANUAL-WALKTHROUGH.md:883`. |
| 41 | (new) | "**Save project**, in the Layers region while a file is open, writes one file, `project.spatial` … **Open project…** opens such a folder again and applies them (… entries 4, 10 and 62)." | `frontends/shell/src/App.tsx:2223-2227`; `frontends/shell/src/layout/actionRegistry.ts:85`, `:90`; `frontends/shell/src/admission/AdmissionPanel.tsx:306`, `:488-490`; `kernel/src/project/mod.rs:60`; `frontends/shell/src/project/saveProject.ts:82-89`; `KNOWN-LIMITATIONS.md:80`, `:137`, `:510-511`. |

Unchanged and re-checked:
- The WebView2 sentences (:16-19). `tauri.conf.json` sets no install mode for it, and the download is the packaging tool's default, which is not in this repository: suspected, not confirmed here.
- The `covering.bbox` sentence (:37-39; `engine/src/dataset.rs:747`).
- The audit-log path (:101; `kernel/src/permission/audit/log.rs:365`).
- The serve command (:123-125).

---

## 2. FILE: `README.v0.2.draft.md`

The sections "What this repository is", "License" and "Contributing" do not say what the app does and are not in this draft.

```markdown
## What works today

What works today is what the last release does: v0.2, a packaged build of the project's Prototype hero slice, for Windows x64. In the installed application you can:

- open a GeoParquet file of polygons, points or lines and see its features on the map, with a summary of the file. A file in EPSG:4326, or a file of GeoParquet 1.0.0 or 1.1.0 with no `crs` key, opens in degrees, and a file with no `id` column opens with identities that last for the session only;
- filter the map with a SQL condition, such as `id < 100`, on its own or as cards you switch on and off, and use **Zoom to layer** to fit the map to what it has loaded since the filter was applied;
- style the features with a fill colour and opacity and an outline colour and width, the same for every feature, or colour them by the values of one column, with a legend; [depends on the folder-name fix]
- hover a feature to read its `id`, and click it to read its attribute values; select features, and list features in a table; [depends on the folder-name fix]
- save the filter, the style and the view as a project in a folder, and open it again;
- publish the whole file, or an area of the map, as a static interactive bundle, after a dialog in which you type the destination folder's name to confirm. Only a file that declares Polygon as its one geometry type, is not in degrees and has an identity column can be published. The filter is not published: a bundle cannot record one. The bundle is a folder holding the data, a viewer page and a manifest; with a colour by column it carries that one column; it opens in a browser, with your style, once the folder is served over HTTP, and the application does not serve it.

[to fill at the release: the record of the operator's run of each of these on the installed v0.2 application, and where its verdicts are kept. None is recorded at 7402b645.] `main` is ahead of v0.2, and no behaviour on this page is claimed for it.

That is the whole claim. Every limit is declared by name in [`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md); please read it before forming an expectation — in particular, v0.2 reprojects nothing and holds one file at a time; the two coordinate reference systems it carries, for a file that declares none, are EPSG:2056 and EPSG:3857; a file in degrees, a point, line or MultiPolygon file and a file with no identity column can be opened but not published; a colour by column takes its categories from at most the first 1,000 features; and it runs on Windows only.

## Install

Windows, x64. Download `Spatial IDE_<version>_x64-setup.exe` (GitHub's release page lists the name with the space as a dot) from the v0.2 release, compare its SHA-256 with the one the release page states, and run it. [to fill at the release: the file name; it follows the build's version field] It installs for the current user only, into `%LOCALAPPDATA%\Spatial IDE`, and asks for no administrator rights: the installer is built in `currentUser` mode. Part M installed the v0.1.0 installer that way on a clean Windows account (M1), and that window opened with the title **Spatial IDE**, no console and no crash dialog (M2).

[to fill at the release: whether this installer is code-signed; the build configuration names no signing certificate, and v0.1.0's installer was not signed ([`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md), entry 14).] If the Microsoft WebView2 runtime is absent, the setup program downloads Microsoft's bootstrapper for it — the only network access in the install; the application itself makes none. That branch was not exercised in Part M: the runtime was already present on the machine the walkthrough ran on.

## First five minutes

[`QUICKSTART.md`](QUICKSTART.md): what your GeoParquet needs (a coordinate reference system the app can establish, a geometry type it reads, and an identity column or none), what the app says when it refuses a file, and the slice end to end.

## Local-first

No network access without an explicit grant (`docs/09_Security_and_Privacy.md`). The app binds one loopback socket for its own data plane, admits only its own window's origin, and fetches nothing at runtime — the coordinate reference systems it knows are pinned in the tree. The installed build carries its own notices: the **▸ Notices** disclosure in the window and the `NOTICE.txt` beside the executable are the same bytes, and a third notice ships in the installed `bundle-viewer\` folder. Between them they enumerate the viewer's npm packages, the packaged frontend's own, the Rust crates statically linked into the binary, and the third-party works inside DuckDB's amalgamated source tree, with the EPSG/IOGP acknowledgement and the AGPL §6(d) corresponding-source route (ADR-030); Part M opened all three on the v0.1.0 installer (M3). The window's origin is pinned and the app says so in its session log — the expected origin and an `origin-self-check ok` line naming the same one; Part M read both in all three build modes of v0.1.0 (M12) — and a build pointed at any other origin refuses to start, with a native "Spatial IDE could not start" dialog rather than a silent load (M13, on a v0.1.0 build).
```

### Sentences changed in README (also saved as `README.v0.2.changes.md`)

Old text is `README.md:<line> @ 7402b645`. Every cite in the last column is @ 7402b645 unless another commit is named; each row was confirmed by reading the cited lines.

| # | Old sentence (line) | New sentence | Support |
|---|---|---|---|
| 1 | "… what the last release does: v0.1.0, the first packaged build …" (:14-15) | "… v0.2, a packaged build …" | The version string is the maintainer's (`governance/PLAN.yaml:6549-6550` says v0.2.0). "first" dropped; no ordinal is put in its place. |
| 2 | "open a GeoParquet file and see its features on the map, with a summary of the file (verified with a file in EPSG:2056);" (:17-18) | "open a GeoParquet file of polygons, points or lines … A file in EPSG:4326, or a file of GeoParquet 1.0.0 or 1.1.0 with no `crs` key, opens in degrees, and a file with no `id` column opens with identities that last for the session only;" | `engine/src/geoarrow.rs:192-219`; `engine/src/geoparquet.rs:37`, `:531-540`, `:556-571`; `engine/src/dataset.rs:1984-2011`. "verified with a file in EPSG:2056" was a statement about the v0.1.0 run and is dropped. |
| 3 | "filter the map with a SQL condition, such as `id < 100`, and use **Zoom to layer** to fit the map to the features that match;" (:19-20) | "… on its own or as cards you switch on and off, and use **Zoom to layer** to fit the map to what it has loaded since the filter was applied;" | `frontends/shell/src/App.tsx:2332`; `frontends/shell/src/workspace/filterClauses.ts:31-40`; `KNOWN-LIMITATIONS.md:506-507` (Zoom to layer frames what the map has held, not every match). |
| 4 | "style the features with a fill colour and opacity and an outline colour and width, the same for every feature;" (:21-22) | "…, the same for every feature, or colour them by the values of one column, with a legend;" [depends on the folder-name fix] | `frontends/shell/src/style/StylePanel.tsx:195-214`, `:316-342`. |
| 5 | "hover a feature to read its `id`;" (:23) | "hover a feature to read its `id`, and click it to read its attribute values; select features, and list features in a table;" [depends on the folder-name fix] | `frontends/shell/src/App.tsx:2599-2619`, `:2665-2680`; `frontends/shell/src/layout/actionRegistry.ts:76-79`; `frontends/shell/src/table/tableScope.ts:16-18`. |
| 6 | (new bullet) | "save the filter, the style and the view as a project in a folder, and open it again;" | `frontends/shell/src/project/saveProject.ts:82-89`; `frontends/shell/src/admission/AdmissionPanel.tsx:488-490`; `kernel/src/project/mod.rs:60`. |
| 7 | "publish the whole file, or an area of the map, … The filter is not published: a bundle cannot record one. …" (:24-28) | adds "Only a file that declares Polygon as its one geometry type, is not in degrees and has an identity column can be published." and "with a colour by column it carries that one column" | `kernel/src/publish/mod.rs:507-520`; `kernel/src/publish/error.rs:419-441`; `frontends/shell/src-tauri/src/publish.rs:322-330`; `KNOWN-LIMITATIONS.md:296-303`, `:399-400`, `:498-499`. The filter sentence was already true and is kept (`frontends/shell/src-tauri/src/publish.rs:107-127`). |
| 8 | "The operator ran each of these on the installed application. The verdicts … `governance/RELEASE-0.1.md`, Amendments 15, 16 and 18 … `main` is ahead of v0.1.0 …" (:30-34) | "[to fill at the release: …] `main` is ahead of v0.2, and no behaviour on this page is claimed for it." | No run of an installed v0.2 build is recorded: `frontends/shell/MANUAL-WALKTHROUGH.md:881` (Part M's installer is 0.1.0), `:1497-1499` … `:2040-2042` (blank logs). `main` at 4c949646 is 30 first-parent merges ahead of 7402b645. |
| 9 | "… in particular, v0.1.0 carries two pinned coordinate reference systems, EPSG:2056 and EPSG:3857, and refuses any file whose declared CRS puts latitude first (…); it reads polygons only, styles by literal only, and runs on Windows only." (:36-41) | "… v0.2 reprojects nothing and holds one file at a time; the two coordinate reference systems it carries, for a file that declares none, are EPSG:2056 and EPSG:3857; a file in degrees, a point, line or MultiPolygon file and a file with no identity column can be opened but not published; a colour by column takes its categories from at most the first 1,000 features; and it runs on Windows only." | `KNOWN-LIMITATIONS.md:139-143`, `:137`, `:517-518`; `engine/src/crs-catalog.json:3-5`, `:16-18`; `kernel/src/publish/mod.rs:507-520`; `frontends/shell/src-tauri/tauri.conf.json:27`. Three of the old four limits are untrue of the branch. |
| 10 | "Download `Spatial IDE_0.1.0_x64-setup.exe` (…) from the v0.1.0 release …" (:74) | "Download `Spatial IDE_<version>_x64-setup.exe` (…) from the v0.2 release … [to fill at the release …]" | `frontends/shell/src-tauri/tauri.conf.json:3-4`; `governance/RELEASE-DAY-CHECKLIST.md:20`. |
| 11 | "… asks for no administrator rights — Part M installed it that way …" (:75-78) | "…: the installer is built in `currentUser` mode. Part M installed the v0.1.0 installer that way …" | `frontends/shell/src-tauri/tauri.conf.json:37`; `frontends/shell/MANUAL-WALKTHROUGH.md:881-882`. |
| 12 | "The installer is **not code-signed** (Authenticode: `NotSigned`) … the published SHA-256 is the only check this release offers (… entry 14)." (:80-83) | "[to fill at the release: whether this installer is code-signed; …]" | `KNOWN-LIMITATIONS.md:166-171` (a fact about the v0.1.0 file); `frontends/shell/src-tauri/tauri.conf.json:25-45` (no certificate named). |
| 13 | "… what your GeoParquet needs (a declared CRS whose definition establishes an easting-first axis order, and an identity column) …" (:90-92) | "… (a coordinate reference system the app can establish, a geometry type it reads, and an identity column or none) …" | `engine/src/geoparquet.rs:508-585`; `engine/src/geoarrow.rs:192-219`; `engine/src/dataset.rs:1984-2011`. Not on the audit's list. |
| 14 | "… Part M opened all three on the packaged build (M3). … in all three build modes (M12) … (M13)." (:104-107) | "… on the v0.1.0 installer (M3). … Part M read both in all three build modes of v0.1.0 (M12) … (M13, on a v0.1.0 build)." | `frontends/shell/MANUAL-WALKTHROUGH.md:883`, `:892-893`. The other Local-first sentences were re-checked and kept: `protocol/data-plane/src/server.rs:287-291` (loopback), `frontends/shell/src-tauri/capabilities/default.json:6-10` (no network permission), `frontends/shell/src/notices/NoticesPanel.tsx:17` and `frontends/shell/src-tauri/tauri.conf.json:43` (same file). |

---

## 3. FILE: `KNOWN-LIMITATIONS.v0.2.opening.draft.md`

Cites are `KNOWN-LIMITATIONS.md:<line> @ 7402b645` unless another file or commit is named. No item is rewritten.

```markdown
# Known limitations — Spatial IDE v0.2

*What this release does not do, declared rather than discovered. Every line below is true of the artifact that carries the v0.2 tag — the installer built from the release branch — except where a line says it is true of v0.1.0 only. [to fill at the release: who walked the installer through, on which account, and where the sittings are recorded; at 7402b645 no walkthrough of a v0.2 installer is recorded.] Each line carries its source in an HTML comment so it can be checked. No line here states a measured speed, duration or rate: this release makes no performance claim at all (`docs/08_Testing.md`). The waits and counts that lines do state, such as the 30 seconds of item 30, are constants the code declares or counts read in tests.*

[the numbered items and the two unnumbered paragraphs, with no heading between them]

## On main since v0.2 — not in any release yet

*The lines below are true of `main`'s build after the v0.2 tag, not of the v0.2 artifact the header above describes. They move into the next release's list when that release is cut.*

[at the cut, no item of 7402b645 stands under this heading]
```

### Which items now describe a released build

- **Already above the heading at 7402b645** (:14-228): items 1 to 16, 29, 42 and 44, and two unnumbered paragraphs (:185-193 and :228).
- **Under "On main since v0.1.0 — not in any release yet"** (:231-558), and so describing a released build once v0.2 is cut: items 17, 19 to 28, 30 to 38, 40, 41, 43, 45, 46, 47, 51 to 62 and 65 to 75. The file's own rule says they move at the cut (:233-234).
- **Retired numbers in that part:** 18 (:254), 39 (:431) and 64 (:514). Each describes what the app now does and keeps its number "so that references to it still resolve". None was ever true of a release.
- **Numbers the file does not hold:** 48, 49, 50 and 63.
- **Paragraphs that become the description of the release:** those that begin "On `main` (not the v0.1.0 artifact above)" in items 1 (:20), 2 (:60), 3 (:70), 4 (:80), 10 (:137) and 15 (:180), the unnumbered paragraph at :193, and the "On main, fixed by" paragraph of item 42 (:222).

### Items whose own text would have to change at the release

1. **Title and opening** (:1-12). They name v0.1.0, Part M's two builds and `RELEASE-0.1.md` Amendments 15 to 18. None of that is a record of v0.2.
2. **The opening's "No line here states a speed, a duration or a rate"** (:11-12). Item 30 states a wait of "at most 30 seconds" (:378-379, :384). That item joins the release's list at the cut.
3. **Item 1** (:20). The label "Per-platform support levels on `main` (not the v0.1.0 artifact above)" names `main` and v0.1.0.
4. **Item 2** (:34-60).
   - Its title counts "three refusals by name".
   - "Never applies a default" (:39) is untrue of the branch (`engine/src/geoparquet.rs:556-571` @ 7402b645).
   - The two bullets (:43-57) describe refusals that no longer happen for a file of version 1.0.0 or 1.1.0.
   - The `engine.crs_undeclared` message it quotes (:45-47) is not the branch's (`engine/src/error.rs:283-289` @ 7402b645).
   - The paragraph at :60 is the release's behaviour.
5. **Item 3** (:62-70). The label at :70. The paragraph says such an identity "is never saved or published" and does not name the refusal a user meets at export, `publish.session_identity_not_publishable` (`kernel/src/publish/mod.rs:518-520`, `kernel/src/publish/error.rs:296` @ 7402b645).
6. **Item 4** (:72-80). "Styling is by literal only", "no `match` variant", "does not exist in this release's canvas" and "no project file and no saved style" are untrue of the branch (`frontends/shell/src/style/StylePanel.tsx:316-342`, `frontends/shell/src/project/saveProject.ts:82-89` @ 7402b645). The paragraph at :80 is the release's behaviour.
7. **Item 7** (:110-111). "the declared-partial-view contract of v0.1.0" and "not in this release".
8. **Item 9** (:118-123). "Polygons only" and the quoted "this slice reads polygons only" are untrue of the branch (`engine/src/geoarrow.rs:192-219` @ 7402b645); item 31 says so itself (:396).
9. **Item 10** (:129-137). "with no project file" and "There is no project file and no saved style" are untrue of the branch. The paragraph at :137 is the release's behaviour.
10. **Item 14** (:166-171). It names `Spatial IDE_0.1.0_x64-setup.exe` and says "nothing is signed for v0.1.0, and the options are evaluated after the tag". The name follows the version field; whether v0.2 is signed is the maintainer's to state.
11. **Item 15** (:177-180). "what to do about it is an open decision" was overtaken on 2026-09-14, as its own paragraph at :180 says.
12. **The unnumbered paragraph after item 15** (:185-193). Its first part and its correction describe v0.1.0; the part at :193 is the release's behaviour.
13. **Items 16 and 29** (:196-203, :206-215). "Fixed for every bundle published by a build that includes" pull request 53, or 128, "or later": v0.2 is the first release that includes them (both are in `git log --first-parent --merges v0.1.0..7402b645`).
14. **Item 42** (:219-222). Its body describes v0.1.0 and calls the button **Publish…**; "The v0.1.0 build still behaves as described above" (:222) leaves the release unnamed.
15. **The unnumbered paragraph "Found 2026-11-16, true of v0.1.0"** (:228). It does not say whether it is true of the release. Suspected, not confirmed: for the branch, item 56 (:487) and `frontends/shell/src/residency/residencyStatus.ts:452-459` @ 7402b645 say the status bar reports a first load that failed.
16. **The second heading and its paragraph** (:231-234).
17. **Item 31** (:396). "for builds after v0.1.0 (item 9 stays true of the v0.1.0 artifact)".
18. **Item 68** (:529-530). Its last sentence says the fault "has not been seen in the running app". If the fault was met by hand, that sentence is no longer true; I found no record of such a run in the repository, at 7402b645 or on `main` at 4c949646. The fix on `main` (pull request 358, merge 32bbbe95; `KNOWN-LIMITATIONS.md:538 @ 4c949646`) is not on the release branch.
19. **Item 75** (:557-558). It says only that a Cancel during the download of an online-only file "has not been observed". It does not state that the open itself can be refused. The refusal's code and detail exist in the code (`kernel/src/skp.rs:1030-1035`, `:1203-1262` @ 7402b645); the run of 2026-12-05 is not recorded in the repository.
20. **A new item, or a note, for a file in a folder named `<column>=<value>`** [depends on the folder-name fix]. The file at 7402b645 has no such item. With the fix in v0.2 the fault is true of v0.1.0 only, "by reading its code" (`KNOWN-LIMITATIONS.md:232-234 @ 4c949646`). On `main` the item is numbered 85 and its second paragraph is written for `main` (`:237 @ 4c949646`); pull requests 378 and 381 both edit this file.

---

## 4. FILE: `RELEASE-NOTES.v0.2.inputs.md`

Pull request numbers are from `git log --first-parent --merges v0.1.0..7402b645` (308 merges). Cites are @ 7402b645 unless another commit is named. "MW" is `frontends/shell/MANUAL-WALKTHROUGH.md`, "KL" is `KNOWN-LIMITATIONS.md`. The Parts cited from P onward have blank result logs (`MW:1497-1499` to `MW:2040-2042`): they show what the app is expected to do, not a recorded run. No line states a speed: `docs/08_Testing.md:62` ("no numbers, no claim").

### What a user of v0.1.0 gains, the most useful first

1. **Latitude/longitude files open.** A GeoParquet file of version 1.0.0 or 1.1.0 in EPSG:4326, or in another CRS that lists latitude first, now opens. So does one with no CRS entry, which is read as longitude and latitude (OGC:CRS84). It is drawn in degrees and nothing is reprojected.
   - Pull requests 44, 46, 83, 112, 214.
   - Code: `engine/src/geoparquet.rs:508-585`, `engine/src/dataset.rs:400-429`.
   - Parts N (`MW:918`), P (`MW:1463`) and X (`MW:1804`).
2. **Points, lines and MultiPolygons open and draw.** v0.1.0 read polygons only.
   - Pull requests 182, 185, 188.
   - Code: `engine/src/geoarrow.rs:192-219`.
   - Parts S (`MW:1576`), P for points (`MW:1622`) and T (`MW:1680`).
3. **Colour a layer by the values of one column, with a legend.** The exported map keeps the colours and carries that column. [depends on the folder-name fix]
   - Pull requests 134, 327, 314.
   - Code: `frontends/shell/src/style/StylePanel.tsx:195-214`, `:316-342`; `frontends/shell/src-tauri/src/publish.rs:322-330`.
   - Part AC, rows AC3 to AC5 (`MW:1989-1991`).
4. **Click a feature to read its attributes, and list features in a table.** [depends on the folder-name fix]
   - Pull requests 134, 246, 253.
   - Code: `frontends/shell/src/App.tsx:2602-2619`, `:2665-2680`.
   - Part AC, rows AC1, AC2 and AC6 to AC8 (`MW:1987-1994`).
5. **Save your work as a project and open it again.** A project is one file, `project.spatial`, in a folder you choose; it keeps the data file's place, the filter, the style and the view.
   - Pull requests 307, 331, 332, 333, 334, 337, 339, 340, 341, 344, 346; 190 and 222 built the session record and the data reference it rests on.
   - Code: `frontends/shell/src/project/saveProject.ts:82-89`, `frontends/shell/src/admission/AdmissionPanel.tsx:488-490`, `kernel/src/project/mod.rs:60`.
   - Part AD (`MW:2021-2034`).
6. **A file with no `id` column opens.** Its features are identified for the session only, and the summary says so.
   - Pull request 83.
   - Code: `engine/src/dataset.rs:1984-2011`.
   - Part C (`MW:184-190`).
7. **Select features.** A Select tool beside Navigate, with Zoom to selection and Clear selection.
   - Pull requests 212, 217.
   - Code: `frontends/shell/src/layout/actionRegistry.ts:76-79`.
   - Part W (`MW:1821`).
8. **A new window layout.** Layers, Inspector, Activity and a status bar around the map; a command bar (Ctrl+K) with slash commands; filter conditions as cards you switch on and off.
   - Pull requests 195, 218, 233, 234.
   - Code: `frontends/shell/src/layout/contributions.ts:18-44`, `frontends/shell/src/layout/actionRegistry.ts:72-90`.
   - Parts U (`MW:1728`), Z (`MW:1889`) and AB (`MW:1935`).
9. **The app notices when the open file changes.** It ends the session and clears the map instead of drawing data that no longer matches the file; on Windows a watch reports the change while the app is idle.
   - Pull requests 83, 86, 127, 141, 173.
   - Code: `kernel/src/skp.rs:1198`, `frontends/shell/src/App.tsx:2469-2473`.
   - Parts N, rows N6 to N8 (`MW:957-959`), and Q (`MW:1504`).
10. **Export is more careful.**
    - Current view exports the area the map shows when you click (pull request 219; `frontends/shell/src/publish/PublishPanel.tsx:411`; `KL:222`; Part Y, `MW:1864`).
    - With a filter on and Current view chosen, the panel and the dialog say that the filter is not exported (285; `frontends/shell/src/publish/PublishPanel.tsx:693`).
    - An export is refused when the bundle would carry a local path, your login name, this computer's name or a credential word (241, 278; `kernel/src/publish/error.rs:443-448`; `KL:454-461`).
    - Closing the window during an export cancels it (163, 165; `KL:376-379`; Part R, `MW:1543`).
    - Bundles written by this build carry the viewer's fixes for the wheel-zoom anchor (53; `KL:196-203`) and for crafted partition offsets (128; `KL:206-215`).
11. **The map fills more completely.**
    - Tiles in view no longer vanish at a far zoom-out (pull request 45; `frontends/shell/src/canvas/tileResidentSet.ts:450-460`).
    - After the window is resized the uncovered area fills (207; `KL:431`; Part V, `MW:1776`).
    - After an open the view fills without a pan or zoom (335; `KL:514`).
    - A tile refused for want of a connection is asked for again once, and what was not loaded is said in the status bar (59, 330; `frontends/shell/src/streaming/tileViewportStreamManager.ts:317-336`; `frontends/shell/src/residency/residencyStatus.ts:430-459`; `KL:193`).
12. **Hover keeps its answer honest while the map moves.** The readout keeps the id with the mark "confirming…" until the feature has been picked again.
    - Pull requests 64, 79.
    - Code: `frontends/shell/src/canvas/pickResolution.ts:261-280`.
13. **A file in a folder named `<column>=<value>` is read as the file holds it.** [depends on the folder-name fix]
    - In v0.1.0, by reading its code, such a folder replaced that column's values and could refuse the open (`KL:232-234 @ 4c949646`).
    - Built by `main`'s pull requests 377, 378 and 381, which are not in the log above. Code: `engine/src/dataset.rs:1957-1958 @ 3debf439`.
    - What a user loses with it: a folder name no longer adds a column the file does not hold (`KL:237 @ 4c949646`).
    - The app was not run on such a file; the facts come from the engine's tests and the code (same line).

### What to know before relying on it

Six limits from KL:

1. **Much of what now opens cannot be exported.** A file in degrees (every EPSG:4326 file), a MultiPolygon, point or line file, a polygon file whose `geometry_types` is empty or absent, and a file opened without an `id` column are each refused at export. KL items 21 (`KL:296-303`), 32 (`KL:399-400`) and 3 (`KL:70`); `kernel/src/publish/mod.rs:507-520`. Two of these cases published under v0.1.0 (`KL:400`).
2. **A filter is never part of an export.** Rows filtered out of the map are in the bundle. KL item 8 (`KL:114`).
3. **Colour by works from a sample.** Its categories come from at most the first 1,000 features that pass the filter, at most 12 values get a colour, and every other value draws as Other. An exported bundle carries at most that one column. KL items 65 (`KL:517-518`) and 59 (`KL:498-499`).
4. **A wide view is declared partial.** Past the render budget the farthest areas are not drawn and the status bar says so; the automatic fit frames the first data that arrives, not the file's extent. KL items 7 (`KL:105-111`) and 61 (`KL:506-507`).
5. **Nothing is reprojected, and the app holds one file at a time.** Two files in different CRSs cannot be shown together. KL items 11 (`KL:139-143`) and 10 (`KL:129-137`).
6. **Windows only, and the installer's signing is for the maintainer to state.** KL items 1 (`KL:14-17`) and 14 (`KL:166-171`, which describes v0.1.0's unsigned installer).

Two faults the branch has that KL does not yet state:

- **An online-only OneDrive data file is refused at the first try of Open project.** The task reports it as met by hand on 2026-12-05, with the code `engine.source_changed` and the detail "a notification arrived for this source before admission".
  - Confirmed by reading: that code and detail are what an open returns when the source watch records a change between being armed and the file's admission (`kernel/src/skp.rs:1030-1035`, `:1203-1262`). Open project opens its data through that path (`kernel/src/project/mod.rs:826`). The line shown beside such a refusal is "The project was not opened in this window. …" (`frontends/shell/src/project/reopenNotices.ts:100`).
  - Suspected, not confirmed: that the download of the file is what the watch reports.
  - Not in the repository: the run itself. KL item 75 says only that a Cancel during such a download has not been observed (`KL:557-558`), and Part AD's row AD2 expects the open to succeed (`MW:2031`).
  - Whether a second try always opens the project is not something I could check.
- **After a filter change, a wide view can stay partly empty.** KL item 68 states the cause and says the status line can still read that all features in view are shown, until the next pan or zoom (`KL:529-530`).
  - What KL does not yet state is that it has been met in the running app: its last sentence says it "has not been seen in the running app", and I found no record of such a run.
  - A fix exists on `main` (pull request 358, merge 32bbbe95; `KL:538 @ 4c949646`) and is not on the release branch.

Also true of the branch: the app shows the mark `[P6 placeholder]` in front of many of its newer labels and messages. 198 lines of product source outside tests and comments carry it, for example `frontends/shell/src/style/StylePanel.tsx:317`, `frontends/shell/src/layout/StudioLayout.tsx:365` and `frontends/shell/src/admission/DescribeSummary.tsx:36`. Whether a release ships them is an open decision (`governance/DECISIONS-PENDING.md:287`, OPEN-2).

---

## 5. FILE: `VERSION-0.1.0-PLACES.v0.2.md`

All lines are @ 7402b645 and were read. Records under `state/` and `governance/forms/`, and `governance/RELEASE-0.1.md`, are history and are not listed.

**A. Version fields of the product**
- `frontends/shell/package.json:4`
- `frontends/shell/src-tauri/Cargo.toml:13`
- `frontends/shell/src-tauri/tauri.conf.json:4` (the installer's file name follows this field: `governance/RELEASE-DAY-CHECKLIST.md:20`)
- `frontends/shell/package-lock.json:3` and `:9` (the same package, in the lock file)
- `frontends/shell/src-tauri/Cargo.lock:4217` (the same crate, in the lock file)

The audit named the first three. The three lock-file lines follow them.

**B. Documents a user reads that name v0.1.0 as the release**
- `QUICKSTART.md:1`, `:10`, `:43`, `:69`, `:85`
- `README.md:14`, `:34`, `:37`, `:74`; `README.md:31` gives `governance/RELEASE-0.1.md` as the record of the operator's runs
- `KNOWN-LIMITATIONS.md:1`, `:4`, `:20`, `:60`, `:70`, `:80`, `:110`, `:137`, `:167`, `:171`, `:180`, `:193`, `:222`, `:231`, `:233`, `:396`
- Lines `:77`, `:115`, `:134`, `:163`, `:189`, `:196`, `:208`, `:228` and `:400` of that file name v0.1.0 as history and stay true.

**C. Working documents and tools that name v0.1.0 as the current or the only release**
- `CLAUDE.md:8` ("Current focus: the follow-ups after v0.1.0")
- `frontends/shell/MANUAL-WALKTHROUGH.md:881` (row M1 installs `Spatial IDE_0.1.0_x64-setup.exe`) and `:960` (row N9 quotes the heading "On main since v0.1.0 — not in any release yet")
- `governance/RELEASE-DAY-CHECKLIST.md:1`, `:20`, `:21`, `:34`, `:41`, `:42`, `:43`, `:87`, `:88`, `:102` (the checklist is written for the v0.1.0 tag; `governance/README.md:18` describes it so)
- `scripts/plan/README.md:300-302` and `scripts/plan/buildHealth.mjs:200` (v0.1.0 as the repository's only release)

**D. Carries 0.1.0 or v0.1.0, and is not a statement about the current release**
- Shipped notice text that names the v0.1.0 tag as a past event: `renderer/bundle-viewer/notice.mjs:413`; and `DEPENDENCY-LICENSES.md:269`.
- Other crates' own versions: `DEPENDENCY-LICENSES.md:1133` and `:1157`; `frontends/shell/src-tauri/Cargo.lock:5390` and `:5901`.
- Spikes' own version fields, which are not the product's: `spikes/adr-003-crs-rendering/app/package.json:4`, `spikes/adr-003-crs-rendering/app/src-tauri/Cargo.toml:3`, `spikes/adr-003-crs-rendering/app/src-tauri/tauri.conf.json:4`, `spikes/adr-029-g1-scan-progress/Cargo.toml:16`, `spikes/lod-feasibility/rust/Cargo.toml:13`, and their lock files.
- Plan and site records of what v0.1.0 was:
  - `governance/PLAN.yaml:51-69` and the other node texts there
  - `site/index.html` and `site/data/plan.json` (generated from the plan)
  - the tests under `scripts/plan/`
  - `governance/PRECEDENTS.md:257-272`
  - `governance/AUTONOMY.md:65` and `:207`
  - `docs/adr/ADR-028-viewport-bounded-residency-over-budget-contract.md` and `docs/adr/ADR-032-geoparquet-source-declaring-a-non-x-first-axis-order.md:19`
  - `tools/corpus/MANIFEST.json`
  - `engine/compat-corpus/of-record/`
  - `kernel/RESULTS.md:4843`

**E. A version field that does not read 0.1.0 and that a bundle carries**
- A published bundle's manifest records the kernel's version (`kernel/src/publish/mod.rs:1448`), and that field reads `0.0.0` (`kernel/Cargo.toml:3`). A bundle from a v0.2 build would say `0.0.0` there, as a v0.1.0 bundle does, unless that field moves too.

---

Files are in `/mnt/session/outputs/`:
- `QUICKSTART.v0.2.draft.md`
- `QUICKSTART.v0.2.changes.md`
- `README.v0.2.draft.md`
- `README.v0.2.changes.md`
- `KNOWN-LIMITATIONS.v0.2.opening.draft.md`
- `RELEASE-NOTES.v0.2.inputs.md`
- `VERSION-0.1.0-PLACES.v0.2.md`
