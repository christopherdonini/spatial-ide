# Finding D's shell half: the third code worker's report (S-2 and S-3 red as named at c503455e after the preparation; commit C 8e90e4cd pushed, green, five mutations each failing its test)

*Filed by the custodian through a script from the final message of a worker (Sonnet), asked under ADV-2026-12-07-10 items 2 and 3 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-10-finding-d-shell-halfs-preparation-as-the-r6-tester-ran-it.md`), the checkout prepared as that ruling takes it from the tester of R6 on PR 396; its run of S-2 and S-3 is their first, as ADV-2026-12-07-08 item 2 rules (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-08-finding-d-shell-halfs-red-run-void-for-s-2-and-s-3-one-run-after-the-generator-and-d-1-as-amendment-3.md`); by the facts script its first call was at 2026-12-07T04:07:48.261Z and its last at 2026-12-07T04:15:11.902Z, on claude-sonnet-5-5 alone, its calls Bash 64, Read 2, SubagentHandback 1; the 32 calls the script lists under the main checkout are the Bash tool's starting folder, not a command into it. Received before 2026-12-07T04:16:02Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (6807 bytes, sha256 994f195390125d5e11a91071f3c009b248fb7af7b0fec09e6222abb67ca717de). Nothing is changed.*

---

FD CODE 3: PUSHED 8e90e4cd6b34c4a24daff7cec76f063ac5fe0da8 ; S-2 and S-3 first run at c503455e: red as named

Model: Sonnet 5.5, no override, no handoff. The four failure classes: the seam reads the real shape (S-2 and S-3 go through the real App, S-4 through consoleRecorder, S-1 from the wire fixture). Every claim below points to a named log. No user-facing string was added. Every required test reached its assertion (see the red and mutation lines).

1. Disk: C: 48506 MB free, D: 76229 MB free (48500 and 76082 at the end). Pre-checks: cmp of the form printed nothing (rc 0); HEAD c503455e; the branch is cut/finding-d-shell-half-refusal-guidance-true-at-an-open; porcelain empty; ls-remote of cut/relink-after-refusal prints 4e422392. Both node_modules folders existed, so no npm ci ran.

2. First run's lines (D:/wt-data/fdshell/r-03-red.log, copied verbatim):
- `× at an open the session-ended guidance of engine.source_changed and engine.source_coverage_lost is withheld 11ms` (S-1)
- `AssertionError: engine.source_changed at an open: expected '<div class="admission-refusal" role="…' not to contain 'admission-refusal-guidance'` (S-1)
- `× the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's 19ms` (S-4)
- `AssertionError: withheld on an open_dataset row: expected <p …(1)></p> to be null` (S-4)
- `❯ src/App.reopen.test.tsx (0 test)` and `Error: Failed to resolve import "../generated/NOTICE.txt?raw" from "src/notices/NoticesPanel.tsx". Does the file exist?` (load failure)
- `Tests  2 failed | 4 passed (6)` for RefusalBlock.test.tsx, so S-1b passed.

