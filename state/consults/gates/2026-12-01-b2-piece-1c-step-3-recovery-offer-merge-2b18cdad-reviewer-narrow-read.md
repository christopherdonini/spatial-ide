# The recovery offer's merge 2b18cdad: the reviewer's narrow read

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T05:21:34Z, and its message was received before 2026-12-01T05:27:44Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T05:21:19Z to 2026-12-01T05:26:36Z, 69 on claude-opus-5-5; its calls: Bash 50, Read 18, Grep 10, SubagentHandback 1; 25 of its calls name the main checkout only as the shell's starting folder. 13999 bytes, sha256 76b30a89609008ef4e2107876b967c8b7e0815685beb6f8cce8fb04ac73ddea8. This read is no gate verdict and takes no gate-log row. Its words are the reviewer's.*

---

NARROW READ: PR 370's merge 2b18cdad (reviewer): held; tree git's own merge; auto-merges clean; own diff unchanged; own store no launch or attach reaches it; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 3 — cut/b2-piece-1c-step-3-recovery-offer @ 2b18cdad1a41a6836a17be44982c51cfdb17447f

I read the code at D:/wt/recov at 2b18cdad. I checked HEAD and an empty porcelain before and after. I read the records at D:/wt/read-1201m at fcdc76d4. My logs and scripts are in D:/wt-data/recov-nr2-1201 (nr-01 to nr-11).

**Short answer:** the merge is git's own and loses or doubles no line, and the piece's own diff is unchanged. Without `SPATIAL_E2E_OWN_STORE=1`, no suite in the merged tree starts or attaches the app on the user's own store. Nothing here stops the series. The three findings are Documentation, and none changes code. F1 and F2 are places the advisor has already ruled.

**What I ran.** Three `git merge-tree --write-tree` runs, which write objects only:
- e164b31a with 79b76a11 gave tree 6282127d, which already existed.
- f533fadc with 3bef4ce5 gave aca54280.
- f533fadc with 79b76a11 gave 77b38d56.

Everything else was `git show`, `git diff`, `git log`, `git merge-base`, grep, awk, and two node scripts that read copies in my folder. I wrote no ref, index or working file. **Departure:** nr-08's first check printed `false` for "409f minus own == f533" because I sliced 11 lines instead of 10. nr-09 redoes it with 10 lines and prints `true`. I overwrote neither file.

## 1. The merge (nr-01, nr-03, nr-08)
- **Tree:** `git rev-parse 2b18cdad^{tree}` and `git merge-tree --write-tree e164b31a 79b76a11` both print 6282127dac62f9afbfbebb32ad0fb30f916bf8de, with rc 0. The merge base is 3bef4ce5814ceabf50a93473b6bcf888ddfdfce5.
- **Main's changes since the base:** 34 files. Six are outside state/ and governance/: the four e2e files, site/data/plan.json and site/index.html.
- **Files both sides changed:** only frontends/shell/e2e/README.md and console.mjs. lib.mjs and scratchStore.test.mjs are main's alone.
- **Each side survives whole.** For all four e2e files, two comparisons of `-U0` +/- lines print SAME:
  - main's lines (3bef4ce5..79b76a11) against the merge's (e164b31a..2b18cdad);
  - the branch's lines (3bef4ce5..e164b31a) against the merge's other side (79b76a11..2b18cdad).
- **Line counts add up** (base / e164 / 79b7 / 2b18):
  - README: 912 / 991 / 914 / 993, so 912 + 79 + 2 = 993.
  - console.mjs: 1319 / 1320 / 1321 / 1322.
  - lib.mjs: 754 / 754 / 766 / 766.
  - scratchStore.test.mjs: 68 / 68 / 101 / 101.
- No line of either side is lost or doubled.
- **README at 2b18cdad:**
  - The last `## ` heading is "The store of a launched app (scratch store)" at line 987, so the scratch-store section is still the file's last section (ADV-2026-11-30-24 item 8).
  - No heading is duplicated and there are no conflict markers.
  - 127416 bytes, 0 CR, with a final LF; sha256 135f48d2e2887db34390f0d520c007e0af9addba3b4789351dab4b3469c16e99.
