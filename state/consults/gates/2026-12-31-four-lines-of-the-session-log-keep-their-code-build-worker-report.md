BUILT — head 6883d90d9824c141156ea9fabf405b645f527794, 11 files, 233 added + 19 removed = 252 (ceiling 11 / 340); `git status --porcelain` empty; nothing pushed.
REPORT PATH: state/consults/gates/2026-12-31-four-lines-of-the-session-log-keep-their-code-build-worker-report.md

Commits: 5b3b03774 (T3-T6, red), ed0595cfb (code, T1, T2), f0373978b (texts), 6883d90d9 (ADR note).

READ AGAIN AT BASE (14106f2e2)
- Since 4e7c3a5a3, only `console/surfaceCompleteness.test.ts` differs under engine, kernel, protocol and the shell's src and e2e, so no name, detail, prefix or pool word changed.
- Ways in: `logMintRefused` from streaming/tileViewportStreamManager.ts:990 (`viewportQuery` catch) and :1067 (`dataPlaneAttach` catch), line numbers after the piece; `issueUnplacedRows`'s one catch (residency/candidateArmSession.ts:1755); `applyFilter`'s inner catch (App.tsx:409, both arms); the step queue's `report` (App.tsx:903-907) from workspace/stepRecorder.ts:57 and :71.
- Readers of the four names: e2e/s5dVerdict.mjs:25 and :41, s5dVerdict.test.mjs, source-changed.mjs (:1094, :1394, :1428), regression.mjs:2076, failed-connection.mjs:247 (prints only), README.md:225-226; tests: tileViewportStreamManager.test.ts, App.reopenNotApplied.test.tsx. None reads a step-record line.
- Rust words: engine/src/descriptor.rs:435-447 (names), :335 (prefix); engine/src/pool.rs:230-232, :371-372, :385-386; kernel/src/skp.rs:1043, :1709, :1847.
- Every OLD of section 5 stood once. ADR-028 ended with the "What it narrows" paragraph.
- Two further copies the form does not name, both outside the four lines and unchanged: the re-read prefix at engine/src/stream.rs:2001 and the "observed to have changed" sentence at kernel/src/lib.rs:618. T2 reads neither file.

ALREADY THERE: `endRefusedLook` and its test (the pattern; not moved), `refusalDetailOf` (kept for `notifySessionEnded`), the `SkpCallError` class, fixture v0-error-source_changed.json, `realSourceChangedRefusal` and the tests' stand-ins. No redaction helper in the tree or a dependency was used.

BUILT (added+removed / section 7), paths under frontends/shell/src
- diagnostics/refusalForLog.ts (new) 56/60; refusalForLog.test.ts (new) 68/75
- streaming/tileViewportStreamManager.ts 8/14; its test 24/28
- residency/candidateArmSession.ts 3/3; candidateArmSession.unplacedRows.test.tsx 19/22
- App.tsx 12/16; App.reopenNotApplied.test.tsx 50/47
- workspace/stepRecorder.ts 4/6 (`error: unknown`, read at App.tsx:906)
- KNOWN-LIMITATIONS.md 6/4; ADR-028 2 (not in the table)
Caller grep for `refusalForLog`: App.tsx:409, :906; candidateArmSession.ts:1755; tileViewportStreamManager.ts:292.
Seam: `SkpCallError` is skp/client.ts:31-40; the Rust lines are cited above and not in the commit messages.

THE LINES AFTER THE PIECE
`H` is one of: `<code> {}`; `engine.connections_exhausted {"class":"<stream|maintenance|admission|physical>","capacity":"<digits>"}`; `engine.source_changed {"detail":"<known detail>"}`; `unknown {}`.
- `tile-stream-mint-refused` `<tile>: H` — from `viewportQuery`, any H; from `dataPlaneAttach`, `<tile>: unknown {}`.
- `candidate-unplaced-rows-refused` `H` — refused `viewportQuery`, its code; any other throw or a failed attach, `unknown {}`.
- `filter-recovery-failed` `re-issuing the last successfully-issued query after a refused Apply also failed: H` — both arms.
- `step-record-not-confirmed` `<filter.apply|style.set>: H`.
- `step-record-not-sent` `<filter.apply|style.set>: waiting=<n>`.

