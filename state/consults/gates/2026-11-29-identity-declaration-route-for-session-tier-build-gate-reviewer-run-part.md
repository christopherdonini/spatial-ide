Reviewed: the branch cut/identity-declaration-route-for-session-tier at 7fa66a68a811cc20e09bf3251d0cb34d422fc81e, with its checks that start no app run in D:/wt/idr (logs in D:/wt/idr-logs/rp-1129) and the form and the rulings at main 8fe5a0f2770d72fd261f13f4447204a857b86523 in the read checkout D:/wt/read-1129j, read only. This is the custodian's filing note, 2026-11-29: the reviewer's build gate, THE RUN PART (the form's Amendment 12 item 8 and Amendment 13 item 5), node:identity-declaration-route-for-session-tier@build-gate-reviewer-run-part; dispatched at 2026-11-29T18:59:47Z and received at 2026-11-29T19:39:33Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T18:59:22Z to 2026-11-29T19:38:32Z, 123 records on claude-opus-5-5; Bash 114, Read 26, SubagentHandback 1; the main checkout only as the shell's starting folder, in 57 calls, with no path in it. Its verdict, PASS WITH NOTES, takes a gate-log row (Amendment 15). The operating-system user name in the logs outside the repository stands as <user>, as handed back. Below the rule, the reviewer's report as handed back (saved by Write with the harness's indent removed; 14677 bytes, sha256 b5f8a9a47cc8ed39d2005e616661eab40c4455c439336ad13c1a7a20952a83ed), byte for byte.

---

RUN PART: identity route at 7fa66a68: PASS WITH NOTES; checks 1 red; findings 3
cut/identity-declaration-route-for-session-tier @ 7fa66a68a811cc20e09bf3251d0cb34d422fc81e (code read and run in D:/wt/idr; form, rulings and reports read in D:/wt/read-1129j at main 8fe5a0f2770d72fd261f13f4447204a857b86523)

Everything below is paraphrase unless it is marked verbatim. Line cites are into 7fa66a68.

## 0. Starting state
- `git rev-parse HEAD` in D:/wt/idr gave 7fa66a68a811cc20e09bf3251d0cb34d422fc81e, and `git status --porcelain` was empty. Both still held after the last run.
- Disk before each heavy command stayed above both floors. The lowest reading was C: 41507 MB and D: 58373 MB.
- Logs are D:/wt/idr-logs/rp-1129/rp-01 to rp-23, each with an .rc file where one was written. I wrote nothing else.

## 1. The correction (09dfe6b1..7fa66a68)
It is one commit, its parent is 09dfe6b1, and it changes 8 files: 20 lines added and 19 deleted. That matches Amendment 13 item 1.

- **Amendment 12 item 2 (ADV-2026-11-27-15 item 1): does what it says.**
  - The constant `DECLARE_IDENTITY_FIRST_LINE` (AdmissionPanel.tsx:372) and the quote in row AG2 (MANUAL-WALKTHROUGH.md:2114) each changed by the ruling's one span. Both now equal the ruling's D2 byte for byte.
  - The comment above the constants (:368-370) drops the whole-file entry and names ADV-2026-11-27-15 item 1. That sentence is true.
  - One leftover clause in that comment is now untrue: see D-1.
- **Amendment 12 item 3 (ruling item 2): does what it says.**
  - Row I8 (:602) changed by the one span alone. Its quote and the rest of the row are untouched.
  - The clauses hold against `admit_identity` (engine/src/dataset.rs:1961-2104):
    - a missing declared name is refused at :1998-2003, before any scan;
    - a type that is not an integer is refused at :2028, before the scan;
    - an integer column reaches the one scan at :2063-2074, and a negative value or a repeat is refused after it (:2076-2098);
    - CRS admission runs first (`crs::admit` at :418, `admit_identity` at :565).
- **Amendment 12 item 4: does what it says.**
  - KNOWN-LIMITATIONS.md:71 equals ruling item 3's New text.
  - In IdentityDeclarationForm.tsx, the architect's three D-b spans are at :49, :59 and :62. `open_inner` became `admit_identity`, which is where those checks sit (dataset.rs:1984-2028).
  - D-d is at :58 in the ruling's words, with the lines not broken anew. Its clause is true: `candidate_identity_columns` drops a name holding a comma (identity.rs:313). `admit_identity` refuses nothing for a comma, and `not_addressable` (addressability.rs:86-97) tests only U+0000 and the exported name. So a comma name can still be declared by typing it.
