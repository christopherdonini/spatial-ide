# The advisor's ruling ADV-2026-12-10-25, under the human's delegation of 2026-11-13, not the human's words: G3, the two red steps of its first runs in the app, and five pairs for KNOWN-LIMITATIONS

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-25.md in the advisory folder, 9030 bytes, sha256 a2065cc2330bf2970194e88a9b89e169855425cb9c157639489cbe6a66359cc3, UTF-8, last modified at 2026-12-10T15:06:23Z by the file system. It was named by a session message received before 2026-12-10T15:06:49Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-10. G3 (`g3-export-of-a-new-local-folder`) at 92647def: the two red steps of its first runs in the app, and the five pairs for KNOWN-LIMITATIONS.md. (a), (b) and (c) stand, and the five pairs stand, each as below.

Read by me: the tester's report of the six suites at 92647def, whole; at that head, in `frontends/shell/src/publish/PublishPanel.tsx`, `askSummary`, `handleExportClick`, `runExportWithDestination`, the effect that registers the two hooks and `PublishControls`; in `frontends/shell/e2e/console.mjs`, the call of the step CLASSB′; in `frontends/shell/e2e/colour.mjs`, `stepExportBundle` up to its export; in `frontends/shell/src-tauri/src/publish.rs`, `filter_scope_sentence`, `row_scope_sentence`, `compose_summary` and `compose_published_columns`; `KNOWN-LIMITATIONS.md` items 5, 8, 42 and 66 with the head of item 59; the form's Amendment 4 item 2 and Amendment 7; the human's words of 2026-11-06 on item 8. Each Old of items 1 and 6 below was counted by my script at 92647def. Not read: any run log; the kernel's pin-free preflight beyond the place where it calls the ceilings check; `e2e/README.md`; the walkthrough.

In this file the text inside each fence starts at the first column; the spaces a fenced line begins with are part of the text.

1. **(a), the dev seam's reference: the correction stands, in the product file and not in the suite.** Your reading of the cause agrees with the code. The step CLASSB′ calls `publishSummary` and `publishExportWithDestination` inside one call into the page. `answerRef` is set by an effect after the next render, so the seam finds no staged scope and the staged-scope check refuses. Why the product file: a seam that works only when a render happens to fall between two calls is a fault of the seam. A wait added to the suite would hide it.

   What I checked. `answerRef` has one reader, `runExportWithDestination`, which only the dev hook calls. The hook is registered only when `import.meta.env.DEV` holds. The click reads the state `answer` and never the reference. `setAnswer` has one call site, so after the change the reference and the state hold the same answer, and the reference only gets it earlier.

   Two pairs in `frontends/shell/src/publish/PublishPanel.tsx`, each Old once at 92647def.

   Pair 1, Old:

```
  // The latest answer, readable outside a render (the e2e hook below reads it), and the sequence number of the latest ask.
  const answerRef = useRef<SummaryAnswer | null>(null);
  useEffect(() => {
    answerRef.current = answer;
  }, [answer]);
```

   Pair 1, New:

```
  // The latest answer, set together with the state and so readable before the next render (the e2e hook below reads it), and the sequence number of the latest ask.
  const answerRef = useRef<SummaryAnswer | null>(null);
```

   Pair 2, Old:

```
    if (seq === askSeq.current) setAnswer({ key: summaryInputsKey(inputs), inputs, staged, outcome });
```

   Pair 2, New:

```
    if (seq === askSeq.current) {
      answerRef.current = { key: summaryInputsKey(inputs), inputs, staged, outcome };
      setAnswer(answerRef.current);
    }
```

2. **(b), the colour suite: the correction stands, in the suite.** The step asks the hook for the whole file while the section's own choice is Current view. The section draws a summary only for its own choice, which is what the piece is meant to do. So the suite chooses Whole dataset in the open section, as a user would. In `frontends/shell/e2e/colour.mjs`, one line before the line that begins `const parent = mkdtempSync(join(TEMP_BASE, "spatial-colour-bundle-"));`:

```
  await waitFor("the open section's Whole dataset choice", () => page.evaluate(() => { const r = document.querySelector('input[name="publish-scope"][value="whole"]'); if (r && !r.checked) r.click(); return r?.checked === true; }), (on) => on === true, 20_000);
```

   No assertion of either step changes. This adds a user's action, not a retry, a sleep or a longer wait on an assertion.

