# G3 round 11: the reviewer's narrow read at the pin-and-words head, PASS

*Filed by the custodian. The report of the reviewer (Opus), G3 round 11's narrow read at 3b53a1b518a77c335199c3743eee6821e6529a46, with the answer to item 8 (ADV-2026-12-11-19 items 7 and 8); by the facts script its first call was at 2026-12-11T12:46:35.625Z and its last at 2026-12-11T12:54:32.090Z, on claude-opus-5-5 alone, its calls Bash 74, Read 68, SubagentHandback 1; the 37 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T12:55:43Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (23865 bytes, sha256 756237ae8df9d65fb25354560749b7986a7261bffea2aa0917ca5309ec603ed1). Nothing is changed.*

---

G3 ROUND 11 NARROW READ AT 3b53a1b518a77c335199c3743eee6821e6529a46, REVIEWER: PASS; items 1 to 4 as fenced: yes; M-PARENT-C as predicted: yes; a getter can err while the window exists: no; the handle always Win32: yes; posture in those points alone: yes; items 1 and 4 built as ordered and no more: yes; findings: 0, of which before the merge: 0; reviewed cut/g3-export-of-a-new-local-folder @ 3b53a1b518a77c335199c3743eee6821e6529a46

Mapped onto AUTONOMY §22: Correctness passes, Evidence passes, Documentation has no findings. The two notes in item 2 are observations. They are not findings and nothing has to be fixed for them.

## Start checks
- `git -C D:/wt/g3 rev-parse HEAD` printed 3b53a1b518a77c335199c3743eee6821e6529a46 (rc 0).
- `ls-remote origin refs/heads/cut/g3-export-of-a-new-local-folder` printed the same id (rc 0).
- The porcelain had 0 lines.
- In ref2, the size and sha256 of all six files listed in SIZES.txt match. My loop printed OK for each: adv-11-19.md, gate-1d096648-architect.md, gate-1d096648-second-reviewer.md, change-x.patch, numstat-x.txt, last/r11x-worker-report.md.
- I recomputed `git diff W H` and `git diff --numstat W H`. Each is byte-equal to change-x.patch and numstat-x.txt (cmp 0 and 0).
- `rev-list --count W..H` is 1. H's parent is W.

## 1. The commit against the fences
My script is n-04-fences.mjs (sha256 fb59a275881000469d13f8d9f54b93618bfd5b63f3f099a83efc07352b123e20). It reads the ten `text` fences of adv-11-19.md. It checks each Old and New on the blobs at W and H, then rebuilds H from W plus the four items' fences and compares the result byte for byte. No file has a CR byte. Its whole output (n-05-fences.out, rc 0):
```
fences found: 10
PASS item1 doc: Old (sole doc line above the pin) once at W
PASS item1 doc: Old as sole doc line gone at H
PASS item1 doc: New three lines once at H, module indent, directly above #[test] of the pin
PASS item1 doc: line above New block is not a /// line (got "")
PASS item1 closure: fence text once at H
PASS item1 closure: old closure line once at W, gone at H
PASS item1 closure: new layout once at H
PASS item2: Old once at W
PASS item2: Old gone at H
PASS item2: New once at H
PASS item2: New is a whole line at H
PASS item3: Old (it line) once at W and at H
PASS item3: New two lines once at H
PASS item3: comment directly above it( line
PASS item3: recorded mutation line directly above the comment: "  // RECORDED MUTATION: the panel's cond"
PASS item4: Old once at W
PASS item4: Old gone at H
PASS item4: New once at H
PASS rebuild: commands.rs W+items 1,2 == H byte for byte
PASS rebuild: PublishPanel.test.ts W+item 3 == H byte for byte
PASS rebuild: KNOWN-LIMITATIONS.md W+item 4 == H byte for byte
exitCode 0
```
- **Tampered control.** n-06-control.mjs runs the same script against a copy of H's commands.rs with one space added in the closure. It exits 1. Whole output of its FAIL and exitCode lines (n-06-control.out, sha256 d73b18bb…):
  ```
  FAIL item1 closure: fence text once at H
  FAIL item1 closure: new layout once at H
  FAIL rebuild: commands.rs W+items 1,2 == H byte for byte
  exitCode 1
  ```
