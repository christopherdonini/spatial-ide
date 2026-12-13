*Filed by the custodian: the hand-back of the tester's one run of conditions.mjs for A (cut/a-second-save-is-announced) at P, 478d2222b947a9d73a23de238bc3d785ec96ce89, at port 5180, in D:/wt/a2save with A's own target (A's form, Amendment 9 item 4; ADV-2026-11-30-05 item 2). Its files are ep-01 to ep-10 in D:/wt/a2save-logs; its log ep-05-conditions-P.log holds 15 PASS lines, no FAIL line and the summary line `==== 15/15 PASS ====`, and ep-05-rc.txt reads rc=0, by the custodian's check at this filing. It took the port after PR 363's E-REOPEN, by the file GO-AP that the custodian made in D:/wt-data/port-1130, while PR A's base series stayed at its boundary. The tester was dispatched as logged at 2026-11-30T02:47:35Z and received at 2026-11-30T02:59:47Z (date -u). By the facts script, its records run from 2026-11-30T02:47:29Z to 2026-11-30T02:58:46Z, 41 on claude-sonnet-5-5; its calls: Bash 42, SubagentHandback 1; the main checkout is named by 21 calls only as the shell's starting folder, by 6 in their command (by its report, the suite's fixture path and the listing and hashes of the fixture folder, which its brief allows), and 2 times in its hand-back, in that fixture path. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 7228 bytes, sha256 17943f2c5c53172458bf15ac6c0025f9c911a797f7d6a6e3552af0e3d9c7cb26. Its words are the tester's.*

---

A's RUN AT P: GREEN (cut/a-second-save-is-announced @ 478d2222b947a9d73a23de238bc3d785ec96ce89)

Model: I ran as Sonnet 5.5 (claude-sonnet-5-5). There was no model override and no context handoff. No token usage figures are at hand.

THE SUITE: `CARGO_TARGET_DIR=D:/wt/a2save-target node e2e/conditions.mjs --fixture C:/dev/spatial-ide/target/fixtures/manual-walkthrough/100k-happy-path.parquet`, from D:/wt/a2save/frontends/shell.
- The command comes from the brief. It matches frontends/shell/e2e/README.md line 923 (`node e2e/conditions.mjs [--fixture <path>]`).
- The README entry names no set-up step or argument beyond this line, so there is no difference to report.

Disk: C: was 42845 MB before and 42859 MB after, so it never fell under 41260 MB. D: was 57398 MB before and 57400 MB after.

**Four failure classes for this harness**
- Interface: the suite drives the real shell, a debug build launched through its own e2e launcher, via the page and CDP. I added no harness of my own.
- Results claims: each claim below points to a file in D:/wt/a2save-logs that exists.
- Operator-facing lines: the check lines come from this run at this commit.
- Assertions: the run reached its last check and printed the summary line `==== 15/15 PASS ====`.

**Before state (step 1, ep-01-before.txt)**
- HEAD and origin/cut/a-second-save-is-announced were both 478d2222b947a9d73a23de238bc3d785ec96ce89. The porcelain was empty.
- A spatial-ide-shell.exe (pid 50156) was running. Port 9223 had a listener, pid 55396. That was the other tester's run, as the brief expected.
- The e2e/out folder held app.log and tauri.e2e.conf.json.
- The newest session logs were session-1796006858, session-1795994170 and session-1795994113.
- The temp folders named spatial-... were listed, with the three protected ones present (BDVwT1, It9LYC, save-1795992015131).
- The fixture folder had 27 files. 100k-happy-path.parquet is 29933646 bytes with sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.

**The wait (step 2) and step 3**
- The wait began at 2026-11-30T02:47:56Z. This was call 1 of at most 6. GO-AP was there at 02:52:59Z (ep-02-wait-note.txt).
- Step 3: tasklist showed no spatial-ide-shell.exe, and no LISTENING line for :5180 or :9223. No second check was needed.

**Builds**
- `npm --prefix renderer/bundle-viewer run build`: exit 0, log ep-03-build-viewer-P.log.
- `npm --prefix frontends/shell run build`: exit 0, log ep-04-build-shell-P.log.
- viewer-asset-hashes.json and NOTICE.txt both exist. The porcelain was empty afterwards.
- Each build ran in its own shared hold. Both holds printed MACHINE_HOLD and MACHINE_RELEASED lines.

**Warm start:** none was needed. The log printed check lines on the first run, so it counts as the run at P. No warm script, ep-NN-warm.ps1, exists.

