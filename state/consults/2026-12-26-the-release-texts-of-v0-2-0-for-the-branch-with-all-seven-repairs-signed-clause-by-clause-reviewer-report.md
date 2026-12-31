SIGNED WITH CORRECTIONS — the release texts of v0.2.0: clauses true 22 of 26, untrue 3, not borne 1; unchanged sentences byte for byte yes; the human's sentences untrue 0, cannot say 2; the engine clause holds yes; a fault said nowhere 1

Reviewed: `release/v0.2 @ 6e7ac25eef387e93a68d60b56e4b2f43a6f565ec` (repairs 1 to 5), with main at 729c979c for the records.

REPORT PATH: state/consults/2026-12-26-the-release-texts-of-v0-2-0-for-the-branch-with-all-seven-repairs-signed-clause-by-clause-reviewer-report.md

The headline in words:
- The untrue clauses are N11 (said without a condition that it needs) and one word each in N9 and N13.
- N21 is not borne only for the seventh repair, which does not exist on the branch yet.
- The one fault said nowhere is graded S3 and was found by reading only (answer 4). At S1 and S2 the count is 0.
- N16 is true, but its advice can lead to wrong filter results. I give words for it.

The draft's sha256 begins d1d03b6b, as the brief states. Both heads are as stated.

## 1. The comparison, by script

- **Tag message:** only the last line differs (C1).
- **Release notes:** the differences are:
  - the "Read first" line (C2);
  - the first two points under "Since v0.1.0" (C3, C4);
  - five new points under the faults (N1 to N4, N5 to N9, N10 to N13, N14 to N17, N18 to N20);
  - two new points under "How it was checked" (N21, N22).
- Every one of these is in the draft's table, and nothing else differs. The count of 22 new sentences is right.
- Marks: BYTES once, SHA256 once and OWNER three times, in the old text and in the new.
- The two approved files in state/drafts are the same as the two fences in the filed draft ADV-2026-12-21-01.

## 2. The clause table

"Run" means a run showed it. "Reading" means I read it in the code at 6e7ac25e.

| No. | Verdict | What shows it | Run or reading |
|---|---|---|---|
| C1 | true | faults outside KNOWN-LIMITATIONS are in the notes | reading |
| C2 | true | same | reading |
| C3 | true | item 2; README's first point; `sanity_check` and `convict_or_record` in engine/src/dataset.rs | reading |
| C4 | true | items 3 and 106; `own_row_number_column`, `admit_identity`; repair 3's app run at 79730ba29 | both |
| N1 | true | app run on main at 2b8138dfc: cut areas reached in 3 of 3 tries, not asked for again after a zoom in 0 of 3; a cut with no row was seen too | run on main, reading here |
| N2 | true | the same run: leave and return filled 3 of 3 | run on main, reading here |
| N3 | true | same run; reading for the branch | as it says |
| N4 | true | ADV-2026-12-26-33 item 2 orders the repair on main, item 12 leaves the branch without it unless the human names it | record |
| N5 | true | `GeoMetadata::parse`, `geo_from_kv` | reading |
| N6 | true | branch probe at 514f9e11: N1-a and N1-b (first text wins), N2-a and N2-b (later entry wins) | run on the branch |
| N7 | true | the same four cases | run on the branch |
| N8 | true | follows from N6 | reading |
| N9 | **untrue, one word** | it was one run on the branch, not runs | record |
| N10 | true | item 53; cases N3-b and N6-a | run on the branch |
| N11 | **untrue as said** | see below | run and reading |
| N12 | true | follows from N10 | reading |
| N13 | **untrue, one word** | the same one run | record |
| N14 | true | `admit_attribute_type` has no arm for these types; a filter naming one is refused; the Feature tab lists it only among the fields not shown | reading |
| N15 | true | engine runs on main of 2026-12-24 (dates and times, run 4; column types and units) | run on main, reading here |
| N16 | true, words offered | see below | reading |
| N17 | true | the same reports | record |
| N18 | true | run Z on main at 714fcac7, 11 of 11 shapes; engine/src/wkb.rs is the same file at both commits | run on main, reading here |
| N19 | true | same run, the filtered read ended clean 11 of 11 | run on main |
| N20 | true | items 31 and 102 name other shapes | reading |
| N21 | true for repairs 1 to 6, **not borne** for 7 | gates and tester reports of the six; no sitting later than 2026-12-16 found in state/directives | record |
| N22 | true | two script-driven debug builds, at 514f9e11 and 18036c1ea; the later try on 2026-12-26 at 18036c1ea kept its window | runs |

