**A lead, not gate evidence:** by the advisor's ruling ADV-2026-12-19-31, item 3 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-31-the-public-documents-a-direction-and-the-readme-piece-the-humans-fourth-text-on-the-reference-job.md`), this file is filed as a consult: a lead from outside the project's own runs, never a fact; no merge, gate or build waits for it.
*Custodian's filing note (2026-12-19): a draft of the README for the person discovering the project, Astra's text with Fable's corrections from the Cowork chat, checked there by reading, which the human's message (`state/directives/2026-12-19-the-humans-message-in-the-advisors-session-the-public-documents-and-a-fourth-text-on-the-reference-job.md`) names as the base of the README piece; a reading and not Authority. Its first-person sentences are the human's only when they approve the final text (item 3). It was read whole for a personal matter before filing (ADV-2026-11-26-07): it names the human by their first name five times, all in its two comment blocks (lines 2, 3 and 6, and twice in line 113, of the file as found); each is masked here to `<user>`, the only change to it, as the ruling orders. Its links name the repository's address, and stay as they are (item 3). Provenance: the human's advisory folder for this project, `README-DRAFT-PLAIN-FIRST-PERSON-2026-12-19.md` (9051 bytes, sha256 83047f804f28ef6a4302e7a5c1d99f757c0c017ea814ebe23e9205d863398471; modified 2026-12-19T13:52:38Z); the masked text below is 9056 bytes, sha256 0b5b4577fcaa484d29cf7a9b56ca9efec01db50437fbe6bd3ead62bceda2aadb.*

<!-- A draft for the advisor, filed by the Cowork chat (Fable) on 2026-12-19.
The text below the rule is Astra's (ChatGPT) proposal for the README, as <user> relayed it, with five corrections by Fable, each listed at the end.
It is written in the first person. None of it is <user>'s words until he approves the final text.
Fable checked it by reading against main's README at 4f0a6c61 and against QUICKSTART.md at the tag v0.1.0. Nothing was run.
It describes v0.1.0. If it lands with v0.2, the sentences listed at the end change, with facts taken from the branch's own documents.
Changed later on 2026-12-19 after Astra's reading: two sentences that claimed too much were replaced (corrections 5 and 6 at the end), and "Getting involved" was cut down to bug reports and the contributing guide, for a project that stays public but quiet. The opening paragraph and the section "The map that started it" are shaped by Fable from <user>'s own account, given in the Cowork chat on 2026-12-19, using only what he said, in its third wording; they are his only when he says yes to them. The glosses of "climat" and "AOC" in the opening are Fable's. No estate, vineyard or person is named, at Fable's suggestion, since this page is public. Astra's section "Why build another GIS?" was taken out, as Astra and Fable both proposed: the story answers it. -->

---

# Spatial IDE

An open-source desktop application for working with spatial data.

I started Spatial IDE after I stopped work on a map: every climat of Burgundy, the region's named vineyard plots, each with its appellation (AOC) and two historical classifications. I wanted it to be perfect, and I couldn't automate a step I had to repeat for every appellation. Remaking that map is the first thing I'd like to do with Spatial IDE.

It's still early days. The first release is a GeoParquet viewer with SQL filtering, basic styling and interactive map exports.

