# The docs lane (M8, F6 and G-N1's leads): the reviewer's gate at c1af4a90

*Filed by the custodian. The report of the reviewer's gate, the only gate, of PLAN node docs-m8-f6-and-g-n1-leads (node:docs-m8-f6-and-g-n1-leads@build-gate-reviewer), reading the branch cut/docs-m8-f6-and-g-n1-leads at c1af4a90036d6c98d6cf6b25d741517008c25a39 against main at bb9363df70d3123362af308edf4cfde3fd6a6a4a (draft PR 415), under the five-line form `governance/forms/frontends/DOCS-M8-F6-AND-G-N1-LEADS-PREREGISTRATION.md` as committed at bb9363df70d3123362af308edf4cfde3fd6a6a4a. By the facts script its first call was at 2026-12-14T20:14:11.003Z and its last at 2026-12-14T20:19:08.211Z; model claude-opus-5-5 only; calls: Bash 50, Read 2, SubagentHandback 1. 25 Bash calls started in the main checkout, the default starting folder; none named it in its command. Received before 2026-12-14T20:22:35Z. The report as handed back, 14235 bytes, sha256 55ba9c66309c1db5e703230bdaebb5e36bd2c03b59d29f1ce96ab23d9a573883.*

*Gate-log row 1126 (state/gate-log.json).*

---

DOCS M8 F6 AT c1af4a90036d6c98d6cf6b25d741517008c25a39, REVIEWER: PASS; texts byte-equal: 8 of 8; clauses untrue: 0; running lines changed: 0; 5 files, 21 lines; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 0, of which before the merge: 0; cut/docs-m8-f6-and-g-n1-leads @ c1af4a90036d6c98d6cf6b25d741517008c25a39

Verdict by AUTONOMY §22's three classes: Correctness: none. Evidence: none. Documentation: none. Nothing blocks.

Preflight (r-01-preflight.txt, exit 0): `rev-parse HEAD` printed H. `ls-remote` for refs/heads/cut/docs-m8-f6-and-g-n1-leads printed H. `status --porcelain` was empty. All three rc=0.

## 1. The texts, byte for byte
Script r-02-texts.mjs, output r-02-texts.out, exit 0, ends `TEXTS-OK`.
- The script extracted 14 four-backtick `text` fences from the form's section "The texts, verbatim, byte-copied by script": 2 sentences and 6 Old/New pairs.
- The UTC date of H, by `git log -1 --date=format-local:%F --format=%cd` with TZ=UTC, is 2026-12-14. `<piece>` = docs-m8-f6-and-g-n1-leads. No placeholder is left in either filled sentence.
- At B, each Old stands once and each New is absent. At H, each Old is gone and each New stands once. This holds for places 3, 4 and 7 and leads (i), (ii) and (iii).
- M8: one line begins `| M8 ` at B (line 904), and it ends `summary. |`. At H the filled sentence stands once, at the row's end, before the final ` |`.
- Item 8's comment: one line begins with the prefix at B (line 118). Its only `-->` is at its end. At H the filled sentence stands once, before ` -->`.
- All five files are LF-only at B. Each file at H is byte-equal to the file at B rebuilt by script with exactly the form's changes.
- Extra check, script r-03-sources.mjs, output r-03-sources.out, exit 0. Texts 1, 5-new, 7 and 8 stand byte for byte in ruling-14-12.md. Texts 2, 3, 4 and 6-old stand in architect-draft.md. Text 6-new is 6-old with "payload" changed to "summary" in both of its places. The architect's 7-new also stands in the ruling, as item 6 says.

## 2. Each clause against the code at H, by symbol
Scripts and reads: r-04-grep.out, r-05-read.out, r-06-helpers.mjs/.out (exit 0), r-07-partg-index.out, r-08-partg.out, r-09-exportview-grep.out, r-10-publishrs-grep.out, r-11-publishrs-read.out, r-12-query-panel.out, r-13-panel.out, r-14-open.out, r-15-open2.out.