- **Item 1's doc lines.** The fence's Old line still stands at H, as the second of the three new lines; the fence's New includes it. It no longer stands alone. The three lines have the test module's 4-space indent and sit directly above the pin's `#[test]`.
- **Item 3's comment.** It sits directly above the U12 `it(` line and directly below the recorded mutation's line.
- **The diff W..H** touches exactly KNOWN-LIMITATIONS.md (1/1), commands.rs (6/2) and PublishPanel.test.ts (1/0). The three byte-for-byte rebuilds show that **no changed line goes beyond what items 1 to 4 order.**
- **Layout.** The `+` lines of w-02-fmtcheck.log are rustfmt's proposal. Extracted, they are byte-equal to H's three assert lines in `the_publish_export_save_picker_is_given_the_calling_window_as_its_parent` (cmp 0; n-15). w-02 ends `rc=1`, before the reflow. w-04-fmtcheck2.log holds only `rc=0` and does not name its command or tree; the worker's report says it was the check run again after `cargo fmt --all`.

## 2. The predicate
- **It skips `//` lines and holds at H.** The closure counts a line only when `!l.trim_start().starts_with("//")`. My emulation of the scan is n-09-predicate.mjs (sha256 0fb81299…), with output n-10-predicate.out (rc 0, sha256 80f38a82…). Whole output:
```
n-03-commands-H.rs: testsAt(1-based)=573 range=[416, 475) endLine="pub fn binding_publish_cancel("
  counted: ["444:         .set_parent(&window)"]
  skipped as // : []
  predicate: true
  column-0 non-comment lines inside range after the fn line: [[427,") -> Result<ExportOutcome, String> {"],[474,"#[tauri::command]"]]
n-08-commands-mutated-snapshot.rs: testsAt(1-based)=573 range=[416, 475) endLine="pub fn binding_publish_cancel("
  counted: []
  skipped as // : ["444:         // .set_parent(&window)"]
  predicate: false
  column-0 non-comment lines inside range after the fn line: [[427,") -> Result<ExportOutcome, String> {"],[474,"#[tauri::command]"]]
n-03-commands-W.rs: testsAt(1-based)=573 range=[416, 475) endLine="pub fn binding_publish_cancel("
  counted: ["444:         .set_parent(&window)"]
  skipped as // : []
  predicate: true
  column-0 non-comment lines inside range after the fn line: [[427,") -> Result<ExportOutcome, String> {"],[474,"#[tauri::command]"]]
```
- **The new doc line is true of the code:**
  - the scan region is above the test module's `#[cfg(test)]` and `mod tests {` pair;
  - the range runs from the `pub async fn binding_publish_export(` line up to the next line that starts with `pub `, that line excluded;
  - "It shows that the call is written" and both "does not show" clauses are true: nothing checks the argument, and nothing observes an owner.
- **The three cases it names still meet the predicate.** A line inside a `/* */` block starts with `/*` or `*` after trimming. A string literal is a code line. In `code; // .set_parent(` the trimmed start is code. Each holds `.set_parent(` and is counted.
- **Other cases that meet it without a live call** (none is in the code at H):
  - (i) Any line after `binding_publish_export`'s closing `}` and before the next `pub ` line: a private `fn`, a `const`, a `macro_rules!`, or an attribute or doc of a non-pub item. The region is not the function body; it is lines 416 to 474 at H. The doc states that range faithfully. The assert's message calls it the body; that message is unchanged in W..H.
  - (ii) Dead code that is still written: `if false { … }`, a cfg-disabled statement, a closure or nested `fn` that is never called, or code after an early `return`.
  - (iii) A macro body such as `stringify!(… .set_parent(…))`, or a raw string.
  - (iv) A `.set_parent(` on another receiver. The doc's clauses that it "does not show that the argument is the calling window, nor that the dialog gets an owner" cover this case.
- **Note 1, an observation.** The doc says "a line that does not start with `//`". Read literally, an indented `        // …` line does not start with `//`, and the code (`trim_start`) skips it. The same file's K-4 doc uses "starts with `//`" in the same trimmed sense. The doc line's third line, which records M-PARENT-C as predicted to fail, fixes the meaning, so I do not count it as an untrue claim. If the advisor wants it tightened, the exact words are: replace "at least one line that does not start with `//` holds `.set_parent(`" with "at least one line whose first non-blank characters are not `//` holds `.set_parent(`". These are the advisor's words under the delegation (ADV-2026-12-11-19 item 1), not the human's.
- **Note 2, an observation.** Case (i) is not among the cases the doc names, but the doc's own range sentence implies it. I record no finding.

