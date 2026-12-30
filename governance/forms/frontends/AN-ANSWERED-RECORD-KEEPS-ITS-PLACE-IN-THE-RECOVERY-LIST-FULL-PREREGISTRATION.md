# A record that was discarded or recovered keeps its place in the list, so that no button moves under the pointer

Full form, filed 2026-12-30 before any code. Both form gates read the second draft and ended FAIL; their words were written into the third, and each author read that once more against its own findings (ADV-2026-12-30-09 item 2): the reviewer PASS, the architect PASS WITH NOTES. The filed text is the third draft but for this paragraph and the second point of section 10, whose first, second and third sentence are the architect's words from that read. The four reports and the third draft stand under `state/consults/gates/` and `state/drafts/`. Node: `after-discard-the-next-entrys-discard-stands-under-the-pointer`, grade S2. It rests on ADV-2026-12-28-17 items 7 to 9, on ADV-2026-12-28-19 A and on the custodian's reading, `state/consults/2026-12-28-a-second-click-after-discard-on-the-recovery-list-custodian-reading.md`. Its base is main after the piece on Layers and the spinner has merged.

**Class:** full form and both gates, by `governance/AUTONOMY.md` section 40 (ii): the two new sentences tell the user what became of changes that were kept for them.

## 1. What is wrong

The app lists the unsaved changes that an earlier session left, each with Recover and Discard. Discard asks nothing first, and nothing brings the record back: it is irreversible in ADR-006's sense, and neither the button nor the new sentence says so (walkthrough row AI2 asks the human about it). When a record has been discarded, its line goes, and the next record's Discard stands where the first one was. A second click at the same point then removes the next record.

## 2. What changes, in `frontends/shell/src/project/RecoveryOffer.tsx` alone

1. **An answered entry stays.** After a Discard or a Recover that succeeded, the entry keeps its place with its words, without its two buttons, and with one of two new sentences below the words.
2. **The place keeps its height.** The entry's height is read when its button is pressed, and the line is given that height as its least. The sentence can make the line taller, never shorter. So the answer itself moves no entry below it up. What leaves above the list, and the panel's scroll bar, still can (section 10).
3. **The answered lines leave once no entry with a button is left** (ADV-2026-12-28-19 A item 1), and the list then stands or goes as it does today: it goes, unless the line on more unsaved sessions is on it, and then the heading and that line stay. With one entry the list behaves as today.
4. A refused Discard, a refused Recover and a cancelled Recover change nothing: the entry keeps its buttons, and the refusal or the note stands where it stands today. A call that is never answered leaves the list switched off, as today.

**The two new sentences,** each whole in the code and with no slot (item 2 there):

- after a Discard: `[P6 placeholder] These changes were discarded.`
- after a Recover: `[P6 placeholder] These changes were recovered.`

They are placeholders like the others of this list, and stand on the list for the human's sitting (item 4 there).

**What does not change:** the calls to the kernel, their order and their number; what is written to the session log; when Recover is switched off; what Recover applies.

## 3. What stands today that the piece meets

| Place | What it says | What becomes of it |
|---|---|---|
| test `discard_calls_the_kernel_and_drops_the_entry` | one of two entries is left | it counts the entries that have a Discard; its name stays |
| test `an_entry_leaves_the_list_once_recover_succeeds` | the same for Recover | the same; its recorded mutation is written again, "the entry keeps its buttons", and run again |
| the suite `frontends/shell/e2e/recover.mjs`, twice | no entry is left after the only one was answered | holds unchanged, by point 3 of section 2 |
| walkthrough rows AI1, AI2, AI3 (d), AI4 and AI6 | after the one entry was answered the offer is gone | hold unchanged, by the same point: each has one entry |
| the head of RecoveryOffer.tsx | one ruling is the source of every string | the two new sentences get theirs, ADV-2026-12-28-19 A item 2 |

**Why the lines leave with the last button:** the app asks for the start's list once for each load of its page. Taken word for word, "until the list is next asked for" would keep the answered lines, and the heading that speaks of unsaved changes, in Layers until the page is loaded again. The rows AI2 and AI6 and the suite would then be wrong.

**Left as it is, and not cured here** (item 1 there): the list of the start and the offer of an opened project can stand one below the other. When the last entry with a button of the first is answered, that list leaves and the second moves up. No file but the ones named in section 6 changes for it.

## 4. Predictions, each with the way it fails

