# G3 round 11: the sentence under Whole dataset and the picker's parent, built at a386b6e3

*Filed by the custodian. The report of the worker (Sonnet), G3 round 11 on 95b5f2b3 under Amendment 11: the sentence under Whole dataset and the picker's parent; by the facts script its first call was at 2026-12-11T09:02:54.413Z and its last at 2026-12-11T09:36:48.530Z, on claude-sonnet-5-5 alone, its calls Bash 62, bash 2, SubagentHandback 1; the 31 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T09:37:41Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7801 bytes, sha256 0319fa61306a08d4a92a206916a12a0885bd53929fa0937db6770585d942047b). Nothing is changed.*

---

G3 ROUND 11: H a386b6e391234e5eb0ccf837cd01e06025182fa7, pushed; build and host tests exit 0, 0; M-WF as predicted; M-PARENT as predicted

Steps (logs in D:/wt-data/g3-r11-1211/wk/):
1. Checks passed. HEAD was B, ls-remote printed B, porcelain was empty. The three inputs matched their sizes and hashes (pairs.json 3258 B, s26.txt 106 B, msg-r11.txt 531 B). df at start: C: 46387 MB free, D: 147860 MB free.
2. The pairs (w-01-pairs.mjs): old counted once and new zero times for all five, no CR byte. Afterwards KL8, G8, G16 and M4-banner showed old 0 / new 1. G20 showed old 1 / new 1, because its `new` begins with `old`. That is expected and the brief's test cannot tell it apart. `git diff --name-only` then listed KNOWN-LIMITATIONS.md, MANUAL-WALKTHROUGH.md and publish.rs alone.
3. publish.rs (w-02-edit.mjs): added `WHOLE_FILE_FILTER_SENTENCE`, one literal on one line, equal to s26.txt without the LF (checked by a node reader run on the file). `filter_scope_sentence` has a new arm `Self::WholeFile if filter_active`. The old host test is replaced by `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active`, with the M-WF comment above it. The doc of `filter_scope_sentence` and the doc of the `filter_scope` field now say what the code does.
4. The picker's parent (w-03-edit.mjs).
 - What I read: tauri-plugin-dialog 2.7.2, the version in frontends/shell/src-tauri/Cargo.lock. In its src/lib.rs, `FileDialogBuilder::set_parent<W: HasWindowHandle + HasDisplayHandle>(self, parent: &W)` is `#[cfg(desktop)]`. Its own `open` command in src/commands.rs takes `window: Window<R>` as an injected parameter and calls `dialog_builder.set_parent(&window)`. tauri 2.11.5 implements both handle traits for `Window<R>` in src/window/mod.rs.
 - Nothing was needed from a dependency, feature, manifest or lockfile, and no argument from the page.
 - `binding_publish_export` now takes `window: tauri::Window` and chains `.set_parent(&window)` before `.save_file`. The other two pickers are untouched. Its doc line was extended to say so.
 - The pin test `the_publish_export_save_picker_is_given_the_calling_window_as_its_parent` uses `include_str!("commands.rs")`, with the M-PARENT comment above it.
