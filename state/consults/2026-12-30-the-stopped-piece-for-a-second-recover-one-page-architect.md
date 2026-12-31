RECOMMENDATION: redesigned — ask in the one function every open already waits for, on a comparison instead of a remembered state; a single place for every open exists yes; new ways past the question found 2; wire/persistence/page calls touched no

Read at cb4e8621a. Nothing was run. Line counts are estimates.

**1. Why the four failed**

| Kind | Blocking | Examples |
|---|---|---|
| Untrue words | 6 of 10 | the question; item 76's bullet, in all four reads |
| Weak tests | 2 | P5; the height after Go on |
| Missing case or way past | 2 | Go on during a call; the export's question |

Three more ways past were found without blocking: an earlier save, a save of other data, the project's Recover in flight.

Words and ways both repeat, from one cause. `recoveredUnsaved` remembers events; it is not the fact "these changes are in no project". Each path that sets or ends it adds an order of events, and each sentence must describe those orders.

**2. Does it end there?** No. This kind keeps giving ways.

Data reaches the map only through `handleAdmitted` (`App.tsx:1243`):
- a file (2487), a project (1299), a start's Recover (1341).

Without an open:
- a project's own Recover changes filter and style (1332);
- the user's own edits do (1138, 2294);
- a reload or a close ends everything, unasked.

Waits:
- before the question: the file, folder and re-link pickers (`AdmissionPanel.tsx:513, 522, 530`);
- the export's question (337);
- the open itself (355);
- a project's "copy or same" and "not found" (673, 689), which start the run again;
- a save's picker and call (`saveProject.ts:115, 122`).

**Two new ways**, both between the answer (337) and the landing (410). They pass any question asked at the press:
- **Crossing opens.** Open a slow file, then press Recover. Recover lands, then the file lands and takes its changes. The start's list is told `openInFlight={false}` (`App.tsx:2494`), and Open is not told of the list.
- **Edits while an open runs.** Filter and Style stay usable; the landing drops the edits.

**3. One question at one place**

**It exists.** All three callers of `runAdmitPath` (`AdmissionPanel.tsx:332`; callers 487, 500, `RecoveryOffer.tsx:215`) first await App's `confirmOpen` (`App.tsx:1414`). Today it asks only about exports.

**The fact does not exist.** ADR-037, "What this ADR does not decide", option (i), says the shell holds none. The kernel compares steps with a save (`Reached`, `session_history.rs:204`), but the page sees only `history_mark`. Exposing more would change the wire.

**The page can derive it**, for recovered and made changes alike. Compare the view's filter, cards and style with a baseline:
- `admit` (`workspaceState.ts:127`) writes what the open starts with;
- a reopen writes what it applied from the project;
- a resolved save writes what it sent, only if its data is still on the map;
- Recover writes nothing, so its changes count.

A late save then names other data or other values, and cannot clear anything wrongly.

**Surer: yes. Smaller: no, against draft 3 alone (475 lines, 7 files); probably, against both nodes.** Cost: about 600 lines in 12 files. It needs new words for the question, buttons, label, Console row, item 76's bullet and item 113's "does not ask first". The words of ADV-2026-12-30-27 mostly fall away. No ADR changes.

**It loses:**
- **The place.** The question stands below the lists (`App.tsx:2496`), possibly out of sight. Unseen, it loses nothing, but Recover looks dead. No Recover or Discard is below it; "Zoom to layer" is.
- **Quiet.** It comes at every open over unsaved edits, and again after "copy or same".
- **Test peace.** 36 e2e files use the open hooks, which would wait for an answer.

**4. The three points**
- **a.** Falls away. Neither text is kept. The new clause says: when filter or style differ from what the data opened with or the last save wrote.
- **b.** Falls away as a choice of object. The save's dataset is compared, and its values become the baseline. If draft 3 were kept: both, as the reviewer says.
- **c.** Stays, cured in `confirmOpen`: the export's question first, then the comparison. After every answer both are read again; the open goes on only when nothing unanswered stands.

**5. Recommendation: redesigned, in two pieces**

**Piece 1, both nodes.** The comparison, the question in `confirmOpen` at today's place, and one open at a time across Open and the start's list.
- **May promise:** opening a file, a project or a start's entry asks first when filter or style changes are in no project; nothing is sent until the user goes on.
- **Leaves open, and says so:** edits made while an open runs; a reload; a normal close; a save refused after the session ended; the place.
- **Source comment only:** a project's Recover already in flight.

**Piece 2, the place.** For a start's Recover, the same question inside the pressed entry, with draft 3's height, focus and disabled buttons. About 250 lines. It may promise only the place.

I would hold a version for piece 1, and for piece 2 if run (iii) shows the question out of sight.

**Runs to be sure:**
- (i) all unit and e2e suites with piece 1, to find steps that open over changes;
- (ii) a slow file crossed by a Recover;
- (iii) the question's boxes at 1366 x 768, Layers at 200 px, three entries.

**Posture**
- docs/09: changes nothing.
- How the data plane admits a consumer: changes nothing.
- What the page may call: changes nothing.

**Not established:** anything by a run; how long an open leaves for a crossing; how many e2e steps would wait; whether the window takes input under a picker.

No call was refused.

REPORT PATH: state/consults/2026-12-30-the-stopped-piece-for-a-second-recover-one-page-architect.md

---

*Filed by the custodian as the architect gave it, unchanged.*
