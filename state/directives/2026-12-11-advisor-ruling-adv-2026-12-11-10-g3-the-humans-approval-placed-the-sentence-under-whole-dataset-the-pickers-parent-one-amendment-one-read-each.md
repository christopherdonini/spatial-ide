# The advisor's ruling ADV-2026-12-11-10, under the human's delegation of 2026-11-13, not the human's words: G3, the human's approval placed: the sentence under Whole dataset, the picker's parent, one amendment, one read by each gate

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-10.md in the advisory folder, 8827 bytes, sha256 a86821e48d40bc976ce735238a6e7f0b22dd49f04a3d8003cd74c659349de88a, UTF-8, last modified at 2026-12-11T07:02:32Z by the file system. It was named by a session message received before 2026-12-11T07:03:59Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-10, to the custodian, 2026-12-11 (07:02Z). G3, the export of a new local folder: the human's message of 2026-12-11 placed. The sentence under Whole dataset, the Save picker's parent, one amendment, one read by each gate at the final head.

Read by me: the human's message as filed on main at bf6a6a98, and the draft it approves (ADV-2026-12-10-42), with no word added; on G3's branch at 95b5f2b3, in the shell's `publish.rs`, the scope's two sentence functions, the constant `FILTER_SCOPE_SENTENCE` with its doc, the digest's use of the filter flag and the two host tests on the filter sentence; in `commands.rs`, `binding_publish_export` whole; in the page, the lines of `PublishPanel.tsx` that show the summary and the echo, and the doc in `types.ts`; every line of the e2e suites and their README that names the filter sentence; walkthrough rows G2, G3, G8 and G16; `KNOWN-LIMITATIONS.md` item 8; the two findings in the gates' build reports. Not read: the plugin's and the dialog library's code (the reviewer read them; I do not read the registry); the form's amendments again; the page's tests whole.

1. **What the message is.** Both drafts are approved with no word added. So for G3, in the human's words now: item 1 holds (the sentence is built), item 2 holds (three effects accepted), item 3 holds (the time between the click and the grant is accepted for the merge; row G15 at the sitting), item 4 holds (the picker belongs to the app's window), and item 6 is the rule of the merge.

2. **The sentence (their item 1).** With Whole dataset chosen and a filter on, the summary carries this sentence in the place where Current view carries its own. The fence starts at the first column.

```text
[P6 placeholder] your filter is not applied to this export: the rows it hides on the map are exported too
```

   - It is the advisor's words, a marked placeholder until the human's sitting, as their item 1 says. It enters the form's list of strings as the next S number.
   - The shape. A new constant in `publish.rs`, named `WHOLE_FILE_FILTER_SENTENCE`. The name must not contain `FILTER_SCOPE_SENTENCE`: the page's pin test and `export-view.mjs` find that constant by an unanchored pattern. `filter_scope_sentence` gives the new sentence for the whole file with a filter active, the present sentence for the current view with a filter active, and nothing without a filter. It travels in the field `filter_scope`, so the page shows it by the line it has; no page code changes. The digest already takes the filter flag, so it does not change.
   - The page's echo before a summary is shown stays for Current view alone. Declared: under Whole dataset no sentence shows while no summary is shown. The gates say from the code whether the export can be started while no summary is shown.
   - The tests. The host test `the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter` is replaced by one that asserts the new sentence with a filter and nothing without, under a name that says so. Its mutation, M-WF: the whole-file arm gives nothing. Predicted: that test fails by name at its filter-on assertion. In `publish.mjs`, the step FILTERED′ asserts the new sentence, read from `publish.rs` as `export-view.mjs` reads the other; under M-WF it fails at that assertion and every other step passes.
   - The words that become untrue are made true in the same commit: the docs in `publish.rs` and `types.ts` that say the field is null in every other case or that Whole dataset shows no sentence, the step doc of `publish.mjs` and any other comment of the suites that says so, and the README's two places. The reviewer reads each clause against the code.

3. **KNOWN-LIMITATIONS item 8 and the walkthrough.** Three pairs, each Old once on the branch at 95b5f2b3 by my count. The fences start at the first column.

