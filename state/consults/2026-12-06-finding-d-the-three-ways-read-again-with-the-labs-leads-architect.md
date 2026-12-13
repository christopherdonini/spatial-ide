*The architect's consult on Finding D's three ways, read again with the human's lab leads (ADV-2026-12-06-34 item 6): it RECOMMENDS the single retry, which narrows rule 4 of the human's brief, so the choice is the human's (ADV-2026-12-06-35 item 7). Its dispatch is noted at 2026-12-06T09:04:58Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T09:11:26Z (date -u, the hold note), with the harness's two-space indent removed (17641 bytes, sha256 05678ee1ddbe80a33a692bed6434fa655a711981fdbfbbd2528953fc4b0a98bf); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T09:04:53.469Z to 2026-12-06T09:10:03.575Z, the model claude-opus-5-5 only (42 records); tool_use items Read 38, Glob 2, Grep 18, SubagentHandback 1 as the script counts them over the records; the script lists no entry against the main checkout. No call refused. The lab facts it weighs are the human's words, cited as leads and not as gate evidence (ADV-2026-12-06-34 item 6). It is a consult, not a gate verdict.*

---

FINDING D, THE THREE WAYS: RECOMMENDS the single retry (lead-data's draft; the Platform consult's option C) — the lab's leads support it most directly, and its code path can be proven from the real shape, but it narrows rule 4 of the human's brief, so whether it is taken is the human's choice.

Read at main, D:/wt/read-1206g, detached at cbb0097511ef2ef14c088625546c077c6339e259, plus the three inputs in D:/wt-data/findd-arch-1206/. This is a consult and only reads; it is not a gate verdict. Text marked verbatim is byte-copied from a read. Everything else is paraphrase.

**Which three ways.** The inputs never list "three ways" in one place. My reading of them:
- (1) **the single retry**: lead-data's draft, and the consult's option C, which it names, verbatim, "Try the open once more";
- (2) **bringing the file back before arming**: the consult's option A, verbatim "Bring the file back before arming", and the way ADV-2026-12-06-09 item 2 says "our draft does not have";
- (3) **refusing as now with true words**: the consult's option D, verbatim "Refuse as now, with true words".

I set the consult's option B aside. The consult's own notes find that on this path B is A with a weaker rule, and B needs a ruling to change rules 1 and 4. If the advisor meant a different three, this is a point for the advisor.

## 1. The three ways

**The single retry (C).**
- What it does: today's body of `SkpHost::open_under` (kernel/src/skp.rs) becomes one attempt. The attempt arms the watch, runs `catalog.open_cancellable` (`Dataset::open_inner` does the footer read, the schema probe, the identity scan and the descriptor) and then admits.
- When an attempt is refused on a `WatchSignal::Change` recorded before admission, and the token is not cancelled, the whole attempt is discarded as today. The refused attempt's catalog entry is removed, and its watch is dropped, which cancels the read, joins the thread and closes the handle. A new attempt then runs with a new handle, latch and watch.
- Order: arm 1, read 1, record, admission check 1 refuses, watch 1 dropped, arm 2, read 2, admission check 2. There is no wait.
- What it changes of rule 4. Rule 4 says, verbatim: "the watcher is armed before the descriptor is read; any signal between arming and admission refuses the open." The retry narrows that last clause: a signal refuses only the attempt, and the open is refused only on a second `Change`. Case (e) reads, verbatim: "(e) Signal between arm and admission → open refused." It is narrowed the same way.
- It also has to be read against the watcher form's §7 row, verbatim "| Re-arms per open | 0 | — |", and its §8 item 6, verbatim "Automatic reload, an in-open re-arm, or a restored generation." The draft's Amendment 8 reads both as being about an admitted open.
- **This narrows the human's rule.** Whether it is taken is the human's (ADV-2026-12-06-09 items 2 and 7).

**Bringing the file back first (A).**
- What it does: before `self.arm.arm(...)` in `open_under`, if the file's attributes mark it online-only, the file is read to bring it local. Then the watch is armed and the engine opens the file as today. Nothing read in the bring-back is kept.
- Order: attribute check, bring-back read, then (by the leads, see §2) a wait until the file shows local, then arm, the engine's reads, and admission.
- What it changes of rule 4: nothing as written. Every read the engine keeps still follows the arm, and any signal between arming and admission still refuses.
- It still needs its own form:
  - it adds a step before the arming that the watcher form's §2b orders;
  - it adds an engine-side seam (the consult proposes a provided method on `SourceWatchArm`, or a read inside `windows_watch::arm`);
  - the wait the leads require must be read against the watcher form's §8 item 1, verbatim "Any polling or timer-driven check." Whether a bounded wait on the file's local mark falls under that item is a point for the advisor.

