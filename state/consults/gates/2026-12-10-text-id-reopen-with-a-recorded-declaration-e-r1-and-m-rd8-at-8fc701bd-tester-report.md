# PR 369: the tester's report, first part: E-R1 green at 8fc701bd, 14 of 14 steps; M-RD8 not run, the tester stopped before its launch

*Filed by the custodian. The report of the tester (Sonnet) on E-R1 and M-RD8 at the port at 8fc701bd under ADV-2026-12-10-32 item 10, filed now as the first part of that report under ADV-2026-12-10-40 item 1; by the facts script its first call was at 2026-12-10T22:06:41.062Z and its last at 2026-12-10T22:42:58.997Z, on claude-sonnet-5-5 alone, its calls Bash 56, SubagentHandback 1; the 28 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the 10 entries the script lists as commands into the main checkout are its reads of the fixtures' names and sha256 under target/fixtures/manual-walkthrough, which its brief allows; its final message names the main checkout, saying what it read. Received before 2026-12-10T22:43:51Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (12480 bytes, sha256 a472c32bba1f11eabc67bbe1656c0617923e7497e21af379ccb5f4071a2ad9c7). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The advisor reads this as a run not made, not a mutation that did not fail as declared; E-R1 stands as run; M-RD8 is run alone, once, at the same head, under a narrowed process check (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-40-pr-369-m-rd8-run-alone-once-at-8fc701bd-the-process-check-narrowed.md`, items 1 to 4). The mutation applied for about eight seconds in the same call as the re-check, then reverted with no launch, is accepted as disclosed (item 5); PR 369's closing amendment names it in one line.*

---

STOP: step 6 (M-RD8), before its launch: at the step-2 re-check, `tasklist` showed a process whose image name holds `spatial`. It is not mine: spatial_ide_shell_lib-3f1…exe pid 48604, parent 70788, created 2026-12-10T23:42:00+01:00 (22:42:00Z). Its command line was `D:/wt-targets/g3\debug\deps\spatial_ide_shell_lib-3f1a8a928de4108f.exe publish::tests::`, which is another worktree's cargo test. The brief says stop if one is found. I had already applied the mutation in the same Bash call. I reverted it at once. M-RD8's launch never happened. I did not touch pid 48604. C1 AT 8fc701bd: E-R1 GREEN 14 of 14 steps, TEXTID-C1 PASS; M-RD8 NOT RUN (stopped before launch: a foreign spatial_ide_shell_lib test process, pid 48604 from D:/wt-targets/g3, was running); warm-up up after 5 min; exe at E-R1 reused

Identity: I ran as Sonnet 5.5, with no model override and no context handoff.

Four failure classes, as they apply here:
- **Interface:** the harness is the suite's own `npm run e2e:admission`, which launches the real app. The warm-up used `tauri dev` with the committed overlay, and I wrote no config.
- **Result claims:** every claim below points to a log in the er folder.
- **Operator-facing lines:** they describe this run at this commit, 8fc701bd.
- **Assertion reached:** E-R1 reached every step's assertion, with 14 step lines printed. M-RD8 did not run, so it has no measurement.

No usage figures are at hand.

REPORT PATH: state/consults/gates/2026-12-10-text-id-reopen-with-a-recorded-declaration-e-r1-and-m-rd8-at-8fc701bd-tester-report.md

All logs are in D:/wt-data/c1rd/er1-1210/er.

