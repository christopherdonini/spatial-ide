# The recovery offer, PR 370's Part 2: the code worker's report (commit C 8f35b2ab pushed on a9f17b6a; K-C51 red under M-K51; green; each mutation red but K-C34 (1), the form's named pass case)

*Filed by the custodian through a script from the final message of a worker (Sonnet), asked under Amendment 80 of the form and ADV-2026-12-07-09; by the facts script its first call was at 2026-12-07T04:33:12.765Z and its last at 2026-12-07T05:29:14.609Z, on claude-sonnet-5-5 alone, its calls Read 92, Bash 270, Edit 30, Write 11, Grep 2, SubagentHandback 1; the 129 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script also lists two calls whose input names the main checkout, each twice, once with no time: a Read of the worker's own definition, `.claude/agents/worker.md`, and one Bash command whose matched text is the checkout's path. The facts do not say what that command did; main's HEAD stayed 4d456ab4 until the custodian's own next commit. Received before 2026-12-07T05:30:15Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13447 bytes, sha256 e7842bf38789506baf93185bf4cbc4e3e3bbc1e2df42723aebd43a34a114a552). Nothing is changed.*

---

P2 CODE: PUSHED 8f35b2ab89f29a27f10efcfd6a2d2696c8f29504 | K-C51 red under M-K51: yes

Commit C is local and on origin/cut/b2-piece-1c-step-3-recovery-offer (ls-remote shows the same hash). It sits on commit R a9f17b6a, and the porcelain is empty. Everything below is green at that head, and every Part 2 mutation was observed red at it except one pass case (K-C34 mutation (1)), as the form declares.

