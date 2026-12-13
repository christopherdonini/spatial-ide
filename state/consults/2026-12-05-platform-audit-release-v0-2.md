**A lead, not gate evidence:** the human's message of 2026-12-05, item 5, says of these reports that they are leads, not gate evidence.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed as a consult under the human's message to the custodian and the advisor of 2026-12-05 (`state/directives/2026-12-05-the-humans-message-to-the-custodian-and-the-advisor-six-platform-runs-items-1-and-2-run-now-for-their-reports-only.md`, item 5) and the advisor's ruling ADV-2026-12-05-31, item 1 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-31-the-platform-reports-filed-now-the-two-nodes-close-on-their-reports-the-code-review-trial-runs-before-the-gates.md`); a reading and not Authority. Until the advisor has read it, no brief of a gate, a worker or a tester names it or carries a line of it (ADV-2026-12-05-31 item 2). Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-05/AUDIT-RELEASE-V0-2-2026-12-05.md` (16976 bytes, sha256 273b09270fb8658408fe5a252662dd23417a14a20efe4420a850430ea3ae3a8a; modified 2026-12-05T19:01:07Z), named in that folder's INDEX.md (2872 bytes, sha256 3eef9e62783b0251b8e5929bb23dea1eeaa9b46cc6130cdd4aa920270b70adf7) as run 6: session sesn_01CNeKSdkY3iCLMgsR4UbmqK, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 5.47, 646 s active, ended on end_turn. Main was at 710cfbc4 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte. What follows from it is the human's: the advisor brings it to them (the human's item 6; ADV-2026-12-05-31 item 1). Its 42 rooted path:line cites all hold on main by my script's count, by line bounds; what they point to on main may differ from the commits it read.*

---

# Audit of release/v0.2 against main before the tag, 2026-12-05 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 710cfbc4 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01CNeKSdkY3iCLMgsR4UbmqK) through the platform API at 2026-12-05T18:23Z at the human's request and fetched the agent's one final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$5.47 of a US$19.00 limit, 646 active seconds. The request is in `REQUESTS.md` (run 6). The report below the rule: 15949 bytes, sha256 a2c275f8a25ea3f858f4d442749b00d868070906d569d5d692bdc410be914016. It is a reading and a lead, not a gate and not a ruling.

---

Checked out: release branch `7402b64564ca9476664f7871716588335261aaa5` (origin/release/v0.2, no commits beyond it); main cloned at `710cfbc4f9bbf02f0dbc3b9ffd125d543fdbaaf4`.

# Audit of release/v0.2 before the tag

- **The one that matters:** the branch reads wrong values, silently, from a file opened under a folder named `<column>=<value>`. Its KNOWN-LIMITATIONS.md does not say so. Main fixes it with #381, which needs #377 and #378 first.
- **Scope:** 29 pull requests were merged after the branch point, as the task says. All product change since the branch point came through them; direct commits touch only `governance/`, `state/` and `site/`.
- **Method:** I built and ran nothing; every finding is from reading. "Applies" means `git apply --check` of the PR's diff against 7402b645 in a scratch worktree. It is a text check only: no compile, no tests.
- **Version fields:** the branch still says `0.1.0` in `frontends/shell/src-tauri/tauri.conf.json:4`, `frontends/shell/package.json:4` and `frontends/shell/src-tauri/Cargo.toml:13` @ 7402b645. As the tree stands, a build of it carries 0.1.0 in those fields.

## Part 1. Pull requests merged since the branch point

### Faults a user of a branch build can meet, worst first

