# PR 370, Part 2: a record this run holds, in the twin search (the architect's short read under ADV-2026-12-07-04 item 2; not a gate)

*Filed by the custodian through a script from the final message of the architect (Opus), asked under ADV-2026-12-07-04 item 2 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-04-pr-370-part-2-the-six-asks-the-architects-short-read-on-the-twin-search-first.md`), dispatched at 2026-12-07T01:58:39Z and received before 2026-12-07T02:05:39Z (date -u, the hold note), saved by the Write tool with the harness indent removed (11975 bytes, sha256 797062b23084b0b27f4ce9a5fd7937c99dee9918b77e03559efcf77165649bfc). Nothing is changed. It read that ruling in the main working tree before its commit; the same bytes were committed in the filing before this one. Its proposed amendment goes to the advisor before anything is appended to the form (the ruling's item 2).*

---

READ (architect, no verdict): code at cut/b2-piece-1c-step-3-recovery-offer @ 3989179e (D:\wt\recov). The form and the custodian's message were read at main @ 33f40461; that commit id comes from the session's git snapshot, and I ran no git. ADV-2026-12-07-04 was read from the main checkout's working tree, where it is staged and not committed. I changed no file and ran no build, test or script. I have no hashing tool, so the custodian adds each span's sha256 when filing. Anything not marked verbatim is my paraphrase.

## 1. The answer

**No.** A project's record this run holds is never a candidate in Part 2's twin search. The search examines `unsaved-` folders only, and the record it searches for is never one this run holds. The case the question actually reaches is a different one: an `unsaved-` record this run holds. That record stays a candidate, as the form already says (Amendment 6 item 14). Way 1 should not be extended to the twin search.

**Where the custodian's map differs from the form (the form governs).** The custodian's message says, in section 4 item 5, "The form does not say whether a record this run holds is read the same way in it" (verbatim). The form does say it. Amendment 6 item 14's New text, `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md:1568` (verbatim):
```
        - on equal bytes, `metadata` of its `history.jsonl`. An absent or 0-byte history is left unlocked: a history is created empty and locked only after that (`kernel/src/session_history.rs:516-523`), so an empty one may be another run's in that gap. Otherwise `try_lock` on its history. `WouldBlock` leaves it, because a live run or another instance's listing holds it, this run included (H1, H3), and any other failure leaves it too;
```

**The search's candidates are `unsaved-` folders only.** Amendment 4 item 3, form line 989 (verbatim): "2. Each `unsaved-` folder is examined, at most `MAX_DEDUPE_RECORDS` of them (§7, as item 4 revises it):"

**The record searched for is never one this run holds** (from the code at 3989179e):
- At Recover and Discard, `reserve` refuses a held name as unknown (`kernel/src/recovery.rs`, `reserve`, lines 632-636).
- At the open, `list_recoverable` skips a held name (line 609), so nothing is cleared.

**Amendment 58's reasons, verbatim, form lines 3945-3952:**
```
5. **Class 9, way 1** (its items 4 to 6). In a start's dedupe and in Recover's twin check, this run's names are read after the `<hex>` names, and a project's record this run holds is no candidate: it is not probed and not read. Way 2 is not taken. The rows, in `kernel/tests/recovery.rs`, from the real shape the architect's read gives (three runs with the real save and the real project open):
   - **K-C47:** Recover of the start's entry is accepted where it is refused as locked at d59ac680. **M-K47:** this run's names not removed from the candidates in the twin check; K-C47 red.
   - **K-C48:** a second start's list in the third run, standing for a reload, lists the record with `more` false where it is withheld at d59ac680. **M-K48:** the names not removed from the candidates in the dedupe; K-C48 red.
   - Each is committed and run red at a named commit before its code, and its red is certain. K-C27 keeps its assertion; a call whose text changes because `dedupe` takes one more argument is no changed assertion.
   - One line in the test module's comment on `ONE_AT_A_TIME`, in the worker's words: a unit test of this crate that calls one of the three entry points takes it too.
   - The paths: `kernel/src/recovery.rs`, `kernel/tests/recovery.rs` and `protocol/skp/SKP-V0.md`, all on §2.11's list. No change on the wire.
