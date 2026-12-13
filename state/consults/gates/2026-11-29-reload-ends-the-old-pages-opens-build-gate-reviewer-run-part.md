*Filed by the custodian: the hand-back of the reviewer's run part of B's build gate at 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 (the form's §10; Amendment 15 item 4), read at main 3d8951d895cc413327f7de7472d375802dbdfafe in the read checkout D:/wt/read-1129y. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-29T21:52:37Z and received at 2026-11-29T22:40:08Z (date -u). By the facts script, its records run from 2026-11-29T21:52:26Z to 2026-11-29T22:38:53Z, 107 on claude-opus-5-5; its calls: Bash 100, Read 20, SubagentHandback 1; 50 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 15094 bytes, sha256 90a80710066bedb3c3e3d84b7b3f2b040e8dce9b0c7127e9d281d11bbd951dff. Its words are the reviewer's.*

---

RUN PART: B at 5ce0525a (reviewer): PASS WITH NOTES; checks all green (clippy red only where the base is red, read as ADV-2026-11-27-14 item 2 sets it); posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 0 | cut/reload-ends-the-old-pages-opens @ 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645

I reviewed the code in D:/wt/reload. HEAD was 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645 on the branch, `git status --porcelain` was empty before and after every run, and origin's branch ref is the same hash. The records were read in D:/wt/read-1129y at main 3d8951d895cc413327f7de7472d375802dbdfafe, last amendment first (15 back to 4, then the body). Everything below is my paraphrase unless it is marked verbatim. My logs are in D:/wt/reload-logs/rp-1129 (rp-01 to rp-11).

## 1. The correction (7bd3bf22..5ce0525a)

**The range.** It holds two commits: ae4b673f (parent 7bd3bf22) and 5ce0525a (parent ae4b673f). `git diff --stat 7bd3bf22 5ce0525a` gives 4 files, 18 insertions and 7 deletions.
- ae4b673f changes only ADR-037, 3 lines for 3.
- 5ce0525a changes commands.rs (+2/-1), lib.rs (+5/-1) and page.rs (+8/-2). That is 15 lines added and 4 deleted, which matches Amendment 7 item 1.

**ADR-037, place by place (ADV-2026-11-27-14 item 3).**
- A-1 is at ADR line 66, A-3 at line 92 and A-2 at line 100.
- Each removed line is the ruling's Old and each added line is its New, read in the diff.
- I hashed the file's bytes at the head: sha256 459ad46285647b105a2537ecd8d229741f980c1a411d5cababebe82a7ab58be4, 193 lines, 22141 bytes. `git show 5ce0525a:<path>` gives the same hash. These equal Amendment 6 item 2 and ADV-2026-11-27-16 item 1.
- The filed draft `state/drafts/ADR-037-…corrected.md` on main is 197 lines, 23157 bytes, sha256 fecf6ce0…dca, because it has a 4-line custodian header and a rule above the text. `tail -n +5` of that file hashes to 459ad462…8be4, so the text below its rule is byte-identical to the ADR at the head.

**The four comment places (ADV-2026-11-27-16 items 2 to 5), checked by script against the filed read parts' bytes.**
- **(b) `settle`'s doc, page.rs:297-300.** It carries the reviewer's F3, the New text of read-part line 167. Its word sequence equals F3's exactly, broken into doc lines of at most 98 columns. The architect's F-3 is absent.
- **(c) `start_page_end`'s doc, lib.rs:196-200.** It carries the architect's F-4. The fenced New, architect read-part lines 200-204, occurs once in lib.rs. The reviewer's F4 is absent.
- **(h) the handle's doc, page.rs:118-121.** It carries the architect's F-6. Read-part lines 227-230 occur once in page.rs. The reviewer's F5 is absent.
- **F-5, commands.rs:19-20.** It carries the architect's words. Read-part lines 218-219 occur once.
- All three files are LF.

**Code or comment.** None of the changed lines is code. Every +/- line of `git diff -U0 ae4b673f 5ce0525a`, filtered by `grep -v '^[-+]\s*//[/!]'`, gave no lines (grep rc 1), so every changed line is a `///` or `//!` comment.
- 7bd3bf22..ae4b673f touches only the ADR. So the code of page.rs, lib.rs and commands.rs at 5ce0525a is the code my read part ran its 14 mutations on at 7bd3bf22.
- No U-1 to U-12 observation needed repeating, and I ran none.

**Clause checks of the new words against the head.**
- F3 "when there is a `Projects`": page.rs:342-344.
- F-4's four managed values: lib.rs:202-209. The manage order is lib.rs:520 (Projects), :527 (host), :533 (PinnedOrigin), :553 (RunningPublishes) and :556 (Pages). The arm's guard is lib.rs:271-273.
- F-6's joins are unchanged in the tests.

**Nothing else changed.** Over 7bd3bf22..5ce0525a, `git diff --stat` is empty for publish.rs, kernel, engine, protocol, tauri.conf.json, capabilities, Cargo.toml, Cargo.lock and ADR-020.

**§7 count at the head.** By §7's command over ca576852...5ce0525a, I get 1681 added and 17 deleted over 8 files. Per file: page.rs 1324/0, ADR-037 193/0, lib.rs 70/4, commands.rs 52/7, project.mjs 37/2, e2e/README.md 2/2, e2e-test-surface.ts 2/2 and docs/README.md 1/0. That totals 1698 and equals Amendment 7 item 3, inside the class 8 already recorded.

## 2. The checks that start no app, at 5ce0525a

C: never fell below 41530 MB and D: never below 47163 MB. Every heavy command ran in a shared hold, as the brief gives it.

| # | Command (cwd) | rc | Summary |
|---|---|---|---|
| rp-01 | `cargo test --locked` (frontends/shell/src-tauri) | 0 | lib 96 passed / 0 failed, including 14 `page::tests` ok and 22 `origin::tests` ok; main.rs 0; sole_caller_scan 2 passed; doc tests 0; built in 3m 18s |
| rp-02 | `cargo fmt -- --check` | 0 | no output |
| rp-03 | `cargo clippy --locked --all-targets -- -D warnings` | 101 | one error, the same as the base: verbatim `error: large size difference between variants` at `src\publish.rs:359:1` (`PrepareOutcome`, 288 vs 24 bytes) in lib and lib test, and nothing else. The base run is my read part's `D:/wt/reload-target/b-read/logs/clippy-base3.log` (rc 101), with the same single error. The head fails where the base fails and nowhere else, as Amendment 6 item 5 and ADV-2026-11-27-14 item 2 read it. |
| rp-04 | `npm run verify` (frontends/shell) | 0 | typecheck ok; checkDevOriginConsistency PASS; checkOriginEventName PASS; verbatim `adrIndex: PASS -- 35 ADRs, index in docs/README.md matches every Status line`; build ok; check:dist-clean PASS; check:dist-notice PASS; vitest verbatim `Test Files  123 passed (123)` and `Tests  1570 passed (1570)`; trailing node suites 5/0 and 7/0 |
| rp-05 | `npx vitest run src/OriginMismatchState.test.tsx src/console/surfaceCompleteness.test.ts` | 0 | 2 files, 21 tests passed |
| rp-06 | `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"` (repo root) | 0 | 623 tests, 623 pass, 0 fail |
| rp-07 | `node scripts/plan/verify-cites.mjs` | 0 | verify:cites PASS, 3964 files (269 loose references advised) |
| rp-08 | `node scripts/plan/verify-quotes.mjs` | 0 | verify:quotes PASS: 173 checked, 0 hash-reference errors, 950 ruling cites resolved, 0 ruling-cite errors |
| rp-09 | `node scripts/plan/verify-test-claims.mjs` | 0 | verify:test-claims PASS, 1023 claims |
| rp-10 | `node scripts/plan/verify.mjs` (verify:plan) | 0 | verbatim `verify:plan PASS — D:\wt\reload\governance\PLAN.yaml agrees with the repository.` |
| rp-11 | `node scripts/plan/queue.mjs --check` | 0 | verbatim `queue.mjs --check: CUSTODIAN-QUEUE.md/.json are current.` |

- node_modules were present in frontends/shell and renderer/bundle-viewer, so `npm ci` was not run.
- Disclosure: I ran `queue.mjs --check` a second time outside a hold only to read its exit code (rc 0). It is a read-only script.

## 3. The branch's CI (ADV-2026-11-28-10)

`gh run list --branch cut/reload-ends-the-old-pages-opens --commit 5ce0525a…` shows four push runs, all completed with success:
- Product CI — shell, 45960162267;
- Ported notices, 45960162157;
- Rust fmt, 45960162161;
- Governance CI — plan, queue, site, 45960162228.

Earlier on the branch, Governance CI failed at 2962d546 and at the base merge ca576852. It is green at 7bd3bf22, ae4b673f and the head. The workflow set at the head is the same four as at 7bd3bf22.

## 4. The two runs

**Base run at f73dfed3: red as §3 and §6 predict, for the row's own reason.**
- f73dfed3 touches only `project.mjs` over ca576852 (+37/-2), and `project.mjs` is unchanged from f73dfed3 to 5ce0525a (`git diff --quiet` rc 0). So E-1's text is unchanged since the red commit.
- br-08-project.log has OPEN to NOTICE-S18, 12 steps, each PASS. E-1's line, verbatim: `[E-1] FAIL (7397ms): E-1: the reopen of the fourth folder after the reload answered "skp.project_open_elsewhere", expected "admitted"`. The summary table repeats it.
- The base session log (br-09) has 0 `page-end` lines, as the base code has no `Started` arm. It ends with a `reopen-refused skp.project_open_elsewhere` line, which confirms the build was the base's.
- br-04 is the first launch. It ended at the 300 s attach wait with no step line and rc 1, so it never reached E-1. It was a warm-up, followed by one WARM PASS start and one base run. Nothing was repeated after the base run.

**Head series at 5ce0525a: each of the seven suites meets the form's prediction.**
- **project.mjs (bs-04).** All 13 steps PASS. E-1, verbatim: `[E-1] PASS (7411ms): the fixture was opened and saved into the fourth folder, the page was reloaded, and the reopen of that folder answered "admitted"`. Its session log holds two lines, verbatim `page-end opens_closed=0 opens_cancelled=0 publishes_cancelled=0` (the first load) and `page-end opens_closed=1 opens_cancelled=0 publishes_cancelled=0` (the reload). That is §2 item 5 (iv)'s form, with no handle, path or identity.
- **M-E1 (bs-10 diff, bs-11 log).** It inserts `return;` before `start_page_end(webview);` in the `Started` arm, which is §4's M-E1. The 12 earlier steps PASS. E-1, verbatim: `[E-1] FAIL (7369ms): E-1: the reopen of the fourth folder after the reload answered "skp.project_open_elsewhere", expected "admitted"`. The mutated run's session log has 0 `page-end` lines. The revert's sha256 is b0e52032…ccb2f4 before and after. M-E1 is named at 5ce0525a and is an observation, not a `verify-mutation` run.
- **reopen.mjs (bs-06).** Ten of ten PASS, R4 among them (refused as `skp.project_open_elsewhere`, the same-window case §0 item 1 keeps).
- **second-open.mjs (bs-07).** E-SECOND and E-CRASH-UNLOCK PASS.
- **admission-remediation.mjs (bs-08).** 11 of 11 PASS, CANCELOPEN' among them.
- **table.mjs.** Part one (bs-09) gave PC-E1 FAIL at the suite's input check, with PC-E2 to PC-E4 PASS. Part two (bs2-04) gave verbatim `[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS`, rc 0, with the array ADV-2026-11-29-22 item 3 names and filter-zoned sha256 92ed800c….
- **pan-anchor.mjs (bs2-06).** Under `timeout 900`, verbatim `==== 16/16 PASS ====`, rc 0 (not 124).
- **recentre-crossing.mjs (bs2-08).** Run on the release measure build of 5ce0525a: verbatim `==== 6/6 PASS ====`, rc 0. Its session log also shows `page-end` lines, so the measure build carries the change.
- The fixtures' hash lists match before and after in both parts.

**What the warm-ups, warm starts, PC-E1 and the two notes change: nothing in either run.**
- **Base warm-up (br-04).** It printed no step line, so it is not a run of E-1. The base run is the single later run.
- **Part two's warm start.** bs2-02-warm-tauri.err.log shows a rebuild (`Building … 569/571 … Finished dev profile … in 1m 51s`) after M-E1's revert. Part two's debug suites therefore ran on the reverted build. Part one ran M-E1 last, after its five other suites.
- **PC-E1 in part one.** It is a setup gap, recorded as not run (ADV-2026-11-29-21 item 2). Part two ran it at the same head and it passed. The two PC-E2 to PC-E4 runs agree.
- **The scratch LOCALAPPDATA not taken.** This is what §0 item 4 predicts: the session log and the WebView2 data follow the known folder, not the variable. The folder holds only an `npm-cache`, so npm took the variable and the app did not. No result depends on it.
- **The byte-identical start and end images.** recentre-crossing's case 1 (c) is REPORT-only and not counted in the exit code (recentre-crossing.mjs:18, :285; e2e/README.md:866). (d) still found drawn data in both boxes. The note bears on the README's wording, which is outside B's §7 Scope and already routed to the docs-lane node (Amendment 15 item 2).

## 5. The posture (ADV-2026-11-29-06 item 2)

**(a) docs/09, read whole: changes nothing.**
- docs/09:5: the end is logged by one session-log line of three counts (page.rs run_end; the head series' session logs).
- docs/09:27: that line carries no handle, path, name or identity.
- docs/09:21 and :28: no grant, capability or approval path changes. A reload only cancels registered publishes through the existing `RunningPublishes::cancel_all` (publish.rs is unchanged), and each publish takes its own cancelled path.
- docs/09:30-43: nothing of the data plane changes. origin.rs, tauri.conf.json (its csp included), kernel and protocol are unchanged over ca576852...5ce0525a.

**(b) ADR-019 and ADR-020: changes nothing.**
- The `Finished` arm, base lib.rs:216-277 against head :279-340, hashes equal: fef1eedb…a6c.
- The event enum, base :142-183 against head :147-188, hashes equal: 70f3630a…bf.
- The `Started` arm (head lib.rs:271-277) reads only `PinnedOrigin.window_label`. It writes neither `PinnedOrigin` nor `DataPlaneConfig` and calls nothing in `origin.rs`.
- check:origin-event PASS, 22 origin tests ok, OriginMismatchState.test.tsx green.
- ADR-019's stream tickets are the kernel's StreamRegistry, and kernel/ and protocol/ are unchanged. `page::Ticket` is a page-gate guard in the binding, not an ADR-019 ticket.
- ADR-020's file is unchanged at the head.

**(c) What the page is allowed to call: changes nothing.**
- The handler list, base lib.rs:550-573 against head :616-639, hashes equal: 7107b546…a6.
- `capabilities/` and `tauri.conf.json` show no diff. surfaceCompleteness.test.ts is green.
- The one change inside an existing command: `cancel` now answers `requested` for a key waiting at the binding's gate. The command is the same, and the answer stays among SKP-V0's three states (page.rs `Pages::cancel`; U-7). It is not a new call the page can make.

**My read part's posture statement still stands at 5ce0525a.** The correction is comments only, and I recomputed all three hashes at the head's shifted line numbers.

**Not covered by this statement.** Commits after 5ce0525a are covered by their own reads, not this one:
- the merge of main;
- the two `set_aside_file_id: false` literals (Amendment 10);
- the caller-lines doc commit (Amendment 9);
- the ADR-020 note commit (Amendment 12), which changes ADR-020's text and gets the architect's posture check and my by-hash read when it lands.

## 6. Verdict: PASS WITH NOTES

No Correctness, Evidence or Documentation finding. None of these notes changes code.

**Notes for the closing amendment.** Amendment 6 item 6 and ADV-2026-11-27-14 item 2 owe these:
- **N1, clippy's two runs.** The head is rp-03 (rc 101) and the base is the read part's clippy-base3.log (rc 101), each with the single publish.rs:359 error.
- **N2, the count at the corrected head.** 1681/17/1698 over 8 files, as above. It equals Amendment 7 item 3.
- **N3, where the hash applies.** Amendment 6 item 2's 193 lines / 22141 bytes / 459ad462… are the text below the drafts file's rule, not the whole drafts file (fecf6ce0…). The merge check's byte comparison under §9 item 14 should name that span, so that a hash of the whole file is not read as a mismatch. This is record clarity only; the bytes agree.

**Process.** No exit code from 96 to 99. One hold waited behind another SpatialIDE hold. No app, dev server or e2e suite was started. I made no git write and no mutation. The only files I wrote are under D:/wt/reload-logs/rp-1129 and D:/wt/reload-logs/tmp.

Logs: D:/wt/reload-logs/rp-1129/rp-01-cargo-test.log through rp-11-queue-check.log.
