*Lead-data's revision-1 edits to its form draft for the v0.2 fix (ADV-2026-12-05-42, ADV-2026-12-06-16). Its dispatch is noted at 2026-12-06T03:39:32Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T03:45:59Z (date -u, the hold note), with the harness's two-space indent removed (26653 bytes, sha256 51085423721a15690f1b5063c60346e50ff569d7ed2e5b165ee61ca07edd99e5); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T03:39:27.827Z to 2026-12-06T03:44:39.499Z, the model claude-opus-5-5 only (29 records); tool_use items Read 10, Grep 28 as the script counts them over the records (the completion notice: 19 tool uses); the script marks 0 calls that read files of the main checkout (a path of the main checkout appears only in the report itself). No call refused. The custodian applied it by script to make `governance/forms/engine/V0-2-OPEN-PATH-HIVE-KEY-AND-FOOTER-COLUMN-FIX-FULL-PREREGISTRATION.md`. It is a draft, not a gate verdict.*

---

V0.2 FIX FORM REVISION 1: 26 EDITS; PLACEHOLDERS LEFT: `<RULE_00: the custodian's>`, `<D_FREE_MB_BEFORE>` (two places), `<the branch's tier-test ignore text, byte for byte>`, `<main's T-D timestamp>`, `<IGNORE_SOURCE>`, `<TIMESTAMP_SOURCE>`, plus the COPY-FENCE-ITEM-5 instruction (E14); OPEN: none

Reads: the four ref files and SIZES.txt only. I did not read the owner's index, because the brief limits me to those files. I could not check SIZES.txt's bytes or sha256 values because I have no hashing tool (only Read, Grep and Glob). Grep did confirm the draft has LF line ends. Every Old block and Anchor line below was checked by an anchored Grep and stands exactly once in ref/draft.md.

## The edits

**E1. REPLACE** (the draft's report line, the blank line after it, and the title)
Old:
````text
V0.2 FIX FORM: FILES AS-IS 10 OF 13; NEEDS PR 377: no; OPEN POINTS: O1 trace.rs counted as-is; O2 the local whole runs where the PR's CI already runs them; O3 the regression run (what the store variable moves and what it does not; fixtures read from the main checkout); O4 item 85's comments cite files and a commit that are not in the branch's tree; O5 the "saved on main before the fix" wording; O6 Governance CI on a release base; O7 placeholders for the kernel suite's bound and D: free space; O8 PR 377's refusal stays absent from the branch (the human's call)

# Fix of PR 381 carried onto release/v0.2: full preregistration (lead-data draft)
````
New:
````text
# Fix of PR 381 carried onto release/v0.2: full preregistration
````
Carries: brief item 1.

**E2. REPLACE**
Old:
````text
  - Node `v0-2-open-path-hive-key-and-footer-column-fix`: engine lane, kind (b), S1. The node is not yet on main.
````
New:
````text
  - Node `v0-2-open-path-hive-key-and-footer-column-fix`: engine lane, kind (b), S1. The node is placed on main before this form's commit (ADV-2026-12-06-16 item 4). If it gets another id, the id in item 85's added sentence follows it and the advisor is told (ADV-2026-12-05-42 item 5).
````
Carries: ADV-2026-12-06-16 item 4; ADV-2026-12-05-42 item 5 (the node id).

**E3. INSERT AFTER**
Anchor:
````text
  - None of the three rulings is filed on main yet. They are cited by ruling and item.
````
New:
````text
  - ADV-2026-12-05-42 items 1 to 13, which answer the draft's O1 to O8: `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-42-lead-datas-draft-of-the-form-for-the-fix-on-release-v0-2-it-may-be-committed-after-the-humans-part-with-the-changes-below-and-then-goes.md`.
  - ADV-2026-12-06-16, which holds ADV-2026-12-05-42 on the draft as filed and adds §0.5's lead (its item 3): `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-16-the-form-for-the-fix-on-release-v0-2-i-have-read-lead-datas-draft-as-filed-whole-and-adv-2026-12-05-42-stands-on-it.md`.
  - These two are the advisor's rulings under the human's delegation of 2026-11-13, not the human's words.
