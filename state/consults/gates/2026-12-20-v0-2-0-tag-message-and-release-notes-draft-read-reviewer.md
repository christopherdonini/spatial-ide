RELEASE TEXTS READ AT 514f9e11: fences' figures as stated; T 5 of 5 hold; N 38 of 40 hold; since v0.1.0 4 of 4 shown; third fault code same, clauses 5 of 8 supported; quiet rule kept; links 3 of 3 to files the branch holds; release/v0.2 @ 514f9e11f640ec9a53b3dcfa6528020263ee4bed

Verdict: one Evidence finding blocks. It is the first sentence of fence N's third fault bullet, which claims the fault for every precision above 38 when the filed run tested precision 39 only. Its replacement words are under Findings. Four Documentation findings are must-fix before the texts go to the human. Fence T and fence N are the advisor's draft (ADV-2026-12-20-23). They are not the human's wording.

## Check 0: the fences' own figures

The script is D:/wt-data/relnotes-read-1220/r-01-fences.mjs, 2284 bytes, sha256 19130ed81f82698d4c3e8d754582f3e16bfd02ad08e05abd1f3737f19a3a7322. It was written by one quoted here-document command (exit 0) and run by `timeout 60 node D:/wt-data/relnotes-read-1220/r-01-fences.mjs` (exit 0).

Output, whole:
```
draft bytes 6733 sha256 9d9c9ac21bd8052c995564b4674f888c6544e3882cc5427148f3ebcf4bc354c3
fences found 2
fence T: draft lines 22 to 28; lines 7; bytes 225; sha256 e758ce2bca23160069f461136f1affbbfcdd51611bd706d4e1ca6fe89534460f
fence T lines as stated
fence T bytes as stated
fence T sha256 as stated
fence T has CR: false
fence N: draft lines 34 to 86; lines 53; bytes 4035; sha256 676937b40ff2ede6c1be772f4610658b0e52c535a2d5ad70c6c3e991bbe3c005
fence N lines as stated
fence N bytes as stated
fence N sha256 as stated
fence N has CR: false
FIGURES AS STATED
```

The script, whole:
```
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
const MAIN = "16d7c030350b2c332b768e05450afa4333c5facf";
const PATH = "state/consults/2026-12-20-advisor-draft-adv-2026-12-20-23-for-the-humans-approval-the-v0-2-0-tag-message-and-release-notes-not-the-humans-words.md";
const buf = execFileSync("git", ["-C", "D:/wt/read-v02-1218", "show", MAIN + ":" + PATH], { maxBuffer: 1 << 24 });
const text = buf.toString("utf8");
const lines = text.split("\n");
const stated = {
  T: { lines: 7, bytes: 225, sha: "e758ce2bca23160069f461136f1affbbfcdd51611bd706d4e1ca6fe89534460f" },
  N: { lines: 53, bytes: 4035, sha: "676937b40ff2ede6c1be772f4610658b0e52c535a2d5ad70c6c3e991bbe3c005" },
};
const fences = [];
let open = -1;
for (let i = 0; i < lines.length; i++) {
  if (open < 0 && lines[i] === "````text") { open = i; continue; }
  if (open >= 0 && lines[i] === "````") { fences.push([open + 1, i]); open = -1; }
}
console.log("draft bytes " + buf.length + " sha256 " + createHash("sha256").update(buf).digest("hex"));
console.log("fences found " + fences.length + (open >= 0 ? " (one unclosed)" : ""));
const names = ["T", "N"];
let allSame = true;
fences.forEach(([a, b], k) => {
  const name = names[k] || ("extra" + k);
  const body = lines.slice(a, b).map((l) => l + "\n").join("");
  const bb = Buffer.from(body, "utf8");
  const n = b - a;
  const sha = createHash("sha256").update(bb).digest("hex");
  console.log("fence " + name + ": draft lines " + (a + 1) + " to " + b + "; lines " + n + "; bytes " + bb.length + "; sha256 " + sha);
  const s = stated[name];
  if (!s) { console.log("fence " + name + ": no stated figures"); allSame = false; return; }
  const okL = n === s.lines, okB = bb.length === s.bytes, okS = sha === s.sha;
  console.log("fence " + name + " lines " + (okL ? "as stated" : "differ: stated " + s.lines));
  console.log("fence " + name + " bytes " + (okB ? "as stated" : "differ: stated " + s.bytes));
  console.log("fence " + name + " sha256 " + (okS ? "as stated" : "differ: stated " + s.sha));
  if (!(okL && okB && okS)) allSame = false;
  console.log("fence " + name + " has CR: " + bb.includes(13));
});
if (fences.length !== 2) allSame = false;
console.log(allSame ? "FIGURES AS STATED" : "FIGURES DIFFER");
```

