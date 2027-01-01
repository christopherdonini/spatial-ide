DRAFT: a save over a changed file leaves the time stamp out until the user has answered — STOPPED, no form written: files, ceiling, tests and cases not counted; rows where main speaks and the piece is silent ONE: an unanswered save over a file that has a time stamp, then an open of that file, or of one with the same size and footer, where no time stamp is reported; Recover with the time left out says what it says today; readers of observed 1 in the product; new member of the project file no; points for the human 3, unchanged; questions to the advisor 1

This is a stop report, not the form. Item 5 of the order says to stop at such a row, name it in the first line and not write round it. Everything below is read at 0832f1d21; nothing was run.

## The row

A = the earlier file, B = the newer one.

1. A project saved over A is opened over B, on a file system that gives time stamps. The check differs.
2. The user saves with the filter or the match unanswered. The rule writes B's size, footer length and footer hash, and `modified_ns` as `not-reported`.
3. The project is next opened over a file with the same size and footer that reports no time. That can be B itself in another place, a colleague's copy of B, or another edition of equal size and footer.

| | Today (main) | After (the rule) |
|---|---|---|
| The project file holds | B's time | no time |
| The open file has | no time | no time |
| `differing_components` returns | `mtime`, by its arm `(Some(_), None) \| (None, Some(_))` | nothing, by its arm `_ => {}` |
| `DatasetRef::check` returns | `Differs` | `NoChangeDetected`, if the admission claims agree |
| The user reads, if the human says yes to 5a | their sentence | neither line |
| The user reads, if the human says no to 5a | their sentence | neither line |

- **The silence hides the fault.** The filter or colours may still be those of A. The new line cannot stand either, because both marks are set only when the check names a file difference.
- **It lasts.** With no marks set, a later save also records no time. The project stays silent at every open where no time is reported. It is asked about again only at an open over a file that has a time.

**When the engine holds no time.** `SourceDescriptor::of` (`engine/src/descriptor.rs:102`) takes `modified()`, then `duration_since(UNIX_EPOCH)`, and turns a failure of either into `None`. So besides a file system that gives no time, **a file stamped before 1970 on an ordinary file system also counts as having none**. How often users meet either is not established. The engine's own test comment says "No filesystem in this workspace withholds an mtime".

**It is the only such row.** The rule changes one recorded value, the time. The size, footer length and footer hash are compared alike in both versions. Main names `mtime` when the recorded and present times differ. After a marked save, the rule names it when the present file has a time. So main speaks and the piece is silent only if all three hold:
- B had a time.
- The present file has none.
- Size and footer agree, and the footer hashes are equal or one was not taken.

If B had no time either, main is silent too. If size or footer differs, the line still comes, without the word `mtime`.

**What it contradicts**
- Ruling ADV-2027-01-01-01, item 1: "under the new rule no later file can match until the user has answered". This does not hold in this row.
- The page, section 2: "So every later open asks, over A, B or a third file." This does not hold either.
- The page's amendment item 3 does hold, because it says "against a file that has a time stamp".

**The run that would show it.** A kernel test in `kernel/tests/project_reopen.rs`: reopen over B, save unanswered, give B a time before 1970, reopen, and read `check`. On main I expect `mtime`; with the rule, `NoChangeDetected`. I have not tried whether the platform accepts such a time.

## What was settled before the stop

**The page's three facts (order, item 1).** All three read as the page says.

| Fact | Function and line | Test that holds it |
|---|---|---|
| A time on one side only is a difference; absent on both sides is none | `differing_components`, `engine/src/descriptor.rs:432`, time arms at `:437-441` | Engine, not kernel: `an_unobservable_modification_time_degrades_while_an_observable_change_in_it_still_differs` (`:525`), and the last assertion of `a_filesystem_with_no_modification_time_degrades_rather_than_refusing_forever` (`:610`). I found no kernel test for it |
| The reader takes the state with another basis text | `expect_state`, `kernel/src/dataset_ref.rs:488`, reached from `parse_observed` (`:619`) | `a_named_states_basis_is_free_text_and_its_word_is_closed` (`:900`), which includes `observed.modified_ns` |
| A project's open makes one check | `open_project`, `kernel/src/project/mod.rs:855`, the only call under `kernel/src/project/` | I found no test that counts calls. `a_changed_file_is_reopened_with_each_differing_component_named` holds the result |

**The Recover path (item 2).** The rule does not touch it.
- **The record's header:** it is built by `DatasetRef::linked` from the open file (`kernel/src/session_history.rs:328`, written at `:508`). Each step's `observed` also comes from the open file (`:323`). A time left out of the project file reaches neither.
- **A record of an unsaved session:** `adopt_new` (`kernel/src/recovery.rs:1074`) compares that header with the file now open (`:1109`). It never reads the project file. The user reads today's changed-file line when they differ.
- **A project's record:** `adopt_bound` (`:1133`) makes no check and replies `opened: None`. `bindable` (`:1169`) compares the project, the dataset identity and existing bindings, never the observation. So it refuses nothing more and nothing less when the time was left out. The line the user reads comes from `open_project`'s check, before Recover.
- **Under the rule:** where that check names a file difference, both marks are set. A filter or match that Recover brings is then unanswered, because `adopt_bound` never calls `record_step`. Where the check names none, the user gets no line: today's case of a project file that already records B, and also the row above.

**A file system that gives no time stamp (item 3).** There are two cases, not one.
- **No time at the save and none at the later open:** the save cannot be marked. Main and the piece both record B's size and footer, and both are silent at the next open of B. This is the case the ruling names.
- **A time at the save and none at the later open:** this is the row above. Neither the ruling nor the page names it.

**Who reads and writes the project file's `observed` (item 4)**

| Place | What it does | Effect of a left-out time |
|---|---|---|
| `Projects::open_project`, `mod.rs:855` | the one product reader that compares it | names `mtime` for a file with a time; silent in the row above |
| `Projects::save`, existing file read at `mod.rs:341-351` | reads it for refusals only, not for its facts | none: the state is admitted |
| `Projects::save`, `mod.rs:353` | writer, from the open file | the place where the rule would act |
| The shell: `openProject.ts:144`, `reopenNotices.ts:59` | read the reply's `check`, not the project file | show what the kernel names |
| `App.tsx:1360` | reads the recovery's `check` | none |
| `frontends/shell/e2e/reopen.mjs` | reads the whole project file (`:198`); its one time-stamp step expects "File differences: mtime." (`:401`) | none expected; not run |
| `kernel/tests/project_save.rs:297` | compares `observed` after a first save | none: a first save over a plain open is never marked |

**v0.2.0:** I read main's code, not that tag. If its reader and writer are the same there, it accepts the file, names `mtime` for a file with a time, and its own save writes the open file's facts, so the trace is gone. A comparison at the tag would settle it.

## What is not delivered
The form, the whole case table, the table of sentences, the new tests, the counts and the order against open pull requests. All of them rest on the rule. Nothing found so far needs a new member in the project file, and the human's three points are unchanged: the place of their sentence, the amendment and docs/09.

## Question to the advisor
Is this row accepted as a named limit, so that I write the form with the rule as it stands, or does the rule change first? If it is accepted, three things need a condition on the later file having a time stamp: the ruling's sentence in item 1, item 132, and the "No" answer of question 5a. That answer says the human's sentence then also comes at an open after an unconfirmed save, which is untrue in this row.

REPORT PATH: state/drafts/2027-01-01-a-saved-project-over-a-renumbered-file-piece-1-redesigned-full-form-lead-data.md

No file was written, so there is no checksum.

No call was refused.

---

*Filed by the custodian as the lead-data gave it, unchanged.*