**N9.** The only run of this probe on the branch was at 514f9e11, with 14 cases. The other engine probes were on main (c425292e, 3e6e5ffc). "Before its last repairs" is true, since 514f9e11 stands before repairs 1 to 5. "Those repairs did not change it" is true: engine/src/geoparquet.rs and `geo_from_kv` are unchanged. I did not establish whether main's later app work ever opened such a file, so I narrow that clause to this release.
Words: "It was seen in a run of the engine of this release's branch before its last repairs, and by a reading those repairs did not change it; the app of this release was not run on such a file, and it is not named in KNOWN-LIMITATIONS."

**N11.**
- In both cases run, the file's own `name_1` (or `Zone_1`) stood after the renamed column, and it was the one pushed to another name.
- Item 53 says a changed name that meets a name already held is changed again (paraphrase). So by reading, where the file's own `name_1` comes first, it keeps its name and its values. That order was not run.

Words: "If the file also has a column of its own called `name_1`, the values shown under that name can then be another column's, with no message."

Clause check: "can" is true in the order that was run, and claims nothing for the other. The fault also reaches a filter, a colour or a declared `id` that uses that name, because all use the changed names. Case N6-b shows it for a declared `id`: declaring `Key_1` gave the values of `Key`. If you want that said, add after "with no message": ", and a filter, a colour or an `id` that you set by that name uses those values".

**N13.** Words: "It was seen in the same run of the engine; the app of this release was not run on such a file, and KNOWN-LIMITATIONS tells of changed names (item 53) but not of this."

**N16.** The branch does show and filter text. A filter compares text character by character. A file rewritten with dates such as day first, or without leading zeros, would then give wrong rows with no message. Main's item 112 warns of this and the draft does not. A date rewritten as text was not tried.
Words: "What helps is to have the file written again with the date or time as text, every value written in the same way, from the largest part to the smallest and with leading zeros, such as `2026-12-24`, because a filter compares text character by character; and to ask whoever made the file what a number counts."

**C3, optional.** The open-time check refuses only a file with no `crs` key. For a file that declares EPSG:4326 it takes no range verdict (`convicts` in `sanity_check`; item 22). The sentence is true if "unless" goes with the nearest clause, but it can be read as covering both.
Clearer words: "A GeoParquet file of version 1.0.0 or 1.1.0 that declares EPSG:4326 now opens. One with no `crs` key opens too, unless the open-time check finds coordinates in it that cannot be longitude and latitude. v0.1.0 refused both."

**The five that rest on something not merged:**
- **N1 to N4** hold at 6e7ac25e.
  - The sixth repair changes the code of `relinquishFill` and comments, and makes none of the four untrue.
  - To read once more: the item number and words against the final fence of items 117 and 118, and the symbols that signing names at the tip after repairs 6 and 7.
  - N4 also needs the human not to have named that repair for the branch.
- **N21** holds for repairs 1 to 6.
  - Each had two build gates or their equal, tests, and a scripted app run.
  - The sixth is reviewed and run at bd8c9d906 but not merged.
  - For the seventh, the branch's own gates, tests and app run must exist first. Main's piece has them, but that is not the branch.

**Where the advice was looked at for harm:**
- N2: leaving and returning loses nothing; the view between can lack parts.
- N8 and N12: no harm found.
- N19: the filter hides the empty-part rows, as the sentence says.
- N16: harm possible, words above.

**N22, clause by clause.**
- "Development builds of this release's branch": 514f9e11 was the branch's head. 18036c1ea was the head of repair 4 before its merge and is in the branch now.
- "Driven by a script": true of both.
- "A later try did not show it again": true, on the same commit as the second case.
- The sentence gives no count, no cause and no tie.

## 3. The third fault's clause on engine code

