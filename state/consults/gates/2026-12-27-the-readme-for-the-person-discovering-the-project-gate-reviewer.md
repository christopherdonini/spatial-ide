VERDICT: PASS WITH NOTES — README at 2b1e24626, reviewer: files 2 of 2; the page equals the approved text but for the eight changes yes; the record as ruled (but for one empty last line); sentences untrue 1 (in the record, not blocking); links leading nowhere 0; pointers into what is gone 0; blocking findings 0; posture (a) docs/09's posture unchanged (b) admission unchanged (c) the page calls nothing
Reviewed: `cut/readme-for-the-person-discovering-the-project @ 2b1e24626f77f45948ceac1c06b7a39aa1bba94f`, against main 677b4485ced1bd86f194a26373a8061c558efc1e.

REPORT PATH: state/consults/gates/2026-12-27-the-readme-for-the-person-discovering-the-project-gate-reviewer.md

Everything here is by reading and by my own scripts. No build, test, app or network call. The floor check exited 0. "The tag" is v0.2.0, at 6e98e0326. KL is KNOWN-LIMITATIONS.md, QS is QUICKSTART.md.

## 1. By script (`cmp.mjs`, `opening.mjs`)

- **Files:** two, `README.md` (68 added, 126 removed) and `governance/FRONT-PAGE-RECORD.md` (158 added). That is 352 lines of the 450 declared.
- **The page:** I took the approved text (8149 bytes, sha256 363be91c…), applied the five pairs and the three links of ADV-2026-12-27-06, and compared. It equals the head byte for byte, 8539 bytes. Each old sentence stood in the approved text exactly once. So no first-person sentence changed.
- **The record:** it equals the ruled opening with the date filled in, then main's old page, except for:
  - five changed lines, each only in a link target: six links to files got `../`, and `#license` became `../README.md#license`, the named exception;
  - one missing byte. The line before `## License` is empty, and the copy stops one line earlier (9754 bytes, not 9755). It shows nowhere and needs nothing.

## 2. The five corrected sentences

| # | Sentence | True of v0.2.0 | Ground |
|---|---|---|---|
| 1 | The WebView2 download was not exercised in v0.1.0's walk; that walk was not repeated | yes | `governance/RELEASE-0.1.md` records the runtime as already on that machine; the release notes, "How it was checked", say the walk was not repeated |
| 2 | EPSG:4326 opens; no `crs` key opens unless the check objects | yes | `convict_or_record` in `engine/src/dataset.rs` at the tag refuses only where the format rule supplied the CRS. A declared CRS gets no range check |
| 3 | No `id` column opens, unless the file has its own `file_row_number` | yes | `admit_identity` and `own_row_number_column` there: any ASCII letter case, top level only; KL item 106 at the tag |
| 4 | The known faults are in KL, save one that the release page names | yes | The third fault in the notes says of itself that KL does not name it. The last read of the release texts found one such fault and no other. See note N1 |
| 5 | Some faults give wrong values or rows with no message, 104 and 105 among them | yes | KL items 104 and 105 at the tag; 77, 119 and 120 bear out "some" |

The notes file on main, `state/drafts/github-release-body-v0.2.0.md`, is the approved text with its blanks filled, except the owner's name. `governance/RELEASE-0.2.md` records that the public page equals it. I did not open the page.

## 3. The record's opening

| Sentence | True | Ground |
|---|---|---|
| Says how the claims were checked, and keeps what left the page | yes | The Contributing section is not in the record, but its one sentence of rules is on the new page word for word |
| Read clause by clause against the release and main on 2026-12-27 | yes | The report: the tag, and main at e5e052937 |
| The path of the report | yes | exists |
| Five clauses did not hold and were corrected before the page was entered | yes | I counted the report's table: 111 clauses, 88 hold, 5 do not, 18 cannot be said. The five were 55, 61, 66, 78 and 79 |
| It also lists the unsettled clauses, the first-person sentences among them | yes | 12 of the 18 |
| What was and was not checked for the release is on the release page | yes | "How it was checked" and "Before you install" in the notes |
| The old page stood until 2026-12-27; the License section is carried unchanged | yes, if it merges on that date | The License section with the working-title line is byte-equal in both pages (by script) |
| Kept as a record; it names v0.1.0 as current, which it no longer is | yes | the copy itself; the tag |
| Its links were pointed one folder up so that they lead where they led | **not of all** | Finding D1 |
| Nothing else was changed | yes | point 1 |

## 4. The links (`links.mjs`)

A target is resolved from the file's own address under `blob/main`.

- **`README.md`, 20 links:**
  - `../../releases/tag/v0.2.0` (two places) leads to the release page of the tag, which exists.
  - `../../blob/v0.2.0/KNOWN-LIMITATIONS.md` (three places) leads to the list at the tag, which exists there.
  - `../../issues` leads to the repository's issues page. Whether issues are open needs the network.
  - The other fourteen lead to files that exist at the head: QS (two), docs/07 (two), docs/00, 02, 05, 06 and 09, `CONTRIBUTING.md` (two), `governance/FRONT-PAGE-RECORD.md`, `governance/README.md` and `LICENSES/README.md`.
- **`governance/FRONT-PAGE-RECORD.md`, 12 links:**
  - `../../../releases/tag/v0.2.0` leads to the same release page. Three steps up is right from `governance/`.
  - Six lead one folder up to QS (two), KL (three) and `governance/README.md`. All exist.
  - `../README.md#license`: the heading is on the new page.
  - `#install` (two), `#what-comes-next` and `#what-you-can-do`: each heading stands once in the record.
- **None leads nowhere.** Both QS links now lead to the v0.2.0 guide, since the merge brought it in.