## Check 1: fence T against BRANCH

- `git show BRANCH:README.md`, exit 0. I read it whole.
- `git show BRANCH:KNOWN-LIMITATIONS.md`, exit 0. It is 322154 bytes, 664 lines. I read the item headings, the opening (lines 1 to 90 of the file), items 9 to 15, items 85, 104 and 105, the heading "In v0.2.0, since v0.1.0" and item 77.
- `git log -3 BRANCH`, exit 0: the head is 514f9e11, the merge of PR #458 (item 105), committed 2026-12-19T13:19:55+01:00.
- `for-each-ref`, exit 0: refs/remotes/origin/release/v0.2 is 514f9e11f640ec9a53b3dcfa6528020263ee4bed. The only tag is refs/tags/v0.1.0, tag object fbba9ae8, commit b391e43622056324c56d35cc33065305140a8415.
- `rev-parse -q --verify refs/tags/v0.2.0` exits 1: no tag v0.2.0 exists.

## Check 2: fence N against BRANCH

- `git show BRANCH:frontends/shell/src-tauri/tauri.conf.json`, exit 0.
  - productName is "Spatial IDE", version "0.2.0", bundle targets ["nsis"], nsis installMode "currentUser".
  - It has no signing fields and no webviewInstallMode.
- `git ls-tree BRANCH .github/workflows/`, exit 0.
- `git show BRANCH:.github/workflows/release-artifacts.yml`, exit 0, read whole.
  - It triggers on a push of tags "v*" and on workflow_dispatch.
  - The job is named "tauri build (NSIS, build-only, no signing)". The header comment says no signing and that nothing is published from CI.
- `git show BRANCH:.github/workflows/tauri-build.yml | grep -n ...`, exit 0.
  - Its title says "NSIS, build-only, no signing".
  - It checks out `ref: ${{ github.ref }}`.
  - Its hash step computes the installer's SHA-256 with Get-FileHash and prints it and writes it to the step summary.
- `git show BRANCH:QUICKSTART.md`, exit 0. It is 11573 bytes; I read it whole.
- `git show BRANCH:LICENSES/README.md`, exit 0. It is 22126 bytes; I read it whole.
- `git grep` for the corresponding-source wording, exit 0. Then `git show BRANCH:renderer/bundle-viewer/notice.mjs | sed -n '195,250p'`, exit 0: the installer's AGPL §6(d) section names the repository's URL, which I do not quote because it carries <owner>.
- `git grep -n 'Part M' BRANCH -- frontends/shell/MANUAL-WALKTHROUGH.md`, exit 0. Then `sed -n '1470,1480p'` of that file, exit 0: the "Part M run" result log is the unfilled "Fill in after running the script above" form.
- Fields. A grep of the fences for upper-case tokens and placeholder shapes, exit 0, found these fields only: OWNER (three times, all in links), BYTES (once) and SHA256 (once). No other field stands unfilled. Every other token it listed is a word or a name: IDE_0, SHA-256, KNOWN-LIMITATIONS, README, QUICKSTART, HTTP, EPSG, AGPL-3, LICENSES.

## Check 3: the four "Since v0.1.0" sentences

