# Front page record

This file says how the claims of the repository's front page (`README.md`) were checked, and keeps what left that page when it was rewritten for v0.2.0.

## The front page of v0.2.0

Before it was entered, the front page of v0.2.0 was read clause by clause against the release and against `main` by the project's reviewer, on 2026-12-27. The report is `state/consults/2026-12-27-the-approved-readme-read-against-v0-2-0-and-main-reviewer.md`. It found five clauses that did not hold, and they were corrected before the page was entered. It also lists the clauses that reading could not settle; the sentences in the first person are among them, since they are the author's own account. What was and was not checked for the release itself is on the [v0.2.0 release page](../../../releases/tag/v0.2.0).

## The front page as it stood for v0.1.0

What follows is the front page as it stood on `main` until 2026-12-27, from its first line to the line before its License section, which the new page carries unchanged. It is kept as a record and is not brought up to date: it names v0.1.0 as the current release, which it no longer is. Its links to other files, and the one to its License section, were pointed one folder up so that they lead where they led. Nothing else was changed.

# Spatial IDE

A desktop application for spatial data that stays on your machine: open a GeoParquet file, filter it
in SQL, style it, and publish it as a static interactive bundle for the browser.

**Current release: v0.1.0**, a prototype for Windows x64. v0.2.0 is being prepared and has no date.

