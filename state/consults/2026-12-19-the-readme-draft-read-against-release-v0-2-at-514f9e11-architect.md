**A consult, not gate evidence:** the architect's reading of the README draft ordered by ADV-2026-12-19-31 item 3 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-31-the-public-documents-a-direction-and-the-readme-piece-the-humans-fourth-text-on-the-reference-job.md`) and placed by ADV-2026-12-19-32 item 3 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-32-on-the-nan-containments-build-stop-drive-d-under-its-floor-the-architects-reading-of-the-readme-draft-and-k1.md`); it goes to the advisor, who composes the final text, which is the human's to approve.
*Custodian's filing note (2026-12-19): the architect's hand-back, whole, as it arrived (28429 bytes, sha256 dd8a373e6161a2c02636ebc1e28ceb391d95c2e77381d30dfb63b9ccfa7ec7e6); the architect a7d9b07e2a22d768e, claude-opus-5-5 alone by the facts script, its calls from 2026-12-19T14:54:54Z to 2026-12-19T15:01:13Z, none naming the main checkout. It ran no command and read no worktree. Its brief named the seven files below, saved by the custodian's script from git into a folder of the reading's own and checked equal to their git blobs before the dispatch. It names eleven files needed; the custodian adds them, as item 3 orders, for a second part of the reading.*

- `D:/wt-data/readme-reading-1219/v02-514f9e11/README.md`, 8891 bytes, sha256 3e5897f2f56305185d9c2ec9d93bdb84d9a256eb6e4b7535248db6b31cdb8259: `README.md` at release/v0.2's tip 514f9e11f640ec9a53b3dcfa6528020263ee4bed.
- `D:/wt-data/readme-reading-1219/v02-514f9e11/QUICKSTART.md`, 11573 bytes, sha256 c6962f20ebb214c91f3abf3724e74d52a6ef46eb811fe9f2fc9d61fc6b153ad6: `QUICKSTART.md` at release/v0.2's tip 514f9e11f640ec9a53b3dcfa6528020263ee4bed.
- `D:/wt-data/readme-reading-1219/v02-514f9e11/KNOWN-LIMITATIONS.md`, 322154 bytes, sha256 4e09056e4520dcbfd3d93094d558351609bcc7fbfad151b0803acc180639ba78: `KNOWN-LIMITATIONS.md` at release/v0.2's tip 514f9e11f640ec9a53b3dcfa6528020263ee4bed.
- `D:/wt-data/readme-reading-1219/main/README.md`, 9097 bytes, sha256 3d07ca604d989920ba9e360560547637e2cab71e68a009fc2e69db8657e4d7e8: `README.md` at main at 522cbf13663c71a8d1161b867d4d099ce6f79cad.
- `D:/wt-data/readme-reading-1219/main/QUICKSTART.md`, 9928 bytes, sha256 2116f7895eb240c020f4002ba4caf0718011e7dabd2cc3cd4954ae3f7e11caeb: `QUICKSTART.md` at main at 522cbf13663c71a8d1161b867d4d099ce6f79cad.
- `D:/wt-data/readme-reading-1219/main/CONTRIBUTING.md`, 9893 bytes, sha256 f7e06268ea40289531b2a1b24acdda3c2b00834036c7a0915810a6aa1404f6bd: `CONTRIBUTING.md` at main at 522cbf13663c71a8d1161b867d4d099ce6f79cad.
- `D:/wt-data/readme-reading-1219/main/readme-draft-filed.md`, 10650 bytes, sha256 42562a5c375dc4440e17e89cbfcfba765381d92e7101126402fbf68a19d35871: `state/consults/2026-12-19-a-readme-draft-for-the-person-discovering-the-project-a-lead-from-outside-the-projects-runs.md` at main at 522cbf13663c71a8d1161b867d4d099ce6f79cad.

---

README READING: A 55 sentences, 24 yes, 8 no, 23 cannot say; B 6 items; C 19 obligations, kept 1; D 5 sentences; E 17 statements; files needed 11

