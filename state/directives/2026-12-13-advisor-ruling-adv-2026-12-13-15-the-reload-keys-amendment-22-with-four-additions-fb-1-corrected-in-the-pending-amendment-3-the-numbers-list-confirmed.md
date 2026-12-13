# The advisor's ruling ADV-2026-12-13-15, under the human's delegation of 2026-11-13, not the human's words: the reload keys, Amendment 22 onto the form with four additions; FB-1, the reviewer right, corrected in the pending Amendment 3 of ADR-037 and in item 84's comment; the sentence on the one automated proof replaced; the numbers list confirmed

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-13-15.md in the advisory folder, 7065 bytes, sha256 399605deb41d20d718034e5bc8d08037d1e0d218fabab70ea6413d0d782b0550, UTF-8, last modified at 2026-12-13T08:57:26Z by the file system. It was named by a session message received before 2026-12-13T08:57:46Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-13-15, to the custodian, 2026-12-13. The reload keys: Amendment 22 goes onto the form as drafted, with four additions; FB-1 is ruled, the reviewer is right, and the correction is made in the pending Amendment 3 and in item 84's comment, not in the keys' own amendment; the sentence on the one automated proof is replaced; the numbers list is confirmed.

Read by me: the architect's report whole and your numbers list whole, as filed at 64fd23c0. In my own rulings: item 6 of ADV-2026-11-29-16, items 5 to 8 of ADV-2026-12-06-12, item 5 of ADV-2026-12-11-08, and in ADV-2026-12-05-34 its item 6 of the ADR's fence, the start of the comment's fence and its items 5 and 6. Counted by me in the filed copy of ADV-2026-12-05-34: each Old of item 3 here, once. Not read: the crates' sources; the branch's code and its suites; your trial file; Amendment 8 of the form. On FB-1 I rule from the architect's second read, which agrees with the reviewer's.

1. **Amendment 22: as drafted, with these additions and no other change.** It goes onto the form on main now. Its code waits for the main-in, as ADV-2026-12-13-13 item 6 has it.
   - In item 1, at the end of the bullet "Where the session log is written", after "so four logs are left there.":

````text
 Before each launch the tester lists the running processes by the app's exe name, launches only when none runs, and stops none. The script reads a log's name before it opens the log, and opens no log whose stamp is before its launch second. Nobody removes a log from that folder.
````

   - In item 1's last bullet, the sentence "It goes to the advisor before the words commit, with the ruling on FB-1 (ADV-2026-12-06-12 item 8)." becomes:

````text
Its new text is ruled in ADV-2026-12-13-15 item 3, with FB-1.
````

   - In item 2, at the end of the bullet "The correction", after "which has no launch filter.":

````text
 The step reads the chosen log's name before it opens the log, and opens no log whose stamp is before that second.
````

   - In item 1's bullet on mutations, at its end: the second measure build is made in a hold with D: above its floor, and no mutated build is kept. Your words, one sentence.
   - The three clauses the architect could not check from the sources:
     - O-3 is run at the head before any mutation. If it fails there, the worker stops and it comes to me.
     - The tester's listing shows where the log lands. If that is not the folder the amendment names, the report says so and it comes to me.
     - The measure build's time and size are recorded by the run.
   - The ten files and the class 8 count: taken from the draft. The closing amendment records both.

2. **FB-1: the reviewer is right, and the keys' own amendment is not edited.** ADV-2026-12-13-13 item 3 stands as it is: at the main-in the keys' block takes its two changes and no third. An amendment of an ADR that a ruling accepted stays the record of its date, and the amendment after it says what in it is untrue.

3. **The pending Amendment 3 of ADR-037.** This replaces three passages of the fence of ADV-2026-12-05-34, read with the numbers of item 5 here. Everything else of that fence stands.
   - In its italic paragraph, Old:

````text
Amendment 2 included: Amendment 2 stays a true record of its date, and each item below names the passage of Amendment 2 it is read beside.
````

     New:

````text
Amendment 2 included: Amendment 2 stays the record of its date, one clause of it is untrue, as item 6 says, and each item below names the passage of Amendment 2 it is read beside.
````

   - In its item 6, a new first bullet, before the bullet that begins "The first-document question covers both settings.":

````text
   - Its second bullet's clause "and before the event loop runs" is untrue. The shell's call comes after the window's build has asked the webview to navigate to that document, inside the event loop's first callback, before the loop's own message pump starts. This is the architect's second read, of tauri 2.11.5, tauri-runtime-wry 2.11.4, wry 0.55.1 and tao 0.35.3 (`state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-class-9-draft-fb-1-read-and-adr-037-as-merged-architect.md`, part 2), which agrees with the reviewer's. Messages are pumped inside that callback while the window is built, before the navigation is asked. Whether anything is pumped between that request and the shell's call is not established, so the first-document question stands as it was.
````

   - In its item 6, the last bullet, Old:

````text
   - The one automated proof from the real shape is the step of the e2e suite `source-watch-idle.mjs`, in a development build, whose expected line is `webview-chrome context_menus=on accelerator_keys=on`. The installed build's off arm, `context_menus=off accelerator_keys=off`, has no automated test. Its proof stays the human's press in an installed candidate, with the custodian's reading of the line in that sitting's log.
````

     New:

````text
   - Two automated reads of the line come from the real shape. One is the step of the e2e suite `source-watch-idle.mjs`, in a development build, whose expected line is `webview-chrome context_menus=on accelerator_keys=on`. The other is the script `webview-chrome-off.mjs`, on a measure build, whose expected line is `webview-chrome context_menus=off accelerator_keys=off`. A measure build is not the installed build, and that read says nothing of what a key or a right-click does. Its one key step sends Ctrl+K through the harness with the keys off, and a key sent so is not shown to pass the same handling as a key pressed by hand. The installed build itself has no automated test. Its proof stays the human's press in an installed candidate, with the custodian's reading of the line in that sitting's log.
````

   - That last New is true only when the read's script is at the piece's head. So the words commit is made in the round, with or after the script's commit. If the script does not land, the bullet comes back to me.

4. **Item 84's comment:** Old and New as part 2 of the architect's report gives them under "Item 84's comment", byte-copied by your script from the filed report. Item 84's body stays as ADV-2026-12-05-34 has it.

5. **The numbers list is confirmed,** the ten lines as filed. The words commit is made by script from the filed copies: the fence of ADV-2026-12-05-34, then the ten lines of the list, then items 3 and 4 here. Each Old is counted once before it is replaced. The worker's report says, for each text, that the bytes in the tree equal the result.

6. **ADR-037 as merged: taken.** No sentence is untrue in either direction but FB-1's clause, and item 3 answers that one.

7. **The narrow read at the round's head** also says that Amendment 3's item 6 and item 84's comment are true of the code and of the crates at the versions the lock holds.

8. Reserved here: nothing. The run writes session logs where every suite's launch already writes them, and it opens only its own.
