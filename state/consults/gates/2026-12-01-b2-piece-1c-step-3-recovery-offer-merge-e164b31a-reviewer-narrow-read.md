# The recovery offer's merge e164b31a: the reviewer's narrow read

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-30T23:24:01Z, and its message was received before 2026-11-30T23:36:49Z (date -u, the hold note). By the facts script, its records run from 2026-11-30T23:23:38Z to 2026-11-30T23:32:26Z, 124 on claude-opus-5-5; its calls: Bash 114, Read 12, Grep 12, SubagentHandback 1; 57 of its calls name the main checkout only as the shell's starting folder. Sha256 of the message as filed: 9eb851cb037048c4f1755d1a778bd79628f6dca6fd6badb141393d9b4a13a44e. This read is no gate verdict and takes no gate-log row. Its words are the reviewer's.*

---

NARROW READ: PR 370's merge e164b31a (reviewer): held; README resolution holds; auto-merges clean; own diff unchanged; own store no launch reaches it; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 4 — cut/b2-piece-1c-step-3-recovery-offer @ e164b31ac2a1efdf866da7445e650a12a94a89f5

Read at D:/wt/recov at e164b31a. HEAD and an empty porcelain were checked before and after. The records were read in D:/wt/read-1201a at 1ad0c8c2. Logs and scripts are in D:/wt-data/recov-nr-1201.

**Short answer:** the README resolution holds on all four points, the three auto-merged files neither lost nor doubled a line, and the piece's own diff is unchanged. No launch in the merged tree can start the app on the user's own store unless the command sets `SPATIAL_E2E_OWN_STORE=1`, so nothing here stops the series. F1 is the one result the series should expect: console's REGRESS' step fails by construction (below).

**What I ran.** Two `git merge-tree --write-tree` runs, which write objects only: trees f1bf544015e4… (409f0c1a with 3bef4ce5) and aca54280fbfb… (f533fadc with 3bef4ce5). One `node --check` of a copy of the merged console.mjs in my data folder; it only parses the file. Everything else was `git show`, `git diff` or `git log`, plus node scripts that read the copies in my folder. No ref, index or working file was written in either worktree.

**Departure:** some log files share a number and differ by suffix (for example nr-01-readme-<rev>.txt and nr-14-*). None was overwritten.

## 1. What the merge resolved (frontends/shell/e2e/README.md)
Checked by nr-04-check.mjs → nr-05-check.txt and nr-06-recon.mjs → nr-07-recon.txt.
- **Six sections: holds.** The branch's lines, from "## Colour by refill…" to the end of 409f0c1a (78 lines, 0-based 909..986), equal e164b31a's 0-based 907..984 byte for byte. Each of the six headings occurs once. The two ruled places of the recorded-declaration section are inside that span.
- **Scratch-store section: holds, and it is the last section.** Main's 5 lines from "## The store of a launched app (scratch store)" equal e164b31a's last 5 lines byte for byte. It is the file's last `## ` heading.
- **Every other line: holds.** With my marker labels, git's own merge gives one conflict block (markers at 0-based 907/986/992) and nothing after it. Lines 0..906 equal e164b31a's 0..906. Taking that prefix, then git's ours side, then one empty line, then git's theirs side reproduces e164b31a exactly (`true`). The one empty line between the sides is the join that ADV-2026-11-30-24 item 6 rules; it is the only line not taken from git's output. The resolved file has no conflict markers. LF only, 0 CR bytes, with a final newline.
- **Size and hash: holds.** 126135 bytes, sha256 faeb7d0a61142c9c7926c62b86bc88d47879c0ca0badccff8b436657c51c950a.
- **The worker's (a) to (e):** my checks above were made independently and agree with them. Its merge-tree id (81cbef1d) differs from mine (f1bf5440). The likely cause is the conflict-marker labels (it named other refs), which change the conflicted blob. The other 45 files' blobs are the same in both.

