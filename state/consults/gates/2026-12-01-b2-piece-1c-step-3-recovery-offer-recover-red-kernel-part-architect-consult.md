# b2-piece-1c-step-3-recovery-offer: the architect's consult on the kernel's part of recover's correction, at 2b18cdad (ADV-2026-12-01-09 item 5)

*Filed by the custodian from the architect's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The architect (claude-opus-5-5) read only, and was dispatched as logged at 2026-12-01T10:57:45Z, and its message was received before 2026-12-01T11:08:05Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T10:57:40Z to 2026-12-01T11:07:03Z, 55 on claude-opus-5-5; its calls: Grep 32, Read 40, SubagentHandback 1; none names the main checkout. As filed, 18941 bytes, sha256 4e1c050bcc08529a01c4467f4e1ffebeed0cae6c2a35c6974fd67ae8845b9a4e. This is a consult with no verdict, so it takes no gate-log row. Its words are the architect's; its New words are drafts, and the advisor rules them (ADV-2026-12-01-09 item 5).*

---

CONSULT AT 2b18cdad (architect): recommends one process-wide probe gate (a `static` `Mutex<()>` in `kernel/src/recovery.rs`) taken by `list_recoverable` (both arms) and by the probe sections of `recover_session` and `discard_recoverable`; shipped build can; words 10 true, 2 to change

Reviewed: cut/b2-piece-1c-step-3-recovery-offer @ 2b18cdad1a41a6836a17be44982c51cfdb17447f (the branch name is as the diagnosis gives it, at its line 9; I ran no git). Records read at main @ 07fb5aaf016e444e743d2b18b14f4e2d55fc7de1. This is a consult, so it has no verdict. I read files only: no build, test, app or script was run, and nothing was written.

## 1. How one run's listings stop reading each other's lock

**The mechanism as the code stands** (at 2b18cdad)
- **Start listing.** It locks each `unsaved-` record in `probe` (`kernel/src/recovery.rs`, line 157) and keeps the handle in `Taken._lock` (lines 326–330, 385–389). It holds every taken lock through the whole walk, the dedupe (line 567) and `judge` (line 572), until `drop(taken)` (line 578). The dedupe's `candidate` also locks a `<hex>` history, holding it only for `recover_head` (lines 486–502).
- **At-open listing.** It locks the project's `<hex>` history for `read_seen` and `judge` only (lines 584–588).
- **What a second listing of the same process sees.**
  - In the walk, `Probe::Busy` (line 159) is skipped with no `more` (line 374).
  - In the dedupe, it gets `Verdict::Locked`: the record is withheld and `more` is set to true (lines 488 and 575).
  - At an open, it gets `None`: no record and no `more` (line 585).
  - Nothing tells this run's listing apart from another run: `held_names` (lines 525–528) covers only `state.records` and `state.reserved`.
- **Platforms.**
  - Windows: std's `try_lock` is a whole-file exclusive lock held per handle, so a second handle in the same process gets `WouldBlock`.
  - macOS and Linux: the form's H3 (form, line 637 @ 07fb5aaf) says it is an advisory `flock` held per open file description. A second `open` in the same process gets `WouldBlock` too.
  - So the race is not Windows-only.
- **Where the diagnosis holds.** Its section 2 is right on every line it cites: 157, 159, 374, 578 and 525, and nothing serializes two listings. The deciding run's (b) and (c) (tester-high report, lines 76–79) fit it.
- **Where I read it differently:**
  - (a) It credits the same-process refusal to H1 (line 13). H1 is about *reads* through another handle. The lock-against-lock refusal is std's `try_lock` on Windows and H3 elsewhere.
  - (b) It names only the start listing. The keyed at-open instance (`frontends/shell/src/App.tsx`, line 2338) is also mounted twice under StrictMode in the dev build. The at-open arm drops a busy record silently (line 585), so in dev a reopen can lose the project offer the same way.
  - (c) Its section 5 alternative test (hold the lock through a second handle, expect an empty list) is K-C6 (`kernel/tests/recovery.rs`, lines 346–367). That lock looks the same as another run's, so it cannot serve as K-C44.