**The run at P (ep-05-conditions-P.log)**
- Exit code: 0 (ep-05-rc.txt). The hold was shared, -Minutes 30, -MaxWaitMinutes 50, and was released.
- The run took about 4 minutes (the e2e/out trace file was written at 03:57:50 +0100).
- The checks below are verbatim from the log, with times and detail text cut here. The full lines are in the log.

First line, verbatim and masked: `conditions: the copy <profile>\...\spatial-conditions-GTNRGf\conditions-100k.parquet of C:/dev/spatial-ide/target/fixtures/manual-walkthrough/100k-happy-path.parquet, sha256 fd0c74ab...ddfb49; LOCALAPPDATA=<profile>\...\spatial-conditions-GTNRGf`

Check lines:
1. PASS the strip's top is a .save-notice
2. PASS the top carries the alert role
3. PASS the save notices are exactly two (`["The project was saved. (03:57:49)","The session history holds no saved-here mark for this save."]`)
4. PASS S-3 reads 1 more in Problems
5. PASS E-A1: the held save line is no longer connected, and the strip's top .save-notice carries the alert role (connected: false; role "alert")
6. PASS E-A1: the second save's line differs from the first save's (first "The project was saved. (03:57:49)"; second "The project was saved. (03:57:50)")
7. PASS E-A1: no .condition-occurrences stands (0 stand)
8. PASS the top is session ended, with the alert role through the owner's block
9. PASS S-3 reads 2 more in Problems
10. PASS no viewport-refusal and no stream-terminal condition (H7)
11. PASS S-3 opened Problems
12. PASS Problems lists the top placeholder, then the SAVED and the WITHHELD .save-notice rows
13. PASS .canvas-session-ended is once in the DOM
14. PASS each .save-notice is once in the DOM
15. PASS a reopen empties Problems (rows 0, strip shown false, ended 0, save notices 0)

- Summary line, verbatim: `==== 15/15 PASS ====`. There is no FAILED line.
- The copy's sha256 was unchanged, and the fixture folder's sha256 list is identical before and after (ep-08 and ep-09, 27 files, diff empty).
- The log also has a Node DEP0190 deprecation warning. It is not a check.

**Verdict at P: GREEN.** Every check line is PASS, the exit code is 0, and the fixture's sha256 is unchanged. I did not run the suite a second time.

**New session log:** session-1796007460.log, 60 lines, copied to ep-06-session-session-1796007460.log. It has one warn line and no error lines. Verbatim: `1796007470241 warn tile-session-ended-source-changed: engine.source_changed: [P6 placeholder] the advisory source watcher ended this dataset's session (observed-change)`. This is the suite's own touch of the copy's mtime in step 2, which it expects.

**Other files copied (step 7):** ep-06-out-app.log, ep-06-out-tauri.e2e.conf.json and ep-06-out-conditions-render-trace-1796007470838.json. I also copied the run's saved project.spatial to ep-10-save-project.spatial.

**What was stopped:** nothing. After the run no spatial-ide-shell.exe was left (tasklist and wmic both showed none), and there was no listener on 5180 or 9223. I checked this about 3 minutes after the exit, as the brief asked.

**Step 8**
- HEAD is 478d2222b947a9d73a23de238bc3d785ec96ce89. The porcelain is empty. I made no git write.
- The run made two temp folders. I copied the one file I cite, ep-10-save-project.spatial, then removed both, because the verdict is GREEN:
  - spatial-conditions-GTNRGf (29 MB: the copy, npm-cache, and the app data store)
  - spatial-conditions-save-1796007469087 (4 KB: project.spatial)
- The protected folders are untouched: BDVwT1, It9LYC, and save-1795992015131. save-1795969851314 is also untouched; it predates this run.
- The files I wrote are ep-01 to ep-10 in D:/wt/a2save-logs. I overwrote nothing. The only extra files are ep-08-fixture-before-sorted.txt and ep-09-fixture-after-sorted.txt.

**Departures and stops**
- There were no stops.
- At step 7 I checked the left-over app by tasklist and wmic without waiting the full 3 minutes by clock, because none was present. The 3-minute check is therefore a short-interval check. The listener check came back empty.
- A temp-folder listing run in ep-01 printed the profile path in my tool output. It is masked here, and ep-01-before.txt itself is unmasked.
- The files copied into D:/wt/a2save-logs are the raw log and trace files from the run, and they are unmasked. Mask them before they are filed anywhere.
- ep-06-session-session-1796007460.log has about 60 lines and one warn line, as given above.