5. Words outside the host (w-04-edit.mjs, w-05-edit.mjs). Old to new:
 - types.ts, doc of `filter_scope`: "The host's `FILTER_SCOPE_SENTENCE` under Current view with a filter active, `null` otherwise." became "...under Current view and its `WHOLE_FILE_FILTER_SENTENCE` under Whole dataset, each with a filter active; `null` without a filter."
 - types.ts, doc of the constant: "...under Whole dataset neither shows it)." became "...under Whole dataset the panel shows no echo, and the shown summary carries the host's `WHOLE_FILE_FILTER_SENTENCE` instead)."
 - e2e/publish.mjs, doc of step FILTERED': "assert its `filter_scope` is `null` (the sentence is carried only under the current view with a filter active; this suite never summarises that case)" became "assert its `filter_scope` equals `WHOLE_FILE_FILTER_SENTENCE`, read from publish.rs at the run's start (the sentence the host carries under the whole file with a filter active)".
 - e2e/publish.mjs, code: a reader `readWholeFileFilterSentence` on export-view.mjs's pattern (anchored on the new name, continuation collapsed, an unreadable literal is a harness failure), read in main before launch. FILTERED' asserts the summary equals it, and its note text was changed to match. This is code of the suite only.
 - e2e/README.md (the FILTERED' paragraph, one place): "`filter_scope` is `null` under the whole-file scope with the filter on (the sentence is carried only under the current view with a filter active; no step of this suite summarises that case)" became "`filter_scope` equals `WHOLE_FILE_FILTER_SENTENCE`, read from `publish.rs` at the run's start, under the whole-file scope with the filter on (the host carries that sentence under the whole file with a filter active)".
 - README's other mention, "`filter_scope` null" in the APPROVED' text, stays true (no filter there), so I left it. The brief says two places, and I found only one that was untrue.
6. node --check on publish.mjs passed; it is the only changed .mjs. `cargo fmt --all -- --check` printed nothing (w-06-fmt.log empty), so no `cargo fmt --all` run was needed. The diff lists only files the brief names.
7. Build (w-07-build.log) exit 0. Tests (w-08-test.log) exit 0. Lib 97 passed, 0 failed; main 0 passed; sole_caller_scan 2 passed; doc-tests 0. Both new tests are `ok`.
8. Commit a386b6e3, signed off by `-s` with msg-r11.txt. Cargo.lock, Cargo.toml and package files are unchanged from B.
9. Mutations (w-09-mut.mjs, refuses unless the text stands once):
 - M-WF: the whole-file arm gave `None`. Test exit 101 (w-10-mwf.log). Failed by name: `publish::tests::the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active` panicked at src\publish.rs:2350:9. Verbatim lines: "assertion `left == right` failed: under Whole dataset an active filter carries the whole-file sentence", "  left: None", " right: Some("[P6 placeholder] your filter is not applied to this export: the rows it hides on the map are exported too")". After the revert, publish.rs sha256 b5179b1d542b4f190b9d2178af06d64815df1e8c58e7478990c48ad79464a524 equals its blob at H, and the porcelain was empty.
 - M-PARENT: the `.set_parent(&window)` line removed. Test exit 101 (w-11-mparent.log). Failed by name: `commands::tests::the_publish_export_save_picker_is_given_the_calling_window_as_its_parent` panicked at src\commands.rs:697:9. Verbatim line: "binding_publish_export's body no longer calls .set_parent( on the Save picker". After the revert, commands.rs sha256 2b8b6365e2b135f5ef03e24641083a218660ffb8d1fcc045a6ab34a348565baa equals its blob at H, and the porcelain was empty.
10. Pushed in its own call (95b5f2b3..a386b6e3). ls-remote prints a386b6e391234e5eb0ccf837cd01e06025182fa7 and the porcelain is empty.
11. Size, `diff --numstat B H`: 7 files, +77 / -24.
 - KNOWN-LIMITATIONS.md 1/1
 - MANUAL-WALKTHROUGH.md 3/2
 - e2e/README.md 2/3
 - e2e/publish.mjs 22/5
 - commands.rs 29/1
 - publish.rs 18/10
 - types.ts 2/2
 - Product vs test, by my script (w-12-size.mjs), approximate: it skips .md files, counts every e2e line as test, and counts every removed .rs line as test. Result: test +54/-16, product +17/-2. Treat the split as rough.
12. df at end: C: 46387 MB free, D: 144655 MB free.

Noticed, not done (off-scope):
 - MANUAL-WALKTHROUGH.md has a row for the FILTERED' step, in the e2e-mapping table, which says the summary's `filter_scope` is `null` under the whole-file scope with a filter active. That is now untrue. It is outside the five fenced pairs, so I left it.
 - PublishPanel.tsx and its tests are unchanged. The panel's echo of the sentence still shows only under Current view; I left that alone.
 - The mutation script's first draft broke the M-PARENT revert (an empty replacement). I fixed it with sed before anything ran, and nothing was applied with the broken form.

Other departures from the brief: none. No dependency, manifest, app, e2e, npm or vitest run. I ran git add by file name only.

Files read: the pairs, s26 and msg-r11 inputs whole; publish.rs, commands.rs, types.ts, e2e/publish.mjs, e2e/README.md and export-view.mjs in the parts around the cited symbols; tauri-plugin-dialog 2.7.2 (src/lib.rs, src/commands.rs) and tauri 2.11.5 (src/window/mod.rs) for the set_parent reading. I did not fetch Amendment 11 or the ruling.

HEAD is a386b6e391234e5eb0ccf837cd01e06025182fa7, ls-remote prints the same, and the porcelain is empty.

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-sentence-and-picker-parent-worker-report.md

No call was refused.
