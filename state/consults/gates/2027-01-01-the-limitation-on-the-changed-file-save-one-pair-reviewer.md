Item 132, one pair, by reading at dcfe5ea7. I needed no place beyond that checkout, and its status is empty.

REPORT PATH: state/consults/gates/2027-01-01-the-limitation-on-the-changed-file-save-one-pair-reviewer.md

## 1. The pair

OLD (stands once):
````text
when that did not happen, a line says so.
````
NEW:
````text
when that did not happen, a line says so. The filter that is already set, applied again, counts too. The Colour by that is already set, applied again, counts only when it gives other values or other colours; if it gives the same, it does not count, and no line says so.
````

**Grounds**
- Filter: every issued Apply goes through `commitFilterChange`, which sends the whole filter without comparing it. K2 in `kernel/tests/project_reopen.rs` records the same filter and the time is written.
- Colour by: `applyColourBy` builds the cases, `handleStyleCommit` compares them with the last committed style, and `styleTransitions` gives nothing for an equal match. Its own test, in `viewTransitions.test.ts`, holds that. With no step, `afterRecorded` is not called, no record notice is raised, and the mark in the kernel stays for `leaves_time_out`.

**Tried**
- **A filter alone:** applied again, it is recorded and the next save writes the time. The Colour by sentence has nothing to speak of.
- **A Colour by alone:** applied again with the same result, nothing is sent. The line stays and the save leaves the time out.
- **Both:** each sentence holds for its own part. The filter applied again ends only the filter's part, so the line stays for the colours.
- **Neither:** nothing is set, so neither sentence applies. A filter or Colour by set there is a new one.
- **The same Colour by with other values or colours:** a step is sent and counts once kept. The palette is fixed, so this comes from other values found, or from a saved project that held other colours.
- **A new Colour by whose step was not kept, then applied again with the same result:** nothing is sent, since `handleStyleCommit` already took it as the last one. It does not count, and no new line comes; the first one's line still stands. The words are true.
- **One colour, then the same column:** the Colour by was no longer set, so it is a new one and a step is sent. This is why the words say "already set".

Not covered by the words: a project file edited by hand that lists the same values in another order. Applying the column again then sends a step and counts.

## 2. Only narrower, or new?

The Colour by sentence only narrows, because "a new Colour by" could be read to include the same one applied again; the filter sentence adds one true fact the item did not state, which the code already does, and can be left out if the advisor wants a pure narrowing.

## 3. The project with neither part

No. The item opens with a filter, a card or a Colour by saved on the column, and "them" is those. A person whose project holds neither sees only the line about the data, and a save records the new file's facts with its time. Nothing of theirs can stand for other features, so they miss nothing. No second pair.

## 4. The item's comment

Yes, two places: where the code does it, and whose words these are. The ruling's number is left open.

OLD (stands once):
````text
an answer counts once the app has kept it (StepRecorder::record_step in kernel/src/session_history.rs);
````
NEW:
````text
an answer counts once the app has kept it (StepRecorder::record_step in kernel/src/session_history.rs); the filter applied again is sent again (commitFilterChange in frontends/shell/src/App.tsx), and the Colour by applied again only where it differs from the last one committed (handleStyleCommit there, styleTransitions in frontends/shell/src/workspace/viewTransitions.ts);
````

OLD (stands once):
````text
section 8, ruled in ADV-2027-01-01-03 (item 2).
````
NEW:
````text
section 8, ruled in ADV-2027-01-01-03 (item 2), save the two on a filter and a Colour by applied again, which are the reviewer's (state/consults/gates/2027-01-01-the-limitation-on-the-changed-file-save-one-pair-reviewer.md), ruled in ADV-____.
````

Nothing was run. No test I found applies the same Colour by again after an open over a changed file; that case is read from the code.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
