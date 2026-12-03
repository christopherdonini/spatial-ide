*Filed by the custodian: the hand-back of the architect's build gate of the node `text-id-reopen-with-a-recorded-declaration`, its run part (the form `governance/forms/frontends/TEXT-ID-REOPEN-WITH-A-RECORDED-DECLARATION-PREREGISTRATION.md`, Amendments 9 to 11), at f7770e1aa225b7902ea56a77c0d0dbd8321fb942, read in D:/wt/c1rd with main's records at 9325af21 in D:/wt/read-1203a. Its read part is `state/consults/gates/2026-11-27-text-id-reopen-with-a-recorded-declaration-build-gate-architect-read-part.md`, with no verdict. The architect (claude-opus-5-5) was dispatched as logged at 2026-12-03T05:57:10Z, and its report was received before 2026-12-03T06:03:36Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T05:57:06Z to 2026-12-03T06:02:44Z, 70 on claude-opus-5-5; its calls: Grep 36, Read 42, Glob 10, SubagentHandback 1. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 14775 bytes, sha256 5c9360e098a4e19fdc8a078406ccfa598994465cd79ea4b717d8bfa6db358f81. Its words are the architect's.*

---

RUN PART: C1 at f7770e1a (architect): PASS WITH NOTES; correction settles; run bears out; merge changes nothing; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 2; cut/text-id-reopen-with-a-recorded-declaration @ f7770e1aa225b7902ea56a77c0d0dbd8321fb942

*Everything below is paraphrase unless it is marked verbatim. Rulings are cited by id and item. I read the code at f7770e1a in D:/wt/c1rd, the records at main 9325af2114f0f335522e18400acf33e44c2368d2 in D:/wt/read-1203a, and the logs in D:/wt-data/c1rd/er1-1201. I have no shell, so the diff ranges are the ones Amendments 9 and 10 and the two worker reports give, and I checked each changed place by reading the head. No file I read showed a mutation: `AdmissionPanel.tsx`, line 229, holds the `identity_source` check.*

**Verdict (docs/AUTONOMY §22 mapping):** Correctness: closed. Evidence: closed. Documentation: two must-fix items (D1 and D2), test text only, in the worker's words, with no re-gate. No block.

## 1. The correction and the merge

**The merge's own lines** (text-id's b7a3dae6 brought in at b018f914). `frontends/shell/e2e/admission-remediation.mjs` gains:
- `CLOSE_ROW_TIMEOUT_MS` at line 202 (code);
- `readConsoleRows` at lines 204-221 (code with its doc);
- `openAnotherAndWaitForClose` at lines 223-263 (code with its doc);
- `TEXTID'` (d)'s doc at lines 634-636 and its pass note at line 718 (comment and note);
- its call at lines 694-695 (code).

`frontends/shell/e2e/README.md` gains clause (d) of the "Row-position spec" section (docs). This is what ADV-2026-11-27-31 item 2 assigns:
- the signal is a new `close_dataset` row at `ok` whose request was not read before the open (lines 242-246, the same as `e2e/reopen.mjs`, lines 171-177);
- the bound fails the step by name (lines 248-252);
- nothing is retried.

**The correction** (b018f914..f7770e1a, four files):
- **Step (3)** begins with the wait, then runs the control as written. This is ADV-2026-11-27-31 item 3. Lines 787-788 are a comment and code.
- **Step (4)** calls the same function after its open, then removes the first folder. This is item 3 and item 4 (F2). Lines 797-799 are a comment and code. The inline `openPath` and its `admitted` check are replaced by the function's own identical check, at line 244.
- **The step's doc comment** follows the acts (lines 722-733, comment). Its pass note is at line 814 (code; a note, not an assertion).
- **Step (5) and M-RD8** are unchanged (lines 801-813). No assertion is removed or loosened.
- **The e2e README section** is item 6's text, whole, at lines 965-977 (docs). By my reading it matches the ruling's fence, including its comment line and the paragraph at line 973.
- **S-R2's comment** is item 5's span and new line, at `frontends/shell/src/skp/__tests__/fixtures.test.ts`, lines 528 and 530 (test comments).
- **F4's pair** is at `protocol/skp/tests/conformance/README.md`, lines 102-104 (docs).

