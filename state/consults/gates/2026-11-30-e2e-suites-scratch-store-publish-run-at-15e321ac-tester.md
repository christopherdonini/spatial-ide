# The scratch-store node's publish run at the port, at 15e321ac (ADV-2026-11-30-22 item 5): the tester's report

*Filed by the custodian from the tester's final message, byte for byte below the rule, with the two-space indent the harness adds removed, and one mask: the OS temp folder's path in the store line is written `<temp>`. Run facts by the facts script (no transcript was opened): first 2026-11-30T20:57:03.747Z, last 2026-11-30T21:07:48.049Z, models {"claude-sonnet-5-5":47}, tools {"Bash":54,"SubagentHandback":1}, main-checkout matches {"cwd/Bash":27}. Received before 2026-11-30T21:12:07Z (date -u, the hold note). The custodian rules nothing here.*

*The run's store, spatial-store-Seokm8, was removed by literal path after the report, as logged at 2026-11-30T21:15:52Z. Sha256 of the message before the mask: f8eb6759da42882210a2a023583346cc6dda7d37a4b014029b39bd383f07aab1; after: a762c648634e7f6a47942dd8f44bb32d8ff386d470ff9ed0ecee6b937a80f144.*

---

STORE PUBLISH: green; store <temp>\spatial-store-Seokm8; audit log <profile>\AppData\Local\spatial-ide\audit\publish.jsonl; APPROVED' records 2

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. No token figures at hand.

Four failure classes for this harness:
- The harness is the suite's own launch (`npm run e2e:publish`), the interface the product exposes.
- Every result claim below points to a log in D:/wt-data/scratchstore/port2.
- The lines I copied describe this commit's run.
- The suite reached its assertions: APPROVED', REFUSED' and FILTERED' each ended PASS, and EXPIRED' is SKIP by the suite's own stated reason.

**Step 1 (q-01-before.txt)**
- HEAD 15e321acee7e95e51b0808a0206b19c8da69bf5c, porcelain empty, both node_modules present, target dir D:/wt-targets/scratchstore present.
- df before the run: C: 42238 MB free, D: 45386 MB free.
- Many older `spatial-` folders were in <temp>. The newest before the run were from 2026-11-30, up to `spatial-ide-flush-refused` at 18:28.

**Builds** (each in its own shared hold; porcelain empty afterwards)
- bundle-viewer build: rc 0, about 20:57, log q-02.
- shell build: rc 0, 20:58:09, log q-03.
- cargo build: rc 0, 20:58:12 to 21:00:57 UTC, "Finished dev profile in 2m 41s", log q-04. It recompiled spatial-ide-shell, so it did find something to build.

**Port**
- PAUSE written 2026-11-30T21:01:01Z.
- The step 4 b wait returned at once, because SERIES-ENDED was already there. No ACK file existed. The SERIES-ENDED line, verbatim: "PR B's head series ended; its tester's report received before 2026-11-30T20:59:30Z (date -u); no app runs and no LISTENING row on 5180 or 9223 at that time".
- Port check before the run: no spatial-ide-shell.exe, and 0 LISTENING rows on 5180 and 9223. So there was no 3-minute wait.
- PAUSE deleted at 21:07:23 UTC. After the stops below, there was no spatial-ide-shell.exe and no LISTENING row on 5180 or 9223.

**Run**
- Command, from D:/wt/scratchstore/frontends/shell, in one shared hold (-Minutes 30, -MaxWaitMinutes 50): `CARGO_TARGET_DIR=D:/wt-targets/scratchstore npm run e2e:publish > D:/wt-data/scratchstore/port2/q-05-publish.log 2>&1`. It set no store variable. The README entry gave no extra set-up step.
- Started about 21:01:30, finished before 21:04:01. No warm-up was needed.
- Exit code: I did not see it. The code was echoed only into the background task's output file, which the brief forbids me to read. The hold chain reported exit 0 and the log carries the full summary. Treat the suite's rc as not read.
- The log has no single verdict line. Its Summary table reads:
  - OPEN PASS
  - APPROVED' PASS
  - REFUSED' PASS
  - EXPIRED' SKIP (no TTL-shortening knob; unit-tested instead)
  - FILTERED' PASS
