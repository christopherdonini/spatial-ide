# The recovery offer (PR 370), Part 2: the reviewer's build gate at 8f35b2ab (FAIL on words only: findings 1 and 2 untrue guarantee words, 1b and 3 to 7 Documentation; its runs close the code's Correctness and Evidence)

*Filed by the custodian through a script from the final message of the reviewer (Opus), asked for Part 2's build gate with its runs in the piece's checkout; by the facts script its first call was at 2026-12-07T07:10:14.289Z and its last at 2026-12-07T07:40:06.891Z, on claude-opus-5-5 alone, its calls Bash 188, Read 10, SubagentHandback 1; the 94 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-07T07:42:10Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (25435 bytes, sha256 f3d499ecc0b4ccfab0cb162a9cb9d619bff0206ceb44e2772925ef2de102447a). Nothing is changed. Gate-log row 1046. The two build gates name the same places in different words (C-1 and the reviewer's 2 (the doc of remove_record), C-2 and 1 (SKP-V0 section 13.3), C-3 and 3 (section 14.3 step 3, the advisor's words), C-4 and 8 (the comments and the check of K-C51), D-1 and 5 (class 8), D-2 and 4b (the doc of GATE), D-5 and 6 (the closing record's list)), differ on K-C51 (the architect's E-1 blocks; the reviewer finds the row inside the form with a note) and on whether the piece can be read whole (the architect yes, the reviewer no, as its two gated parts): these go to the advisor, and no words are applied before the advisor rules (ADV-2026-11-27-10 item 2; Amendment 79 item 6).*

---

FAIL (wording only; no code change asked; the Correctness and Evidence of the code are closed by my runs) — cut/b2-piece-1c-step-3-recovery-offer @ 8f35b2ab89f29a27f10efcfd6a2d2696c8f29504

PR 370, Part 2 build gate (reviewer). Everything below is paraphrase unless it is marked verbatim. My data folder is D:/wt-data/recov-p2bg-rv, with hold files m-01 to m-20 and logs and files v-01 to v-44.

**Start and end checks**
- Start: HEAD was 8f35b2ab…, on the branch, with an empty porcelain. C: had 48,415 MB free and D: 63,174 MB.
- End: HEAD is 8f35b2ab…, on the branch, with an empty porcelain. C: has 48,423 MB free and D: 85,122 MB.
- Every mutation was reverted with `git -C D:/wt/recov checkout -- kernel/src/recovery.rs`, and the porcelain was 0 after each revert.
- Each hold file has one HOLD line and one RELEASED line. No exit code from 96 to 99 came up.
- The diff has no shell file, so no npm command ran.

## 1. Runs

| # | Command (cwd) | Hold | rc | Log | Deciding lines (verbatim) |
|---|---|---|---|---|---|
| 1 | detached to R a9f17b6a; `cargo +1.100.0 test -p spatial-kernel --test recovery` (kernel) | m-01 | 101 | v-01-red-at-R.log | `test result: FAILED. 29 passed; 6 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.69s` |

Run 1's six failures, each at its row's own assertion. Message texts are verbatim; the line numbers in kernel/tests/recovery.rs are my paraphrase of the location.
- **K-C9**, line 404: `the record's folder is gone`
- **K-C30**, line 782: `assertion `left == right` failed` / `  left: []` / ` right: ["eb32d12a46d134274380ccb9640debbb"]`. The hex is per run.
- **K-C31**, line 811: `  left: (false, true)` / ` right: (false, false)`
- **K-C32**, line 826: `  left: (true, true)` / ` right: (true, false)`
- **K-C33**, line 841: `  left: (true, true)` / ` right: (false, false)`
- **K-C39**, line 958: `the folder is gone`

Every other test passed. Each failure matches the rows worker's report. I then returned the checkout to the branch: HEAD was C and the porcelain was empty.