**Ways the kernel could stop it**
- **A. One process-wide probe gate (recommended).**
  - **What changes:** `static LISTING: Mutex<()>` in `recovery.rs`, acquired through the existing `lock` helper (lines 53–55):
    - in `list_recoverable`, after the catalog check (line 546) and before the state lock (line 548), so that `held` is computed under the gate, and released where line 594 says every lock is released;
    - in `recover_session`, from the probe (line 667) through `twin_check` (line 683), released before `adopt_*` (lines 710–714), so the gate is never held across the open;
    - in `discard_recoverable`, from the probe (line 628) to `drop(file)` (line 649).
  - **Another run's record:** still `WouldBlock`, so it is still skipped, `Locked` or refused. The gate touches no lock of another process.
  - **Cost:**
    - a listing, Recover or Discard can wait at most one other listing. A listing can read up to 64 histories of up to 32 MiB each (`kernel/src/recovery.rs`, line 46; `kernel/src/session_history.rs`, line 50).
    - The wait is on a `spawn_blocking` thread (`frontends/shell/src-tauri/src/commands.rs`, lines 308, 361, 383 and 408), never the canvas (docs/01).
  - **Risks:**
    - **Deadlock:** none if the order is always the gate, then the state lock. No path takes the gate while it holds the state lock, and `reserve` and `Reservation::drop` take the state lock alone.
    - **Lock left held:** none. The guard drops on `?` and on unwind, and a poisoned gate is recovered by `lock`.
    - **Record offered twice:** both serialized listings offer the record, and the page keeps one reply per instance (`frontends/shell/src/project/RecoveryOffer.tsx`, line 150). A second Recover is `unknown` by reservation (line 605).
    - **Reply or wire meaning:** no reply changes meaning, and nothing on the wire changes.
    - **Cancellation:** a cancel that arrives while Recover waits at the gate finds no key yet (`begin_open` is at line 878). That window already exists for the probe and the read; the gate lengthens it by at most one listing.
  - **Placement:** a `static` keeps the change inside `recovery.rs`. A field on `StepRecorder` would need `kernel/src/session_history.rs` (lines 254–277), which is outside Amendment 54 item 4.
- **B. A registry of names in flight in `State`, plus a per-record wait.**
  - This needs new fields in `session_history.rs` (`State`, and a `Condvar`), which is outside the form.
  - Waits nest across the walk's name order, the dedupe's `<hex>` probes and a Recover's own hold, so a deadlock needs a real proof.
  - It gains nothing over A at this scale.
- **C. Single-flight: a second start listing shares the first one's reply.**
  - This needs `Clone` on the reply and on `SkpError`, plus a shared slot.
  - It does not cover a start's dedupe against an at-open probe, or against a Recover or Discard.
- **Barred:** a retry on `Busy` (Amendment 54 item 5, last bullet).

**Recommendation: A.** It is the only one of the three that closes every in-process collision with one primitive, without a new file, wire change, capability or dependency.
- The `list_recoverable` part is what Amendment 54 item 4 names: `list_recoverable` and the walk, in `recovery.rs`.
- The `recover_session` and `discard_recoverable` part is in the same file and adds no path, but goes beyond item 4's words. It is the advisor's to rule. Without it, the shipped case in 2(c) stays open.
- Take the gate in the entry points, not inside `walk`. If `walk` took it, it would not cover the dedupe, and K-C27 (lines 1134–1170) calls `walk` and `dedupe` directly.

**K-C44 seam.** The kernel offers no seam that makes two listings overlap for certain without a sleep. A product hook to pause a listing would be a callback whose only caller is a test, which the caller rule bars.
- **The real shape:** `Arc<StepRecorder>` is shared across threads in the product (`commands.rs`, line 299; test rig `kernel/tests/recovery.rs`, line 82). Two threads released by one `Barrier`, each calling `list_recoverable(None)`.
- **With the gate:** green in every interleaving.
- **Under M-K44:** red only when the probes overlap. The widest real-shape window is a store with many `unsaved-` records, because each listing holds every taken lock until line 578. Whether that makes the red reliable is the worker's to show. Looping the test until it goes red would be a retry, which Amendment 54 item 5 bars.

## 2. The shipped build (no StrictMode double effects)

**The paths, from the shell to the kernel**
- **Start listing:** `RecoveryOffer.tsx`, lines 144–161 → `frontends/shell/src/skp/client.ts`, lines 195–196 → `commands.rs`, lines 298–311 → `recovery.rs`, lines 558–579.
  - The instance has no key and is rendered unconditionally (`App.tsx`, line 2337). Its slot stays mounted (`frontends/shell/src/layout/StudioLayout.tsx`, lines 381–383).
  - So there is one start listing per launch.
- **At-open listing:** `App.tsx`, line 1274 → line 2338 → the same effect → `recovery.rs`, lines 580–591.
- **Recover:** `RecoveryOffer.tsx`, lines 173–202 and 72–75 → `commands.rs`, lines 321–392 → `recovery.rs`, lines 658–715.
- **Discard:** `RecoveryOffer.tsx`, lines 204–212 and 93–95 → `commands.rs`, lines 397–424 → `recovery.rs`, lines 619–652.

