# Finding D's shell half: lead-data's changes from the draft, BASE against main, one open point and the files read

*Filed by the custodian, byte for byte below the rule: the sections of lead-data's message (agent accf09183b8d6feb9, handed back 2026-12-06T11:25:19Z) that follow its form text. The form is committed at `governance/forms/frontends/FINDING-D-SHELL-HALF-REFUSAL-GUIDANCE-TRUE-AT-AN-OPEN-PREREGISTRATION.md`. Records read on main at `a9660b48d9884c97fe662e3f3dae53e744cc350f`; code at `4e422392454b1c1129dddf8401797b3597d759d8` on PR 363's branch. The open point is lead-data's, for the advisor, not in force.*

---

## Changes from the filed draft

- **The summary block above the form, and the draft's marks:** removed. "This draft" now reads "this form" or "this form's drafter" throughout.
- **Header:**
  - The authority list is kept, with ADV-2026-12-06-42 and ADV-2026-12-06-39 item 7 added.
  - ADV-2026-12-06-35 item 8's "first held branch" is now read through ADV-2026-12-06-39 item 7.
  - "ADV-2026-12-06-37 is not on main" is replaced: it is now on main, as a draft that is not in force and not authority, and no word of it makes a clause untrue (ADV-2026-12-06-42 item 7).
  - "Drafted by" now names both checkouts, main for the records and 4e422392 for the code.
  - A Base bullet is added.
  - "§10 opens empty" is added.