| # | Command (cwd) | Hold | rc | Log | Deciding lines (verbatim) |
|---|---|---|---|---|---|
| 2a | `cargo +1.100.0 test -p spatial-kernel` (kernel) | m-02 | 0 | v-02-green-kernel.log | 68 `test result: ok` lines and 0 FAILED. Totals: 589 passed, 0 failed, 49 ignored. lib: `test result: ok. 203 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 4.09s`. tests/recovery.rs: `test result: ok. 40 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 3.13s`. recovery_crash: `test result: ok. 4 passed; …`. K-C51: `test recovery::tests::recover_runs_a_projects_twin_search_only_under_the_gate ... ok` |
| 2b | `cargo +1.100.0 test -p spatial-skp` (repo root) | m-03 | 0 | v-08-green-skp.log | `test result: ok. 33 passed; …` (lib), `test result: ok. 1 passed; …` (conformance), `test result: ok. 32 passed; …` (fixtures), `test result: ok. 0 passed; …` (doc-tests) |
| 3 | M-K51 by `r-05-mutate.mjs M-K51`; `--lib recovery::tests::recover_runs_a_projects_twin_search_only_under_the_gate` | m-04 | 101 | v-10-mk51.log (edit in v-09) | `the gate is held through step 4a, so it is not free while the call waits before it`; `test result: FAILED. 0 passed; 1 failed; … finished in 0.08s` |

Run 3's edit is the two lines of Amendment 79 item 6's M-K51: `drop(gate);` inserted at the top of `adopt_bound`, and the later `drop(gate);` removed.

**Run 4, the mutations at C.** Each was made by the worker's `r-05-mutate.mjs <name>`, run unchanged after I read it. Before the runs I checked that every anchor occurs exactly once in C's file. I checked each recorded diff (v-11 to v-40) against the mutation in its row's doc comment, and every one matches. The rows were run by filter in `--test recovery`, each in its own hold.