**What can meet a start's listing still under way**
- **(a) An at-open listing: CAN.** This needs the start listing to outlast a reopen the user completes (a store with many or large records, or a slow volume).
  - It also needs both listings to probe the project's `<hex>` history. The start's dedupe probes it only when an `unsaved-` record's `locations.json` has the same bytes (lines 465, 481 and 486).
  - If the at-open listing holds the lock: the start withholds that entry and shows the "More unsaved sessions…" footer (`RecoveryOffer.tsx`, lines 48 and 236).
  - If the dedupe holds the lock: the reopen shows no project offer (line 585), and the record stays.
  - **Covered by A.**
- **(b) Recover or Discard of a start entry: CANNOT.** Entries render only after the one start reply (`RecoveryOffer.tsx`, line 214).
- **(c) Recover or Discard of the project entry: CAN,** under the same slow-store condition as (a).
  - If the dedupe holds `<hex>`, the user sees the `skp.recoverable_record_locked` refusal (lines 669 and 630; shown at `RecoveryOffer.tsx`, lines 183 and 211).
  - If Recover holds it first, the start withholds the candidate with `more` true.
  - **Covered only with A's Recover/Discard part.** Without it, this case is open.
- **Outside A:** a start listing issued but not yet at the gate when such a Recover takes it. That needs timing inside one request round trip; it is named here, not blocking.

## 3. The words

**`kernel/src/recovery.rs`, lines 4–17, verbatim (byte-copied).** The licence header is lines 1–2 and is not copied.
```
//! **The recovery offer** (`protocol/skp/SKP-V0.md` §13 to §15; B2 piece 1c, step 3,
//! `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md` §2.3 as its amendments
//! leave it): what a crashed run left in the session store, offered at a start (the `unsaved-`
//! records) and at a project's open (that project's record), and what accepting or declining one
//! does. Three entry points on [`StepRecorder`], which owns the state they read and push into:
//! [`StepRecorder::list_recoverable`], [`StepRecorder::recover_session`] and
//! [`StepRecorder::discard_recoverable`].
//!
//! - **A record is read through its own handle, under its own lock** (H1: on Windows a held lock
//!   makes a read through any other handle fail). A record whose lock is held is another run's, and
//!   is never offered, read or removed. Listing removes nothing.
//! - **No reply carries a path.** The data's place is read from `locations.json`, and only its last
//!   name crosses, cut and marked as `open_project`'s `not_found` is.
//! - **The state lock is never held across a probe, a read, `metadata` or the open.**
```
Each sentence, with A in place:

| Sentence | Lines | With A in place |
|---|---|---|
| S1, "The recovery offer…does." | 4–8 | true |
| S2, "Three entry points…" | 8–10 | true |
| S3, "A record is read through its own handle…fail)." | 12–13 | true |
| S4, "A record whose lock is held is another run's…removed." | 13–14 | **to change** (see below) |
| S5, "Listing removes nothing." | 14 | true |
| S6, "No reply carries a path." | 15 | true |
| S7, "The data's place…is." | 15–16 | true |
| S8, "The state lock is never held…" | 17 | true, if the order is gate then state lock |

**Why S4 must change.** It is true for every probe A gates. But `candidate` (lines 479–491), reached from `twin_check` (lines 720–728), never consults `held_names`. A `<hex>` record this run holds, after a save or an at-open Recover (push at lines 1007–1009), is therefore read as locked.
- This is reachable in the shipped build after two crashes:
  1. Run R0 saves project P and crashes, leaving P's record.
  2. Run R1 reopens P, records steps into an `unsaved-` record with the same `locations.json`, and crashes.
  3. Run R2 is offered that record at start, recovers P at its open, then clicks Recover on the start entry. It is refused `skp.recoverable_record_locked`.
- This is pre-existing and not the listing race, so A does not reach it.

- Old (verbatim, occurs once in its file):
```
A record whose lock is held is another run's, and
//!   is never offered, read or removed.
```
- New (DRAFT; the advisor rules the words):
```
A record whose lock is held is never offered,
//!   read or removed. This run's three entry points probe one at a time and skip by name the
//!   records this run holds or is working on, so a lock a probe meets is another run's, except a
//!   project's record this run holds met by a twin check, which reads it as locked.
```
- Each clause, checked against the code:
  - "never offered, read or removed": lines 374, 585, 488/575, 669 and 630.
  - "one at a time": true only once A is in.
  - "skip by name": lines 369, 582 and 605.
  - "except…twin check": lines 486–488 and 726.
- It is not the human's wording; it is a doc comment.

**`protocol/skp/SKP-V0.md`, each line that says "another run", verbatim (byte-copied).**

