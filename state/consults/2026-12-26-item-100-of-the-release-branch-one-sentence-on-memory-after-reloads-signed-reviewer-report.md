ITEM 100, THE SENTENCE ON MEMORY AFTER RELOADS: signed with 1 changes; clauses 7, true 7, untrue 0, wider than shown 0; the last clause checked from the log yes; another sentence of the item untrue beside it none

Read at: release/v0.2 @ 03ac70f5cbaffb59cf384c5bc53a38c67ea138ba, working tree clean. The run's build was at 18036c1ea63847358e701efe11908581c5249877 (the tester's report, "Opening and closing checks"). Between the two commits only `KNOWN-LIMITATIONS.md` and one ADR document differ, so the run's code is the branch's code. This is a signing, not a gate; I give no verdict.

## The clauses

| # | Clause | Finding | What shows it |
|---|---|---|---|
| 1 | In one run | true | R2 is one life of the app. `t-15-run-R2.log` has one launch and ends with 8 opens admitted and no window lost. The sampler's log holds one app process id throughout. |
| 2 | on a development build | true | `attachOrLaunch` in the driver; the report, "What the four runs do not show": `tauri dev`, a debug Rust build, the Vite server. |
| 3 | the window was reloaded before each open | true, the first open included | The driver's `reload` mode calls `page.reload` before every open. The log has eight "reloaded" lines, and the page's time origin differs at every point. |
| 4 | of the same file | true | Every `openPath` call in the driver is given the one constant `FILE_H`. |
| 5 | the app's own process | true | The sampler's kind `app`, in private bytes. The web view's processes are flat in R2, and the sentence does not claim them. |
| 6 | once at rest | true, but not plain to a user (question 2) | The driver's `quiet` waits until the page's trace, status text and stream counts stop changing. `point` then waits again and does nothing. The clause is needed: the highest values, which come during the opens, do not rise at every open. |
| 7 | held more memory after each further open than after the one before | true | My own run of `t-07-table.mjs` over R2's two logs: the app's value is above the one before at every point from the second open to the eighth. |

**More on clause 7.**
- The script's sha256 is the one the report names, and its table matches the report's R2 table.
- The rise does not depend on how "at rest" is read. I took each point's value five ways: lowest, median and highest of the last 15 s, the last sample, and the lowest of the whole rest. All seven steps go up under each.
- One step, from the fifth open to the sixth, is very small beside the others. "More" is true of it, but no word such as "steadily" or "by as much each time" would be. The sentence has none.

## The three questions

1. **Without end, or met by a user of the installed release?** No to both. "In one run" and the past tense "held" bound it to what was seen, and "on a development build" rules out the installed release. The words nearest to a trend are "after each further open", and they stay inside that run. If the advisor wants it plainer that no person met this, "In one test run" is as true, since a script drove it. I do not count that as a needed change.
2. **"once at rest".** No, not safely. A user cannot tell when a process is at rest, and item 107 uses "comes to rest" for something else, the loading of the map. As true and plainer: "once the window had been left alone for a while".
3. **Does the place say a cause?** Yes, by its position. Behind "so the app still holds the file that was open", a reader takes the held files to be why the memory rose, and no run has shown that. It is the cause the ruling's item 1 names ("the fault item 100 already names", verbatim), so it may stand, provided no "because" or "so" is added.

**The sentence before it holds, by the branch's code:**
- The page's one product call of `closeDataset` is in the `selectClosable` effect of `App`. It closes only what the page's own `workspace` state lists.
- That state is a `useReducer` begun from `initialWorkspaceState`, so a reload empties it.
- A search of the shell's page and host code found no handler for the page going away.
- The host's `on_page_load` hook only checks the origin. It closes nothing.
- In the kernel, `SkpHost::open_dataset` and the project open remove or close only the handle of the open they are themselves refusing.

## The rest of item 100, sentence by sentence (paraphrased, except where marked)

