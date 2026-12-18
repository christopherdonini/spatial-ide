**1. Status:** partial. Everything named was read except the on-main part of KNOWN-LIMITATIONS.md (after line 242), which I only grepped, and the long lines the grep tool omitted. Paths I did not Glob are marked "not globbed". No inputs contained instructions aimed at me.

Abbreviations: QS = QUICKSTART.md, CT = CONTRIBUTING.md, KL = KNOWN-LIMITATIONS.md. M = main at dadb45da, V = v0.1.0. Line numbers are those of the file read. "Item N" means the numbered item in KL.

Category 4 is difficult for multi-line sentences, so the line lists in section 3 are line-level approximations. A line is listed only if nothing on it fell under 1, 2 or 3.

**2. Findings**

**QUICKSTART.md**

*Category 1 (path, file, workflow or script)*
- QS:5-6 "`frontends/shell/MANUAL-WALKTHROUGH.md` Part M" — present at M, present at V.
- QS:16 (also 43, 69, 71, 115, 134) "`KNOWN-LIMITATIONS.md`" — present at M, present at V.
- QS:134 "Everything else: `README.md`." — present at M (read). V not globbed.
- QS:123-124 "serve its folder over HTTP from a checkout of `renderer/bundle-viewer`: `node scripts/serve-bundle.mjs "<the destination you chose>" 8732`":
  - `renderer/bundle-viewer/scripts/serve-bundle.mjs` is present at M and present at V.
  - `renderer/bundle-viewer` itself is a folder; the file under it was found at both.
- QS:130-133 "`NOTICE.txt` beside the installed executable", "`bundle-viewer\NOTICE.txt` in the install directory" are installed files, not repository paths. They were not globbed.
- QS:87-88 and the ADR citations (ADR-015, 017, 023, 025, 026) are not globbed.
- QS:101 `%LOCALAPPDATA%\spatial-ide\audit\publish.jsonl` is a per-user path outside the repository, so I did not glob it.

*Category 2 (a source states otherwise)*
- QS:29-33 "A file declaring **EPSG:4326** ... is refused at admission" and "A file that declares **no** CRS at all is refused with the code `engine.crs_undeclared`". Source, KL:60 (the "On `main`" paragraph under item 2): "For a file that declares GeoParquet version 1.0.0 or 1.1.0, two of these refusals no longer happen. A file with no `crs` key opens as OGC:CRS84 ... A file whose CRS declares latitude first, EPSG:4326 included, opens with the coordinate order the format lays down". The source states otherwise for main. KL:43-57 agrees with QS for v0.1.0.
- QS:40-42 "by default the app looks for an integer column named `id`. If none is usable it refuses with `engine.identity_unusable` and lets you declare which column carries identity." Source, KL:70: "A single file that has no `id` column and no declared mapping opens instead of being refused. Its features are identified for that session only, by their position in the file". The source states otherwise for main. KL:62-67 agrees for v0.1.0.
- QS:62-63 "*"Showing all `<N>` features in view"*". Source, KL:107-108: "Showing all features in view. `<N>` features loaded, including any outside the view." KL:114 (comment) says the words were revised 2026-12-12. The source states otherwise.
- QS:63-64 "*"Showing `<N>` features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail."*". Source, KL:108-109: "Showing `<N>` features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail." The source states otherwise.
- QS:65-66 "`Showing all 17752 features in view` after **Zoom to layer**, then `Showing 19100 features — the farthest areas…`". This is quoted as read at M7. Its words differ from KL:107-109 as above. The source states otherwise.
- QS:67-68 "*"Filling has finished for this view — some areas were not loaded; pan or zoom to load them."*". Same words as KL:110-111, so this matches.
- QS:91-92 "reopening the dataset starts from the default". Source, KL:76-78: "Opening a file, the same one or another, keeps the style and clears the applied filter." KL:78: "*Corrected 2026-11-06: this item used to say that reopening a dataset starts from the default. That was wrong, for v0.1.0 too: opening a file keeps the style.*" KL:136 repeats this. The source states otherwise.
- QS:108-109 "With a row filter applied, publishing is refused by name instead". Source, KL:116-117: "With a filter applied, **Export interactive map…** still exports the current view or the whole file, unfiltered." and "*Corrected 2026-10-10: this item used to say that publishing with a filter applied is refused. That was wrong, for v0.1.0 too: the export goes through, without the filter.*" The source states otherwise. Related at QS:111-112 "Clear the filter and publish the whole file, or publish the viewport bbox instead".
- QS:96-97 "read the approval dialog — it states in one sentence what will be written and where — and type the destination's final path component to confirm". Source, KL:97 (comment): "the piece removes the approval dialog, and the item names the Export section's summary in its place." KL:93: "the Export section shows that refusal ... the Save picker never opens". The source states otherwise for main. KL:222 still uses "approval dialog" and "**Publish…**" for v0.1.0.
- QS:96 "Choose **Publish…**". Source, KL:116 and KL:225 (on main): "**Export interactive map…**". The source states otherwise for main. KL:222 (v0.1.0) says **Publish…**.
- QS:120-121 "the approval dialog never opened and no destination folder was created". Source, KL:93: "the Save picker never opens and no destination is created". Differs in wording for main.
- QS:56-60 "The readout survives a zoom-out with the pointer held still". Source, KL:162-164: "After any release, a camera change restores the readout only once the pointer has moved again with no button down, because until then the app holds no pixel to pick at." This may be a different case, because it is about after a release. Flagged for the advisor, not asserted as a contradiction.