Line 1555:
```
- **A start** (`dataset` `null`) lists the `unsaved-` records of runs that ended without `end_session`: a run that ended normally clears its own. It skips the records this run holds, a folder with no `history.jsonl` or an empty one, and a record whose history another run holds locked (never read, listed or counted). At most 64 records are taken, in name order; `<hex>` folders never count. An `unsaved-` record whose project's `<hex>` folder holds the same `locations.json` and the same first step is that project's record that a save moved, and is not listed: it is offered at the project's open. When that check cannot be made, the record is withheld and `more` is `true`.
```
True with A.

Line 1593:
```
- **The order of checks:** (1) the version and the record's name, which must be one of the two shapes of §13.2, else `skp.recoverable_record_unknown`; (2) this run holds the record or is working on it: `skp.recoverable_record_unknown`; (3) the lock (held by another run: `skp.recoverable_record_locked`), the read of the history and the same judgement as the list's, refused as `skp.recoverable_record_refused` for a record that cannot be offered, and the record's one dataset; for an `unsaved-` record the twin check of §13.3 for this record alone (a twin: `…_unknown`; a twin a live run holds, `…_locked`); (4) the open, and its `check`; (5) the history cut to its kept steps; (6) the record joins this run's.
```
True with A, including the gate's Recover part. "A live run" includes this run, so the twin case stays true as worded, if loosely: the kernel cannot tell a twin from a candidate there. With the listing part of A only, "(held by another run" is untrue in case 2(c).

Line 1607:
```
| `skp.recoverable_record_locked` | `record` | another run holds the record's history, or a twin's |
```
**To change:** "or a twin's" is untrue in the case named under S4.
- Old (verbatim, occurs once): `| another run holds the record's history, or a twin's |`
- New (DRAFT): `| another run holds the record's history; or, at the twin check, a live run (this one included) holds the history of a project's record whose locations.json is the same |`
- Checked against the code: lines 669, 630 and 605 (with A); 481, 488 and 726.

Line 1632:
```
- The name is checked as §14.3's step (1) checks it, and a record this run holds or is working on is `skp.recoverable_record_unknown`. The kernel then takes the history's lock without waiting (another run holds it: `skp.recoverable_record_locked`), removes `history.jsonl` and `locations.json` under it, drops the handle and removes the folder. A folder whose removal fails stays and is not an error; a file whose removal fails is `skp.recoverable_record_refused`.
```
True with A, including its Discard part. "Without waiting" is still literally true of the lock, but with A the call can wait at the gate for a listing (see item 4).

**Other comments with the same kind of words (not asked, named only):**
- `recovery.rs`, line 718 ("a candidate another run's lock refuses is `locked`") is untrue in the S4 case.
- The P6 refusal message (`protocol/skp/src/v0/error.rs`, line 290) names the record as held when it is the candidate that is held. P6 strings are not mine to word.

## 4. Anything else the correction must not break

- **K-C6** (`kernel/tests/recovery.rs`, lines 346–367) must stay as it is. A test-held handle must still read as another run's, and A does not touch it.
- **K-C27** (`recovery.rs`, lines 1134–1170) stays valid only if the gate is taken in the entry points and not in `walk` or `dedupe`.
- **A process-wide gate serializes listings across tests in one binary** (`kernel/tests/recovery.rs`, `kernel/tests/recovery_crash.rs`, the unit tests). No test holds the gate across a wait, so there is no deadlock.
- **The dedupe never consults `held`** (lines 439–450). A second start listing in a run that holds a `<hex>` record withholds a candidate with `more` true. No shipped caller can reach this.
- **The S4 and line 1607 case** (`twin_check` against this run's own `<hex>`) is a code finding outside Amendment 54. It is open and is the advisor's to route.
- **Rules A touches, all to be stated, none broken:**
  - SKP §13.3, line 1560: a listing is still "not cancellable", but may now wait for one other listing.
  - SKP §15.3, line 1632: "without waiting", as noted in item 3.
  - SKP §14.3, "Cancellable as `open_dataset` is": see the cancellation risk under A.
  - The header's line 17: kept, by the order gate then state lock.
  - Form §2.3, line 68 @ 07fb5aaf ("a live run's record is never offered"): kept.
  - The form's Amendments 4 and 6 dedupe text, line 1568 @ 07fb5aaf, already says `WouldBlock` may be "another instance's listing…this run included". With A, that clause shrinks to this run's held records.
- **Shell.** With A, both dev-build listings offer the record, so S-12 needs only the refusal branch to check `current` (`RecoveryOffer.tsx`, lines 151–155). A shell change that dropped the second call would change the Console's `list_recoverable` rows (two in the deciding run, report line 77), and so what the `console` suite sees.
- **A test that holds today only because of the race:** I found none in the kernel tests. E2E suites that read the project offer in the dev build (e.g. `second-open`) were exposed to the at-open double listing of item 1(b), so their earlier greens did not rule the race out.

REPORT PATH: state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-red-kernel-part-architect-consult.md
