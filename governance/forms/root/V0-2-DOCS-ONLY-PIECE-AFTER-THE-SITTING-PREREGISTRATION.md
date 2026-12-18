# README, QUICKSTART and KNOWN-LIMITATIONS on release/v0.2: the docs-only piece after the sitting (docs-only-piece-after-the-sitting-on-release-v0-2) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main bee0dc8ff1999944b9bacad6efa916bbbe9dc4ca and `release/v0.2` at 1f83f81147233820faea920d8aec206c0e62b279. Everything below is paraphrase unless it is marked verbatim. Every text the piece enters is taken by the worker's script from fences filed on main, and the worker types none. Rulings are cited by id and item; their filed paths are listed at the end. Each is the advisor's under the delegation of 2026-11-13, and none of their words is the human's except where a ruling marks them so.*

## The five lines

Authority: the human's approval of ADV-2026-11-26-21 item 1, which names the docs-only piece after the sitting for `release/v0.2`, and of ADV-2026-12-17-05 item 2, which says what it cuts on the branch; ADV-2026-12-16-56 item 3 and ADV-2026-12-17-30 item 3, its place (after the twins, before the version fields); ADV-2026-12-17-33 items 3 and 4, its class (one piece and one pull request; the architect's clause checks first; then a worker by script from the fences, the reviewer, then the advisor); ADV-2026-12-17-37 item 7 (after the second result-logs piece, merged as PR 438); the words: ADV-2026-12-17-34 items 1 to 4 as ADV-2026-12-17-40 corrects them (README), ADV-2026-12-17-35 and ADV-2026-12-17-41 (QUICKSTART), ADV-2026-12-17-36 Parts A and B with ADV-2026-12-17-48 and ADV-2026-12-17-49 (KNOWN-LIMITATIONS), and for item 68 ADV-2026-11-22-37 items 4 and 5, ADV-2026-12-17-26 and ADV-2026-12-17-28; and ADV-2026-12-17-52, which answers the edit map's seven open points, gives every comment line in full, lets this form be committed now and has the worker run when the last twin for the branch has merged (its item 7).
Scope: `README.md`, `QUICKSTART.md` and `KNOWN-LIMITATIONS.md` on `release/v0.2`, 3 files and nothing else. Declared budget, by `git diff --numstat` from the branch's base: `README.md` 58 added and 47 removed, as the edit map's script computed at 8a3f6cf1; `QUICKSTART.md` the whole file replaced by the page of ADV-2026-12-17-52 item 5 (133 added and 108 removed against the file at 8a3f6cf1); `KNOWN-LIMITATIONS.md` at most 85 added and 30 removed (the map's 61 and 25 at 8a3f6cf1, plus ADV-2026-12-17-52's comment lines, its two empty lines, and the two existing comment lines that grow). A fourth file, or a count over any of these, stops the piece. These are lines of documents, not of code: §21c counts code, and the class is the one ADV-2026-12-17-33 item 4 rules. If the advisor reads §21c otherwise, the piece takes the architect's gate before the worker runs.
Change: on the branch `cut/docs-only-piece-after-the-sitting-on-release-v0-2`, cut from origin/release/v0.2 at its tip when the last twin for the branch has merged, one commit, signed off. In it the worker's script applies every edit of the edit map (R1 to R7, Q1, K1 to K10) in the map's order, with ADV-2026-12-17-52 items 1 to 6 in place of the map's open points, every text taken from the filed fences and every anchor asserted again at the moment of application. Nothing else of any file changes.
Tests+mutation: none; words only. By the architect's clause check run 1 (its section on Part C item 15), no script, test or workflow on the branch reads or quotes the old middle heading or the old label; `scripts/plan/rotate-plan-summaries.mjs` reads item numbers by the pattern `^<n>. **`, which items 91 to 98 keep. The pull request's own CI is the run.
Out-of-scope: no code, test, ADR, CRS, persistence, wire, MCP surface or seam; no string the app shows (the documents quote the app's strings, and ADV-2026-12-17-40 item 8 checks the quotes); nothing on main (main's README section was its own piece, PR 437, and main's paragraph under item 98 waits for the merge after the tag, ADV-2026-12-17-48 item 6); the version fields are the last piece's (ADV-2026-12-17-30 item 3); no file of `frontends/shell/`, so the three rules of the human's design direction (ADV-2026-12-17-39 item 4) are not touched; the sitting folder is not touched; the app is not run.

## The edits, as the worker's script must make them

- **The map:** `state/drafts/2026-12-17-v0-2-docs-only-piece-the-edit-map-worker-draft.md`. Its tables give each edit's source fence, operation, anchors and composition. The worker's script may start from a copy of the map's script, `D:/wt-data/docsmap-1217/m/m-02-map.mjs`, made in the run folder; the map's folder is not written.
- **ADV-2026-12-17-52, in place of the map's open points:**
  - item 1: each comment line is that ruling's fence, byte for byte from the filed ruling, on the line after its paragraph or item, with the spaces before it that its fence holds. The sentence under item 4 gets no line of its own; the comment that follows its paragraph gets the fence's words, with their first space, before its closing ` -->`. Item 68's comment gets its "one sentence more" fence the same way;
  - item 2: inside item 68's comment, after the sentence `For a Clear the filter recorded is none, so the earlier view's tiles are asked for unfiltered.` (verbatim from the ruling; once in the file at 1f83f811), one space, then the second fence under the heading "Comment" of `state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md`, by script from the filed draft;
  - item 3: the placement, as the ruling says it, for item 9's and item 14's new paragraphs, the sentence under item 4, items 95 to 98 and the paragraph under "Found 2026-11-16";
  - item 4: the New fence of ADV-2026-12-17-49 item 4 as typed; the script asserts that each of its two quoted spans is in the format string of the map's-extent arm of `row_scope_sentence` in `frontends/shell/src-tauri/src/publish.rs` at the head, its line join taken out, and stops if one is not;
  - item 5: `QUICKSTART.md` at the head is the page of 159 lines, 11573 bytes, sha256 `c6962f20ebb214c91f3abf3724e74d52a6ef46eb811fe9f2fc9d61fc6b153ad6`, the same as the map's result copy; the gate takes the bytes;
  - item 6: the middle heading as the map composed it.
- **The three files at the tip of 1f83f811:** `README.md` 123 lines, 7800 bytes, sha256 `0fab409de34bd3fa0b900b8e9634a5cc565f886177cb2d7ce50690da1661ce73`, and `QUICKSTART.md` 134 lines, 9928 bytes, sha256 `2116f7895eb240c020f4002ba4caf0718011e7dabd2cc3cd4954ae3f7e11caeb`, each byte-identical to 8a3f6cf1; `KNOWN-LIMITATIONS.md` 579 lines, 278865 bytes, sha256 `13cbc3a7704c167e887f06acf755c38ca7b95a35307e232dd5b0de489c5a81d9`, changed since 8a3f6cf1 by PR 440 in item 51 (2 added and 2 removed), which the piece does not edit.
- **README at the head:** if its base is unchanged, the map's result: 134 lines, 8891 bytes, sha256 `3e5897f2f56305185d9c2ec9d93bdb84d9a256eb6e4b7535248db6b31cdb8259`. If a twin has changed it, the worker's report gives the head's size and hash and says which edit's anchors moved.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/release/v0.2...HEAD` gives the three files alone, each within the Scope's budget;
  - `QUICKSTART.md` has the size and sha256 above, and `README.md` those above or the report's own;
  - every comment line and every text entered equals its fence, compared by script;
  - `node scripts/plan/verify-cites.mjs` in the branch's worktree at the head, its exit code (ADV-2026-12-12-27 item 6);
  - one commit, signed off.
  No build, test or app run is made: the pull request's own CI is the run.
- **The class:** the five-line form, a worker by script from the fences, and the reviewer alone (ADV-2026-12-17-33 item 4).
- **The reviewer, at the head:**
  - compares the bytes with the fences as the filed rulings give them, each comment line with its fence (ADV-2026-12-17-33 item 4; ADV-2026-12-17-52 item 1);
  - reads the result logs of the sittings for v0.2, and for each row whose answer or mark tells of a fault names the item of KNOWN-LIMITATIONS that holds it, or that none does (ADV-2026-12-17-40 item 7);
  - checks every quoted string of the app in the three documents against the code at the head (ADV-2026-12-17-40 item 8);
  - reads the thirteen new sentences of the QUICKSTART draft's table, each against the code by its symbol (ADV-2026-12-17-41 item 8);
  - reads item 98's first new sentence against the symbols of the Part B draft's section 4 (ADV-2026-12-17-48 item 2);
  - makes the five reads of ADV-2026-12-17-49 item 11;
  - reads the clauses of the comment words of 2026-11-22 at the head (ADV-2026-12-17-52 item 2).
  A byte found different, a quote the code no longer holds, a row with no item, or a clause untrue or that the reviewer cannot say goes to the advisor before any change.
- **Posture** (ADV-2026-11-29-06). The custodian's reading of the paths: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives, for (a) what docs/09 covers, (b) how the data plane admits a consumer (ADR-019, ADR-020) and (c) what the page may call (the app's commands and the files under `capabilities/`), "changes nothing", "changes" or "cannot say", and whether the change reaches an integration binary.
- **Budget:** 90 minutes.

