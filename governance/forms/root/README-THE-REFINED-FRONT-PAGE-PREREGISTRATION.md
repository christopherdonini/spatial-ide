# README on main: the refined front page (readme-the-refined-front-page) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 3a41f4e3c49b03d19f18aca5964bd1f9dba2a42a. Everything below is paraphrase unless it is marked verbatim. The page is taken by the worker's script from the fence of a filed ruling, and the worker types none of it. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, and none of their words is the human's except where a ruling marks them so.*

## The five lines

Authority: the human's message typed in the advisor's session on 2026-12-18 (`state/directives/2026-12-18-the-humans-message-typed-in-the-advisors-session-a-refined-github-page-no-stale-content-and-is-laptop-disk-space-needed-in-public.md`), and ADV-2026-12-18-15 items 2 to 6, which give the page whole, its class, its gate and its place (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-15-mains-readme-becomes-a-refined-front-page-a-docs-piece-of-its-own-behind-the-three-twins.md`). The three twins it waits behind have merged into `release/v0.2` (PRs 447, 448 and 449).
Scope: `README.md` on main, 1 file; declared line budget 116 added and 97 removed by numstat, 213 changed lines, the custodian's own count by `git diff --no-index --numstat` of the base file against the fence. Over it, or a second file, the piece stops. These are lines of a document, not of code: §21c counts code and tests, and 213 is under the 260 changed lines for which ADV-2026-11-16-06 item 2 names the full form. So the class is the five-line form and the reviewer alone (ADV-2026-12-18-15 item 5: the class the rules give for the size). If the advisor reads the rules otherwise, the piece takes the architect's gate before the worker runs.
Change: in one commit on the branch `cut/readme-the-refined-front-page`, cut from origin/main at its head when the worker starts, the worker's script reads the fence of four backticks at the end of the filed ADV-2026-12-18-15, checks its size and sha256 against the figures below, asserts that the base file's text from the line `## License` to its end equals the fence's from the same line to its end byte for byte, and writes the fence as `README.md`. Nothing is typed, and no other file changes.
Tests+mutation: none; words only. No test, script or workflow on main reads the root `README.md`'s text: by the custodian's search at 3a41f4e3c49b03d19f18aca5964bd1f9dba2a42a of `scripts/` and `.github/` for `README.md`, 20 files hold the name, and each names another folder's README, writes a `README.md` of its own in a temporary repository for a test, or carries the file's name in a list (`scripts/plan/moved-map.mjs`). The pull request's own CI is the run.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no string the app shows; nothing on `release/v0.2`, whose README stays as the human's approval of ADV-2026-12-17-05 item 2 has it (ADV-2026-12-18-15 item 6); the reading of `QUICKSTART.md` and `CONTRIBUTING.md` (item 8), which is the evidence-reader's in this node and changes nothing; a picture of the app and the repository's description (item 9); no file of `frontends/shell/`, so the three rules of the human's design direction (ADV-2026-12-17-39 item 4) are not touched; the sitting folder is not touched; the app is not run.

## The page, as the worker's script must make it

The facts below were computed by the custodian's script at 3a41f4e3c49b03d19f18aca5964bd1f9dba2a42a from the filed ruling and from `README.md` at that commit.

- **The fence of ADV-2026-12-18-15** (the README, whole): 159 lines, 9086 bytes with each line's newline, sha256 `eb7171573386d777fa459b7f243863dfa8d3a326f399cdc6e36549cb5dc40479`, no carriage return; the ruling's item 2 gives the same three figures.
- **The base file:** `README.md`, 140 lines, 8759 bytes, sha256 `964a5225f87387a244c14487f9c1d76f3ea72080291dbc85e1d5d5ec54683fa7`, last changed by PR 437 (its commit ccb69b6cd708).
- **The text from `## License` to the end,** the same in the base and in the fence: 15 lines, 821 bytes, sha256 `1650b42525d2fbba37ba0384a154ab9e5da4f9655f24db7274e346d205ccace9`, as the ruling's item 2 gives it.
- If main's `README.md` has changed when the worker cuts the branch, the worker stops and reports its size and hash: the page replaces the file whole, and a base the advisor did not read is not replaced.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/main...HEAD` gives `README.md` alone, 116 added and 97 removed;
  - the head's `README.md` has the fence's size and sha256 above;
  - the text from `## License` to the end has the size and sha256 above, at the base and at the head;
  - `node scripts/plan/verify-cites.mjs` in the branch's worktree at the head, its exit code (ADV-2026-12-12-27 item 6);
  - one commit, signed off.
  No build, test or app run is made: the pull request's own CI is the run.
- **The class:** the five-line form, a worker by script from the fence, and the reviewer alone (the Scope line).
- **The reviewer, at the head** (ADV-2026-12-18-15 item 4):
  - compares the head's bytes with the fence as the filed ruling gives it, and the License text with the base's;
  - reads every sentence of the page against the code and the records at main's tip, the new words of item 3 among them, and says in so many words: that the page holds no claim the page before it did not hold; that no sentence is stale at main's tip; and that each in-page link names a heading that exists;
  - gives the three posture sentences below.
  A byte found different, or a sentence untrue, stale or new in substance, goes to the advisor before the merge request.
- **Posture** (ADV-2026-11-29-06). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under `capabilities/`), "changes nothing", "changes" or "cannot say", and whether the change reaches an integration binary.
- **Budget:** 45 minutes.
- **Gate range:** `origin/main...HEAD`. The pull request holds no record: the form, the gate report and the ledger stay in the custodian's records commits.
- **May claim:** that main's README is the page of ADV-2026-12-18-15, in the advisor's words, and that it holds no claim the page before it did not hold.
- **May not claim:** that v0.2.0 is released or has a date; anything of what `release/v0.2`'s own README says; any duration, rate or performance.
- **The merge** is the advisor's, after the gate, the pull request's CI and the advisor's merge check. The merge request carries the pull request's CI by run id and conclusion, the commit of main the branch was cut from, and the reviewer's gate by its path and gate-log row.

## Amendment 1 (closing records, 2026-12-18, ledger 1218zu)

The head merged as PR 451 (merge commit 4230420c23e5505ced3dbf30ef625620372a5199, head 4060e26b39b7727aff291e7286c401b5a25bd162) has 2 commits and, by `git diff --numstat` from the base, 117 lines added and 97 removed in `README.md`, not the one commit and the budget of 116 and 97 above. The second commit was ordered by ADV-2026-12-18-27 item 3, at the count of ADV-2026-12-18-29, after this form was committed. Recorded and taken by the merge check `state/consults/merge-checks/PR-451-4060e26b39b7.md` (4172 B, sha256 e62d866e70930757f860c8b6441a6c7acedeb24b5bf1c55a0902ecf9fc78a676), item 5.
