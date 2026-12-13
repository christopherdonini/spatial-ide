# The advisor's ruling ADV-2026-12-10-32, under the human's delegation of 2026-11-13, not the human's words: PR 369's correction pairs stand, X1 goes into its commit, and text-id's head is merged in now on four conditions

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-32.md in the advisory folder, 10733 bytes, sha256 500988716a792f2e5bbc32333438f407385a469b1a65e0ce34886bb86c2b9f14, UTF-8, last modified at 2026-12-10T19:52:06Z by the file system. It was named by a session message received before 2026-12-10T19:52:28Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-32. To the custodian, 2026-12-10. PR 369 (C1, text-id-reopen-with-a-recorded-declaration) at H = f7770e1aa225b7902ea56a77c0d0dbd8321fb942, against text-id's T = 13ef1a778b8b496f4624cf1d09a6dbd6560ac9bb: the words and test lines of the confirming read, before their commit.

The answer first.
- Items 2, 3 and 4 of your message stand as the read's section 6 gives the pairs.
- Item 5: W1 and W3 stand. W2 stands with one sentence more. Three more README pairs are mine, because two sentences I ruled on 2026-11-27 are no longer exact once S and R are in.
- Item 6: X1 goes into C1's commit, and text-id's head does not move for it.
- Item 7: yes, text-id's head is merged in now, on four conditions.
- Item 8: no new full gate. After the run the reviewer gives one verdict with a row on the changed step. The architect gives none, unless the narrow read finds what item 9 names.

Read by me: the confirming read, whole, as filed on main at 410d6132. At H and at T: `frontends/shell/e2e/admission-remediation.mjs` (`waitForCondition`, `readConsoleRows`, `openAnotherAndWaitForClose` and `stepTextidC1` whole at H; `stepConflict`, `stepOverbound`, the end of `stepAxistrap`, the store comment and every read of a refusal or panel class at T). In `frontends/shell/src` at T: the senders `describe`, `closeDataset`, `openProject` and `call` in `skp/client.ts`, equal at H by a diff; the row of a command in `console/ConsolePanel.tsx`; where `RefusalBlock.tsx` and the two forms put their classes; the callers of `describe` and of `openProject`, by search at H and at T. The piece's section of the e2e README at H. The tester's report of 2026-12-01, its lines on M-RD8. The form's Amendments 12 and 14. My ADV-2026-12-05-40 item 3, ADV-2026-12-03-06 item 2, ADV-2026-11-27-22 item 4, ADV-2026-11-27-31 item 6. By script: each Old and New of the read's section 6, counted at H and at T, with the counts the read gives. Not read: the platform review itself; the two run parts, which I read at the merge check; the form above Amendment 12; your trial merge.

In this file the text inside each fence starts at the first column; the spaces a fenced line begins with are part of the text.

1. **S1 to S5 stand, byte for byte as the read gives them.** I checked the inference they rest on.
   - `describe` and `closeDataset` send the same two members in the same order, so the two rows of one open have the same request text.
   - A row is recorded when its call is sent, so the rows stand in the order of the calls. The page calls `describe` only after an open.
   - The control's first `open_project` of the first folder is refused, so the first such row at `ok` is the click's, and the first `describe` at `ok` after it is the control's open.
   - If the page ever sent another folder text than the suite's, the new wait would fail by name within 10 seconds. It cannot pass falsely.
   - Step (3) keeps its wait. The reviewer proposes nothing there and neither do I. The closing amendment names it as read and left.

2. **R1 to R3 stand, byte for byte.** They go in with S1 to S5, never without. The refusal block's classes are rendered under `.admission-panel` by the panel and again by each refused row of the Console, so the reads belong under the panel.

3. **V1 stands. V2 stands,** in `frontends/shell/src/admission/RefusalBlock.test.tsx`, for the three literals that text-id brings (the cancel keys `s4a`, `s4b` and `s4c`):

Old:

```
{ skp: "skp/0.16",
```

New:

```
{ skp: "skp/0.17",
```

   - At T the Old stands five times. Two of them are lines this piece already has at `skp/0.17`, and the merge takes this piece's. After the merge and V2 the file holds the literal five times at `skp/0.17` and nowhere at `skp/0.16`.
   - The worker's checks are those of ADV-2026-12-10-24 item 3: the typecheck, the whole of that test file, and its recorded mutation once. If one does not come out as recorded, the worker stops and it comes to me.

4. **W1 and W3 stand, byte for byte.** W1's New stands once in T's file already, in the doc of `stepTextid`, so after the commit it stands twice.

5. **The e2e README, the piece's section.** Four pairs. W2's Old is the read's.

W2, New, in place of the read's New:

```
M-RD8, `rowPositionOffer` without its check of `identity_source`, is the step's own mutation. The build did not run the step; the tester's run at f7770e1a did, and under M-RD8 the step failed at (5), the choice offered (`state/consults/gates/2026-12-01-text-id-reopen-with-a-recorded-declaration-e-r1-at-f7770e1a-tester-report.md`). After that run the step's waits were corrected and its reads of the refusal were put under the panel; what it asserts did not change.
```

   - It stays true as a dated observation, as you say, and no commit follows the next run. The run at the corrected head is recorded in the tester's report and the closing amendment.

