# G3 round 11: the architect's gate at 1d096648, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), G3 round 11's gate at 1d096648 (ADV-2026-12-11-10 items 7 and 8). Its second hand-back, filed here, replaces its first (16723 bytes, sha256 6c26a9b5b23e8a18ba2ea2f425505fb840e3521abf4fdbe5aa6dc3ed07f77011, findings 2), and answers the two questions of ADV-2026-12-11-17 item 3, sent to it while it ran; by the facts script its first call was at 2026-12-11T10:12:31.362Z and its last at 2026-12-11T10:21:41.318Z, on claude-opus-5-5 alone, its calls Read 70, Grep 60, Glob 6, SubagentHandback 3. Received before 2026-12-11T10:22:30Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (15592 bytes, sha256 3b387630f21213dfd2da7d113dcde1bc1f8f0e45b70d9d91f75cb3f76fc59d5b). Nothing is changed.*

---

G3 ROUND 11 GATE AT 1d096648edbd1b1389a1f6339119990b33da3ade, ARCHITECT: PASS WITH NOTES; posture in those points alone: yes; items 1 and 4 built as ordered and no more: yes; findings: 4, of which before the merge: 4; read cut/g3-export-of-a-new-local-folder @ 1d096648edbd1b1389a1f6339119990b33da3ade

*This report replaces the one I handed back first. It answers the coordinator's two added questions (ADV-2026-12-11-17 item 3) in a new item 7, and adds F3 and F4 to item 6. Items 1 to 5 are unchanged.*

Mapped onto AUTONOMY §22: **Correctness: pass. Evidence: pass, with one non-blocking finding (F3). Documentation: 3 findings (F1, F2, F4).** All four must be fixed before the merge. None blocks, and none needs a re-gate, except that F3's test change needs the reviewer's narrow read.

## 1. The amendment against the change

**Amendment 11 item 2 (the sentence under Whole dataset): done.**
- `publish.rs` has a new `pub const WHOLE_FILE_FILTER_SENTENCE`. Its name does not contain `FILTER_SCOPE_SENTENCE`. I compared its literal with the fence of ADV-2026-12-11-10 item 2 character by character and they are equal. I cannot hash, so the amendment's sha256 was not recomputed by me.
- `PublishScope::filter_scope_sentence` has three arms, in this order: `ViewportBbox if filter_active` gives the old sentence, `WholeFile if filter_active` gives S-26, anything else gives `None`. It travels in `PublishSummary::filter_scope`.
- `digest_summary` is unchanged. The digest covers the filter flag and the row-scope sentence, and those fix which sentence is shown, so the sentence is bound by the digest.
- No page code changed: `types.ts` changed in two doc comments only.
- The host test is replaced by `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active`.
- `e2e/publish.mjs`: `readWholeFileFilterSentence` and `stepFiltered` are done.
- The words are made true in the docs of `filter_scope_sentence` and of the `filter_scope` field, in two docs in `types.ts`, in the step doc and in one README paragraph. The README's second place stays, as ADV-2026-12-11-15 item 3 rules.

**Item 3 (the three pairs): done,** each New as the ruling has it.