| # | PR | Class | What the user does, on the branch's code | Confirmed? | KNOWN-LIMITATIONS on the branch | Fix on main | Stands alone? |
|---|---|---|---|---|---|---|---|
| 1 | #381 (#378 is its limitations item) | Silently wrong values | Opens a GeoParquet file with a folder named `<column>=<value>` on its path. | Code: confirmed by reading. Behaviour: not run by me. | Not said. The file ends at item 75; there is no item 85. | #381: 13 files, +637/−64 (6 non-test files, +96/−27). #378: 1 file, +9. | No. Needs #377 and #378. In the order 377, 378, 381 all three apply whole. |
| 2 | #358 | Silently wrong values (part of the view missing while the status says all is shown) | Applies or clears a filter, changes a card, or applies Colour by while the previous first load is finishing. | Confirmed by reading. | Yes, item 68. It adds that this was reached only in a hand-ordered test. | 3 files, +553/−41 (1 non-test file, +59/−38). | Yes. |
| 3 | #390 | Wrong refusal | Runs `publish-bundle --audit-show` on a log holding one byte that is not valid UTF-8; the whole log is refused. | Code: confirmed. How such a byte gets into the log: suspected only. | Items 12 and 30 mention `--audit-show`; neither says this. | 2 files, +252/−22. | Yes. |
| 4 | #382 | Wrong message | Opens a saved project whose saved filter is refused at the first data request. The map is empty and the Filter section still says "Applied: …". | Each step confirmed by reading; the whole route not run, so suspected as a route. | Not said for a reopen. The unnumbered paragraph at line 228 says it for Apply and Clear on v0.1.0. | 7 files, +535/−26 (3 non-test files, +61/−18). | Code and tests: yes. Its KNOWN-LIMITATIONS hunk needs #378 and #381. Its `e2e/README.md` hunk needs earlier e2e PRs; it applies whole only with all 29 in order. |
| 5 | #362 | Wrong message | Presses Enter again right after a `/filter` condition was applied and before the bar redraws. | Missing guard: confirmed. What the user then sees: not run. Reachable by a held or double Enter: suspected. | Not said. | 2 files, +35 (6 lines of product code). | Yes. |
| 6 | #359 | Missing message (borderline: main's commit calls it `feat`) | Loads one view; the Console's single list of 256 fills and earlier entries, recorded steps among them, drop out. | Confirmed by reading. | Yes, item 67. | 14 files, +731/−136 (5 non-test files, +155/−50). | Code: yes. Its KNOWN-LIMITATIONS hunk needs #358. |

No merged PR fixes lost work, and none fixes a hang or crash I could show a user meeting.

Evidence for each row:

1. **#381, folder named `<column>=<value>`.**
   - Every read of the user's file is a bare `read_parquet(…)`: `engine/src/dataset.rs:1117`, `:1130`, `:1810`, `:2047`; `engine/src/stream.rs:1445`; `engine/src/index.rs:326` @ 7402b645.
   - The connection setup sets nothing about folder keys: `engine/src/pool.rs:185-187` @ 7402b645.
   - The branch's own comment says a `k=v` folder's key becomes a column the file does not hold: `engine/src/dataset.rs:1484-1488` @ 7402b645.
   - What follows comes from main's item 85, written before the fix (`KNOWN-LIMITATIONS.md:232-237` @ 281982de), which rests on the repository's own probe records. Every row of that column reads as the folder's value on the map, in the Feature tab, the Table, Colour by and an exported bundle. A filter on it is applied to the folder's value. A folder naming no column adds one. `id=7` and `geometry=a` folders cause refusals.
   - The fix removes folder-added columns. A project saved on an unfixed build that names such a column then reopens with its filter refused (`KNOWN-LIMITATIONS.md:237` @ a29fe2ad); that is the case #382 was written for.
2. **#358.** `frontends/shell/src/residency/candidateArmSession.ts:1358` decides "current" by the stream handle alone. The branch's own comments describe the window at `:1469` and `:1492-1493` @ 7402b645. Item 68 is at `KNOWN-LIMITATIONS.md:529-530` @ 7402b645.
3. **#390.** `kernel/src/bin/publish-bundle.rs:196` reads the log with `read_to_string`; `kernel/src/permission/audit/reader.rs:58`, `:66` @ 7402b645. Only someone with a development checkout runs this; the installer ships no command-line tool (item 12, `KNOWN-LIMITATIONS.md:146-151` @ 7402b645).
4. **#382.**
   - The reopen puts the saved filter in place before any request: `frontends/shell/src/App.tsx:1215-1229` @ 7402b645.
   - The panel has only the Applied line: `frontends/shell/src/filter/FilterPanel.tsx:127` @ 7402b645.
   - A project opens on changed data with a notice: `frontends/shell/src/project/reopenNotices.ts:34` @ 7402b645.
   - The refusal for a missing column exists: `kernel/src/skp.rs:2331` @ 7402b645.
   - One route: the data file is replaced by one lacking the column the saved filter names.
5. **#362.** `frontends/shell/src/command/CommandBar.tsx:158-185` @ 7402b645 acts on the draft of the last render. The PR's test expects an empty bar and no busy line.
6. **#359.** `frontends/shell/src/console/recorder.ts:141` @ 7402b645. Item 67 is at `KNOWN-LIMITATIONS.md:525-526` @ 7402b645. Main replaces the limit with a different one: two lists of 128.

### Code fixes where I found no way for a user to meet the fault

- **#360** (5 files, +233/−14; applies alone). A `describe` that fails after an open leaves the handle open, and for a project its lock, so the next open would say "… is already open".
  - No close on the branch: `frontends/shell/src/admission/admitDataset.ts:57-61`, `frontends/shell/src/project/openProject.ts:66-70` @ 7402b645.
  - The kernel's `describe` refuses only for a version mismatch or an unknown handle: `kernel/src/skp.rs:1361-1366` @ 7402b645. Main's own test comment says the version mismatch is the only refusal that leaves the handle: `kernel/tests/project_reopen_skp.rs:675` @ 03f1779e.
  - Would be a wrong refusal if met. Suspected unreachable; I did not rule out an untyped failure of the call.
