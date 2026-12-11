# G3 round 11: the second reviewer's gate at 1d096648, PASS WITH NOTES

*Filed by the custodian. The report of the second reviewer (Opus), G3 round 11's gate at 1d096648, once, on the whole read (ADV-2026-12-11-17); by the facts script its first call was at 2026-12-11T10:23:01.481Z and its last at 2026-12-11T10:33:38.229Z, on claude-opus-5-5 alone, its calls Bash 134, Read 6, SubagentHandback 1; the 67 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T10:35:10Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (31512 bytes, sha256 cc953eeca994089a09922b1bbb51345ebae1c5a45f2824af996ca54e44952361). Nothing is changed.*

---

G3 ROUND 11 GATE AT 1d096648edbd1b1389a1f6339119990b33da3ade, SECOND REVIEWER: PASS WITH NOTES; posture in those points alone: yes; items 1 and 4 built as ordered and no more: yes; item 4's sentence kept when no handle: no; findings: 5, of which before the merge: 3; reviewed cut/g3-export-of-a-new-local-folder @ 1d096648edbd1b1389a1f6339119990b33da3ade

**Verdict.** The verdict is PASS WITH NOTES. None of the five findings is a blocking Correctness or Evidence finding. The answer "no" on item 4's sentence when no handle can be had covers a teardown case: the calling window has closed during the call. Under §31 that case does not block, and it is named here (finding 5). By the brief, that answer goes to the advisor, who brings it to the human.

## Start checks
- **Disk.** df at the start: D: 466G, 323G used, 144G free, 70%.
- **Inputs, ref.** All 13 files listed in `ref/SIZES.txt` matched their size and sha256. The loop printed OK for each.
- **Inputs, ref2.** `first-read.md` matched: 12476 bytes, sha256 3fcd9b06…cbf66.
- **Checkout.** HEAD was W. `ls-remote` printed W (rc 0). The porcelain had 0 lines.
- **The patch.** The sha256 of `git diff B0 W` is 7ad4f12b…b864 and its size is 48220 bytes, both equal to change.patch.
- **The commits.** `git log B0..W` lists two commits: a386b6e3 (feat) and 1d096648 (docs). B0 is an ancestor of W.
- **Amendment 11's commit.** 6a2f4261 was committed at 2026-12-11T09:02:04Z and is on origin/main. That is before the worker's first call (09:02:54Z) and before H (09:32:10Z). So no code of the scope addition landed before the class-9 amendment that declares it (Round 25 rule).
- **The form.** The form at origin/main is byte-equal to `ref/form.md` (sha256 c48e3307…).

## 1. The amendment against the change

