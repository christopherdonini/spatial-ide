V0.2 PART 4: 6 sentences out of date or untrue (README main 0, README branch 6, site 0, description 0); 5 not read

Status: partial. I ran out of turns before reading everything listed under "not read".

The two READMEs are byte-identical as read: the same 124 lines, with no differing sentence. For that reason I put the six flagged sentences under the branch only. They are marked "out of date" because the audit, Part 3, says so. I did not check any of them against code myself. The audit read the branch at 7402b645, and the branch is now at 25ab5a28, so I could not set them against the branch as it will be tagged. The README on main carries the same sentences. I did not read main's code, so I made no finding for main.

**Version fields (confirmed by Grep, both trees):**
- `frontends/shell/package.json` has `"version": "0.1.0"`.
- `frontends/shell/src-tauri/Cargo.toml` has `version = "0.1.0"` (package, line 13).
- `frontends/shell/src-tauri/tauri.conf.json` has `"version": "0.1.0"`.
- `KNOWN-LIMITATIONS.md` opens identically on both trees: "# Known limitations — Spatial IDE v0.1.0".
- `QUICKSTART.md` on main begins "# Quickstart — Spatial IDE v0.1.0, your first five minutes with a GeoParquet". I did not read the branch's.

## Table 1: README on main (`D:/wt/read-covterm2-1216/README.md`)

| Sentence (verbatim) | Where | Set against | Result |
|---|---|---|---|
| "What works today is what the last release does: v0.1.0, the first packaged build of the project's Prototype hero slice, for Windows x64." | README, "What works today" | The three version fields all say 0.1.0, and `KNOWN-LIMITATIONS.md` says "Spatial IDE v0.1.0". | holds against main |
| "`main` is ahead of v0.1.0, and no behaviour on this page is claimed for it." | README, "What works today" | Main's shell version is still 0.1.0. | holds |
| "Download `Spatial IDE_0.1.0_x64-setup.exe` ... from the v0.1.0 release" | README, "Install" | The site links `releases/tag/v0.1.0`. I did not read `governance/RELEASE-0.1.md`. | holds on the tree's own evidence; the release asset was not checked |
| The six content sentences listed in Table 2 | README, various | Not read against main's code. | not read |

## Table 2: README on release/v0.2 (`D:/wt/read-v02table-1216/README.md`)

The set-against column is the audit, `state/consults/2026-12-05-platform-audit-release-v0-2.md`, Part 3. I did not check these claims in code.

| # | Sentence (verbatim) | Where | Set against | Result |
|---|---|---|---|---|
| 1 | "style the features with a fill colour and opacity and an outline colour and width, the same for every feature;" | "What works today", bullet 3 | Part 3 item 3: "README.md:21-22 and :40 say there is no colour by attribute. The branch has Colour by ... Confirmed." | out of date, per the audit, once the branch is tagged |
| 2 | "v0.1.0 carries two pinned coordinate reference systems, EPSG:2056 and EPSG:3857, and refuses any file whose declared CRS puts latitude first (EPSG:4326, WGS 84 latitude/longitude, which most public GeoParquet declares; by decision, not by accident)" | "What works today", closing paragraph | Part 3 item 4: "For GeoParquet 1.0.0 and 1.1.0 files the branch opens it ... Confirmed." | out of date, per the audit |
| 3 | "it reads polygons only, styles by literal only, and runs on Windows only." | same paragraph | Part 3 item 6, which points to Part 2 item 6: "'Polygons only' ... is untrue of the branch. It reads five geometry types." Item 3 above covers "styles by literal". | untrue of the branch, per the audit |
| 4 | "What works today is what the last release does: v0.1.0, the first packaged build ..." together with "`main` is ahead of v0.1.0, and no behaviour on this page is claimed for it." | "What works today" | Part 3 item 10: "Once v0.2 is tagged from this tree, both pages describe the previous release." | out of date at tag, per the audit |
| 5 | "Download `Spatial IDE_0.1.0_x64-setup.exe` ... from the v0.1.0 release" | "Install" | Part 3 item 10 names README.md:74. The version fields on the branch say 0.1.0. | out of date at tag, per the audit. It holds today against the version fields. |
| 6 | "what your GeoParquet needs (a declared CRS whose definition establishes an easting-first axis order, and an identity column), what the app says when it refuses a file" | "First five minutes" | Part 3 items 4, 5 and 7 are about `QUICKSTART.md` lines 29-42. They say an `id` column is not required, because a file with no `id` opens by row position. | out of date by the audit's reading of the linked page. I did not read `QUICKSTART.md`'s body. |

