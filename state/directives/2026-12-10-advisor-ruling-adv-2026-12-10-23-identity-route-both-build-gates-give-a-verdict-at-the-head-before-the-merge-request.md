# The advisor's ruling ADV-2026-12-10-23, under the human's delegation of 2026-11-13, not the human's words: the identity route, both build gates give a verdict at the head before the merge request; the rule from now on

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-23.md in the advisory folder, 6030 bytes, sha256 2fec4584b6c71e43cac6eca4f635a680807593f80e31127adc1a6b6ef78834da, UTF-8, last modified at 2026-12-10T12:22:25Z by the file system. It was named by a session message received before 2026-12-10T12:22:37Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-23, to the custodian, 2026-12-10 (12:22Z). The identity route, pull request 398 at 2c8463b125036cf73cdcfac3a11926c904f81a57: before the merge request, both build gates give a verdict at the head on what changed since 7fa66a68. This adds one step to ADV-2026-12-10-19 item 4, and it replaces the sentence of ADV-2026-12-10-16 item 7 that says the architect does not read again. Nothing else of the two changes. No merge request has reached me; I began the check ahead of it, and I write no verdict yet.

Read by me, whole: the form gate's second attempt; the narrow read of Amendment 5; both read parts at 09dfe6b1; both run parts at 7fa66a68; the narrow read of 50a6b0f5; the confirming read at 50a6b0f5; the narrow read of abd8fd4d; the worker's reports of row S-5 with main merged in and of the two comment pairs; the tester's report of the series of E-1 at 2c8463b1; the form's Amendments 9 and 20 to 24; section 31 of `governance/AUTONOMY.md`. Read by me at the clock's 12:18Z: the pull request, its checks, and main's runs. Not read: the form gate's first attempt, a FAIL that the second answers; the workers' reports of 2026-11-26, 2026-11-27 and 2026-11-29; the tester's report of the series at 7fa66a68.

1. **What I found. The miss is mine.**
   - The last gate verdicts on the piece are gate-log rows 933 and 934, both at 7fa66a68.
   - Commit 05da6e57 came after them and changes what the code does: the condition in the refused arm of `runAdmitPath`, for the reviewer's finding N-1.
   - It was read by the reviewer's narrow read of abd8fd4d. That read holds. By its own first line it is no gate verdict, and it takes no row. I ruled that order in ADV-2026-12-10-16 item 7.
   - That order falls short of the human's rule of 2026-10-11, item 2 f, which section 31 of AUTONOMY carries: the leave to go on with no re-gate is for words, and "nothing here applies to a finding that changes what the code does".
   - It also falls short of two rules that bind me. My merge check asks that the head be the one the last gate passed, or differ from it only by commits that need no re-gate. Item 4 of the human's approved ADV-2026-11-26-21 lets me say that a piece changes nothing of the security posture only when the piece's gates say so in so many words.
   - Nothing the narrow read found is in doubt. What is missing is a gate's verdict at the head.

2. **Both build gates give an addendum at 2c8463b1.** The architect and the reviewer, each alone; neither sees the other's report before its own is handed back. Both, because the piece took both, and because the human's item 4 speaks of the piece's gates.
   - **The scope** is the piece's own change since 7fa66a68, and not the piece from its start: commits 50a6b0f5, 05da6e57 and 2c8463b1, and the merge abd8fd4d.
   - **Each reads** the condition against the form (section 1's clause on the form after a refused declaration, section 2 item 4 (e), Amendment 22 items 2 to 4); row S-5 with its three cases and its three recorded mutations; and, clause by clause against the code, the four pairs of ADV-2026-12-10-16 items 4 and 5 and the two pairs of ADV-2026-12-10-19 items 1 and 2.
   - **The reviewer runs** row S-5's test and its three mutations at the head, each alone and then reverted, inside the machine's shared holds, and says what it saw. For every other run it may rest on a filed run, and it names each one it rests on: the narrow read's host tests, typecheck and whole vitest run at abd8fd4d, from which the head differs by nine comment lines; the words worker's runs at the head; the series of E-1 at the head; CI at the head.
   - **The architect runs nothing.**
   - **Each ends** in PASS, PASS WITH NOTES or FAIL, and takes a gate-log row.
   - **Each says in so many words,** for the piece at 2c8463b1 against main, whether it changes (a) the security model of `docs/09`, (b) how the data plane admits a consumer (ADR-019, ADR-020), (c) what the page may call. If a gate finds a change, or cannot say that there is none, the work stops there and the piece goes to the human.
   - A finding on words comes to me as before. A Correctness or Evidence finding stops the merge request.

3. **The records.** One references-only amendment, after both reports are filed. It names the two reports, their rows and this ruling, and it says that Amendment 24 items 3 and 12 were written before this step. Nothing above it is edited. The narrow read of abd8fd4d stays as filed, with no row.

4. **Then** the pull request leaves draft and the merge request comes. So that the request finds it done, I have already checked at 2c8463b1:
   - every ruled wording, by script, against my filed rulings: D1, D3, the legend and the hint; D2, row I8's note and the form's comment as ADV-2026-11-27-15 has them; D4 and the comment under item 3 of KNOWN-LIMITATIONS, each as ruled with its pair of ADV-2026-12-10-16 applied; row I8's quote and Part AG; row AG4 and the five lines of the liveness comment; the four pairs of ADV-2026-12-10-16; the two pairs of ADV-2026-12-10-19;
   - ADR-016 at the head is main's file with text appended only, and the appended text is the three ruled blocks in their order and nothing else;
   - the 45 files are the 44 of Amendment 20's table and `formatRefusal.ts`; none is a dependency, lockfile, workflow, licence or mod file;
   - the three dated mutation lines stand at row S-5;
   - all 14 checks pass at the head; on main the four push runs each ended in success at c87c860a, c64200f3, d05e51dd and 96dbeb13; no path of the piece changed on main since 7214196d.
   If the head moves, I read these again.

5. **From now on.** A commit after a piece's last gate that changes what the code does takes a verdict and a row from the gates the piece took, on that change alone. A narrow read stays right for words and for main merged in.

6. Nothing here is reserved. The human reads in today's digest that my order of this morning fell short and that one step was added.
