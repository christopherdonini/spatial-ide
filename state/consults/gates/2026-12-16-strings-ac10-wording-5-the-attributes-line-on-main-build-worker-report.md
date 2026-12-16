AC10 WORDING 5 BUILD: PUBLISHED 9feffcc3d391b14e6c70d4434d5a15f8b3b27095; first commit 2106c03d16945511b6ede1c39c1dbbc5d60eb672; +7/-5 over 3 files (12 changed lines); M-1 as predicted yes; build exit 0; tsc exit 0; vitest exit 0; cites exit 0

Base: bba829bd7ddbef24096cae7ae0bf5cf544b7a7db (origin/main as given). Numstat (base to HEAD): KNOWN-LIMITATIONS.md 2/2; frontends/shell/src/App.attributes.test.tsx 3/1; frontends/shell/src/App.tsx 2/2. Branch cut/strings-ac10-wording-5-the-attributes-line-on-main, worktree D:/wt/w5main. Porcelain after publish: empty. ls-remote: 9feffcc3d391b14e6c70d4434d5a15f8b3b27095 refs/heads/cut/strings-ac10-wording-5-the-attributes-line-on-main. No PR opened.

STEP 2 (w-02-texts.mjs, log w-02-texts.log; the script read each size and sha from the form). Every file in D:/wt-data/w5main-build-1216/w, named t-<name>.txt; no code point above U+007F in any. Every fenced text matched the form's stated size and sha256:
- wording5: 133 B, 181898034bcc20a20913d5f09ae7437799b3897d8578e33f9d84d434b9d12c9f. It occurs once in the approved draft's item 1.
- clause: 161 B, 110d85339229eb001d6b6e1e62d4bd543fb8f1812412b523bb249d37605c0f33. It occurs once in ADV-2026-12-16-04 (item 4).
- twoSentences: 420 B, 00ced8e868011946226dee5d6b443ab0238273512f2f6a156c897a77cc36de8e.
- oldLine: 1638 B, 2cdd9ef3a769ab3e4e3d63e9eeeb0146e0bf633b30d898de4ac9119e0e5d635b. It equals line 478 at base.
- newLine: 2059 B, d1c64b353511513803c39f8c4a5e65e76dc809d58f22deec88a3cd478244f700. The script confirmed it equals Old with one space and the two sentences after the anchor, which occurs once.
- oldEnd: 459 B, 79f41542250863cd43d8fdc25237dc0ef740a1942576f4d80698831944683caf. It occurs once, at the end of line 479.
- newEnd: 2735 B, a6a68504b4a0d25261ec0d6f7d58e5b5f11db2164028d788f721798c25990b73.
- Today's two App.tsx fenced texts (the Old App line, 165 B, and the old comment sentence, 143 B) occur once each in App.tsx. The form states no size or sha for these two.

STEP 5 output (w-06-checks.mjs; logs w-06-checks-1.log for the working tree, w-06-checks-2.log for base to HEAD). Both runs were identical, exit 0:
2 2 KNOWN-LIMITATIONS.md / 3 1 frontends/shell/src/App.attributes.test.tsx / 2 2 frontends/shell/src/App.tsx
PASS three files alone; PASS within 30 lines (total 12); PASS w5 once in App.tsx (1); PASS w5 once in test (1); PASS clause once in App.tsx (1); PASS New line once in KL; PASS New line is line 478; PASS New end once in KL; PASS New end at end of line 479; PASS KL put back equals base byte for byte; fail 0.
The attributes test alone, before the first commit, exit 0 (w-07-vitest-attr.log).

HUNKS: `git diff bba829bd7 HEAD` has these hunks.
- KNOWN-LIMITATIONS.md: line 478 becomes the New line, and the end of line 479 becomes the New end. Both are by script, and both are long single lines.
- Test: two comment lines are added above the test. The second names the first commit id and the error, as recorded at step 8. The `toContain("not held")` line is replaced by `expect(q(".attributes-not-held")?.textContent).toBe("Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.");`.
- App.tsx: the doc comment's first sentence is replaced by the new one below, and the const becomes `const ATTRIBUTES_NOT_HELD_TEXT = "Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.";`.
- The full long lines are in the branch diff. The hunks above are shortened to 260 columns; the lines in the files are whole.