*Category 3 (a version, date, platform, tool, version or count that no source states)*
- QS:49-51 "`100000 (identity-uniqueness-scan-full-file)`" and "Row count": no source states it. KL:68 comment cites only `file:id — verified-at-open-full-file`.
- QS:65-66 "17752" and "19100": no source states them.
- QS:105-106 "2026-09-13 12:24 — publish to C:/Users/Public/spatial-ide-fixtures/100k-happy-path — APPROVED via shell dialog and SUCCEEDED (84 rows, 1 partition)": the date, time, "84 rows" and "1 partition" are not stated by any source.
- QS:124-126 "8732" and "http://127.0.0.1:8732/viewer/index.html": no source states the port. KL:150-151 gives "<port>". The path `viewer/index.html` is stated at KL:151.
- Stated by sources and so not in 3:
  - 3,300,000, 2000000, and the refusal text at QS:117-121 match KL:86-93.
  - `EPSG:2056` and `EPSG:3857` match KL:34-36.
  - `Spatial IDE_0.1.0_x64-setup.exe` matches KL:170 and README:91.
  - Windows only matches KL:14.

**CONTRIBUTING.md**

*Category 1 (path, file, workflow or script)*

| CT line | Name | M | V |
|---|---|---|---|
| 3, 8 | `docs/README.md` | present | present |
| 8 | `docs/01_Principles.md` | present | present |
| 16 | `DCO` | present | present |
| 34 | `.github/workflows/dco.yml` | present | present |
| 48 | `.githooks/commit-msg` | present | present |
| 56 | `governance/DECISIONS-PENDING.md` | present | **absent** |
| 63 | `docs/14` (found as `docs/14_Governance_and_Licensing.md`) | present | present |
| 74 | `LICENSES/README.md` | present | present |
| 93 | `scripts/audit-dependency-licenses.mjs` | present | present |
| 94 | `DEPENDENCY-LICENSES.md` | present | present |
| 104 | `.claude/agents/` | present (8 files) | present (4 files) |
| 106 | `docs/08` (found as `docs/08_Testing.md`) | present | present |
| 107 | `kernel/RESULTS.md` | present | present |
| 118 | `governance/AI_DEVELOPMENT.md` | present | **absent** |
| 123 | `state/cloud/wave1/D.md` | present | **absent** |
| 124 | `.cargo/config.toml` | present | **absent** |
| 132, 139 | `product-ci-rust.yml` | present | present |
| 132, 140, 147-149 | `product-ci-viewer.yml` | present | present |
| 132 | `.github/workflows/product-ci-*.yml` | matches 3 files (rust, shell, viewer) | matches 3 files (rust, shell, viewer) |
| 162 | `state/directives/2026-10-09-rulings-on-the-eight-forms.md` | present | **absent** |
| 164 | `LICENSES/third-party/ported/MANIFEST.json` | present | **absent** |
| 173 | `scripts/check-ported-notices.mjs` | present | **absent** |
| 173 | `ported-notices.yml` (in `.github/workflows/`) | present | **absent** |
| 173 | `LICENSES/third-party/ported/README.md` | present | **absent** |
| 115 | `CLAUDE.md` | present (read) | not globbed |

