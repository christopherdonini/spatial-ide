# The advisor's draft ADV-2026-11-30-07, for the human's approval, not the human's words and not in force: PR 363 merges, after the advisor's merge check, with what the human knows when they allow it

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`), and as ADV-2026-11-30-08 item 3 places it (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-08-pr-363-hold-for-the-humans-word-the-draft-adv-2026-11-30-07-pr-365-takes-main-in-now.md`). It is written in the human's voice for their approval. It is not their words, it is not approved, and nothing in it is acted on until the human types "approved ADV-2026-11-30-07" in the custodian's session. Until then PR 363 does not merge (ADV-2026-11-30-08 items 2 and 6). Source: PASTES/ADV-2026-11-30-07.md in the advisory folder, 1607 bytes, sha256 b0f6b446134371b4abd9c3c38fcd17ff17f67307b237ab26ebae73259a031659, UTF-8, last modified at 2026-11-30T03:16:33Z by the file system, received with ADV-2026-11-30-08 before 2026-11-30T03:17:43Z (date -u). Nothing is changed.*

---

Draft for Chris's approval.

To the custodian, 2026-11-30.

PR 363, the re-link after a refused reopen (`cut/relink-after-refusal`).

1. **PR 363 merges,** after the advisor's merge check, as any other piece.

2. **What I know when I allow it.**
   - When a project file records its data by a path inside the project folder, the kernel checks that no name on that path is a link, before the data is opened (limitation 69; ADR-036 section 5). PR 363 changes nothing in that check, and no code of the kernel.
   - A path that a project file carries is still never followed once it is refused.
   - The piece adds one thing. After a reopen was refused because the data is missing or cannot be read at the recorded place, the app offers the choice to pick the file by hand. Until now it offered that choice only when the data was not found.
   - A file picked by hand is opened with no check of the names on its path. Limitation 69 says so in its last sentence.
   - The offer is not shown after a refusal for a link or for a wrong kind of file. In the installed app the file comes from the system's file picker and from nowhere else.

3. **Why it comes to me.** Both gates say that the piece changes nothing in the three things of my security posture, as `docs/09` is written. The reviewer adds that its answer turns on one reading: if that check is counted among what `docs/09` covers, the piece loosens it. I accept the piece as item 2 describes it.

4. **I leave open** whether that check belongs to what `docs/09` covers. A piece that changes the check itself comes to me.

5. This is for this piece only.
