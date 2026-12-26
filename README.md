# Spatial IDE

A **Spatial IDE** — VS Code's extensibility, Figma's immediacy and polish, Google Earth's
directness, Jupyter's reproducibility — combined into an AI-native spatial computing platform.

Not a next-generation QGIS. Not a clone with better defaults. A different category: the platform is
a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it.

*(Those two paragraphs are the project's own statement of what it is building, `docs/00_Vision.md`.
What follows is what exists today.)*

## What works today

What works today is what the last release does: v0.2.0, the second packaged build of the project's
Prototype, for Windows x64. In the application you can:

- open a GeoParquet file and see its features on the map, with a summary of the file. It reads
  Polygon, MultiPolygon, Point, LineString and MultiLineString geometry. A file of GeoParquet
  version 1.0.0 or 1.1.0 that declares EPSG:4326 opens, and so does one with no `crs` key, unless
  the open-time check finds coordinates in it that cannot be longitude and latitude. A file with no
  `id` column opens too, unless it has a column of its own named `file_row_number`, in capitals or
  not;
- filter the map with a SQL condition, such as `id < 100`: in the filter panel, as filter cards you
  switch on and off, or from the command bar (Ctrl+K, then `/filter`). **Zoom to layer** fits the
  map to the matching features the map has loaded;
- style the features with a fill colour and opacity and an outline colour and width, and colour the
  fill by the values of one column (**Colour by**);
- hover a feature to read its `id`, click it to read its attributes in the Feature tab, select
  features with the Select tool, and list features in the Table;
- save a project, which keeps the filter, its cards, the style and the view, and open it again;
- export the whole file, or the area the map shows, as a static interactive bundle (**Export
  interactive map…**), after a dialog in which you type the destination folder's name to confirm.
  The filter is not exported: a bundle cannot record one. The bundle is a folder holding the data,
  a viewer page and a manifest; it opens in a browser, with your style, once the folder is served
  over HTTP, at `viewer/index.html` under the served address, and the application does not serve it.

Every sentence of that list was checked against the code of the release's branch before it was
written. The operator sat rows of the walkthrough (`frontends/shell/MANUAL-WALKTHROUGH.md`) for
this release, in sittings up to 2026-12-16. Their answers are filed word for word under
`state/directives/` on `main`, and their answers to the walkthrough's rows also stand in its result
logs. Not every row was sat, and not every row that was sat went as expected: the faults that were
found are in [`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md). Part M, the walk of a packaged build on
a clean Windows account, is recorded for v0.1.0 (`governance/RELEASE-0.1.md`, Amendments 15 to 18);
the Install and Local-first sections below name it for what they take from it. `main` is ahead of
v0.2.0, and no behaviour on this page is claimed for it.

That is the whole claim. Every limit is declared by name in [`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md),
and so are the faults that v0.2.0 is known to hold and does not fix, save one on bounding-box columns
stored as wide decimals, which the release notes name; please read it before forming an expectation —
in particular, v0.2.0 carries two pinned coordinate reference systems for you to assert, EPSG:2056
and EPSG:3857, does no reprojection, cannot export a dataset in degrees, holds one file at a time,
and runs on Windows only.

## What this repository is

- `README.md`, `QUICKSTART.md`, `KNOWN-LIMITATIONS.md`, `LICENSE`, `DEPENDENCY-LICENSES.md`,
  `CONTRIBUTING.md` and `DCO` are for readers and contributors; `CLAUDE.md`, `Cargo.toml` and
  `Cargo.lock` are read by tools.
- `docs/` — the project constitution: vision, principles, architecture, and the decisions
  (`docs/adr/`). `docs/README.md` is its index. Accepted decisions are immutable; corrections are
  appended, dated.
- `kernel/`, `engine/`, `renderer/`, `protocol/`, `frontends/` — one directory per module of the
  architecture (`docs/02_Architecture.md`).
- `governance/` — how the work is run: the plan (`PLAN.yaml`), the rulings ledger, the working
  rules, the audits, the release records and checklists. `governance/forms/` holds the
  preregistration forms (the two under `docs/` and the drafts under `state/` excepted), one folder
  for each top-level folder they came from and `root/` for those
  from the root; `governance/MOVED.tsv` lists every moved file's old path, new path and move commit.