My script n-01-fences.mjs extracts the fences of `adv-11-10.md` and `adv-11-15.md`. It checks them against `git show` of each file at B0, H and W, and rebuilds each whole file. Exit 0. Its whole output:
```
adv-11-10 fences: 10  adv-11-15 fences: 2
f10[0] lines=1 bytes=105 :: [P6 placeholder] your filter is not applied to this export: the rows i
f10[1] lines=1 bytes=138 :: With **Whole dataset** chosen, it does not show that sentence, and its
f10[2] lines=1 bytes=294 :: With **Whole dataset** chosen and a filter applied, it shows another s
f10[3] lines=1 bytes=116 :: With **Whole dataset** chosen and the same filter on, the summary does
f10[4] lines=1 bytes=296 :: With **Whole dataset** chosen and the same filter on, the summary carr
f10[5] lines=1 bytes=31 :: the filter-scope sentence (G8);
f10[6] lines=1 bytes=82 :: the two filter sentences, one under Current view and one under Whole d
f10[7] lines=1 bytes=584 :: | G20 (added 2026-12-11; the human's message of 2026-12-11, item 4) | 
f10[8] lines=1 bytes=60 :: the registry entry a finished prepare must not leave behind.
f10[9] lines=1 bytes=59 :: the registry entry a finished export must not leave behind.
f15[0] lines=1 bytes=86 :: the summary's `filter_scope` is `null` under the whole-file scope with
f15[1] lines=1 bytes=177 :: the summary's `filter_scope` equals `publish.rs::WHOLE_FILE_FILTER_SEN
S-26 line+LF sha256: 89372b57b91a76437718ecb0988727fde2c1b52297dfc2978278d90a0a3b5a40 MATCH form Amendment 11 item 2
constant literal at W === S-26 fence: true | constant name contains FILTER_SCOPE_SENTENCE: false
literal has backslash escape or continuation: false
KL8: Old@B0=1 Old@H=0 Old@W=0 New@B0=0 New@H=1 New@W=1
G8: Old@B0=1 Old@H=0 Old@W=0 New@B0=0 New@H=1 New@W=1
G16: Old@B0=1 Old@H=0 Old@W=0 New@B0=0 New@H=1 New@W=1
M4 banner: Old@B0=1 Old@H=0 Old@W=0 New@B0=0 New@H=1 New@W=1
FILTERED' row (adv-11-15): Old@B0=1 Old@H=1 Old@W=0 New@B0=0 New@H=0 New@W=1
G20 fence is a whole line at W: true count as line: 1 prev line starts: | G19 (added 2026-12-10) | Wit | next line: ""
G20 at B0: 0
KNOWN-LIMITATIONS: B0 + pair === W: true
WALKTHROUGH: B0 + three pairs + FILTERED' pair + G20 after G19 === W: true
WALKTHROUGH: H + adv-11-15 pair === W: true
```

Item by item:
- **Item 2: S-26.** `publish.rs::WHOLE_FILE_FILTER_SENTENCE` is byte for byte the ruling's fence. Its line with LF hashes to Amendment 11's 89372b57…. The constant's name does not contain `FILTER_SCOPE_SENTENCE`.
- **Item 2: `filter_scope_sentence`.** `PublishScope::filter_scope_sentence` returns:
  - `FILTER_SCOPE_SENTENCE` for `ViewportBbox` with a filter;
  - `WHOLE_FILE_FILTER_SENTENCE` for `WholeFile` with a filter;
  - `None` otherwise.
- **Item 2: the field and the digest.** `compose_summary` carries the sentence in `filter_scope`. `digest_summary` is unchanged and still takes `filter_active`; the sentence is a function of the scope and that flag. The page code is unchanged.
- **Item 2: the host test.** The old test is replaced by `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active`, with the M-WF comment above it.
  - Amendment 11 pins the superseded line at 107d4674. I recomputed the pin: sha256 11c16406…b0b1, a match. 107d4674 is on main.
- **Item 2: the suite.** `publish.mjs` has a reader, `readWholeFileFilterSentence`. It uses export-view.mjs's pattern, anchored on the new name, on `src-tauri/src/publish.rs`. It runs in `main()` before the launch, and a literal it cannot read is a harness failure. `stepFiltered` asserts `summary.filter_scope === wholeFileFilterSentence`.
- **Item 2: the words made true.**
  - publish.rs: the `filter_scope_sentence` doc and the `PublishSummary::filter_scope` doc.
  - types.ts: the `filter_scope` doc, and the `FILTER_SCOPE_SENTENCE` doc ("under Whole dataset the panel shows no echo, and the shown summary carries … instead").
  - publish.mjs: the FILTERED′ step doc.
  - e2e/README.md: both clauses of the FILTERED′ paragraph. The README's `APPROVED'` null stays true, because no filter is on there and the suite asserts null.
  - Each clause is true of the code.
  - One untrue place is left, a page-test name (finding 3).
- **Item 3: the three pairs.** KL item 8, G8 and G16 are byte for byte (above).
- **Item 4: the picker.** `binding_publish_export` (commands.rs) gains `window: tauri::Window` and chains `.set_parent(&window)` before `.save_file`.
  - The Window is injected: tauri-2.11.5 `window/mod.rs`, `impl CommandArg for Window`, `from_command`, returns `command.message.webview().window()`.
  - The page's call (`client.ts::publishExport`) is unchanged: five arguments, none of them the window.
  - No Cargo.toml, Cargo.lock, package file, capability or tauri.conf change: the diff stat over those paths is empty.
  - The pin `the_publish_export_save_picker_is_given_the_calling_window_as_its_parent` is present.
