SECOND DRAFT, another file can be chosen while a project is on the map: 30 pairs

REPORT PATH: state/consults/2026-12-31-another-file-can-be-chosen-while-a-project-is-on-the-map-second-draft-architect.md

By reading alone: main at e8e583d06, turn 2 at 58114a101.

## The seven answers

**1. Rule 2, S2, S5.** Rule 2 is buildable and agrees with rules 1 and 3. S2 holds. Two faults:
- `workspaceRef` is written at a render. A pass begun as the save answers can still read the old baseline and ask about what was just saved (P5).
- S5 (b) could stay green under its mutation: a later open that was admitted changes the dataset, so (d)'s comparison drops the run too. The tested open must end in a refusal. Each case now has its own mutation and assertion (P19).

**2. F11.** S4 and the class name stood already. Placed now: rule 3 (P7, P18), the comments (P3, P8).

**3. K5.** It needs the words. A close by the host frees no lock; `release_ended` does (P16).

**4. Size.** The reviewer's counts and my other rows add up to **843**, not 840, in 18 files. I give 843 and name the difference. The comments of 2.1 also touch two files outside the rows, so the piece has 20 files, which is the ceiling. If the control needs a line in `look.css`, that is a 21st. **For the advisor:** is the file ceiling 21?

**5. Left behind.** Changed: the opening, two rules of turn 2, 2.5's head, the clause check, S1, 2.8, cases 7 and 12, block 8, the form gates, the row on scrolling, docs/01. Case 6, the predictions, the stops and the falsification clause are true as they stand.

**6. P3.** No test held either point. S3 now holds that P3 goes when the wait ends. S5 (a) holds that a cancelled wait leaves nothing on the place. No test is added.

**7. Item 131.** Every clause is true of the code read and of this design:
- nothing asks: `confirmOpen` asks about changes and exports alone; S12 comes after the open;
- the choice, before and after a save: `standing`, `standingRelink`;
- the exception: `relinkOffer`. For the project on the map it gives nothing, since the lock is tried before the data is looked up;
- a save over a wrong file: `DatasetRef::linked` in `Projects::save`; `handleSaveProject`;
- Colour by: `readStyleDocument`;
- kept at the open, for every folder: `open_project`, `data_at`, `record_dir`;
- no save while it opens: rule 3; the moment after its own Cancel is in 2.7;
- no choice for a file that cannot be opened: `relinkOffer` with `ENGINE_REFUSAL_NOTICE`.

One condition: if piece 1 of the renumbered file merges first, the sentence on a save must be read again (P13).

**What I chose, settled by neither report nor the ruling:**
- the wait for the new baseline (P5), since a question about saved work would be false;
- the mark is made again at the press by row position, and only if the project is still on the map (P4); otherwise that press would be dropped with no word;
- S5 (b) tests a refused open (P19).

## The pairs

**P1, section opening.**
OLD
```
Nothing was run.
```
NEW
```
Nothing was run. This is the second draft: both form gates have read the first (BLOCK and FAIL), and ADV-2026-12-31-53 settles where they differ.
```

**P2, section 0.**
OLD
```
| A dismissed re-link picker sets nothing while a run of the panel is pending | `handleRelink`, `pending` |
```
NEW
```
| A dismissed re-link picker sets nothing while a run of the panel is pending | `handleRelink`, `pending` |
| After a run's own Cancel, opens of its side stay blocked until it has settled | `blocks`, `settle` |
| A later open that is not blocked answers a standing question with no | `confirmOpen` |
```

**P3, section 2.1.**
OLD
```
frees the lock (`open_project`, `release_ended`, `_lock`, `reply_of`; `close_dataset` in the shell's `commands.rs`) say that it goes when no other open of the project holds it.
```
NEW
```
frees the lock, or that one open holds it, say that it goes when no other open of the project holds it. They are, in `kernel/src/project/mod.rs`: the module header, `_lock`, `release_ended`, `OpenFailure`, `OpenElsewhere`, `open_project` (step 3 and the last paragraph), `open_project_command`, `reply_of` and its guard. In the shell: `close_dataset` and `save_project` in `commands.rs`, and `admitProject` in `openProject.ts`.
```

**P4, section 2.4.**
OLD
```
`OpenRun` gains an optional mark for a run that re-links the project on the map, also when it is tried again by row position.
```
NEW
```
`OpenRun` gains an optional mark for a run that re-links the project on the map. The press of the choice makes it. After such a run, the press of the choice by row position makes it again if the project is still on the map; if not, that is an ordinary reopen, as today.
```

