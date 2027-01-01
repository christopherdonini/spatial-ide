VERDICT: PASS WITH NOTES - the two tests hold what E1 and E2 asked for, no line of code changed since the gates, and the ruled words stand as ruled; one clause of item 56, which the piece did not touch, now needs a word.

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-entry-read-reviewer.md

**Head read:** 7593fcc07e03fa0e1bab2a40ed28c79609f18630

**1. The merge.**
- It changed no line of the piece and dropped none of main's. Its tree equals the one git makes by itself from the two parents, so nothing was settled by hand.
- Of the piece's ten files, nine are the same at 2367274f5 as at 1172091880b. The tenth, `e2e/README.md`, only gained main's 8 lines on the open-over-changes suite.
- The rest of the app is not the same. Main brought changes to `App.tsx` (the question at an open), `StudioLayout.tsx`, `look.css`, the publish code in the kernel and shell, and one visibility in the engine. None touches the map's loads.

**2. The two tests.** They hold what E1 and E2 asked for. Each change was run alone on the refusal file; the head gives 37 of 37.

| Change | Changed line | Red, 1 of 37 | First failing reading |
|---|---|---|---|
| O1 | `if (outcome.kind !== "issued") return;` removed in `askRefusedLookAgain` | `a_replaced_ask_for_the_look_takes_nothing_away` | the sentence: null |
| O2, ended | `&& !sessionEnded` removed in `endRefusedLook` | `a_look_refused_after_the_end_says_nothing`, the session ended | one event, none expected |
| O2, stopped | `&& !stopped` removed there | the same test, the session stopped | one event, none expected |
| The mint | the generation check before the handle is taken, 4 lines, removed in `issueUntiledQuery` | `a_replaced_ask_for_the_look_takes_nothing_away` | the cancel of `sh_old`: none |

- I see no way for either to pass for a wrong reason. The first counts the ask before it goes on. In the second the held request must reject, so a request never made would be red.
- Each red has its own cause: each half of O2 fails only its own case.
- No older test lost an assertion: the entry removes no line of that file.

**3. Comments in the code.** My three pairs: each old text 0 times, each new one once, in its place. The architect's sentence stands once, byte for byte, at the end of `endRefusedLook`'s comment. All are true of the code. With comments taken out, both files equal 1172091880b.

**4. The entered words,** by script:
- 126: the heading equals ruling 25's. The body equals text A with ruling 29's three pairs.
- 101: the one sentence as in text B, nothing else.
- 113: the two sentences at the end of the second paragraph, after one space, equal ruling 29.
- ADR-028: the old file, one empty line, the note. The note equals ruling 29.
- Visible lines changed in `KNOWN-LIMITATIONS.md`: four, and no others (126 heading and body, 101, 113).
- Every item renders under its typed number, by the list rule applied in a script, not by a renderer.

**5. The three source comments.** True in every clause; each symbol and path I checked exists.
- 126: the four untrue clauses and the two idle ones are gone.
- 113: the new occasion is right. "read in the code and not run" is right.
- 68: the new sentence "If that reissue is an Apply which the kernel then refuses" is still true. It reads on from the Cancel in the sentence before it.

**6. Items 68 and 56.**
- 68: not untrue. A replaced load is now stopped as well as set aside, and the item speaks only of a change that is applied. No change needed.
- 56: one clause no longer holds in every case. See D1.

**7. Size:** 612 lines of 780, 12 files of 12. The refusal test file: 295 of 350.

**8. Checks.** All run by me at this head:
- type check: exit 0
- refusal 37, mintWindow 16, candidateArmSession 98, residencyStatus 59, App.viewShown 6: all pass, each exit 0
- the ADR index check: exit 0
- `verify-cites --files` and `verify-quotes` on both documents: each log ends in PASS

I took nothing from the worker's report for these.

**9. Suites in the app's window.** The entry itself asks for none, since it changes only comments, tests and documents. The main-in does: it changed the app's frame and a style sheet around the same panels. I agree with the custodian's list:
- `failed-connection`, E1 to E5: the piece's own behaviour, and the sentence visible at 1280 by 800 in a layout main has changed.
- `filter-panel`: Apply, Clear and the applied line.
- `colour`: the Colour by that loads again.
- `failed-first-look`: the same sentence on its older occasion.
- `regression`: the open and the map under the merged frame.

R4 stands from 1172091880b: the session's code and the connection pool are unchanged. The base runs stand too. The form's section 6 also asks for `npm run verify` on the final head. The app must be built again first, because Rust files changed with main.

**10. What is not shown.** Nothing is claimed as run that was not. Resting on reading or session tests only:
- the sentence after a Clear, a filter card, a command-bar condition, a Colour by, a Recover or a first load
- item 113's two sentences
- the two special cases in 126, of which the comment says so
- macOS and Linux; the item says Windows

**11. Posture.**
- `docs/09`: changes nothing. The log line carries a code, a class, a number and whether a filter is set, never what was typed.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. Tickets are made, used and cancelled by the same calls and checks.
- What the page may call: changes nothing. The piece uses only `viewport_query`, `cancel` and the attach call it already used.

**FINDINGS**

**D1. Documentation, fix before the merge once the advisor has ruled; does not block.** `KNOWN-LIMITATIONS.md`, item 56.
- The item says of a refused first look that its code is shown by name. This piece adds a first look asked for by a pan or a zoom (`askRefusedLookAgain`). If that one is refused, the code goes to the session log alone, and only the status sentence stays.
- I do not class it as Correctness. The first refusal's code stays on screen until the user dismisses it or changes the filter, so the clause misleads only after that.
- Ruling 29 left item 56 unchanged on another ground, so this needs the advisor's word.
- OLD, found once: `For the first look, the code is shown by name.`
- NEW: `For the first look, the code is shown by name, but not again when a pan or a zoom asks for it once more after a refusal and is refused too (item 126).`
- Checked against the code: `endRefusedLook` writes the code to the log and sets the sentence again. The rejection handler in `askRefusedLookAgain` raises nothing unless the session ended.

No Correctness, Evidence or Architecture finding.

**Still open, not mine:** ruling 25, item 9: the merge waits for the human's word on the sentence's new occasion.

**Not established:** anything in the app's window at this head; the whole suite; CI at this head.

The checkout is clean at 7593fcc07. Every mutation was taken back, and nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