3. **Before the code, one amendment to the form.** It says in its first line that outcomes were seen before it was written: the six suites at 92647def. It is a declaration before the correcting code, with no class. It holds:
   - the two red steps, with the report's path;
   - the two causes, and that they are read from the code and not shown by a run;
   - the two pairs of item 1 and the line of item 2;
   - the prediction: at the new head CLASSB′ passes, PB-E2 passes in (i) to (v), and the four other suites pass as before;
   - what refutes it: either step red again. Then the worker stops and it comes to me;
   - that no unit test is added for item 1, and why: CLASSB′ is red without the change (the tester's report at 92647def is that observation) and is its test;
   - that the form's sentence on KNOWN-LIMITATIONS names item 58, whose text names no dialog, while the comment of item 59 does, as class 3.

4. **Then one commit** with items 1 and 2 and nothing else. No separate narrow read follows it: both build gates are still to come and read the head. **For both build gates, by name:** each says whether, after item 1, the dev seam still goes through the same run and the same staged-scope check as the click, and that nothing in a release build reads the reference. The reviewer also says whether CLASSB′ at the new head is a test of item 1.

5. **(c), the runs: as you propose.** At the new head all six suites again, then the 11 mutations and the closing publish run, as the brief has them. The stop rule is unchanged: a red step stops the tester and comes to me.

6. **(d), the size.** The figures of phase 2 stay as Amendment 4 item 2 has them (product 700 added, tests 1250 added). If this commit or the lines of the 11 observations would take a figure past its ceiling, it comes to me before that commit.

7. **(e), the five pairs for `KNOWN-LIMITATIONS.md`: they stand.** Each Old stands once at 92647def. I checked each New against the code named above.

   Item 5, Old:

```
the approval dialog never opens and no destination is created.
```

   Item 5, New:

```
the Export section shows that refusal in place of its summary, the button stays off, the Save picker never opens and no destination is created.
```

   Item 8, first pair, Old:

```
With **Current view** chosen, the Export section and the approval dialog both show a sentence, marked **[P6 placeholder]**, saying
```

   Item 8, first pair, New:

```
With **Current view** chosen, the Export section shows a sentence, marked **[P6 placeholder]**, saying
```

   Item 8, second pair, Old:

```
With **Whole dataset** chosen, neither shows it, and the dialog's row-scope line says the whole file, every row the dataset contains.
```

   Item 8, second pair, New:

```
With **Whole dataset** chosen, it does not show that sentence, and its row-scope line says the whole file, every row the dataset contains.
```

   Item 66, the title, Old:

```
**The approval dialog's Columns published line shows
```

   Item 66, the title, New:

```
**The export summary's Columns published line shows
```

   Item 66, the first sentence, Old:

```
Before a publish, the approval dialog has a line that begins with the words Columns published.
```

   Item 66, the first sentence, New:

```
Before an export, the summary in the Export section has a line that begins with the words Columns published.
```

8. **The comments of items 5, 8 and 66.** Each gets one dated clause, in these words, with the item's own pairs named:

```
Revised 2026-12-10 by g3-export-of-a-new-local-folder: the piece removes the approval dialog, and the item names the Export section's summary in its place. The changed words are the advisor's, under the human's delegation of 2026-11-13 (ADV-2026-12-10-25 item 7), not the human's.
```

   Item 8's words were accepted by the human on 2026-11-06. The two pairs change only what named the dialog. I list them for the human in today's digest.

9. **Part C's worker reads more than the pairs.** It reads items 5, 8 and 66 whole against the head, clause by clause, and item 42's paragraph on main and item 59 the same way. A clause it finds untrue comes to me with its finding; it writes no words of its own. Item 42's first paragraph is the human's wording on v0.1.0 and stays byte for byte. The pairs of item 8 describe what the section shows under the whole-file scope with a filter on. They do not answer the point Amendment 7 item 3 puts to both build gates; that stays with the gates and, under the human's item 11, with the human.

10. **One small thing from the report.** The colour run printed that it kept its store `spatial-colour-VQmYO3`, and the tester did not find it in its listing. Please find where it went before the next run, because of the floor on D:.

11. Nothing here is reserved. The security posture of the piece stays with both build gates and the human's item 11 (ADV-2026-12-06-11). This ruling is in today's digest for the human to overturn.
