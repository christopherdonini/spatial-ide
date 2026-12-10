# known-limitations-item-85-open-path-hive-key: the gate at 9d570ea9, the reviewer (PASS WITH NOTES)

*The single gate under the five-line form (`governance/forms/root/KNOWN-LIMITATIONS-ITEM-85-OPEN-PATH-HIVE-KEY-PREREGISTRATION.md`), the reviewer alone, on pull request 378. Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. The reviewer was dispatched as logged at 2026-12-03T15:58:21Z, and its message was received before 2026-12-03T16:04:12Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T15:58:15.525Z to 2026-12-03T16:03:14.863Z, 64 on claude-opus-5-5; its calls: Bash 72, Read 6, SubagentHandback 1; 36 of its calls had the main checkout as their working folder, none naming it by path (the facts give counts only). Nothing is changed or masked. Below the rule, 16324 bytes, sha256 e6a0304b50999e454ca31fdc2444ec400153858e3f5f9666036a8ac7b9f28c25. Its words are the reviewer's; its two notes are observations, not findings, and no clause of the item goes to the advisor.*

---

VERDICT: PASS WITH NOTES — cut/known-limitations-item-85-open-path-hive-key @ 9d570ea9672c890d4ffe35678a6ddda28ac6508b. The inserted text matches the fence byte for byte, with the one replacement. All six changes are borne out. The filter sentence holds against build_sql at the tag and on main. Every path and test name in the comments is on main. The posture changes nothing. The four CI runs passed. No clause goes to the advisor; there are two notes.

HEADs checked before reading: D:/wt/kl85 is at 9d570ea9672c890d4ffe35678a6ddda28ac6508b, D:/wt/read-1203e at 6fd7886bbe00ab929e69180d203c37e9fabff1dc and D:/wt/read-v010 at b391e43622056324c56d35cc33065305140a8415. All three match the brief.

Verdict classes (AUTONOMY §22): Correctness, none. Evidence, none. Documentation, none that must be fixed. The two notes below are observations. Neither one is a clause that the reports or the code fail to bear out.

## 1. The text, by script

- **Script:** D:/wt-data/kl85-gate/check-text.mjs, 2627 bytes, sha256 79702e94b8d3bca0942885a26ff3e5267185c6b172c695b0c1f342c1bc9b0755.
- **What it does:**
  - takes the lines between the two lines of exactly four backticks in the filed ADV-2026-12-03-15;
  - replaces the one PART-3-PATH;
  - adds one blank line;
  - compares the result with the branch's KNOWN-LIMITATIONS.md, read by `git show` at the base and at the head.
- **The ruling file is the committed one:** its working-tree hash-object is 10f189eecdb8a85dab4708de3f918a0c4384b24a, the same as `git rev-parse HEAD:<path>` on main.
- **Output, verbatim:**
  - `fence: bytes=7243 lines=8 sha256=d0488ea2312bbb853c5d7ebe91602af0b39f01ba3383df178c8f1f2a970394ca PART-3-PATH count=1`
  - `expected (fence, one replacement, one blank line): bytes=7335 sha256=ff79b2763ef4b2d5d1c35527cad5559003c95498b2886e16e2bc11a7c055df4f`
  - `inserted span (by prefix/suffix): bytes=7335 sha256=ff79b2763ef4b2d5d1c35527cad5559003c95498b2886e16e2bc11a7c055df4f`
  - `head == base[0:at] + expected + base[at:] : true`
  - `inserted span equals expected: true`
  - `CRLF in fence: false; CRLF in inserted: false`
- **Result: equal.**
- **The diff:**
  - `git -C D:/wt/kl85 diff --numstat 6fd7886b HEAD` gives `9	0	KNOWN-LIMITATIONS.md`: one file, 9 inserted, 0 deleted.
  - One hunk (`@@ -227,8 +227,17 @@`), and `git diff --check` is clean.
  - The insertion sits after the "Found 2026-11-16" paragraph, its comment and the blank line that follows them, and before "## On main since v0.1.0". The heading moves to line 240 at the head.
  - The PR's file list (gh) is `KNOWN-LIMITATIONS.md +9 -0`.
- **The number 85:** at the head, the only item 85 is the new one. Main's file has one other `85`, a line cite `:85` inside an earlier comment (the ":85" in a kernel/src/publish/viewer_assets.rs reference). That is not an item number.

## 2. The six changes of ADV-2026-12-03-15 item 2, against the filed reports

Quotations below are byte-copied and marked verbatim. Everything else is paraphrase.

