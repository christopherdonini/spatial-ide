READ: the re-link notice — the open writes the machine's record before a save yes; a second folder opens the chosen file unsaved yes (when its project file carries no path; by reading, no run); the notice's sentence true in 1 of 2 cases; recommended: the sentence; two records that differ: today opens the project's where its file carries a path, else the machine's, should open the same, ask no

main @ fbece3da2

**Verdict: pass with notes.** The moment of the write is as decided. The notice misstates it in one case that ordinary use reaches (Correctness, words only; the human's text).

**1. Is it so? Yes.**
`Projects::open_project` (kernel/src/project/mod.rs) checks the re-link's path at step 2 and keeps the bytes. It opens the chosen file at step 5. At step 6 it writes `locations.json` in the machine folder of the identity it opens under. If that write fails, the dataset is closed and the open refused. `project.spatial` is not touched; only the answer `copy` rewrites it, for the new identity. `K-O8` (kernel/tests/project_reopen.rs) and `K-F1` F-2 (kernel/tests/project_relink_inside_folder_skp.rs) assert the write with no save.

The next open reads through `data_at`: a `project-relative` locator first, the machine's record only when the file carries none.

- **Case A, the file carries a path inside its folder.** The project file still holds the old path. The machine's record holds the chosen file but is not read. The next open before a save is refused again and the choice offered again (`K-F1` F-3). A second folder uses its own path in its own folder.
- **Case B, the file leaves the place to the machine.** The project file holds no place. The next open, with no save, opens the chosen file. So does a second folder:
  - answered "The same project", it reads the same record;
  - answered "A copy", it is looked up through the original's record, then gets its own.

  The first open must have been closed, or the lock refuses. The user sees "The project opened with the current data. …" if the file differs, and nothing if it does not. I found no test of this second-folder sequence.
- **A re-link given with the answer `copy`** writes only the new identity's record. The original's stays, as ADR-036 §4 requires.

**2. The notice against it.**
It shows only when the chosen file differs (`reopenApply`, frontends/shell/src/project/openProject.ts).
- **Case A: true.** Until a save, the project does not go on with the chosen file.
- **Case B: untrue as a user reads it.** The place is recorded already. Closing without a save does not drop it, and the project file will not hold it unless the file lies inside the folder.

The comment above `RELINKED_FILE` has the same fault: "its place is recorded when the project is saved", and that a refused save records nothing.

SUGGESTION (the human's text; the advisor drafts): "The project opened with the file you chose. That file differs from what the project recorded when it was saved.{parts}"
- Clause 1: the text is built only for an opened reply to a call that carried a re-link. True in A and B.
- Clause 2: unchanged; shown only when the check names a difference.
- Nothing is lost in A: `REOPEN_LOCATOR_REFUSAL_NOTICE`, shown just before the choice, says "The project records the new place when you save it."

**3. The sentence or the moment of the write?**

*The sentence.* Cost: one string and its comment. It breaks nothing and touches neither ADR. KNOWN-LIMITATIONS 62 already says that an open after a re-link writes the record; 73 stays true.

*The write, moved to the save.*
- **For it:** the approved sentence becomes true in B, and a wrong choice is dropped by not saving.
- **Before a save:** every reopen in B asks for the file again. A project that cannot be saved (item 71, or a folder the user cannot write) asks at every open.
- **A crash in between:** the user must choose again before the recovery offer comes. The offer itself still works on the chosen file (`K-C49`, kernel/tests/recovery_crash.rs).
- **A copy answer:** its new identity is already in its file, but the machine would hold no place for it. The next open would say that no location is recorded, without the file's name. A copy with no re-link must keep its write (ADR-036 §4, `K-O7`).
- **It touches:** step 6; SKP-V0 §12.3 ("It replaces the dataset's entry in the machine store whatever the entry held"); item 62; `K-O8`, `K-F1` F-2 and `W-5` (b).
- **ADR-036 Amendment 1 item 3** defines the record as "where this machine found each dataset the project names". The machine finds it at the open, so a move needs amended words, the human's.
- **ADR-037 §4** lists the open's writes before the host's open and is silent on this later one. A page ended during the call can leave it written. Neither choice requires an amendment there.

**Recommendation: the sentence.** The record is this machine's knowledge, not the project's content, and the write follows ADR-036. Nothing here is offered as undoable (ADR-006).

**A separate finding, for the advisor to place.** In B, a wrong choice stays. `relinkOffer` (AdmissionPanel.tsx) gives the choice only after a file not found or a refused locator. Once the record names a file that exists, the app offers no way to choose another, saved or not. Moving the write would not cure it after a save. The cure is the existing choice shown beside the "differs" notice, as its own piece.

**4. Two records that differ.**
- **The file carries a path:** the matching file at that path opens, with no notice. The machine's record is not read. This is right.
- **The file carries no path:** the machine's file opens, with the notice of the difference and no question. The app cannot know of a matching file elsewhere: the project file names no place, and the re-link replaced the machine's only entry. If the first file comes back, the chosen one still opens. An observation of "a notice and no question" fits this case.

**What the ADRs decide:**
- ADR-036 §5: a refused target is not opened and is refused by name, so no silent fallback to the machine's record.
- ADR-036, Consequences: "the check names each component that differs, and no difference passes silently". That asks for a notice, not a question.
- §4 gives one question only, copy or same.
- I found no sentence in ADR-036 that puts the path before the machine's record. SKP-V0 §12.3 does.

**Should the user be asked? No.** The data is a linked live file, so a question would come at every ordinary update. A choice beside the notice (above) is enough.

**5. What a run would have to show.**
- **Second folder, case B:** save with data outside, move it, re-link to a differing file, close with no save. Open a second folder, once as the same project and once as a copy: both open the chosen file, and both project files' dataset entries are unchanged.
- **The first file put back** after that re-link: the chosen file still opens, with the notice and no choice.
- **A drive that is absent, then returns:** whether the system reports its file as missing, so that the re-link is offered at all. Not settled by reading.

REPORT PATH: state/consults/2026-12-30-the-relink-notice-and-the-machines-record-of-a-files-place-architect.md

No call was refused.