- `git rev-parse 'v0.1.0^{commit}'` gives b391e43622056324c56d35cc33065305140a8415, exit 0.
- `git show v0.1.0:KNOWN-LIMITATIONS.md`: I read lines 1 to 60, which hold items 1 to 4, exit 0.
- `git show v0.1.0:QUICKSTART.md`, exit 0, read whole.
- One read gave nothing, handed back as it ran. `git show v0.1.0:QUICKSTART.md | grep -n -i -e 'hover' -e 'click' ... | cut -c1-260; echo "EXIT $?"` and the same command on v0.1.0:README.md each printed only `EXIT 0`, with no lines. That is the exit code of cut, not of grep.
  - The whole-file read shows QUICKSTART does hold "Hover", so this grep did not work. A case-insensitive grep with several patterns is a known silent fault of this machine's grep.
  - I did not run it again. I used the whole-file read of QUICKSTART instead.
  - v0.1.0's README was not read beyond its size (6347 bytes). Its sentences were not needed, because v0.1.0's KNOWN-LIMITATIONS and QUICKSTART settle each v0.1.0 half.

## Check 4: the third fault

The run's commit of main is 665a7b5d5392c54f402e4fb83d1bb4505edbde52. Both filed reports name it, so the `--before` fallback was not needed. For the record it gives 87e815ea6045e1b8aeb688245e1fc99a3df19dbe, exit 0.
- `cat-file -t` gives commit.
- It was committed 2026-12-18T18:33:47+01:00.
- `merge-base --is-ancestor 665a7b5d MAIN` exits 0.
- The merge-base of BRANCH and 665a7b5d is 7402b64564ca9476664f7871716588335261aaa5.

The code for the fault, by symbol:
- engine/src/dataset.rs: probe_schema, judge_covering, field_path_exists, sanity_check, convict_or_record, covering_statistics, covering_sample.
- engine/src/geoparquet.rs: parse_covering.
- engine/src/stream.rs: build_sql's bbox branch and stream_with_cancel.
- engine/src/pool.rs: CONFIGURE_SQL.
- engine/src/error.rs: FormatDefaultContradicted.
- Cargo.lock: the duckdb pins.
- engine/src/attributes.rs (admit_attribute_type) and engine/src/index.rs were added to the comparison.

`git diff --stat 665a7b5d BRANCH --` on those files, exit 0:
```
 Cargo.lock               |  64 +-------------
 engine/src/attributes.rs |  25 ++----
 engine/src/dataset.rs    | 222 ++++++-----------------------------------------
 engine/src/error.rs      |  61 ++++---------
 engine/src/index.rs      |  29 ++-----
 engine/src/stream.rs     |   4 +-
 6 files changed, 58 insertions(+), 347 deletions(-)
```
engine/src/geoparquet.rs and engine/src/pool.rs do not differ.

Every hunk was read. None touches the code for the fault.
- **dataset.rs:** its hunks are the set-aside identity open (open_cancellable_setting_aside_file_id and the set_aside_file_id argument), admit_identity, run_identity_scan and test code. No hunk falls between open_inner's identity call and admit_identity, where the covering and sanity functions sit.
- **stream.rs:** one comment, in attr_row_bytes.
- **attributes.rs:** LargeUtf8 and Utf8View admission, and a test.
- **error.rs:** the identity and partitioned-source variants. FormatDefaultContradicted's Display is not changed.
- **index.rs:** a test-only scan hook, and a test.
- **Cargo.lock:** proptest, rand, chacha20 and cpufeatures entries.
  - A grep of its changed lines for `duckdb`, `parquet` or `arrow` counts 0 (pipe exit 1).
  - The control grep (`proptest` or `duckdb`) counts 2 (pipe exit 0).
- **kernel/src:** a grep of its changed lines for overing, bbox, Bbox, sanity, Sanity, format_default or FormatDefault counts 0 (pipe exit 1).
- **engine/src:** the only changed line naming decimal or covering is `D::Decimal128(38, 0),`, inside an identity test that the branch removes.

The covering paths are therefore the same at BRANCH as at 665a7b5d, by this reading.

A search of MAIN's state/consults, state/directives and KNOWN-LIMITATIONS.md (`git grep -l -i -e 'struct-bbox-d39' -e 'toplevel-d39' -e 'covering bbox columns.*decimal' -e 'covering.*precision 39'`, exit 0) finds only the second-start report. That is git grep, not the faulty grep.

