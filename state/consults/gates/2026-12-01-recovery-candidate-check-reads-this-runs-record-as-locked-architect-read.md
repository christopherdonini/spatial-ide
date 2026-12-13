# recovery-candidate-check-reads-this-runs-record-as-locked: the architect's read on the twin check, at 2b18cdad (ADV-2026-12-01-11 item 8)

*Filed by the custodian from the architect's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The architect (claude-opus-5-5) read only, and was dispatched as logged at 2026-12-01T12:12:14Z, and its message was received before 2026-12-01T12:21:07Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T12:12:06Z to 2026-12-01T12:20:01Z, 55 on claude-opus-5-5; its calls: Grep 28, Read 40, SubagentHandback 1; none names the main checkout. The message as filed, 16032 bytes, sha256 348dd95922c954c3c0823094e2872c556b2836e27d7917f0b7a3dcb9bd18c61e. This is a read with no verdict, so it takes no gate-log row. Its words are the architect's; its New words are drafts, and the advisor rules them (ADV-2026-12-01-11 item 9).*

---

READ AT 2b18cdad (architect): reached by one crash (R0 saves project P; R1 reopens P, makes a change, crashes; R2 reopens P, makes a change and saves, then clicks Recover on the start's entry); recommends that the candidate check skip by name any project's record this run holds, with the names read after the `<hex>` names, and read nothing of that record (way 1); files inside the form; words 0 true, 3 to change

Reviewed: cut/b2-piece-1c-step-3-recovery-offer @ 2b18cdad1a41a6836a17be44982c51cfdb17447f (I take the branch name from the consult and ran no git). Records read at main @ cd0da6fc9dab28557881e74a064712c448e26744. This is a read, so it has no verdict. I only read files: no build, test, script or write. Everything below is paraphrase unless it is marked verbatim.

## 1. Which sequences of ordinary use reach it

**What decides it.**
- A `<hex>` folder is a candidate only when its `locations.json` has the same bytes as the record's (`kernel/src/recovery.rs`, lines 465 and 481).
- Those bytes are the dataset identity plus the absolute path, written canonically (`kernel/src/project/store.rs`, lines 462 to 477).
- A plain open gets a new identity (`kernel/src/session_history.rs`, lines 183 to 192). A reopen of a project takes the identity in the project file (`kernel/src/session_history.rs`, lines 401 to 407; `kernel/src/project/mod.rs`, line 875).
- A reopen is bound to the project only when this run already holds the project's record (`kernel/src/session_history.rs`, lines 408 to 410). Otherwise its steps go to a new `unsaved-` record (lines 316 to 328).
- This run comes to hold `<P hex>` in three ways:
  - a save moves the open's own record there (`kernel/src/session_history.rs`, lines 375 to 384);
  - the first step after a save that bound an open with no record creates it (lines 392 and 328);
  - a Recover at the project's open pushes it (`kernel/src/recovery.rs`, lines 1009 to 1015).
- `candidate` never looks at `held_names`. It probes the folder (line 486), gets `Busy` from this run's own lock (line 488), and `twin_check` turns that into `skp.recoverable_record_locked` (line 726).
- `walk`, the listing at an open and `reserve` do skip this run's names (lines 369, 582 and 605).

**The ruling's sequence** (one crash, a later open of the same data, a save, a click on the start's entry).
- If both opens are plain opens of the data file: not reached. Each open gets its own identity, so the bytes differ (line 481), and Recover goes ahead as normal.
- If both opens are reopens of the same project: reached, as follows.
  - **R0:** open the data, save it as project P. It may end normally.
  - **R1:** open project P. R1 does not hold P's record, so the open is not bound, and one change makes `unsaved-Y` carrying P's identity. R1 crashes (crash 1).
  - **R2:** the start's dedupe finds no `<P>` folder, so `unsaved-Y` is offered (lines 461 to 476). The user opens project P, makes a change and saves, in either order. Now R2 holds `<P>` with the same bytes. The start's entry is still mounted and clickable (`frontends/shell/src/App.tsx`, line 2337; `frontends/shell/src/layout/StudioLayout.tsx`, line 381 hides the slot and does not unmount it). Clicking Recover gives `twin_check`, then `Busy`, then `locked`.
  - R2 needs both a change and a save. A save with no change makes no record (`kernel/src/session_history.rs`, lines 388 to 392).
