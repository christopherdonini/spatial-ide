# PR 370, the recovery offer: a draft of Part 2's words for the advisor (lead-data, ADV-2026-12-07-19 items 1 to 3)

*Lead-data's final message, saved by the custodian with the harness indent removed (23027 bytes, sha256 62d007be27a88c0de8faa2e14368db74baca54743871c4caa78ec9636f421ea7). Lead-data ran on Opus, reading only. Nothing of it is committed before the advisor rules (ADV-2026-12-07-19 item 3); this file is not yet in the repository's history.*

---

P2 WORDS DRAFT: 5 PARTS; MARKED UNTRUE: the new item's bullet 2, the new item's bullet 3, OP-R4; EMPTY PLACES: 2; OPEN: O-1 the new item's number (76 or 80), O-2 the items' comments, O-3 bullet 1's condition, O-4 where the two sentences go, O-5 J, O-6 the operator Part's unworded text and Part AD's OP6 sentence, O-7 item 43 and the route case

Labels. Text marked (verbatim) is byte-copied from a read: the rulings and the form on main at df7b24a6 (D:/wt/read-1207e), the code at 8f35b2ab (D:/wt/read-p2bg). Everything else is paraphrase. No replacement wording is proposed anywhere in this draft (ADV-2026-12-07-19 item 2).