**Item 4 (the picker's parent): done.**
- `binding_publish_export` takes an injected `window: tauri::Window` and chains `.set_parent(&window)`.
- `client.ts` is unchanged.
- No Cargo, lock, package or conf file is changed.
- The pin is in place, the other two pickers are untouched, and row G20 matches the ruling's fence.

**Item 5 (the M4 banner): done.**

**Items 6 to 8 (no code, the count, the order):** nothing was built for 6, and §7 is not in the diff.

**ADV-2026-12-11-15's pair: done.** W changes the `FILTERED'` row and nothing else.

**Changed lines that no item orders.** None changes behaviour:
- the first doc line of `binding_publish_export`, which is true of the code;
- the S-26 constant's doc;
- the `PUBLISH_RS` constant, the try/catch in `main` and the step's note text in `publish.mjs`;
- the removed "Observed at ec847095…" record of the superseded test.

**What the closing amendment still owes:**
- item 6's references;
- item 7's count against §7, class 8 if over (this round alone is +77/−24 over 7 files);
- ADV-2026-12-11-15 item 3, for the README count;
- item 4's open gap, with what item 7 below adds (F4);
- both new test names, each with its commit id;
- the mutation observations, by reference to the reports.

## 2. The constitution

- **docs/01: holds.** P7 and "never block the canvas" are about frames; an owned picker disables input, not rendering (a reading of the platform). The picker can be cancelled. The class and the audit record are unchanged. S-26 is the export owner's own fact (`PublishScope::to_query` sends no filter, and `FILTERED'` shows 2000 rows) and is marked.
- **docs/02 and docs/10, ADR-006, docs/08:** no change.
- **docs/09: changes nothing.**
- **ADR-019: changes nothing.** No command or ticket is added, read from the code and the diff, not from the ADR's text.
- **ADR-020: changes nothing.** No origin, CSP or conf change is made. `Window` is injected by Tauri from the webview that called, and is never taken from the page's arguments.
- **The page's calls to the host: change nothing in the calls.** The answer of `binding_publish_summary` now holds a string under Whole dataset with a filter on.
- **ADR-024:** the 2026-12-10 note's condition "whether the filter is included" is now met. The 2026-11-06 note (the human's typed words) stays true of `FILTER_SCOPE_SENTENCE` as a dated note; it is red-line text, and I make no finding.
- **§8 items 2, 8 and 10:** clean.
- **Can an export start while no summary is shown? Not in ordinary use.**
  - `.publish-open` is `disabled` while `summary === null`.
  - `handleExportClick` needs `answerIsCurrent` and a summary outcome.
  - `publishExport` has one product caller, that handler.
- **Outside ordinary use:** a page script can call `binding_publish_export` with a digest got from `binding_publish_summary` while nothing is shown, and the picker's accept is still needed. This is gap D-3, and this round does not change it. The dev hook `runExportWithDestination` does not need a shown summary either.
- The Declared statement holds: the page's echo is still for Current view alone.

## 3. The run

- **Run A at W:** green, 5 of 5 steps pass. As predicted.
- **Run B under M-WF:** `FILTERED'` fails at its `filter_scope` assertion, and the other four steps pass. As predicted.
- **The worker's runs at H:**
  - M-WF: fails at the test's filter-on assertion. As predicted.
  - M-PARENT: the pin fails by name. As predicted.
- Each run used its own warm-up's exe. Which two crates "without the two crates" refers to, I cannot say from my inputs; W's manifests equal B0's.
- **W cannot change H's runs.** It changes `MANUAL-WALKTHROUGH.md` alone, which no build or test reads.
- **Note:** `D:/wt-targets/g3` now holds the M-WF exe. Rebuild before any later run.

## 4. Item 8 of ADV-2026-12-11-10

**(a) Yes.** The posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of 2026-12-11, and in no other.
- Both changes of this round fall within point 1 of 2026-12-06: S-26 meets the first condition, and `set_parent` makes the approving picker owned by the window.
- Items 2 and 3 rest on code this round does not touch.
- One consequence is item 4's own: whoever opens the picker, a page script included, leaves the window taking no input until the person answers. This rests on a reading, not a run. Item 7 adds the case where no handle is had.

**(b) Yes.** What was built is what items 1 and 4 order, and nothing more. Whether it gives the effect in every case is item 7's subject.

## 5. The rule of 2026-10-05 (section 2)

- **Verdicts that carry forward** are those that rest on lines unchanged at W:
  - the kernel;
  - the approval, the digest, the taken-name check, the grant, the audit record and the cancel registry;
  - `binding_publish_summary` and the seam;
  - `lib.rs`, the capabilities and the conf;
  - all page code;
  - the other suites, none of which asserts `filter_scope` with Whole dataset and a filter on.
