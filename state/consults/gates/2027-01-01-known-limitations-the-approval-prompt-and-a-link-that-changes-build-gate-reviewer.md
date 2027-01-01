VERDICT: FAIL — pull request 557 at dbd30ffa9, reviewer: change as the form has it yes; clauses of the item true no; sentences of the comment true 6 of 8; blocking findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: pull request 557 @ dbd30ffa95edb4fbce31a20447aa3b75099e5dcc. The one blocking finding is words alone: F1's words are applied with no re-gate, once the advisor has taken them. My own trial called that clause true and missed the case.

## The eight answers

1. **The form's change and no more: yes.** By script: the base list is an unchanged prefix of the new one; 4 lines added, 0 removed, one file; the item's bytes equal text A.

2. **The item's clauses: true but one (F1).** The code is that of my runs: f76b5aad was already the head of 556, and since then only a doc comment in `shown.rs` and a README row changed under `kernel/`; `frontends/shell/src-tauri` is unchanged. 556 cleans the other prints, not `render`, so the first clause stands. The other clauses, tried with one or both of two things present, hold:
   - no link, the marked folder given directly: same result (read);
   - the marked folder higher up than the direct parent: same (read);
   - the grant with `--approve`: refused before the answer is taken (read);
   - a changed link with and without a grant: run.

3. **The comment: 8 sentences, 6 true.** Whose words, what was run and at which commit, the terminal seen apart, what was only read, the full stop, the two nodes: true. Too wide: the sentence on a change during the writing (F2). Inexact: the one on the symbols (F3); its other symbols do what it says.

4. **No place says the opposite.** Item 66 speaks of the columns line of the same prompt and stays true. QUICKSTART.md (v0.2.0) and README.md say nothing of this prompt's path or of links.

5. **The number: free in the list.** Two filed reports of 2027-01-01 call other planned items 135: the one on a refusal of the command line, and the third worker report of the question at an open. Neither is in the list at HEAD.

6. **The class is right.** The item says what the program does, as a limit; it edits no document that states a guarantee. Until the link's piece lands, `kernel/PERMISSION-BOUNDARY.md` says more than is so; that is ruled and known.

7. **Posture.** (a) docs/09: changes nothing; who may publish, what is asked and what is logged stay. (b) How the data plane admits a consumer: changes nothing; no listener, ticket or origin check is touched. (c) What the page may call: changes nothing; no command or permission is touched.

8. **Commit:** one sign-off line, one trailer with a model, no email outside those two lines. **CI at HEAD:** four runs exist, all passed. The pull request's text is true; its gate line is still to be filled.

## Findings

**F1. Correctness, wording alone. Blocks.** The item says without condition that the last name is accepted as read. If that name holds a hidden character too, or has white space at an edge, it is refused (both run; `approval::check`). Ordinary use reaches this: a person whose folder and bundle names both hold a mark. It errs to the safe side, but it is untrue. Not the human's wording.
OLD `the prompt accepts the last name as you read it, and the bundle goes to that folder.`
NEW `the prompt can accept the last name as you read it, and the bundle then goes to that folder.`
Clauses: can accept: run, through a link. Then goes there: run.

**F2. Documentation, fixed before the merge.** "the publish fails" does not hold to the end. My report limited it to querying and writing partitions; the comment dropped that. By reading `run_inner`: after the style is written, each viewer file first calls `Staging::create_dir`, which makes the work folder anew in the new place. The manifest and the rename then succeed there, without the data. It needs exact timing, so it does not block. The link's node should carry it: a success with an incomplete bundle.
OLD `once the data folder is made, the publish fails and files can stay in the first place.`
NEW `once the data folder is made and until the style is written, the publish fails and files can stay in the first place; while the viewer's files are written after that, the publish can end as a success with a bundle in the new place that lacks files.`

**F3. Documentation, fixed before the merge.** `publish_prepared` calls `Staging::create`; `Staging::finalize` is called by `run_inner`, two calls further down.
OLD `called by publish_prepared in kernel/src/publish/mod.rs, follow`
NEW `both reached from publish_prepared in kernel/src/publish/mod.rs, follow`

Each OLD stands once in the list.

## Not established
- F2's case and all that the comment calls read: not run.
- Whether an open branch uses 135: not looked at.
- The size and hash the form gives for its laying script: it is outside the order's places.

REPORT PATH: state/consults/gates/2027-01-01-known-limitations-the-approval-prompt-and-a-link-that-changes-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
