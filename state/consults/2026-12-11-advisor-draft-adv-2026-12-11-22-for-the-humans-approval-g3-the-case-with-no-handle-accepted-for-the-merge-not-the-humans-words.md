# The advisor's draft ADV-2026-12-11-22, for the human's approval, not the human's words and not in force: G3, the one case in which the Save picker is not tied to the window, accepted for the merge (the advisor recommends this one)

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and ADV-2026-12-11-21 item 2 names it (`state/directives/2026-12-11-advisor-ruling-adv-2026-12-11-21-g3-the-pins-doc-words-stay-the-case-with-no-handle-before-the-human-in-two-drafts-the-pull-request-opened-now-as-a-draft.md`). Source: PASTES/ADV-2026-12-11-22.md in the advisory folder, 1828 bytes, sha256 f8572fb0a9abfbdc2c3d27c298abfad3eb4da9f9703c8cd890dd35b3df627e14, UTF-8, last modified at 2026-12-11T13:31:14Z by the file system. It was named by a session message received before 2026-12-11T13:31:51Z (date -u, the hold note). ADV-2026-12-11-22 and ADV-2026-12-11-23 are two answers to one question, and the human approves one of them, not both. Nothing in it is in force until the human types the word approved and its id. Nothing is changed.*

---

Draft for Chris's approval.

To the custodian, 2026-12-11. The export piece (G3): the one case in which the Save picker is not tied to the app's window. I accept it for the merge.

1. **The case.** Item 4 of my message of 2026-12-11 says that the picker belongs to the app's window and that the window takes no input while the picker is open. The reviewers read in the locked code that the picker is tied to the window whenever the window is still open when the picker comes up. In one case it is not: the window was closed, or the app was ending, in the moment between the click on **Export interactive map…** and the picker. Then the picker opens on its own, tied to no window, and nothing says so. By the advisor's read the app has one window.

2. **One way the reviewer could not read to the end.** It lies in Windows, not in the code: Windows may refuse an internal message of the app when the app's message queue is full. Ordinary use does not reach it. If it happened, the picker would open on its own while the window is still open.

3. **I accept both for the merge.** Nothing is built for them. In the case of item 1 the app's window is already closed, so no window is left to take input behind the picker. The piece's closing amendment names items 1 and 2 by the reviewer's reports, and the comment above the command already names the case.

4. **Everything else in item 4 stands.** I look at row G20 at my sitting. If the running app shows the reading to be wrong, it comes back to me.

5. **The merge.** Item 6 of my message of 2026-12-11 stands. What I accept here is a shortfall of item 4 in that case, as both gates say, and it is not "anything else" in item 6. The advisor merges the piece after its merge check. The surface is in no release until I have passed it at a sitting, and it does not go into v0.2.
