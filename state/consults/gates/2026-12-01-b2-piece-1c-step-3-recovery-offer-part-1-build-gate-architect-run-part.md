*Filed by the custodian: the hand-back of the architect's build gate of the node `b2-piece-1c-step-3-recovery-offer`, its run part (the form `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`, Amendment 25 item 2; Amendment 54 item 6, step 7), at 8a6ab2d355acccc4eec32f17adf024d7b7667918, read in D:/wt/recov with main's records at d4118f7f in D:/wt/read-1201n. Its read part is `state/consults/gates/2026-11-28-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-architect-read-part.md`, with no verdict. The architect (claude-opus-5-5) was dispatched as logged at 2026-12-01T16:34:57Z, and its report was received before 2026-12-01T16:47:45Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T16:34:47Z to 2026-12-01T16:46:53Z, 232 on claude-opus-5-5; its calls: Grep 178, Read 122, Glob 18, SubagentHandback 1; none of its calls names the main checkout. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 15922 bytes, sha256 1960686111062466078484eea449402e589bbd0c876ea6c1ca03879665b75470. Its words are the architect's.*

---

RUN PART: recovery Part 1 at 8a6ab2d3 (architect): PASS WITH NOTES; corrections settle; guarantees hold; port bears out; posture (a) changes nothing (b) changes nothing (c) changes for the piece (three commands, the human's word on ADV-2026-11-27-39), changes nothing for the corrections; findings 1; cut/b2-piece-1c-step-3-recovery-offer @ 8a6ab2d355acccc4eec32f17adf024d7b7667918

(The branch @ commit is added at the end of the brief's first-line form, as Round 25 item 2 requires. The code was read in D:/wt/recov at 8a6ab2d3. The form and the records were read in D:/wt/read-1201n at main d4118f7f.)

**Mutation seen while reading.** One read of `kernel/src/recovery.rs` showed `list_recoverable` without `let gate = lock(&GATE);` and without `drop(gate);`, and every line below them sat two lower. This was the reviewer's concurrent mutation. I read the file again and found it restored: GATE is taken at lines 563, 644 and 685 and dropped at 611, 669 and 706. Every line cited below is from the restored read. `frontends/shell/src/App.tsx`, line 1287 carries no E-RECOVER mutation, so the port's mutation is reverted.

**Verdict, mapped to AUTONOMY §22:** Correctness closed; Evidence closed; Documentation has 1 finding, to fix before the merge, with no re-gate.

---

## 1. The corrections since ffef5945

All of these are at the head unless a line says otherwise.

| Item | Where it is at the head | Kind | State |
|---|---|---|---|
| C-1 | `kernel/src/recovery.rs`, lines 946-955 (reply built, then `guard.handle = None`, then `Ok`) | code | settled |
| C-2 | `protocol/skp/SKP-V0.md`, line 1597; `kernel/src/recovery.rs`, line 677 | doc / comment | settled |
| D-1 | `frontends/shell/src-tauri/src/page.rs`, lines 119 and 216; `frontends/shell/src-tauri/src/commands.rs`, line 131 | comment | settled |
| D-2 | `frontends/shell/src/project/RecoveryOffer.tsx`, line 70 | comment | settled |
| D-3 | `protocol/skp/SKP-V0.md`, line 1558 | doc | settled |
| D-4 | §15.4 at `protocol/skp/SKP-V0.md`, line 1639; §13.4 replaced by the ADV-2026-11-28-17 fence (line 1566) | doc | settled |
| D-5 | sent to ADV-2026-11-28-15 item 2; ruled strings at `protocol/skp/src/v0/error.rs`, lines 287-326 and `kernel/src/recovery.rs`, line 858; the store refusal is at `commands.rs`, lines 278-284 | code strings | settled by that ruling; P6-listed |
| D-6 | rename to `KeptIntents` / `read_kept_intents` at `kernel/src/recovery.rs`, lines 710, 761, 799 and 828 | code (rename) | settled; no "replay" or "undo" remains in recovery.rs or kernel/tests/recovery.rs |
| §10.3 byte | a full stop at `protocol/skp/SKP-V0.md`, line 1373 | doc | settled; its "replays" is said of SKP, not of recovery |
| Consult, way A (the gate) | `kernel/src/recovery.rs`, lines 62-68, 563, 644 and 685 | code | settled under ADV-2026-12-01-10 item 2; the gate before the reservation under ADV-2026-12-01-15 item 1 |
| Consult, S4 and the row words | header lines 12-19; `protocol/skp/SKP-V0.md`, line 1609 | comment / doc | settled in ADV-2026-12-01-15 item 7's words |
| Consult, the twin-check finding | way 1: `dedupe` at lines 454-458 and `twin_check` at lines 744-746 | code | settled on this branch (ADV-2026-12-01-15); the P6 strings sent to the P6 list (Amendment 65 item 4) |
| Consult, the K-C44 seam | K-C44a at lines 1299-1345, K-C45 at 1347-1376, K-C46 at 1378-1399 | test | settled |
| Consult, my own section 4 claim | that no shipped caller reaches the dedupe's gap | — | untrue (a reload reaches it); corrected by way 1, which is code |
| Narrow read of d59ac680, F1-F3 | lines 1261-1304 | test text | applied |
| Narrow read of d59ac680, F4 | ADV-2026-12-01-15 item 3 and Amendment 58 item 3 | — | settled |
| Narrow read of d59ac680, F5 | the header no longer says "another run's" | comment | settled |
| Second pass, F1 | `protocol/skp/SKP-V0.md`, line 1562: after the list's last bullet (line 1560), before §13.4 (line 1566) | doc comment | settled; this place is the one ADV-2026-12-01-19 item 1 allows if the list would split (Amendment 66 item 2) |
| Second pass, F2 | — | — | stands under ADV-2026-12-01-19 item 2; see §6 |

**My read part's other items:**
- The listing failures (ADV-2026-11-28-12 item 5 (a)) are settled: K-C43 and S-11 cover them, and the refusal is at `kernel/src/recovery.rs`, lines 581-583.
- J is sent to the node shell-failure-that-is-not-a-typed-refusal (ADV-2026-11-28-17 item 4).
- K-C1 and K-C4 are replaced by their two-edit forms (Amendment 29 item 2).

**Open:** none.

## 2. §1, §8 and the seams

**§1 (the form, lines 35-43).** The piece claims the three commands, the reader and adopt paths, the declared item and the offer. It claims no performance, no "undoes" or "replays", and no app wording. That stands.

**§8, items 1-19.** All hold at the head. My read part's answers stand. These items changed and still hold:
- **Item 2.** A record whose probe finds a lock is skipped (`walk`, line 387), refused (`recover_session`, lines 688-695) or held back as Locked. Way 1 skips only the names in `held_names` (lines 541-545), so the only record it takes without a probe is one this run holds.
- **Item 4** holds now that D-6 is done.
- **Item 14.** `hex_folders` runs after the walk's locks are taken: `dedupe` reads it at line 454 and `held_names` at line 457.
- **Items 16 and 17.**
  - The null arm goes through `pages.admit` and `settle` (`commands.rs`, lines 364 and 390).
  - The handle arm, the list and the discard make no Pages call (lines 297-311, 353-371 and 397-410).
  - Item 17 holds because of C-1: after `begin_open` at line 902, the only outcomes are `Ok`, or a close in the kernel before the answer.
- **Item 18.** `discard_and_log` writes the line only on `Ok` (`commands.rs`, lines 414-428).
- **Item 19** holds: see lines 581-583.

**Seams (my read part, section 7):**
- **Seam 1 (shell → binding → protocol)** waited on E-RECOVER. It is now closed by the run from the real shape (§5).
- The three commands have product callers. They are registered at `frontends/shell/src-tauri/src/lib.rs`, lines 635-637, and called from `RecoveryOffer.tsx`.
- `gate_is_taken` (line 1272) is inside the test module. It is not a product `pub` item.

## 3. The guarantees

**The gate's lock order (Amendment 56 item 2).** It holds.
- GATE is taken only at lines 563, 644 and 685.
- Each time it is taken before the state lock: lines 564-571, the reservation at 645 and 686, and `Reservation::drop` under the gate.
- It is never held across the open. `drop(gate)` at line 706 comes before the adopt at lines 732-736.
- The listing reads data-file metadata only after `drop(gate)` (lines 611-613).
- It touches no other process's lock (lines 62-67).

**The waits it adds (Amendment 56 item 3) against docs/01 principle 7 (line 13) and the derived rule at line 20.** They hold.
- Every wait at the gate is on a blocking thread: `commands.rs`, lines 308, 361, 383 and 408 (`spawn_blocking`). None is on the canvas.
- A cancel sent while `recover_session` waits at the gate, probes, reads or checks its twin finds no key and is answered `unknown`, and the open goes on (`kernel/src/skp.rs`, lines 957-960).
  - This lies inside the span that `page.rs`, lines 414-416 already records: from `admit` returning to `begin_open` inside `spawn_blocking`.
  - Reaching it needs a cancel inside the recover call's own round trip. A Recover of a start entry cannot overlap the start listing (consult 2(b)).
  - Under §31 it is named here and does not block. No new comment is needed, because the existing one covers the span.

**Amendment 21 item 6 (a refusal after an `opened` reply).** My answer stands.
- `describeOpened` sends `close_dataset` on any rejection (`frontends/shell/src/admission/admitDataset.ts`, lines 98-108; the wait is at line 90).
- The record stays with this run until `end_session` (`kernel/src/session_history.rs`, lines 449-458), as ADR-037 Amendment 1 item 2's row says.
- The gate does not touch this path.

**The ADRs:**
- **ADR-006.** Recover stays in the workspace class: it writes no step and no mark. Discard is the advisor's reading under ADV-2026-11-27-46 item 1 (not an external side effect), listed for the human. The human's approval of ADV-2026-11-27-39 (filed 2026-11-28, restated 2026-11-29) left that reading unchanged. Nothing in the corrections touches the classes.
- **ADR-016.** Recover's open goes through `open_under` (`kernel/src/skp.rs`, line 1139) with the same admission. The gate does not change it.
- **ADR-027.** The three commands are Console class A (`frontends/shell/src/console/surfaceRegistry.ts`, lines 94-96). The messages are `[P6 placeholder]` engine facts (`error.rs`, lines 290-326), so docs/01's "owners state consequences" ruling holds.
- **ADR-037 with its Amendment 1.**
  - Item 2's listing sentences hold under the gate. A listing that waits for a Recover finds the record in `held_names` through the reservation and skips it by name.
  - The row's "does not wait at the gate (§5)" refers to the page's open gate, and that is unchanged (`commands.rs`, line 364 only).

## 4. The wire (docs/04 and docs/10)

- skp/0.18's three commands and their four refusal codes are unchanged since ffef5945: SKP-V0 §8 entry at line 1226; codes at line 1231 and in §14.4; SKP_VERSION at `protocol/skp/src/v0/mod.rs`, line 164.
- The corrections to §13.3 (line 1555), §14.3 (lines 1595-1599), §14.4 (line 1609), §15.3 (line 1634) and §15.4 (line 1639) are control-plane prose only.
- F1's comment is at line 1562, after the list's last bullet, as Amendment 66 item 2 records. It does not change the start bullet's sentence.
- The data plane is unchanged (docs/10, lines 14-17).
- Nothing goes over MCP (docs/04, line 9).
- Note, not a finding: §13.3 and §15.3 do not state the in-process serialization. Their text is not untrue.

## 5. The port and the series

- **E-RECOVER bears out §4 (form line 293) and §5 (lines 298-313).**
  - In `D:/wt-data/recov/port2-1201/pu-03-recover.log`, lines 5, 7 and 9 are the PASS lines of RUN-1, RECOVER and DISCARD.
  - That run was the first launch, with no warm-up.
- **The mutation failed where declared.**
  - Amendment 65 item 7 declares the Old and New in `handleRecovered` (the script at `pu-06-mutate.mjs`, lines 9-11 matches it). It expects exit 1, RUN-1 passing, and RECOVER failing at the read-back.
  - `pu-08-recover-mutation.log`: line 5 is RUN-1 PASS. Line 7 is RECOVER FAIL with the message that begins `the recovered workspace is not the filter and fill colour of the killed run` (verbatim, byte-copied from line 7). That is `frontends/shell/e2e/recover.mjs`, line 211.
  - `pu-08-rc.txt` gives rc=1. App.tsx is restored at line 1287.
- **The `recovery-discarded` line (Amendment 30 item 7) is where the form puts it.**
  - `pu-03-session-recover-1796140784.log`, line 5 is `1796140786639 info recovery-discarded kind=unsaved` (verbatim). It is the only `recovery-` or `recover-` line in the pu-03 and pu-08 session logs.
  - The RECOVER run's session (1796140770) holds none, as ADV-2026-11-27-46 item 3 rules.
  - It is written by the binding, only on `Ok` (`commands.rs`, lines 414-428), and it carries no name or path.
- **The four suites** (second-open, project, reopen, admission-remediation) are green at 8a6ab2d3. They are the only suites that open a project.
- **The greens at 2b18cdad stand for this head.**
  - The series report, line 7, gives 24 green (2 of them in its first part), 1 red (recover), and the instruments debug-session and residency-harness each exit 0.
  - Less the four re-run, 20 green suites and 2 instrument runs stand.
  - Each launches on a fresh, empty store. The kernel gate and the refusal logging cannot change their outcome. 8a6ab2d3 differs from ffef215f by one SKP-V0 comment line.
  - conditions, conditions-baseline and colour-refill are not in the series, under ADV-2026-11-30-25 item 5 (series report, lines 63-64).

## 6. The order (F2; Amendment 64 item 3)

- The order is "the folder names, then this run's names". It rests on the second pass's narrow read, section 2.
- At the head it is still in the code:
  - in `dedupe`: `hex_folders` at line 454, then `held_names` at line 457;
  - in `twin_check`: line 744, then line 745.
- Nothing since ffef215f changes what it rests on. 8a6ab2d3 is the F1 comment alone (Amendment 66 item 2), and recovery.rs is unchanged since then.
- No test proves the order. That is ADV-2026-12-01-19 item 2's ruling.

## 7. The posture (ADV-2026-11-29-06)

**(a) docs/09, for the piece and for the corrections, as one sentence:**
docs/09 changes nothing: the piece and its corrections add no network access, grant, listening socket or credential path (none in `kernel/src/recovery.rs`, `kernel/src/session_history.rs` or `frontends/shell/src/project/RecoveryOffer.tsx`), read and remove only inside this user's session store, and leave each listing, Recover and Discard attributable as a Console class-A row (`frontends/shell/src/console/surfaceRegistry.ts`, lines 94-96), with a Discard also leaving one `recovery-discarded` session-log line and a refusal its refused line, and what would refute this is a reading of docs/09, line 5 on which a successful Recover must leave more than its Console row, which ADV-2026-12-01-19 item 6 places at the merge check.

**(b) ADR-019 and ADR-020: changes nothing.** This holds for the piece and for the corrections. There is no ticket, origin or data-plane change.

**(c) What the page may call:**
- **The piece: changes.** It adds `list_recoverable`, `recover_session` and `discard_recoverable` to the handler list (`lib.rs`, lines 635-637). The human accepted these in ADV-2026-11-27-39 (approved 2026-11-28, restated 2026-11-29).
- **The corrections: change nothing.**
- **ADV-2026-11-27-39 item 3's condition, stated outright:**
  - no network access and no listening socket;
  - no change to how the data plane admits a consumer;
  - no file under `capabilities/`: `frontends/shell/src-tauri/capabilities/default.json` is byte-identical to main's;
  - no dependency: `kernel/Cargo.toml` and `frontends/shell/src-tauri/Cargo.toml` are byte-identical to main's.

## 8. Findings

**DOC-1 (Documentation; must fix before the merge; no code; no re-gate).**
- **The defect.** Amendment 68 item 4 says "The 22 other suites stand". Two of the 22 are instruments (debug-session and residency-harness), which have exit codes, not pass or fail. So the standing greens are 20 suites and 2 instrument runs (series report at 2b18cdad, line 7).
- **Whose words.** ADV-2026-12-01-19 item 4's "22 others" is ruled text, and I propose no words for it. The word "suites" is the custodian's.
- **The fix.** The form is append-only (round 15 (f)), so the fix goes in the closing amendment, not as an Old/New edit. The closing amendment cites the greens that stand as: `20 suites green and the instruments debug-session and residency-harness at exit 0, at 2b18cdad (the series report, line 7)`.

**Notes (not findings):**
- The cancel window at the kernel gate is already recorded (`page.rs`, lines 414-416).
- §13.3 and §15.3 do not state the in-process serialization.
- I did not run git. "Byte-identical" in §7 means a whole-file read of both trees. The worktree was read while another agent's mutation was in it, and every cite is from the re-read after it was restored.

No ADR skeleton is needed. No decision is missing.

Files relevant to this report:
- D:/wt/recov/kernel/src/recovery.rs
- D:/wt/recov/frontends/shell/src-tauri/src/commands.rs
- D:/wt/recov/frontends/shell/src-tauri/src/page.rs
- D:/wt/recov/protocol/skp/SKP-V0.md
- D:/wt/recov/frontends/shell/e2e/recover.mjs
- D:/wt-data/recov/port2-1201/pu-03-recover.log
- D:/wt-data/recov/port2-1201/pu-08-recover-mutation.log
- D:/wt-data/recov/port2-1201/pu-03-session-recover-1796140784.log
- D:/wt/read-1201n/governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md
