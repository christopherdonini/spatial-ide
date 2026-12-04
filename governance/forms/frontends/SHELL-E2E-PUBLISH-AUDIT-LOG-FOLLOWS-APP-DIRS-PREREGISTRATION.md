# The e2e publish script finds the audit log by the application-directory boundary table (shell-e2e-publish-audit-log-follows-app-dirs) — five-line short form (`AUTONOMY.md` §21d)

Committed before any change, per the short-form discipline; append-only once committed. The shell lane's piece the advisor placed as filler entry 18 in ADV-2026-11-15-13 (`state/directives/2026-11-15-advisor-ruling-adv-2026-11-15-13-shell-e2e-publish-audit-log-follows-app-dirs-filler-18-s3-budget-30-the-whole-boundary-table-the-windows-row-included.md`) and started in ADV-2026-12-04-19 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-19-the-publish-audit-log-node-goes-next-five-line-form-the-reviewer-alone-proved-by-a-table-of-environments-then-one-run.md`), under the human's delegation of 2026-11-13. Drafted by the custodian from the code at main 8754fd3f; the facts below are by my reading and the gate checks them.

---

## 1. Facts to confirm

- **F1, the function today.** `resolveAuditLogPath` in `frontends/shell/e2e/publish.mjs` takes no arguments and reads `process.env` and `process.platform`:
  - `SPATIAL_IDE_AUDIT_LOG`, when non-empty, is returned as it is;
  - on Windows, `LOCALAPPDATA` joined with `spatial-ide/audit/publish.jsonl`, with no check that it is absolute, and an error when it is unset;
  - on every other platform, `XDG_DATA_HOME`, else `HOME/.local/share`, with no check that either is absolute; macOS has no row of its own;
  - otherwise an error.

  Its two callers are the steps that read the audit records back for a destination tag (APPROVED' and REFUSED', each expecting two records).
- **F2, the boundary table.** `engine/src/app_dirs.rs` gives the data directory: `LOCALAPPDATA` on Windows; `HOME/Library/Application Support` on macOS; `XDG_DATA_HOME`, else `HOME/.local/share`, on other Unix; none elsewhere. `data_dir_for` uses a value only when it is an absolute path (`absolute_value`), and a variable the table does not name for a platform is never read for it.
- **F3, the app's log.** `resolve_log_path` in `kernel/src/permission/audit/log.rs` takes `SPATIAL_IDE_AUDIT_LOG` first, refusing a relative one, and otherwise joins `spatial-ide/audit/publish.jsonl` onto that data directory, refusing when there is none.
- **F4, the launched app's environment (ADV-2026-12-04-19 item 4, first bullet).** Since PR 374, `launchEnv` in `frontends/shell/e2e/lib.mjs` copies the suite's environment, sets `LOCALAPPDATA` to the store `storeForLaunch` chose, and, for a fresh store only, sets `SPATIAL_IDE_AUDIT_LOG` to the file under the inherited `LOCALAPPDATA` when that value is non-empty and absolute and no override was set. On Windows, case by case, the function's answer is the file the launched app writes:
  - **a set override:** the suite and the app carry the same `SPATIAL_IDE_AUDIT_LOG`; both use it;
  - **the own store** (`SPATIAL_E2E_OWN_STORE=1`): the app's `LOCALAPPDATA` is the suite's own, and no override is set; both join the same file onto it;
  - **a fresh store:** the app's `LOCALAPPDATA` is the new folder, and its override is the file under the suite's inherited `LOCALAPPDATA`, which is the function's answer;
  - **a kept store** (the inherited `LOCALAPPDATA` is a `spatial-` folder): the app's `LOCALAPPDATA` is that same folder, with no override; both join the same file onto it.
- **F5, the case this node does not change (ADV-2026-12-04-19 item 4, second bullet).** Where the inherited `LOCALAPPDATA` is empty or relative, `launchEnv` sets no override and the app writes under the fresh store, while the function, after this change, throws. That case belongs to the node `e2e-harness-scratch-store-follow-ups`. It is named here and not changed.
- **F6, the test file.** `npm run verify` in `frontends/shell` runs `e2e/scratchStore.test.mjs` through its script line `test:scratch-store`. That file already imports `launchEnv` and other names from `lib.mjs` without starting any suite, and tests `launchEnv`'s audit-log line. By git, no open head changes `lib.mjs`, `publish.mjs` or `scratchStore.test.mjs`; ten open heads change `package.json`.

## 2. The change

