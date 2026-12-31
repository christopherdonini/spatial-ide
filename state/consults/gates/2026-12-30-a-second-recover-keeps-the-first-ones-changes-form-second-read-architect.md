VERDICT: FAIL — the form of the question before a second Recover, draft 3, second read, architect: own findings closed 7 of 7; ruled clauses untrue 1; new sentences untrue 2; blocking findings 2; posture (a) changes nothing (b) changes nothing (c) changes nothing

By reading at main @ cb4e8621a3dbc5304ada554d88645b282486c859. Both blocking findings close by the words below; no third read is needed, and the build gates check them.

**1. My findings and answers**
- F1, F2: closed, section 2.4 by the ruling.
- F3: closed, section 2.2, R6, B1 step 5.
- F4: closed, sections 1 and 2.6, C15 and C17 to C21.
- F5: closed, sections 2.1 and 4 (P6). The object rule is right and better than mine: a dataset comparison would pass P6's first half and fail its second.
- F6: closed, sections 2.4 and 2.7; its words need S1.
- F7: closed, section 6. Not running step 3 first is right: its reason is gone, and the prediction and the scroll are there.
- Answers 1, 2, 6, 8: closed in sections 2.6; 1 and 2.6; 2.1, 2.3, 3 and 4; and 9.

**2. The ruled words**

The question: each clause is true. "replaces them, though some style values may stay" fits `handleRecovered` and `admit`. Its last sentence cannot be followed once the file's session has ended; C18 says so and the ruling settled it.

The bullet: every clause is true but the first. The sentence on the window's edge is an inference until the run has its boxes.

**B1. Blocks. Correctness, closed by words (the advisor's, not the human's).** After Recover, then opening another file, the next Recover does not ask (C12), though the earlier changes were brought back and never saved.
```
OLD: when an earlier Recover brought changes back and they, and any made since, are not saved in a project.
NEW: when an earlier Recover brought changes back, no file or project has been opened since, and they, and any made since, are not saved in a project.
```
Clause check: `handleAdmitted` ends the state at every open; otherwise only a save does. The sense does not change: the bullet's fourth sentence already says that such an open takes the changes off the map.

**3. What draft 3 adds**

The object rule leaves no new way for the state to stand with nothing at stake, and none in which it is gone while recovered changes are. The project folder picker is opened with no parent window, so I checked a Recover made while it is open: the old open is closed by then and its save is refused, and a project's open needs no picker. An edit made after Save was pressed is not in the file and is not asked about; section 1 covers it. For the build: the saver is made once, so its `save` must read the state through a ref.

One way past the question remains. I missed it in my first read.

**B2. Blocks. Correctness.** An export runs, a project's offer stands, and nothing is recovered yet. The user presses Recover in the start's list: no question, and the export's question stands. `runAdmitPath` awaits `confirmOpen` before it sets its state, so no open counts as in flight and the project's own Recover is enabled. The user presses it, and its changes come onto the map. Then the export's question is answered with go on, and the start's entry replaces them unasked. This needs no timing. Add to section 2.2:
```
- When `confirmOpen` has answered yes, the prop is looked at again, before any call. If it now holds an object that the user has not answered for, the question comes and no call is made.
```
Add to section 4, with its case in section 3:
```
| R7 `changes_recovered_while_the_exports_question_stands_are_asked_about` | The prop comes while `confirmOpen` is pending; after its yes: no recover call, the question stands; Go on then recovers once | The prop is looked at only at the press | red |
```
I expect this inside the ceilings of the two files.

**S1. Does not block. Untrue sentence, the comment of item 76.** A save for that dataset that was sent before the Recover does not end the state.
```
OLD: which handleRecovered sets and handleAdmitted or a save that resolved for that dataset ends; then admits
NEW: which handleRecovered sets, and which handleAdmitted ends, or a save that resolved and was sent while that same state stood; then admits
```

**S2. Does not block. Untrue sentence, section 2.6, two recovers at once.** It holds for one order of the two replies only; in the other, `handleRecovered` returns early.
```
OLD: Its reply then sets the state, and the other admission ends it.
NEW: If its reply comes first, it sets the state and the other admission ends it; if it comes after that admission, it applies nothing. Either way the project's changes are not on the map, and nothing was asked.
```

**S3. Does not block. Wording, section 8 item 4.** It would stop the build on a case that section 2.6 allows.
```
OLD: but for the case of the scroll bar in section 2.6.
NEW: but for the cases of the scroll bar and of the last entry in section 2.6.
```

The ceilings add up: 475 in all, 350 and 125 if cut. C15 to C22 are true, C15 for an entry that is not the last (C22 has that one). P6 is red before the change and under its mutation.

**4. Posture**
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer: changes nothing.
(c) What the page may call: changes nothing.

**Not established:** anything by a run; B2 in an app; the reviewer's arithmetic on the scroll bar; whether the first lines of the question stand inside the window at 200 px; the files' hashes.

REPORT PATH: state/consults/gates/2026-12-30-a-second-recover-keeps-the-first-ones-changes-form-second-read-architect.md

No call was refused.

---

*Filed by the custodian as it was given, unchanged.*
