RECOVER REPLY, MAIN TAKEN IN A SECOND TIME TODAY: head b3b637edd728c69075a78dfca4daecca08445acc, parents 8e0d344ba and 096831fba; conflicts 0; the piece's change unchanged yes; typecheck 0; shell suite 1881 of 1881 (152 files); recover green, reopen green; warm-ups 0; published yes; processes stopped yes (none matched, nothing to stop); floors held yes

Steps:
1. Start state: head 8e0d344ba, status empty. 096831fba exists locally and its merge base with HEAD is e6b517bf8. `git diff --name-only e6b517bf8 096831fba -- '*.rs' '*.toml' '*.lock'` printed no names, so no Rust file changed and I ran no warm-up build. No package-lock changed.
2. Merge `--no-ff --no-commit` of 096831fba had no conflict (auto-merged KNOWN-LIMITATIONS.md and App.tsx). The checks used new scripts, chk2.mjs and kl2.mjs in D:/wt-data/n1-mainin-1224/w:
   - For all six files, e6b517bf8 to 8e0d344ba and 096831fba to the merged tree add and remove the same lines. Counts are 4/76/14/8/6/24 on both sides.
   - KNOWN-LIMITATIONS.md: main's text at 096831fba equals the merged file with item 89 removed. Item 89 equals the branch's own. 92 items, no number twice.
   - `git diff --cached --check` against 096831fba exits 0. No conflict mark in the 15 non-state changed files.
3. Commit with `git commit -s -F msg2.txt`: b3b637edd, first line `chore: main taken in, 096831fba (n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for)`, trailers as ordered, plus the sign-off the tool added.
4. In one hold, `npm run build`, `npx tsc --noEmit` and `npx vitest run` all gave rc 0. Vitest: 152 files, 1881 tests passed.
5. Push, in a call of its own, no force: 8e0d344ba..b3b637edd.
6. Suites, each in its own hold with floor.sh and appfree.sh (exit 0 each time), PREFIX as ordered. No attach-wait end occurred.
   - `node e2e/recover.mjs`: rc 0. RUN-1, RECOVER and DISCARD all PASS. Copies are in w/recover2-out.
   - `npm run e2e:reopen`: rc 0. R1 to R10, E-CHANGED and E-REFUSED all PASS (12 PASS rows, 0 FAIL or VOID). Copies are in w/reopen2-out, which holds app.log.copy and the console ledger.
   - Logs are r-14-recover.log and r-15-reopen.log. Process lists after each suite showed only my own query, so I stopped nothing.
   - The app's log folder is the Tauri app_log_dir, under the profile's local app-data folder, in dev.spatialide.shell/logs. Count and new names only: 2415 files before the first suite and 2420 after the second. The five new names are session-1798108421.log, session-1798108974.log, session-1798108997.log, session-1798109017.log and session-1798109073.log. None was opened or removed, and 0 names were lost. The five new names are not tied one-to-one to the two suites. Other app starts on the machine during that time may have added some.
7. Step 7: `git status --porcelain` is empty. Parents are 8e0d344ba795f1a3f813c129828dd54dca217f87 and 096831fba1e7ea32e46438341dee129bf655de01. The `git diff --numstat 096831fba HEAD` table, whole:
   4 0 KNOWN-LIMITATIONS.md
   69 7 frontends/shell/src/App.recover.test.tsx
   9 5 frontends/shell/src/App.tsx
   7 1 frontends/shell/src/admission/AdmissionPanel.tsx
   3 3 frontends/shell/src/project/RecoveryOffer.test.tsx
   17 7 frontends/shell/src/project/RecoveryOffer.tsx
   floor.sh printed "above floor" on both drives after every hold and at the end.

Departures and choices:
- The e2e/out files from before each run were left in place. I copied only the new ones and app.log (the suite overwrites it).
- The sign-off that `-s` adds is as you said is right.

REPORT PATH: state/consults/gates/2026-12-24-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-main-taken-in-after-479-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (3710 bytes, sha256 afe2be037e538731209012750000ed698ba6c79e300f33d6f2a8ee8ae7e2daee). The custodian read the head on the remote, the two parents, the table against main and the counts in the logs of the shell suite and of both app suites: as reported.
