READ: the approved README against v0.2.0 at 6e98e0326 and main at e5e052937: clauses 111, hold 88, no longer hold 5, cannot be said 18, of these in first-person sentences 12; links that miss their target 5; faults with no message at the tag 6.

**How this counts**
- A clause that is false, or not true in every case, counts as "no longer holds", even if that was already so when the text was approved. Answer 8 says which.
- The 12 first-person clauses are all "cannot be said". They are the opening paragraph (3 sentences) and "The map that started it" (9), one clause per sentence.
- The 5 links are the three to KNOWN-LIMITATIONS.md and the two to QUICKSTART.md, judged against main as it stands today.
- The 6 faults are items of KNOWN-LIMITATIONS at the tag. A seventh is only on the release page.
- Short names: KL is KNOWN-LIMITATIONS at the tag, QS is QUICKSTART at the tag, RP is the release page's text, tR is the tag's README.

## 1. The clause table

H = holds, N = no longer holds, C = cannot be said, [1st] = first-person.

**Opening**

| # | Clause | | Where |
|---|---|---|---|
| 1 | open-source desktop application | H | tR License; `tauri.conf.json` |
| 2-4 | [1st] "I started Spatial IDE after…"; "I wanted it…"; "Remaking that map…" | C | the human's account |
| 5 | still early days | H | RP "What v0.2.0 is": second packaged build of the prototype |
| 6 | current release is v0.2.0 | H | RP |
| 7-12 | opens GeoParquet; filters with SQL; styles; shows attributes; saves as a project; exports maps | H | RP "What v0.2.0 is"; tR "What works today" |
| 13 | runs on Windows | H | KL 1 |

**A quick example**