## Filed paths

- ADV-2026-11-26-21: the advisor's draft `state/consults/2026-11-26-advisor-draft-adv-2026-11-26-21-for-the-humans-approval-release-v0-2-pull-requests-the-final-merge-a-note-on-adr-020-not-the-humans-words.md`; the human's approvals `state/directives/2026-11-28-the-humans-message-adv-2026-11-26-21-adv-2026-11-27-39-and-adv-2026-11-27-45-approved-the-old-window-closed.md` and `state/directives/2026-11-29-the-humans-message-adv-2026-11-26-21-adv-2026-11-27-39-and-adv-2026-11-27-45-approved-again.md`.
- ADV-2026-12-17-05: the human's approval `state/directives/2026-12-17-the-humans-message-adv-2026-12-17-05-approved.md`.
- ADV-2026-11-22-37: `state/directives/2026-11-22-advisor-ruling-adv-2026-11-22-37-the-v0-2-line-for-item-68-approved-placed-after-its-last-sentence-with-one-closing-sentence.md`.
- ADV-2026-12-16-56: `state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-56-what-v0-2-is-the-branch-as-cut-and-what-the-human-named-one-table-of-where-it-stands-the-approved-pieces-next.md`.
- ADV-2026-12-17-26: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-26-the-docs-only-reading-item-68-takes-the-v0-2-line-of-adv-2026-11-22-37-set-b-from-the-splits-table-item-85-stays.md`.
- ADV-2026-12-17-28: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-28-a-third-part-the-architect-reads-sentences-2-to-9-set-b-counts-14-row-181-moved-item-85-taken.md`.
- ADV-2026-12-17-30: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-30-the-approval-filed-as-17-10-has-it-n1-taken-the-order-on-release-v0-2-the-version-last.md`.
- ADV-2026-12-17-33: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-33-no-second-readme-reading-the-docs-only-words-in-three-rulings-a-question-on-empty-result-logs.md`.
- ADV-2026-12-17-34: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-34-the-readme-on-release-v0-2-three-sections-and-three-spans-and-what-comes-next-on-main.md`.
- ADV-2026-12-17-35: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-35-the-quickstart-for-v0-2-0-drafted-by-the-architect-against-the-branch-tip.md`.
- ADV-2026-12-17-36: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-36-known-limitations-on-release-v0-2-part-a-words-part-b-four-fault-items-part-c-the-check.md`.
- ADV-2026-12-17-37: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-37-a-fault-in-the-merged-result-logs-p1-p2-t1-t2-t4-answered-in-block-iv-and-a-second-logs-piece-table-first.md`.
- ADV-2026-12-17-39: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-39-the-design-message-item-3-noted-at-the-migration-plans-end-three-rules-on-shell-forms-the-finishing-pass.md`.
- ADV-2026-12-17-40: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-40-the-readme-words-after-the-clause-check-nine-corrections-mains-section-may-start-three-checks-for-later-pieces.md`.
- ADV-2026-12-17-41: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-41-the-quickstart-draft-taken-with-two-changes-d2-item-2-holds-d5-to-the-check-of-36-a-reviewer-read-of-thirteen-sentences.md`.
- ADV-2026-12-17-48: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-48-the-part-b-draft-taken-item-98-with-one-replacement-a-clause-of-46-withdrawn-row-34-graded-s2.md`.
- ADV-2026-12-17-49: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-49-the-two-runs-of-the-clause-check-answered-the-words-corrected-no-further-reading-a-node-for-the-merge-after-the-tag.md`.
- ADV-2026-12-17-52: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-52-the-docs-only-pieces-seven-open-points-ruled-every-comment-line-in-full.md`.
- The drafts and consults: `state/drafts/2026-12-17-v0-2-docs-only-piece-quickstart-for-v0-2-0-architect-draft.md`; `state/drafts/2026-12-17-v0-2-docs-only-piece-known-limitations-part-b-items-95-to-98-architect-draft.md`; `state/consults/2026-11-22-untiled-reissue-mint-window-v0-2-line-architect-draft-2.md`; `state/consults/2026-12-17-v0-2-docs-only-piece-readme-words-adv-2026-12-17-34-clause-check-architect.md`; `state/consults/2026-12-17-v0-2-docs-only-piece-known-limitations-adv-2026-12-17-36-clause-check-run-1-architect.md`; `state/consults/2026-12-17-v0-2-docs-only-piece-known-limitations-adv-2026-12-17-36-clause-check-run-2-architect.md`; the map, `state/drafts/2026-12-17-v0-2-docs-only-piece-the-edit-map-worker-draft.md`.

