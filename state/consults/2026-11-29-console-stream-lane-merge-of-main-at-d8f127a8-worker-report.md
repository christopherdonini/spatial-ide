# PR 359, the console's stream lane: main taken in at d8f127a8, the worker's report

*Filed by the custodian: the worker's hand-back for the merge commit d8f127a8143b32e89a539bce147015d891d24b7b on cut/console-stream-lane, its first parent the branch's 1b7c220b9f102088132ced998cfaaa32f1d04610 and its second main's 3aa8932786ed320f829c1bdd624b3957fcc87914, made in C:/dev/wt/console67 under ADV-2026-11-29-05 item 6 (ii) and ADV-2026-11-29-12. By the facts script, the worker (claude-sonnet-5-5)'s records run from 2026-11-29T16:43:19.247Z to 2026-11-29T17:20:19.518Z (46 on claude-sonnet-5-5); its tool calls were 60 Bash, 1 SubagentHandback; its calls that name the main checkout, by how the script finds them: 30 by cwd (cwd: the main checkout only as the working folder its shell started in). Its hand-back is below as received, with the harness indent removed: 5565 bytes, sha256 a46904d5e36061bf41bcc749d39d6bf823eefead86b4f8990f13656f3971fe5f. Its logs are in D:/wt-data/console67/mm-1129, outside the repository.*

---

PUSHED MERGE d8f127a8143b32e89a539bce147015d891d24b7b

Step 1 (mm-01-before.txt): HEAD 1b7c220b9f102088132ced998cfaaa32f1d04610; origin/cut/console-stream-lane the same; porcelain empty; origin/main (M) 3aa8932786ed320f829c1bdd624b3957fcc87914; merge-base 4b9fd558d0437b3249e1bba58334a6d55074c199. Disk: C: 41682 MB free, D: 71036 MB (both above the floors).