- **Item 4: G20.** G20 is byte for byte and sits right after G19.
- **Item 5: the M4 banner.** The pair is byte for byte.
- **ADV-2026-12-11-15.** Its pair is byte for byte, and it is the only change from H to W (`diff --stat H W`: MANUAL-WALKTHROUGH.md, 1 line in, 1 line out).

Changed lines that no item orders in so many words:
- **commands.rs.** The first doc line of `binding_publish_export` now says "given the calling window as its parent". That is the worker's wording, and it overstates one case (finding 2).
- **publish.mjs plumbing.** The `PUBLISH_RS` constant, the try/catch in `main()` and the `stepFiltered` parameter serve the ordered read.
- **publish.mjs result string.** The return note of `stepFiltered` follows the new assertion.
- **publish.rs.** The old "Observed at ec847095" mutation note went with the replaced test.
- **Size.** Numstat B0..W is +78/−25 over 7 files (H alone: +77/−24). The cumulative count against §7 is for the closing amendment; I did not make it.

## 2. The code

The change is correct as read. No unwrap is added on a product path. The `window` injection cannot fail (`from_command` returns Ok). The suite's reader fails loudly.

**Can an export start while no summary is shown? Not through the page's own controls.**
- `PublishControls` renders the button with `disabled={busy || summary === null || …}`.
- `handleExportClick` returns unless `answerIsCurrent(answer, currentKey)` holds and the status is `summary`.
- `summaryInputsKey` includes `filterActive`, so a change of the filter flag withdraws the shown summary.
- So under Whole dataset with a filter, the button is enabled only while a summary carrying S-26 is shown.
- Two other routes exist, neither new in this round:
  - The dev-only seam `runExportWithDestination` can start an export with no summary shown. It is compiled out of a release build.
  - Under ADR-020's `"csp": null`, a page script can invoke `binding_publish_export` directly, with a digest taken from the read-only summary command, while nothing is shown. The native picker still opens and its accept is still the approval. `run_export` recomposes the summary and compares digests (its doc, step 3; the `summary.summary_digest == summary_digest` comparison). This is §9(b) and disclosure 3, plus effect 3 of 2026-12-11 item 2.

**Does a parent given by `set_parent` reach the system's Save dialog on Windows as its owner? Yes, up to the COM call; what Windows then does is outside the crates.** The chain in the locked sources, under `<profile>/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/`:
1. tauri-2.11.5 `src/window/mod.rs`:
   - `impl HasWindowHandle for Window` calls `self.window.dispatcher.window_handle()`;
   - `impl HasDisplayHandle for Window` calls `self.app_handle.display_handle()`.
2. tauri-runtime-wry-2.11.4 `src/lib.rs`:
   - `WryWindowDispatcher::window_handle` calls `get_raw_window_handle`, which is `window_getter!(WindowMessage::RawWindowHandle)`. On the main thread that answers `window.window_handle().map(SendRawWindowHandle(as_raw))`. Errors map to `HandleError::Unavailable`.
   - The runtime's `display_handle` returns `self.context.main_thread.window_target.display_handle()`.
3. tauri-plugin-dialog-2.7.2 `src/lib.rs` `FileDialogBuilder::set_parent` stores `desktop::WindowHandle::new(raw window, raw display)`, but only `if let (Ok, Ok)`.
4. The same crate's `src/desktop.rs`:
   - `save_file` runs `AsyncFileDialog::from(dialog).save_file()` on the main thread;
   - `From<FileDialogBuilder> for AsyncFileDialog` calls `builder.set_parent(&parent)` when `parent` is Some.
5. rfd-0.16.0 `src/file_dialog.rs`: `AsyncFileDialog::set_parent` calls `FileDialog::set_parent`, which sets `parent = window_handle().ok()`. `save_file` calls `AsyncFileSaveDialogImpl::save_file_async`. The Windows backend is `backend.rs`, `mod win_cid`.
6. `backend/win_cid/file_dialog.rs`: `save_file_async` calls `single_return_future(IDialog::build_save_file)`.
   - `dialog_future.rs` and `thread_future.rs`: `ThreadFuture::new` spawns a thread, `utils.rs::init_com` sets up an STA there, and the thread runs build then `show()`.
