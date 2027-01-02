VERDICT: PASS WITH NOTES - a bundle goes to the place that was read, at 2f83d553e, architect: one resolved place through the whole act yes; the human's words true yes; the documents say what is so no: item 135 of KNOWN-LIMITATIONS.md (one sentence owed, one without its time, its source comment) and the list of forms in kernel/README.md; blocking findings 0, of them wording alone 0; posture (a) changes (b) changes nothing (c) changes nothing

Reviewed: D:/wt/gate-ask1-a, detached @ 2f83d553edf750e0e1664079e9b3bc74ddb6a8f7, base b3abb2063cb7c2e7201fff3d9c847973191ae99b. Grounds: security and architecture (ADV-2026-11-18-02 item 2). By reading only. "Green" below means what ci.txt says of this head.

**THE FIFTEEN ANSWERS**

1. **One resolution: yes.** `execute` resolves once. The facts, both grant checks, the intent record, the prompt and `publish_prepared` all take that one value, and the manifest hash is read by `bundle_path`, which is the same place in ordinary spelling. `publish_unguarded` also resolves once. The command line and the app each resolve earlier for the grant and the log's place. `execute` compares the grant with its own value, so a difference is refused. `publish_prepared` is crate-private and has those two callers only, each with a resolved path. One old exception stays: for a last name that ends in a full stop, grant, prompt and record name it with the stop and the bundle lands without it (form section 8, test 8).

2. **Owner: right.** The boundary resolves and the publish is told. The mutual naming of `publish` and `permission` is acceptable inside one crate. It is a debt to name: `resolve_destination` is a path function, not a permission one, and fits better in `publish` or a small neutral module. Not for this piece.

3. **`Staging`: sound.** `lies_in` is one system call, and `run` looks at the cancel token directly after it. `create_dir` adds only short calls. Each failure passes the same arm in `publish_prepared`, as before.
   - Nothing that was taken away before now remains. In row 13 the work folder is removed by the path it was made at.
   - A cancel with the work folder gone now gives `StagingNotRemoved` around `Cancelled`, and the record still says cancelled. Before, the message untruly said the folder was removed.
   - `Drop` is unchanged.

4. **The human's words: as approved, each clause true.** The message of `DestinationMoved`, the detail in `remove` and the two reasons in `plain_reason` equal items 4 and 5 of -68. Their only limits are those in the form's own "untrue when" column. A folder deleted before the work folder is made gives `DestinationNotWritable` instead, which contradicts nothing.

5. **The new error: inside the schemas.** `error_kind` is a string in a fixed set of keys; neither ADR-017 nor the audit's document closes its values. No version is owed. `refused` is right: the gate worked, no machine broke. The matches in `code`, `error_kind` and `publish_outcome` have no wildcard, and each names it.

6. **kernel/PERMISSION-BOUNDARY.md: true or plainly limited.** The five places hold, limited by the dated note, which names rows 14, 17, 18 and the copied folder. It nowhere says the gap is wholly closed, and says a mapped drive was not tried. Amendment 1's pair corrects a reason and no more: nothing in kernel/src asks for a terminal, and the declared absence of a timeout stands. It stays in.

7. **docs/09 and the ADRs:** no word changed, no line owed. A one-line pointer in ADR-024 would be a proposal to the human, as said at the form gate.

8. **What stays open:** the form's open rows are in the note. For the node of ADV-2027-01-01-87 this build takes no decision. Before `finalize`, `run_inner` still holds the manifest, the partitions, the viewer's assets and `staging`, which that cure needs. The test helper `lacking` can serve it.

9. **Limitation 135.** Made untrue and rightly out:
   - that a changed link moves the bundle;
   - the false success by a changed link, or by a deleted or replaced folder;
   - the half sentence on the app.

   The sentences now there:
   - changed link, the folder that the record names: true.
   - folder replaced by a link before writing begins, refused: true.
   - replaced by another folder, the new one gets it: true only before the work folder is made; afterwards the publish fails (finding 2).
   - the app does the same: true.
   - network drive letter not tried: true.
   - all earlier sentences of the item: unchanged and still true.

   Must come back: a reported success does not show a whole bundle (finding 1). What the builder took out beyond section 7's list is covered by that section's words on the source comment, but the comment is not right as it stands (finding 3).

10. **Portability: said.** The long prefix in `written_as` needs no cfg and does nothing off Windows. The tests make a junction on Windows and a symlink elsewhere, with the matching removal. Test 8 is Windows only and says so. The prefix half of test 7 means something on Windows only. All three systems are green. Share and mapped drive: untried, and said.

11. **kernel/README.md:** the permission row is right and its four new pins exist. The pointer to this form is missing (finding 4).

12. **Size:** twelve files; product and documents 141 of 250, tests 462 of 480. Nothing in the kernel already did this. The shell's `display_path` also strips the prefix, but only for showing and without checking that both spellings lead to one folder.

