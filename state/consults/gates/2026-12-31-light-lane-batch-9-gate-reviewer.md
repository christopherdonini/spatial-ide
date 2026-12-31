VERDICT: PASS WITH NOTES — light batch 9 at 5a33cd33d, reviewer: items in a, b, c, d, e, f, g, out none; mutations red 2 of 2; blocking findings 0.

REPORT PATH: state/consults/gates/2026-12-31-light-lane-batch-9-gate-reviewer.md

Reviewed: cut/light-lane-batch-9 @ 5a33cd33d0a5ea4f0918f5c15c02f2051ef235c6. The head was right and the tree clean at start and end. The pushed branch stands at the same commit.

**Correctness: none. Evidence: none. Documentation: three findings (D-1 to D-3), to settle before the merge.** None is in the app's text or in the limitations list.

## The seven items

| Item | 1. Kind, none of the ten | 2. Behaviour | 3. Words | 4. True | 5. |
|---|---|---|---|---|---|
| a | 4, with its comment (3) | the one string | equal to the approved draft | yes | IN |
| b | 2, with its source comment | none | equal to the report's NEW and to the ruling | yes | IN |
| c | 3 | none | the eighth gate's NEW, plus a lead-in | yes | IN |
| d | 3 | none | the eighth gate's NEW | yes | IN |
| e | 3 | none | the custodian's, faithful to the report | yes | IN |
| f | 3 | none | equal to note N-2's NEW | yes | IN |
| g | 6 | none, a test alone | not applicable | holds what its name says | IN, see D-1 |

No item leans on another.

**How the diff shows answer 2**
- **a:** with block comments stripped and the string swapped, the parent file equals the commit's file.
- **b:** two lines differ, the item's paragraph and its HTML comment. The paragraph with OLD swapped for NEW is the new line. The comment only gains the sentence that names the ruling.
- **c, d, e:** one HTML comment line each.
- **f:** the parent file with N-2's OLD swapped for its NEW is the commit's file.
- **g:** 17 lines added, none removed.

**What reads the four files**
- **KNOWN-LIMITATIONS.md:** verify-cites and verify-quotes read it, both green. rotate-plan-summaries.mjs looks only for item numbers, and none changed. Neither the site, the bundle nor the installer's resources take it.
- **reopenNotices.ts:** the app compiles it. reopen.mjs and second-open.mjs read exported constants from it by name. `RELINKED_FILE` is not exported and neither suite asks for it. Its unit test holds no words of the old sentence.
- **tileViewportStreamManager.ts:** only a comment changed.
- **The source-scanning shell tests** walk the source folders. The shell's whole vitest passed in CI at this head.

## Clauses signed

**a. The notice after a re-link**
- **Both ways to a re-link:** `relinkOffer` gives the choice at `not_found` and at the refusal with a locator. Both send `relink`. `open_project` then uses it before `data_at`, so the project did open with the chosen file. `relinked` in `admitProject` is true only for a call that carried one.
- **Where the file does not differ:** `reopenApply` pushes the notice only when `observed` or `admission` is not empty, so nothing is shown.
- **`{parts}`:** file part alone, admission part alone, or both; each reads on from the new sentence. Both empty never reaches the builder. For the admission part alone, "That file differs" is the older sentence, unchanged. By reading, a reopen sends the recorded claims again, so I found no ordinary way there with an identical file. I did not prove that none exists.
- **The comment's account of the records:**
  - `open_project` writes `LOCATIONS` for every re-link, on both routes, after the engine's open and inside the call. A failed write closes the dataset.
  - `project.spatial` keeps its old locator until `Projects::save` judges the place again.
  - Items 131 and 73 say the same.
- **Other text:** no test, walkthrough row, README or limitation quotes or describes the old sentence. Walkthrough row AE1 quotes another notice, `REOPEN_LOCATOR_REFUSAL_NOTICE`. That one is still true, because it is shown only where the project file holds the place. Four forms quote the old text as dated records; see N-1.