- **Decided afresh this round:**
  - item 1 against the first condition;
  - the picker chain of `binding_publish_export`, where `picked` still flows unchanged;
  - the superseded test and assertion.
- **Not run at W:** the readers of `publish.rs`'s text in `PublishPanel.test.ts` and `export-view.mjs`. By reading, their first match is unchanged. CI's vitest at W shows the first.
- Documentation findings never cause a re-gate.

## 6. Findings

**F1. A test name that is now untrue.**
- Place: `PublishPanel.test.ts`, the test "(U12)".
- Class: Documentation. Not blocking. Before the merge. Words only. Not the human's wording.
- The name says no filter sentence shows. It renders with `answer: null`; once a summary is shown, S-26 shows.
- Do not rename it: `governance/forms/frontends/PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md` names it.

Old:
```text
  it("Whole dataset with a filter on shows no filter sentence (U12)", () => {
```
New:
```text
  // Rendered with no summary shown (`answer: null`): once a summary is shown under Whole dataset with a filter on, it carries the host's `WHOLE_FILE_FILTER_SENTENCE` (publish.rs).
  it("Whole dataset with a filter on shows no filter sentence (U12)", () => {
```
Each clause checked:
- `renderControls` defaults to `answer: null`.
- With a summary shown, `PublishControls` renders `summary.filter_scope`.
- The `WholeFile if filter_active` arm returns S-26.

**F2. KL item 8's source comment does not record this round's revision.**
- Place: `KNOWN-LIMITATIONS.md`, item 8's source comment.
- Class: Documentation. Not blocking. Before the merge. Words only. Not the human's wording.
- Its last state, "Revised 2026-11-06", says the filter sentence shows only under Current view. W contradicts that, and no revision line records it.

Old:
```text
The pairs: item 8, the first and the second. -->
```
New:
```text
The pairs: item 8, the first and the second. Revised 2026-12-11 by the same piece: the sentence for Whole dataset with a filter applied is the advisor's wording under the human's delegation of 2026-11-13 (ADV-2026-12-11-10 item 3), not the human's; its source is WHOLE_FILE_FILTER_SENTENCE and PublishScope::filter_scope_sentence in frontends/shell/src-tauri/src/publish.rs. -->
```
Clause check: ADV-2026-12-11-10 item 3 gives the pair under the delegation, and both symbols exist at W. The worker should check that the Old stands once.

**F3. The pin passes with the call commented out (question 1).**
- Place: `commands.rs`, `the_publish_export_save_picker_is_given_the_calling_window_as_its_parent`.
- Class: Evidence. Not blocking. Before the merge. Not words only: it is a test change, and needs the reviewer's narrow read and one run.
- Answer in item 7 (1).
- Proposed: in the `any` closure, test `!l.trim_start().starts_with("//") && l.contains(".set_parent(")`. Then record a second mutation, M-PARENT-C (the line commented out, predicted to fail by name), and observe it.

**F4. The declared gap does not name the case where no handle is had (question 2).**
- Place: Amendment 11 item 4's declared gap, and the closing amendment.
- Class: Documentation. Not blocking. Before the merge. Words only, as references in the closing amendment.
- Answer in item 7 (2).

## 7. The coordinator's two questions (ADV-2026-12-11-17 item 3)

**(1) Would the pin pass with `.set_parent(&window)` commented out? Yes.**
- The pin passes if any line in its range contains `.set_parent(`: `product[start..end].iter().any(|l| l.contains(".set_parent("))`. It skips no comment line, so `// .set_parent(&window)` still matches.
- Its range also takes in the `///` doc comment and the attribute of `binding_publish_cancel`, because the range ends only at the next line that starts with `pub `. Today no line there contains the text.
- It does not check that the argument is the calling window.
- M-PARENT (the line removed) fails as predicted. The pin meets what the ruling ordered.
- It is a finding (F3): commenting the call out is the ordinary way it goes dead, and the pin is the only automated guard of item 4.
- It does not block: at W the call is present in the code (`binding_publish_export`), and the build compiles it against the locked versions.