**Refusing as now with true words (D).**
- What it does: the kernel is unchanged. The order stays arm, read, admit, and there is no wait.
- Only the shell half lands: the two lines that are untrue at an open are withheld. The consult also proposes a "try again" line, which would be a new string (P6). The kernel's detail stays a marked placeholder.
- It changes nothing of rule 4.
- The first open of every online-only file is still refused, and the user's own second click is the retry.

## 2. Each way against the lab's leads

The two leads, in the human's words, verbatim:
- "each bring-back raised exactly one "modified" record on a watch with the product's three filters, 29 of 29 runs"
- "In 26 runs the record came before the read returned, in 3 runs 0.1 to 0.3 ms after. None came between 1 ms and 60 s after."
- "file brought back first, then the lab waited until the attributes showed it local, then armed, then read: no record in 3 of 3, during the read and for 60 s after. The read was pyarrow's, not the engine's."

**The retry (C).**
- What the leads support:
  - Under today's order the first open of an online-only file meets a record. That matches the sitting, and it means the retry would run on every first open of such a file, not rarely.
  - The retry depends on there being one record per bring-back, and the lead gives exactly one in 29 of 29. Watch 1 consumes that record: the watch thread stops after its first matching record (`watch_thread` returns after `sink(signal)`, engine/src/watch.rs). Watch 2 is a new directory handle whose first `ReadDirectoryChangesW` is pending before `arm` returns (`spawn_watch_thread`'s handshake, WATCHER-FIRST-READ's Change line). A record raised before that cannot reach it.
  - By code order, arm 2 comes after all of attempt 1's `open_inner` and its admission check. The lead's latest record (0.3 ms after the read returned) and its empty interval (1 ms to 60 s) therefore both fall on the right side for the retry, whatever the engine's timing.
