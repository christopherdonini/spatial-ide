# The scratch-store node's correction round 2: the worker's report, at dbe28c41

*Filed by the custodian from the worker's two final messages, byte for byte below the rule, with the two-space indent the harness adds removed. Run facts by the facts script (no transcript was opened): first 2026-11-30T20:22:37.843Z, last 2026-11-30T20:38:57.795Z, models {"claude-sonnet-5-5":64}, tools {"Bash":70,"Read":2,"Write":4,"SubagentHandback":3}, main-checkout matches {"cwd/Bash":35}. Part 1 was received before 2026-11-30T20:34:16Z, and Part 2 before 2026-11-30T20:39:17Z (date -u, the hold note). The custodian rules nothing here.*

*Part 1 held the commit by the brief's guard until the store form's Amendment 3 was on main. The custodian then told the worker to go on. Sha256 of Part 1: 15a8502d70886750bd311b659395342b44d090db7e1369357a89ffa5adadad7f; of Part 2: ecc07585ba1249c1492fb73754b64945b6521535436b35a6c4f1a4733df2e522.*

---

## Part 1

READY, NOT COMMITTED: the commit guard printed 0 for '^## Amendment 3 ' on origin/main, so I did not commit or push. Everything else is done and left uncommitted in D:/wt/scratchstore (HEAD still 9e6704cc). The commit message is written at D:/wt-data/scratchstore/fix2/msg.txt.

Way:
- lib.mjs launchEnv sets child.SPATIAL_IDE_AUDIT_LOG = join(<inherited LOCALAPPDATA>, "spatial-ide", "audit", "publish.jsonl").
- It does so only when kind === "fresh", the env has no SPATIAL_IDE_AUDIT_LOG (an empty value counts as unset), and the inherited LOCALAPPDATA is non-empty and isAbsolute.
- If the inherited LOCALAPPDATA is unset, empty or not absolute, nothing is set. The kernel then falls back to its own default.
- A kept folder or the own store changes nothing from main.
- I read kernel resolve_log_path only through your description, not the file.

Files changed:
- lib.mjs: the one line, an isAbsolute import, and appStoreDir removed. launchedStore stays, because the exe launcher still uses it.
- scratchStore.test.mjs: the appStoreDir import and assertion removed, two tests added.
- README.md: the section "The store of a launched app" and the publish entry now say the audit log stays in the user's own store, set by SPATIAL_IDE_AUDIT_LOG in the launched app's environment unless the command set it.
- publish.mjs and selection.mjs are back to d05b5fa3's bytes, restored by git checkout. They show as staged, and `git diff d05b5fa3` against them is empty.

Tests (node --test e2e/scratchStore.test.mjs):
- Red, with lib.mjs as at 9e6704cc: pass 6, fail 1 (red.log). a_fresh_store_keeps_the_own_audit_log failed. a_set_audit_log_is_kept passed there, because the env spread already keeps the value.
- Green, with the change: pass 7, fail 0 (green.log).
- Mutation, with the SPATIAL_IDE_AUDIT_LOG line removed: pass 6, fail 1 (mutation.log). a_fresh_store_keeps_the_own_audit_log went red. I put the line back; green is confirmed in verify.log.

Budget, `git diff --numstat d05b5fa3`:
- README.md 11/7
- lib.mjs 41/6
- scratchStore.test.mjs 68/0
- package.json 2/1 (from an earlier round)
- Total 4 files, 122 insertions and 14 deletions, so 136 lines against 150, and 4 files against 8.
- CR bytes: 0 in each of the four files.

Verify: npm run verify exited 0, run in one shared hold, log at verify.log. It included test:scratch-store, pass 7, fail 0. df before: C 42235 MB, D 45689 MB. After: C 42210 MB, D 45689 MB.

Departures: none. I added the unstaged files with `git add -N` for the diff, and the restored publish.mjs and selection.mjs sit staged from the checkout. Nothing has been committed or pushed. Waiting for your go-ahead.

## Part 2

PUSHED: dbe28c41
Guard: after the fetch, the grep for '^## Amendment 3 ' on origin/main printed 1.
Commit: dbe28c41, "test: e2e-suites-run-on-a-scratch-store-by-their-own-code, correction round 2: a launched app's audit log stays in the user's own store (ADV-2026-11-30-22 item 4)". It was made with `git commit -s -F`.
Push: 9e6704cc..dbe28c41 cut/e2e-suites-scratch-store -> cut/e2e-suites-scratch-store.
Numstat over d05b5fa3...HEAD, per file:
- README.md 11/7
- lib.mjs 41/6
- scratchStore.test.mjs 68/0
- package.json 2/1
- Total: 4 files, 122 insertions and 14 deletions, so 136 lines against 150, and 4 files against 8. publish.mjs and selection.mjs are not in the diff; they are back at d05b5fa3's bytes.
Departures: none. The commit itself shows 5 files (24 insertions, 15 deletions) because it includes the restored publish.mjs and selection.mjs. Relative to 9e6704cc they changed, and relative to d05b5fa3 they do not. Nothing else was changed after my first report.
