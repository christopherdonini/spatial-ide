**A lead, not gate evidence:** by the human's message before block (vi), item 2, these reports are filed as consults when they are there, and no merge, gate or build waits for them; by the advisor's ruling ADV-2026-12-06-09, item 1, each is a lead.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed under the human's message (`state/directives/2026-12-06-the-humans-message-before-block-vi-the-builds-and-fixtures-six-more-platform-runs-and-lab-leads.md`, item 2) and ADV-2026-12-06-09, item 1 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`); a reading and not Authority. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts and paths, with every line the screen flagged read; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-06/CONSULT-ONLINE-ONLY-FILE-REFUSED-AT-OPEN-2026-12-06.md` (21431 bytes, sha256 19b50be3e8c39c03cbc78ead4f35cae7a700730ab5d02d695fffb8901e49e54b; modified 2026-12-06T01:22:07Z), named in that folder's INDEX.md (2866 bytes, sha256 c9d08a588b1b567018fbbfea967705fef9bf448d9c94873c707dad1fb5f7c19f) as run 1: session sesn_01FarkGr9x4HpRefqKZ2pY6k, agent spatial-ide-drift-sweeper (claude-fable-5-2, effort high), US$ 5.31, 741 s active, ended on end_turn. Main was at 4c949646 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte. The advisor has read it whole and placed what follows from it (ADV-2026-12-06-09, item 2): the kernel half of Finding D is not committed, and no node is written from this report alone. Its 49 rooted path:line cites all hold on main by my script's count, by line bounds; what they point to on main may differ from the commits it read.*

---

# Consult: an online-only OneDrive file refused at open, 2026-12-06 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-fable-5-2, effort high; agent `spatial-ide-drift-sweeper` version 2, system prompt replaced for the session (SYSTEM-OVERRIDE-READ in REQUESTS.md)) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 4c949646 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01FarkGr9x4HpRefqKZ2pY6k) through the platform API at 2026-12-06T00:34Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$5.31 of a US$10.00 limit, 741 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 1). The report below the rule: 20352 bytes, sha256 a4dd903940763befc2f065edcdc7bf3d2c014bd2b951e842f8b2865fcc0d0ba2. It is a reading and a lead, not a gate and not a ruling.

---

Checked out: main at `4c949646322a764027067607f58af2e5a981dc32`; compared with origin/release/v0.2 at `7402b64564ca9476664f7871716588335261aaa5`, which is an ancestor of main.

# Consult: Open project… refused on an online-only OneDrive file

**In short.**
- The refusal he saw is what the code does whenever any change notification naming the data file arrives between arming the watch and admission. Confirmed by reading.
- A plain Open GeoParquet… takes the same kernel path and would be refused the same way. Confirmed by reading; not observed.
- That the notification came from Windows downloading the file is strongly suggested by his observation, but which notification it was is not established. The product discards the one fact that would tell (step 5 below).
- I would propose bringing the file back before the watch is armed, but only if the lab confirms three facts (section 4). It is the only option that changes no rule the forms state.
- Two of the three texts are untrue for any open refused this way, with or without OneDrive. That is a separate, confirmed fault.

Nothing was built or run. Microsoft's documentation is cited from memory, not fetched.

**Where the release differs.** All line numbers are at main. These files are byte-identical at 7402b645, so the same lines hold there: `engine/src/watch.rs`, `kernel/src/skp.rs`, `engine/src/error.rs`, `engine/src/descriptor.rs`, `kernel/src/lib.rs`, the shell's `formatRefusal.ts`, `RefusalBlock.tsx`, `reopenNotices.ts`, `AdmissionPanel.tsx`, and the watcher test files. Where a cited line differs at the release I give both. No difference between the two commits changes this fault.

## 1. The path