- What the leads do not show:
  - That the engine's first read, DuckDB's `parquet_kv_metadata` in `read_kv_metadata` (engine/src/dataset.rs), brings the whole file local before it returns. Fact 5 was a footer-only read; the message does not say whose read it was, and the 400 KB size (AD2's size, by the consult) is not reported under fact 5.
  - A second attempt armed without first waiting for the local mark. The silent order of facts 7 and 8 included the wait.
  - Whether the record lands before attempt 1's admission check rather than after it. The engine's time from the footer read to the latch check is unmeasured, and no timing is claimed.
- What stays a gap: partial hydration by the engine's own read, a late record under sync load, and every case the lab did not run.

**Bringing the file back first (A).**
- What the leads support: a footer read brings the whole file local (fact 5), and the order read, wait until local, arm, read was silent in 3 of 3.
- What they do not show. The human says it plainly, verbatim: "Arming at the moment the read returns is not shown to be silent."
  - So A needs a wait. The lab does not give its mechanism, its bound, or why it works: that the local mark clears only after the platform has raised the record is not shown, and 3 runs is the whole base.
  - The wait must be bounded (ADR-010 rule 6) and cancellable (docs/01). The bring-back read itself cannot be cancelled, which is already KNOWN-LIMITATIONS item 75's fact.
- What stays a gap:
  - Fact 4, whether `canonicalize`, `metadata` and `GetShortPathNameW` start a download. A's attribute check rests on the O0 run's finding that `symlink_metadata` did not start one.
  - Every gap of C's list that concerns the read.
- A fails safe: a record after arming refuses the open as today.

**Refusing as now (D).**
- What the leads support: the refusal recurs on every first open (29 of 29). A user's second click comes long after the record, which the lead puts at no more than 0.3 ms after the read and never between 1 ms and 60 s. It arms on a file that is by then local, close to the silent order of facts 7 and 8.
- What they do not show: fact 7 alone (a local file armed, opened and closed again and again) was not run as its own fact. Without that, a "try again" line would claim more than the record shows.

**What the lab's limits leave open, for all three:**
- one machine, one OneDrive build, a personal account;
- pyarrow's read, not the engine's;
- 29 of 36 planned runs;
- idle against syncing not run as a pair;
- facts 4, 9 and 10 not measured, and the 150 MB rows of the two metadata reads missing;
- the product's grandparent `DIR_NAME` watch not mentioned.

The leads are not gate evidence (ADV-2026-12-06-34 item 6).

## 3. A second attempt made at once

**By the code, it cannot meet the record that refused the first attempt.**
- That record was delivered to watch 1. Watch 1's thread then returned, and `SourceWatch::drop` cancels the read, joins the thread and closes the handle before the retry arms.
- Watch 2 opens a new handle on the parent folder, filtered by, verbatim, `FILE_NOTIFY_CHANGE_FILE_NAME | FILE_NOTIFY_CHANGE_SIZE | FILE_NOTIFY_CHANGE_LAST_WRITE;`. It reports only changes made after its own first read is pending.

**It can still meet a record, in these orders:**
- (a) **Partial hydration.** The first attempt's reads leave part of the file online; the second attempt's reads fetch more and raise a new record before admission 2. The lead (fact 5) says this does not happen with a footer read, but not with DuckDB's read.
- (b) **The first attempt was refused by a record that was not the bring-back's** (another process). The bring-back's own record then lands after arm 2. The lead's "exactly one" record per bring-back makes this the only way the bring-back's record could arrive late.
- (c) **A late flush of the record** past attempt 1's admission check. This one does not reach the second attempt: attempt 1 is admitted with no retry, and the record ends the session just after the open. That is today's behaviour, and A and D share it. The lead (nothing between 1 ms and 60 s) bears against it but cannot exclude it under sync load.

**What the user is told, by the draft's §2a item 1 and the code on main**, when the second attempt meets a record:
- The second refusal is returned as it is: code `engine.source_changed`, the detail "[P6 placeholder] a notification arrived for this source before admission" (verbatim, `engine_error_of_pre_admission_signal`), and the engine's "changed while it was open" message (OP-2, the human's).
- For Open project, `AdmissionPanel`'s block also shows the owner line. That is string 15, whose new words ADV-2026-12-06-34 item 2 rules in force once filed.
- The session-ended guidance shows too until the shell half lands: on main, `RefusalBlock` withholds guidance only for `engine.crs_assertion_conflict` at a reopen.
- Nothing shown tells the user that two attempts were made. Only the trace line ruled in ADV-2026-12-05-53 item 3, carrying the action (ADV-2026-12-06-09 item 2), records it.
- The user's own next open meets a file that is by then local.

## 4. Recommendation: the single retry (C)

**Why.**
- Its success rests on the lead that bears most directly: one record per bring-back, consumed by watch 1. Arm 2's place after that record is fixed by code order, not by any timing.
- A rests on a wait whose mechanism the lab does not give, and on 3 runs.
- C changes nothing in `engine/` and has a real-shape proof our runs can make: W-R1, through the real `PlatformWatch`, with a record the test makes itself. A's bring-back branch acts only on a file marked online-only, which our runs cannot make. That branch would reach no product-shape test, only a test double that encodes the lab's finding, which the consult itself names as "the lab's finding written into a test double" (verbatim).

**It narrows rule 4 and case (e).** Taking it is the human's (ADV-2026-12-06-09 item 7). I do not choose for them. If the human keeps rule 4 as written, the kernel half is not built: D (the shell half and a KNOWN-LIMITATIONS item) stands, and A waits on a lab answer about the wait.

**What it leaves open:**
- a record after the first attempt's admission, which ends the session;
- partial hydration by the engine's read, which gives a second refusal;
- the cause, which stays unestablished;
- the double open's cost on every first open of an online-only file (unmeasured, no docs/08 claim);
- `CoverageLost` before admission, which is not retried.

**What our runs can show, with no OneDrive folder:**
- the injected order (K6, K-R1, K-R1b, K-R2, K-R3);
- the real watch's retry, through a test rewrite with the same bytes (W-R1);
- that watch 2 does not receive watch 1's record, as distinct handles.

W-R1 also faces question 3 in our own run. A same-bytes rewrite can raise more than one record, and a late flush could reach watch 2. That is the draft's class-2 invalidator. W-R1 can show it by repetition if its rewrite flushes before the wait, without a sleep or a poll.

**What our runs cannot show** is a declared gap of the piece: that hydration raises a record, how many records it raises and when, whether DuckDB's read hydrates the whole file, AD2 end to end, Cancel during the download, and other sync tools.

## 5. The shell half