**b. Item 126, its new sentences**
- **Found by reading, then met by tests:** all the runs in the trial report's list are test runs.
- **The held run:** the tester's report on main has two refused-look lines, one failed recovery, and the panel still showing the earlier filter.
- **The other run:** one Apply, right after a file was opened, with tiles planned and all four stream connections in use. The re-issue's refusal is in the log. The Apply's own refusal follows from `applyFilter`, which writes that line only after a refusal; its code is not in the log, and the item does not claim it.
- **That build asked for tiles it no longer needed:** two tiles were asked for and given up.
- **The app no longer does this:** at this head `clearAll` takes the queue before it cancels, and `reissueUnrestricted` goes through it.
- **A change can still be refused:** `acquire` in engine/src/pool.rs refuses at capacity and never queues.
- **Neither run looked at the map:** as both reports have it.
- **Beside it:** the heading and the older sentences stay true.
- **The item with the same old ending is 123 on main, not 125;** main's list has no 125. It is about a pasted definition with an entry given twice. Neither this batch nor pull request 535 touches that. I did not search for a run that met it.

**c. Beside item 131**
- For a file inside the folder, `judge` writes a project-relative place at the save. After the rename, `check_inside` answers `Unresolvable`, which is item 73's refusal, and `relinkOffer` gives the same choice.
- `data_at` returns on the project's own place and never reaches this computer's record. After a save, `judge` has written the new place, or none, and the next open finds the right file either way.
- The seventh gate's section b holds the case as cited.
- A file reached through a link, or with no canonical spelling, is left out of the project file by `judge`. Item 131's own sentence covers that. No change asked.

**d. Beside item 130**
- The constant is `VIEWPORT_QUERY_MIN_INTERVAL_MS`, 120, in viewportStreamManager.ts. `debounce` in candidateArmSession.ts takes it.
- `onViewportChanged` only marks the change and restarts the wait, so the sentence stands until the plan runs. The status module's own "Declared gap" says the same.
- **A drag, a wheel tick and a double-click zoom** all pass `onViewStateChange`, then `reportViewport`.
- **There are no plus and minus buttons.** The two zoom buttons, Zoom to layer and Zoom to selection, move the view once through `fitToExtent`, which reports the same way.
- A pause of 120 ms inside a gesture lets the plan run. The new words allow for it; the old ones did not.

**e. Beside item 132**
- **Six runs:** the report's first line says six of six. They are the six table rows M1a to M4b, each run twice.
- **Another feature:** M1a and M1b. **Colours on other features:** M3.
- **No line named the filter or the colours as doubtful:** true of all runs.
- **The general line at each first reopen:** 12 of 12.
- **Silence at the reopen after a save:** M1, M2 and M3, the runs that saved.
- **A development build:** the report says debug app.
- **"Most" is right:** the route after a re-link, for one, was not run.

**f. On `latestMembership`**
- The queue is filled at two places only: in `onCameraChange`, after the field is assigned, and in `mintAndStart`'s requeue.
- That requeue tests `membership === null || membership.has(tileKey)` before the push. Null cannot occur there, since a tile is minted only after a plan.
- The old closing claim should not be carried over. A tile kept across a later camera change was queued under an earlier membership, so the claim was too strong. The sentence's point, that the field cannot go stale for a queued tile, follows from the two places now named.

## g. The new test
- It drives `reissueUnrestricted` with a null filter, once without a box and once with one. Each time it asserts exactly one line. No existing line changed.
- **Before any mutation:** 16 passed.
- **Mutation 1, the declared one:** in `endRefusedLook`, `filter=${filter === null ? "none" : "set"}` became `filter=set`. 1 failed, 15 passed; this test alone. Expected `filter=none area=none`, received `filter=set area=none`.
- **Mutation 2, mine:** the area half became `area=${bbox === null || filter === null ? "none" : "set"}`. 1 failed, 15 passed; this test alone. Expected `filter=none area=set`, received `filter=none area=none`. So no older test holds the area of a look without a filter.
- After each, `git restore --worktree` left an empty status. At the end: 16 passed, tree clean.

