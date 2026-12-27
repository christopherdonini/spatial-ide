# Quickstart — Spatial IDE v0.2.0, your first five minutes with a GeoParquet

*This page is cut for v0.2.0, and for Windows only. Each sentence on it was checked against the code
of the release's branch; where the app shows you text, it is quoted as the app shows it, its marks
included. What the page cites from `frontends/shell/MANUAL-WALKTHROUGH.md` Part M was seen on
v0.1.0, and each row is cited as of v0.1.0. The operator's sittings for v0.2.0 are recorded in the
walkthrough's result logs and, word for word, under `state/directives/` on `main`.*

## 1. Install

Windows, x64. Download `Spatial IDE_0.2.0_x64-setup.exe` from the v0.2.0 release; the release page
lists it as `Spatial.IDE_0.2.0_x64-setup.exe`, because GitHub shows the space in a file name as a
dot. Compare its SHA-256 with the one the release page states, then run it. It installs for the
current user only. Part M installed v0.1.0 that way on a clean Windows account: into
`%LOCALAPPDATA%\Spatial IDE`, with no administrator rights asked (M1); the window then opened with
the title **Spatial IDE**, no console and no crash dialog (M2). The installer is **not
code-signed**, so Windows may say the publisher is unrecognised. That is a fact about this build,
not a statement that the file is safe; the published SHA-256 is the only check this release offers
([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md), item 14). If the Microsoft WebView2 runtime is missing, the setup program
downloads Microsoft's bootstrapper for it — the only network access in the install; the application
itself makes none beyond this machine. That branch was not exercised in Part M: the runtime was
already present on the machine the walkthrough ran on.

## 2. What your file needs

Spatial IDE opens **GeoParquet** files and refuses, with a typed message, anything it cannot handle
honestly.
There are exceptions: some files are read or filtered wrongly with no message
([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md), among them items 104, 105, 119 and 120).
Two requirements will meet most first-time users:

- **A coordinate reference system the app admits.** In a file that declares GeoParquet version
  1.0.0 or 1.1.0, `geo` metadata with no `crs` key opens as OGC:CRS84, the format's own rule, and
  the summary records it as `crs:format-default`. In such a file, a declared CRS that puts latitude
  or northing first — **EPSG:4326** included, what most public GeoParquet declares — opens with the
  coordinate order the format lays down, recorded as `axis:format-override`; no coordinate is
  transformed ([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md), item 2). Still refused: a `crs` key that is present and
  `null`; either case in a file of another GeoParquet version; a latitude-first or northing-first
  CRS that you assert yourself; and a file with no `crs` key whose coordinates cannot be longitude
  and latitude. When a file declares no CRS the app can use (codes `engine.crs_undeclared` and
  `engine.format_default_contradicted`), it offers to let you **assert** one — a panel with *"Pick a
  pinned definition"* (the catalog) and *"Or paste a definition"* (a full PROJJSON document,
  verbatim). The catalog holds the two definitions the app itself carries, **EPSG:2056**
  (CH1903+ / LV95) and **EPSG:3857** (WGS 84 / Pseudo-Mercator), and the app never fetches a
  definition from the network (ADR-026). Admission also needs WKB-encoded geometry whose declared
  types are Polygon, MultiPolygon, Point, LineString or MultiLineString, without mixing polygons,
  points and lines ([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md), item 31). Separately, the `geo` metadata must carry a
  `covering.bbox`: without one the file may open, but the view cannot be queried, and that is
  refused too.
- **An identity column that can serve, or no `id` column at all.** By default the app looks for an
  integer column named `id`. A file with no `id` column (unless it has a column of its own named
  `file_row_number`, in capitals or not, item 106) opens, its features identified for this
  session only by their position in the file, and the summary says so; that identity is never saved,
  a dataset opened with it cannot be exported, and the app offers no way to declare an identity
  column for it ([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md), item 3). An `id` column that cannot serve is refused with
  `engine.identity_unusable`, and the app lets you declare which column carries identity. Composite
  and non-integer keys are not supported.

If the file opens, the **Source** section of the Inspector's **Layer** tab shows a summary of what
was admitted, in rows that include **CRS**, *"[P6 placeholder] Geometry (encoding chosen by the
engine)"*, **Identity**, **Row count**, Extent, Schema and License, and the map fits itself to the
first features that arrive. A **Zoom to layer** button appears on the file's row in the **Layers**
region.

## 3. Look at it

Pan and zoom. Hover a feature and the readout reads `id <value>`, and may add after `@` the
coordinates of its first vertex; it shows none of the feature's attributes ([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md),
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
([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md), item 7). There are faults as well, and this is one you can meet here: an
area that the render budget has cut short can stay unfilled after you zoom in, for as long as any
of it is in view (item 117, which also says what can fill it).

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
draw as *"[P6 placeholder] Other"* ([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md), items 4 and 65). Opening another file
keeps the style and ends Colour by; **Save project** writes the style, Colour by included (section 6).

## 6. Save and open again

**Save project** — a button in the **Layers** region once a file is open, or `/save` in the command
bar — writes the filter, its cards, the style and the view to a file named `project.spatial` in a
folder you choose. After **Open GeoParquet…**, the first save asks for the folder (*"Choose the
project folder"*); later saves, and saves of a project opened with **Open project…**, do not. **Open
project…**, in the same region, asks for a project folder and opens its data again: it applies the
filter and its cards as saved, the style where this version can read it, Colour by only when the
data still offers its column, and the view when the data is in the space it was saved in, and a line
says so when the style, Colour by or the view is not restored ([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md), item 4). A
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
([`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md), item 8).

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
[`KNOWN-LIMITATIONS.md`](../../blob/v0.2.0/KNOWN-LIMITATIONS.md). Everything else: `README.md`.