A grep of BRANCH's KNOWN-LIMITATIONS for "bounding" (exit 0) finds item 77, which I read whole. A case-sensitive grep for covering or bounding words on item 104's lines counts 0 (pipe exit 1); the control grep on the same lines counts 2.

## Check 5: the quiet rule

The human's direction of 2026-12-19, part A item 2, verbatim:
```
2. The project stays public but quiet until the finishing pass is done. Bug reports and the contributing guide stay; there is no invitation for general feedback and no promotion.
```
- I grepped draft lines 22 to 86 for eedback, ssue, ontribut, welcome, star, share, love, Try, please, excit, announce, follow, report and `!`. Nothing was found (pipe exit 1). The control grep for README or known counts 6 (pipe exit 0).
- By reading both fences: neither invites feedback, and neither promotes.
- Kept.

## Check 6: the links

`cat-file -e BRANCH:<path>` exits 0 for KNOWN-LIMITATIONS.md, README.md and QUICKSTART.md (and for LICENSES/README.md, which the Licence paragraph names). The repository name in the links, spatial-ide, matches the repository URL in notice.mjs's installer section. Nothing was resolved on the network.

## Findings, sentence by sentence (all at BRANCH unless another ref is named)

**Fence T**
- **T1** "Spatial IDE v0.2.0": holds. tauri.conf.json version 0.2.0 and productName "Spatial IDE".
- **T2** "second packaged build ... Windows x64": holds. README, "What works today".
- **T3** "It is the head of branch release/v0.2.": holds at 514f9e11, which is origin/release/v0.2. This is Documentation finding D1.
- **T4** "What it does: README.md.": holds. README, "What works today".
- **T5** "What it does not do, and the faults it is known to hold: KNOWN-LIMITATIONS.md.": holds; see the KNOWN-LIMITATIONS opening paragraph. This is Documentation finding D2.

**Fence N**
1. **The installer's two names:** holds. README "Install" and QUICKSTART section 1. The names follow from tauri.conf.json productName, version and the nsis target.
2. **"Windows, x64."** holds. README "Install".
3. **"installs for the current user and is not code-signed"** holds.
   - tauri.conf.json bundle.windows.nsis.installMode is "currentUser".
   - Neither tauri.conf.json nor the two workflows sign anything.
   - KNOWN-LIMITATIONS item 14, its v0.2.0 paragraph.
4. **"Read first" line:** holds. KNOWN-LIMITATIONS opening. See D2.
5. **"The second packaged build ... With it you can:"** holds. README "What works today".
6. **Open, see features and a summary:** holds. README, the same section.
7. **Filter with `id < 100`:** holds. README, the same section.
8. **Style and colour by one column:** holds. README, the same section.
9. **Hover, click, select, table:** holds. README, the same section.
10. **Save and reopen:** holds. README, the same section.
11. **Export the whole file or the area shown, served over HTTP:** holds. README, the same section; the README uses the same words. KNOWN-LIMITATIONS item 42 bounds "the area the map shows".
12. **"The README says this in full, and QUICKSTART.md walks the first five minutes."** holds. QUICKSTART title.
13. **"This release makes no performance statement."** holds. KNOWN-LIMITATIONS opening.
14. **"Among the changes:"** holds.
15. **Since 1** (EPSG:4326 or no `crs` key now opens; v0.1.0 refused both): shown.
    - The v0.2.0 half: README "What works today"; KNOWN-LIMITATIONS item 2, its v0.2.0 paragraph. That paragraph adds one refusal: a file with no `crs` key whose coordinates fall outside ±180/±90.
    - The v0.1.0 half: v0.1.0 KNOWN-LIMITATIONS item 2, both bullets, and v0.1.0 QUICKSTART section 2.
16. **Since 2** (no `id` column now opens; v0.1.0 needed an integer identity column): shown.
    - The v0.2.0 half: KNOWN-LIMITATIONS item 3, its v0.2.0 paragraph.
    - The v0.1.0 half: v0.1.0 KNOWN-LIMITATIONS item 3, and v0.1.0 QUICKSTART section 2 ("An identity column"). In v0.1.0 a file with no `id` could open only through a declared integer column, which the second half states.