**(1) "Nothing says so" only of a file that still opens.** Borne out.
- Part 1 (…-probe-tester-report.md), PER FIXTURE:
  - T3, verbatim: "- Engine open: Err, kind IdentityUnusable, column "id", candidate_columns ["id"]."
  - T4, verbatim: "- Engine open: Err, kind Source."
  - T1, verbatim: "- Engine open: Ok. Resident names id, geometry, zone; types UInt64, Binary, Utf8. covering is_some=false."

**(2) Letter case: the one case run, others not tried.** Borne out.
- Part 1, WHAT DUCKDB BINDS, verbatim: "`zone=` and `ZONE=` behave the same."
- Part 1, T2, verbatim: "- Engine open: Ok, same names and types as T1; both projected reads give folder x5. Control is T1's."
- The fixture lists in part 1's main.rs (`("T2 kv-zone-upper", Shape::Zone, Some("kv-zone-upper/ZONE=folder"), "zone")`) and in part 2's part2.rs hold no other case variant.

**(3) The filter sentence, by the code and not tried.** Borne out.
- No report runs a filter. Every read in part 1's and part 2's code passes `ViewportQuery::all()`, e.g. verbatim `ds.stream_with_cancel(&ViewportQuery::all(), CancelToken::new())`.
- The "by the code" half is checked under item 3 below.

**(4) The three new "On main" sentences.** Borne out.
- **(i) A key that names no column adds one.** The report shows DuckDB's bind; the engine-open half rests on a test.
  - Part 2 (a), CC-6, verbatim: "Control, default read: count 4 against footer 3: id UBIGINT, geometry GEOMETRY, bbox STRUCT, year BIGINT appended. First five of year are `2024 | 2024 | 2024 | 2024 | 2024`; the file has no such column."
  - The engine's open: engine/tests/covering_case_collision.rs, fn a_file_under_a_key_value_folder_opens_with_its_covering_kept, on main, verbatim `assert_eq!(resident_names(&ds), ["id", "geometry", "bbox", "year"]);`.
- **(ii) From the engine's reads and the code; the app was not run.**
  - Part 1, FOUR FAILURE CLASSES, verbatim: "NOT run: the kernel's open_under and the SKP wire".
  - Part 1, DEPARTURES, verbatim: "no app, port or dev server".
- **(iii) A fix is in work.**
  - governance/PLAN.yaml on main holds the node `open-path-hive-key-and-footer-column-alignment`. Its summary begins, verbatim: "QUESTIONS RULED 2026-12-03 by ADV-2026-12-03-18".

**(5) The covering's second half, "by the code".** Borne out.
- The "dropped" half, part 1, T5, verbatim: "- Engine open: Ok. Resident names id, geometry, bbox; types UInt64, Binary, Utf8. covering is_some=false."
- That the query was not run, verbatim: "- rows_over_true_extent was not run."
- The code on main:
  - engine/src/dataset.rs, field_path_exists returns PathWalk::Absent when the resident field is not a Struct and a segment follows;
  - judge_covering records CoveringFinding::Absent;
  - open_inner's covering block sets `covering` to None and stores `covering_unusable_reason`;
  - CoveringFinding::detail, verbatim: "the covering names `{}`, which the file's schema does not contain";
  - Dataset::no_covering_bbox_detail returns that reason, and build_sql's bbox branch uses it in EngineError::NoCoveringBbox.
- This is item 9's treatment, whose text on main says, verbatim: "A file whose `covering.bbox` names a column the file does not contain opens, and is refused the same way when the view is queried; the refusal names the missing column."
- The path it names, `bbox.xmin`, is one the file holds.

**(6) The comments name the wording as the advisor's.** Borne out by the text itself.
- First comment, verbatim: "The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-03-15".
- Second comment, verbatim: "The advisor's wording, as the comment above says."

## 3. The filter sentence against Dataset::build_sql

The item's sentence, verbatim: "A filter that names such a column is, by the code, applied to the folder's value and not to the file's; this has not been tried."

- **At the tag** (D:/wt/read-v010, engine/src/stream.rs, fn build_sql):
  - the statement is built as `format!("SELECT {projection} FROM read_parquet(?)")`;
  - `filter_clause` is `q.filter.as_ref().map(|f| format!("({})", f.sql_text()))`;
  - with a bbox, `open_where` puts the filter first in the WHERE clause, then `AND` and the bbox terms;
  - without a bbox, the `else if let Some(f) = &filter_clause` arm appends `" WHERE "` and the filter.
  - Nothing in build_sql sets hive_partitioning. CONFIGURE_SQL in engine/src/pool.rs at the tag is, verbatim, `"SET enable_geoparquet_conversion=false"`.
  - The filter can name such a column at the tag: AdmittedPredicate::admit in engine/src/predicate.rs checks names against `dataset.file_schema()`, which is the bound schema and so holds the column.
  - **Holds.**
