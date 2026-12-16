KERNEL DOC WORDS: PUBLISHED d47a1a1f9b821733810532500955239991d80066; base ab4d8300232cdb549c0240b3e71f644bca077cf9; +5/-3 over 1 file; non-comment changed lines 0; fmt exit 0; test exit 0; doc exit 0; cites exit 0

Restart pre-checks (all matched):
- approval.rs sha256 873b2e57...6b27b6 (the stopped report's "After" figure).
- Porcelain named approval.rs alone.
- HEAD was ab4d8300232cdb549c0240b3e71f644bca077cf9.
- df: D: 201836 MB free, C: 40639 MB free.

Steps 1 and 2 were not re-run. Their logs are w-02 to w-07 in D:/wt-data/kdoc-build-1216/w. Figures as they stand in the apply log (w-02):
- Fences: Old 57 bytes, New 233 bytes. Wrap width 98.
- Old sentence gone from the file: true.
- New sentence once in the new join: true.
- Join with New replaced by Old equals the old join: true.
- New line lengths: 91, 98, 97, 93, 29.
- sha256 before ed03584f95b78b0af200c43b2107905e030beacead3b119c148c634f76190c8b, after 873b2e577c178c02a00712b84ca846acf5e116bdc96716223e684c5537bc27b6.
- Old lines (3): "Comparison is byte-exact after trimming ASCII whitespace. **No case folding, no separator" / "smoothing, no path normalization** — every normalization inside a confirmation comparison is a" / "place "close enough" creeps in."
- New lines (5) are in the diff below.

Diff (`git diff <base> HEAD`), numstat 5 3 kernel/src/permission/approval.rs:
-//! Comparison is byte-exact after trimming ASCII whitespace. **No case folding, no separator
-//! smoothing, no path normalization** — every normalization inside a confirmation comparison is a
-//! place "close enough" creeps in.
+//! Comparison is byte-exact after the answer alone is trimmed of white space at both edges
+//! (`str::trim`, Unicode White_Space); the phrase is not trimmed, so a phrase that begins or ends
+//! with white space matches no answer and is refused. **No case folding, no separator smoothing,
+//! no path normalization** — every normalization inside a confirmation comparison is a place
+//! "close enough" creeps in.

Checks:
- diff --numstat: approval.rs alone, 5+3 = 8 lines (ceiling 10). Log w-03, rc=0.
- Non-`//!` changed lines: 0. Script w-05, log w-06, rc=0.
- `git diff --check`: log w-07, rc=0.
- `cargo fmt --all -- --check`: log w-08, exit 0. It ran before the restart, in the hold logged in m-01.
- `cargo test -p spatial-kernel --lib`: log w-09, exit 0. Result: 211 passed; 0 failed; 1 ignored.
- `cargo doc -p spatial-kernel --no-deps`: log w-10, exit 0.
- `verify-cites`: log w-11-cites.log, rc=0, PASS over 5505 files. It prints 307 loose references as advice (not failures).

Publish:
- ls-remote: d47a1a1f9b821733810532500955239991d80066 refs/heads/cut/kernel-approval-module-doc-trim-sentence.
- Porcelain after the publish: empty. No pull request opened.

df at each check:
- Before step 3: D: 201836, C: 40639.
- After the test run: D: 199680, C: 40670.
- After the doc run: D: 199368, C: 40658.
- At the end: D: 198593, C: 40651. All above the floors.

Files read: the w logs, the hold log m-01, and the commit diff output. I did not re-read the form after the restart. The apply script of the stopped run had already checked its fences.
Paths needed and not given: none.
Departures from the brief or form: none. The fmt run (w-08) was done before the restart, and I accepted its rc=0 log rather than re-running it.

REPORT PATH: state/consults/gates/2026-12-16-kernel-approval-module-doc-trim-sentence-build-worker-restart-report.md
No call was refused.