**Plain Open GeoParquet…**
1. The shell calls `open_dataset` (`frontends/shell/src/admission/admitDataset.ts:59 @ 4c949646`; `:57 @ 7402b645`). The command hands it to the host (`frontends/shell/src-tauri/src/commands.rs:69 @ 4c949646`).
2. `SkpHost::open_dataset` calls `open_under` (`kernel/src/skp.rs:1108-1112, :1139 @ 4c949646`).
3. `open_under` makes a per-open latch and a sink. Before admission the sink records the first signal it gets (`kernel/src/skp.rs:1157-1169 @ 4c949646`).
4. **The watch is armed here**, before the engine touches the file (`kernel/src/skp.rs:1203 @ 4c949646`). On Windows that is `windows_watch::arm` (`engine/src/watch.rs:83-86, :603 @ 4c949646`):
   - it canonicalizes the path and opens the parent folder (`:605, :627`);
   - it records the file's long and 8.3 names (`:639-642`);
   - one thread issues `ReadDirectoryChangesW` on the parent, no subtree, **listening for file name, size and last-write changes** (`:653-654, :264`);
   - a second thread watches the grandparent for directory-name changes (`:699`).
5. Any record naming the file, whatever its action, becomes `WatchSignal::Change` (`engine/src/watch.rs:437-443 @ 4c949646`). The action label (`modified`, `added`, …) is carried in the signal but dropped when the refusal is made (`kernel/src/skp.rs:1032 @ 4c949646`). So neither the refusal nor the log says which kind of notification arrived.
6. Only then does the engine open the file (`kernel/src/skp.rs:1205-1207`; `kernel/src/lib.rs:219-236 @ 4c949646`). Its first data read is the footer metadata query; its descriptor is taken near the end (`engine/src/dataset.rs:357, :572 @ 4c949646`, same lines at 7402b645).
7. **Admission turns a recorded signal into the refusal.** If a signal was recorded, or the watch says it fired, the catalog entry is removed, the watch is dropped, and the open fails (`kernel/src/skp.rs:1242-1264 @ 4c949646`). A `Change` becomes `EngineError::SourceChanged` with the detail he saw (`:1030-1035`). The checks-only arm does the same (`:1319-1326`).
8. The code is `engine.source_changed` with a `detail` field (`kernel/src/skp.rs:2186-2187 @ 4c949646`); the message is the engine's fixed sentence around that detail (`engine/src/error.rs:380-385 @ 4c949646`).

**Open project…** differs only before step 3.
- The shell calls `open_project` (`frontends/shell/src/project/openProject.ts:70 @ 4c949646`; `commands.rs:214`).
- `Projects::open_project` registers the cancel key, reads the project file, takes the lock and resolves the data path (`kernel/src/project/mod.rs:711, :719-723, :783, :809-815 @ 4c949646`).
- It then calls the same `open_under` with the project file's claims (`kernel/src/project/mod.rs:828 @ 4c949646`; `:826 @ 7402b645`). Steps 3 to 8 are identical.

**Does a plain open of an online-only file meet the same refusal?** Yes by this code: both routes arm at `skp.rs:1203` and read at `:1205-1207`. Confirmed by reading; not observed on Windows.

**Where the three texts come from.** All three are in the admission panel's refusal block (`frontends/shell/src/admission/AdmissionPanel.tsx:547 @ 4c949646`).

| Text he saw | Source | Why it was chosen |
|---|---|---|
| Code and message | `engine/src/error.rs:380-385`, detail from `kernel/src/skp.rs:1033-1034 @ 4c949646` | The refusal itself (`RefusalBlock.tsx:33-34`). |
| "The project was not opened in this window. The claims this refusal names…" | `frontends/shell/src/project/reopenNotices.ts:100 @ 4c949646` | Shown beside every reopen refusal whose code starts `engine.`, except a cancel (`openProject.ts:90-91 @ 4c949646`; `:86-87 @ 7402b645`). |
| "The source file changed while it was open. What this canvas had read…" | `frontends/shell/src/admission/formatRefusal.ts:115-118 @ 4c949646` | The block picks guidance by code alone (`RefusalBlock.tsx:30, :46 @ 4c949646`). |

**Why the last two show for an open that admitted nothing.** Confirmed by reading.
- The "claims" line was written for refusals of the project file's CRS or identity claims. It is keyed on the `engine.` prefix, so it also shows for this refusal, which names no claim.
- The "canvas" sentence was ruled for a session that ends after data is on the map (`formatRefusal.ts:97-103 @ 4c949646`). The watcher form gave a signal before admission the same code (`governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md:149 @ 4c949646`), and the same block serves both the admission panel and the session-ended place (`frontends/shell/src/App.tsx:2505 @ 4c949646`; `:2471 @ 7402b645`).
- So nothing had been read and nothing was cleared, yet the sentence says so. A plain open would show the first and third texts, not the second.