7. `dialog_ffi.rs`:
   - `IDialog::new_save_dialog` maps `RawWindowHandle::Win32` to `Some(hwnd)`;
   - `IDialog::show` calls `DialogInner::show(self.1)`, which calls `(v.base.Show)(d, parent.unwrap_or(null))`. That is `IModalWindow::Show` with the app window's HWND as its owner.

The plugin's own `open` and `save` commands (`src/commands.rs`) call `set_parent(&window)` with an injected `Window<R>` in the same way. What Windows does with an owner, namely disabling it while the modal dialog runs (here on rfd's own thread), is the OS's behaviour. No crate shows it and no run of this project shows it: that is the declared gap, and G20 is where it is seen.

**The other two pickers.** `binding_pick_file` (`pick_file`) and `binding_pick_project_folder` (`pick_folder`) are unchanged, with no parent. The diff's commands.rs hunks touch only `binding_publish_export` and the tests.

## 3. The run

**The worker's runs, at H.** The logs are in D:/wt-data/g3-r11-1211/wk.
- **Build.** `w-07-rc` = 0. The dev build finished in 4m 01s.
- **Host tests.** `w-08-rc` = 0:
  - lib: 97 passed, 0 failed;
  - `sole_caller_scan`: 2 passed;
  - both new tests are `ok`;
  - no warning lines.
- **M-WF.** `w-10-rc` = 101. The build warns `WHOLE_FILE_FILTER_SENTENCE is never used`. `publish::tests::the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active` FAILED at its filter-on `assert_eq!` with "left: None" and right = Some(S-26). That is as predicted.
- **M-PARENT.** `w-11-rc` = 101. The build warns `unused variable: window`. `commands::tests::the_publish_export_save_picker_is_given_the_calling_window_as_its_parent` FAILED with "binding_publish_export's body no longer calls .set_parent( on the Save picker". That is as predicted.
- **The mutation script.** `w-09-mut.mjs` refuses unless its text stands exactly once. Its M-PARENT form removes the `.set_parent(&window)` line.

**The tester's runs, at W.** The logs are in D:/wt-data/g3-r11e-1211/t.
- **Run A (W): `rc-a` = 0.** OPEN, APPROVED′, TAKEN′ and CHANGED′ all PASS. FILTERED′ PASS: "filter_scope equals WHOLE_FILE_FILTER_SENTENCE under whole-file with the filter on; manifest.operation.filter={"kind":"whole-file"}; bundle rows=2000 == full dataset (2000) …".
- **Run B (W with M-WF): `rc-b` = 1.** OPEN, APPROVED′, TAKEN′ and CHANGED′ all PASS. FILTERED′ FAIL: "filter_scope is null, expected "[P6 placeholder] your filter is not applied to this export: the rows it hides on the map are exported too" under the whole-file scope with the filter on". That is as predicted.
- **Warm-up A built from W's sources.** `t-02-warm-a.log` shows `Compiling spatial-ide-shell v0.1.0 (D:\wt\g3\frontends\shell\src-tauri)` and `Finished … in 1m 30s`, then running the exe from the g3 target.
  - The tester's step 1 records HEAD = W and an empty porcelain. I took this from the report; `t-01-before.txt` was not given to me.
  - Run A's log shows no compile. The tester's exe hashes (7a59d2e5… after warm-up A and during run A) are from the report; the target folder is off limits to me.
  - H and W have identical Rust, TS and mjs sources: the H→W diff is one .md line. So the exe is W's either way.
- **Warm-up B** compiled the mutated tree. Its only warning is the never-used constant.
- **The app without the two crates.** B0 itself is the commit that removes getrandom and hex, and nothing B0..W touches a manifest. So run A is also the owed run on the app built without the two crates.
- **Can W's words commit change what H's runs showed? No.** It changes only `MANUAL-WALKTHROUGH.md`. A `git grep` at W for code that names that file (.rs, .ts, .tsx, .mjs, .js, .cjs) finds only comments and doc lines; none reads it.

## 4. Item 8 of ADV-2026-12-11-10

