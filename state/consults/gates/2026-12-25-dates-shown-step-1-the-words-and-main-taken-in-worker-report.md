DATES SHOWN, STEP 1, THE WORDS AND MAIN TAKEN IN: head 4d9f1a0c0e4a759fcb4c69870dacd4e80f7360ff; words commit 1e36d646a, 16 pairs of 16, code lines changed 0; merge parents 1e36d646a and ec90dd9fb, conflicts 0; the piece's change unchanged yes; literal skp/0.22 in every place yes; engine 634 passed 0 failed; kernel 644 passed 0 failed; protocol 69 passed 0 failed; tsc 0; vitest 1924 of 1924; cites 0, quotes 0, test-claims 0, mutation 0; published yes; size 1143 insertions, 250 deletions in 52 files; floors held yes

STEP 1 (words commit 1e36d646a, from 8fcd5c480, status was empty)
- One script (w/apply4.mjs) counted every old text first and wrote nothing until all counts matched. Multi-line olds (4c, 4d, 4e) were found with breaks and comment marks removed, then re-wrapped as their neighbours are. It also did the two moves and the two new lines of 2c.
- After the write (w/post.mjs): each new text stands `count` times; each old text stands 0 times, except 5-paragraph (inside its new text, per moves.md) and 4f (inside its new text). 5-paragraph line: 1904 bytes, sha256 matches. 5-comment line: 4942 bytes, sha256 matches.
- `git diff --stat`: 10 files (KNOWN-LIMITATIONS.md, engine/README.md, engine/src/attributes.rs, engine/src/predicate.rs, engine/tests/live_projection.rs, frontends/shell/src/attributes/values.ts, kernel/src/publish/mod.rs, kernel/tests/skp_projection.rs, protocol/skp/SKP-V0.md, protocol/skp/src/v0/commands.rs), 34 insertions, 29 deletions.
- Every changed line of `git diff -U0` in the .rs and .ts files begins with `//` after its spaces (a grep for any other line printed nothing). `git diff --check` rc=0. `cargo fmt --all --check` rc=0.

STEP 2 (merge commit 4d9f1a0c0, parents 1e36d646a and ec90dd9fb)
- `git merge --no-ff --no-commit ec90dd9fb` had no conflict.
- The diff from 750fc688f to the words commit and the diff from M to the merged tree are equal (1776 lines each, index lines and hunk headers left out). `--numstat` is equal (52 files).
- KNOWN-LIMITATIONS.md: without items 46 and 112 the merged file equals main's. Items 46 and 112 equal the branch's. 96 items, no number twice.
- Literal: SKP_VERSION in protocol/skp/src/v0/mod.rs:180 is "skp/0.22". The shell types.ts and client.ts use it. All 12 request fixtures in protocol/skp/tests/data, the 3 conformance fixture files and tests/fixtures.rs carry "skp/0.22". Sections 10.1 to 15.1 of SKP-V0.md say "compared against skp/0.22". 7.1 and 9.1 name 0.1 and 0.6, so they stay history, unchanged from main.
- Places that still name 0.21, each one word for why:
  - SKP-V0.md line 111, §8 entry 0.21, mechanics lines 1271, 1281 and 1293, and the version lists in 10.1 to 15.1: history.
  - conformance README lines 122 to 128: history.
  - protocol/skp/tests/fixtures.rs:1090, the mutation note "the literal back to skp/0.21": mutation.
  - commands.rs lines 100, 107 and 120, v0/mod.rs lines 173 and 175, and kernel/src/skp.rs:2100: since-version tag of the other_geo_keys member.
  - shell types.ts lines 69, 72 and 82, DescribeSummary.tsx:50, describeSummaryText.ts:148, and the test names and labels in DescribeSummary.test.tsx:185, describeSummaryText.test.ts:256 and fixtures.test.ts:122 and 618: since-version tag.
  - Under state/, governance/ and site/: records.
  - No present-tense claim that 0.21 is today's literal was found.
- Walkthrough: only rows AC1 and AC2 differ from main (MANUAL-WALKTHROUGH.md line 2035). `git diff --cached --check` against M rc=0. No lockfile and no Cargo.toml differs from main.

