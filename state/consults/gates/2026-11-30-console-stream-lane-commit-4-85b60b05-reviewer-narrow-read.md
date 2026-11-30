*Filed by the custodian: the hand-back of the reviewer's narrow read of PR 359's commit 4 at 85b60b05e54e1f4f0923a26833b1c00cfabfb41c against rule W with step 6, with the security posture's sentence (ADV-2026-11-29-29), read in C:/dev/wt/console67 and at main 85a9e44af5df3ef426eeafd1c46c47a6a5340a32 in the read checkout D:/wt/read-1129af. It is no gate verdict and takes no gate-log row. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-30T00:09:10Z and received at 2026-11-30T00:18:36Z (date -u). By the facts script, its records run from 2026-11-30T00:08:56Z to 2026-11-30T00:16:35Z, 90 on claude-opus-5-5; its calls: Bash 82, Read 18, SubagentHandback 1; 41 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 25703 bytes, sha256 0edec25e0327b6d00d7e8b11ec0a08237938fac47ab427032c077e9616662fa5. Its words are the reviewer's.*

---

NARROW READ: PR 359 commit 4 at 85b60b05: holds; H FIGURE FRACTION agree; K1 K2 byte-equal; K3 meets its list; posture (a) changes nothing, (b) changes nothing, (c) changes nothing; the Console as docs/09's log no; findings 2 — cut/console-stream-lane @ 85b60b05e54e1f4f0923a26833b1c00cfabfb41c

**Verdict:** commit 4 holds against rule W with step 6. I found no Correctness, Evidence or Architecture finding. There are two Documentation findings (D1, D2). Both must be fixed before the merge, neither blocks, and neither changes code.

## Preconditions (all as given)
- HEAD is 85b60b05e54e1f4f0923a26833b1c00cfabfb41c, HEAD^ is edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a, and `git status --porcelain` is empty in C:/dev/wt/console67.
- The JSON is 21325 bytes, sha256 44515e9953a89cd6ffcba7b6f5384f972c760ec5dd00a336a23606f82fbf94d6.
- The read checkout D:/wt/read-1129af is at 85a9e44af5df3ef426eeafd1c46c47a6a5340a32.
- I ran only git reads, sha256sum, wc and `node -e`. I wrote no file and made no git write.

## Part 1 — commit 4 against rule W with step 6

### 1. The commit
`git show --numstat 85b60b05`, verbatim: `3	3	KNOWN-LIMITATIONS.md`

`git diff edb4e096 85b60b05` has one hunk (`@@ -522,9 +522,9 @@`):
- It removes and adds lines 525–527 only: item 67's bold line, its paragraph and its comment.
- Item 66's paragraph and comment, and item 68's line and comment, stand in it as unchanged context.
- Nothing else changes.

Lines 525–527 at 85b60b05 are 5900 bytes. Their sha256 by `git show 85b60b05:KNOWN-LIMITATIONS.md | sed -n '525,527p' | sha256sum` is 72c06736c4c7a49caea88117e4605fee3dd499ada7ae6ee97f5c9c6799c2ae61.

Item 67 whole at 85b60b05, byte-copied from the diff's added lines (the leading `+` removed), verbatim:

````text
67. **The Console keeps its newest 128 data requests, cancels and session-log lines apart from its newest 128 other entries, so of a load's traffic it shows only the newest 128 entries, less than half of the larger of the two loads given below.**
    The Console keeps two kinds of entry apart. Data requests (the viewport_query rows), cancels (the cancel rows) and the app's lines to the session log (the binding_log_session_event rows) are one kind; every other entry is the other kind. It keeps the newest 128 of each kind. When a kind is full, each new entry of that kind drops that kind's oldest one, and the Console's label shows how many entries were dropped and how many of them were of each kind. When the first data load of a view completes (after an open, an Apply or a Clear, for example), the map asks for tiles of that view. Each tile is asked for in a request of its own, and each request is an entry of the first kind. When a tile's load ends, other than by a cancel the app makes (after your Cancel, for example), the app writes a line to the session log, and that write is an entry of the first kind too. Panning and zooming ask for tiles in the same way. One load of a view can add more than two hundred entries of the first kind. In the app-window tests one first look of a file of 2,000 features, with the page the app draws in set by the test to 1024 by 640 pixels, added at least 264 entries of the first kind; with the page set to 1280 by 800, the content area the app's window asks for when it opens, at 100% display scaling, at least 224. Keeping the two kinds apart costs this: of a load's traffic the Console keeps only the newest 128 entries, where one list of 256 shared by both kinds could keep 256, so it shows less than half of the larger of those two loads, and a load can drop the data requests, cancels and log lines before it, the request that an Apply or a Clear sent among them. A load drops none of the other entries: the steps you recorded and your other actions stay until 128 newer entries of their own kind are recorded. Only the entry leaves the Console: the request was already sent, and a recorded step stays in the session's history. A group of entries you have opened closes again when its first entry is dropped. When the entries that separate two runs of the same entry are dropped and both runs are still kept, the two runs show as one group, which is closed unless the earlier run was a group you had opened.
    <!-- The advisor's wording under the human's delegation of 2026-11-13 (state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md, items 2 and 3), not the human's words, ruled in ADV-2026-11-19-06 (item 5) and corrected in ADV-2026-11-19-08 (item 6); the cancel clause is ADV-2026-11-19-16 (item 2); the words are ADV-2026-11-22-17 (item 4), with two rings of 128 from the start and the sentence on what that costs from ADV-2026-11-22-22 (items 2 and 5); the advisor's ruling on these words is ADV-2026-11-22-30, and ADV-2026-11-29-26 replaced the two phrases that say which load the fraction is said of; the number is the next after item 66. Found at step S9 of open-first-look-fills-fit-view (Amendment 4 of governance/forms/frontends/OPEN-FIRST-LOOK-FILLS-FIT-VIEW-PREREGISTRATION.md). Where the code does each clause, by symbol: MAX_CONSOLE_ENTRIES, push, droppedCount and entries in frontends/shell/src/console/recorder.ts (the 128 of each kind, the oldest entry of a kind dropped, each drop counted, the two rings merged by seq); isStreamLaneName in frontends/shell/src/console/surfaceRegistry.ts and the three lane: "stream" marks it reads, on the viewport_query, cancel and binding_log_session_event rows (which entries are of the first kind); consoleLabelText in frontends/shell/src/console/consoleViewModel.ts, called by ConsolePanel in ConsolePanel.tsx (the label's two drop counts); ConsoleGroupRow in ConsolePanel.tsx, keyed by its first entry's seq (the group key; a group closes when its first entry is dropped, and two runs join when the entries between them are dropped); consoleRecorder.record in frontends/shell/src/skp/client.ts (every request is an entry); the viewportQuery call in frontends/shell/src/streaming/tileViewportStreamManager.ts (one request for each tile it mints; a tile already held, cut from the plan or dropped from the queue gets none); logSessionEvent in frontends/shell/src/diagnostics/log.ts, called with candidate-tile-terminal in the tile manager's onTerminal callback in frontends/shell/src/residency/candidateArmSession.ts (one line for each tile terminal, which the manager does not report for a cancel of its own), an entry through recordNamed in recorder.ts; the plan at the first look's Completed terminal, as item 64's comment names it. The figure of what one first look adds is from MEASURE', the report state/consults/gates/2026-11-29-console-stream-lane-measure-prime-at-edb4e096-tester-report.md, run at commit edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a (its JSON sha256 44515e9953a89cd6ffcba7b6f5384f972c760ec5dd00a336a23606f82fbf94d6). The figure 110 is the count of tile terminals after each first look in the S9 session logs of command-bar.mjs and project.mjs on filter-zoned.parquet, as the architect's diagnosis counts them (state/consults/2026-11-19-open-first-look-fills-fit-view-s9-failures-diagnosis-and-amendment-4-architect-draft.md); it is not a bound. Each of those terminals is one session-log write and follows one request, so the entries were at least 220: that is the advisor's reading of the code at e374eb711caaeae4dd898e8ddb49a35d4d80c619, not a count from a run. ADV-2026-11-19-06's text said 110 requests and little more than two loads; the architect's gate findings A1 and A2 and the advisor's own reading corrected it. Not examined: how many entries a cancelled tile request adds. -->
````

Each line's sha256, with its LF:

| Line | sha256 |
|---|---|
| 525 | e86d54dc9e1ebb6ac5548f31a475a2b5027b32e1d7628b855e8914d41d009884 |
| 526 | ea744e47ac9a9f36949d42ef59f2aab4b73754b35afb82cf4c91cd13363cf428 |
| 527 | 78f94b6759afaade84a741053805c94a335cd9fc42788ab55cc22a81b20e1d9e |

### 2. The values, recomputed with `node -e` from the JSON
I recomputed stream-added and other-added from the P0 and P1 labels themselves, from P0 to P1 (Amendment 1's New for The split). Every run's recorded `streamAdded` and `otherAdded` equals what I computed.
- **The runs.** All 24 are settled with S > 0 at B and at P0, and in every label D = S + O.
- **Stops.** `stopped` and `stoppedRun` are null.
- **Step 4 of the reading after P1 holds for every run:**
  - at most one `close_dataset`;
  - no other name except toggles;
  - toggles ≤ a − a₁;
  - the count of names equals a;
  - a₁ equals other-added.
- **P0 over B** is 2 or 3 in every run.

Rule W, steps 1 to 6:
- **Step 1.**
  - Y = 264, at `filter-zoned.parquet`, 1024x640, run 2. No other run ties it.
  - X = 224, at 1280x800, from `filter-zoned.parquet` runs 1 and 3. The largest `100k-happy-path.parquet` run at 1280x800 is 88.
- **Step 2,** as Amendment 1 replaces it. No run stopped under S7. Other-added (0 in 9 runs, 1 in 15) enters neither Y nor X.
- **Step 3.** The largest whole hundred below 264 is 200, so ⟨H⟩ is "two hundred". Y ≥ 100, so Amendment 2's second form (Old "can add up to ⟨Y⟩…", New "can add ⟨Y⟩ or more…") is not reached.
- **Step 4,** with Amendment 3's two phrases.
  - The dataset is 2,000 features: `frontends/shell/MANUAL-WALKTHROUGH.md:240` at 85b60b05 says "2,000 features" for filter-zoned.
  - ⟨FIGURE⟩ filled: `In the app-window tests one first look of a file of 2,000 features, with the page the app draws in set by the test to 1024 by 640 pixels, added at least 264 entries of the first kind; with the page set to 1280 by 800, the content area the app's window asks for when it opens, at 100% display scaling, at least 224.`
  - The 1280 by 800 clause agrees with `frontends/shell/src-tauri/tauri.conf.json:17-18` at 85b60b05 (width 1280, height 800).
- **Step 5.** r = 128/264 = 0.4848…, inside 0.33 < r < 0.5, so ⟨FRACTION⟩ is "less than half of". r < 1, so "only" stays.
- **Step 6.** Y (264) > X (224), so both replacements of Amendment 16 item 4 apply. "less than half of" is said of the load that gave Y.

Against item 67, byte for byte:
- "two hundred" stands in "more than two hundred entries of the first kind".
- ⟨FIGURE⟩ stands whole in the paragraph.
- "less than half of" stands in the bold line and in the cost sentence.
- "only" stands in both: "it shows only the newest 128 entries" and "keeps only the newest 128 entries".
- These are the values Amendment 16 item 6 and ADV-2026-11-29-26 item 5 expect.

### 3. K1 and K2, built from §2.4's filed lines
I took §2.4's lines 199 and 208 at main 85a9e44a and stripped each line's `> "` and closing `"`. Every Old/New pair in Amendments 1 to 16 was scanned by script against K1, K2, rule W's steps 1 to 5 and §6's One run.

Pairs in force on K1, K2 or rule W, each applied:
- **Amendment 1 item 2 (c), K2's last sentence.** The Old stands once in K2. The New stands once in item 67's paragraph.
- **Amendment 16 item 4, K1.** Old "⟨FRACTION⟩ one load of the size given below." stands once in K1. New, filled, "less than half of the larger of the two loads given below." stands once in item 67's bold line.
- **Amendment 16 item 4, K2.** Old "so it shows ⟨FRACTION⟩ one load of that size," stands once in K2. New, filled, "so it shows less than half of the larger of those two loads," stands once in item 67's paragraph.
- **Amendment 3, rule W step 4's two phrases.** Each Old stands once in step 4 (line 432), and each New stands in item 67's paragraph.
- **Amendment 2, rule W step 3's second form.** The Old stands once in step 3. It is not reached, because Y ≥ 100.
- **Amendment 1 item 2 (a).** Rule W step 2 and The split were applied in Part 1.2. The Warm-up, MEASURE's opening, §1, P5, Falsification and S7 bear on no word.
- **Amendment 9 items 2 to 5.** One run's steps 3 and 4, P0's wait, the JSON record and S7 were applied in reading B and P0. They bear on no word.

Each Old above stands twice in the whole form: once as filed, and once in its own amendment's fence. It stands once in the text I start from.

No other Old pair in Amendments 1 to 16 hits K1, K2 or rule W. Every other pair targets other text: C1, E1 and D1–D7 of Amendment 1; D1–D4 and D6 of Amendment 2; R2's cite; T1–T4.

With the placeholders filled, and no ⟨ left in either text:
- K1 equals line 525 byte for byte: **byte-equal**.
- Four spaces followed by K2 equals line 526 byte for byte: **byte-equal**.

### 4. The cost sentence and the cancel clause
- **The cost sentence** stands in line 526, after ⟨FIGURE⟩: "Keeping the two kinds apart costs this: … the request that an Apply or a Clear sent among them." It is whole, with the two replacements applied, and is part of the byte-equal K2.
- **The cancel clause** stands in line 526's sixth sentence. It is whole with its brackets: "other than by a cancel the app makes (after your Cancel, for example)".

### 5. K3 against §2.4's list
- **Provenance.** Each id named:
  - ADV-2026-11-19-06 item 5;
  - ADV-2026-11-19-08 item 6;
  - ADV-2026-11-19-16 item 2, the cancel clause;
  - ADV-2026-11-22-17 item 4;
  - ADV-2026-11-22-22 items 2 and 5, the cost sentence;
  - the ruling on these words by id, ADV-2026-11-22-30.

  Yes, all.
- **Symbols, present at 85b60b05 by `git grep`:**
  - `MAX_CONSOLE_ENTRIES` (recorder.ts:180), `push` (:339), `droppedCount` (:353), `entries` (:363);
  - `isStreamLaneName` (surfaceRegistry.ts:445), and the three `lane: "stream"` marks (:88 viewport_query, :89 cancel, :119 binding_log_session_event);
  - `consoleLabelText` (consoleViewModel.ts:67, called at ConsolePanel.tsx:69);
  - `ConsoleGroupRow` (ConsolePanel.tsx:107), keyed `key={group.entries[0]!.seq}` (:97);
  - `ConsolePanel` (ConsolePanel.tsx:40);
  - `consoleRecorder.record` (skp/client.ts:59);
  - `viewportQuery` (tileViewportStreamManager.ts:955);
  - `logSessionEvent` (diagnostics/log.ts:20);
  - `candidate-tile-terminal` (candidateArmSession.ts:1026);
  - `recordNamed` (recorder.ts:436-438, called at log.ts:21).

  All are present.
- **⟨FIGURE⟩'s source.** The report path and the commit edb4e0962972c5b4ffbbf89d23c4c0b09ad08d5a are named. The report is tracked on main.
- **History.** The 110-tile history and "Not examined: how many entries a cancelled tile request adds." are kept, the latter as the comment's last sentence.
- **ADV-2026-11-29-26** is named beside ADV-2026-11-22-30, for the two phrases (Amendment 16 item 6).
- **Against the draft.** Line 527 equals line 9 of `state/consults/2026-11-29-console-stream-lane-k3-comment-line-worker-draft.md` byte for byte (3437 bytes each).
- **One requirement outside §2.4's list is not met** (see D1): ADV-2026-11-22-45 item 4's last sentence asks item 67's comment to name the case that the device pixel ratio of the override is not recorded.

## Part 2 — the security posture sentence

### 6. The piece at 85b60b05
- The merge base with main 85a9e44a is 3aa8932786ed320f829c1bdd624b3957fcc87914.
- `git diff 3aa89327 85b60b05` covers 14 files, +731/−136. It is 109964 bytes, sha256 48898a6cb07db5167b968797e333f056524ebe18e7be18875e1e5da0e3bbb0b5.
- It is the addendum's diff plus commit 4. `git diff 3aa89327 edb4e096` is 91391 bytes, sha256 210bf295…bbddc, which equals the addendum's.
- The files are `KNOWN-LIMITATIONS.md`; `frontends/shell/e2e/{README.md,command-bar.mjs,console.mjs,reopen.mjs}`; and `frontends/shell/src/console/{ConsolePanel.tsx, collapsedCountSync(.test).ts, consoleViewModel(.test).ts, recorder(.test).ts, surfaceRegistry(.test).ts}`.

**(a) What docs/09 covers, read whole: changes nothing.**
- **What docs/09 covers:**
  - the posture (:5);
  - grants (:9-21);
  - prompt injection, plugin escape, credential leakage with log redaction, and irreversible actions (:25-28);
  - loopback sockets, token and Origin (:32-43);
  - predicate admission (:47-53);
  - telemetry (:57-59);
  - audit-log retention "To be specified" (:63).
- **What the piece changes:** only which in-memory ring holds a Console entry, the bound of 128 per ring (recorder.ts:180, :339-348), and the label's counts (consoleViewModel.ts:67).
- **What it leaves alone:**
  - No capture site is in the diff (skp/client.ts and diagnostics/log.ts are absent).
  - The session log and its redaction (`binding_log_session_event`, commands.rs:258-271, `append_redacted`) are untouched. Its row gains only `lane: "stream"` (surfaceRegistry.ts:119).
  - The product diff adds no invoke, fetch, WebSocket, storage, file write, token or origin code. I grepped the added lines of `frontends/shell/src` for these and found no match.
  - The recorder header's "not a durable log: no persistence, no export" (recorder.ts:18-20) is unchanged context.
- **Commit 4** is words of a limitation. It states nothing about logs, redaction or what leaves the machine beyond the pre-existing clauses.
- This rests on item 7's answer.

**(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.**
- No path under `protocol/`, `kernel/`, `engine/`, `frontends/shell/src-tauri/` or `docs/` is in the diff. `git diff --name-only … | grep` exited 1.
- No streaming, data-plane client, ticket, token or origin code is changed.
- The new `lane` mark is read only by `isStreamLaneName` (surfaceRegistry.ts:445-448). Its one product caller is the recorder's ring choice (recorder.ts:321, :323). No `.lane` read exists outside `console/` except in tests.

**(c) What the page may call: changes nothing.**
- `frontends/shell/src-tauri/` and `capabilities/` are not in the diff, so the capability file and the `generate_handler!` list are those of the merge base.
- The diff adds no `invoke`.
- The registry rows are display classification. `lane` gates no call.

### 7. Is the Console the log that docs/09's Posture sentence asks for? No.
**Reasons:**
- **docs/09 itself.** docs/09:5 asks that every action be "attributable and logged". docs/09:63 leaves "Audit-log retention" to be specified, and docs/09 never names the Console.
- **ADR-027, the ADR that decides the Console (Accepted 2026-09-02).**
  - Decision 5 (:46-47) says the console performs no persistence, no export and no telemetry.
  - Its Consequences (:69-70) call what it shows local display that is never written and never collected, and cite docs/09.
  - Its Related list names ADR-006 as why persistence and export are out (:9-10), docs/09's Telemetry section (:12), and docs/13 as why recording is not the artifact (:12-13).
- **The documents ADR-027 names.**
  - docs/03:13 gives the console's payoffs as teaching, notebook recording and the AI flywheel, not audit.
  - docs/13:5 says recording alone cannot give a reproducible record.
  - ADR-006:17 assigns "Audit log" to external side effects as its own machinery.
- **The recorder's own header** (recorder.ts:4-5, :18-20 at 85b60b05) calls it a bounded in-memory log and a session's working set, not a durable log, with no persistence and no export. It imports only `./surfaceRegistry` (:38) and has no invoke.
- **Where the product keeps lasting records of an action:**
  - Filter, scope and style steps go to the kernel's command and event log, and exports go to the audit log linked from the step (ADR-036 §7, :181-185).
  - The lineage file is written at each Save project (ADR-036 §8).
  - The session history is stored on the machine (ADR-036 §9; `kernel/src/session_history.rs`).
  - Publish has a two-phase, append-only, per-user audit log (ADR-017:977; `publish.rs` opens an `AuditLog`).
  - Failures go to the host-side session log that outlives the session, redacted (log.ts:9-12; commands.rs:258-271).
  - None of these is in the piece's diff.
- **The Console was never a complete log.** It has evicted with a count since its first ring of 256, and it ends with the session.

**What would refute this answer:**
1. An accepted ADR, a docs/ text or a ruling of the human that names the Console or its recorder as the record docs/09:5's "logged" is met by. I found none. A grep of docs/ for "attributable" and "audit" finds only docs/09 and the class-3 audit log of ADR-006, ADR-017 and ADR-024.
2. Code by which a Console entry is written, sent or read by a lasting record. Such code would also contradict ADR-027 decision 5.
3. The human reading docs/09:5 as covering the in-memory display. Then (a) would read "changes": other-kind retention goes from a shared 256 to 128 of its own kind, fewer when there is no stream traffic and more under load.

**A note for the advisor's digest, not a finding of this piece.** Class-C gui-actions, such as the Console's own toggles and view-state, appear in no lasting record I found; the Console's in-memory display is the only place they show. If docs/09:5 is read literally, that is a gap the piece neither made nor widened as a lasting record. It is for the human, beside docs/09:63's open retention item.

## Findings
I found no Correctness, Evidence or Architecture finding.

**D1 — Documentation, must fix before the merge. A comment line only; no code change.**
- **The defect.** ADV-2026-11-22-45 item 4 (its last sentence) asks item 67's comment to name what the part-2 gate report names for the source comment:
  - The gate report's line 105 names it: the override's device pixel ratio is not recorded.
  - Amendment 3 records that only as "Rule W's item also says".
  - Line 527 at 85b60b05 does not say it, and it is not on §2.4's K3 list.
- **The fact still holds at this JSON.** Its per-run keys are dataset, window, n, settled, streamAdded, otherAdded, p0Readings, p0Ms, a1, a, L, names, b, p0, p1 and final. No key or value mentions ratio, scale or dpr, and console.mjs reads no devicePixelRatio.
- **Whose words.** The comment line is the worker's (K3), not the human's or the advisor's, so the worker applies the words with no re-gate and the PR body lists them (AUTONOMY §31).
- **Old** (stands once in KNOWN-LIMITATIONS.md at 85b60b05):
  `(its JSON sha256 44515e9953a89cd6ffcba7b6f5384f972c760ec5dd00a336a23606f82fbf94d6). The figure 110`
- **New:**
  `(its JSON sha256 44515e9953a89cd6ffcba7b6f5384f972c760ec5dd00a336a23606f82fbf94d6). The page sizes are set by measureRun in frontends/shell/e2e/console.mjs (page.setViewportSize), and 1280 by 800 is the window's width and height in frontends/shell/src-tauri/tauri.conf.json; the device pixel ratio of that override is not recorded (ADV-2026-11-22-45 item 4). The figure 110`
- **Clause check:**
  - `measureRun` calls `page.setViewportSize({ width: w, height: h })` at console.mjs:969 at 85b60b05.
  - tauri.conf.json:17-18 gives width 1280 and height 800.
  - The JSON's keys hold no pixel ratio, and console.mjs has no devicePixelRatio or deviceScaleFactor read; its only metrics call is `Emulation.clearDeviceMetricsOverride` (:1035).
  - The ruling's item 4 asks the comment to name this.
- After the change, Amendment 17's "K3 is the draft's line, byte for byte" becomes a historical pin of 85b60b05.

**D2 — Documentation, the record; no code change.**
- **The defect.** Main's form, Amendment 17 item 2, first sub-bullet, says K1 and K2 are taken from §5's lines. They are §2.4's lines 199 and 208. The commit message of 85b60b05 has it right.
- **The fix.** The form is append-only, so the correction is carried by an appended amendment row, not by an edit in place.
- **Old** (stands once in governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md at 85a9e44a): `K1 and K2 are taken from §5's lines as filed.`
- **New:** `K1 and K2 are taken from §2.4's lines as filed.`

No clause of a ruled text is found wrong. ADV-2026-11-29-26's step 6 and its two replacements match Amendment 16 items 3 and 4 byte for byte, as filed.

## Files read
- C:/dev/wt/console67 at 85b60b05, by git only:
  - KNOWN-LIMITATIONS.md
  - frontends/shell/src/console/recorder.ts
  - frontends/shell/src/console/surfaceRegistry.ts
  - frontends/shell/src/console/ConsolePanel.tsx
  - frontends/shell/src/console/consoleViewModel.ts
  - frontends/shell/src/diagnostics/log.ts
  - frontends/shell/src-tauri/src/commands.rs
  - frontends/shell/src-tauri/tauri.conf.json
  - frontends/shell/e2e/console.mjs
- D:/wt-data/console67/ms3-1129/ms-05-out-console-measure-1795984258648.json
- D:/wt/read-1129af/governance/forms/frontends/CONSOLE-STREAM-LANE-PREREGISTRATION.md
- D:/wt/read-1129af/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-26-pr-359-rule-w-gets-a-step-6-the-fraction-stays-from-y-and-k1-and-k2-name-the-load-it-is-said-of.md
- D:/wt/read-1129af/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-29-pr-359-the-reviewer-says-the-posture-sentence-at-85b60b05-and-answers-the-addendums-other-reading.md
- D:/wt/read-1129af/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-every-build-gate-says-the-security-posture-sentence-addenda-for-pieces-gated-before-pr-367-waits.md
- D:/wt/read-1129af/state/directives/ — the ADV-2026-11-22-45 ruling, items 1 to 8
- D:/wt/read-1129af/state/consults/gates/2026-11-29-security-posture-addendum-pr-359-at-edb4e096-architect.md
- D:/wt/read-1129af/state/consults/gates/2026-11-29-console-stream-lane-measure-prime-at-edb4e096-reviewer-recompute.md (its lines 5 and 67-105)
- D:/wt/read-1129af/state/consults/2026-11-29-console-stream-lane-k3-comment-line-worker-draft.md
- D:/wt/read-1129af/docs/09_Security_and_Privacy.md, whole
- D:/wt/read-1129af/docs/adr/ADR-027-action-console-and-display-truth.md, whole
- D:/wt/read-1129af/docs/adr/ADR-006-lineage-undo-side-effects.md (:1-30)
- D:/wt/read-1129af/docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md (§7 to §10)
- D:/wt/read-1129af/docs/03_UX.md (:11-13) and docs/13_Workflow_IR_and_Notebooks.md (:5)