17. **Since 3** (colour by one column; v0.1.0 fixed values only): shown.
    - The v0.2.0 half: KNOWN-LIMITATIONS item 4, its v0.2.0 paragraph.
    - The v0.1.0 half: v0.1.0 KNOWN-LIMITATIONS item 4, and v0.1.0 QUICKSTART section 5.
18. **Since 4** (a click shows attributes; v0.1.0's hover showed `id` only): shown.
    - The v0.2.0 half: README "What works today", and QUICKSTART section 3.
    - The v0.1.0 half: v0.1.0 KNOWN-LIMITATIONS item 4 ("the hover panel shows `id` only"), and v0.1.0 QUICKSTART section 3.
19. **Wide decimals, sentence 1:** holds. KNOWN-LIMITATIONS item 104, its heading and paragraph.
20. **Wide decimals, sentence 2** (v0.1.0's engine built from source): holds. Item 104, its italic line.
21. **Wide decimals, sentence 3** (no installed build was run): holds. Item 104, its italic line.
22. **NaN, sentence 1:** holds. KNOWN-LIMITATIONS item 105.
23. **NaN, sentence 2** (v0.1.0 the same for a 64-bit column, and it refuses a filter on a 32-bit one): holds. Item 105, its italic line.
24. **NaN, sentence 3:** holds. Item 105, its italic line.
25. **Bounding-box bullet, sentence 1: cannot be shown.** Class **Evidence; blocking.** See clauses C1 to C3 below.
26. **Bounding-box bullet, sentence 2** ("seen in a run of the engine on `main` on 2026-12-18"): holds.
    - The second-start report's header gives main's code at 665a7b5d. Its section 3 gives the run's end as 23:49:11 +0100 on 2026-12-18.
    - The probe test calls Dataset::open and Dataset::stream_with_cancel, built from source.
27. **Bounding-box bullet, sentence 3: cannot be shown as worded.** The facts hold: the fault was not run on the release (search above), the code is the same (check 4), and it is not in KNOWN-LIMITATIONS (check 4's greps). But "by a search" names a method that no filed record shows. Class **Documentation**: finding D3.
28. **"The other faults found ... are in KNOWN-LIMITATIONS."** holds. README "What works today".
29. **"not code-signed ... publisher is unrecognised"** holds. README "Install"; KNOWN-LIMITATIONS item 14.
30. **"The SHA-256 above is the only check this release offers."** holds. README "Install"; QUICKSTART section 1.
31. **WebView2 bootstrapper sentence:** holds by README "Install" and QUICKSTART section 1. tauri.conf.json sets no webviewInstallMode. See D4.
32. **"That is the only network access in the install."** holds by README "Install". The README adds that this case was not exercised. See D4.
33. **"runs on Windows only, holds one file at a time, does no reprojection and cannot export a dataset in degrees"** holds.
    - README "What works today", its last paragraph.
    - KNOWN-LIMITATIONS items 1, 10, 11 and 21.
34. **"built by CI from the tagged commit, the head of branch `release/v0.2`"** holds by release-artifacts.yml's trigger (push of tags "v*") and tauri-build.yml's checkout of `github.ref`.
    - The run is a future fact. release-artifacts.yml's own header says no run on a real tag push has gone green yet. The draft's item 3 (showing the hash that CI printed) is what discharges it.
    - See D1 for "the head".
35. **"The operator sat rows ... up to 2026-12-16."** holds. README "What works today".
36. **"Not every row was sat."** holds. README, the same section.
37. **Part M not repeated for v0.2.0:** holds.
    - README "What works today" says Part M is recorded for v0.1.0.
    - QUICKSTART's opening says what it cites from Part M was seen on v0.1.0.
    - The walkthrough's "Part M run" result log is unfilled.
38. **"The code is under AGPL-3.0-or-later; LICENSES/README.md says which licence applies to which part."** holds. LICENSES/README.md, "The layers, and where they live today". docs/ is CC-BY-4.0, which the sentence leaves to that file.
39. **"Corresponding Source: this repository at tag `v0.2.0`."** holds. notice.mjs installer section (§6(d) route to the repository). The tag is still to be made.
40. **"The installed application carries its own notices."** holds. README "Local-first"; tauri.conf.json bundle.resources (NOTICE.txt).

The BYTES and SHA256 fields were not judged, as the brief orders.

**The third fault, clause by clause, against the second-start report (section 5, P0-5)**
- **C1, "decimals of precision above 38": not supported.**
  - P0-5 ran decimal(39) only: (a) a struct `bbox` and (b) top-level columns. The report's cause note names these as "FLBA(17) decimals" that DuckDB scales by 2^56.
  - KNOWN-LIMITATIONS item 104 (runs at release/v0.2 and at main) shows that at precision 57 and 76, stored in 24 and 32 bytes, 1 and -500 read right. So for those widths the evidence points against the clause; they were not run.
- **C2, "with a CRS declared, a query for an area finds nothing": supported for the run's case.**
  - The CRS was LV95 and the area was [2600050, 1200050, 2600250, 1200250] in EPSG:2056.
  - The written boxes select ids {2, 3}, and the query delivered 0 rows, for both (a) and (b).
  - Only that CRS and that area were run.
- **C3, "with no CRS declared, the file is refused": supported for the run's two files only.**
  - Those files are p05a2 and p05b2: no `crs` key, rule geoparquet:1.1.0#crs-absent-default, FormatDefaultContradicted.
  - By sanity_check in engine/src/dataset.rs, a file whose `geo` metadata carries its own `bbox` member is judged from that member first, not from the covering's statistics.
  - By KNOWN-LIMITATIONS item 2, its v0.2.0 paragraph, a file of another GeoParquet version is refused as engine.crs_undeclared, whose reason is true.
  - The general clause is therefore wider than the evidence.
- **C4, "for a reason that is untrue of it": supported.** The boxes were written within xmin 6 to 10, ymin 45 to 49, xmax 8 to 12 and ymax 47 to 51. The refusal reads "leaves ±180/±90", and its Display says the file's own coordinates contradict the CRS.
- **C5, "seen in a run of the engine on main on 2026-12-18": supported.** Report header and section 3.
- **C6, "not run on this release": supported.** The report ran on main only, and the search above finds no other report.
- **C7, "code for it is the same by a search": not a matter of the report.** The fact is supported by this reading (check 4). "By a search" is not supported by any record (D3).
- **C8, "not in KNOWN-LIMITATIONS": not a matter of the report.** It is supported by BRANCH's KNOWN-LIMITATIONS: item 104 names decimal columns in general, and item 77 names a stored box that does not enclose its feature. Neither names decimal bounding-box columns or this refusal.

**Replacement words for finding N-25 (with N-27 / D3)**

These are my words, not the human's or the advisor's. They replace the bounding-box bullet's text after its bold title.
```
In a run of the engine built from `main` on 2026-12-18, on files whose bounding-box columns are decimals of precision 39: where the file declared its CRS, EPSG:2056, a query for an area that held two features by their written boxes found none; where the file declared no CRS and its boxes were written within ±180 and ±90, the file was refused, as if its coordinates could not be longitude and latitude. Other precisions were not run. It was not run on this release, whose engine code for it is the same as that run's by a reading, and it is not named in KNOWN-LIMITATIONS.
```
Each clause checked:
- **Built from `main` on 2026-12-18:** the report's header (665a7b5d, an ancestor of MAIN) and section 3 (run end 23:49:11 +0100, 2026-12-18).
- **Precision 39:** P0-5 (a) and (b), decimal(39).
- **EPSG:2056 declared:** P0-5 (a), "LV95 declared"; the area was given in EPSG:2056.
- **Two features by their written boxes, none found:** "The written covering boxes select ids {2, 3}. The query delivered no ids, 0 rows"; (b) the same.
- **No CRS declared, boxes within ±180 and ±90:** the "Addition, no `crs` key" paragraph, with its box ranges.
- **Refused as if not longitude and latitude:** the FormatDefaultContradicted detail "leaves ±180/±90", and its Display.
- **Other precisions not run:** P0-5 used decimal(39) only.
- **Not run on this release:** the report, and the search in check 4.
- **Same code by a reading:** check 4.
- **Not named in KNOWN-LIMITATIONS:** check 4's greps, and items 77 and 104 read.

**Documentation findings (must-fix before the texts go to the human)**
- **D1, T3 and N-34:** a tag message is permanent, and "It is the head of branch release/v0.2" becomes untrue once the branch moves. Proposed words, mine:
  - T3: "It was made at the head of branch release/v0.2."
  - N-34: "The installer is built by CI from the tagged commit, which was the head of branch `release/v0.2` when it was tagged."
- **D2, T5 and N-4:** both send the reader to KNOWN-LIMITATIONS for the faults the release is known to hold, while fence N names one that is not there. Proposed words, mine:
  - T5: "What it does not do, and the faults it is known to hold: KNOWN-LIMITATIONS.md, with one more in the release notes."
  - N-4, after the link: "what this release does not do, and the faults it is known to hold, with one more named below."
- **D3, N-27:** "by a search" names an unfiled method. It is covered by the replacement words above ("by a reading").
- **D4, N-31 and N-32:** the README says the case where WebView2 is absent was not exercised; the notes drop that. Proposed sentence to add after N-32, mine: "That case was not tried."

## Files read (all by git, at the ref named)

At MAIN (16d7c030):
- the ruling ADV-2026-12-20-24, whole;
- the draft ADV-2026-12-20-23, whole;
- the human's direction of 2026-12-19, whole;
- state/consults/2026-12-18-wide-decimal-run-3-second-start-on-main-tester-report.md, whole;
- state/consults/2026-12-18-wide-decimal-run-3-on-main-p0-runs-tester-report.md, its first 60000 bytes, which is all of it.

At BRANCH (514f9e11):
- README.md, whole;
- KNOWN-LIMITATIONS.md: the item headings; lines 1 to 90, 129 to 212 and 253 to 275 (cut at the column limits shown); item 77;
- QUICKSTART.md, whole;
- LICENSES/README.md, whole;
- frontends/shell/src-tauri/tauri.conf.json, whole;
- .github/workflows/release-artifacts.yml, whole;
- .github/workflows/tauri-build.yml, its grep lines only;
- renderer/bundle-viewer/notice.mjs, lines 195 to 250;
- engine/src/dataset.rs, sanity_check (lines 1206 to 1300);
- frontends/shell/MANUAL-WALKTHROUGH.md, the Part M grep lines and lines 1470 to 1480;
- git grep lines in engine/src and kernel/src.

At v0.1.0 (b391e436):
- KNOWN-LIMITATIONS.md, lines 1 to 60, and the item headings;
- QUICKSTART.md, whole;
- the root listing;
- README.md, its size only.

Diffs between 665a7b5d and BRANCH:
- engine/src/dataset.rs: every hunk read;
- engine/src/stream.rs and engine/src/attributes.rs: whole;
- engine/src/error.rs, Cargo.lock and engine/src/index.rs: their changed lines;
- the engine/ --stat.

REPORT PATH: state/consults/gates/2026-12-20-v0-2-0-tag-message-and-release-notes-draft-read-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-21): the reviewer's read of the advisor's draft ADV-2026-12-20-23 under ADV-2026-12-20-24 item 2, whole as it arrived, its lines without the two-space indent the message frame adds (25424 bytes, sha256 4997fe51e2a00653b217ed6b3ef70164ecefaf3a05227ac6a8a26b16e112a98f). Agent ac725f82c22c582a7 (reviewer), claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T23:50:41Z to 2026-12-20T23:59:11Z; dispatched at 2026-12-20T23:50:17Z, after the timed series' last run, with a brief of 9532 bytes, sha256 b8e11a23514278860421591cb490ccf07c35e76c73168ad259676b9b17f6a984, naming main at 16d7c030350b2c332b768e05450afa4333c5facf. The main checkout appears only as the recorded starting folder of 52 Bash calls, the shell's own. Fences T and N and the reviewer's proposed words are not the human's. The findings go to the advisor (ADV-2026-12-20-14 and -24 item 3); nothing goes to the human before a new draft.*
