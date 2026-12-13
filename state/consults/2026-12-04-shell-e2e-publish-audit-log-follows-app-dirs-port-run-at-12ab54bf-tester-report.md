# shell-e2e-publish-audit-log-follows-app-dirs: the run at the port at 12ab54bf (the form's §4, ADV-2026-12-04-19 item 5), the tester's report

*The tester's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (7139 bytes, sha256 027c8c2091b9ace416ebd1f466d13bc1b671c9fc82f4aa14c954748278f2d48e, as received), except for one span: the short form of the OS temp folder in the store line, written `<temp>`. It was dispatched as logged at 2026-12-04T09:34:59Z and its message was received before 2026-12-04T10:00:59Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T09:34:54.469Z to 2026-12-04T10:00:00.812Z, 48 on claude-sonnet-5-5; its calls: Bash 46, Grep 2, Read 4, SubagentHandback 1. Of the calls the script lists as naming the main checkout, 23 are the Bash tool's starting folder and 4 name the fixtures folder the brief allowed.*

*The custodian's reading of its finding "under the store: NO": the form's F4 gives, for a fresh store, the app's `LOCALAPPDATA` as the new folder and its audit-log override as the file under the suite's inherited `LOCALAPPDATA`, which is the function's answer. The audit-log line naming that file, not one under the store, is that row as observed; APPROVED' and REFUSED' read the app's records back from it. The brief's question was the custodian's, not the form's.*

---