- **Amendment 12 item 5, the gates' own words: each applied.**
  - My D-a: AG1, :2113.
  - My D-b: AG4, :2116 (see D-2).
  - My D-c: types.ts:147 and SKP-V0.md:101. It is true: identity.rs:311 and :313, and §8's entry at SKP-V0.md:1185 names both left-out kinds.
  - My D-e: AdmissionPanel.tsx:290. It is true: the guard at :291 tests only the path and the offer.
  - My D-f: identity.rs:408 and :434. These are comment lines. They record the M-W1 and M-W2 observations from my read part at 09dfe6b1, and the code they cover has not changed since.
  - My D-h: SKP-V0.md:1183 and mod.rs:141. It is true:
    - the fixture message in v0-error-identity_ordinal_partitioned_unsupported.json equals the `Display` arm at engine/src/error.rs:391-397, with the detail put in;
    - error.rs's diff in the piece is doc lines only (e9bd2483...7fa66a68).
  - My D-j: identity.rs:323. ADR-016's Decision item 4 is its §4 (ADR-016:70).
  - The architect's D-a: AdmissionPanel.tsx:181.
- **Anything else changed: no.** No line in the diff falls outside the items above. The commit message says that no code line changes. In fact one string literal, a ruled string, changed. That is a record note only.

## 2. The checks that start no app
Each ran from D:/wt/idr at 7fa66a68. Every heavy command ran in its own shared hold, and no hold returned a code from 96 to 99.