TESTS AND MUTATIONS (each alone on 6883d90d9, restored, porcelain empty after each)
- T1 `no_part_of_a_refusal_reaches_the_log_text`: `JSON.stringify(kept)` → `JSON.stringify(fields)`. Red at refusalForLog.test.ts:40, `expected 'skp.filter_unknown_column {"column":"…' to be 'skp.filter_unknown_column {}'`. T2 also red.
- T2 `the_kept_words_are_the_ones_the_kernel_and_the_engine_write`: `|footer-hash` taken off `COMPONENT`. Red at :60, `expected 'engine.source_changed {}' to be 'engine.source_changed {"detail":"{foo…'`.
- T3 `a_refused_tile_line_holds_its_code_and_no_text`: line 292 writes the code and `JSON.stringify(...fields)`. Red at tileViewportStreamManager.test.ts:1971, received `0:0: skp.filter_unknown_column {"column":"qzMARKqz","detail":"qzMARKqz"}`.
- T4 `a_refused_ask_for_the_unplaced_rows_leaves_its_code_and_no_text`: old argument back. Red at unplacedRows.test.tsx:1015, received `skp.filter_unknown_column: qzMARKqz message`.
- T5 `a_failed_recovery_leaves_its_code_and_no_text`: `recoveryError.message` back. Red at App.reopenNotApplied.test.tsx:430, the line ends `qzMARKqz message (skp.filter_unknown_column)`.
- T6 `a_step_that_was_not_recorded_leaves_its_action_and_code_and_the_screen_keeps_the_text`: log call takes `text`. Red at :447, received `Filter applied. The session history did not confirm keeping it: qzMARKqz message`.
- Before the code, T3 to T6 were all red at those same assertions (logs/red-t3-t6.log). T1 and T2 could not compile without the helper, so they are in the code commit.

TEXTS AND ADR
- in/texts.py `--check` (logs/texts-check.log): for item 133, its comment, item 127, the manager comment and the two rule numbers, OLD at base 1, OLD left 0, NEW 1; the gained sentence stands once; no "ADR-010 rule 8" left in App.tsx.
- in/adr-check.py (logs/adr-check.log): one paragraph, once; the file ends with the added lines; without them it equals BASE byte for byte. The Edit tool was not refused.

SECTION 8
1. No line holds a message, a failed value or `String(err)`: T1, T3-T6.
2. The helper loops over `KEPT.get(code)`, never over `fields`: M1.
3. An unknown detail gives `{}`, with no replacement word: T1.
4. No suite, `s5dVerdict.mjs` or assertion changed. In old test code only the `recordStep` stand-in, the mocks reset and the type of `refuseAsks` changed.
5. No screen string, host, kernel, engine, wire or dependency change.
6. Only the four log calls changed (the two step levels share one).
7. One table, in refusalForLog.ts.
No stop of section 9 was met.

CHECKS on 6883d90d9 (logs in D:/wt-data/log4-build-1231/logs)
- typecheck 0 (c-typecheck.log); verify:adr-index 0 (c-adr-index.log); test:s5d-verdict 0, 7/7 (c-s5d.log).
- `vitest related` on the nine touched source and test files 0, 47 files, 702 tests (c-related.log).
- verify-cites 0 for KNOWN-LIMITATIONS.md and for the ADR (c-cites-kl.log, c-cites-adr.log).
- `npm run build` 0 in one shared hold, floor check 0 (c-build.log, c-build-exit.log).
- Extra: source-scanning tests, 20 files, 169 passed (c-scans.log); verify-quotes on the two documents 0 (c-quotes.log).

POSTURE: What the app exposes changes nothing (four log lines write less). How the data plane admits a consumer changes nothing. What the page may call changes nothing.

WHERE I LEFT THE FORM OR BRIEF
- T2's first run failed with no mutation of mine: it counted two literal classes, the second being the module doc comment at engine/src/pool.rs:67. The fault was in my new, uncommitted test; it now drops comment lines before reading, which section 4 does not say. A gate should judge this.
- The first run of the three old test files could not load two of them (generated NOTICE missing). `npm run typecheck` made it; its pre-step builds the viewer and notice, outside a hold.
- In the manager comment, "); a non-SKP throw" became "). … A non-SKP throw" to take the new sentence.

NOT SHOWN, LOOK FIRST: no app start, no e2e suite, no full vitest run. On the real kernel the four lines are unread: run `source-changed.mjs` (default, `post`, `reopen`) and `regression.mjs`. The re-read case, the two ended sentences and a refused filter rest on unit tests. The `not-sent` text is shown by no test.

NOTICED, NOT DONE: the `logMintRefused` comment cites `skp/client.ts:24-31`, but the class is at 31-40 (not from this piece).

PRE-GATE SELF-CHECK: seam read against skp/client.ts and the Rust sources; each claim above names its log or line; no user-facing message changed, and the texts describe this commit; each T test reaches its intended assertion (the mutation runs). Model: claude-sonnet-5-6, no override; no context handoff produced.

REFUSALS: none.

---

*Filed by the custodian as the worker gave it, unchanged.*