**(a) Yes.** At the final head the security posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of their message of 2026-12-11, and in no other. Within that, it includes the two changes their items 1 and 4 themselves order, which by ADV-2026-12-11-10 item 8's reading are not "anything else".
- **This round adds no other posture point.**
  - S-26 is a constant display string in an existing summary field. The digest, the command set, `generate_handler!` (lib.rs untouched), the capabilities, the dependencies and the surface registry are all unchanged.
  - The picker's parent is injected by Tauri from the invoking webview, not supplied by the page.
  - In the no-handle case (finding 5), the picker falls back to the unowned picker that existed before this piece. That is a shortfall of item 4, not a new posture point.
- **Outside this round's change**, this answer rests on the reviewer's NR2 at B0 and on the four things ADV-2026-12-10-42 lists as found by both build gates. Two of them are now built (items 1 and 4) and two accepted (items 2 and 3). I did not re-read the piece outside this round's diff.

**(b) Yes.** What was built for item 1 (S-26 under Whole dataset with a filter: the constant, its arm, its host test, FILTERED′ and the words) and for item 4 (the picker's `set_parent` with the calling window, its pin, G20) is what those items order, and nothing more. The unordered lines named in section 1 are words or suite plumbing for the ordered read.

## 5. The rule of 2026-10-05 (section 2)

Under the rule, only Correctness and Evidence findings fail a gate, and fixed Documentation findings cause no re-gate. So the earlier heads' gate verdicts (NR2 at B0, and the architect's last) carry forward for everything this round's 7-file diff does not reach. Suite evidence of earlier heads carries forward where this round's change cannot reach the suite's inputs:
- **Kernel cargo tests.** `kernel/` is untouched.
- **vitest.** Only types.ts comments changed. The page pin's unanchored pattern reads the same constant at B0 and W (n-03 below), and the new constant's name does not match it.
- **surfaceCompleteness.** It reads lib.rs, which is untouched, and TS files, where the command set is unchanged.
- **e2e suites other than `publish.mjs`.**
  - export-view (Current view, and null with no filter), selection E-EXPORT (no filter) and colour/console (whole summaries, which assert no `filter_scope`) assert nothing the change alters.
  - No suite reaches the real picker; the seam command is unchanged.

What does not carry forward, and was re-run:
- the shell host cargo tests (at H, green);
- `publish.mjs` (run A at W, green; run B under M-WF, red as predicted).

The picker's owner is not evidenced by any run at any head (the declared gap).

## 6. The first read's two observations

**(a) Yes, the pin would still pass with the call commented out.** My script n-02-pin.mjs runs the pin's own region and predicate (written at W) on W's commands.rs and on in-memory variants. Exit 0. Whole output:
```
count of the call line in W: 1
W as committed => {"pass":true,"regionFirst":"pub async fn binding_publish_export(","regionLast":"#[tauri::command]","regionLines":59,"hits":[".set_parent(&window)"]}
M-PARENT: the call line removed => {"pass":false,"regionFirst":"pub async fn binding_publish_export(","regionLast":"#[tauri::command]","regionLines":58,"hits":[]}
the call commented out with // => {"pass":true,"regionFirst":"pub async fn binding_publish_export(","regionLast":"#[tauri::command]","regionLines":59,"hits":["// .set_parent(&window)"]}
the call in a block comment => {"pass":true,"regionFirst":"pub async fn binding_publish_export(","regionLast":"#[tauri::command]","regionLines":59,"hits":["/* .set_parent(&window) */"]}
```
- A commented-out call compiles with only the `unused variable: window` warning seen in w-11.
- No lint is denied anywhere I checked: no `#![deny]` in lib.rs or commands.rs, no `[lints]` in either Cargo.toml, and no `-D warnings`, clippy or RUSTFLAGS in the workflows by git grep.
- K-4 in the same module skips `//` lines; this pin does not.
- It is a finding (1): Evidence, not blocking. The pin does what the ruling ordered, and its ordered mutation was observed.