- A possible two-launch variant: in R0, save before any change, close the data, reopen P, make a change, crash. I did not trace whether the shell allows that reopen past the project's open lock.
- The consult's sequence also reaches it, with two crashes: R0 saves and crashes, R1 reopens and crashes, R2 recovers `<P>` at the open and then clicks the start's entry (consult section 3, "Why S4 must change").

**What the user sees at Recover.**
- The shell may first ask to replace the open on the map.
- Then a refusal block appears, with the `recoverable_record_locked` message (`protocol/skp/src/v0/error.rs`, line 290) and the guidance that the changes are in use in another window of the app (`frontends/shell/src/admission/formatRefusal.ts`, line 165).
- The log gets one `recover-refused` line (`frontends/shell/src/project/RecoveryOffer.tsx`, line 86). The entry stays (line 201).
- Recover keeps refusing for as long as this run holds `<P>`. Discard still removes the record, because it does no twin check (`kernel/src/recovery.rs`, lines 619 to 652).
- At the next start after a normal end, `<P>` is gone (`kernel/src/session_history.rs`, lines 449 to 458) and the record is offered again. Nothing is lost unless the user, misled by the guidance, presses Discard.

**The start's dedupe.**
- The start's list is asked for once, at mount (`frontends/shell/src/project/RecoveryOffer.tsx`, lines 144 to 161). At that point this run holds no record.
- A page reload is in the shipped app: `frontends/shell/src-tauri/src/page.rs`, lines 6 and 7, name Ctrl+R and F5 as ways the page is replaced while the kernel runs on. A reload closes the opens but keeps `state.records`, which only `end_session` clears. The new page mounts the offer again.
- So, with one crash: the sequence above up to R2's save, then Ctrl+R or F5. `walk` takes `unsaved-Y` and the dedupe probes the held `<P>` (lines 486 and 488), giving `Locked`. The record is withheld and `more` is set (line 575).
- The user sees the entry gone and the footer "More unsaved sessions are kept than are shown here." (`frontends/shell/src/project/RecoveryOffer.tsx`, lines 48 and 236).
- This contradicts the consult's section 4, which says no shipped caller can reach this.
- A second path, timing only: a listing that runs long while the user reopens, changes and saves. Nothing gates `record_step` or a save. I name it and do not count it as ordinary use.

**With the gate (Amendment 56 item 2).**
- No answer above changes. This run's lock on `<P>` lasts as long as the run, not as long as a call, so serializing the three entry points does not touch it.
- The gate removes only the in-process race between listings. With way 1 in as well, every lock a probe can still meet is another run's.

## 2. What Recover and the dedupe should answer, and how the kernel knows

**What the answer should be.**
- In every ordinary-use path, a `<hex>` record this run holds is not a twin of the clicked record:
  - either this run made it, and its first step is a fresh random id;
  - or it was recovered at the open, after the start's dedupe at mount had already judged the pair not twins. The cut keeps the first step (lines 492 to 500 compare that same step).
- So Recover should go ahead (`Offer`), and the dedupe should list the record with `more` false.
- The kernel already holds what it needs, with no new state: `held_names` (lines 525 to 529) gives the folder names of `state.records` and of the reserved names.

**Way 1 (recommended): skip this run's names, read after the `<hex>` names.**
- In `twin_check`, after `hex_folders` (line 722), read `held_names` under a brief state lock. In `dedupe`, do the same after its `hex_folders` (line 440).
- Remove those names from the candidates before `verdict_of` loops over them (line 465). A held `<hex>` record counts as no twin: it is not probed and not read.
- Why read the names after the folder list: this run creates or moves a `<hex>` record entirely under the state lock (`kernel/src/session_history.rs`, lines 315 to 328 and 365 to 392). Any folder of this run's in the list is therefore pushed, or removed, before the name read returns. The snapshot taken at `kernel/src/recovery.rs`, line 553, before the walk, leaves a window open during one listing.
- The order is gate, then state lock, which keeps Amendment 56 item 2.
- **Risk:** a real twin that this run holds is no longer seen. Only a crash inside a save's move (`kernel/src/session_history.rs`, between line 572 and line 385), or a failed removal there (lines 385 to 387), leaves such a twin. Neither is ordinary use. The result would be the same changes recovered twice into two records, both held by this run. Nothing is lost.

