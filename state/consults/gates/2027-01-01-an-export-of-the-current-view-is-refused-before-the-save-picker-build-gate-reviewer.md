VERDICT: PASS WITH NOTES — pull request 551 at 83cf8b893, reviewer: lines 274 of 344, files 8 of 8; the picker can still open for such a view no; a publish that worked refused now no; another refusal replaced no; mutations red 5 of 5; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/an-export-of-the-current-view-is-refused-before-the-picker @ 83cf8b89330d5fc110acaa7dc75438f90a530b7b, against 6f69b18e64d1932d5d2f4eac08dd61184b739791.

**1. Bounds.** By `git diff --numstat`: `dataset.rs` 3 of 8; kernel `mod.rs` 34 of 42; `permission_boundary.rs` 66 of 70; kernel `tests/publish.rs` 79 of 95; the shell host's `publish.rs` 66 of 80, tests only; `PublishPanel.test.ts` 18 of 40; `KNOWN-LIMITATIONS.md` 2 of 3; `kernel/README.md` 6 of 6. Nothing outside them.

**2. The check.**
- Place, condition and error are section 2.2's: after `preflight_pinless_parts` has answered, before the `Ok`. `build_sql` is unedited and asks the same.
- The text is the engine's to the byte for both kinds of file. T2 compares both with the error `ds.stream` gives. My mutation N2 (a fixed text in place of the function) fails at the second kind.
- It opens no stream, leases nothing and reads no source. It reads the request's box and two fields that only the open sets.
- No file exists for which `covering()` is `None` and a box works. With a box, `build_sql` asks for the covering without exception, and `stream_for_publish` always reaches it.

**3. Order.** Every refusal of `preflight_pinless_parts` leaves through the `?` before the check is reached: filter, degrees, encoding, session tier, name, both licences, projection, bundle format, style, ceilings. That is by control flow; only the style refusal is tried by a test (T3). I did not run the others with a box and no covering. Over `MAX_FEATURES`: the whole file gets `ReaderCeilingExceeded` as before; the current view gets no prediction and now this refusal. So for a file with no covering the first refusal still advises the current view, which is then refused. At BASE that came after the approval. The node of ADV-2026-12-30-20 item 5 covers it.

**4. The app's way.**
- The page asks `binding_publish_summary`. A refusal gives no summary, so the button is off, and `handleExportClick` returns without a summary too.
- There is no moment between. A change of scope, map, style or filter changes the key and withdraws the old answer, so the button is off until the new one comes. A press then does nothing.
- `binding_publish_export` itself opens the picker before the host looks at the summary. The page's button is what keeps it shut, as for every other refusal of the summary. Called without the page's button, it would open the picker, then refuse in `compose_summary`: no pin, no grant, no record.
- No other export path exists: the command list has one export, and a debug-only twin for tests. No Table, selection or data-only export passes by the check or gets a new refusal.

**5. Command line and boundary: as at BASE.** `preflight`'s code, `boundary.rs`, `run_inner` and the binaries are unchanged. T1 shows one approval asked, an intent and a `failed` / `Engine` outcome, and no destination. `publish-bundle` itself was not run on such a file.

**6. The app's log.** At BASE, once a place was picked: an intent and a `failed` / `Engine` record. At HEAD: neither, and no log file is made (T4). No record, comment, commit message or sentence says that nothing changes there. The pull request's text says it openly.

**7. Tests and mutations.** Each test goes through the product's own call, and none passes for a wrong reason.

| Change | Run by | Result |
|---|---|---|
| M1 | me, at HEAD, two kernel files whole | T1 alone red, approval calls 0 for 1 |
| M3 | me, the same | T3 alone red, `NoCoveringBbox` for `Style` |
| M5 | me, the page file whole | T5 red, and four older tests, P1 and P7 among them, as the form foresaw |
| M2, M4 | the worker's logs at 983a9cdb1 | red at the lines named; the check and what it calls are the same at HEAD |
| N1, mine: every box refused | me | four kernel files green; three older shell tests red |
| N2, mine: fixed text | me | T2 red at the absent column |
| N3, mine: the refusal not drawn | me | T5 alone red |

