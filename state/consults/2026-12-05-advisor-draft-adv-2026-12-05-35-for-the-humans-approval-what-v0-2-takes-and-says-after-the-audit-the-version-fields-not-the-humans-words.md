# The advisor's draft ADV-2026-12-05-35, for the human's approval, not the human's words and not in force: what v0.2 takes and says after the audit of release/v0.2, and the version fields

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`), and as ADV-2026-12-05-37 item 7 names it (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-37-three-platform-reports-read-the-two-consult-nodes-done-leads-to-nodes-and-a-read-two-drafts-for-the-human.md`). It is written in the human's voice for their approval. It is not their words, it is not approved, and nothing in it is acted on until the human approves it in the custodian's session. Source: PASTES/ADV-2026-12-05-35.md in the advisory folder, 2049 bytes, sha256 76ea13350ca09a832e00513d64116b909130576cbfe62b529014dbf26843008e, last modified at 2026-12-05T19:15:29Z, received before 2026-12-05T19:19:52Z (date -u, the hold note). Below the rule, the draft byte for byte.*

---

Draft for Chris's approval.

To the custodian, 2026-12-05. The advisor reads this as filed and places it. On the audit of `release/v0.2` at 7402b645 that I had run on 2026-12-05. The advisor read it whole and brought it to me. The audit is a reading: nothing was built or run for it.

1. **v0.2 takes no other code change of main than the fix of PR 381,** which I named by approving ADV-2026-12-03-29. If the form of that piece shows that the fix cannot be made on the branch without the change of PR 377 to the tier builder, that change goes with it in the same piece. By the audit's reading no product path calls the tier builder.

2. **What v0.2 keeps is said.** The docs-only piece that follows the sitting adds to KNOWN-LIMITATIONS on the branch the faults the audit found there that the file does not say yet, each checked against the branch's code first: the filter panel that still says "Applied:" after a reopen whose saved filter is refused (fixed on main by PR 382); Enter pressed again right after a `/filter` condition was applied (PR 362); and that one byte that is not valid UTF-8 makes `--audit-show` refuse the whole log (PR 390). PR 358 stays my decision at the sitting, as I said on 2026-11-26.

3. **The same piece corrects on the branch** what the audit found untrue of the branch in KNOWN-LIMITATIONS, `QUICKSTART.md` and `README.md`. Each finding is checked against the branch's code before a word changes. The words are the advisor's.

4. **The version.** The branch still says 0.1.0 in the shell's three version fields. Before the candidate is built they are set to 0.2.0 in a piece of its own. It changes those three fields and the shell's own version entry in `frontends/shell/src-tauri/Cargo.lock` and in the shell's `package-lock.json`, and nothing else. The advisor checks and merges it as ADV-2026-11-26-21 item 1 has it.

5. If my approval adds pull request numbers, the fix of each also goes into v0.2 as a piece of its own, as the fix of PR 381 does.

6. The tag, the release and what else v0.2 contains stay mine.