- Last line, verbatim: "This run launched the app; it stays RUNNING on CDP port 9223 for further interactive use."
- Store line, verbatim, appearing once: `e2e: the launched app's store is <temp>\spatial-store-Seokm8 (fresh)`. The <temp> folder is `spatial-store-Seokm8`.
- Store listing (q-06-after-publish.txt, names and sizes only):
  - `spatial-ide/sessions/unsaved-fbfbca1b1a2ccf4f08ca8fbb7c104133/history.jsonl`, 1839 bytes
  - `spatial-ide/sessions/unsaved-fbfbca1b1a2ccf4f08ca8fbb7c104133/locations.json`, 214 bytes
- File the run wrote under the store: `history.jsonl`, 1839 bytes.
- No publish.jsonl and no `audit` folder is in the store listing. That fits correction round 2, where the audit log stays in the user's own store.
- Audit-log line, verbatim except that the user name is masked: `publish: audit log for this run: C:\Users\<user>\AppData\Local\spatial-ide\audit\publish.jsonl`. This is under <profile>, not under the scratch store. I never opened, listed or touched it.
- APPROVED' step line, verbatim up to the attempt id and destination: "APPROVED'  PASS    prepared+executed with attempt 9d9f8ef981c7474407819d50bd825cad; bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-dialog, destination "D:/wt/scratchstore/target/e2e-publish-out/approved-1796072593508-808100/bundle", no credential needle); prepare-to-execute 6ms". The count is 2 records.
- The check at this head is in `frontends/shell/e2e/publish.mjs`, which has `if (records.length !== 2) {` at line 396 and at line 461. APPROVED' passed, so it found exactly 2.
- REFUSED': audit pair intent+outcome refused, `ApprovalRefused`. prepare-to-execute: 6 ms for APPROVED', 4 ms for REFUSED', 12 ms for FILTERED'. FILTERED' read 2000 rows, equal to the full dataset.
- e2e/out listing saved in q-07-out-publish-listing.txt. There is no app.err.log. app.log is 0 bytes and dated 19:55, so it is from an earlier run and I did not copy it.

**Processes stopped**
- The suite leaves its app running by design. 3 minutes after it exited (checked 21:07:05), the app and its dev chain were still up, so I stopped them with Stop-Process:
  - 71048 `spatial-ide-shell.exe "D:/wt-targets/scratchstore\debug\spatial-ide-shell.exe"`
  - 68672 `node.exe ... D:\wt\scratchstore\frontends\shell\node_modules\@tauri-apps\... vite\bin\vite.js` (the one listening on 5180)
  - 33700 `node.exe ... @tauri-apps\cli\tauri.js dev --config D:\wt\scratchstore\frontends\shell\e2e\out\tauri.e2e.conf.json`
- These were already gone when I reached them: 7796 (cmd.exe running `tauri dev`), 40516 (node.exe running `npx-cli.js tauri dev`), and 29700 (cmd.exe running `npx tauri dev`).
- I stopped nothing of the other series.

**df**
- After the run: C: 42237 MB free, D: 45388 MB free.
- After all: unchanged, C: 42237 MB, D: 45388 MB.

**After all (step 9)**
- HEAD is still 15e321ac..., and porcelain is empty.
- New `spatial-` folder in <temp> since step 1: `spatial-store-Seokm8`, made 22:03 local time.
- `spatial-ide-flush-refused` shows a changed time (22:01 local). It existed before, and I did not touch it.
- I removed nothing. The custodian removes `spatial-store-Seokm8`.

**Departures and stops**
- No stop. No git write.
- I used `timeout N tail -f /dev/null` as a wait in the foreground. The run itself was backgrounded.
- The cargo build recompiled the shell crate instead of finding almost nothing, which the brief expected.

Files are in D:/wt-data/scratchstore/port2: q-01-before.txt, q-02-build-viewer.log, q-03-build-shell.log, q-04-build-cargo.log, q-05-publish.log, q-06-after-publish.txt, q-07-out-publish-listing.txt, q-08-after.txt.
