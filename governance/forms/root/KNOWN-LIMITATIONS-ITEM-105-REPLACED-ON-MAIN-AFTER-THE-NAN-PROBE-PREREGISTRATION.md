# KNOWN-LIMITATIONS item 105 replaced on main after the NaN probe (known-limitations-item-105-replaced-on-main-after-the-nan-probe) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 14d8bfbd39e8187ff526aad08bb71f50680b5285. Everything below is paraphrase unless it is marked verbatim. The item is made by the worker's script from the one fence of ADV-2026-12-19-09, filed on main. Rulings are cited by id and item. Each is the advisor's under the delegation of 2026-11-13, and none of their words is the human's except where a ruling marks them so.*

## The five lines

Authority: ADV-2026-12-19-08 items 1 and 2, which grade the fault S1, give item 105's new words as the ruling's fence, the lines they replace, the figures before and after, and the piece's class (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-08-the-nan-fault-is-s1-item-105-replaced-on-main-by-a-docs-piece-one-more-run-at-the-v0-1-0-tag-on-polygons.md`). ADV-2026-12-19-09 replaces that ruling's fence and its item 2's figures, and nothing else of it (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-09-item-105s-words-for-main-one-clause-of-the-comment-made-plain-it-replaces-the-fence-of-adv-2026-12-19-08.md`); the fence used is -09's. -08's item 4 keeps `release/v0.2` out of it, and its item 5 leaves the containment to a later ruling.
Scope: `KNOWN-LIMITATIONS.md` on main, 1 file; declared line budget 3 added and 3 removed by numstat: lines 640 to 642, item 105, the file's last three lines at 14d8bfbd39e8187ff526aad08bb71f50680b5285, replaced by the ruling's fence. Over it the piece stops.
Change: in one commit on the branch `cut/known-limitations-item-105-replaced-on-main`, cut from `origin/main` at its head when the worker starts, the worker's script makes the change; no text is typed. The script reads ADV-2026-12-19-09's one fence, the lines strictly between the line that is exactly four backticks and the next such line, from the filed ruling at the branch's base, and checks its size and hash. It finds item 105 as the one line that begins `105. **`, checks that it is line 640 and that the file's last line is line 642, the one that begins, after spaces, with `<!--` and ends with `-->`, and replaces lines 640 to 642 with the fence. Every other byte of the base file stays as it is.
Tests+mutation: none; words only. By the custodian's search of `scripts/` and `.github/` at main for `KNOWN-LIMITATIONS`: the Rust workflow names the file in a comment; `scripts/plan/moved-map.mjs` lists it among the root's files; `scripts/plan/rotate-plan-summaries.mjs` reads it only to see whether an item a summary names is present as a line `<n>. **`, and item 105 stays present; two test files of `scripts/plan/` name it for their own fixtures and for cites pinned at past commits; `scripts/plan/verify-cites.mjs` checks only that each cited line is within its file, and the file keeps its 642 lines. The pull request's own CI is the run.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no string the app shows; no other line of the file, item 104 included; nothing on `release/v0.2` (ADV-2026-12-19-08 item 4); the fault's containment, whose shape and class the advisor rules after the architect's second reading (item 5); the wide decimal's containment, which takes main in after this piece merges (item 2); the run at the v0.1.0 tag on polygons (item 3); the fault's own node, which this item closes nothing of; no file of `frontends/shell/`, so the three rules of the human's design direction (ADV-2026-12-17-39 item 4) are not touched; the sitting folder is not touched; no build is made and the app is not run. Main's next free item number stays 106.

## The item, as the worker's script must make it

The facts below were computed by the custodian's script at main 14d8bfbd39e8187ff526aad08bb71f50680b5285, from the filed ADV-2026-12-19-09 and main's file, and each equals the ruling's own figure.