**P5, section 2.4.**
OLD
```
If a save runs, it waits for it and starts the pass again.
```
NEW
```
If a save runs, it waits for it and starts the pass again, once the values that save sent can be read as the view's baseline: no question comes up for what was just saved.
```

**P6, section 2.4.**
OLD
```
The wait has no bound of its own.
```
NEW
```
P3 goes when the wait ends, however it ends. A waiting run has not taken the place, so it leaves nothing there. The wait has no bound of its own.
```

**P7, section 2.4.**
OLD
```
the button is disabled, the command bar's entry is unavailable, and `handleSaveProject` starts nothing.
```
NEW
```
the button is disabled; App passes no `onSaveProject`, so the command bar's entry is unavailable and `StudioLayout` does not change; and `handleSaveProject` asks `openPlace` itself and starts nothing. It reads no rendered value, since the save hook's effect keeps the function of the first render.
```

**P8, section 2.4.**
OLD
```
The hook `e2eRelinkFile` reads this offer when `relinkOffer` gives none.
```
NEW
```
The hook `e2eRelinkFile` reads this offer when `relinkOffer` gives none, and its comment in `e2e-test-surface.ts` says so.
```

**P9, section 2.5.**
OLD
```
**None of these is ruled.** Both form gates try each against the code; the reviewer writes a replacement where one fails. P1 and P2 are placeholders for the human's sight.
```
NEW
```
**P1, P2 and P3 are placeholders,** in the advisor's words until the human has seen them (ADV-2026-12-31-53, items 2 and 4). Item 131's words are ruled there (item 5). Item 69's sentence passed both form gates and is not ruled.
```

**P10, section 2.5.**
OLD
```
Clause check, in order: S12 speaks after the open and asks nothing; `standingRelink`; `locations.json` is kept by identity and used by `data_at` in case B; 2.4; `relinkOffer` gives nothing for an engine refusal.
```
NEW
```
Clause check, in order: `confirmOpen` asks about changes and exports alone, and S12 comes after the open; `standing` and `standingRelink`, which gives none beside `relinkOffer`; `DatasetRef::linked` in `Projects::save`, with the view and the style that `handleSaveProject` sends; `readStyleDocument` drops a Colour by whose column the file lacks, so the save writes a plain fill; `open_project` writes `locations.json` before it replies, `data_at` reads it in case B, and `record_dir` keeps it by identity; rule 3 of 2.4; `relinkOffer` gives none for `ENGINE_REFUSAL_NOTICE`. For the source comment: a recorded place whose metadata cannot be read is refused as missing, and there the choice is offered.
```

**P11, section 2.5.**
OLD
```
**For the gates:** turn 2's question S1 says
```
NEW
```
**The question S1 stays as it is** (ADV-2026-12-31-53, item 10). It says
```

**P12, section 2.5.**
OLD
```
so the warning holds; the reviewer says whether the sentence misleads here. This form changes no word of S1.
```
NEW
```
so the warning holds.
```

**P13, section 2.8.**
OLD
```
If this one is second, answer (a) is tested with L1 present
```
NEW
```
If this one is second, answer (a) is tested with L1 present, and item 131's sentence on a save over a wrong file is read again, since that rule keeps the earlier facts
```

**P14, section 3.**
OLD
```
map, project and lock stay; the choice stays
```
NEW
```
map and project stay, and so does the lock, but for the ended session of 2.1; the choice stays
```

**P15, section 3.**
OLD
```
the open waits for the first; Save is off for the second
```
NEW
```
the open waits for the first, under P3, and is dropped by P3's Cancel or by a later open; Save is off for the second
```

**P16, section 4.**
OLD
```
once the first open is closed, `lock_free` | `locations.json` is written before the host's open | the comparison of its bytes |
```
NEW
```
once the first open is closed and `release_ended` has run on the same `Projects`, `lock_free` | `locations.json` is written before the host's open; for the last clause, a refused re-link keeps its clone | the comparison of its bytes; for the last clause, `lock_free` |
```

**P17, section 4.**
OLD
```
once with it begun while the question stands |
```
NEW
```
once with it begun while the question stands. P3 stands until the save has answered and is gone after it, and what was saved brings up no question |
```

**P18, section 4.**
OLD
```
the retry is taken without its mark | the assertion that the button is disabled during the retry |
```
NEW
```
the retry is taken without its mark; for the hook, `handleSaveProject` reads a rendered value | the assertion that the button is disabled during the retry; for the hook, the count of saves sent: expected none |
```

