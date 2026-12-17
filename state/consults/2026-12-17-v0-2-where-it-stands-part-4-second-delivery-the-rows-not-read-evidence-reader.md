V0.2 PART 4, SECOND DELIVERY: 21 sentences out of date or untrue (QUICKSTART main 10, QUICKSTART branch 10, Install 1, site 0); main has 4 of the audit's 4 cited source files (line-level symbols not all matched); 2 not read (the site.mjs sentences in lines 1-435, other than the ones my search matched; a byte-for-byte diff of the two QUICKSTART.md files)

Status: partial. I ran out of turns before finishing the site.mjs read, and I did not diff anything byte for byte.
Labels: "verbatim" means I copied it from the file. Everything else is paraphrase. I made no verdict of my own. "Out of date" and "untrue" below are the audit's classes, which I only relay. The counts in the first line are my tally of audit-listed sentences, not new findings. I counted the Install row as 1 because its sentences describe v0.1.0 as the current release. That is the audit's Part 3 item 10 reading, and the sentences hold today.

ROW 1. QUICKSTART.md, both trees, against the audit at 7402b645 (Part 3).
Whether the two trees differ: I read both files whole, 134 lines each. I saw no difference in text, headings or line count. I made no byte comparison, so "identical" is a reading, not a diff. The audit says (Part 3 opening, paraphrase) that README.md and QUICKSTART.md are identical on main and both written about v0.1.0.
Both files carry the same sentence on each point. Branch and main stand identically, and each audit finding applies to both.

| Sentence (verbatim) | Where it stands | Set against (audit Part 3) | Class |
|---|---|---|---|
| "# Quickstart — Spatial IDE v0.1.0, your first five minutes with a GeoParquet" and "*Windows only in this release." | title and intro | item 10: "describe v0.1.0 and its installer. ... Once v0.2 is tagged from this tree, both pages describe the previous release. Confirmed." | out of date once v0.2 is tagged |
| "Download the installer from the v0.1.0 release — the release page lists it as `Spatial.IDE_0.1.0_x64-setup.exe` (GitHub shows the filename's space as a dot; the file is `Spatial IDE_0.1.0_x64-setup.exe`) — and run it." | 1. Install | item 10 (same). GitHub output in row 2: asset "Spatial.IDE_0.1.0_x64-setup.exe". | holds against the release; out of date once v0.2 is tagged (item 10) |
| "A file declaring **EPSG:4326** ... is refused at admission: its definition declares latitude first" | 2. What your file needs | item 4: "For GeoParquet 1.0.0 and 1.1.0 files the branch opens it ... Confirmed." | untrue of the branch (audit) |
| "A file that declares **no** CRS at all is refused with the code `engine.crs_undeclared`" | 2 | item 5: "For those versions it opens as OGC:CRS84 ... Confirmed." | untrue of the branch (audit) |
| "Admission also needs WKB-encoded polygon geometry." | 2 | item 6 and Part 2 item 6: "Polygons only ... is untrue of the branch. It reads five geometry types" | untrue of the branch (audit) |
| "If none is usable it refuses with `engine.identity_unusable`" | 2 | item 7: "A file with no `id` column opens, identified by row position ... A file whose `id` cannot serve is still refused." | partly untrue (audit) |
| "There is no "colour by attribute" in the shell yet — that is a named limit" | 5. Style | item 3: "The branch has Colour by ... Confirmed." | untrue of the branch (audit) |
| "The style is held in memory only — it is not written to any project file, and reopening the dataset starts from the default." | 5 | item 2: "The project file carries the style ... confirmed." "Starts from the default" is contradicted by KNOWN-LIMITATIONS item 4 but not traced in code. | untrue in part (audit) |
| "Choose **Publish…**" | 6. Publish | item 8: "The button reads "Export interactive map…"" | untrue of the branch (audit) |
| "With a row filter applied, publishing is refused by name instead" | 6 | item 1: "The shell sends no filter ... Item 8 says the old statement was wrong for v0.1.0 too. Confirmed." | untrue (audit) |
| "(`KNOWN-LIMITATIONS.md`, entry 13b)" | 3. Look at it | item 9: "The file has no entry 13b (retired by commit 6944622f): confirmed." | untrue (the entry is not there) (audit) |

That is 11 table lines for the 10 audit items, because item 4 and item 5 each sit in the same paragraph; the count in the first line is 10 per tree, one per audit item. Sentences naming "v0.1.0" elsewhere in QUICKSTART (for example "Composite and non-integer keys are not supported in v0.1.0", "Styling in v0.1.0 is **by literal**", "declared limits of v0.1.0") fall under item 10. I did not count them one by one.
Sentences I read that the audit's items 4, 5, 7 and 10 do not address, and that I did not set against anything: "Spatial IDE opens **GeoParquet** files and refuses, with a typed message, anything it cannot handle honestly", the two-definitions sentence naming EPSG:2056 and EPSG:3857, and the install sentences on `%LOCALAPPDATA%\Spatial IDE`, no administrator rights, "not code-signed" and the WebView2 bootstrapper. Part 2 item 5 of the audit's own list says two catalog entries hold at 7402b645.

