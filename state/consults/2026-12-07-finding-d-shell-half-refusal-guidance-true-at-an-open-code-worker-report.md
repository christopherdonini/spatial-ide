# Finding D's shell half: the first code worker's report (stopped at its red run: the reopen test file did not load; S-1 and S-4 red, S-1b green; commit T c503455e, not pushed)

*Filed by the custodian through a script from the final message of a worker (Sonnet), asked under ADV-2026-12-07-07 item 3 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-07-finding-d-shell-halfs-amendment-2-the-architects-four-pairs-a-declaration-before-code-and-g3s-commit-as-read.md`). The red run's load failure is a fault of the custodian's brief, which ran the tests with no notice generator; ADV-2026-12-07-08 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-08-finding-d-shell-halfs-red-run-void-for-s-2-and-s-3-one-run-after-the-generator-and-d-1-as-amendment-3.md`) rules it void for S-2 and S-3 alone; by the facts script its first call was at 2026-12-07T03:58:14.474Z and its last at 2026-12-07T04:00:05.350Z, on claude-sonnet-5-5 alone, its calls Bash 46, Read 4, SubagentHandback 1; the 23 calls the script lists under the main checkout are the Bash tool's starting folder, not a command into it. Received before 2026-12-07T04:00:31Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (4725 bytes, sha256 85c34f93c3d68786f9e36dfa35856f68c2e3a31fbc2587980bf5489341639cb9). Nothing is changed.*

---

FD CODE: STOPPED — P-2 red run gave an outcome other than §5's: App.reopen.test.tsx failed to load (src/generated/NOTICE.txt missing), so S-2 and S-3 were never reached; commit C not made, nothing pushed; red at c503455e0ff073778ff66b4195422f2e32f2ecaf (local only)

Step 0/1: HEAD 4e422392, branch cut/finding-d-shell-half-refusal-guidance-true-at-an-open, porcelain empty, ls-remote of cut/relink-after-refusal prints 4e422392. Free space: C: 48516 MB, D: 76489 MB (both over the floors).
Step 2: PR 363's head is 4e422392, so nothing differs and no diff was needed. refusalGuidance in formatRefusal.ts has the 8 case labels of §2a (source_coverage_lost, source_changed, identity_ordinal_partitioned_unsupported, geographic_crs_not_publishable, internal_inconsistency, crs_assertion_conflict, and the two axis-order codes) plus the null default. No stop from invalidator 4.
Step 3: npm ci in frontends/shell (r-01-npmci-shell.log) and renderer/bundle-viewer (r-02-npmci-viewer.log), each in a hold, exit 0. The only warning is esbuild's allowScripts note.
Step 4: Commit T c503455e (signed off, test files staged by path). New tests:
- RefusalBlock.test.tsx: S-1, S-1b, S-4 (+58/-1; the -1 is the import line widened for the coverage-lost constant; inside §7's 40 to 60).
- App.reopen.test.tsx: S-2, S-3, plus the harness change (an `openRefusals` queue in `mocks`, emptied in the existing beforeEach reset line, thrown as SkpCallError by `openDataset`); +41/-1, inside 30 to 50.
- Each has a RECORDED MUTATION comment with Expected failure. The coverage-lost value is built from REAL_SOURCE_COVERAGE_LOST_PRE_CHECK_REFUSAL_DETAIL split at the first ": ". S-1, S-1b, S-2 and S-3 use the wire fixture v0-error-source_changed.json (S-4 only the kept axis-order code is inline).
Red run: r-03-red.log, `npx vitest run src/admission/RefusalBlock.test.tsx src/App.reopen.test.tsx` in a hold, exit 1. Result: 2 failed, 4 passed in RefusalBlock.test.tsx. App.reopen.test.tsx: "Failed Suites 1", 0 tests.
- S-1 fails at the first assertion, as §4 says: `AssertionError: engine.source_changed at an open: expected '<div class="admission-refusal" role="…' not to contain 'admission-refusal-guidance'`, at RefusalBlock.test.tsx line 148, col 106.
- S-4 fails at the open_dataset row, as §4 says: `AssertionError: withheld on an open_dataset row: expected <p …(1)></p> to be null`, at RefusalBlock.test.tsx line 184, col 128.
- S-1b passes, as P-2 says.
- S-2 and S-3 did not run: `FAIL  src/App.reopen.test.tsx [ src/App.reopen.test.tsx ]` / `Error: Failed to resolve import "../generated/NOTICE.txt?raw" from "src/notices/NoticesPanel.tsx". Does the file exist?` (NoticesPanel.tsx line 17).
Cause: frontends/shell/src/generated/ is gitignored and built by `npm run generate:notice`. package.json has `pretest` = `npm run build`, and `build` runs `generate:notice`. The brief's command, plain `npx vitest run`, skips that, and a fresh checkout has no generated folder. I did not re-run, did not run the generator, and changed nothing else (the brief says run nothing again to get a red, and any other outcome stops the work).

Steps 5 to 9 not done: no commit C, no green runs, no mutations, no numstat check, no push. The custodian needs to decide how the missing generated file is produced, for example by running `npm run generate:notice` in a hold, or by running `npm test` (pretest builds). Then App.reopen's red needs a fresh decision on whether it is allowed once more, since the first run already used the one red.

Also found:
- CI's node --test command (step 6), from .github/workflows/governance-ci.yml: `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"` (run from the repo root).
- D-1 from the narrow read: not applied, nothing under governance/ or state/ changed.
- Caller grep, mutations, numstat: not run.

Files read: the form (all, via D:/wt-data/fdshell/read/form.md); frontends/shell/src/admission/RefusalBlock.tsx (whole), formatRefusal.ts (case labels), RefusalBlock.test.tsx (whole), App.reopen.test.tsx (whole), AdmissionPanel.tsx (lines around the RefusalBlock render and handlePick), ConsolePanel.tsx (the RefusalBlock render), console/recorder.ts (record, resolveRefused), testUtils/terminalShapes.ts (the two detail constants), package.json (scripts); .github/workflows/governance-ci.yml (the node --test step).

Local state: `git status --porcelain` empty. HEAD is c503455e (one commit above 4e422392); no origin branch exists. Logs and holds are in D:/wt-data/fdshell (r-01 to r-03, m-01 to m-03, msg-T.txt).

REPORT PATH: state/consults/2026-12-07-finding-d-shell-half-refusal-guidance-true-at-an-open-code-worker-report.md

No call was refused.