## 5. Pointers into what is gone

**None in force.** I searched all of main outside `state/` for the old headings, for `README.md` with a line number, and for links with an anchor.

- The line references I found are to other READMEs, or are pinned to an old commit.
- Mentions of the old sections in `governance/forms/` and `governance/PLAN.yaml` are dated records of finished pieces, or this piece's own entry.
- No script or test reads the root page's text. Two tools hold only its name.
- `governance/RELEASE-DAY-CHECKLIST.md` asks for the README's "works-today section". It is v0.1.0's checklist, and main's old page had no such heading either. Worth a line when the next release's checklist is written.

## 6. What the page says that main's QS or KL says otherwise

| Subject | The page | Main's file | Which is right for v0.2.0 |
|---|---|---|---|
| No `covering.bbox` | the file opens, and the map draws at most 10,000 rows | QS section 2: the metadata must carry one; the file may open, but the view cannot be queried (paraphrase) | The page: KL item 101 at the tag. QS leaves out the rows that are drawn. See N2 |
| The current release | v0.2.0, released | KL's title and header speak of v0.1.0, and its heading says main's additions are in no release yet | The page. Already ordered: ADV-2026-12-27-05 item 6 |
| Points, lines, projects, EPSG:4326 | read, saved, opened | KL items 2, 9 and 10 first state v0.1.0's limits; items 2 and 3, for example, then add a paragraph for main | The page. The same cause as the row above |
| Wide decimals (104) | a fault of v0.2.0 | KL adds that main has fixed it and `release/v0.2` has not | No conflict: the page speaks of v0.2.0 |
| NaN (105) | a fault of v0.2.0 | KL says main changed it and the v0.2 branch did not | No conflict |

I found no other difference in QS. The eighteen unsettled clauses were not opened.

## 7. Posture

- **(a) docs/09:** the page repeats docs/09's posture and changes nothing of it. The first paragraph of Local-first has the same words as the old page (by script). The second paragraph, on notices, is new and is in the text the human approved.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020):** unchanged. No code, no ADR and no setting is in the diff. The page states only the window's-origin half, as before.
- **(c) What the page may call:** nothing. It is text and links, with no script, no embedded content and no image.

The rule in `governance/PLAN.yaml` that public documents stay quiet until the finishing pass (ADV-2026-12-19-31 item 4) holds: the page asks for bug reports and points to the contributing guide, and invites no general feedback.

## Findings

**Correctness, blocking:** none. **Evidence, blocking:** none.

**Documentation, to fix before the merge:**

**D1. One sentence of the record's opening is not true of every link.** Four of its eleven links, those to its own sections, were not pointed anywhere else, as ADV-2026-12-27-07 item 3 intends. The sentence is the advisor's, not the human's, and goes to the advisor (ADV-2026-12-27-06 item 5).

OLD
```
Its links were pointed one folder up so that they lead where they led. Nothing else was changed.
```
NEW
```
Its links to other files, and the one to its License section, were pointed one folder up so that they lead where they led. Nothing else was changed.
```
Clause check:
- "links to other files": six, each with `../` in front.
- "the one to its License section": now `../README.md#license`, where the same section stands unchanged.
- "lead where they led": all seven resolve (point 4).
- "Nothing else was changed": point 1. The four links inside the page are as they were.

**Notes, none blocking:**

- **N1, a lead beside sentence 4.** The node `after-a-refused-first-load-the-status-can-say-all-is-shown-with-rows-thrown-away` in `governance/PLAN.yaml` says the same lines stand on `release/v0.2`. It is read in the code, met in no run and not graded, so it is not a fault the release is known to hold. If it is ever confirmed for v0.2.0, sentence 4 ("save one") needs another look.
- **N2, QS on `covering.bbox`,** outside this piece's scope. The page sends its reader to QS for these requirements, so the difference will be met. I offer this for the docs piece that follows. It is not the human's wording as far as I read; I did not trace its author.

OLD
```
Separately, the `geo` metadata must carry a
  `covering.bbox`: without one the file may open, but the view cannot be queried, and that is
  refused too.
```
NEW
```
Separately, the `geo` metadata should carry a
  `covering.bbox`: without one the file opens, but the map draws at most 10,000 of its rows, and
  its requests for the tiles of a view are refused, which shows in the Console (item 101).
```
Clause check: each clause is in KL item 101 at the tag. That item number is the tag's; main's KL has no item 101.
- **N3, the date.** "until 2026-12-27" holds if the piece merges on that day. If it slips, the date changes with it.

## Files read

- **Whole:** both files at the head; the form; ADV-2026-12-27-05, -06 and -07; the earlier read of the approved text; QS at the head, with its difference from the tag (links only); the release texts' second draft and ADV-2026-12-26-57; `governance/RELEASE-0.2.md`. The approved README text: its frame by eye, the rest through the script.
- **In part:** KL at the tag and at the head (titles by script, and the items named here); README at the tag, first 120 lines; `engine/src/dataset.rs` at the tag, by symbol; `tauri.conf.json`, v0.1.0 against v0.2.0; `server.rs` and `session.rs`, by search; docs/09; ADR-019 and ADR-020, openings; `CONTRIBUTING.md`; `governance/README.md`; `governance/RELEASE-0.1.md` and `governance/PLAN.yaml`, by search; the release texts' last read; the merge gate's notes.
- **Not run by me:** `verify-cites.mjs` and `verify-quotes.mjs`, which are the custodian's checks.
- My scripts are in D:/wt-data/readme-1227/g. The worktree is unchanged and clean at 2b1e24626. Some searches printed long output, and I read them as shown.

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