## 3. M-PARENT-C
- **The mutation script.** w-07-mut.mjs (821 bytes, sha256 3642ea9e…) finds the first line matching `fn binding_publish_export\b`; the `_e2e_destination` command does not match, since `\b` does not fall between `export` and `_`. It collects the lines whose trim is exactly `.set_parent(&window)` up to the next `pub ` line, and refuses unless there is exactly one. In apply mode it inserts `// ` after the indent and writes the file with `\n` joins, so the final newline is kept.
- **Replay on a copy.** n-07-mut-replay.mjs is w-07 with only the path changed; a diff back to w-07 is empty (samescript=0). Run on a copy of H's blob, it printed `start 415 matches 1` and `apply line 444 "        // .set_parent(&window)"`. `diff` H against the result shows one line, 444c444. **It commented out the one call line with `//` and changed nothing else.**
- **The run, w-08-mut.log** (1527 bytes, sha256 fddae5b0…, `rc=101`):
  - `commands::tests::the_publish_export_save_picker_is_given_the_calling_window_as_its_parent ... FAILED`;
  - the panic message, verbatim from the log: `binding_publish_export's body no longer calls .set_parent( on the Save picker`;
  - the panic location is line 700, column 9 of src\commands.rs, which is the `assert!(` line at H; the mutation does not change the line count;
  - the compiler warns that `window` is unused, at line 418 of commands.rs. That confirms the call was its only use.
  - **The pin failed by name with its message, as predicted.**
- **The restore.** w-09-restore.mjs (453 bytes, sha256 cc280389…) finds the one line whose trim is `// .set_parent(&window)` and removes the first `// `. Replayed on my copy it printed `matches 1` and `restored line 444 "        .set_parent(&window)"`. The result:
  - is cmp-equal to H's blob;
  - has sha256 6b120a7dfdc4282b3e2a5012ee2d4ed02f3dba537de46d5c8829d44929b9e1e1 on both files;
  - has `git hash-object` f98e98c7a69088c69264ef923ed94af29a6105e0. That is `rev-parse H:…commands.rs` and the diff's `index …f98e98c7` blob, and the same hash the worker's report gives.
- **The first restore attempt does not bear on the result.** w-07's restore mode uses the same finder, which needs the trim to be `.set_parent(&window)`. A commented line never matches, so it finds 0 and exits 1 before `writeFileSync`. Replayed, it printed `start 415 matches 0`, rc 1, and the file was unchanged (cmp 0). It also ran after w-08's test run, and the final blob equals H.

## 4. Item 8 of ADV-2026-12-11-19: the getters on Windows, from the locked sources
**Versions.** The versions in frontends/shell/src-tauri/Cargo.lock at H match the brief: tauri-plugin-dialog 2.7.2, tao 0.35.3, tauri 2.11.5, tauri-runtime-wry 2.11.4. Also locked, but not given to me: tauri-runtime 2.11.3, raw-window-handle 0.6.2, rfd 0.16.0.

**Plugin.** In CR`tauri-plugin-dialog-2.7.2/src/lib.rs`, `FileDialogBuilder::set_parent` evaluates `(parent.window_handle(), parent.display_handle())`:
- If both are `Ok`, it stores a `crate::desktop::WindowHandle` in `self.parent`.
- There is no `else`, no log and no error. It returns `Self` either way, and `parent` stays `None` from `FileDialogBuilder::new`.

**`window_handle`.** The path from the plugin to tao:
- In CR`tauri-2.11.5/src/window/mod.rs`, `impl HasWindowHandle for Window` calls `self.window.dispatcher.window_handle()`.
- In CR`tauri-runtime-wry-2.11.4/src/lib.rs`, `WryWindowDispatcher::window_handle` (in `impl WindowDispatch`) calls `get_raw_window_handle`. That is `window_getter!` with `WindowMessage::RawWindowHandle`, which goes through the `getter!` macro to `send_user_message`:
  - On the main thread, `send_user_message` calls `handle_user_message` directly.
  - Off it, it calls `context.proxy.send_event(...)`, which errs as `Error::FailedToSendMessage`. The async command runs off the main thread.
  - Then `rx.recv()` errs as `Error::FailedToReceiveMessage` if the sender is dropped unsent.
  - Any error becomes `HandleError::Unavailable` (`.map_err(|_| HandleError::Unavailable)`).
