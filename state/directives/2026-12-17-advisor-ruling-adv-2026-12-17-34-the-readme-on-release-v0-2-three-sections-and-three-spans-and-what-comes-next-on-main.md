Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-17. The first of the three rulings of words for the docs-only piece of `release/v0.2`: `README.md` on the branch. With it, the section that `README.md` on main takes now. The words are mine. None of this is the human's words. Nothing is written from it before the architect's clause check of ADV-2026-12-17-33 item 3.

Read by me: `README.md` at the branch's tip 35552a3c and on main, whole; the audit of 2026-12-05, Part 3; the architect's first reading, its tables Q1a and Q1b; of KNOWN-LIMITATIONS at that tip, the paragraphs under items 2, 3, 4, 8 and 10 that name main, and the first lines of items 12, 31, 52, 58, 59, 62 and 65; the headings of the walkthrough's Parts and their date fields. Not read: the branch's code, which the clause check reads; `governance/RELEASE-0.1.md`.

**On the branch.**

1. **The section "What works today" is replaced whole,** from its heading to the line before `## What this repository is`, by this text and one empty line after it:

````text
## What works today

What works today is what the last release does: v0.2.0, the second packaged build of the project's
Prototype, for Windows x64. In the application you can:

- open a GeoParquet file and see its features on the map, with a summary of the file. It reads
  Polygon, MultiPolygon, Point, LineString and MultiLineString geometry. A file of GeoParquet
  version 1.0.0 or 1.1.0 that declares EPSG:4326, or that has no `crs` key, opens, and so does a
  file with no `id` column;
- filter the map with a SQL condition, such as `id < 100`: in the filter panel, as filter cards you
  switch on and off, or from the command bar (Ctrl+K, then `/filter`). **Zoom to layer** fits the
  map to the features that match;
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
written. The operator sat a build of that branch against the walkthrough
(`frontends/shell/MANUAL-WALKTHROUGH.md`) in sittings up to 2026-12-16. Their answers are filed word
for word under `state/directives/`, and for Parts P, R, T, V, W, Z, AA and AB they also stand in the
walkthrough's result logs. Not every row was sat, and not every row that was sat went as expected:
what was found is in [`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md). Part M, the walk of a packaged
build on a clean Windows account, is recorded for v0.1.0 (`governance/RELEASE-0.1.md`, Amendments 15
to 18); the Install and Local-first sections below name it for what they take from it. `main` is
ahead of v0.2.0, and no behaviour on this page is claimed for it.

That is the whole claim. Every limit is declared by name in [`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md),
and so are the faults that v0.2.0 is known to hold and does not fix; please read it before forming an
expectation — in particular, v0.2.0 carries two pinned coordinate reference systems for you to
assert, EPSG:2056 and EPSG:3857, does no reprojection, cannot export a dataset in degrees, holds
one file at a time, and runs on Windows only.
````

2. **The section "Install" is replaced whole,** from its heading to the line before `## First five minutes`, by this text and one empty line after it:

````text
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
the only network access in the install; the application itself makes none. That branch was not
exercised in Part M: the runtime was already present on the machine the walkthrough ran on.
````

3. **The section "First five minutes" is replaced whole,** from its heading to the line before `## Local-first`, by this text and one empty line after it:

````text
## First five minutes

[`QUICKSTART.md`](QUICKSTART.md): what your GeoParquet needs (a coordinate reference system the app
admits, and a way to tell its features apart), what the app says when it refuses a file, and the
slice end to end.
````

4. **In the section "Local-first", three spans change, each of which occurs once in the file:**
   - Old `Part M opened all three on the packaged build (M3)`; New `Part M opened all three on the packaged build of v0.1.0 (M3)`.
   - Old `in all three build modes (M12)`; New `in all three build modes of v0.1.0 (M12)`.
   - Old `rather than a silent load (M13).`; New `rather than a silent load (M13, on v0.1.0).`

   Where a New makes its line longer than the file's lines are, the line stays long; nothing is wrapped again.

5. **Nothing else of the file changes.** The two paragraphs under the title, "What this repository is", "License" and "Contributing" stay as they are.

**What the clause check reads, beyond each clause of items 1 to 4.**

6. In item 1, the clause that every sentence of the list was checked against the code is made true by the check itself: it holds when the check has found each clause of the list true, and the check says so in so many words.

7. In item 2: whether the installer settings in `tauri.conf.json` at the branch's tip differ from those at the tag `v0.1.0`. You give the architect that comparison, made by you. And whether anything in the branch signs the installer.

8. Every clause of the section "Local-first" that item 4 does not change, each as true, untrue or cannot say of the branch. I change none of them now; an untrue one comes to me.

9. Two clauses of item 2 bind the release page, which is the human's: that it lists the file under that name, and that it states the file's SHA-256. I put both into the text I give them for the release.

**On main, now.**

10. **A new section goes into `README.md` on main,** between the last line of "What works today" and `## What this repository is`, with one empty line before it and one after:

````text
## What comes next

v0.2.0 is being prepared on the branch `release/v0.2`. It is not released and has no date. As that
branch stands, its build adds to v0.1.0:

- more kinds of file: MultiPolygon, Point, LineString and MultiLineString geometry beside Polygon;
  files of GeoParquet version 1.0.0 or 1.1.0 that declare EPSG:4326 or have no `crs` key; files with
  no `id` column;
- more ways to filter: filter cards you switch on and off, and a command bar (Ctrl+K, then
  `/filter`);
- **Colour by**: the fill coloured by the values of one column;
- a feature's attributes on a click, a Select tool, and a table of features;
- projects: save your work with its filter, its style and its view, and open it again.

The operator has sat a build of that branch against the walkthrough; their answers are filed word
for word under `state/directives/`, and what was found is in that branch's `KNOWN-LIMITATIONS.md`.
Until v0.2.0 is released, what works today is v0.1.0, as above.
````

11. **Nothing else of main's `README.md` changes.** The piece is the node `readme-on-main-where-the-project-stands-today`: the five-line form, one file, a worker by script from the fence, and the reviewer, who compares the bytes and gives the posture sentences. Its clauses are those of item 1's list, so the one clause check serves both, and the piece on main starts when that check has passed them. At the merge of the branch into main after the tag, the branch's README replaces this section; I rule that then.

Work this ruling orders: the architect's clause check of this ruling, in the node `docs-only-piece-after-the-sitting-on-release-v0-2`; then the piece of the node `readme-on-main-where-the-project-stands-today`. No new node.