KL item 8, Old:
```text
With **Whole dataset** chosen, it does not show that sentence, and its row-scope line says the whole file, every row the dataset contains.
```
New:
```text
With **Whole dataset** chosen and a filter applied, it shows another sentence, also marked **[P6 placeholder]**, saying that your filter is not applied to this export and that the rows it hides on the map are exported too; its row-scope line says the whole file, every row the dataset contains.
```

Row G8, Old:
```text
With **Whole dataset** chosen and the same filter on, the summary does not show it, and its row-scope sentence reads
```
New:
```text
With **Whole dataset** chosen and the same filter on, the summary carries another sentence in the same place, *"[P6 placeholder] your filter is not applied to this export: the rows it hides on the map are exported too"* (`publish.rs::WHOLE_FILE_FILTER_SENTENCE`), and its row-scope sentence reads
```

Row G16, Old:
```text
the filter-scope sentence (G8);
```
New:
```text
the two filter sentences, one under Current view and one under Whole dataset (G8);
```

4. **The picker (their item 4).** In `binding_publish_export` the Save picker is given the app's window as its parent, by the plugin's own `set_parent`, with the window that called the command, injected by Tauri. The page's call does not change: no argument is added that the page supplies. No dependency, manifest or lockfile changes.
   - If it cannot be built so with the locked versions, nothing is built in its place and it comes back to the human, as their item 4 says.
   - A text test pins it: in the lines of `commands.rs` above its test module, the picker chain of `binding_publish_export` holds `set_parent`. Its mutation: the call removed; the pin fails by name.
   - Declared as a gap: no run of this project shows that the window takes no input while the picker is open. No CDP driver reaches the picker, and no new suite is written for it. The reviewer reads, in the locked versions, that a parent given so reaches the system's dialog as its owner. The human sees it at the sitting, in the new row below.
   - The other two pickers of that file (open a file, pick a folder) are not approvals and are not changed. Named, not fixed.
   - The new walkthrough row, after G19. The fence starts at the first column.

```text
| G20 (added 2026-12-11; the human's message of 2026-12-11, item 4) | Click **Export interactive map…**. While the Save picker is open, click on the app's window behind it (on the map, then on a control of the Export section) and press a key. Then dismiss the picker with its own **Cancel**. | The app's window takes no input while the picker is open: nothing on the map or in the panel reacts, and the picker stays in front. This rests on a reading of the code (the picker is given the app's window as its parent); no run of this project has shown it. Record what the window did. |
```

5. **Their items 2 and 3 need no code.** The closing amendment names the three effects and the open time in the human's words, with the directive's path.

6. **The banner above the M4 test** goes into this round (ADV-2026-12-11-08 item 6). In `publish.rs`, once at 95b5f2b3:

Old:
```text
the registry entry a finished prepare must not leave behind.
```
New:
```text
the registry entry a finished export must not leave behind.
```

7. **The order, and one read by each gate.**
   - One amendment, class 9, written by you from items 2 to 6 before any code. Its first line carries the words `scope addition` and the path of the human's message of 2026-12-11. No form gate reads it alone.
   - The worker builds on 95b5f2b3. The count against the declared size goes into the closing amendment (class 8 if over).
   - The tester runs the publish suite once at the final head and once under M-WF, with a warm-up build first (ADV-2026-12-10-33 item 8). This is also the run on the app built without the two crates, which was still owed.
   - Then each gate reads once, at the final head: the amendment, the change, the run. A verdict and a row each (ADV-2026-12-10-23 item 5).

8. **What each gate says at the final head, in so many words (their item 6).**
   - That the security posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of their message of 2026-12-11, and in no other; or what other.
   - That what was built for items 1 and 4 of the message of 2026-12-11 is what those items order and nothing more; or what more.
   - My reading, named to the human in the digest: a change that their items 1 and 4 themselves order is not "anything else" in their item 6. If a gate finds that either change goes beyond its item, or cannot say, the piece goes to the human.

9. **The merge.** After those reads I make the merge check. Their item 9 of 2026-12-06 stands: the surface is in no release until they have passed it at a sitting, and it is not in v0.2.
