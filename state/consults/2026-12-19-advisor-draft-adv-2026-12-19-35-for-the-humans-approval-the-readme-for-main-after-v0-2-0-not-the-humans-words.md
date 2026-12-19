# The advisor's draft ADV-2026-12-19-35, for the human's approval, not the human's words and not in force: the README for main after v0.2.0 is released

*Filed by the custodian AS A DRAFT, as the advisor's message of 2026-12-19 asks: the advisor's draft for the human's approval, not the human's words. It composes the README text ADV-2026-12-19-31 item 3 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-31-the-public-documents-a-direction-and-the-readme-piece-the-humans-fourth-text-on-the-reference-job.md`) gives to the advisor, after the architect's reading, whose last part is `state/consults/2026-12-19-the-readme-draft-read-against-release-v0-2-at-514f9e11-architect-part-3.md`. Nothing is built or changed on it until the human types their approval of ADV-2026-12-19-35 in the custodian's session; the advisor has put the question to the human once. The first-person sentences of its README text are said in the human's name and are not the human's until that approval. One span is withheld by the custodian: the first line names the human by a short name, replaced by a bracketed note (ADV-2026-11-26-07); the rest is as received (9271 bytes as received, sha256 82da179b91c54c1ca03720e3d6400b2fc69127b737c7b4238537717e91d1c407). The README text between its two four-backtick lines is untouched by the withholding (8149 bytes, sha256 363be91c21badffb95bff1102c214be53975e1d9e5600e2a39dbf05ed18a3b66).*

---

Draft for [the human; a name withheld by the custodian]'s approval.

To the custodian, 2026-12-19. The advisor reads this as filed. The README for v0.2.0.

1. The text between the fence marks at the end of this message is the README I approve for main: 104 lines, 8149 bytes, sha256 363be91c21badffb95bff1102c214be53975e1d9e5600e2a39dbf05ed18a3b66. Its first-person sentences are mine: the opening paragraph and the section "The map that started it".
2. It lands on main as a docs piece of its own, with the reviewer, after v0.2.0 is released and `release/v0.2` has been merged into main. Until then nothing changes.
3. What leaves the front page is moved, not deleted. How the page was checked, the install and notices evidence and the map of the repository go to `governance/FRONT-PAGE-RECORD.md` in the same piece, and the front page links it. Those words are the advisor's to rule.
4. The License section and the working-title line are main's, byte for byte. Nothing of them changes.
5. Where the reviewer finds a sentence or a link of this text wrong for v0.2.0, the advisor corrects it and tells me. No first-person sentence changes without me.

````
# Spatial IDE

An open-source desktop application for working with spatial data.

I started Spatial IDE after I stopped work on a map: every climat of Burgundy, the region's named vineyard plots, each with its appellation (AOC) and two historical classifications. I wanted it to be perfect, and I couldn't automate a step I had to repeat for every appellation. Remaking that map is the first thing I'd like to do with Spatial IDE.

It's still early days. The current release, v0.2.0, opens GeoParquet files, filters them with SQL, styles them, shows a feature's attributes, saves your work as a project and exports interactive maps. It runs on Windows.

**[Download for Windows](../../releases/tag/v0.2.0)** · [Getting started](QUICKSTART.md) · [Known limitations](KNOWN-LIMITATIONS.md)

## A quick example

Say you have a GeoParquet file containing land parcels and you'd like to see which ones are residential.

Open the file and enter a filter like this:

```sql
zone = 'residential'
```

Click **Apply** and the map shows the matching parcels. From there you can:

- fit the map to the matching parcels it has loaded, with **Zoom to layer**;
- hover over a parcel to see its id, or click it to read its attributes;
- change the parcels' appearance, and colour them by the values of one column with **Colour by**;
- list them in the Table;
- save the project, which keeps the filter, the style and the view, and open it again later.

Your files are read and processed on your computer.

You can also export an interactive map as a folder containing the data and a browser-based viewer. To view it, the folder has to be served over HTTP; the application does not serve it. The export covers the whole file or the area the map shows; a filter you have applied is not carried into it.

## The map that started it

I was using INAO's published appellation boundaries. If they had matched the cadastral parcels I could simply have used their file, but in the files I had they sat a few millimetres or centimetres off the parcels underneath. An appellation is, as a rule, a union of whole cadastral parcels, so for each one I selected the parcels by the appellation's shape, checked the result, and added or removed parcels by hand. Then came the parcels that are split, with only part inside, and that became a real problem.

The cadastre itself can differ a lot from what is on the ground. I knew a case where a boundary line that was not drawn straight puts a few square metres of a neighbouring vineyard inside an appellation. So which do you follow: the cadastral map, or your own, drawn from orthophotos?

All the while the software froze so often that I couldn't tell whether it was working or had crashed. After all that, I started Spatial IDE.

## Trying it out

The current release is **v0.2.0**, for Windows x64. This page describes that release. The `main` branch is ahead of it, and no behaviour on this page is claimed for `main`.

Download `Spatial.IDE_0.2.0_x64-setup.exe` from the [v0.2.0 release](../../releases/tag/v0.2.0), compare its SHA-256 checksum with the one on the release page, and run it. It installs for your user account only. The installer of v0.1.0 asked for no administrator rights, and the installer of v0.2.0 is built from the same settings.

The installer is **not code-signed**, so Windows may tell you the publisher is unrecognised. That is a fact about this build, not a statement that the file is safe; the published SHA-256 is the only check this release offers ([Known limitations](KNOWN-LIMITATIONS.md), item 14). If the Microsoft WebView2 runtime is missing, the setup program downloads Microsoft's bootstrapper for it. That is the only network access in the install, and it was not exercised when the install was walked through.

A few things to know before trying your own files:

- **Geometry.** Polygons, multi-polygons, points, lines and multi-lines are read, one kind (polygons, points or lines) per geometry column. Other types, MultiPoint among them, are refused.
- **Coordinate system.** In a GeoParquet file of version 1.0.0 or 1.1.0, a file that declares EPSG:4326, or that has no `crs` key, opens. Where a file declares no coordinate system the application can use, it offers the two it carries, Swiss LV95 (EPSG:2056) and Web Mercator (EPSG:3857), or takes a definition you paste. Nothing is reprojected.
- **Identity.** By default the application looks for an integer column named `id`. A file with no `id` column opens, with its features identified for that session only. Where the `id` column cannot serve, the file is refused and you can say which column carries identity.
- **Bounding boxes.** Without a `covering.bbox` in its `geo` metadata a file opens, but the map draws at most 10,000 of its rows.
- **Export.** Data in degrees, EPSG:4326 included, cannot be exported. Neither can multi-polygons, points or lines, nor a file opened with no `id` column.
- **One file at a time, on Windows only.**

The [quick start guide](QUICKSTART.md) explains the file requirements in more detail. Every limit is declared by name in [Known limitations](KNOWN-LIMITATIONS.md), and so are the faults that v0.2.0 is known to hold and does not fix; please read it before forming an expectation. Two of those faults give wrong values or wrong rows with no message: a decimal column of precision above 38 (item 104), and a filter on a column of floating-point numbers that holds NaN (item 105).

## What comes next

v0.2.0 is released. Work since then is on `main` and is not released. What is planned is in the [roadmap](docs/07_Roadmap.md).

## Under the hood

Spatial IDE is built with Rust, DuckDB, Apache Arrow, TypeScript and Tauri.

The spatial engine is separate from the desktop interface. The aim is that the map, a command-line tool and other programs should eventually be able to perform the same operations against the same data. That is the aim; what is released today is the desktop application described above.

The documents below are the design the project is built to. They also describe parts that are not built yet:

- [Vision](docs/00_Vision.md)
- [Architecture](docs/02_Architecture.md)
- [Data engine](docs/05_Data_Engine.md)
- [Rendering](docs/06_Rendering.md)
- [Security and privacy](docs/09_Security_and_Privacy.md)
- [Roadmap](docs/07_Roadmap.md)

The SKP protocol specification and all file formats are open, permanently (`docs/14`).

## Local-first

No network access without an explicit grant (`docs/09_Security_and_Privacy.md`). The app binds one loopback socket for its own data plane, admits only its own window's origin, and fetches nothing at runtime — the coordinate reference systems it knows are pinned in the tree.

The installed application carries its own notices of the third-party works it includes: the **▸ Notices** disclosure in the window, and `NOTICE.txt` beside the executable.

## Getting involved

If something doesn't work as this page says, please [report it](../../issues). For a security problem, do not open a public issue: the [contributing guide](CONTRIBUTING.md) says what to do instead.

[`CONTRIBUTING.md`](CONTRIBUTING.md) explains how changes are proposed. Read `docs/00` and `docs/01` first; cite documents by number; never edit an accepted decision — append.

How the claims on this page were checked, and a map of this repository: [`governance/FRONT-PAGE-RECORD.md`](governance/FRONT-PAGE-RECORD.md). How the work is run: [`governance/README.md`](governance/README.md).

## License

Core (kernel, engine, renderer, protocol, frontends, spikes): **AGPL-3.0-or-later**. Specification
and documentation (`docs/`): **CC-BY-4.0**. Client SDKs and generated bindings, when they exist:
**Apache-2.0** — none exists yet. Contributions are accepted under the Developer Certificate of
Origin 1.1 (`DCO`; sign your commits). Details, provenance and what the AGPL does and does not
provide: [`LICENSES/README.md`](LICENSES/README.md) and ADR-009. The bundled EPSG coordinate
reference system data is © IOGP, used under the EPSG Terms of Use (`DEPENDENCY-LICENSES.md`).

"Spatial IDE" is a working title, not a registered mark (`docs/14`).
````
