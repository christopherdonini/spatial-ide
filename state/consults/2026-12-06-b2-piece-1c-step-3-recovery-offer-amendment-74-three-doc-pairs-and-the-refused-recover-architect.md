*The architect's three doc pairs for PR 370's Amendment 74 and its read of the refused Recover, at 9bb5f55729408e67536bf1c8e320b0ab515e67a5, read only (ADV-2026-12-06-24 items 6 and 7). Its dispatch is noted at 2026-12-06T05:40:10Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T05:46:23Z (date -u, the hold note), with the harness's two-space indent removed (14793 bytes, sha256 6e5a9f9262fcef3b69c22eef9d0dca173faaca24e74bf1eb6377199f6d25aade); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T05:40:04.886Z to 2026-12-06T05:44:56.680Z, the model claude-opus-5-5 only (69 records); tool_use items Glob 4, Grep 44, Read 38 as the script counts them over the records; the script marks 0 calls that read files of the main checkout. No call refused. It goes to the advisor before the amendment (ADV-2026-12-06-24 items 6, 7 and 10); nothing of it is applied. It is a consult, not a gate verdict.*

---

PAIRS: READY WITH OPEN POINTS — the three pairs are ready at 9bb5f55729408e67536bf1c8e320b0ab515e67a5 (D:/wt/recov; the brief gives the branch as PR 370's, cut/b2-piece-1c-step-3-recovery-offer, and I did not check it). The R-S10 words are untrue of item 7's case, so that goes to the advisor before any code.

I only read files. I ran no shell, no hash and no HEAD check. In this report, "verbatim" means text I copied from the read tool's output, not text copied by a script. Everything not marked verbatim is paraphrase. Each line of the New texts in the Rust files was counted by hand at 100 columns or fewer; the filing script should re-check this.

## 1. The three pairs

**P1. `RecoverableData`'s doc, protocol/skp/src/v0/commands.rs.** The custodian's reading holds: the doc says the state comes from `metadata` alone.
- Once in its file. I searched the file for `metadata` and got three hits. Only one is in this doc; the other two are in `describe`'s doc and in a field doc about sampling. I also searched for `or why the record cannot be recovered` and got one hit, on the Old's second line.
- The Old is verbatim, three whole lines. The New has seven lines, each 100 columns or fewer.

````text
Old:
/// What the kernel found when it looked at the data file's place by `metadata` alone (no byte of
/// the file is read), or why the record cannot be recovered. `found` and `not-found` are facts at
/// the moment of the list and not a promise: the open at `recover_session` is the check.
New:
/// Why the record cannot be recovered, or what the kernel knows of its data. At a start, that is
/// what the kernel found when it looked at the data file's place by `metadata` alone (no byte of
/// the file is read): `found` and `not-found` are facts at the moment of the list and not a
/// promise, and the open at `recover_session` is the check. At a project's open, a record that is
/// offered is `found`, with no look at the data file's place: the reopen that gave the handle
/// opened the project's data, and `recover_session` with that handle opens nothing and refuses a
/// record whose dataset is not the open's. `not-found` is not given there.
````

**P2. `RecoverableData`'s doc, frontends/shell/src/skp/types.ts.** Lead-data's note holds: the doc says "by its metadata alone".
- Once in its file. I searched the file for `metadata` and got two hits. The other is the doc of a `"metadata"`/`"sample"`/`"none"` field. I also searched the worktree, outside state/ and governance/, for `or why the record cannot be recovered`; it is in this file once.
- The Old is verbatim, one whole line. The New is one line. I found no prettier or eslint config under frontends/shell, so no line limit applies that I could find.

````text
Old:
/** What the kernel found at the data file's place by its metadata alone, or why the record cannot be recovered. A fact at the moment of the list. */
New:
/** Why the record cannot be recovered, or what the kernel knows of its data. At a start, what the kernel found at the data file's place by its metadata alone: a fact at the moment of the list. At a project's open, an offered record is `found` with no look at that place, since the reopen that gave the handle opened the project's data; `recover_session` with that handle opens nothing and refuses a record whose dataset is not the open's. `not-found` is not given there. */
````

**P3. `entry`'s doc, kernel/src/recovery.rs.**
- Once in its file. I searched the worktree, outside state/ and governance/, for `no byte of it is read|An entry of the list, from a judged record`. There is one hit for each, and they are the Old's two lines.
- The Old is verbatim, two whole lines. The New has five lines, each 100 columns or fewer.

````text
Old:
/// An entry of the list, from a judged record. `metadata` of the data's place is the only look at
/// the data (no byte of it is read), and is taken by the caller after every lock is released.
New:
/// An entry of the list, from a judged record. At a start, `metadata` of the data's place is the
/// only look at the data (no byte of it is read), and is taken by the caller after every lock is
/// released. At a project's open, an offered record is `found` with no look at the data: the
/// reopen that gave the handle opened the project's data, and `recover_session` with that
/// handle opens nothing.
````

**Each clause of the three News, checked against the code** (paraphrase):
- **"Why the record cannot be recovered."** `entry` maps `Say::Only(reason)` to `CannotBeOffered`.
- **At a start, `metadata` alone, no byte read.** `entry`'s `Say::Offer` arm calls `std::fs::metadata` on `judged.place`. In `list_recoverable`, `entry` is reached only after `drop(taken)` and `drop(gate)`. C2 leaves the start arm unchanged.
- **"The open at `recover_session` is the check" (a start).** A null `dataset` goes to `adopt_new`, which calls `open_under` at `a.place`.
- **"At a project's open … `found` with no look."** This is C2 as my recommendation's section 1 specifies it. It is not at the head: at the head this arm still gives `NotFound` when `metadata` fails.
- **"The reopen that gave the handle opened the project's data."** `list_recoverable` refuses a handle the catalog does not hold. The at-open arm needs `reopened_as`, which only `reopened()` sets, and `reopened()` gives the open the project file's dataset URI (its doc).
- **"Opens nothing."** `adopt_bound` makes no open call.
- **"Refuses a record whose dataset is not the open's."** `bindable` requires `open.uri == *uri`. Otherwise `not_here()` returns `recoverable_record_not_for_this_open`.
- **"`not-found` is not given there."** Under C2, `entry` at an open maps `Offer` to `Found`, `Only` to `CannotBeOffered` and `Quiet` to nothing. This rests on C2's code (open point 7).
- **No new operator-facing string.**

## 2. Publication

No published document of the protocol repeats P1's text.
- I searched D:/wt/recov outside state/ and governance/ for these patterns: `` metadata` alone ``, `metadata alone`, `facts at the moment`, `fact at the moment` and `the only look at`. The only hits are P1, P2 and P3 themselves.
- I searched protocol/ for `not-found`. The hits are SKP-V0.md's §8 entry for `skp/0.18`, its §13.2 wire shape and its §13.3 bullet, plus the commands.rs doc, a test fixture id and tests.
- I searched docs/ for `not-found|recoverable`. No hit concerns the data state.
- SKP-V0.md §13.3's third bullet makes the same claim in other words ("facts of the moment"). The architect's pair already rewrites it under ADV-2026-12-06-15 item 2.

## 3. The refused Recover, from the code at the head

**The trace** (paraphrase):
- **The list (kernel/src/recovery.rs).** At an open, `list_recoverable` → `judge(.., true)` → `Say::Offer`, because `place` is the record's own `locations.json` entry for its header's dataset. After C2, `entry` gives `Found`.
- **The entry (frontends/shell/src/project/RecoveryOffer.tsx).** `entryOf` shows R-S6 (`PROJECT_OFFER_TEXT`) with Recover and Discard.
- **Recover in the shell.** `RecoveryOffer`'s `recover` → `admitRecovered(record, key, projectDataset)` → `recoverSession`.
- **Recover in the kernel (kernel/src/recovery.rs).**
  - `recover_session` runs `judge(Some(&seen), false)`, which gives `Offer`. A project's record skips the twin check.
  - Then `adopt_bound` runs. `bindable` finds `open.uri != *uri` (the header's dataset is not the open's) and returns false.
  - That gives `SkpError::recoverable_record_not_for_this_open(&a.record)`. The record's place is never used.
- **The protocol's refusal (protocol/skp/src/v0/error.rs, `SkpError::recoverable_record_not_for_this_open`).**
  - Code: `skp.recoverable_record_not_for_this_open`.
  - Message, verbatim: `format!("[P6 placeholder] {record} is not the record for this open")`
  - Field: `record` (the project's 32-hex name).
- **The shell's handling.**
  - `admitRecovered` catches the `SkpCallError` and applies `formatRefusal` (no change to the words), then `shownRefusal` (the bound).
  - It writes the session log line `recover-refused` and returns `{kind:"refused"}`.
  - `recover` then calls `setShown(refusal)`.
  - `<RefusalBlock refusal={refusal} />` renders, with no `reopen` and no `owner`. It shows the code, the kernel's message, the `record` field, and `refusalGuidance(code)`.
- **The guidance.** It is in frontends/shell/src/admission/formatRefusal.ts, `refusalGuidance`, the case key `skp.recoverable_record_not_for_this_open`. It is row R-S10, the advisor's words under ADV-2026-11-23-39 item 1 and not the human's. Verbatim:
  `[P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made.`

**Are these words true of the case? No.**
- The kernel's message ("… is not the record for this open") is true.
- R-S10 is untrue here. It gives "right after the project is opened, before any change is made" as the condition for recovery. This user met that condition and was still refused. The real cause is that the record's dataset is not the reopened project's, and no Recover at any open of the project, as its file now stands, succeeds. No New is proposed; this goes to the advisor.

**After the refusal** (paraphrase, from the code):
- **The entry stays offered.** `recover` does not call `drop` on a refusal. The entry keeps R-S6 with Recover and Discard, and the RefusalBlock shows under the list.
- **Recover again is refused the same way.** The refusal dropped the history handle, and the `Reservation` drop removed the name from `reserved`.
- **Discard removes the record.**
  - `discard` calls `setShown(null)`, then `discardEntry` → `discard_recoverable`.
  - In the kernel, `discard_recoverable` runs `shape_of` (Project), `reserve` and `probe` (`Held`, unless another run holds it).
  - It then removes `history.jsonl` and `locations.json`, and then the folder. `discard_recoverable` never calls `judge`.
  - The reply is `{}`, and the shell calls `drop(entry.record)`. With no entries left, the offer renders nothing.

## 4. Open points (each with its evidence; I choose none)

1. **My earlier pair, which the ruling adopted, has the same weakness.** My §13.3 New and C-5 New, adopted by ADV-2026-12-06-15 item 2, say "with no look at the file system" and "the reopen that gave the handle opened the data, wherever it found it".
   - At an open, the list still probes and reads the record's own `history.jsonl` and `locations.json` (`probe` and `read_seen` in `list_recoverable`'s at-open arm).
   - In item 7's case, the data the reopen opened is the project's, not the record's.
   - P1 to P3 instead say "the data file's place" and "the project's data", and P1 and P2 name the refusal. Whether the ruled pair should be aligned is the advisor's to decide.
2. **The untrue R-S10 case does not start with C2.** At the head, a record whose dataset differs and whose place still exists is already `Found` (in `entry`, `metadata` succeeds whatever the dataset), and Recover is refused by `bindable`. C2 adds the records whose place is gone.
3. **Form texts that C2 makes untrue at an open, outside the three pairs.** Each says the list calls `metadata` on each listed record's data path, or that existence is checked by metadata at the list:
   - §2.4's bullet, as Amendment 2 item 2 added it and Amendment 4 item 7 replaced it ("calls `metadata` once on each listed record's data path, …");
   - Amendment 2 item 2's D3 row New ("existence by metadata at the list");
   - OPEN-1 (C)'s text, and Amendment 2 item 8 (c)'s bound ("one metadata call per listed record").
4. **A code comment in kernel/src/recovery.rs.** In `list_recoverable`, the comment "Every lock is released: only now is the data's place looked at." becomes untrue at an open. C2's code edits that function.
5. **The KNOWN-LIMITATIONS new item (ADV-2026-11-23-39 item 5).** It lands in Part 2 and is the advisor's wording; it is not at the head. Two of its bullets become untrue:
   - Bullet 3 says Recover is refused "after a change" and that the offer comes again. In item 7's case it is refused with no change, and refused again at each later open.
   - Bullet 2 says a session whose data cannot be found "can only be discarded". After C2, at an open, a project's record whose own place is gone is offered with Recover.
6. **Reachability is still undetermined.** Whether ordinary use can reach a differing header dataset is the gap ADV-2026-12-06-15 item 11 declares. I did not establish it.
7. **The `not-found` claim rests on code not yet written.** "`not-found` is not given there" in P1 and P2 depends on how C2's code is written. The new row asserts `Found` for one case only. Whether a test should hold that no `not-found` is given at an open is the form's to decide.

## Files read, with the part read
- **D:/wt/read-1206e**
  - state/consults/2026-12-05-b2-piece-1c-step-3-recovery-offer-recommendation-on-the-confirming-read-architect.md, whole.
  - state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-15-…-in-one-ruling.md, whole.
  - state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-39-the-recovery-offers-strings-…-worded.md, whole.
  - governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md: Amendment 2 from its head through item 2's C-5 and the D3 row; the §2.4 additions after C-5; Amendment 4 item 7's metadata texts; searches for `R-S…|C-1|C-5|bindable`, `metadata`, the headings, and `recovered only right after` under governance and state/directives.
- **D:/wt/recov**
  - protocol/skp/src/v0/commands.rs, from `ReopenQuestionKind` to the first test.
  - protocol/skp/src/v0/error.rs, from `recoverable_record_locked` to `project_machine_store_failed`.
  - protocol/skp/SKP-V0.md: §8's `skp/0.18` lines and §13 to §13.3.
  - frontends/shell/src/skp/types.ts, from `PreviousLineageFact` to the end.
  - frontends/shell/src/admission/formatRefusal.ts: its head through `fieldValue`, and the guidance cases from `engine.identity_ordinal_partitioned_unsupported` to the end.
  - frontends/shell/src/admission/RefusalBlock.tsx, whole.
  - frontends/shell/src/project/RecoveryOffer.tsx, whole.
  - frontends/shell/src/project/shownText.ts, whole.
  - kernel/src/recovery.rs: the module doc through `folder_names`'s head; `held_names` through `push`; the `Reservation` Drop.
  - kernel/src/session_history.rs: `reopened()`.
  - Searches: `RecoverableData`, `not_for_this_open`, the metadata patterns, `DatasetUri`, `reopened_as`, `not-found` under protocol/, `not-found|recoverable` under docs/, the prettier and eslint configs, and the R-S10 and KNOWN-LIMITATIONS phrases.

REPORT PATH: state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-three-doc-pairs-and-the-refused-recover-architect.md

No call was refused.