**M8 (frontends/shell/MANUAL-WALKTHROUGH.md, row M8)**
- "the summary is read with the Export section open (Part G's G1 and G2)": **true**. In `PublishPanel` in PublishPanel.tsx, the effect calls `askRef.current()` when `expanded` is true. Walkthrough G1 says the host composes the summary when the section opens, and G2 reads it.
- "A filter is still not carried": **true**. `PublishScope::to_query` builds `filter: None` for the viewport arm. `ViewportQuery::all()` in engine/src/stream.rs has `filter: None`.
- "with a filter active the summary carries a filter sentence below its row-scope sentence (G8)": **true**.
  - `compose_summary` sets `filter_scope` from `filter_scope_sentence`.
  - `PublishControls` renders `publish-filter-scope-sentence` immediately after `publish-row-scope`.
  - The G8 row says the same.
- "Part G's G3 is now the Save picker step": **true**. Walkthrough G3 is the Save picker step, and it names `EXPORT_PICKER_TITLE`.
- "the outcome sentence is in G2": **true**. G2 holds the outcome sentence, which `PublishSummary.outcome_summary` carries.

**Place 3 (source-watch-idle.mjs, `newestSessionLog`)** r-06 compares the two function bodies line by line. Each is 25 lines, and exactly one line differs: the returned object's last field.
- "own helper but for its last field": **true**.
- "returns `sourceWatchLines`": **true**.
- "whose pattern matches every line that file's `sourceChangedLines` pattern does": **true**. The watch pattern's alternatives contain all three of the changed pattern's alternatives; the script checked this as a superset, and the probes agree.
- "and also `dataset_session_ended` and `coverage.lost`": **true**. The probes "skp://dataset_session_ended" and "coverage.lost" are matched by the watch pattern only.

**Place 4 (source-watch-idle.mjs, `waitForMountReady`)** r-06: the bodies differ only in the thrown template. `MOUNT_READY_TIMEOUT_MS` is 120_000 in both files.
- "but for its error message": **true**.
- "which here ends after the `last` value": **true**. Here the message ends `(last: ${JSON.stringify(last)}).`
- "leaves out that file's closing hint to rebuild the shell": **true**. source-changed.mjs adds a final sentence that ends "rebuild the shell."

**Place 7 (source-watch-idle.mjs, header comment)**
- "that file's own note in its S2 step": **true**. In source-changed.mjs the phrase stands once, at line 886. That is inside `runStep("S2-settle-and-precondition"`, which runs from line 864 to the S3 runStep at line 1033. The phrase is absent from the file's first 60 lines, so the Old's "top note" was untrue.
- The quoted words "`lib.mjs` carries every primitive it calls, byte-identical": **true**. They are a byte substring of that line, and the phrase occurs once in the file.

**Lead (i) (frontends/shell/e2e/README.md, export-view paragraph, against e2e/export-view.mjs)**
- "each of the two sentences is matched whole": **true**.
- "the row scope line against the pattern the suite holds for it": **true**. `ROW_SCOPE` is a regex anchored with `^` and `$`, and it is applied to every summary's `row_scope`.
- "the filter sentence against the literal the suite reads from `publish.rs`": **true**. `readFilterScopeSentence` reads `FILTER_SCOPE_SENTENCE` from src-tauri/src/publish.rs, and step EV4 compares with `===`.

**Lead (ii) (publish.rs, doc of `PublishScope::filter_scope_sentence`)**
- "The summary's `filter_scope`": **true**. `PublishSummary.filter_scope` is set from `filter_scope_sentence` in `compose_summary`, its only caller. `compose_summary` is reached from `summary` and from the export path.
- The unchanged clauses are also **true**:
  - the match arms, `ViewportBbox` with a filter, `WholeFile` with a filter, and otherwise `None`;
  - "one summary's two scope sentences come from one `PublishScope`": `compose_summary` takes both sentences from `inputs.scope`;
  - "`to_query` sends no filter under either scope", as under M8 above.
- No "payload" remains anywhere in publish.rs (r-11).

