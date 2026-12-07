# The re-link after a refusal, PR 363: the reopen suite at its head 4e422392, the main-in of 4c949646 (green: 12 steps PASS, R10 the piece's and E-REFUSED main's)

*Filed by the custodian through a script from the final message of a tester (Sonnet), asked for the one reopen run ADV-2026-12-05-30 item 3 owes at the merge-in, whose narrow read holds (ADV-2026-12-05-45 item 6); by the facts script its first call was at 2026-12-07T05:44:14.246Z and its last at 2026-12-07T05:55:11.920Z, on claude-sonnet-5-5 alone, its calls Bash 24, SubagentHandback 1; the 12 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script also lists two commands whose text names the fixture folder under the main checkout's build folder, `target/fixtures/manual-walkthrough`, each twice, once with no time: its listing and hashing of the fixtures before the run and after it (steps 1 and 8), whose hashes are the same after as before. Received before 2026-12-07T05:56:09Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9098 bytes, sha256 b2e67ae682da35457acb8884bb5d3919b2bb7fc20ab7c7cb330abe904895315c). Nothing is changed.*

---

E-REOPEN AT 4e422392: green (12 steps, R10 and E-REFUSED among them)

R10 is the piece's step and E-REFUSED is main's. I ran as Sonnet 5.5 (observed), with no model override and no context handoff. The four failure classes as they apply to this harness:
- The suite launches the real app through its own entry and the real `open_project` command. The only stand-ins are the three DEV-only hooks for the pickers, which the README names.
- Every result claim below points to a log or file that exists in D:/wt-data/relink/e2-1207 (named below).
- The step lines are the suite's own output from this run at this commit.
- Every step reached its assertion and printed PASS, and the Summary lists all 12.

Usage figures: none at hand.

Report path: state/consults/2026-12-07-relink-after-refusal-e-reopen-at-4e422392-tester-report.md (not written by me; the custodian files it).

**Step 1, before (e2-01-before.txt, 05:44:21Z)**
- The worktree check passed: HEAD is 4e422392454b1c1129dddf8401797b3597d759d8 and the porcelain is empty.
- df: C: 48461 MB free, D: 63692 MB free.
- No process with `spatial` in its name was running. 0 LISTENING rows on 5180 or 9223.
- filter-zoned.parquet is among the fixtures: 409872 bytes, sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46. The full name, size and sha256 list is in the file.
- e2e/out held app.log (0 bytes), reopen-console-ledger-1796006926997.json and tauri.e2e.conf.json, all from 2026-11-30 and earlier.

**Step 2, preparation**
- Command: `timeout 1200 npm run build` from frontends/shell, in its own shared hold (m-01-hold.txt). Log: e2-02-build.log.
- Exit 0 at 05:45:25Z, after about 30 s. No missing module. The log ends "built in 4.36s", with the usual chunk-size warning.
- After it: HEAD unchanged and the porcelain empty.
- renderer/bundle-viewer/viewer-asset-hashes.json is 261 bytes, dated 06:44:58 local. frontends/shell/src/generated/NOTICE.txt is 3506979 bytes, dated 06:45:19 local.
- df: C: 48460 MB free, D: 63692 MB free. D: drop 0 MB.

**Step 3, debug build**
- Command: `cargo build --manifest-path frontends/shell/src-tauri/Cargo.toml`, with the CARGO_TARGET_DIR/TMP/TEMP prefix, in a shared hold (m-02-hold.txt). Log: e2-03-debugbuild.log.
- Exit 0. It ran 05:45:32Z to 05:49:45Z; cargo reports "Finished `dev` profile ... in 4m 11s".
- D:/wt-targets/relink/debug/spatial-ide-shell.exe is 91877376 bytes, dated 2026-12-07 06:49:36 local.
- df: C: 48462 MB free, D: 63399 MB free. D: drop 293 MB.

**Step 4, port**
- D:/wt-data/port-1130/PAUSE did not exist before the launch (05:49:52Z), so there was no pause, no ACK and no wait loop.
- Before the launch: no spatial process and 0 listeners on 5180 or 9223.

**Step 5, run**
- Command: `npm run e2e:reopen` from frontends/shell, with the CARGO_TARGET_DIR/TMP/TEMP prefix, in a shared hold (m-03-hold.txt). Log: e2-04-reopen.log.
- Started 05:49:52Z, ended 05:54:34Z (about 4m 42s). Exit code 0.
- There was no attach-wait end, so no warm-up repeat. The app mounted in the first launch.
- The README entry gives no fixture argument or set-up step that my command lacked. The suite reads the fixture in place.
- The suite printed no fixture sha256 lines.

