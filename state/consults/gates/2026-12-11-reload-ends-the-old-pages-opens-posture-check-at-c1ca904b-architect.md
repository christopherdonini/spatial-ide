# B (reload-ends-the-old-pages-opens): the architect's posture check at c1ca904b, PASS WITH NOTES

*Filed by the custodian. The report of the architect (Opus), B's posture check at its final head c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8 (Amendment 17 item 12, step 7; ADV-2026-11-29-03 item 3); by the facts script its first call was at 2026-12-11T13:54:09.056Z and its last at 2026-12-11T13:57:43.849Z, on claude-opus-5-5 alone, its calls Read 52, Grep 28, SubagentHandback 1. Received before 2026-12-11T13:58:27Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13785 bytes, sha256 2d7d4ecb531bd8e4088c3427c6c5380b22aaa4724649c08b77b8f3b5228be919). Nothing is changed.*

---

B POSTURE CHECK AT c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8, ARCHITECT: PASS WITH NOTES; item 2's six things: 6 hold; posture changes: no; with the note, item 4's matters change: no; the main-in changes the posture: no; docs/09, ADR-019, ADR-020, page calls: changes nothing, changes nothing, changes nothing, changes nothing; findings: 2, of which before the merge: 2 (reviewed: cut/reload-ends-the-old-pages-opens @ c1ca904bc3bd7a55002f689ccbf0c37ccd0821e8)

I read the code and the constitution at C4 in D:/wt/reload, and the inputs in D:/wt-data/reload-pc-1211/ref. Code cites are by file and symbol, at C4, which is a branch commit, so they carry no hash. Nothing here is a quotation unless it is marked verbatim. I ran nothing and wrote nothing.

## 1. ADV-2026-11-26-18 item 2, at C4

1. **The `Finished` arm is unchanged, and the self-check's tests are unchanged and green: holds.**
   - Where: lib.rs, `run`, the `.on_page_load` closure. The patch has five lib.rs hunks (−11, −182, −194, −213, −488). None touches the self-check: the event filter on `Finished`, the `try_state::<PinnedOrigin>`, the label filter, `try_state::<SessionLog>`, the `url()` read and the three-arm match. The hunk at −213 only adds the `Started` arm above the `Finished` filter. lib.rs at C4 has the same blob (40c0204c) as at P, by the reviewer's narrow read, so the bytes I gated at 5ce0525a stand.
   - The pin tests are not in the 9-file numstat: `checkOriginEventName.mjs`, `origin.rs` and `OriginMismatchState.test.tsx` are all absent.
   - Green at C4, by the tester's report:
     - `checkOriginEventName` PASS, in `npm run verify` (step 6);
     - the lib unittests, 96 passed and 0 failed, which include the `origin.rs` tests module (step 3);
     - vitest, 135 of 135 files and 1725 of 1725 tests passed (step 7).
   - The tester names `OriginMismatchState.test.tsx` and `surfaceCompleteness.test.ts` only through those totals. No file failed.
2. **Only the label: holds.** In the `Started` arm, the only thing read from `PinnedOrigin` is `window_label`, compared with `webview.label()`. `start_page_end` reads only `Arc<Pages>`, `Arc<SkpHost>`, `Option<Arc<Projects>>` and `Arc<RunningPublishes>`, which is §9 item 5's set. Its `stop_poll` and `log` closures read `PoolPollTasks` and `SessionLog` on the end's thread.
3. **No write and no origin: holds.** Neither `start_page_end` nor the arm writes `PinnedOrigin` or `DataPlaneConfig`. Neither calls anything in `origin::` or any `expected_origin*`. `page.rs` has none of these.
4. **No command, listener, port, scheme or capability: holds.**
   - `generate_handler!` in lib.rs `run` has no hunk in the piece diff.
   - It lists 17 commands, matching the 17 `#[tauri::command]` items in commands.rs.
   - `on_page_load(` occurs once and `WebviewWindowBuilder` once (the existing measure-build block). `register_uri_scheme_protocol` does not occur.
   - The added `State<'_, Arc<Pages>>` parameters on `open_dataset`, `open_project`, `cancel` and `close_dataset` are injected state, not page arguments.
5. **`tauri.conf.json` and `capabilities/` are unchanged: holds.** Neither is in the 9-file numstat of M..C4.
6. **Off the hook's thread, and no failure can stop `Finished`: holds.**
   - Threads: the end runs on its own thread (page.rs `Pages::page_started`, `std::thread::Builder` named `page-end`), and so does the late close (`Pages::settle`, `page-late-close`).
   - Drop guards: `EndGuard` and `LateGuard` use `saturating_sub`.
   - No panic path on the hook's own path. `page_started` uses `saturating_add`; a failed spawn goes to `writeln!` with its result discarded; the lock recovers from poison (`Pages::lock`).
   - The `Finished` arm reads no `Pages` state.
   - `SessionLog::append` in state.rs still takes its file mutex with `if let Ok`, only for a write and a flush.
   - What this rests on beyond the code is as the form records it (§10 bullet 6, the COM-callback abort question).

