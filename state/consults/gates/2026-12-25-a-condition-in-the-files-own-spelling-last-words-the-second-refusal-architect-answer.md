ANSWER TO ADV-2026-12-25-02 ITEM 2, architect, at 63b164b4e: a user of the app can reach the refusal to set aside the file's id yes; the text that goes in long; its clauses true 4 of 4.

Reviewed: cut head @ 63b164b4e39fd1c9168d3ccc1a983c364317c53b, in D:/wt/ownspell-build-1224. By reading and search only: no build, no test run, no app start, nothing changed. The two ways below were read in the code, not run in the app.

**One correction to my first report.** It missed a third kind of message that gives both names: two refusals of a file for its `geo` metadata. Neither the short nor the long text covers them, and ordinary use reaches them. I give one more sentence for them under point 2. The sentence they contradict, "Other places give the shown name alone, or the name as it was typed.", is already on main, so this does not block and the verdict stays PASS WITH NOTES.

**1. Can a user of the app reach it: yes**

Way A, a file opened directly and replaced on disk between the refusal and the choice:
1. The user opens a file whose own `id` cannot serve, for example a text `id`. `admit_identity` (engine/src/dataset.rs) refuses it as `IdentityUnusable` with `identity_source` `file:id`. `runAdmitPath` (frontends/shell/src/admission/AdmissionPanel.tsx) keeps the state `refused`, with the path and the options.
2. `rowPositionOffer` (same file) gives the offer, and `RowPositionChoice` draws "Open for this session by row position". The refusal stays until the user acts. I found nothing in the shell that watches the file or checks it again. On the kernel side the refused attempt keeps no watch (`open_attempt`, kernel/src/skp.rs).
3. Another program writes a file with `ID` before `id` at the same path, for example a new export. That file must pass the checks that come before identity (geometry column, covering, CRS).
4. The user clicks the choice. `rowPositionOptions` sets `setAsideFileId`; `admitPath` and `admitDataset` send it. `open_attempt` calls `open_cancellable_setting_aside_file_id`.
5. In branch (b) of `admit_identity` no column is read as `id`, `read_under` finds `id_1`, and `held_but_read_under` with `HeldFor::SetAside` words the refusal.

Way B, a saved project:
1. The project file records no identity declaration, and its data file has an `id` that cannot serve. `admitProject` (frontends/shell/src/project/openProject.ts) gets the same `file:id` refusal, and the same choice is offered.
2. The data file is replaced as in A3.
3. The click goes through `reopenPath`, and `open_project` (kernel/src/project/mod.rs) passes the choice on from the call. The project file records nothing of it.
4. The engine refuses as in A5.

What does not reach it:
- An unchanged file. With `ID` before `id` and no declaration it never gives a `file:id` refusal, so no choice is offered.
- A project whose data file changed before the reopen. The first call never carries the choice, so the change must fall between the refusal and the click.

This is not timing inside one request round trip. The change falls between two requests, with no limit on the time between them. So AUTONOMY section 31's exception for such cases does not cover it. It agrees with the doc comment on `IdentitySetAsideRefused` (engine/src/error.rs), which names this case as reachable through the shell when the file changed.

What the app shows:
- **Direct open:** the message whole. `error_of` (kernel/src/skp.rs) carries it with the code `engine.identity_set_aside_refused` and the field `detail`; `formatRefusal` leaves it unchanged; `RefusalBlock` draws it. `refusalGuidance` has no case for this code, so no other sentence takes its place.
- **Reopen:** the same message through `shownText`, which replaces control and direction characters and cuts a text over 1,024 code units. With one or a few columns it is whole. The owner's line `SET_ASIDE_REFUSAL_NOTICE` stands beside it, not in its place.

**2. The clauses of the longer text**

| Clause | True | Symbol | Test |
|---|---|---|---|
| "for at most three columns, and says how many more there are" (the message on a condition) | yes | `Display` of `UnknownColumn`, `MAX_READ_UNDER_SHOWN` (engine/src/predicate.rs) | the test in engine/tests/name_in_file.rs whose recorded mutation M4 names five columns read as `CELL_1` to `CELL_5` |
| the message that refuses an identity declaration because it uses the file's own name gives both names | yes | `held_but_read_under`, `HeldFor::Declared` | O10, `a_declared_name_read_under_another_name_is_refused_with_that_name` (engine/tests/own_row_number_column.rs) |
| "so does the message that refuses to set aside the file's `id`" | yes | `held_but_read_under`, `HeldFor::SetAside` | O11, `setting_aside_an_id_read_under_another_name_is_refused_with_that_name`, first file |
| "where no column is read as `id`" (the condition) | yes | the test on `schema` for `ID_COLUMN`, branch (b) of `admit_identity` | O11, first file |

- **A file with no `id` at all.** It also has no column read as `id`, and its refusal, "the file has no column named `id` to set aside", gives one name (O11, second file). The clause speaks of "the file's `id`", so it presupposes that the file has one. I read it as true and ask for no change.
- **Test reach.** O11 is an engine test. The kernel test `the_set_aside_refusals_reach_the_wire_by_name` covers the other three details of this code, not this one. The mapping is the same line for all four, so I read this as no gap in the clause.

**The sentence I would add.** These two refusals also give the file's own name and the name the app reads the column under:
- `check_geometry_column` (engine/src/dataset.rs), test `a_primary_column_whose_name_collides_with_a_generated_name_refuses_the_open`: `GEOM_1`, read under `GEOM_1_1`.
- `judge_covering`, its `Misbound` arm, test `a_covering_whose_one_matching_name_duckdb_renamed_refuses_the_open_by_name`: `BBOX_1`, read under `BBOX_1_1`.

Both tests are in engine/tests/covering_case_collision.rs. Opening such a file is enough to reach either message, and item 53 already describes them. The sentence, placed directly after the longer text's sentence and before "Other places give":

A message that refuses a file for a name in its `geo` metadata can give both names too (item 53).

- Its one clause is true by the two tests above.
- "can" is needed: the refusal for a name that matches more than one column lists only the file's own names (test `a_primary_column_spelled_like_the_later_of_two_case_twins_refuses_the_open_by_name`).

The whole New of P1 would then read (the Old is unchanged):

for at most three columns, and says how many more there are. The message that refuses an identity declaration because it uses the file's own name gives both names too, and so does the message that refuses to set aside the file's `id` where no column is read as `id`. A message that refuses a file for a name in its `geo` metadata can give both names too (item 53). Other places give

I searched the engine, kernel, protocol and shell sources, and the renderer, for the wording "read under" and "read as". It showed no further message of this kind. A message worded in another way would not show in that search.

If the advisor does not take the added sentence, the longer text still goes in as it stands. What then stays untrue is the sentence on "Other places", for the `geo` refusals only, as on main today.

**3. Which text goes in**

The longer one, not the short one of P1; I recommend the added `geo` sentence with it. Pair P2 is unchanged.

REPORT PATH: state/consults/gates/2026-12-25-a-condition-in-the-files-own-spelling-last-words-the-second-refusal-architect-answer.md

No call was refused.

---

*Filed by the custodian as it arrived, (7676 bytes, sha256 a99b7423a5a1b1c7ccfef804dc70f043646d5b5041b21c3436013296634f0172). An answer by reading beside the architect's narrow read of the same day; it carries no verdict of its own and has no row in the gate log.*
