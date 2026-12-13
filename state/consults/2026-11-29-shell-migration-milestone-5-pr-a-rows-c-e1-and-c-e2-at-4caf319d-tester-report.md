*Filed by the custodian: the hand-back of the tester's run of milestone 5's PR A's rows C-E1 and C-E2 at 4caf319de88ca663ee791d64b8d107fcaa7696f7, each once at port 5180 (the form's §4; Amendment 30). It takes no gate-log row. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-11-29T23:09:32Z and received at 2026-11-29T23:18:02Z (date -u). By the facts script, its records run from 2026-11-29T23:09:26Z to 2026-11-29T23:17:10Z, 205 on claude-sonnet-5-5; its calls: Bash 324, Read 4, Grep 4, SubagentHandback 1; 162 of its calls name the main checkout only as the shell's starting folder, 2 name only its fixture folder target/fixtures/manual-walkthrough, as the copy's source and in the hash list, with no write there, and 1 names it only in the words of its hand-back. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 11232 bytes, sha256 ef94ec3c0b10038408f18de57837f1917541e05910ce13894477e6a3542132fc. Its words are the tester's.*

---

ROWS: C-E1 PASS, C-E2 PASS

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff. Usage figures are not at hand.

Harness classes for these runs:
- The interface: both suites are the e2e README's Conditions spec commands, run unmodified, and they launch the app themselves through `tauri dev` (the app's own interface).
- Results claims: every claim below is backed by a log in D:/wt-data/m5a/ce-1130, named in each section.
- Operator-facing lines: all lines below were read from this run at 4caf319d.
- Assertions: each suite ended with all 12 steps asserted ("12/12 PASS"), so both reached their assertions.

## Before state (step 1; files ce-01-before.txt and ce-02-temp-before.txt)
- HEAD was 4caf319de88ca663ee791d64b8d107fcaa7696f7, and the porcelain was empty.
- df -m before the first heavy command: C: 41480 MB free (floor 40960), D: 46843 MB free (floor 30720).
- No spatial-ide-shell.exe ran. Nothing had a LISTENING line on 5180 or 9223.
- D:/wt-targets/m5a held `.rustc_info.json` and `debug/`.
- e2e/out held an empty app.log and tauri.e2e.conf.json (305 bytes).
- The newest three session logs were session-1795992006.log, session-1795990508.log and session-1795986669.log.
- The temp folder listed 85 `spatial-*` folders, saved in ce-02-temp-before.txt.
- Fixture sha256, source then copy, identical:
  - 100k-happy-path.parquet: fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49
  - over-ceiling-refused.parquet: b8b1bb9c437c06b5fd757b38113ab72b18a295e64730579551c0e4e8e1f4b992
- I read nothing else in C:/dev/spatial-ide. Reading Amendment 30 and the e2e README Conditions spec happened from the read checkout and from the worktree.

## Builds (steps 2; each in its own hold)
- `npm --prefix renderer/bundle-viewer run build` exited 0. Its log is ce-03-build-viewer.log, and it ended "scan-dist: 3 files scanned, 2 findings, all reviewed; record written".
- `npm --prefix frontends/shell run build` exited 0. Its log is ce-04-build-shell.log. That build includes the `generate:notice` step, and the generated NOTICE.txt is 3506979 bytes.
- renderer/bundle-viewer/viewer-asset-hashes.json and frontends/shell/src/generated/NOTICE.txt both exist.
- The porcelain was still empty after the builds.

## Rows
No warm-up came before either row. C-E1 first built the app inside its own run, and the app came up before the 300 s attach wait ended (the cargo, rustc and link steps ran under it). C-E2 then started the already built app.

The hold and release lines for both rows are not at hand. The runs were background tasks, and the brief forbids reading their output files.

