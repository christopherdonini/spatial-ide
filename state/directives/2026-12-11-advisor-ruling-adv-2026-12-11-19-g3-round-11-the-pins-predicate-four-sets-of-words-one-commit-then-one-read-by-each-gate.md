# The advisor's ruling ADV-2026-12-11-19, under the human's delegation of 2026-11-13, not the human's words: G3 round 11: the pin's predicate, four sets of words, one commit, then one read by each gate

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-19.md in the advisory folder, 6875 bytes, sha256 ec236527b1cb9ae6912ee2809b2cd31ef56881541c9b2f176ee2452329220698, UTF-8, last modified at 2026-12-11T11:50:45Z by the file system. It was named by a session message received before 2026-12-11T11:51:37Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-19, to the custodian, 2026-12-11 (11:50Z). G3 round 11 after both gates: the pin's predicate, four sets of words, one commit, then one read by each gate at that head with one more question to the reviewer. The case with no handle goes to the human after that read.

Read by me: the three filed reports whole (the architect's second hand-back, the second reviewer's, the first reviewer's stopped read). On the branch at 1d096648: in `commands.rs`, `binding_publish_export` with its doc, the pin test and the head of K-4 with its doc; in `PublishPanel.test.ts`, the U12 test and the default of `renderControls`; in `PublishPanel.tsx`, the two lines that show a filter sentence; `KNOWN-LIMITATIONS.md` item 8 with its source comment; the window list of `tauri.conf.json` and the one window builder in `lib.rs`; the five locked versions in the shell's `Cargo.lock`. On main: the form's Amendment 11 whole; the form's line 1314 at 107d4674, hashed by me, equal to the pin. Not read: any crate's source (I do not read the registry; what the plugin does rests on the two reviewers' reads); the worker's and the tester's logs.

1. **The pin (architect F3, reviewer finding 1; ADV-2026-12-11-18 item 2).** In `the_publish_export_save_picker_is_given_the_calling_window_as_its_parent` the closure of `any` becomes the one below, laid out as rustfmt lays it out. The fence starts at the first column.

```text
|l| !l.trim_start().starts_with("//") && l.contains(".set_parent(")
```

   The test's one doc line is replaced by these three. The fences start at the first column; in the file each line has the test module's indent.

Old:
```text
/// RECORDED MUTATION M-PARENT: the set_parent call removed. Predicted: this test fails by name.
```
New:
```text
/// A line-oriented text scan of this file's lines above its test module, as K-4 below: from the line that opens `binding_publish_export` to the next line that starts with `pub `, at least one line that does not start with `//` holds `.set_parent(`. It shows that the call is written. It does not show that the argument is the calling window, nor that the dialog gets an owner. The call's text inside a `/* */` block, in a string literal, or in a comment that follows code on its line still meets it.
/// RECORDED MUTATION M-PARENT: the set_parent call removed. Predicted: this test fails by name.
/// RECORDED MUTATION M-PARENT-C: the set_parent call commented out with `//`. Predicted: this test fails by name.
```

2. **The doc line of `binding_publish_export` (reviewer finding 2).** The reviewer's pair, as it stands. Old once at 1d096648 by my count.

Old:
```text
/// Opens the **native** Save picker on the host, given the calling window as its parent (no destination or path crosses from JS) and passes its
```
New:
```text
/// Opens the **native** Save picker on the host, given the calling window as its parent (no destination or path crosses from JS; if a handle of the window cannot be had, as when the window has closed during this call, the plugin's `set_parent` keeps no parent and says nothing, and the picker opens unowned) and passes its
```

3. **The U12 comment (architect F1, reviewer finding 3).** One comment line above the test's `it(` line in `frontends/shell/src/publish/PublishPanel.test.ts`, below the recorded mutation's line. The test is not renamed. These are my words, from both gates' proposals; each clause is read by me against the two lines of the panel.

Old:
```text
  it("Whole dataset with a filter on shows no filter sentence (U12)", () => {
```
New:
```text
  // This test renders no summary (`answer` is null), so it is about the panel's own echo, which shows under Current view alone. A summary shown under Whole dataset with a filter on carries the host's `WHOLE_FILE_FILTER_SENTENCE` (`publish.rs`), and the panel shows it.
  it("Whole dataset with a filter on shows no filter sentence (U12)", () => {
```

4. **KNOWN-LIMITATIONS item 8's source comment (architect F2).** Old once at 1d096648 by my count. The words say which ruling gave the sentence and which gave the item's words.

Old:
```text
The pairs: item 8, the first and the second. -->
```
New:
```text
The pairs: item 8, the first and the second. Revised 2026-12-11 by the same piece: under Whole dataset with a filter applied the summary now carries a sentence of its own, by the human's message of 2026-12-11, item 1, and the item says so. The sentence and the item's changed words are the advisor's, under the human's delegation of 2026-11-13 (ADV-2026-12-11-10 items 2 and 3), not the human's. The sentence's source is WHOLE_FILE_FILTER_SENTENCE and PublishScope::filter_scope_sentence in frontends/shell/src-tauri/src/publish.rs. -->
```

5. **The closing amendment's reference (reviewer finding 4).** The reviewer's sentence, as it stands:

```text
Amendment 11 item 2's "line 1314" is the line its last bullet pins at 107d4674afddc44fbca4d346511968388e90f48e, sha256 11c16406373e622c84c7c68c0ab8f080b0668d0f82b771d72108785d7fc9b0b1.
```

6. **One commit by the worker on 1d096648:** items 1 to 4. It runs the shell's host tests once, and observes M-PARENT-C once: the call's line commented out with `//`, the pin fails by name, reverted. M-PARENT is not run again. No suite of the app is run: no product line changes but one doc comment.

7. **Then one read by each gate at that head.** This replaces the last two sentences of ADV-2026-12-11-18 item 4: the addenda are made now, not after the human's answer. If the human accepts the case, that head is the final head and no gate reads again.
   - The reviewer, a narrow read with a verdict and a row: the commit against this ruling's fences; the predicate and the worker's log of M-PARENT-C; item 8's two sentences of ADV-2026-12-11-10 at that head; and the question of item 8 below.
   - The architect, an addendum with a verdict and a row: the commit, and item 8's two sentences at that head.

8. **One more question to the reviewer, from the paths its report says it was not given.** Its brief names by full path, in the locked versions (tao 0.35.3, tauri 2.11.5), the files that hold tao's `window_handle` and `display_handle` on Windows and tauri's `AppHandle` `display_handle` (ADV-2026-12-11-17 item 4). The question: on Windows, can either getter return an error while the calling window still exists, and is the window's handle always a Win32 handle? The answer is given in so many words, with what was read.

9. **The case with no handle (reviewer finding 5, architect F4) is the human's.** I put one draft before them when item 8's answer is filed. By my read the app has one window: the configuration lists one, and the shell builds no other but the measure build's own, from the same entry. Nothing is built for the case now. The closing amendment names it as their answer has it.