## The batch
- **Count, by mine:** 30 added, 13 removed, 43 in four files. One empty commit first, seven item commits with one file each, one merge of main at e8e583d06. Every changed line belongs to its item. The declared list equals what was built.
- **The first commit's message,** with its sign-off line filtered out, was printed and read. It lists a to g with their files, the one test and its mutation.
- **Line references:** I ran `git grep` for each file name followed by a line number, outside state/ and site/.
  - Three files keep every line number, since each hunk replaces as many lines as it removes.
  - The test file grows only at its end, and nothing refers into it by line.
  - So nothing now points elsewhere because of this batch.
- **Open pull requests,** each head against its own merge base with main:
  - e8ce69bc7, 518ec4e3a, fc211ac56 and 73200b6b8 each change the limitations list and none of the other three files.
  - Items 126, 130, 131 and 132 are the same at base and head of the first, and absent from the other three.
  - The body's sentences on them are true.
- **Posture:** docs/09: changes nothing. How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. What the page may call: changes nothing.
- **Cites and quotes:** I rest on checks.log, four cite runs and one quote run, all exit 0.
- **CI:** the full run exists at the head. All eleven rows pass, "typecheck · build · vitest · cargo test" and the installer build among them. The Rust workspace workflow is not among them: its path filter takes none of these four files, and no Rust file changed.
- **Commit messages:** each of the nine has one sign-off line and one model trailer. No email in the text.

## Documentation, before the merge

**D-1. The test has no comment that names its red change.** The standing form asks for one beside the test, and the seventh batch's test has one. The form also lets only reverts follow the reviewed head, so the advisor says whether this comment line enters now or in the next batch. Words, to go directly above the `it(`; the claim is what mutation 1 showed:

NEW
```
  // RECORDED MUTATION: in `endRefusedLook` (candidateArmSession.ts) write `filter=set` as a constant. Expected failure: the line reads `filter=set area=none`.
```

**D-2. The body, "Item b.".** It counts three runs and then says that the new sentences tell what they showed. The count agrees with the trial report, but the item describes two. Replace that paragraph's third sentence, which begins "The new sentences say":

NEW
```
The new sentences describe two of them, and say what pull request 535 cured, what it did not, and that neither run looked at the map.
```

**D-3. The body, after this gate:** the "Draft" paragraph is out of date, and the answer cells are empty.

## Notes, nothing to change
- **N-1. The first commit's message says that no document quotes the old notice.** Four forms do, as history: G-AD-PART-AD-STRINGS, RELINK-AFTER-REFUSAL-AT-THE-RECORDED-PLACE, and STRINGS-3-AND-19 for main and for the release branch. No living document does. ADV-2026-12-31-02 item 3 asks for every quoting document to be corrected, but the lane may not touch a form. The custodian may want one line on that in the body.
- **N-2. Item a's commit message gives a wrong reason.** It says that the old sentence spoke of the current data; that is the other notice, `CHANGED_FILE`. The old sentence spoke of the place being recorded at a save. The body has it right, and a commit is not amended.

## Not established
- No app was run, so the notice was not seen on screen. No build and no other test was run.
- The admission-only case of a, as said there.
- The recover run's log itself: I read the two reports on it.
- I did not look up which pull request number belongs to which of the four commits.

## Files read
- The standing form, the three rulings with the human's approval, and the approved draft.
- The trial report of item 126, both reports on its two runs, the gates of batches 7 (in part) and 8, the build gate of pull request 535 (its notes), and the tester's report on the renumbered file.
- In part: KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md, kernel/src/project/mod.rs and resolver.rs, kernel/src/dataset_ref.rs, engine/src/pool.rs, reopenNotices.ts and its test, openProject.ts, AdmissionPanel.tsx, App.tsx, candidateArmSession.ts and its mintWindow test, tileViewportStreamManager.ts, debounce.ts, WorkingCanvas.tsx, residencyStatus.ts, reopen.mjs, second-open.mjs, the workflows' triggers.

**One departure:** a `git show` of an older commit (0beeae8b4) printed its author and sign-off lines into my own output. Nothing of them is in this report or in a file.

No call was refused. The first test run passed the tool's time limit and finished in the background; nothing of mine is running.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