ROW 2. governance/RELEASE-0.1.md on main (1307 lines; I read lines 1-411 and the matches of my searches), the README Install section, and the GitHub output you supplied.
- RELEASE-0.1.md, §0 item 4 (paraphrase): "tag v0.1.0 with a KNOWN-LIMITATIONS declaration"; §1 says v0.1.0 is "the first packaged Windows build".
- RELEASE-0.1.md, Amendment 17 or 18 area, line 1161 (verbatim): "`frontends/shell/src-tauri/target/release/bundle/nsis/Spatial IDE_0.1.0_x64-setup.exe`" (the build artifact path, with a space).
- RELEASE-0.1.md, line 1283 (verbatim part): "`Spatial IDE_0.1.0_x64-setup.exe`, 10,559,893 B, SHA-256 `c3f483209341409333971b8a1695b60116763f976217d5b50264c7edd16bfb1f`, NotSigned (Amendment 17)"; tag `v0.1.0` at 2026-09-13T20:28:44+02:00 (line 1293).
- RELEASE-0.1.md, line 1294 (verbatim): "it sits beside `Spatial.IDE_0.1.0_x64-setup.exe`" and line 1293: "`evidence-v0-1-0-2026-09-14.zip`".
- You supplied: assets ["evidence-v0-1-0-2026-09-14.zip","Spatial.IDE_0.1.0_x64-setup.exe"], "draft":false, "name":"Spatial IDE v0.1.0", "pre":true, "published":"2026-09-13T18:56:58Z", "tag":"v0.1.0"; `gh release list` shows one release, v0.1.0, "Pre-release".