**Needs the advisor's eye (departures and disclosures)**
1. **Product lines over the K-C budget.** `kernel/src/recovery.rs` changes 286 added plus 38 deleted. About 80 added lines are the K-C51 test and its constant, so the product part is about 244 against Amendment 10 item 6's budget of 210 (a budget; the part figures are read at the merge check). I did not trim it. The whole is 6,172 against 6,566 and Part 2 is 564 against 860, so no stop limit was reached.
2. **K-C51's green path waits.** The test polls `GATE.try_lock()` for `HELD_FOR`, which is 2 s, so a correct build waits out those 2 s. It has no sleep, retry or timer apart from that bounded poll. Under M-K51 the failure is certain and immediate (0.09 s).
3. **The gate is held longer in Recover's unsaved arm.** The early `drop(gate)` is gone, so the gate now covers Adopt construction (CPU only) before `drop(gate)` in the `(Unsaved, None)` arm. The project arm passes the gate into `adopt_bound`.
4. **No twin search in the no-history folder clear.** That is my reading of the form; `clear_folder` removes the folder's `locations.json` and any `history.jsonl.tmp-*`, then the folder, and ignores errors.
5. **The search bound.** Each examined `unsaved-` folder counts toward `MAX_DEDUPE_RECORDS`, over the first 256 in name order.
6. **A removal failure stops the rest.** `remove_record` stops at the first failure that is not NotFound and ignores it. For Discard, an unreadable R skips the search.
7. **The 0-byte check at an open.** The open arm now relies on `probe`'s own 0-byte check (`Probe::Gone`) and keeps no check of its own. K-C41's mutation (and K-C24's) is therefore on that `probe` line, which a start's list shares.
8. **The Part 1 rows whose mutated line the diff changes are my judgement.** I took the changed hunks (functions `read_seen`, `read_locations_bytes`, `judge`, `entry`, `scan`, `list_recoverable`, `discard_recoverable`, `recover_session`, `adopt_bound`) and the removed non-comment lines (script output `r-06-removed-lines.txt`), then mapped them to rows by reading. Chosen: K-C5, K-C6, K-C24, K-C36 and K-C41. I did not re-run K-C21, K-C37, K-C42, K-C44a, K-C45, K-C46 or K-C27, because their mutated lines are not among the changed lines.
9. **`-s` added a Signed-off-by trailer** from git config. I typed none.

**Step 1.** `df -m /c /d` at the end of the run shows C: 48,473 MB and D: 63,692 MB (and 48,481 and 63,728 before the shell runs). Both are above the 40,960 and 30,720 floors. I did not note the figure at the very start before compaction. The pin is 1.100.0 (`cargo +1.100.0`), and `cargo +1.100.0 fmt --all` was run with the porcelain listing only my three files.

**Step 2.** `node_modules` existed in both shell folders, so no `npm ci` ran. `npm run build` in `frontends/shell` ran in its own hold (log `r-02-shell-build.log`). HEAD was a9f17b6a and NOTICE.txt existed.

**Step 3 (the commit).** Subject and trailers as ordered, with the `Claude-Session` line. Only `kernel/src/recovery.rs`, `kernel/tests/recovery.rs` and `protocol/skp/SKP-V0.md` are in it, with no `pub` item, wire field, code, literal or shell surface. Commit R's six rows are not edited.

What each rule became (all in `kernel/src/recovery.rs`):
- **The clear at an open.** `at_open(root, name)` calls `clearable(&Seen)` and `clear_folder(dir)` for a folder with no history. `remove_twins(root, &Seen)` runs first, then `remove_record(dir, file)` removes the files under the lock, drops the handle, then removes the folder.
- **The Discard-only case and §2.4 addition.** `judge` gives `Only(NoStep)` for a marked record with no step after its mark and a non-torn failing line. `Seen` gained `torn`, set by `read_seen`.
- **The twin search.** `same_places(dir, mine)` and `is_twin(file, ids)` do N-20's probe (metadata length, an equal-length read bounded to length+1, `probe`, `recover_head`, a full read only when the first step ids are equal). Its callers are `at_open`, `discard_recoverable` (step 3a, a project's record only) and `adopt_bound` (step 4a, after `bindable` and before `cut`).
- **A record this run holds.** It is not skipped by name; the probe's `WouldBlock` leaves it.
- **The gate through step 4a.** `adopt_bound` takes `gate: MutexGuard<'static, ()>` and drops it after `remove_twins`. The `GATE` doc is rewritten in my own words.
- **SKP-V0.** §13.3 "At an open" bullet, §14.3 new "Twins" bullet, and §15.3 second bullet are rewritten. §14.3 step (3)'s D1 words are untouched.
- **Rows** (`kernel/tests/recovery.rs`):
  - K-C28 `a_project_record_a_live_run_holds_is_neither_cleared_nor_offered_at_its_open`
  - K-C29 `a_project_record_with_a_step_after_its_last_mark_is_offered_not_cleared`
  - K-C34 `a_twin_a_live_run_holds_is_left_when_its_projects_record_is_discarded`
  - K-C35 `an_unsaved_record_with_a_step_the_projects_record_does_not_hold_is_not_removed_with_it`
  - K-C40 `a_reopen_with_no_record_folder_lists_nothing_and_removes_nothing`
  - K-C51 (in-module, `recovery.rs` tests) `recover_runs_a_projects_twin_search_only_under_the_gate`, on K-C45's model.
  - Every row carries its mutation in its doc comment.

**Counts at HEAD**
- Whole: `whole_lines 6172 files 47`, against the 6,566 stop limit (declared 6,060, class 8).
- Part 2's own lines over 3989179e: 564 (286+38, 225+8 and 4+3, which includes commit R's test lines), against 860.
- Groups (`r-01-count.sh HEAD`): kernel_product_4file 1884, kernel_product_3file 1882, kernel_tests 1712, protocol 332, shell_product 403, shell_tests_list 628, shell_tests_larger 646.
- The union is 47 files, with no 51st.
- Before the commit the staged state gave the same whole (6,172, 47 files) by my tree variant `r-08-whole-tree.sh`.

