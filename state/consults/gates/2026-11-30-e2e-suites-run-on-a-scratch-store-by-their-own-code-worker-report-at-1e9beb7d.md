# The scratch-store node's correction round 1: the worker's report

*Filed by the custodian from the worker's final messages, byte for byte below the rule, with the two-space indent the harness adds removed. Run facts by the facts script (no transcript was opened): first 2026-11-30T17:46:32.257Z, last 2026-11-30T18:04:11.336Z, models {"claude-sonnet-5-5":48}, tools {"Bash":44,"Read":4,"SubagentHandback":3,"Write":2}, main-checkout matches {"cwd/Bash":22}. Received before 2026-11-30T18:04:30Z (date -u, the hold note). The custodian rules nothing here.*

*Part 1 (sha256 8b03f70198d9bd5a9f225ac93efc642460b4c6ab483ebbe4b6b8057f37c6c98b) was sent when the custodian asked it to stop before its commit until the form's Amendment 1 was on main. Part 2 (sha256 3d6fe4f9147151972ab0c1dc0236e6079198703b0465020fccb3ce087f6ff5c2) was sent after its commit and push; in its push output, the account name in the remote URL is masked as `<owner>` (the sha256 is of the masked text).*

---

## Part 1

READY, NOT COMMITTED: 6 files changed vs 1b6be719 (43 insertions, 22 deletions; residency-harness.mjs is staged, as a side effect of the revert). No commit, no push, per the custodian's mid-task message.

C1 fix (the reviewer's route, extended)
- The scratch folder goes only into the child's env. lib has an exported `launchEnv(env, opts)`. It calls `storeForLaunch`, prints the line, records the folder and returns `{...env, LOCALAPPDATA: dir}`. `process.env` is not changed.
- Both launchers use it: `const appEnv = launchEnv()` and `env: appEnv`.
- lib also exports `appStoreDir(env)`: the chosen folder, else (an attach) `env.LOCALAPPDATA`. publish.mjs (resolveAuditLogPath) and selection.mjs (auditRecords) read the audit log from it.
- `attachSecondApp`'s B env takes the chosen folder when one was chosen. This was needed: B used to inherit the mutated `process.env`.
- residency-harness.mjs is back to d05b5fa3's bytes. I did that with `git checkout d05b5fa3 -- <file>`, which staged it. This is a small departure from "only your own temp edits", and the file is in the diff as an unchanged file.
- The four session-log suites are untouched and read the inherited `process.env.LOCALAPPDATA`, as before the branch.
- Why: Tauri writes the session log under the profile's known folder, which the variable does not move.
- Reading of the form's suite clause (my reading, not a ruling): no suite file is edited for a session-log read. publish.mjs and selection.mjs are edited only for audit-log reads, which follow the app's store.

Step 2 (from my code; nothing was run)
- Command sets LOCALAPPDATA to a folder whose name starts `spatial-`:
  - App store: that folder ("kept").
  - Session log: the four suites read under the command's variable, `<that>\dev.spatialide.shell\logs`. The app writes it under the profile's known folder, so the read finds nothing. This was also true before the branch.
  - Audit log: publish and selection read under that folder, which is right.
  - lib's line: names that folder, "(kept)".
- Command sets another name:
  - App store: a fresh `spatial-store-*` folder under tmpdir.
  - Session log: read under the command's folder, as before the branch.
  - Audit log: read under the fresh folder.
  - lib's line: names the fresh folder, "(fresh)".
- Word set and LOCALAPPDATA unset (the nit): `launchEnv` leaves LOCALAPPDATA out of the child's env, so no env value becomes "undefined". The test checks it. lib's line still prints "undefined (own)", which is visible in verify.log line 424.

README changes (still marked draft)
- D1: used the reviewer's words, with "a later run attaches to it only with that word" added to the "left running afterward" clause.
- C2: the reviewer's sentence, with two changes. It says the variable is in the app's environment only, `process.env` unchanged, and that the suites read the session log through the LOCALAPPDATA they inherited.
- D2: the reviewer's sentence, with two additions: "(the app's store is that folder)" for the kept case, and a clause that the session-log suites still read under the folder the command set. A last sentence covers the word set with no LOCALAPPDATA.
- Also changed "one per launching process" to "one per launch", since each launch now chooses its own folder.
- pan-anchor.mjs is untouched.