**It holds.** I compared the run's commit (main at 665a7b5d) with 6e7ac25e by `git diff` and by a script that cuts out each function.
- Whole files the same: engine/src/geoparquet.rs, pool.rs, wkb.rs, crs.rs.
- The same in dataset.rs: `probe_schema`, `judge_covering`, `field_path_exists`, `sanity_check`, `convict_or_record`, `covering_statistics`, `covering_sample`.
- The same elsewhere: `parse_covering`, `build_sql`, `quote_ident`, `filterable_column_type`.
- DuckDB, parquet and arrow have the same versions in both lock files.
- What differs is not on this path:
  - `admit_identity` and the call to it in `open_inner`. It runs after the covering is judged and after `sanity_check`, as the draft says.
  - `admit_attribute_type`, for two text types.
- Of repairs 1 to 5, only repair 3 changes Rust. This settles the draft's open point on repairs 1 and 2. The diffs of repairs 6 and 7 touch only frontends/shell/src.

## 4. What is left without a sentence

**The items the draft points to.** I read items 2, 3, 31, 53, 56, 77, 93, 97, 98, 100, 101, 102, 107 and 110 on the branch. Each is there and says what the draft says. Item 118 is not on the branch yet, so its silence rests on the words piece.

**Said nowhere, 1.** A coordinate system definition that the user pastes, and that gives a member twice, is read by its last value with no message.
- Node: a-pasted-crs-definition-that-gives-a-member-twice-is-read-by-its-last-value.
- The branch holds the code: `open_inner` reads the pasted text into a JSON value that keeps the later entry.
- It is graded S3 by reading, and nobody has run it. The text is the user's own, not the file's, so N6 does not cover it.
- I do not ask for a sentence. The advisor decides.

**Open S1 and S2 faults whose code the branch holds, and where each is told:**
- covering values missing or damaged: item 77;
- wide decimals: item 104, and the third fault for boxes;
- NaN: item 105;
- two `geo` texts or repeated entries: N5 to N9;
- same names: N10 to N13;
- the area cut short: N1 to N4;
- rows counted twice and the first pan: items 97 and 98;
- memory: the seventh repair;
- the window: N22.

**Two consequences of told faults that no text says:**
- With two `geo` texts or repeated entries, an area can also lack features, because the boxes taken belong to another column. The draft speaks only of another geometry column or reference system. If wanted, add to N7 after "than the one meant,": "or leave features out,".
- The filter, colour and `id` side of N11, given above.

**Cannot say:** what the app does with a page that carries a wrong checksum. That node has no grade, because no such file could be made. It is a question and not a known fault.

## 5. The human's unchanged sentences in the release notes

| Sentence or point | Word |
|---|---|
| Installer line (name, x64, current user, not signed; the size is still a mark) | true |
| "The second packaged build…", "With it you can" | true |
| Six points: open; filter; style and colour; hover, click, select, table; save a project; export | true, each |
| README and QUICKSTART sentence | true |
| "This release makes no performance statement." | true |
| "v0.1.0 needed an integer identity column." | true |
| Fill coloured by one column; v0.1.0 fixed values only | true, both |
| Click shows attributes; v0.1.0 hover showed the `id` only | true, both |
| Wide decimals, three sentences | true |
| NaN, three sentences | true |
| Boxes as wide decimals, four sentences | true (answer 3 for the last) |
| "The other faults found while this release was walked through are in KNOWN-LIMITATIONS." | cannot say |
| Not signed, publisher unrecognised; SHA-256 the only check | true, both |
| WebView2, three sentences | true |
| Windows only, one file, no reprojection, no export in degrees | true |
| "The installer is built by CI from the tagged commit…" | cannot say |
| Sat rows, up to 2026-12-16; not every row | true, both |
| The v0.1.0 walk not repeated | true today |
| Licence, three sentences | true |

- **First cannot say ("The other faults").** README and items 93 and 99 to 103 support it, and the added faults came from probes and scripts. I did not check it against every answer of every sitting. I found nothing that contradicts it.
- **Second cannot say ("built by CI").** It is about a tag that does not exist. The workflow does start on tags that begin with v.
- For the sentences on v0.1.0, the installer and the licences I rely in part on the reviewer's reading of 2026-12-20.

