# G3: the reviewer's answer on the architect's findings: none contradicted; two corrections to its own gate report

*Filed by the custodian. The answer of the same reviewer (Opus), resumed after its verdict, to the one question ADV-2026-12-10-35 allows: whether any finding of the architect's is one it would contradict; by the facts script its first call was at 2026-12-10T21:00:45.135Z and its last at 2026-12-10T22:49:24.146Z, on claude-opus-5-5 alone, its calls Bash 365, Read 87, Grep 2, SubagentHandback 3; the 174 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its 4 reads the script lists under the main checkout are the two architect's reports its question named, each listed twice; its final message names the main checkout, saying what it read. Received before 2026-12-10T22:49:49Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (5201 bytes, sha256 d74a7af629fff50c395117aada1315fa40959ce640ebdfd8380150f94a7c2b92). Nothing is changed. The facts script's times and counts cover the gate and this answer together, and it counts most calls twice (ledger 1210k).*

---

G3 ARCHITECT'S FINDINGS: CONTRADICTED: none

I contradict none of the architect's findings. Two of them show that my own gate report at 58c60087 overstated the security posture and the ADR-024 note; both corrections are at the end. My verdict stands as given.

## Each finding (build gate at 917d158e, and its narrow re-read at 58c60087)
- **1 (the ADR-024 note, paragraph 2, the replacement of ADV-2026-12-06-43 item 3): agree.** It is closed at H. My script compared the note at H with the fence: the replacement is in place and nothing above the heading changed.
- **2 (the note, the sentence of ADV-2026-12-07-11 item 10): agree.** It is closed at H by the same check.
- **3 (row G13 leaves out the raw class line): agree.** It is closed at H. `DetailsFields` renders `classLine` first, then Style hash, Grantor and Source content hash, then its children.
- **4 (Whole dataset with a filter on: the summary never says the filter is left out): agree.** It is the same as my item 7. `filter_scope_sentence` returns Some only for ViewportBbox, and `row_scope_sentence` says only "every row the dataset contains".
- **5 (effects 3, 4 and 5 are outside §9's eight points, so it cannot be said that the posture changes in those points alone): agree.** This finding names `prepare_cancel_key`, `run_exclusive` and `ExportRunning`. I checked them at D:/wt/g3, at B (5cf18082) as well as at H:
  - Effect 3: at B, `prepare_cancel_key` was registered for the pin phase only (`with_registered_cancel`, "whose insert replaces", byte-copied, verbatim, from B's `RunningPublishes` doc). At H the same key covers the whole export.
  - Effect 5: at B, a second prepare replaced the key. At H a second export of a running dataset runs nothing (`run_exclusive`, `ExportOutcome::ExportRunning`).
  - Effect 4: the pin, with no time bound, comes before `PublishGrant::new` in `export_with_progress`.
  - These are changes outside the eight points. My item 9 tied effects 3 and 5 to human items 6 and 1. That was my reading of the human's items, not something the code shows, so it cannot outweigh the finding.
- **6 (docs/09 and the app's word "export": "no, by the code"): cannot say.** The code facts are the same in both our reports: the only kind is `OperationKind::Publish`, and nothing is implied by "write". Whether the app calling an act under the publish capability "export" makes "Export and publish are distinct capabilities" untrue is a question of naming, not code. That is the answer my gate gave. It is not a contradiction, and either answer goes to the human under §9 (a).
- **7, new at the re-read ("The grant is minted at the act" in the note's paragraph 1 is not signed): agree.**
  - The paragraph names one act, the click on the Save picker's accept button.
  - In `export_with_progress` the grant (`PublishGrant::new`, step 5) comes after the taken-name check, the recomposed summary, the pin (no time bound) and `preflight`.
  - So the clause is true only on the reading where "the act" is the export's run.
  - My gate passed every clause of the note except the filter one, so it passed this clause without naming the two readings. That was a miss on my side.
  - For this finding I checked the clause's sentence in docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md at D:/wt/g3, by grep. The clause reads, verbatim: "The grant is minted at the act, for a lifetime that the code declares under `MAX_GRANT_LIFETIME`."

## Corrections to my own gate report (record only; nothing changes, nothing is re-run)
1. **Item 10.** My sentence "the posture changes in those points and in no other" does not hold against effects 3 and 5 as finding 5 states them, which the code at B and H bears out. The right answer is the architect's "cannot say it does", and it goes to the human.
2. **Item 6.** My sentences "`answerRef` is read only in that hook" and "Nothing in a release build reads the reference" are too strong. Amendment 8 pair 2's New, which is at H, reads `answerRef.current` in `askSummary` (`setAnswer(answerRef.current);`), directly after the same function writes it. That read is in release builds. As the architect's section 6 says, no release-build decision reads the reference; only the dev hook's staged-scope check does. I took this from the form's pair 2, which I read during my gate; I opened no new file for it.

## Files read
- C:/dev/spatial-ide/state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-build-gate-architect.md, whole.
- C:/dev/spatial-ide/state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-build-gate-architect-narrow-re-read-at-58c60087.md, whole.
- At D:/wt/g3, for symbols the findings name:
  - finding 5: `git grep` at B for `prepare_cancel_key`, `run_exclusive`, `ExportRunning` and `PublishRunning`; B's commands.rs, the `binding_publish_prepare` key registration; B's publish.rs, the `RunningPublishes` doc;
  - finding 7: a grep of ADR-024 at H for the sentence "minted at the act".
- No other file. Nothing was run but these reads, and no file was written.

REPORT PATH: state/consults/gates/2026-12-10-g3-export-of-a-new-local-folder-build-gate-reviewer-answer-on-the-architects-findings.md

No call was refused.