DOC COMMENT, new first sentence (byte-copied clause inside; the full line is the one in the diff):
" * The status item for batches kept without attributes (milestone 4 PR A, section 2.2 (d)); the line's words hold on <the clause, byte for byte>: it shows when the canvas has reported a batch kept without its attribute values (`onAttributesNotHeld`, which `withinAttributes` calls when it changes a batch) for the dataset admitted, and it does not say whether any feature on the map has lost its values."
Clauses and symbols:
- "shows ... for the dataset admitted": the render condition `attributesNotHeld === admitted.dataset` in App.tsx, which also sets `status.residency`.
- "canvas has reported ... (`onAttributesNotHeld`)": the WorkingCanvas prop `onAttributesNotHeld`, which sets `attributesNotHeld` through the `setAttributesNotHeld` guard on `admittedDatasetRef`.
- "which `withinAttributes` calls when it changes a batch": WorkingCanvas `withinAttributes`, where `if (kept !== decoded) onAttributesNotHeldRef.current?.()`.
- "does not say whether any feature has lost its values": nothing in the code compares against features the map holds. The report fires from `withinAttributeCeiling`'s changed result, before `addBatch` and `ingestTileBatch`.
Other comment sentences, with wording 5 in place (each is about call order and symbols, not text):
- the baseline arm is selected only by the dev-gated `setResidencyArm` switch: TRUE (App.tsx e2e hook registration).
- the baseline arm reports before its vertex-ceiling check: TRUE (`withinAttributes` in `pushBatch`, before `residentRef.current.addBatch`).
- `pushBatch` runs `withinAttributes`, which calls `onAttributesNotHeld`, and only then `addBatch`, which can refuse (`ResidentVertexCeilingExceeded`): TRUE.
- a batch that check then refuses can still set this item: TRUE.
- the candidate arm's `pushTileBatch` has no vertex-ceiling refusal: the same order holds, `withinAttributes` runs before `ingestTileBatch`: TRUE. In the pushTileBatch definition in WorkingCanvas.tsx, withinAttributes runs first, then ingestTileBatch.
- a batch trimmed to nothing, or with every feature already resident, can still set this item, and a batch is judged against the bytes held before that call's evictions: TRUE, by the same order. I read this from the code only; I did not run it.

ROW AC12 (frontends/shell/MANUAL-WALKTHROUGH.md row AC12 and "Before AC1"). Nothing was changed there. Each sentence that names the status bar's words is a paraphrase, not a quoted string:
- "wait until the status bar says that some features' attributes were not held": TRUE, wording 5 says the app "could not keep attribute values for some features".
- "The status bar still says that some features' attributes were not held (KNOWN-LIMITATIONS item 51)": TRUE, same reading; the row's file passes the limit.
- "Record what the status bar says besides": TRUE (a prompt, no words).
- "Before AC1" text: names the limit and item 51 only. TRUE.
- Caveat: this is a reading of a paraphrase. No sentence in these quotes the old words.

M-1 (w-09-m1.mjs; logs w-09-m1.log and w-09-m1-vitest.log), run at 2106c03d16945511b6ede1c39c1dbbc5d60eb672 in its own hold. The mutation changed "Since" to "Sinse" in the const's value. Script exit 0, vitest exit 1: Test Files 1 failed, Tests 1 failed | 2 passed (3). Failing test: "shows a status item when the canvas keeps a batch without attributes, and not for the next open", at line 218 of App.attributes.test.tsx, the exact-match assertion. Error, verbatim: AssertionError: expected 'Sinse this dataset was opened, the ap…' to be 'Since this dataset was opened, the ap…' // Object.is equality. App.tsx sha256 before and after: 4bc8b07e482521d7e34e29354783136b3984a98f0d4180c7c0061126ec0c2adc, same; porcelain empty after. Observed by applying the mutation and running the test, then restoring; verify-mutation was not used. Second commit 9feffcc3d391b14e6c70d4434d5a15f8b3b27095 (words of the comment only) records the commit id, the assertion and the error, byte-copied from that log by w-10-record.mjs. It contains the non-ASCII character U+2026, inside the copied error text. The test file was pure ASCII before.

OTHER HEAVY RUNS (each in its own shared hold; the logs are in D:/wt-data/w5main-build-1216/w):
- npm ci in renderer/bundle-viewer: exit 0 (w-01-ci-bv.log).
- npm ci in frontends/shell: exit 0 (w-03-ci-shell.log).
- npm run build, before the change: exit 0 (w-05-build.log).
- npm run build, at the head: exit 0 (w-11-build-head.log).
- npx tsc --noEmit: exit 0 (w-12-tsc.log).
- npx vitest run: exit 0 (w-13-vitest-all.log); Test Files 141 passed (141), Tests 1767 passed (1767).
- The porcelain was empty after the installs and the build.

CITE CHECK (w-14-cites.log), last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5479 file(s) resolves. (307 loose reference(s) advised above.)" rc=0. The advisories are in untouched state/drafts files.

DF: before step 1, D: 200820 MB free and C: 43043 MB. After step 1, D: 200453 MB and C: 43024 MB. At the end, D: 200019 MB and C: 43015 MB. All are above the floors. Nothing was removed.

FILES READ: the form; the approved draft and the ADV-2026-12-16-04 ruling, read only through the script's cuts; the stop-report draft (grep only); App.tsx (comment region, lines near 2548 and 2660, grep); WorkingCanvas.tsx (grep and a few lines); App.attributes.test.tsx; MANUAL-WALKTHROUGH.md (grep and the AC12 rows); KNOWN-LIMITATIONS.md (by script). The machine script was used only for hold and release.

Paths needed and not given: none.

DEPARTURES from the brief or the form: none.
- The two commit messages, each with the Co-Authored-By trailer, are in w-08-msg1.txt and w-10-msg2.txt. A -s sign-off is added by git, never typed.
- I did not run the app, any e2e suite or any port.

STATE: clean porcelain; HEAD 9feffcc3d391b14e6c70d4434d5a15f8b3b27095 (two commits above the base); branch pushed.

REPORT PATH: state/consults/gates/2026-12-16-strings-ac10-wording-5-the-attributes-line-on-main-build-worker-report.md

No call was refused.
