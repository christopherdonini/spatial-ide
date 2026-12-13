# G3 (cut/g3-export-of-a-new-local-folder): the reviewer's narrow read of the two additions at 4f1eb71a, PASS WITH NOTES

*Filed by the custodian. The report of the reviewer (Opus), G3's narrow read of the two additions at the words commit, with the carry of ADV-2026-12-12-04 item 7, under ADV-2026-12-12-04 item 8; by the facts script its first call was at 2026-12-12T03:03:07.738Z and its last at 2026-12-12T03:09:19.798Z, on claude-opus-5-5 alone, its calls Bash 40, Read 22, Grep 30, SubagentHandback 1; the 20 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T03:10:45Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (25019 bytes, sha256 212bfbadff2de6bdd84a7311914a9d72179e08d204fe3737a769f24d3f19e3e6). Nothing is changed. Its finding 1 goes to the advisor with the architect's F1. The tester's brief runs the shell's vitest suite at this same head; its report is filed apart.*

---

G3 NARROW READ OF THE TWO ADDITIONS AT 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6, REVIEWER: PASS WITH NOTES; byte for byte: yes; additions true at W: 16 of 16 clauses; the carry holds: no; finding 2 answered: yes; posture in those points and effects alone: yes; findings: 1, of which before the merge: 1; reviewed cut/g3-export-of-a-new-local-folder @ 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6

Under §22, nothing fails on Correctness. The one finding is Evidence, and it does not fail this read. The two additions are byte-exact and true against the code at W. The finding is about the custodian's carry step (ADV-2026-12-12-04 item 7), and that item already states the remedy: a suite that reads either file runs again at the final head. No record claims the carry yet. The carry's second condition does not hold as worded: one product test reads ADR-037 through its folder. So that suite's result must come from a run at W before the merge.

Start checks: HEAD was 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6, and its parent is 8312a5973e98448761d2c795fcc897dba4a2c36e. ls-remote printed the same W for refs/heads/cut/g3-export-of-a-new-local-folder. The porcelain was empty.

## 1. The commit, by script (r-01-bytes.mjs; output r-02, rc 0)

```
numstat 8312a597..4f1eb71a:
1	1	KNOWN-LIMITATIONS.md
2	0	docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md
PASS numstat names ADR-037 and KNOWN-LIMITATIONS.md and nothing else
parent of W: 8312a5973e98448761d2c795fcc897dba4a2c36e
ruling bytes 5184 sha256 e03a257a062768fa069933d941096877a8bbee391dc0fa57148272a1a081e496
fences found: 3
fence item2: 460 bytes sha256 35268b45c96a8ba287a83b08b85f97a3bc589f5ec204b601385b04216ca45d08 lastbyte 10
fence old: 72 bytes sha256 27d59fe05788136fd3a02782806ba4027d37b0a5ea04c0c047355a5867fafd33 lastbyte 10
fence new: 554 bytes sha256 925e11a8e7a443890e4534e90985af38c59e4240aaa29651e09cb7f3e096ea1e lastbyte 10
ADR-037 at P 25160 4c275f4f13eea328ee685f43e1ca0691807ddc84f74b571d9ec7af2ad920161c; at W 25621 4c9721e692ad9c7daf07bf2786abb39b6f076d4ffb8bdcb42222f034ba368e54; P ends LF: true
PASS ADR-037 at W == ADR-037 at P + one empty line + item 2 fence
KL at P 281268 24c28b1ada2caa958d430244fc3621b0ee767a224161e67d5dfe71f43fd3052a; at W 281750 4c453cf2695ac3dde09930dced4d36ed614a652ad3d7ef817d2e61297519eb1c
occurrences of Old fence (with its LF) in KL at P: 1
occurrences of Old fence (without LF) in KL at P: 1
PASS KL at P has the Old fence exactly once
PASS KL at W == KL at P with Old replaced once by New
prefix before Old on its line: "    <!-- The advisor's wording under the human's delegation ..."
PASS manifest ADR result sha = W
PASS manifest KL result sha = W
PASS manifest append = "\n"+fence
  append sha matches "\n"+fence: true; matches fence alone: false
PASS manifest old/new = fences (no LF variants allowed)
PASS ref words2.patch == git diff P..W
ALL PASS
rc=0
```

