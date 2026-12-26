VERDICT: ALL TRUE — the release texts of v0.2.0 at 6e98e0326, last read: files as approved yes; sentences true 57 of 59, untrue 0, cannot say 2; items named as they stand 9 of 9; N21 true; the third fault's clause true; faults named outside KNOWN-LIMITATIONS.md 1; a fault said nowhere 0
Reviewed: `release/v0.2 @ 6e98e0326e2c995f2cd5625776c9ea294eb216de`; main read only at 1cf98cae7.

The verdict word means that I found no untrue sentence. It does not mean that I found all 59 true. Two sentences rest on the human (ADV-2026-12-26-57 item 4), and I cannot settle them: row 44 and row 51 below. Nothing in this report blocks.

Everything here is by reading and by comparing scripts. I built, tested and started nothing. The runs I name are other people's, as filed.

REPORT PATH: state/consults/gates/2026-12-26-the-release-texts-of-v0-2-0-the-last-read-at-the-branchs-tip-reviewer.md

## 1. The two files, by script

Script `last-cmp.mjs`, exit 0.

| File | Bytes | sha256 | Same as |
|---|---|---|---|
| Release notes | 6751 | b5e27bab44deb98f7a5e50f7790a750b40634b57d65e27cb5161648c792b7fe0 | the fence under "The release notes" in the second draft as ADV-2026-12-26-54 leaves it, the paper that ADV-2026-12-26-57 item 1 names by its hash; the paper's own hash agrees |
| Tag message | 270 | 2495792e333de7b1c25d9f8c6b438c2c26d6db523247c5634aebd1a56a946d30 | the fence in ADV-2026-12-21-01, and the same fence in the second draft paper |

- Both are the same byte for byte. Neither has a carriage return or a byte-order mark.
- Against the notes approved in ADV-2026-12-21-01, two lines of "Since v0.1.0" are gone. The only new lines are the nine that ADV-2026-12-26-57 item 2 fences, and all nine are there.
- Still to be filled in: BYTES once, SHA256 once, OWNER three times.
- The human's approval of ADV-2026-12-26-57 is filed on main.

## 2. Every sentence

**What changed on the branch since 87a21f463:** six files.
- KNOWN-LIMITATIONS.md, QUICKSTART.md, README.md and frontends/shell/MANUAL-WALKTHROUGH.md (one sentence in row K3).
- frontends/shell/src/canvas/WorkingCanvas.tsx (12 lines: a removed canvas gives back its graphics context) and its new test, WorkingCanvas.release.test.tsx.

The git ids of engine, kernel, Cargo.lock, LICENSES, frontends/shell/src-tauri and .github are the same at 6e7ac25e, 87a21f463 and 6e98e0326.

**Where I lean on earlier work, by name:**
- **S1:** my first signing, at 6e7ac25e.
- **S2:** my signing of the seven sentences, at 87a21f463.
- **R20:** the reviewer's reading of 2026-12-20, for the v0.1.0 halves, the installer and the licences.

None of the six files makes a sentence they covered untrue.

**Count:** 4 sentences of the tag message and 55 of the notes. Not counted: the title line, "Among the changes:", and the blanks BYTES and SHA256.

