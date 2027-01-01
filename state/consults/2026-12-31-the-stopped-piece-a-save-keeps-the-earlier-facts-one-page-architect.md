RECOMMENDATION: redesigned — a save over a changed file leaves the time stamp out instead of writing the earlier facts back, so no later file can match until the user has answered; cases that take the human's sentence away: as redesigned none if they answer no to 5a, as the form stands 1, 4, 5, 7, 9 to 16, 18, 20, 22, 24; docs/09 changes nothing

REPORT PATH: state/consults/2026-12-31-the-stopped-piece-a-save-keeps-the-earlier-facts-one-page-architect.md

Read only, nothing run. A = the earlier file, B = the newer one.

## 1. Why the four failed
- Architect's gate: missing case; Recover brings a filter the project file never held.
- Reviewer's gate: missing cases; that one, A put back, one card for all, the press that blocks Recover.
- Both last reads: words; a count of one where there are more.

One cause runs through three of them: the save writes facts that a real file can have again, and sentences then list by hand when that happens. The code would do what the form says. I agree only in part that the design holds: it creates a silence that main does not have.

## 2. A simpler rule
**After an open whose check names a file difference, a save writes `modified_ns` as the state `not-reported` while it saves a filter with no `filter.apply` step since that open, or a match with no `fillColor` step since.**

`differing_components` counts a time on one side only as `mtime`. The project file's reader already accepts the state with any basis text. So every later open asks, over A, B or a third file.

- **What the project file held no longer matters.** Kernel and shell then use one identical rule.
- **Falls away:** the silences of 13, 18, 20 (after such a save) and 22; amendment item 3; the put-back sentence of item 132; the last sentence of section 15 item 1.
- **Code:** slightly less. `Earlier` is two booleans, and `observed()` goes. The basis text of `NOT_REPORTED` must cover both reasons.
- **Tests:** still 16 and one window step. K1 ends with "A put back still differs"; K4 (ii) turns round.
- **Loses:** a later open names only `mtime`, not the first differences. A put back is asked about too; today their sentence comes there as well.
- **Stays open:** 4 (one card), 19, 20 at the first reopen, 23, 24 (second order), and 18 where the project file already records B.

Tried and worse:
- Only the button answers: needs a new command, and A put back then hides more.
- Any step answers everything: loses the untouched part, which is the fault itself.
- The save says what it kept: cures no silence.
- A new member in the file: cures all, but needs a version step, and v0.2.0 refuses the file.
- A mark on this computer: never reaches a colleague.

## 3. Split, redesigned or dropped
Redesigned: same piece, same files, a new draft of sections 2, 3, 5, 7, 8, 9 and 15, and both gates. A split fails, because a doubt that cannot be answered asks for ever.

## 4. Where their sentence comes today and not after (form as it stands)
One rule: a save kept A's facts, and the project is next opened, without a re-link, over a file with A's facts.

| Row | What the user did over B before that save | Silence |
|---|---|---|
| 1, 9 | nothing; one save or more | right |
| 10 | zoom, opacity or outline | right |
| 10 | a filter or Colour by set, its step refused | hides |
| 4, 5 | one part changed, the other unanswered | hides |
| 7 | the part it held left alone | right |
| 7 | the part it lacked added | hides |
| 11, 16 | second folder; same run | as the rows above |
| 12 | same file, other time stamp | right |
| 13 | the return of A itself | as the rows above |
| 14, 15 | another file chosen, then the first one met again | as the rows above |
| 18 | Recover of changes made over A | right |
| 18 | Recover of changes made over B | hides |
| 20 | a third edition with A's size, time and footer | hides |
| 22 | a new match without a written step | hides, and no line stood |
| 24 | save first, then the answer | right: old values were saved |

Not 2, 6, 8, 19, 21, 23: current facts are written. Not 3 or 17: nothing is written.

If they say yes to 5a, L1 also replaces their sentence at every open without a re-link while L1 stands. That is intended.

**Missed by both reads**
- **Nobody has to put a file back.** A colleague whose copy is still A opens the shared project: silent, with a filter meant for B. This is the ordinary form of the case.
- Row 18, changes made over B and recovered. Both name Recover only for case 22.
- Row 20, the third edition.
- After a re-link back to A, the re-link sentence stays away too.

