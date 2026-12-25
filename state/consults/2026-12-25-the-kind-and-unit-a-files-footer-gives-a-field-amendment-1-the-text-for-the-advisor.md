TYPES AND UNITS, Amendment 1 of the form: the text for the advisor, after both narrow reads, by the custodian

ADV-2026-12-24-69 item 4 asks that this text come to the advisor before it is appended. It is not appended, no code exists, and the piece's place in the order stays (after both steps on dates).

- **The architect** proposed it (state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-the-bound-after-run-h0-architect-narrow-read.md).
- **Run H0** passed at its limits (state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-run-h0-again-at-the-chosen-limits-tester-report.md).
- **The reviewer** read it sentence by sentence: PASS WITH NOTES (state/consults/gates/2026-12-25-the-kind-and-unit-a-files-footer-gives-a-field-amendment-1-narrow-read-reviewer.md). Four sentences were untrue or wider than what was shown. The limits, the test and the mutation stand.

**What the custodian changed after that read,** by a script that takes each pair out of the report: the reviewer's F1 to F9 as given, and F10, which moves the two values of test E12 from 10,000 and 20,000 to 16,000 and 17,000, so that a wrong limit is seen from a few percent on. The head line names class 2 beside class 1, as the reviewer's section 5 says. Nothing else differs from the text it read.

**What is asked:** a word that the text below may be appended as it stands, or other words.

**For the later fence of item 111** the reviewer's section 5 lists five facts about what a file loses; the one that is new is that the app gives no sign that a limit was the reason.

The text, 5918 bytes with its last newline, sha256 149863b2a292a5fff4648a3dadb76795fd4f41dc4c5223ba1b641a6cb60550c1:

~~~~

### Amendment 1, 2026-12-25 (class 1, post-result: run H0 came out before it; class 2, a deviation from a registered prediction; before any code)

H0 stopped the piece, and this amendment answers it, by ADV-2026-12-24-68 and ADV-2026-12-24-69. The prediction of section 5, "H0 passes", failed. No code of the piece exists.

1. **What H0 showed** (`state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-run-h0-the-decoder-tester-report.md`). A key text of exactly 1,048,576 bytes, in which 8,150 fields share one name of 262,143 bytes outside ASCII, kept the whole reader busy for up to 3.003 seconds in a release build, and the library's verifier alone for up to 3.084. The limit is one second. Everything else of the row passed.
2. **Why the bound of 2.2 b does not hold it alone** (the architect's narrow read, `state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-the-bound-after-run-h0-architect-narrow-read.md`). The verifier goes to a shared part again each time something points to it. With parts shared at several levels a key text of a few thousand bytes reaches the library's own limit of 2^31 bytes visited. The bound stays as it is, since it holds the base64 step and the memory; a lower one would cost honest files and close nothing.
3. **2.2 c reads:** it is strict base64 of one schema message that passes the library's verifier under the limit of 2.3 step 4. It stops a malformed key, one with no value, or one that points to the same part so often that checking it would take long.
4. **2.3 step 4,** in place of `arrow::ipc::root_as_message`: `arrow::ipc::root_as_message_with_opts`, with the library's default options and `max_apparent_size` set to 16,777,216. The options are made with `Default::default()`; one call on an empty slice fixes their type, so no crate is named. The limits on tables (1,000,000) and on depth (64) stay the library's own. No direct dependency, Cargo file or lockfile changes, and the message is never read without the verifier.
5. **2.3, what the verifier allows,** gains: the verifier counts every byte each time it visits it, before it reads it, but for the one closing zero byte of a text. A message that shares nothing but vtables, none of them longer than the 18 bytes of a field's own, counts at most 5.75 times its length, so at most 4,521,938 inside 2.2 b, and passes. A longer vtable is counted whole at each visit, so such a message can be refused. A message that counts more than 16,777,216 gives no unit to any column. The open is not refused; it waits only for the check, which took at most 95.1 ms in the probe. In the paragraph as it stands, "so a key inside the bound of 2.2 b can cost more time than its length suggests, up to those limits." reads "so a key inside the bound of 2.2 b can cost more time than its length suggests, up to the limits on depth and tables and the limit of step 4."
6. **2.3 step 4, beside "An unlisted value gives nothing.":** a type number without its type, or a type without its number, makes the verifier refuse the whole message, so no column of that file gets a unit. A type number that the library does not know, with its type, gives nothing for that field alone.
7. **2.3 step 4, on defaults:** a unit or width that the key leaves out is read by the schema's default: millisecond for a duration, a date and a time of day, second for a timestamp, 32 bits for a time of day. The library's accessors do this.
8. **Section 4 gains one test and one mutation;** none that stands is altered.

   | | Test | File and assertion | Mutation that fails it | Base |
   |---|---|---|---|---|
   | E12 | `a_key_that_points_to_one_part_too_often_tells_nothing` | in `engine/tests/kind_in_file.rs`, through `Dataset::open`: two files with the same columns, kinds among them. Each key is a sound one with 1,000 short entries of schema metadata and one long value; the test then sets the offset of each entry in the vector to the long one. With a value of 16,000 ASCII bytes every kind is told; with one of 17,000 the file opens, all `None`, rows as without a key. A control in the test: `root_as_message` takes both messages, so only the limit parts them | M27 the line that sets `max_apparent_size` is removed | new |

9. **Section 7, declared values:** the bound of the encoded key, 1,048,576 bytes; the limit of apparent size, 16,777,216 bytes. Estimates and ceilings are unchanged.
10. **Section 8, item 12:** in product code, the message read by `arrow::ipc::root_as_message`, or with a limit of apparent size other than that of 2.3.
11. **What a file loses.** Above either limit no column gets a kind or a unit, and the file opens and reads as it does today. Above the first: a key text over 1,048,576 bytes, which holds about 15,000 columns with names of eight characters, and fewer with longer names or with metadata. Above the second: a key that points to the same parts a great many times, such as one long text, or short ones shared at several levels.
12. **H0 again, at these limits** (`state/consults/2026-12-24-the-kind-and-unit-a-files-footer-gives-a-field-run-h0-again-at-the-chosen-limits-tester-report.md`): it passes. The worst run of the whole reader took 95.1 ms in a release build, over the shapes of the first run and eight new ones. The key of 2,444 bytes that shares parts at several levels took up to 3.2 seconds at the library's own limit and at most 25.0 ms at the new one. The eight kinds read right, and so do two honest keys of just under 1,048,576 bytes, which count at most 1.65 times their length. No input made it panic, and memory grows only with the input. With the line of the limit taken out, the refused keys that stay under the library's own limit are read again (one shape, in all five widths), and the long times come back, up to 10.8 seconds.
13. **Section 5, the first invalidator:** H0 with the shapes and limits of item 12, E1, E4 and E12 run again.
~~~~

REPORT PATH: state/consults/2026-12-25-the-kind-and-unit-a-files-footer-gives-a-field-amendment-1-the-text-for-the-advisor.md

---

*The custodian's own paper, (7761 bytes, sha256 ebb595055648195a77e9e0356de23ace649efcbf2cc04ad61b2a57b9bb0b7f5a).*