- **On main** (D:/wt/read-1203e, same file and function): the same statement, the same filter composition and the same two arms. The only difference in the function is the NoCoveringBbox detail. **Holds.**
- That the WHERE clause's column reads the folder's value is DuckDB's bind of that name over the same `read_parquet(?)`. The probe showed that bind for the projection through this same statement on main (part 1, T1, verbatim: "stream_projected_with_cancel gives folder x5"). See note N1.

## 4. The comments' paths and test names on main

- **Script:** D:/wt-data/kl85-gate/check-paths.sh, 813 bytes, sha256 b93067ab31748657610ff201fc50fdba4e76ce4e04667ec80a10c91de14ca6f8. It takes every path-shaped token from the comment lines of the inserted text and runs `git ls-files --error-unmatch` on main and at the tag.
- **On main (git ls-files): all 17 present.**
  - Cargo.lock
  - engine/src/dataset.rs
  - engine/src/error.rs
  - engine/src/pool.rs
  - engine/src/stream.rs
  - engine/tests/covering_case_collision.rs
  - frontends/shell/src-tauri/src/publish.rs
  - frontends/shell/src/admission/formatRefusal.ts
  - kernel/src/lib.rs
  - kernel/src/publish/mod.rs
  - kernel/src/skp.rs
  - state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md
  - state/consults/…-probe-part-2-tester-report.md
  - state/consults/…-probe-part-3-tester-report.md
  - state/consults/…-probe-tester-report.md
  - state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-13-…-after-the-route-read.md
  - state/drafts/2026-12-03-open-path-hive-key-known-limitations-item-lead-data-draft.md
- **At the tag:** the 11 code files the first comment cites "at the v0.1.0 tag" are present there too.
- **Test name:** `a_file_under_a_key_value_folder_opens_with_its_covering_kept`. A grep for its `fn` finds it in engine/tests/covering_case_collision.rs on main, and nowhere else in the tree.
- **Symbols, by grep** (beyond the brief):
  - At the tag: open_inner, probe_schema, check_geometry_column and admit_identity in engine/src/dataset.rs; build_sql in engine/src/stream.rs; CONFIGURE_SQL in engine/src/pool.rs; IdentityUnusable in engine/src/error.rs; error_of in kernel/src/skp.rs; formatRefusal in frontends/shell/src/admission/formatRefusal.ts; style_attributes in frontends/shell/src-tauri/src/publish.rs.
  - On main: open_engine_stream (it calls `ds.stream_projected_with_cancel`), run_inner in kernel/src/publish/mod.rs (it calls `ds.stream_for_publish`), judge_covering, field_path_exists, CoveringFinding, no_covering_bbox_detail, open_under and Dataset::open_cancellable.
  - No `hive` setting at the tag, apart from the word "archive".
  - No `hive_partitioning` in engine/src or kernel/src on main.
  - duckdb and libduckdb-sys are 1.10505.0, and arrow is 58.4.0, in both Cargo.lock files.
  - The probe's commit 9770826330b7 is an ancestor of main.
  - The two refusal details at the tag match the quoted text: the format strings in admit_identity and check_geometry_column.

## 5. The posture (ADV-2026-11-29-06)