T5's string equals the engine's printed text, compared by script. Unchanged at HEAD: 19 and 37 kernel tests and 57 page tests pass.

**8. `build_unplaced_rows_sql`.** Naming `build_sql` alone is right and true. The other function raises the same error but on another condition: it asks for the covering always, and takes no box.

**9. Doc comments and records.**
- `preflight_pinless`: the added refusal, its place last, both cases and the sentence on the pin are true, clause by clause.
- `preflight`: what it decides without the pin, the other decides too: true. It does not make the one refusal: true. `publish-bundle` gets it from the engine during the publish: true.
- `kernel/README.md`: the pin names an existing test, the form is listed, and the commit named is in the branch.
- `KNOWN-LIMITATIONS.md`: the comment is true. Item 9's visible words stay true, the sentence that this refusal shows in the Export section among them. I found no untrue sentence in the quickstart or the walkthrough.
- I ran `verify-cites` on both files and `verify-test-claims`: PASS.

**10. Main taken in.** The merge adds no line of its own (empty remerge diff). In both shared files the piece's changed lines are the same before and after. The commit after it moves two comment lines back above their test, unchanged.

**11. CI and the text.** I rest on ci.txt for Linux, macOS, clippy and the full suites: it names this commit, and every row is a success. I did not ask the service. The pull request's text, sentence by sentence: true. Its last "still owed" line changes with the gates.

**12. The three rules.**
- What an operation will use, beside its button: touched, and kept. The refusal stands where the row scope would, and nothing can start.
- Scrolling: not touched.
- Opening a tool: not touched; the map does not move.

**13. Posture.**
- (a) docs/09: changes nothing. The audit log first: its promise is that each attempt that reached the gate is recorded, and that holds. This request no longer reaches the gate, so its two records are not written; that is a change in content, not in the promise. What needs an approval is the same, and nothing is exported without one.
- (b) How the data plane admits a consumer: changes nothing. No ticket, origin or stream is touched.
- (c) What the page may call: changes nothing. No command, argument or capability.

**14. Section 8.** 1 clear. 2 clear. 3 clear. 4 clear, by reading. 5 clear. 6 clear. 7 clear: in the kernel's two test files only the `use` lines widened. 8 clear. 9 clear. 10 clear.

**15.** None is owed by this piece. Item 9 is true as it stands, and the node of ADV-2026-12-30-20 item 5 gives the refusal itself those words.

**FINDINGS**

Blocking: none.

- **E1, Evidence, does not block.** The worker's report shows case C8 (a box over a usable covering, as today) by two tests in `publish_cli.rs` and one in the kernel's `tests/publish.rs`. None reaches the new check: under N1, which refuses every box, all four kernel files stay green. C8 is held all the same, by three older tests of the shell host: `a_changed_summary_leaves_the_refused_pair_with_the_picker_route`, `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active`, `an_export_whose_summary_changed_is_refused_and_writes_nothing`. Correction: the closing amendment names these three for C8. No code.

**To the advisor:** nothing.

**Not established**
- No app was run; the page against the real host is joined by reading and by T4 and T5 on each side.
- C10 has no test; it follows from the field being set at the open.
- `publish-bundle` on a file with no covering.
- M2 and M4 by my own hand.
- The architect's gate; I have not seen it.

**Runs.** One hold, released; the floor held at every reading. The build's compiler lines all name clang-cl. My scripts and logs are in D:/wt-data/ex-build-0101/gate/r. Nothing of mine is running.

**Final status of the checkout:** HEAD 83cf8b89330d5fc110acaa7dc75438f90a530b7b, status empty, every mutation taken back.

REPORT PATH: state/consults/gates/2027-01-01-an-export-of-the-current-view-is-refused-before-the-save-picker-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