- **Where the function lives.** `resolveAuditLogPath` moves from `publish.mjs` into `lib.mjs`, exported, so that the test imports it without starting a suite (ADV-2026-12-04-19 item 5). `publish.mjs` imports it, and its two callers call it with no arguments. No new module, and no line of `package.json`.
- **Its arguments.** `resolveAuditLogPath(platform = process.platform, env = process.env)`.
- **Its rule:**
  - `SPATIAL_IDE_AUDIT_LOG`, when non-empty, is returned first and unchanged (ADV-2026-11-15-13 item 3). The kernel refuses a relative override (F3); the function returning it is named here and not changed.
  - Otherwise the data directory by the table of F2, every row, the Windows row included, a value counting only when it is non-empty and absolute: `win32`, `LOCALAPPDATA`; `darwin`, `HOME` with `Library/Application Support`; any other platform, `XDG_DATA_HOME`, else `HOME` with `.local/share`. A variable the table does not name for the platform is not read.
  - "Absolute" and the joins are the platform's own: `path.win32` for `win32`, `path.posix` otherwise, so that every row is testable on Windows.
  - The answer is the data directory joined with `spatial-ide/audit/publish.jsonl`.
  - When no row resolves, it throws an error that names the platform and the variables it read, and no fallback path.
- **Its doc comment** says the rule above, that it mirrors F2's table and F3's join, and F5's case by name.

## 3. Tests and the mutation

- **The table**, in `scratchStore.test.mjs`, as `node:test` tests of `resolveAuditLogPath` with explicit platform and environment, nothing launched:
  - each row of F2's table resolving: `win32` with an absolute `LOCALAPPDATA`; `darwin` with an absolute `HOME`; `linux` with an absolute `XDG_DATA_HOME`; `linux` with only an absolute `HOME`;
  - for each variable of each row, an empty value and a relative value: the row does not take it (the next row where the table has one, else the error);
  - a variable of another platform's row is not read: `darwin` with only `XDG_DATA_HOME`, and `linux` with only `LOCALAPPDATA`, throw;
  - the override, set, returned unchanged on each platform; empty, not taken.
- **The mutation** (ADV-2026-12-04-19 item 5), observed by the worker on a tree that carries it and reverted before the commit: without the check for an absolute path, the rows with a relative value fail. More mutations may be observed; each is recorded with its failing test.
- **The runs:** `npm run test:scratch-store` and `npm run verify` green at the head, by the worker.

## 4. The form

- **The node:** `shell-e2e-publish-audit-log-follows-app-dirs`. ADV-2026-11-15-13 placed it; ADV-2026-12-04-19 starts it and answers its open item.
- **Its class:** the five-line form and the reviewer alone, with the standard worker (ADV-2026-11-16-06 item 2 (b): test code, one module). No product line: no wire, ADR, CRS, product concurrency, security, persistence or seam. It stays under 150 lines and 8 files (§21c). The gate gives the posture's three sentences (ADV-2026-11-29-06).
- **Scope:** `frontends/shell/e2e/lib.mjs`, `frontends/shell/e2e/publish.mjs`, `frontends/shell/e2e/scratchStore.test.mjs`. Any other file comes to the custodian before it changes.
- **No retry, sleep, longer timeout or skip** is added.
- **The run at the port** (ADV-2026-12-04-19 item 5): after the reviewer's gate, `npm run e2e:publish` once at the piece's head, on a fresh store, by a tester, by the PAUSE and ACK files of port 5180, after the frontend build and the debug build by hand. Bounds: the debug build 45 minutes, the suite 20 minutes. It proves the Windows row alone. Its wall time is filed with the merge request (item 8).
- **Budget:** 30 minutes of work, as the node declares (declared, not measured).
- **May not claim:** that the publish suite runs or passes off Windows (ADV-2026-12-04-19 item 7); anything about F5's case.
- **Left as it is, and named:** `selection.mjs` resolves the audit log in a line of its own; it is on `e2e-harness-scratch-store-follow-ups` (ADV-2026-12-04-19 item 6). F5's case is on the same node.

## Amendment 1 — 2026-12-04 — the custodian's: the reviewer's build gate at 08023d87; F1 corrected; the words to the branch

*References only. Nothing above is edited.*

1. **The gate.** The reviewer's build gate at `08023d8701cbf0c86f84a11c8e29d318e3aa6410`, PASS WITH NOTES, gate-log row 992: `state/consults/gates/2026-12-04-shell-e2e-publish-audit-log-follows-app-dirs-build-gate-at-08023d87-reviewer.md`. Its posture sentences (a), (b) and (c) each say changes nothing.
2. **F1 corrected,** in the gate's words (its D1), verbatim: F1 corrected: `resolveAuditLogPath` has three call sites in `frontends/shell/e2e/publish.mjs` at f1196200 (`stepApproved`, `stepRefused`, `main()`); its win32 error was for LOCALAPPDATA unset or empty. §3's runs: the worker's runs precede commit 08023d87; the test file's run at the head is the gate's.
3. **D2 and D3** (the doc comment of `resolveAuditLogPath` in `frontends/shell/e2e/lib.mjs`; the file-top comment of `frontends/shell/e2e/scratchStore.test.mjs`) are comment lines alone. They are made on the branch in one commit, byte for byte as the gate's Old and New. No narrow read follows, since no code line changes.
4. **S1 and S2** (not blocking) are not taken. **S3,** with the gate's check 5, is one item on the PLAN node `e2e-harness-scratch-store-follow-ups`.
5. **Next:** the words commit, then `e2e:publish` once at the port at the new head, as §4 has it.