No other README sentence about a version, what the app does, how to get or run it, or a release was flagged. The Local-first section was not checked by the audit either ("README's Local-first section" is in its not-reached list), and I did not check it.

## Table 3: site (`site/index.html` and `scripts/plan/site.mjs`)

| Sentence (verbatim) | Where | Set against | Result |
|---|---|---|---|
| "v0.1.0 tagged and released — the Prototype hero slice's first packaged build" | main `site/index.html`, Release lane, node `v0-1-0-shipped` | The README and the version fields say v0.1.0. | holds |
| "CI on main, open PRs and the latest release are read from GitHub's API in the Pages build; this copy was generated outside that build." | `site/index.html`, health panel (main line 107, branch line 92), and `site.mjs` line 481 | It describes the committed copy, not the published one. | holds |
| "Latest release" | `site.mjs` function `latestReleaseValueHtml`, line 441 on | It is filled from the GitHub API at build time, so it is not a fixed sentence. | no fixed text |

I found no sentence on the site that is out of date or untrue, but my reading was partial. `site.mjs` line 441 and the `releases/tag/v0.1.0` links are identical on both trees, and the head of `site/index.html` (lines 1-40) is identical. Node lines such as "not in v0.2" and "release/v0.2" are plan-node titles. Many long lines in the page were omitted by the search tool and I did not read them in full.

## Table 4: repository description and topics

Quoted as supplied by the custodian: {"description":"An AI-native spatial computing platform: a headless spatial kernel, designed so that the UI, CLI, notebooks and AI are all clients of it. v0.1.0 is a Windows prototype — open a GeoParquet, filter it in SQL, style it, publish a static interactive bundle. AGPL-3.0-or-later core; the SKP protocol and file formats are open.","homepageUrl":"",...}. The 14 topics are agpl, deck-gl, desktop-app, duckdb, geoparquet, geospatial, gis, local-first, parquet, rust, spatial-data, tauri, typescript, windows.

| Sentence (verbatim) | Set against | Result |
|---|---|---|
| "v0.1.0 is a Windows prototype — open a GeoParquet, filter it in SQL, style it, publish a static interactive bundle." | The README's v0.1.0 list (open, filter, style, publish) and the 0.1.0 version fields. | holds. It is true of v0.1.0 and becomes stale at a v0.2 tag, but the audit does not name it. |
| "AGPL-3.0-or-later core; the SKP protocol and file formats are open." | README, "License", and "The SKP protocol specification and all file formats are open, permanently". | holds |
| "homepageUrl":"" | No site link is set. I read nothing that says it should be. | no finding |

## Not read
1. The body of `QUICKSTART.md` on both trees.
2. `governance/RELEASE-0.1.md`, beyond its title line.
3. The long lines omitted by the search tool in both `site/index.html` files, and any difference between the branch's and main's site beyond the matched lines.
4. The README sentences set against main's code.
5. The release itself and the GitHub description, which I took as supplied.

## Files read
- `D:/wt/read-covterm2-1216/README.md` (whole)
- `D:/wt/read-v02table-1216/README.md` (whole)
- `D:/wt/read-covterm2-1216/KNOWN-LIMITATIONS.md` (lines 1-25)
- `D:/wt/read-v02table-1216/KNOWN-LIMITATIONS.md` (lines 1-25)
- `D:/wt/read-covterm2-1216/state/consults/2026-12-05-platform-audit-release-v0-2.md` (whole)
- `frontends/shell/package.json`, `frontends/shell/src-tauri/Cargo.toml` and `frontends/shell/src-tauri/tauri.conf.json` on both trees, by Grep
- `site/index.html` on both trees (lines 1-40 and Grep matches)
- `scripts/plan/site.mjs` on both trees (Grep matches only)
- `QUICKSTART.md` (heading line) and `governance/RELEASE-0.1.md` (title line), by Grep

REPORT PATH: state/consults/2026-12-17-v0-2-where-it-stands-part-4-what-a-visitor-meets-first-evidence-reader.md (I wrote no file.)

No call was refused.
