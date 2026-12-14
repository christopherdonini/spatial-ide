# G-N1's twin on release/v0.2: the architect's full build gate at 44bbdd5c

*Filed by the custodian. The report of the architect's full build gate of PLAN node strings-g-n1-twin-on-release-v0-2 (node:strings-g-n1-twin-on-release-v0-2@build-gate-architect), reading the branch cut/strings-g-n1-twin-on-release-v0-2 at 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c (tests 80df6cc47dc667da2014cf39fe7a1c35d5bb1d50) against release/v0.2 at 4c7f9dd553866f8291b9780634bd23f614168ed1 (draft PR 413), under the form `governance/forms/frontends/G-N1-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md` as committed at 820ac6ea28fc40ae005e3381eaf384773153dd27. By the facts script its first call was at 2026-12-14T19:11:20.562Z and its last at 2026-12-14T19:15:21.449Z; model claude-opus-5-5 only; calls: Read 50, Grep 26, SubagentHandback 1. No call named the main checkout. Received before 2026-12-14T19:27:05Z. The report as handed back, 15393 bytes, sha256 0f626b49838707f9cc369f06da694b7a55bcdf99342fd1d1fd7649c434b5237a.*

*Gate-log row 1122 (state/gate-log.json).*

---

G-N1 TWIN BUILD AT 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c, ARCHITECT: PASS WITH NOTES; clauses untrue: 0; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 1

Reviewed: cut/strings-g-n1-twin-on-release-v0-2 @ 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c (base release/v0.2 @ 4c7f9dd553866f8291b9780634bd23f614168ed1, tests 80df6cc47dc667da2014cf39fe7a1c35d5bb1d50). I read the worktree D:/wt/twin-gn1 at H and the reference folder. I ran no git, so the commit ids are the ones the brief and SIZES.txt give.

Under AUTONOMY §22's three verdicts: Correctness: none. Evidence: none. Documentation: 2 findings (F1 and F2), and F1 must be fixed before the merge.

## 1. N1, clause by clause, in both copies at H

Both literals are now the single line "This export uses the map extent, not your filter. It can include features your filter hides.":
- `publish.rs` `FILTER_SCOPE_SENTENCE`;
- `types.ts` `FILTER_SCOPE_SENTENCE`.

They are byte-equal, by my read, to the first fence of item 2 in the adv-06-14-draft (approved in human-approval-06-32-14-11). The pin test's regex and `export-view.mjs` `readFilterScopeSentence` (the same regex) both capture a literal on one line. C1 is the first sentence and C2 the second.

- **B1. The dialog's alert block, Current view, filter on.** C1: true. C2: true.
  - `prepare_with_progress` sets `query = scope.to_query()` and `filter_scope = scope.filter_scope_sentence(filter_active)`.
  - `to_query` (`ViewportBbox` arm) copies the click's `JsBbox`, with `filter: None`.
  - `prepare_with_query` stores `query` in `PendingAttempt`.
  - `execute_with_progress` builds its request from `pending.query`.
  - `PublishDialog.tsx` renders `prompt.row_scope` under the `Row scope` dt, then `prompt.filter_scope` in `.publish-dialog-filter-scope` (role alert).
  - `row_scope_sentence` (`ViewportBbox`) names the extent at the click.
  - C2: `filter: None` in both arms of `to_query`.
  - I rely on the filed narrow read (form-read-architect.md, PASS) for the engine side: `build_sql` with no filter clause, and the kernel preflight refusing `filter.is_some()`.
- **B2. The map is moved while the picker or the dialog is open.** C1: true. C2: true.
  - The query is fixed at prepare (`PendingAttempt.query`), and the Row scope line names that extent.
  - C1 does not rest on any refusal at execute.
- **B3. The page's copy, idle, Current view enabled.** C1: true of the export a click would make. C2: true.
  - The condition is `PublishControls` `filterActive && scope === "current"`.
- **B4. The page's copy while preparing, in the dialog, refused, cancelled or succeeded.** C1: true of the staged attempt or of the next export. C2: true.
  - The echo has no state condition.
