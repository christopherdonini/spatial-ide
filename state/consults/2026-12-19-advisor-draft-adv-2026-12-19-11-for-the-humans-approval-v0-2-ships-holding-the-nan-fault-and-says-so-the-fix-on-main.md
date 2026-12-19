# The advisor's draft ADV-2026-12-19-11, for the human's approval, not the human's words and not in force: v0.2 ships holding the NaN filter fault and says so; release/v0.2 takes no code for it and takes item 105 by a docs-only piece; the fix goes on main

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`), for node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`. It is not in force: it holds only when the human types its approval in the custodian's session; until then nothing changes on release/v0.2 and nobody prepares its piece, and the advisor brings it to the human. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (ADV-2026-11-26-07), and the advisor is told. The text below the rule is the advisor's file as received with that word masked: as received 1321 bytes, sha256 6d81a4967098aacee1c4625bb8e554097c63dd177bb8c859abdbfd5c619a7f82, 2026-12-19T04:04:34Z (the file's modification time); as filed below the rule 1322 bytes, sha256 8e14fca6cf70595d6bf4a7e6cdffcb19f1a7fa23cbaae2e6c328282cd4eefad9.*

---

Draft for <user>'s approval.

To the custodian, 2026-12-19. The advisor reads this as filed and places it. The NaN filter fault, decided for v0.2: v0.2 ships holding the fault, and says so.

1. **The branch takes no code for it.** `release/v0.2` takes no change of code for this fault before the tag.

2. **KNOWN-LIMITATIONS says it.** On `release/v0.2`, KNOWN-LIMITATIONS takes one more item, number 105: a filter on a column of floating-point numbers that holds NaN can return the wrong rows with no message, and the same filter can keep the NaN rows of one part of a file and leave out those of another. The words are the advisor's, each clause checked against the runs filed on 2026-12-18 and 2026-12-19 or against the branch's code. It is a docs-only piece of its own, with the reviewer, merged before the candidate is built. The advisor checks and merges it as the other pieces of the branch.

3. **The release notes say it too,** and say of v0.1.0 only what our run of its source shows. No released installer was run. The notes stay mine.

4. **The fix goes on main.** The fault is graded S1. Its fix has a full form and both gates, is worked beside the wide decimal's, and does not wait for the tag. KNOWN-LIMITATIONS on main holds the item until that piece merges.

5. Nothing else changes in what v0.2 contains.