## Amendment 1 — 2026-12-17 — the custodian's, after the form's commit and before the worker, under ADV-2026-12-17-53 items 1, 2, 3 and 6

*Paraphrase unless marked verbatim. The ruling: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-53-the-docs-only-form-stands-the-five-twins-all-wait-the-three-unbuilt-main-pieces-go-first.md`.*

1. **Section 21c** (items 1 and 2). The advisor reads it as this form's Scope line does: the class is ADV-2026-12-17-33 item 4's, and no architect's gate comes before the worker. The form stands as committed.
2. **The wait** (item 3). The worker waits for the last of the five twins, as ADV-2026-12-17-52 item 7 has it.
3. **The list's numbers ascend** (item 6). Beside each anchor it asserts, the worker's script also asserts that at the head the numbers of the items of `KNOWN-LIMITATIONS.md`'s list ascend from first to last, and the reviewer's report says the same. If an edit of the map would put items 91 to 98 before an item with a lower number, the worker stops, and the matter goes to the advisor before any commit. The same holds for any item another twin adds to the branch's list.

## Amendment 2 — 2026-12-18 — the custodian's, before the worker, under ADV-2026-12-17-54 item 4 and ADV-2026-12-18-12

*Paraphrase. The rulings: `state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-54-c3s-d-1-words-in-the-pr-body-n2s-item-88-between-87-and-90-op-1-stands-the-wire-form-gate-goes-out.md` and `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-12-the-documents-stay-as-ruled-item-94-gets-no-sentence-the-docs-only-worker-no-longer-waits-for-the-reading.md`.*

1. **The reading of ADV-2026-12-17-54 item 4 is made and closed.** The evidence-reader read each place on `release/v0.2` where the engine or the kernel makes a text that holds the B1 close placeholder mark. By ADV-2026-12-18-12 items 1 and 7, the documents stay as ruled, item 94 gets no sentence, and the worker waits for the last twin alone. Nothing of the edits above changes.
2. **The last twin has merged.** Pull request 449, the wire refusals' twin, merged into `release/v0.2` as 7f366ca6c2423c1c96e935acf405cc5b39f17f74. The worker cuts its branch from the tip at that commit, as the Change line has it.

## Amendment 3 — 2026-12-18 — the custodian's, after the worker's stop and before its resumption, under ADV-2026-12-18-25

*Paraphrase. The ruling: `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-25-the-lists-numbers-asserted-in-two-parts-in-the-tips-order-the-worker-resumed-the-readme-class-confirmed.md`.*

1. **The list's numbers, in place of the first sentence of Amendment 1 item 3** (items 1 to 3). At the branch's tip at the cut, 7f366ca6c2423c1c96e935acf405cc5b39f17f74, `KNOWN-LIMITATIONS.md`'s list holds 74 items in two parts, and its numbers never ascended from first to last. In place of the sentence that begins "Beside each anchor it asserts": beside each anchor it asserts, the worker's script asserts that at the head (i) the items' numbers, in file order, are those of the tip at the cut in the same order, followed by 91 to 98 in number order; and (ii) the numbers before the middle heading ascend among themselves, and the numbers after it ascend among themselves. The reviewer's report says the same two things of the head from its own read. The rest of Amendment 1 item 3 stands; its stop also covers an edit that would move an item already in the list. Row K10's "after item 77" reads as the end of the file, after the last item, now 88.
2. **The worker's resumption** (item 4). The worker is resumed once, under ADV-2026-12-18-19 item 4, with a new script that differs from the first in two things alone: the assertion above, and its reader of the format string in `row_scope_sentence`, which joins a line ending in a backslash to the next line with that line's leading blanks taken out. What is asserted of the string is unchanged. The worker's report gives the difference whole.
3. Nothing else of the form changes.

## Amendment 4 — 2026-12-18 — the custodian's, after the gate's FAIL and before the worker's second commit, under ADV-2026-12-18-28 and ADV-2026-12-18-30

*Paraphrase. The rulings: `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-28-the-docs-only-gate-fail-stands-three-new-items-99-to-101-the-architect-drafts-them.md` and `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-30-the-words-of-v0-2s-limitation-items-99-to-101-and-a-sentence-under-item-9.md`.*

1. **A second commit.** The piece has a second commit, on top of d6391b005213373f79e663491004fde634a715d9, signed off, changing `KNOWN-LIMITATIONS.md` alone, made by a new script from ADV-2026-12-18-30's fences as filed, nothing typed (its item 8).
2. **What the file takes.** `KNOWN-LIMITATIONS.md` takes items 99 to 101 and the sentence under item 9, with their comment lines, by ADV-2026-12-18-28 and ADV-2026-12-18-30.
3. **The budget.** For `KNOWN-LIMITATIONS.md`, over the piece's whole range from the branch's base, the budget becomes at most 100 lines added and 30 removed.
4. **The number assertions.** ADV-2026-12-18-30 item 7's two assertions replace those of ADV-2026-12-18-25 (Amendment 3 item 1).
5. **The gate.** The gate's second attempt is as ADV-2026-12-18-28 item 8 has it, at the new head, with ADV-2026-12-18-30 item 5's reading added; the pull request opens after it (ADV-2026-12-18-30 item 10).
6. Nothing else of the form changes.

## Amendment 5 — 2026-12-18 — the custodian's, before the worker's third commit, under ADV-2026-12-18-31, ADV-2026-12-18-32 and ADV-2026-12-18-33

*Paraphrase. The rulings: `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-31-four-platform-runs-are-leads-items-102-and-103-drafted-by-the-architect-the-gate-waits-for-them.md`, `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-32-the-docs-only-gates-byte-check-in-several-whole-files-the-architect-reads-a6f8a7ad.md` and `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-33-the-words-of-v0-2s-limitation-items-102-and-103-item-31-unchanged-the-workers-third-commit.md`.*

1. **A third commit.** The piece has a third commit, on top of a6f8a7adbe85b07281ec5cf146ae7c13322f8533, signed off, changing `KNOWN-LIMITATIONS.md` alone, made by a new script from ADV-2026-12-18-33's fences as filed, nothing typed, with the assertions of ADV-2026-12-18-30 item 8 read for those fences and for ADV-2026-12-18-33 item 6 (its item 7).
2. **What the file takes.** `KNOWN-LIMITATIONS.md` takes items 102 and 103, each with its comment line, by ADV-2026-12-18-31 and ADV-2026-12-18-33. Numbers 102 and 103 are v0.2's; main's next free number is 104 (ADV-2026-12-18-31 item 7).
3. **The budget.** For `KNOWN-LIMITATIONS.md`, over the piece's whole range from the branch's base, the budget becomes at most 110 lines added and 30 removed.
4. **The number assertions.** ADV-2026-12-18-33 item 6's two assertions replace those of ADV-2026-12-18-30 item 7 (Amendment 4 item 4).
5. **The gate.** The gate's second attempt is made at the new head, as ADV-2026-12-18-28 item 8, ADV-2026-12-18-30 item 5 and ADV-2026-12-18-32 item 3 have it, with ADV-2026-12-18-33 items 4 and 9 added. The pull request's body also names ADV-2026-12-18-31 and ADV-2026-12-18-33.
6. Nothing else of the form changes.

## Amendment 6 — 2026-12-18 — the custodian's, after the gate's second attempt and before the worker's fourth commit, under ADV-2026-12-18-39

*Paraphrase. The ruling: `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-39-d1-and-d2-closed-by-one-change-to-item-100-a-fourth-commit-the-reviewers-reading-of-it.md`.*

1. **A fourth commit.** The piece has a fourth commit, on top of fd0eb20ded37647cf2f9832a3c2434c075263533, signed off, changing `KNOWN-LIMITATIONS.md` alone, made by a new script from ADV-2026-12-18-39's two fences as filed, nothing typed: the span that goes out found once, the span that takes its place found once afterwards, the file at that ruling's item 4 figures, and the number assertions of ADV-2026-12-18-33 item 6 unchanged (its item 5).
2. **What the file takes.** Item 100's sitting sentence names both lines the human saw at AD2 of 2026-11-26 and says that which of the app's lines the first was, and what brought it, has not been established (its items 1 to 3). The item's comment line and the rest of the file do not change.
3. **The budget.** Amendment 5 item 3 stands for the piece's whole range; the commit replaces one line by one.
4. **The gate's third attempt.** The same reviewer, resumed, reads the fourth commit alone at the new head and says in so many words what ADV-2026-12-18-39 item 7 lists: that the commit changes one sentence of item 100 and nothing else, by its own command; whether the new sentence says what the human's answer at AD2 says; whether anything in the record establishes which line the line about changed data was; whether D1 and D2 are closed; which checks of its second report carry, by its own diff; and the three posture sentences and the fourth.
5. **The pull request** opens when that reading has passed. Its body names, beside what ADV-2026-12-18-30 item 10 and ADV-2026-12-18-33 item 9 list, the second attempt's two findings and ADV-2026-12-18-39 (its item 8).
6. Nothing else of the form changes.