## 2. Files both sides changed that git merged without a conflict
- `git merge-base --all 409f0c1a 3bef4ce5` prints 8 bases (e9b61547 first), so I did not rely on e9b61547 alone (nr-08 to nr-12).
- Files touched by each side's exclusive non-merge commits overlap in exactly 4 files: KNOWN-LIMITATIONS.md, e2e/README.md, e2e/console.mjs and package.json (nr-11).
- No merge commit exclusive to main carries a combined-diff change. The branch's ones (f533fadc, b018f914, fc6d4b00, 09dfe6b1, e9bd2483, 8ff82cc6) touch no file that main's exclusive commits touch.
- Ten other files differ between 409f0c1a and 3bef4ce5, and the result takes the branch's side for them: engine/README.md, reopen.mjs, commands.rs, admitDataset(.test).ts, surfaceRegistry.ts, openProject.ts, candidateArmSession.ts, kernel/src/project/mod.rs, kernel/tests/project_reopen_skp.rs. Main's exclusive history does not touch any of them; main's blob is an older one.
- **The three auto-merged files** (nr-14, nr-15). In each, the +/- lines from 409f0c1a to e164b31a equal main's own commits' +/- lines exactly, and the lines from 3bef4ce5 to e164b31a equal the branch's own lines exactly:
  - KNOWN-LIMITATIONS.md: 6 lines (main's 85b60b05 and 1e46d08b, item 67) and 50 lines;
  - console.mjs: 48 lines (main's f2788aa5 and edb4e096) and 7 lines (b8c1d7dd); `labelAtFrames`, `labelAfterFrames`, `measureRun` and `stepEcho` are each defined once, and the file parses;
  - package.json: 3 lines (main's 1b6be719) and 2 lines (e572348b); `test:scratch-store` appears once, and `verify` ends `&& npm run test:scratch-store`.
- No line of either side is lost or doubled.

## 3. Whether the piece's own diff is unchanged
- **Means:** `git diff f533fadc 409f0c1a` compared with `git diff aca54280 e164b31a`, where aca54280 is git's merge of f533fadc and 3bef4ce5 by `git merge-tree --write-tree` (objects written, disclosed above).
- **The 45 files other than the README:** the patches are identical, hunk headers, context and `index` blob lines included (nr-26, nr-27).
- **The README:** git's base-side merge also conflicts at the end. I resolved it by the same rule (nr-20 → nr-21). The 10 own lines (one empty line plus the 9-line Recovery offer section) are the same in 409f0c1a and e164b31a. Taking them out of 409f0c1a gives f533fadc. Taking them out of e164b31a gives the base-side resolution (nr-25, all `true`). The raw numstat for the README reads 11/3 only because of the 3 conflict markers and the join line on the unresolved side.
- **Numstat:** before 46 files, 4936 added + 197 deleted = 5133. After, against the base-side resolution, 46 files and 5133. The raw `aca54280..e164b31a` numstat is 46 files, 4937 + 200 = 5137, the README artefact above being the only difference (nr-18). My before numstat equals the worker's mi-01 lines 1–46.
- Every `+` and `-` line of the own diff stands, and no own file gained a line it did not have.

## 4. ADV-2026-11-30-24 item 9 at e164b31a
**(a) Places that start a process** (nr-29, nr-30):
- **lib.mjs:226, `npx tauri dev`, env from `launchEnv()` (lib.mjs:60-69):**
  - `LOCALAPPDATA` comes from `storeForLaunch` (lib.mjs:49-54): the caller's value only with the word (`own`); a value whose last name begins `spatial-` (`kept`); otherwise a `mkdtemp` `spatial-store-*` under `os.tmpdir()` (`fresh`).
  - `SPATIAL_IDE_AUDIT_LOG`: for `fresh`, the caller's value if non-empty, else `<caller's LOCALAPPDATA>\spatial-ide\audit\publish.jsonl` when that is absolute (lib.mjs:67). That is the user's own audit file, by ADV-2026-11-30-22 as the store form's Amendment 3 records. For `kept` or `own`, the caller's value passes through or stays unset.
  - The caller's `LOCALAPPDATA` reaches the app only as `own` or `kept`. `SPATIAL_E2E_OWN_STORE` reaches the app's environment as a copied variable that nothing reads (no reader in src-tauri/src or kernel/src).
- **lib.mjs:310, the measure exe (`attachOrLaunchExe`):** the same `launchEnv()` at :307.
- **lib.mjs:370, the second app (`attachSecondApp`):**
  - env at :368 is `process.env`, plus `LOCALAPPDATA: launchedStore` when set, plus `WEBVIEW2_USER_DATA_FOLDER`;
  - `SPATIAL_IDE_AUDIT_LOG` is the caller's (S3 item, ADV-2026-11-30-23 item 5);
  - when `launchedStore` is null (only after an attach, which needs the word), B gets the caller's `LOCALAPPDATA`. second-open throws at :147 in that case.
- **console.mjs:1154, `spawnSync npm run e2e:regression` and `e2e:admission`:** the caller's environment is inherited whole. The child suites attach, and attach is refused without the word (lib.mjs:55-57, 70-75, 195-196). See F1.
- **Not app launches:** lib.mjs:150 and residency-harness:2226 (taskkill), publish.mjs:249/258 (cargo verify-bundle), source-changed:379 (powershell helper), the `execFileSync` git/netstat/csv reads, and rustdesk-guard/*.ps1 (RustDesk and powershell only).
- **Not the store:** the app's session log does not follow `LOCALAPPDATA`. It goes through src-tauri/src/lib.rs:401 `app_log_dir()`, per ADV-2026-11-30-21 item 1 and README line 991.

**(b) recover.mjs: one folder, kept.**
- recover.mjs:21-22 makes `mkdtemp(tmpdir()/"spatial-recover-")` and sets `process.env.LOCALAPPDATA` to it before importing lib.mjs at :24.
- Each of its three launches calls `attachOrLaunch` (:84), which calls `launchEnv()`. `storeForLaunch` returns `{ dir: <…\spatial-recover-XXXXXX>, kind: "kept" }`. With the word it returns `{ dir: <the same folder>, kind: "own" }`, because the process env was already overwritten.
- No launch can get another folder. An attach (only with the word) is refused by recover.mjs:85-87 itself.

**(c) Fresh or kept, by the code** (the form's §9: every e2e suite, recover.mjs included):
- **Kept, own `spatial-*` folder** (10): admission-remediation (`spatial-textid-store-`), colour-refill, colour, conditions-baseline, conditions, project, recording, recover, reopen, second-open (A, and B through `launchedStore`).
- **Fresh `spatial-store-*` per launch** (20): attributes, command-bar, console, debug-session, export-view, filter-panel, filter, layout, open-fills-fit-view (exe), pan-anchor, publish, recentre-crossing (exe), refusal-contract-baseline, regression, residency-harness (exe or dev), selection, source-changed, source-watch-idle, style, table.

**Own store:** without `SPATIAL_E2E_OWN_STORE=1`, no launch reaches it. The only route is the word (lib.mjs:50), for a suite that does not set its own folder.

## 5. Posture (ADV-2026-11-29-06), for what the merge changed
The merge changed these non-record files: KNOWN-LIMITATIONS.md, the e2e README, console.mjs, lib.mjs, scratchStore.test.mjs, package.json, App.command.test.tsx, CommandBar.tsx (a render-staleness guard, no invoke), and site/. Nothing under docs/09, docs/adr, frontends/shell/src-tauri (capabilities included), protocol, kernel or engine (nr-28; the path-limited diff is empty).
- **(a) docs/09: changes nothing.** The harness's audit-log variable is main's, gated "changes nothing" at dbe28c41 (store form Amendment 4 item 1). The merge adds no line to it.
- **(b) ADR-019 and ADR-020: changes nothing.** No data-plane or origin file is in the merge's diff.
- **(c) What the page may call: changes nothing.** No command, handler or `capabilities/` file is in the diff, and the own diff is unchanged (§3).

## 6. Findings
**F1 — Evidence; the fix changes code (main's harness, not this piece).**
- console.mjs `REGRESS'` (console.mjs:1147-1188, run at :1279) starts `e2e:regression` and `e2e:admission`, which attach to console's own app. Without the word that attach is refused (lib.mjs:55-57, 196; regression.mjs:2597-2603), so REGRESS' fails by construction in this series.
- With the word, console's own launch takes the user's own store (lib.mjs:50).
- The base f533fadc's lib.mjs has no refusal, so the head's red is predictable where the base can be green. That goes to the advisor (ADV-2026-11-30-21 item 2; ADV-2026-11-30-23 item 4). It does not reach the own store.

**F2 — Documentation; no code change. Unruled draft text, main's section.**
- README.md:991 says "the five suites that make their own folder"; at e164b31a ten suites do (§4(c)).
- Old: `(the five suites that make their own folder, or a tester's folder so named)`
- New: `(the suites that make their own folder, or a tester's folder so named)`
- Clause check: it is true at e164b31a (10 suites set a `spatial-*` folder) and on main (5).
- Changing this section on the branch would make it a section both sides changed, which ADV-2026-11-30-24 item 8 sends to the advisor. I suggest landing it in the S3 node on main.

**F3 — Documentation; no code change. Same section and the same route.**
- "the four suites that read the session log" leaves out colour-refill, which reads it from its inherited `LOCALAPPDATA` (colour-refill.mjs:31-33), and conditions-baseline, which reads it under its scratch folder (F4).
- Old: `the four suites that read the session log (\`regression\`, \`residency-harness\`, \`source-changed\`, \`source-watch-idle\`) build its folder`
- New: `the suites that read the session log (\`regression\`, \`residency-harness\`, \`source-changed\`, \`source-watch-idle\`, \`colour-refill\`; \`conditions-baseline\` reads it under its own scratch folder, where the app does not write it) build its folder`
- Old: `leaves the four suites that read the session log looking for it under that folder`
- New: `leaves the suites that build the session log's folder from it looking for it under that folder`
- Each Old occurs once in the file. Clause check: colour-refill builds its log folder from the inherited `LOCALAPPDATA`; conditions-baseline builds it from `SCRATCH`.

**F4 — Correctness of test code; the fix changes code in milestone 5 PR A's file, which is in the piece's base, not in its own diff, and not changed by the merge.**
- conditions-baseline.mjs:30 sets `LOG_DIR` under `SCRATCH`. The app writes its session log through `app_log_dir()`, which does not follow the variable; that rests on ADV-2026-11-30-21 item 1 and README:991, not on a run of mine.
- So `sourceChangedTerminals()` (:84) is always 0, and its "S-3 at 2" allowance can never apply.
- This is for the series' reading and for PR A's owner.

**Notes, no class:**
- The merge base has 8 commits, not one.
- The Signed-off-by line on e164b31a follows the repo's DCO pattern: 409f0c1a, f533fadc and 3bef4ce5 carry one too.

Paths: D:/wt-data/recov-nr-1201/nr-05-check.txt, D:/wt-data/recov-nr-1201/nr-07-recon.txt, D:/wt-data/recov-nr-1201/nr-18-own-before.numstat, D:/wt-data/recov-nr-1201/nr-18-own-after.numstat, D:/wt-data/recov-nr-1201/nr-25-readme-own.txt, D:/wt-data/recov-nr-1201/nr-28-posture-paths.txt, D:/wt-data/recov-nr-1201/nr-30-launch-calls.txt, D:/wt/recov/frontends/shell/e2e/lib.mjs, D:/wt/recov/frontends/shell/e2e/recover.mjs, D:/wt/recov/frontends/shell/e2e/console.mjs, D:/wt/recov/frontends/shell/e2e/conditions-baseline.mjs, D:/wt/recov/frontends/shell/e2e/README.md