**[Download for Windows](https://github.com/christopherdonini/spatial-ide/releases/tag/v0.1.0)** · [Getting started](QUICKSTART.md) · [Known limitations](KNOWN-LIMITATIONS.md)

## A quick example

Say you have a GeoParquet file containing land parcels and you'd like to see which ones are residential.

Open the file and enter a filter like this:

```sql
zone = 'residential'
```

Click **Apply** and the map updates to show the matching parcels. You can zoom to them, change their appearance and hover over a parcel to see its id.

Your files are read and processed on your computer, and working with them needs no account.

You can also publish an interactive map as a folder containing the data and a browser-based viewer. To view it, the folder has to be served over HTTP. The current release publishes the whole file or an area of the map; a filter you have applied is not carried into it.

## The map that started it

I was using INAO's published appellation boundaries. If they had matched the cadastral parcels I could simply have used their file, but in the files I had they sat a few millimetres or centimetres off the parcels underneath. An appellation is, as a rule, a union of whole cadastral parcels, so for each one I selected the parcels by the appellation's shape, checked the result, and added or removed parcels by hand. Then came the parcels that are split, with only part inside, and that became a real problem.

The cadastre itself can differ a lot from what is on the ground. I knew a case where a boundary line that was not drawn straight puts a few square metres of a neighbouring vineyard inside an appellation. So which do you follow: the cadastral map, or your own, drawn from orthophotos?

All the while the software froze so often that I couldn't tell whether it was working or had crashed. After all that, I started Spatial IDE.

## Trying it out

The current release is **v0.1.0**, for Windows x64.

Download the installer from [GitHub Releases](https://github.com/christopherdonini/spatial-ide/releases/tag/v0.1.0). It installs for your user account and doesn't need administrator rights. If the Microsoft WebView2 runtime is missing, the installer downloads it from Microsoft.

The installer isn't signed yet, so Windows may show a warning. Compare the SHA-256 checksum on the release page before running it.

A few things to know before trying your own files:

- Only polygons are supported in this release.
- Your file needs a declared coordinate system, an integer `id` column and a bounding-box column for each feature.
- Swiss LV95 (EPSG:2056) and Web Mercator (EPSG:3857) are built in. Files declaring EPSG:4326 aren't supported yet.

The [quick start guide](QUICKSTART.md) explains the file requirements in more detail, and [Known limitations](KNOWN-LIMITATIONS.md) lists everything else.

## What's coming in v0.2

The next release is being prepared.

- Points, lines, and multi-part polygons and lines.
- A wider range of GeoParquet files, including EPSG:4326 and files with no `id` column.
- Several filters that you can switch on and off one by one.
- Colouring features by an attribute.
- Feature inspection, selection and an attribute table.
- Saving and reopening projects.

You can follow it on the [v0.2 branch](https://github.com/christopherdonini/spatial-ide/tree/release/v0.2).

## Under the hood

Spatial IDE is built with Rust, DuckDB, Apache Arrow, TypeScript and Tauri.

The spatial engine is separate from the desktop interface. The idea is that a map, a command-line tool and a notebook should eventually be able to perform the same operations against the same data.

If you're interested in the implementation, start here:

- [Architecture](docs/02_Architecture.md)
- [Data engine](docs/05_Data_Engine.md)
- [Rendering](docs/06_Rendering.md)
- [Security and privacy](docs/09_Security_and_Privacy.md)
- [Roadmap](docs/07_Roadmap.md)

## Getting involved

If something doesn't work as this page says, please [report it](https://github.com/christopherdonini/spatial-ide/issues). The [contributing guide](CONTRIBUTING.md) explains how changes are proposed.

## License

Spatial IDE is licensed under [AGPL-3.0-or-later](LICENSE). The documentation and specifications are available under CC BY 4.0.

[Licensing details](LICENSES/README.md) · [Third-party notices](DEPENDENCY-LICENSES.md)

---

<!-- Fable's five corrections to Astra's text, each by reading:
1. "bounding-box metadata" became "a declared coordinate system, an integer `id` column and a bounding-box column for each feature". The advisor checks this sentence against QUICKSTART and KNOWN-LIMITATIONS item 9 before it stands.
2. "multipart geometries" became "multi-part polygons and lines", and "files with no `id` column" was added: main's README lists MultiPolygon, Point, LineString and MultiLineString, and names no MultiPoint.
3. "export" became "publish" in the example, since v0.1.0's button says Publish; and "not a filtered result" became "a filter you have applied is not carried into it".
4. One sentence on the WebView2 download was added to the install paragraph, from main's README.
5. "The data stays on your computer. There's no account to create or server to set up." became "Your files are read and processed on your computer, and working with them needs no account." Astra was right that "nothing to set up", Fable's first wording, was too absolute.
6. Fable's added clause "the application itself opens no network connection" was taken out again. Astra was right: the application binds a loopback socket for its own data, and the audit of 2026-12-18 lists indirect routes out. The sentence on the WebView2 download stays.

One point where Astra's reading does not hold: the export does not behave differently in v0.1.0 and v0.2. KNOWN-LIMITATIONS item 8 on main was corrected on 2026-10-10: a publish with a filter applied was never refused by the application, at the v0.1.0 tag as on main; it goes through without the filter. The sentence in this draft is right for both releases. What is stale is QUICKSTART.md on main, whose line 108 still says the publish is refused.

Checked and left as Astra wrote it: the filter example is the app's own hint in v0.1.0 (QUICKSTART at the tag, section 4); the install facts, the two built-in coordinate systems, the v0.2 list and the licence line agree with main's README; every linked file exists on main.

If it lands with v0.2: the opening's "first release" sentence, the download link, the whole of "Trying it out" and its three limits, the example (which could then show Colour by, a click on a feature, the table and Save project), "publish" (the button becomes Export interactive map), and "What's coming in v0.2", which goes or becomes what comes after.

Not in this draft and worth deciding: a real screenshot at the top once the finishing pass is done; and <user>'s yes to the opening paragraph and to "The map that started it". Measured on the public files (BURGUNDY-FILES-MEASURED-VOSNE-ROMANEE-2026-12-19.md): for village and cru appellations the offset is millimetres, for six regional ones about 1.3 m; the story keeps <user>'s own words. -->
