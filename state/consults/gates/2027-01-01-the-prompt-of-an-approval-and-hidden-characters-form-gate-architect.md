VERDICT: PASS WITH NOTES - the approval prompt's rows, form gate, architect: the way b; the count line in render yes; a document or ADR that becomes untrue none; another piece owed yes: the publish follows the given path again after the approval; blocking findings 0, of them wording alone 0; posture (a) changes (b) changes nothing (c) changes nothing

Read: form.md, ruling-40.md, the code at f76b5aad (head of pull request 556), documents at b6c68212. By reading only.

**ANSWERS**

1. **The way: (b).**
   - Mark in a parent folder: (b) and (e) do the same. The destination row is cleaned and counted.
   - Mark in the last part: both stay on the safe side, because `check` compares exact text. (e) keeps one raw row, where a false name can still be drawn beside a clean destination row. What (e) buys is copying from the terminal, and the module doc of `approval.rs` says a pasted confirmation confirms nothing.
   - (c) is set aside for a reason that holds: it refuses honest folders, and in `boundary::execute` it would reach the app too. The human should still hear of it, because it is the only way that does not rest on the person reading a row.
   - Missing from the list: (f), write each character as its code point. It alone tells apart two folders that differ only in which marks they hold. It needs a second display rule beside `shown_text`, so I do not prefer it. Name it in section 2.

2. **The owner: `render`.** Its doc already claims to be the one place. The second line states what `check` does, in the same module, so an engine states an engine fact.
   - Product implementers are three. `StdinApproval` prints `render`. `PreNamedApproval` and `ShellPickerApproval` ignore the prompt. All get the right thing.
   - No accepted ADR adds another. ADR-024 is Proposed and its dialog is gone from the app.
   - The boundary document foresees an SKP request that transcribes the fields. That surface would get exact text with no cleaning and no lines (F4).

3. **The edge.** Same principle, not the same spot. In the piece before, the program cleans at its print, and `compose_published_columns` cleans inside the field. Here the library cleans while it builds the printed text. The set and the replacement stay in one place, `shown.rs`. The rule on who calls gains a named exception, and 4.7 orders that.

4. **4.8.** One misleading word remains: the refusal calls a cleaned name exact. On the interactive way the second line stands just above it in the same run and says where the exact name is. That is enough. With `--approve` nothing changes. But ADV-2027-01-01-35 item 5 took this cost partly because the prompt shows the exact phrase. That ground ends here, so the cost needs a new ruling (F5).

5. **Typed name and destination row.** The weakness is in what is typed, together with a grant made from the same `--out`. A link to a folder with an ordinary wrong name passes the same way if the person does not read the row. `PERMISSION-BOUNDARY.md` says so, and the human accepted it for v0 (its finding F-5). This piece repairs the evidence for a person who does read, and it is the right size. No piece is owed for the typed name while the tool stays developer tooling. Another piece is owed for F2.

6. **Documents.** None becomes untrue.
   - `PERMISSION-BOUNDARY.md`, the paragraph on point 5 under "The five design points": incomplete, as in answer 2. The field docs carry it (F4). No addition to that file is owed.
   - ADR-006, decision table: asks for explicit approval and says nothing of its form.
   - ADR-017, progress note and clarification of 2026-08-07: still true.
   - docs/09: has no rule on what a prompt shows. Whether it should is already on the advisor's list for the human.

7. **The audit record: right.** The record states the destination, not what was drawn, and the exact text is the better fact. A new key would also reopen the fixed key set in ADR-024. No test holds this for a marked path (F6).

8. **Section 3.** The limits there are right. Three are missing (F3).

9. **Section 1,** sentences that are untrue or say more than is known:
   - "You do not see them": some terminals may draw a box, and the 79 include 65 control characters that act rather than hide.
   - "the path can look like another folder", and the heading that says how a terminal can draw it: not seen. The pictures of ADV-2027-01-01-40 item 2 decide.
   - "We read this in the code": the code shows that the raw text passes and the name is accepted, not how it is drawn.
   - "the bundle goes where you did not mean": leaves out the conditions. Somebody made the folder or link, and no separate `--grant-destination` names the folder meant.
   - "can no longer be copied from the prompt": nobody knows that it could be.
   - The count line (F1).
   - Omitted: the tool is not in the packaged app.

10. **Order and scope.** Right, and 350 lines and 5 files will do. Two properties have no test (F6).

11. **Sections 6 and 8.** One stop and one block-on-sight line are missing (F7).

12. **The three rules.** The ruling that adopted them applies them to shell forms, and this is none. Section 9 answers truly. For the record, the prompt names neither `--bbox` nor `--limit`, today or after.