| # | Clause | | Where |
|---|---|---|---|
| 14 | "Say you have…" | C | hypothetical, no fact |
| 15 | open the file, enter `zone = 'residential'` | H | QS section 4 (the field's own hint) |
| 16 | Apply, and the map shows the matching parcels | H | QS 4. Limits: KL 7, 117 (answer 5) |
| 17 | Zoom to layer fits what it has loaded | H | KL 61 |
| 18, 19 | hover for id; click for attributes | H | KL 52; `DEFAULT_TOOL` is navigate. Hover and click are refused when polygons average under 9 pixels (KL 60) |
| 20, 21 | appearance; Colour by | H | QS 5; KL 65 |
| 22 | list them in the Table | H | KL 54 (at most 1,000, no sort) |
| 23, 24 | project keeps filter, style, view; opens again | H | QS 6; KL 4 |
| 25 | files read and processed on your computer | H | tR Local-first; `server.rs` binds 127.0.0.1 only |
| 26 | folder with the data and a viewer | H | KL 12. See KL 59 in answer 5 |
| 27, 28 | must be served; the app does not serve it | H | KL 12 |
| 29, 30 | whole file or area shown; filter not carried | H | KL 42 (v0.2.0 paragraph), KL 8. True of rows, not of columns |

**The map that started it**

| # | Clause | | Where |
|---|---|---|---|
| 31-39 | [1st] all nine sentences | C | the human's account |

**Trying it out**

| # | Clause | | Where |
|---|---|---|---|
| 40, 41 | v0.2.0, Windows x64; the page describes it | H | RP |
| 42, 43 | main is ahead; nothing claimed for main | H | git: main holds 1,956 commits the tag does not |
| 44, 45 | installer's name; checksum on the release page | H | RP "Installer", "SHA-256" |
| 46 | your user account only | H | `installMode` is `currentUser` |
| 47 | v0.1.0 asked for no administrator rights | H | tR Install; walkthrough M1 |
| 48 | built from the same settings | H | `tauri.conf.json`, v0.1.0 against v0.2.0: only the version and one added resource file differ |
| 49-52 | not signed; Windows may say so; a fact, not a safety claim; SHA-256 the only check | H | KL 14, with its v0.2.0 paragraph |
| 53, 54 | bootstrapper downloaded; only network access in the install | H | RP "Before you install" |
| 55 | "it was not exercised when the install was walked through" | **N** | The walked install was v0.1.0's. RP "How it was checked": that walk "was not repeated for v0.2.0" |
| 56 | "A few things to know…" | C | lead-in, no fact |
| 57-59 | five types read; one kind per column; others refused | H | KL 31. Rows with empty shapes: answer 5 |
| 60 | declares EPSG:4326: opens | H | KL 2, v0.2.0 paragraph |
| 61 | no `crs` key: opens | **N** | Refused when the open-time check finds coordinates outside ±180/±90 (KL 2 and 22; RP "Since v0.1.0") |
| 62, 63 | offers two systems; or a pasted definition | H | QS 2; `formFamilyForCode`. One reading fails: a file that *declares* a system the app cannot use is refused with no offer (comment of `nextFormFamily`) |
| 64 | nothing is reprojected | H | KL 11 |
| 65 | looks for an integer `id` | H | KL 3 |
| 66 | a file with no `id` column opens | **N** | Refused when it has its own column `file_row_number` (KL 106; RP) |
| 67 | identified for that session only | H | KL 3 |
| 68 | unusable `id`: refused, and you can name another | H | KL 3; QS 2 |
| 69, 70 | no `covering.bbox`: opens; at most 10,000 rows | H | KL 101 |
| 71-73 | no export of degrees; of multi-polygons, points, lines; of a file opened with no `id` | H | KL 21, 32, 3 |
| 74, 75 | one file at a time; Windows only | H | KL 10, 1 |
| 76 | quick start explains the requirements | H | QS 2, at the tag |
| 77 | every limit is declared by name | C | tR says the same. No reading can show that a list is complete |
| 78 | "and so are the faults that v0.2.0 is known to hold and does not fix" | **N** | One is not: bounding-box columns stored as wide decimals. RP says it "is not named in KNOWN-LIMITATIONS"; ADV-2026-12-26-54 item 4 changed tR for this |
| 79 | "Two of those faults give wrong values or wrong rows with no message" | **N** | Answer 4 |
| 80 | wide decimals, item 104 | H | KL 104. Fixed on main |
| 81 | NaN, item 105 | H | KL 105. Changed on main |

**What comes next to Local-first**

| # | Clause | | Where |
|---|---|---|---|
| 82, 83 | released; later work is on main, unreleased | H | RP; the tag; git |
| 84 | what is planned is in the roadmap | H | docs/07. It gives phases (Alpha, Beta, 1.0) and names no release after v0.2.0 |
| 85 | the five technologies | H | the tag's tree; docs/02 |
| 86, 87 | engine separate from interface; the aim | H | docs/02 Module map; docs/00 |
| 88 | released today: the desktop application | H | RP |
| 89, 90 | the documents are the design; parts are not built | H | docs/02, 05, 06; docs/07 Alpha onward |
| 91 | protocol and formats open, permanently | H | docs/14, first constraint |
| 92 | no network access without a grant | H | docs/09 Posture |
| 93, 94 | one loopback socket; its own window's origin | H | `server.rs`: one bind, Origin check; docs/09 |
| 95 | fetches nothing at runtime | H | Of the app's own code. I found no HTTP client in it. The architect's part 2 cites an audit listing five indirect ways, none pinned by a test |
| 96 | coordinate systems pinned in the tree | H | KL 2 |
| 97 | notices in the window and in `NOTICE.txt` | H | `NoticesPanel`; `tauri.conf.json` resources |

**Getting involved, License**

| # | Clause | | Where |
|---|---|---|---|
| 98 | report it | C | whether issues are open needs the network |
| 99 | security: no public issue; the guide says what to do | H | main, CONTRIBUTING "Security" |
| 100 | guide explains how changes are proposed | H | CONTRIBUTING |
| 101 | read `docs/00`, `docs/01`; cite by number; append | H | CONTRIBUTING; its own text names `docs/README.md` and `docs/01`, not `docs/00` |
| 102, 103 | how this page's claims were checked; a map of the repository | C | The file does not exist yet. 102 is true only if the file records the check of *this* page. Main's section of today records v0.1.0's |
| 104 | how the work is run | H | governance/README.md |
| 105-110 | the six License sentences | H | LICENSES/README.md layers table; CONTRIBUTING. Open since the architect's part 3: docs/LICENSE names parts of `docs/`, while the page says `docs/` |
| 111 | working title | H | docs/14 |

## 2. The links

There are 14 targets in 20 places. Relative links of the form `../../` resolve only on GitHub's own page, and I did not open them.

| Target | Places | Today |
|---|---|---|
| `../../releases/tag/v0.2.0` | 2 | tag exists; not opened (no network) |
| `../../issues` | 1 | not opened |
| `QUICKSTART.md` | 2 | exists on main, but is v0.1.0's guide (by its commit subjects; its blob differs from the tag's) |
| `KNOWN-LIMITATIONS.md` | 3 | exists on main, but its title is "Known limitations — Spatial IDE v0.1.0" |
| docs/00, 02, 05, 06, 09 (one each), docs/07 (two) | 7 | exist on main |
| `CONTRIBUTING.md` | 2 | exists on main |
| `governance/README.md`, `LICENSES/README.md` | 1 each | exist on main |
| `governance/FRONT-PAGE-RECORD.md` | 1 | does not exist; this piece makes it |

**Release link and asset name:** both match. RP lists `Spatial.IDE_0.2.0_x64-setup.exe`, the page's own spelling.

