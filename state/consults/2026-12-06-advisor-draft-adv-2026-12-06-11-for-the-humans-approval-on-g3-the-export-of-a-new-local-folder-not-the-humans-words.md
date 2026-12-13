# The advisor's draft ADV-2026-12-06-11, for the human's approval, not the human's words and not in force: on G3, the export of a new local folder

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`). It is written in the human's voice for their approval. It is not their words, it is not approved, and nothing in it is acted on until the human approves it in the custodian's session. Source: PASTES/ADV-2026-12-06-11.md in the advisory folder, 4335 bytes, sha256 c7aa4a2cc18ce2c470d7bdf6f22ab16856fc61ccc9b17ffd469a57dab08d0a6c, last modified at 2026-12-06T02:26:21Z, received before 2026-12-06T02:26:37Z (date -u, the hold note). Below the rule, the draft byte for byte.*

---

Draft for Chris's approval.

To the custodian, 2026-12-06. The advisor reads this as filed and places it. This follows my G3 answer at the sitting, after the architect's two reads for it: `state/consults/2026-12-06-g3-the-decisions-behind-the-typed-confirmation-and-the-class-3-label-of-a-local-export-architect-read.md` and `state/consults/2026-12-06-g3-a-design-for-the-export-of-a-new-local-folder-architect-consult.md`. It is for the export of a new folder on this computer, from the app. I decide the security points here so that the piece can be built. Everything else of the piece is the advisor's to rule.

1. **The approval.** For a new local folder, the click on the Save picker's accept button is the explicit approval. No phrase is typed and no second confirmation follows. This holds on four conditions:
   - what will be exported is shown before the click: the row scope, whether my filter is included, the columns, and what will be written;
   - one click approves one export, and nothing is remembered for the next;
   - the destination comes only from the picker the app itself opens, never from the page;
   - an export that differs from what was shown is refused.

2. **The class.** The operation stays declared irreversible, in ADR-017 and in the audit record. Before the click the Export section says it in plain words that are true of a local folder: a new folder is written; the app cannot undo that; I can delete the folder myself, which does not take back copies made of it; nothing that exists is replaced and nothing is sent anywhere. The raw line with the class goes under Details.

3. **A name that is already taken** is refused before it counts as an approval. Nothing is written and nothing is replaced. The app says so and lets me choose another name; it does not open the picker again by itself. Such a refused pick leaves no audit record, as a dismissed picker leaves none today. The kernel's own checks stay as they are.

4. **The audit record** keeps the hashes and the grant's details. It gets one new value for how the export was approved, so that a picker approval is never recorded as a typed one. This is the second time that field gains a value. I approve it on the same term as the first, as ADR-024 records it: it holds only as long as nothing outside the record's own writer and its own reader reads that record, and the day another reader exists it needs a decision of its own. The advisor rules the value's name with the form.

5. **Details.** Before the click: the style hash, the grantor, and the source hash when it is already known. After the export: all of them, and where the audit record is. Paths are shown as ordinary Windows paths, without the prefix.

6. **What the page may call.** The page gets one new command that only reads the summary: it mints no grant and writes nothing. The two export commands become one. The page passes no typed value any more.

7. **What goes.** The approval dialog, its expiry sentence, and my note of 2026-10-20 on the ten minutes, which was about a dialog that waits. The grant keeps a stated lifetime. My words of 2026-10-07 that kept the approval dialog as it was are replaced by this message for the dialog.

8. **What stays.** The `publish-bundle` command keeps its typed phrase. The app says "export"; the kernel's operation keeps its name. No separate export capability is asked for now. Overwriting and sharing outside this computer are not built; if either is ever designed, its confirmation is at least as strong as today's typed phrase.

9. **My review.** The changed surface comes before me as an exposure review at a sitting, with the walkthrough's rows rewritten for it. Until I have passed it, it is in no release. It does not go into v0.2.

10. **The record.** ADR-024 gets an appended amendment that says what this message says, in the advisor's words. It names two things plainly: in the app, the destination and the approval now both rest on the one picker answer; and in a debug build the test seam that stands in for the picker also stands in for the approving click.

11. **The merge.** The piece takes the full form and both gates. The advisor merges it after its merge check if both gates say in so many words that it changes the security posture in the points of this message and in no other. Anything else comes to me.
