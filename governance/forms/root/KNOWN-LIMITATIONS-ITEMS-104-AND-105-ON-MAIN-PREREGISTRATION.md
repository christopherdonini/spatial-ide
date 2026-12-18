# KNOWN-LIMITATIONS items 104 and 105 on main: a decimal column above precision 38, and a greater-than filter keeping NaN rows (known-limitations-items-104-and-105-on-main) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 27b730d2bba729237a464926418070e4848fdd91. Everything below is paraphrase unless it is marked verbatim. The items are made by the worker's script from the two fences of ADV-2026-12-18-49, filed on main. Rulings are cited by id and item. Each is the advisor's under the delegation of 2026-11-13, and none of their words is the human's except where a ruling marks them so. The approval of ADV-2026-12-18-44 is the human's.*

## The five lines

Authority: the human's approval of ADV-2026-12-18-44 (`state/directives/2026-12-18-the-humans-message-adv-2026-12-18-44-approved-v0-2-ships-holding-the-wide-decimal-fault-and-says-so.md`). ADV-2026-12-18-49 items 2 and 6, which give item 104's words, both items' places on main, the fence of item 105 with its empty line, and the piece's class (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-49-the-humans-approval-of-adv-2026-12-18-44-placed-item-104-on-release-v0-2-and-main-two-docs-pieces.md`). ADV-2026-12-18-48 items 2, 4 and 5, whose fence for item 105 stands byte for byte and whose reviewer reads item 105 against main's code (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-48-item-105-nan-under-greater-than-ruled-for-main-a-docs-piece-the-architects-run-2-line-taken.md`); its item 3, and what its item 6 says of the piece, are replaced by ADV-2026-12-18-49 item 6.
Scope: `KNOWN-LIMITATIONS.md` on main, 1 file; declared line budget 10 added and 0 removed by numstat: item 104's 6 lines, inserted directly after line 241, the comment line that ends item 85's paragraph "On `main` (not the v0.1.0 artifact above)" (item 85 is line 235, the paragraph line 240), and before line 242, the empty line that stands before the heading `## On main since v0.1.0 — not in any release yet` (line 243); and item 105's 4 lines, the first empty, after the file's last line (line 632), all at 27b730d2bba729237a464926418070e4848fdd91. Over it the piece stops.
Change: in one commit on the branch `cut/known-limitations-items-104-and-105-on-main`, cut from `origin/main` at its head when the worker starts, the worker's script makes the change; no text is typed. The script reads the two fences of ADV-2026-12-18-49 (item 2's and item 6's) from the filed ruling at the branch's base and checks each one's size and hash. It finds item 85 as the one line that begins `85. `, then the paragraph as the first line after it holding ``**On `main` (not the v0.1.0 artifact above).**``, then the comment as the next line that begins, after spaces, with `<!--`. It checks that the line after the comment is empty and that only empty lines stand between it and the heading. It inserts the first fence directly after the comment line and appends the second at the end of the file, which ends with a newline. Every other byte of the base file stays as it is.
Tests+mutation: none; words only. By the custodian's search of `scripts/` and `.github/` at main for `KNOWN-LIMITATIONS`: the Rust workflow names the file in a comment; `scripts/plan/rotate-plan-summaries.mjs` reads it only to see whether an item a summary names is present as a line `<n>. **`; `scripts/plan/verify-cites.mjs` checks only that each cited line is within its file, so no cite into the file stops resolving when lines are inserted. The pull request's own CI is the run.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no string the app shows; no other line of the file; nothing on `release/v0.2`, whose item 104 is the piece `known-limitations-item-104-wide-decimal-on-release-v0-2` under its own form, and which does not take item 105 (ADV-2026-12-18-48 item 6); the containment of the fault, which goes first on main under its own form and rewrites item 104 when it merges (ADV-2026-12-18-49 item 7); the fault's own node, which the items close nothing of (ADV-2026-12-18-48 item 5); no file of `frontends/shell/`, so the three rules of the human's design direction (ADV-2026-12-17-39 item 4) are not touched; the sitting folder is not touched; no build is made and the app is not run. Main's next free item number stays 106 (ADV-2026-12-18-49 item 6).

## The items, as the worker's script must make them

The facts below were computed by the custodian's script at main 27b730d2bba729237a464926418070e4848fdd91, from the filed ADV-2026-12-18-49 and main's file.

- **The fence of ADV-2026-12-18-49 item 2 (item 104):** 6 lines, 3469 bytes, sha256 `2f7916c84fac505a11c68950f9d7d9cc5cb58aba66ad234baadcc8ffae87f846`, each line ending in one newline; its first line is empty and its second starts at column 0.
- **The fence of ADV-2026-12-18-49 item 6 (item 105):** 4 lines, 2481 bytes, sha256 `193d9ee792a42a1676fbf5160f292a70bb4442741b8959c56235bafb4c2c0b28`, each line ending in one newline; its first line is empty, and its other lines are the fence of ADV-2026-12-18-48 item 2 byte for byte.
- **The base file:** `KNOWN-LIMITATIONS.md` at 27b730d2bba729237a464926418070e4848fdd91, 632 lines, 340523 bytes, sha256 `8dff6fbe267f6eb15b8c4d461d4991e6a392639b79fec8057246a80adb617388`, ending with a newline.
- **The head file the change makes from that base:** 642 lines, 346473 bytes, sha256 `0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1`. These are the figures of ADV-2026-12-18-49 item 6. If main's file has changed when the worker starts, the worker stops before any change and reports both files' figures, and it comes to the advisor (ADV-2026-12-18-49 item 6).

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/main...HEAD` gives `KNOWN-LIMITATIONS.md` alone, 10 added and 0 removed;
  - the head's file is the base's file with the first fence inserted after line 241 and the second appended, byte for byte;
  - the head file's lines, size and sha256 are those above;
  - a line beginning `104. **` and a line beginning `105. **` each occur once in the head's file;
  - `node scripts/plan/verify-cites.mjs` in the branch's worktree at the head, with the tool's longest time limit, and its exit code (ADV-2026-12-12-27 item 6);
  - one commit, signed off.
  No build, test or app run is made: the pull request's own CI is the run.
- **The class:** the five-line form, a worker by script from the fences, and the reviewer alone (ADV-2026-12-18-49 item 6).
- **The reviewer:**
  - compares the head's file against the base and the two fences as the filed ruling gives them;
  - for item 104, reads its clauses as the form of `known-limitations-item-104-wide-decimal-on-release-v0-2` says, once for both pieces if it is the same reviewer and the bytes are the same (ADV-2026-12-18-49 item 6), and against main's code where it reads code;
  - for item 105, reads each clause against main's code (ADV-2026-12-18-48 item 4) and the run's report it names, and gives the count that hold;
  - sends a clause it finds untrue, or cannot settle, to the advisor through the custodian before any change.
- **Posture** (ADV-2026-11-29-06). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under `capabilities/`), "changes nothing", "changes" or "cannot say", in so many words, and whether the change reaches an integration binary.
- **The order:** the piece does not wait for the containment's form; `release/v0.2`'s own work has first call on the agents (ADV-2026-12-18-49 item 6).
- **Budget:** 45 minutes.