## 2. ADV-2026-11-26-18 item 3, at C4

**In so many words: the piece at C4 does not change the security posture,** read against ADR-020 with its Amendment 1, ADR-027 and docs/09. This rests on:
- lib.rs:
  - `run`, the `.on_page_load` closure (the `Started` arm reads only the label; the self-check is byte-unchanged);
  - `run`, `setup`'s `serve(DataPlaneConfig { … expected_origin: Some(webview_origin.clone()) })` and `PinnedOrigin` manage, which have no hunk;
  - `run`'s `generate_handler!`, which has no hunk;
  - `start_page_end`.
- page.rs:
  - `Pages::page_started` and `run_end`: one `info` line of three counts, with no handle, path or identity (docs/09 Posture; Threats, credential leakage);
  - `Pages::cancel`: the kernel answers first, and `Requested` is given only for a gate-waiting key, inside SKP-V0's states;
  - `close_one`: the existing `close_dataset` request.
- commands.rs: `open_dataset`, `open_project`, `cancel`, `close_dataset`, which have the same request and response types.
- The numstat: no conf, capability or Cargo file changes.

## 3. ADV-2026-11-29-03 item 3: the note

- **`note-commit.patch` adds the note alone.** It changes one file (ADR-020) in one hunk at its end. Its 6 added lines are a blank line, the heading, a blank line, the italic line, a blank line and the paragraph. It removes nothing, and its three context lines are the last three lines of the Corrigendum.
- **It changes no other line of ADR-020.** The reviewer's narrow read confirms the byte prefix and the hash against the approved block.
- **Each claim of the note holds at C4:**
  - the second arm for `PageLoadEvent::Started`: the first `if` in the lib.rs closure, which returns;
  - the self-check unchanged and run only on `Finished`: the filter that follows, with no hunk in the self-check;
  - Amendment 1's Finished-only wording read as said of the self-check: Amendment 1's paragraph on Reviewer S6's alternative rests on both URL reads seeing the same completed navigation. Only the self-check reads a URL. The `Started` arm reads `webview.label()` and nothing else, so that argument still holds.
- **In so many words: the piece, with the note, changes nothing of what the human's item 4 names.** My reading: item 4 is the security-posture matter. ADV-2026-11-29-03 item 3 ties it to whether a piece "changes none of it" only when its gates say so (paraphrase), and ADV-2026-11-26-18 item 6 put the security posture to the human. The note states a fact the code already has, and it changes no mechanism, admission rule, command or conf line.
- **Limit:** I did not read the human's item 4 itself (see paths needed). If it names more than the security posture, this answer does not reach that part.
- **§9 items 3 and 14, read with ADV-2026-11-29-03 item 4:** the diff to ADR-020 is the note alone, so it is not a block. The note was written by script, by the worker's report (w-12-adr.mjs).

## 4. The main-in

**There is none.** Nothing of main at C4 changes what my read and run parts said of B's posture:
- **Commands:** none new. The handler list and the 17 commands are as gated. The reviewer finds that main changed nothing in `lib.rs`, `commands.rs` or `page.rs`.
- **Capability, listener, scheme:** none in B's diff. `register_uri_scheme_protocol` is absent, and `on_page_load` is registered once.
- **Conf line:** `tauri.conf.json` at C4 has one window, `"csp": null` and devUrl 5180, consistent with docs/09's Local listening sockets section. Whether main changed it between B0 and M is not in my inputs (see paths needed). B's diff does not touch it.
- **Origin path:** `setup`'s pin and the self-check are byte-identical from P to C4.
- **Callers of B's code:** `Pages::admit`, `settle`, `cancel` and `forget` are still called only from commands.rs (`open_dataset`, `open_project`, `cancel`, `close_dataset`), and `page_started` only from lib.rs `start_page_end`.
- **What main changed that B touches:**
  - `set_aside_file_id` passes through the commands unchanged. `admit` reads only `cancel_key`.
  - `RunningPublishes::cancel_all` is unchanged in shape.
  - `SessionLog::append` now cleans each text to one line (`one_line`). It runs on the end's thread for the end's line, so it does not touch thing 6.
- **New callers of B's e2e hooks:** main brought `admission-remediation.mjs` and `conditions.mjs`, which C4's doc lines now list. These are DEV-only seams, and `check:dist-clean` PASS at C4 shows they are absent from the dist. They are not posture.

## 5. The four places (ADV-2026-11-29-06), for the piece at C4

- **docs/09: changes nothing.** The loopback bind, token and Origin check are unchanged. No socket and no network use is added. The log line holds counts only. The end adds no class-3 effect; publishes are cancelled by `cancel_all`, which already exists.
- **ADR-019: changes nothing.** No handle is minted. `Pages::cancel` returns the kernel's answer except for a gate-waiting key, so ADR-019's cancel stays a cancel of the caller's own work.
- **ADR-020: changes nothing.** The pin, the admission and the self-check are byte-unchanged. The only text change is the human's appended note, which states the code.
- **The page's calls to the host: changes nothing.** The command set, request types and response types are as gated, with no capability file. `open_dataset` and `open_project` wait at the gate, and `cancel` answers `requested` for a gate-waiting key, both inside the existing shapes.