6. **The words** (its item 7), each byte as the filed ruling's fences give it, each Old as it stands at d59ac680, in the code's commit or the next: the header of `kernel/src/recovery.rs` (four whole lines go and four come); the comment above `twin_check` (two go and two come); SKP-V0's row for `skp.recoverable_record_locked` (one span). A clause the code does not meet goes to the advisor before the words are committed. For SKP-V0's lines on a start and on the order of checks that way 1 makes untrue for a twin this run holds, the worker gives each Old and New with its check against the code, and they go to the advisor before they are committed.
7. **The route** (its item 6): this amendment; the reviewer's narrow read of d59ac680, with M-K44L; one worker on the head that read leaves, the tests red and then the code with the words; then the reviewer's narrow read of the pass. The port runs once, at the head that holds both passes; nothing runs at the port at d59ac680. The twin check's node is worked on this branch and closes with the second pass; what it carried for P6 goes to the P6 list (its item 8).
```

**Why way 1 does not carry over** (my reading):
- Way 1 exists because, in the twin check and the dedupe, a held candidate became a refusal (`…_locked`) or a withheld record. The twin search refuses nothing. Form line 1091 (verbatim): "4a. for a project's record: its twins are removed (Amendment 4 item 3). This step refuses nothing;"
- A held candidate's `WouldBlock` leaves it, exactly as skipping it by name would.
- Item 5 requires each of way 1's rows to have a red that "is certain" (verbatim). A skip by name in the twin search has no such red: under its mutation, the probe's `Busy` (`probe`, lines 172-174) gives the same result.

**How ordinary use reaches it** (my reading of the code):
1. Run R0 saves project P, makes a step after the save, and crashes. P's record now holds a step after its last mark.
2. Run R1 reopens P. The open is not bound, because R1 does not hold P's record (`kernel/src/session_history.rs`, `reopened`, lines 401-411).
3. The user makes a change. That creates R1's own `unsaved-` record (`record_step`, lines 323-331). It carries P's identity and the same path, so its `locations.json` bytes equal those of P's record.
4. The user presses Discard on the offer. Part 2's search in Discard's step 3a meets R1's own record.

After a reload, the same happens at Recover's step 4a.

## 2. What each answer does

**Yes, held `unsaved-` records stay candidates (the form as it stands; recommended):**
- **At a clear:** inside `list_recoverable`'s open arm (lines 607-618), a held candidate with equal bytes is probed, gets `Busy`, and is left unread. The project's record is cleared as Amendment 4 item 2 says.
- **At a Recover:** in step 4a (`adopt_bound`, after the `bindable` check at line 984 and before `cut` at line 987), a held candidate is left. Held means either this run's record, kept across a reload in `state.records`, or a concurrent call's record locked by that call's handle. Its lock is taken before the header is written (`write_record`, lines 524 and 533), so it is held for the record's life. The record is recovered.
- **At a Discard:** in step 3a, under the gate (`discard_recoverable` holds it through line 680), a held candidate is left and the record is discarded. This rests on H1 on Windows and on H3 on macOS and Linux, which is the same mechanism as K-C34.

**No, skip held names, with the names read after the `unsaved-` names:**
- **At a clear:** the same outcome. The held record is never opened.
- **At a Recover:** the same outcome. The names come from `held_names` (lines 551-555), which includes reserved names, so the result does not depend on the gate for the reserved case.
- **At a Discard:** the same outcome. The skip needs a filter line in the search, a change to the words of Amendment 6 item 14, and a row whose red is not certain. Part 2's gates would read that as an Evidence finding.

## 3. The words for the amendment

This is a new amendment, appended after Amendment 78 (the last on main), numbered by the custodian. It is a declaration before code. It has no Old/New and edits nothing above it. It is not the human's wording.

```
## Amendment 79 — 2026-12-07 — declaration before code, under ADV-2026-12-07-04 item 2: a record this run holds, in Part 2's twin search

