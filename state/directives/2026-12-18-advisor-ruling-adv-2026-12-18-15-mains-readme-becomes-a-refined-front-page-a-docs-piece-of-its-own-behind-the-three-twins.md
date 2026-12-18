Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-18. On the repository's front page: a refined README on main, and a reading for stale sentences. The human asked for it in my session; their message is in item 1 for you to file. The README's words are mine to rule (the human's message of 2026-12-17, filed). Items 2 to 9 are not the human's words.

Read by me: main's README at b0340e1d, whole; the opening of the vision document; the headings of main's QUICKSTART; the repository's description. Not read: QUICKSTART and CONTRIBUTING whole, the release page.

1. **The human's message, typed in the advisor's session on 2026-12-18, verbatim, for filing:**

```
Meanwhile can we also put an agent, even you if you can and would like to, to redesign a bit the github page to make it feel like less development like and much more refined? And that there's no stale content? And do we need disk space on my laptop to be public?
```

   Its last question is answered in ADV-2026-12-18-16.

2. **Main's `README.md` becomes the text of the fence at the end of this ruling.** It is 159 lines, 9086 bytes, sha256 eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479, with a final newline and no carriage return. The worker's script takes it from this ruling's fence as filed and checks the size and the hash; nothing is typed.
   - From the heading `## License` to the end it is main's text byte for byte (15 lines, 821 bytes, sha256 1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9); the script asserts that against the base. The licence words are not mine to change, and I changed none.

3. **What the new page does.** It says first what the application is and what the current release does, then its limits, the install and the quick start. What was checked, and how, moves to a section of its own near the end, and the map of the folders becomes a table. It adds no claim. Every sentence is one of the page as it stands, moved or shortened, but for these, which are new words for things the page already says: the opening sentence; the line on the current release and the row of links; "That is the whole claim, and it is a claim about v0.1.0."; the four heads of the limits; "The file's own name is"; the two sentences that frame the vision; and the forms of the list of what was checked and of the table.

4. **The gate reads every sentence** against the code and the records at main's tip, as for any docs piece, and says in so many words: that the page holds no claim the page before it did not hold; that no sentence is stale at main's tip; and that each in-page link names a heading that exists. A sentence it finds untrue, stale or new in substance comes to me before the merge request.

5. **The class is what the rules give for the piece's size.** I do not shorten its route.

6. **Order.** It takes a free place behind the three twins and takes none that a v0.2 piece needs. Nothing of it goes to `release/v0.2`: the README of v0.2 stays as the human's approval of ADV-2026-12-17-05 item 2 has it.

7. **At the merge of `release/v0.2` into main after the tag,** main keeps this page's order and takes v0.2's facts, in my words then (item 5 of that approval). A note goes on that node.

8. **A reading for stale sentences.** The evidence-reader reads `QUICKSTART.md` and `CONTRIBUTING.md` on main at the tip and lists each sentence that is untrue of v0.1.0 as released, or out of date against the rules in force, with its place. It changes nothing; the list comes to me. Behind the twins.

9. **Not ordered now:** a picture of the application on the page, which needs a run of the app; and the repository's description, which the human changes themself, to the text I give them at the tag.

Work this ruling orders: the human's message filed; one new node on main, `readme-the-refined-front-page`, with its form, gate and build (items 2 to 6); one reading in that node (item 8); one note on the node `v0-2-merged-into-main-after-the-tag` (item 7).

The README, whole:

````
# Spatial IDE

A desktop application for spatial data that stays on your machine: open a GeoParquet file, filter it
in SQL, style it, and publish it as a static interactive bundle for the browser.

**Current release: v0.1.0**, a prototype for Windows x64. v0.2.0 is being prepared and has no date.

[Install](#install) · [Quick start](QUICKSTART.md) · [Known limitations](KNOWN-LIMITATIONS.md) · [What comes next](#what-comes-next) · [License](#license)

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

Every limit is declared by name in [`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md); please read it
before forming an expectation.

## Install

Windows, x64. Download `Spatial.IDE_0.1.0_x64-setup.exe` from the v0.1.0 release, compare its
SHA-256 with the one the release page states, and run it. The file's own name is
`Spatial IDE_0.1.0_x64-setup.exe`; GitHub shows the space as a dot. It installs for the current user
only, into `%LOCALAPPDATA%\Spatial IDE`, and asks for no administrator rights.

The installer is **not code-signed** (Authenticode: `NotSigned`), so Windows may tell you the
publisher is unrecognised. That is a fact about this build, not a statement that the file is safe;
the published SHA-256 is the only check this release offers
([`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md), entry 14). If the Microsoft WebView2 runtime is
absent, the setup program downloads Microsoft's bootstrapper for it — the only network access in the
install; the application itself makes none.

## Quick start

[`QUICKSTART.md`](QUICKSTART.md): what your GeoParquet needs (a declared CRS whose definition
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
  files of GeoParquet version 1.0.0 or 1.1.0 that declare EPSG:4326 or have no `crs` key; files with
  no `id` column;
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
> is a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it.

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
resolves: [`governance/README.md`](governance/README.md).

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
````