| # | Command | rc | Summary |
|---|---|---|---|
| rp-01 | `cargo test --locked -p spatial-kernel --test skp_admission_remediation` | 0 | verbatim: "test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.34s" |
| rp-02 | `cargo test --locked -p spatial-kernel -p spatial-skp --no-fail-fast` | 0 | 68 result lines; summed by awk: 588 passed, 0 failed, 48 ignored |
| rp-10 | `cargo test --locked -p spatial-skp --test conformance -- --nocapture` | 0 | verbatim: "pass=82 deferred_to_host=15 diverged=0"; "test result: ok. 1 passed; 0 failed" |
| rp-23 | `cargo test --locked -p spatial-engine --lib identity::` (identity.rs changed) | 0 | verbatim: "test result: ok. 7 passed; 0 failed; 0 ignored; 0 measured; 207 filtered out"; W-1 and W-2 ok |
| rp-18 | `cargo fmt --all -- --check --color never` | 0 | empty output |
| rp-19 | `cargo fmt --manifest-path frontends/shell/src-tauri/Cargo.toml -- --check --color never` | 0 | empty output |
| rp-20 | `cargo clippy --workspace --locked --all-targets` (the build worker's form; the form names no clippy command and CI has none) | 0 | 0 errors and 19 warning lines. None is in a line this piece changed. The one in a Scope file, kernel/src/skp.rs:277 (type_complexity), is blamed to d400a475f of 2026-08-09. |
| rp-21 | `npm run verify` in frontends/shell (it includes the typecheck, the build and `vitest run`) | 0 | verbatim: "Test Files  132 passed (132)" and "Tests  1683 passed (1683)"; residency-trace "== 76 passed, 0 failed ==", "== 30 passed, 0 failed =="; then 5/5 and 7/7 node tests. No `npm ci` was run (no write to node_modules). The lockfiles are unchanged by the correction, and the worker's `npm ci` at this head is in its report. |
| rp-22 | `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"` (governance-ci.yml:150) | 0 | verbatim: "ℹ tests 623", "ℹ pass 623", "ℹ fail 0" |
| rp-16 | `node scripts/plan/verify-cites.mjs` | 0 | verbatim: "verify:cites PASS — every rooted (in-tree) path:line reference across 3744 file(s) resolves. (221 loose reference(s) advised above.)" |
| rp-17 | `node scripts/plan/verify-quotes.mjs` | 0 | verbatim: "verify:quotes PASS — 159 checked, 128 verified, 30 baselined, 1 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 944 ruling cites resolved, 0 ruling-cite errors." |
| rp-15 | `node scripts/plan/verify-test-claims.mjs` | 0 | verbatim: "verify:test-claims PASS — all 901 claimed test(s) across 293 file(s) exist or are planned, superseded or withdrawn (17 planned, 16 superseded, 17 withdrawn, advisory)." |
| rp-12 | `node scripts/plan/verify.mjs` | 0 | verbatim: "verify:plan PASS — D:\wt\idr\governance\PLAN.yaml agrees with the repository." |
| rp-13, rp-14 | `queue.mjs --check`, `site.mjs --check` | 0, 0 | current |
| rp-11 | `node scripts/plan/verify-mutation.mjs --base e9bd248359fc9276f7fb94a3108b319ada561120 --head 7fa66a68a811cc20e09bf3251d0cb34d422fc81e` | **1** | verbatim: "verify:mutation FAIL — 3 of 13 new test(s) have no recorded mutation naming them." |

- rp-03 to rp-09 are a first pass of the same node scripts. Their exit codes went to a task output file I may not read, so rp-11 to rp-17 re-ran them with .rc files. The summary lines are the same.
- Each script ran as it stands in the tree at 7fa66a68. verify-mutation.mjs there is blob 5053612d0358, last changed in commit 7d24ed155a120556d6e726eea68237409270d975.
- The worker's run (38 of 111) took base 0bcf5434. Against the recorded base e9bd2483 (Amendment 7) there are 3 of 13. The worker's 35 others came onto main before e9bd2483.
- This run checks the record only. It is not an observation of any mutation.

**ADV-2026-11-27-15 item 6, test by test:**
- **frontends/shell/src/admission/candidateColumns.test.ts:17 is this piece's to record, with no mutation owed.**
  - Its title changed in this piece, a class 9 file under Amendment 5. The rest of the test did not: `expect(splitCandidateColumns("")).toEqual([])` stands as at e9bd2483.
  - The tool reads a renamed title as a new test, but the rename makes no new claim.
  - The closing amendment should say so.
- **frontends/shell/src/App.lateResult.test.tsx:877 is not this piece's.**
  - It came in only by the merge of PR A (Amendment 10 item 2, patch-id equal), from commits deda98ff and d6c2daf6.
  - It carries its RECORDED MUTATION lines (M12-2, M12-3) and OBSERVED lines at deda98ff beside it (:873-876).
  - The tool misses them because those lines do not quote the test's title. PR A's record holds it.
- **frontends/shell/src/conditions/conditions.test.ts:285 is not this piece's, for the same reason.**
  - It came from PR A's d3876534 and daea233c.
  - Its RECORDED MUTATION lines (M12-1, M12-4) and OBSERVED lines at d3876534 are at :281-284.

So the one red check is the record heuristic, which item 6 sends to the closing amendment. It is not missing evidence.

## 3. The series (state/consults/2026-11-29-...-e-1-series-at-7fa66a68-tester-report.md; D:/wt/idr-logs/e1-1129)
- **E-1 at the head meets §4.**
  - e1-01: HEAD 7fa66a68, porcelain empty.
  - In e1-12-admission-head.log, all 13 step lines PASS. Line 14, verbatim: "[DECLARE-SESSION'] PASS (5137ms): no-id-column.parquet: session tier, the control opened, exactly "parcel_key" listed with none checked; declared from the panel -> the Identity row reads "mapped:parcel_key — verified-at-open-full-file", no "Session identity" row".
  - The step's code (admission-remediation.mjs:487-544) does what §4 says: a click on the summary; the list exactly `["parcel_key"]` with 0 checked; the radio, then the submit; a 120 s poll for the Identity row with no Session identity row. It has no retry and no skip.
- **M-E1 meets its prediction.**
  - e1-17-me1.diff is the form's mutation: `onSubmit` sends `declareOffer.options` without `identity`. It was applied to blob ba88a0a8, which is the head's AdmissionPanel.tsx.
  - e1-18 line 14, verbatim: "[DECLARE-SESSION'] FAIL (125283ms): DECLARE-SESSION': the summary never read "mapped:parcel_key — verified-at-open-full-file" with no "Session identity" row within 120s (last: {"identity":"session-ordinal:file_row_number — by-construction-within-generation","hasSessionRow":true})".
  - The other 12 steps passed. After the revert the file's sha256 matches its value before the mutation, and porcelain is empty.
- **The warm-up and the warm start do not change what the run shows.**
  - The warm-up (e1-04) ended at the attach wait with no step line.
  - The warm start rebuilt the target. e1-09-warm-app.log.err shows the dev build "Finished ... in 12m 20s", and the app was closed with no listener left (e1-08).
  - The head's run then launched its own app (e1-12: "This run launched the app"). It was not attached to a leftover, it ran from the head's tree with porcelain empty, and the fixtures' list and hashes match before and after (e1-21 diff clean).
  - Note: the logs outside the repository carry the operating-system user name unmasked. The filed report writes <user>.

## 4. The posture (ADV-2026-11-29-06), over the piece's 48 files (git diff --name-only e9bd2483...7fa66a68, kept as rp-files.txt)
- **(a) docs/09: changes nothing.**
  - No file in the piece touches any of these: network, grants, credentials, the data-plane socket, predicate admission or telemetry (docs/09:3-63).
  - The new member is a subset of column names that describe.schema already gives every client. The rule on data-borne text (docs/09:25) is unchanged.
  - A declared name reaches SQL only through the existing quoting (dataset.rs:2045-2050). dataset.rs is not in the diff.
  - A declaration is an existing `open_dataset`, and no command is added (SKP-V0.md:1183).
- **(b) ADR-019 and ADR-020: changes nothing.**
  - `protocol/data-plane/` and every kernel data-plane file have an empty diff.
  - The only data-plane mentions in the diff are the two doc sentences that say so (SKP-V0.md §8; mod.rs:141).
- **(c) What the page is allowed to call: changes nothing.**
  - There is no file under frontends/shell/src-tauri or `capabilities/`.
  - No added line imports `@tauri-apps`, uses `window.__TAURI` or calls `fetch(`: the grep count is 0.
  - The route calls the existing `admitPath` → `admitDataset` → `openDataset`, and App.tsx changes by one prop (:2287).

## 5. Verdict: PASS WITH NOTES
No Correctness, Evidence or Architecture finding.

### Documentation (must-fix before the merge; comment and walkthrough text only, no code change)
- **D-1. AdmissionPanel.tsx:369: the clause "each is shown as the words commit set it" is now untrue for D2, which the correction set.**
  - These are not the human's words: ruling item 1 makes this comment the worker's. Each Old text below occurs once in its file, by grep -c.
  - Old: `the human's; each is shown as the words commit set it. D2's present words`
  - New: `the human's; D1 is shown as the words commit set it. D2's present words`
  - Clause check: D1 (:371) has not changed since the words commit 912b3a2c, because 912b3a2c..7fa66a68 has no -/+ line for it. The next sentence already places D2 under ADV-2026-11-27-15 item 1.
- **D-2. MANUAL-WALKTHROUGH.md:2116, AG4: a capital "Open" after "then".**
  - These are my read part's words, not ruled and not the human's.
  - Old: `; then Open the disclosure again`
  - New: `; then open the disclosure again`
  - No clause changes.
- **N-1, to the advisor, unreworded (ruling item 1 keeps it).**
  - The liveness line (AdmissionPanel.tsx:227), verbatim: "Opening — checking the declared column across the whole file…". It is untrue for a typed name refused before the scan.
  - It shows only while that open is in flight, and such a refusal returns inside the open's own round trip: no scan runs (dataset.rs:1998-2028). By the wording-block rule this does not block. Name the case in the line's source comment.

### Record notes (no words proposed)
- Commit 7fa66a68 carries a Signed-off-by line with an email address. The architect's read part already handed the earlier commits' `-s` sign-offs to the custodian.
- The closing amendment explains verify-mutation's 3 MISS as set out in §2.

Files: D:/wt/idr/frontends/shell/src/admission/AdmissionPanel.tsx; D:/wt/idr/frontends/shell/MANUAL-WALKTHROUGH.md; D:/wt/idr/frontends/shell/src/admission/IdentityDeclarationForm.tsx; D:/wt/idr/engine/src/dataset.rs; D:/wt/idr/engine/src/identity.rs; D:/wt/idr-logs/rp-1129/ (rp-01 to rp-23); D:/wt/idr-logs/e1-1129/e1-12-admission-head.log; D:/wt/idr-logs/e1-1129/e1-18-admission-me1.log
