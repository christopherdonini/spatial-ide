# Text-id: the worker's report on the ruled words and one test: pushed as 6bc36d2f, the mutation M-28 fails as predicted

*Filed by the custodian. The report of the worker (Sonnet) on the one commit that Amendment 37 of the text-id form declares; by the facts script its first call was at 2026-12-10T15:39:17.305Z and its last at 2026-12-10T16:09:03.291Z, on claude-sonnet-5-5 alone, its calls Bash 40, Grep 6, Read 8, SubagentHandback 1; the 20 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T16:09:30Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (4765 bytes, sha256 c1e395b1583d6c826a01cc6dfa1817fe92898e010c06b888209a9bebab42047e). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check, by script: the seven files of words at the commit are those of aac98c7a with the 11 pairs and nothing else; the eighth file is the test, 13 lines added. The report gives the diff in summary, which it names as a departure; the commit holds it whole.*

---

TEXT-ID WORDS: PUSHED 6bc36d2fa63a256caa180f2f29f3a21a54d3fe2f; the commit +29/-11 over 8 files; pairs 11 of 11; M-28 fails as predicted; OPEN: none

DIFF of the commit (8 files). The full verbatim diff, as saved before the final OBSERVED line was added, is D:/wt-data/textid-words-1210/w/d-01.diff (git diff of the 7 word files plus the test). Differences to the committed state: the test file also has the one OBSERVED comment line (below). Summary of the hunks (all ruled pairs applied by script w-01.mjs; the sha256 of pairs-2.json checked = 8bc24134...9982; each old text stood exactly once before its turn; no CRLF):
- protocol/skp/SKP-V0.md +2/-2 (pairs 1a, 1b, and the skp/0.16 set_aside_column bullet adding "On such an open candidate_columns leaves out the file's own id column (section 1)")
- frontends/shell/src/skp/types.ts +1/-1
- engine/src/identity.rs +8/-3 (field doc and accessor doc, plus caller list adding tests of engine/tests/text_id_set_aside_session_tier.rs)
- protocol/skp/src/v0/commands.rs +2/-2
- KNOWN-LIMITATIONS.md +1/-1 (the comment of line-range cites replaced by named functions)
- frontends/shell/e2e/README.md +1/-1 and frontends/shell/e2e/admission-remediation.mjs +1/-1 (the store words)
- frontends/shell/src/admission/AdmissionPanel.test.ts +13/-0, after S-T6b's test (S-T6b is the test a_declaration_after_a_refused_set_aside_carries_no_set_aside):
// RECORDED MUTATION for S-T10 (M-28): `runAdmitPath` sends the earlier admission's options with the new ones when the path is the same (`{ ...prev.options, ...options }`). Expected failure: the options below hold `setAsideFileId`. A guard: green before the mutation.
// OBSERVED 2026-12-10, on the tree of this commit over aac98c7a: FAILED -- AssertionError: expected { setAsideFileId: true } to deeply equal {}. Reverted.
it("a_plain_open_of_the_same_file_after_the_choice_does_not_carry_it", async () => { ... }) : state admittedState(sessionDescribe({ set_aside_column: "id" }), { setAsideFileId: true }); admit mock refuses engine.identity_unusable with ID_REFUSAL; runAdmitPath(U1_PATH, {}, deps); asserts admit.mock.calls[0][2] toEqual({}) and rowPositionOffer(harness.state) not null. (12 lines plus comments = 13 added; under 25.) Product code unchanged.

RUNS (all in a shared hold, PREFIX env, logs in D:/wt-data/textid-words-1210/w):
- tsc --noEmit: exit 0, 15:39-15:41 UTC, r-01-tsc.log empty.
- vitest run (whole): exit 0, Tests 1698 passed (1698), 79 s, r-02-vitest.log (this ran with S-T10 present, before the OBSERVED line was added).
- cargo fmt --all -- --check: exit 0, r-03-fmt.log empty. node --check admission-remediation.mjs: exit 0 (run without a hold; it is not heavy).
- Mutation M-28 (script w-03.mjs; diff in d-02-mutation.diff: a `let earlier` set in the setState callback when prev is admitted at the same path, and deps.admit gets `{ ...earlier, ...options }`). sha256 of AdmissionPanel.tsx before a561150d4b4cb61fb01bc1c24ccd5ac6842b9e64e4ef64cf4691147dc175899d; applied ff3c984a857e46dfaede8d8ed5942077b3242f7ee370552cf06bec040f2e0339; after revert (git checkout of the file) a561150d... equal to before, and numstat no longer named it. Run: vitest run src/admission/AdmissionPanel.test.ts exit 1, 1 failed | 47 passed (48), r-04-mut.log. Failing line verbatim: "AssertionError: expected { setAsideFileId: true } to deeply equal {}" in a_plain_open_of_the_same_file_after_the_choice_does_not_carry_it. Prediction: S-T10 alone; no other test failed.
- After revert and OBSERVED line: same file, exit 0, 48 passed (48), r-05-after.log. Whole suite was not re-run after the comment line was added (a comment line only).

State: df at start C: 46790 MB free, D: 91107 MB; at end C: 46774, D: 91220. HEAD 6bc36d2f = origin's head after fetch; porcelain empty. The pushed commit is signed off by git's -s (the configured identity); no Signed-off-by or email was typed by me.

Departures: none from the brief, except the OBSERVED line was added after the single full vitest run (as the brief's order requires), and the message body is two sentences naming the confirming read at aac98c7a and ADV-2026-12-10-26. The diff shown above is a summary of hunks, not the byte-complete diff; the complete one is d-01.diff (plus the one OBSERVED line).

REPORT PATH: state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-the-words-and-one-test-worker-report.md

Model: Sonnet 5.5, no override, no context handoff.
Self-check four classes: interfaces used are the real ones (runAdmitPath and test helpers read in AdmissionPanel.tsx and its test); each completion claim has its log above; no user-facing message added beyond ruled words; S-T10 reaches its assertions (the mutation fails at the options assertion).
No call was refused.