**Warm-up (step 4)**
- Started 22:20:23Z (warm-t0.txt). Before it, HEAD was 8fc701bd, the porcelain empty, D: 36222 MB free, no PAUSE.
- The port 9223 answered 200 and the exe was newer than er-01-before.txt, checked at 22:25:24Z, so up after about 5 min.
- The exe: 91,893,248 bytes, 2026-12-10 23:25:10 +0100, sha256 fd730e9b5b4968a3a7e2d252da5a4d9120463f0734a3a9027378798274e7f78e.
- The overlay sha256 was 71f983bb5c50758ced7a233b2532ff98c426a55a9f506e933ca5d51300a73094 before the warm-up and after it.
- D: free was 36222 MB before and 36047 MB after.
- I stopped the tree by pid 14768, a node.exe running `npx-cli.js tauri dev --config e2e/out/tauri.e2e.conf.json`, created 2026-12-10T23:20:59.1275020+01:00. Its parent 60940 was a bash.exe, which I did not stop. taskkill /T ended 17 processes (cmd 36540, tauri.js node 57692, cargo, rustc and others), and nothing was left running or listening afterwards.
- er-04-warm.log is 1870 bytes. The hold's exit code was 1, because the `timeout` wrapper was killed with the tree.
- Last 20 lines of the warm log, masked and with the progress bars shortened (the log itself has them in full):

```
     Running BeforeDevCommand (`npm run dev`)
> spatial-ide-shell@0.1.0 dev
> vite
  VITE v6.4.3  ready in 494 ms
  Local:   http://localhost:5180/
     Running DevCommand (`cargo  run --no-default-features --color always --`)
        Info Watching D:\wt\c1rd\frontends\shell\src-tauri for changes...
   Compiling spatial-skp v0.0.0 (D:\wt\c1rd\protocol\skp)
   Compiling spatial-ide-shell v0.1.0 (D:\wt\c1rd\frontends\shell\src-tauri)
   Compiling spatial-engine v0.0.0 (D:\wt\c1rd\engine)
    Building [=====> ] 565/571 … 570/571
     Running `D:/wt/c1rd/target\debug\spatial-ide-shell.exe`
[spatial-ide-shell] session log: C:\Users\<user>\AppData\Local\dev.spatialide.shell\logs\session-1796941520.log
[spatial-ide-shell] data-plane expected origin (config mirror): http://localhost:5180/
```

- Even with LOCALAPPDATA pointed at the warm-store, the app's session log went to the real dev.spatialide.shell logs folder, session-1796941520.log. The warm-store was removed in step 8.

**E-R1 (step 5)**
- Command: `PREFIX timeout 2400 npm run e2e:admission`, run from D:/wt/c1rd/frontends/shell in the hold of m-05-hold.txt. Log: er-05-admission-ER1.log, 43 lines.
- Hold line: MACHINE_HOLD shared project=SpatialIDE cores=0-7 affinity=FF shell=bash.exe:60152 …. Release line: MACHINE_RELEASED project=SpatialIDE shell=bash.exe:60152 affinity=FF (cores 0-7). Several MACHINE_WAITING lines came first.
- Started 22:25:52Z; I read the result at 22:41:27Z. Exit code 0.
- The store line the suite printed: `the launched app's store is D:\wt-data\c1rd\er1-1210\tmp\spatial-textid-store-JgCt0F (kept)`.
- Mount gate: PASSED after 2556ms.
- All 14 steps PASS: ASSERT', PASTED', AXISTRAP', NODEF', MAP', DECLARE-SESSION', TEXTID', TEXTID-C1, DUPKEY', BOTHNEEDED', CONFLICT', CANCELOPEN', NOPERSIST', OVERBOUND'. None was skipped. CANCELOPEN' printed PASS (485ms), not SKIPPED-FAST.
- The full step lines are in the log and in its Summary table. TEXTID-C1's line whole (verbatim, masked, from the log's line 17, not its Summary cell):

`[TEXTID-C1] PASS (2112ms): (1) text-id-no-integer-refused.parquet chosen and saved; (3) another file opened and the close of (1)'s open seen, the control's reopen refused with identity_source file:id and the choice offered, and opened by a click; (4) another file opened and the close of the control's open seen; (5) P2, a copy of the saved folder with its identity recorded as {"column":"id"}, refused as engine.identity_unusable with identity_source mapped:id, R-ENG beside it and no choice offered`