- **#361** (1 file, +222/−4; applies alone). A panic while the reopen's reply is built leaves the lock held: `kernel/src/project/mod.rs:913`, `:967` @ 7402b645. Main's own doc says no file the reader accepts reaches a panic: `kernel/src/project/mod.rs:1007` @ 246f6952. I did not check that claim.
- **#391** (2 files, +254/−30; applies alone). The tile manager's `issueEpoch` map gains an entry per tile key and never deletes one: `frontends/shell/src/streaming/tileViewportStreamManager.ts:394`, `:583`, `:884-885` @ 7402b645; no `.delete` or `.clear` exists there. One manager is made per open (`frontends/shell/src/residency/candidateArmSession.ts:936` @ 7402b645). This is memory growth over a long session; I found no measurement of an effect.
- **#377** (2 files, +196/−23; applies alone; needed by #381). The tier builder reads the identity column by name. No product path calls it: `engine/src/lib.rs:64` @ 7402b645; the one call at `kernel/src/skp.rs:2763` is inside a test; item 33 says the same (`KNOWN-LIMITATIONS.md:403-404` @ 7402b645).
- **#350** (11 files, +612/−114; applies alone). It changes where the `cancel_requested` trace instant is stamped: `engine/src/cancel.rs:132-136` @ 7402b645. Nothing in `kernel/src` or the shell reads that instant; it serves measurement only.

### Not faults, one line each

- #353: property-test trial; tests and test dependencies.
- #356: shell tests make their temp folders under the run's own (`#[cfg(test)]` only).
- #374, #375, #383, #384: e2e harness (scratch store, attach, audit-log path).
- #376: engine test support and one new test.
- #379, #380: tests inside `engine/src/cancel.rs`'s test module. #379 uses helpers #350 added; #380 needs #350's README line.
- #385, #386: new kernel tests.
- #387, #388: one comment sentence each in a test file.
- #389: one shell unit test.
- #392: a measurement test and a comment in `tableConstants.ts`.
- #393: a kernel test and a `kernel/RESULTS.md` record.
- #394: a doc comment in `extent.ts`.
- #378: the limitations item for #381's fault; listed with it above.

## Part 2. KNOWN-LIMITATIONS.md at 7402b645 against the code

**What I took each paragraph to describe.**
- The title and opening (`KNOWN-LIMITATIONS.md:1-12`) say every line is true of the v0.1.0 artifact.
- Paragraphs headed "On `main` (not the v0.1.0 artifact above)" and everything under "On main since v0.1.0 — not in any release yet" (`:231-234`) describe main's build after v0.1.0.
- The branch point is on main, so I took the second kind as the statements about the branch and tested those.
- I took v0.1.0 paragraphs as making no claim about the branch. I list one only where the branch differs and no "On main" paragraph under it says so.

Findings, most misleading first:

1. **The folder-key fault is missing (worse than the file states).** The file has no item for it, yet the code at `engine/src/dataset.rs:1484-1488` @ 7402b645 knows a key folder adds a column. Item 20's "is opened as that one file" (`:289`) and items 9 and 53 read as though only the file's own columns are read. Absence and code: confirmed. Effect on items 9 and 53: suspected, from main's item 85.
2. **Item 4's "On main" paragraph (`:80`) says Open project "applies the filter and its cards as saved".** When the first request is refused nothing is applied, yet the panel says "Applied:" (Part 1 row 4). Worse than stated; the route is suspected.
3. **The unnumbered paragraph at `:228` says nothing on screen reports a failed first request.** On the branch the status says "The data for the map failed to load. Open the file again to retry." or the per-view sentence (`frontends/shell/src/residency/residencyStatus.ts:452`, `:459`, `:505` @ 7402b645). Item 56 (`:487`) says the same as the code. This is a limit the branch no longer has, at least in part, with no "On main" paragraph under it. Strings and item 56: confirmed; I did not trace every failure route.
4. **The file has not been cut for a release.** Its title names v0.1.0, it says "the installer built from this branch" (`:1-4`), and it calls items 17 to 75 "not in any release yet" (`:231-234`). All three stop being true when v0.2 is tagged from this tree. Confirmed.
5. **Items 12 and 30 (`:146-151`, `:376-392`) present `--audit-show` as the way to read the audit log.** They do not say one bad byte refuses the whole log (Part 1 row 3). Worse than stated, for the command-line tool only.
6. **Item 9's first sentence, "Polygons only" (`:118-121`), is untrue of the branch.** It reads five geometry types (`engine/src/geoarrow.rs:56-68` @ 7402b645). The correction sits only in item 31 (`:395-396`), not under item 9. Low.
7. **A caution, not a fault in the branch's file.** Items 67 and 68 are true of the branch as written. Main's file rewrites both. Taking main's KNOWN-LIMITATIONS.md onto the branch without #358 and #359 would make both untrue.