### C-E1 (ce-05-conditions-baseline.log)
- Exit code 0 (PASS).
- df before: C: 41480 MB, D: 46843 MB. df after: C: 41442 MB, D: 46847 MB.
- Fixture line, verbatim and masked: `conditions-baseline: the copy C:\Users\<user>\AppData\Local\Temp\spatial-conditions-baseline-9qV9y7\conditions-over-ceiling.parquet of D:/wt-data/m5a/ce-1130/fx/over-ceiling-refused.parquet, sha256 b8b1bb9c437c06b5fd757b38113ab72b18a295e64730579551c0e4e8e1f4b992; LOCALAPPDATA=C:\Users\<user>\AppData\Local\Temp\spatial-conditions-baseline-9qV9y7`
- Step lines (verbatim and masked; the 13th is cut with `…`, and the lines above the 13th are cut by the tail of my reading only where marked):
  1. `PASS  the refusal is the strip's top  ::  the strip's first element has the classes "canvas-refusal"`
  2. `PASS  no S-3 and no S-5 line  ::  the button null, the line null`
  3. `PASS  the Clear raised the same refusal again: S-5 reads exactly 2 raises  ::  the line reads "Raised 2 times in all. The latest:"`
  4. `PASS  one condition: one refusal in the DOM, no S-3  ::  refusals 1, the button null`
  5. `PASS  Problems shows 1 row, the top  ::  [{"top":true,"text":"Shown above in the attention strip.","owner":false}]`
  6. `PASS  no .record-notice stands after the Clear  ::  .record-notice 0`
  7. `PASS  the top is session ended  ::  the strip's first element has the classes "canvas-session-ended"`
  8. `PASS  S-3 reads 1 (this launch's session log holds 0 stream-terminal-failure line(s) opening engine.source_changed after the write)  ::  the button reads "1 more in Problems"`
  9. `PASS  both conditions stand: the refusal and session ended, each once in the DOM  ::  session ended 1, refusals 1`
  10. `PASS  S-3 opened Problems, with the top and the others  ::  [{"top":true,"text":"Shown above in the attention strip.","owner":false},{"top":false,"text":"accepting this batch would carry 2012436 resident vertices, above the declared ceiling of 2000000 (MAX_RESIDENT_VERTICES) -- the stream is cancelled rather than silently evicting or tilingRaised 2 times in all. The latest:accepting this batch would carry 2012436 resident vertices, above the declared ceiling of 2000000 (MAX_RESIDENT_VERTICES) -- the stream is cancelled rather than silently evicting or tilingDismiss","owner":false}]`
  11. `PASS  Dismiss ends the refusal and nothing else  ::  refusals 0, session ended 1`
  12. `PASS  a reopen ends the old session: S-4 shows, or the new open's refusal is the strip's top alone (no S-5 line, Problems lists only its row)  ::  S-4: the strip shown false, top null, refusals 0, session ended 0, line null, rows []`
  13. `==== 12/12 PASS ====`
- Other lines the suite printed, verbatim and masked:
  - `the copy's sha256 b8b1bb9c437c06b5fd757b38113ab72b18a295e64730579551c0e4e8e1f4b992 (unchanged)`
  - `the render trace is kept: D:\wt\m5a\frontends\shell\e2e\out\conditions-baseline-render-trace-1795994138298.json`
  - `the scratch store (the app's data store) is kept: C:\Users\<user>\AppData\Local\Temp\spatial-conditions-baseline-9qV9y7; the session log read: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1795994113.log`
  - A Node DEP0190 deprecation warning for `shell: true` (two lines, not a step line).
- Session log: session-1795994113.log, 30 lines, no ` warn ` or ` error ` lines (copy ce-05-session-1795994113.log).
- After the run: no app process, no listener on 5180 or 9223, and nothing left over. The new e2e/out files were conditions-baseline-render-trace-1795994138298.json (96415 bytes) and a rewritten tauri.e2e.conf.json. Copies are in ce-05-out/, and the check is ce-05-post.txt. app.log stayed at 0 bytes.