**Way 2: read this run's own record.**
- Like way 1, except that for a held name the kernel finds that name's `Record` under the state lock and runs `recover_head(&rec.history.out)`. That reads at most the two line ceilings, about 1.3 MB (`kernel/src/session_history.rs`, lines 48, 49 and 1277 to 1285). It then compares first steps as `candidate` does.
- This answers the twin cases exactly.
- **Risks:**
  - It holds the state lock across a read, which breaks the header's rule at `kernel/src/recovery.rs`, line 17.
  - `record_step` and saves wait for that read.
  - `read_through` moves the live history's cursor and restores it with a seek (`kernel/src/session_history.rs`, lines 1268 to 1271). If that seek fails, the next append writes mid-file (lines 515 and 516). That integrity risk does not exist in `recovery.rs` today.

I recommend way 1.

## 3. Files

- Both ways change the same files:
  - `kernel/src/recovery.rs`: code, header and the `twin_check` comment;
  - `kernel/tests/recovery.rs`: new tests;
  - `protocol/skp/SKP-V0.md`: the `locked` row.
- All three are on §2.11's list, in the kernel product, kernel tests and protocol groups. Neither way needs `session_history.rs`, because `Record.dir` and `history.out` are `pub(crate)` (lines 165 and 70).
- I did not count lines against the ceilings.
- **Proof, from the real shape:** use the `Run` rig in `kernel/tests/recovery.rs` (lines 86 to 189), with the real `save_project` and `open_project_command`. Run R0, then R1 (reopen, step, drop), then R2 (reopen, step, save).
  - `recover(Y, None)` is `Ok`. Today it is `locked`, so the test is red today with certainty.
  - A second `list(None)` in R2, standing for a reload, lists Y with `more` false. Today it is red with certainty too.
  - No new `pub` item is needed.
- **Wire:** no shape and no code changes. One reply changes meaning in this case: `locked` becomes success at Recover, and withheld with `more` becomes listed at a start. That brings the kernel in line with SKP §14.3 step (3)'s "held by another run".
- Whether SKP-V0 wants a line in a version's entry goes to the advisor, as ADV-2026-12-01-11 item 4 provides.
- **Tests that hold today:** the K-C27 unit test calls `dedupe(&root, &walked.taken)` (`kernel/src/recovery.rs`, line 1167). If `dedupe` takes the state, that call's text changes, but its assertion stays `Locked` because its twin is locked by the test's own handle and is not in `held_names`. K-C6, K-C26 and K-C37 also use test-held handles and do not change.
- Landing this on the branch adds scope to the form. It is class 9, and the amendment that declares it comes before any of its code. ADV-2026-12-01-11 item 9 sends its Old and New to the advisor.

## 4. The words, with way 1 in

None of the three is the human's wording. They are the advisor's ruled words, so under ADV-2026-12-01-11 item 9 these drafts go to the advisor.

**(a) The header, ADV-2026-12-01-11 item 2.** No longer true: way 1 takes a held candidate for no twin, unread.