[Install](#install) · [Quick start](../QUICKSTART.md) · [Known limitations](../KNOWN-LIMITATIONS.md) · [What comes next](#what-comes-next) · [License](../README.md#license)

## What you can do

In the installed application you can:

- **Open** a GeoParquet file and see its features on the map, with a summary of the file.
- **Filter** the map with a SQL condition, such as `id < 100`, and use **Zoom to layer** to fit the
  map to the features that match.
- **Style** the features with a fill colour and opacity and an outline colour and width, the same
  for every feature.
- **Hover** a feature to read its `id`.
- **Publish** the whole file, or an area of the map, as a static interactive bundle: a folder
  holding the data, a viewer page and a manifest. It opens in a browser, with your style, once the
  folder is served over HTTP, at `viewer/index.html` under the served address. The application does
  not serve it, and the filter is not published: a bundle cannot record one.

That is the whole claim, and it is a claim about v0.1.0. `main` is ahead of v0.1.0, and no behaviour
on this page is claimed for it.

## Limits to know first

- **Windows only.**
- **Polygons only.** It reads polygons only and styles by literal only.
- **Two coordinate reference systems are pinned:** EPSG:2056 and EPSG:3857. A file whose declared
  CRS puts latitude first is refused, by decision, not by accident. That includes EPSG:4326 (WGS 84
  latitude/longitude), which most public GeoParquet declares.
- **The installer is not code-signed.** See [Install](#install).

Every limit is declared by name in [`KNOWN-LIMITATIONS.md`](../KNOWN-LIMITATIONS.md); please read it
before forming an expectation.

## Install

Windows, x64. Download `Spatial.IDE_0.1.0_x64-setup.exe` from the v0.1.0 release, compare its
SHA-256 with the one the release page states, and run it. The file's own name is
`Spatial IDE_0.1.0_x64-setup.exe`; GitHub shows the space as a dot. It installs for the current user
only, into `%LOCALAPPDATA%\Spatial IDE`, and asks for no administrator rights.

The installer is **not code-signed** (Authenticode: `NotSigned`), so Windows may tell you the
publisher is unrecognised. That is a fact about this build, not a statement that the file is safe;
the published SHA-256 is the only check this release offers
([`KNOWN-LIMITATIONS.md`](../KNOWN-LIMITATIONS.md), entry 14). If the Microsoft WebView2 runtime is
absent, the setup program downloads Microsoft's bootstrapper for it — the only network access in the
install; the application itself makes none.

## Quick start

[`QUICKSTART.md`](../QUICKSTART.md): what your GeoParquet needs (a declared CRS whose definition
establishes an easting-first axis order, and an identity column), what the app says when it refuses
a file, and the slice end to end.

## Local-first

No network access without an explicit grant (`docs/09_Security_and_Privacy.md`). The app binds one
loopback socket for its own data plane, admits only its own window's origin, and fetches nothing
at runtime — the coordinate reference systems it knows are pinned in the tree.

The installed build carries its own notices: the **▸ Notices** disclosure in the window and the
`NOTICE.txt` beside the executable are the same bytes, and a third notice ships in the installed
`bundle-viewer\` folder. Between them they enumerate the viewer's npm packages, the packaged
frontend's own, the Rust crates statically linked into the binary, and the third-party works inside
DuckDB's amalgamated source tree, with the EPSG/IOGP acknowledgement and the AGPL §6(d)
corresponding-source route (ADR-030).

## What comes next

v0.2.0 is being prepared on the branch `release/v0.2`. It is not released and has no date. As that
branch stands, its build adds to v0.1.0:

- more kinds of file: MultiPolygon, Point, LineString and MultiLineString geometry beside Polygon;
  files of GeoParquet version 1.0.0 or 1.1.0 that declare EPSG:4326; files of those versions with no
  `crs` key, unless the open-time check finds coordinates in them that cannot be longitude and
  latitude; files with no `id` column, unless they have a column of their own named
  `file_row_number`, in capitals or not;
- more ways to filter: filter cards you switch on and off, and a command bar (Ctrl+K, then
  `/filter`);
- **Colour by**: the fill coloured by the values of one column;
- a feature's attributes on a click, a Select tool, and a table of features;
- projects: save your work with its filter, its style and its view, and open it again.

Until v0.2.0 is released, what works today is v0.1.0, as above.

## Where this is going

The project's own statement of what it is building (`docs/00_Vision.md`):

> A **Spatial IDE** — VS Code's extensibility, Figma's immediacy and polish, Google Earth's
> directness, Jupyter's reproducibility — combined into an AI-native spatial computing platform.
>
> Not a next-generation QGIS. Not a clone with better defaults. A different category: the platform
> is a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it
> (see 02).

That is the aim. What exists today is the release described above.

## How this page was checked

The operator ran each item under [What you can do](#what-you-can-do) on the installed application.
The verdicts, with those behind the Install and Local-first sections, are in
`governance/RELEASE-0.1.md`, Amendments 15, 16 and 18, against the rows of Part M in
`frontends/shell/MANUAL-WALKTHROUGH.md`; Amendment 17 records which rows were re-run on the final
build and which stand from the candidate build.

- Opening a file was verified with a file in EPSG:2056.
- Part M installed the application on a clean Windows account (M1), and the window opened with the
  title **Spatial IDE**, no console and no crash dialog (M2).
- The download of the WebView2 bootstrapper was not exercised in Part M: the runtime was already
  present on the machine the walkthrough ran on.
- Part M opened all three notices on the packaged build (M3).
- The window's origin is pinned and the app says so in its session log — the expected origin and an
  `origin-self-check ok` line naming the same one, in all three build modes (M12) — and a build
  pointed at any other origin refuses to start, with a native "Spatial IDE could not start" dialog
  rather than a silent load (M13).
- For v0.2.0, the operator has sat the walkthrough on a checkout of `release/v0.2`; their answers
  are filed word for word under `state/directives/`.

## In this repository

| Path | What it holds |
|---|---|
| `kernel/`, `engine/`, `renderer/`, `protocol/`, `frontends/` | One directory per module of the architecture (`docs/02_Architecture.md`). |
| `docs/` | The project constitution: vision, principles, architecture, and the decisions (`docs/adr/`). `docs/README.md` is its index. Accepted decisions are immutable; corrections are appended, dated. |
| `governance/` | How the work is run: the plan (`PLAN.yaml`), the rulings ledger, the working rules, the audits, the release records and checklists, and preregistration forms (`governance/forms/`). |
| `state/` | The working record: the human's directives, consults, gate reports and the state of the work in hand. |
| `site/` | The plan's status page, generated from `governance/PLAN.yaml`. |
| `scripts/` | The plan's checks, the session hooks, the evidence tools, the licence and notice audits, and measurement helpers. |
| `tools/` | The test-data corpus manifest (`tools/corpus/`) and the session mods (`tools/mods/`). |
| `spikes/` | Throwaway validation code whose written conclusions are the deliverable. |
| `LICENSES/` | The licence texts, and which applies where (`LICENSES/README.md`). |

At the root, `README.md`, `QUICKSTART.md`, `KNOWN-LIMITATIONS.md`, `LICENSE`,
`DEPENDENCY-LICENSES.md`, `CONTRIBUTING.md` and `DCO` are for readers and contributors; `CLAUDE.md`,
`Cargo.toml` and `Cargo.lock` are read by tools.

The SKP protocol specification and all file formats are open, permanently (`docs/14`).

How the work is run, where a new preregistration form goes, and how a path from before the move
resolves: [`governance/README.md`](../governance/README.md).