**P19, section 4.**
OLD
```
| S5 | P3 and its Cancel stand during the wait; the waiting re-link is dropped (a) by that Cancel, (b) by a later open that asks, runs or has ended, (c) by a second re-link, whose file is the one opened, (d) when the dataset of the press is no longer on the map | (a) to (c) only the place is looked at after the wait; (d) the dataset on the map is not compared | the count of opens sent, after the later open has ended: expected one; in (d) no re-link |
```
NEW
```
| S5 | P3 and its Cancel stand during the wait; the re-link is dropped (a) by that Cancel, after which P3 is gone and Save and the choice are on; (b) by a later open that has ended in a refusal before the save answers (after an admission, (d) would drop it too and hide the mutation); (c) by a second re-link, whose file is the one opened; (d) when other data was opened while its own picker stood | (a) the Cancel takes P3 away and the wait goes on; (b), (c) a later open does not drop the waiting run; (d) the dataset on the map is not compared | (a), (b) the count of re-link calls after the save has answered: expected none; (c) the file of the first re-link call; (d) the count of re-link calls after the picker has answered: expected none |
```

**P20, section 7.**
OLD
```
| `kernel/tests/project_reopen.rs` | 190 |
```
NEW
```
| `kernel/tests/project_reopen.rs` | 195 |
```

**P21, section 7.**
OLD
```
`openPlace.ts` | 85, 16 |
```
NEW
```
`openPlace.ts` | 105, 16 |
```

**P22, section 7.**
OLD
```
`reopenNotices.ts` | 18, 10 |
```
NEW
```
`reopenNotices.ts` | 18, 13 |
```

**P23, section 7.**
OLD
```
| `frontends/shell/src/App.tsx` | 48 |
```
NEW
```
| `frontends/shell/src/App.tsx` | 62 |
```

**P24, section 7.**
OLD
```
| `frontends/shell/src/App.reopen.test.tsx` | 150 |
```
NEW
```
| `frontends/shell/src/App.reopen.test.tsx` | 205 |
```

**P25, section 7.**
OLD
```
`frontends/shell/MANUAL-WALKTHROUGH.md` | 8, 8 |
```
NEW
```
`frontends/shell/MANUAL-WALKTHROUGH.md` | 11, 8 |
```

**P26, section 7.**
OLD
```
| **18 files** | **840**, with the panel at 105, `App.tsx` 62, its test 205, `reopenNotices.ts` 13, the kernel test 195, KNOWN-LIMITATIONS.md 11 |
```
NEW
```
| **18 files** | **843** |

ADV-2026-12-31-53, item 9, says 840; the rows add up to three more. Two files stand outside the rows, changed in comments alone for 2.1: the shell's `commands.rs` and `openProject.ts`, about 8 lines. With them the piece has 20 files.
```

**P27, section 8.**
OLD
```
8. P1 or P2 without its placeholder mark, or one of this form's words called ruled.
```
NEW
```
8. P1, P2 or P3 without its placeholder mark, or called the human's words; item 131 in other words than the ruled ones.
```

**P28, section 9.**
OLD
```
Each answers in so many words the three questions of 2.6, tries P1, P2 and both proposed texts of 2.5 against the code, and says whether 2.2's text says what 2.1 does. The amendment's exact words and the tried words then go to the advisor, and the amendment from there to the human.
```
NEW
```
Both have read the first draft. Each reads the changed places once more, against its own findings (ADV-2026-12-31-53, item 1). The advisor then takes the amendment to the human.
```

**P29, section 9.**
OLD
```
The piece adds one button. It holds no value that scrolling could change
```
NEW
```
The piece adds two buttons, the choice and the Cancel beside P3. Neither holds a value that scrolling could change
```

**P30, section 9.**
OLD
```
docs/01: no wait blocks the canvas, and the kernel alone decides on the lock.
```
NEW
```
docs/01: the wait does not block the canvas, says what it waits for and can be cancelled (principle 7); the kernel alone decides on the lock.
```

## Not established

- Nothing was built or run; each mutation was judged by reading. That React renders the new baseline only after the waiting run goes on is my reading of the code, not an observation.
- Whether the control needs a line in `look.css`.
- Whether the native picker lets other data be opened behind it. S5 (d) does it with a stand-in picker.
- Each OLD was checked for standing once by eye, not by a script.

No call was refused. One search was rejected for its file pattern and was made again as two plain ones.

---

*Filed by the custodian as the architect gave it, unchanged.*
