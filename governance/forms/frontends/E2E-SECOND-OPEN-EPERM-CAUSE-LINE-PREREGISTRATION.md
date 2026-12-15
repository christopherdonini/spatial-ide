# The second-open suite's EPERM at cleanup: a cause line, with a read of the kept stores beside it (e2e-second-open-scratch-folder-eperm-at-cleanup) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 43e67676b8860205ff966908de32eba771f4efdc. Everything below is paraphrase. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-14-15 items 4 and 5 (`state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-15-the-daily-batch-wait-line-stands-leftover-stop-words-eperm-cause-line-goes-ahead-g-y4-steps-4-5-stay-ttl-reader.md`), on the worker's read filed at `state/consults/2026-12-14-e2e-second-open-scratch-folder-eperm-at-cleanup-worker-read.md` (the cause half of its Change 1 only). The PLAN node is `e2e-second-open-scratch-folder-eperm-at-cleanup`. The class is the five-line form and the reviewer alone, with no form gate (item 4).
Scope: one file, `frontends/shell/e2e/second-open.mjs`. The ceiling is at most 40 changed lines over that one file, counted by `git diff --numstat origin/main...HEAD`; the custodian's estimate is 20. Over it the worker stops. An overrun is class 8, and this line is never edited to match.
Change: when `dropFolders` cannot remove one of its three folders, it prints one more line after the line it prints now, the cause line: the folder by its role (the store, folder P, or B's WebView2 data folder); whether app B's process (the `pid` that `lib.attachSecondApp` returns, passed in from the `finally` block) is running at that moment, by `process.kill(pid, 0)`, as running, not running, the error code it gives, or that B was never started; and the files and folders left in that folder, each named relative to it and never by a full path (item 4), at most 20 names and then the count of the rest, or the error code if the folder cannot be read. Nothing waits, nothing retries beyond what runs now, and nothing is stopped (item 4: the wait comes only if a later cause line shows B alive).
Tests+mutation: none; a suite's cleanup message only, and no product change. The reviewer reads the failure branch itself, since a run without the error does not reach it (item 4). The checks: `node --check` of the file; the cite check in the foreground before the gate (ADV-2026-12-12-27 item 6); the pull request's CI. After the reviewer, one run of `second-open.mjs` at the build head by a tester, filed as a lead and not as gate evidence (item 4).
Out-of-scope: the product (no file under `frontends/shell/src` or `frontends/shell/src-tauri`); `lib.mjs` and every other suite; the e2e README; any wait for, or stop of, B or its WebView2 processes; `rmSync`'s options; every line the suite prints now, the lines that print a folder's path among them; release/v0.2. The piece touches none of the §21a categories: no ADR, no security surface (docs/09, how the data plane admits a consumer under ADR-019 and ADR-020, and what the page may call, the app's commands and the files under `capabilities/`, all unchanged), no wire, persistence, MCP surface or seam, and no guarantee.

## Beside the build (item 5)

The same worker reads, by reading only, where the reopen and admission suites print that the store is kept and what removes it, and reports that as a lead in its own report. It changes nothing for it. If a printed line is untrue, its Old and New go to the advisor in the docs lane (item 5).

## Amendment 1 — 2026-12-15 — class 2, a deviation after a result: the outcome with no pid for app B

*Class 2 under ADV-2026-12-15-01 item 2. The ruling's words are in its file. Nothing above is edited.*

1. **Authority:** ADV-2026-12-15-01, filed at `state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-01-the-cause-line-block-one-correction-round-a-class-2-amendment-the-reviewers-attempt-2-the-kept-lead-stops.md`.
2. **The outcome:** the Change line names, among the readings of app B's process, the one with no pid, in its words "or that B was never started" (verbatim).
3. **The result:** the reviewer's build gate at 96ad46bc11ddeb86704c9f865c4484c4a6e51468 (attempt 1, BLOCK, gate-log row 1129), filed in this commit at `state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-build-reviewer.md` (sha256 259f48165e68306776f876dd2605ce121f7d8c18fd8820668da1454b93e7b912), found by its finding 1 that outcome untrue of the case where app B was started and `attachSecondApp` threw before it returned.
4. **The new outcome** is the words of that report's finding 1. They are applied with its findings 2 and 3 in one correction commit on the same branch, copied by script from the filed report (the ruling's item 1); this amendment gives them by reference only.
5. **Unchanged:** the Scope line and its ceiling of 40 changed lines for the whole piece; the rest of the Change line; the Tests+mutation and Out-of-scope lines.
6. **The re-gate:** the reviewer's narrow read at the new head, its attempt 2; the piece merges only on its PASS or PASS WITH NOTES (the ruling's item 4). The PR body records this departure and the reviewer's finding 4 in the reviewer's words (items 2 and 3).

## Amendment 2 — 2026-12-15 — class 1, the closing amendment of the build

*References and hashes only. Nothing above is edited.*

1. **Head:** a402f48d8de9539d3091cf5e7cba9160c06b8c7b on cut/e2e-second-open-eperm-cause-line, draft PR 417 into main. `git diff --numstat` from the merge base 43927c3c: `frontends/shell/e2e/second-open.mjs` +26/-4, one file, 30 lines against the Scope line's 40.
2. **Build:** the worker's report, `state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-build-worker-report.md` (filed in eeeb7443, sha256 3473afba4dd10bbcc387735ddfe15f0ca7aa756645bde4bcebea6bc8a4c90faf).
3. **Gate, attempt 1:** BLOCK, gate-log row 1129, `state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-build-reviewer.md` (filed in eeeb7443, sha256 259f48165e68306776f876dd2605ce121f7d8c18fd8820668da1454b93e7b912) (Amendment 1).
4. **Correction 1:** the worker's report, `state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-correction-1-worker-report.md` (filed in 90de5c09, sha256 163c1324db3f1a9b5b18fb55f7ea929547bb3bd0c04db940a707e0fccba0d19a) (Amendment 1 item 4).
5. **Gate, attempt 2:** PASS WITH NOTES, gate-log row 1130, `state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-build-reviewer-attempt-2.md` (filed in 90de5c09, sha256 bbd94f16f58426e4252d9fa164d11f79ccf14a12bb102755892ddcfe01770808) (Amendment 1 item 6).
6. **The lead run** (the Tests+mutation line; ADV-2026-12-15-01 item 5): `state/consults/2026-12-15-e2e-second-open-eperm-cause-line-lead-run-tester-report.md` (filed in this commit, sha256 6ff51d09bb6b823b73997305facbea934b82f337f0050d95119c7acb99220278), PASS at the head, with no line that a folder could not be removed and so no cause line.
7. **CI at the head:** 8 check runs, each completed with success, by `gh api` at 2026-12-15T02:40:41Z: every commit is signed off; no profile path in the range; ported-notices; tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing); typecheck · build · vitest · cargo test.
8. **Beside the build:** the kept-stores lead stops (ADV-2026-12-15-01 item 6).