**Which copy each link needs**
- **KNOWN-LIMITATIONS, all three places: the file at the tag.** The page describes v0.2.0. The third place gives items 104 and 105 as faults of v0.2.0, and main's file says both are changed there.
- **QUICKSTART, both places: the file at the tag.** Main's copy will do only if the merge brings the branch's in and it stays v0.2.0's.
- PROPOSAL: `../../blob/v0.2.0/KNOWN-LIMITATIONS.md` and `../../blob/v0.2.0/QUICKSTART.md`. RP already links the tag's copies.

## 3. The item numbers

| Item | At the tag | On main today | The sentence needs |
|---|---|---|---|
| 14 | "The installer is not signed.", with a v0.2.0 paragraph naming the v0.2.0 installer | same title, v0.1.0's file only | the tag |
| 104 | decimals above precision 38 read as a 64-bit number, no message | same title, plus a paragraph that main has fixed it | the tag |
| 105 | a filter on a column holding NaN can return the wrong rows, no message | another title: main counts NaN as larger than every number; the old fault is told as v0.2's and v0.1.0's | the tag |

Other numbers move too. The tag's 77 is main's 90. The subjects of the tag's 119 and 120 are main's 108 and 109. The tag's 117 to 126 do not exist on main, whose last item is 114.

## 4. "Two of those faults"

**Not true. At the tag there are six in KL, and a seventh on RP.**

| Item | What goes wrong, with no message |
|---|---|
| 77 | A feature whose stored bounding box is missing, damaged or too small is left out of the map and of a Current view export: "nothing says so". The status line can still say all features are shown |
| 104 | wrong values; a filter finds the wrong rows |
| 105 | wrong rows |
| 119 | two differing descriptions of the geometry: another geometry column, another coordinate system, or features left out |
| 120 | columns with the same name: another column's values, also in a filter, a colour or an `id` |
| 123 | a pasted definition that gives an entry twice: the later one is read. The item names no wrong value; that the coordinate system can then be the wrong one is my inference |
| none (RP only) | bounding-box columns stored as wide decimals: a query for an area found none of its two features |

- **"Two" was already short at approval.** Item 77 stood in the file at 514f9e11, the commit the architect read.
- **The tag's own guide names four.** QS section 2: "among them items 104, 105, 119 and 120".
- **Strictest count:** without 123, and counting only what the items themselves say, it is five.
- **Not counted:**
  - 121: the number shown is the stored one, only unexplained.
  - 22: a projected file inside ±180/±90 is not detected, but the summary records the assumed system.
  - 19: changes to a file that the app cannot detect, a declared limit.
  - 85: fixed in v0.2.0.
  - 98, 102, 107, 117, 122: the status line says something.

## 5. What is missing and makes a sentence misleading

1. **Dates, times and decimals.** "click it to read its attributes" and "filters them with SQL" read as covering every column. Date, time and timestamp columns are neither shown nor filtered (KL 121; RP). Decimals up to precision 38 are set aside too (KL 104, first sentence).
2. **An export carries at most one attribute column,** the one Colour by uses (KL 59). "a folder containing the data" and "The export covers the whole file" read as if every column went along. RP does not say this either.
3. **Rows with an empty shape or an empty part.** "Polygons, multi-polygons, points, lines and multi-lines are read", but one such row stops each map request that reads it, and other features can then be missing (KL 102, 122; RP).
4. **Large files.** "the map shows the matching parcels", but past the render budget parts are not drawn, and an area cut short can stay unfilled even after zooming in (KL 7, 117; RP).
5. **The packaged v0.2.0 was not walked on a clean account** (RP). Clause 55 hides this. Its correction in answer 8 cures it.

Lesser: "list them in the Table" stops at 1,000 features, unsorted (KL 54).

## 6. The License section and the working-title line

**The same, byte for byte,** from the heading `## License` to the end of the working-title line. There is no first difference. In main's file one empty line and "## Contributing" follow; in the text the page ends there.

## 7. What leaves the front page

"Untrue" means untrue as a statement about today, since the release.

