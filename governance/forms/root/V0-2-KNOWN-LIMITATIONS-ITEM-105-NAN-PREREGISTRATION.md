# KNOWN-LIMITATIONS item 105 on release/v0.2: a filter on a floating-point column that holds NaN (known-limitations-item-105-nan-on-release-v0-2) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main ac795b05ea35b19d75348739de4eaccb7d461330 and `release/v0.2` 23730b73d63f448380cf5ee03deb9edd7febb505. Everything below is paraphrase unless it is marked verbatim. The item is made by the worker's script from the fence of ADV-2026-12-19-23, filed on main. Rulings are cited by id and item. Each is the advisor's under the delegation of 2026-11-13, and none of their words is the human's except where a ruling marks them so. The approval of ADV-2026-12-19-11 is the human's.*

## The five lines

Authority: the human's approval of ADV-2026-12-19-11, that v0.2 ships holding the NaN filter fault and says so (`state/directives/2026-12-19-the-humans-message-adv-2026-12-19-11-approved-v0-2-ships-holding-the-nan-fault-and-says-so.md`). ADV-2026-12-19-23 items 1 to 4, which give the item's words, its place on the branch, its figures and the piece's class, and make it the last piece before the candidate is built (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-23-known-limitations-item-105-on-release-v0-2-the-words-and-the-piece-that-carries-them.md`).
Scope: `KNOWN-LIMITATIONS.md` on `release/v0.2`, 1 file; declared line budget 4 added and 0 removed by numstat: the fence's lines, inserted directly after line 265, the comment line that ends item 104 (item 104 is line 262), and before line 266, the empty line that stands before the heading `## In v0.2.0, since v0.1.0` (line 267), all at 23730b73d63f448380cf5ee03deb9edd7febb505. Over it the piece stops.
Change: in one commit on the branch `cut/known-limitations-item-105-nan-on-release-v0-2`, cut from `origin/release/v0.2` at its tip when the worker starts, the worker's script makes the change; no text is typed. The script reads the fence of ADV-2026-12-19-23 from the filed ruling at `origin/main` and checks its size and hash. It finds item 104 as the one line that begins `104. **`, then the comment as the first line after it that begins, after spaces, with `<!--`. It checks that the comment is line 265, that the line after it is empty and that the line after that is the heading. It inserts the fence directly after the comment line, and every other byte of the base file stays as it is. The pull request's base is `release/v0.2`; nothing is merged from main into it (ADV-2026-12-19-23 item 4).
Tests+mutation: none; words only. By the custodian's search of `scripts/` and `.github/` at both tips for `KNOWN-LIMITATIONS`, which finds the same five files at each: the Rust workflow names the file in a comment; `scripts/plan/moved-map.mjs` lists its name among the files at the root; `scripts/plan/rotate-plan-summaries.mjs` reads it only to see whether an item a summary names is present as a line `<n>. **`; the two plan tests that name it build their own files or read cites at their own pinned commits; `scripts/plan/verify-cites.mjs` checks only that each cited line is within its file, so no cite into the file stops resolving when lines are inserted. The pull request's own CI is the run.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no string the app shows; no other line of the file; the release notes, which are the human's (ADV-2026-12-19-23 item 5); nothing on main, whose item 105 stands as it reads until the containment merges there (ADV-2026-12-19-23 item 5); no file of `frontends/shell/`, so the three rules of the human's design direction (ADV-2026-12-17-39 item 4) are not touched; the sitting folder is not touched; no build is made and the app is not run.

## The item, as the worker's script must make it

The facts below were computed by the custodian's script at main ac795b05ea35b19d75348739de4eaccb7d461330 and `release/v0.2` 23730b73d63f448380cf5ee03deb9edd7febb505, from the advisor's file of ADV-2026-12-19-23, which is filed on main byte for byte, and the branch's file.

- **The fence of ADV-2026-12-19-23:** the lines strictly between its two lines that are exactly four backticks: 4 lines, 5042 bytes, sha256 `f6b246c0fa5f1db99f7dfff8c3e507efd97a6401ec7a521ac87aadee001fba8b`, each line ending in one newline; its first line begins `105. **`. These are the figures of ADV-2026-12-19-23 item 3.
- **The base file:** `KNOWN-LIMITATIONS.md` at 23730b73d63f448380cf5ee03deb9edd7febb505, 660 lines, 317112 bytes, sha256 `6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50`, ending with a newline.
- **The head file the change makes from that base:** 664 lines, 322154 bytes, sha256 `4e09056e4520dcbfd3d93094d558351609bcc7fbfad151b0803acc180639ba78`. These are the figures of ADV-2026-12-19-23 item 3. If the branch's file has changed when the worker cuts the branch, the worker stops before any change and reports both files' figures, and the custodian takes it to the advisor.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/release/v0.2...HEAD` gives `KNOWN-LIMITATIONS.md` alone, 4 added and 0 removed;
  - the head's file is the base's file with the fence inserted after line 265, byte for byte;
  - the head file's lines, size and sha256 are those above;
  - a line beginning `105. **` occurs once in the head's file;
  - `node scripts/plan/verify-cites.mjs` in the branch's worktree at the head, with the tool's longest time limit, and its exit code (ADV-2026-12-12-27 item 6);
  - one commit, signed off.
  No build, test or app run is made: the pull request's own CI is the run.
- **The class:** the five-line form, a worker by script from the fence, and the reviewer alone (ADV-2026-12-19-23 item 4).
- **The reviewer** (ADV-2026-12-19-23 item 4, which says, verbatim: "The reviewer gates it and reads each clause of the four lines against the reports the comment names, which are on main, and against the branch's code; with the three posture sentences."):
  - compares the head's file against the base and the fence as the filed ruling gives it;
  - reads each clause of the item's four lines, from the line that begins `105.` to the comment that ends it, against the reports the comment names, which are on main, or the branch's code by its own reading, and gives each line's count of clauses that hold apart;
  - sends a clause it finds untrue, or cannot settle, to the advisor through the custodian before any change.
- **Posture** (ADV-2026-11-29-06). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under `capabilities/`), "changes nothing", "changes" or "cannot say", in so many words, and whether the change reaches an integration binary.
- **The merge:** the advisor's, into `release/v0.2` by a merge commit; it is the last piece before the candidate is built (ADV-2026-12-19-23 item 4).
- **Budget:** 45 minutes.
