*Filed by the custodian: the hand-back of the architect's read for PR 359's security posture addendum at edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a (ADV-2026-11-29-26 item 7), by a read of the piece's diff from its merge base, with no run. It takes no gate-log row. The architect (claude-opus-5-5) was dispatched as logged at 2026-11-29T22:21:21Z and received at 2026-11-29T22:24:17Z (date -u). By the facts script, its records run from 2026-11-29T22:21:12Z to 2026-11-29T22:23:41Z, 52 on claude-opus-5-5; its calls: Read 30, Glob 8, Grep 34, SubagentHandback 1; none of its calls names the main checkout as its starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 8782 bytes, sha256 f45462ccca5c720c6c4c778577f1d6e3dd71748939b6938759fffbcd9031569f. Its words are the architect's.*

---

POSTURE ADDENDUM: PR 359 (a) changes nothing (b) changes nothing (c) changes nothing — cut/console-stream-lane @ edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a

This is an addendum only. It rules nothing. The diff read is D:/wt-data/posture-1129c/pr359.diff: merge base 3aa8932786ed320f829c1bdd624b3957fcc87914 to head edb4e096, 91391 bytes, sha256 210bf295a43ea04d38cb2cc2377cf3040410e9d9a536a6df32b3db4bb6e6ddbc (index.txt:1). It has 13 files, all under frontends/shell/src/console/ and frontends/shell/e2e/ (pr359.stat:1-14).

SUMMARY
(a) changes nothing. The Console's in-memory ring is split into two rings of 128, sorted by entry kind, and the label shows two drop counts. Nothing is written to the session log or to any file, nothing is redacted differently, and nothing leaves the machine.
(b) changes nothing. No protocol/, kernel/, engine/ or src-tauri/ file is in the diff, and no code for the session, origin, token, ticket or data-plane attach is touched.
(c) changes nothing. capabilities/default.json and the lib.rs:550-573 `generate_handler!` list are the same at edb4e096 and on main. The diff adds no invoke and no command. The new `lane` mark is read only inside console/.