````
Carries: both rulings as authority. The paths come from SIZES.txt.

**E4. REPLACE**
Old:
````text
- **Committed before any code**, on main, after the advisor has read this draft (ADV-2026-12-05-32 item 2).
````
New:
````text
- **Committed before any code**, on main, after the advisor has read this draft (ADV-2026-12-05-32 item 2; ADV-2026-12-06-16 item 1), after the human's part and the node, with the custodian's figures filled and T-D's two placeholders copied (ADV-2026-12-05-42 items 8 and 12; ADV-2026-12-06-16 item 4). Then both form gates, whose amendment words go to the advisor before any commit. No code, build or run before both form gates close.
````
Carries: ADV-2026-12-05-42 item 12; ADV-2026-12-06-16 items 1 and 4.

**E5. INSERT AFTER** (the New's first line is blank)
Anchor:
````text
"As-is" means PR 381's hunk for the file applies on the branch with no change to its text.
````
New:
````text

Ten of the thirteen files are as-is, trace.rs among them (ADV-2026-12-05-42 item 2, O1). The shape stands (its item 1): the ten files as they are, lod.rs unchanged, T-D rebuilt on the branch's own `write_source`, T-REWRITE not carried, item 85 inserted whole, PR 377 and PR 378 not brought in.
````
Carries: ADV-2026-12-05-42 items 1 and 2.

**E6. REPLACE**
Old:
````text
  - Whether PR 377 goes into v0.2 is the human's (ADV-2026-12-05-32 item 11).
````
New:
````text
  - PR 377 is not carried (ADV-2026-12-05-42 item 9). The architect's form gate confirms from the branch's code that no product path calls the tier builder (§9). Whether PR 377 or another change of main goes into v0.2 stays the human's (ADV-2026-12-05-32 item 11; ADV-2026-12-05-42 item 13).
````
Carries: ADV-2026-12-05-42 items 9 and 13.

**E7. REPLACE**
Old:
````text
- R6, the app run, if the advisor finds §6.2 enough. No CI job runs the app's e2e suites.
- ADV-2026-12-05-32 item 8 asks for the engine's and kernel's whole suites "where the pull request's own CI does not run them". CI does run them on three systems (O2).
````
New:
````text
- R6, the app run, accepted on §6.2's five conditions (ADV-2026-12-05-42 item 4). No CI job runs the app's e2e suites.
- ADV-2026-12-05-32 item 8 asks for the engine's and kernel's whole suites "where the pull request's own CI does not run them". CI runs them on three systems. So R3e stays and R3k goes (ADV-2026-12-05-42 item 3, O2): the kernel's suite is not run on this machine if the pull request's Rust workspace run at the head is green on all three systems. If product-ci-rust.yml does not run for the pull request, R3k comes back with a bound the custodian proposes before the gates.
````
Carries: ADV-2026-12-05-42 items 3 and 4.

**E8. INSERT AFTER**
Anchor:
````text
- **No pass/fail or measured figure is claimed here.** Durations and space below are taken from filed reports and named as such.
````
New:
````text
- **A lead, not evidence of this form** (ADV-2026-12-06-16 item 3, which cites ADV-2026-12-06-05 item 5). The human's message before block (vi), `state/directives/2026-12-06-the-humans-message-before-block-vi-the-builds-and-fixtures-six-more-platform-runs-and-lab-leads.md`, item 3, gives a lab's fact: a file under a folder named `year=2024` was read with its own `year` value replaced by 2024. Its words, verbatim: "In DuckDB 2.0.1 (Python), a file under a folder named year=2024 was read with its own `year` value 1999 replaced by 2024." Nothing in this form rests on it.
````
Carries: ADV-2026-12-06-16 item 3. The quoted sentence is byte-copied from ref/human-before-vi.md, item 3, first bullet.

**E9. REPLACE**
Old:
````text
- **No new user-visible string.** KNOWN-LIMITATIONS item 85 is the advisor's words as main has them (ADV-2026-12-05-32 item 6; ADV-2026-12-05-33 item 2).
````
New:
````text
- **No new user-visible string.** KNOWN-LIMITATIONS item 85 is the advisor's words as main has them (ADV-2026-12-05-32 item 6; ADV-2026-12-05-33 item 2; ADV-2026-12-05-42 item 6). The one sentence added (ADV-2026-12-05-42 item 5) stands inside the item's second comment, which does not render.
````
Carries: ADV-2026-12-05-42 items 5 and 6.

**E10. INSERT AFTER**
Anchor:
````text
  - The 23 circles and the `id` column reproduce main's `identity_source(..., &[("id", 0)])` bytes through the branch's own `write_source`.
````
New:
````text
  - **The sources of T-D's two placeholders** (ADV-2026-12-05-42 item 8). Before the form's commit, the custodian's script copies into the text below the ignore text from the branch's own file, `<IGNORE_SOURCE>`, and the timestamp from main's T-D, `<TIMESTAMP_SOURCE>`. The worker copies from the form.
````
Carries: ADV-2026-12-05-42 item 8, second bullet.

**E11. REPLACE**
Old:
````text
  - **What goes in.** The nine lines of item 85 as main has them at 3debf439 (before PR 382), byte-copied below.
````
New:
````text
  - **What goes in.** The nine lines of item 85 as main has them at 3debf439 (before PR 382), byte-copied below. They are byte-equal to main's but for the advisor's one sentence at the end of the item's second comment, before its closing mark (ADV-2026-12-05-42 item 5; ADV-2026-12-06-16 item 2).
````
Carries: ADV-2026-12-05-42 item 5 (§2.4's wording).

**E12. REPLACE**
Old:
````text
  - O4 and O5 are open points on clauses kept as main has them.
````
New:
````text
  - The comments' cites stay as main has them, with the advisor's sentence added (ADV-2026-12-05-42 item 5, O4). The visible words stay as main has them, true of the branch (ADV-2026-12-05-42 item 6, O5).
````
Carries: ADV-2026-12-05-42 items 5 and 6.

**E13. REPLACE**
Old:
````text
The nine lines, byte-copied from KNOWN-LIMITATIONS.md at 3debf439, verbatim. The ninth line is blank.
````
New:
````text
The nine lines, byte-copied from KNOWN-LIMITATIONS.md at 3debf439, verbatim but for the advisor's sentence of ADV-2026-12-05-42 item 5, copied from that ruling's fence and added at the end of the second comment, before its closing mark. The ninth line is blank.
````
Carries: ADV-2026-12-05-42 item 5.

**E14. COPY-FENCE-ITEM-5** (the draft does not hold the sentence)
Place: the one line of ref/draft.md that begins with the text below (Grep finds it once) and ends with `(ADV-2026-12-03-24 item 3). -->`. That line's ` -->` is its only one.
````text
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-03-27 on lead-data's draft
````
Action: copy the one line inside ADV-2026-12-05-42 item 5's ````text fence, without its line end, from the ruling. It begins with one space. Insert it right after `(ADV-2026-12-03-24 item 3).` and right before the line's closing ` -->`. No other byte of the line changes.
Carries: ADV-2026-12-05-42 item 5; ADV-2026-12-06-16 item 2.

**E15. REPLACE**
Old:
````text
- The engine and kernel test targets compile at the head.
- The engine suite and the kernel suite are green on Windows.
````
New:
````text
- The engine's test targets compile at the head (R1). The kernel's compile in the pull request's Rust workspace run.
- The engine suite is green on Windows (R3e). The kernel suite is green in the pull request's Rust workspace run on windows-2022, ubuntu-24.04 and macos-latest.
````
Carries: ADV-2026-12-05-42 item 3.

**E16. INSERT AFTER**
Anchor:
````text
- §0.3's workflows run, and the others do not.
````
New:
````text
- Governance CI: one prediction for each step of governance-ci.yml, added to this section by an amendment after the architect's form gate has read each step against a release base (ADV-2026-12-05-42 item 7). None is made before that amendment.
````
Carries: ADV-2026-12-05-42 item 7.

**E17. REPLACE**
Old:
````text
- §6.2's preconditions fail.
````
New:
````text
- §6.2's conditions fail. Either the scratch folder does not hold what the architect's form gate names after the warm-up launch (the suite is not started, and the advisor is told at once), or the form gate finds that the difference in engine/tests/common/mod.rs changes what a run of the branch's tests writes in the main checkout's target (no test of the branch runs before the advisor rules).
- D: at or below 40,960 MB at a boundary of this piece's runs (ADV-2026-12-05-42 item 8).
````
Carries: ADV-2026-12-05-42 items 4 and 8.

**E18. REPLACE**
Old:
````text
| R1 | engine and kernel test build, `--no-run`, fresh target | 30 min | the engine's test build: cargo's "Finished ... 12m 58s" in `state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-worker-report.md` (R1). The kernel's share is an estimate |
````
New:
````text
| R1 | the engine's test build alone, `--no-run`, fresh target (ADV-2026-12-05-42 item 3) | 30 min | the engine's test build: cargo's "Finished ... 12m 58s" in `state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-build-worker-report.md` (R1) |
````
Carries: ADV-2026-12-05-42 item 3. The 30-minute bound is not changed.

**E19. DELETE**
Old:
````text
| R3k | the kernel suite, whole, at the head | `<R3K_BOUND>`, proposed 30 min (estimate) | no filed time for the whole kernel suite was read. That report's R3k row covers two files only (about 8 minutes) |
````
Carries: ADV-2026-12-05-42 item 3 (R3k goes, and its placeholder with it).

**E20. REPLACE**
Old:
````text
| R6 | `npm run e2e:regression`, once, at the head, on port 5180, with one warm-up launch allowed on a fresh target, while the human's app is closed; only if §6.2 is accepted | 45 min from the first launch | the same report: the debug build in the suite's launch ("12m 59s") and the run (about 7.5 minutes) |
````
New:
````text
| R6 | `npm run e2e:regression`, once, at the head, on port 5180, with one warm-up launch allowed on a fresh target and taken as §6.2's check, while the human's app is closed and never during a part; on §6.2's five conditions (ADV-2026-12-05-42 item 4) | 45 min from the first launch | the same report: the debug build in the suite's launch ("12m 59s") and the run (about 7.5 minutes) |
````
Carries: ADV-2026-12-05-42 item 4.

**E21. REPLACE**
Old:
````text
- The kernel's test build is an estimate: `<KERNEL_TEST_BUILD_MB>`.
- Required: `<D_FREE_MB_BEFORE>` minus the sum stays above 30720 MB at every boundary. The tester takes df before and after each run.
````
New:
````text
- Required: D: stays above 40,960 MB at every boundary of this piece's runs, not only above its floor (ADV-2026-12-05-42 item 8). `<D_FREE_MB_BEFORE>` minus the drops above, as they fall, stays above 40,960 MB. The tester takes df before and after each run.
````
Carries: ADV-2026-12-05-42 items 3 and 8.

**E22. REPLACE**
Old:
````text
  - The suite reads its fixtures by absolute path from the main checkout's target (`FIXTURE_100K` and the others in regression.mjs, under C:\dev\spatial-ide\target\fixtures\manual-walkthrough), read-only. They are whatever main's generator last wrote. This draft cannot say they match the branch's generator.
- **What could stand in, if §6.2 is not accepted:** no app run. R3e and R3k, plus the PR's own Product CI shell job, which runs typecheck, build, vitest and cargo test for the shell crate and starts no app.
````
New:
````text
  - The suite reads its fixtures by absolute path from the main checkout's target (`FIXTURE_100K` and the others in regression.mjs, under C:\dev\spatial-ide\target\fixtures\manual-walkthrough), read-only. They are whatever main's generator last wrote. By the advisor's read by git (ADV-2026-12-05-42, its preamble and item 4), the two generator files, engine/src/fixture.rs and kernel/tests/manual_walkthrough_fixtures.rs, are the same on the branch and on main, and engine/tests/common/mod.rs differs by 16 changed lines.
- **Accepted, on five conditions (ADV-2026-12-05-42 item 4).** The projects, the session history, the audit log and the tier cache follow `LOCALAPPDATA`, and that is the store ADV-2026-12-05-32 item 8 means. The session log does not follow it and is written where every e2e run on main writes it. That is accepted for this run.
  1. **The warm-up launch is the check.** The architect's form gate says what the app writes under the scratch folder at a bare start. If the scratch folder does not hold that after the warm-up launch, the suite is not started, and that goes to the advisor at once.
  2. **After the run** the tester lists the names under the scratch folder, and only there. Nobody lists or reads the app's own store.
  3. **The ports and the human's app.** Nothing listens on the CDP port or on 5180 before the run. The run is made while the human's app is closed, and never during a part.
  4. **The fixtures.** The architect's form gate says whether the difference in engine/tests/common/mod.rs changes what a run of the branch's tests writes in the main checkout's target. If it does, no test of the branch runs before the advisor rules.
  5. **The session-log note.** The suite's note that the session log was not evaluated (above) is taken as a note if the architect's form gate confirms from the branch's code that no assertion rests on it.
````
Carries: ADV-2026-12-05-42 item 4.

**E23. REPLACE**
Old:
````text
8. Any KNOWN-LIMITATIONS line other than the nine of §2.4, or any of them not byte-equal to main's at 3debf439.
````
New:
````text
8. Any KNOWN-LIMITATIONS line other than the nine of §2.4; any of them not byte-equal to main's at 3debf439 but for the advisor's sentence of ADV-2026-12-05-42 item 5; or that sentence not byte-equal to its fence in that ruling.
````
Carries: ADV-2026-12-05-42 item 5; ADV-2026-12-06-16 item 2.

**E24. REPLACE**
Old:
````text
13. The human's sitting folder read, built in or changed. An app started on the branch without §6.2 accepted, or while anything listens on the CDP port or on 5180.
````
New:
````text
13. The human's sitting folder read, built in or changed. An app started on the branch outside §6.2's five conditions: while anything listens on the CDP port or on 5180, while the human's app is open, during a part, or with the suite started after a warm-up that did not leave in the scratch folder what the architect's form gate names. The app's own store listed or read.
````
Carries: ADV-2026-12-05-42 item 4.

**E25. REPLACE**
Old:
````text
- **Architect:** the form gate, then the build gate. The form gate confirms R6's suite or names another, and says whether §6.2 meets ADV-2026-12-05-32 item 8. That last call is the advisor's to accept.
- **Reviewer:** R1 to R4 within their bounds, recording each named red, and M6 and M8 observed at the head.
- **Suites:** the PR's own CI (§0.3), read before the merge check. R6, if accepted, runs once at the head before the merge check.
````
New:
````text
- **Architect:** the form gate, then the build gate. The form gate (ADV-2026-12-05-42 items 4, 7 and 9):
  - confirms R6's suite or names another;
  - says what the app writes under the scratch folder at a bare start (§6.2, condition 1);
  - says whether the difference in engine/tests/common/mod.rs changes what a run of the branch's tests writes in the main checkout's target (§6.2, condition 4);
  - confirms from the branch's code whether any assertion rests on the suite's session-log note (§6.2, condition 5);
  - reads each step of governance-ci.yml against a release base, so that §5 gets one prediction per step by an amendment after the gate;
  - confirms from the branch's code that no product path calls the tier builder.
- **Reviewer:** R1, R2, R3e and R4 within their bounds, recording each named red, and M6 and M8 observed at the head. The build gate reads the pull request's Rust workspace run (product-ci-rust.yml) at the head by job, and gives the kernel's test counts from it (ADV-2026-12-05-42 item 3).
- **Suites:** the PR's own CI (§0.3), read before the merge check. R6 runs once at the head before the merge check, on §6.2's five conditions. A job that is red for a reason of the base, not of the piece, goes to the advisor with its log lines before it is started again. The advisor's check on CI is not waived: if CI cannot be green without a change to a workflow, that goes to the human (ADV-2026-12-05-42 item 7).
````
Carries: ADV-2026-12-05-42 items 3, 4, 7 and 9.

**E26. REPLACE**
Old:
````text
## Open points

- **O1.** FILES AS-IS counts trace.rs as as-is: its one-line change is byte-identical and applies one line earlier. Counted otherwise, it is 9 of 13. Turns on ADV-2026-12-05-32 item 5, first bullet.
- **O2.** product-ci-rust.yml on the branch has a `pull_request` trigger with engine/** and kernel/** and no branch filter, so CI runs both suites on three systems. ADV-2026-12-05-32 item 8 asks for them "where the pull request's own CI does not run them". The draft keeps R3e and R3k; whether R3k stays is the advisor's.
- **O3.** The regression run moves the store, the audit log and the tier cache by `LOCALAPPDATA` (the branch's app_dirs.rs, store.rs, session_history.rs and log.rs). It does not move the session log (main's e2e README) or, as far as read, the WebView2 profile. The env link through `tauri dev` is the Tauri CLI's. The suite reads main's checkout fixtures, and its session-log diagnostic reads "not evaluated". Whether this meets ADV-2026-12-05-32 item 8 is the advisor's.
- **O4.** Item 85's two comments cite the fix's form, consults and drafts, and commit a0bbab20. None is in the branch's tree, and a0bbab20 is not an ancestor of the branch. They are kept as main has them (ADV-2026-12-05-33 item 2), against the architect's 2026-11-26 read, draft D item 5 ("release text cites only what its own tree holds"). By reading verify-cites' token rule, they carry no path:line token.
- **O5.** "A project saved on `main` before the fix" and "A bundle exported on `main` before the fix" are kept. They are true, but a project saved or a bundle exported by the branch's own pre-fix build (the sitting's) behaves the same and is not named. The words are the advisor's (ADV-2026-12-05-32 item 6).
- **O6.** Governance CI runs on this pull request. Its verify:plan and verify:test-claims read origin/main (the architect's 2026-11-26 read, table rows 12 and 13). I cannot say how they fare on a release base.
- **O7.** `<R3K_BOUND>`, `<KERNEL_TEST_BUILD_MB>` and `<D_FREE_MB_BEFORE>` are placeholders. No filed figure was read for them.
- **O8.** T-REWRITE and PR 377's refusal are not carried. A rewritten source is refused on the branch by `column_index` with its own detail, and PR 377's case-collision fault stays. Whether PR 377 goes into v0.2 is the human's (ADV-2026-12-05-32 item 11).
````
New:
````text
## Open points (all answered)

- **O1.** trace.rs counts as it is, and the count is 10 of 13 (ADV-2026-12-05-42 item 2).
- **O2.** R3e stays and R3k goes. R1 builds the engine's tests alone, and the reviewer's build gate gives the kernel's test counts from the PR's Rust workspace run, read by job. R3k comes back, with a bound the custodian proposes before the gates, only if that workflow does not run for the pull request (ADV-2026-12-05-42 item 3).
- **O3.** The one run through the app is accepted, on the five conditions of §6.2 (ADV-2026-12-05-42 item 4).
- **O4.** The nine lines are main's at 3debf439, byte for byte, with the advisor's one sentence added at the end of the second comment (ADV-2026-12-05-42 item 5; §2.4, §8 item 8).
- **O5.** The visible words stay as main has them (ADV-2026-12-05-42 item 6). The lead about a project or a bundle made by an earlier build of the branch belongs to the docs-only piece that follows the sitting, not to this form.
- **O6.** The architect's form gate reads each step of governance-ci.yml against a release base, and §5 gets one prediction per step by an amendment after it. A job that is red for a reason of the base goes to the advisor with its log lines before it is started again. There is no waiver, and a change to a workflow goes to the human (ADV-2026-12-05-42 item 7).
- **O7.** The kernel's two placeholders fall away with R3k. The custodian fills §6.1's free-space figure at the commit, and D: stays above 40,960 MB at every boundary. The custodian's script copies T-D's two placeholders from the sources §2.3 names (ADV-2026-12-05-42 items 3 and 8).
- **O8.** PR 377 is not carried. The architect's form gate confirms from the branch's code that no product path calls the tier builder (ADV-2026-12-05-42 item 9).
````
Carries: brief item 12. Each O line is answered and names its ruling item. O7 does not spell out the free-space placeholder, so a fill-by-script cannot rewrite it.

**§7 ceilings:** no edit changes what code the piece may change. E14 adds text inside an existing line of KNOWN-LIMITATIONS.md, so the numstat line count and the file count stay the same. No recount and no edit.

**Header line on where I read (ADV-2026-12-05-42 item 10):** no edit, as the brief says. The custodian writes it.

## Placeholders that remain

- `<RULE_00: the custodian's>` (Header, Rule (00)): the custodian fills it.
- `<D_FREE_MB_BEFORE>`, in two places: §6.1 "Free before dispatch" (draft line unchanged) and E21's new "Required" line. The custodian fills it from the disk reading at the commit (ADV-2026-12-05-42 item 8).
- `<the branch's tier-test ignore text, byte for byte>` (T-D code, the cfg_attr line): the custodian's script fills it from the branch's own file named at `<IGNORE_SOURCE>`.
- `<main's T-D timestamp>` (T-D code, the IdentityDeclaration::new line): the custodian's script fills it from main's T-D named at `<TIMESTAMP_SOURCE>`.
- `<IGNORE_SOURCE>` and `<TIMESTAMP_SOURCE>` (E10): the custodian fills each with a path and a commit.
- COPY-FENCE-ITEM-5 (E14): an instruction, not text left in the form. The custodian's script copies the sentence from ADV-2026-12-05-42 item 5's fence.
- `<R3K_BOUND>` and `<KERNEL_TEST_BUILD_MB>` are gone (E19, E21, E26).

## Not carried without a decision (no edit given)

1. **The draft's lines 1 to 3**, the custodian's filing note that begins "*The lead-data's form draft for the v0.2 fix" and ends "It is a draft for the advisor, not a gate verdict.*", followed by a blank line and `---`. They are not my report line, and the brief names only that line and the title words. Whether the committed form keeps them is the custodian's call.
2. **The draft's closing lines**: the "REPORT PATH: state/drafts/2026-12-05-... No file was written, so there is no sha256: this message is the report." line and "No call was refused.", and with them the "## Files read" section. These are parts of my report, not of the form, and neither ruling speaks to them. Whether they stay is the custodian's call.
3. **The Header's "None of the three rulings is filed on main yet."** My five files do not say whether ADV-2026-12-05-32, -33 and -37 are filed on main by now. The custodian checks it at the commit.
4. **The Rust workspace run red, not absent.** ADV-2026-12-05-42 item 3 brings R3k back only if the workflow does not run. It does not say what follows if the run is red on a system. My edits treat that as any red CI under §9, with no local kernel run. Whether that reading holds is the advisor's.
5. **Naming the human's message (E8).** The brief says to name it "by its file name in ref/human-before-vi.md's header". That header holds a title and no file name, so I used the filed path from SIZES.txt line 4. If the title was meant, the custodian swaps it in.
6. **A note for the custodian, not a question.** That message's item 3 says nothing from a lab is copied into the repository. E8 quotes the filed message's own sentence, as ADV-2026-12-06-16 item 3 directs, not lab output.

REPORT PATH: state/drafts/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-form-revision-1-lead-data-edits.md. I wrote no file, so there is no sha256: this message is the report.

No call was refused.