- `handle_user_message`'s `Message::Window` arm answers only `if let Some((Some(window), …))` for that id in the runtime's windows store. It has no `else`, so for a window that is absent, or whose `inner` is `None`, the sender is dropped and `recv` errs.
- `inner` is set to `None` only by `on_window_close`. That runs from `on_close_requested` when the close is not prevented, or on `WindowMessage::Destroy`. The entry is removed on `TaoWindowEvent::Destroyed`.
- For a live window, the arm sends `window.window_handle().map(|h| SendRawWindowHandle(h.as_raw()))`.
- In CR`tao-0.35.3/src/window.rs`, `impl rwh_06::HasWindowHandle for Window` calls `self.window.raw_window_handle_rwh_06()?`.
- In CR`tao-0.35.3/src/platform_impl/windows/window.rs`, `Window::raw_window_handle_rwh_06` always returns `Ok(RawWindowHandle::Win32(...))`, with the HWND and `GWLP_HINSTANCE`. It has no error path.

**`display_handle`.** The path from the plugin to tao:
- In tauri `window/mod.rs`, `impl HasDisplayHandle for Window` calls `self.app_handle.display_handle()`.
- In CR`tauri-2.11.5/src/app.rs`, `impl HasDisplayHandle for AppHandle` calls `self.runtime_handle.display_handle()`.
- In tauri-runtime-wry, `WryHandle::display_handle` (in `impl RuntimeHandle`) calls `self.context.main_thread.window_target.display_handle()`. There is no message round trip.
- In CR`tao-0.35.3/src/event_loop.rs`, `impl rwh_06::HasDisplayHandle for EventLoopWindowTarget` calls `self.p.raw_display_handle_rwh_06()?`.
- In CR`tao-0.35.3/src/platform_impl/windows/event_loop.rs`, `EventLoopWindowTarget::raw_display_handle_rwh_06` always returns `Ok(RawDisplayHandle::Windows(WindowsDisplayHandle::new()))`.

**Can either getter err while the window still exists? No, by these sources.**
- `display_handle` never errs on Windows.
- `window_handle` errs only in two cases:
  - (a) The runtime no longer holds the window live, because its close was accepted (`inner = None`) or it was destroyed.
  - (b) `PostMessageW` to the event loop's target window fails in tao's `EventLoopProxy::send_event`. tao's documented meaning of that error is "the associated `EventLoop` no longer exists".
- Two edges, named:
  - Between `inner = None` and the native destroy, the HWND can outlive the runtime's entry for a moment, because tao's `Drop for Window` posts `DESTROY_MSG_ID`. That moment falls inside a close already accepted, and the getter already errs there.
  - Whether `PostMessageW` can fail on a live loop, through the posted-message quota of the OS, is outside these sources. I did not read the Win32 documentation. That case needs the main thread's queue to be flooded; ordinary use does not reach it.

**Is the handle always a Win32 window handle and a Windows display handle? Yes.** On Windows, tao returns only `RawWindowHandle::Win32` and `RawDisplayHandle::Windows`. The runtime passes the raw handle through `SendRawWindowHandle` and `borrow_raw` unchanged.