- Not globbed: `kernel/`, `engine/`, `renderer/`, `protocol/`, `frontends/`, `spikes/`, `docs/`, `docs/adr/` (CT:78-80, 101, 103), `frontends/shell` (CT:123), and the `docs/09_Security_and_Privacy.md` named at CT:157. That file was globbed: present at M, present at V.
- CT:132-133 "Two workflows watch the product modules (`.github/workflows/product-ci-*.yml`) and one watches sign-off (`dco.yml`). **All three** ...": the Glob finds three `product-ci-*.yml` files at both M and V, plus `dco.yml`. The Glob also finds `ported-notices.yml`, `release-artifacts.yml` and others at M.

*Category 2 (a source states otherwise)*
- CT:8 "Read `docs/README.md` and `docs/01_Principles.md` before proposing anything non-trivial." Source, README.md:139: "Read `docs/00` and `docs/01` first". The two name different first reads.
- CT:139 "`windows-latest`" with the "all nine steps" and "ordinary suite" wording. KL:32 (comment) refers to product-ci-rust entries on "Ubuntu 24.04" and "macos-latest". This is context, not a contradiction, and I flag it only for completeness.
- No other contradiction found. These match:
  - the commit types at CT:115 (CLAUDE.md:40 "feat/fix/chore/spike/docs");
  - "npm 11 or later" with Node 24 (CLAUDE.md:29 "Node 24 LTS (npm 11+)");
  - clang-cl and DuckDB at CT:124 (CLAUDE.md:30; KL:184 comment);
  - the AGPL, CC-BY-4.0 and Apache-2.0 layers at CT:78-80 (README.md:128-131);
  - "Developer Certificate of Origin 1.1" (README.md:130);
  - "never claim zero-copy (ADR-004)" (CLAUDE.md:14).

*Category 3 (no source states it)*
- CT:123 "CI runs Node 24, whose npm is 11, and npm 10 fails `npm ci` in `frontends/shell` (wave 1's finding D-3 ...)": CLAUDE.md:29 states Node 24 and npm 11+ but not what CI runs, and no source states the npm 10 failure.
- CT:55-56 "three headed-measurement-session commits ... (viewport-residency cut, 2026-09-02)" and "resolved entry 26": the count, date and entry number are not stated.
- CT:133-134 "2026-08-07": not stated.
- CT:139-141 run ids `31156155408`, `31156155406`, `31199038936`; commit `de6ad08`; "(#3)"; "all nine steps"; "**checked 11 non-merge commits, 0 failed**": not stated.
- CT:147-149 "2026-08-18", "`32016756529` (`cut/publish-ui`, 2026-08-17...)", "`31948569278` (`cut/style-panel`, 2026-08-16...)": not stated.
- CT:103-104 "architect-blockable ADRs (003, 010, 015, 017)": CLAUDE.md:8 states only ADR-010 as architect-blockable (and ADR-011 as not). The others are not stated.
- CT:162 `b4dc05e08c1e...` and `sha256:90a08ffc...`, and CT:164 "first twelve lines": not stated.
- CT:24 `<email>` is an example only.