RUN: green at 12ab54bf: publish, 626 s
AUDIT LOG: store line seen: yes; audit-log line seen: yes; under the store: NO (the audit path is the user's own spatial-ide audit folder, not the fresh store); file: exists, 607022 bytes, 1146 line feeds.

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no handoff. No usage figures at hand.

Failure classes for my harness:
- The suite's own command was run through the product's interface, with no store variable set.
- Every result below points to a file in D:/wt-data/auditlog/port (p-NN names).
- The operator-facing lines are copied from this run's log.
- The suite reached its assertions: 4 PASS, 1 SKIP, no FAIL.
This run proves the Windows row only.

IMPORTANT FINDING FOR THE FORM. The suite said the launched app's store was a fresh spatial-store folder, but the audit-log path it printed was NOT under that store. It is under the user's own folder, <profile>\AppData\Local\spatial-ide\audit\publish.jsonl.
- The store line names the 8.3 short form of the temp path, <profile-short>\AppData\Local\Temp\spatial-store-5grddk.
- That file was already there (1146 lines, so about 1144 earlier). This run appended the intent and outcome lines to it, per the APPROVED' and REFUSED' step lines.
- The suite and the form's bullet may disagree here. I do not judge it; the custodian should read the form's §4 "The run at the port" bullet and Amendment 1 against this.

Before state (p-01-before.txt)
- HEAD was 12ab54bf, porcelain empty.
- No spatial-ide-shell.exe running, 0 LISTENING rows on 5180 or 9223.
- filter-zoned.parquet present, sha256 92ed800c…12e46.
- Newest session logs: session-1796365038, session-1796364736 and session-1796364685.
- e2e/out did not exist.
- No PAUSE file (D:/wt-data/port-1130 was empty).
- Temp had 5 spatial-store-* folders (A0tL97, Hw76Qi, T4jKRU, UWhCG8, uwAUVw) among many other spatial-* folders.

Frontend build (p-02-*)
- Exit 0.
- Start 09:35:18Z, end 09:35:45Z, 27 s. The start time was taken just before the hold request, so it includes any hold wait.
- HEAD and porcelain unchanged afterwards.
- Hold and release lines: not captured. The hold output went to the background task's output file, which I was not to read. This is a departure; I redirected only the command's own output.
- Last lines of p-02-frontendbuild.log:
  - "src/generated/NOTICE.txt (3506979 bytes)"
  - vite v6.4.3 production build, 949 modules transformed
  - dist/assets/bootstrap-2JpGrQMc.js 4,700.71 kB (gzip 532.38 kB)
  - chunk-size warning above 500 kB
  - "built in 4.50s"

Debug build (p-03-*)
- Exit 0.
- Start 09:36:03Z, end 09:48:03Z, 720 s. The start again includes the hold request.
- Last compile lines of p-03-debugbuild.log: spatial-kernel was last, then "Finished `dev` profile [unoptimized + debuginfo] target(s) in 11m 59s".
- Exe D:/wt-targets/auditlog-target/debug/spatial-ide-shell.exe: 91,867,648 bytes, 2026-12-04 10:47:56 +0100.
- Hold and release lines were not captured (same reason).

df -m (available MB)
| Point | C: | D: |
|---|---|---|
| Start | 46792 | 61105 |
| After frontend build | 46790 | 61105 |
| After debug build | 46797 | 54097 |
| After suite | 46791 | 51943 |
| End | 46791 | 51943 |
No floor was crossed.

Suite (p-04-publish.log, p-04-time.txt, p-04-rc.txt)
- Start 09:48:18Z, end 09:58:44Z, wall 626 s, exit 0.
- Hold lines not captured. No PAUSE existed at any time, so there were no pauses and no ACK.
- Log lines, masked:
  - `publish: building kernel/examples/verify-bundle (cargo build -p spatial-kernel --example verify-bundle)...`
  - `publish: verify-bundle example built.`
  - `e2e: the launched app's store is <temp>\spatial-store-5grddk (fresh)`
  - `publish: PENDING_ATTEMPT_TTL 600000ms, read from src-tauri/src/publish.rs`
  - `publish: mount-readiness gate PASSED after 1537ms`
  - `publish: audit log for this run: C:\Users\<user>\AppData\Local\spatial-ide\audit\publish.jsonl`
  - `[OPEN] PASS (297ms): admitted; window.__SPATIAL_E2E__.publishPrepareWithDestination now registered (dataset-scoped)`
  - `[APPROVED'] PASS (2202ms): prepared+executed, bundle verified (2000 rows, 1 partitions); 2 audit lines (intent+outcome success, approval_route shell-dialog, destination D:/wt/auditlog/target/e2e-publish-out/approved-…/bundle, no credential needle); prepare-to-execute 3ms`
  - `[REFUSED'] PASS (92ms): refused on the wrong phrase; no bundle directory, no .staging-* debris; audit pair intent+outcome refused, error_kind ApprovalRefused; prepare-to-execute 1ms`
  - `[EXPIRED'] SKIP: no TTL-shortening knob exists for PENDING_ATTEMPT_TTL (600s); the property is unit-tested instead (publish.rs::tests::a_pending_attempt_past_its_ttl_is_treated_as_unknown)`
  - `[FILTERED'] PASS (2634ms): filter_scope null under whole-file; rows 2000 == full dataset 2000; prepare-to-execute 2ms`
- Summary table: OPEN PASS, APPROVED' PASS, REFUSED' PASS, EXPIRED' SKIP, FILTERED' PASS.
- I cut the step lines, so they are not byte-for-byte. The full text is in p-04-publish.log.

Form facts (p-05-after-publish.txt, p-06-stat.mjs)
- Store line seen: yes.
- Audit-log line seen: yes.
- Audit-log path under the store folder: no.
- The file exists: 607022 bytes, 1146 line feeds. My first count, by `node -e`, said "missing" because of a quoting error. I redid it with the script p-06-stat.mjs, which is the real count.

Compile listing (p-05-cargo-at-launch.txt)
- Taken at 09:50:22Z, about 124 s after launch: no cargo.exe or rustc.exe process with "auditlog" in its command line. The verify-bundle build had finished by then.

Session log: new session-1796378317.log, 264 lines, no ` warn ` or ` error ` lines. Copy: p-07-session-session-1796378317.log.

Out folder (p-07-out.txt)
- app.log: 0 bytes.
- tauri.e2e.conf.json: 305 bytes.
- verify-approved-1796378320846.json: "verified":true, 2000 rows, 1 partition.
- verify-filtered-1796378324022.json: 227 bytes.
- There was no app.err.log. All the files are copied as p-07-<name>.

Processes stopped
- spatial-ide-shell.exe, pid 37260, command line `D:/wt-targets/auditlog-target\debug\spatial-ide-shell.exe`.
- No other matching process.
- Afterwards no spatial-ide-shell.exe ran and 0 LISTENING rows were on 5180 or 9223.

Step 7
- Fixture sha256 diff before and after: empty (p-08-fix-after.txt).
- HEAD is 12ab54bf, porcelain empty.
- Temp `spatial-` folders: the only new one was spatial-store-5grddk (p-09-temp-before.txt and p-09-temp-after.txt).
- Since the run was green, I removed exactly that one folder, by its literal path. I removed nothing else, and nothing in D:/wt-targets.

Departures
- No hold or release lines were recorded for any of the three holds.
- The start stamps for steps 2 to 4 were written before the hold request; the suite's start stamp was written after the hold was granted.
- The listing of D:/wt-data/port-1130 was a plain ls, with no PAUSE file in it.
- My first stat count failed on quoting (see above).
- No stops.

Files: all in D:/wt-data/auditlog/port (p-01 to p-09).

REPORT PATH: state/consults/2026-12-04-shell-e2e-publish-audit-log-follows-app-dirs-port-run-at-12ab54bf-tester-report.md