- **B5. Current view disabled.** C1: cannot say. C2: true once enabled.
  - `currentViewOptionDisabled`; `scope` stays "current", so the echo shows.
  - This is the declared D-1, as G-N1's.
- **B6. The filter changes while the dialog stands.** C1: true. C2: true.
  - The dialog keeps the prompt's copy.
  - `executeInStagedScope` calls `checkStagedScope`. `workspace/scope.ts` `checkScope` compares the filter by value (`sameFilter`, then "filter" is pushed), so a changed filter makes the execute refused.
  - This part of D-8 is closed by my read; what "view" compares I did not read.
- **B7. The map has a width or a height of 0.** C1: not judged, the declared D-2 (the `getViewBox` doc in `PublishPanelProps`). C2: true.
- **B8. `runPrepareWithDestination`.** Debug builds only, the declared D-4. Not ordinary use.
- **B9. A case the form does not list (see F1).**
  - The scope radios stay enabled while the inline dialog stands:
    - `PublishControls` disables "Current view" only by `currentDisabled`;
    - `.publish-dialog` is an inline div, with no overlay in `styles.css`.
  - So an operator can prepare **Whole dataset** with a filter on, then click **Current view** while the whole-file dialog stands. The page's echo then shows N1 above a dialog whose attempt is the whole file.
  - A Publish there runs whole-file and is not refused: the panel's scope choice is not part of `ResolvedScope` (the `stageScope` doc).
  - The reverse order (a Current view attempt, then a switch to Whole) is fine: the echo goes, and the dialog keeps N1 for its current-view attempt.
  - C1: true on the reading the form's own B4 uses, that the Export section's sentence is about the export its own controls would make. It is not true of the standing attempt. The dialog itself stays true: its Row scope line reads the whole file, and it shows no alert block.
  - This is not made by the piece: the echo's condition is declared unchanged, and the Old sentence read the same way.
  - I do not count it untrue. Because it rests on a reading of "This export", I name it for the advisor.

N1 untrue clauses: 0. I propose no words.

## 2. The other News at H

**KNOWN-LIMITATIONS item 8.** Both changed sentences and the appended comment sentence are byte-equal, by my read, to item 1 of ruling-14-10.md (with `<date>` 2026-12-14 and `<piece>` strings-g-n1-twin-on-release-v0-2).
- **The Current view sentence.**
  - "With Current view chosen and a filter applied … the Export section …": true (the `PublishControls` echo).
  - "… and the approval dialog both show the sentence N1": true (`filter_scope_sentence` `ViewportBbox` with `filter_active`, rendered by `PublishDialog`).
  - In B5 no dialog can open, and in B9 a dialog of the other scope stands. "Both show" reads true with "chosen" taken at the click. Both cases are pre-existing.
- **The rows sentence.**
  - "Rows your filter hides are in the bundle when they fall in the chosen scope": true (`filter: None` in both arms).
  - "under Whole dataset, all of them": true (`ViewportQuery::all()`, from the form read).
  - "under Current view, those whose bounding box meets the extent": true. For this I rely on form-read-architect.md item 1, on `build_sql`'s closed covering-box test.
  - "given in the dialog's row-scope line": true. The form read left one point open, and I closed it: `PublishDialog.tsx` renders `prompt.row_scope` unchanged.
- **The appended comment sentence.**
  - It is true if "the Current view sentence" is read as the sentence shown under Current view (N1). On that reading the human's own words are N1 (ADV-2026-12-06-14 item 2, approved), with no mark (OPEN-5 (a), as G-N1's form records it).
  - "the item's changed words are the advisor's (ADV-2026-12-14-10 item 1)": true.
  - These are the advisor's words, not the human's.
- **Sentences that stay.** None is made untrue by this piece:
  - "A filter is never part of what is published";
  - "the app does not send one";
  - "still exports … unfiltered";
  - the Whole dataset sentence (`row_scope_sentence` `WholeFile` arm, and no echo under "whole");
  - the bundle_version 2 sentence;
  - the italic Corrected note, which is history.

