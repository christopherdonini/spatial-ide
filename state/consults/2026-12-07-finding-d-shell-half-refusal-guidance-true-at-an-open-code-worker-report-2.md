# Finding D's shell half: the second code worker's report (stopped at the notice generator, which needs the viewer's build; no test ran)

*Filed by the custodian through a script from the final message of a worker (Sonnet), asked under ADV-2026-12-07-08 item 2 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-08-finding-d-shell-halfs-red-run-void-for-s-2-and-s-3-one-run-after-the-generator-and-d-1-as-amendment-3.md`). The generator's stop is the same fault of the custodian's brief in a second step; ADV-2026-12-07-10 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-10-finding-d-shell-halfs-preparation-as-the-r6-tester-ran-it.md`) rules the checkout's preparation as the tester of R6 on PR 396 ran it; by the facts script its first call was at 2026-12-07T04:03:58.319Z and its last at 2026-12-07T04:04:38.340Z, on claude-sonnet-5-5 alone, its calls Bash 16, Read 4, SubagentHandback 1; the 8 calls the script lists under the main checkout are the Bash tool's starting folder, not a command into it. Received before 2026-12-07T04:05:30Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (4523 bytes, sha256 c1ac14842758866c974ec7cc50cdb2c426e0533014bea3fb42335ce1689cc097). Nothing is changed.*

---

FD CODE 2: STOPPED — step 3: `npm run generate:notice` failed (exit 1); NOTICE.txt was not created, so S-2 and S-3 have had no first run; S-2 and S-3 first run at c503455e: not run.

Nothing is committed, run twice or pushed. Commit T is unchanged.

Step 0, the pre-checks (all passed):
- HEAD is c503455e0ff073778ff66b4195422f2e32f2ecaf, on branch cut/finding-d-shell-half-refusal-guidance-true-at-an-open.
- `git status --porcelain` is empty.
- ls-remote of refs/heads/cut/relink-after-refusal prints 4e422392454b1c1129dddf8401797b3597d759d8.
- Both node_modules folders exist (frontends/shell and renderer/bundle-viewer).
- The form's cmp against a1d6124ed424b81d298ed6bef244def1d94c0c20 printed nothing and exited 0.
- I read the form whole: §10 Amendments 1 and 2 first, then §1 to §9a.

Step 1, disk: C: 48,509 MB free and D: 76,229 MB free, both above the floors.

Step 2, the first run's lines, copied verbatim from D:/wt-data/fdshell/r-03-red.log:
- ` ❯ src/admission/RefusalBlock.test.tsx (6 tests | 2 failed) 280ms`
- `     × at an open the session-ended guidance of engine.source_changed and engine.source_coverage_lost is withheld 11ms` (S-1)
- `     × the Console's open_dataset and open_project rows withhold the session-ended guidance, and keep another code's 19ms` (S-4)
- `AssertionError: engine.source_changed at an open: expected '<div class="admission-refusal" role="…' not to contain 'admission-refusal-guidance'` (S-1)
- `AssertionError: withheld on an open_dataset row: expected <p …(1)></p> to be null` (S-4, at the open_dataset row)
- ` ❯ src/App.reopen.test.tsx (0 test)` and ` FAIL  src/App.reopen.test.tsx [ src/App.reopen.test.tsx ]` and `Error: Failed to resolve import "../generated/NOTICE.txt?raw" from "src/notices/NoticesPanel.tsx". Does the file exist?`
- ` Test Files  2 failed (2)` and `      Tests  2 failed | 4 passed (6)`
- The log has no per-test line for S-1b. Its pass is inferred from the 4 passed of 6 in that file, which are the 3 existing tests and S-1b.

Step 3, the stop:
- Command, in a shared hold (hold log D:/wt-data/fdshell/m-04-hold.txt): `npm run generate:notice` in frontends/shell, log D:/wt-data/fdshell/r-04-notice.log, exit code 1.
- The log's error, copied verbatim: `Error: D:\wt\fdshell\renderer\bundle-viewer\dist-metafile.json does not exist -- run `npm run build` in renderer/bundle-viewer first. It writes this metafile alongside dist/NOTICE.txt; this script reads it rather than re-running esbuild itself or copying notice.mjs's text by hand.` The throw is at frontends/shell/scripts/generateNotice.mjs, line 102.
- `frontends/shell/src/generated/` does not exist, and the porcelain is still empty.
- The shell's package.json has a chain that would build the viewer first. `pretypecheck` and `prebuild` both run `node scripts/buildViewerFirst.mjs && npm run generate:notice`. The brief orders `generate:notice` alone and says to stop if NOTICE.txt is missing, so I did not run `buildViewerFirst.mjs`, `npm run build` or the viewer's build. Each of those is a build the brief did not order.
- The decision for the advisor: whether one worker may run `node scripts/buildViewerFirst.mjs && npm run generate:notice` (the shell's own chain) in a hold, then run the reopen test file once as the first run of S-2 and S-3.

Steps 4 to 9 were not reached. There is no commit C, no green runs, no mutations, no checks and no push. There is no verify-mutation run either, so I have not looked for that command.

Local state: HEAD is c503455e, `git status --porcelain` is empty, and nothing was pushed. Files written are only D:/wt-data/fdshell/m-04-hold.txt and D:/wt-data/fdshell/r-04-notice.log. Nothing under governance/ or state/ was touched.

Pre-gate self-check: not applicable, because no code or gate was reached. The model I observe myself running as is claude-sonnet-5-5, with no override and no context handoff.

Files read, apart from the form (read whole, per the above):
- frontends/shell/src/admission/RefusalBlock.tsx, whole.
- The RefusalBlock render in frontends/shell/src/admission/AdmissionPanel.tsx and the one in frontends/shell/src/console/ConsolePanel.tsx, by grep with context.
- frontends/shell/package.json, the scripts block.
- D:/wt-data/fdshell/r-03-red.log, by grep and in parts.
- The tail of D:/wt-data/fdshell/m-0*-hold.txt, and D:/wt-data/fdshell/r-04-notice.log, its tail.

REPORT PATH: state/consults/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-code-worker-report-2.md

No call was refused.