**Step 4 (K-C51 red).** M-K51 is two lines in `adopt_bound`: insert `drop(gate);` at the top and delete the later `drop(gate);`. Log `r-09-mk51-red.log`, rc 101, 0.09 s. Assertion, verbatim (location trimmed):
`the gate is held through step 4a, so it is not free while the call waits before it`
Reverted with `git checkout`, and the porcelain was clean.

**Step 5 (green at the head).** Each ran in its own hold, all exit 0.
- `r-03`: `cargo test -p spatial-kernel --test recovery`, 40 passed.
- `r-07`: the six `recovery::tests` rows, 6 passed (K-C51, K-C27, K-C42, K-C44a, K-C45, K-C46).
- `r-10`: the eleven integration rows by filter (R's K-C9, K-C30, K-C31, K-C32, K-C33, K-C39 and step 3's K-C28, K-C29, K-C34, K-C35, K-C40), 11 passed.
- `r-11`: `cargo test -p spatial-kernel`, 68 result lines ok, none failed.
- `r-12`: `cargo test -p spatial-skp`, 4 result lines ok, none failed.
- `r-13`: `npm test` in `frontends/shell`, 1717 passed (1717).
- `r-14`: `npm run typecheck`, clean.

**Step 6 (mutations at 8f35b2ab).** Each was applied alone by `r-05-mutate.mjs`, run in its hold and reverted, with the porcelain checked clean after each. Failing lines are verbatim (file locations trimmed).
- **M-K9** (the record left in place; K-C9), `r-15`: `the record's folder is gone`.
- **M-K28** (`WouldBlock` taken as a lock held; K-C28), `r-16`: `assertion failed: r.list(Some(&handle)).records.is_empty()`.
- **K-C34 mutation (1)** (same edit as M-K28; run in the same pass), `r-16`: `test a_twin_a_live_run_holds_is_left_when_its_projects_record_is_discarded ... ok`. It passes on Windows. This is the form's named pass case; macOS and Linux are owed.
- **K-C34 mutation (2)** (on `WouldBlock` the twin's two files are removed unread), `r-17`, which fails on Windows as the form predicts:
  `assertion `left == right` failed`
  `left: ([], [])`
  `right: ([123, 34, 102, ...` followed by the twin's history bytes and its `locations.json` bytes (very long, cut here).
- **M-K29** (any mark makes it clearable; K-C29), `r-18`: ``assertion `left == right` failed`` / `left: []`.
- **M-K30** (a failing line not considered; K-C30), `r-19`: ``assertion `left == right` failed`` / `left: []`.
- **M-K31** (no twin search from Discard; K-C31), `r-20`: ``assertion `left == right` failed`` / `left: (false, true)`.
- **M-K32** (none from Recover; K-C32), `r-21`: ``assertion `left == right` failed`` / `left: (true, true)`.
- **M-K33** (none from the clear; K-C33), `r-22`: ``assertion `left == right` failed`` / `left: (false, true)`.
- **M-K35** (twin judged by its first step alone; K-C35), `r-23`: ``assertion `left == right` failed`` / `left: []`.
- **M-K36** (`restored` marks not considered; K-C36), `r-24`: `index out of bounds: the len is 0 but the index is 0`.
- **M-K39** (the folder left in place; K-C39), `r-25`: `the folder is gone`.
- **M-K40** (the clear run on an absent folder, removal errors returned; K-C40), `r-26`: `assertion failed: r.list(Some(&handle)).records.is_empty()`.
- **M-K41** (the 0-byte check removed in `probe`; K-C41 and K-C24 together), `r-27`:
  `assertion failed: r.list(Some(&handle)).records.is_empty()` (K-C41's row)
  ``assertion `left == right` failed`` / `left: ["unsaved-00000000000000000000000000000002", "unsaved-701a0298dec1b8b52307258af63fad0d"]` (K-C24's row)
- **M-K6** (the lock probe removed; K-C6), `r-28`: `the record is in no state of the list`.
- **M-K5** (the state always found; K-C5), `r-29`: ``assertion `left == right` failed`` / `left: Found`.
- No mutation left its row passing except K-C34 mutation (1), which is the named case. I did not change any row.

**Step 7.**
- `git diff --numstat 3989179e...HEAD` shows only `kernel/src/recovery.rs` (286/38), `kernel/tests/recovery.rs` (225/8, including commit R) and `protocol/skp/SKP-V0.md` (4/3).
- `node scripts/plan/verify-mutation.mjs --base 3989179e --head HEAD` last line: `verify:mutation PASS — all 12 new test(s) have a recorded mutation naming them.` This checks that a mutation is recorded; it does not run one.
- Nothing under `state/`, `governance/`, `site/` or `docs/` is in the diff. The porcelain is empty.

**Step 8.** One push in its own call: `git -C D:/wt/recov push -q origin HEAD:cut/b2-piece-1c-step-3-recovery-offer` (not forced). `ls-remote` returns 8f35b2ab89f29a27f10efcfd6a2d2696c8f29504, and the porcelain is empty.

**Step 9 (the operator Part, a draft for the advisor, mine; nothing committed).** Rows OP-R1 to OP-R5 and OP6, with one blank log (rows OP-R1 to OP-R4 as the form's operator list words them):
- OP-R1: crash, start, offer, Recover.
- OP-R2: Decline, then the next start offers nothing.
- OP-R3: crash with a saved project, then reopen and the offer.
- OP-R4: data moved, then not found, Discard only.
- OP-R5: save a project, make no change, crash; reopen it: no offer, and the next change and save show no withheld mark (Amendment 4 item 2).
- OP6 (moved from the 1c form by ADV-2026-11-23-16 item 8): crash, then the recovery offer. It is run in this Part, and its log starts blank.
- Blank log: one table with columns Row, Date, Build (HEAD hash), Result, Notes, no rows filled.
- A row that shows a Recover refused as not for this open takes R-S10's New text, byte-copied verbatim from the Amendment 74 item 2 R-S10 block of the form:
  `[P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data this project now opens. If Recover is refused again right after an open, they can only be discarded.`
  ADV-2026-12-06-25 item 3 gives the words and they are class 9. The row wording around it is mine, for the advisor.

**Files read** (with the part read)
- `D:/wt-data/recov-p2c/read/form-80.md`: the form's §8, §9, the operator list, the K-C rows' tables, the K-C34 (2) row and the R-S10 block.
- `D:/wt-data/recov-p2c/read/map.md`: whole.
- `kernel/src/session_history.rs`: State, Open, Record, `reopened`, `recover_head`, `recover_bytes`, `read_through`, `framed`, `end_session`.
- `kernel/src/lib.rs`: Catalog.
- `kernel/src/recovery.rs`: whole, repeatedly.
- `kernel/tests/recovery.rs`: whole.
- `protocol/skp/SKP-V0.md`: §13 to §15.
- The worker agent definition: whole.
- `r-05-whole.sh` and `r-01-count.sh`: whole.
- My logs `r-02` to `r-29` and the verify-mutation output.

**Model.** Sonnet 5.5, `claude-sonnet-5-5`. No override. I had one context handoff (a compaction summary); I produced none.

**Pre-gate self-check (four failure classes)**
1. **Cross-module interfaces.** The code uses the real `session_history` signatures (`recover_head`, `recover_bytes`, `read_through`, `reopened`, `State`, `Record`), checked by the green build and the tests.
2. **Completion claims and evidence.** Each claim points to a log named above, and every mutation was observed by applying it and running the row at 8f35b2ab.
3. **User-facing messages.** No new string or shell surface. The SKP-V0 lines describe behaviour in this commit.
4. **Tests reach their assertion.** K-C51 fails at its gate assertion by name; each row failed at an assertion, not a setup (the assertion messages are above). K-C34 (1) passing is the one declared exception.

REPORT PATH: state/consults/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-code-worker-report.md

No call was refused.