Later rulings searched (by item number, OP-R, R-S10, ADR-036, "new item", "item 76"; the form's amendments after Amendment 4, every `recovery-offer` directive, and the 2026-12 directives):
- Items 43 and 70: no later re-wording. The form's Amendment 13 item 5 and ADV-2026-12-05-41 item 2 only point back to ADV-2026-11-23-39.
- The new item: Amendment 74 item 10 says bullets 2 and 3 become untrue and the advisor rules the item's words again. ADV-2026-12-07-04 item 5 gives the number and item 6 says those two bullets' words are owed. Neither one re-words the text, so the 2026-11-23 text is copied below.
- The ADR-036 note: Amendment 13 item 4 makes ADV-2026-11-23-38 item 8's text replace lead-data's draft. Nothing later.
- The operator rows: Amendment 74 item 9 and ADV-2026-12-06-27 item 12 read OP-R4 as about a start. Amendment 74 item 10 and ADV-2026-12-06-27 item 12 say Part 2's walkthrough rows take R-S10's new words (ADV-2026-12-06-25 item 3).
- No two rulings differ on the text of any part.

---

PART 1. KNOWN-LIMITATIONS item 43 and item 70

**1a. Item 43**
Ruling: state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-39-the-recovery-offers-strings-r-s1-to-r-s12-and-known-limitations-items-43-70-and-the-new-item-worded.md, item 3. Two spans change, and every other sentence of the item stays byte for byte. The ruling says `<N>` is the new item's number. See Part 2 and O-1.

New title (verbatim, ruling item 3):
````text
**43. A crash leaves the session's filter and style changes on this machine, and the app offers them back later.**
````
New sentence (verbatim, ruling item 3):
````text
If the app crashes or is ended from outside, the file stays. The app offers it back the next time it starts or, for a saved project, when that project is next opened; items 70 and <N> say when it does not. Discard removes it, and until you answer, it stays.
````
Where it lands: `KNOWN-LIMITATIONS.md` at 8f35b2ab, line 444. That one line holds the item's title and body. Two spans inside it are replaced:
- The title span. Old, verbatim: `**43. A crash leaves the session's filter and style changes on this machine, and nothing offers them back yet.**`
- The sentence span. Old, verbatim: `If the app crashes or is ended from outside, the file stays, and this version neither offers to recover it nor removes it.`

Lines 445 and 446 (the item's comments) follow. See O-2.

**1b. Item 70**
Ruling: the same file, item 4 ("whole, in place of its present title and paragraph").
````text
70. **A project's session history that an earlier run left is offered back when the project is opened again only if it holds changes that were not saved.**
    When a project is saved, the session history of that open is kept under the project's own identity in the `sessions` folder of item 43. If the app crashes, that folder stays. Opening the project in a later run reads it. If it holds changes that were not saved, the app offers them back, with Recover and Discard. If it holds none, the app clears it at that open, with no question: the save it records wrote its changes to the project file. While the offer is unanswered, or while another window of the app holds that history, the later run's steps go to a record of their own, and a save of the project shows the line that the session history holds no saved-here mark for the save. A history from which nothing can be recovered, or that a later version of the app made, is listed with Discard only. A project opened again in the run that saved it continues that run's history for the project, when it has one, and makes no file of its own.
````
Where it lands: `KNOWN-LIMITATIONS.md` at 8f35b2ab. It replaces line 538 and line 539:
- line 538, verbatim: `70. **A project's session history that an earlier run left is not read, continued or mentioned when the project is opened again.**`
- line 539, which begins verbatim `    When a project is saved, the session history of that open is kept under the project's own identity` and ends verbatim `and makes no file of its own.`

The comment on line 540 follows. See O-2.

---

PART 2. The new KNOWN-LIMITATIONS item

Ruling: the same file, item 5. The 2026-11-23 text stands; see the search above. Number: 76, by ADV-2026-12-07-04 item 5 and the form's Amendment 79 item 9 ("76 ... as long as it is free on the branch"):
- At 8f35b2ab the items run 75 (line 558) and then 77 (line 562), and the highest number is 79 (line 570). So 76 is free.
- The brief's rule, one more than the highest number, would give 80. See O-1.
- The ruled text below keeps `<N>` as the ruling writes it.

The fence is split so that each marked bullet has its UNTRUE line under it. The four fences joined in order are the ruling's text, byte for byte.

````text
<N>. **After a crash the app offers a session's changes back, but not everything is restored and not every session is listed at once.**
    - Recovering restores the applied filter and each style value. It does not restore the filter editor's clauses or the map view.
````
(The first bullet's second sentence depends on a condition of ruling item 6. See O-3.)

````text
    - A session whose data cannot be found or read can only be discarded, and no re-link is offered.
````
UNTRUE AT 8f35b2ab (paraphrase): at a project's open, a record that is offered is listed `found` with no look at the data. So a saved project's record whose data moved is offered with Recover, and Recover through the reopen that re-linked it is accepted. Discard-only for data not found happens only at a start, for an `unsaved-` record.
- `entry`, kernel/src/recovery.rs (verbatim): `Say::Offer if judged.at_open => RecoverableData::Found {},`. The start's arm alone calls `std::fs::metadata` and gives `RecoverableData::NotFound {}`.
- SKP-V0 §13.3 (verbatim): "At an open, a record that is offered is `found`, with no look at the data file's place: the reopen that gave the handle opened the project's data, wherever it found it, and `recover_session` with that handle opens nothing and refuses a record whose dataset is not the open's."
- K-C49, `a_projects_record_whose_data_moved_is_offered_as_found_at_the_reopen_that_relinked_it` in kernel/tests/recovery_crash.rs. It opens with `"relink"` set to the moved file, asserts `RecoverableData::Found {}` and accepts the Recover.
- The re-link is offered by the project's open (item 73), before the list.
- The shell's Discard-only branch is `entryOf` in frontends/shell/src/project/RecoveryOffer.tsx (verbatim): `if (data.state === "not-found") return { record: item.record, text: fill(NOT_FOUND_TEXT, { file }), file, recoverable: false };`. Only a start's entries reach it.
- The form's Amendment 74 item 10 says why: C2.

````text
    - A project's offered changes can be recovered only right after the project is opened, before any change is made. After a change, Recover is refused and says so, and the offer comes again when the project is next opened.
````
UNTRUE AT 8f35b2ab (paraphrase): right after the open and before any change, Recover with that open is still refused with `skp.recoverable_record_not_for_this_open` when the record's header dataset is not the open's. The guidance then shown is R-S10's new text, which says that a second refusal right after an open leaves Discard only. Under C2, such a record is listed `found` at the open even when its own place is gone. The form's Amendment 74 item 7 says it is not known whether that case arises in ordinary use (a declared gap).
- `bindable`, kernel/src/recovery.rs, which `adopt_bound` calls (verbatim): `open.reopened_as.as_ref() == Some(project)` / `&& open.uri == *uri` / `&& open.bound.is_none()` / `&& !holds`. A false result returns `not_here()`, which is verbatim `SkpError::recoverable_record_not_for_this_open(&a.record)`.
- SKP-V0 §14.3 (verbatim): "**A handle** must be an open of the record's project (reopened as that project), of the header's dataset, holding no record and bound to no project; otherwise `skp.recoverable_record_not_for_this_open`."
- R-S10 in `refusalGuidance`, frontends/shell/src/admission/formatRefusal.ts (verbatim): "[P6 placeholder] These changes can be recovered only right after the project is opened, before any change is made, and only when they were recorded for the data this project now opens. If Recover is refused again right after an open, they can only be discarded."
- This bullet carries R-S10's old line (the form's Amendment 74 item 4). Amendment 74 item 10 says why it is now untrue: C2 and R-S10's new words.

````text
    - A start examines at most 64 unsaved sessions and lists those it can offer; the others are examined at a later start, as examined ones are recovered or discarded, or leave as the bullets below say.
    - A session whose changes were moved into a saved project's session history, as after a crash during a save, is not listed at a start. It is offered as that project's when the project is next opened, and it is removed when that project's history is recovered, discarded or cleared. Until then it takes one of the 64 places.
    - A session that never saved is not listed at a start, and the start says that more are kept, while another window of the app holds a saved project's session history made from the same data at the same place, while the app cannot read one of the saved projects' session histories that could hold it, or while more than 256 saved projects' session histories are kept on this computer. Each such session also takes one of the 64 places. A saved project's session history with no change after its last save leaves when that project is next opened. One with changes after it leaves when its offer there is answered, as item 70 says.
    - When more than 256 sessions that never saved are kept, when another window of the app is listing its sessions at that moment, or when the session it was moved from cannot be locked or read, a saved project's session history that is recovered, discarded or cleared may leave behind that session. It is then listed at a later start, and holds only changes the project's history held.
````
Where it lands: `KNOWN-LIMITATIONS.md` at 8f35b2ab, as its own block in the file's item form (title line, indented body, comment, blank line).
- It goes right before line 562, verbatim `77. **Problems lists the same kinds of report the attention strip shows, and no others.**`
- That puts it after item 75's comment (line 560, which ends verbatim `That a Cancel stops the open before an online-only file has finished downloading is not claimed by any code: it has not been observed. -->`) and the blank line 561.
- If O-1 gives 80, it goes after line 572, the file's last line, which is item 79's comment.

---

PART 3. The operator Part's rows

Sources:
- The rows OP-R1 to OP-R3 are §9's, unchanged by the form's Amendment 4 item 10.
- Amendment 4 item 10 replaces §9's OP-R4 line with its New fence, which adds OP-R5 and OP6.
- The form's Amendment 10 item 3 says the Part lands whole: OP-R1 to OP-R5 and OP6, with one blank log.
- Amendment 4 item 10 says none of these is the advisor's or the human's wording.

From §9, Operator (verbatim):
````text
  - OP-R1: crash, start, offer, Recover.
  - OP-R2: Decline, then the next start offers nothing.
  - OP-R3: crash with a saved project, then reopen and the offer.
````
From Amendment 4 item 10, its New fence, split at OP-R4 (verbatim; the two fences joined are that fence):
````text
  - OP-R4: data moved, then not found, Discard only.
````
UNTRUE AT 8f35b2ab (paraphrase): at a project's open, no entry is given as not found. A project's record whose data moved is offered `found` with Recover. Recover through the reopen that re-linked it is accepted, and it is refused with R-S10 only when the header dataset is not the open's. "Not found, Discard only" happens only at a start, for an `unsaved-` record.
- The code is the same as for the new item's bullet 2: `entry` (verbatim `Say::Offer if judged.at_open => RecoverableData::Found {},`), K-C49 and `entryOf`'s `not-found` branch.
- The form's Amendment 74 item 9 and ADV-2026-12-06-27 item 12 read this row as about a start (class 2, not edited).

````text
  - OP-R5: save a project, make no change, crash; reopen it: no offer, and the next change and save show no withheld mark (Amendment 4 item 2).
  - OP6 (moved from the 1c form, `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md:778`, by ADV-2026-11-23-16 item 8): crash, then the recovery offer. It is run in this Part, and its log starts blank.
````
(The path-and-line cite inside OP6 is the form's own text, copied as it stands.)

R-S10's old words: none of OP-R1 to OP-R5 or OP6 carries them.
- The walkthrough at 8f35b2ab has no OP-R row, and no row holds R-S10's text, old or new. The only hit for R-S10's text in the branch's tracked files outside the directives is `refusalGuidance`.
- So no row is marked for R-S10. ADV-2026-12-06-27 item 12 still applies to whatever text the rows' expected outcomes get. See O-6.

Where it lands: `frontends/shell/MANUAL-WALKTHROUGH.md` at 8f35b2ab, as a new Part at the end of the file.
- It goes after Part AH (`## Part AH — open a file whose own id column cannot serve by row position, for this session only: ...`) and Part AH's `## Result log`.
- So it follows the file's last line, line 2168, which begins verbatim `- **AH8 (the number of the last amendment you read; the refusal's code;`.
- §9 gives the Part "the letter after the last on the base". The last Part heading on the branch is AH (paraphrase of the rule applied: AI).
- The Parts around it: Part AH before it, nothing after it.
- Part AD (`## Part AD — save a project into a folder under OneDrive and open it again: ...`) names OP6. See O-6.

---

PART 4. The ADR-036 note

Ruling: state/directives/2026-11-23-advisor-ruling-adv-2026-11-23-38-the-recovery-offers-seven-points-after-attempt-7-as-the-gate-recommends-k-c34-a-second-mutation-the-adr-036-notes-words.md, item 8. It is carried by the form's Amendment 13 item 4, which says it replaces lead-data's draft. `<date>` stays a placeholder: it is filled with the landing commit's date.
````text
## Note <date> — what the recovery offer clears unasked, the record a first save moved from, and what a start withholds (b2-piece-1c-step-3-recovery-offer)

*Appended after acceptance, from the piece's form (`governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`, Amendment 10 item 9). The words are the advisor's wording, under the delegation of 2026-11-13 (ADV-2026-11-23-29 item 6 and ADV-2026-11-23-38); they are not the human's. The text above is unchanged, Amendments 1 to 4 included.*

1. **A project's record with nothing after its last save** (§9, the bullet on when a history is cleared). When a project is opened, a record of it that another run left is cleared, with no offer, if no other run holds it, as a running session or a listing does, its header names no action this version lacks, its kept lines hold a `saved-here` mark with no step after the last one and hold no `restored` mark, and the reader refuses no line of it but a torn last one. Its steps reach the project file that mark followed, and a normal end of the run that left it would have cleared it. A project's record folder that holds no `history.jsonl` is removed at that open too, with no offer: it holds no step.
2. **The `unsaved-` record a first save moved from** (Amendment 1, item 5). When a project's record is recovered, declined, or cleared at the project's open, an `unsaved-` record is removed with it if its `locations.json` is the project record's byte for byte, the reader accepts its header, and either it holds at least one kept step and its kept step ids, in order, are the first kept step ids of the project's record, or neither record holds a step. It stays when another run holds it, as a running session or a listing does, when it cannot be locked or read, or when it is not among the first 256 `unsaved-` records examined. It is then listed at a later start, once the project's record is gone, and holds only steps the project's record held.
3. **What a start withholds** (§9, the bullet on a session that never saved). A start does not offer a session that never saved whose `locations.json` is, byte for byte, that of a project's record that another run holds or that the start cannot lock or read. It offers no session that never saved while more than 256 project records hold a `locations.json`, or while one of them cannot be examined. When it withholds a session, it says that more are kept. A session whose steps a project's record already holds is not offered at a start either: it is offered as that project's when the project is opened, or cleared with that project's record as item 1 says (Amendment 1, item 5).
````
Where it lands: `docs/adr/ADR-036-project-folder-step-record-and-dataset-reference.md` at 8f35b2ab, after line 307, the file's last line. That line belongs to Amendment 4 (heading on line 303).
- It begins verbatim `1. An open made by reopening a saved project (`Projects::open_project` in `kernel/src/project/mod.rs`) does not keep a dataset reference identity minted for it.`
- It ends verbatim `For every other open, Amendment 2, item 3, stands as written.`
- Each earlier section heading in the file has a blank line before it.
- Nothing here is marked. Ruling item 10 gives the clause-by-clause check of the note to Part 2's gates, and I make no gate here.

---

PART 5. Where each part lands
Summarised from the "Where it lands" lines above (paraphrase):
- Item 43: KNOWN-LIMITATIONS.md line 444, two spans replaced in place.
- Item 70: KNOWN-LIMITATIONS.md lines 538 and 539 replaced.
- The new item: before line 562 (item 77) if it is 76; after line 572 if O-1 gives 80.
- The operator Part: MANUAL-WALKTHROUGH.md, a new Part after Part AH's result log (line 2168, the last line).
- The ADR-036 note: ADR-036 after line 307, after Amendment 4.

---

THE TWO EMPTY PLACES
Neither ruling names the item that takes its sentence (O-4). As a draft place only, both go in the new item, after its seventh bullet (the line beginning verbatim `    - When more than 256 sessions that never saved are kept,`), in this order:

[ADVISOR'S SENTENCE: ADV-2026-11-28-17 item 8, the sentence that when the list of recoverable changes is refused the app shows no offer and says nothing, and that the session log has a line]
- Ruling: state/directives/2026-11-28-advisor-ruling-adv-2026-11-28-17-the-recovery-offers-part-1-the-architects-names-two-skp-v0-texts-r-s13-j-a-node-the-discard-line-in-the-log.md, item 8. ADV-2026-12-07-04 item 6 says it is owed.
- Pointer, not wording: the `useEffect` in `RecoveryOffer`, frontends/shell/src/project/RecoveryOffer.tsx. Its comment (verbatim): "A refused or failed list shows no offer: the records stay where they are. A typed refusal writes one `recover-list-refused` line, whether or not the offer is still mounted when it arrives, and any other failure writes none."

[ADVISOR'S SENTENCE: ADV-2026-12-07-18 item 14, the route sentence for KNOWN-LIMITATIONS]
- Ruling: state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-18-pr-370-part-2-k-c51-a-timed-row-in-another-shape-the-words-class-8-the-route-note-the-trailers-and-g3-on-pr-365.md, item 14 (also the form's Amendment 81 item 1).
- Pointer: `reserve` in kernel/src/recovery.rs refuses a record this run holds as unknown (verbatim `if held_names(&state).iter().any(|n| n == record) {` / `return Err(unknown(record));`). `adopt_new` pushes the record into this run's records before its `opened` reply.

---

OPEN
- O-1. The new item's number. ADV-2026-12-07-04 item 5 and the form's Amendment 79 item 9 give 76 while it is free on the branch, and it is free at 8f35b2ab. The brief's rule (one more than the highest, 79) gives 80. ADV-2026-12-07-19 item 1 says "as the branch then gives it". I drafted the place for 76. This is for the advisor. On main at df7b24a6, KNOWN-LIMITATIONS holds no item 76 (its only item above 75 at a line start is 85). Under ADV-2026-12-07-04 item 5 the number is read again at the merge-in.
- O-2. The items' comments. ADV-2026-11-23-39 items 3 and 7 say that each item's comment says the words are the advisor's, names the ruling, and names the code by symbol. No ruling gives those comments' words, for item 43 (lines 445 and 446), item 70 (line 540, whose symbols map the old text) or the new item. No text is given here.
- O-3. The new item's first bullet. ADV-2026-11-23-39 item 6 makes its second sentence depend on whether the filter editor's clauses are restored (form §2.7). I found no record that settles this.
  - Pointer: `handleRecovered` in frontends/shell/src/App.tsx commits each recovered filter step as verbatim `apply({ action: "filter.apply", params: { filter } });` and dispatches no `filter.clauses.set`.
  - I did not read what a `filter.apply` transition does to the cards.
- O-4. Which KNOWN-LIMITATIONS item takes each advisor sentence. ADV-2026-11-28-17 item 8 and ADV-2026-12-07-18 item 14 name none. The place given above is a draft place.
- O-5. J. ADV-2026-11-28-17 item 8 also asks whether J's fact needs a sentence if its node is not done. ADV-2026-12-07-04 item 6 says "with what follows for J". ADV-2026-12-07-19 gives it no empty place, so none is drafted.
- O-6. The operator Part beyond its row labels. §9 and Amendment 4 item 10 give only the row labels. No ruling or form text found words the Part's heading, its opening paragraph, a Before line, the Step and Expected-outcome cells, or its Result log. ADV-2026-12-06-27 item 12 (R-S10's new words) applies to those cells when they are worded.
  - Part AD's opening paragraph on the branch holds verbatim `OP6 joins this Part with step 3.` That sentence stops being true once OP6 lands in the new Part (ADV-2026-11-23-16 item 8; the 1c form's Amendment 78). No ruling words its change.
- O-7. Item 43's new clause "until you answer, it stays" (verbatim) and the route case of ADV-2026-12-07-18 item 14. There, a normal end clears the record after a refusal that follows an `opened` reply, with no word to the user. This is named for the advisor's check when it writes that sentence. No text is given.

REPORT PATH: state/drafts/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-words-draft-lead-data.md
sha256: none. I wrote no file; the custodian files this message.

No call was refused.
