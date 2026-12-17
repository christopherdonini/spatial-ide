# The advisor's draft ADV-2026-12-17-05, for the human's approval, not the human's words and not in force: what v0.2 contains

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and the advisor's message of 2026-12-17 asks, beside its ruling ADV-2026-12-17-06 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-06-the-v0-2-table-taken-as-a-partial-reading-approved-pieces-go-on-now-the-docs-only-piece-read-now-committed-after-the-humans-word.md`). It replaces the advisor's unapproved draft ADV-2026-12-05-35 (`state/consults/2026-12-05-advisor-draft-adv-2026-12-05-35-for-the-humans-approval-what-v0-2-takes-and-says-after-the-audit-the-version-fields-not-the-humans-words.md`), which the advisor withdraws. The advisor brings it to the human; it is not their words until they type their approval in the custodian's session. One span is withheld by the custodian: the first line names the human by a short name, replaced by a bracketed note (ADV-2026-11-26-07); the rest is as received (3088 bytes as received, sha256 b0144ae1a1489d9ffff07c98b0e990b40934d7f10fffbdaaee9cb034844f0244).*

---

Draft for [the human; a name withheld by the custodian]'s approval.

To the custodian, 2026-12-17. The advisor reads this as filed and places it. On what v0.2 contains, now that I have sat what was left of the sitting. It rests on the evidence-reader's table of where v0.2 stands, which the advisor read whole and brought to me. The table is a reading: nothing was built or run for it.

1. **v0.2 is the branch `release/v0.2` as it stands, with the pieces I have already approved for it and the pieces of items 2 and 3. It takes no other change of main.** The pieces already approved go in as approved: the sitting's result logs, my wordings and their KNOWN-LIMITATIONS cases, and the covering fault in KNOWN-LIMITATIONS. Pull request 358 does not go into v0.2, and limitation 68 gets the approved sentences there, as I said on 2026-11-26.

2. **The docs-only piece that follows the sitting cuts the branch's documents for v0.2.** In KNOWN-LIMITATIONS, `README.md` and `QUICKSTART.md` on the branch:
   - the titles, the install lines and what they say of "the last release" name v0.2.0;
   - every sentence that the audit of 2026-12-05 or a reading since found untrue of the branch is corrected;
   - KNOWN-LIMITATIONS says each fault that the branch is known to hold and does not fix. Among them: the filter panel that says "Applied:" after a reopen whose saved filter is refused; Enter pressed again right after a `/filter` condition was applied; one byte that is not valid UTF-8 refusing `--audit-show`; the new area that waits for a second pan after a paused view; the render budget counted on rows the map already holds; the notice in the status bar that Narrator does not read; and that a published bundle's page is `viewer/index.html`.
   Each sentence is checked against the branch's code before it is written. The words are the advisor's.

3. **The version.** The shell's three version fields are set to 0.2.0 in a piece of its own, before the candidate is built. It changes those three fields, the shell's own version entry in `frontends/shell/src-tauri/Cargo.lock` and in the shell's `package-lock.json`, and nothing else.

4. **What the release no longer waits for.** In the plan, the release waits only for the pieces named here. It no longer waits for the rest of piece 1c (save and reopen), for entry 79, or for the other entries of its old list that are not done. v0.2 holds what of them was on main when the branch was cut. The rest goes on, on main, for the next release.

5. **The repository's front page.** After the tag, `release/v0.2` is merged into main once, as I said on 2026-11-26, so that main's `README.md` and `QUICKSTART.md` are those of v0.2. Where main has changed the same lines since, the advisor rules the words. The repository's description on GitHub I change myself, to the text the advisor gives me.

6. **The advisor checks and merges each piece** as ADV-2026-11-26-21 item 1 has it, and tells me when the branch holds everything named here and its checks are green.

7. The candidate's build, the tag, the release notes and the release stay mine, and what else v0.2 contains stays mine.