Seven findings, not fifteen. These figures and facts I checked against the code and they hold: items 1 (CI matrix), 2 (two catalog entries), 5, 24, 28, 30, 33, 35, 37, 38, 43, 46, 51, 54, 56 (4 + 4 connections), 58, 60, 65 (12 categories), 74.

## Part 3. QUICKSTART.md and README.md at 7402b645

Both files are identical on main. Both are written about v0.1.0.

1. **QUICKSTART.md:108-112** says publishing with a filter applied is refused. The shell sends no filter (`frontends/shell/src-tauri/src/publish.rs:125` @ 7402b645) and shows a sentence that the filter is not published (`frontends/shell/src/publish/types.ts:132-134` @ 7402b645). Item 8 says the old statement was wrong for v0.1.0 too (`KNOWN-LIMITATIONS.md:114-115`). README.md:25 has it right. Confirmed.
2. **QUICKSTART.md:91-92** says the style is written to no project file and that reopening starts from the default. The project file carries the style (`kernel/src/project/file.rs:86`, `:217` @ 7402b645): confirmed. "Starts from the default" is contradicted by item 4's own correction (`KNOWN-LIMITATIONS.md:77`); I did not trace it in code.
3. **QUICKSTART.md:85-88, README.md:21-22 and :40** say there is no colour by attribute. The branch has Colour by (`frontends/shell/src/style/StylePanel.tsx:41`, `:51-53`; `frontends/shell/src/style/styleConstants.ts:10` @ 7402b645). Confirmed.
4. **QUICKSTART.md:29-32, README.md:37-40** say EPSG:4326 is refused. For GeoParquet 1.0.0 and 1.1.0 files the branch opens it (`engine/src/geoparquet.rs:114` @ 7402b645; `KNOWN-LIMITATIONS.md:60`). Confirmed.
5. **QUICKSTART.md:32-35** says a file with no CRS is refused. For those versions it opens as OGC:CRS84 (`engine/src/geoparquet.rs:95`, `:497` @ 7402b645). Confirmed.
6. **QUICKSTART.md:36, README.md:40** say polygons only. See Part 2 item 6. Confirmed.
7. **QUICKSTART.md:40-42** says a file with no usable `id` is refused. A file with no `id` column opens, identified by row position (`engine/src/dataset.rs:2008`, `engine/src/identity.rs:55` @ 7402b645; `KNOWN-LIMITATIONS.md:70`). A file whose `id` cannot serve is still refused. Confirmed.
8. **QUICKSTART.md:96** says "Choose **Publish…**". The button reads "Export interactive map…" (`frontends/shell/src/publish/PublishPanel.tsx:703` @ 7402b645). Confirmed.
9. **QUICKSTART.md:69-71** cites "entry 13b" for tiles vanishing on screen. The file has no entry 13b (retired by commit 6944622f): confirmed. The code comment says a tile in view is kept (`frontends/shell/src/streaming/tileViewportStreamManager.ts:555-557` @ 7402b645): behaviour suspected.
10. **README.md:14-15 and :33-34, QUICKSTART.md:1 and :10, README.md:74** describe v0.1.0 and its installer. README says no behaviour on the page is claimed for main. Once v0.2 is tagged from this tree, both pages describe the previous release. Confirmed.

## What I did not get to

- I built and ran nothing. What DuckDB does with a key folder rests on the repository's own records.
- Whether each fix compiles and passes on the branch. I checked only that the diffs apply as text.
- Whether any input makes #361's reply panic, and whether an untyped `describe` failure can happen (#360).
- What the user actually sees in #362's window.
- KNOWN-LIMITATIONS items not checked against code: 13, 16, 19, 20 to 23, 25 to 27, 29, 32, 34, 40 to 42, 44, 45, 47, 55, 57, 59, 61, 62, 66, 69 to 73, 75, and item 17's figures. For many of the items listed as holding, I checked only the constant. I did not read the file's HTML source comments.
- QUICKSTART §1 (install), §7 (notices), the summary values at lines 48-50, where the status line sits, and README's Local-first section.
- Pull requests still open, and where PR numbers missing from the merge list (351, 352, 354, 355, 357, 363 to 373) went.
- I have no cost meter. I stopped the item-by-item Part 2 checks when the volume read was near the guide.
