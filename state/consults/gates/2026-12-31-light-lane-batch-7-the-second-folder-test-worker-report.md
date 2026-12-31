THE SECOND FOLDER TEST at 08d473ba9 on b85214a12: passes yes; as the same project opens the chosen file yes; as a copy opens it yes; mutations red 2 of 2; lines 71 of 100.

Commits on cut/light-7-the-second-folder-test, not published: 10ef19355 (empty, declaration) and 08d473ba9 (test). Only kernel/tests/project_reopen.rs changed, after K-O8. `git status --porcelain` was empty.

ASSERTS
- Re-link: opens, Differs on mtime, project file bytes unchanged after close with no save.
- Same: identity kept, Differs, chosen file open, both project files byte-unchanged.
- Copy: new identity, Differs, chosen file open; first project file and original's folders.json and locations.json unchanged; copy's locations.json holds the chosen file; copy's project file with the old identity put back equals the saved bytes.

RUNS (logs in D:/wt-data/light7-f/logs; date -u, 2026-12-31)
- green-1.log, hold 01:18:39 to 01:20:10: "ok. 44 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out".
- mutations.log, hold 01:39:44 to 01:41:15: M-1, M-2, whole file again, 44 passed.
Both released; floor held; DuckDB not rebuilt. cargo fmt check exit 0.

MUTATIONS (open_project in kernel/src/project/mod.rs; on 10ef19355 plus uncommitted test; each reverted)
- M-1: `(Some(bytes), _) => Some(Ok(bytes)),` became `(Some(bytes), _) => copy.is_some().then_some(Ok(bytes)),`. Red: "expected opened: Ok(NotFound { file_name: Some("parcels.parquet") })".
- M-2: `.filter(|_| false)` appended to `Some(locations_to_bytes(&uri, &at).map_err(refused))`. Red in the copy's part only, at "the copy's record", NotFound.
mod.rs sha256 same before and after (begins 531766152860).

DEPARTURES
- A premature "WAIT" hand-back while the first hold ran.
- Two second folders, one per answer: a folder answered "same" is not asked again.
- Both commits also carry the Claude-Session line, per the attribution reminder.

CHECKS
No product line, pub item or new interface; test uses the real Projects::save and open_project; no message changed; each assertion reached in green runs. Model claude-sonnet-5-6, no override, no handoff.

NOT DONE
Other test files, clippy, verify-cites, verify-quotes, verify-mutation. Logs hold profile paths printed by an existing test; screen before filing.

REPORT PATH: state/consults/gates/2026-12-31-light-lane-batch-7-the-second-folder-test-worker-report.md

Refusals: no hook or check refused a call. The hand-back tool refused my second report: "Nothing was sent: an earlier report of yours was already delivered (SubagentHandback delivers one report), so this one did not reach your caller. Stop now."

---

*Filed by the custodian as the worker gave it, unchanged.*