3. Preparation: only `npm run build` in frontends/shell was needed. It ran in a hold (r-05-build.log, m-05-hold.txt) and exited 0. HEAD was still c503455e and the porcelain was empty. NOTICE.txt exists, 3506979 bytes (the log's first, provisional write says 3427745 bytes).

4. S-2 and S-3 first run at c503455e (r-06-reopen-red.log, exit 1): `Tests  2 failed | 13 passed (15)`. Both failed at the assertions §4 names:
- `× S-2: an Open project refused as engine.source_changed or engine.source_coverage_lost shows no guidance and keeps the owner's line`, with `AssertionError: engine.source_changed: no guidance at an open: expected <p …(1)></p> to be null`.
- `× S-3: an Open GeoParquet refused as engine.source_changed shows no guidance, and one refused as engine.axis_order_unestablished keeps its own`, with `AssertionError: no guidance at a dataset open: expected <p …(1)></p> to be null`.
- Both received the guidance paragraph "The source file changed while it was open. What this canvas had read from it has been cleared, and features here can no longer be identified; reopen the dataset to continue."

5. Commit C is 8e90e4cd, on top of c503455e. Message file: D:/wt-data/fdshell/msg-C.txt.
- `RefusalBlock.tsx`: new prop `atOpen` (default false), new set `SESSION_ENDED_GUIDANCE_CODES` (2 codes), a `withheld` expression and a doc paragraph.
- `AdmissionPanel.tsx`: its one `RefusalBlock` render passes `atOpen`.
- `ConsolePanel.tsx`: `ConsoleRow`'s class-a render passes `atOpen={vm.commandLabel === "open_project" || vm.commandLabel === "open_dataset"}`.

6. Green at the head, all in holds:
- vitest of the two files (r-07-green.log): `Test Files 2 passed (2)`, `Tests 21 passed (21)`.
- `npm run verify` (r-08-verify.log), exit 0: `Test Files 128 passed (128)`, `Tests 1630 passed (1630)`.
- `node --test` on the scripts suite (r-09-nodetest.log), exit 0: `cancelled 0`.

7. Mutations at the head 8e90e4cd, each applied alone, run, then reverted with `git checkout --`. The porcelain was empty after each.
- M1 (S-1: the set holds engine.source_changed alone), r-10-mut1.log: S-1 failed with `AssertionError: engine.source_coverage_lost at an open: expected '<div class="admission-refusal" role="…' not to contain 'admission-refusal-guidance'`. 1 failed, 5 passed.
- M2 (S-1b: guidance withheld at an open for every code), r-11-mut2.log: failed at `AssertionError: engine.axis_order_unestablished keeps its guidance at an open: expected '<div …' to contain 'admission-refusal-guidance'`. 3 tests failed: S-1b, S-4 (`another code keeps its guidance on an open_dataset row: expected null not to be null`) and T-11's Console test (`kept on a dataset open's row: expected null not to be null`).
- M3 (S-2: AdmissionPanel passes no atOpen), r-12-mut3.log: S-2 and S-3 failed at `no guidance at an open` / `no guidance at a dataset open`.
- M4 (S-3: `atOpen={state.options.reopen !== undefined}`), r-13-mut4.log: only S-3 failed, with `AssertionError: no guidance at a dataset open: expected <p …(1)></p> to be null`.
- M5 (S-4: ConsolePanel passes atOpen for open_project only), r-14-mut5.log: S-4 failed with `AssertionError: withheld on an open_dataset row: expected <p …(1)></p> to be null`.
- No mutation left its test green.
- `scripts/plan/verify-mutation.mjs` exists in the tree, but I did not run it. The form's §9 names it over §4, and its form argument is not in this branch's tree. These are observed mutations, not a verify-mutation run.

8. Diff checks, all done by script.
- `git diff --numstat 4e422392 HEAD` lists exactly the 5 files, with nothing under protocol/, kernel/, engine/, src-tauri/, capabilities/, state/, governance/ or docs/, and no KNOWN-LIMITATIONS.md:
  - App.reopen.test.tsx: 41+1 = 42 (§7: 30 to 50)
  - RefusalBlock.test.tsx: 58+1 = 59 (40 to 60)
  - RefusalBlock.tsx: 11+2 = 13 (8 to 16)
  - AdmissionPanel.tsx: 1+1 = 2 (2 to 4)
  - ConsolePanel.tsx: 1+1 = 2 (2 to 4)
  - Product 17 (12 to 24), tests 101 (70 to 110), total 118 (82 to 134). No overrun.
- Caller grep (product files, tests excluded):
  - AdmissionPanel.tsx:563 `<RefusalBlock ... owner={state.owner ?? null} atOpen />`
  - ConsolePanel.tsx:179 `atOpen={vm.commandLabel === "open_project" || vm.commandLabel === "open_dataset"}`
  - RefusalBlock.tsx:34 (prop), :35 (`withheld`), :61 (`SESSION_ENDED_GUIDANCE_CODES = new Set(["engine.source_changed", "engine.source_coverage_lost"])`)

9. Push (`git push -q -u origin HEAD:cut/finding-d-shell-half-refusal-guidance-true-at-an-open`, its own call). ls-remote prints 8e90e4cd6b34c4a24daff7cec76f063ac5fe0da8, and the porcelain is empty. No pull request was opened.

Files read: the form (D:/wt-data/fdshell/read/form.md, whole); RefusalBlock.tsx (whole); the RefusalBlock lines in AdmissionPanel.tsx and ConsolePanel.tsx; the test-file greps in App.reopen.test.tsx and RefusalBlock.test.tsx; r-03, r-05 to r-14 logs.

Off-scope, not done: the form's §5 invalidator 4 stop. The branch is still at 4e422392's base, so nothing moved. Amendment 3 not applied.

REPORT PATH: state/consults/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-code-worker-report-3.md

No call was refused.