## 6. What carries forward

**My verdicts at 5ce0525a (row 935) carry to C4.**
- **Why:** B's own product code at C4 is what I gated, apart from three changes:
  - Amendment 18's comment lines C-1 and C-2 in commands.rs. The code lines in the patch match my run part's reading: `admit` before `spawn_blocking`, `settle`, and the `Settled::Current` guard on the poll;
  - two test-only literals (C2);
  - one doc-comment pair in the DEV-only TS seam file (C4).
- `lib.rs` is the same blob from P to C4, and C1 adds no bytes of its own.
- **Evidence at C4:**
  - Unit tests: green at C4 (96 lib tests, 14 of them in `page::tests`, and `sole_caller_scan` 2 of 2).
  - fmt, verify, vitest, `node --test`, `verify:plan` and the queue check: all green.
  - Clippy: red only on `publish.rs`'s `PrepareOutcome` `large_enum_variant`, as at the base.
- **What does not carry by run:** the e2e series is evidence of earlier heads, as the reviewer's F-1 says. The posture does not rest on it.
- **What I did not read:** the Amendment 18 round's own gate reports (see paths needed). My carry-forward of that round rests on reading C4's code, not on them.

## 7. Findings

**F-1. Documentation, in my own run part.** Not blocking. Before the merge: yes, as one correction row in the next closing amendment; the filed report is not edited. Words only.
- **Place:** run part §2 item 4, about lib.rs `run`'s `generate_handler!`.
- **The defect:** the run part counts the handler list's lines, not its entries. The list has 17 commands, the same count as commands.rs's `#[tauri::command]` items. Its claim that the list is unchanged holds.

Old:
```
it is the same 23 entries, shifted +4.
```
New:
```
it is the same 17 entries, shifted +4.
```
Not the human's wording.

**F-2. Documentation, in the tester's report of the suites that start no app at C4.** Not blocking. Before the merge: yes, in the gate-log row and the closing amendment, wherever the result is cited. Words only.
- **Place:** the report's first line.
- **The defect:** the first line says 7 of 9 green. The report's own table and its count note give 8 of 9, with only clippy red, as at the base.

Old:
```
7 of 9 green
```
New:
```
8 of 9 green (clippy red only on publish.rs, as at the base)
```
Not the human's wording.

There is no Correctness, Evidence or Constitution finding, and no ADR skeleton is needed.

## Files read
- **Ref folder, whole:** SIZES.txt, heads.txt, adv-11-26-18.md, adv-11-27-16.md, adv-11-29-03.md, architect-read-part.md, architect-run-part.md, narrow-read-main-in.md, worker-main-in.md, tester-no-app.md, three-commits.patch, note-commit.patch, piece-at-head-numstat.txt.
- **Ref folder, in part:**
  - piece-at-head.patch: hunk index; docs/README.md and ADR-020 hunks; e2e README, project.mjs, commands.rs and lib.rs hunks. Not ADR-037's or page.rs's body.
  - form.md: the heading list, §9 whole, §10 and §10a, OPEN, Amendments 12 to 18.
- **D:/wt/reload, in part:**
  - lib.rs, lines 120 to 349 and 470 to 659, plus a grep;
  - page.rs, lines 160 to 209 and 330 to 519, plus a grep;
  - commands.rs, grep only;
  - publish.rs `cancel_all`;
  - state.rs `SessionLog::append`;
  - origin.rs, OriginMismatchState.test.tsx and checkOriginEventName.mjs, by grep;
  - tauri.conf.json, whole;
  - docs/09, whole;
  - ADR-020, lines 300 to 349 and 676 to the end, plus a grep;
  - ADR-027 Decision;
  - ADR-019, a grep for `cancel`.

## Paths needed and not given
1. The human's message of 2026-11-28 as filed, item 4. Without it, I read item 4's matters through ADV-2026-11-29-03 item 3 and ADV-2026-11-26-18 item 6 (section 3).
2. The reviewer's narrow read of Amendment 18's round (c166343b, 4ee64b5c) and its run report. Without them, my carry-forward of that round rests on reading C4 alone.
3. `git diff --stat` from B0 to M over `frontends/shell/src-tauri/tauri.conf.json`, `capabilities/` and `origin.rs`. Without it, I cannot say whether main itself changed these since B0. Any such change is main's own, gated in its own piece, and is not B's diff.

## Departures
One. To find docs/09's file name, I ran a Grep with the glob `09_*.md` inside D:/wt/reload/docs. That is a search in D:/wt/reload's files, not a Glob listing. Nothing else.

REPORT PATH: state/consults/gates/2026-12-11-reload-ends-the-old-pages-opens-posture-check-at-c1ca904b-architect.md

No call was refused.