- **§0:**
  - Item 1 is re-read at 4e422392. The render count is given (8, with 2 at an open), and PR 363's re-link is added to AdmissionPanel's routes.
  - In item 1, the architect's detail is no longer taken unread. It is byte-copied from `kernel/src/skp.rs` (`engine_error_of_pre_admission_signal`), and the engine's message from `engine/src/error.rs` (the `SourceChanged` arm).
  - Item 2 now records ADV-2026-12-06-42 item 1's answer. Both of its quotes were checked against their sources on main.
  - Item 5 (BASE against main) and item 6 (OP-1 to OP-8 with the advisor's answers) are new.
- **§1:**
  - "No 'try again' line is proposed (OP-3)" now cites ADV-2026-12-06-42 item 3.
  - "Left by this piece" gains the engine's own message at an open, quoting ADV-2026-12-06-42 item 7 verbatim and the engine's format text. It replaces the draft's "the engine's message and the pre-admission detail shown at an open".
  - "May not claim" now points to "Left by this piece", not to the kernel-half draft's OP-2.
- **§2a:** the heading says "verbatim at 4e422392 on PR 363's branch". The "untrue" reasons cite the kernel detail now read.
- **§2b:**
  - Item 2 notes that PR 363's re-link choice is unchanged.
  - Item 3 drops "OP-2 asks whether the Console is in scope" and cites ADV-2026-12-06-42 item 2.
- **§2d:** the Grep is at 4e422392, with the count of matching lines (3, all in item 75) and item 75's opening sentence byte-copied, in place of the draft's paraphrase.
- **§2e:**
  - The last row reads "Rule 4 kept as written", as D, citing ADV-2026-12-06-37 item 5. The draft had "(A or D)".
  - The "try again" clause cites ADV-2026-12-06-42 item 3.
  - The paragraph reading ADV-2026-12-06-37 against the form is new.
- **§5:**
  - P-2 names the base commit, and the e2e Grep is at 4e422392.
  - A Grep outside src and e2e, finding the walkthrough alone, is added.
  - N6 names `.canvas-session-ended`.
  - Invalidator 4 is rewritten for the fixed base: 8 case labels at 4e422392, a re-read on PR 363's branch at build time and at each merge-in, and a stop if the branch has moved in a quoted or changed place (ADV-2026-12-06-42 item 10).
- **§7:** the placeholder "`<final §21c figure>`" is replaced by "recorded in §10 by the closing amendment", because §7 is never edited.
- **§8:** item 8 cites ADV-2026-12-06-42 item 3.
- **§9:**
  - The reviewer gate reads at 4e422392 (ADV-2026-12-06-42 item 4).
  - The OP-6 sentence cites item 8.
  - Operator: no row (item 5); the human sees the block when AD2 is sat again.
  - Order: per item 10.
  - Class 5's examples (the Console or the coverage-lost code taken out) are dropped, since both are now ruled in scope. Class 9's example cites item 3.
  - The item 24 gap quotes the item's first sentence.
- **"The base branch":** this was a section after §10 and is now §9a, so that §10 stays last and appendable. The draft's "First" reasoning is replaced by the ruling's terms (ADV-2026-12-06-39 item 7, ADV-2026-12-06-42 items 4 and 10). The open-PR list by file is kept as the draft read it, with #363 marked as the base. A list of the lines the piece changes is added, for the merge-in reads.
- **The draft's "Open points" section:** removed from the end. Each point is written in, with its answer, at §0 item 6.

## BASE against main

Each place where 4e422392 differs from what the draft quoted or relied on:
- **`frontends/shell/src/admission/AdmissionPanel.tsx`:**
  - The refused render gains PR 363's re-link choice (`relinkOffer`, `RELINK_CHOICE`) after the block. It is offered only for an owner place of `REOPEN_LOCATOR_REFUSAL_NOTICE`, so never beside the two codes.
  - The quoted `RefusalBlock` render line is byte-identical. Only its position in the file moves.
  - The re-link adds a route into the refused state, an Open project run. §0 item 1 lists it, and no clause changes.
- **`frontends/shell/src/project/reopenNotices.ts`:** `REOPEN_LOCATOR_REFUSAL_NOTICE` is reworded. That is not one of the piece's files. `ENGINE_REFUSAL_NOTICE`, which S-2 asserts, is byte-identical.

The other places the form quotes are the same on both:
- `RefusalBlock.tsx` (lines 20 to 53 compared, identical);
- `formatRefusal.ts` (the 8 case labels, and both withheld texts);
- `ConsolePanel.tsx`'s class-a render;
- App's session-ended slot;
- the test names in `RefusalBlock.test.tsx`;
- `App.reopen.test.tsx` (13 `it(` on each, the same mocks, `refusedWith`, `reopen`, and T-11);
- the KNOWN-LIMITATIONS `online-only` count (3 on each).

## Open points

1. **(advisor, not blocking):** invalidator 4's second bullet stops the worker if PR 363's branch has moved past 4e422392 in a place this form quotes or changes. This is lead-data's reading of ADV-2026-12-06-42 item 4 (the form gates read the files at that commit) taken with item 10 (the code on PR 363's branch "as it then stands"). The advisor confirms or strikes it before the form gates.

## Files read

**MAIN (`D:/wt/read-1206ae`, at the commit that files ADV-2026-12-06-39 to -42):**
- `engine/README.md` and `kernel/README.md`: the Owner's index sections.
- `state/drafts/2026-12-06-finding-d-shell-half-refusal-guidance-true-at-an-open-full-form-lead-data-draft.md`: whole.
- `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-42-...`: whole.
- `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-39-...`: whole (item 7 used).
- `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-37-...`: whole.
- `docs/PREREGISTRATION-TEMPLATE.md`: whole.
- `.claude/agents/architect.md`: whole.
- `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-...`: a Grep (count) for the §0 item 2 quote.
- `state/consults/2026-12-06-finding-d-the-three-ways-read-again-with-the-labs-leads-architect.md`: a Grep (count) for the §0 item 2 quote.
- Glob: the existence of the ADV-35 and ADV-09 rulings, the architect's consult and the kernel-half draft.
- For the BASE comparison:
  - `frontends/shell/src/admission/RefusalBlock.tsx`: lines 20 to 53, and a Grep;
  - `formatRefusal.ts`: a Grep for the cases;
  - `RefusalBlock.test.tsx`: a Grep for test names;
  - `AdmissionPanel.tsx`: a Grep, and lines 543 to 550;
  - `<RefusalBlock` in `frontends/shell/src`: a Grep;
  - `App.reopen.test.tsx`: Greps;
  - `project/reopenNotices.ts` and `project/openProject.ts`: Greps;
  - `KNOWN-LIMITATIONS.md`: Greps.