**(b) Yes: when a handle cannot be had, the dialog opens without a parent and without a word.**
- The plugin's `set_parent` only stores the parent `if let (Ok, Ok)`. rfd's `set_parent` also `.ok()`s each handle. Nothing is logged or returned.
- **When it happens.** By tauri-runtime-wry, the window-handle getter fails when:
  - the calling window is no longer in the runtime's map with an inner window (`on_window_close` sets `inner = None`), or
  - the event loop has ended (send or recv fails).
  
  That is, the window closed during this command's round trip. Ordinary use cannot reach it as far as the sources given show.
- **Not read** (not given): tao's own `window_handle`/`display_handle` on Windows, and tauri's AppHandle `display_handle`.
- **Is the declared gap enough?** G20 is enough for the sitting, which cannot make this case. Amendment 11 item 4's declared gap does not name it.
- **In so many words:** in that case the build cannot keep item 4's sentence. The picker does not belong to the app's window and opens unowned, without a word. This goes to the advisor, who brings it to the human (finding 5). Under §31 it is a timing case inside one request round trip, so it does not block. It is named in the source comment's new words (finding 2).
- A fail-closed form would change code, so the ruling's rule applies: nothing is built in its place without the human. An example would be refusing before the picker when `window.hwnd()` (tauri `window/mod.rs`) errs.

## 7. Findings

**Finding 1. The pin passes with the call commented out.**
- Place: commands.rs tests, `the_publish_export_save_picker_is_given_the_calling_window_as_its_parent`.
- Problem: a `//` or `/* */` call passes it (n-02).
- Class: Evidence. Not blocking. Not before the merge. Not words only.
- Suggestion: apply K-4's `code` filter (`!line.trim_start().starts_with("//")`) to the predicate. A test change needs a narrow read.

**Finding 2. The doc comment claims the parent unconditionally.**
- Place: commands.rs, `binding_publish_export`, its first doc line.
- Problem: the line says the picker is given the calling window as its parent, but the plugin drops the parent without a word when a handle cannot be had. Per §31 this is named here, not blocking.
- Class: Documentation. Before the merge. Words only.
- Whose wording: the worker's doc comment, not the human's. The worker applies these words with no re-gate.

Old:
```text
/// Opens the **native** Save picker on the host, given the calling window as its parent (no destination or path crosses from JS) and passes its
```
New:
```text
/// Opens the **native** Save picker on the host, given the calling window as its parent (no destination or path crosses from JS; if a handle of the window cannot be had, as when the window has closed during this call, the plugin's `set_parent` keeps no parent and says nothing, and the picker opens unowned) and passes its
```
Each clause checked against the code:
- "given the calling window as its parent": `.set_parent(&window)`, with the window injected by `from_command`.
- "no destination or path crosses from JS": the arguments are the dataset handle, the style doc, the scope, the filter flag and the digest.
- "if a handle … cannot be had … keeps no parent and says nothing": plugin `lib.rs`, `FileDialogBuilder::set_parent`, `if let (Ok, Ok)` with no else.
- "as when the window has closed during this call": wry `get_raw_window_handle` errs when the window is absent from the map or its `inner` is None (`on_window_close`).
- "the picker opens unowned": desktop.rs adds no `set_parent` when `parent` is None, then `new_save_dialog` holds `None` and `Show(null)` follows.

**Finding 3. A page-test name now reads broader than what it tests.**
- Place: `frontends/shell/src/publish/PublishPanel.test.ts`, the test named "Whole dataset with a filter on shows no filter sentence (U12)".
- Problem: the test renders no summary (`answer` defaults to null), but its name now reads as if Whole dataset with a filter never shows a sentence. A shown summary there carries S-26. This is the class of words the ruling's item 2 orders made true.
- Class: Documentation. Before the merge. Words only.
- Whose wording: not the human's.
- Why a comment, not a rename: the name is cited by `PUBLISH-FILTER-SENTENCE-UNDER-WHOLE-DATASET-PREREGISTRATION.md`'s Tests line, so a rename is not proposed. If the advisor reads "no page code changes" as covering test comments, the finding is recorded in the closing amendment instead.