- **console.mjs:** main's hunks (the import at :52, `runSuite(…, session)` at :1152-1160, `stepRegress(session)` at :1176-1183, and the call at :1281) and the branch's ECHO' `set_aside_file_id` lines (:353-354, :379, :385) each occur once.

## 2. The piece's own diff (nr-05, nr-06, nr-09)
- **Means:** I compared `git diff aca54280 e164b31a` (before) with `git diff 77b38d56 2b18cdad` (after), where each left side is git's merge of f533fadc with that main.
- **The 45 files other than the README:** the after patch is byte-identical to the before patch, `index` lines included. It is also identical to `git diff f533fadc 409f0c1a` once the `index` lines are left out.
- **README:** the only difference between the before and after patches is the conflict artefact on main's side of the unresolved base-side merge. That is main's paragraph and the marker label (3bef4ce5 → 79b76a11), not an own line.
  - The 10 own lines (one empty line plus the 9-line Recovery offer section) are the same in 409f0c1a and 2b18cdad.
  - Taking them out of 409f0c1a gives f533fadc. Taking them out of 2b18cdad gives the base-side resolution of 77b38d56 (prefix, ours, one empty line, theirs).
- **Numstat:**
  - Raw: 46 files, 4937 + 200, before and after; the two numstat files are identical.
  - Resolved: 46 files, 4936 + 197 = 5133, before and after. f533fadc..409f0c1a also gives 46 / 4936 / 197.
  - For reference: 3bef4ce5..e164b31a and 79b76a11..2b18cdad both give 148 files, 14462 + 586, with identical patches apart from hunk headers and index lines. That is the branch's whole diff over main (the piece plus its stacked base), not the own diff.
- Every `+` and `-` line stands, and no own file gained a line.