**BASE (`D:/wt/relink`, at 4e422392):**
- `frontends/shell/src/admission/RefusalBlock.tsx`, `formatRefusal.ts` and `RefusalBlock.test.tsx`: whole.
- `frontends/shell/src/admission/AdmissionPanel.tsx`: lines 1 to 599.
- `frontends/shell/src/admission/admitDataset.ts`: a Grep for `SkpCallError` and refused.
- `frontends/shell/src/console/ConsolePanel.tsx`: lines 130 to 199 (`ConsoleRow`).
- `frontends/shell/src/App.tsx`: lines 2480 to 2514 (the attention strip's session-ended slot), and a Grep for `handleSessionEnded` and `latchedHoverReadout`.
- `frontends/shell/src/App.reopen.test.tsx`: lines 1 to 276 and 404 to 433, and a Grep for its tests.
- `frontends/shell/src/command/CommandBar.tsx`: a Grep for refusal, and lines 18 to 31.
- `frontends/shell/src/project/openProject.ts`: `reopenRefusalPlace`. `project/reopenNotices.ts`: a Grep.
- `frontends/shell/src/admission/formatRefusal.test.ts`: test names. `App*.test.*`: a Grep for `canvas-session-ended` and the session tests.
- `frontends/shell/src`: a Grep for `RefusalBlock`. `frontends/shell/src/canvas/HoverReadoutView.tsx`: a Glob.
- `frontends/shell/e2e`: a Grep for `admission-refusal-guidance`. `admission-remediation.mjs`: a Grep for its AXISTRAP' and CONFLICT' steps.
- Outside `frontends/shell/src`, `frontends/shell/e2e`, `state` and `governance`: a Grep for the guidance class and the two guidance texts.
- `frontends/shell/MANUAL-WALKTHROUGH.md`: rows N6 and N7 whole; Part AD's heading, preamble and rows AD0 to AD3; a Grep for the guidance.
- `KNOWN-LIMITATIONS.md`: Greps for `online-only`, item 24's first line and the numbered items.
- `protocol/skp/tests/data/v0-error-source_changed.json`: whole.
- `protocol/skp/SKP-V0.md`: lines 720 to 744.
- `kernel/tests/source_watch_ordering.rs`: a Grep for the two test names.
- `kernel/src/skp.rs`: `engine_error_of_pre_admission_signal`.
- `engine/src/error.rs`: the `SourceChanged` arm (lines 370 to 399) and the `SourceCoverageLost` arm.
- `state/directives`: a Glob for the 2026-12-06 rulings (none at 4e422392, so the records are cited on main).

One Grep on the walkthrough failed because ripgrep does not support look-around. Its error, whole: "Search failed — ripgrep rejected the pattern, glob, or file type without searching: rg: regex parse error: … error: look-around, including look-ahead and look-behind, is not supported". That was a fault in my pattern, not a refusal by a hook or the permission system. It was re-run without the look-around.

---

I've written the form: the draft with the advisor's answers to OP-1 to OP-8 built in, read against PR 363's branch at 4e422392. None of the form's clauses or counts changes on that branch.
Blocking questions: none. The one non-blocking open point is above.
REPORT PATH: governance/forms/frontends/FINDING-D-SHELL-HALF-REFUSAL-GUIDANCE-TRUE-AT-AN-OPEN-PREREGISTRATION.md (no sha256: I wrote no file, so you hash the bytes you commit)
Refusals: none