**Lead (iii) (KNOWN-LIMITATIONS.md item 8, the changed span)**
- "the summary, when one is shown, carries another sentence, marked [P6 placeholder]": **true**.
  - The `WholeFile` arm returns `WHOLE_FILE_FILTER_SENTENCE`, which begins with the `[P6 placeholder] ` mark.
  - `PublishControls` renders it only when `summary !== null`.
  - A summary can be refused under Whole dataset in ordinary use: `compose_summary` returns the error of `preflight_pinless`, as in walkthrough M10. A refused summary is shown as a `RefusalBlock` with no summary.
  - Under Whole dataset the page shows no echo of the sentence. The page's echo in r-13 is gated on `scope === "current"`.

**Item 8's comment sentence**
- "the Whole dataset sentence is now said of the summary when one is shown": **true**, as a description of this change.
- "because a refused summary shows none": **true**. In `PublishControls`, `summary` is null when `shown.status` is "refused".
- "The changed words are the advisor's (ADV-2026-12-14-12 item 6), not the human's": **true**, by the ruling's item 6 and r-03.

Clauses untrue: 0. Cannot say: 0. Nothing goes to the advisor.

## 3. No line that runs changed
Script r-16-running.mjs, output r-16-running.out, exit 0.
- There are 13 changed lines in .mjs and .rs files. 0 of them run.
- Each source-watch-idle.mjs hunk's minus side and plus side is a self-contained `//` line or a `/** ... */` block.
- Both publish.rs hunk sides are `///` lines only.
- source-watch-idle.mjs at H is 33734 bytes, with 0 bytes above 0x7F.
- `node --check` of source-watch-idle.mjs exits 0 (r-17-node-check.out).

## 4. The ceiling
r-18-numstat.out and r-18-sum.out, exit 0.
- `git diff --numstat B H` lists exactly the form's five files: KNOWN-LIMITATIONS.md 2/2, MANUAL-WALKTHROUGH.md 1/1, e2e/README.md 1/1, source-watch-idle.mjs 6/3 and publish.rs 2/2.
- That is 12 lines added and 9 removed, 21 in all, within the 40 ceiling.
- There is one commit, B..H, and H's parent is B.
- `git diff B H` is byte-equal to ref/round.diff: r-19-diff.txt, with `cmp` exit 0 in r-19-cmp.out.

## 5. Out of scope
None.
- source-watch-idle.mjs has hunks only at places 7, 3 and 4. Places 2, 5 and 6 are unchanged, at lines 105 and 282 and the rest (r-24 shows their current text).
- M8's first two cells and its third cell's present words are unchanged: r-02's rebuild is an append only.
- No Part G row changed, and no string the app shows changed. publish.rs changed only `///` lines.
- types.ts, export-view.mjs, source-changed.mjs and lib.mjs are untouched. Nothing outside the five files changed.

## 6. The checks owed
- **Cite check** (w-07-verify-cites.log): line 309 reads `verify:cites PASS — every rooted (in-tree) path:line reference across 5337 file(s) resolves. (307 loose reference(s) advised above.)` and line 310 reads `rc=0` (both verbatim). The worker's quoted line is the log's line 5, and the quote is byte-equal. That line names the walkthrough's line 914. At both B and H, line 914 is row M18, and the same advisory cite stands there at B. This piece changes only line 904 (M8), so **the quoted line does not name a line this piece changes**. The log's two other lines that name a scoped file are in other files' cites of KNOWN-LIMITATIONS.md, under wrong folder paths. Neither concerns this change. Evidence is in r-20 and r-21.
- **npm run verify** (w-08-verify.log): the log reports `Test Files  141 passed (141)` and `Tests  1763 passed (1763)` (verbatim), and its last line is `rc=0` (verbatim).
- **ASCII scan** (w-04-check.log): the log reads `ascii ok`, `node --check exit 0` and `CHECKS OK` (verbatim). My own scan in item 3 agrees.
- **Timing:** the logs' times are 19:27:55Z, 19:34:13Z and 19:37:07Z. All precede H's commit at 2026-12-14T19:37:17Z, so the checks ran on the working tree before the commit. My byte checks at H show that tree equals H's content in the five files.
- **CI** (`gh pr checks 415`, r-22-pr-checks.out, exit 0): every check passed, and each was reported twice, from runs 49374797xxx and 49375117xxx. The checks:
  - cargo fmt --check (workspace and src-tauri): pass
  - cfg boundary (PORTABILITY R2): pass
  - every commit is signed off: pass
  - no profile path in the range: pass
  - ported-notices: pass
  - tauri build (NSIS, build-only, no signing): pass
  - test · verify:plan · queue/site drift: pass
  - typecheck · build · vitest · cargo test: pass

  None is still running. No Governance or cite-check job appears in the list, so the cite check's exit code rests on the worker's foreground log alone. The merge request should cite w-07, not a CI run, for it. This is an observation, not a finding.