*A declaration before any code of Part 2. The architect's read is `state/consults/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-twin-search-and-a-held-record-architect.md`. Nothing above is edited.*

1. **A project's record this run holds** is not in the twin search. The search examines `unsaved-` folders only (Amendment 4 item 3). The record it is run for is never one this run holds: `recover_session` and `discard_recoverable` refuse such a record as `…_unknown` at their step 2, and the open's listing skips it by name, so it is not cleared.
2. **An `unsaved-` record this run holds is a candidate, as Amendment 6 item 14 has it.** On equal bytes its history is probed; `WouldBlock` leaves it, unread and unremoved. Way 1 (Amendment 58 item 5) is not taken in the twin search: the search refuses nothing (Amendment 4 item 5, step 4a), so a held candidate gives no refusal and no withheld record, and a skip by name would give the same result with no row whose red is certain.
3. **At each caller,** the clear, Recover's step 4a and Discard's step 3a, a record this run holds is left as it was, and the act's reply is the reply it gives without it.
4. **The gate.** The twin search probes, so it runs under the gate at each caller (Amendment 56 item 2, Amendment 58 item 2): inside the open's listing, inside Discard before its removals, and in `recover_session`'s arm for a project's record, which starts no open, through step 4a. The order, the gate and then the state lock, stands, and the gate is never held across an open.
5. **No row is added or changed by items 1 to 3.** Like K-C34, this case rests on H1 and H3, and K-C34's Windows pass case and its macOS and Linux observation owed (Amendment 10 item 4) stand unchanged.
```

**Each clause checked against the code at 3989179e:**
- **Item 1:** `reserve` (lines 632-636); `discard_recoverable` and `recover_session` call `reserve` (lines 656 and 697); open arm skip (line 609); form line 989.
- **Item 2:** `probe` returns `Busy` on `WouldBlock` (line 174), and Part 2 builds the search on it. Line 1091 says the step refuses nothing.
- **Item 3:** Part 2 builds the search; nothing in it refuses, per line 1091.
- **Item 4:** today `recover_session` drops the gate at line 717, before `adopt_bound`, so at 3989179e this clause is not true for step 4a. Part 2's code would make it true. `adopt_bound`'s project arm calls no `begin_open` (lines 971-997). The `GATE` doc comment (lines 64-69, "only under it") becomes untrue if the search runs outside the gate.
- **Item 5:** H1 and H3 (form lines 31 and 637); Amendment 10 item 4.

## 4. What it changes elsewhere

**Items 1 to 3:** none. No test, mutation, prediction, invalidator or count moves.

**Item 4:**
- `recover_session` and `adopt_bound`'s gate placement change, at an estimated +2 to +8 lines in kernel product (my estimate, not counted).
- The `GATE` doc comment (lines 64-69) needs words in Part 2's code commit.
- K-C45's assertion that the gate is free at return (line 1386) is unaffected.

## 5. Open points for the advisor

- Whether item 4 joins this declaration, and whether a row like K-C45 proves the twin search runs under the gate in Recover's project arm. A row would be class 9 and add to the count. The reason for the gate rule: outside the gate, the search's probe can take an `unsaved-` record's lock that a concurrent listing's walk then reads as `Busy` and skips silently (`walk`, line 397). That needs timing, not ordinary use.
- One case, named and not ordinary use: if this run's record has a header but its first step's append failed (`record_step`, line 343), it can meet the twin rule's "neither holds a step" clause. Under yes, only H3 keeps it on macOS and Linux, and H3 is not yet observed there. Under no, the name skip keeps it.
- The custodian's message, section 4 item 5, differs from Amendment 6 item 14, as section 1 above shows.

No call was refused.