Read: release/v0.2 @ 514f9e11f640ec9a53b3dcfa6528020263ee4bed (README.md, QUICKSTART.md, KNOWN-LIMITATIONS.md) and main @ 522cbf13663c71a8d1161b867d4d099ce6f79cad (README.md, QUICKSTART.md, CONTRIBUTING.md, readme-draft-filed.md), the seven files as the custodian saved them. No other file was opened.

Short names used below: bR, bQ and bKL are the branch's README, QUICKSTART and KNOWN-LIMITATIONS. mR, mQ and mC are main's README, QUICKSTART and CONTRIBUTING. "Draft line N" is line N of readme-draft-filed.md. Quotes are byte-copied from the draft, except that the repository owner's account name in the links is masked as <owner>. "Item N" is an item of bKL.

How the 23 "cannot say" divide: 15 state no fact about the release (the human's account, a hypothetical case, the lead-in lines). 8 are real facts that the three branch documents do not settle (A12, A27, A28, A38, A45, A50, A51, A55).

Headings that state no fact are not counted: "# Spatial IDE", "## A quick example", "## The map that started it", "## Trying it out", "## Under the hood", "## Getting involved", "## License".

## A. Every sentence of the page

A1. "An open-source desktop application for working with spatial data." YES. bR License section (line 122: core is AGPL-3.0-or-later); bR line 14 to 15 (a packaged Windows x64 build).

A2. "I started Spatial IDE after I stopped work on a map: every climat of Burgundy, the region's named vineyard plots, each with its appellation (AOC) and two historical classifications." CANNOT SAY. It is the human's account, not a fact about the release, and is not judged.

A3. "I wanted it to be perfect, and I couldn't automate a step I had to repeat for every appellation." CANNOT SAY (the human's account).

A4. "Remaking that map is the first thing I'd like to do with Spatial IDE." CANNOT SAY. It states an intent; the branch documents say nothing of it.

A5. "It's still early days." YES. bR line 14 to 15 calls v0.2.0 "the second packaged build of the project's Prototype".

A6. "The first release is a GeoParquet viewer with SQL filtering, basic styling and interactive map exports." YES, read literally as a statement about v0.1.0. bR line 14 makes v0.2.0 the second build; the bKL opening (lines 3 to 4) makes v0.1.0 "the release before this one"; item 9 (polygons only) and item 4 (styling by literal only) describe v0.1.0. On the branch, the current release does more (B1).

A7. "**[Download for Windows](https://github.com/<owner>/spatial-ide/releases/tag/v0.1.0)** · [Getting started](QUICKSTART.md) · [Known limitations](KNOWN-LIMITATIONS.md)". NO, because the download goes to the v0.1.0 tag. The branch's fact: the download is the v0.2.0 release, file `Spatial IDE_0.2.0_x64-setup.exe` (bR Install, line 82 to 83). The two document links match files that bR names (lines 45 and 100).

A8. "Say you have a GeoParquet file containing land parcels and you'd like to see which ones are residential." CANNOT SAY. It is a hypothetical case with no fact.

A9. "Open the file and enter a filter like this:" together with the code block `zone = 'residential'`. YES. bQ §4 says the field's own hint reads `e.g. zone = 'residential'`, in the Filter section of the Inspector's Layer tab.

A10. "Click **Apply** and the map updates to show the matching parcels." YES. bQ §4: "The canvas becomes the result set". Items 68 and 95 are the declared exceptions.

A11. "You can zoom to them, change their appearance and hover over a parcel to see its id." YES, with these limits:
- Zoom to layer fits the matching features "the map has loaded" (bR line 22 to 23; item 61).
- Changing the appearance is style (bQ §5).
- Hover reads `id <value>` (bQ §3). Hover is refused when the polygons' average size on screen is under 9 pixels (item 60).

A12. "Your files are read and processed on your computer, and working with them needs no account." CANNOT SAY.
- First clause: yes. bR Local-first ("fetches nothing at runtime") and bR line 93 to 94 ("the application itself makes none beyond this machine").
- Second clause: none of the three documents mentions an account.

A13. "You can also publish an interactive map as a folder containing the data and a browser-based viewer." YES. bR line 29 to 33: a folder holding the data, a viewer page and a manifest. In v0.2.0 the control is **Export interactive map…**, and the dialog's confirm button is **Publish** (bQ §7).

A14. "To view it, the folder has to be served over HTTP." YES. bR line 32 to 33; item 12; bQ §7, last paragraph.

A15. "The current release publishes the whole file or an area of the map; a filter you have applied is not carried into it." YES. bR line 29 to 31; item 8. What the branch adds: exports are refused by name for data in degrees (item 21), for anything read as MultiPolygon, Point or a line (item 32), and for session identity (item 3). Item 5 sets the size ceilings.

A16 to A24, the section "The map that started it", draft lines 41 to 45: CANNOT SAY. All nine are the human's account, and none states a fact about the release:
- A16: "I was using INAO's published appellation boundaries."
- A17: "If they had matched the cadastral parcels I could simply have used their file, but in the files I had they sat a few millimetres or centimetres off the parcels underneath."
- A18: "An appellation is, as a rule, a union of whole cadastral parcels, so for each one I selected the parcels by the appellation's shape, checked the result, and added or removed parcels by hand."
- A19: "Then came the parcels that are split, with only part inside, and that became a real problem."
- A20: "The cadastre itself can differ a lot from what is on the ground."
- A21: "I knew a case where a boundary line that was not drawn straight puts a few square metres of a neighbouring vineyard inside an appellation."
- A22: "So which do you follow: the cadastral map, or your own, drawn from orthophotos?"
- A23: "All the while the software froze so often that I couldn't tell whether it was working or had crashed."
- A24: "After all that, I started Spatial IDE."

A25. "The current release is **v0.1.0**, for Windows x64." NO. The branch's fact: v0.2.0, for Windows x64 (bR line 14 to 15; bQ title).

A26. "Download the installer from [GitHub Releases](https://github.com/<owner>/spatial-ide/releases/tag/v0.1.0)." NO. The branch's fact: `Spatial IDE_0.2.0_x64-setup.exe` from the v0.2.0 release. The release page lists it as `Spatial.IDE_0.2.0_x64-setup.exe` (bR Install; bQ §1).

A27. "It installs for your user account and doesn't need administrator rights." CANNOT SAY for v0.2.0.
- "Installs for the current user only": yes (bR line 84 to 85).
- No administrator rights: observed on v0.1.0 only (Part M row M1). For v0.2.0, bR line 87 to 88 says only "The installer of v0.2.0 is built from the same installer settings."

A28. "If the Microsoft WebView2 runtime is missing, the installer downloads it from Microsoft." CANNOT SAY as worded. The branch says the setup program "downloads Microsoft's bootstrapper for it", and that this path "was not exercised in Part M" (bR line 92 to 96; bQ §1).

A29. "The installer isn't signed yet, so Windows may show a warning." YES. bR line 90 to 91; item 14's v0.2.0 paragraph: "Nothing is signed for v0.2.0 either." Two branch facts the sentence does not carry:
- Smart App Control may block an unsigned file outright (item 14).
- The branch promises no signing: it was "deliberately deferred" (item 14).

A30. "Compare the SHA-256 checksum on the release page before running it." YES. bR line 83 to 84; bQ §1.

A31. "A few things to know before trying your own files:" CANNOT SAY (a lead-in with no fact).

A32. "Only polygons are supported in this release." NO. The branch's fact: v0.2.0 reads Polygon, MultiPolygon, Point, LineString and MultiLineString, one kind per geometry column, and refuses MultiPoint (bR line 17 to 19; item 9's v0.2.0 paragraph; item 31).

A33. "Your file needs a declared coordinate system, an integer `id` column and a bounding-box column for each feature." NO. The branch's facts:
- **CRS.** A GeoParquet 1.0.0 or 1.1.0 file with no `crs` key opens as OGC:CRS84. A file that declares no usable CRS is offered an assertion. (bQ §2; item 2's v0.2.0 paragraph.)
- **Identity.** A file with no `id` column opens with session identity. An unusable `id` is refused, and you can declare another column. (bQ §2; item 3.)
- **Bounding box.** bQ §2 says the `geo` metadata "must carry a `covering.bbox`", but a file without one opens and the map draws at most 10,000 rows (item 101).

A34. "Swiss LV95 (EPSG:2056) and Web Mercator (EPSG:3857) are built in." YES. Item 2: the catalog holds exactly those two, CH1903+ / LV95 and WGS 84 / Pseudo-Mercator; bQ §2.

A35. "Files declaring EPSG:4326 aren't supported yet." NO. The branch's facts:
- In GeoParquet 1.0.0 or 1.1.0, a file declaring EPSG:4326 opens with the format's axis order, recorded as `axis:format-override` (item 2's v0.2.0 paragraph; bQ §2).
- It cannot be exported (item 21).
- It is still refused in other GeoParquet versions, and when you assert it yourself.

A36. "The [quick start guide](QUICKSTART.md) explains the file requirements in more detail, and [Known limitations](KNOWN-LIMITATIONS.md) lists everything else." YES. bQ §2 "What your file needs"; bR line 45: "Every limit is declared by name".

A37. The heading "## What's coming in v0.2" (it states that v0.2 is to come). NO. The branch's fact: v0.2.0 is "the last release" (bR line 14).

A38. "The next release is being prepared." CANNOT SAY. The branch names no release after v0.2.0. bR line 42 to 43: "`main` is ahead of v0.2.0, and no behaviour on this page is claimed for it."

A39. "Points, lines, and multi-part polygons and lines." YES, as the content of v0.2.0 (bR line 17 to 19; item 31). No MultiPoint. None of these can be exported (item 32).

A40. "A wider range of GeoParquet files, including EPSG:4326 and files with no `id` column." YES. bR line 18 to 20, for GeoParquet 1.0.0 or 1.1.0 only.

A41. "Several filters that you can switch on and off one by one." YES. bR line 21 to 22; bQ §4: the cards are combined with AND (item 45). Item 45: a card marked as used on its own can be on only while no other card is on.

A42. "Colouring features by an attribute." YES. bR line 24 to 25. It colours the fill only, with at most 12 categories taken from at most the first 1,000 features (bQ §5; items 4 and 65).

A43. "Feature inspection, selection and an attribute table." YES. bR line 26 to 27; bQ §3. Items 54 and 58 are the limits.

A44. "Saving and reopening projects." YES. bR line 28; bQ §6.

A45. "You can follow it on the [v0.2 branch](https://github.com/<owner>/spatial-ide/tree/release/v0.2)." CANNOT SAY from the three documents: they never name `release/v0.2` (bR line 35 says "the release's branch"). The branch exists, since it is the one read here.

A46. "Spatial IDE is built with Rust, DuckDB, Apache Arrow, TypeScript and Tauri." YES, though the support is thin:
- Rust: bR line 54 to 55 (Cargo) and line 111 to 112 (Rust crates).
- DuckDB: bR line 112.
- Tauri: line 38 of bKL ("Tauri shell").
- Arrow: only in comments, for example item 85's comment ("the Arrow export").
- TypeScript: only through the `.ts`/`.tsx` files that bKL's comments cite.

A47. "The spatial engine is separate from the desktop interface." YES. bR line 59 to 60 (one directory per module); bR Local-first (a loopback data plane).

A48. "The idea is that a map, a command-line tool and a notebook should eventually be able to perform the same operations against the same data." YES, as a stated aim. bR line 6 to 10 states it as the project's aim, not as what exists today.

A49. "If you're interested in the implementation, start here:" CANNOT SAY (a lead-in with no fact).

A50. The five link labels: Architecture (docs/02_Architecture.md), Data engine (docs/05_Data_Engine.md), Rendering (docs/06_Rendering.md), Security and privacy (docs/09_Security_and_Privacy.md), Roadmap (docs/07_Roadmap.md). CANNOT SAY in full.
- docs/02 (bR line 60), docs/09 (bR line 106), docs/05 (the comment under item 11) and docs/07 (the comment under item 1) are named in the branch's documents.
- docs/06_Rendering.md is named in none of the seven files.

A51. "If something doesn't work as this page says, please [report it](https://github.com/<owner>/spatial-ide/issues)." CANNOT SAY. No branch document speaks of issues. mC's Security section says not to open a public issue for a security problem; the draft does not carry that.

A52. "The [contributing guide](CONTRIBUTING.md) explains how changes are proposed." YES, by mC ("This file covers the mechanics"; the section "Before you open a pull request"). bR's Contributing section links to it. The branch's own CONTRIBUTING was not read.

A53. "Spatial IDE is licensed under [AGPL-3.0-or-later](LICENSE)." YES for the core: kernel, engine, renderer, protocol, frontends and spikes (bR License).

A54. "The documentation and specifications are available under CC BY 4.0." NO as scoped. The branch's facts:
- CC-BY-4.0 covers "Specification and documentation (`docs/`)" (bR License).
- mC's table puts anything not listed under AGPL-3.0-or-later, which includes the root documents.
- bR also names an Apache-2.0 layer for client SDKs, of which none exists yet.

A55. "[Licensing details](LICENSES/README.md) · [Third-party notices](DEPENDENCY-LICENSES.md)". CANNOT SAY.
- LICENSES/README.md: matches bR line 73.
- DEPENDENCY-LICENSES.md: bR cites it for the EPSG © IOGP terms, and mC describes it as the output of the licence audit. Whether it is "third-party notices" is not shown. The installed notices are `NOTICE.txt` and the in-app disclosure (bR Local-first).

## B. The sentences the last comment lists as changing, and the branch's facts in their place

B1. **The opening's "first release" sentence (A6).**
- The release is v0.2.0, the second packaged build of the Prototype, Windows x64 (bR line 14 to 15).
- It opens GeoParquet files with five geometry types.
- GeoParquet 1.0.0 or 1.1.0 files declaring EPSG:4326 or having no `crs` key open, and so do files with no `id` column.
- Filters: the filter panel, filter cards, and the command bar (Ctrl+K, `/filter`).
- Style by literal, plus Colour by.
- Hover shows the `id`; a click shows attributes in the Feature tab; a Select tool; a Table.
- Save and open projects.
- Export of the whole file or the area shown (bR line 17 to 33).

B2. **The download link (A7, A26).** The v0.2.0 release, `Spatial IDE_0.2.0_x64-setup.exe`, listed as `Spatial.IDE_0.2.0_x64-setup.exe` (bR Install).

B3. **The whole of "Trying it out" and its three limits.**
- *Install:*
  - per-user install only;
  - no administrator rights, observed on v0.1.0 (M1), and v0.2.0 is built from the same installer settings (bR Install);
  - not code-signed, nothing signed for v0.2.0, Smart App Control may block it, and the SHA-256 is the only check (item 14);
  - the WebView2 bootstrapper download was not exercised (bR Install);
  - no Visual C++ runtime is bundled, and a machine without it is untested (item 15).
- *Geometry:* the five types, one kind per column, MultiPoint refused (item 31).
- *CRS:*
  - GeoParquet 1.0.0 or 1.1.0: no `crs` key means CRS84; EPSG:4326 opens with the format's axis order.
  - Still refused: a `crs` key set to `null`; other GeoParquet versions; a latitude-first CRS you assert; a missing `crs` key with coordinates outside ±180/±90 (item 2's v0.2.0 paragraph).
  - The catalog for assertion: EPSG:2056 and EPSG:3857.
  - No reprojection (item 11; bR line 47 to 49).
- *Identity:*
  - With no `id` column: session identity, not saved, not exportable, and no way to declare an identity column (item 3).
  - An unusable `id` is refused, and the declaration form is offered.
  - Composite and non-integer keys are not supported (bQ §2).
- *Bounding box:* a `covering.bbox` is needed for view queries. Without one the file opens and the map draws at most 10,000 rows (item 101).
- *Session:* one file at a time; Windows only (bR line 48 to 49).

B4. **The example (Colour by, click, table, Save project).**
- Colour by: fill only, at most 12 categories from at most the first 1,000 features that pass the filter, others drawn as Other (bQ §5; item 65).
- A click with Navigate (N) shows attributes in the Feature tab unless a feature is pinned. Select (S) changes the selection (bQ §3).
- Table scopes: Filtered, Selected, and Selected, ignoring filter. Filtered shows at most 1,000 features and cannot be sorted (item 54). At most 32 attribute columns are shown (item 58).
- Save project: a button in the Layers region, or `/save`. It writes the filter, cards, style and view to `project.spatial` (bQ §6).
- Each save leaves a folder in the machine store (item 62).

B5. **"publish".**
- The control is **Export interactive map…** in the Layer tab's Export section; Row scope is **Current view** (the default) or **Whole dataset**; you type the destination's final path component to confirm, then click **Publish** (bQ §7).
- Under Current view with a filter applied, a sentence says the export uses the map extent (item 8).
- A bundle carries at most one attribute column (item 59).
- Refused: data in degrees (item 21), MultiPolygon, Point or lines (item 32), and session identity (item 3). So the EPSG:4326 and no-`id` files that v0.2.0 opens cannot be exported.

B6. **"What's coming in v0.2".** v0.2.0 is "the last release" (bR line 14). The branch names nothing after it: `main` is ahead, and nothing is claimed for it (bR line 42 to 43).

## C. What mR carries by a ruling or an obligation, and whether the draft keeps it

C1. Release status: "**Current release: v0.1.0**, a prototype for Windows x64. v0.2.0 is being prepared and has no date." (mR line 6). No source is named. PARTLY (A25, A38): "has no date" is dropped.

C2. Scope of the claim: "That is the whole claim, and it is a claim about v0.1.0. `main` is ahead of v0.1.0, and no behaviour on this page is claimed for it." (mR line 25 to 26). No source is named; bR carries the same at its line 42 to 45. NO.

C3. "Every limit is declared by name in [`KNOWN-LIMITATIONS.md`](KNOWN-LIMITATIONS.md); please read it before forming an expectation." (mR line 37 to 38). PARTLY (A36).

C4. Unsigned installer: "That is a fact about this build, not a statement that the file is safe; the published SHA-256 is the only check this release offers" (mR line 48 to 50). Source: KL entry 14, which rests on DECISIONS-PENDING entry 77 per the comment under item 14. PARTLY (A29, A30): "not a statement that the file is safe" and "only check" are dropped.

C5. WebView2: "the only network access in the install; the application itself makes none." (mR line 51 to 52). PARTLY (A28): the bootstrapper, the "only network access" and the app's own none are dropped, the last on purpose (the draft's correction 6). Part M's not-exercised fact is also dropped.

C6. Local-first: "No network access without an explicit grant (`docs/09_Security_and_Privacy.md`)." together with the loopback socket, the app's own origin and the pinned CRSs (mR line 62 to 64). Source: docs/09. PARTLY (A12; docs/09 is linked).

C7. Installed notices, "with the EPSG/IOGP acknowledgement and the AGPL §6(d) corresponding-source route (ADR-030)" (mR line 66 to 71). Source: ADR-030. NO.

C8. "The SKP protocol specification and all file formats are open, permanently (`docs/14`)." (mR line 141). Source: docs/14. NO.

C9. AGPL-3.0-or-later for the core (mR License). Source: ADR-009. YES (A53).

C10. CC-BY-4.0 for `docs/` (mR License). Source: ADR-009. PARTLY: A54 widens the scope.

C11. Apache-2.0 for client SDKs, "none exists yet" (mR License). Source: ADR-009. NO.

C12. DCO 1.1, "sign your commits" (mR License). Source: ADR-009; mC (docs/14 required the decision before the first external contribution). NO; only the CONTRIBUTING link remains (A52).

C13. "Details, provenance and what the AGPL does and does not provide: [`LICENSES/README.md`](LICENSES/README.md) and ADR-009." PARTLY: the LICENSES/README.md link is kept, ADR-009 is not named.

C14. "The bundled EPSG coordinate reference system data is © IOGP, used under the EPSG Terms of Use (`DEPENDENCY-LICENSES.md`)." NO; only the link remains, under another label (A55).

C15. "\"Spatial IDE\" is a working title, not a registered mark (`docs/14`)." Source: docs/14. NO.

C16. Contributing: "Read `docs/00` and `docs/01` first; cite documents by number; never edit an accepted decision — append." Source: mC's Working agreement. PARTLY: the link only.

C17. "How this page was checked": RELEASE-0.1.md Amendments 15 to 18 and Part M rows M1 to M3, M12 and M13 (mR line 102 to 121). bR carries its own equivalent (line 35 to 43). NO.

C18. The repository map and the pointer "[`governance/README.md`](governance/README.md)" for paths from before the move (mR line 123 to 144). NO.

C19. The docs/00 vision, marked as aim: "That is the aim. What exists today is the release described above." (mR line 100). PARTLY (A48 keeps the aim framing; the quotation is dropped).

The seven files name a source for C4, C6 to C15, C16, C17 and C19. They name none for C1, C2, C3, C5 and C18 (see Files needed 8).

## D. Sentences on main that invite general feedback or promote the project

No sentence invites general feedback. mR has no issues link. mC's only invitation to make contact is for security ("contact the maintainer directly", the Security section). Read as promotion or as a welcome:

D1 to D4. mR line 93 to 98, the docs/00 vision blockquote. Its four sentences:

```
> A **Spatial IDE** — VS Code's extensibility, Figma's immediacy and polish, Google Earth's
> directness, Jupyter's reproducibility — combined into an AI-native spatial computing platform.
>
> Not a next-generation QGIS. Not a clone with better defaults. A different category: the platform
> is a headless spatial kernel; the UI, the CLI, the notebooks, and the AI are all clients of it
> (see 02).
```

mR line 100 frames it: "That is the aim."

D5. mC line 3: "Thank you for wanting to work on this." This welcomes contributors; it does not invite general feedback.

mQ: none found.

## E. The comment blocks' statements of fact

E1. Draft line 5, "with five corrections by Fable", and draft line 102, "Fable's five corrections": NO. Six numbered corrections are listed (draft lines 103 to 108), and draft line 9 itself names "corrections 5 and 6".

E2. Draft line 7, checked against main's README at 4f0a6c61 and QUICKSTART at the v0.1.0 tag: CANNOT SAY. Neither revision is among the seven files.

E3. Draft line 8, "It describes v0.1.0.": YES (A25, A26).

E4. Draft line 103, the sentence to be checked against QUICKSTART and item 9: item 9 covers polygons, WKB and `covering.bbox` only. The CRS clause is item 2 and the `id` clause is item 3. Of v0.2.0 the sentence is false (A33).

E5. Draft line 104, main's README lists MultiPolygon, Point, LineString and MultiLineString and names no MultiPoint: YES (mR line 78; item 31 refuses MultiPoint).

E6. Draft line 105, "v0.1.0's button says Publish": YES. The label is "Publish…" (mQ §6; item 42).

E7. Draft line 106, the WebView2 sentence taken from main's README: PARTLY. mR says "Microsoft's bootstrapper" and "the only network access in the install" (mR line 50 to 52); the draft changes both.

E8. Draft line 108:
- "the application binds a loopback socket for its own data": YES (mR line 63; bR line 106 to 107).
- "the audit of 2026-12-18 lists indirect routes out": CANNOT SAY (not among the seven files).

E9. Draft line 110, KL item 8 corrected on 2026-10-10, the publish never refused at the v0.1.0 tag or on main: YES by the branch's copy (item 8, the italic correction line). Main's KL was not read.

E10. Draft line 110, "the export does not behave differently in v0.1.0 and v0.2": PARTLY. It holds for the filter (item 8). The branch shows other differences:
- the label, Export interactive map…;
- the Current view sentence (item 8);
- the Current view fix (item 42's v0.2.0 paragraph);
- the new refusals (items 32 and 3);
- the one attribute column (item 59).

E11. Draft line 110, "The sentence in this draft is right for both releases.": YES (A15; item 8).

E12. Draft line 110, mQ's line 108 still says the publish is refused: YES. mQ line 108 to 112 says it is refused by name, and item 8's correction says that was wrong for v0.1.0 too.

E13. Draft line 112, the filter example is the app's hint in v0.1.0: YES by mQ §4. The tag's copy was not read.

E14. Draft line 112, that the install facts, the two coordinate systems, the v0.2 list and the licence line agree with mR:
- the two coordinate systems: yes;
- the v0.2 list: yes (mR line 78 to 85);
- the install facts: partly (E7);
- the licence line: partly (A54).

E15. Draft line 112, "every linked file exists on main": CANNOT SAY. docs/05, docs/06 and docs/07 are not named in mR, mQ or mC, and docs/06 is named in none of the seven files.

E16. Draft line 114, "the button becomes Export interactive map": YES (bQ §7). The dialog's confirm button is still **Publish**.

E17. Draft line 116, the measured offsets (millimetres; about 1.3 m for six regional appellations): CANNOT SAY. The file it names is not among the seven, and it is not a fact about the release.

## Files needed

1. A listing of `docs/` on main at 522cbf13, to settle whether docs/02, 05, 06, 07 and 09 exist (A50, E15).
2. `LICENSES/README.md` on main, for the scope of CC-BY-4.0 and the licence of the root documents (A54, C10).
3. `DEPENDENCY-LICENSES.md` on main, its opening section, for the "Third-party notices" label (A55).
4. `docs/adr/ADR-009` on main: does it place licence text on the README (C9 to C14)?
5. `docs/adr/ADR-030` on main: does it place notices text on the README (C7)?
6. `docs/14` on main, for open formats, the working title and the DCO timing (C8, C15).
7. `docs/09_Security_and_Privacy.md` on main, for local-first and reporting security issues (C6, A51).
8. The form and rulings that set the text of main's README (the README piece's form under `governance/forms/root/` and the directives that approved its wording). They would show which of C1 to C19 are the human's approved words or red-line text, and give the sources for C1, C2, C3, C5 and C18.
9. The human's message of 2026-12-19 that holds item A2, for D's criterion.
10. `KNOWN-LIMITATIONS.md` on main, item 8 (E9 on main).
11. The audit of 2026-12-18 named in draft line 108 (E8).

## Points read one way that could be read another

1. I read "true of release/v0.2" as true of v0.2.0 as the branch describes it. Sentences that name v0.1.0 as current are NO; A6 ("The first release is…") is read literally, as a statement about v0.1.0, and is YES.
2. The branch calls v0.2.0 "the last release" (bR line 14). Main calls it unreleased (mR line 6). I followed the branch.
3. The human's account, the hypothetical case and the lead-ins are counted as CANNOT SAY: they state no fact. They are not judged, per the brief.
4. On A12, "needs no account" is not settled by the documents. It could be read as following from "the application itself makes none beyond this machine".
5. On A27, the absence of administrator rights is observed on v0.1.0 only. It could be read as carried to v0.2.0 by "the same installer settings".
6. On A28, I read "downloads it" (the runtime) as differing from "downloads Microsoft's bootstrapper for it".
7. On A54, I read "the documentation" as wider than `docs/`. LICENSES/README.md could show otherwise (Files needed 2).
8. On A33, the bounding-box clause is supported by bQ §2's "must carry" even though item 101 says the file opens without one. The sentence is NO on its other two clauses either way.
9. The v0.2 list (A39 to A44) is judged as the content of v0.2.0, and its heading (A37) separately.
10. In D, the vision quote is read as promotion and the thank-you line as a welcome. The text of the human's item A2 was not among the files.
11. The system definition asks for a first line of the form `<branch> @ <commit>`. This report is not a gate report, so the brief's first line stands, and the revisions are named on the second line.

REPORT PATH: state/consults/2026-12-19-the-readme-draft-read-against-release-v0-2-at-514f9e11-architect.md

No call was refused.