ITEM 2
(a) changes nothing. What I checked against docs/09 (Posture; Credential leakage; Local listening sockets; Telemetry):
  - Retention. recorder.ts:318-326 (`laneOf`), :339-348 (`push`), :353-355 (`droppedCount(lane)`) and :363-372 (`entries()` merging the two rings) change only which in-memory ring holds an entry, and that each ring holds at most 128 (recorder.ts:180).
  - Every eviction is still counted. CL4 in recorder.test.ts asserts that `count()` plus both drop counts equals every entry recorded.
  - What an entry contains does not change. No capture site is in the diff: skp/client.ts, diagnostics/log.ts and skp/dialog.ts are absent. The header saying the recorder is a working set with "no persistence, no export" (recorder.ts:18-20) is unchanged context. So is the rule that a binding command's error text never reaches the Console and goes to the session log only (recorder.ts:213-223).
  - What the Console shows. The only new text is the label at consoleViewModel.ts:67-72, called at ConsolePanel.tsx:69: three integers and fixed words, with no entry content. The rows' rendering, `CLASS_B_THREW_SENTENCE` and `render.ts` are not changed.
  - Session log. The piece writes nothing new to it. `binding_log_session_event` gains only `lane: "stream"` (surfaceRegistry.ts:119), which changes the ring its Console entries sit in. The log line itself, and what the host writes, are untouched.
  - What leaves the machine. The product files have no network, IPC or file-write code.
  - The e2e harness. MEASURE' writes out/console-measure-<ms>.json under the harness's OUT_DIR (e2e/console.mjs, in the hunk at :841-1043, `writeFileSync` inside `stepMeasure`'s finally). It holds labels, run figures and the fixtures' paths and hashes. It is opt-in, runs only in the e2e suite and does not ship.
  - The other reading, named and not ruled. If the human reads the Console as the log that docs/09's Posture sentence "attributable and logged" requires, retention changes shape. Entries of the other kind are now capped at 128 rather than sharing 256, so a session with no stream traffic keeps fewer of its newest actions, and a load-heavy session keeps more. I give "changes nothing" on three grounds: docs/09 names no Console; the recorder declares itself not a durable log and has always evicted with a count; and the piece adds no logging and removes none.
(b) changes nothing. Every changed path is under frontends/shell/src/console/ or frontends/shell/e2e/ (pr359.stat:1-13). The new `lane` field (surfaceRegistry.ts:88-89, :119) and `isStreamLaneName` (surfaceRegistry.ts:445-448) have one product caller, the Console's ring choice (recorder.ts:321, :323). Nothing that mints, redeems or attaches a stream, ticket, token or origin is touched.
(c) changes nothing.
  - The capabilities file is byte-identical on both sides: frontends/shell/src-tauri/capabilities/default.json lines 1-11 read the same at D:/wt/read-1129y and C:/dev/wt/console67. It is the only file there by Glob on each side.
  - The command list is identical: lib.rs:550-573 lists the same 16 commands plus the `#[cfg(debug_assertions)]` e2e destination seam on both sides.
  - No `invoke` is added. By Grep under src/, the registry (`classARows`, `classBRows`, `SURFACE_REGISTRY`, `isStreamLaneName`) is used only inside console/, so the mark gates nothing the page can call.
  - The two comments added at surfaceRegistry.ts:129 and :138 describe the existing instrumented-build picker slots. They are comments only, and change no code path.
  - The e2e harness's `page.setViewportSize` and CDP `Emulation.clearDeviceMetricsOverride` calls are Playwright calls against the dev build. They are not app commands.

ITEM 3
The diff touches none of: files under capabilities/, the shell's command registration (lib.rs `invoke_handler`), docs/09, ADR-019 or ADR-020.

ITEM 4
None of the five build-gate reports on main has a sentence on the three things, so none differs from mine in those terms.
  - The nearest lines are build-gate-architect.md:111 ("no wire change", within console/ and the e2e files) and :113 (ADR-006 not engaged, view state). They are consistent with (b) and (c), but they do not say "changes nothing" in so many words.
  - The form has no security or Out-of-scope sentence in these terms either. Its §1 "May not claim" excludes any wire change, capture-site change or ADR amendment (CONSOLE-STREAM-LANE-PREREGISTRATION.md:89 on main), which is consistent with mine.
  - Coverage. The five reports read heads 4eae8c9c, 12251bc8 and 1d20b313 (each report's line 6). The diff to edb4e096 also carries the later commits that Amendments 9 to 15 record (the MEASURE' P0 wait and F1). This addendum covers the whole diff to edb4e096.

ITEM 5
No. Commit 4, as described (the words of KNOWN-LIMITATIONS item 67 only), changes no code and no file among the three things, so it cannot change (b) or (c). It could change (a) only if its words claimed something about logs, redaction or what leaves the machine, and words of a limitation change no behaviour. If commit 4 touches any file other than KNOWN-LIMITATIONS.md, these sentences need a re-read of that file.

FILES READ (Read, Grep and Glob only; nothing run, nothing written; no file in the main checkout)
- D:/wt-data/posture-1129c/: index.txt (whole), pr359.stat (whole), pr359.diff (whole, 1-1322).
- D:/wt/read-1129y/ (main @ 3d8951d8):
  - state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-….md (whole, 1-44)
  - state/consults/2026-11-26-advisor-draft-adv-2026-11-26-21-….md (grep, :17)
  - state/directives/2026-11-28-the-humans-message-….md (grep, :1, :7)
  - docs/09_Security_and_Privacy.md (whole, 1-64)
  - docs/adr/ADR-019-control-plane-admission-tickets.md (1-91; headings by grep; grep for console/recorder)
  - docs/adr/ADR-020-data-plane-origin-admission-for-an-embedded-consumer.md (1-150; headings by grep, Amendment 1 at :150 and Corrigendum at :680; greps for shell src paths, :348 and :445, and for console, :47, :270, :292, :580, :594, all of them the process console, not the Action Console)
  - docs/ (grep "attributable")
  - frontends/shell/src-tauri/capabilities/default.json (whole, 1-11; the only file there by Glob)
  - frontends/shell/src-tauri/src/ (grep invoke_handler/generate_handler: lib.rs:550-590, commands.rs:19-59, :615-655)
  - state/consults/gates/2026-11-29-security-posture-addenda-prs-367-360-361-362-364-architect.md (whole, 1-143)
  - governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md (1-130; headings by grep; Amendments 14-15, 1380-1403; grep for security/docs/09/capabilities/21a)
  - state/consults/gates/*console-stream-lane-build-gate* (5 files by Glob; greps across all five for security, docs/09, ADR-019/020, capabilities, redaction, session log, wire, IPC, invoke, src-tauri, Verdict and heads; build-gate-architect.md 100-119)
- C:/dev/wt/console67/ (@ edb4e096):
  - frontends/shell/src-tauri/capabilities/default.json (whole, 1-11; the only file there by Glob)
  - frontends/shell/src-tauri/src/ (the same greps as on main: lib.rs:550-590, commands.rs:19-59, :615-655)
  - frontends/shell/src/console/recorder.ts (1-45, 205-234; grep for line numbers and for docs/09/redact/secret)
  - frontends/shell/src/console/ (greps for line numbers in surfaceRegistry.ts, consoleViewModel.ts, ConsolePanel.tsx, collapsedCountSync.ts)
  - frontends/shell/src/ (grep for classARows/classBRows/SURFACE_REGISTRY/isStreamLaneName: files under console/ only)

REPORT PATH: state/consults/gates/2026-11-29-security-posture-addendum-pr-359-at-edb4e096-architect.md