**One correction to the architect's read.** It expected the session-ended block (`state/consults/2026-11-26-part-ad-findings-a-b-c-architect-read.md:70-73 @ 4c949646`). What he met is a refusal before any session exists; the "was not opened in this window" line is only rendered by the admission panel's block.

## 2. What Windows reports when a placeholder is brought back

Marks: **D** = documented by Microsoft as I know it; **R** = recorded in this repository; **I** = my inference.

**What the code proves from his observation.** That detail string is produced only for a recorded `Change`. So a notification under file name, size or last-write named the data file between arming and admission, or a directory-name notification named the project folder. That it came from the download is I.

**Which requested notifications the download can raise**

| Filter the watch asks for | Can a download raise it? | Mark |
|---|---|---|
| File name (create, rename, delete) | Not expected: the file is filled in place, not replaced. | I |
| Size | Likeliest. The size the file reports stays the same, but its space on disk grows from nothing. Microsoft's text says only "file-size change"; my recollection is that NTFS also reports allocation changes under this filter. | I |
| Last write | Possible. Data is written into the file. I know of no Microsoft statement on whether the time is touched, restored or suppressed. | I |
| Directory name, on the grandparent | Not expected. | I |

- D: size and last-write changes are detected only when the file is written to disk, and with caching only once the cache is flushed enough. A notification can therefore come later than the write that caused it. The project already carries this caveat (`KNOWN-LIMITATIONS.md:349 @ 4c949646`, item 25).
- D: attribute changes are a separate filter, which this watch does not request (`engine/src/watch.rs:653-654 @ 4c949646`).
- D: `ReadDirectoryChangesW` reports the action and the name, not which filter matched.

**What changes on the file**
- Size as reported: unchanged. R, for a 43-byte file (`state/consults/2026-11-10-b2-piece-1c-save-and-reopen-o0-custodian-run.md:12, :18 @ 4c949646`).
- Size on disk: grows. D: online-only files take no local space.
- Attributes: change. R: read outside the probe, 0x00501620 before and 0x00000420 after (same record, `:5, :28`).
- Last-write time at rest: not recorded anywhere in the repository. I expect it is kept, since Explorer's modified date does not move on download (I).
- What starts the download: R, an open by path did, and `symlink_metadata` did not (same record, `:17-18, :30`). D: the sync provider chooses whether a read waits for the whole file or only the range asked for. Which one OneDrive chooses is not documented as I know it.

**Facts the lab should measure**
1. Before and after the download, and after Free up space, read without triggering a download: attributes in hex, reported size, allocated size, last-write time, change time.
2. One watch handle per filter on the folder (file name, size, last write, and attributes as a control), plus directory name on the grandparent. Log each record's action and name, long or 8.3.
3. Each record's arrival time against: the open call, its return, the first read's return, the last read's return, the handle's close.
4. Whether `std::fs::canonicalize`, `std::fs::metadata` and `GetShortPathNameW` start a download. The arm runs all three before watching.
5. Whether the first read returns only when the whole file is local, at 43 B, about 400 KB, about 30 MB and about 150 MB.
6. Whether any matching record arrives after that read returns or after the handle closes, and how long after the last one the folder stays quiet. Repeat with OneDrive idle and syncing.
7. With the file already local: arm, open, close, repeated. Does any record arrive? This is "a second try works".
8. The fix candidate directly: read the file, then start watching, then open as the engine does. Is the watch silent?
9. Free up space while a watch is armed: which records arrive, and whether OneDrive allows it while the app holds the dataset.
10. The same refusal through plain Open GeoParquet…, and a control with a file set to Always keep on this device.
11. Windows build, OneDrive client version, file system, and the folder's depth under the OneDrive root.

## 3. The options

