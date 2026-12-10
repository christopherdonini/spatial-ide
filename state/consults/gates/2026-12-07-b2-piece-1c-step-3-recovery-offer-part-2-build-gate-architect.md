# The recovery offer (PR 370), Part 2: the architect's build gate at 8f35b2ab (FAIL on Evidence: E-1, the red of K-C51 under M-K51 rests on timing, to the advisor under Amendment 79 item 6; C-1 to C-4 and D-1 to D-5 in words)

*Filed by the custodian through a script from the final message of the architect (Opus), asked for Part 2's build gate without runs, reading the code at the head in a read checkout; by the facts script its first call was at 2026-12-07T07:08:00.851Z and its last at 2026-12-07T07:21:57.845Z, on claude-opus-5-5 alone, its calls Grep 96, Glob 2, Read 82, SubagentHandback 1. Received before 2026-12-07T07:23:19Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (17829 bytes, sha256 7de06e3ab1219c82f3ea40956fcfba286a727adf59fea23125144a8209123d7d). Nothing is changed. Gate-log row 1045. The two build gates name the same places in different words (C-1 and the reviewer's 2 (the doc of remove_record), C-2 and 1 (SKP-V0 section 13.3), C-3 and 3 (section 14.3 step 3, the advisor's words), C-4 and 8 (the comments and the check of K-C51), D-1 and 5 (class 8), D-2 and 4b (the doc of GATE), D-5 and 6 (the closing record's list)), differ on K-C51 (the architect's E-1 blocks; the reviewer finds the row inside the form with a note) and on whether the piece can be read whole (the architect yes, the reviewer no, as its two gated parts): these go to the advisor, and no words are applied before the advisor rules (ADV-2026-11-27-10 item 2; Amendment 79 item 6).*

---

PART 2 BUILD GATE (architect): FAIL on Evidence (E-1, K-C51 under M-K51; it goes to the advisor under Amendment 79 item 6) — cut/b2-piece-1c-step-3-recovery-offer @ 8f35b2ab89f29a27f10efcfd6a2d2696c8f29504

I read the code in D:/wt/read-p2bg at C. The form is form-80.md, and the diff is 3989179e...8f35b2ab (D:/wt-data/recov-p2bg/read/p2-diff-3989179e-8f35b2ab.patch). I ran no git, build, test or script. "Stands once" means a Grep count over D:/wt/read-p2bg that returned 1. Anything not marked verbatim is my paraphrase.

**Mapped to AUTONOMY §22:**
- **Correctness:** 4 word findings (C-1 to C-4), with words given below. The code's rules hold.
- **Evidence:** 1 blocking finding (E-1) and 3 notes.
- **Documentation:** 5 findings, all must-fix before the merge.

## 1. The rules against the code at C

**The clear at an open: holds.**
- `at_open`, in order:
  - no folder: `None`;
  - no history: `clear_folder`;
  - other metadata errors: `listed()` (no-step);
  - `probe`: `Gone` or `Busy` gives `None`, `Failed` gives `listed()`;
  - `read_seen` `None`: `listed()`;
  - not `clearable`: `judge(Some(&seen), true)`;
  - otherwise `remove_twins`, then `remove_record`, which removes the files under the lock, drops the handle, then removes the folder.
- That is Amendment 4 item 2 as Amendment 6 item 11, Amendment 7 C-11, Amendment 8 C-13 and Amendment 9 revise it.
- `clearable` (`known`, `whole`, `marked`, `after_mark == 0`, `!restored`) matches step 3.
- `clear_folder` removes `locations.json` and the temporary histories, then the folder.

**The Discard-only case and the §2.4 addition: holds.**
- `read_seen` sets `torn` only when:
  - the failure is on the last segment;
  - the last byte is not LF;
  - the length is within the bound.
- `judge` places `at_open && marked && after_mark == 0` (giving NoStep) after LaterVersion and before the locations check. A damaged record is therefore listed `cannot-be-offered` `no-step`.
- `Say::Quiet` is gone, and `entry` returns a plain `RecoverableRecord`.
- Recover's judgement is `judge(.., false)` in both callers, so the start's judgement is unchanged.

**The twin search: holds.**
- `remove_twins` does nothing unless both R's `locations` and `folder_names` (sorted) are there.
- It examines the `unsaved-` folders, `take(MAX_DEDUPE_RECORDS)` (256).
- `same_places` compares lengths by `metadata` first, and reads only on an equal length, bounded to length + 1.
- Then `probe`, which carries its 0-byte check.
- `is_twin`:
  - `recover_head`; it needs a header and a first step equal to R's first kept id;
  - only then the full read to `MAX_SESSION_HISTORY_BYTES + 1`;
  - then `starts_with`, or both empty.
- Anything else is dropped untouched. No state lock is held. Nothing is refused.

**A record this run holds (Amendment 79 items 1 to 5): holds.**
- The record a search runs for is never held: `reserve` refuses a held name, and the open skips a held name.
- A held `unsaved-` candidate meets `Probe::Busy` and the arm `_ => {}`. It is never skipped by name: no `held_names` or `reserved` filter appears in `remove_twins`.

**The gate through step 4a: holds.**
- `recover_session`'s project arm passes `gate: MutexGuard<'static, ()>` into `adopt_bound`.
- Inside `adopt_bound`: catalog get, then `bindable` (the state lock, under the gate), then `remove_twins`, then `drop(gate)`, then the cut, then the push.
- The unsaved arm drops the gate before `adopt_new`, so the gate is never held across an open.
- The order (the gate, then the state lock) holds at every taking.
- The `GATE` doc is true except for one clause (D-2).

## 2. The wire

- **§13.3's open bullet** matches `at_open` and `clearable`, with one exception: the twin sentence is untrue at the bound (C-2).
- **"A start's listing removes nothing"** is true: the walk and the dedupe remove nothing.
- **§14.3 step (3)'s words are untouched:** the hunk carries that line as context only. Its D1 relative clause, "which a list at an open leaves out", is no longer true in full, against Amendment 74 item 10 (C-3).
- **§14.3's Twins bullet** is true, except for its sentence on `unsaved-` records (D-3).
- **§15.3** is true through §13.3's definition.
- **Control and data planes:** no wire field, code or version changes; the change is control-plane prose only (docs/10). Nothing goes over MCP.

## 3. The code worker's nine disclosures

1. **The budget:** a finding (D-1, class 8).
2. **K-C51's poll:** a finding (E-1, C-4).
3. **The gate over Adopt construction in the unsaved arm:** inside the form. The work is CPU only, and the gate is released before `adopt_new`.
4. **No twin search in the no-history clear:** inside the form. C-11 lists what that clear removes, and the twin rule needs R read under its lock.
5. **The bound counts each examined `unsaved-` folder, in name order:** inside the form (Amendment 4 item 3).
6. **A failed removal stops the rest; an unreadable R gets no search at Discard:** the behaviour is a departure the form allows, since no kept ids means no twins. The `remove_record` doc is untrue (C-1).
7. **M-K41 sits on `probe`:** inside the form, unchanged since H1. The record must also name K-C24 in the fail set (D-5).
8. **Re-runs:** inside the form for K-C36 and K-C41. See the Evidence notes on M-K45, K-C10 and K-C15.
9. **The `-s` trailer:** a record matter. I did not read the trailers, because I ran no git. Removing it needs a history rewrite, which is a red line. Note only.

## 4. Seams and guarantees

- **docs/01:**
  - Every wait added (the gate held over up to 256 `metadata` calls and bounded reads) is on the `spawn_blocking` threads that Part 1's gate placed. None is on the canvas.
  - No removal is called undoable: Grep found no "undo" or "replay" in the diff (ADR-006).
- **docs/08:** no performance claim is made. Note: a concurrent start listing now waits at the gate through a twin search.
- **docs/02:** the change is inside the kernel, plus SKP prose. No module boundary is crossed.
- **ADR-010:** no render path is touched.
- **No added surface:** the diff adds no `pub` item (Grep of `^+.*\bpub\b` finds none), no wire field, no literal and no shell file.

## 5. Rows and mutations

- K-C9 and K-C28 to K-C40 each test the rule their names give, and each recorded mutation, traced by hand, breaks that rule.
- **Gap:** no row pins `clearable`'s `known` (actions ≤ ACTIONS) at an open. That clause rests on review (D-5).
- **K-C40's recorded mutation:** "Mutation: the clear run on an absent folder, its removal errors returned." (verbatim, `kernel/tests/recovery.rs`, K-C40's doc). At C it needs two edits, because `at_open` returns `None` and `clear_folder` ignores errors. The reviewer records the edit actually applied.
- **K-C51:** see E-1.
- **ADV-2026-12-07-09 item 3 (K-C9's fixture)** is the reviewer's to answer.

## 6. Can I still read the piece whole (ADV-2026-12-07-09 item 2)?

**Yes.** Part 2 is 564 lines over 3 files, and I read its diff whole. The rules' code and the SKP sections I read whole too. The whole is 6,172 lines over 47 files, the worker's count, which I did not recompute. That is inside 6,566 and 50 files. The form is 458 KB and could be read only in parts, but that is the record, not the piece.

## 7. Posture

- **(a) docs/09: changes nothing.** The diff adds no network access, grant, socket or credential path. Its removals stay inside this user's session store.
- **(b) ADR-019 and ADR-020: change nothing.** The diff touches no ticket, origin or data-plane code: only `kernel/src/recovery.rs`, `kernel/tests/recovery.rs` and SKP-V0 §13 to §15.
- **(c) The app's commands and capabilities: change nothing.** No command, handler, `capabilities/` file or dependency is in the diff.

## 8. Verdict and findings

**Verdict: FAIL** (Evidence E-1). C-1 to C-4 and D-1 to D-5 must be fixed before the merge.

**E-1 (Evidence; blocks; `recovery.rs` test module, K-C51 and `HELD_FOR`)**
- **The red is timed.** M-K51's red is a 2 s timed poll of `GATE.try_lock()` with `yield_now`: a timer and a retry. The red needs the call's thread to reach `drop(gate)` within `HELD_FOR`.
- **The green is timed too.** The pass needs the test's polling loop to take the state lock after `reserve` and before `bindable`. If the call gets past `bindable`, `remove_twins` and `drop(gate)` while its reservation still stands, a correct build finds the gate free.
- **The form's words.** Amendment 56 item 4 says, verbatim: "A red that depends on how threads fall is not a row's red". Amendment 79 item 6 says, verbatim: "If K-C51 cannot be made to fail by name under M-K51 without a sleep, a timer or a retry, the worker stops, and it goes to the advisor."
- **The worker did not stop.** Its report says, verbatim: "Under M-K51 the failure is certain and immediate (0.09 s)."
- **No timer-free design without a hook.** Blocking on GATE deadlocks the correct build, and `probe` and the reads never block.
- **For the advisor:**
  - (a) a test hook inside `adopt_bound`, which adds test-only product code;
  - (b) a timed row, recorded as not certain;
  - (c) no row, with the rule resting on review and on the `MutexGuard` parameter, which makes the gate's span a fact of the signature.

**C-1 (Correctness, words; the worker's doc comment, so no re-gate; `remove_record`'s doc)**
- Old (verbatim, stands once):
```
so a record is never left with its history gone and its places kept.
```
- New:
```
so a record may be left with its history gone and its places kept, never with its places gone and its history kept.
```
- Clause check:
  - `[HISTORY, LOCATIONS].into_iter().all(gone)` tries the history first, and `all` stops at the first failure.
  - `LOCATIONS` is tried only after the history gave `Ok` or `NotFound`.
  - A failure on `LOCATIONS` therefore leaves the history gone and the places kept.
  - Rewrapping the comment is allowed.

**C-2 (Correctness, words; the worker's SKP text, not in the form, so no re-gate; §13.3)**
- Ordinary use with a large store reaches the bound (the store of Amendment 79 item 8).
- Old (verbatim, stands once):
```
A record cleared for what it holds takes its twins with it: the `unsaved-` records whose `locations.json` is the same and whose kept steps are the first kept steps of this one (or neither holds a step), unless a live run holds them.
```
- New:
```
A record cleared for what it holds takes its twins with it: the `unsaved-` records whose `locations.json` is the same, whose history has a header, and whose kept steps are the first kept steps of this one (or neither holds a step). Only the first 256 `unsaved-` folders in name order are looked at; a twin past them, one a live run holds (this run's included) and one whose history cannot be locked or read stay.
```
- Clause check:
  - `same_places`;
  - `is_twin`'s `header.is_none()` check returns false;
  - `starts_with`, or both empty;
  - `folder_names` sorts its names, then the filter to `unsaved-` and `take(MAX_DEDUPE_RECORDS)`, which is 256;
  - `Busy`, `Failed` and `Gone` fall to `_ => {}`;
  - a `recover_head` or `read_through` error gives false.
- **For the source comment (it needs a file failure):** no search runs at all when R's `locations.json` was not read, or the root's names cannot be read. Discard with an unreadable R gets no search either.

**C-3 (Correctness, words; advisor-ruled text, Amendment 74's L9 under ADV-2026-12-06-24 item 9, so to the advisor; not the human's wording; §14.3 step (3))**
- Reachable by ordinary use: a record held by a live run, or written by a later version.
- Old (verbatim, stands once):
```
which a list at an open leaves out, is not refused
```
- New:
```
which a list at an open clears, leaves out while a live run holds it, or lists `cannot-be-offered`, is not refused for that
```
- Clause check:
  - `at_open` clears a `clearable` record;
  - a `Busy` probe gives `None`;
  - otherwise the record is listed through `judge(.., true)` or `listed()`;
  - Recover uses `judge(.., false)`, so the no-step-after-mark branch is not taken there;
  - "for that" leaves a later-version refusal true.
- The form §2.3 carries the same clause (Amendment 74's L10). The closing amendment records that, since the form is append-only.

**C-4 (Correctness, words; the worker's comments; apply after the advisor's ruling on E-1, if the timed row stays)**
- Each Old below is verbatim and stands once.
- Old (in `HELD_FOR`):
```
a call that lets it go does so at once, and a call that holds it never does, so the wait runs
```
- New:
```
a call that lets it go does so once its thread runs, and a call that holds it never does, so the wait runs
```
- Old (in `HELD_FOR`, the next line):
```
out only for a call that holds it.
```
- New:
```
out for a call that holds it, and for a call whose thread does not let it go within it.
```
- Old (in K-C51):
```
at its first assertion, at each run: the call lets the gate go before it waits, so the test
```
- New:
```
at its first assertion, when the call's thread lets the gate go within `HELD_FOR`: the call lets the gate go before it waits, so the test
```
- Clause check: the loop bounded by `HELD_FOR` with `yield_now` in K-C51's body.

**D-1 (Documentation; must-fix; the closing amendment)**
- Part 2's kernel product passes its 210 lines: `recovery.rs` numstat is 286 + 38 = 324, and the worker's own split gives about 244.
- Under Amendment 10 item 6 that is class 8. Record it as class 8, and leave the figure in §7 as it is.
- Part 2 is 564, under 860. The whole is under 6,566.

**D-2 (Documentation; must-fix; `GATE` doc)**
- Old (verbatim, stands once):
```
before its reservation and holds it through its removals.
```
- New:
```
before its reservation and holds it through its files' removals, letting it go before its folder's.
```
- Check: `discard_recoverable` runs `drop(file)`, then `drop(gate)`, then `remove_dir`.

**D-3 (Documentation; must-fix; the worker's SKP text; §14.3 Twins)**
- Old (verbatim, stands once):
```
For an `unsaved-` record no twin is looked for.
```
- New:
```
For an `unsaved-` record nothing is removed: step (3)'s twin check only refuses.
```
- Check: `remove_twins` has exactly three callers: `at_open`, Discard's `Shape::Project` arm, and `adopt_bound`.

**D-4 (Documentation; must-fix; `kernel/tests/recovery.rs` header)**
- Old (verbatim, stands once):
```
**The recovery offer, Part 1**
```
- New:
```
**The recovery offer, Parts 1 and 2**
```

**D-5 (Documentation; must-fix; the closing record names each of these)**
- M-K41 also fails K-C24.
- `known` has no row.
- K-C40's applied edit.
- K-C9's fixture (ADV-2026-12-07-09 item 3).
- The records not at C (KNOWN-LIMITATIONS 43, 70 and 76, the walkthrough, the ADR-036 note) owe their own read (Amendment 10 item 9; Amendment 79 item 9).

**Evidence notes (non-blocking; for the reviewer's runs)**
- **M-K45** ("the gate not taken in `recover_session`"): at C, `gate` is moved into `adopt_bound` as a `MutexGuard`. The H1 edit may not compile as one edit. Observe it again at C and record the edit.
- **K-C10 and K-C15:** the code under them (`entry`, the open arm) was rewritten. Observe them again if their mutated lines changed (Amendment 10 item 3).
- **K-C34 mutation (1):** the Windows pass case stands.

**Route (Amendment 21 item 6; goes to the advisor before Part 2's words)**
- After a refusal that follows an `opened` reply, at C (where Part 2 does not change the shell):
  - the user sees the describe's refusal in `RefusalBlock`;
  - the entry stays, with Recover;
  - a second Recover is refused as unknown, because `reserve` refuses a held name;
  - a normal end clears the record through `end_session`, and nothing tells the user.

No ADR skeleton is needed; no decision is missing.

**Files read, and the part of each:**
- D:/wt-data/recov-p2c/read/form-80.md:
  - §2.3 to §2.14 and §4;
  - Amendment 4 whole; Amendments 6 to 10 whole;
  - Amendments 11 to 16 and 21;
  - Amendments 56 to 58;
  - Amendment 74 items 8 to 12, with its L9 and L10;
  - Amendments 75 to 80;
  - Grep hits for "Part 2".
- D:/wt-data/recov-p2bg/read/p2-diff-3989179e-8f35b2ab.patch: whole.
- D:/wt-data/recov-p2bg/read/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-code-worker-report.md: whole.
- D:/wt-data/recov-p2bg/read/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-rows-red-worker-report.md: whole.
- D:/wt-data/recov-p2bg/read/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-twin-search-and-a-held-record-architect.md: whole.
- D:/wt-data/recov-p2bg/read/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-architect-run-part.md: whole.
- D:/wt-data/recov-p2bg/read/2026-12-07-advisor-ruling-adv-2026-12-07-09-pr-370-part-2-the-whole-past-its-figure-as-class-8-before-the-code-and-k-c9s-fixture.md: whole.
- D:/wt/read-p2bg/kernel/src/recovery.rs:
  - the header, `GATE`, `probe`, `Seen`/`read_seen`, `judge`/`entry`;
  - `at_open`, `clearable`, `clear_folder`, `remove_record`, `remove_twins`, `same_places`, `is_twin`, `folder_names`;
  - the walk, dedupe and candidate;
  - `list_recoverable`, `discard_recoverable`, `recover_session`, `adopt_new`, `adopt_bound`/`bindable`/push;
  - the unit tests K-C27, K-C42, K-C44a, K-C45, K-C46 and K-C51, and `ONE_AT_A_TIME`, `SEEN_WITHIN` and `HELD_FOR`.
- D:/wt/read-p2bg/kernel/tests/recovery.rs: the header, the helpers, K-C2 to K-C15, the Part 2 rows and their mutation comments.
- D:/wt/read-p2bg/kernel/src/session_history.rs: `Recovered`/`Failure`, `read_through`, `recover_head`, `recover_bytes`, `end_session`, the constants, and the `Holder` grep.
- D:/wt/read-p2bg/protocol/skp/SKP-V0.md: §13 to §15 whole.
- D:/wt/read-p2bg/frontends/shell/src/project/RecoveryOffer.tsx: whole.

REPORT PATH: state/consults/gates/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-build-gate-architect.md

No call was refused.