**G8's New span.** Byte-equal, by my read, to the first fence of ruling-14-01 item 4.
- "below the Row scope options and above the button": true. The order in `PublishControls` is fieldset, echo, selection sentence, button.
- "in its own alert block below Row scope": true. The block follows the `<dl>` that holds Row scope.
- The quoted sentence equals both copies: true.
- "(`publish.rs::FILTER_SCOPE_SENTENCE`; your own words, with no mark)": true.
- The rest of the row is untouched and stays true.

**The `publish.rs` doc comment.**
- Its three new lines: the provenance is true, as above. "It reaches the approval payload only under [`PublishScope::filter_scope_sentence`]'s condition: a filter active and the current view": true. The product's only caller of `prepare_with_query` is `prepare_with_progress`, which passes `filter_scope_sentence(filter_active)`; the other two callers are tests.
- The kept tail: "`types.ts` holds the panel's copy; the pin test … keeps the two equal": true. The pin test's last `expect` is green per the worker's runs.

**The `types.ts` doc comment.**
- The provenance is true.
- The kept tail "shown BEFORE any host round-trip only when a filter is active and the scope choice is "current"" is true read as "shown even before". The echo also shows afterwards. This is the docs-lane lead under Amendment 1 item 4.
- "the host's own copy … reaches `PublishPromptData.filter_scope` under the same condition and is what `PublishDialog.tsx` renders; under Whole dataset neither shows it": true.
- "Duplicated by necessity …" and "pinned equal by `PublishPanel.test.ts` …": true.

**The new test.**
- Its name and assertion are true.
- Its RECORDED MUTATION comment states an expected failure, and the worker's M-N1 runs are reported as runs. No `verify-mutation` run is called an observation.

Untrue clauses that are not the human's wording: none.

## 3. ADR-024