Old, the last four whole lines of item 2's New (verbatim):
```
//!   refuse such a record as unknown. So a lock that a probe meets is another run's, with one
//!   exception: the candidate check, in a start's dedupe and in Recover's twin check, does not
//!   look at this run's names. It reads a candidate that this run holds, a project's record with
//!   the same `locations.json`, as locked. Listing removes nothing.
```
New (DRAFT):
```
//!   refuse such a record as unknown. The candidate check, in a start's dedupe and in Recover's
//!   twin check, reads this run's names after the `<hex>` names and takes a project's record this
//!   run holds for no twin, without probing it (a twin this run holds, which only a crash or a
//!   failed removal inside a save's move leaves, is then not seen). So a lock that a probe meets
//!   is another run's. Listing removes nothing.
```
Each clause, checked:
- "reads … after the `<hex>` names" and "without probing it": way 1, placed after line 722 and after line 440.
- The parenthesis: `kernel/src/session_history.rs`, lines 572 and 385 to 387.
- "another run's": lines 369, 582, 605 and way 1, with the gate (Amendment 56 item 2), and with this run's `<hex>` records made under the state lock (`kernel/src/session_history.rs`, lines 315 to 328 and 365 to 392).
- "Listing removes nothing": no path in `list_recoverable` removes a file (lines 536 to 600).

**(b) The comment above `twin_check`, ADV-2026-12-01-11 item 3.** No longer true: "or by this one".

Old (verbatim):
```
    /// `unknown`; a candidate whose lock is held, by another run or by this one, is `locked`; any
    /// other withheld case, or a dedupe that could not be completed, is `unknown`.
```
New (DRAFT):
```
    /// `unknown`; a project's record this run holds is no candidate; a candidate another run's lock
    /// refuses is `locked`; any other withheld case, or a dedupe that could not be completed, is
    /// `unknown`.
```
Checked against way 1's filter, then lines 488, 726, 489, 501 and 722.

**(c) SKP-V0's row, ADV-2026-12-01-11 item 4.** No longer true: "(this one included)".

Old (verbatim): `another run holds the record's history; or, at the twin check, a live run (this one included) holds the history of a project's record whose `locations.json` is the same`

New (DRAFT): `another run holds the record's history; or, at the twin check, another run holds the history of a project's record whose `locations.json` is the same`

Checked against lines 669 and 630 (with `reserve` at 605 and the gate), and 481, 488 and 726 with way 1.

SKP §13.3 (line 1555) and §14.3 (line 1593) stay true in ordinary use. Under way 1 they are untrue only for a twin this run holds, the case named in (a). It should be recorded in their source comment.

**The P6 strings in this case.** They were not worded here, only named:
- The message at `protocol/skp/src/v0/error.rs`, line 290, says the named record is held by a run still going and was neither read nor changed. Here the named record is held by no run. The held one is the candidate, and this run holds it.
- The comment on that function (lines 285 and 286) calls it another run's, or a twin's. Here it is this run's, and not a twin.
- The page's guidance (`frontends/shell/src/admission/formatRefusal.ts`, line 165) says another window. Here it is this window, and the changes are not in use at all.
- With way 1 in, this case no longer produces the code.

## 5. Anything else

These are named, not ruled.

- The consult's section 4 says no shipped caller can reach the dedupe's gap. A reload with Ctrl+R or F5 reaches it (`frontends/shell/src-tauri/src/page.rs`, lines 6 and 7; section 1 above).
- At the twin check, `recoverable_record_locked`'s message says the record "was not read". That is untrue for any run, this one or another, because `recover_session` reads the record (line 675) before `twin_check` (line 683). This is for P6.
- A failed removal after a save's move (`kernel/src/session_history.rs`, lines 385 to 387; the tests' `twin` helper, `kernel/tests/recovery.rs`, lines 273 and 274) leaves an unlocked `unsaved-` twin of this run's own `<P>`. Today, after a reload, Recover refuses it as `locked`. Under way 1 it would be offered as a crashed session's changes. Under way 2 it would be withheld as a twin. This is not ordinary use.
- After a Recover of an `unsaved-` record made after a reopen, the recovered open carries P's dataset identity (K-C18's design). A later first save of that open makes a second project with the same dataset identity (`kernel/src/project/mod.rs`, lines 317 to 325). This already happens today without this node.
- The ruling's own sequence is reached only when both opens are reopens of the same project. "A later open of the same data" through a plain open does not reach it.

REPORT PATH: state/consults/gates/2026-12-01-recovery-candidate-check-reads-this-runs-record-as-locked-architect-read.md
