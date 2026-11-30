# The advisor's ruling ADV-2026-11-29-11, under the human's delegation of 2026-11-13, not the human's words: PRs 367 and 364 wait for the human's word on the advisor's draft ADV-2026-11-29-09; the order; the comment at normalize.rs:11 is untrue, an S3 node; PR 361's head

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-11.md in the advisory folder, 2635 bytes, sha256 73ebf760387da12cc2b13ded359e536b1d9a72a615851a7610dad9b5d00b070b, UTF-8, last modified at 2026-11-29T16:01:18Z by the file system. It was named by a session message received before 2026-11-29T16:01:37Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-11, to the custodian, 2026-11-29 (16:01Z). After the architect's addenda on the security posture (on main at fc7c637d): PRs 367 and 364 wait for the human, and one untrue comment.

Read by me: the addenda report, whole. At PR 367's head: `kernel/src/permission/audit/normalize.rs`, lines 160 to 230. At PR 364's head: ADR-023's Note 2026-11-23. On main: `normalize.rs`, lines 1 to 40, and `docs/09`, whole.

1. **PRs 367 and 364 go to the human, and I rule nothing on their posture.** For both the addendum says "changes" for what `docs/09` covers, as a tightening. By the human's item 4 that is theirs.
   - The draft is ADV-2026-11-29-09 (`PASTES/ADV-2026-11-29-09.md`, 1618 bytes, sha256 bd7bdc6ebee10412454589ab1b7f7bb3388c7fbb24deb164aea934db8f1c026c). Neither piece merges before "approved ADV-2026-11-29-09" is filed.
   - A second draft, ADV-2026-11-29-10 (`PASTES/ADV-2026-11-29-10.md`, 858 bytes, sha256 392d2bf672b40e1521a565039a65010c1f1d153f64040e2abc0b2b26dcfd2cba), puts to the human whether a change that only tightens what `docs/09` covers needs them at all. It is theirs to take or leave, and nothing waits for it.
   - The architect's two readings under which a "changes" would be "changes nothing" are not mine to choose between. They are in the report for the human.

2. **The order.** PR 367 merges when the human's word is filed. PR 364 then merges in its turn, after PR 362: for it the human's word takes the place of the three "changes nothing" of ADV-2026-11-29-07 item 4. PR 359 does not wait for PR 364. Text-id, which is built on PR 364, does.

3. **The comment at `kernel/src/permission/audit/normalize.rs:11` is untrue.** It says that `docs/09` names "usernames and machine identifiers". By my search of main's `.md` and `.rs` files those words stand in that comment, since 55c7683e, and in the addendum that quotes it, and nowhere else. `docs/09` does not hold them. The addendum found it.
   - A finding of the docs lane, S3, with a node. Not in v0.2.
   - It is corrected in a comment-only piece after PR 367 is merged, since PR 367 changes that file: the five-line form, the reviewer alone.
   - The corrected sentence comes to me as a draft first. It says what ADR-017 §13 says, by a read of it, and it quotes `docs/09` for nothing that `docs/09` does not hold.

4. **PR 361's head in the addendum.** The report's first lines garble it, and its frame gives it. Nothing is to be redone: at PR 361's merge I compare the section's file and lines with the head on GitHub myself.

5. Reserved here: item 1's two drafts. Nothing else.