The fences are taken from adv-12-04.md (the bytes and sha256 match SIZES.txt), each with its final LF. Both files match byte for byte.
- ADR-037 at W = ADR-037 at P + "\n" + the item 2 fence.
- KNOWN-LIMITATIONS.md at W = the file at P, with the Old fence (found exactly once) replaced by the New fence.
- The ref patch equals the live `git diff` P..W.

## 2. The two additions, clause by clause, against the code at W

The words are the advisor's, not the human's. The ADR note is red-line text, so no words are proposed here.

**ADR-037, Note 2026-12-12, item 7**
- (a) "Where the registration fails": true. `run_exclusive` (publish.rs) calls `RunningPublishes::try_insert(key, cancel)` first and returns `None` when the key is held.
- (b) "registers nothing": true. `try_insert` returns `false` without inserting, the fresh `CancelToken` is dropped, and the running token is untouched (`a_second_export_of_a_running_dataset_runs_nothing_and_leaves_the_running_token` asserts `registered == 1` and that the key reaches the first token).
- (c) "answers `ExportOutcome::ExportRunning`": true. In `run_export`, the arm `None => Ok(ExportOutcome::ExportRunning)` handles it.
- (d) "on an ended page as on a live one": true. `page_current` is called only inside the body that `run_exclusive` runs, and that body is never entered.
- (e) "makes no comparison": true, for the same reason. The comparison `!page_current()` is the body's first statement.
- (f) "writes no session-log line": true.
  - `log("info", PAGE_ENDED_BEFORE_PICKER_LINE)` is only inside the body.
  - `binding_publish_export` and `binding_publish_export_e2e_destination` (commands.rs) write nothing on return.
  - The page's `publishExport` (client.ts) records only to the console recorder (`recordNamed`).
- (g) "does none of the export's work": true. `export_with_progress` (the taken-name check, pin, grant, audit, write and destination) is inside the unentered body. `export_inputs` and the picker run before registration in every export. Item 2's third point places "its work" after the comparison, so they are not counted.
- (h) "Item 2's third and fourth points are read with this": true as a reading rule. The third bullet is "registers its token and then … compares" and the fourth is "writes one session-log line". These are the two points the case qualifies.
- (i) "The page's Export section starts no such export": true.
  - The only product caller of `publishExport` is `handleExportClick` in PublishPanel.tsx. The e2e hook is a dev-only seam, not the section.
  - There is one `PublishPanel` per admitted dataset (App.tsx, `key={`publish-${admitted.dataset}`}`).
  - Inspector tabs and the section toggle hide the panel with `hidden`; they do not unmount it (StudioLayout.tsx), and the Export disclosure keeps its state in `PublishPanel`.
  - Handles are minted per open with `getrandom` (`mint_hex_id`, protocol/skp handles.rs). So a later open, or a new page, has a different `prepare_cancel_key`.
- (j) "its button is off from the click until that export has answered": true.
  - `handleExportClick` calls `runExport` synchronously, and the first statement of `runExport` is `setState(EXPORTING_START)`.
  - In `PublishControls`, `busy = state.kind === "exporting"`, and the button has `disabled={busy || …}`.
  - The state leaves "exporting" only through `setState(nextStateFromExportOutcome(outcome, summary))`, after `await settled`.
  - `settleExportOutcome` turns a rejection into `refused` only once the invoke has settled.

**KNOWN-LIMITATIONS item 87, the comment's new sentences**
- K1a "One case writes no session-log line": true (see (f)).
- K1b "…answers `ExportOutcome::ExportRunning` before the comparison is reached (`run_exclusive` in frontends/shell/src-tauri/src/publish.rs)": true. The symbol exists at that path, and the order is as in (a) to (e).
- K1c "and nothing is written": true. No destination, audit record, grant or log line is written (see (g); the R11 test asserts `!dest.exists()` and a grant count of 0).
- K2a "The Export section starts no such export": true (see (i)).
- K2b "its button is off from the click until that export has answered (`busy` in frontends/shell/src/publish/PublishPanel.tsx)": true (see (j)). `busy` is in that file, in `PublishControls`.
- K3 "ADR-037's Note 2026-12-12, item 7, says the same": true. Item 7 exists at W and says the same.