## 3. The launch and attach paths at 2b18cdad (nr-10)
**(a) Places under frontends/shell/e2e that start or attach to the app**
- **lib.mjs:194 `attachOrLaunch`:**
  - It probes with `connectOverCDP` at :202. If an app answers, `refuseAttach` (:78-87) allows the attach only when `attachRefusal` (:60-62) sees `SPATIAL_E2E_OWN_STORE === "1"` or a non-empty `SPATIAL_E2E_STARTER_STORE`. With the starter store, it prints `attachNote` (:75-77). Otherwise it closes and throws.
  - Otherwise it launches with `spawn npx tauri dev` at :238, with env from `launchEnv()` (:65-74).
  - `LOCALAPPDATA` comes from `storeForLaunch` (:54-59):
    - `own` (the caller's folder) only when the word is "1" and no starter store is set (:55);
    - `kept` when the caller's folder's last name begins `spatial-` (:57);
    - otherwise a fresh `spatial-store-*` folder under `os.tmpdir()` (:58).
  - `SPATIAL_IDE_AUDIT_LOG` is set at :72 for a fresh store only, as before (that line is unchanged by the merge).
  - A launch returns `store: launchedStore` (:271). An attach returns no `store` (:210).
- **lib.mjs:299 `attachOrLaunchExe`:** the same refusal (:310), and `spawn(exePath)` at :322 with `launchEnv()` from :319.
- **lib.mjs:369 `attachSecondApp`:**
  - `spawn` at :382. Its env (:380) is `process.env` plus `LOCALAPPDATA: launchedStore` when that is set, plus `WEBVIEW2_USER_DATA_FOLDER`.
  - Its only caller is second-open.mjs:149, which throws at :147 unless A was launched.
- **console.mjs:1154 `spawnSync npm run <suite>`:** env `startedSuiteEnv(process.env, session.store)` (:1158; lib.mjs:51-53). That adds `SPATIAL_E2E_STARTER_STORE` only when `session.store` is truthy, which means only after console's own launch.
- **Suites that call `attachOrLaunch` or `attachOrLaunchExe`:** the 30 call sites listed in nr-10, including regression.mjs:2599, admission-remediation.mjs:1163, recover.mjs:84 and console.mjs:1211.
- **Suites that set `process.env.LOCALAPPDATA` before importing lib.mjs:** admission-remediation:56, colour:30, colour-refill:32, conditions-baseline:29, conditions:30, project:66, recording:50, recover:22, reopen:38 and second-open:29.
- **Only readers of `LOCALAPPDATA` or `SPATIAL_IDE_AUDIT_LOG`:** publish:183-191, selection:117, regression:2043, residency-harness:107, source-changed:522, source-watch-idle:133 and colour-refill:31-33.
- **Not app launches:** the taskkill calls (lib:162, residency-harness:2226), cargo (publish:249/258), the powershell helper (source-changed:379), the execFileSync git, netstat and csv reads, and rustdesk-guard/*.ps1.
- **Where the starter store is set:** only console.mjs:1158 sets `SPATIAL_E2E_STARTER_STORE`. A grep of D:/wt/recov finds no other writer.

**(b) recover.mjs keeps one folder for all its launches**
- recover.mjs:21-22 sets `process.env.LOCALAPPDATA` to `mkdtemp(tmpdir()/"spatial-recover-")` before the import at :24.
- Each of its three launches (`launch()`, :82-91) goes through `attachOrLaunch`, then `launchEnv()`, then `storeForLaunch`.
  - With no word, that gives `kept` with that folder (:57).
  - With the word and no starter store, it gives `own` with that same folder, because the process env already holds it (:55).
  - With a starter store, it gives `kept` again.
- Any attach is closed and thrown at recover.mjs:85-87. No launch can get another folder.

**(c) REGRESS' under `console`**
Console's own launch (console.mjs:1211) has no word in a series command, so it gets a fresh `spatial-store-*` folder S. `session.store` = S, and both started suites get `SPATIAL_E2E_STARTER_STORE=S`, with console's own `LOCALAPPDATA` (console.mjs never changes `process.env`).

- **Console's app still on the port:**
  - `regression` attaches to console's app (lib:202-211), prints the attach note naming S, and does not launch. The app's store is S.
  - `admission` makes `spatial-textid-store-*` and sets its own `LOCALAPPDATA` (admission-remediation:55-56), which goes unused. It attaches to console's app on S, prints the note naming S, and removes its unused folder at :1256.
- **Console's app gone:**
  - `regression` finds no app and launches. The starter store disables `own` (lib:55). Its inherited `LOCALAPPDATA` is the user's folder, which is not `spatial-*`, so the store is a fresh `spatial-store-*` folder R, not the user's.
  - It leaves that app running (regression.mjs:2812-2818).
  - If regression passed, `admission` attaches to regression's app on R while its note names S (main's README:993 says so).
  - If that app is gone too, `admission` launches `kept` on its own `spatial-textid-store-*` folder. That is the folder ADV-2026-12-01-01 item 3 names.

**Own store:** with neither `SPATIAL_E2E_OWN_STORE=1` nor `SPATIAL_E2E_STARTER_STORE` set by the command:
- No launch takes the user's folder, because `own` needs the word (lib:55).
- No attach happens: attachRefusal (lib:61) throws.
- The starter store reaches a suite only from console.mjs:1158, with a value that is console's own launched store. Without the word that is fresh or `spatial-*` kept, never the user's folder.
- `attachSecondApp` falls back to the caller's `LOCALAPPDATA` only after an attach, and second-open throws at :147 first.

**One case outside ordinary use:** a started suite attaches to whatever app answers on port 9223 without checking its store (lib:61; ADV-2026-12-01-01 item 4). It could attach to a foreign app only if another app took port 9223 during REGRESS' after console's app exited. A series run does not reach that case.

## 4. Posture (ADV-2026-11-29-06), for what the merge changed (nr-11)
The merge changed 34 files on the branch:
- the four e2e harness files;
- the two site files;
- governance records (CUSTODIAN-QUEUE.json/.md, PLAN.yaml and five forms);
- 20 state files.

A path-limited diff over docs, kernel, engine, protocol, frontends/shell/src-tauri, frontends/shell/src, renderer and package.json is empty.
- **(a) docs/09: changes nothing.** The audit-log line, lib.mjs:72, is unchanged by the merge. The new code only decides attach versus launch and which store to launch on (lib.mjs:49-53, :55, :61, :75-87, :271).
- **(b) ADR-019 and ADR-020: changes nothing.** No data-plane, origin or src-tauri file is in the merge's diff.
- **(c) What the page may call: changes nothing.** No command, handler, `capabilities/` file or src file is in the diff, and the own diff is unchanged (§2).

## 5. Findings
**F1 — Documentation; no code change; ruled place, no words proposed.**
- console.mjs:1189, REGRESS''s pass note, says that both suites attached to the run's own launched app. In the "console's app gone" case of §3(c), `regression` launched one. ADV-2026-12-01-01 item 6, second bullet, puts these words in the S3 node.

**F2 — Documentation; no code change; ruled place, no words proposed.**
- lib.mjs:76, `attachNote`, gives the named store as the app's store. In the same case it is not. ADV-2026-12-01-01 item 6, first bullet, puts these words in the S3 node.

**F3 — Documentation; no code change; unruled words (main's doc comment in a file both sides changed).**
- console.mjs:1147-1150, the doc comment on REGRESS', has the same gap as F1: in the "console's app gone" case `regression` relaunches.
- Changing it on the branch would edit main's lines in a file both sides changed, so I suggest it goes with F1 into the S3 node on main.
- Old (occurs once in the file): ` * (which already holds the app's CDP port open) -> both attach rather than relaunch, so this is`
- New: ` * (which already holds the app's CDP port open) -> while that app runs, both attach rather than relaunch (if it has exited, see e2e/README.md's scratch-store section), so this is`
- Clause check:
  - "while that app runs, both attach": lib.mjs:207-211 with the starter store from console.mjs:1158 (or under the word, lib:61).
  - "if it has exited": regression launches, lib.mjs:213-271, and README:993 describes that case.
  - The following comment line ("genuinely 'the same fresh session'…") stays true under the "while that app runs" condition.

**Notes, no class:**
- **Admission removes its folder from under a running app.** If both console's and regression's apps are gone, `admission` launches on its own `spatial-textid-store-*` folder, leaves that app running, and removes the folder at :1256. That code is text-id's, from the piece's base, and the merge did not change it. It is not the user's store.
- **Worker report:** its tree id (6282127d), its two auto-merged files and its 34-file count agree with mine.

Paths:
- D:/wt-data/recov-nr2-1201/nr-01-merge.txt
- D:/wt-data/recov-nr2-1201/nr-03-both-sides.txt
- D:/wt-data/recov-nr2-1201/nr-06-own-before-after.txt
- D:/wt-data/recov-nr2-1201/nr-06a-own-before.numstat
- D:/wt-data/recov-nr2-1201/nr-06b-own-after.numstat
- D:/wt-data/recov-nr2-1201/nr-08-readme-own.txt
- D:/wt-data/recov-nr2-1201/nr-09-readme-own-fix.txt
- D:/wt-data/recov-nr2-1201/nr-10-launch-grep.txt
- D:/wt-data/recov-nr2-1201/nr-11-posture-paths.txt
- D:/wt/recov/frontends/shell/e2e/lib.mjs
- D:/wt/recov/frontends/shell/e2e/console.mjs
- D:/wt/recov/frontends/shell/e2e/recover.mjs
- D:/wt/recov/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/recov/frontends/shell/e2e/regression.mjs
- D:/wt/recov/frontends/shell/e2e/README.md
