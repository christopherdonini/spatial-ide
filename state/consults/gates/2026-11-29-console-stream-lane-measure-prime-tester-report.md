*Filed by the custodian: the hand-back of the tester of PR 359's MEASURE' (the console stream lane's form, Amendment 5 and Amendment 6), at the branch head 1b7c220b9f102088132ced998cfaaa32f1d04610. The tester (claude-sonnet-5-5) was dispatched at 2026-11-29T13:05:20Z (date -u). By the facts script its records run from 2026-11-29T13:05:11.494Z to 2026-11-29T13:56:49.203Z, every one on claude-sonnet-5-5; it made 124 Bash calls, 10 Read calls, 2 Write calls and its hand-back; 62 of its calls show the main checkout only as their working folder, and 4 name in their commands the main checkout's fixtures folder `target/fixtures/manual-walkthrough`, the fixtures the suite reads, which by its report it hashed before and after. Its hand-back is below as received, with the harness indent removed: 13257 bytes, sha256 879b5d103a21c58bb1d62d112069e36eb974d052ccc6244127ea141cc57defd3. Its words are the tester's. The JSON it names is in its log folder on D:: 3147 bytes, sha256 0edec286582880b7a8f9f365f8ed008ae5f5f52626aec6ae9c0a84e3d93abdc8 by the custodian's hash.*

---

MEASURE' STOP S7: the 4th run (filter-zoned.parquet, 1024x640, n=1) recorded a `describe` entry after P0 that the open does not explain. The first 3 runs settled (1280x800, other-added 0, stream-added 223 each). The fixtures' hashes are unchanged: 27 files, sha256 identical before and after, so no S9. I made no git write, and HEAD and the porcelain are unchanged.

Model: I ran as Sonnet 5.5 (claude-sonnet-5-5), with no override and no handoff. No usage figures at hand.

Four failure classes for this harness:
- The harness is the product's own interface: `npm run e2e:console` with `CONSOLE_MEASURE=1`, launched through the suite's own `tauri dev --config e2e/out/tauri.e2e.conf.json`.
- Every result below points to a file in D:/wt-data/console67/ms-1129/.
- Every line below describes what was measured at HEAD 1b7c220b.
- The MEASURE' step reached its assertion path: it ran its warm-up, 3 settled runs, then the stopping run. The stop is a thrown failure, not a setup-only exit.

All files below are in D:/wt-data/console67/ms-1129/.

## Before (ms-01-before.txt)
- HEAD and origin/cut/console-stream-lane are both 1b7c220b9f102088132ced998cfaaa32f1d04610. The porcelain was empty.
- df -m: C: 41753 MB available, D: 26069 MB available.
- No spatial-ide-shell.exe ran. Nothing listened on 5180 or 9223.
- Fixtures folder, 29 entries, 2 of them directories. Every file §3 names was present:
  - `filter-zoned.parquet`: 409872 bytes, sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46.
  - `100k-happy-path.parquet`: 29933646 bytes, sha256 fd0c74ab2d5df1e1df084802134d2a6678278e764ba180ea2ea5812f53ddfb49.
  - The full name/size/sha256 list for all 27 files is in ms-01-before.txt.
- frontends/shell/e2e/out existed, 34 entries; its listing is in ms-01-before.txt.
- The newest three session logs were session-1795956959.log, session-1795956919.log and session-1795862410.log.

## The two builds
- `npm --prefix renderer/bundle-viewer run build` (ms-02-build-viewer.log): exit 0. Each build ran in its own hold, with C: 41728 MB and D: 26069 MB available before.
  - The scan-dist line `reviewed row app.js local-filesystem-path 7291: not found` appears in both builds. The step still exited 0 and the line is not a stop.
- `npm --prefix frontends/shell run build` (ms-03-build-shell.log): exit 0, `built in 8.08s`. df before: C: 41731 MB, D: 26056 MB.

## Suite run 1 (ms-05-console.log): warm-up
- Exit code 1. It ended at the attach wait before any step line. Its one verbatim line, apart from the npm banner and the DEP0190 deprecation warning:
  `console: could not attach to or launch the app: attachOrLaunch: http://127.0.0.1:9223/json/version never came up within 300000ms -- see e2e/out/app.log`
- df after: C: 41777 MB, D: 23571 MB.
- Step 5 copies: the only file changed in e2e/out was `tauri.e2e.conf.json`, copied to ms-05-out-tauri.e2e.conf.json. The listing is in ms-05-out-listing.txt.
- No new session log was written.
- Nothing with `console67` in its command line was left. The cargo and clippy processes I saw belonged to other work, and I stopped none of them.

## Warm start (ms-06-warm.ps1)
- Script: 5797 bytes, sha256 fffcc94fedd3b7703476124fac98ff8af3c30c0134bd8c1c18e2237dd2d35c44. Parse check: 0 errors.
- It ran in one hold. df before: C: 41783 MB, D: 23535 MB. df after: C: 41748 MB, D: 18627 MB.
- Its log, whole (ms-06-warm.log; the launch line is cut at the end of CARGO_TARGET_DIR):
```
2026-11-29T13:26:49.123Z warm start begins; scratch LOCALAPPDATA=D:\wt-data\console67\ms-1129\ms-06-warm-localappdata
2026-11-29T13:26:49.171Z started cmd.exe pid 12280: cmd.exe /d /s /c "npx tauri dev --config C:\dev\wt\console67\frontends\shell\e2e\out\tauri.e2e.conf.json > "D:\wt-data\console67\ms-1129\ms-06-warm-app.log" 2>&1" (cwd C:\dev\wt\console67\frontends\shell, CARGO_TARGET_DIR=D:/wt-targets/console67-target)
2026-11-29T13:39:33.429Z window 'Spatial IDE' found, owned by spatial-ide-shell.exe pid 17264, after 764.3 s
2026-11-29T13:39:33.437Z waiting 10 s, touching nothing
2026-11-29T13:39:43.475Z WindowPattern.Close() called
2026-11-29T13:39:45.593Z cmd.exe exited with code 0
2026-11-29T13:39:48.614Z spatial-ide-shell.exe running: False
2026-11-29T13:39:48.655Z listeners on 5180/9223: none
2026-11-29T13:39:50.434Z processes with wt\console67 in the command line: 0
2026-11-29T13:39:52.257Z final: shell running=False; listeners=0; own processes=0; stopped=0
2026-11-29T13:39:52.260Z WARM PASS
```
- The window took 764.3 s to appear.
- Step 5 after it: the e2e/out listing was unchanged (ms-06-out-listing.txt). The new session log is session-1795959573.log, 3 lines, copied to ms-06-session-session-1795959573.log. It has no ` warn ` or ` error ` lines.
- The app wrote its session log to the real logs folder even with the scratch LOCALAPPDATA set.

## Suite run 2 (ms-07-console.log): the measurement
- Pre-checks: no app, no listener (only TIME_WAIT sockets on 5180), C: 41754 MB, D: 18627 MB available. df after: C: 41717 MB, D: 18462 MB.
- Exit code 1. It reached its first step line, so this run is the measurement. I ran the suite once and did not run it again.
- Step lines, verbatim. Long ones are cut by the suite's own text or at ~420 characters, shown as `…`:
```
[HEADER'] PASS (14ms): expanded: standing header present with all 3 required phrases; collapsed: header (and .console-entries) absent from the DOM entirely (I9)
[ECHO'] PASS (190ms): open_dataset request parses as JSON with exactly {skp, path, cancel_key, crs_assertion, identity}; crs_assertion/identity explicit null; label version "skp/0.14" === the entry's own parsed skp field (self-consistent, no hard-coded version anywhere in this suite)
[TWOCMD'] PASS (231ms): both open_dataset AND describe entries present from the ONE openPath call; describe's request parses with exactly {skp, dataset}
[HEXLIM'] PASS (3974ms): after a real pan: bbox 4x16-lowercase-hex (xmin=4143d932517d9467, ymin=413254c414617c23, xmax=4143d9a2647af3f8, ymax=413255a43a5c3b46), each verified quoted verbatim in the raw text; limit=null (digits-string-or-null, both allowed)
[REFUSAL'] PASS (310ms): queryWithFilter("bogus_column_xyz = 1") refused skp.filter_unknown_column; .console-outcome reads "refused"; .console-refusal shows the SAME typed code + verbatim message the returned outcome itself carries (self-consistent)
[CLASSB'] PASS (391ms): publishPrepareWithDestination -> class-B entry names binding_publish_prepare_e2e_destination (…
[CLASSC'] PASS (512ms): style.setFillColor #112233 -> a new class-A record_step entry (matching rows 0 -> 1) with outcome "ok"; no class-C entry with an ADR-022 owner
[GROUP'] PASS (6228ms): 3 style edits -> window items (key, rows inside): […
[COPYTRUNC'] PASS (145ms): NOT-REACHABLE (empirically confirmed, not just arithmetic): …
[UNCLASS'] PASS (37ms): .console-entry-unclassified count is 0 across the whole run so far (every group expanded first)
[LABEL'] PASS (5154ms): the label parses with D = S + O and S > 0: "▾ Console — 162 actions (595 dropped: 595 of data requests, cancels and log lines; 0 of other entries)"
[MEASURE'] FAIL (37017ms): MEASURE': an entry of the other kind was recorded after P0 that the open does not explain: ["describe","close_dataset","toggle","toggle"] (P0: "▸ Console — 182 actions (1267 dropped: 1267 of data requests, cancels and log lines; 0 of other entries)"; P1: "▸ Console — 184 actions (1531 dropped: 1531 of data requests, cancels and log lines; 0 of other entries)"; final: "▾ Console — 186 actions (1531 dropped: 1531 of data requests, cancels and log lines; 0 of other entries)")
[REGRESS'] PASS (390788ms): npm run e2e:regression exited 0 (348164ms); npm run e2e:admission exited 0 (42623ms); both attached to THIS run's own already-launched app (same fresh session)
```
- The MEASURE' FAIL is S7 as Amendment 2 words it. The reading after P1 found `describe` among the entries of the other kind. §6 allows only at most one `close_dataset`, at most one `binding_data_plane_attach`, and the reading's own toggles.
- The JSON's `stopped` field holds the same text.
- The suite left the app running on 9223, as it prints.

## Step 6: the reading

**JSON:** ms-07-out-console-measure-1795959957793.json, 3147 bytes, sha256 0edec286582880b7a8f9f365f8ed008ae5f5f52626aec6ae9c0a84e3d93abdc8.

| dataset | window | n | settled | stream-added | other-added | a | L | names found |
|---|---|---|---|---|---|---|---|---|
| filter-zoned.parquet | 1280x800 | 1 | yes | 223 | 0 | 2 | 130 | toggle, toggle |
| filter-zoned.parquet | 1280x800 | 2 | yes | 223 | 0 | 2 | 130 | toggle, toggle |
| filter-zoned.parquet | 1280x800 | 3 | yes | 223 | 0 | 2 | 130 | toggle, toggle |

- Only 3 of the 24 runs have a record. The JSON has no record of the 4th run (filter-zoned.parquet, 1024x640, n=1), where the stop came. The stop text is in the JSON's `stopped` field and in the suite's FAIL line.
- No run in the JSON is marked unsettled or excluded.
- The 4th run's labels, from the stop text:
  - P0: 182 actions.
  - P1: 184 actions.
  - Final: 186 actions.
  - Dropped: 1267 before, 1531 after. Both are all stream-kind drops, with 0 of other entries.
- So a = 4 and a₁ = 2. The names found were describe, close_dataset, toggle and toggle.
- P5 on the settled runs:
  - Other-added is 0 in all three.
  - The 1280x800 filter-zoned runs have stream-added 223, against 220.
  - Those three runs satisfy P5's two clauses.
  - The measurement stopped under S7 at the 4th run. Rule W step 2 says a run stopped under S7 by the reading after P1 ends the measurement and rule W is not applied.
  - 21 of the 24 runs, including every 100k-happy-path run, were never made.
  - I did not interpret this beyond these checks.
- S7 is the only stop of §11 that fired. S6 did not: every other step passed, REGRESS' included. S8 did not: no setViewportSize failure was reported before the S7 stop. S9 did not: the JSON's fixturesBefore and fixturesAfter hashes are equal, as are my own hashes.
- Warm-up: neither the JSON nor the log records the number of warm-up opens. The warm-up did not stop, so S > 0 was reached. Run 1's P0 label already showed 596 dropped.

## Session logs
- ms-06 warm: session-1795959573.log, 3 lines (above). No ` warn ` or ` error ` lines.
- ms-07 suite run: session-1795959901.log, 10822 lines, copied to ms-07-session-session-1795959901.log. It has 0 lines with ` warn ` or ` error `.
- Run 1 (warm-up) wrote none.
- The suite wrote these to e2e/out and I copied each as ms-07-out-<name>:
  - console-measure-1795959957793.json
  - console-render-trace-1795960348585.json
  - regression-render-trace-1795960305495.json
  - admission-remediation-render-trace-1795960348498.json
  - tauri.e2e.conf.json
- The listing is in ms-07-out-listing.txt.

## Step 7 (ms-08-after.txt, ms-09-cleanup.txt)
- Fixtures, `diff` of the sorted sha256 lists: identical, 27 files. The two directories were not hashed.
- The suite exited about 13:52:46Z and left the app running. At 13:55:53Z, more than 3 minutes later, these were still running:
  - the app, spatial-ide-shell.exe pid 82676;
  - the suite's own tauri dev tree: vite node pid 33908, tauri.js node pid 76848, esbuild pid 10148, and cmd/npx wrappers 38012, 30736 and 13728.
- I stopped pids 82676, 10148, 33908 and 76848 with taskkill. The wrappers 38012, 30736 and 13728 were already gone.
- After that: no spatial-ide-shell.exe, no listener on 5180 or 9223, and no process with `console67` in its command line other than bash and WMIC.
- HEAD is 1b7c220b9f102088132ced998cfaaa32f1d04610 and the porcelain is empty.
- df at the end: C: 41720 MB, D: 17831 MB available.

## Departures and notes
1. The brief's suite command did not set `SPATIAL_E2E_DEADLINE_MS`. The form's §6 names 5400000, and the suite's default is 2400000 (40 min). I ran the brief's command as written. The deadline did not fire, because the run ended at the S7 stop after about 4 minutes of MEASURE'.
2. The brief says the suite moves LOCALAPPDATA. console.mjs does not set it, so the suite runs against the real app store and its session logs go to the real logs folder. I gave the warm start a scratch LOCALAPPDATA as the brief said. The app still wrote its session log to the real logs folder.
3. I did not keep the hold scripts' own stdout, which the Bash tool returns on the call. The only hold line I saw was `MACHINE_WAITING shared: turn of SpatialIDE held by pid 79564 since 2026-11-29T12:56:40.321Z`. Run 1 and run 2 each waited for their hold's turn. Load from other pieces' runs was possible during the builds and the warm start. It does not touch run 2's S7, which is a content stop.
4. Waiting: I used until-loops on log files, run in the background and foreground, where the brief said not to poll in a loop. I started no watcher process. Seven of those loops finished on their own and their completion notices arrived late.
5. Stops: only S7, from the measurement itself. There was no S9 and no Guardian refusal.

Files, all in D:/wt-data/console67/ms-1129/: ms-01-before.txt, ms-02-build-viewer.log, ms-03-build-shell.log, ms-05-console.log, ms-06-warm.ps1, ms-06-warm.log, ms-07-console.log, ms-07-out-console-measure-1795959957793.json, ms-08-after.txt, ms-09-cleanup.txt.