- After the suite: the overlay sha256 was unchanged (71f983bb…). The exe was not rebuilt (same sha256 and time 23:25:10 as the warm-up), so "reused".
- The suite printed that it left the app running on CDP port 9223. It also wrote the render trace admission-remediation-render-trace-1796942484124.json (2,291,537 bytes); the overlay file was rewritten with the same content.
- Leftovers, all qualifying (names allowed, command line holds wt\c1rd, created 23:40:12 to 23:40:20 +0100, after my 22:25:52Z note):
  - cmd.exe 59224, created 23:40:12.1867140+01:00, `cmd /d /s /c "npx tauri dev --config D:\wt\c1rd\frontends\shell\e2e\out\tauri.e2e.conf.json"`.
  - node.exe 75312 (npx-cli.js), cmd.exe 65928 and node.exe 33416 (tauri.js), all the same tauri dev tree.
  - node.exe 12352 (vite.js), created 23:40:15.
  - spatial-ide-shell.exe 40764, created 23:40:20.
  - I ran `taskkill /T /F /PID 59224`, which ended 19 processes. Pids 12352 and 40764 were already gone when I tried them. Afterwards nothing ran as spatial-ide-shell and nothing listened on 5180 or 9223.
- Copied: er-05-out-admission-remediation-render-trace-1796942484124.json and er-05-out-tauri.e2e.conf.json.
- New session logs, copied:
  - er-05-session-session-1796941520.log (the warm-up's): 3 lines, no warn or error lines.
  - er-05-session-session-1796942421.log (E-R1's): 1508 lines, no ` warn ` or ` error ` lines.
- df after E-R1: C: 47025 MB, D: 36072 MB.
- app.err.log and app.log tails are not given: E-R1 was green, and e2e/out/app.log is 0 bytes (dated 2026-12-01).

**M-RD8 (step 6): not run**
- The mutation script is er-06-mutate.mjs, 1387 bytes, sha256 627cbb82fd70609578dc04bb6b41993c2b563abf361f94bfce7ae487c27e7227. It was printed before use and never changed.
- `apply` printed `applied; saved sha d4aad4c0b428e02b2516c7d0294b029ea3a3591eb3bcacbf729ebe916c80e9a0`. The diff (also in er-06-mutation.diff), verbatim:

```
diff --git a/frontends/shell/src/admission/AdmissionPanel.tsx b/frontends/shell/src/admission/AdmissionPanel.tsx
index 3caaaeeb..cbec2016 100644
--- a/frontends/shell/src/admission/AdmissionPanel.tsx
+++ b/frontends/shell/src/admission/AdmissionPanel.tsx
@@ -226,7 +226,7 @@ export function rowPositionOffer(state: State): RowPositionOffer | null {
   if (state.kind !== "refused") return null;
   if (state.refusal.code !== "engine.identity_unusable") return null;
   if (fieldValue(state.refusal, "column") !== "id") return null;
-  if (fieldValue(state.refusal, "identity_source") !== "file:id") return null;
+  if (false && fieldValue(state.refusal, "identity_source") !== "file:id") return null;
   if (state.options.identity) return null;
   if (state.options.setAsideFileId !== undefined) return null;
   return { path: state.path, options: state.options };
```

- `revert` printed `reverted; matches HEAD: true`. The porcelain was empty and `git diff` was 0 bytes afterwards.
- Departure from the brief: my step-2 re-check and the `apply` ran in one Bash call, so the file was mutated for about 8 seconds, from 22:42:01Z to about 22:42:09Z, before I saw the process. No app was launched during that time.
- The foreign process was a test binary from D:/wt-targets/g3 (spatial_ide_shell_lib-3f1a8a928de4108f.exe, args `publish::tests::`), created 1 second before my check. It was still listed at 22:42:09Z. Port 5180 and 9223 listeners were 0.
- The M-RD8 declaration (TEXTID-C1 failing at step (5) with steps (1) to (4) passing) is still unmeasured at this head. It needs a fresh start and a re-dispatch once nothing else matching `spatial` is running. E-R1 would not need to be rerun if the custodian accepts this E-R1.

**Steps 1 to 8 in order**
1. **Before** (22:06:54Z, er-01-before.txt):
   - HEAD was 8fc701bd, the porcelain empty, C: 47238 MB and D: 36260 MB free.
   - Spatial processes 0, listeners on 5180 and 9223: 0.
   - The 28 fixture file hashes equal the list exactly; the only diff lines in the file are sha256sum's "Is a directory" for 5 sub-folders (100k-happy-path, asddasdsa, attributes-multitype-cv, attributes-multitype, filter-zoned). They are not files and were there before. The clean list is fix-before-clean.txt.
   - 2033 names in the logs folder (sess-before.txt; the file has the whole list, the newest are session-1796930332, -934617 and -934825).
   - e2e/out held 2 render traces dated 2026-12-01, app.log (0 bytes) and the overlay (305 bytes, sha256 71f983bb…, 2026-12-01 02:10:48 +0100).
   - The old text count was 1.
   - The worktree checks passed: HEAD is H, the porcelain is empty, both node_modules exist, and both diff stats are empty.
2. **Port:** no PAUSE before each launch (22:07:46Z, 22:20:17Z, 22:25:52Z, 22:42:01Z). No pause, no ACK.
3. **Builds:**
   - bundle-viewer: exit 0, hold file m-02-hold.txt (waited behind others), log er-02-build-viewer.log.
   - shell: exit 0, m-03-hold.txt, er-03-build-shell.log.
   - Both viewer-asset-hashes.json and NOTICE.txt exist, the porcelain is empty, the overlay sha256 is 71f983bb….
   - Last line of the viewer log: `scan-dist: reviewed row app.js local-filesystem-path 7291: not found`; it still exited 0.
   - Finished 22:20:17Z; df C: 47049, D: 36222.
4. **Warm-up:** as above (er-04-warm.log, m-04-hold.txt). The hold's exit code was 1.
5. **E-R1:** as above (er-05-*, m-05-hold.txt).
6. **M-RD8:** apply, revert, no launch.
7. **After each launch:** done for the warm-up and E-R1; the leftover calls are described above. The wait was done by the scripted loop in step 4 (b); the step-7 poll loop was not needed because the suite's log said it left the app running.
8. **After all** (22:42:20Z):
   - The fixtures' 28 hashes equal the list (fix-after.txt, FIX-MATCH-AFTER). The folder holds 33 entries, the same as before.
   - HEAD is 8fc701bd, the porcelain is empty.
   - C: 47025 MB and D: 35996 MB free (D: was 36260 MB at the start).
   - `rm -rf D:/wt-data/c1rd/er1-1210/warm-store` was run, and ls shows it gone.
   - Top-level folders under tmp: node-compile-cache. The kept store folder spatial-textid-store-JgCt0F is not there now: the suite named it "kept", but it is not a top-level folder at the end (not investigated).

**Processes stopped:** pid 14768 and its tree (warm-up) and pid 59224 and its tree (E-R1 leftovers), as logged above. Nothing else.

**Pauses:** none.

**Files read:**
- Fixtures: names and sha256 only, in C:/dev/spatial-ide/target/fixtures/manual-walkthrough.
- D:/wt-data/m5a-series2-ref/fixtures-first-part.txt, the whole list.
- The names of the files in the logs folder under dev.spatialide.shell.
- D:/wt-data/port-1130, listed only (empty).
- I did not read the README sections or the comment above `stepTextidC1`, and I made no use of them.

**Departures from the brief:**
- The mutate's apply and the step-2 check ran in one call, as above.
- The tasklist grep in my first "before" counted `spatial` anywhere, which is fine.
- The scripted fixtures compare used `*.parquet *.json` rather than the full listing.
- I did not copy app.err.log or app.log tails, as above.

REPORT PATH: state/consults/gates/2026-12-10-text-id-reopen-with-a-recorded-declaration-e-r1-and-m-rd8-at-8fc701bd-tester-report.md

No call was refused.