## 5. What the human would read (redesigned)
**a. The question**
```
Today the app says, when a project's data file has changed: "The project opened with the current data. The data differs from what the project recorded when it was saved." May a new line stand in its place while the filter or the Colour by on the map has not been confirmed for this file, by the new button or by a change? The new line asks the user to check them on the map.
Yes: the new line stands alone. Once they are confirmed, your sentence stands again until the next open. After an open for which the user chose another data file, the sentence for that case stays, with the new line below it.
No: your sentence stays, with the new line below it. It then also comes at an open after this version saved the project unconfirmed, even if the file has not changed since that save, and it names the time stamp as a difference because the save left it out.
```
Tried against 1 to 24. Nearest: 23, hence "this version". I recommend yes, with L1 not repeating the file differences.

**b. The amendment**
```
## Amendment __ — a save over a changed file leaves out the time stamp until the filter and the colours have been set (____-__-__)

Appended after acceptance. It is read with §5, on `observed`.

1. When a project is opened from its folder and the check names a difference in `observed`, a save of that open writes `modified_ns` as the state `not-reported` if the workspace it saves holds a filter and no `filter.apply` step has been recorded since that open, or holds a fill colour by a match and no `style.set` step on `fillColor` has been recorded since that open. The other members of `observed`, and every other save, are written as §5 says.
2. A step that sets the value already in force counts. A save does not count, and neither does a step that was recorded before that open and recovered in it.
3. `not-reported` then says that no time is recorded here, not that the file system gave none. A later check against a file that has a time stamp names `mtime`, whichever edition that file is.
4. No member and no state word is added, and `version` stays 1. A version that does not know this amendment reads the file and names the difference, and its own save writes the observation of the open file.
```
Tried against 1 to 24. Nearest: 24, second order; item 1 speaks of recorded steps, so it holds.

**c. docs/09**
```
After a save over a changed data file, while the filter or the Colour by is not confirmed, a shared project file leaves out the data file's time stamp. That gap can tell its reader that something was left unconfirmed. Such a save writes no size, time stamp or footer fact of an earlier data file.
```
Tried against 1 to 24. Nearest: 3, where the file was not saved and still holds the old facts, hence "such a save".

If the form is kept as it stands, c is instead:
```
After a save over a changed data file, while the filter or the Colour by saved with the project is unanswered, a shared project file tells its reader the size, the time stamp and the footer's length and hash of the data file it recorded before, where today it tells those of the file on the map.
```
Tried against 1 to 24. Nearest: 14, where that is another file and not an edition.

## 6. docs/09: the two reads
- **The architect** rests on the effect: a shared file goes on telling facts of an edition its reader may never have had.
- **The reviewer** rests on the texts: the same four values, the same readers. docs/09 speaks of grants, network, credentials, sockets, predicates and telemetry. ADR-036 §2's "Never written" list names paths, handles, session references, generations, user names and credentials, and none of these values.

I find the reviewer right on docs/09: no sentence of it changes or is broken. The architect's fact is also true, and a footer hash lets someone who has that edition recognise it. The redesign removes that fact. The point stays open and goes to the human with 5c.

## 7. One text for each place (redesigned)
- **Section 15 item 1, last sentence:** falls away; 5a replaces the item.
- **Row 13, After:** `compared with what the last save wrote. After a save that left the time stamp out, every file with a time stamp differs, also the first file put back`
- **Row 18, After:** `where the project file's facts differ from the open file's: L1 stands while a filter or a match in force has had no step since the open, also one that only Recover brought; recovered steps are no answer; the time stamp is left out. Where they do not differ: the same as today until piece 2`
- **Row 22, After:** `colours do not count while no match is in force. A new match without a written step counts: L1 stands and the time stamp is left out`
- **Section 5, row 8, 21, 22:** `nothing is left out; for a new match in 22 see its row | nothing unconfirmed is saved | K4, U1`
- **Section 5 (b):** `What remains is cases 19, 20 and 23, one changed card in case 4, case 18 where the project file already records the open file, the second order of case 24, and a project that an earlier version already saved over the new file.`
- **U4:** `a filter not applied is not sent; a part already answered is not sent; if the other is not applied there is no step; the match is the one in force | the mark is not read; second: what is answered is not read`
- **Size line:** `8, 10, 4`, with 316 and 903; the new draft counts again.
- **L1, first sentence** (placeholder; "recorded other facts" no longer fits): `It is not certain that this project's filter, its Colour by, or both were set for this data file.`

## 8. If it is dropped
At the first reopen the general sentence stands, but no line names the filter or colours. By the runs, `id = 8` showed another feature under "Applied: id = 8", and saved colours sat on other features. After one save, the next open showed the same wrong picture and said nothing, to this user or a colleague. Item 132 warns of it. Grade: S2.

## Not established
- The new rule is read from the code, not run.
- On a file system that gives no time stamp, the rule cannot mark the save. Name it in the comment and in item 132.
- How often colleagues hold different editions.

No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