ADR-024 is untouched at H: no docs/ path is in round.diff or numstat.txt. Its Decision bullet for `binding_publish_prepare` still says the requirement is "discharged verbatim as `FILTER_SCOPE_SENTENCE`" (verbatim, ADR-024's Decision). Against the constant at H, I read that as no longer describing it, and I name it as F2. Amendment 1 items 3 and 10 answer it and reserve it to the human. It does not hold the piece.

## 4. Declared unchanged

None changed:
- `to_query`, `filter_scope_sentence`, `row_scope_sentence`, `PublishPromptData`, `prepare_with_progress`, `prepare_with_query`;
- `execute_with_progress`, `ShellApproval` and the typed-phrase check;
- `PublishDialog`, the echo's condition and `executeInStagedScope`;
- every command and `capabilities/`;
- kernel, engine and protocol, and every ADR.

## 5. Places

Every hunk lies in the five files and at a place §2 changes:
- `publish.rs`: the doc's first four lines become three, and the literal changes (§2.2);
- `types.ts`: the same (§2.2);
- `PublishPanel.test.ts`: an append at the end of the pin describe block (§4.2);
- `KNOWN-LIMITATIONS.md`: item 8's two sentences, and the comment's append before " -->" (Amendment 1 item 2). The comment's earlier words are unchanged, by my read;
- the walkthrough: G8's span (§2.4).

§2.5's places are unchanged:
- the two RECORDED MUTATION comments over the host tests;
- `export-view.mjs`;
- `publish.mjs` and `selection.mjs`;
- `formatPublishRefusal.test.ts`;
- `client.ts`;
- `PublishPanel.tsx`;
- `PublishDialog.tsx`;
- `styles.css`;
- the `filter_scope` docs in `publish.rs` and `types.ts`, and the source-text discipline doc in `publish.rs`.

The size is 16 lines in and 15 out over 5 files, against the ceiling of 100 over 5.

## 6. The e2e README

It is out of the piece, and H makes no sentence of it untrue:
- The export-view entry's "each prompt's sentence is matched whole against the human's wording" is made more true. EV4 compares `filter_scope` with the literal read from `publish.rs`, which now holds N1.
- The `FILTERED'` paragraph ("carried only under the current view with a filter active") stays true.
- The `publish.mjs` entry's "`filter_scope` null" stays true.

## 7. Block-on-sight

None seen, items 1 to 14.
- Item 12: round.diff holds only the five files, so no merge of main's content is in it. I did not read commit parents.
- Item 14: the host doc's last three lines and the tail in `types.ts` appear as unchanged context lines.

## 8. Posture

- (a) docs/09: changes nothing. The approval itself is not in the diff: `ShellApproval`, the typed phrase, the grant mint, `AuditLog::open_for` and `PublishDialog`. Only the display text that `filter_scope` carries changes. docs/09's predicate-admission section is untouched.
- (b) ADR-019/020, how the data plane admits a consumer: changes nothing. There is no protocol or data-plane path in the diff, and no query is changed.
- (c) What the page may call: changes nothing. Neither `commands.rs` nor `capabilities/` is in the diff.

## 9. Findings

1. **F1. A case the form does not list (B9).**
   - Place: the twin form's §2.1, against `PublishControls` (the radios stay enabled while the dialog stands) and `ResolvedScope`.
   - Class: Documentation.
   - Before the merge: yes. The PR body, or the closing amendment by reference, names case B9 and the reading under which C1 holds. The advisor is told that the reading of "This export" rests there.
   - Words only: yes. No code is changed, and N1 is not reworded.
   - It is pre-existing behaviour that the piece did not create.
2. **F2. ADR-024's "discharged verbatim".**
   - Place: ADR-024's Decision, in the `binding_publish_prepare` bullet.
   - Class: Documentation (red-line text, so it keeps the human's own words).
   - Before the merge: no. It is the declared gap, answered by Amendment 1 item 3 and reserved to the human by item 10. It does not hold the piece.
   - Words only: yes.

Leads, not findings of this piece:
- **ADR-024 and the pending-attempt TTL.** The same Decision paragraph gives `PENDING_ATTEMPT_TTL` as 120 s, and `publish.rs` holds 600 s. This was there before the piece. I read only that paragraph of ADR-024, so a later note may already address it.
- **Signed-off-by lines.** The worker reports that `git commit -s` added Signed-off-by lines to both commits, and also that no email appears in the messages. Such a line normally carries an address. I did not read the commit messages; the custodian checks them.

## Files read
- **Reference folder:** read whole: twin-form.md, round.diff, tests.diff, numstat.txt, worker-report.md, ruling-14-10.md, ruling-14-01.md, adv-06-14-draft.md, human-approval-06-32-14-11.md, form-read-architect.md, span-check-output.md and SIZES.txt. gn1-form-at-f70dc4c2.md: §5 to the open points, plus Grep hits.
- **D:/wt/twin-gn1 at H:**
  - `publish.rs`: the constants, `PublishScope`, `JsBbox`, `to_query`, `filter_scope_sentence`, `row_scope_sentence`, `ShellApproval`, `PendingAttempt(s)`, `PublishPromptData` to `filter_scope`, `prepare_with_progress`, `prepare`, `prepare_with_query`, `execute`, the head of `execute_with_progress`, and the two §4.1 host tests. Grep for the callers of `prepare_with_query` and `filter_scope`.
  - `PublishPanel.tsx`: `SCOPE_CHANGE_WORDS` to `resolvePublishScope`, the panel state, `PublishPanelProps` (part), `PublishPanel` and `PublishControls` up to the succeeded block.
  - `PublishDialog.tsx`: Grep hits, the Row scope dt/dd and the filter-scope block.
  - `types.ts`: the part from `PublishPromptData` (its middle) to the end of the constant.
  - `PublishPanel.test.ts`: the pin describe block.
  - `workspace/scope.ts`: Grep hits only.
  - `styles.css`: Grep for `.publish-dialog`.
  - `e2e/README.md`: Grep, plus the `FILTERED'` paragraph and the export-view entry.
  - `e2e/export-view.mjs`: Grep only.
  - ADR-024: Grep, plus its Decision paragraph for `binding_publish_prepare`.
  - docs/09: Grep only.

## Paths needed and not given
- `App.tsx`, for the `filterActive` and `getViewBox` wiring. I took both from the `PublishPanelProps` docs; this changes no answer.
- `engine/src/stream.rs`, which I did not read: I relied on the filed form read for it.

## Departures
- One Grep over D:/wt/twin-gn1/docs used a glob filter for 09_*.md, to find docs/09 without a listing. No Glob tool was run, and nothing outside the allowed paths was opened.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-architect.md

No call was refused.