13. **Block on sight:**
    - (1) none: two reads, in `execute` and `publish_unguarded`.
    - (2) none.
    - (3) none: `lies_in` precedes `run`.
    - (4) none, by tests 1 to 7, 11 and 12.
    - (5) none, but for the folder the form excepts.
    - (6) see (i) below.
    - (7) none.
    - (8) none.
    - (9) none, by test 12.
    - (10) none: `remove` reports NotFound.
    - (11) none.

    **Stops:**
    - 1 not seen: test 7 green.
    - 2 open: no mapped drive run.
    - 3 and 5 not met: both tests red on the old code, by the builder's report.
    - 4 not met: test 5 green.
    - 6 not seen: test 7.

    **The builder's three things:**
    - **(i) The context in the other-error arm of `lies_in`:** I do not block. Section 5 item 4 of the form orders `classify_io`, which cannot be called without a context. The text is an engine diagnostic like its neighbours, states an engine fact and no consequence. By the letter of point 6 it is still a new text that a person can read, so the advisor says whether it stands.
    - **(ii) The second "refused:" inside `DestinationNotWritable`:** no defect. Section 5 item 7 orders this error with the resolver's text. Only direct callers of `publish_unguarded` meet it, and in the product there are none. It is clumsy, not untrue.
    - **(iii) Three paths without a test:** none is owed. The resolver's error without a path cannot be reached today. The other-error arm cannot be produced in the same way on three systems, and it fails closed. `written_as` with differing parents keeps the long spelling, which is the resolved path itself. A short Windows test for that last one (a parent folder whose own name ends in a full stop) would be worth having; 18 lines of room remain. Recommended only.

14. **The three rules: as the form says.** No export summary, no control and no tool or map code is touched.

15. **Posture**
    (a) docs/09: changes. Its words do not. What was granted, approved and recorded is now the place written to, but for the rows left open. One refusal is added and no check is removed. A bare name, and a link taken away while the prompt waits, now publish to the place the record names. That is as wide as the human read, and no wider.
    (b) How the data plane admits a consumer: changes nothing. No file of it is in the diff.
    (c) What the page may call: changes nothing. No command and no field is added.

**FINDINGS** (none blocks; 1 to 4 are to be fixed before the merge)

1. **Documentation.** KNOWN-LIMITATIONS.md, item 135: the sentence ordered by ADV-2027-01-01-87 item 4 is missing, namely that a reported success does not show a whole bundle, with the bundle verifier named. At HEAD nothing between the last write and the rename in `Staging::finalize` looks whether the listed files are there. The old sentences that carried this went out with the link's case. The source comment needs its ground too. The reviewer gives the words.

2. **Documentation.** Same item: the sentence on a replaced folder has no time. After the work folder is made, `Staging::create_dir`, `write_inner` or the rename fails instead, but for a copy, which the source comment names. Not the human's wording; the error is on the cautious side.
```
OLD: If it is replaced by another folder of the same name, the bundle goes into the new one.
NEW: If it is replaced by another folder of the same name before then, the bundle goes into the new one.
```

3. **Documentation.** Source comment of item 135. First, the app's export is no longer only read: test 11 runs `export_with_progress`, below the window.
```
OLD: Read only, not run: a link changed between the answer and the making of the work folder; and the app's own export.
NEW: Read only, not run: a link changed between the answer and the making of the work folder; and the window of the app. The app's own export was run below the window, by the test a_link_changed_while_the_source_is_read_again_never_moves_the_export in frontends/shell/src-tauri/src/publish.rs.
```
   Second, the run at f76b5aad1 showed the old behaviour, and beside the new sentences it reads as their proof.
```
OLD: and the place that the audit record named. Seen apart
NEW: and the place that the audit record named; the bundle then still went to the other folder, which this item no longer says. Seen apart
```
   Third, the comment says that the last sentences are section 7's own. After findings 1 and 2 they are not: name the ruling that gives the final words.

4. **Documentation.** kernel/README.md, list of preregistrations in this module: the last four full forms of the publish and its prompt stand there, this one does not.
```
OLD: `governance/forms/kernel/THE-APPROVAL-PROMPT-SHOWS-ITS-HIDDEN-CHARACTERS-FULL-PREREGISTRATION.md`
NEW: `governance/forms/kernel/THE-APPROVAL-PROMPT-SHOWS-ITS-HIDDEN-CHARACTERS-FULL-PREREGISTRATION.md`, `governance/forms/kernel/A-BUNDLE-GOES-TO-THE-PLACE-THAT-WAS-READ-FULL-PREREGISTRATION.md`
```

5. **Documentation, optional.** The dated note says that the publish writes to the resolved destination. For a last name ending in a full stop it writes beside it, under the name without the stop. Old, unchanged and told to the human in -68 item 6, but the note is silent. Half a sentence would do.

6. **Architecture, a debt to name.** The circle of answer 2. No act now.

Security, Correctness, Evidence: no finding. Each new path has a product caller, and the seams are proven from the real shape: `execute`, the shell's `export_with_progress`, the real program in kernel/tests/publish_cli.rs.

**TO THE ADVISOR, IN ONE PLACE**
- The final words of item 135: the owed sentence from the reviewer, the pair of finding 2, and the source comment of finding 3.
- Whether the context in `lies_in` stands. I advise that it stands. The other way is to reuse the context "creating the staging directory"; that is a code line, and then the reviewer's narrow read is owed.
- Whether the note gets the half sentence of finding 5.
- Whether the short Windows test of (iii) is wanted in this piece. I do not ask for it.
- Later, for the human and not for this merge: a pointer in ADR-024.

**WHAT I DID NOT ESTABLISH**
- I ran nothing. Green and red are CI's and the builder's word; the mutations are the reviewer's.
- A mapped drive, a share and the app's window were not tried. The run that section 9 of the form still asks for is not mine to confirm.
- The text of pull request 567 lies outside my places. I did not read whether it tells the third run in the words of ADV-2027-01-01-81 item 2. In the diff no text takes the old clause over.
- What happens on each system when a folder is copied with its work folder: read from the code, not seen.

REPORT PATH: state/consults/gates/2027-01-01-a-link-that-changes-and-the-place-of-a-bundle-build-gate-architect.md

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