| Main's section | What the new text does not carry | Untrue now |
|---|---|---|
| Opening | the first sentence ("stays on your machine"); "Current release: v0.1.0…"; the row of page links | "Current release: v0.1.0"; "v0.2.0 is being prepared and has no date." |
| What you can do | the `id < 100` example; the list of style properties; the manifest; the address `viewer/index.html`; "a bundle cannot record one"; "That is the whole claim…"; "`main` is ahead of v0.1.0…" | nothing as said of v0.1.0. Of the current release: a style "the same for every feature" |
| Limits to know first | "Polygons only"; the refusal of latitude-first systems, EPSG:4326 included | both, of the current release |
| Install | the v0.1.0 file name and the note on the space and the dot; the install folder; the `NotSigned` reading; "the application itself makes none" | the v0.1.0 file as the one to download |
| Quick start | what the file needs; what the app says on refusal; the slice end to end | "a declared CRS whose definition establishes an easting-first axis order, and an identity column" as needs |
| Local-first | that the two notices are the same bytes; the third notice in `bundle-viewer\`; what the notices list; the EPSG and AGPL route; ADR-030 | nothing |
| What comes next | the whole section | "is being prepared"; "It is not released and has no date."; "Until v0.2.0 is released, what works today is v0.1.0". Its list of additions is now the release's |
| Where this is going | the docs/00 quotation and its lead-in | "the release described above" meant v0.1.0 |
| How this page was checked | the whole section: Amendments 15 to 18, Part M rows M1, M2, M3, M12, M13, the EPSG:2056 file, the WebView2 case, the v0.2.0 sittings | nothing, but it is all v0.1.0's evidence except the last bullet. For v0.2.0 the record needs RP's facts: not every row was sat, and the later repairs were not sat |
| In this repository | the table of folders; the list of root files; where a form goes and how an old path resolves | nothing |

Contributing is carried whole. So are the first paragraph of Local-first, the sentence on the open protocol, and License.

## 8. The five clauses that no longer hold

None stands in a first-person sentence. All words below are my PROPOSAL.

**55. The WebView2 case.** Brings the fact into line with the release; the sentence always meant v0.1.0's walk.
> That is the only network access in the install, and it was not exercised when the install of v0.1.0 was walked through; that walk was not repeated for v0.2.0.

**61. No `crs` key.** More than an update: the exception was already there at approval.
> In a GeoParquet file of version 1.0.0 or 1.1.0, a file that declares EPSG:4326 opens, and so does one that has no `crs` key, unless the open-time check finds coordinates in it that cannot be longitude and latitude.

**66. No `id` column.** More than an update, for the same reason.
> A file with no `id` column opens, with its features identified for that session only, unless it has a column of its own named `file_row_number`, in capitals or not.

**78. The faults in Known limitations.** A fact brought up to date (RP; ADV-2026-12-26-54 item 4). Its item 6 says the branch README's clause does not go to main's README. This text makes the same claim, so it needs the exception for itself.
> and so are the faults that v0.2.0 is known to hold and does not fix, save one on bounding-box columns stored as wide decimals, which the release page names;

**79. "Two of those faults".** Partly an update (119, 120 and 123 are new), partly more (77 was missed). It gives no number, so a later finding does not make it false.
> Among those faults, these can give wrong values, wrong rows or the wrong coordinate system, or leave features out, with no message: a decimal column of precision above 38 (item 104), a filter on a column of floating-point numbers that holds NaN (item 105), a stored bounding box that is missing or wrong (item 77), a file that describes its geometry twice (item 119), columns with the same name (item 120), and a pasted coordinate system definition that gives an entry twice (item 123).

## Files read

**Whole**
- The approved text.
- At the tag: README and QUICKSTART.
- On main: README; docs/00, 05, 06, 07, 09 and 14; the two directives (ADV-2026-12-26-54 and -57).
- The release page's text.
- The architect's part 2 and part 3.

**In part**
- KNOWN-LIMITATIONS at the tag: most items read. Items 33, 35 and 69 to 75 by title only, and the ends of 8 and 32 not read. A search of every item for words of silence ("no message", "nothing says" and the like) backs answer 4.
- KNOWN-LIMITATIONS on main: all titles; the header and items 14, 85, 90 and 104 to 108 read, and part of 109.
- The walkthrough and `governance/RELEASE-0.1.md`: searched only.
- docs/02 and CONTRIBUTING: most of each. LICENSES/README.md, DEPENDENCY-LICENSES.md and governance/README.md: openings only.
- The architect's part 1: all but its first lines and its end.
- Code at the tag, by symbol: `tauri.conf.json`, `server.rs`, `AdmissionPanel.tsx`, `formatRefusal.ts`, `NoticesPanel.tsx`, `selectionConstants.ts`, `attributes.rs`, `dataset.rs`.

**Beyond the reading list, through git in the named checkouts**
- Item titles of KNOWN-LIMITATIONS at 514f9e11.
- For QUICKSTART on main: its blob id and last commit subjects, not its text.

**One slip, mine.** One command named `KNOWN-LIMITATIONS.md` without its folder, so it read lines of that file in C:/dev/spatial-ide, which is off limits. The output was too long and was cut before any of those lines reached me. I did not open the saved copy, asked again with full paths, and used nothing from it. Nothing was written there.

REPORT PATH: state/consults/2026-12-27-the-approved-readme-read-against-v0-2-0-and-main-reviewer.md

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