| Mutation | Hold, log | rc | Decisive (verbatim) |
|---|---|---|---|
| M-K9 | m-05, v-12 | 101 | `the record's folder is gone` |
| M-K28 + K-C34 (1) | m-06, v-15 | 101 | K-C28: `assertion failed: r.list(Some(&handle)).records.is_empty()`. K-C34: `test a_twin_a_live_run_holds_is_left_when_its_projects_record_is_discarded ... ok`, the named Windows pass case |
| K-C34 (2) | m-07, v-17 | 101 | `  left: ([], [])` / ` right: ([123, 34, 102, …` (the twin's bytes), at line 899 |
| M-K29 | m-08, v-19 | 101 | `  left: []` / ` right: ["910f9aadcf2cf931957334c165837bcc"]` |
| M-K30 | m-09, v-21 | 101 | `  left: []` / ` right: ["cb417cd482eff45ecf566ca5c9be33bf"]` |
| M-K31 | m-10, v-23 | 101 | `  left: (false, true)` / ` right: (false, false)` |
| M-K32 | m-11, v-25 | 101 | `  left: (true, true)` / ` right: (true, false)` |
| M-K33 | m-12, v-27 | 101 | `  left: (false, true)` / ` right: (false, false)` |
| M-K35 | m-13, v-29 | 101 | `  left: []` / ` right: ["unsaved-00000000000000000000000000000abc"]` |
| M-K36 | m-14, v-31 | 101 | `index out of bounds: the len is 0 but the index is 0`, at the first entry (line 978) |
| M-K39 | m-15, v-33 | 101 | `the folder is gone` |
| M-K40 | m-16, v-35 | 101 | `assertion failed: r.list(Some(&handle)).records.is_empty()` |
| M-K41 (K-C41 + K-C24) | m-17, v-37 | 101 | K-C24: `  left: ["unsaved-00000000000000000000000000000002", "unsaved-f411fd13cb016f86f4294c9f45a3992a"]`. K-C41: `assertion failed: r.list(Some(&handle)).records.is_empty()` |
| M-K6 | m-18, v-39 | 101 | `the record is in no state of the list` |
| M-K5 | m-19, v-41 | 101 | `  left: Found` / ` right: NotFound` |
| **K-C11, added by me** (item 6, point 8) | m-20, v-43 (edit in v-42) | 101 | `a refusal: DiscardRecoverableResponse`, in the `code` helper (line 298) at the discard of `..\x`, as K-C11's doc comment declares |

The K-C11 edit was my own anchored node one-liner. In `discard_recoverable` only, it replaced `let shape = shape_of(record).ok_or_else(|| unknown(record))?;` with `let shape = shape_of(record).unwrap_or(Shape::Unsaved);`, which skips the validation.

**Run 5, the free checks**
- verify-mutation, in D:/wt/recov, rc 0 (v-03). Last line, verbatim: `verify:mutation PASS — all 12 new test(s) have a recorded mutation naming them.` This checks that a mutation is recorded for each new test; it does not run one.
- `r-01-count.sh HEAD`, unchanged, rc 0 (v-04): `kernel_product_4file 1884`, `kernel_product_3file 1882`, `kernel_tests 1712`, `protocol 332`, `shell_product 403`, `shell_tests_list 628`, `shell_tests_larger 646`.
- `r-05-whole.sh HEAD` (v-07): `whole_lines 6172 files 47`, `whole_without_KNOWN-LIMITATIONS_md_lines 6166 files 46`.
  - **Departure:** this script writes its union and numstat files into the worker's folder, D:/wt-data/recov-p2. My brief forbids writing outside my folder, so I ran a copy, v-06-whole-copy.sh. `diff` shows the only change is those two output paths moved to my folder.
- `git diff --numstat 3989179e...HEAD` (v-05): `286 38 kernel/src/recovery.rs`, `225 8 kernel/tests/recovery.rs`, `4 3 protocol/skp/SKP-V0.md`.

## 2. Part 2's rules against the code at C (kernel/src/recovery.rs)

- **The clear at an open.**
  - `list_recoverable`'s open arm calls `at_open` under the gate, with no state lock held.
  - The order is: the folder's metadata (absent: nothing); the history's metadata (absent: `clear_folder`); `probe` (0 bytes or `Busy`: nothing; `Failed`: Discard only); `read_seen`; `clearable`; then `remove_twins` before `remove_record`. That is Amendment 4 item 2's steps 1 to 4, as Amendments 6 to 9 leave them.
  - `clearable` checks actions ≤ ACTIONS, a mark with no step after it, no `restored` mark, and a whole read or a torn last line.
  - Observed: K-C9, K-C33, K-C39 and K-C40 green and red under their mutations; K-C28, K-C29, K-C36 and K-C41 likewise.
- **The Discard-only case and `Seen.torn`.**
  - `read_seen` sets `torn` when the 1-based failing line equals the count of LF-split segments, the bytes end in no LF, and the read is within `MAX_SESSION_HISTORY_BYTES`.
  - `judge` now gives `Only(NoStep)` for `at_open && marked && after_mark == 0`. That branch is reached only when `clearable` failed on the read alone, since a later version is caught first.
  - K-C9 (torn) and K-C30 (a refused line with an LF and bytes after it) pin the two sides, and M-K30 is red.
  - The bound branch of `torn` (a read cut at its limit) has no row; the form asks for none.
- **The twin search and its bound.**
  - `remove_twins` reads the names after R's lock and examines `.take(MAX_DEDUPE_RECORDS)` of the `unsaved-` folders in sorted order.
  - For each, `same_places` checks the length by metadata and then reads at most that length + 1. A match goes to `probe`, which leaves an empty or absent history, `Busy` and `Failed`. `is_twin` reads the head, then the whole history only on a matching first step, and applies the header rule and the prefix rule.
  - `remove_record` runs under the twin's own lock.
  - The three callers are `at_open`, Discard's step 3a (a project's record only, and only when R reads) and `adopt_bound`'s step 4a. No state lock is held in the search.
  - K-C31, K-C32, K-C33 and K-C35 are red under their mutations. The 256 bound has no row; the form asks for none.
- **A record this run holds is left by the probe's `WouldBlock`.** There is no skip by name: `Probe::Busy` falls to `_ => {}`. K-C34 stands for it, as Amendment 79 item 5 says: mutation (2) is red and mutation (1) passes on Windows, the named case. The macOS and Linux observation is still owed.
- **The gate held through step 4a.**
  - `recover_session` no longer drops the gate after `twin_check`.
  - The `(Unsaved, None)` arm drops it just before `adopt_new` (before the open).
  - The project arm passes it to `adopt_bound`, which drops it after `remove_twins` and before `cut`. Its `bindable` takes the state lock under the gate, so the order is the gate and then the state lock.
  - K-C51 is green, and red under M-K51 in 0.08 s.