13. **Posture**
   - (a) docs/09: changes. I agree with the drafter. No grant, required answer, refusal or log entry moves. What moves is the evidence a person has when they approve an irreversible act, and it gets better.
   - (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No socket, origin check or ticket is touched.
   - (c) What the page may call: changes nothing. The app's approval never reads the prompt.

**FINDINGS** (none blocks; F1, F3 and F5 go in before the question reaches the human)

**F1, Correctness, wording alone.** The count line gives a number of hidden characters in the path, each shown as U+FFFD. With one U+202E and one U+200B it says 1, and the second is not shown. U+200C is such a character too and can stand in honest names. These are proposed words for the human, so no block. Described change, in all three places (section 1, and rows P and N of way (b)), number and mark kept:
`hidden characters in this path replaced by �: 2`
Clause check: "in this path": 4.2 counts the whole path. "replaced by": `shown_text` replaces exactly the counted ones. The number: one for one, and U+FFFD maps to itself. For the source comment: a name that is not valid Unicode already arrives with U+FFFD from the system, uncounted. The second line is true as it stands.

**F2, Security, in the code today and not caused by this form.** `boundary::execute` resolves the destination for the grant, the record and the prompt. `publish_prepared` then hands `Staging::create` and `finalize` the unresolved `req.destination`. If a link in the path is changed while the prompt waits, the bundle goes to a place nobody read, and the record names the old one. `--grant-destination` does not catch it, because its checks use the destination resolved before the prompt. The app passes the picked path in the same way (`export_with_progress`), with no typed wait. By reading, not run. Owed: a node of its own, graded by the advisor. Here only the limit in F3.

**F3, Correctness, missing limits.**
OLD: `- Not that a terminal was seen to draw any of this.`
NEW: `- Not that a terminal was seen to draw any of this.`
`- Not that a path without the count line holds nothing hidden: the line counts the 79 alone.`
`- Not that two paths always look different: two that differ only in which of the 79 they hold give the same row and the same count, and a name can hold � itself.`
`- Not that the bundle lands where the row says if a link in the path is changed while the prompt waits: the row is resolved before the prompt, and the publish follows the given path again.`
And, wording alone, because the prompt's own line ends are among the 79:
OLD: `no hidden character reaches the terminal, and the path's count of them is printed.`
NEW: `no hidden character of a text it shows reaches the terminal, and the number replaced in the path is printed.`

**F4, Architecture.** The fields stay exact, but their docs do not tell the next surface. Also, the module doc of `approval.rs`, under "What must be typed", says the grant catches a stale `--approve` after `--out` moved. At the command line it does not, as `PERMISSION-BOUNDARY.md` states. The file is in scope.
OLD: ``- The doc of `destination_display` gains the replacement.``
NEW: ``- The docs of `destination_display`, `confirmation_phrase` and `grantor` say that the field keeps the exact text, that `render` replaces and counts, and that a surface which shows a field itself must do the same. The module doc's sentence on a stale `--approve` gains its limit: at the command line, with the grant made from the same `--out`, nothing catches a moved parent folder.``

**F5, Documentation.**
OLD: `Until now the prompt showed the exact one.`
NEW: `Until now the prompt showed the exact one, and ADV-2027-01-01-35 item 5 rests on that, so the advisor rules this cost again.`

**F6, Evidence.** Described change to C1, about 25 lines, inside the ceiling:
- (i) `--out` goes through a link to the marked folder. Case P is a link, and no test in the plan shows that the prompt prints the folder behind one. `project_reopen.rs` has a helper that needs no privilege on Windows.
- (ii) C1 reads the intent record and asserts that its destination ends with the exact marked folder and name, which holds 4.9.

**F7, Documentation.** Described changes:
- Section 6, a further stop: what is read again at the real base is not as this form states.
- Section 8, a further line: an edit to an existing test, or `shown_text` called in an error, a `Display` or `boundary::execute`.

**WHAT THE HUMAN SHOULD DECIDE**
Whether the command-line prompt replaces hidden characters with a visible mark and says how many it replaced, so that a person who reads the destination row is not shown a false folder name; I recommend yes. The stricter choice is to refuse such paths, which protects a person who does not read but also refuses honest folder names. Either way the typed name proves only the last part of the path.

**NOT ESTABLISHED**
- How any terminal draws these paths, or whether copying keeps a mark. Nothing was run.
- F2 and the `--grant-destination` limit are by reading. That limit holds when the folder given is the one meant, and not when it is given through the same link.
- I have no tool to compute the digests in the order, so I did not check them.
- Of ADR-019 I read the opening sections; ADR-020 I only searched for approval and publish. Neither was read whole.
- I needed no place beyond those named.

REPORT PATH: state/consults/gates/2027-01-01-the-prompt-of-an-approval-and-hidden-characters-form-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