| No. | Sentence, shortened (paraphrase) | Finding | Evidence |
|---|---|---|---|
| T1 | Second packaged build, Windows x64 | true | v0.1.0 is the only tag in the checkout; version fields are 0.2.0; S1 |
| T2 | Made at the head of release/v0.2 | true if the tag is set on 6e98e0326 | that commit is the head in the checkout |
| T3 | What it does: README.md | true | README.md on the branch |
| T4 | What it does not do, and its faults: KNOWN-LIMITATIONS.md, one more in the notes | true | point 6 |
| 1 | Installer's name, and the dot GitHub shows | true | productName and version in tauri.conf.json; R20 |
| 2 | Windows, x64 | true | tauri-build.yml; R20 |
| 3 | Installs for the current user, not code-signed | true | src-tauri unchanged; R20 |
| 4 | Read first: KNOWN-LIMITATIONS, one more named below | true | point 6 |
| 5 | Second packaged build; with it you can | true | as T1; rows 6 to 11 |
| 6 | Open a GeoParquet file, map and summary | true | S1; engine unchanged |
| 7 | Filter with a SQL condition | true | S1; engine unchanged |
| 8 | Style, and colour the fill by a column | true | S1; code unchanged since |
| 9 | Hover, click, select, table | true | S1; the canvas change touches only the start and the end of a map |
| 10 | Save a project and open it again | true | S1; kernel unchanged |
| 11 | Export the whole file or the area shown | true | S1; code unchanged since |
| 12 | README in full, QUICKSTART the first five minutes | true | both files on the branch; README's changed clause agrees |
| 13 | No performance statement | true | neither text gives a time, a speed or a rate |
| 14 | EPSG:4326 files of 1.0.0 or 1.1.0 open | true | S1; engine unchanged |
| 15 | No `crs` key opens, unless the check objects | true | `sanity_check`, `convict_or_record`; S1 |
| 16 | v0.1.0 refused both | true | R20 |
| 17 | No `id` opens, unless it has its own `file_row_number` | true | item 106; `admit_identity`; S2 |
| 18 | v0.1.0 needed an integer identity column | true | R20 |
| 19 | Fill coloured by a column | true | S1 |
| 20 | v0.1.0: fixed values only | true | R20 |
| 21 | A click shows attributes | true | S1 |
| 22 | v0.1.0: the hover showed the `id` only | true | R20 |
| 23 | Wide decimals can read wrong, silently | true | item 104; engine unchanged |
| 24 | The engine of v0.1.0 does the same, by a run | true | item 104 and the filed run |
| 25 | No installed build was run on such a file | true | item 104; no later run found |
| 26 | A filter on a NaN column can return wrong rows | true | item 105; engine unchanged |
| 27 | v0.1.0: same at 64 bits, refuses 32 bits | true | item 105 and the filed run |
| 28 | No installed build was run on such a file | true | item 105; no later run found |
| 29 | Boxes: the two results at precision 39 | true | the filed run of 2026-12-18; point 5 |
| 30 | Other precisions were not run | true | the same run |
| 31 | Not run on this release, same code, not in KNOWN-LIMITATIONS | true | points 5 and 6 |
| 32 | At the budget an area can stay unfilled | true | item 117; S2 |
| 33 | What can fill it; one try may not do | true | item 117; S2 |
| 34 | Seen on `main`; by reading here too; not run here | true | item 117's last line |
| 35 | A repair is planned, not in this release | true | by record, not by the item: point 3 |
| 36 | A geometry described twice | true | item 119; S2 |
| 37 | Columns with the same name | true | item 120; S2 |
| 38 | Dates, times and durations | true | item 121; S2 |
| 39 | Shapes with an empty part | true | item 122; S2 |
| 40 | Not code-signed, publisher unrecognised | true | src-tauri unchanged; R20 |
| 41 | The SHA-256 is the only check offered | true | R20; .github unchanged |
| 42 | Without WebView2 the setup downloads the bootstrapper | true | src-tauri unchanged; R20 |
| 43 | That is the install's only network access | true | R20 |
| 44 | The other faults found in the walk are in KNOWN-LIMITATIONS | **cannot say** | rests on the human; I found nothing against it, and did not read every sitting's answers |
| 45 | The WebView2 case was not tried | true | S1; no later record of a try found |
| 46 | Windows only, one file, no reprojection, no export in degrees | true | items 2, 3 and 102, words unchanged; S1 |
| 47 | The operator sat rows up to 2026-12-16 | true | the sittings on main; none later found |
| 48 | Not every row was sat | true | S1 |
| 49 | N21: the repairs reviewed and run, not sat | true | point 4 |
| 50 | N22: the window went away; cause not known | true | item 124; S2 |
| 51 | Built by CI from the tagged commit, then the head | **cannot say** | rests on the human; the tag does not exist yet; point 7 |
| 52 | The v0.1.0 clean-account walk was not repeated | true | S1; no such walk found since |
| 53 | AGPL-3.0-or-later; LICENSES/README.md | true | LICENSES unchanged; R20 |
| 54 | Corresponding Source at tag v0.2.0 | true once the tag is pushed | the repository is the source |
| 55 | The installed app carries its notices | true | src-tauri unchanged; R20 |