- **Amendment 79 item 8 (the lead; my read of the code, not a measurement).** Take a store of 553 record folders. The twin search reads all 553 names once and sorts them. It then makes one `metadata` call for each of at most 256 `unsaved-` folders (held, empty and unrelated ones count). It reads a `locations.json` only on an equal length, probes and reads a head only on equal bytes, and reads in full only on a matching first step. Twins past the 256th `unsaved-` name stay, and are offered at a later start once R is gone. A start's list is unchanged by Part 2: it takes at most 64, and its dedupe is bounded as Amendment 6 says. The lead does not say how many of the 553 are `unsaved-`, so whether the 256 bound is reached there is not known. A store with more than 256 `unsaved-` folders reaches it in ordinary use (finding 1).

## 3. Rows

- **Each Part 2 row tests what its name says.** I read all eleven of them and K-C51 against their §4 rows:
  - K-C28, K-C34 and K-C35 as Amendment 6 items 6 and 7 and Amendment 16 give them;
  - K-C39 and K-C40 as Amendments 6 and 7 give them;
  - K-C51 as Amendment 79 item 6 gives it.
- **Red before the code.** No row added in C was required red before the code:
  - K-C28, K-C29, K-C34, K-C35 and K-C40 rest on their mutations (Amendment 10 item 4).
  - K-C51 rests on M-K51 (Amendment 79 item 6).
  - The six rows required red (K-C9, K-C30, K-C31, K-C32, K-C33, K-C39) are R's. I observed them red at a9f17b6a in run 1 (v-01).
- **No standing test changed but K-C9.** Over B, the only lines removed from tests are K-C9's: its doc, its name and its two assertions, as R's diff shows. The torn line was added to its fixture. The crate's test module only gains lines (`HELD_FOR` and K-C51). recovery_crash.rs and the other tests are untouched (numstat).

## 4. K-C9's fixture (ADV-2026-12-07-09 item 3)