No product line changed in either range.

**Each earlier finding:**
- **F1 and C-1: settled.** See lines 788-790. At the port the control answered `engine.identity_unusable`, not `skp.project_open_elsewhere` (`er-37-admission-ER1b.log`, line 16).
- **F2: settled** by ADV-2026-11-27-31 item 4, at line 798.
- **F3: sent elsewhere** by ADV-2026-11-27-31 item 2, to text-id's branch. It was corrected at b7a3dae6 and is in this head through the merge (lines 694-695). It was green in this run (`er-37`, line 15). Text-id's later commits are its own gates' work.
- **F4: settled** (Amendment 7 item 3).
- **F5 and E-1: settled** by ADV-2026-11-27-31 item 5 (the comment at lines 528-530) and by E-R1 (3), which now shows the real `file:id` shape through the app. The fixture's message is sent to the custodian's daily batch as a proposed node, by the same item.
- **C-2: settled.** The README section was replaced whole (item 6). Its clause (3) is true at the code and was borne out at the port.
- **The `e2e-test-surface.ts` caller lines: sent elsewhere** by ADV-2026-11-27-31 item 9 and ADV-2026-11-27-32, to B (text-id's form, Amendment 19).

## 2. §9 and §10 at f7770e1a

**§9, item by item.** Every answer of my read part stands. The product lines are unchanged since 97019e91.
1. **Code before the form and the rulings:** untrue, by the record. Amendment 9 says it was written before the correction's code. I did not re-check the order by git.
2. **A path outside §7:** untrue. The correction's four files and the merge's two are each named in §7's scope (form, lines 223-224).
3. **The offer beside a value other than `file:id`, or an absent one:** untrue (`AdmissionPanel.tsx`, line 229). It is now also observed through the app (E-R1 (5); M-RD8).
4. **An engine message, R-ENG, S-8 or S-1 to S-6c changed:** untrue. No product file changed, and `engine/src/error.rs`, line 388 changes only the destructure.
5. **The field valued outside `as_envelope_value`, or composed in the kernel:** untrue. It is valued at `engine/src/dataset.rs`, lines 2081, 2103, 2165 and 2178, and `engine/src/identity.rs`, line 391. The kernel passes it through at `kernel/src/skp.rs`, lines 2252 and 2264.
6. **A request member, the data plane, or a wire change outside the entry:** untrue. Nothing in it moved.
7. **A byte of what a project records:** untrue. The step writes only to a scratch copy (lines 783-785).
8. **An ADR-016 edit:** untrue. `docs/` is untouched.
9. **A claim that a test was written before its code:** none, in Amendments 9 to 11, the correction worker's report or the tester's report.

**§10's seams, each against its actual interface:**
- **Engine to kernel:** the destructure at `skp.rs`, line 2252 matches the variant field at `error.rs`, line 175. Stands.
- **Kernel to wire:** the pair at `skp.rs`, line 2264, and W-R1. Stands.
- **Wire to shell:** `fieldValue` at `AdmissionPanel.tsx`, line 229. The step reads the real refusal block's classes (`RefusalBlock.tsx`, lines 33, 36 and 45) and the real button `.admission-row-position-choose`. It is now proven through the real app in both halves: `file:id` is offered at (3), and `mapped:id` gets no button at (5). M-RD8 turns it red.
- **Kernel project to engine:** K-R1 (i). P2's recorded declaration now also reaches the engine through the app at (5).
- **A new seam from the merge:** C1's step calls text-id's `openAnotherAndWaitForClose(page, stepId, path)` (line 232) at lines 788 and 798, with its real signature. The Console selectors it uses exist (`ConsolePanel.tsx`, lines 75, 118, 147, 166 and 176). The run proves it. This is not an imagined interface.
- **The function's collapse of the Console** (lines 255-261) keeps C1's refusal reads on the admission panel. The Console renders its entries, and the refusal blocks inside them, only when expanded (`ConsolePanel.tsx`, line 87).

**Guarantees:**
- ADR-016 Amendment 3, Decision 1, is now closed in code and through the app.
- Decisions 2 and 6 are unchanged.
- ADR-016 §3 holds.
- docs/01: the field is an engine fact.

## 3. The run (`state/consults/gates/2026-12-01-...-e-r1-at-f7770e1a-tester-report.md`; logs er-21, er-37 and er-46)

**E-R1 bears out §4 and §5.** `er-37`, lines 9-22: 14 steps, 14 PASS. The `TEXTID-C1` line, step by step:
- **(1)** chosen and saved.
- **(3)** another file was opened and the close of (1)'s open was seen. Only then was the control's reopen refused with `identity_source` `file:id`, the choice offered and opened by a click. This is the wait as ADV-2026-11-27-31 item 3 rules it (line 788).
- **(4)** another file was opened and the close of the control's open was seen, before the removal (lines 798-799), as item 4 rules it.
- **(5)** P2 was refused as `engine.identity_unusable` with `mapped:id`, R-ENG beside it and no choice.

§5's prediction "S-1 at E-1 (d)" holds at `er-37`, line 15. It rests on `choose("(d)")` (line 699), a check that can fail: M-25 failed text-id's step at the choice not offered, by text-id's form, Amendment 21. ADV-2026-11-27-30 item 2's condition and ADV-2026-11-27-31 items 7 and 8 are met: the port shows what row AH8 and the KNOWN-LIMITATIONS reading rest on, so nothing returns to the advisor.

**M-RD8 fails where it should.** `er-46`, line 16: `TEXTID-C1` FAIL at (5), on the line the step's comment (line 733) and the form's §4 name. That throw (line 813) comes after the checks of column, `identity_source` and owner, so those passed under the mutation. The other 13 steps passed. `er-44-mrd8.diff` is exactly one line, at `AdmissionPanel.tsx`, line 229.

**The warm-up and the departures change nothing:**
- The first start ended at the attach wait with no step line (`er-21`, line 7).
- The warm start only built and closed the app (`er-29`).
- Both counted runs launched their own app (`er-37` and `er-46`, line 42) at HEAD f7770e1a, with a clean tree (`er-01`).
- The early hand-back, the loop waits and the warm start's ignored LOCALAPPDATA touch no step: each step uses fresh scratch folders.

**Named, not blocking (N1, a harness timing case):** the wait matches *any* new close row. At (4), the close of (3)'s `no-id-column` handle is fired in the same commit that shows the control's S-3, which is the moment `choose("(3)")` returns. If that row were not yet in the Console when `known` is read (lines 233-242), the wait could match it rather than the control's close. Step (5) would then fail by name as `skp.project_open_elsewhere`; it can never pass falsely. The window is one effect tick, inside one request round trip, and the README's "any timing" exclusion covers it. Nothing is owed.

## 4. The merge

**The merge changes nothing that the run shows for this head:**
- It brought only e2e harness code and one README clause.
- The run exercised all of it: `TEXTID'` (d), and `TEXTID-C1` (3) and (4).
- It leaves the window at `TEXTID'` (c)'s admitted open when C1 starts, as before.

Text-id's later run-part finding (the (a) and (d) checks for no candidate and no form, made in the refused state) concerns checks this piece neither claims nor relies on. C1's README excludes "that no form shows" from what it proves.

**What a later merge of text-id's head must be read for.** By text-id's own records it now runs to at least aac98c7a, through 00159bd8, 8acd4015 and 4fa563aa, and may take main in before it lands. A merge of that head, as it reaches main, is read for the following:
- its own lines, counted out by ranges under §7;
- any change to `openAnotherAndWaitForClose`, `readConsoleRows`, `CLOSE_ROW_TIMEOUT_MS`, `waitForCondition`, `withTimeout`, the `FIXTURE_*` paths, `ROW_POSITION_LABEL`, `SET_ASIDE_CHOICE_LINE` or `ENGINE_REFUSAL_NOTICE`, all of which C1's step executes;
- any change to what `TEXTID'` leaves in the window, and to the step order at lines 1213-1216;
- §5 invalidator (iv): `rowPositionOffer`, `error_of` and `admit_identity`;
- any new `IdentityUnusable` construction site or `engine.identity_unusable` producer, against §9 item 5;
- any other taker of `skp/0.17` or of SKP-V0 §8's next entry;
- conflicts in `admission-remediation.mjs` and `e2e/README.md`.

If any line E-R1 executes, or any product file it crosses, changes, E-R1 runs again at the port. Otherwise this run stands, by a narrow read.

## 5. The posture (ADV-2026-11-29-06)

**(a) docs/09.** For docs/09 the piece changes nothing. It adds one string field, `identity_source` (`file:id` or `mapped:<column>`, where the column is a name the refusal's `column` field already carries), to the control-plane refusal `engine.identity_unusable`, and one shell check of it. It touches no grant, network access, attribution or log, credential, listening socket, predicate admission or telemetry that docs/09 covers. The correction and the merge since my read part change only an e2e suite, two READMEs and a test comment, and change nothing either. It rests on docs/09, lines 1-63, and on the numstat in the correction worker's report, lines 57-95.
- **Since the read part:** changes nothing.

**(b) ADR-019 and ADR-020: changes nothing.** No `protocol/data-plane/` path and no ticket or origin code is in the numstat (the correction worker's report, lines 57-95). The merge's and the correction's files are the e2e suite, two READMEs and a test comment.
- **Since the read part:** changes nothing.

**(c) What the page is allowed to call: changes nothing.** No `src-tauri/` or `capabilities/` path is in the numstat, and `frontends/shell/src/e2e-test-surface.ts` is untouched. The step and the function call only existing hooks (lines 243, 774, 789 and 802).
- **Since the read part:** changes nothing.

## 6. Findings

**D1 — Documentation; test text, not product code. Must be fixed before the merge.** The pass note says P2 is "the same folder". The code writes P2 to a second folder, `second`, a copy (lines 772, 784-785). These are the worker's words, so the worker applies the pair with no re-gate, and the PR body lists it. It can ride with the later merge of text-id's head.
- File: `frontends/shell/e2e/admission-remediation.mjs`, line 814.
- Old, verbatim, found once: `(5) P2, the same folder with its identity recorded as {"column":"id"}`
- New: `(5) P2, a copy of the saved folder with its identity recorded as {"column":"id"}`
- Clause check: "a copy" is the `cpSync(first, second)` at line 784. "Its identity recorded" is the line replacement at lines 783 and 785.

**D2 — Documentation; a test comment, not product code. Must be fixed before the merge.** The step has now run (Amendment 11), so "unrun" is stale. These are the worker's words, so the worker applies the pair with no re-gate, and the PR body lists it.
- File: `frontends/shell/e2e/admission-remediation.mjs`, line 723.
- Old, verbatim, found once: `The unrun step is the tester's at the port.`
- New: `The step is run by the tester, at the port, not by the build.`
- Clause check: the run is the tester's report filed under Amendment 11. Line 733 already says the build did not observe M-RD8.

No Architecture, Correctness or Evidence finding. No ADR change is proposed, and no decision is missing.

## Relevant paths
- D:/wt/c1rd/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/c1rd/frontends/shell/e2e/README.md
- D:/wt/c1rd/frontends/shell/src/skp/__tests__/fixtures.test.ts
- D:/wt/c1rd/protocol/skp/tests/conformance/README.md
- D:/wt/c1rd/frontends/shell/src/admission/AdmissionPanel.tsx
- D:/wt/c1rd/frontends/shell/src/console/ConsolePanel.tsx
- D:/wt-data/c1rd/er1-1201/er-37-admission-ER1b.log
- D:/wt-data/c1rd/er1-1201/er-46-admission-MRD8.log
- D:/wt-data/c1rd/er1-1201/er-44-mrd8.diff
- D:/wt/read-1203a/governance/forms/frontends/TEXT-ID-REOPEN-WITH-A-RECORDED-DECLARATION-PREREGISTRATION.md
- D:/wt/read-1203a/governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md