**What the records promise about a file that changes while it is being opened**
- The brief's rule 4: "the watcher is armed before the descriptor is read; any signal between arming and admission refuses the open" (`state/briefs/source-change-watcher-brief.md:10 @ 4c949646`).
- Rule 1: "a matching descriptor never discharges a signal" (`:7`). Rule 2: re-arming supports only "a new, explicitly reopened generation" (`:8`).
- The watcher form repeats rule 4 as admission step 1 (`governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md:145-149 @ 4c949646`). It declares zero re-arms per open (`:397`) and blocks on "an in-open re-arm" (`:431`).
- `kernel/README.md:186-191 @ 4c949646` says the same in prose.
- ADR-016 promises checks before each query and after each stream, and nothing about the opening window (`docs/adr/ADR-016-stable-feature-identity-admission.md:217-223 @ 4c949646`). ADR-035 leaves re-arm and reload out of scope (`docs/adr/ADR-035-dataset-session-ended-control-plane-event.md:133 @ 4c949646`).
- Against these, the save-and-reopen form says a cloud placeholder opens (`governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md:309 @ 4c949646`). Row AD2 expects the map to show (`frontends/shell/MANUAL-WALKTHROUGH.md:2031 @ 4c949646`). Today that promise is not met.

| Option | Changes | Costs | Lets through | Keeps the promises? |
|---|---|---|---|---|
| A. Bring the file back before arming | One step before `skp.rs:1203`: if the attributes say the data is not local, read the file, then arm. | Works only if lab facts 5, 6 and 8 hold. The download moves to a step with no cancel token. | Nothing. | Yes. |
| B. On a signal, compare descriptors and go on | A reading before arming; a second decision at `skp.rs:1242`. | Largest. Needs a ruling to change rules 1 and 4. | A same-size in-place write during the open, and any edit the descriptor cannot see. | No. |
| C. Try the open once more | A second arm and open after a refused first one. | The whole open runs twice. Needs a ruling on "explicitly reopened". | Nothing a second click does not already let through. | No, as written. |
| D. Refuse as now, with true words | Kernel detail text; the shell withholds the two wrong lines at an open and adds a "try again" line. | The first open of every online-only file still fails. | Nothing. | Yes for the watcher rules; the placeholder promise stays unmet on the first try. |

**Notes on A.**
- Every read the engine keeps still happens after arming, so rule 4 holds as written.
- A change made during the bring-back itself goes unseen, but nothing read then is kept.
- The cancel cost is not new in kind: today the download already happens inside a read not bound to Cancel (`KNOWN-LIMITATIONS.md:565-566 @ 4c949646`; `:557-558 @ 7402b645`). That item's wording would need a look.
- The form's arming list is immutable, so this needs its own form. `engine/src/watch.rs:644-649 @ 4c949646` shows the precedent.
- Risk: if a notification for the download arrives late, the open is refused as today. If it arrives after admission, the session ends just after the map appears.

**Notes on B.**
- The engine's descriptor is taken after the file is already back (`engine/src/dataset.rs:572`). A "reading taken first" opens the file (`engine/src/descriptor.rs:122 @ 4c949646`), which by the O0 run starts the download. On this fault's path B is A plus a weaker rule.
- It gives up exactly what the watcher was built to catch: a write the descriptor still matches (`engine/tests/source_watch_adapter.rs:121-122 @ 4c949646`).
- After its one signal the product watch thread stops (`engine/src/watch.rs:354-359`). Going on would admit a session described as watched whose watch is dead, unless it is re-armed, which the form blocks.
- K6 would fail as written (`kernel/tests/source_watch_ordering.rs:344-384 @ 4c949646`).

**Notes on C.**
- K6 would fail as written: its injected signal fires once (`kernel/tests/injected_watch/mod.rs:98 @ 4c949646`).
- The user is no longer told that something touched the file during the first try.
- It fails anyway if the download outlasts the first try.

**Notes on D.**
- The kernel text must state facts only and stay a marked placeholder (`SOURCE-WATCHER-PREREGISTRATION.md:434-435 @ 4c949646`). "Try again" belongs to the shell.
- The session-ended sentence is asserted verbatim (`frontends/shell/src/admission/formatRefusal.test.ts:152-161 @ 4c949646`). It can stay untouched if it is only withheld at an open.
- "A second try works" must wait for lab fact 7.

## 4. The smallest piece I would propose

**Option A, built only if the lab confirms facts 5, 6 and 8.** If it does not, no reordering can work, and the choice falls between D and a ruling on B or C. That choice is the maintainers'.