- `state/` — the working record: the human's directives, consults, gate reports and the state of
  the work in hand.
- `site/` — the plan's status page, generated from `governance/PLAN.yaml`.
- `scripts/` — the plan's checks, the session hooks, the evidence tools, the licence and notice
  audits, and measurement helpers.
- `tools/` — the test-data corpus manifest (`tools/corpus/`) and the session mods (`tools/mods/`).
- `spikes/` — throwaway validation code whose written conclusions are the deliverable.
- `LICENSES/` — the licence texts, and which applies where (`LICENSES/README.md`).

The SKP protocol specification and all file formats are open, permanently (`docs/14`).

How the work is run, where a new preregistration form goes, and how a path from before the move
resolves: [`governance/README.md`](governance/README.md).

## Install

Windows, x64. Download `Spatial IDE_0.2.0_x64-setup.exe` (listed on the release page as
`Spatial.IDE_0.2.0_x64-setup.exe` — GitHub shows the space as a dot) from the v0.2.0 release, compare
its SHA-256 with the one the release page states, and run it. It installs for the current user
only. Part M installed v0.1.0 that way on a clean Windows account: into
`%LOCALAPPDATA%\Spatial IDE`, with no administrator rights asked (M1), and the window opened with
the title **Spatial IDE**, no console and no crash dialog (M2). The installer of v0.2.0 is built
from the same installer settings.

The installer is **not code-signed**, so Windows may tell you the publisher is unrecognised. That is
a fact about this build, not a statement that the file is safe; the published SHA-256 is the only
check this release offers ([`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md), entry 14). If the
Microsoft WebView2 runtime is absent, the setup program downloads Microsoft's bootstrapper for it —
the only network access in the install; the application itself makes none beyond this machine. That
branch was not exercised in Part M: the runtime was already present on the machine the walkthrough
ran on.

## First five minutes

[`QUICKSTART.md`](QUICKSTART.md): what your GeoParquet needs (a coordinate reference system the app
admits and, if it has an `id` column, one that can identify its features), what the app says when
it refuses a file, and the slice end to end.

## Local-first

No network access without an explicit grant (`docs/09_Security_and_Privacy.md`). The app binds one
loopback socket for its own data plane, admits only its own window's origin, and fetches nothing
at runtime — the coordinate reference systems it knows are pinned in the tree. The installed build
carries its own notices: the **▸ Notices** disclosure in the window and the `NOTICE.txt` beside the
executable are the same bytes, and a third notice ships in the installed `bundle-viewer\` folder.
Between them they enumerate the viewer's npm packages, the packaged frontend's own, the Rust crates
statically linked into the binary, and the third-party works inside DuckDB's amalgamated source
tree, with the EPSG/IOGP acknowledgement and the AGPL §6(d) corresponding-source route (ADR-030);
Part M opened all three on the packaged build of v0.1.0 (M3). The window's origin is pinned and the app says
so in its session log — the expected origin and an `origin-self-check ok` line naming the same one,
in all three build modes of v0.1.0 (M12) — and a build whose main window is pointed at any other
origin refuses to start, with a native "Spatial IDE could not start" dialog rather than a silent
load (M13, on v0.1.0).

## License

Core (kernel, engine, renderer, protocol, frontends, spikes): **AGPL-3.0-or-later**. Specification
and documentation (`docs/`): **CC-BY-4.0**. Client SDKs and generated bindings, when they exist:
**Apache-2.0** — none exists yet. Contributions are accepted under the Developer Certificate of
Origin 1.1 (`DCO`; sign your commits). Details, provenance and what the AGPL does and does not
provide: [`LICENSES/README.md`](LICENSES/README.md) and ADR-009. The bundled EPSG coordinate
reference system data is © IOGP, used under the EPSG Terms of Use (`DEPENDENCY-LICENSES.md`).

"Spatial IDE" is a working title, not a registered mark (`docs/14`).

## Contributing

[`CONTRIBUTING.md`](CONTRIBUTING.md). Read `docs/00` and `docs/01` first; cite documents by number;
never edit an accepted decision — append.
