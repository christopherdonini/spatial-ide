Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-07. The wide decimal's containment on main: both form gates FAIL at attempt 2 on one sentence; Amendment 2, and a narrow third attempt. It adds one clause to ADV-2026-12-19-03 item 3.

Read by me, on main at 95b023ac: the architect's report of attempt 2 whole; the reviewer's report of attempt 2 whole except its list of commands. In the engine's dataset source on main: the lines where a caller's assertion drops the format's default, where it is recorded as asserted, and where the sanity check returns for it before anything else; by search, the refusal of a primary column with no entry of its own. Not read: the shell's admission panel, which both gates cite for how a user reaches the case.

1. **The finding is right, and it is the same in both reports.** A file with no `crs` key opened under a caller's assertion gets the sanity reason "no format rule was applied…", today and after the change, before the member or the covering is read. Amendment 1's two sentences claimed my reason for it. Both gates say ordinary use reaches the case, and the value is on the wire. It blocks as they judged.

2. **Amendment 2 carries both gates, in the reviewer's words.** They say the same as the architect's in fewer words: without an assertion such a file opens only under the format's default. The fence at the end of this ruling is 9 lines, 1975 bytes, sha256 3945dfded7875f9fef3a378f5c3ff9fbd915370c364b38f04ba831601a68a8f7, each line ending in one newline. The custodian appends it to the form by script after one empty line and changes no other byte.
   - Item 1: the reviewer's sentence and proof.
   - Item 2: the reviewer's note on the new fixture's metadata, so that its test cannot stay red for the wrong reason.
   - Item 3: the reviewer's correction of its own sentence on which rows assert the other columns. Its label is class 5 and not class 3: it narrows what the form says the rows assert.

3. **ADV-2026-12-19-03 item 3 gains one clause.** Where it says such a file opens with the level NotChecked and my second text "only where its `geo` metadata carries no `bbox` member", read: only where its `geo` metadata carries no `bbox` member and it is opened without a caller's assertion. Under an assertion the reason is "no format rule was applied…", as today. The paragraph I owe under item 104 on main will say no more than this.

4. **A third attempt, narrow.** After the amendment's commit each gate reads Amendment 2 alone, against its own finding of attempt 2 and the lines of code it cited there, and says in so many words whether that finding and the reviewer's two documentation points are closed, with its verdict and the posture sentences. Nothing else of the form is read again. The build starts when both have ended PASS or PASS WITH NOTES. A FAIL comes to me.

5. **The reviewer's open point on the span check's record** (one branch name) is the ledger line of ADV-2026-12-19-03 item 7; nothing more is owed for it.

Work this ruling orders: the commit of Amendment 2 to the form; attempt 3 of both form gates, narrow.

The amendment, byte for byte:

````
### Amendment 2

Made after the two form gates, attempt 2, each FAIL on the same sentence, read at ee6384769716b315c3cc7f0ba56c2427f72a0621 (state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-architect-2.md and state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-reviewer-2.md); a gate round's findings are its results (round 15 (g)). The words are the reviewer's, as ADV-2026-12-19-07 rules them; none is the human's. No build, run or mutation outcome has been seen; no code exists.

1. (class 5, narrowed by both gates) §1, "The covering", fourth bullet, reads: "A file with no `crs` key holding such a covering, opened without a caller's assertion, is no longer judged from that covering's statistics or sample. Where its `geo` metadata carries no `bbox` member, its sanity level is NotChecked with the advisor's reason; where it carries one, the level is read from that member, as today. Opened under a caller's assertion, its level is NotChecked with "no format rule was applied…", as today." In §5's fifth declared change, "holding such a covering," reads "holding such a covering and opened without a caller's assertion,". Proof: `open_inner` (engine/src/dataset.rs) admits a caller's assertion over a file with no `crs` key (R-C6), and `sanity_check` returns NotChecked with "no format rule was applied…" for `CrsProvenance::Asserted` before it reads the `bbox` member or the covering.

2. (class 4, as Amendment 1 item 5) Fixture DG's `geo` metadata also carries `columns.d`, a copy of D39's `columns.geometry` entry: `GeoMeta::parse` (engine/src/geoparquet.rs) refuses a `primary_column` with no `columns` entry before `check_geometry_column` runs.

3. (class 5, narrowed by a gate) Amendment 1 item 5's WD-5 bullet, second sentence, reads: "DI's open is refused (WD-10); `k` is asserted for DC-N and DC-T by WD-11 (i) and (ii); no row asserts the other columns of DC-A or DC-L."
````