STEP 3 (main's changes since 750fc688f, by reading)
- Main's changes touch the name-in-file piece, the failed-load piece and the tile-stream notes.
- None of main's added lines in tests, fixtures or comments uses a date column as a refused column, and none lists the shown types.
- frontends/shell/src/App.loadFailed.test.tsx:44 has a generic `field(name, arrow_type, projectable)` helper that uses no date type. It stays true.
- kernel/src/skp.rs:2209 to 2210 says "Float32, dictionary or Date32 column is still refused at publish". That is the piece's own comment and is true.
- The e2e hits for "Date" are `Date.now()`.
- Item 112 of KNOWN-LIMITATIONS.md is the piece's own text and is not main's.
- No test went red for this reason.

STEP 4 (one hold, granted after a wait behind another turn; floor1 rc=0, floor2 rc=0, release rc=0; logs in w/)
- engine: 634 passed, 0 failed, exit 0.
- kernel: 644 passed, 0 failed, exit 0.
- skp: 69 passed, 0 failed, exit 0.
- `npm run build` exit 0. `npx tsc --noEmit` exit 0.
- `npx vitest run`: 156 files and 1924 tests passed, exit 0. The noticeDeterminism test did not run over its limit.

STEP 5 (from the worktree root)
- verify-cites: rc=0. "verify:cites PASS — every rooted (in-tree) path:line reference across 6863 file(s) resolves. (329 loose reference(s) advised above.)"
- verify-quotes: rc=0. "verify:quotes PASS — 508 checked, 476 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 990 ruling cites resolved, 0 ruling-cite errors."
- verify-test-claims: rc=0. "verify:test-claims PASS — all 1504 claimed test(s) across 431 file(s) exist or are planned, superseded or withdrawn (71 planned, 67 superseded, 17 withdrawn, advisory)."
- verify-mutation (base ec90dd9fb, head 4d9f1a0c0): rc=0. "verify:mutation PASS — all 14 new test(s) have a recorded mutation naming them."

STEP 6: `git push origin cut/dates-shown-step-1` in its own call. `git ls-remote` shows the remote head 4d9f1a0c0e4a759fcb4c69870dacd4e80f7360ff, equal to mine. `git status --porcelain` is empty.

STEP 7: `git diff --shortstat ec90dd9fb...HEAD` gives 52 files changed, 1143 insertions(+), 250 deletions(-). The `--numstat` lines are in w/ (not saved to a file; the largest are kernel/tests/skp_projection.rs 266/15, frontends/shell/src/attributes/datesShown.test.tsx 128/0, engine/tests/live_projection.rs 104/0, engine/src/attributes.rs 87/50, engine/src/fixture.rs 81/2, kernel/src/publish/mod.rs 65/7, protocol/skp/SKP-V0.md 42/8, values.ts 37/5, engine/src/predicate.rs 34/4).

DEPARTURES
- The first verify-quotes run, under my own `timeout 590`, wrote an empty log and no exit code. I re-ran it without my timeout and it passed (rc=0, log w/verify-quotes2.log). The empty first log is w/verify-quotes.log.
- While editing 4f by sed I clobbered one comment line, then restored it by Edit before the commit. The committed diff is as described above.
- The words commit has a small wrap effect in engine/src/predicate.rs lines 14 to 17. The "(see [`identity_alias_ambiguity`])" reference now breaks across two comment lines.
- I did not run `git diff -U0` against a stricter definition of "wrapped as neighbours are". A few long single lines (values.ts:56, engine/README.md:396, SKP-V0.md bullets) were edited in place without re-wrapping, because they were already long.

Off-scope, not done: nothing.

Model: claude-sonnet-5-5, no override. No context handoff received or produced.
Self-check of the four classes: cross-module code uses the other side's real interface (no code written); every completion claim points to a log or script in w/; no user-facing message was added; every required test reached its assertion (the suites ran whole, with counts above).

REPORT PATH: state/consults/gates/2026-12-25-dates-shown-step-1-the-words-and-main-taken-in-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it came. The custodian compared the head, its two parents, the published branch, the size and the ten files of the words commit with git, saw by script that no line of code changed in that commit, and compared the counts of the suites with the worker's logs: they are equal.
