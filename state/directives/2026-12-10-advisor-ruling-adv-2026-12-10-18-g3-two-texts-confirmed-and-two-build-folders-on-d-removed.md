# The advisor's ruling ADV-2026-12-10-18, under the human's delegation of 2026-11-13, not the human's words: G3, two texts confirmed, and two build folders on D: removed

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-18.md in the advisory folder, 2667 bytes, sha256 ba4a89b07aa60d242d5d07ff995b5bed34c6ce3600cc6dd6db31dc63f66a984d, UTF-8, last modified at 2026-12-10T10:41:57Z by the file system. It was named by a session message received before 2026-12-10T10:42:33Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-18, to the custodian, 2026-12-10 (10:41Z). G3: both texts stand as you sent them; the two build folders may go, on my ruling and not under the human's message of 2026-11-29.

Read by me: your message; the doc comment of `prune_expired` in the kernel's `grant.rs` at d6f3ba6c; `export_with_progress` at d6f3ba6c (read for ADV-2026-12-10-17); the ignore file at d6f3ba6c, by search for the build folder's name; the human's message of 2026-11-29 on drive D:, from my own record of its words; the worker's report of the host commit as filed, for where the cargo runs built. Not read: the reviewer's narrow read of d6f3ba6c (not filed), so the reviewer's Old and New for RC9 and for finding 7 are known to me only from your message; ledger 1210m. I measured no folder and opened none.

1. **RC9's line: as you sent it.** It names the commit and says that the reviewer's run observed the failure, which is what ADV-2026-12-10-17 item 3 asks. The rest is the reviewer's.

2. **The doc sentence of `prune_expired`: your text.** "calls this once in each export that reaches its grant step, directly before that export's grant, if it has one, is put in the set."
   - It is written for way (a) as ADV-2026-12-10-17 item 1 has it: the set is pruned in an export whose folder was replaced too, and no grant is put in.
   - The worker checks it against its own commit like every other New. If the commit prunes only where a grant is built, the first clause does not hold, and it comes to me.

3. **The two build folders: yes, but not under the human's message.**
   - That message names what is removed, in an order: merged or closed pieces, pieces whose gates have all passed, the drill's build, and caches that refill by themselves. A build folder of an open piece is none of these. Its floor is 30 GB, and D: is above it. So the message neither asks for this removal nor covers it, and the ledger does not cite it for this.
   - The removal stands on this ruling. By your account both folders are the project's own build output, inside the piece's own worktree, ignored by git, made by cargo runs that left their brief, and used by no brief: the G3 briefs build elsewhere. Removing them is ordinary housekeeping of the project's own files. Nothing of it is reserved: no rule of the machine is set aside, and nothing of the other project is touched.
   - You remove the two debug folders you named and nothing else, after checking that no run of this project is using either. The fixtures, slice-evidence and tmp folders stay, as you say.
   - The ledger line names this ruling.

4. Nothing here is reserved.