Step 2: merge clean ('ort', no conflict), rc 0; the message ends with the Co-Authored-By line and git's own Signed-off-by. The log is D:/wt-data/console67/mm-1129/mm-02-merge.log. It is 243 files, 24557 insertions, 296 deletions. Most of it is create-mode lines under state/ and governance/forms/. I did not paste all of it. The lines for other paths are below.
Cargo.lock 64; KNOWN-LIMITATIONS.md 5; ADR-018-what-cancellation-acknowledged-means.md +6; engine/README.md 6; engine/src/cancel.rs 362; engine/src/trace.rs 5; engine/tests/cancel_request_stamp.rs +199; engine/tests/slice.rs 6; frontends/shell/package-lock.json +41; package.json +1; src-tauri/src/commands.rs +11; src-tauri/src/publish.rs +12; src/App.command.test.tsx +29; admission/admitDataset.test.ts +34; admission/admitDataset.ts 37; canvas/recentreBudget.property.test.ts +176; command/CommandBar.tsx +6; project/openProject.test.ts 114; project/openProject.ts 14; residency/candidateArmSession.mintWindow.test.ts +492; residency/candidateArmSession.ts 97; streaming/wire.property.test.ts +94; kernel/CANCELLATION-AND-TRACING.md +8; kernel/README.md 4; kernel/src/project/mod.rs 226; kernel/tests/project_reopen_skp.rs 48; skp_admission.rs 66; skp_filter_cancellation.rs 51; protocol/data-plane/Cargo.toml +1; proptest-regressions/wire_properties.txt +7; tests/wire_properties.rs +138; scripts/plan/verify-cites-shortened-target.json 13; governance/CUSTODIAN-QUEUE.json/.md, PLAN.yaml, and 24 governance/forms/** files (CONSOLE-STREAM-LANE-PREREGISTRATION.md +72 among them); site/data/plan.json, site/index.html; state/CUT-STATE.md; state/gate-log.json; the rest are state/consults, state/directives and state/drafts files.

Step 3 (mm-03-changes.txt, 259 lines; the full numstat is in that file, the second output is whole below):
frontends/shell/ and KNOWN-LIMITATIONS.md paths changed, `git diff --name-only HEAD^1 HEAD -- frontends/shell KNOWN-LIMITATIONS.md`:
KNOWN-LIMITATIONS.md
frontends/shell/package-lock.json
frontends/shell/package.json
frontends/shell/src-tauri/src/commands.rs
frontends/shell/src-tauri/src/publish.rs
frontends/shell/src/App.command.test.tsx
frontends/shell/src/admission/admitDataset.test.ts
frontends/shell/src/admission/admitDataset.ts
frontends/shell/src/canvas/recentreBudget.property.test.ts
frontends/shell/src/command/CommandBar.tsx
frontends/shell/src/project/openProject.test.ts
frontends/shell/src/project/openProject.ts
frontends/shell/src/residency/candidateArmSession.mintWindow.test.ts
frontends/shell/src/residency/candidateArmSession.ts
frontends/shell/src/streaming/wire.property.test.ts
Whole-diff numstat (HEAD^1 to HEAD), non-state/ lines, in added/deleted form: Cargo.lock 62/2; KNOWN-LIMITATIONS.md 2/3; engine/src/cancel.rs 350/12; admitDataset.ts 34/3; openProject.test.ts 112/2; openProject.ts 9/5; candidateArmSession.ts 59/38; kernel/src/project/mod.rs 222/4; skp_admission.rs 13/53; skp_filter_cancellation.rs 11/40; the other lines match the stat above; the byte-exact full list is in mm-03-changes.txt.

Step 4 (checks at the merge commit). A process slip: my first chain printed only the first exit code in my view (node --test rc=0, "fail 0" in mm-04.log), so I re-ran the other seven with exit codes written to file (mm-12-rcs.txt). Same commit, tree unchanged. The re-run's exit codes are:
- node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs" (CI's form, governance-ci.yml): rc 0 (mm-04.log, fail 0, cancelled 0)
- node scripts/plan/verify-cites.mjs: rc 0 (mm-13)
- node scripts/plan/verify-quotes.mjs: rc 0 (mm-14)
- node scripts/plan/verify-test-claims.mjs: rc 0 (mm-15)
- node scripts/plan/verify.mjs: rc 0 (mm-16)
- node scripts/plan/queue.mjs --check: rc 0 (mm-17)
- node scripts/plan/site.mjs --check: rc 0 (mm-18)
- node scripts/plan/moved-map.mjs --check: rc 0 (mm-19)
No failures, so no last-30-lines. Porcelain empty after the checks.

Step 5: `git push -q origin cut/console-stream-lane` printed nothing and succeeded; HEAD equals origin/cut/console-stream-lane at d8f127a8143b32e89a539bce147015d891d24b7b.
Push runs listed once (`gh run list`): none yet at the new head. All ten listed are at older heads: 1b7c220b: 45918691148 DCO sign-off, 45918691075 Product CI — shell, 45918691058 Exposure scan, 45918691084 and 45918686515 Ported notices, 45918685718 Governance CI — plan, queue, site, all completed/success; 8b8c3881: 45123807673 Ported notices, 45123807587 Product CI — shell, 45123807605 DCO sign-off, 45123807609 Exposure scan, all completed/success. I did not wait or poll.

Porcelain after: empty.
Departures: the re-run of the seven checks (above); I waited on logs with polling loops, and several of my wait commands moved to background after 180 s; no background task's output file was read. Mine and git's own Signed-off-by line names the git user (git wrote it from its config); I typed none. Stops: none. Logs are in D:/wt-data/console67/mm-1129 (mm-01 to mm-19 plus mm-12-rerun.sh, mm-12-rcs.txt).
Self-check: no cross-module code, no completion claim beyond the logged exit codes, no user-facing text, no tests added. Model: Sonnet 5.5 as the definition gives, no override, no handoff.
