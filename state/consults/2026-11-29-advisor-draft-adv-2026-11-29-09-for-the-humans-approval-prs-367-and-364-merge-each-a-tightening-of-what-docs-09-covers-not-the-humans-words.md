# The advisor's draft ADV-2026-11-29-09, for the human's approval, not the human's words and not in force: PRs 367 and 364 merge, each named with what it tightens of what docs/09 covers, after the advisor's merge check, PR 364 in its turn

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`), and as ADV-2026-11-29-11 item 1 places it (`state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-11-prs-367-and-364-wait-for-the-human-the-order-normalize-rs-11-an-untrue-comment-an-s3-node.md`). It is written in the human's voice for their approval. It is not their words, it is not approved, and nothing in it is acted on until the human approves it in the custodian's session. Until then neither PR 367 nor PR 364 merges (ADV-2026-11-29-11 item 1). Source: PASTES/ADV-2026-11-29-09.md in the advisory folder, 1618 bytes, sha256 bd7bdc6ebee10412454589ab1b7f7bb3388c7fbb24deb164aea934db8f1c026c, UTF-8, last modified at 2026-11-29T16:00:41Z by the file system. It was named by a session message received before 2026-11-29T16:01:37Z (date -u, taken after it was copied). Nothing is changed.*

---

Draft for Chris's approval.

To the custodian, 2026-11-29. The advisor reads this as filed. Two pieces that tighten the security posture, PR 367 and PR 364. They come to me under item 4 of ADV-2026-11-26-21: the architect's read of 2026-11-29 (`state/consults/gates/2026-11-29-security-posture-addenda-prs-367-360-361-362-364-architect.md`) says "changes" for what `docs/09` covers, in both as a tightening, and "changes nothing" for how the data plane admits a consumer and for what the page is allowed to call.

1. **PR 367 merges.** On Windows, the audit record's path handling compares letters outside ASCII without regard to case, as it already did for ASCII letters. So the record replaces the user's profile folder and the user name by their tokens in more cases, and an audit log that lies inside the publish destination is refused in more cases. Nowhere is less redacted or less refused.
   - I accept what its code declares: 27 Greek letters with an iota subscript are still not matched, as before the piece; and for some letters the comparison matches where Windows itself would not, which redacts or refuses once too often, never once too rarely.

2. **PR 364 merges.** A text column of the type `LargeUtf8` or `Utf8View` is no longer admitted as an attribute: it cannot be filtered on, a data request that names it is refused, and publish refuses it. Nothing is admitted that was not admitted before. By the piece's own record, no file the app opens is known to give such a column.

3. Each merges after the advisor's merge check, like any piece, and PR 364 in its turn.

4. This is for these two pieces.