- **(a)** What docs/09 covers (read whole: posture, capability grants, threats, local listening sockets, predicate admission, telemetry): **changes nothing.** Only KNOWN-LIMITATIONS.md changes; no grant, socket, CSP or admission text or code is touched.
- **(b)** How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** No token, Origin or ticket code or text is touched.
- **(c)** What the page may call (the app's commands, and frontends/shell/src-tauri/capabilities/default.json, whose permissions are `core:default`, `opener:default`, `dialog:default`): **changes nothing.** No command, capability file or shell source is in the diff.

## 6. CI for 9d570ea9

- `gh run list`: every run is completed, all on head 9d570ea9672c890d4ffe35678a6ddda28ac6508b.
  - DCO sign-off: success
  - Ported notices: success
  - Exposure scan: success
  - Ported notices: success
- `gh pr checks 378`, all pass:
  - "every commit is signed off"
  - "no profile path in the range"
  - "ported-notices" (two runs)
- None is still running.
- Governance CI did not run, and that is expected: KNOWN-LIMITATIONS.md is outside its `pull_request` path filter in .github/workflows/governance-ci.yml. The inserted text has no `path:line` cite (grep, exit 1), so verify-cites has nothing of it to check.

## 7. Clauses not borne out

None. Every clause I checked is borne out by the filed reports, by the code at the tag and on main, or by the named test, within the scope it states.

## Clauses for the advisor

None.

## Notes (not findings; for the advisor's sight if it wants them)

- **N1.** The first comment's "Not covered" ends, verbatim: "a filter that names such a column was not run, and the sentence on it rests on build_sql alone". Strictly, the sentence rests on two things. build_sql puts the filter into the WHERE clause over `read_parquet(?)`. The probe showed (part 1, T1) that this same statement binds the name to the folder's value. I read "alone" as "not on a run", which is true. No new words needed.
- **N2.** The "On main" sentence on a key that names no column, verbatim "A folder named `<name>=<value>` whose name is none of the file's columns adds one", is shown only for a folder directly over the file (CC-6's `kv/year=2024`, part 2 (a), and the test). In context it reads as the file's folder, as the first paragraph's depth limit does. Not flagged.

## Every file read

Exit code 0 for every command below that read it.

Main (D:/wt/read-1203e):
- state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-15-known-limitations-item-85-worded-lead-datas-draft-with-six-changes.md (whole)
- state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-16-item-85-goes-by-a-pull-request-part-3-path-filled.md (whole)
- governance/forms/root/KNOWN-LIMITATIONS-ITEM-85-OPEN-PATH-HIVE-KEY-PREREGISTRATION.md (whole)
- state/drafts/2026-12-03-open-path-hive-key-known-limitations-item-lead-data-draft.md (whole; the tool saved the long output to a tool-results file, which I read whole)
- the three probe reports (whole)
- state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md (whole)
- docs/09_Security_and_Privacy.md (whole)
- frontends/shell/src-tauri/capabilities/default.json (whole)
- the heading lines of ADR-019 and ADR-020
- engine/src/stream.rs (build_sql)
- engine/src/dataset.rs (no_covering_bbox_detail, CoveringFinding, judge_covering, field_path_exists, the covering block of open_inner)
- engine/tests/covering_case_collision.rs (CC-5 tail to CC-9 head)
- governance/PLAN.yaml (the node by grep)
- Cargo.lock (by grep)
- kernel/src/lib.rs, kernel/src/publish/mod.rs and kernel/src/skp.rs (by grep and awk)
- .github/workflows/governance-ci.yml (header and triggers)

Tag (D:/wt/read-v010):
- engine/src/stream.rs (build_sql)
- engine/src/dataset.rs (the admit_identity and check_geometry_column refusals)
- engine/src/pool.rs (CONFIGURE_SQL)
- engine/src/predicate.rs (by grep)
- Cargo.lock, engine/src, kernel/src and frontends files (by grep)

Branch (D:/wt/kl85): KNOWN-LIMITATIONS.md at HEAD and at 6fd7886b, by `git show` (items 4, 9 and 59, and the inserted lines).

## Every command run

All exit 0 unless stated.
- `git rev-parse HEAD` in all three checkouts; `mkdir -p D:/wt-data/kl85-gate`
- `cat` of the rulings, the form, the draft, the reports, the architect's read, docs/09 and capabilities
- `git log --oneline -3`; `git diff --numstat`, `--stat` and `-U4` 6fd7886b HEAD
- the heredoc that wrote check-text.mjs; `node check-text.mjs …`
- `git hash-object` and `git rev-parse HEAD:<ruling>`
- `git show HEAD:KNOWN-LIMITATIONS.md | grep` for 85 and for the headings
- grep and awk over build_sql (both checkouts), read_parquet sites, predicate.rs, refusal strings, error_of, covering functions, symbols, hive, CONFIGURE_SQL, Cargo.lock and PLAN.yaml
- the heredoc that wrote check-paths.sh; `sh check-paths.sh`
- the grep for the test fn and the snake-case grep
- the grep for `path:line` cites (exit 1: none found)
- `ls` of .github/workflows; sed of governance-ci.yml
- `gh run list --branch cut/known-limitations-item-85-open-path-hive-key --json name,status,conclusion,headSha`; `gh pr checks 378`; `gh pr view 378 --json …`
- `git merge-base --is-ancestor 9770826 6fd7886b`; `git diff --check`; the hunk count; `git status --porcelain` in D:/wt/kl85 (empty)
- `stat` and `sha256sum` of the two scripts

Nothing was written in any checkout. No git writes, build, test or app.

REPORT PATH: state/consults/gates/2026-12-03-known-limitations-item-85-open-path-hive-key-gate-at-9d570ea9-reviewer.md