Old:
```text
  it("Whole dataset with a filter on shows no filter sentence (U12)", () => {
```
New:
```text
  // It renders no summary (`answer` null): the panel's own echo. A shown summary under Whole dataset with a filter carries the host's `WHOLE_FILE_FILTER_SENTENCE` (`publish.rs`).
  it("Whole dataset with a filter on shows no filter sentence (U12)", () => {
```
Each clause checked against the code:
- "renders no summary": `renderControls` defaults `answer: null`, and this test overrides only `scope` and `filterActive`.
- "the panel's own echo": the condition `summary === null && filterActive && scope === "current"`.
- "a shown summary … carries": `PublishControls` renders `summary.filter_scope`, and the WholeFile-with-filter arm returns S-26.

**Finding 4. A bare self-line in Amendment 11.**
- Place: form, Amendment 11 item 2, the bullet "The host test", which says "the test that line 1314 names first". A bare self-line in a record is a Round 14 rule.
- Mitigation: the same item's last bullet pins that line at 107d4674. I recomputed the hash and it matches.
- Class: Documentation (record). Before the merge. Words only.
- The fix: the form is append-only, so the fix is one reference in the closing amendment. New:
```text
Amendment 11 item 2's "line 1314" is the line its last bullet pins at 107d4674afddc44fbca4d346511968388e90f48e, sha256 11c16406373e622c84c7c68c0ab8f080b0668d0f82b771d72108785d7fc9b0b1.
```

**Finding 5. Item 4's sentence is not kept when no handle can be had.**
- Place: commands.rs `binding_publish_export`, together with plugin `lib.rs` `FileDialogBuilder::set_parent`.
- Problem: the picker then opens unowned and silent (6b).
- Class: Correctness. Not blocking: §31 timing case, not reachable by ordinary use as far as the given sources show. Not words only: any fix changes code.
- Not before the merge by my reading. It goes to the advisor, who brings it to the human. It can be named in the closing amendment's declared gap by reference to this report.

## 8. Against the first read
- **Verdict.** The first read gave none; mine is PASS WITH NOTES, with header answers yes / yes / no.
- **The window's handle getters.** The first read left them unread. I read tauri `window/mod.rs` and tauri-runtime-wry `lib.rs`, and found when the getter fails (window closed, or event loop gone). That turns its observation (b) into a named case, finding 5, and new words, finding 2.
- **The tester's logs.** The first read did not reach them. I read rc-a, rc-b, both warm-up logs and both suite logs, and they agree with the report.
- **The fence check.** The first read's per-pair "B0 with Old->New === W: false" rows came from files carrying several changes. My whole-file rebuilds (KL; walkthrough from B0; walkthrough from H) are all true, which agrees with its whole-file line.
- **Observation (a).** I confirm it by script, add the block-comment case and the absence of any lint denial, and classify it as Evidence, non-blocking (finding 1).
- **Its claim that the host recomputes the digest.** I confirm it by `run_export`'s doc (step 3) and its `summary.summary_digest == summary_digest` comparison.
- **New in my read.** Findings 3 and 4 were not in the first read.
- **Its other method.** I did not re-run it from its rv files; I re-did it with my own scripts.

## Other script output
n-03-pagepin.mjs runs the page pin's and export-view's unanchored pattern on publish.rs at B0 and W. Exit 0. Whole output:
```
B0: {"at":3581,"text":"[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing publishes the viewport extent, not your filter"}
W:  {"at":3581,"text":"[P6 placeholder] this bundle format cannot record a row predicate (ADR-017 §8, bundle_version 1); publishing publishes the viewport extent, not your filter"}
same text: true
matches of the pattern head at W: 1
```

## Commands that matter, with exit codes
- the SIZES loops (all OK);
- `rev-parse HEAD` = W;
- `ls-remote` rc 0, prints W;
- porcelain 0 lines;
- `git diff B0 W | sha256sum` equals change.patch;
- n-01 rc 0, n-02 rc 0, n-03 rc 0;
- `merge-base --is-ancestor`: 107d4674 → origin/main rc 0; 6a2f4261 → origin/main rc 0; B0 → W rc 0.

## End state
- HEAD: 1d096648edbd1b1389a1f6339119990b33da3ade.
- `ls-remote origin refs/heads/cut/g3-export-of-a-new-local-folder` prints 1d096648edbd1b1389a1f6339119990b33da3ade (rc 0).
- The porcelain has 0 lines.
- df at the end: D: 144G free, 70%.
- The checkout was never written to.
- My data folder holds n-01-fences.mjs, n-02-pin.mjs and n-03-pagepin.mjs.