- **D1.** After Discard of the first of two entries, a second click at the same point calls the kernel for no record. It fails if a second discard or a recover is asked for.
- **D2.** After Recover of the first of two entries, a second click at the same point touches no record, unless the Recover took something away above the list (section 10). It fails as D1 does.
- **D3.** No button of an entry that still has its buttons stands higher after the answer than before it, at both widths of the panel, 200 and 260 px, unless something above the list has left, the panel's scroll bar has come or gone, or the case at the end of section 3 has come. It fails if one does in any other case.
- **D4.** With one entry alone, Discard and Recover leave the region as they do today. It fails if an answered line stays, if the heading stays with no line on more sessions, or if the heading or that line goes where it stands today.

## 5. Tests, each with its mutation

| Test | Mutation that turns it red |
|---|---|
| U1, unit: after Discard of the first of two, two entries stand, the first with no button and with the sentence | the entry is taken out of the list, as today |
| U2, unit: the same after Recover, with the other sentence | Recover's branch takes the entry out |
| U3, unit: when the last entry with a button is answered, the offer is gone; with `more` true the heading and the footer stay and no answered line does | the condition of point 3 counts every entry |
| U4, unit: a refused Discard, a refused Recover and a cancelled Recover each leave both buttons and no sentence | the entry is marked whatever the reply is |
| U5, unit: the least height is the height read at the press, from a stand-in for the layout | the height is read after the buttons have gone |
| A1, the app, Layers at 260 px: two records in one store; a real click on the first Discard; once the page shows its answer (one Discard is left and it is switched on), a second real click at the same point; then, with no call under way, the Console has one `discard_recoverable` row and no `recover_session` row, the second record's folder is on disk, its buttons stand, and none of them stands higher than before the first click | the change of the piece taken out: a second `discard_recoverable` row |
| A2, the app, Layers at 200 px: the same on the first Recover, with Save project in the panel before the press; the Console has one `recover_session` row and no `discard_recoverable` row (a Recover keeps the folder, so the folder proves nothing here) | the change of the piece taken out: a second `recover_session` row |

A1 and A2 are two more steps of `frontends/shell/e2e/recover.mjs`, on the store that the suite makes for itself. Each click is a mouse press at coordinates read before the first one. After the second the suite waits a stated time before it counts the rows. The width is set by the splitter. The file opened before A2 shows no "Declare an identity column…". A2 has Save project there before the press, since that is the case in which nothing comes in above the list: at the base the next record's Recover then covers the pressed box whole, at both widths of the panel (item 3 there; the second preview of Layers measured it at the style sheet that this piece is built on). The suite then says how long it was from the first click to the answer on the page, the shell's own time included, as a fact and not against a target.

## 6. Size

RecoveryOffer.tsx 35 lines, its unit test 100, recover.mjs 110. Three files, 245 lines added plus removed; the ceiling is 260.

`frontends/shell/e2e/README.md` is held by other pieces, so its section on this suite gets its two sentences in a later light batch. In the same batch: the two sentences in walkthrough row AI8, the row for strings that no other row shows, and the comment under limitation item 76, which says that a Recover drops the entry.

## 7. Stops

- The kernel, the protocol, App.tsx or a style file would have to change: stop, to the advisor.
- A second click in A1 or A2 reaches a record: the piece does not do what it is for; stop.
- A suite step that is green today turns red: stop.
- With the change taken out, A1 or A2 stays green: stop, the test proves nothing.
- A button of a later entry stands higher after an answer in A1 or A2: stop.

## 8. The three postures

Nothing changes in what the app exposes, in how the data plane admits a consumer, or in what the page may call. Both build gates say it again against the built code.

## 9. The human's three rules for the shell

- "An operation says which records it will use, and how many when that is known, beside its button.": each button stands under the words of its own record, as today.
- "Scrolling never changes a control that is not open.": no control here answers to scrolling.
- "Opening a tool never moves the map.": the list opens nothing; Recover opens its data as today.

## 10. What the list does not hold, and is said

