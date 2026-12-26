ADDENDUM: M1 to M7 run at 48bd432e2: 7 of 7 red as the form names; the verdict stands

cut/a-condition-in-the-files-own-spelling @ 48bd432e2352d6e8f971f54ca081f52ad7e10bfd

This closes finding E1 of my report: the seven mutation runs were owed, and now they are mine. In the verdict line, "mutations 0 of 7 run by me" is replaced by "mutations 7 of 7 as named". The two blocking findings (C1 and C2, words only) and D1 to D4 are unchanged.

I ran r-07-mut.sh as it stood, once, in one hold; its sha256 was 77a1e45b68cad3891c7e7ee08586bb91525a29269d9a2e1192f45929536406e8, checked just before. For each mutation it ran both test files, `name_in_file` (engine, 9 tests) and `name_in_file_skp` (kernel, 3 tests). Each anchor stood exactly once, and every mutation compiled.

| M | The changed line | Tests red | As the form names |
|---|---|---|---|
| M1 | predicate.rs: `.filter(\|&i\| dataset.name_in_file(i) == Some(name.as_str()))` becomes `.filter(\|_\| false)` | T1, T2, K1 | yes |
| M2 | the same line becomes `.filter(\|&i\| dataset.name_in_file(i).is_some_and(\|n\| n.eq_ignore_ascii_case(name)))` | T3, at `Id` | yes |
| M3 | the same line gains `.take(1)` | T2 | yes |
| M4 | predicate.rs: `MAX_READ_UNDER_SHOWN` becomes `usize::MAX` | T2 | yes |
| M5 | predicate.rs: one line added before the find of the shown name; it collects every shown name of the file's own `name` and, if there is one, refuses with that list | `the_shown_name_1_reads_the_same_column_in_a_projection_and_in_a_filter` | yes |
| M6 | kernel/src/skp.rs: the arm takes `read_under` and sends it as a second field | K1 | yes |
| M7 | predicate.rs: the line of M5, added at the head of the loop, before the ambiguity rule | T4, and the test that M5 names | yes |

Each test failed at its own assertion:
- **M1:** today's words stood where F-1 or F-2 was expected.
- **M2:** F-1 with `Id` and `id_1` stood where today's words were expected.
- **M3:** the message for one column stood where the message for two was expected.
- **M4:** five names and no count stood where three names and `, and 2 more` were expected.
- **M5:** the panic reads `admitted: Filter(UnknownColumn { column: "name_1", read_under: ["name_1_1"] })`.
- **M6:** `column` is the only field: left `["column", "read_under"]`, right `["column"]`.
- **M7:** T4 failed with `the ambiguity refusal was expected, got UnknownColumn { column: "id", read_under: ["id_1"] }`; the other test failed as under M5.

**My prediction on T2 held.** T2 stayed green under M5 and under M7, because my lookup returns the whole list. So its red in the worker's runs came from that version's single name, as the worker's comment on T2 says. With the whole list, the red tests are exactly the ones the form names. No mutation ended otherwise than the form names or than I predicted.

**D3 is unaffected.** Its words describe the worker's recorded runs, in which T2 was red under both.

**Limit.** I ran M5 and M7 on the two test files only. That no other engine test goes red under them rests on the worker's runs of the whole engine suite.

**Exit codes**
- The hold and the script: 0.
- `cargo test` under each of M1 to M7: 101, as expected of a red run.
- After each mutation the script restored the file: `diff --exit-code HEAD` 0 and an empty status, seven times.

**Floor lines** (m-04-hold.txt): before, `/c above floor` and `/d above floor`; after, the same two lines. The hold was released.

**The tree at the end:** status empty; `git diff --exit-code HEAD` 0 with no output; HEAD 48bd432e2352d6e8f971f54ca081f52ad7e10bfd.

**Departures:** the run's own output went to a new file, r-09-mut-run.log, because r-07-mut.log holds the line of the stopped attempt. The script is unchanged. The logs of each mutation are r-07-M1.log to r-07-M7.log, with a diff file beside each.

REPORT PATH: state/consults/gates/2026-12-24-a-condition-in-the-files-own-spelling-build-gate-reviewer-the-mutations.md

No call was refused.

---

*Filed by the custodian as it arrived, (3948 bytes, sha256 77fbfb6f5602d355471c115f1d1f361acb938af640e1d71a788354e4262f6dfb). It is the addendum to the reviewer's build gate that the floor stop of drive D: had left owed. The verdict stands as filed, PASS WITH NOTES, and no new row is made for it.*
