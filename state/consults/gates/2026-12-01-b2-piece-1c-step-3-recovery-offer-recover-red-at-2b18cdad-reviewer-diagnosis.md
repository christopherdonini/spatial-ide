# b2-piece-1c-step-3-recovery-offer: the reviewer's diagnosis of recover's red at 2b18cdad (ADV-2026-12-01-08 item 2)

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The reviewer (claude-opus-5-5) read only, and was dispatched as logged at 2026-12-01T09:44:04Z; its message was received before 2026-12-01T10:00:19Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T09:43:56Z to 2026-12-01T09:50:52Z, 77 on claude-opus-5-5; its calls: Bash 90, SubagentHandback 1; 45 of its calls name the main checkout only as the shell's starting folder, and 1 names it only in the report's own words (the suite's fixture path, its section 4). As filed, 15381 bytes, sha256 4cd70f7f7273fe2a844bbde9b17211c90d66fef2529ef0dea38fd9575e782d71. This report is a diagnosis with no verdict, so it takes no gate-log row. Its words are the reviewer's; the advisor rules on them (ADV-2026-12-01-08 item 3).*

---

DIAGNOSIS: undecided: by reading, the most probable cause is in the product. In the dev build, the page asks for the start's list twice at once, and the kernel reads its own run's lock on a history as "another run's" and skips the record. Nothing I was allowed to read shows whether that race fired in this run, and one other product candidate (a failure that is not a typed refusal, which the page drops) is ruled out only by finding no trigger for it.

Reviewed: cut/b2-piece-1c-step-3-recovery-offer @ 2b18cdad1a41a6836a17be44982c51cfdb17447f. Checks: `rev-parse HEAD` printed 2b18cdad1a41a6836a17be44982c51cfdb17447f, and `status --porcelain` printed nothing. Main's records were read at f3c7ed02a89818f8b8fa2dad26d4062a3e36c5bf.

## 1. The store the listing read at the second start

It is the suite's own scratch store, the same folder RUN-1 wrote. No STOP.

The chain, all at 2b18cdad:
- **The suite sets the store.** `frontends/shell/e2e/recover.mjs` sets LOCALAPPDATA to `<temp>\spatial-recover-1btsO7` at lines 21–22, before `lib.mjs` loads (line 24). STORE_ROOT is `<scratch>\spatial-ide\sessions` (line 27).
- **The launcher keeps it.** `frontends/shell/e2e/lib.mjs`, `storeForLaunch`, lines 54–58: a LOCALAPPDATA whose basename starts with `spatial-` is kept (line 57). `launchEnv`, lines 65–73, copies the environment and sets the child's LOCALAPPDATA to that folder (line 70). `attachOrLaunch` spawns `npx tauri dev` with `env: appEnv` (lines 238–241). The suite refuses an attach and requires `launched` (recover.mjs, lines 84–88).
- **The run printed it.** rs-37-recover.log shows "the launched app's store is `<temp>\spatial-recover-1btsO7` (kept)" twice, once for each launch. That line is printed only by `launchEnv`.
- **The app reads it.** `frontends/shell/src-tauri/src/lib.rs`, lines 526–527, builds the recorder from `default_root()`. `kernel/src/session_history.rs`, lines 262–263: `data_dir()` joined with `spatial-ide\sessions`. `kernel/src/permission/audit/log.rs`, lines 377–378, calls `spatial_engine::app_dirs::user_data_dir`. `engine/src/app_dirs.rs`, lines 108–109 and line 82, returns LOCALAPPDATA (absolute) on Windows.
- **The command lists from it.** `frontends/shell/src-tauri/src/commands.rs`, lines 298–311: `list_recoverable` calls `recorder.list_recoverable`. `kernel/src/recovery.rs`, line 558: `walk(&self.root, &held)`.
- **It is RUN-1's folder.** RUN-1's own check (recover.mjs, lines 157–160) found exactly one folder, `unsaved-8895…`, under STORE_ROOT and read two steps from it. That folder's `history.jsonl` was last modified at 10:32:45.93 +0100 (09:32:45Z, during RUN-1), so nothing wrote it later.

The human's own store is not in play.

## 2. The cause, as one of three

**Product (most probable, not proven by reading).** The lines that show the mechanism, all at 2b18cdad:
- **The page asks twice in the dev build.** `frontends/shell/src/bootstrap.tsx`, line 26, renders `<React.StrictMode>`. React 18.3.1 (`frontends/shell/package.json`, line 66) runs mount effects twice in a development build, and `tauri dev` serves Vite's development build (`src-tauri/tauri.conf.json`, lines 7–8).
- **The later reply is the one that counts.** `frontends/shell/src/project/RecoveryOffer.tsx`, lines 144–161: each run of the effect queues `listRecoverable(null)`, so two calls go out back to back. The first effect's cleanup sets its `current` to false, so only the second call's reply reaches `setListed` (line 150).
- **The calls run in parallel.** Both run on `spawn_blocking` (commands.rs, line 308).
- **One call's lock hides the record from the other.** `kernel/src/recovery.rs`, `probe`, lines 141–162: the record is taken with `file.try_lock()` (line 157), and `WouldBlock` becomes `Probe::Busy` (line 159). `walk` skips Busy with `continue` (line 374) and does not set `more`. The walk's lock is held until `drop(taken)` (line 578), after the dedupe. On Windows, a lock held through one handle refuses a lock through any other handle, including one in the same process (the module doc's H1, line 13).
- **The kernel has no way to tell its own lock apart.** `held_names` (line 525) covers this run's records and the names reserved by recover and discard, not a listing in flight. Nothing serializes two start listings.
- **The result.** If the two calls overlap and the first takes the lock, the second (counted) call gets `{records: [], more: false}`. Since the first call is sent first, an overlap favours this order. The page then renders nothing (RecoveryOffer.tsx, line 214) and writes no line, because a success writes none (lines 18 and 146).

That is exactly the observed result: no `.recovery-entry-text`, and no line in the second launch's log.

What reading cannot decide: whether the two calls overlapped in this run. Neither call leaves a trace in the session log, and the page's console recorder, which records each call's outcome, lives in page memory and was not kept.

**Not the suite. Not the set-up.** See section 3: the wait and the store are both right.

## 3. The named candidates

- **The page did not ask for the list at that start: OUT, by code.**
  - `App.tsx`, line 2337, renders `<RecoveryOffer projectDataset={null} …>` with no condition. `App()` (line 856) has no early return before its render at line 2304.
  - `layout/StudioLayout.tsx`, lines 381–383, always renders the `region.layers` slot. `hidden` does not unmount it, and the suite's selector matches hidden nodes.
  - The effect asks at mount (RecoveryOffer.tsx, lines 147–148).
  - The command is registered (src-tauri lib.rs, line 635). There is no app ACL manifest: `build.rs` is plain `tauri_build::build()`.
- **The list was asked and came back with no session: IN.** This is the product mechanism in section 2. No other way to an empty reply is open:
  - The one folder has the `unsaved-` + 32-hex shape (recovery.rs, `shape_of`).
  - Its history is 2638 bytes (not Gone), and it was not held by another process (section 3, the kill).
  - Any record that is probed and read becomes an entry: `judge` and `entry`, lines 250–319, give Found, NotFound or CannotBeOffered, and each of these shows `.recovery-entry-text`. Only `Say::Quiet` (line 305) returns none, and only at a project's open.
  - The dedupe has no `<hex>` folder to match, since RUN-1 found exactly one folder.
- **The list was refused and the page dropped the refusal (form, Amendment 24 item 4): OUT for a typed refusal; not excluded for an untyped failure.**
  - Since Amendment 31, a typed refusal writes `recover-list-refused` (RecoveryOffer.tsx, line 154, through `logSessionEvent` into the session log). The second launch's log (4 lines) holds no such line. Note that this line does not contain "recovery-". I counted "recover" in each log, and the only hit is the policy line.
  - Both typed refusals on this path are therefore excluded: "no per-user data directory" (commands.rs, lines 302–305) and the unreadable store (recovery.rs, lines 365 and 562–563).
  - Whether the log should hold the line: yes, for a typed refusal. For an untyped failure, no. ADV-2026-11-28-15 item 1 (i), verbatim: "A failure that is not a typed refusal stays as it is now." `client.ts`, lines 68–73, rethrows a non-SkpError, and RecoveryOffer.tsx, line 152, returns on it without a line.
  - I found no trigger for an untyped failure:
    - the request shape matches `ListRecoverableRequest` (`protocol/skp/src/v0/commands.rs`, lines 988–994, against `client.ts` line 196 and `SKP_VERSION` `skp/0.18` on both sides);
    - a panic is mapped to a typed error (commands.rs, `joined`);
    - the reply's shape matches `types.ts`, lines 486–498.
  - So this candidate is unlikely, but the logs cannot exclude it.
- **The session was read and is one the start does not offer: OUT.**
  - The header has `actions` 2, against `ACTIONS` 2 (`session_history.rs`, line 52), so it is not later-version. There is no `restored` mark, and two steps are kept.
  - `locations.json` names the header's dataset `spatial://dataset/ref/40eae474…`, so it is not locations-refused.
  - The fixture exists, because the suite checks it at recover.mjs line 233.
  - Even a record that cannot be offered would show an entry. None of item 76's bullets applies; the only one about a start, the 64 bound, does not apply to one record.
- **The kill at RUN-1's end left something that hides the session: OUT.**
  - After the kill, RUN-1 read `history.jsonl` successfully (recover.mjs, lines 160 and 96–111). By H1 a held lock would have refused that read, so no handle held the lock then.
  - The file is intact: 3 lines, 2638 bytes, ending in a newline. Its mtime is RUN-1's, and its `locations.json` is 214 bytes and parses.
  - The scratch root holds only `npm-cache` and `spatial-ide`.
- **The suite's wait began or ended at the wrong moment: OUT.**
  - `readOffer` (recover.mjs, lines 167–173) polls `.recovery-offer .recovery-entry-text` for 30 s, after `waitForMountReady` (lines 63–68, 89). These are the component's own class names (RecoveryOffer.tsx, lines 219 and 224).
  - Once set, `listed` is changed only by Recover or Discard (line 171), so an entry cannot appear and then go before the poll.
  - The timing fits a full wait after mount. The second log starts at 1796117575324 and the page's self-check is at …575964. RECOVER failed at 40830 ms, and the results file is stamped 1796117608204, so the poll ran from about …578.2 to …608.2.

## 4. Other findings

- **The kernel's sentence is untrue in this case.** `recovery.rs`, line 13 ("A record whose lock is held is another run's"), and `protocol/skp/SKP-V0.md`, line 1555 ("a record whose history another run holds locked (never read, listed or counted)"), are untrue when the lock is this run's own concurrent listing. The reply's `more` is then false although a record was left out.
- **No test covers two concurrent listings.** There is no kernel test of two concurrent `list_recoverable(None)` calls on one recorder (`kernel/tests/recovery.rs`). The shell's `RecoveryOffer.test.tsx` renders without StrictMode (lines 104 and 207), so it never meets the double ask.
- **A typed refusal is logged twice in the dev build.** RecoveryOffer.tsx, lines 151–155: the rejection branch does not check `current`. Under StrictMode, one refused start therefore writes `recover-list-refused` twice in the dev build. Amendment 31's row says "once".
- **Shipped build, by reading.** A production React build runs the effect once, so ordinary use of the shipped app does not reach this race by this path. The e2e builds do reach it. That is a dev-build condition, and per §31 it is to be named in the source comment, not a block on a sentence.
- **The suite's fixture comes from the main checkout.** recover.mjs, line 29, points at `C:\dev\spatial-ide\target\fixtures\…`, the main checkout's fixtures, not the worktree's. It is not the cause, since RUN-1 passed.
- **npm's cache follows the redirect.** The redirected LOCALAPPDATA also moves npm's cache into the scratch folder (`npm-cache`). This is harmless.

## 5. The one run, to the advisor before it runs

One launch of this head's dev app through `lib.mjs`, with LOCALAPPDATA set to the kept folder `<temp>\spatial-recover-1btsO7`. The launcher keeps it, by line 57. Listing removes nothing. After mount, read three things:
- (a) whether `.recovery-entry-text` appears within 30 s;
- (b) the console panel's `list_recoverable` rows (class A, `console/surfaceRegistry.ts` line 94): how many there are, and the outcome of each;
- (c) the reply of one more `list_recoverable` with `dataset` null, sent alone through the page's invoke after (a) and (b).

What each outcome means:
- **Two rows, both ok; no entry; (c) returns the record:** the race, so the product.
- **Two rows, both ok; an entry; (c) returns it:** the double ask is confirmed, but this trial did not hit the race. The mechanism stands, and the original red stays unattributed.
- **A row with outcome "threw":** the untyped failure the page drops, so the product, by Amendment 24 item 4's path.
- **One row only:** the page asked once, so the race is out. The cause lies elsewhere, and this report's reading is wrong.
- **(c) empty, or refused:** the kernel does not offer this record when asked alone. That is a deterministic product fault, not the race.

Alternatively, the correction's own red test proves the kernel half without the app. A kernel test that holds the history's lock through a second handle in one process, then calls `list_recoverable(None)`, must show the empty reply.

## 6. Where a correction would go (none written)

- **Kernel:** `kernel/src/recovery.rs`, `list_recoverable` (line 536) and `walk` (line 358; Busy at line 374). One run's start listings must not read each other's lock as another run's, for example by serializing start listings within one `StepRecorder`, outside the state lock (line 18's rule). Add a concurrent-listing test in `kernel/tests/recovery.rs`.
- **Words:** `kernel/src/recovery.rs`, line 13, and `protocol/skp/SKP-V0.md` §13 (line 1555).
- **Shell:** `frontends/shell/src/project/RecoveryOffer.tsx`, lines 144–161: make the mount listing idempotent under StrictMode, and stop the double log. Add a StrictMode case to `RecoveryOffer.test.tsx`.
- **Record:** a class 9 amendment on the form before any code of it. Under the human's message of 2026-11-22, item 1, this red is a finding with an investigation node in the ledger. Lengthening the 30 s wait or adding a retry is barred there and would not address the cause.
- **Suite:** no change is indicated by reading.

## Files read

- At 2b18cdad, under `D:/wt/recov`:
  - `frontends/shell/e2e/recover.mjs` (whole) and `frontends/shell/e2e/lib.mjs` (lines 28–280 in part)
  - `frontends/shell/src/project/RecoveryOffer.tsx` (whole), `src/App.tsx` (lines 2300–2345 and a grep), `src/bootstrap.tsx` (lines 1–40), `src/skp/client.ts` (lines 1–80), `src/diagnostics/log.ts` (lines 20–31), `src/layout/StudioLayout.tsx` (lines 360–395), and greps of `src/skp/types.ts`
  - `frontends/shell/src-tauri/src/commands.rs` (lines 1–40 and 270–330), `src-tauri/src/lib.rs` (lines 505–560 and 625–650), `src-tauri/build.rs`, `src-tauri/capabilities/default.json`, and greps of `tauri.conf.json` and `package.json`
  - `kernel/src/recovery.rs` (lines 1–620), `kernel/src/session_history.rs` (lines 262–287 and greps), `kernel/src/permission/audit/log.rs` (lines 374–380), `engine/src/app_dirs.rs` (lines 60–116), `protocol/skp/src/v0/commands.rs` (lines 988–1046), and `protocol/skp/SKP-V0.md` (lines 1555–1560)
- At f3c7ed02: the form's §2.10, §4 row E-RECOVER and Amendment 24, plus a heading grep; the ADV-2026-11-28-15 directive (whole); the 2026-11-22 directive (lines 1–30).
- Evidence: rs-37-recover.log, both session logs, rs-37-out-tauri.e2e.conf.json, both listings, the results json, rs-37-hold.txt, rs-37-rc.txt and rs-37-stopped.txt.
- The store: a listing of names under `<temp>\spatial-recover-1btsO7`; `history.jsonl` and `locations.json` (read, stat, wc).

## Commands run

- `git rev-parse` and `git status --porcelain`
- `git show f3c7ed02…:<path>` with `grep` and `sed -n`
- `git grep`, `sed -n`, `cat -n`, `grep`, `wc`, `ls -la`, `stat`, `diff` and `cut`

Nothing was written. No build, no app and no script was run.
