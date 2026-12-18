# KNOWN-LIMITATIONS item 104 on release/v0.2: a decimal column above precision 38 (known-limitations-item-104-wide-decimal-on-release-v0-2) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 27b730d2bba729237a464926418070e4848fdd91 and `release/v0.2` 728a6fbe47d19fb21bea694fc8aff7cdf1886c32. Everything below is paraphrase unless it is marked verbatim. The item is made by the worker's script from the first fence of ADV-2026-12-18-49, filed on main. Rulings are cited by id and item. Each is the advisor's under the delegation of 2026-11-13, and none of their words is the human's except where a ruling marks them so. The approval of ADV-2026-12-18-44 is the human's.*

## The five lines

Authority: the human's approval of ADV-2026-12-18-44, that v0.2 ships holding the wide-decimal fault and says so (`state/directives/2026-12-18-the-humans-message-adv-2026-12-18-44-approved-v0-2-ships-holding-the-wide-decimal-fault-and-says-so.md`). ADV-2026-12-18-49 items 2 to 5, which give the item's words, its place on the branch, the piece's class and its order before the version piece (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-49-the-humans-approval-of-adv-2026-12-18-44-placed-item-104-on-release-v0-2-and-main-two-docs-pieces.md`).
Scope: `KNOWN-LIMITATIONS.md` on `release/v0.2`, 1 file; declared line budget 6 added and 0 removed by numstat: the fence's lines, inserted directly after line 259, the comment line that ends item 85's paragraph "In v0.2.0 (not in the v0.1.0 artifact above)" (item 85 is line 253, the paragraph line 258), and before line 260, the empty line that stands before the heading `## In v0.2.0, since v0.1.0` (line 261), all at 728a6fbe47d19fb21bea694fc8aff7cdf1886c32. Over it the piece stops.
Change: in one commit on the branch `cut/known-limitations-item-104-wide-decimal-on-release-v0-2`, cut from `origin/release/v0.2` at its tip when the worker starts, the worker's script makes the change; no text is typed. The script reads the first fence of ADV-2026-12-18-49 (item 2's) from the filed ruling at `origin/main` and checks its size and hash. It finds item 85 as the one line that begins `85. `, then the paragraph as the first line after it holding `**In v0.2.0 (not in the v0.1.0 artifact above).**`, then the comment as the next line that begins, after spaces, with `<!--`. It checks that the line after the comment is empty and that only empty lines stand between it and the heading. It inserts the fence directly after the comment line, and every other byte of the base file stays as it is. The pull request's base is `release/v0.2`; nothing is merged from main into it (ADV-2026-12-18-49 item 4).
Tests+mutation: none; words only. By the custodian's search of `scripts/` and `.github/` at both tips for `KNOWN-LIMITATIONS`: the Rust workflow names the file in a comment; `scripts/plan/rotate-plan-summaries.mjs` reads it only to see whether an item a summary names is present as a line `<n>. **`; `scripts/plan/verify-cites.mjs` checks only that each cited line is within its file, so no cite into the file stops resolving when lines are inserted. The pull request's own CI is the run.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no string the app shows; no other line of the file; nothing on main, whose item 104 and 105 are the piece `known-limitations-items-104-and-105-on-main` under its own form; the version piece is not touched, and it merges after this one (ADV-2026-12-18-49 item 5); no file of `frontends/shell/`, so the three rules of the human's design direction (ADV-2026-12-17-39 item 4) are not touched; the sitting folder is not touched; no build is made and the app is not run.

## The item, as the worker's script must make it

The facts below were computed by the custodian's script at main 27b730d2bba729237a464926418070e4848fdd91 and `release/v0.2` 728a6fbe47d19fb21bea694fc8aff7cdf1886c32, from the filed ADV-2026-12-18-49 and the branch's file.

- **The fence of ADV-2026-12-18-49 item 2:** 6 lines, 3469 bytes, sha256 `2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846`, each line ending in one newline; its first line is empty and its second starts at column 0, as the ruling says.
- **The base file:** `KNOWN-LIMITATIONS.md` at 728a6fbe47d19fb21bea694fc8aff7cdf1886c32, 654 lines, 313643 bytes, sha256 `f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610`, ending with a newline.
- **The head file the change makes from that base:** 660 lines, 317112 bytes, sha256 `6440da4ad784160450506afb6a1cc442dc3a06a1a665856c26210c1b699f3f50`. These are the figures of ADV-2026-12-18-49 item 3. If the branch's file has changed when the worker cuts the branch, the worker stops before any change and reports both files' figures, and the custodian takes it to the advisor.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/release/v0.2...HEAD` gives `KNOWN-LIMITATIONS.md` alone, 6 added and 0 removed;
  - the head's file is the base's file with the fence inserted after line 259, byte for byte;
  - the head file's lines, size and sha256 are those above;
  - a line beginning `104. **` occurs once in the head's file;
  - `node scripts/plan/verify-cites.mjs` in the branch's worktree at the head, with the tool's longest time limit, and its exit code (ADV-2026-12-12-27 item 6);
  - one commit, signed off.
  No build, test or app run is made: the pull request's own CI is the run.
- **The class:** the five-line form, a worker by script from the fence, and the reviewer alone (ADV-2026-12-18-49 item 4).
- **The reviewer** (ADV-2026-12-18-49 item 4, which says, verbatim: "The reviewer reads the bytes against this ruling, and each clause of the item's second, third and fourth lines against the two runs' reports or the branch's code by its own reading, and says how many hold."):
  - compares the head's file against the base and the fence as the filed ruling gives it;
  - reads each clause of the item's lines, from the line that begins `104.` to the comment that ends it, against the two runs' reports (`state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md` and `state/consults/2026-12-18-wide-decimal-run-at-v0-1-0-with-polygon-files-tester-report.md`, on main) or the branch's code by its own reading, and gives each line's count of clauses that hold apart, so that the ruling's count can be read whichever lines it names;
  - sends a clause it finds untrue, or cannot settle, to the advisor through the custodian before any change;
  - if it is also the reviewer of the main piece, reads item 104's clauses once for both, the bytes being the same (ADV-2026-12-18-49 item 6).
- **Posture** (ADV-2026-11-29-06). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under `capabilities/`), "changes nothing", "changes" or "cannot say", in so many words, and whether the change reaches an integration binary.
- **The merge:** the advisor's, into `release/v0.2`, before the version piece (ADV-2026-12-18-49 item 5).
- **Budget:** 45 minutes.
