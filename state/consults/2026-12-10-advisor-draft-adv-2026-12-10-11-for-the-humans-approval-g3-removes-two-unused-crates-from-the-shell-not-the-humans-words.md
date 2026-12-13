# The advisor's draft ADV-2026-12-10-11, for the human's approval, not the human's words and not in force: G3 may remove two unused crates from the shell

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`) and ADV-2026-12-10-10 item 6 names it (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-10-g3-phase-2s-figures-53-files-one-commit-before-phase-2-the-marks-and-the-five-effects.md`). It is written in the human's voice for their approval. It is not their words, it is not approved, and nothing in it is acted on until the human approves it in the custodian's session; until then the piece changes no Cargo file. Source: PASTES/ADV-2026-12-10-11.md in the advisory folder, 919 bytes, sha256 bcfb5c1a6bf2acdecf367878df367504c7b71c2ed216917a0fc6b7558c2ba722, UTF-8, last modified at 2026-12-10T05:19:22Z by the file system. It was named by a session message received before 2026-12-10T05:19:41Z (date -u, the hold note). Nothing is changed.*

---

Draft for Chris's approval.

To the custodian, 2026-12-10. This is about the piece G3, the export of a new local folder, and two dependencies of the shell.

1. The piece may remove the two lines `getrandom` and `hex`, with the comment above them, from `frontends/shell/src-tauri/Cargo.toml`. The piece removed their only use, the attempt ids of the old approval dialog.

2. The lockfile beside it, `frontends/shell/src-tauri/Cargo.lock`, may change only as cargo itself rewrites it for that removal. No crate is added. No version of any crate changes.

3. The removal is one commit of its own. The reviewer reads the diff of both files and says in so many words that it is the removal and nothing else, and that the shell still builds with the locked versions.

4. If the lockfile would change in any other way, nothing is changed and it comes back to me.

5. No other manifest, lockfile or CI file is touched by this.