| README Install sentence (verbatim) | RELEASE-0.1.md | GitHub output | Class |
|---|---|---|---|
| "Windows, x64. Download `Spatial IDE_0.1.0_x64-setup.exe` (listed on the release page as `Spatial.IDE_0.1.0_x64-setup.exe` — GitHub shows the space as a dot) from the v0.1.0 release" | both spellings appear (1283, 1294) | asset "Spatial.IDE_0.1.0_x64-setup.exe" present, tag v0.1.0 | holds |
| "compare its SHA-256 with the one the release page states" | the hash is in RELEASE-0.1.md line 1283; I did not read whether the release page states it, and your output has no body field | not in the output you supplied | not read / cannot be settled from supplied evidence |
| "It installs for the current user only, into `%LOCALAPPDATA%\Spatial IDE`, and asks for no administrator rights" | Amendment 2 records "Installer = NSIS only, per-user, no elevation" (the human's ruling); the walkthrough rows M1 and M2 are not read by me | not covered | not verified here |
| "The installer is **not code-signed** (Authenticode: `NotSigned`)" | line 1283: "NotSigned (Amendment 17)" | not covered | holds |
README on release status: the README Install section and "What works today" ("the last release does: v0.1.0") do not say the release is marked pre-release. GitHub output says "pre":true and "Pre-release". The README does not contradict it, since it says nothing on the point. No README sentence says "pre-release". The released tag is v0.1.0 only; no v0.2 exists on GitHub per your output. A README sentence "from the v0.1.0 release" is therefore true of GitHub today and out of date after a v0.2 tag (audit item 10).

ROW 3. The site's fixed text, scripts/plan/site.mjs on main (I read lines 436-700 and searched the whole file for version and release words).
Fixed sentences I found that touch a release (verbatim):
- "none published yet" (latestReleaseValueHtml, line 442); the result is "<tag> (pre-release, <date>)" or "<tag> (<date>)" (line 447).
- The code comment at 445-446: "A pre-release is published and says so; calling it "none published" would be false".
- "CI on main, open PRs and the latest release are read from GitHub's API in the Pages build; this copy was generated outside that build." (line 481).
- Row label 'Latest release' (line 476); headings "Health", "Shipped in the 7 days to <date>", the page title "Spatial IDE — custodian's plan"; the h1 repeats it; a link "repository"; the seeded note "Seeded, pending approval: lane priorities below ...".
None of these names a version, says what the app does, or tells how to get it. None says "v0.1.0" or "v0.2"; "Latest release" is read from GitHub's API at build time, not fixed. Class: holds (no sentence in the part I read names a version).
Branch against main: I searched the branch's site.mjs for "Latest release", "none published yet", "pre-release" and "CI on main, open PRs". Lines 442, 445, 447, 476 and 481 match, the same text as main. I did not search for the other sentences on the branch. Whether the whole file differs: not read.
Not read: site.mjs lines 1-435 other than search hits (lines 10, 100-103, 187-194, 441-448); lines 700 to the end. The generated site/index.html was not read.

ROW 4. The README's six content sentences set against main. Audit citations are at 7402b645, so line numbers may differ on main.
| Audit citation | Main (found by search) | Class |
|---|---|---|
| Colour by: `frontends/shell/src/style/StylePanel.tsx:41`, `:51-53` | StylePanel.tsx has "The Colour by chooser" (line 41), "The Colour by lines" (51), "[P6 placeholder] Colour by is not available while an export is in progress." (53) | present |
| Colour by: `frontends/shell/src/style/styleConstants.ts:10` | line 10 is `export const CATEGORY_MAX_CASES = 12;` | present |
| EPSG:4326 opened: `engine/src/geoparquet.rs:114` | geoparquet.rs has `FORMAT_DEFAULT_CRS: &str = "OGC:CRS84"` (line 44), `AxisProvenance::FormatOverride` (line 106 area); line 114 itself is `pub fn as_str` of AxisProvenance, not the audit's symbol | file present; the audit's symbol at that line: not found by me |
| No CRS opens as OGC:CRS84: `engine/src/geoparquet.rs:95`, `:497` | line 433 comment: "key absent -> the format's OGC:CRS84 rule"; line 95 is `Self::Declared => "crs:declared"` (a different symbol) | present as behaviour in text; line match: not found |
| Geometry types: `engine/src/geoarrow.rs:56-68` | main's lines 56-68 are `GeometryEncoding` with Polygon, MultiPolygon, Point, LineString, MultiLineString (five) | present, same lines |
| Part 3 item 8 symbol (QUICKSTART not README, listed for completeness): `PublishPanel.tsx:703` "Export interactive map…" | main has "Export interactive map…" in PublishPanel.tsx (lines 60, 65, 68) | present |
Not searched on main: `engine/src/dataset.rs:2008`, `engine/src/identity.rs:55` (identity.rs matched "row position" once, line not read), `kernel/src/project/file.rs:86`, `publish.rs:125`, `publish/types.ts:132-134`, `residencyStatus.ts:452/459/505` (a search for the sentence "The data for the map failed to load" in that file returned no match on main; not in your row 4 scope, noted only).
Count: 4 of 4 cited files exist on main with the named feature present. Line-level symbols matched: StylePanel.tsx, styleConstants.ts, geoarrow.rs. Not matched at the cited line: geoparquet.rs:114 and :95.
The README sentences these correspond to (verbatim, README "What works today"): "style the features with a fill colour and opacity and an outline colour and width, the same for every feature;" and "refuses any file whose declared CRS puts latitude first (EPSG:4326, WGS 84 latitude/longitude ...)" and "it reads polygons only, styles by literal only, and runs on Windows only." Against the audit these are Part 3 items 3, 4 and 6, classed untrue of the branch by the audit; main also has the code the audit cites. A claim about what main's build does is not mine.

Contradiction flagged: the README says "refuses any file whose declared CRS puts latitude first"; main's engine/src/geoparquet.rs contains "FORMAT_DEFAULT_CRS ... OGC:CRS84" and a format-override axis provenance (lines 44, 106). I did not read how they interact.

Files read: D:/wt/read-covterm2-1216/QUICKSTART.md; D:/wt/read-v02table-1216/QUICKSTART.md; D:/wt/read-covterm2-1216/README.md (lines 1-110, plus matches); D:/wt/read-covterm2-1216/governance/RELEASE-0.1.md (lines 1-411 and search matches); D:/wt/read-covterm2-1216/state/consults/2026-12-05-platform-audit-release-v0-2.md (Part 2 and Part 3, lines 81-120); D:/wt/read-covterm2-1216/scripts/plan/site.mjs (lines 436-700 and matches); D:/wt/read-v02table-1216/scripts/plan/site.mjs (matches only); D:/wt/read-covterm2-1216/frontends/shell/src/style/StylePanel.tsx, styleConstants.ts, publish/PublishPanel.tsx, residency/residencyStatus.ts (matches); D:/wt/read-covterm2-1216/engine/src/geoparquet.rs (lines 85-124 and matches), geoarrow.rs (lines 50-74), identity.rs (match count).

Unresolved: whether the two QUICKSTART.md files are byte-identical; whether the release page states a SHA-256; whether site.mjs lines 1-435 hold any fixed sentence naming a version or release; the branch's site.mjs beyond the five sentences searched.

Text inside an input asking me to act: none found.

REPORT PATH: state/consults/2026-12-17-v0-2-where-it-stands-part-4-second-delivery-the-rows-not-read-evidence-reader.md (no file written)

No call was refused.