## 7. The worker's departures
r-23-departure.out. The call's exit was 1 only because its last `grep -c dummy` found no match, which is the expected result.
- `ls-remote origin 'refs/heads/cut/docs-m8f6*'` printed nothing, rc=0.
- No local branch matches cut/docs-m8f6*.
- H is contained only in cut/docs-m8-f6-and-g-n1-leads and in its remote counterpart. The worktree's branch is cut/docs-m8-f6-and-g-n1-leads.
- "dummy" appears in neither H's message nor the diff.

The placeholder branch name reached neither the remote nor H.

## 8. Posture
- (a) What docs/09 covers: **changes nothing**. No line that runs changed, and there is no command, no permission or audit code, and no capability.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**. No file of the data plane or of origin admission is in the diff.
- (c) What the page is allowed to call: **changes nothing**. No command was added or changed, since the only publish.rs lines changed are `///` docs, and no file under `capabilities/` is in the diff.

## 9. Findings
None.

## Files read
- D:/wt-data/docs-m8f6-g1-1214/ref: SIZES.txt, numstat.txt, form.md, ruling-14-12.md, worker-report.md and round.diff, read whole. architect-draft.md was read by script only (r-03).
- D:/wt-data/docs-m8f6-1214/w: w-04-check.log; w-07-verify-cites.log and w-08-verify.log, through grep, head and tail; the folder listing; the t/*.txt files, by sha256 only. All 14 match the hashes in the worker's report.
- D:/wt/docs-m8f6 at H:
  - frontends/shell/e2e/source-watch-idle.mjs, frontends/shell/e2e/source-changed.mjs and frontends/shell/e2e/export-view.mjs;
  - frontends/shell/MANUAL-WALKTHROUGH.md: Part G, lines 316 to 341, and line 914;
  - frontends/shell/src-tauri/src/publish.rs;
  - frontends/shell/src/publish/PublishPanel.tsx;
  - frontends/shell/src/App.tsx, lines 2740 to 2770;
  - engine/src/stream.rs (`ViewportQuery::all`);
  - grep over frontends/shell/src (types.ts and client.ts lines);
  - git objects at B and H.

## Paths needed and not given
None.

## Departures from this brief
1. The first line carries an appended `; cut/docs-m8-f6-and-g-n1-leads @ c1af4a90036d6c98d6cf6b25d741517008c25a39`. The reviewer definition's round-25 rule requires branch @ commit on the first line.
2. The harness saved one large tool output (the ruling, report and diff) to a tool-results .txt under <profile>'s .claude project folder, and I read it with Read. It is my own command's output: not a transcript, not under a temp folder, and not a background task's output.
3. `gh pr checks 415` was given `--repo`, derived from the worktree's origin URL. r-22-pr-checks.out holds the raw URLs, which include <owner>. This report shows them only as run ids.
4. I listed the worker's w folder (given) to find its file names.
5. r-24 read the unchanged comments of places 2, 5 and 6 for context only. I make no truth claim on them; the ruling holds them true by the draft.

My scripts and their output are in D:/wt-data/docs-m8f6-g1-1214/rv, r-01 to r-24. Nothing was overwritten, and no test, build or install was run.

REPORT PATH: state/consults/gates/2026-12-14-docs-m8-f6-and-g-n1-leads-build-reviewer.md

No call was refused.
