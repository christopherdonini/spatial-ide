# The list of limitations of main after the merge of v0.2 (known-limitations-of-main-after-the-merge-of-v0-2) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. The words were drafted by the architect, corrected by the reviewer and fenced by ADV-2026-12-27-15. Everything below is paraphrase.*

## The five lines

Authority: ADV-2026-12-27-15 (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-15-the-limitations-of-main-after-the-merge-the-words-fenced.md`), under the human's delegation of 2026-11-13; its two papers are `state/consults/2026-12-27-known-limitations-of-main-after-the-merge-thirteen-items-architect-draft.md` and `state/consults/gates/2026-12-27-known-limitations-of-main-after-the-merge-thirteen-items-reviewer-read.md`.
Scope: 2 files: `KNOWN-LIMITATIONS.md` and `frontends/shell/MANUAL-WALKTHROUGH.md` (row N9 alone); declared line budget 90 lines, added plus removed by numstat (counted by a dry run on a copy: 61 added, 16 removed). Over it, or a third file, the piece stops.
Change: in one commit, by the script `lay-docs13.mjs` (3227 bytes, sha256 e340c36bca69bb4de4e6f7c334bf3016655975c03b4dd9a0dc8a33ae533fd508), which takes every word from the two filed papers and the ruling, and stops where an old text does not stand exactly once: the opening; the heading of the part on main with its paragraph; one paragraph under item 9; seven items at the end of the list, numbers 94, 95, 98, 101, 103, 123 and 126; one sentence in item 107; row N9. It is cut from main at the commit that files this form, after the repair of an area cut at the render budget has merged (item 5 of the ruling).
Tests+mutation: none; words only. The pull request's own CI is the run.
Out-of-scope: item 117 of the release's list, which gets no words for main; the human's sentence under item 9 and every other sentence of the human's; the reviewer's three suggestions that the ruling does not take; the release branch; QUICKSTART and the README; any code or test. The next new item of main takes the number 127.

## The checks, the gate and the claims

- **By script at the head, before the branch is published:** numstat and the two paths; each new text equals its fence with the corrections applied, and every other line equals main's; `node scripts/plan/verify-cites.mjs`, `node scripts/plan/verify-quotes.mjs` on the list, and `node scripts/plan/verify-test-claims.mjs`, each with its exit code.
- **The gate: the reviewer alone,** with these questions:
  1. By a script of its own: do the bytes equal the fences, did each old text stand once, and does nothing else change?
  2. Is each changed place true of main's code at the head, read once more, with what has merged since the read?
  3. Does the comment of item 107 show a sentence of the human's beside the new sentence? If it does, that sentence waits and goes to the advisor.
  4. Does any place in the repository cite one of the seven numbers, or a line of the list, for something else?
  5. The three posture sentences: docs/09, how the data plane admits a consumer, what the page may call.
- **May not claim:** that the release's list is corrected, that anything was run for these words, or that the opening is the human's.
- **The merge** is the advisor's, after the gate, the pull request's CI and the merge check.

## Amendment 1 — closing (2026-12-27): the FAIL on wording and how it closed

*Class 1, after the result. References and hashes only; written by the custodian on main.*

- **The change.** Pull request 510, two commits on `d56b60457`: `0de8eeedb`, the change of the Scope; and `042e3f047`, the words after the gate. Size at the head by numstat: 79 lines added plus removed of the 90 declared, in the two files of the Scope.
- **The gate.** The reviewer alone, at `0de8eeedb`: FAIL on wording (`state/consults/gates/2026-12-27-known-limitations-of-main-after-the-merge-gate-reviewer.md`). Its blocking finding F1 is one clause of the paragraph under item 9; its finding D1 is the comment of item 107. Nothing else blocks.
- **How it closed.** By AUTONOMY section 31, with no second gate, as ADV-2026-12-27-24 item 5 orders (`state/directives/2026-12-27-advisor-ruling-adv-2026-12-27-24-the-limitations-of-main-the-words-after-the-gate.md`). The words are the gate's own; one id is added by the ruling. The script `lay-docs13-words.mjs` (1330 bytes, sha256 33a52d1b4083ec5d9de33cdc34e05720be46cff21545568b619d0343656b2bee) took each word from the filed report and the ruling and laid four places: the paragraph under item 9, two places of its comment, and the comment of item 107. The commit changes three lines of one file and nothing else.
- **The checks by script at the head,** run by the custodian: `verify-cites.mjs` exit 0, `verify-quotes.mjs` on the list exit 0, `verify-test-claims.mjs` exit 0.
- **The pull request's CI at the head,** each green: tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing) 161006316836, typecheck · build · vitest · cargo test 161006316543, ported-notices 161006302567 and 161006316022, no profile path in the range 161006315945, every commit is signed off 161006315739.
- **Not taken:** the reviewer's suggestion for item 101 (item 4 of the ruling). Its suggestion for `engine/README.md` is no part of this Scope.
- **What stays open elsewhere.** The list at the tag v0.2.0 has the same clause, by the custodian's reading of the code at the tag; nobody ran it and nobody changes that list. A check before the Save picker has a node of its own.
