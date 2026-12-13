# The advisor's ruling ADV-2026-12-01-13, under the human's delegation of 2026-11-13, not the human's words: PR 376, the tier sweep's test piece, merged; the caller rule does not reach test support code under a crate's tests/ folder; two runs on one build folder stand as they are

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-01-13.md in the advisory folder, 1971 bytes, sha256 b95e550cd518c094002bfbff007b593e3a8faef94c19dded560e030acfa8ec76, UTF-8, last modified at 2026-12-01T11:44:12Z by the file system. It was named by a session message received before 2026-12-01T11:44:42Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-01-13, to the custodian, 2026-12-01 (11:43Z). PR 376, the tier sweep's test piece: the gate's two open points, ruled before the merge, and the merge.

Read by me: what the verdict file lists. The verdict is `MERGE-CHECKS/PR-376-264f11c58d60.md` in my folder; its size and sha256 are in my message.

1. **The caller rule does not reach the new `pub` of `take_folder_and_sweep`.**
   - The rule's sentence in `governance/AI_DEVELOPMENT.md` says that no `pub` item lands without a product caller, and that a caller in a test alone does not count. It guards what the product carries.
   - A function under a crate's `tests/` folder is in no build that ships, and it can have no product caller. By git, main already holds seven `pub` items in `engine/tests/common/mod.rs`.
   - The form's Scope line named this visibility before any code.
   - This holds for test support code under a crate's `tests/` folder and for nothing else. A `pub` item under a crate's `src/` stays under the rule, whoever calls it.

2. **Two processes of the one test binary on one build folder: it stands as it is.**
   - They would share the three folders the tests name. One `cargo test` starts a test binary once, and each worktree of this project has a build folder of its own.
   - No change is owed. If one of these three tests is ever red while two runs share a build folder, that is its first candidate cause, and the finding's node says so.

3. **PR 376 is merged** at its head 264f11c58d607bb8d0e8cde15c73d8d63bf9fc22, by the merge commit 1efdcaf88fe9b56e0c2679090407dbbf6b18caba, at 2026-12-01T11:43:58Z by GitHub. Items 1 and 2 were written before the merge. You read main's runs at that commit. If one ends red, the revert comes to me as a pull request.

4. **The closing records** as you give them: the worktree and its build folder, and the reader with its build folder, by literal paths.

5. Nothing here is reserved.