Step lines (verbatim from the log, with <profile> masking applied; none needed it; the last was cut at 420 characters with …):
```
[R1] PASS (5147ms): F1 (parcels.parquet in folder P) admitted; the Save control and the first pixels are there
[R2] PASS (9099ms): two clauses (the second off), the fill colour #112233 and the camera at (2600900.3333333335, 1200900.2857142857), zoom -0.8571428571428572
[R3] PASS (102ms): saved into P through the hook; spatial://project/d7ab918aff889f450cf70d7e81a16c26; locators machine-recorded,project-relative
[R4] PASS (11ms): refused as skp.project_open_elsewhere with S9's own-window place; the run ended; the open and its two clauses are kept
[R5] PASS (5090ms): another file opened; the first handle's close_dataset row is at ok (▾ Console — 146 actions (460 dropped: 460 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 20 entries after it)
[R6] PASS (4015ms): opened; the open_project request carries answer and relink null, outcome ok (▾ Console — 153 actions (666 dropped: 666 of data requests, cancels and log lines; 0 of other entries); the open_project row has 3 entries after it); filter, clauses, fill colour, opacity and view equal the file's, the view bit for bit
[R7] PASS (50ms): the save answered not-asked (no picker slot used); the file's identity and workspace are unchanged
[R8] PASS (5412ms): P's handle closed (▾ Console — 162 actions (760 dropped: 760 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 20 entries after it); Q (a hand copy of P) gave S8 with its text; the same choice opened it (▾ Console — 174 actions (978 dropped: 978 of data requests, cancels and log lines; 0 of other entries)); folders.json lists both folders
[R9] PASS (10365ms): P2's handle closed (▾ Console — 184 actions (1240 dropped: 1240 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 22 entries after it); P2's data moved; S11 named moved-away.parquet; the re-link slot's file opened the project
[R10] PASS (10432ms): P3's handle closed (▾ Console — 201 actions (1694 dropped: 1694 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 26 entries after it); P3's data (locators machine-recorded,project-relative) renamed in its folder; refused as skp.project_target_unresolvable with the re-link choice shown; the re-link slot's file opened the project
[E-CHANGED] PASS (10509ms): F4's predecessor handle closed (▾ Console — 220 actions (2144 dropped: 2144 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 24 entries after it); F4 (F1 with its mtime 60 s later) opened; the notice names mtime alone: ["The data differs from what the project recorded when it was saved. In the file: mtime. The project was opened on the data as it is now."]
[E-REFUSED] PASS (11205ms): R's handle closed (▾ Console — 240 actions (2630 dropped: 2630 of data requests, cancels and log lines; 0 of other entries); the close_dataset row has 20 entries after it); "zone" = 'residential' became "zone_gone" = 'residential' in the file's two places; the reopen was admitted; the strip's code skp.filter_unknown_column; the not-applied line read "Saved with the project, not applied to the m…
```
- The Summary block repeats the same 12 lines. The suite ended with "Full console ledger: D:\wt\relink\frontends\shell\e2e\out\reopen-console-ledger-1796622872911.json".
- The log also carries a DEP0190 Node deprecation warning.
- After the run: df C: 48472 MB free, D: 63501 MB free. D: drop for the run is 63399 − 63501 = −102 MB (free space rose, so nothing net was written).
- Red or VOID diagnostics were not needed. For the record, app.log is 0 bytes and there is no app.err.log in e2e/out.

**Step 6, after the run**
- No spatial process was running and nothing listened on 5180 or 9223 at 05:54:37Z, about 3 s after the suite exited. I did not wait the 3 minutes. The processes had already ended, so I stopped nothing.
- e2-05-out.txt is the e2e/out listing. e2-05-out-app.log, e2-05-out-reopen-console-ledger-1796622872911.json and e2-05-out-tauri.e2e.conf.json are the files the run wrote or changed. The 2026-11-30 ledger was not copied.
- e2-06-tmp-listing.txt lists the names under tmp-1207, every level. The listing is mostly Node's node-compile-cache. The suite's own folders (spatial-reopen-*) are still there.
- No session-*.log was found, so there are no session-log lines with ` warn ` or ` error ` to report.

**Step 7**
- I removed nothing.

**Step 8, after (05:54:46Z)**
- Fixtures: the sorted sha256 list of the *.parquet and *.json files is the same before and after (e2-07-after.txt, diffed against e2-01-before.txt: SHA-SAME).
- HEAD is still 4e422392454b1c1129dddf8401797b3597d759d8 and the porcelain is empty.
- df: C: 48472 MB free, D: 63500 MB free.

**Processes and pauses**
- I stopped no process. There was no pause.

**Files read**
- The "Reopen spec" section of frontends/shell/e2e/README.md (lines 880 to 894).
- The e2e:reopen line in frontends/shell/package.json.
- Logs I wrote in D:/wt-data/relink/e2-1207: e2-01-before.txt, e2-02-build.log (tail), e2-03-debugbuild.log (tail), the rc and start files, m-01 to m-03-hold.txt, e2-04-reopen.log, and the file listings.
- No transcripts, no files under the OS temp folder, no background task output files, no other folders under D:/wt-data/relink. The fixture folder was listed and hashed only.

**Departures from the brief**
- The wait for exit codes was by completion notice only. Otherwise none.
- In the step 1 fixture listing, sha256sum printed "Is a directory" for the five subfolders. These are not files, so I left them out of the hashes.

Report path: state/consults/2026-12-07-relink-after-refusal-e-reopen-at-4e422392-tester-report.md

No call was refused.
