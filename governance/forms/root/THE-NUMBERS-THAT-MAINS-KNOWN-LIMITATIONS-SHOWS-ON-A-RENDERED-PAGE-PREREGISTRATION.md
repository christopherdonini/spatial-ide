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