**When either getter errs:** `set_parent` keeps no parent and says nothing, and the builder goes on to `save_file`, so the dialog opens with no parent. That "no parent" becomes an unowned system dialog is the second reviewer's reading of the plugin's `desktop.rs` and rfd at W (its finding 2's clause check). Those files were not given to me, and I did not repeat that reading.

**The doc line of `binding_publish_export` (item 2) is true of that path:**
- "if a handle of the window cannot be had, as when the window has closed during this call" is case (a);
- "the plugin's `set_parent` keeps no parent and says nothing" matches the `if let (Ok, Ok)` with no else;
- "the picker opens unowned" rests on the second reviewer's reading, as stated above.

## 5. ADV-2026-12-11-10 item 8, for this commit
- **(a) Yes.** At H the security posture changes in the points of the human's message of 2026-12-06 and in the effects of items 2 and 3 of their message of 2026-12-11, and in no other.
  - W..H changes no compiled product behaviour. In product code it changes one `///` doc line, which replaces one line with one line, so no product line moves. Everything else is the `#[cfg(test)]` pin, a vitest comment, and an HTML comment in a .md file.
  - So H's posture is W's. At W, both gates answered (a) yes.
  - The case with no handle, now written in the doc, is a shortfall of item 4 in that case, not a new posture point. It is the human's under ADV-2026-12-11-19 item 9.
  - Outside W..H this rests on the two gates at W. I did not re-read the piece.
- **(b) Yes.** For items 1 and 4 of the message of 2026-12-11, what is built at H is what those items order and nothing more. W..H adds no product code for either item. It tightens the item-4 pin, a test, as ADV-2026-12-11-19 item 1 orders, and changes words only.

## 6. What carries forward to H
**Verdicts.** These carry forward for everything W..H does not reach, which is all product code:
- the architect's PASS WITH NOTES at W;
- the second reviewer's PASS WITH NOTES at W.

H answers these of their findings, as the ruling orders:
- F3 and finding 1, by item 1;
- finding 2, by item 2;
- F1 and finding 3, by item 3;
- F2, by item 4.

F4, finding 4 (item 5, the closing amendment) and finding 5 (item 9, the human) are not in this commit and are outside this read.

**Runs.**
- **Host tests.** The worker's host tests on H's tree (w-06-test.log, rc=0) supersede W's: lib 97 passed, sole_caller_scan 2 passed, the pin `ok`.
- **The publish suite.** The tester's runs at W carry to H:
  - run A, green;
  - run B under M-WF, red at FILTERED′ as predicted.
- **The worker's earlier mutations.** M-WF carries. M-PARENT carries as well: under the new predicate, removing the line still leaves no counted line. The range holds that one line alone (n-10), so the pin still fails, by reading, as ADV-2026-12-11-19 item 6 allows.

**Can H's change alter what the publish suite's runs showed? No.**
- By `git grep` at H (output in n-13-readers.txt, 45 lines, sha256 8e63f7d1…; the output is not reproduced because it consists of path-and-line cites), no e2e suite and no app code reads commands.rs, PublishPanel.test.ts or KNOWN-LIMITATIONS.md:
  - commands.rs is read only by its own two tests (`include_str!` and `read_to_string`);
  - KNOWN-LIMITATIONS.md is read only by scripts/plan tooling;
  - every other hit is a comment.
- The product change is a doc attribute with no codegen, and no line count changes above the test module.
- CI's vitest at H was not observed by me.

## 7. Findings
None. Nothing blocks, and nothing has to be fixed before the merge. The two observations in item 2 are not findings. Note 1 gives exact words in case the advisor wants them.

## 8. Against the worker's report
I opened it only after recording my items 1 to 4 in n-12-answers-1-to-4.txt (sha256 c2187011…). My answers do not differ from its claims in substance:
- **Diff and layout:** its five places, "fmt touched nothing else", its numstat and its product/test/docs split agree with my rebuild.
- **M-PARENT-C and the restore:** its mutation line, its failure lines and its blob f98e98c7 agree with my replay.
- **Its one departure:** I agree that the first restore call wrote nothing.

Three limits of my agreement:
- I did not read w-03-fmt.log or w-05-build.log (not given). Its build claim and its claim that w-04 is the check run again rest on its report.
- The order of its steps (tests before commit, mutation after commit) rests on its report. Its empty porcelain after the commit and the blob hash after the restore are consistent with that order.
- The report does not address item 8's getters, which were not its task.

## Commands that matter, with exit codes
- `rev-parse HEAD` 0; `ls-remote` 0; porcelain 0 lines.
- SIZES loop: all OK.
- `git diff W H` → cmp against change-x.patch 0; `git diff --numstat` → cmp 0.
- `node n-04-fences.mjs` 0.
- `node n-06-control.mjs` 1 (expected).
- `node n-07-mut-replay.mjs apply` 0; then `restore` 1 with no write; `node n-07-restore-replay.mjs` 0; cmp against H 0.
- `node n-09-predicate.mjs …` 0.
- cmp of the fmt `+` lines against H's lines 701 to 703: 0.
- Cargo.lock version awk: versions as listed in item 4.
- `git grep` at H: 0.

## End state
- HEAD is 3b53a1b518a77c335199c3743eee6821e6529a46.
- `ls-remote` prints 3b53a1b518a77c335199c3743eee6821e6529a46 for refs/heads/cut/g3-export-of-a-new-local-folder.
- The porcelain is empty (0 lines).

## Files read
- **ref2:** adv-11-19.md whole; change-x.patch whole; numstat-x.txt whole; last/r11x-worker-report.md whole (after n-12); SIZES.txt.
- **ref2, the W gates:**
  - gate-1d096648-architect.md: its head; its items 4 to 7 whole; Files read; by grep.
  - gate-1d096648-second-reviewer.md: its sections 3 to 8 whole; by grep.
- **ref** (stat and sha256 of all six named files):
  - adv-11-10.md whole;
  - human-2026-12-11.md whole;
  - human-2026-12-06.md whole;
  - adv-10-42-draft.md whole;
  - adv-06-11-draft.md whole;
  - form.md not opened; it was not needed.
- **wk:** w-02-fmtcheck.log, w-04-fmtcheck2.log, w-07-mut.mjs, w-08-mut.log and w-09-restore.mjs whole. w-06-test.log by grep, plus its last eight lines.
- **Checkout, by git at W and H:**
  - commands.rs: lines 400 to 479 and 676 to 745 at H, plus grep;
  - PublishPanel.test.ts: `renderControls` and grep;
  - KNOWN-LIMITATIONS.md: through the scripts;
  - PublishPanel.tsx at H: lines 628 to 653;
  - publish.rs at H: by grep;
  - Cargo.lock at H: by awk;
  - the commit messages' trailers, with email addresses redacted in the output.
- **CR** (<profile>/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/):
  - tauri-plugin-dialog-2.7.2/src/lib.rs: grep and `FileDialogBuilder` new through `set_title`;
  - tauri-2.11.5/src/window/mod.rs: the two handle impls;
  - tauri-2.11.5/src/app.rs: the two `HasDisplayHandle` impls;
  - tauri-runtime-wry-2.11.4/src/lib.rs: `WindowIdStore`, `getter!` through `send_user_message`, `get_raw_window_handle`, `WryWindowDispatcher::window_handle`, `WryHandle::display_handle`, `handle_user_message`'s `Message::Window` arm (its head, its getters and its end), the event-loop `CloseRequested`/`Destroyed` handling, `on_close_requested`, `on_window_close`, and the dispatch of `Close`/`Destroy`;
  - tao-0.35.3/src/window.rs: the rwh_06 impls;
  - tao-0.35.3/src/event_loop.rs: the rwh_06 impls and `EventLoopProxy::send_event`;
  - tao-0.35.3/src/platform_impl/windows/window.rs: `raw_window_handle_rwh_06`, `raw_display_handle_rwh_06` and `Drop for Window`;
  - tao-0.35.3/src/platform_impl/windows/event_loop.rs: `raw_display_handle_rwh_06` and `EventLoopProxy::send_event`.

## Paths needed and not given
These are asked of the custodian:
- CR`tauri-plugin-dialog-2.7.2/src/desktop.rs` and rfd 0.16.0's Windows save-dialog source. Without them, "the picker opens unowned" rests on the second reviewer's reading at W, not on mine.
- CR`tauri-runtime-2.11.3/src/lib.rs`, which holds the trait declarations. It was not needed for the behaviour above.
- tauri's command-argument injection of `tauri::Window`. Without it, "the calling window" rests on the earlier gates.
- The Win32 documentation of `PostMessageW`'s failure cases. Without it, the quota edge in item 4 is unsettled.

## Departures
- `ls -la` on my rvtmp folder as well as rv at the start. rvtmp was empty.
- One `ls -la` of the named file CR`tauri-plugin-dialog-2.7.2/src/lib.rs` (a file, not a folder).
- One compound command tried `git -C D:/wt/g3 hash-object` on a relative name. It failed silently and fell back to `git hash-object` in my data folder; both are read-only, and nothing was written.
- One broad `git grep` printed more than the tool's limit, and the harness saved the overflow to its own tool-results file under <profile>. I did not open that file and re-ran the grep narrowly into n-13.
- `cd` into D:/wt-data/g3-r11g-1211/ref, for stat and sha256 of the six named files only.

REPORT PATH: state/consults/gates/2026-12-11-g3-export-of-a-new-local-folder-round-11-narrow-read-at-3b53a1b5-reviewer.md

No call was refused.
