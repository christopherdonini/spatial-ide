Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-19. On both build gates of the NaN containment, attempt 1, at the head 8a69b64e1da710a2137c46a7f5b742105e3b6b2d: the reviewer's FAIL on one sentence of my Note, the two test comments where the gates give different words, and the reviewer's other findings. The reviewer is right, and the sentence was mine. The words below close it. None of this is the human's words.

Read by me: your message; both reports as filed on main at bf19291adc98208557f027fe8814950071c6f511: of the architect's, its verdict, its parts 5 and 6 whole and the lines of its part 3 that hold an observation; of the reviewer's, its verdict lines, its check 9, its findings whole and its clause check of item 105, item 90 and the Note; at the head, the two functions that make the setting and the check, whole, and the struct beside them; the module doc of the kernel test's file; T7's doc; the trace source's difference from the base; `KNOWN-LIMITATIONS.md`, which equals my own application of ADV-2026-12-19-38's fences, and the last eight lines of ADR-021, which equal that ruling's sixth fence, both by comparison; the line of the shell's tile grid constants that sets how many tile streams run at once; the deciding probe's summary line. Not read: the rest of both reports; the reviewer's script and its output; the mutation runs' logs.

**Part A. The reviewer's F1, and my words.**

1. **F1 holds: "once" is untrue as a limit.** A fact is stored only when a check completes, and every stream that finds a named column's fact unknown makes its own check. The form's §3 accepts that risk; my Note's sentence denied it. In ADR-021's Note of 2026-12-19, item 2:

   Old (a part of one line; the fence's final newline is not part of it):

````text
A float column that holds no NaN in the open file keeps its plan; the first stream that names it reads the column once to find that out.
````

   New (1 line, 280 bytes with the final newline, sha256 4625f11887990c767b89090022f402d39cd79f04b00ba1ae2472cd979a581662), the final newline not part of it:

````text
A statement whose named float columns all hold no NaN in the open file keeps its plan. Until it is known whether a column holds NaN, every stream that names it reads the column to find out: the first, any others started beside it, and any stream after a read that did not finish.
````

2. **The architect's observation on the Note's item 1 is taken.** On an error, a cancel or a failed undo the connection is discarded, by both gates' reading. In the Note's item 1:

   Old (a part of one line; the fence's final newline is not part of it):

````text
set before the statement and undone after it, on the bundled DuckDB
````

   New (1 line, 98 bytes with the final newline, sha256 690722af0bb1b92b9a71692cc35be6b345cc962872c6f66418b269214a1fde43), the final newline not part of it:

````text
set before the statement and, after it, undone or the connection discarded, on the bundled DuckDB
````

3. **Item 105 is brought in line,** though both gates find it holds as written: a filter that names one column with no NaN beside one that holds NaN is not decided as before, and the item now says what the Note says of the read. In item 105's body:

   Old (a part of one line; the fence's final newline is not part of it):

````text
A filter on a floating-point column that holds no NaN in the open file is decided as before. To find out, the first filter that names a floating-point column after a file is opened reads that column, the whole of it where it holds no NaN, before its first rows come.
````

   New (1 line, 381 bytes with the final newline, sha256 f252482a4d793ba2838e5effd63a426023d78d6868a6e80ad430bae916867917), the final newline not part of it:

````text
A filter whose floating-point columns all hold no NaN in the open file is decided as before. To find out, the first filter that names a floating-point column after a file is opened reads that column, the whole of it where it holds no NaN, before its first rows come; the areas loaded together at that moment can each read it, and it is read again after a read that did not finish.
````

4. **Item 90's body stands. Its comment names the probe's one run,** as the architect offers. In item 90's comment:

   Old (a part of one line; the fence's final newline is not part of it):

````text
no file with such a stored value was run under such a filter.
````

   New (1 line, 302 bytes with the final newline, sha256 4c908bba85c6987a6b822ab61bfdca62b87bdb6f28025dccf02a9b4986bf3888), the final newline not part of it:

````text
no file with such a stored value was run under such a filter; the deciding probe's summary says of its file N that, in one area's query run with both names forced and no filter, the row with such a value was left out (state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md).
````

   The changed lines of `KNOWN-LIMITATIONS.md` against the base stay five and five, and ADR-021's stay eight added, by my application to copies of the head.

**Part B. The worker's comments.** Both gates find them wrong and give different words; the words are mine to rule, as ADV-2026-11-27-10 item 2 has it. Each fence holds whole lines.

5. **T7's doc in the row tests' file** (the architect's D1, the reviewer's F4). It states what the probe read and what R2 showed, and no cause.

   Old:

````text
/// it. DuckDB's writer keeps NaN in its statistics, so this is green on main and must stay green.
````

   New (2 lines, 194 bytes with the final newline, sha256 c2f291e6c7de8b70ad9b104cc27f1460018a05d8b6d7ec36568220e220c4199d):

````text
/// it. DuckDB's `COPY` wrote no smallest or largest value for the float column of the deciding
/// probe's file C (its statistics lines); this test was green on main in R2 and must stay green.
````

6. **The module doc of the kernel test's file** (the architect's D2, the reviewer's F3).

   Old:

````text
//! statistics read -inf and -inf (the arrow-rs writer leaves NaN out of them), which is the shape
//! that makes a statistics-based drop lose id 5, a row whose NaN DuckDB's own ordering puts above
//! every number.
````

   New (4 lines, 381 bytes with the final newline, sha256 a31a949784664885f2a6ae74cdc30fa5945c0968499d4145360ee7c733f414da):

````text
//! statistics read -inf and -inf (the arrow-rs writer leaves NaN out of them). The form's section 4
//! took that shape to lose id 5 on main; in R2 on main it did not (Amendment 5, item 1), so K1 is a
//! guard, green before and after the change. K2 is the test that was red on main: its filter
//! `f64 > 1e20` lost id 12 alone, the NaN row of the row group it shares with 1e20.
````

7. **The three docs in the trace source** (the reviewer's F5). The setting is made when a named column's fact is true or unknown; the check is made for each column whose fact is unknown; the RESET before the statement is made when every named column then holds no NaN. The docs say so without listing the cases. Against the base the file then has eight lines added and three removed, inside its ceiling of 12.

   Old:

````text
/// both would have conflated. For a stream whose filter names a float column, the float-filter
/// setting, the NaN check and the RESET also run after this mark and before [`SQL_PREPARED`].
````

   New (3 lines, 245 bytes with the final newline, sha256 993fc680f19ebc9811dac1c294e532b5fea25eae3a75a94dda623acfaaaed4ae):

````text
/// both would have conflated. For a stream whose filter names a float column not known to hold no
/// NaN, the float-filter setting and, where they are made, the NaN check and the RESET also run
/// after this mark and before [`SQL_PREPARED`].
````

   Old:

````text
/// assumed. For a float filter that span also holds the setting, the NaN check and the RESET.
````

   New (1 line, 101 bytes with the final newline, sha256 cadec0d64896fe10837f104b394c45989a3058f8a54cadba05cd5ea97b06f578):

````text
/// assumed. Where a float filter's setting, NaN check and RESET are made, that span holds them too.
````

   Old:

````text
/// names a Float32 or Float64 column, the span also holds the float-filter setting, the NaN check
/// and the RESET of the setting, so its cost then is not `conn.prepare()` alone.
````

   New (3 lines, 235 bytes with the final newline, sha256 eb45ba5a4f7e9dc259d2eeade926fcd83979424adb80ad16fdce9f57acf3cea3):

````text
/// names a Float32 or Float64 column not known to hold no NaN, the span also holds the float-filter
/// setting and, where they are made, the NaN check and the RESET of the setting, so its cost then
/// is not `conn.prepare()` alone.
````

**Part C. The other findings.**

8. **F2, the reviewer's own bounds check.** It is a fault of the instrument, recorded as the reviewer gives it, and sight 8 is clear on both gates' reading. In attempt 2 the reviewer may correct the pattern and run the script again; if it does, the script's section says in its first line that the pattern was corrected after a result, and gives both outputs.

9. **F6, the mutations' changed lines.** They were not kept, and R4 is not run again for them: the reviewer says that its own reading of the code matches each description and that the logs show red as stated. You append a note to the filed worker's report that says the changed lines were not kept and names the mutation runs' logs. From now on a brief for a mutation run asks for each mutation's changed line or its diff in the report.

10. **A1 is not taken.** It changes a code line for a derive that only tests call, and it is optional by the architect's own word. It goes as a note on the message piece's node, to be taken there if that piece changes the same source.

11. **The departures D1 to D7 stay recorded,** as the reviewer lists them.

**Part D. What follows.**

12. **One commit of words only on the branch,** by a worker's script from these fences as filed, nothing typed. Each Old stands once in its file at the head and each New not at all, by my script on copies of the head.

13. **Both gates read again, narrowly, attempt 2, on the head after that commit.**
   - The reviewer: the commit's bytes against these fences; that the commit changes nothing else; each New clause by clause against the code; F1, F3, F4 and F5 closed or not; its verdict for the piece at that head, and the three posture sentences for that head.
   - The architect: the Note's two changed sentences, item 105's changed sentences, item 90's comment and the comments of items 5 to 7, clause by clause; whether its verdict of attempt 1 holds at that head, and the three posture sentences for that head.
   - A clause that is untrue, or that a gate cannot say, comes to me before the merge request.

14. **Then CI at that head, and the merge request to me.**

Work this ruling orders: one words-only commit on the piece's branch from the fences of items 1 to 7; a custodian's note appended to the filed worker's report (item 9); a note on the message piece's node (item 10); both build gates, attempt 2, narrow (item 13); CI at the new head; the merge request.