- **The fence of ADV-2026-12-19-09 (item 105):** 3 lines, 3932 bytes, sha256 `ccfacdbf3475d6f5bca320063cc2d0bcd188fa95fc280629a7e852bf1a2f81f4`, each line ending in one newline, no carriage return; its first line begins `105. **`.
- **The base file:** `KNOWN-LIMITATIONS.md` at 14d8bfbd39e8187ff526aad08bb71f50680b5285, 642 lines, 346473 bytes, sha256 `0e5c96618cbcf31ffc66a8d75564a98cdee8bbe5f9efd768ee1cc380ff2f3fd1`, ending with a newline; line 640 begins `105. **`.
- **The head file the change makes from that base:** the base's lines 1 to 639, then the fence: 642 lines, 347925 bytes, sha256 `e613fa87f257f0459ef41c5308e5b6af52dbb0c740d79395621551b85a619e6c`. If main's file has changed when the worker starts, the worker stops before any change and reports both files' figures, and it comes to the advisor (ADV-2026-12-19-08 item 2).

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/main...HEAD` gives `KNOWN-LIMITATIONS.md` alone, 3 added and 3 removed;
  - the head's file is the base's lines 1 to 639 followed by the fence, byte for byte;
  - the head file's lines, size and sha256 are those above;
  - a line beginning `104. **` and a line beginning `105. **` each occur once in the head's file;
  - `node scripts/plan/verify-cites.mjs` in the branch's worktree at the head, with the tool's longest time limit, and its exit code (ADV-2026-12-12-27 item 6);
  - one commit, signed off.
  No build, test or app run is made: the pull request's own CI is the run.
- **The class:** the five-line form, a worker by script from the fence, and the reviewer alone (ADV-2026-12-19-08 item 2).
- **The reviewer** (ADV-2026-12-19-08 item 2):
  - compares the head's file against the base and the fence as the filed ruling gives it;
  - reads each clause of the item's first two lines against the two reports the comment names, `state/consults/2026-12-19-nan-row-group-statistics-probe-tester-report.md` and `state/consults/2026-12-18-wide-decimal-run-at-release-v0-2-and-main-tester-report.md`, and gives the count that hold;
  - reads each clause of the comment against what it names, and gives the count that hold;
  - sends a clause it finds untrue, or cannot settle, to the advisor through the custodian before anything changes.
- **Posture** (ADV-2026-11-29-06). The custodian's reading of the path: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under `capabilities/`), "changes nothing", "changes" or "cannot say", in so many words, and whether the change reaches an integration binary.
- **The order:** the piece goes now, behind nothing (ADV-2026-12-19-08 item 2).
- **Budget:** 45 minutes.

### Amendment 1

Made after the reviewer's gate on the piece (`state/consults/gates/2026-12-19-known-limitations-item-105-replaced-on-main-build-reviewer.md`, PASS WITH NOTES), whose two clauses it could not settle went to the advisor as the form orders. The words below are references and figures only; the rulings' words are the advisor's under the delegation of 2026-11-13, and none is the human's.

1. ADV-2026-12-19-12 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-12-item-105s-words-for-main-after-the-reviewers-gate-its-two-open-clauses-ruled-and-the-two-runs-filed-since.md`) replaces the fence and the figures of ADV-2026-12-19-09, and ADV-2026-12-19-13 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-13-item-105s-words-for-main-three-clauses-that-a-later-filing-would-make-untrue.md`) replaces those of -12. The fence is -13's: 3 lines, 4889 bytes, sha256 ed1816c7b9578359e216af1b1ade3fba88f1d3a73881da52273649c2b3bebf48. Main's file after the piece: 642 lines, 348882 bytes, sha256 967cf8fa3e5d7631a6a18420eb0be8dff1b1c4decb1bc518f287e3857425cef6. The base, the place and the numstat of 3 added and 3 removed stand.
2. The worker commits that fence by script on the piece's branch, as a second commit; then the reviewer reads narrowly, as ADV-2026-12-19-12 item 5 has it, on that fence.