None of the three Part 1 gates concluded anything from K-C9 that rested on its fixture.
- I read the reviewer run part's sections 1, 3 and 4, and grepped all three reports for `K-C9`, `C9`, `torn`, `mark`, `nothing after` and `at an open`.
- None names K-C9, either in a mutation re-observed (the reviewer's section 3 lists K-C2, K-C7, K-C26, K-C37, K-C42 and T-7) or in a conclusion.
- The only touch is the suite totals (tests/recovery.rs 30 passed at 8a6ab2d3), which include K-C9's first form.
- That green did not depend on the missing torn line. At Part 1, `recover_bytes` stops at a torn line, so the kept lines (header, step, mark) and the `Quiet` judgement are the same with it or without it.

## 5. Counts at C

| Count | At C | Against | Result |
|---|---|---|---|
| The whole | 6,172 lines, 47 files | 6,566 lines and 50 files (Amendment 80) | within |
| Part 2 over B | 564 lines (324 + 233 + 7), 3 files | 860 lines and 6 files | within |
| Union of files | 47 | 50 | within |
| kernel tests group | 1,712 | 1,510 + 470 = 1,980 | within |
| Part 2's `tests/recovery.rs` | 233 | 470 | within |
| protocol group | 332 | 335 + 20 | within |
| Part 2's SKP-V0 | 7 | 20 | within |
| shell product | 403 | 401 to 413 | unchanged |
| shell tests, list / larger | 628 / 646 | 618 to 637 / 636 to 655 | unchanged |
| records | 0 | 160 | Part 2's words are not yet landed |
| kernel product, 4-file | 1,884 | 1,846 (Part 1's 1,636 class 8 top + 210) | **past** |
| Part 2's kernel product (`recovery.rs`) | 324 by the form's per-file count (+286 −38); 243 product lines (+205 −38) plus 81 lines of the crate's test module | Amendment 10 item 6's 210 | **past either way**; finding 5 |

## 6. The code worker's nine disclosures

1. **Product lines over 210.** This is a finding (finding 5). The overrun was not recorded as class 8 before the code (Amendment 10 item 6). Amendment 80 item 3's stop does not cover a group.
2. **K-C51's 2 s look.** Inside the form, with a note.
   - The green is deterministic. Once the reservation is seen, the call holds the gate and cannot pass `bindable` while the test holds the state lock, so no timing decides the green.
   - The red under M-K51 depends on the call thread reaching `adopt_bound`'s top within `HELD_FOR` (observed in 0.08 s). It is not logically certain. It is the same bounded look as `SEEN_WITHIN` on K-C45's model.
   - There is no sleep and no retry, and the bound does not make the green pass.
   - One weakness: `GATE.try_lock().is_ok()` reads a poisoned gate as held, so a poisoned gate would hide the red. I suggest `!matches!(GATE.try_lock(), Err(TryLockError::WouldBlock))`. Not blocking.
3. **The gate held longer in the unsaved arm.** A departure the form allows. The added time is CPU work only (`read_kept_intents`, bounded by the history cap) and does not cross an open.
4. **No twin search in the folder clear.** Inside the form: Amendment 7 C-11's text lists the removals without twins, and with no history there is no lock or read of R. The gate of Part 2's words must check that the ADR-036 note's twin sentence does not cover this clear.
5. **The bound counts every `unsaved-` folder examined.** Inside the form (Amendment 4 item 3).
6. **A removal failure stops the rest.** The behaviour is inside the form: Discard reads R only for 3a, by Amendment 74 L12. But `remove_record`'s doc comment states the opposite guarantee (finding 2). The skipped search when R is unreadable is not in SKP-V0 §15.3 (finding 1b).
7. **The 0-byte check.** Inside the form and not a change. The open arm at 3989179e also used `probe`'s check. M-K41 is red for K-C41 and K-C24.
8. **The Part 1 rows chosen by judgement.** The worker left out K-C11. Its mutated line, Discard's name validation, is a line Part 2 changes (it now binds `shape`). I ran it: red, as declared (run 4). I read the other changed and removed lines against every row's doc comment and found no further row:
   - `Say::Quiet` carried K-C9's Part 1 form, which is replaced.
   - `read_locations_bytes`'s bound and `candidate`'s call carry no row's mutation.
   - K-C38's mutated arm, `Probe::Gone => Offer`, is unchanged.
   
   Finding 6.
9. **The Signed-off-by trailer.** A record finding (finding 7).

## 7. ADV-2026-12-07-09 item 2: can the piece be read whole?

No, not as one read. At 5,530 lines, ADV-2026-11-23-29 items 1 and 2 already ruled out gates reading the whole at once. The whole is now 6,172 lines over 47 files, across kernel, protocol, src-tauri, shell and e2e. It is readable as its two gated parts. Part 2's 564 lines and their seams into Part 1's commands were read whole here.

## 8. Posture

- **(a) docs/09: changes nothing.** No new data crosses the wire, and no path is in a reply. The removals stay under the store root, by names that pass `shape_of`. docs/09 makes no statement about session-record retention (grep).
- **(b) ADR-019 and ADR-020: change nothing.** No command, ticket, admission or data-plane path is added.
- **(c) The app's commands and capabilities (page calls): change nothing.** No file under `frontends/` is in the diff. The three commands are Part 1's.

## 9. Verdict: FAIL, on words only

Findings 1 and 2 are untrue guarantee claims, so they are Correctness. They are the only blocking findings. Neither is the human's wording: one is the worker's SKP-V0 line and the other the worker's doc comment. Under AUTONOMY §31, the worker applies my words below with no re-gate, and the PR body lists them. The code's Correctness and Evidence are closed by the runs above.

For each Old below I checked that it occurs exactly once at C, by `grep -cF` (count 1) in the named file.

**1. Correctness, blocks (words). `protocol/skp/SKP-V0.md`, §13.3, the "At an open" bullet.** The sentence promises that every twin is removed unless a live run holds it. But the code leaves:
- twins past the first 256 `unsaved-` folders, which ordinary use can reach (see §2's lead);
- twins with an empty history;
- twins it cannot lock or read.

Old:
```
A record cleared for what it holds takes its twins with it: the `unsaved-` records whose `locations.json` is the same and whose kept steps are the first kept steps of this one (or neither holds a step), unless a live run holds them.
```
New:
```
A record cleared for what it holds takes its twins with it: of the first 256 `unsaved-` records in name order, those whose `locations.json` is the same, whose history has a header the reader accepts, and whose kept steps are the first kept steps of this one (or neither holds a step). A twin is left when a live run holds it, when its history is empty or cannot be locked or read, or when it is past those 256.
```
Each clause checked against the code:
- **"first 256 … in name order":** `folder_names` sorts, then the `unsaved-` filter and `.take(MAX_DEDUPE_RECORDS)`.
- **"same `locations.json`":** `same_places`.
- **"header the reader accepts":** `is_twin`'s `head.header.is_none()` returns false.
- **"first kept steps … or neither":** `is_twin`'s first-step check, then `starts_with` or `is_empty`.
- **"live run":** `Probe::Busy`.
- **"empty":** `Probe::Gone`.
- **"cannot be locked or read":** `Probe::Failed`, and a `recover_head` or `read_through` error.
- **"past those 256":** `take`.

**1b. Documentation, must-fix. §15.3, the second bullet.** This one is not reachable in ordinary use; it needs a read error.

Old:
```
It removes the one record it is given and, for a project's record, its twins (§13.3) before its own files,
```
New:
```
It removes the one record it is given and, for a project's record whose history it can read, its twins (§13.3) before its own files,
```
Checked: `(shape == Shape::Project).then(|| read_seen(..))`, and only `Some(Some(seen))` searches.

**2. Correctness, blocks (words). `kernel/src/recovery.rs`, `remove_record`'s doc, its last two lines.** The claim is inverted. When the history is removed and the `locations.json` removal fails, the folder holds places and no history.

Old:
```
/// handle is dropped and the folder removed. A removal that fails stops the rest and is ignored, as
/// `end_session`'s are, so a record is never left with its history gone and its places kept.
```
New:
```
/// handle is dropped and the folder removed. A removal that fails is ignored, as `end_session`'s
/// are, and stops the rest, so a record is never left with its places gone and its history kept.
```
Checked:
- `[HISTORY, LOCATIONS].into_iter().all(gone)` short-circuits, so `locations.json` is removed only after the history is.
- The `let _ =` discards the error.
- `end_session` ignores each failure (`let _ =`).
- Both lines are 97 columns.

**3. Documentation, must-fix. SKP-V0 §14.3, step (3).** These are the D1 words, ruled by the advisor under ADV-2026-12-06-24 item 9 as Amendment 74 L9's New, and not the human's. Amendment 74 item 10 requires Part 2 to keep them true. At C, "which a list at an open leaves out" is untrue for a record damaged after its mark: the open now lists that record with Discard only (K-C30). Since the words are the advisor's, the custodian may send them to the advisor.

Old:
```
which a list at an open leaves out, is not refused
```
New:
```
which a list at an open clears, or lists with Discard only, when no live run holds it, is not refused
```
Checked:
- `at_open` clears a `clearable` record. Otherwise `judge` gives `Only(NoStep)`, or `LaterVersion` first. `Busy` lists nothing.
- `recover_session`'s `judge(.., false)` has no branch on the mark, so it never refuses for that reason.

**4. Documentation, must-fix. `kernel/src/recovery.rs`, the module doc, last line of the no-path bullet's preceding paragraph.** "probes each one" is untrue: only matching candidates among the first 256 are probed.

Old:
```
//!   each one, and so leaves any record a live run holds, this run's included.
```
New:
```
//!   each of the first 256 `unsaved-` records whose `locations.json` matches, and so leaves any
//!   record a live run holds, this run's included.
```
The new lines are 96 and 51 columns.

**4b. Documentation, must-fix. `GATE`'s doc.** Discard's folder removal follows `drop(gate)`, so "through its removals" overstates what the gate covers.

Old:
```
holds it through its removals.
```
New:
```
keeps it through file removals.
```
The line becomes 100 columns.

**5. Documentation (record), must-fix before the merge. Part 2's kernel-product group past its 210.** It is 324 by §2.11's per-file count, or 243 product lines. The 4-file group is 1,884 against 1,846. Neither was recorded as class 8 before the code (Amendment 10 item 6, and the Round 25 rule on a full-form §7 overrun). The closing amendment records it as class 8, with these counts.

**6. Documentation (record), must-fix.** Part 2's closing record (Amendment 10 item 3) names each re-observed Part 1 row:
- K-C11 is added to the worker's K-C5, K-C6, K-C24, K-C36 and K-C41, observed red here (v-43).
- M-K36 is named in its Part 2 form, which edits `clearable` (Amendment 10 item 8). K-C36's doc comment keeps Part 1's wording, because Part 2 may change no other Part 1 test line.

**7. Documentation (record), must-fix or ruled.** The messages of R and C each carry a Signed-off-by trailer with an email address, added by `-s` and redacted here. Removing them needs a history rewrite, which is outside any worker's reach. This goes to the custodian and the advisor; future briefs should forbid `-s`.

**8. Note, Evidence, does not block.** K-C51's red is bounded by scheduling within `HELD_FOR`, and a poisoned gate would hide it (disclosure 2). The suggested check is above.

**9. Note, does not block.** K-C34's red on macOS and Linux is still owed (Amendment 10 item 4). This gate is of the code commits only. KNOWN-LIMITATIONS items 43, 70 and 76, the operator Part and the ADR-036 note are not yet landed. The gate of those words checks the note's twin sentence against this code, findings 1 and 4 and disclosure 4 among them.

**Files read, with the part read**
- `D:/wt-data/recov-p2c/read/form-80.md`:
  - Amendment 10, whole;
  - Amendments 79 and 80, whole;
  - every "Part 2" hit (Amendments 12, 13, 14 to 17, 21, 25, 30, 73, 74 items 4, 7 to 12 and its L9 to L13, and 78);
  - Amendment 4 items 2, 3, 5 and 8;
  - Amendment 6 items 6, 7 and 12 to 16;
  - Amendments 7 and 8 for the K-C39, K-C40 and K-C41 rows;
  - §4's K-C5, K-C6, K-C9 and K-C24 rows, and Amendment 2's K-C5 and K-C6 revisions.
- `D:/wt-data/recov-p2bg/read/p2-diff-3989179e-8f35b2ab.patch`, whole.
- The rows-red and code worker reports, whole. The advisor's ruling ADV-2026-12-07-09, whole.
- The Part 1 reviewer run part: its head, sections 1 and 3, and the section 4 table; the rest by grep. The addendum and the architect run part: by grep for K-C9, C9, torn, mark, Part 2 and "at an open".
- `D:/wt-data/recov-p2c/r-05-mutate.mjs`, `D:/wt-data/recov-am74/r-01-count.sh` and `D:/wt-data/recov-p2/r-05-whole.sh`, whole.
- D:/wt/recov at C:
  - `kernel/src/recovery.rs`: `probe`, `Seen` and `read_seen`, the clear and twin-search section, `folder_names`, `candidate`, `list_recoverable`, `reserve`, `discard_recoverable`, `recover_session`, `twin_check`, `adopt_bound`, `bindable`, and the test module from K-C44a on;
  - `kernel/src/session_history.rs`: `end_session`, `Failure`, `read_through` and `recover_head`;
  - `kernel/src/skp.rs`: `catalog`;
  - `kernel/tests/recovery.rs`: the doc comments of every K-C row, and the bodies of K-C10, K-C11, K-C15, K-C36 and K-C41;
  - `kernel/tests/recovery_crash.rs`: K-C3's and K-C49's docs;
  - docs/09: by grep.
- My own logs, v-01 to v-43.

REPORT PATH: state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-reviewer.md

No call was refused.