## Files read
- **ref.** Read whole:
  - SIZES.txt, adv-11-10.md, adv-11-15.md, human-2026-12-11.md, adv-10-42-draft.md;
  - human-2026-12-06.md, adv-06-11-draft.md, product-first-direction-2026-10-05.md;
  - change.patch, numstat.txt;
  - the three r11 reports.
  
  Of form.md: the headings, §7, §8, §9, §10, the Strings section, and Amendments 10 and 11 whole.
- **ref2.** SIZES.txt and first-read.md, whole.
- **Checkout, by git at W unless noted.**
  - publish.rs: the constants, `PublishScope` with `to_query` and `filter_scope_sentence`, `compose_summary`, the two filter tests, the M4 banner, and grep of `run_export`'s digest doc and line. B0 copies were used by the scripts.
  - commands.rs: `binding_pick_file`, `binding_pick_project_folder`, `binding_publish_export`, the new pin, K-4; B0 by grep.
  - PublishPanel.tsx: `summaryInputsKey`, `answerIsCurrent`, `runExport`, `handleExportClick`, `runExportWithDestination`, the `PublishControls` render.
  - PublishPanel.test.ts: the `renderControls` defaults and the U12 tests.
  - client.ts: `publishExport`. types.ts: by grep. surfaceRegistry.ts: the publish rows.
  - surfaceCompleteness.test.ts: by grep. e2e/README.md: the APPROVED′ and FILTERED′ paragraphs (B0 and W).
  - Greps over the e2e suites, ADR-024's 2026-11-06 note, the G2 cell, a styles.css comment, the workflows, both Cargo.toml files, and the G3 form at 107d4674 and origin/main.
  - The PUBLISH-FILTER-SENTENCE short form's Tests line.
  - The branch log up to B0.
- **Worker logs at H.** w-07-build.log, w-07-rc.txt, w-08-rc.txt, w-09-mut.mjs, w-10-mwf.log, w-10-rc.txt, w-11-mparent.log and w-11-rc.txt, whole; w-08-test.log by grep and head.
- **Tester logs at W.** t-02-warm-a.log, t-03-publish-a.log, rc-a.txt, t-06-warm-b.log, t-07-publish-b.log and rc-b.txt, whole.
- **Crates, by symbol.**
  - plugin: lib.rs (`FileDialogBuilder`, `set_parent`, `save_file`), desktop.rs (whole), commands.rs (`open`, `save`);
  - rfd: file_dialog.rs (`set_parent`, `save_file`), backend.rs (cfg dispatch), win_cid/file_dialog.rs (the save impls), dialog_ffi.rs (`show`, `IDialog`, the build functions), dialog_future.rs (whole), thread_future.rs (whole), utils.rs (whole);
  - tauri window/mod.rs (the two handle impls, `from_command`, `hwnd`);
  - tauri-runtime-wry lib.rs (`getter!`, `window_getter!`, `get_raw_window_handle`, `window_handle`, `display_handle`, the RawWindowHandle arm of the Window message, `on_window_close`).

## Paths needed and not given
- **tao's `window_handle` and `display_handle` on Windows** (the crate and version from the lock file). This leaves unsaid whether they can fail while the window lives, and whether the handle is always Win32 (rfd's arm for any other handle is `unreachable!`).
- **tauri-2.11.5 `src/app.rs`** (AppHandle's `display_handle`). This leaves its step to the runtime unread.
- **The tester's `t-01-before.txt`.** HEAD and porcelain before warm-up A are taken from the report.
- **NR2's report at B0.** Item 4(a) outside this round rests on ADV-2026-12-10-42's list.
- **The Windows documentation of `IModalWindow::Show`'s owner.** The OS behaviour is not read.

## Departures
- I created the data folder rv2 and the temp folder tmp2, which the brief names.
- I used read-only `git show` and `git merge-base` against `origin/main` in the checkout.
- I did not open the first reader's rv files.
- No other departure.

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-gate-at-1d096648-second-reviewer.md

No call was refused.
