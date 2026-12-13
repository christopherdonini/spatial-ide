# B2 piece 1c step 3, the recovery offer: what Part 2 holds by the form as it stands (the custodian's message for Part 2)

*The custodian's, for the advisor, under ADV-2026-12-05-41 item 4, ADV-2026-12-05-51 item 6, ADV-2026-12-06-25 item 6 and ADV-2026-12-06-27 item 12. "The form" is `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`, cited by amendment and item. Fenced or quoted texts are byte-copied by script and marked verbatim; everything else is the custodian's paraphrase. No worker goes to Part 2 before the advisor has read this against the form.*

## 1. The base

- **The round's head** is 3989179e03b4406460f4de1bf0fc33467f19ca7e on `cut/b2-piece-1c-step-3-recovery-offer` (PR 370). After Amendment 77's 2088f08a, the round has three commits: 75347111 (S-16, red first), 377173e7 (the fix) and 3989179e (D-2, under ADV-2026-12-06-43 item 7).
- **The gates:** both narrow gates gave PASS WITH NOTES, at gate-log rows 1032 and 1033. The reports are `state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-78-narrow-gate-architect.md` and `state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-78-narrow-gate-reviewer.md`. D-2's worker report is `state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-78-words-only-commit-worker-report.md`.
- **CI at 3989179e**, read by gh before this message: every check reported on the head passed. The 3 checks: `Ported notices`, `ported-notices`: success, run 47646145255; `Product CI — shell`, `typecheck · build · vitest · cargo test`: success, run 47646145412; `Product CI — shell`, `tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)`: success, run 47646145412.
- **What Part 2 is built on.** By Amendment 74 item 11, step 5, and Amendment 78 item 6, Part 2 is built on that head. Read with Amendment 10 item 5, "a correction to Part 1 after its gate", 3989179e is the last Part 1 head in Part 2's line, so Part 2's gates read from 3989179e up to H2.
- **Part 2's place** (ADV-2026-12-05-41 item 5):
  - PR 363's head 4e422392 and PR 364's head d1298e65 are each a merge of main at 4c949646.
  - PR 396, the draft for `release/v0.2`, is merged (merged at 2026-12-06T08:38:37Z by gh).
  - The piece takes main in at its turn, not before.

## 2. Amendment 10's list, with the later items owed at Part 2

1. **Amendment 10 item 3**, in paraphrase:
   - **The rules:** the clear at an open, with a record folder holding no `history.jsonl` (C-11); the clear's conditions and order; the Discard-only case; the §2.4 addition; and the twin search, with N-20's probe. The twin search is called from `recover_session` step 4a, from `discard_recoverable` step 3a and from the clear. `MAX_DEDUPE_RECORDS` takes its third use.
   - **Six files:** `kernel/src/recovery.rs`, `kernel/tests/recovery.rs`, `protocol/skp/SKP-V0.md`, `KNOWN-LIMITATIONS.md`, `frontends/shell/MANUAL-WALKTHROUGH.md` and the ADR-036 file. Any other file needs an amendment before its code.
   - **Wire, seams and shell:** no wire addition, no `pub` item and no shell surface.
   - **Tests:** K-C9 changed; K-C28 to K-C35, K-C39 and K-C40 added; K-C36's and K-C41's mutations observed again at H2, with any other Part 1 row whose mutated line Part 2 changes.
2. **Amendment 10 item 4**, in paraphrase:
   - K-C9, K-C30, K-C31, K-C32, K-C33 and K-C39 are committed and run red on the base before Part 2's code.
   - K-C28, K-C29, K-C34, K-C35 and K-C40 each rest on their mutation alone, observed at H2.
   - K-C34's red on macOS and Linux is owed, and named so in Part 2's closing record.
3. **Amendment 10 items 5 and 6:** H2 with every suite of §9 green, one pull request and one merge, and the ceilings table. Amendment 21 item 2 gives the figures: Part 2 at most 860 lines; the whole at most 6,060; at most 50 files in the union. Under ADV-2026-11-23-38 items 1 and 2, the whole's cap is read at the merge check and the part figures are budgets.
4. **Amendment 12 items 3 and 4:** §8 items 13 and 15 are read on Part 2's diff, and Part 2 rewrites about 25 to 50 of Part 1's lines.
5. **Amendment 13 items 2 to 5, with Amendment 16 items 1 to 5:**
   - K-C34's row carries mutation (2). If (2) does not fail on Windows at H2, ADV-2026-11-23-38 item 6 governs.
   - The ADR-036 note lands byte for byte, and the gates check each clause against the code.
   - KNOWN-LIMITATIONS items 43, 70 and the new item land in Part 2.
