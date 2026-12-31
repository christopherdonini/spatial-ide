# A record that was discarded or recovered keeps its place in the list, so that no button moves under the pointer

Second draft of the full form, by the custodian, 2026-12-30, with the answers of ADV-2026-12-28-19 A written in, for its two form gates. Not a filed form: nothing is built from it. Node: `after-discard-the-next-entrys-discard-stands-under-the-pointer`, grade S2. It rests on ADV-2026-12-28-17 items 7 to 9, on ADV-2026-12-28-19 A and on the custodian's reading, `state/consults/2026-12-28-a-second-click-after-discard-on-the-recovery-list-custodian-reading.md`. Its base is main after the piece on Layers and the spinner has merged.

**Class:** full form and both gates, by `governance/AUTONOMY.md` section 40 (ii): the two new sentences tell the user what became of changes that were kept for them.

## 1. What is wrong

The app lists the unsaved changes that an earlier session left, each with Recover and Discard. Discard asks nothing first, and nothing brings the record back. When a record has been discarded, its line goes, and the next record's Discard stands where the first one was. A second click at the same point then removes the next record.

## 2. What changes, in `frontends/shell/src/project/RecoveryOffer.tsx` alone

1. **An answered entry stays.** After a Discard or a Recover that succeeded, the entry keeps its place with its words, without its two buttons, and with one of two new sentences below the words.
2. **The place keeps its height.** The entry's height is read when its button is pressed, and the line is given that height as its least. The sentence can make the line taller, never shorter. So the entries below it can move down, away from the pointer, and never up under it.
3. **The list leaves as it does today once no entry with a button is left** (ADV-2026-12-28-19 A item 1). With one entry the list behaves as today.
4. A refused Discard or Recover changes nothing: the entry keeps its buttons, and the refusal stands where it stands today.

**The two new sentences,** each whole in the code and with no slot (item 2 there):

- after a Discard: `[P6 placeholder] These changes were discarded.`
- after a Recover: `[P6 placeholder] These changes were recovered.`

They are placeholders like the others of this list, and stand on the list for the human's sitting (item 4 there).

**What does not change:** the calls to the kernel, their order and their number; what is written to the session log; when Recover is switched off; what Recover applies.

## 3. What stands today that the piece meets

| Place | What it says | What becomes of it |
|---|---|---|
| test `discard_calls_the_kernel_and_drops_the_entry` | one of two entries is left | it counts the entries that have a Discard; its name stays |
| test `an_entry_leaves_the_list_once_recover_succeeds` | the same for Recover | the same |
| the suite `frontends/shell/e2e/recover.mjs`, twice | no entry is left after the only one was answered | holds unchanged, by point 3 of section 2 |
| walkthrough rows AI2 and AI6 | after Discard of the one entry the offer is gone | hold unchanged, by the same point |

**Why the lines leave with the last button:** the app asks for the start's list once in a run. Taken word for word, "until the list is next asked for" would keep the answered lines, and the heading that speaks of unsaved changes, in Layers until the app is started again. The rows AI2 and AI6 and the suite would then be wrong.

**Left as it is, and not cured here** (item 1 there): the list of the start and the offer of an opened project can stand one below the other. When the last entry with a button of the first is answered, that list leaves and the second moves up. No file but the ones named in section 6 changes for it.

## 4. Predictions, each with the way it fails

- **D1.** After Discard of the first of two entries, a second click at the same point calls the kernel for no record. It fails if a second discard or a recover is asked for.
- **D2.** After Recover of the first of two entries, a second click at the same point touches no record. It fails as D1 does.
- **D3.** No button of an entry that still has its buttons stands higher after the answer than before it, at both widths of the panel, 200 and 260 px, unless something above the list has left or the case at the end of section 3 has come. It fails if one does in any other case.
- **D4.** With one entry alone, Discard and Recover leave the region as they do today. It fails if a line or the heading stays.

## 5. Tests, each with its mutation

| Test | Mutation that turns it red |
|---|---|
| U1, unit: after Discard of the first of two, two entries stand, the first with no button and with the sentence | the entry is taken out of the list, as today |
| U2, unit: the same after Recover, with the other sentence | Recover's branch takes the entry out |
| U3, unit: when the last entry with a button is answered, the offer is gone | the condition of point 3 counts every entry |
| U4, unit: a refused Discard leaves both buttons and no sentence | the entry is marked before the reply is read |
| U5, unit: the least height is the height read at the press, from a stand-in for the layout | the height is read after the buttons have gone |
| A1, the app: two records in one store; two real clicks at one point on the first Discard; the second record's folder is still on disk and its buttons stand | the change of the piece taken out |
| A2, the app: the same on the first Recover, with Save project in the panel before the press | the same |

A1 and A2 are two more steps of `frontends/shell/e2e/recover.mjs`, on the store that the suite makes for itself. Each click is a mouse press at coordinates read before the first one. A2 has Save project there before the press, since that is the case in which nothing comes in above the list: at the base the next record's Recover then covers the pressed box whole, at both widths of the panel (item 3 there; the second preview of Layers measured it at the style sheet that this piece is built on). The suite then says how long the kernel took to answer the first Discard, as a fact and not against a target.

## 6. Size

RecoveryOffer.tsx 35 lines, its unit test 90, recover.mjs 90. Three files, 215 lines added plus removed; the ceiling is 260.

`frontends/shell/e2e/README.md` is held by other pieces, so its section on this suite gets its two sentences in a later light batch.

## 7. Stops

- The kernel, the protocol, App.tsx or a style file would have to change: stop, to the advisor.
- A second click in A1 or A2 reaches a record: the piece does not do what it is for; stop.
- A suite step that is green today turns red: stop.

## 8. The three postures

Nothing changes in what the app exposes, in how the data plane admits a consumer, or in what the page may call. Both build gates say it again against the built code.

## 9. The human's three rules for the shell

- "An operation says which records it will use, and how many when that is known, beside its button.": each button stands under the words of its own record, as today.
- "Scrolling never changes a control that is not open.": no control here answers to scrolling.
- "Opening a tool never moves the map.": the list opens nothing; Recover opens its data as today.

## 10. What the list does not hold, and is said

- **What a Recover brings above the list.** A Recover that opens data puts Save project above the list where it was not there before, and the whole list moves down. The second preview of Layers measured this on the first of two entries: no button stands at the pressed box, and the next Recover is clear of it by 1 px at 200 px and by 16 px at 260 px. This piece holds the list's own lines alone (ADV-2026-12-28-19 A item 3).
