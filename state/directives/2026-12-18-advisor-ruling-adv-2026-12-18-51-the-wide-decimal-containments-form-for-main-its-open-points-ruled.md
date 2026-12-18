Advisor's ruling under the delegation of 2026-11-13.

The wide-decimal containment's form for main: the draft's seven open points ruled, with the words of one new engine line for the covering.

Read by me: the architect's draft of the form as filed on main at 27b730d2, whole apart from its list of files read; on main, the covering finding's two variants, their two texts and the two places that record them, in the engine's dataset module; the human's approval of ADV-2026-12-18-44 as filed on main. Not read: the tester's P0 report, which is not in yet; the draft's list of files read.

1. **The draft is taken as the form's base.** The form is committed after P0's report is filed, as the draft has it. `release/v0.2` takes no code for this, by the human's approval of ADV-2026-12-18-44, so the form is not carried there; its line on that says so.

2. **Open point 1, precision above 76: option (b).** The open records the decimal type with the file's own precision and scale, with the draft's test WD-9, its invalidator 4 and its block-on-sight item 3. No new line. Where the file's precision does not fit that type's own precision field, the form says what is recorded; it is never a type the app admits, and it comes to me only if it needs a new line. If P0-3 shows that the open refuses such a file, item 8 below holds.

3. **Open point 2, a decimal declared by its logical type alone: as recommended.** The condition keeps both arms. If the crate cannot write such a file, the logical arm is pinned by the unit test over a constructed node, the file test is a declared gap, and no dependency and no hand-made file is added for it. That is not a stop.

4. **Open point 3, the covering: option (a).** A covering that names a column the file declares as a decimal of precision above 38 is recorded unusable at the open, judged from the file's own declaration along the covering's path. The open succeeds, the file's columns stay usable as otherwise ruled, and an area query is refused as it is today for a covering that names an absent column. It is the first of xmin, ymin, xmax and ymax, in that order, that is so declared; a path the schema does not contain is found first, as today. The two texts, mine, where `{path}` is rendered as the absent path is today and `{p}` is the file's declared precision:

   The fact the refusal names:

````text
the covering names `{path}`, which the file declares as a decimal of precision {p}, and the engine reads no decimal above precision 38
````

   The reason recorded beside the sanity level:

````text
the covering names `{path}`, which the file declares as a decimal of precision {p}, and the engine reads no decimal above precision 38, so no level could be decided from it. Not checked
````

   Each is one line with no line end inside it; the source may break it as it breaks its neighbours. If P0-5 shows a fact that makes (a) wrong, it comes to me before the commit.

5. **Open points 4 and 5: as recommended.** The fixture writers sit in the engine's fixture module behind its test-only feature, named for the architect's gate. No SKP version change; the form gate confirms.

6. **Open point 6, KNOWN-LIMITATIONS: the piece carries it.** When the containment merges, item 104 is untrue of main as it stands. So `KNOWN-LIMITATIONS.md` joins the form's files with a ceiling of 14 lines. The piece leaves item 104's present lines as they are and adds one paragraph under them, in item 85's form, that says what main does since the fix and what the fix leaves. The words are mine. I rule them when the green run and R7's record are in, before the build gates. The draft's block-on-sight item 10 stands.

7. **The strings of the reopen case.** R7 records them whole, as the draft has it. A line untrue of the case comes to me. The line that begins "Fields not shown in this view" is the human's from their sitting: the piece changes no word of it, and if R7 shows it reading wrongly for such a column, it goes to the human before the merge.

8. **Open point 7.** If P0-3 shows that today's open refuses a file holding a decimal above precision 76, that is a declared gap of this piece: the file is refused whole and says so, and no value of it is read. The refusal comes to me whole. I then word the gap for item 104's paragraph and list it for the human in the day's digest, since their words have the file's other columns usable.

Work this ruling orders: the form, committed from the draft with items 2 to 8 entered, after P0's report; its span check and both form gates; nothing on `release/v0.2`.