6. **Amendment 21 item 6:** Part 2's gates say what the user is told after a refusal that follows an `opened` reply. If the changes the user asked to recover are cleared at the app's normal end with no word to the user, that comes to the advisor before Part 2's words are committed.
7. **Amendment 25 item 5:** no second target for this piece while D: is short. The build uses the piece's own target on D:.
8. **Amendment 30 item 8:** ADV-2026-11-28-17 item 8 is owed at Part 2's words. That is the advisor's sentence that a refused list shows no offer and says nothing, and that the session log has a line. It also asks whether J's fact needs a sentence. J's node, `shell-failure-that-is-not-a-typed-refusal`, is proposed, not done.
9. **Amendment 73 items 1 to 3:** the one merge comes after both parts' gates, at H2.
10. **Amendment 74 items 9 and 10:**
    - The six form texts, OP-R4 among them, are read as about a start (class 2); none is edited.
    - The new item's two bullets, the walkthrough rows, F1 and the note on D1: see section 3.
11. **Amendment 78 item 6:** Part 2 waits until the round closes. It is closed, as section 1 says.

## 3. The words owed at Part 2, as drafts (ADV-2026-12-05-41 item 4, its last bullet)

1. **Item 43:** ADV-2026-11-23-39 item 3, as ruled. `<N>` is the new item's number.
2. **Item 70:** ADV-2026-11-23-39 item 4's fence, whole, as ruled.
3. **The new item:** ADV-2026-11-23-39 item 5's fence, as ruled, with the two bullets that ADV-2026-12-06-25 item 6 names marked. The custodian drafts no words for them.
   - **Marked 1,** its second bullet, on data that cannot be found (verbatim):
     ```
         - A session whose data cannot be found or read can only be discarded, and no re-link is offered.
     ```
   - **Marked 2,** its third bullet, on a Recover refused after a change (verbatim):
     ```
         - A project's offered changes can be recovered only right after the project is opened, before any change is made. After a change, Recover is refused and says so, and the offer comes again when the project is next opened.
     ```
4. **Its number** (by script):
   - At 3989179e, KNOWN-LIMITATIONS holds items 70 to 75 and 77 to 79, and not 76.
   - Main holds 70 to 75 and 85, and not 76 to 84.
   - Amendment 10 item 3 names item 76. Amendment 13 item 5 says "the next free number at Part 2's base" (verbatim).
5. **ADV-2026-11-28-17 item 8:** the advisor's sentence and J's (section 2, item 8).
6. **The walkthrough's operator Part:** OP-R1 to OP-R5 and OP6, with one blank log (Amendment 10 item 3; Amendment 4 item 10).
   - A row that shows a Recover refused as not for this open takes R-S10's words as ADV-2026-12-06-25 item 3 gives them (ADV-2026-12-06-27 item 12).
   - The worker drafts the rows in Part 2, and they come to the advisor before they are committed.
7. **The ADR-036 note:** ADV-2026-11-23-38 item 8's fence, byte for byte, with `<date>` the date of the commit that lands it.
8. **F1's words:** Amendment 74 item 2's L12 and L13. These are class 2 readings of Amendment 4 item 5's `discard_recoverable` text and of §2.3's bullet: at a Discard, the listing's conditions are not re-checked (SKP-V0 §15.3). Part 2's twin search is called from `discard_recoverable` step 3a, the step L12's New text names.
9. **The note on D1:** Amendment 74 item 2's L9 (SKP-V0 §14.3, step (3)) and L10 (§2.3's `recover_session` bullet).
   - Recover judges a record as a start's list does. So a project's record with no step after its last `saved-here` mark, which a list at an open leaves out, is not refused.
   - Part 2 rewrites the open's judgement with the clear, and keeps §14.3's D1 words true (Amendment 74 item 10).

## 4. What the custodian asks

1. **Read this against the form** before Part 2's worker is dispatched (ADV-2026-12-05-41 item 4).
2. **The two marked bullets' words, and ADV-2026-11-28-17 item 8's sentence with J's:** these are needed before Part 2's words land, not before its code.
3. **The new item's number:** section 3, item 4.
4. **The whole's figure at Part 2's base, and Part 2's room under it.**
   - Part 1 was 5,497 lines over 46 files at 8a6ab2d3 (Amendment 74 item 6).
   - The round added about +142 by that item's estimate, and Amendment 78's change added +38 by the reviewer's count. D-2 replaces one line.
   - Part 2's budget is 860. Amendment 21 item 2's whole is 6,060, as ADV-2026-12-01-18 item 2 and the round's class 9 move it.
   - The worker counts the whole at its first step, by the round's count script. A count that would pass a figure comes to the advisor before the code (ADV-2026-11-23-38 item 1).
5. **Way 1 and the twin search.** Amendment 58 items 5 to 7 (way 1) are written for a start's dedupe and for Recover's twin check: there, this run's names are read after the `<hex>` names, and a project's record this run holds is no candidate. The twin search that Part 2 adds is not named there. The form does not say whether a record this run holds is read the same way in it.
6. **The first step proposed:**
   - One worker (worker-high) on 3989179e.
   - Amendment 10 item 4's six rows, committed and run red at a named commit; then the code and the five rows that rest on their mutations.
   - The words wait for items 2 and 3 above.
   - Both of Part 2's build gates read 3989179e to H2.
