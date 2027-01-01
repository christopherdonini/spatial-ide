TRIED - text A: 3 pairs; text B: 3 pairs
REPORT PATH: state/consults/gates/2027-01-01-the-approval-prompt-the-limitation-and-the-text-for-the-human-tried-reviewer.md

Read at f76b5aad14514a4d47107ae1fb25ef935d09b1a5. No hold, no new run. "Run": my earlier cases on Windows. "Read": the code only.

## Text A, joined, pairs applied

**The approval prompt of the command-line tool `publish-bundle` prints the destination's path as it is, so a folder whose name holds characters that you may not see can look like another folder.** In one version of Windows Terminal, a folder named `public` with the mark U+200E after it was drawn exactly as the folder `public`. When such a folder stands before the last name in the path, the prompt accepts the last name as you read it, and the bundle goes to that folder. The tool cannot undo this. With `--approve` no prompt is shown. You can give the folder you mean with `--grant-destination`, by its own name and not by a link: if the path leads to another folder when the tool checks it, the publish is refused before the prompt. Before it asks for the name, or takes the one given with `--approve`, the tool works out where the path leads, and the audit record names that place. If a link in the path is changed after that, the bundle can go to where the link then leads, with `--grant-destination` too. The app's own export does not use this prompt, but there too the bundle can go elsewhere if a link is changed after the app's last check of the path.

## Pairs, text A

A1 OLD: The tool works out where the path leads once, before the prompt, and the audit record names that place.
A1 NEW: Before it asks for the name, or takes the one given with `--approve`, the tool works out where the path leads, and the audit record names that place.

A2 OLD: If a link in the path is changed after that, the bundle goes to where the link then leads.
A2 NEW: If a link in the path is changed after that, the bundle can go to where the link then leads, with `--grant-destination` too.

A3 OLD: The app's own export does not use this prompt.
A3 NEW: The app's own export does not use this prompt, but there too the bundle can go elsewhere if a link is changed after the app's last check of the path.

## Clauses, text A

- "once": untrue. The path is worked out for the audit log and again in `boundary::execute`; the writing then follows the given path anew (`Staging::create`, `Staging::finalize`).
- "before the prompt": untrue with `--approve`, which has none. The order of steps is the same (read).
- "the audit record names that place": true (run: the first folder, outcome success).
- "the bundle goes to where the link then leads", by the time of the change:
  - before the path is worked out: the new place is shown, recorded and used; no fault (read);
  - between the grant and the check, no `--grant-destination`: refused, `GrantScopeMismatch` (read);
  - while the prompt waits: true (run, also with a grant for the first folder);
  - after the answer, or with `--approve`, before writing: the same (read);
  - the new place has that name already or cannot be reached: refused (read);
  - while the source is re-read, the hidden work folder being made: `create_dir_all` makes it anew in the new place; the bundle lands there, an empty work folder stays in the first (read);
  - once the data folder is made, while querying or writing partitions: the publish fails; the clean-up looks through the changed link, finds nothing and says nothing, so files stay in the first place (read).

  "Goes" is too much; "can go" fits all. The last two belong in the source comment, marked as read.
- The name ending in a full stop is left out, and is another fault: nobody changes anything. Prompt and record say `q6.`, the folder is `q6` (run). Not owed here.
- The older sentences stay true. The grant's says "when the tool checks it", which is exact (run); A2's last words stop it being read as holding later.

## The app's own export

Read: `export_with_progress` resolves the picked path, pins the data, resolves again, and builds no grant if the place differs; `execute` resolves once more and checks the grant. A change before that is refused (`a_destination_whose_folder_is_replaced_during_the_pin_is_refused` asserts it for the pin; not run by me). But the request carries the picked path, so the writing follows it anew. No person is waited for after the check, yet the source file is re-read whole there.

So the old last sentence misleads beside the new ones: the app seems free of the fault. A3 rests on reading, and its source comment must say so. What settles it: a host test that changes the link at the phase `VerifyingSource`, then once in the app's window.

## Other places the fault makes untrue

`kernel/PERMISSION-BOUNDARY.md`:
- "The model, in one pass": that it runs only with a grant for this destination; that the log check is against the destination really published.
- "Grant and approval are different questions": that the scope check catches the other folder.
- "Scope is checked against facts, never against the request": the writing uses the request's path.
- "The v0 single-user reality": that a publish outside the granted folder is refused.
- "The audit log's declared properties", row "In the bundle": the log check again.

docs/09: nothing untrue by its words; the logged place can be wrong. The list: nothing in ordinary use; item 30's removal of the work folder fails only if a link changes during the writing (read).

## Pairs, text B

B1 OLD: This was run.
B1 NEW: The drawing and the publish were each run, separately.

B2 OLD: The refusal of a wrong name no longer calls the name exact.
B2 NEW: The refusal of a wrong name, and the refusal when no answer comes, no longer call the name exact.

B3 OLD: A path with none of these characters gets the prompt it gets today.
B3 NEW: A prompt with none of these characters in those three rows stays as it is today.

## Clauses, text B

1. Printed as it is: true (run). Drawn alike: true (tester, identical pixels). Link, name typed, marked folder: true (run). "This was run": two runs; nobody read that terminal and then typed. B1.
2. Three rows, each of the 79: true (`is_hidden`, `shown_text`; my trial). Count line: true over every path tried, last name included; a real U+FFFD in the path is not counted, and "replaced" fits that. Second line: true for two marks in the name, a path ending in slash-dot, and typed-as-shown (refused). The trial had the older words; the new ones are judged by reading.
3. Both changes are true of `PermissionError::ApprovalRefused`. But "the exact phrase" stands in the refusal for ended input, not for a wrong name. B2.
4. Who may publish, which answer: true (`check` untouched; run). What is logged: true; the record gets the kind `ApprovalRefused`, never the words (`error_kind`, `OutcomeRecord`). "A path with none": untrue when only the grantor's row holds one. B3. `--approve`: true (run). The app: true (`ShellPickerApproval`).
5. Both kinds: true (look-alikes are not among the 79; U+200B, trial). The link: true (run); the fault is wider than the waiting, which is not denied.
6. True. To settle: if the lines are placeholders until seen, the first build prints `[P6 placeholder]` before them, which item 2's quotes do not show; the form's 4.5 drops it at the approval. One must give way.

Left out, worth a sentence: an honest Arabic or Hebrew folder name can hold such a mark and then shows the replacement. Offered: "A name that holds such a character can no longer be copied from the prompt." Smaller: the finished bundle's row still prints its path raw.

## Not established

Everything marked "read", above all the app's case and changes during the writing. The list was searched by words (link, destination, audit, staging), not read whole. Nothing ran on macOS or Linux. No place beyond the order's was needed. Checkout status empty; nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