**3. Line lists for category 4**

QUICKSTART.md, lines with nothing under 1 to 3 (approximate): 1, 3, 4, 8, 10-15, 17-19, 21, 23-28, 34-39, 44-48, 52-55, 72-87, 89-90, 93-95, 98-100, 102-104, 107, 113-114, 116-119, 122, 127-133.

Of these, the following hold app text or UI facts that no source in scope states. They are in the list only because they are not a version, date, platform, tool or count:
- Panel titles "Pick a pinned definition" and "Or paste a definition" (QS:34-35).
- Field hint `e.g. zone = 'residential'` (QS:75-76).
- "Preparing…", "bytes hashed so far" and **Cancel** (QS:99-100).
- Button label **Reset to default** (QS:86) and the "top right of the canvas" position of **Zoom to layer** (QS:51).
- "below pick resolution" text (QS:57-58).
- Summary strings at QS:48-49.
- QS:101 audit log path (see Unresolved).

CONTRIBUTING.md, lines with nothing under 1 to 3 (approximate): 1, 5, 6, 9-11, 13, 15, 18-19, 21-22, 24, 27, 29-31, 36-44, 46, 50-53, 61, 65-70, 72, 76, 82-87, 89-91, 99, 105, 108-114, 116-117, 119-122, 126-131, 143-146, 152-153, 155-156, 158, 160-161, 165-172.
- Lines 108 (docs/08 as a concept) and 143-145 carry unsourced behavioural claims, for example that the two `docs/08` harnesses are `#[ignore]`d. They are not a version, date, platform, tool, version or count.

**4. Coverage**
- Read whole: QS:1-134, CT:1-173, README.md:1-140, CLAUDE.md:1-40.
- KL:1-242 read whole, except that the first Read of KL:126-242 errored for size and was re-read with allow_large. Nothing was skipped.
- KL after line 242: grep only, for these words: "13b", "publish.jsonl", "Preparing", "Reset to default", "Showing all", "Pick a pinned", "Or paste", "below pick resolution", "e.g. zone".
  - Matches: KL:630 and "13b" at KL:488, 493 and 501. The tool omitted those long lines, so I did not read or quote them.
  - No match was returned for the other words.
- Glob at M and V for the paths in the table above, in one pattern per folder. I did not Glob `README.md`, `QUICKSTART.md`, `CONTRIBUTING.md`, `CLAUDE.md` or `LICENSE` at V.
- I did not read `MANUAL-WALKTHROUGH.md`, any ADR, any release record or any file outside the named sources.

**5. Unresolved**
- QS:70-71 "entry 13b": KL:1-242 has item 13 (the hover re-pick), and the QS claim is "tiles already drawn may vanish while still on screen". The text of item 13b is beyond line 242 and its line was omitted by the tool, so I could not check it.
- QS:101 the audit log path, QS:34-35 the panel titles, QS:75-76 the hint text, QS:99-100 "Preparing…", and QS:45-51 the summary strings (except `file:id — verified-at-open-full-file`): no source in scope states them. They would need MANUAL-WALKTHROUGH.md or the code.
- QS:3-6 and CT whether the v0.1.0 or main behaviour is meant. QS is headed "v0.1.0". The sources split v0.1.0 from main (KL "On `main`" paragraphs; README:34 "no behaviour on this page is claimed for [main]"). The category 2 items above that cite KL:60, 70, 93 and 225 rest on the main side.
- README:45 says v0.2.0 is being prepared on the branch `release/v0.2`. I did not check whether any QS statement is about that branch.
- CT:132 is the count of product-ci workflows (two versus the three files found). The sources cannot say which is meant.

REPORT PATH: state/consults/2026-12-18-readme-the-refined-front-page-quickstart-and-contributing-against-the-sources-evidence-reader.md

No call was refused.