Count: 16 clauses, 16 true, 0 untrue, 0 cannot say. Neither addition holds a path-colon-digit cite or a quotation.

## 3. The carry of ADV-2026-12-12-04 item 7: does not hold as worded

- **Condition 1 (numstat names the two files alone):** holds (r-02).
- **Condition 2 (no test or e2e source reads either file):** does not hold.
  - readers-search.txt searched only by name. One product test reads ADR-037 through its folder: frontends/shell/src/docs/adrIndex.test.ts, describe "the real docs/adr". It calls `readAdrStatuses(ADR_DIR)` (frontends/shell/scripts/adrIndex.mjs), which reads every `ADR-NNN-*.md`, ADR-037 included, for its H1 and its one Status line.
  - Read in the code, its result cannot change. r-06/r-07 show the same H1 at P and W, one Status line (line 3) at both, and an appended line that matches neither `STATUS_LINE_RE` nor `LABEL_LINE_RE`. That is a reading, not a run. By item 7's own rule, the shell vitest suite runs again at the final head. The tester runs in D:/wt/g3, whose HEAD is W, so its vitest run may already be at W; I cannot say from my reads.

**The commands** (run in D:/wt-data/g3-nr3-1212/rv; outputs below, with each `path:N:` prefix rewritten as `path (line N) |` so that no path is followed by a colon and a digit — r-09):
- **r-03:** `for pat in 'KNOWN-LIMITATIONS' 'KNOWN_LIMITATIONS' 'ADR-037' 'ADR_037' 'main-window-page-lifecycle' 'kernel-held-opens'; do git -C D:/wt/g3 grep -n -I -F -e "$pat" $W -- '*.test.ts' '*.test.tsx' '*.test.mjs' '*.test.js' '*.spec.ts' '*.spec.mjs' 'frontends/shell/e2e/*' '*/tests/*.rs' '*/tests/**/*.rs' '*.rs' 'renderer/bundle-viewer/**/*.test.*' 'scripts/**/*.test.*' | cut -c1-230; done`
- **r-04:** the same `git grep` at W for `docs/adr`, `'adr'`, `"adr"`, `LIMITATIONS`, `git ls-files` and `ls-files`.
  - Paths: frontends/**/*.test.ts(x), frontends/shell/e2e/*.mjs, renderer/**/*.test.ts and *.mjs, and */tests/*.rs, plus the Rust sources of kernel, engine, protocol, renderer and src-tauri, excluding *.md.
  - Comment lines are filtered out.
  - Then `git grep -l -E 'KNOWN-LIMITATIONS\.md|ADR-037-main-window'` over scripts/**.
- **r-05:** `git grep -E` at W for `include_str!(… .md`, `readFileSync(… .md`, `read_to_string(… .md`, `readdirSync(REPO_ROOT|repoRoot)` and `join(REPO_ROOT|repoRoot, "docs"`, over the same product and e2e paths.

**The readers found, by kind:**
- **Product test, reads ADR-037:** frontends/shell/src/docs/adrIndex.test.ts ("the real docs/adr"), in the shell vitest suite. This is the finding.
- **e2e folder, not a reader:** frontends/shell/e2e/citationIntegrity.test.mjs (`resolveAdrFile`). It reads an ADR only when a file it scans (e2e/residency*.mjs, src/instrument/*.ts) cites that ADR near a quote. A grep at W of those files for ADR-037 or KNOWN-LIMITATIONS gives rc 1. It is a citation check (`npm run test:citation-integrity`).
- **Not readers (comments and an error string):** the hits in engine dataset.rs and watch.rs, in commands.rs, lib.rs and page.rs, in e2e source-changed.mjs and e2e README.md, and renderer notice.mjs.
- **Not a reader:** renderer/bundle-viewer/portedNotices.mjs (`listTrackedFiles`). Its `SCANNED_EXTENSIONS` has no `.md`.
- **Document checks (Governance; the ruling reads these from the push runs):**
  - scripts/plan/rotate-plan-summaries.mjs reads `HEAD:KNOWN-LIMITATIONS.md`.
  - scripts/plan/rotate-plan-summaries.test.mjs uses a fixture KNOWN-LIMITATIONS.md.
  - scripts/plan/verify-cites.test.mjs uses fixture targets.
  - scripts/plan/moved-map.mjs holds the name in a list.
  - frontends/shell/scripts/adrIndex.mjs, when run as the index check against docs/README.md.

r-09 (the rewritten outputs of r-03, r-04 and r-05):
```
== r-03: git grep at W, by name or path, in test and e2e sources (rc per pattern) ==
--- pattern: KNOWN-LIMITATIONS
engine/src/dataset.rs (line 1238) | /// Its stated limit, which travels with it into KNOWN-LIMITATIONS (boundary 2, verbatim): *"A
engine/src/watch.rs (line 156) |     /// residual (a `char` whose uppercase form is not 1:1) is named in KNOWN-LIMITATIONS (§7).
frontends/shell/e2e/README.md (line 223) | **`source-changed.mjs`'s routes, and the change each makes.** Every route opens a copy of the 100k fixture through a directory junction (`e2e/out/source-ch
frontends/shell/e2e/source-changed.mjs (line 36) | // same bytes, mtime 120 s later), a change the advisory watcher cannot see (KNOWN-LIMITATIONS item 26).
frontends/shell/e2e/source-changed.mjs (line 269) | // repointed after admission (KNOWN-LIMITATIONS item 26: caught at the next query's pre-check or a stream's post-check). Two copies of
frontends/shell/e2e/source-changed.mjs (line 310) |     throw new Error(`${label}: the junction route is established on Windows only (the file-watching boundary, engine/src/watch.rs; KNOWN-LIMITATIO
scripts/plan/rotate-plan-summaries.test.mjs (line 74) | // RECORDED MUTATION (MR14) at e11f7275a4c0 (S2): --dry-run stages the move -> fails by name, and only this one: `rotate-plan-summaries: --dry
scripts/plan/rotate-plan-summaries.test.mjs (line 293) | test('rotate-plan-summaries: --dry-run writes nothing and lists one obligation row per candidate with its markers in both segments and the PL
scripts/plan/rotate-plan-summaries.test.mjs (line 295) |   const a = `Landed. Still waiting on n-in-progress until the next run; n-ready is owed (entries 3 and 7, KNOWN-LIMITATIONS items 2 and 5). $
scripts/plan/rotate-plan-summaries.test.mjs (line 299) |     'KNOWN-LIMITATIONS.md': '# Known limitations\n\n1. **First** text\n\n2. **Second** text\n',
scripts/plan/verify-cites.test.mjs (line 798) |   const K40 = 'KNOWN-LIMITATIONS-ITEM-40-SOURCE-COMMENT-PREREGISTRATION.md';
scripts/plan/verify-cites.test.mjs (line 799) |   const K41 = 'KNOWN-LIMITATIONS-ITEM-41-SOURCE-COMMENT-PREREGISTRATION.md';
scripts/plan/verify-cites.test.mjs (line 801) |   const k40 = pinnedCitesAt(`governance/forms/root/${K40}`).filter((c) => c.pathRaw === 'KNOWN-LIMITATIONS.md');
scripts/plan/verify-cites.test.mjs (line 802) |   const k41 = pinnedCitesAt(`governance/forms/root/${K41}`).filter((c) => c.pathRaw === 'KNOWN-LIMITATIONS.md');
scripts/plan/verify-cites.test.mjs (line 804) |   const targets = Object.fromEntries([...exp.map((c) => [`frontends/shell/${c.pathRaw}`, '']), ['KNOWN-LIMITATIONS.md', '']]);
scripts/plan/verify-cites.test.mjs (line 819) |   const O = 'KNOWN-LIMITATIONS-OWED-ROWS-PREREGISTRATION.md';
rc=0
--- pattern: KNOWN_LIMITATIONS
rc=1
--- pattern: ADR-037
frontends/shell/e2e/README.md (line 836) | **What it proves not.** The native folder picker: every save here is supplied its folder by the hook, so only the operator's Part (the form's section 9, OP
frontends/shell/src-tauri/src/commands.rs (line 20) | //! page's opens, all in `page.rs`: ADR-037) — docs/02's
frontends/shell/src-tauri/src/commands.rs (line 68) | /// **The page gate (ADR-037 section 5).** The open first awaits `Pages::admit`, on the async
frontends/shell/src-tauri/src/commands.rs (line 125) | /// The kernel's answer, as `SkpHost::cancel` gives it, except for one case (`Pages::cancel`, ADR-037
frontends/shell/src-tauri/src/commands.rs (line 232) | /// `open_dataset` does (ADR-037).
frontends/shell/src-tauri/src/lib.rs (line 15) | //! bookkeeping (ADR-037, `page.rs`): the page-load hook below ends a replaced page's opens through
frontends/shell/src-tauri/src/lib.rs (line 190) | /// The `Started` arm's work (ADR-037; `page.rs`), for the main window's `Started`: it gathers the
frontends/shell/src-tauri/src/lib.rs (line 247) |         // **The `Started` arm (ADR-037, `page.rs`).** At a `Started` of the main window the page has
frontends/shell/src-tauri/src/lib.rs (line 552) |             // ADR-037: the main window's page bookkeeping. Managed here, with the state the
frontends/shell/src-tauri/src/page.rs (line 4) | //! The main window's page lifecycle, in the binding (ADR-037, `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md`).
frontends/shell/src-tauri/src/page.rs (line 17) | //! flight (ADR-037 section 2). A name the page closes itself leaves them ([`Pages::forget`]).
frontends/shell/src-tauri/src/page.rs (line 23) | //! every late close has finished (ADR-037 section 5). It lives here, in the binding, before the
frontends/shell/src-tauri/src/page.rs (line 222) |     /// The gate (ADR-037 section 5), for the new page's `open_dataset` and `open_project`. It enters
frontends/shell/src-tauri/src/page.rs (line 295) |     /// taking of the set (ADR-037 section 4). `opened` is the dataset name the open returned, if it
frontends/shell/src-tauri/src/page.rs (line 410) |     /// The `cancel` command (ADR-037 section 5; ADV-2026-11-26-16 item 1).
frontends/shell/src-tauri/src/page.rs (line 468) | /// The end of page `page`, on its own thread, in this order (ADR-037 section 3):
rc=0
--- pattern: ADR_037
rc=1
--- pattern: main-window-page-lifecycle
frontends/shell/src-tauri/src/page.rs (line 4) | //! The main window's page lifecycle, in the binding (ADR-037, `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md`).
rc=0
--- pattern: kernel-held-opens
frontends/shell/src-tauri/src/page.rs (line 4) | //! The main window's page lifecycle, in the binding (ADR-037, `docs/adr/ADR-037-main-window-page-lifecycle-and-kernel-held-opens.md`).
rc=0
=== end r-03-readers.txt
== r-04: indirect readers at W: directory or generic reads in test and e2e sources ==
--- pattern: docs/adr (product tests: frontends, kernel, engine, protocol, renderer; e2e)
frontends/shell/src/docs/adrIndex.test.ts (line 357) | describe("the real docs/adr", () => {
renderer/bundle-viewer/notice.mjs (line 415) |     'docs/adr/ADR-030-conveyed-artifact-notice-set.md). It lists what was actually',
rc=0
--- pattern: 'adr' (product tests: frontends, kernel, engine, protocol, renderer; e2e)
rc=1
--- pattern: "adr" (product tests: frontends, kernel, engine, protocol, renderer; e2e)
frontends/shell/e2e/citationIntegrity.test.mjs (line 194) |   const dir = join(REPO_ROOT, "docs", "adr");
rc=0
--- pattern: LIMITATIONS (product tests: frontends, kernel, engine, protocol, renderer; e2e)
frontends/shell/e2e/source-changed.mjs (line 310) |     throw new Error(`${label}: the junction route is established on Windows only (the file-watching boundary, engine/src/watch.rs; KNOWN-LIMITATIO
rc=0
--- pattern: git ls-files (product tests: frontends, kernel, engine, protocol, renderer; e2e)
rc=0
--- pattern: ls-files (product tests: frontends, kernel, engine, protocol, renderer; e2e)
renderer/bundle-viewer/portedNotices.mjs (line 296) |   const run = spawnSync('git', ['-C', repoRoot, '--git-dir=.git', '--work-tree=.', 'ls-files', '-z'], {
rc=0
--- scripts/plan tests naming either file, by file:
scripts/plan/moved-map.mjs
scripts/plan/rotate-plan-summaries.mjs
scripts/plan/rotate-plan-summaries.test.mjs
scripts/plan/verify-cites.test.mjs
rc=0
=== end r-04-indirect.txt
== r-05: generic markdown reads at W in product tests and e2e (include_str or read of a .md, readdir of the repo root or docs) ==
frontends/shell/e2e/citationIntegrity.test.mjs (line 188) |   const dir = join(REPO_ROOT, "docs");
frontends/shell/e2e/citationIntegrity.test.mjs (line 194) |   const dir = join(REPO_ROOT, "docs", "adr");
frontends/shell/scripts/adrIndex.mjs (line 37) | export const ADR_DIR = join(REPO_ROOT, "docs", "adr");
frontends/shell/scripts/adrIndex.mjs (line 38) | export const README_PATH = join(REPO_ROOT, "docs", "README.md");
rc=0
=== end r-05-generic.txt
```
The grep in r-09 for any remaining path-colon-digit form counted 0.

r-07 (output of r-06-adrindex-input.mjs; it runs no test):
```
P: lines 215; H1 "# ADR-037 — The main window's page lifecycle and the opens the kernel holds across a reload"; Status line numbers [3]
W: lines 217; H1 "# ADR-037 — The main window's page lifecycle and the opens the kernel holds across a reload"; Status line numbers [3]
appended line matches STATUS_LINE_RE: false; matches LABEL_LINE_RE: false; starts with "# ": false
rc=0
```

## 4. My finding 2 at 8312a597: answered, yes

- Item 7 names the case: a second export under a held key answers `ExportRunning` with no registration, comparison, line or work, on an ended page as on a live one.
- It qualifies Note 2's third and fourth points (my clauses 2(c) and 2(g)) by an explicit reading rule.
- Item 87's comment names the same case for S6. The item's own sentence stands, because the Export section cannot reach the case: the button is off until the export answers.
- Under §31 the case needs a page script, or a dev/suite seam, together with a picker accept inside the first export's run. Ordinary use cannot reach it, and the case is now recorded in the sentence's source comment.

## 5. The constitution, 8312a597..W

- **docs/09:** changes nothing. No code, command, capability, conf, CSP or dependency changes.
- **ADR-019:** changes nothing.
- **ADR-020:** changes nothing.
- **ADR-037:** changes by a pure append. The Note 2026-12-12 gains item 7, and nothing above it is edited (r-02). It states code that existed at 8312a597, and no behaviour changes.
- **The page's calls to the host:** change nothing. No source file is in the diff.

## 6. The posture sentence

At 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6, the security posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of their message of 2026-12-11, and in no other.

Reasons (paraphrase):
- 8312a597..W changes two documents and no code, so the posture at W is the posture at 8312a597, where my read said the same sentence.
- The words describe the second effect of item 2 of the approved ADV-2026-12-10-42: a second export of the same dataset, started while one runs, does nothing.

## 7. Findings

1. **The carry's second condition does not hold: a product test reads ADR-037.**
   - Place: frontends/shell/src/docs/adrIndex.test.ts, "the real docs/adr" (`readAdrStatuses(ADR_DIR)` in frontends/shell/scripts/adrIndex.mjs), and readers-search.txt, which searched by name only.
   - Class: Evidence.
   - Blocks: not this read; the words are true at W, and item 7 itself orders the remedy.
   - Before the merge: yes. Under ADV-2026-12-12-04 item 7, the shell vitest suite's result must be from a run at W, either the tester's run if its run facts show HEAD W, or a new run. The closing amendment must not record "no reader" as found. My reading (r-07) shows the inputs unchanged, but that is not a run.
   - Words only: no.

Observations (not findings):
- **O1.** The `busy` latch is per mount of `PublishPanel`. A remount needs a change of `admitted.dataset`, and a later open gets a fresh random handle, so a fresh key. No ordinary path starts a same-key export from the section.
- **O2.** No test pins "no comparison and no session-log line" on the `ExportRunning` path. The R11 test passes `|| true` and does not read its recording log's lines. Item 7 claims no test, and the behaviour is read in the code.
- **O3.** The architect's addendum at 8312a597 was not read; this read did not need it.

## End state

HEAD 4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6. ls-remote prints `4f1eb71ae3e0dd6b5bc45eed688ad6fb70ae06c6	refs/heads/cut/g3-export-of-a-new-local-folder`. Porcelain empty (r-08, 2026-12-12T03:07:30Z).

My files are in D:/wt-data/g3-nr3-1212/rv:
- r-01-bytes.mjs and r-02-bytes-out.txt;
- r-03-readers.txt, r-04-indirect.txt and r-05-generic.txt;
- r-06-adrindex-input.mjs and r-07-adrindex-out.txt;
- r-08-end.txt and r-09-outputs-delined.txt.

## Files read, with the part read

- **D:/wt-data/g3-nr3-1212/ref:**
  - Read whole: SIZES.txt, adv-12-04.md, words2.patch, words2-manifest.json, words2-worker-report.md and readers-search.txt.
  - read-8312a597-reviewer.md: the header lines, sections 1 to 2 head, section 3, and sections 5 to 8.
  - Not opened: adv-12-03.md and addendum-8312a597-architect.md.
- **D:/wt-data/g3-r11g-1211/ref:** human-2026-12-06.md and human-2026-12-11.md whole; adv-10-42-draft.md items 1 to 6.
- **D:/wt/g3 at W:**
  - **ADR-037:** from its line 193 to the end. Through the script, whole files at P and W.
  - **KNOWN-LIMITATIONS.md:** through the script (whole at P and W) and the patch hunk.
  - **publish.rs:** `ExportOutcome`; `PAGE_ENDED_BEFORE_PICKER_LINE` and `run_export`; `prepare_cancel_key`, `RunningPublishes` and `run_exclusive`; the R11 test.
  - **commands.rs:** `binding_publish_export` through `binding_publish_export_e2e_destination`'s body.
  - **PublishPanel.tsx:** lines 140 to 560, plus grep hits for `busy` and `disabled`.
  - **client.ts:** `publishExport`.
  - **App.tsx:** grep hits for PublishPanel and `section.export`, and `handleExportRunning`/`confirmOpen`.
  - **StudioLayout.tsx:** the Inspector region.
  - **handles.rs (protocol/skp v0):** grep for minting.
  - **adrIndex.mjs:** grep hits and `readAdrEntry`'s head.
  - **adrIndex.test.ts:** header and "the real docs/adr" block.
  - **citationIntegrity.test.mjs:** header and the resolution functions.
  - **portedNotices.mjs:** the extensions list and `listTrackedFiles`.
  - **Grep only (no read):** recorder.ts, lib.rs and page.rs.

## Paths needed and not given

None was needed beyond W's own files.

## Departures from the brief

1. Outputs containing git-grep `path:N:` prefixes are given in a rewritten form (`path (line N) |`), so that no path is followed by a colon and a digit. The raw files are r-03, r-04 and r-05.
2. I ran `mkdir -p` on my two existing data folders (a no-op) and `ls` on them to confirm they were empty. I also ran `wc -c` on the three named r11g ref files.

REPORT PATH: state/consults/gates/2026-12-12-g3-export-of-a-new-local-folder-narrow-read-of-the-two-additions-at-4f1eb71a-reviewer.md

No call was refused.