## Amendment 2 — 2026-12-04 — the custodian's: the run at the port; the closing amendment before the merge check

*References only. Nothing above is edited.*

1. **The words commit.** `12ab54bfa6663ecb3b87d941026ab2625f5edd56`, comment lines alone (Amendment 1 item 3): the gate's D2 and D3, byte for byte.
2. **The run at the port** (§4, ADV-2026-12-04-19 item 5) at `12ab54bfa6663ecb3b87d941026ab2625f5edd56`, on a fresh store, once: green. Its steps: OPEN PASS; APPROVED' PASS; REFUSED' PASS; EXPIRED' SKIP; FILTERED' PASS. The suite's wall time (item 8): 626 s, from 2026-12-04T09:48:18Z to 2026-12-04T09:58:44Z. The frontend build and the debug build ran first, by hand, within their bounds. The report: `state/consults/2026-12-04-shell-e2e-publish-audit-log-follows-app-dirs-port-run-at-12ab54bf-tester-report.md`. It proves the Windows row alone (item 7).
3. **F4's fresh-store row, as observed.** The store line names a fresh store; the audit-log line names the file under the suite's inherited `LOCALAPPDATA`, not under that store, as F4 gives for a fresh store. The custodian's reading is in the report's header.
4. **CI** on PR 383 at `12ab54bfa6663ecb3b87d941026ab2625f5edd56`, read by gh at the filing (2026-12-04T10:02:15Z), each completed success: DCO sign-off (pull_request) 47307957288; Exposure scan (pull_request) 47307957202; Ported notices (pull_request) 47307957229; Ported notices (push) 47307634487; Product CI — shell (pull_request) 47307957157; Product CI — shell (push) 47307634638.
5. **Next:** PR 383 out of draft, then the advisor's merge check, with the wall time above. The worktree D:/wt/auditlog, the build D:/wt-targets/auditlog-target and the data folders D:/wt-data/auditlog and D:/wt-data/auditlog-gate stay until the closing records.

## Amendment 3 — 2026-12-04 — the custodian's: merged; main's runs; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 383 is merged at its head `12ab54bfa6663ecb3b87d941026ab2625f5edd56` by the merge commit `20e20599867a7d6a0ff880ff5f6bbde7fecb4f76`, by GitHub, at 2026-12-04T10:17:51Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-383-12ab54bfa666.md`, with ADV-2026-12-04-20 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-20-pr-383-merged-f4-stands-the-closing-records-the-tester-brief-template-sends-the-hold-lines-where-the-tester-can-copy-them.md`).
2. **Main's runs at the merge commit,** read by gh at 2026-12-04T10:25:41Z, each completed success: Exposure scan 47314584635; Pages — plan, site, deploy 47314584553; Ported notices 47314584425; Product CI — shell 47314584446.
3. **F4's fresh-store row** (Amendment 2 item 3) stands as the harness has worked since PR 374; no finding against the piece (ADV-2026-12-04-20 item 3).
4. **The tester's departures** (`state/consults/2026-12-04-shell-e2e-publish-audit-log-follows-app-dirs-port-run-at-12ab54bf-tester-report.md`) are read in ADV-2026-12-04-20 item 5; the hold lines' cause is corrected once, in the tester brief's template.
5. **The suite's time:** 626 s is the filed time of `publish`; its next bound is 25 minutes (ADV-2026-12-04-20 item 6).
6. **A piece that takes main in** meets the changed files ADV-2026-12-04-20 item 7 names; its narrow read says so at each merge of main.
7. **The closing records,** by literal paths, as logged at 2026-12-04T10:20:45Z and 2026-12-04T10:21:05Z (date -u, the hold note): the worktree D:/wt/auditlog, with its branch kept at its head; the build folder D:/wt-targets/auditlog-target; the data folders D:/wt-data/auditlog and D:/wt-data/auditlog-gate.
8. **The node is done** in PLAN.yaml, with evidence `{pr: 383}`. Its F5 and the gate's S3 are the first part of the node `e2e-harness-scratch-store-follow-ups` (ADV-2026-12-04-21, `state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-21-the-follow-ups-node-goes-next-its-first-part-the-audit-log-items-five-line-form-reviewer-alone-the-words-behind-the-order.md`). Main's runs at this records commit go to the advisor before its next merge (ADV-2026-12-04-20 item 4).