| Sentence | Beside the new one |
|---|---|
| The bold line | Stands. Its "it" is the project. The run reopened a file, and every open was admitted. |
| The sitting of 2026-11-26 | Stands. |
| What the first line was is not established; "the rest of this item is about the second" (verbatim) | Not made untrue, but looser. The memory sentence is not about the message that the project was already open. The item already departs from this with its sentences on lost changes. No change needed. |
| A reload starts afresh | Stands; the run's reloads agree. |
| Nothing closes the earlier open | Stands, checked above. |
| "Opening the same project again in the reloaded window is then refused" (verbatim, its first words) | Stays true, **but reads against the new one if that comes directly before it.** Its "then" rests on the app still holding the project; with the new sentence between, "then" seems to follow from the memory. "Opens of the same file" (admitted) would also stand right beside "opening the same project again" (refused). |
| The reloaded window cannot close what the earlier one opened | Stands. |
| Closing the app frees the project | Stands. It says nothing of memory, and need not. |
| What was not saved is gone | Stands. |
| The project file keeps the last save | Stands. |
| No key has been checked in the installed build | Stands. The run's reload was the driver's, not a key. |

**On the place, for the advisor; not counted as a change of words.** The new sentence reads better behind "The reloaded window cannot close what the earlier window opened." (verbatim) and before the sentence on closing the app. There "then" keeps its ground, and the only cause suggested is still the one the ruling's item 1 names. At the drafted place nothing is untrue.

## The sentence as I would have it

```
In one run on a development build, in which the window was reloaded before each open of the same file, the app's own process, once the window had been left alone for a while, held more memory after each further open than after the one before.
```

**The one change:** "once at rest" becomes "once the window had been left alone for a while".
- **Reason:** a user cannot know what "at rest" means for a process, and the file uses "comes to rest" for loading. The new words say what was done.
- **Checked against the driver:** after each open it only reads the page and waits, with no click, drag, filter or Cancel, so "left alone" is true. It does this at every point, so the clause holds for each comparison.

**For the source comment:**
- The run is R2, at 18036c1ea63847358e701efe11908581c5249877.
- The reload was the driver's, and the open went through the development hook `openPath`, not the file dialog.
- The run had eight opens.
- No cause was shown by the run.
- The sentence is not the human's wording.

## What I could not settle
- Whether the held opens are what the added memory is. The code shows they stay held; no run ties the memory to them.
- Why main's reload run did not rise at every open. The report leaves this open too. The sentence says nothing of main.
- Whether the rise repeats, levels off, or shows in a release build.

## Commands and exit codes
- `node t-07-table.mjs` over R2's two logs, output to `D:/wt-data/item100-1226/r/r-01-table-R2.log`: 0.
- `node r-02-steps.mjs` (my script, in the same folder) over the same logs, output to `r-02-steps.log`: 0.
- `git diff --stat` between the run's commit and the branch's: 0.
- Search of `KNOWN-LIMITATIONS.md` for its wording on builds, runs and rest: 0.
- Search for handlers of a page going away, in the shell's `src`, `src-tauri/src` and `index.html`: no match. The printed 0 is that of the `cut` it was piped into.
- Search for every caller that closes a dataset: matches found. The printed 0 is again that of the end of its pipe.
- One search also named `engine/src/catalog.rs`, which does not exist; grep said so. Nothing rests on it.
- The other calls only printed files (`cat`, `sed`, `grep`, `ls`, `sha256sum`, `git rev-parse`, `git status`). They gave their output, and I did not print their exit codes.

**Folders listed:** `D:/wt-data/memrun-1226/t`; `kernel` and `kernel/src` of `D:/wt/read-v02-03ac70f5`. Searches ran over `kernel`, `engine/src` and `frontends/shell` (`src`, `src-tauri/src`) of that checkout.

**Files written:** `r-01-table-R2.log`, `r-02-steps.mjs`, `r-02-steps.log`, all in `D:/wt-data/item100-1226/r`.

## Departures from this brief
- I also printed `t-06-run.sh`, which lies in the run's folder but is not named in the brief.
- My print of item 100 also showed the items near it, about 97 to 107. I used item 107 for its words "comes to rest".
- I ran a second script of my own beside the table script, to test the rise under other readings of "at rest".

REPORT PATH: state/consults/2026-12-26-item-100-of-the-release-branch-one-sentence-on-memory-after-reloads-signed-reviewer-report.md

No call was refused.

---

**Filed by the custodian as handed back, unchanged. A signing, no gate and no verdict. The words are the advisor's to fix from here; nothing of them is on the release branch.*

*
