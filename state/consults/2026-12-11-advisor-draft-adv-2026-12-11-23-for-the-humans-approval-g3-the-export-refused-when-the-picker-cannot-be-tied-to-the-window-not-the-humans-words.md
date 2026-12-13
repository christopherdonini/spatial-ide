# The advisor's draft ADV-2026-12-11-23, for the human's approval, not the human's words and not in force: G3, the export refused in the one case in which the Save picker could not be tied to the window

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and ADV-2026-12-11-21 item 2 names it (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-21-g3-the-pins-doc-words-stay-the-case-with-no-handle-before-the-human-in-two-drafts-the-pull-request-opened-now-as-a-draft.md`). Source: PASTES/ADV-2026-12-11-23.md in the advisory folder, 1739 bytes, sha256 2975869c8951a537c07e87e00beb05d1848eb0f0239e6873426222cb294ed6b2, UTF-8, last modified at 2026-12-11T13:31:14Z by the file system. It was named by a session message received before 2026-12-11T13:31:51Z (date -u, the hold note). ADV-2026-12-11-22 and ADV-2026-12-11-23 are two answers to one question, and the human approves one of them, not both. Nothing in it is in force until the human types the word approved and its id. Nothing is changed.*

---

Draft for Chris's approval.

To the custodian, 2026-12-11. The export piece (G3): in the one case in which the Save picker could not be tied to the app's window, the export is refused instead. This is the other answer to ADV-2026-12-11-22; I approve one of the two, not both.

1. **The case.** Item 4 of my message of 2026-12-11 says that the picker belongs to the app's window and that the window takes no input while the picker is open. The reviewers read in the locked code that the picker is tied to the window whenever the window is still open when the picker comes up. In one case it is not: the window was closed, or the app was ending, in the moment between the click on **Export interactive map…** and the picker. Then the picker opens on its own, tied to no window, and nothing says so. One more way lies in Windows and could not be read to the end: Windows refusing an internal message of the app when the app's message queue is full.

2. **What is built, in this piece before the merge.** Before the picker opens, the app asks for the window's handle itself. If the handle cannot be had, no picker opens and the export ends with a refusal that says why. The advisor rules the words of the refusal, with the placeholder mark until my sitting. No new dependency.

3. **Declared.** No test of this project can make the handle fail, so this rests on a reading of the code. A moment is left between the app's own check and the picker.

4. **The reads and the merge.** Both gates read the change and say the sentence of item 6 of my message of 2026-12-11 again at the new head. Then the advisor merges the piece after its merge check. The surface is in no release until I have passed it at a sitting, and it does not go into v0.2.