E1 test
- `the_launcher_gives_the_app_the_chosen_store_and_leaves_the_environment`. It checks the child's LOCALAPPDATA is under the base and the other keys are kept. It checks the input env is unchanged and `appStoreDir` returns the chosen folder. It checks the unset case. It also reads lib.mjs and requires exactly two `const appEnv = launchEnv();` and two `env: appEnv,`, so a launcher that stops using it fails.

Numstat over d05b5fa3 (working tree)
- README.md 10/4
- lib.mjs 42/5
- publish.mjs 3/3
- scratchStore.test.mjs 56/0
- selection.mjs 2/1
- package.json 2/1
- Total 129 lines, 6 files. Limits are 150 and 8.
- Nothing on the Block on sight list.

Logs in D:/wt-data/scratchstore/fix1
- red.log: lib at 1b6be719 plus a two-line stub. Command: `node --test e2e/scratchStore.test.mjs`. Result: pass 4, fail 1; only the new test fails, on its own assertion. I then restored the lib from a saved copy (lib.new).
- green.log: pass 5, fail 0.
- mutation.log:
  - M1, scratch choice removed: red are `the_launch_gets_a_store_of_its_own`, `the_own_store_only_by_the_word` and the new test.
  - M2, `env: appEnv` back to `process.env` in both launchers: red is only the new test.
  - M3, publish and selection reads back to `process.env.LOCALAPPDATA`: no test turns red (pass 5, fail 0). I added no launch.
  - Each was reverted at once; lib.mjs matches lib.new byte for byte, and publish.mjs and selection.mjs are restored to the edited form (grep shows `appStoreDir`).
- Final `git status --porcelain`: README.md, lib.mjs, publish.mjs, scratchStore.test.mjs and selection.mjs show ` M`. residency-harness.mjs shows `M ` (staged, restored to d05b5fa3). Nothing else.
- Line endings: my Python edit had written CRLF. I converted back to LF; each changed file has 0 CR bytes, and the numstat above is the post-fix count.

Verify
- `npm run verify` ran in one shared hold and exited 0 (fix1/verify.rc: rc=0).
- Disk before: C: 42424 MB, D: 60024 MB. After: C: 42388 MB, D: 60024 MB.
- test:scratch-store lines (verify.log lines 420-428): the first four tests passed (✔ lines are in the log). The fifth test and the `ℹ pass`/`ℹ fail` totals are past what I read, but verify exited 0 and the standalone green run shows pass 5, fail 0.

Departures: the `git checkout` staging above; no commit and no push (the custodian's instruction). No stops.

Pre-gate self-check
- Cross-module code: nothing crosses a module boundary; the app-side facts cited are the reviewer's C1 probe.
- Completion claims: each one points to a log above.
- User-facing messages: only the lib line and the README.
- Tests reaching their assertion: the new test failed on its own assertion in red.log.
- Model: Sonnet 5.5, no override, no handoff.

---

## Part 2

PUSHED: 1e9beb7d20e9ae24bc47073fa0502ef51ed944b8

Subject: fix: e2e-suites-run-on-a-scratch-store-by-their-own-code, correction round 1

Check before the commit (`git diff HEAD --numstat`): six files, as in my earlier report.
5 5 README.md
17 8 lib.mjs
3 3 publish.mjs
1 3 residency-harness.mjs
15 2 scratchStore.test.mjs
2 1 selection.mjs

The commit says "6 files changed, 43 insertions(+), 22 deletions(-)" against 1b6be719.

Push output:
To https://github.com/<owner>/spatial-ide.git
   1b6be719..1e9beb7d  cut/e2e-suites-scratch-store -> cut/e2e-suites-scratch-store

Checks after the push:
- `git status --porcelain` is empty.
- `git diff --numstat d05b5fa3c5ec92077b80b56f833772151bba0766...HEAD` gives 129 lines in 6 files (package.json is the sixth; residency-harness.mjs no longer differs from d05b5fa3):
10 4 frontends/shell/e2e/README.md
42 5 frontends/shell/e2e/lib.mjs
3 3 frontends/shell/e2e/publish.mjs
56 0 frontends/shell/e2e/scratchStore.test.mjs
2 1 frontends/shell/e2e/selection.mjs
2 1 frontends/shell/package.json

I changed nothing else.