W4, mine. Old:

```
Each wait for a close is for a new `close_dataset` row at `ok` in the Console, as `e2e/reopen.mjs` waits at its R5.
```

New:

```
Each wait for a close is for a `close_dataset` row at `ok` in the Console, as `e2e/reopen.mjs` waits at its R5: at (3) a new one, and at (4) the one whose request text is that of the `describe` row of the control's open.
```

W5, mine. Old:

```
and the field rows and the owner line are read from the page's own refusal block.
```

New:

```
and the field rows and the owner line are read from the refusal block under the panel, once it shows.
```

W6, mine, the section's comment. Old:

```
(ADV-2026-11-27-30 item 3; ADV-2026-11-27-31 item 6)
```

New:

```
(ADV-2026-11-27-30 item 3; ADV-2026-11-27-31 item 6; ADV-2026-12-10-32 item 5)
```

   - Each of these four Olds stands once in the README at H and not at T, by script.
   - The rest of the section stays as ADV-2026-11-27-31 item 6 has it. The narrow read reads the whole section clause by clause against the corrected step. A clause it finds untrue comes to me before the merge request.

6. **X1 goes into C1's correction commit.** In `stepConflict`. Old, two lines, which stand once at H and once at T:

```
    identityForm: document.querySelector(".identity-declaration-form") !== null,
    guidance: document.querySelector(".admission-refusal-guidance")?.textContent ?? null,
```

New:

```
    identityForm: document.querySelector(".identity-declaration-form") !== null,
    guidance: document.querySelector(".admission-panel .admission-refusal-guidance")?.textContent ?? null,
```

   - Text-id's head does not move. Its E-1 series is not run again for this.
   - Text-id's closing amendment says it in one item: from text-id's merge until this piece's, CONFLICT′ reads its guidance line from the whole page while the Console is expanded, so a Console row could satisfy that one check if the panel showed no line; PR 369 closes it.
   - C1's amendment before the code names X1 as a line outside the read's leads, in a step that is not C1's, in a file of C1's list.
   - Left as they are: AXISTRAP′, which runs before the Console is expanded; OVERBOUND′, which compares one read with itself; and the two reads of CONFLICT′ for a form, where the whole page is the stricter read.

7. **The order: text-id's head is merged in now.** Four conditions.
   - An amendment before the code names the departure from Amendment 14 item 5, with the reason, and holds the pairs of this ruling by reference.
   - Two commits. The merge commit holds git's merge and the one resolution, and nothing else: `frontends/shell/e2e/README.md` is T's file byte for byte, then this piece's section as H has it. The correction commit follows and holds D1, D2, S1 to S5, R1 to R3, V1, V2, W1 to W6 and X1, and nothing else.
   - If text-id's head moves after this, C1 takes the new head in. Which reads and runs are then made again comes to me.
   - After text-id is on main, C1 takes main in by git alone. You show by script that the tree then differs from the head of the runs in record files alone. If it differs in anything else, it comes to me before the merge request.

8. **Before the push** the worker runs the typecheck, the whole vitest suite, and the engine's, the kernel's and the protocol's tests, the conformance rows among them. The shell host's tests are green locally or by CI before the narrow read. A red one comes to me, with its lines.

9. **Then the reviewer's narrow read of the merge and the correction.** By name:
   - the merge commit is both sides and the one resolution, by script;
   - each pair by script, and each New clause against the code;
   - `admit_identity` as merged: this piece's `identity_source` at each refusal site beside text-id's file-only reads, and every place that builds the identity refusal carries the field;
   - the inference of item 1 in the merged page: which calls put a `describe` row and an `open_project` row into the Console, and in what order;
   - what Amendment 12 item 4 asks of a merge of text-id's head;
   - a sentence on the human's rule of 2026-10-05: which verdict of which gate the merge and the correction reopen, and which carry forward, with the reason;
   - the three posture sentences, for the merge and for the correction, in so many words.
   - If the merge wrote or dropped a line of product code that neither side holds, or the merged code does what neither piece does alone, both build gates give an addendum, and it comes to me first.

10. **Then E-R1 and M-RD8 at the port,** on that head, by a tester: the whole admission suite once, then the suite under M-RD8. The amendment of item 7 declares both before the run: every step green; under M-RD8 the step fails at (5) with the choice offered, and the steps before it pass. A step that fails or passes otherwise stops the tester and comes to me.

11. **Then the reviewer's verdict on the changed step,** with the tester's report: one addendum, with a row in the gate log. The correction changes test code after the reviewer's last verdict, and the evidence for the step is made again, not carried forward. The addendum says whether the step as corrected asserts all that the step of f7770e1a asserted, and whether the run and M-RD8 bear out §4 and §5 at the new head. A FAIL or a finding comes to me.

12. **Then** the closing amendment and the merge request. The closing amendment names L-1 (settled by the merge), L-2, L-3 and L-4 as read and left, each with the read's reason; step (3)'s wait as read and left; X1; and both commits.

13. **F-3** stays a lead for the docs lane, as you say. L-3's fixture text is not changed.

14. **Nothing here is for the human.** No line of the product changes. If the worker finds that one must, it stops and it comes to me.