**Files**
- `engine/src/watch.rs`: `SourceWatchArm` gains one provided method that by default does nothing, say `bring_local(path)`. `PlatformWatch` implements it on Windows:
  - read the attributes with std;
  - only when the recall-on-data-access bit is set (the mark the O0 probe saw in-process), open the file and read as far as the lab shows is needed;
  - ignore errors, so the engine's open reports them as today.
  - No new crate or feature is needed (`engine/Cargo.toml:87 @ 4c949646`).
- `kernel/src/skp.rs`: one call just before `:1203`. Both routes get it, since both pass through `open_under`.
- `kernel/tests/injected_watch/mod.rs`: `InjectedArm` gains `mark_online_only(path)`. Its `bring_local` clears the mark. Its `arm` delivers a `Change` inside `arm()` when the mark is still set, the mechanism `fire_on_next_arm` already uses (`:63-70, :98-101`).
- `kernel/tests/source_watch_ordering.rs`: the new test below.
- Words: `kernel/README.md:186-191`, KNOWN-LIMITATIONS item 75, and the new form.

**Red before, green after**
- New test in `kernel/tests/source_watch_ordering.rs`, using `InjectedArm`, `host_with`, `fixture` and `open_req` (`:25-83 @ 4c949646`). It marks the fixture online-only, calls `open_dataset`, and expects an open that mints a ticket.
  - Before the kernel call exists it fails with `engine.source_changed` and K6's detail.
  - Recorded mutation: move the call after `arm`.
- Optionally the same through `open_project`, with the arm injected by `Run::with_arm` (`kernel/tests/project_reopen.rs:555-557 @ 4c949646`).

**Must stay green, to show the rule is not weakened**
- K6 and the two checks-only tests (`kernel/tests/source_watch_ordering.rs:344-455 @ 4c949646`).
- The Windows adapter tests (`engine/tests/source_watch_adapter.rs`).
- `kernel/tests/source_watch_windows.rs:94`.

**An honest limit.** The new test proves only the kernel's order: bring back, then arm. The double's rule that a file still online-only at arming signals a change is the lab's finding written into a test double.

**A smaller variant.** Put the read inside `windows_watch::arm` after `engine/src/watch.rs:605`. That is one product file with no trait change, but no automated test can be red before it.

**What cannot be tested without OneDrive**
- That a download raises a matching notification, and which one.
- That the read brings the whole file back before it returns, and that nothing arrives late.
- Row AD2 end to end, and its plain-open twin.
- Cancel during the download.
- Any other sync tool.

**Separate, confirmed fault.** The two untrue lines in section 1 show for any open refused before admission, including a real change during an open. Option A does not touch them. The shell half of D would, with red-to-green tests in the existing `RefusalBlock.test.tsx` and `openProject.test.ts`.

**A cheap aid for the lab.** Carrying the dropped action label into the refusal's detail would let the product itself report what arrived. K6 pins that string (`kernel/tests/source_watch_ordering.rs:360-364 @ 4c949646`).

## 5. Draft for KNOWN-LIMITATIONS.md, true of 7402b645

The release's highest item is 75. Main also carries an item 85 and nothing from 76 to 84, so the number is yours. Fill the bracketed clause from what you saw.

> **N. On Windows, the first try to open a file that OneDrive keeps online-only can be refused as if the file had changed.** When a data file in a OneDrive folder is online-only (after File Explorer's Free up space, or because it was never downloaded to this machine), opening it makes Windows download it. The app starts watching the file for changes just before it reads it, and the download can reach that watch as a change. The open is then refused with `engine.source_changed`, no map is shown, and nothing is opened. The file need not have changed. Parts of the refusal's text do not fit this case: nothing had been read onto the map, so nothing was cleared, and the line about claims recorded in the project file does not apply, because the refusal names none. The try leaves the file downloaded. [Opening it again then worked / is expected to work.] To avoid the refusal, make the file available on the machine first (in File Explorer, Always keep on this device, or open it once in another program), then open it in the app. This was seen once by hand, on 2026-12-05, with Open project… and a file of about 400 KB. Open GeoParquet… takes the same path in the code and has not been tried. Larger files, other sync tools, and whether the same download can end a session shortly after a file has opened, have not been observed.

## Gaps

- I did not read the sitting's session log or any Windows machine.
- I did not check whether the app's stderr reaches the session log.
- The cost guide cannot be read from inside the sandbox; I stopped reading once the five deliverables were supported.