**No, it does not change.** The shell half is needed under every way (ADV-2026-12-06-09 item 2):
- under C, a second `Change` or a real change still refuses at an open;
- under A, a late record refuses;
- under D, it is the whole of the way.

Its guidance is keyed on the code alone, and nothing it touches depends on the kernel half. The trace line (OP-7) belongs to the kernel half and does not tie the two together.

## 6. Lead-data's draft: what my recommendation changes

- **Header, Authority:** add ADV-2026-12-06-09 items 2 and 7, ADV-2026-12-06-34 item 6, and the human's choice on rule 4 once filed. The lab's message is named as a lead, not as Authority. "The cause is not established" stays.
- **§0, item 1:** checked again at the commit the form is committed against, not 4c949646.
- **§0, item 2:** stays; the leads may stand beside it only as leads.
- **§0:** the disclosure of rule 4 names the human's choice, not ADV-2026-12-05-53 item 1 alone.
- **§1, "May not claim":** nothing from the leads is claimed.
- **§1, "Left by this piece":** add a record after the first attempt's admission, and partial hydration.
- **§2a, items 1 and 2:** `ChangeBeforeAdmission` carries the action label.
- **§2a, item 5:** "adds no line anywhere" becomes the trace line (ADV-2026-12-05-53 item 3; ADV-2026-12-06-09 item 2).
- **§2a, item 7:** by the lead, the retry path runs on every first open of an online-only file.
- **§4, W-R1, and §5, invalidators:** the rewrite's late records against the second watch, as question 3 in our run.
- **The KNOWN-LIMITATIONS item:** does not change by this; its words are the advisor's.
- **Amendment 8 draft:** its authority adds the human's choice.
- **OP-3:** the probe half is now partly the human's lab, as a lead; AD2 stays the human's.
- **OP-5:** answered. It is the human's (ADV-2026-12-06-09 items 2 and 7).
- **OP-7:** answered, with the action label added.
- Not changed by my recommendation: §2b, §2c, §2d, §3, §6, §7, §8, §9, OP-1, OP-2, OP-4, OP-8 to OP-12, and "What it waits for". OP-6, OP-9 and OP-10 are already ruled by ADV-2026-12-05-53 items 2, 5 and 6.

**Points for the advisor:**
- whether my reading of "the three ways" is the one meant;
- if A is taken, whether a bounded wait on the local mark is a "polling or timer-driven check" under §8 item 1.

**Reserved to the human:** the choice that narrows rule 4.

No ADR skeleton is needed: this is a rule of the human's brief and of a form, not an architectural decision.

## Files read

**D:/wt-data/findd-arch-1206/** (all whole):
- ADV-2026-12-06-34.md
- the-humans-message-1206-approvals-and-lab-results.txt
- lead-data-finding-d-form-draft-1205.md

**D:/wt/read-1206g:**
- state/consults/2026-12-05-part-ad-finding-d-online-only-open-refused-architect-read.md (whole)
- state/consults/2026-12-06-platform-consult-online-only-file-refused-at-open.md (whole)
- state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-49-… (whole)
- state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-53-… (whole)
- state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-… (whole)
- state/briefs/source-change-watcher-brief.md (whole)
- governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md: headings by search; §2b; §7; §8; Amendments 5 to 7
- governance/forms/engine/WATCHER-FIRST-READ-PREREGISTRATION.md (whole)
- kernel/src/skp.rs: `reason_of_signal`, `engine_error_of_pre_admission_signal`, `SkpHost::new`, `open_dataset`, `begin_open`, `open_under`
- kernel/src/project/mod.rs: `Projects::open_project`, up to the push to `saved`
- engine/src/watch.rs: `ArmedWatch`, `ArmOutcome`, `SourceWatchArm`, `PlatformWatch::arm`, `watch_thread`, `map_completion`, `action_label`, `SourceWatch` and its `Drop`, `await_first_read`, `spawn_watch_thread`, `windows_watch::arm`
- engine/src/dataset.rs: `open_cancellable`; `open_inner`'s head and its descriptor step
- frontends/shell/src/admission/RefusalBlock.tsx: a search for the guidance condition
- frontends/shell/src: a search for `ENGINE_REFUSAL_NOTICE` and `engine.source_changed` (the output was too large and was not read beyond its first lines)
- KNOWN-LIMITATIONS.md: item 75's title, by search

REPORT PATH: state/consults/2026-12-06-finding-d-the-three-ways-read-again-with-the-labs-leads-architect.md

No call was refused.
