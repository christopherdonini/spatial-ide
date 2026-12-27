# The numbers that main's KNOWN-LIMITATIONS shows on a rendered page (the-items-of-known-limitations-show-other-numbers-on-a-rendered-page) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Everything below is paraphrase, but for the comment line in the fence, which is the one ruled for the release branch.*

## The five lines

Authority: ADV-2026-12-26-56, item 1 for the line and item 3 for main (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-56-the-numbers-that-known-limitations-shows-on-a-rendered-page.md`).
Scope: 1 file, `KNOWN-LIMITATIONS.md`; declared line budget 5 lines, all added. A sixth line, a removed line or a second file stops the piece.
Change: in one commit, by a script and never by typing: the comment line below goes in at column 0, directly before the first line of each of items 29, 30, 64, 86 and 105, with that item's number in both places.
Tests+mutation: a count by script against the page as GitHub renders it, at the base and at the head. At the base 49 of the 103 items show another number than the file gives them; at the head none. The control is the base itself. The pull request's own CI is the run.
Out-of-scope: every word of every item, and the notes under them; the order of the items; the twelve lines of this kind that the file already has; QUICKSTART.md, the README and the walkthrough; the file at the tag v0.2.0 and on `release/v0.2`; any code, test, ADR, security posture or guarantee of the product.

## The line

```text
<!-- A line at column 0, so that item <n> starts its own list and renders as <n> (as for item 42, PR #215 gate 1, D-2). -->
```

## Why these five places

A list on a rendered page takes its first item's number and counts on by itself. Where the next item in the file does not follow by one, the page goes on counting and shows another number, until something at column 0 ends the list. On main the count breaks off before 29, 30, 64, 86 and 105. On the release branch it was before 29, 30, 64, 88 and 91: the two files do not hold the same items, so the places were counted anew.

## The checks, the gate and the claims

- **By script at the head, before the branch is published:** numstat 5 and 0, the one path; the head's file with the five lines taken out equals the base's byte for byte; `node scripts/plan/verify-cites.mjs --files KNOWN-LIMITATIONS.md` and `node scripts/plan/verify-quotes.mjs KNOWN-LIMITATIONS.md`, each with its exit code, and the base's where the head's is not 0.
- **The gate: the reviewer alone,** with these questions:
  1. Are the five lines the only change, each at column 0 with its item's number twice, and none inside another item's text or note?
  2. Does every item of the page as GitHub renders it at the head show the number that the file gives it? By a script of the reviewer's own.
  3. Does the page show anything else otherwise than before: a blank line, a list inside an item, a note that becomes visible?
  4. Do the three open pull requests that change this file (469, 477, 493) still merge as they did, and does an item that they add need such a line too? It is said here for their next taking in of main and changed nowhere.
  5. The three posture sentences: docs/09, how the data plane admits a consumer, what the page may call.
- **May not claim:** that a pointer to an item's number elsewhere was read or mended. What this piece changes is the number a reader sees.
- **The merge** is the advisor's, after the gate, the pull request's CI and the merge check.

## Amendment 1 (2026-12-27): the closing

*By the custodian. The form above is not edited.*

- **The commit,** one, on the base `2ad2f7eedc16aaa0c4062b2184dc24e5ec71ed34`: `fa49f943c713a161c936e567009eafacb98e6878`, the head that the gate read and the head of the merge request.
- **The gate:** the reviewer alone, PASS WITH NOTES, no blocking finding: `state/consults/gates/2026-12-27-the-numbers-of-mains-known-limitations-on-a-rendered-page-gate-reviewer.md`. By a script of the reviewer's own on the page as GitHub renders it, 49 of the 103 items showed another number at the base and none does at the head.
- **The checks by script,** the custodian's, at the head before the branch was published: numstat 5 and 0, one path; the head's file with the five lines taken out equals the base's, with a tampered control that differs; `verify-cites.mjs`, `verify-quotes.mjs` and `verify-test-claims.mjs`, each 0. The quotes check found no quotation to check in this file.
- **Size:** 5 lines added plus removed of 5.
- **Checks at the head,** all green: every commit is signed off 161074908628, no profile path in the range 161074908470, ported-notices 161074908177, ported-notices 161074861885. The Governance workflow did not run for this pull request, because its path filter does not name the file.
- **Two notes, no change asked.** N-1: items 16 and 29 lose a paragraph wrapper on the rendered page, so the space above their text can be slightly smaller; the words are the same. N-2, for the next taking in of main by pull requests 469 and 477: each adds an item 106 and 477 also a 107, numbers that main has given to other items. Renumbered to follow the item directly above, a new item needs no line of this kind; renumbered with a gap, the first new item needs one.