- **What a Recover brings above the list.** A Recover that opens data puts Save project above the list where it was not there before, and the whole list moves down. The second preview of Layers measured this on the first of two entries: no button stands at the pressed box, and the next Recover is clear of it by 1 px at 200 px and by 16 px at 260 px. Both were measured without this piece. This piece holds the list's own lines alone (ADV-2026-12-28-19 A item 3).
- **What leaves above the list.** After a file with no identity column was opened with Open GeoParquet, an offer to declare one can stand above the list, for as long as that open is the one on the map. A Recover puts its own open on the map, that offer leaves, and the whole list moves up by its height. When that offer was unfolded, a later entry's button may come to the pressed place. The list can also move up when a refusal leaves and the panel no longer needs its scroll bar. Both are read in the code, not run, and this piece does not hold them.
- **A panel scrolled to its end.** When something below the pressed line leaves, the content moves down, and a button of an entry above can come under the pointer. Read in the code, not measured.
- **How long an answered line stays.** While another entry keeps its buttons, it stays until the page ends, also after other files were opened.
- **The entry's own words stay as they were.** An entry that could only be discarded still says "Discard removes them from this computer." above the new sentence, with no Discard beside it.

## Amendment 1, 2026-12-30: one more case that this piece cures, named by ADV-2026-12-30-11 item 1

Pull request 521 adds one layout to the fault of section 1. In the words that the ruling fixes for the record:

After Discard, the other entry's Discard covers the pressed box whole at both widths. It does so at the base too, but for one case: at 200 px, with Save project in the panel before, in a window of 1366 x 768. There the base leaves 28 px between them, so this is new. It is computed from the measured boxes, not pressed.

By the same item this piece is built at once after that merge and waits behind no other piece. No section above is edited and nothing is added to the change: sections 2 and 4 already hold every Discard and every Recover of the list, at both widths.

## Amendment 2, 2026-12-30: after the two build gates, by ADV-2026-12-30-18

No section above is edited.

**What section 10 lacks.** The words of the page that the ruling lets stand:

Four more cases, read in the code and not run, are not held by this piece: a click on a control above the list that then leaves, such as an answer to the reopen question; an open in the panel above that ends between two clicks in the list; the start's list and a project's offer, when one of the two leaves; and a panel made narrower, or a page zoom changed, between a press and its answer, after which the answered line can be less tall than it was with its buttons, so that the entries below it come up. The last one is a way in which prediction D3 can fail that D3 does not name.

The first and the third have a node of their own, `a-click-above-the-recovery-list-or-in-its-other-list-brings-a-button-under-the-pointer`.

**How the build gate closed.** Both build gates read a107b9948c73d9f882c6585071b72684f017d7f1. The architect: PASS WITH NOTES. The reviewer: FAIL on one finding, the words of one source comment. The ruling did not close it by AUTONOMY section 31 alone, since the same commit takes two places of the architect's as well. One commit of comments, 88688eb454b4a4f03d4cba2a318cda44c2148736, holds the three places in the ruled words and changes no line of code; with it the piece has 260 of 260 lines. The reviewer read that commit once: PASS WITH NOTES, nothing blocking. There is no third read. Its two notes, on the comment above `DISCARDED_TEXT` and on the words "copied by script", go to the later light batch.

The reports: `state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-build-gate-reviewer.md`, `state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-build-gate-architect.md` and `state/consults/gates/2026-12-30-an-answered-record-keeps-its-place-second-read-reviewer.md`.

## Amendment 3, 2026-12-30: the measurements before the merge, by ADV-2026-12-30-18 items 5 and 8

No section above is edited. Run by the project's tester at 88688eb454b4a4f03d4cba2a318cda44c2148736, the head with the ruled comments; the report: `state/consults/gates/2026-12-30-a-second-recover-and-the-boxes-beside-the-recovery-list-tester-report.md`.

**The first and the third case of Amendment 2, measured** at 1366 x 768 with Layers at 260 and at 200 px, one press each:
- The question of a reopened project above a start's list of two entries. After "Do not open" at 260 px the second entry's Recover stands under the pointer. In the five other cases (that answer at 200 px, "A copy" and "The same project" at both widths) no control does; the nearest is 3.5 px away.
- The start's list and an opened project's list. After a Discard in either, at both widths, no control stands under the pointer; the nearest is 18.5 px away.

These boxes hold for these sizes and these records alone.

**A second Recover,** with two and with three records: the last record's data, filter and fill stand on the map, nothing is asked, and after a normal end no record is left. By reading, this piece does not change it; its node is `a-second-recover-takes-the-first-recovered-changes-off-the-map-unasked`.

**The grades and the sentences,** by ADV-2026-12-30-21: the second Recover stays S2, the click above the list is S3, and each gets a bullet in limitation item 76 in that ruling's words. They go in with the later light batch, since section 6 leaves this piece no line for them; the merge does not wait for them.

**The checks at that head:** all eight green.