Rows 1 to 55 follow the notes' order, except that row 44 stands in the notes before "Before you install" and row 51 opens "How it was checked".

Tag message: 4 true. Notes: 53 true, 2 cannot say. Together 57 true, 0 untrue, 2 cannot say.

Neither text says anything on the canvas memory. That agrees with ADV-2026-12-26-58 item 8.

## 3. The items the notes name

Scripts `last-items.mjs` and `last-render.mjs`. All nine numbers are right: 103 items, last number 126, no number twice, and by my own reading of the list no item shows under another number on the rendered page. The narrow read made with pandoc says the same.

| Item | Words since I signed | Does the sentence stay within it? |
|---|---|---|
| 104 | unchanged | yes, v0.1.0 half and installed builds included |
| 105 | unchanged | yes, the 32-bit refusal included |
| 106 | unchanged | yes; refused in capitals or not, until a column that can serve is declared |
| 117 | unchanged | yes, but for one clause, below |
| 119 | unchanged | yes |
| 120 | unchanged | yes, as wide as its title |
| 121 | unchanged | yes |
| 122 | unchanged | yes |
| 124 | unchanged | yes |

**The one clause:** "A repair is planned, and not in this release". Item 117 says nothing of a repair. The clause is borne by record: ADV-2026-12-26-33 items 2 and 12, and the open node in governance/PLAN.yaml on an area cut at the render budget, with its form still in draft. It is true. It is not a sentence that says more of the fault than the item does.

Item 116 is the only item near these whose shown words changed. Neither text names it.

## 4. N21, over all seven repairs

True of all seven.

- **Repairs one to six** (pull requests 482, 487, 490, 494, 495, 501): each has two build gates on file, tests, and app runs by script.
- **The seventh** (pull request 504, the canvas gives its memory back):
  - **Reviewed:** the architect's and the reviewer's build gates both read PASS WITH NOTES at 55c3d8134, nothing blocking.
  - **Tests:** the reviewer's gate reports the shell's tests with no failure and five of five mutations caught.
  - **App runs by script:** at the base, four opens left four canvases and four contexts. At the head, in a measuring build and in a development build, one of each was left. The regression and reopen suites passed.
  - **After 55c3d8134:** only documents changed. WorkingCanvas.tsx and its test are the same blobs at 6e98e0326. Two narrow reads cover the words.
- **One later suite run**, at 68ae24aa9, had 1649 of 1650 tests pass. The other was the notice-determinism test, past its own time limit. It has a node of its own and is not part of a repair.
- **The operator:** I found no sitting on main later than 2026-12-16, so none of the seven was sat.
- **Other merges** since the sittings are wording and documents. I read the list by first parent.

## 5. The third fault's clause on bounding-box columns

True. The clause says that this release's engine code for the case is the same as the run's, by a reading.

- The engine tree and Cargo.lock at 6e98e0326 are the ones I compared, function by function, with the run's commit (main 665a7b5d).
- **The same in both:** `judge_covering`, `field_path_exists`, `sanity_check`, `convict_or_record`, `covering_statistics`, `covering_sample`, `parse_covering`, `build_sql`, `filterable_column_type`.
- **Different, and not on this path:** `admit_identity`, which runs after it, and `admit_attribute_type`, which differs for two text types.
- I found no run of this case on this release, and no item that names it. Both are what the sentence says.

## 6. The count

**One, and only one.** The bounding-box entry stands in the notes and in no item. Every other fault entry names its item (104, 105, 117, 119, 120, 121, 122), and the window that went away has item 124.

- **README on the branch agrees.** Its clause says the faults v0.2.0 is known to hold and does not fix are in KNOWN-LIMITATIONS, save one on bounding-box columns stored as wide decimals, which the notes name (paraphrase).
- **The opening of KNOWN-LIMITATIONS.md speaks against neither text.** It now says that it holds items declared after v0.1.0, and with them faults that v0.2.0 is known to hold and does not fix (paraphrase). It claims no complete list.

## 7. The two sentences that rest on the human

They stay as they are.

**The first (row 44):** I found nothing against it.

