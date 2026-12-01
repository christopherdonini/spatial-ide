# frontends/shell/e2e: a suite that another suite starts attaches to that suite's app — five-line short form (`AUTONOMY.md` §21d)

Committed before any code, per the short-form discipline; append-only once committed.
- **The node:** the PLAN node e2e-started-suites-attach-to-the-starting-suites-app, opened by the advisor's ruling ADV-2026-11-30-25 item 2, under the human's delegation of 2026-11-13 (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-25-console-regress-red-since-pr-374-fixed-first-in-a-piece-of-its-own-the-recovery-offers-series-waits.md`). Item 2 asks, verbatim: "A suite that another suite starts may attach to that suite's app, when the starting suite names to it the store its app was given. Without that, the refusal stands as it is."
- **Why now:** PR 374 made `console`'s step REGRESS' red by construction on main. That step starts `e2e:regression` and `e2e:admission`, each of which attaches to `console`'s own app, and `lib.mjs` refuses an attach without the word. This is the narrow read's F1 (`state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-merge-e164b31a-reviewer-narrow-read.md`) and the ruling's item 1. Item 2 places the fix ahead of each series on a tree that holds 9295f1be. The recovery offer's series waits for it (item 3).
- **Its class:** the five-line form and the reviewer alone, with the standard worker (ADV-2026-11-16-06). It is test code only, with no product line, so it has no wire, ADR, CRS, product concurrency, security, persistence or seam. It is under 150 lines and 8 files (§21c). The gate says the posture's three sentences (ADV-2026-11-29-06; ADV-2026-11-30-25 item 2).
- **No retry, sleep, longer timeout or skip** is added, and none is used to make a test green (ADV-2026-11-22-01 item 2).
- **The words:** the narrow read's F2 and F3 go into the README's scratch-store section as unruled words, which the reviewer checks clause by clause (item 4).
  - On main, the first sentence of F3 keeps its four names and drops its count.
  - F2's New text and F3's second New text go in as the narrow read wrote them.
  - The section names no suite that main does not hold, and it stays the file's last section (ADV-2026-11-30-24 item 8).
- **The port:** `console` once, whole, at the piece's head, by a tester. The report gives REGRESS''s line, the store line of `console`'s own launch, and what each started suite printed about its attach (item 2).
- **Merge:** test code only, on main as its base. Its merge request goes to the advisor after the gate, and it does not wait for PR 363 (item 2).
- **The records:** the custodian keeps the PLAN node on main. The branch carries no PLAN file and no generated file.

```
Authority: PLAN node e2e-started-suites-attach-to-the-starting-suites-app; the advisor's ruling ADV-2026-11-30-25 items 1 to 4, under the human's delegation of 2026-11-13; the narrow read's F1 to F3; reuse index: no prior art recorded for "e2e suite attach to a started suite named store" (tools/reuse.mjs in the read-only reuse clone at 89bbac37, exit 1, run by the custodian on 2026-12-01).
Scope: at most 8 files: frontends/shell/e2e/lib.mjs; frontends/shell/e2e/console.mjs; frontends/shell/e2e/README.md, its scratch-store section only; frontends/shell/e2e/scratchStore.test.mjs, or one new node test file under frontends/shell/e2e/; and frontends/shell/package.json's scripts block, at most two lines, only if a new test file must run in npm run verify. No other suite file changes. Declared line budget <= 150 changed lines in the merged diff by §21c's counting (insertions plus deletions; tests and comments count).
Change: (1) A suite that another suite starts may attach to that suite's app when the starting suite names to it, in the started suite's environment, the store its app was given. The name is a variable of its own: SPATIAL_E2E_OWN_STORE is not used for it and keeps its one meaning, the user's own store. (2) console's REGRESS' names to e2e:regression and e2e:admission the store its own launch gave its app. (3) Without that name, the refusal stands as it is. (4) A started suite that is given the name and finds no app listening does not launch on the user's own store. (5) The started suite prints one line saying that it attached to the starting suite's app, with the store named. (6) The README's scratch-store section says (1) to (4), with the words of F2 and F3 as above. How is the worker's.
Tests+mutation: the node test file, run by node --test and by npm run verify, with tests named for the rule (for example a_started_suite_attaches_to_its_starters_app, without_the_name_the_refusal_stands, the_word_keeps_one_meaning, a_named_suite_with_no_app_takes_no_own_store). Each calls the code that decides the attach and the launch's environment, with no app launched. One mutation is observed by the worker: the name is no longer read, so the started suite is refused, and the first of those tests fails at its own assertion; the worker reverts it to a clean tree. At the port (class 9): console once, whole, at the piece's head, as The port above. Also node --check of each changed .mjs file and npm run verify, green.
Out-of-scope: ADR none; security none -- test code only, the standard library, no dependency, no workflow; wire none; guarantee none touched -- no product line changes; the S3 node's items (ADV-2026-11-30-23 item 5); suites that main does not hold, whose names a piece that adds them adds in its own diff (ADV-2026-11-30-25 item 4); attachSecondApp; the recovery offer's merge and series (item 3).
```

## Amendment 1 — 2026-12-01 — the custodian's: the gate's FAIL at d1476eb7, and correction round 1 at 004b0ebd

*References only. Nothing above is edited.*

1. **The gate.** The reviewer's build gate at d1476eb743832543f204118570c3928697230b5c gave FAIL, the gate log's row for this node, attempt 1. Its report is filed at `state/consults/gates/2026-12-01-e2e-started-suites-attach-build-gate-at-d1476eb7-reviewer.md`. The worker's report it checks is at `state/consults/gates/2026-12-01-e2e-started-suites-attach-to-the-starting-suites-app-worker-report-at-d1476eb7.md`. The posture changes nothing for (a), (b) and (c).
   - E1 (Evidence): on a pass, no started suite's attach line reached `console`'s output, so The port line above could not be met. The gate gave the one-line fix.
   - E2 (Evidence): the test `console_names_its_store_to_the_suites_it_starts` calls no code, and it stayed green under two of the reviewer's mutations. It is a source-text guard only. It is not counted among the tests that, by the Tests+mutation line, call the code that decides the attach. The seam from `console` to `lib.mjs` is shown by the run at the port.
   - D1 (Documentation): the first sentence of the README's new paragraph, with the gate's words.
   - The gate leaves open, unruled, whether `runSuite`'s environment should become a tested function of its own.
2. **Correction round 1.** The worker pushed 004b0ebdc3b9b055d0bd1999d94256bff0599ffd: E1's line as the gate gave it, and D1's words, 2 files, 2 insertions and 1 deletion. The branch is 73 changed lines in 4 files. Its report is filed at `state/consults/gates/2026-12-01-e2e-started-suites-attach-correction-1-worker-report-at-004b0ebd.md`. The PR's body now names the fifth test a source-text guard and gives D1's words.
3. **Next:** the reviewer's narrow read of the corrected code line, and `console` once, whole, at the port at 004b0ebd, by a tester. Both are dispatched. Then the merge request goes to the advisor, as the Merge line above has it.

## Amendment 2 — 2026-12-01 — the custodian's: the narrow read of correction round 1, and `console` at the port at 004b0ebd

*References only. Nothing above is edited.*

1. **The narrow read** of correction round 1, by the reviewer, is filed at `state/consults/gates/2026-12-01-e2e-started-suites-attach-correction-1-at-004b0ebd-reviewer-narrow-read.md`. It held, with no finding.
   - The diff is E1's line and D1's words only, each as the gate gave it.
   - The line prints the started suites' `e2e: ` lines on a pass and on a failure, and changes no result.
   - 73 lines in 4 files; CI green at 004b0ebd; the posture changes nothing for (a), (b) and (c).
2. **`console` at the port,** once, whole, at 004b0ebdc3b9b055d0bd1999d94256bff0599ffd, by a tester, with no store line in its command. The report is filed at `state/consults/gates/2026-12-01-e2e-started-suites-attach-console-at-the-port-at-004b0ebd-tester-report.md`.
   - 12 step lines: 11 PASS, and MEASURE' skipped as opt-in. Exit code 0, with no warm-up.
   - REGRESS' passed: `e2e:regression` and `e2e:admission` each exited 0.
   - `console`'s own store line named a fresh `spatial-store-` folder. Each started suite printed one line, prefixed with its script's name, saying that it attached to the starting suite's app on the CDP port and naming that same store. That meets The port line above.
   - The shared fixtures were unchanged. The tester stopped the app `console` left running, and removed nothing.
3. **Next:** the reviewer's build gate, attempt 2, at 004b0ebd, reading attempt 1, the correction, the narrow read and this run. Then the merge request goes to the advisor.

## Amendment 3 — 2026-12-01 — the custodian's: the gate's attempt 2 at 004b0ebd, PASS WITH NOTES, and correction round 2

*References only. Nothing above is edited.*

1. **The gate, attempt 2.** The reviewer's build gate at 004b0ebdc3b9b055d0bd1999d94256bff0599ffd gave PASS WITH NOTES, the gate log's row for this node, attempt 2. Its report is filed at `state/consults/gates/2026-12-01-e2e-started-suites-attach-build-gate-at-004b0ebd-reviewer.md`.
   - E1, E2 and D1 of attempt 1 are settled. The port line is met: both started suites attached to `console`'s own app and named its store.
   - There is no Correctness or Evidence finding. The posture changes nothing for (a), (b) and (c).
   - D2 (Documentation, fixed before the merge with no re-gate): the README's parenthetical names the case in which `console`'s own app has exited before REGRESS', the narrow read's named case. The gate gives the Old and New.
   - The gate leaves open, unruled: whether `runSuite`'s environment becomes a tested function of its own, and the store that the attach note names when the name is set by hand or the app on the port is not `console`'s.
2. **Correction round 2:** a worker applies D2's words, byte for byte from files the custodian wrote from the gate's report. It first stopped before any change, with D: under its 30 GB floor; build output of a merged piece was removed, and it went on.
3. **Next:** the worker's report, the PR's body, and then the merge request to the advisor, naming the two open questions above.

## Amendment 4 — 2026-12-01 — the custodian's: correction round 2 at 4f875ee7

*References only. Nothing above is edited.*

1. **Correction round 2.** The worker pushed 4f875ee7cdd9496f0386fad7bbe35ed14d81e341: D2's words, one line of the README. Its report, with the custodian's check, is filed at `state/consults/gates/2026-12-01-e2e-started-suites-attach-correction-2-worker-report-at-4f875ee7.md`.
   - The README at the head is the README at 004b0ebd with the gate's Old replaced by its New, byte for byte. Nothing else changed.
   - It is words only, which the gate gave with no re-gate. `npm run verify` exited 0. The branch is 73 changed lines in 4 files. The branch's CI at the head is green.
2. **Next:** the PR's body, the PR out of draft, and the merge request to the advisor, naming the two open questions of Amendment 3 item 1.

## Amendment 5 — 2026-12-01 — the custodian's: merged; the open points ruled; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 375 is merged at its head 4f875ee7cdd9496f0386fad7bbe35ed14d81e341 by the merge commit 9430ef4c1dd743d80555b47b50f985422a78bac2, by GitHub, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-375-4f875ee7cdd9.md`, and ruling ADV-2026-12-01-01, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-01-pr-375-merged-console-runs-again-recovery-goes-on-only-a-starting-suite-sets-the-starter-store-two-s3-items.md`. Main's runs at the merge commit ended in success: Exposure scan (push) 46574817254, Pages — plan, site, deploy (push) 46574817267, Ported notices (push) 46574817255, Product CI — shell (push) 46574817288.
2. **The gate's two open points are ruled** by ADV-2026-12-01-01. There is no later piece for `runSuite`'s environment (item 5). Two more items go to the S3 node `e2e-harness-scratch-store-follow-ups` (item 6), placed in its PLAN summary.
3. **The closing records** (item 7), by literal paths, as logged at 2026-12-01T04:48:46Z (date -u, the hold note): the worktree D:/wt/f1fix, with its branch kept; its target D:/wt-targets/f1fix; and the run's store folder `spatial-store-kGKQn7` in the temp folder. The logs under D:/wt-data/f1fix are kept.
4. **The node is done** in PLAN.yaml, with evidence `{pr: 375}`.