**(2) What the picker does when the window's handle cannot be had.**
- **What I cannot see from my folders:** the source of tauri-plugin-dialog 2.7.2 and of the dialog library under it. From memory, not read and not verified at that version, the plugin's `FileDialogBuilder::set_parent` keeps the parent only when both `window_handle()` and `display_handle()` succeed. Otherwise it returns the builder unchanged, with no error and no log.
- **If that is so,** the Save picker then opens with no parent and no word. The app's window then takes input while the picker is open, and nothing in the shell can know it, because `set_parent` returns `Self` and no `Result`.
- **So, in so many words:** if the plugin at 2.7.2 drops a handle it cannot get, as I recall, the build cannot keep item 4's sentence ("the window takes no input while the picker is open") in that case.
- **When that case can arise:** the command is invoked by a click in that same window, so the window exists when the call arrives. By my reading, the handle can fail only if the window is being torn down within the command's own round trip; then no one is left to click behind the picker. That is not ordinary use. Under the wording rule's terms it needs timing inside one request round trip, so it does not block, and it is to be named.
- **Do G20 and the declared gap say enough? Not quite.**
  - G20 tests the ordinary case and asks the human to record what the window did. That is enough for the ordinary case.
  - Neither G20 nor the declared gap names the silent fallback. The human's item 4 says it comes back to them "if it cannot be built so".
  - The closing amendment should name the case: the plugin's behaviour on a failed handle, as the reviewer reads it at 2.7.2, and that it is reachable only inside the command's round trip. That is F4.
- **This goes to the advisor, and then to the human,** whether to accept the named case or to order a check. A check would be: the shell asks `window.window_handle()` itself first, and refuses the export with a word if it fails. That is code beyond what item 4 ordered, so it is theirs to decide.
- **Asked of the custodian:** the reviewer's reading, or these paths, which I was not given and did not search for:
  - tauri-plugin-dialog 2.7.2, `src/lib.rs`, `FileDialogBuilder::set_parent`;
  - its desktop `save_file` path;
  - the dialog library's Windows save dialog, where it passes the owner window.

## Files read

**In D:/wt-data/g3-r11g-1211/ref:**
- read whole: `SIZES.txt`, `adv-11-10.md`, `adv-11-15.md`, `numstat.txt`, `change.patch`, `human-2026-12-11.md`, `adv-10-42-draft.md`, `human-2026-12-06.md`, `adv-06-11-draft.md`, the three r11 reports and `product-first-direction-2026-10-05.md`;
- `form.md`: the Header to §1, §7 to §9, and Amendments 10 and 11 whole; the rest by search.

**In D:/wt/g3:**
- `commands.rs`: from `binding_publish_summary` to the seam, and searches.
- `publish.rs`: the imports through `summary`, the filter-scope tests, and searches.
- `PublishPanel.tsx`: `answerIsCurrent` through `PublishControls`.
- `PublishPanel.test.ts`: `renderControls` through the MF1 case.
- `types.ts`, `client.ts` and `surfaceRegistry.ts`: by search.
- `e2e/publish.mjs`: its header, and searches.
- `e2e/README.md`: two paragraphs.
- `e2e/colour.mjs`: in part.
- the other suites: by search.
- `MANUAL-WALKTHROUGH.md`: rows G1 to G3, G15 to G16 and I6 to I8, and searches.
- `KNOWN-LIMITATIONS.md`: items 42 and 73, and searches.
- `styles.css`: the publish rules.
- `Cargo.toml`: its features.
- `docs/01`: whole.
- `docs/09`: by search.
- ADR-024: its appended notes.
- ADR-019 and ADR-020: file names only.
- one form and two `state/consults` files: by name search.

## Departures

- One broad Grep's output was saved by the tool to a file under `<profile>/.claude/projects/…/tool-results`. I did not open that file.
- I read no crate source, and I recomputed no hash.
- I handed back once before this. This report replaces that one, because of the coordinator's added questions.

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-gate-at-1d096648-architect.md

No call was refused.