**The second (row 51):** nothing on the branch speaks against it. release-artifacts.yml starts on a pushed tag that begins with v, calls tauri-build.yml, and builds the installer from the tagged ref. Three things decide whether it will be true:
- The tag must stand on the branch's head.
- The workflow uploads its result as a workflow artifact, and a person attaches it to the release. The sentence is true only if that artifact is the file attached.
- The workflow's own comment says that no tag push has proven it yet, and its slot for a first dry run is empty.

## 8. A fault said nowhere

**None found** in the nodes and reports of main filed since 729c979c (scripts `last-plan.mjs` and `last-node.mjs`; governance/PLAN.yaml went from 711 to 714 nodes).

| New node | Where it stands |
|---|---|
| Items of KNOWN-LIMITATIONS shown under other numbers | repaired on the branch |
| A new filter refused while earlier first loads run | item 126 |
| An error while a part of the screen is taken down can empty the whole window | not an item; see below |

- **The empty window.** The app has no error boundary; this is by reading, and it is not graded. Both form gates of the seventh repair say it is not a fault the branch is known to hold in the sense of ADV-2026-12-17-05 item 2, because no act of a user is known to lead there. ADV-2026-12-26-51 item 6 orders no words. It is told only in the source comment of item 116.
- The fault I last gave as said nowhere is now item 123.

**One lead that I do not count as a known fault.** It is the architect's side observation in his draft of the branch's words, on `untiledRowsSeen` in frontends/shell/src/residency/candidateArmSession.ts. I read those steps this time, and they bear him out:
- In item 126's case, `reissueUnrestricted` empties the map and sets the count to 0. The refused request never takes over `untiledStreamHandle`, so the earlier load stays the current one.
- That load's later rows are then counted from 0. If it ends clean with fewer than 10,000 counted, `lookDeliveredAll` becomes true, although its earlier rows were thrown away.
- By `shownViewIsPlanned`, a map then made larger could keep the sentence that all features in view are shown.
- **What is already said:** the comment beside `lookDeliveredAll` names the state (a new load that never starts), and the source comment of item 110 names the result. Both tie it to an end inside the new load's own requests, or to an older load that starts late. In item 126's case the earlier load can end at any later time, so those comments are narrower than the code. No shown words tell it.
- Read, not run, and not followed to the screen. Neither release text says anything that it would make untrue.

## For the advisor, in one place

1. **Nothing needs rewording in either text.** Rows 44 and 51 are the human's to stand behind.
2. **At the tag:** set it on 6e98e0326 exactly. If the branch moves first, this read no longer covers the commit.
3. **At the release:** attach the installer that the tag's own workflow run made, then fill in BYTES, SHA256 and OWNER from that file and that page. No tag has proven that workflow yet.
4. **The planned repair** (row 35) is borne by the record, not by item 117. If the plan is dropped before the tag, the sentence becomes untrue.
5. **The lead in point 8:** whether the case goes to a node on main, and whether the two comments are to be widened. It is not a reason of mine to hold the tag.
6. **The node on the empty window** has no shown words, as ruled. I ask for none.
7. **Not read by me:** the state of the branch's checks on GitHub.

## Departures

- Some git and search commands ran without `timeout 300`, and a few printed more than about 200 lines.
- The head of release/v0.2 is the one the checkout holds. I did not fetch.
- `last-render.mjs` is my own simple count of list numbers, not a full renderer.
- I did not read the seventh repair's run logs or pictures, and I did not read the v0.1.0 source again.
- I wrote five scripts, all under new names in D:/wt-data/reltexts-1226/r: `last-cmp.mjs`, `last-items.mjs`, `last-render.mjs`, `last-plan.mjs`, `last-node.mjs`. None gave a FAIL. The branch's checkout was clean at 6e98e0326 at my last look.

No call was refused.

---

*The reviewer's last read of the tag message and the release notes of v0.2.0, ordered by ADV-2026-12-26-48 item 5 and by the human's approved ADV-2026-12-26-57, at 6e98e0326e2c995f2cd5625776c9ea294eb216de. Filed by the custodian from the reviewer's hand-back, whole, 16443 bytes, sha256 (16443 bytes, sha256 b3790778ace866f1a3a3b69d5cf373ce5ad7c71714797d105d502d6b0055743c).*