### C-E2 (ce-06-conditions.log)
- Exit code 0 (PASS).
- df before: C: 41442 MB, D: 46847 MB. df after: C: 41411 MB, D: 46847 MB.
- Fixture line, verbatim and masked: `conditions: the copy C:\Users\<user>\AppData\Local\Temp\spatial-conditions-SAYATs\conditions-100k.parquet of D:/wt-data/m5a/ce-1130/fx/100k-happy-path.parquet, sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49; LOCALAPPDATA=C:\Users\<user>\AppData\Local\Temp\spatial-conditions-SAYATs`
- Step lines (verbatim and masked):
  1. `PASS  the strip's top is a .save-notice  ::  the strip's first element has the classes "canvas-refusal save-notice"`
  2. `PASS  the top carries the alert role  ::  role "alert"`
  3. `PASS  the save notices are exactly SAVED_NOTICE then MARK_WITHHELD_NOTICE, in DOM order (Amendment 26, C-E2-1)  ::  ["The project was saved.","The session history holds no saved-here mark for this save."]`
  4. `PASS  S-3 reads 1 more in Problems  ::  the strip's button reads "1 more in Problems"`
  5. `PASS  the top is session ended, with the alert role through the owner's block  ::  the strip's first element has the classes "canvas-session-ended"`
  6. `PASS  S-3 reads 2 more in Problems  ::  the button reads "2 more in Problems"`
  7. `PASS  no viewport-refusal and no stream-terminal condition (H7)  ::  .admission-refusal-code 0, refusals that are not notices 0`
  8. `PASS  S-3 opened Problems  ::  the Problems tab is selected`
  9. `PASS  Problems lists the top placeholder, then the SAVED and the WITHHELD .save-notice rows (Amendment 26, C-E2-2)  ::  [{"top":true,"text":"Shown above in the attention strip.","owner":false,"saveNotices":0},{"top":false,"text":"The project was saved.","owner":false,"saveNotices":1},{"top":false,"text":"The session history holds no saved-here mark for this save.","owner":false,"saveNotices":1}]`
  10. `PASS  .canvas-session-ended is once in the DOM  ::  1`
  11. `PASS  each .save-notice is once in the DOM: exactly SAVED_NOTICE and MARK_WITHHELD_NOTICE  ::  ["The project was saved.","The session history holds no saved-here mark for this save."]`
  12. `PASS  a reopen empties Problems: S-4 shows, and the strip is hidden  ::  rows 0, the strip shown false, ended 0, save notices 0`
  13. `==== 12/12 PASS ====`
- Other lines the suite printed, verbatim and masked:
  - `the copy's sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49 (unchanged)`
  - `the render trace is kept: D:\wt\m5a\frontends\shell\e2e\out\conditions-render-trace-1795994180203.json`
  - `the scratch store (the app's data store) is kept: C:\Users\<user>\AppData\Local\Temp\spatial-conditions-SAYATs; this suite reads no session log`
  - The same Node DEP0190 warning.
- Session log: session-1795994170.log, 59 lines, copy ce-06-session-1795994170.log. One warn line, verbatim: `1795994179595 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`. This is the suite's own step that ends the session (the "session ended" condition it asserts).
- After the run: no app process, no listener on 5180 or 9223, nothing left over. The new e2e/out file was conditions-render-trace-1795994180203.json (78150 bytes), plus a rewritten tauri.e2e.conf.json. Copies are in ce-06-out/, and the check is ce-06-post.txt. app.log stayed at 0 bytes.

## Warm start
It did not run, and no warm-up came, so no warm script exists.

## Step 6 (after all)
- Fixture sha256 after, identical to step 1 for both copies: fd0c74ab… (100k) and b8b1bb9c… (over-ceiling), as listed above.
- HEAD was 4caf319de88ca663ee791d64b8d107fcaa7696f7, and the porcelain was empty.
- df after: C: 41411 MB, D: 46847 MB.
- Three temp folders were made after step 1. Both rows ended PASS, so I removed exactly those three, and the folders from step 1 were not touched:
  - spatial-conditions-SAYATs, 29262 KiB, removed
  - spatial-conditions-baseline-9qV9y7, 38125 KiB, removed
  - spatial-conditions-save-1795994179553, 4 KiB, removed
- The `spatial-*` listing now equals ce-02-temp-before.txt (diff clean).

## Departures and stops
- No stop, no VOID, and no FAIL.
- The hold and release lines are not in this report (see Rows). The run records for each row are in the logs above and in ce-05-post.txt and ce-06-post.txt.
- The brief said to make `ce-NN` names. I used ce-01 to ce-06 for the logs and post-run checks. Per-row copy folders are ce-05-out/ and ce-06-out/, and the session copies are ce-05-session-1795994113.log and ce-06-session-1795994170.log.
- Nothing was written in the repository. All my files are in D:/wt-data/m5a/ce-1130 (ce-01-before.txt, ce-02-temp-before.txt, ce-03-build-viewer.log, ce-04-build-shell.log, ce-05-conditions-baseline.log, ce-06-conditions.log and the files named above, plus fx/).
- The render traces are still in D:/wt/m5a/frontends/shell/e2e/out, which is untracked, ignored output; the porcelain stayed empty.
