# e2e-started-suites-attach-to-the-starting-suites-app: `console` at the port at 004b0ebd, the tester's report

*Filed by the custodian from the tester's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The tester (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T02:19:47Z, and its report was received before 2026-12-01T02:39:20Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T02:19:42Z to 2026-12-01T02:30:45Z, 30 on claude-sonnet-5-5; its calls: Bash 34, SubagentHandback 1; 17 of its calls name the main checkout only as the shell's starting folder; 4 of its call records name only the shared fixtures folder under the main checkout's target, which its brief let it list and hash. 8093 bytes, sha256 249d15e4d3c576eabde13ec6c823d3aaf790fcedbc479cd77f8bfc2421ecbb3e. Its words are the tester's; the reviewer's gate, attempt 2, reads them.*

---

CONSOLE PORT: 12/12 steps green (11 PASS + MEASURE' SKIP, opt-in), REGRESS' green; console's store named; [e2e:regression] 1 e2e: lines, [e2e:admission] 1 e2e: lines; fixtures unchanged

Note: "12/12" counts all 12 step lines; MEASURE' printed SKIP (CONSOLE_MEASURE not set). The other 11 are PASS, none FAIL. Model: Sonnet 5.5 (as the definition gives). No override, no handoff.

**Failure-class statement (harness)**
- The harness is the suite's own `npm run e2e:console` launch, with no store variable set.
- Every claim below points to a file in D:/wt-data/f1fix/port: p-01-before.txt, p-02-console.log, p-02-after.txt, p-03-*.
- The lines quoted are byte-copied from the log, with the user name masked.
- The run reached its assertions: REGRESS' ran both started suites to exit 0.

**Step 1 (before, p-01-before.txt)**
- HEAD was 004b0ebdc3b9b055d0bd1999d94256bff0599ffd with no pull. Porcelain was empty. Both node_modules folders exist.
- df: C: 41419 MB free, D: 46245 MB free.
- Newest spatial-ide-shell.exe under D:/wt-targets/f1fix/debug: 2026-12-01 03:01:05 +0100.
- Fixtures: 42 files, sha256 listed in p-01-fx.txt.
- Newest session log was session-1796087458.log, 159301 B, 02:15:13.
- No app was running. LISTENING rows: 5180 = 0, 9223 = 0.
- `<temp>` held 84 `spatial-` folders. The list is in p-01-before.txt.

**Port**
- PAUSE written 2026-12-01T02:20:04Z. ACK and PAUSE were absent before.
- Rows after the run, after the stop: 5180 = 0, 9223 = 0. No spatial-ide-shell.exe.
- PAUSE deleted 2026-12-01T02:30:08Z. Rows after the delete: 5180 = 0, 9223 = 0, no spatial-ide-shell.exe.

**Run (files p-02-*)**
- No warm-up. The hold went straight to the app mounting, in 2846 ms.
- Hold line, verbatim: `MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:19572 also=bash.exe:22340 (commands started from now on inherit it; release when done)`.
- Release line, verbatim: `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:19572 affinity=FF (cores 0-7)`.
- Exit code 0. The log has 43 lines.
- The step lines below are in log order. Lines are cut with `…` where over about 420 characters. REGRESS' is last.
  - `[HEADER'] PASS (17ms): expanded: standing header present with all 3 required phrases; collapsed: header (and .console-entries) absent from the DOM entirely (I9)`
  - `[ECHO'] PASS (227ms): open_dataset request parses as JSON with exactly {skp, path, cancel_key, crs_assertion, identity}; crs_assertion/identity explicit null; label version "skp/0.14" === the entry's own parsed skp field (self-consistent, no hard-coded version anywhere in this suite)`
  - `[TWOCMD'] PASS (302ms): both open_dataset AND describe entries present from the ONE openPath call; describe's request parses with exactly {skp, dataset}`
  - `[HEXLIM'] PASS (3991ms): after a real pan: bbox 4x16-lowercase-hex (xmin=4143d932517d9467, ymin=413254c414617c23, xmax=4143d9a2647af3f8, ymax=413255a43a5c3b46), each verified quoted verbatim in the raw text; limit=null (digits-string-or-null, both allowed)`
  - `[REFUSAL'] PASS (101ms): queryWithFilter("bogus_column_xyz = 1") refused skp.filter_unknown_column; .console-outcome reads "refused"; .console-refusal shows the SAME typed code + verbatim message the returned outcome itself carries (self-consistent)`
  - `[CLASSB'] PASS (408ms): publishPrepareWithDestination -> class-B entry names binding_publish_prepare_e2e_destination ("dev-only E2E test seam, compiled out of every release build (#[cfg(debug_assertions)] on both its definition and its handler registration): mirrors binding_publish_prepare but accepts a destination string directly, standing in for the native save dialog no CDP-driven E2E suite can reach; the grant is…` (cut)
  - `[CLASSC'] PASS (619ms): style.setFillColor #112233 -> a new class-A record_step entry (matching rows 0 -> 1) with outcome "ok"; no class-C entry with an ADR-022 owner`
  - `[GROUP'] PASS (7158ms): 3 style edits -> window items (key, rows inside): ["single a:record_step x1","single c:[P6 placeholder] no API equivalent exi x1","single a:viewport_query x1","single b:writes one diagnostic log line to a ho x1","single a:viewport_query x1", …` (cut)
  - `[COPYTRUNC'] PASS (158ms): NOT-REACHABLE (empirically confirmed, not just arithmetic): a near-cap crsAssertion.definitionJson (base catalog definition 1733 bytes, padded to exactly MAX_CRS_DEFINITION_BYTES=65536) driven through openPath rendered UNTRUNCATED at 66112 bytes < MAX_ENTRY_RENDER_BYTES=80000 (margin 13888 bytes; the whole rendered request is only 576 bytes larger than the 65536-byte definition string alone …` (cut)
  - `[UNCLASS'] PASS (40ms): .console-entry-unclassified count is 0 across the whole run so far (every group expanded first)`
  - `[LABEL'] PASS (5779ms): the label parses with D = S + O and S > 0: "▾ Console — 162 actions (595 dropped: 595 of data requests, cancels and log lines; 0 of other entries)"`
  - `[MEASURE'] SKIP: CONSOLE_MEASURE=1 is not set: MEASURE' is opt-in (section 6 of the Console form, governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md) and runs after the human's sitting`
  - `[REGRESS'] PASS (376218ms): npm run e2e:regression exited 0 (329484ms); npm run e2e:admission exited 0 (46734ms); both attached to THIS run's own already-launched app (same fresh session)`
- There is no first failing step.
- Summary: the table repeats the 12 steps, all PASS except the MEASURE' SKIP. Its last lines, verbatim:
  - `Full render-trace ledger: D:\wt\f1fix\frontends\shell\e2e\out\console-render-trace-1796092182334.json`
  - `This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use.`

**Store**
- Store line, verbatim, once: `e2e: the launched app's store is <temp>\spatial-store-kGKQn7 (fresh)`.
- Listing: `spatial-ide/sessions/` holds two `unsaved-…` session folders. Each holds `history.jsonl` and `locations.json`. There are 4 files in all.
- One file the run wrote: `spatial-ide/sessions/unsaved-6d6ad62c91199f3a94414a98deee9876/history.jsonl`, 4174 B. The other history.jsonl is 1833 B.

**Started suites' lines**
- `[e2e:regression] ` count 1, verbatim: `[e2e:regression] e2e: attached to the starting suite's app on CDP port 9223, its store is <temp>\spatial-store-kGKQn7`
- `[e2e:admission] ` count 1, verbatim: `[e2e:admission] e2e: attached to the starting suite's app on CDP port 9223, its store is <temp>\spatial-store-kGKQn7`
- `not evaluated` lines: none. `cannot be known` lines: none.

**Processes and disk**
- Stopped, as left over from the run: `spatial-ide-shell.exe` pid 82816, command line `D:/wt-targets/f1fix\debug\spatial-ide-shell.exe`. No node, cmd, cargo, rustc or esbuild process with `wt\f1fix` or `wt-targets\f1fix` remained.
- df, before: C: 41419 MB, D: 46245 MB.
- df, after the run and after: C: 41425 MB, D: 46149 MB.

**New files**
- New session log: session-1796091784.log, 938893 B, 03:29:58 +0100. Copied to p-02-session-session-1796091784.log. Nothing in that folder was moved or deleted.
- e2e/out holds three render-trace JSONs, app.log (0 B, copied to p-02-out-app.log), and tauri.e2e.conf.json. There is no app.err.log.

**Fixtures and temp**
- Before and after, 42 files: the sorted sha256 lists are identical (p-01-fx.txt against p-03-fx-after.txt, diff empty).
- `spatial-` folders: 84 before, 85 after. The one made since step 1 is `<temp>/spatial-store-kGKQn7` (03:23:12 +0100). I removed nothing.
- HEAD after the run is still 004b0ebd…. Porcelain is empty.

**Departures and stops**
- Departures: the run's files are numbered p-02-* and the after-checks p-02-after.txt, because p-01 is the before file. The hold line carries an `also=bash.exe:22340` field. It is the script's own output, and I read nothing of the other project.
- Stops: none. Nothing was refused by a hook. The run was not repeated.

All files are in D:/wt-data/f1fix/port: p-01-before.txt, p-01-fx.txt, p-02-hold.txt, p-02-console.log, p-02-release.txt, p-02-after.txt, p-02-session-session-1796091784.log, p-02-out-app.log, p-03-fx-after.txt, p-03-temp-before.txt and p-03-temp-after.txt.
