# README on main: the section What comes next (readme-on-main-where-the-project-stands-today) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 640751f134f30b7faeafdf5bd14c114d48030cb5. Everything below is paraphrase unless it is marked verbatim; the section is made by the worker's script from two rulings' fences, both filed on main, the second (ADV-2026-12-17-40) in this form's own commit. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, and none of their words is the human's except where a ruling marks them so.*

## The five lines

Authority: the human's words as ADV-2026-12-17-29 relays them, that the README is to be updated at least and that the custodian may do it (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-29-the-humans-message-on-the-github-page-the-readme-on-main-ruled-now-one-reading-first.md`); ADV-2026-12-17-34 items 10 and 11, which give the section's words, its place and the piece's class (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-34-the-readme-on-release-v0-2-three-sections-and-three-spans-and-what-comes-next-on-main.md`); ADV-2026-12-17-40 item 9, which replaces the section's last three lines and says the piece on main may start now (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-40-the-readme-words-after-the-clause-check-nine-corrections-mains-section-may-start-three-checks-for-later-pieces.md`, filed in this form's commit).
Scope: `README.md` on main, 1 file; declared line budget 17 added and 0 removed by numstat: the section's 16 lines, then one empty line, inserted before the line `## What this repository is` (line 43 at 640751f134f30b7faeafdf5bd14c114d48030cb5; the line before it, line 42, is empty and stays the empty line before the section). Over it the piece stops.
Change: in one commit on the branch cut/readme-on-main-where-the-project-stands-today, cut from origin/main at its head when the worker starts, the worker's script, never typed text, reads two fences from the filed rulings at the branch's base: the fence of ADV-2026-12-17-34 item 10 and the fence of ADV-2026-12-17-40 item 9. In the first it replaces the last three lines, from `The operator has sat a build` to `as above.` (found once), by the second. It inserts the result, then one empty line, before the line `## What this repository is` (found once). Every other byte of the base file stays as it was.
Tests+mutation: none; words only. No test, script or workflow on main reads the root `README.md`'s text: by the custodian's search of `scripts/` and `.github/` for `README.md` at 640751f134f30b7faeafdf5bd14c114d48030cb5, the hits name other folders' READMEs, write a `README.md` of their own in a temporary repository for a test, or carry the file's name in a list (`scripts/plan/moved-map.mjs`). The pull request's own CI is the run.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no string the app shows; nothing on `release/v0.2`, whose README is the docs-only piece's (ADV-2026-12-17-34 items 1 to 9, as ADV-2026-12-17-40 corrects them); no other line of main's `README.md` (ADV-2026-12-17-34 item 11); no file of `frontends/shell/`, so the three rules of the human's design direction (ADV-2026-12-17-39 item 4) are not touched; the sitting folder is not touched; the app is not run.

## The section, as the worker's script must make it

The facts below were computed by the custodian's script at 640751f134f30b7faeafdf5bd14c114d48030cb5, from the filed ADV-2026-12-17-34 and from ADV-2026-12-17-40 as received (the copy this commit files is byte-identical to it).

- **The fence of ADV-2026-12-17-34 item 10:** 17 lines, 974 bytes with each line's newline, sha256 `bd7f23ab76faa1fa2ef2cf1229a21676966c07f31376cafabee2e82c38179f19`.
- **The three lines replaced (the Old):** 261 bytes with their newlines, sha256 `4266fde6b33a307f39849b135912730ab3b6b0edb0ae2d19fde75d32bd39d102`.
- **The fence of ADV-2026-12-17-40 item 9 (the New):** 2 lines, 196 bytes with their newlines, sha256 `8345aa5d6bd3a0cb63a729f4536063acbcb6b5c25550b15c2546261ba17bfba9`.
- **The section:** 16 lines, 909 bytes with each line's newline, sha256 `d934423a0b7cc06933fddd17923398aa0ac1b72c377268cf8c407883a6c71f6e`.
- **The base file:** `README.md`, 123 lines, 7849 bytes, sha256 `ed0f96d524ced0fa67f87ee7f01d2cf5595a1619b571fbe0b8984b2b24b6463f`, ending with a newline.
- **The head file the change makes from that base:** 140 lines, 8759 bytes, sha256 `964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7`. If main's `README.md` has changed when the worker cuts the branch, the head's size and hash differ; the worker's report says so and gives both, and the section's size and hash must still match.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/main...HEAD` gives `README.md` alone, 17 added and 0 removed;
  - the head's file is the base's file with the section and one empty line inserted before `## What this repository is`, byte for byte;
  - the section's size and sha256 are those above;
  - `## What comes next` occurs once in the head's file;
  - `node scripts/plan/verify-cites.mjs` in the branch's worktree at the head, its exit code (ADV-2026-12-12-27 item 6);
  - one commit, signed off.
  No build, test or app run is made: the pull request's own CI is the run.
- **The class:** the five-line form, a worker by script from the fence, and the reviewer alone (ADV-2026-12-17-34 item 11).
- **The reviewer:**
  - compares the section's bytes against the two fences as the filed rulings give them, and the head's file against the base;
  - gives the three posture sentences below.
  - The clauses are those of ADV-2026-12-17-34 item 1's list, which the architect's clause check read (ADV-2026-12-17-34 item 11; ADV-2026-12-17-40 item 9); the reviewer does not read them again. A byte found different goes to the advisor before any change.
- **Posture** (ADV-2026-11-29-06). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under `capabilities/`), "changes nothing", "changes" or "cannot say", and whether the change reaches an integration binary.
- **Budget:** 45 minutes.
- **Gate range:** `origin/main...HEAD`. The pull request holds no record: the form, the gate report and the ledger stay in the custodian's records commits.
- **May claim:** that main's README says, in the advisor's words, that v0.2.0 is being prepared on `release/v0.2`, what its build adds to v0.1.0 as that branch stands, and that what works today is v0.1.0.
- **May not claim:** that v0.2.0 is released or has a date; anything of what `release/v0.2`'s own README says; any duration, rate or performance.
- **The merge** is the advisor's, after the gate, the pull request's CI and the advisor's merge check. The merge request carries the pull request's CI by run id and conclusion, the commit of main the branch was cut from, the inserted lines byte-copied from the head, and the reviewer's gate by its path and gate-log row.

### Amendments

1. **Amendment 1 (2026-12-17): a correction to the Authority line, after the merge.** The Authority line says that the human's words, as ADV-2026-12-17-29 relays them, let the custodian update the README. That is not what they say. The human typed the message in the advisor's session, and ADV-2026-12-17-29 item 2 (`state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-29-the-humans-message-on-the-github-page-the-readme-on-main-ruled-now-one-reading-first.md`) reads it as making the README's words the advisor's to rule without the human's approval. The Authority line is read so: the README's words are the advisor's, by the human's message as ADV-2026-12-17-29 reads it, and the custodian's part is the piece that the advisor's rulings order. The advisor named the error in a message with the verdict, outside the diff (`state/consults/merge-checks/PR-437-ccb69b6cd708.md`); the custodian found item 2's words in the filed ruling before appending this. Nothing else on the form changes.
