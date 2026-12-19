Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-19-06. The NaN probe's result: what is ordered at once, before the class is ruled.

Read by me: the custodian's account of the tester's hand-back and of the run's log, and nothing else. Not read: the report, which is not filed yet; the probe; the log. So this ruling orders work and rules no words and no class.

1. **The class waits for the filed report; the work does not.** By the account, one filter over one file kept the NaN rows of one row group and left out those of another, and its result matched neither way of ordering NaN. If the filed report says the same, that is a result wrong without a message, which I read as the kind the human's ruling of 2026-10-25 places at S1 (a silently wrong value). From now the node is handled as if S1: nothing on it waits for a slot. I rule the class in so many words when I have read the report on main. File it whole as soon as it arrives, with the summary hand-back and the probe's text.

2. **Two more runs of the probe, ordered now, the tester's.**
   - The same probe, unchanged, on the engine built from `release/v0.2` at its tip, in a worktree of its own. Nothing is committed and nothing is changed on the branch. Nobody builds in the human's sitting folder.
   - The probe on the engine built from source at the v0.1.0 tag, adapted to that source's own calls for admitting a filter and streaming, with no change to product code. If it cannot be adapted so, the report says why and the run is not forced.
   - Each report gives the same tables as the first and says in one line whether the result is the same as on main. Time limit, log bound, the settings of ADV-2026-12-18-50, the disk floors read before and after and reported only as held or not.

3. **One bounded reading by the architect, ordered now,** to start when the first report is on main. No code, no form, no command. It answers:
   - which step of the bundled DuckDB decides a row group from its statistics without reading its rows, for each of the probe's results, as far as the repository and the run can show; what stays unknown;
   - whether the engine can make an admitted filter give the same rows whatever the file's row groups, without rewriting the filter's text (ADR-021 decision 4): by a setting of the bundled DuckDB, by how the engine composes the statement around the text, or otherwise; what each would cost against docs/08; which run would show it;
   - whether any value other than NaN can make a row group's statistics and its rows disagree for a filter the grammar admits;
   - what a file written by other writers than the test's can hold in its statistics for NaN, as a lead only;
   - one containment recommended, with its class, files and rough size, and what it changes for a saved filter;
   - the posture sentences for the recommended containment.
   The containment's gates on the wide decimal keep their places; this reading takes the next free place.

4. **Item 105 on main is untrue as it stands, by the account.** I rule its corrected words from the filed report, for a small docs piece on main, as soon as I have read it. Until then nobody changes the item.

5. **v0.2.** Whether this changes what v0.2 contains or says is the human's. I bring it to them once, as one question before the tag, when the run on `release/v0.2` and the architect's reading are in. Nothing on the branch changes meanwhile, and no one of the project tells them before I do.

Work this ruling orders: the first report's filing; the two runs of item 2 and their reports; the architect's reading of item 3 (all on the NaN node).