## 6. What a release text may not say

I found nothing of the kind in either text: no amount of memory, no speed, no word on how often, no date for a repair, no tie between a fault and the lost window, no claim about the memory repair, and nothing on macOS or Linux beyond the branch's own Windows-only statement. The words I offer add none.

## 7. The draft's six questions

1. **Item 118.** The item is enough: nothing false is shown and a second press or the next move helps. If the ready sentences are used, they must be signed against the final item, and should say the map fills only as far as the render budget allows.
2. **The window (N22).** Keep it. It is true, and no other document of the release says it.
3. **Notes or KNOWN-LIMITATIONS.** Either place would be true. If the four entries move, the words that say KNOWN-LIMITATIONS does not name them must go, and the new items need their own signing.
4. **v0.1.0's source for repairs 6 and 7.** Not needed. The texts claim nothing about it.
5. **Dates under the faults heading.** It may stand there. A number shown without its meaning can mislead.
6. **"Render budget".** Plain enough. The status line, item 7 and QUICKSTART use the term.

## For the advisor, in one place

1. Replace N9, N11 and N13 with the words in answer 2. None of these is the human's wording yet.
2. Take the words for N16, so that the advice does not lead to wrong filter results.
3. Optional: the clearer C3, the addition to N7, and the longer N11.
4. Decide whether the pasted-definition fault (S3) gets words anywhere.
5. After the merges: read N1 to N4 against the final fence and the new tip, and N21 against the seventh repair's own gates and run. If the sixth or seventh does not merge, the texts must be drafted again.
6. At the tag: fill BYTES, SHA256 and OWNER, and confirm that the tagged commit is the branch's head.
7. The two sentences of the human's I could not settle are in answer 5. No sentence of the human's was found untrue.

## Files read

- **Inputs:** the draft; rulings 22, 41 and 42; Amendment 2 of the canvas form; the draft and signing of items 117 and 118; both gates and the diff of the sixth repair; the seventh's diff.
- **Main, whole or in part:**
  - the approved texts and their fences; ADV-2026-12-22-05, -32 and ADV-2026-12-26-33;
  - PLAN.yaml by script and by node; KNOWN-LIMITATIONS items 108 to 112;
  - the wrong-values reports (main and branch) with their run lines, and the `geo` and names probe;
  - the dates-and-times and column-types reports, the cut-area run and the lost-window runs;
  - the verdict lines of the build gates of repairs 1 to 5, and the tester reports of the repairs;
  - the reviewer's reading of 2026-12-20.
- **Branch:** README, QUICKSTART, KNOWN-LIMITATIONS by item; engine/src (dataset, stream, geoparquet, attributes, predicate, wkb, crs, identity); the shell's FeatureTab.tsx and residencyStatus.ts; Cargo.lock.

## What I did not read

- Every answer of every sitting; the runs' logs and pictures; the canvas form beyond its amendment and claims.
- Whether main's later pieces ran the app on a file with two `geo` texts, same names or an empty part.
- Two open nodes outside this question: case folding of letters outside A to Z in redaction, and the framing of the session log.
- The seventh repair on the branch and the final fence of items 117 and 118, which do not exist.

## Departures

- One command held a `cd`, and in it I listed file names in the gates folder of the main checkout, which the brief does not name. I also listed folder names that begin with twin6 beside the input folder. I opened nothing from either.
- I copied one v0.1.0 source file (candidateArmSession.ts) into my own folder, and searched it and three other v0.1.0 files for question 4, although no draft sentence speaks of v0.1.0 there. No verdict rests on it.
- A few commands printed more than about 200 lines. For three of them the tool saved copies, which I did not open; I asked again more narrowly. Two small scripts ran without `timeout 300`.
- One script asked for a file that does not exist at the older commit, and git said so. It had no effect on a result. No script gave a FAIL.
- Nothing was built, run, installed or committed. My scripts are in D:/wt-data/reltexts-1226/r, and both checkouts are clean.

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged. It is a signing of clauses and no gate; it has no row in the gate log. No text for the tag is changed by it.**
