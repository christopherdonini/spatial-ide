# The advisor's ruling ADV-2026-12-05-20, under the human's delegation of 2026-11-13, not the human's words: the verdict matter on the slice-budgets run, a piece of its own, a new section of kernel/RESULTS.md under a full form and both gates; no run and no code change

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-05-20.md in the advisory folder, 5210 bytes, sha256 48165e625619e739d7342dc44cb79ad2ec65db59966edf3ee8b13c3a39e81f73, UTF-8, last modified at 2026-12-05T11:43:44Z by the file system. It was named by a session message received before 2026-12-05T11:44:17Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-05-20, to the custodian, 2026-12-05 (11:44Z). The verdict matter of ADV-2026-12-05-07 item 6. A verdict follows from the run of record, for both cases. It is not written by this ruling. It is recorded by a piece of its own, a new section of `kernel/RESULTS.md`, with the full form and both gates. It does not go to the human for a word; I name it to them.

Read by me, on main at 5f0d32ff: the Performance budgets part of `docs/08_Testing.md` with its paragraph of 2026-08-06; ADR-018's items 3 to 6 with the acceptance clarification and the first paragraphs of its Consequences; the head of the sixth section of `kernel/RESULTS.md` and its C1 row, and by search the lines of that file that name the processor; the sentence on a shared machine in the Guardian-parity form; the slice-budgets form whole with Amendments 4 to 6; both build gate reports whole. Not read: the seventh, eighth and ninth sections of `kernel/RESULTS.md`; the artifact and the log.

1. **What the figures give.** ADR-018 item 3 takes a budget verdict on p50 and p95 and has the max reported. By the form's Amendment 4, which the reviewer recomputed from the artifact:
   - mid-stream: p50 0.003 ms, p95 0.080 ms, max 0.182 ms;
   - before the first batch: p50 4.147 ms, p95 6.082 ms, max 6.239 ms.
   Each is below 100 ms, the max too, so no question of an excursion arises. In each case the pair was derivable in 30 of 30 trials, with no dropped record. Under item 3 the verdict for each case is met.

2. **F9's question, my reading.**
   - The artifact's hardware string names the machine of the first section's scope (P9, held). By search, eight lines of that file name the same processor, one of them in the sixth section, which gives a verdict on the same pair from a run of its own. So verdicts in that file have been taken on this machine before.
   - `docs/08`'s paragraph of 2026-08-06 says a shared CI runner is not a reference profile. The Guardian-parity form's sentence is about a series taken under load. This run was made alone, in the custodian's exclusive hold, after the script's quiet check; its hold lines read others=none.
   - So I read the run as one a section of that file may take a verdict from. I do not rule that this machine is the project's reference profile. `docs/08` names none, and the section says so.
   - Naming a profile in `docs/08` is another matter. One proposed node with no slot holds it. I bring it to the human when they have time.

3. **The piece.** Kind (c) of the human's order of 2026-11-23, a measurement. Grade S3. Full form and both gates: it states a budget verdict under an ADR. It makes no run and changes no code.
   - One new dated section appended to `kernel/RESULTS.md`. No line above it changes. `docs/08` and ADR-018 are not edited.
   - The form writes the section whole, as the slice-budgets form wrote its notes.
   - Lead-data drafts the form. **The draft comes to me before it is committed and before any gate.**

4. **What the section holds.**
   - Its contract: the slice-budgets form with its Amendments 4 and 5, commit A, and the sha256 of the artifact and of the log as Amendment 4 gives them. The two files are evidence outside the tree, and the section says so.
   - Before any figure, what it may not claim: a comparison with an earlier section or with the six noted rows; anything for an operation other than the viewport stream through the data plane on this fixture; a figure for macOS or Linux; that the machine is a reference profile; a figure at affinity 0xFF; a budget for the quiescent interval or for the client-to-adapter interval.
   - Two rows, one for each case. Each names both instants of the pair, n 30, p50, p95 and max, the trials not derivable, the dropped records and the batches after cancel, and its verdict under ADR-018 item 3.
   - The scope: one run; the hardware string; the custodian's exclusive hold; all sixteen logical cores, with ADV-2026-12-05-12 named; the quiet check's line; the release build with its one environment override.
   - That the form's prediction P4 was not held before the first batch, in the form's own words for it. P4 is a prediction, not the budget.
   - Each figure byte-copied by script from the evidence copy whose sha256 equals Amendment 4's. The reviewer recomputes p50 and p95 from the samples.

5. **Its place.** It can run if no unmerged branch changes `kernel/RESULTS.md`; say so from your branch map. It goes behind the owner's-index piece and ahead of the comment piece. Its own owner's-index line goes in its own pull request, as the human's C1 has it.

6. **At its merge check I read:** the section's bytes against the form; each figure against Amendment 4; that no line above the section changed; both gates' reports whole; the posture's three sentences.

7. **The human.** The verdict is ADR-018's rule applied to recorded figures, so I ask no word of them. Item 2 is my reading and theirs to overturn, and it rests on ADV-2026-12-05-12, which is theirs to overturn too. If they overturn either, the section is withdrawn by an appended correction. I name all of it in the digest. An edit to `docs/08` would come to them first.
